(function () {
    const TYPE_SIZES = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 6: 1, 7: 1, 8: 2, 9: 4, 10: 8, 11: 4, 12: 8 };

    function lzwDecode(input) {
        const out = [];
        let bitPos = 0;
        let codeSize = 9;
        let maxCode = 511;
        let nextCode = 258;
        let dict = [];

        function reset() {
            dict = [];
            for (let i = 0; i < 256; i++) dict[i] = [i];
            codeSize = 9;
            maxCode = 511;
            nextCode = 258;
        }

        function readCode() {
            if (bitPos + codeSize > input.length * 8) return 257;
            let code = 0;
            for (let i = 0; i < codeSize; i++) {
                const byte = input[bitPos >> 3];
                const bit = (byte >> (7 - (bitPos & 7))) & 1;
                code = (code << 1) | bit;
                bitPos++;
            }
            return code;
        }

        reset();
        let prev = null;
        let code = readCode();
        while (code !== 257) {
            if (code === 256) {
                reset();
                prev = null;
                code = readCode();
                continue;
            }
            let entry;
            if (code < nextCode && dict[code]) {
                entry = dict[code];
            } else if (code === nextCode && prev) {
                entry = prev.concat(prev[0]);
            } else {
                break;
            }
            for (let i = 0; i < entry.length; i++) out.push(entry[i]);
            if (prev && nextCode < 4096) {
                dict[nextCode++] = prev.concat(entry[0]);
                if (nextCode === maxCode && codeSize < 12) {
                    codeSize++;
                    maxCode = (1 << codeSize) - 1;
                }
            }
            prev = entry;
            code = readCode();
        }
        return Uint8Array.from(out);
    }

    function packBitsDecode(input, expectedLength) {
        const out = new Uint8Array(expectedLength);
        let src = 0;
        let dst = 0;
        while (src < input.length && dst < expectedLength) {
            const n = input[src] > 127 ? input[src] - 256 : input[src];
            src++;
            if (n >= 0) {
                const count = n + 1;
                for (let i = 0; i < count && dst < expectedLength && src < input.length; i++) {
                    out[dst++] = input[src++];
                }
            } else if (n !== -128) {
                const count = 1 - n;
                if (src < input.length) {
                    const value = input[src++];
                    for (let i = 0; i < count && dst < expectedLength; i++) out[dst++] = value;
                }
            }
        }
        return out;
    }

    async function inflateDecode(input) {
        if (typeof DecompressionStream === 'undefined') throw new Error('Deflate compression is not supported in this browser');
        const formats = ['deflate', 'deflate-raw'];
        let lastError = null;
        for (let i = 0; i < formats.length; i++) {
            try {
                const stream = new Blob([input]).stream().pipeThrough(new DecompressionStream(formats[i]));
                return new Uint8Array(await new Response(stream).arrayBuffer());
            } catch (e) {
                lastError = e;
            }
        }
        throw lastError || new Error('Deflate decode failed');
    }

    function undoPredictor(data, rows, width, samples, bitsPerSample, littleEndian) {
        const bytesPerSample = bitsPerSample / 8;
        const pixelBytes = samples * bytesPerSample;
        if (bitsPerSample === 8) {
            for (let y = 0; y < rows; y++) {
                const rowStart = y * width * pixelBytes;
                for (let x = 1; x < width; x++) {
                    const pos = rowStart + x * pixelBytes;
                    for (let c = 0; c < samples; c++) {
                        data[pos + c] = (data[pos + c] + data[pos - pixelBytes + c]) & 255;
                    }
                }
            }
            return;
        }
        if (bitsPerSample === 16) {
            for (let y = 0; y < rows; y++) {
                const rowStart = y * width * pixelBytes;
                for (let x = 1; x < width; x++) {
                    const pos = rowStart + x * pixelBytes;
                    const prevPos = pos - pixelBytes;
                    for (let c = 0; c < samples; c++) {
                        const at = pos + c * 2;
                        const prevAt = prevPos + c * 2;
                        const cur = littleEndian
                            ? data[at] | (data[at + 1] << 8)
                            : (data[at] << 8) | data[at + 1];
                        const prev = littleEndian
                            ? data[prevAt] | (data[prevAt + 1] << 8)
                            : (data[prevAt] << 8) | data[prevAt + 1];
                        const value = (cur + prev) & 65535;
                        if (littleEndian) {
                            data[at] = value & 255;
                            data[at + 1] = value >> 8;
                        } else {
                            data[at] = value >> 8;
                            data[at + 1] = value & 255;
                        }
                    }
                }
            }
        }
    }

    function readSample(data, pos, bits, littleEndian) {
        if (bits === 8) return data[pos];
        if (bits === 16) {
            const value = littleEndian
                ? data[pos] | (data[pos + 1] << 8)
                : (data[pos] << 8) | data[pos + 1];
            return Math.round(value / 257);
        }
        return 0;
    }

    async function decodeTiff(buffer) {
        const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
        if (bytes.length < 8) throw new Error('Invalid TIFF file');
        const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
        let littleEndian;
        if (bytes[0] === 0x49 && bytes[1] === 0x49) littleEndian = true;
        else if (bytes[0] === 0x4D && bytes[1] === 0x4D) littleEndian = false;
        else throw new Error('Not a TIFF file');
        if (view.getUint16(2, littleEndian) !== 42) throw new Error('Invalid TIFF header');

        function readValues(tag) {
            if (!tag) return [];
            const typeSize = TYPE_SIZES[tag.type] || 1;
            const totalSize = typeSize * tag.count;
            const offset = totalSize <= 4 ? tag.entry + 8 : view.getUint32(tag.entry + 8, littleEndian);
            const values = [];
            for (let i = 0; i < tag.count; i++) {
                if (tag.type === 1) values.push(bytes[offset + i]);
                else if (tag.type === 3) values.push(view.getUint16(offset + i * 2, littleEndian));
                else if (tag.type === 4) values.push(view.getUint32(offset + i * 4, littleEndian));
                else if (tag.type === 5) {
                    const num = view.getUint32(offset + i * 8, littleEndian);
                    const den = view.getUint32(offset + i * 8 + 4, littleEndian);
                    values.push(den ? num / den : 0);
                } else if (tag.type === 8) values.push(view.getInt16(offset + i * 2, littleEndian));
                else if (tag.type === 9) values.push(view.getInt32(offset + i * 4, littleEndian));
                else if (tag.type === 10) {
                    const num = view.getInt32(offset + i * 8, littleEndian);
                    const den = view.getInt32(offset + i * 8 + 4, littleEndian);
                    values.push(den ? num / den : 0);
                } else if (tag.type === 2) {
                    let text = '';
                    for (let j = 0; j < tag.count; j++) text += String.fromCharCode(bytes[offset + j]);
                    values.push(text);
                } else {
                    values.push(0);
                }
            }
            return values;
        }

        const pages = [];
        let ifdOffset = view.getUint32(4, littleEndian);
        let guard = 0;
        while (ifdOffset && guard++ < 512) {
            if (ifdOffset + 2 > bytes.length) break;
            const entryCount = view.getUint16(ifdOffset, littleEndian);
            const tags = {};
            for (let i = 0; i < entryCount; i++) {
                const entry = ifdOffset + 2 + i * 12;
                if (entry + 12 > bytes.length) break;
                const tagId = view.getUint16(entry, littleEndian);
                const type = view.getUint16(entry + 2, littleEndian);
                const count = view.getUint32(entry + 4, littleEndian);
                tags[tagId] = { type: type, count: count, entry: entry };
            }
            const nextIfd = view.getUint32(ifdOffset + 2 + entryCount * 12, littleEndian);
            const getInt = function (id, fallback) {
                const values = readValues(tags[id]);
                return values.length ? values[0] : fallback;
            };
            const width = getInt(256, 0);
            const height = getInt(257, 0);
            if (!(width > 0) || !(height > 0)) throw new Error('Invalid TIFF dimensions');

            const bitsList = readValues(tags[258]);
            const samples = getInt(277, 1);
            const bits = bitsList.length ? bitsList[0] : 8;
            const compression = getInt(259, 1);
            const photometric = getInt(262, samples >= 3 ? 2 : 1);
            const planar = getInt(284, 1);
            const predictor = getInt(317, 1);
            const rowsPerStrip = Math.max(1, getInt(278, height));
            const stripOffsets = readValues(tags[273]);
            let stripCounts = readValues(tags[279]);
            let resX = readValues(tags[282]);
            let dpi = resX.length ? resX[0] : 0;
            const resUnit = getInt(296, 2);
            if (dpi > 0 && resUnit === 3) dpi *= 2.54;
            if (!(dpi > 0)) dpi = 96;

            if (planar !== 1) throw new Error('Planar TIFF layout is not supported');
            if (!(bits === 8 || bits === 16)) throw new Error('Only 8-bit and 16-bit TIFF files are supported');
            if (!stripOffsets.length) throw new Error('Tiled TIFF is not supported');
            if (!stripCounts.length) {
                stripCounts = stripOffsets.map(function (off, idx) {
                    return idx + 1 < stripOffsets.length ? stripOffsets[idx + 1] - off : bytes.length - off;
                });
            }

            const rgba = new Uint8ClampedArray(width * height * 4);
            for (let i = 3; i < rgba.length; i += 4) rgba[i] = 255;
            const bytesPerSample = bits / 8;
            const pixelBytes = samples * bytesPerSample;
            let rowStartGlobal = 0;

            for (let s = 0; s < stripOffsets.length && rowStartGlobal < height; s++) {
                const rows = Math.min(rowsPerStrip, height - rowStartGlobal);
                const expected = rows * width * pixelBytes;
                const off = stripOffsets[s];
                const len = stripCounts[s] || 0;
                if (off >= bytes.length) continue;
                const rawCompressed = bytes.subarray(off, Math.min(bytes.length, off + len));
                let raw;
                if (compression === 1) {
                    raw = rawCompressed;
                } else if (compression === 5) {
                    raw = lzwDecode(rawCompressed);
                } else if (compression === 32773) {
                    raw = packBitsDecode(rawCompressed, expected);
                } else if (compression === 8 || compression === 32946) {
                    raw = await inflateDecode(rawCompressed);
                } else {
                    throw new Error('Unsupported TIFF compression: ' + compression);
                }
                if (raw.length < expected) {
                    const padded = new Uint8Array(expected);
                    padded.set(raw.subarray(0, Math.min(raw.length, expected)));
                    raw = padded;
                }
                if (predictor === 2) {
                    undoPredictor(raw, rows, width, samples, bits, littleEndian);
                }

                const colorMap = photometric === 3 ? readValues(tags[320]) : null;
                for (let y = 0; y < rows; y++) {
                    const srcRow = y * width * pixelBytes;
                    const dstRow = (rowStartGlobal + y) * width * 4;
                    for (let x = 0; x < width; x++) {
                        const src = srcRow + x * pixelBytes;
                        const dst = dstRow + x * 4;
                        if (photometric === 3 && colorMap) {
                            const index = bits === 8 ? raw[src] : (raw[src] << 8) | raw[src + 1];
                            const size = colorMap.length / 3;
                            rgba[dst] = (colorMap[index] || 0) >> 8;
                            rgba[dst + 1] = (colorMap[size + index] || 0) >> 8;
                            rgba[dst + 2] = (colorMap[size * 2 + index] || 0) >> 8;
                        } else if (samples >= 3) {
                            rgba[dst] = readSample(raw, src, bits, littleEndian);
                            rgba[dst + 1] = readSample(raw, src + bytesPerSample, bits, littleEndian);
                            rgba[dst + 2] = readSample(raw, src + bytesPerSample * 2, bits, littleEndian);
                            if (samples >= 4) {
                                rgba[dst + 3] = readSample(raw, src + bytesPerSample * 3, bits, littleEndian);
                            }
                        } else {
                            let gray = readSample(raw, src, bits, littleEndian);
                            if (photometric === 0) gray = 255 - gray;
                            rgba[dst] = gray;
                            rgba[dst + 1] = gray;
                            rgba[dst + 2] = gray;
                            if (samples === 2) {
                                rgba[dst + 3] = readSample(raw, src + bytesPerSample, bits, littleEndian);
                            }
                        }
                    }
                }
                rowStartGlobal += rows;
            }

            pages.push({
                width: width,
                height: height,
                dpi: Math.round(dpi),
                data: rgba,
                compression: compression,
                bits: bits,
                samples: samples
            });
            ifdOffset = nextIfd;
        }
        if (!pages.length) throw new Error('No pages found in TIFF file');
        return pages;
    }

    window.decodeTiff = decodeTiff;
})();