(function () {
    const CLEAR_CODE = 256;
    const EOICODE = 257;
    const FIRST_CODE = 258;
    const MAX_TABLE = 4094;

    function lzwEncode(input) {
        let out = new Uint8Array(Math.max(64, (input.length >> 1) + 64));
        let outPos = 0;
        let bitBuf = 0;
        let bitCount = 0;
        let codeSize = 9;
        let maxCode = 511;
        let nextCode = FIRST_CODE;
        let dict = new Map();

        function ensure(extra) {
            if (outPos + extra <= out.length) return;
            let size = out.length * 2;
            while (size < outPos + extra) size *= 2;
            const next = new Uint8Array(size);
            next.set(out);
            out = next;
        }

        function writeCode(code) {
            bitBuf = (bitBuf << codeSize) | code;
            bitCount += codeSize;
            while (bitCount >= 8) {
                ensure(1);
                out[outPos++] = (bitBuf >>> (bitCount - 8)) & 255;
                bitCount -= 8;
            }
            bitBuf &= (1 << bitCount) - 1;
        }

        function resetDict() {
            dict.clear();
            codeSize = 9;
            maxCode = 511;
            nextCode = FIRST_CODE;
        }

        writeCode(CLEAR_CODE);
        if (input.length) {
            let prefix = input[0];
            for (let i = 1; i < input.length; i++) {
                const byte = input[i];
                const key = (prefix << 8) | byte;
                const found = dict.get(key);
                if (found !== undefined) {
                    prefix = found;
                    continue;
                }
                writeCode(prefix);
                prefix = byte;
                dict.set(key, nextCode++);
                if (nextCode === MAX_TABLE) {
                    writeCode(CLEAR_CODE);
                    resetDict();
                } else if (nextCode > maxCode) {
                    codeSize++;
                    maxCode = (1 << codeSize) - 1;
                }
            }
            writeCode(prefix);
            nextCode++;
            if (nextCode === MAX_TABLE) {
                writeCode(CLEAR_CODE);
                resetDict();
            } else if (nextCode > maxCode) {
                codeSize++;
                maxCode = (1 << codeSize) - 1;
            }
        }
        writeCode(EOICODE);
        if (bitCount > 0) {
            ensure(1);
            out[outPos++] = (bitBuf << (8 - bitCount)) & 255;
        }
        return out.subarray(0, outPos);
    }

    function toRational(value) {
        return Number.isInteger(value) ? [value, 1] : [Math.round(value * 100), 100];
    }

    function encodeTiff(imageData, width, height, options) {
        const opts = options || {};
        const dpi = Number(opts.dpi) > 0 ? Number(opts.dpi) : 300;
        const rgba = imageData.data;
        const rowBytes = width * 3;
        const rowsPerStrip = Math.max(1, Math.min(height, Math.floor(65536 / rowBytes) || 1));
        const stripCount = Math.ceil(height / rowsPerStrip);
        const strips = [];

        for (let s = 0; s < stripCount; s++) {
            const startRow = s * rowsPerStrip;
            const rows = Math.min(rowsPerStrip, height - startRow);
            const strip = new Uint8Array(rows * rowBytes);
            for (let r = 0; r < rows; r++) {
                const srcRow = (startRow + r) * width * 4;
                const dstRow = r * rowBytes;
                for (let x = 0; x < width; x++) {
                    const src = srcRow + x * 4;
                    const dst = dstRow + x * 3;
                    const alpha = rgba[src + 3];
                    if (alpha === 255) {
                        strip[dst] = rgba[src];
                        strip[dst + 1] = rgba[src + 1];
                        strip[dst + 2] = rgba[src + 2];
                    } else {
                        const a = alpha / 255;
                        strip[dst] = Math.round(rgba[src] * a + 255 * (1 - a));
                        strip[dst + 1] = Math.round(rgba[src + 1] * a + 255 * (1 - a));
                        strip[dst + 2] = Math.round(rgba[src + 2] * a + 255 * (1 - a));
                    }
                }
                for (let i = dstRow + rowBytes - 1; i >= dstRow + 3; i--) {
                    strip[i] = (strip[i] - strip[i - 3]) & 255;
                }
            }
            strips.push(lzwEncode(strip));
        }

        const dpiPair = toRational(dpi);
        const software = 'BioDataTools\0';
        const stripLengths = strips.map(function (s) { return s.length; });
        const tags = [
            { tag: 256, type: 4, values: [width] },
            { tag: 257, type: 4, values: [height] },
            { tag: 258, type: 3, values: [8, 8, 8] },
            { tag: 259, type: 3, values: [5] },
            { tag: 262, type: 3, values: [2] },
            { tag: 273, type: 4, values: strips.map(function () { return 0; }) },
            { tag: 277, type: 3, values: [3] },
            { tag: 278, type: 4, values: [rowsPerStrip] },
            { tag: 279, type: 4, values: stripLengths },
            { tag: 282, type: 5, values: dpiPair },
            { tag: 283, type: 5, values: dpiPair },
            { tag: 284, type: 3, values: [1] },
            { tag: 296, type: 3, values: [2] },
            { tag: 305, type: 2, values: software },
            { tag: 317, type: 3, values: [2] }
        ].sort(function (a, b) { return a.tag - b.tag; });

        const typeSize = { 2: 1, 3: 2, 4: 4, 5: 8 };

        function valueBytes(tag) {
            if (tag.type === 2) return tag.values.length;
            if (tag.type === 5) return 8;
            return tag.values.length * typeSize[tag.type];
        }

        const ifdOffset = 8;
        const ifdSize = 2 + tags.length * 12 + 4;
        let dataOffset = ifdOffset + ifdSize;
        const extraOffsets = new Map();
        for (const tag of tags) {
            const bytes = valueBytes(tag);
            if (bytes > 4) {
                if (dataOffset & 1) dataOffset++;
                extraOffsets.set(tag.tag, dataOffset);
                dataOffset += bytes;
            }
        }
        if (dataOffset & 1) dataOffset++;
        const stripOffsets = [];
        let cursor = dataOffset;
        for (const strip of strips) {
            stripOffsets.push(cursor);
            cursor += strip.length;
            if (cursor & 1) cursor++;
        }
        const totalSize = cursor;
        const buffer = new ArrayBuffer(totalSize);
        const bytes = new Uint8Array(buffer);
        const view = new DataView(buffer);
        bytes[0] = 0x49;
        bytes[1] = 0x49;
        view.setUint16(2, 42, true);
        view.setUint32(4, ifdOffset, true);
        view.setUint16(ifdOffset, tags.length, true);

        function writeValues(tag, offset) {
            if (tag.type === 2) {
                for (let i = 0; i < tag.values.length; i++) {
                    bytes[offset + i] = tag.values.charCodeAt(i) & 127;
                }
                return;
            }
            let pos = offset;
            for (const value of tag.values) {
                if (tag.type === 3) {
                    view.setUint16(pos, value, true);
                    pos += 2;
                } else if (tag.type === 4) {
                    view.setUint32(pos, value, true);
                    pos += 4;
                } else if (tag.type === 5) {
                    view.setUint32(pos, value, true);
                    pos += 4;
                }
            }
        }

        for (let i = 0; i < tags.length; i++) {
            const tag = tags[i];
            if (tag.tag === 273) tag.values = stripOffsets;
            if (tag.tag === 279) tag.values = strips.map(function (s) { return s.length; });
            const bytesLen = valueBytes(tag);
            const count = tag.type === 5 ? 1 : tag.values.length;
            const entry = ifdOffset + 2 + i * 12;
            view.setUint16(entry, tag.tag, true);
            view.setUint16(entry + 2, tag.type, true);
            view.setUint32(entry + 4, count, true);
            if (tag.type === 5) {
                const at = extraOffsets.get(tag.tag);
                view.setUint32(entry + 8, at, true);
                view.setUint32(at, tag.values[0], true);
                view.setUint32(at + 4, tag.values[1], true);
            } else if (bytesLen > 4) {
                const at = extraOffsets.get(tag.tag);
                view.setUint32(entry + 8, at, true);
                writeValues(tag, at);
            } else {
                writeValues(tag, entry + 8);
            }
        }
        view.setUint32(ifdOffset + 2 + tags.length * 12, 0, true);
        let pos = dataOffset;
        for (const strip of strips) {
            bytes.set(strip, pos);
            pos += strip.length;
            if (pos & 1) pos++;
        }
        return { bytes: bytes, width: width, height: height, dpi: dpi };
    }

    function buildTiffFrame(frame, options) {
        const opts = options || {};
        const dpi = Number(opts.dpi) > 0 ? Number(opts.dpi) : 300;
        const imageData = frame.imageData;
        const width = frame.width || imageData.width;
        const height = frame.height || imageData.height;
        const rgba = imageData.data;
        const compression = opts.compression === 'none' ? 'none' : 'lzw';
        const rowBytes = width * 3;
        const rowsPerStrip = Math.max(1, Math.min(height, Math.floor(65536 / rowBytes) || 1));
        const stripCount = Math.ceil(height / rowsPerStrip);
        const strips = [];

        for (let s = 0; s < stripCount; s++) {
            const startRow = s * rowsPerStrip;
            const rows = Math.min(rowsPerStrip, height - startRow);
            const strip = new Uint8Array(rows * rowBytes);
            for (let r = 0; r < rows; r++) {
                const srcRow = (startRow + r) * width * 4;
                const dstRow = r * rowBytes;
                for (let x = 0; x < width; x++) {
                    const src = srcRow + x * 4;
                    const dst = dstRow + x * 3;
                    const alpha = rgba[src + 3];
                    if (alpha === 255) {
                        strip[dst] = rgba[src];
                        strip[dst + 1] = rgba[src + 1];
                        strip[dst + 2] = rgba[src + 2];
                    } else {
                        const a = alpha / 255;
                        strip[dst] = Math.round(rgba[src] * a + 255 * (1 - a));
                        strip[dst + 1] = Math.round(rgba[src + 1] * a + 255 * (1 - a));
                        strip[dst + 2] = Math.round(rgba[src + 2] * a + 255 * (1 - a));
                    }
                }
                if (compression === 'lzw') {
                    for (let i = dstRow + rowBytes - 1; i >= dstRow + 3; i--) {
                        strip[i] = (strip[i] - strip[i - 3]) & 255;
                    }
                }
            }
            strips.push(compression === 'lzw' ? lzwEncode(strip) : strip);
        }

        return {
            width: width,
            height: height,
            rowsPerStrip: rowsPerStrip,
            strips: strips,
            compression: compression,
            dpi: dpi
        };
    }

    function encodeTiffPages(frames, options) {
        if (!frames || !frames.length) throw new Error('No frames');
        const opts = options || {};
        const dpi = Number(opts.dpi) > 0 ? Number(opts.dpi) : 300;
        const pages = frames.map(function (frame) {
            return buildTiffFrame(frame, { dpi: dpi, compression: opts.compression });
        });
        const typeSize = { 2: 1, 3: 2, 4: 4, 5: 8 };

        function valueBytes(tag) {
            if (tag.type === 2) return tag.values.length;
            if (tag.type === 5) return 8;
            return tag.values.length * typeSize[tag.type];
        }

        const layouts = [];
        let cursor = 8;
        for (let p = 0; p < pages.length; p++) {
            const page = pages[p];
            const dpiPair = toRational(page.dpi);
            const software = 'BioDataTools\0';
            const stripLengths = page.strips.map(function (s) { return s.length; });
            const isNone = page.compression === 'none';
            const tags = [
                { tag: 256, type: 4, values: [page.width] },
                { tag: 257, type: 4, values: [page.height] },
                { tag: 258, type: 3, values: [8, 8, 8] },
                { tag: 259, type: 3, values: [isNone ? 1 : 5] },
                { tag: 262, type: 3, values: [2] },
                { tag: 273, type: 4, values: page.strips.map(function () { return 0; }) },
                { tag: 277, type: 3, values: [3] },
                { tag: 278, type: 4, values: [page.rowsPerStrip] },
                { tag: 279, type: 4, values: stripLengths },
                { tag: 282, type: 5, values: dpiPair },
                { tag: 283, type: 5, values: dpiPair },
                { tag: 284, type: 3, values: [1] },
                { tag: 296, type: 3, values: [2] },
                { tag: 305, type: 2, values: software },
                { tag: 317, type: 3, values: [isNone ? 1 : 2] }
            ].sort(function (a, b) { return a.tag - b.tag; });

            const ifdStart = cursor;
            const ifdSize = 2 + tags.length * 12 + 4;
            let dataCursor = ifdStart + ifdSize;
            const extraOffsets = new Map();
            for (let t = 0; t < tags.length; t++) {
                const bytesLen = valueBytes(tags[t]);
                if (bytesLen > 4) {
                    if (dataCursor & 1) dataCursor++;
                    extraOffsets.set(tags[t].tag, dataCursor);
                    dataCursor += bytesLen;
                }
            }
            if (dataCursor & 1) dataCursor++;
            const stripOffsets = [];
            for (let s = 0; s < page.strips.length; s++) {
                if (dataCursor & 1) dataCursor++;
                stripOffsets.push(dataCursor);
                dataCursor += page.strips[s].length;
            }
            if (dataCursor & 1) dataCursor++;
            layouts.push({
                page: page,
                tags: tags,
                ifdStart: ifdStart,
                ifdSize: ifdSize,
                extraOffsets: extraOffsets,
                stripOffsets: stripOffsets,
                stripLengths: stripLengths
            });
            cursor = dataCursor;
        }

        const buffer = new ArrayBuffer(cursor);
        const bytes = new Uint8Array(buffer);
        const view = new DataView(buffer);
        bytes[0] = 0x49;
        bytes[1] = 0x49;
        view.setUint16(2, 42, true);
        view.setUint32(4, 8, true);

        function writeValues(tag, offset) {
            if (tag.type === 2) {
                for (let i = 0; i < tag.values.length; i++) {
                    bytes[offset + i] = tag.values.charCodeAt(i) & 127;
                }
                return;
            }
            let pos = offset;
            for (let i = 0; i < tag.values.length; i++) {
                const value = tag.values[i];
                if (tag.type === 3) {
                    view.setUint16(pos, value, true);
                    pos += 2;
                } else if (tag.type === 4) {
                    view.setUint32(pos, value, true);
                    pos += 4;
                } else if (tag.type === 5) {
                    view.setUint32(pos, value, true);
                    pos += 4;
                }
            }
        }

        for (let p = 0; p < layouts.length; p++) {
            const layout = layouts[p];
            const tags = layout.tags;
            for (let t = 0; t < tags.length; t++) {
                const tag = tags[t];
                if (tag.tag === 273) tag.values = layout.stripOffsets;
                if (tag.tag === 279) tag.values = layout.stripLengths;
                const bytesLen = valueBytes(tag);
                const count = tag.type === 5 ? 1 : tag.values.length;
                const entry = layout.ifdStart + 2 + t * 12;
                view.setUint16(entry, tag.tag, true);
                view.setUint16(entry + 2, tag.type, true);
                view.setUint32(entry + 4, count, true);
                if (tag.type === 5) {
                    const at = layout.extraOffsets.get(tag.tag);
                    view.setUint32(entry + 8, at, true);
                    view.setUint32(at, tag.values[0], true);
                    view.setUint32(at + 4, tag.values[1], true);
                } else if (bytesLen > 4) {
                    const at = layout.extraOffsets.get(tag.tag);
                    view.setUint32(entry + 8, at, true);
                    writeValues(tag, at);
                } else {
                    writeValues(tag, entry + 8);
                }
            }
            const nextIfd = p + 1 < layouts.length ? layouts[p + 1].ifdStart : 0;
            view.setUint16(layout.ifdStart, tags.length, true);
            view.setUint32(layout.ifdStart + 2 + tags.length * 12, nextIfd, true);
            for (let s = 0; s < layout.page.strips.length; s++) {
                bytes.set(layout.page.strips[s], layout.stripOffsets[s]);
            }
        }

        return {
            bytes: bytes,
            pages: pages.length,
            width: pages[0].width,
            height: pages[0].height,
            dpi: dpi
        };
    }

    async function canvasToTiffBlob(canvas, options) {
        if (!canvas) throw new Error('No canvas');
        const width = canvas.width;
        const height = canvas.height;
        const ctx = canvas.getContext('2d');
        const imageData = ctx.getImageData(0, 0, width, height);
        const result = encodeTiff(imageData, width, height, options);
        return new Blob([result.bytes], { type: 'image/tiff' });
    }

    window.encodeTiff = encodeTiff;
    window.encodeTiffPages = encodeTiffPages;
    window.canvasToTiffBlob = canvasToTiffBlob;
})();