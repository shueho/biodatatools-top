(function (global) {
    'use strict';

    var ENGINE_REPO_PATH = 'shueho/shueho.github.io@main/addition/pdfium-engine.js';

    function buildEngineSources() {
        return [
            'https://jsd.onmicrosoft.cn/gh/' + ENGINE_REPO_PATH,
            'https://fastly.jsdelivr.net/gh/' + ENGINE_REPO_PATH,
            'https://shueho.github.io/addition/pdfium-engine.js',
            'https://gcore.jsdelivr.net/gh/' + ENGINE_REPO_PATH,
            'https://cdn.jsdelivr.net/gh/' + ENGINE_REPO_PATH,
            'https://raw.githubusercontent.com/shueho/shueho.github.io/main/addition/pdfium-engine.js'
        ];
    }

    var enginePromise = null;

    function loadScript(url) {
        return new Promise(function (resolve, reject) {
            var tag = document.createElement('script');
            var settled = false;
            var timer = setTimeout(function () {
                if (settled) return;
                settled = true;
                tag.onload = null;
                tag.onerror = null;
                if (tag.parentNode) tag.parentNode.removeChild(tag);
                reject(new Error('load timeout: ' + url));
            }, 60000);
            tag.src = url;
            tag.async = true;
            tag.onload = function () {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                resolve();
            };
            tag.onerror = function () {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                if (tag.parentNode) tag.parentNode.removeChild(tag);
                reject(new Error('load failed: ' + url));
            };
            document.head.appendChild(tag);
        });
    }

    function loadEngineScript(sources, index) {
        if (index >= sources.length) return Promise.reject(new Error('PDFium engine unavailable'));
        return loadScript(sources[index]).then(function () {
            if (global.PDFIUM_ENGINE && global.PDFIUM_ENGINE.load) return global.PDFIUM_ENGINE;
            return loadEngineScript(sources, index + 1);
        }).catch(function () {
            return loadEngineScript(sources, index + 1);
        });
    }

    function ensureEngine() {
        if (global.PDFIUM_ENGINE && global.PDFIUM_ENGINE.load) return global.PDFIUM_ENGINE.load();
        if (!enginePromise) {
            enginePromise = loadEngineScript(buildEngineSources(), 0).then(function () {
                if (!global.PDFIUM_ENGINE || !global.PDFIUM_ENGINE.load) throw new Error('PDFium engine unavailable');
                return global.PDFIUM_ENGINE.load();
            });
            enginePromise.catch(function () { enginePromise = null; });
        }
        return enginePromise;
    }

    var CRC_TABLE = (function () {
        var table = new Uint32Array(256);
        for (var n = 0; n < 256; n++) {
            var c = n;
            for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
            table[n] = c >>> 0;
        }
        return table;
    })();

    function crc32(bytes) {
        var c = 0xFFFFFFFF;
        for (var i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
        return (c ^ 0xFFFFFFFF) >>> 0;
    }

    function u32be(n) {
        return new Uint8Array([(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]);
    }

    function bytesToBase64(bytes) {
        var out = '';
        var chunk = 0x8000;
        for (var i = 0; i < bytes.length; i += chunk) {
            out += String.fromCharCode.apply(null, bytes.subarray(i, Math.min(i + chunk, bytes.length)));
        }
        return btoa(out);
    }

    async function encodePngBase64(width, height, rgba) {
        var rowBytes = width * 4;
        var raw = new Uint8Array((rowBytes + 1) * height);
        for (var y = 0; y < height; y++) {
            var dst = y * (rowBytes + 1);
            raw[dst] = 0;
            raw.set(rgba.subarray(y * rowBytes, (y + 1) * rowBytes), dst + 1);
        }
        var stream = new CompressionStream('deflate');
        var writer = stream.writable.getWriter();
        writer.write(raw);
        writer.close();
        var compressed = new Uint8Array(await new Response(stream.readable).arrayBuffer());
        var ihdr = new Uint8Array(13);
        var dv = new DataView(ihdr.buffer);
        dv.setUint32(0, width);
        dv.setUint32(4, height);
        ihdr[8] = 8;
        ihdr[9] = 6;
        var parts = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10])];
        function chunk(type, data) {
            var head = new Uint8Array(4);
            for (var i = 0; i < 4; i++) head[i] = type.charCodeAt(i);
            var body = new Uint8Array(4 + data.length);
            body.set(head, 0);
            body.set(data, 4);
            var crc = new Uint8Array(4);
            new DataView(crc.buffer).setUint32(0, crc32(body));
            var len = new Uint8Array(4);
            new DataView(len.buffer).setUint32(0, data.length);
            return [len, head, data, crc];
        }
        parts = parts.concat(chunk('IHDR', ihdr), chunk('IDAT', compressed), chunk('IEND', new Uint8Array(0)));
        var total = 0;
        for (var i = 0; i < parts.length; i++) total += parts[i].length;
        var png = new Uint8Array(total);
        var off = 0;
        for (var j = 0; j < parts.length; j++) {
            png.set(parts[j], off);
            off += parts[j].length;
        }
        return bytesToBase64(png);
    }

    function fmt(n) {
        if (!isFinite(n)) return '0';
        var v = Math.round(n * 1000) / 1000;
        if (Object.is(v, -0)) v = 0;
        return String(v);
    }

    function fmt4(n) {
        if (!isFinite(n)) return '0';
        var v = Math.round(n * 10000) / 10000;
        if (Object.is(v, -0)) v = 0;
        return String(v);
    }

    function escapeXml(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function escapeAttr(s) {
        return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function hexColor(r, g, b) {
        function h(v) { v = Math.max(0, Math.min(255, v | 0)); return (v < 16 ? '0' : '') + v.toString(16); }
        return '#' + h(r) + h(g) + h(b);
    }

    function matrixMul(p, c) {
        return [
            p[0] * c[0] + p[2] * c[1],
            p[1] * c[0] + p[3] * c[1],
            p[0] * c[2] + p[2] * c[3],
            p[1] * c[2] + p[3] * c[3],
            p[0] * c[4] + p[2] * c[5] + p[4],
            p[1] * c[4] + p[3] * c[5] + p[5]
        ];
    }

    function isIdentity(m) {
        return Math.abs(m[0] - 1) < 1e-6 && Math.abs(m[1]) < 1e-6 && Math.abs(m[2]) < 1e-6 &&
            Math.abs(m[3] - 1) < 1e-6 && Math.abs(m[4]) < 1e-6 && Math.abs(m[5]) < 1e-6;
    }

    function pathScreenMatrix(m, pageH) {
        return [m[0], -m[1], m[2], -m[3], m[4], pageH - m[5]];
    }

    function textScreenMatrix(m, pageH) {
        return [m[0], -m[1], -m[2], m[3], m[4], pageH - m[5]];
    }

    function imageScreenMatrix(m, pageH) {
        return [m[0], -m[1], -m[2], m[3], m[4] + m[2], pageH - m[5] - m[3]];
    }

    function matrixAttr(m) {
        if (isIdentity(m)) return '';
        return ' transform="matrix(' + fmt4(m[0]) + ' ' + fmt4(m[1]) + ' ' + fmt4(m[2]) + ' ' +
            fmt4(m[3]) + ' ' + fmt4(m[4]) + ' ' + fmt4(m[5]) + ')"';
    }

    async function convertWithModule(pdfium, input, options) {
        options = options || {};
        var pageNumber = Math.max(1, parseInt(options.page, 10) || 1);
        var background = options.background === null || options.background === undefined ? null : String(options.background);
        var data = input instanceof Uint8Array ? input : new Uint8Array(input);
        var raw = pdfium.pdfium;
        var mem = raw._malloc(data.length);
        if (!mem) throw new Error('OUT_OF_MEMORY');
        raw.HEAPU8.set(data, mem);

        var doc = 0, page = 0, textPage = 0, scratch = 0;
        var result = null;

        function u8(ptr, len) { return new Uint8Array(raw.HEAPU8.buffer, ptr, len); }
        function f32(ptr, n) { return Array.from(new Float32Array(raw.HEAPF32.buffer, ptr, n)); }
        function i32(ptr) { return new Int32Array(raw.HEAP32.buffer, ptr, 1)[0]; }
        function putZero(ptr, len) { raw.HEAPU8.fill(0, ptr, ptr + len); }

        try {
            doc = pdfium.FPDF_LoadMemDocument(mem, data.length, '');
            if (!doc) {
                var code = 0;
                try { code = pdfium.FPDF_GetLastError ? pdfium.FPDF_GetLastError() : 0; } catch (e) {}
                var err = new Error('PDF_LOAD_FAILED');
                err.code = code;
                throw err;
            }
            var pageCount = pdfium.FPDF_GetPageCount(doc);
            if (pageNumber > pageCount) {
                var pe = new Error('PAGE_OUT_OF_RANGE');
                pe.pageCount = pageCount;
                throw pe;
            }
            page = pdfium.FPDF_LoadPage(doc, pageNumber - 1);
            if (!page) throw new Error('PAGE_LOAD_FAILED');
            textPage = pdfium.FPDFText_LoadPage(page);
            scratch = raw._malloc(4096);
            putZero(scratch, 4096);

            var ptW = pdfium.FPDF_GetPageWidthF(page);
            var ptH = pdfium.FPDF_GetPageHeightF(page);
            if (!(ptW > 0) || !(ptH > 0)) throw new Error('PAGE_SIZE_INVALID');

            var body = [];
            var stats = { paths: 0, texts: 0, images: 0, shadings: 0, forms: 0 };
            var rasterFallback = !!options.raster;

            function getFill(obj) {
                var rp = scratch + 200, gp = scratch + 204, bp = scratch + 208, ap = scratch + 212;
                putZero(rp, 16);
                if (!pdfium.FPDFPageObj_GetFillColor(obj, rp, gp, bp, ap)) return null;
                return { r: i32(rp), g: i32(gp), b: i32(bp), a: i32(ap) };
            }

            function getStroke(obj) {
                var rp = scratch + 220, gp = scratch + 224, bp = scratch + 228, ap = scratch + 232;
                putZero(rp, 16);
                if (!pdfium.FPDFPageObj_GetStrokeColor(obj, rp, gp, bp, ap)) return null;
                return { r: i32(rp), g: i32(gp), b: i32(bp), a: i32(ap) };
            }

            function getMatrix(obj) {
                putZero(scratch, 24);
                if (!pdfium.FPDFPageObj_GetMatrix(obj, scratch)) return [1, 0, 0, 1, 0, 0];
                return f32(scratch, 6);
            }

            function strokeAttrs(obj) {
                var out = '';
                var sc = getStroke(obj);
                if (sc) {
                    out += ' stroke="' + hexColor(sc.r, sc.g, sc.b) + '"';
                    if (sc.a < 255) out += ' stroke-opacity="' + fmt(sc.a / 255) + '"';
                }
                var swp = scratch + 240;
                putZero(swp, 4);
                if (pdfium.FPDFPageObj_GetStrokeWidth(obj, swp)) {
                    var sw = f32(swp, 1)[0];
                    if (sw > 0) out += ' stroke-width="' + fmt4(sw) + '"';
                }
                var cap = pdfium.FPDFPageObj_GetLineCap(obj);
                if (cap === 1) out += ' stroke-linecap="round"';
                else if (cap === 2) out += ' stroke-linecap="square"';
                var join = pdfium.FPDFPageObj_GetLineJoin(obj);
                if (join === 1) out += ' stroke-linejoin="round"';
                else if (join === 2) out += ' stroke-linejoin="bevel"';
                var dc = pdfium.FPDFPageObj_GetDashCount(obj);
                if (dc > 0 && dc <= 128) {
                    putZero(scratch + 256, dc * 4 + 4);
                    if (pdfium.FPDFPageObj_GetDashArray(obj, scratch + 256, dc)) {
                        var arr = f32(scratch + 256, dc);
                        var str = [];
                        for (var i = 0; i < arr.length; i++) str.push(fmt4(arr[i]));
                        out += ' stroke-dasharray="' + str.join(' ') + '"';
                        if (pdfium.FPDFPageObj_GetDashPhase(obj, scratch + 1200)) {
                            var ph = f32(scratch + 1200, 1)[0];
                            if (ph) out += ' stroke-dashoffset="' + fmt4(ph) + '"';
                        }
                    }
                }
                return out;
            }

            function fillAttrs(obj, alternate) {
                var fc = getFill(obj);
                if (!fc || fc.a === 0) return ' fill="none"';
                var out = ' fill="' + hexColor(fc.r, fc.g, fc.b) + '"';
                if (fc.a < 255) out += ' fill-opacity="' + fmt(fc.a / 255) + '"';
                if (alternate) out += ' fill-rule="evenodd"';
                return out;
            }

            async function pathMarkup(obj, parentMatrix) {
                var matrix = matrixMul(parentMatrix, getMatrix(obj));
                var fillModePtr = scratch + 280, strokePtr = scratch + 284;
                putZero(fillModePtr, 8);
                if (!pdfium.FPDFPath_GetDrawMode(obj, fillModePtr, strokePtr)) return '';
                var fillMode = i32(fillModePtr);
                var hasStroke = i32(strokePtr) !== 0;
                var hasFill = fillMode > 0;
                if (!hasFill && !hasStroke) return '';
                var count = pdfium.FPDFPath_CountSegments(obj);
                if (count <= 0) return '';
                var parts = [];
                var bez = [];
                function flushBez() {
                    if (bez.length >= 3) {
                        for (var k = 0; k + 2 < bez.length; k += 3) {
                            parts.push('C' + fmt(bez[k][0]) + ' ' + fmt(bez[k][1]) + ' ' +
                                fmt(bez[k + 1][0]) + ' ' + fmt(bez[k + 1][1]) + ' ' +
                                fmt(bez[k + 2][0]) + ' ' + fmt(bez[k + 2][1]));
                        }
                    }
                    bez = [];
                }
                for (var s = 0; s < count; s++) {
                    var seg = pdfium.FPDFPath_GetPathSegment(obj, s);
                    if (!seg) continue;
                    var type = pdfium.FPDFPathSegment_GetType(seg);
                    putZero(scratch, 8);
                    if (!pdfium.FPDFPathSegment_GetPoint(seg, scratch, scratch + 4)) continue;
                    var pt = f32(scratch, 2);
                    var closed = pdfium.FPDFPathSegment_GetClose(seg);
                    if (type === 2) {
                        flushBez();
                        parts.push('M' + fmt(pt[0]) + ' ' + fmt(pt[1]));
                    } else if (type === 0) {
                        flushBez();
                        parts.push('L' + fmt(pt[0]) + ' ' + fmt(pt[1]));
                    } else if (type === 1) {
                        bez.push(pt);
                        if (bez.length === 3) flushBez();
                    }
                    if (closed) {
                        flushBez();
                        parts.push('Z');
                    }
                }
                flushBez();
                if (!parts.length) return '';
                var attrs = '';
                if (hasFill) attrs += fillAttrs(obj, fillMode === 1);
                else attrs += ' fill="none"';
                if (hasStroke) attrs += strokeAttrs(obj);
                var out = '<path d="' + parts.join('') + '"' + attrs + matrixAttr(pathScreenMatrix(matrix, ptH)) + '/>';
                stats.paths++;
                return out;
            }

            async function textMarkup(obj, parentMatrix) {
                if (!textPage) return '';
                var len = pdfium.FPDFTextObj_GetText(obj, textPage, 0, 0);
                if (!len || len > 400000) return '';
                var buf = raw._malloc(len + 4);
                if (!buf) return '';
                var text = '';
                try {
                    putZero(buf, len + 4);
                    var written = pdfium.FPDFTextObj_GetText(obj, textPage, buf, len + 4);
                    var useLen = written > 0 ? Math.min(written, len + 2) : len;
                    var bytes = u8(buf, useLen);
                    text = new TextDecoder('utf-16le').decode(bytes).replace(/\0+$/, '');
                } finally {
                    raw._free(buf);
                }
                if (!text) return '';
                var mode = pdfium.FPDFTextObj_GetTextRenderMode(obj);
                if (mode === 3) return '';
                var matrix = matrixMul(parentMatrix, getMatrix(obj));
                var fsPtr = scratch + 300;
                putZero(fsPtr, 4);
                var fontSize = 1;
                if (pdfium.FPDFTextObj_GetFontSize(obj, fsPtr)) {
                    var fsv = f32(fsPtr, 1)[0];
                    if (fsv > 0) fontSize = fsv;
                }
                var family = '';
                var font = pdfium.FPDFTextObj_GetFont(obj);
                if (font) {
                    putZero(scratch + 320, 132);
                    pdfium.FPDFFont_GetFamilyName(font, scratch + 320, 128);
                    var start = scratch + 320, end = start;
                    while (end < start + 128 && raw.HEAPU8[end] !== 0) end++;
                    family = new TextDecoder('utf-8').decode(u8(start, end - start));
                    if (!family) {
                        putZero(scratch + 320, 132);
                        pdfium.FPDFFont_GetBaseFontName(font, scratch + 320, 128);
                        end = start;
                        while (end < start + 128 && raw.HEAPU8[end] !== 0) end++;
                        family = new TextDecoder('utf-8').decode(u8(start, end - start));
                    }
                }
                family = family.replace(/^[A-Z]{6}\+/, '').replace(/["'<>&]/g, '').trim();
                var fontFamily = family ? family + ', sans-serif' : 'sans-serif';
                var sm = textScreenMatrix(matrix, ptH);
                var attrs = ' transform="matrix(' + fmt4(sm[0]) + ' ' + fmt4(sm[1]) + ' ' + fmt4(sm[2]) + ' ' +
                    fmt4(sm[3]) + ' ' + fmt4(sm[4]) + ' ' + fmt4(sm[5]) + ')"';
                attrs += ' font-family="' + escapeAttr(fontFamily) + '" font-size="' + fmt4(fontSize) + '"';
                var fillMode = mode === 0 || mode === 2 || mode === 4 || mode === 6 || mode > 7;
                var strokeMode = mode === 1 || mode === 2 || mode === 5 || mode === 6;
                if (fillMode) {
                    var fc = getFill(obj);
                    if (!fc) fc = { r: 0, g: 0, b: 0, a: 255 };
                    if (fc.a === 0) fillMode = false;
                    else {
                        attrs += ' fill="' + hexColor(fc.r, fc.g, fc.b) + '"';
                        if (fc.a < 255) attrs += ' fill-opacity="' + fmt(fc.a / 255) + '"';
                    }
                }
                if (!fillMode) attrs += ' fill="none"';
                if (strokeMode) {
                    var sc = getStroke(obj);
                    if (sc) {
                        attrs += ' stroke="' + hexColor(sc.r, sc.g, sc.b) + '"';
                        if (sc.a < 255) attrs += ' stroke-opacity="' + fmt(sc.a / 255) + '"';
                        var swp = scratch + 340;
                        putZero(swp, 4);
                        if (pdfium.FPDFPageObj_GetStrokeWidth(obj, swp)) {
                            var sw = f32(swp, 1)[0];
                            if (sw > 0) attrs += ' stroke-width="' + fmt4(sw) + '"';
                        }
                    }
                }
                attrs += ' xml:space="preserve">' + escapeXml(text);
                stats.texts++;
                return '<text' + attrs + '</text>';
            }

            async function imageMarkup(obj, parentMatrix) {
                var matrix = matrixMul(parentMatrix, getMatrix(obj));
                var bmp = pdfium.FPDFImageObj_GetBitmap(obj);
                if (!bmp) return '';
                var pngBase64 = '';
                try {
                    var w = pdfium.FPDFBitmap_GetWidth(bmp);
                    var h = pdfium.FPDFBitmap_GetHeight(bmp);
                    var stride = pdfium.FPDFBitmap_GetStride(bmp);
                    var fmtv = pdfium.FPDFBitmap_GetFormat(bmp);
                    var bufPtr = pdfium.FPDFBitmap_GetBuffer(bmp);
                    if (!w || !h || w * h > 60000000) return '';
                    var src = u8(bufPtr, Math.abs(stride) * h);
                    var rgba = new Uint8Array(w * h * 4);
                    var bpp = fmtv === 1 ? 1 : (fmtv === 2 ? 3 : 4);
                    var rowStride = Math.abs(stride);
                    for (var y = 0; y < h; y++) {
                        var srow = y * rowStride;
                        var drow = y * w * 4;
                        for (var x = 0; x < w; x++) {
                            var si = srow + x * bpp;
                            var di = drow + x * 4;
                            if (fmtv === 1) {
                                var g = src[si];
                                rgba[di] = g; rgba[di + 1] = g; rgba[di + 2] = g; rgba[di + 3] = 255;
                            } else if (fmtv === 2) {
                                rgba[di] = src[si + 2]; rgba[di + 1] = src[si + 1]; rgba[di + 2] = src[si]; rgba[di + 3] = 255;
                            } else if (fmtv === 3) {
                                rgba[di] = src[si + 2]; rgba[di + 1] = src[si + 1]; rgba[di + 2] = src[si]; rgba[di + 3] = 255;
                            } else {
                                rgba[di] = src[si + 2]; rgba[di + 1] = src[si + 1]; rgba[di + 2] = src[si]; rgba[di + 3] = src[si + 3];
                            }
                        }
                    }
                    pngBase64 = await encodePngBase64(w, h, rgba);
                } finally {
                    try { pdfium.FPDFBitmap_Destroy(bmp); } catch (e) {}
                }
                if (!pngBase64) return '';
                stats.images++;
                var href = 'data:image/png;base64,' + pngBase64;
                return '<image x="0" y="0" width="1" height="1" preserveAspectRatio="none"' + matrixAttr(imageScreenMatrix(matrix, ptH)) +
                    ' xlink:href="' + href + '"/>';
            }

            async function walkObjects(objList, count, getter, parentMatrix, depth) {
                if (depth > 12) return;
                for (var i = 0; i < count; i++) {
                    var obj = getter(i);
                    if (!obj) continue;
                    var type = pdfium.FPDFPageObj_GetType(obj);
                    if (type === 2) {
                        if (pdfium.FPDFPageObj_HasTransparency(obj)) {
                            var fc = getFill(obj), sc = getStroke(obj);
                            var fa = fc ? fc.a : 255, sa = sc ? sc.a : 255;
                            if (fa === 255 && sa === 255) rasterFallback = true;
                        }
                        var pm = await pathMarkup(obj, parentMatrix);
                        if (pm) body.push(pm);
                    } else if (type === 1) {
                        var tm = await textMarkup(obj, parentMatrix);
                        if (tm) body.push(tm);
                    } else if (type === 3) {
                        var im = await imageMarkup(obj, parentMatrix);
                        if (im) body.push(im);
                    } else if (type === 5) {
                        stats.forms++;
                        var fm = matrixMul(parentMatrix, getMatrix(obj));
                        var fcCount = pdfium.FPDFFormObj_CountObjects(obj);
                        await walkObjects(null, fcCount, function (idx) {
                            return pdfium.FPDFFormObj_GetObject(obj, idx);
                        }, fm, depth + 1);
                    } else if (type === 4) {
                        stats.shadings++;
                        rasterFallback = true;
                    } else {
                        rasterFallback = true;
                    }
                }
            }

            if (!pdfium.FPDFPage_GetRotation || pdfium.FPDFPage_GetRotation(page) === 0) {
                var objectCount = pdfium.FPDFPage_CountObjects(page);
                await walkObjects(null, objectCount, function (idx) {
                    return pdfium.FPDFPage_GetObject(page, idx);
                }, [1, 0, 0, 1, 0, 0], 0);
            } else {
                rasterFallback = true;
            }

            var pixelWidth, pixelHeight;
            if (options.pixelWidth && !options.pixelHeight) {
                pixelWidth = Math.max(1, Math.round(options.pixelWidth));
                pixelHeight = Math.max(1, Math.round(pixelWidth * ptH / ptW));
            } else if (options.pixelHeight && !options.pixelWidth) {
                pixelHeight = Math.max(1, Math.round(options.pixelHeight));
                pixelWidth = Math.max(1, Math.round(pixelHeight * ptW / ptH));
            } else {
                pixelWidth = options.pixelWidth ? Math.max(1, Math.round(options.pixelWidth)) : Math.round(ptW);
                pixelHeight = options.pixelHeight ? Math.max(1, Math.round(options.pixelHeight)) : Math.round(ptH);
            }
            var svgParts = [];
            svgParts.push('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="' +
                pixelWidth + '" height="' + pixelHeight + '" viewBox="0 0 ' + fmt4(ptW) + ' ' + fmt4(ptH) + '">');
            if (background) {
                svgParts.push('<rect x="0" y="0" width="' + fmt4(ptW) + '" height="' + fmt4(ptH) + '" fill="' +
                    escapeAttr(background) + '"/>');
            }
            if (rasterFallback) {
                var maxDim = Math.max(ptW, ptH);
                var scale = Math.max(1, Math.min(4, 2400 / maxDim));
                var rw = Math.max(1, Math.round(ptW * scale));
                var rh = Math.max(1, Math.round(ptH * scale));
                if (rw * rh > 16000000) {
                    var f2 = Math.sqrt(16000000 / (ptW * ptH));
                    rw = Math.max(1, Math.round(ptW * f2));
                    rh = Math.max(1, Math.round(ptH * f2));
                }
                var bmp = pdfium.FPDFBitmap_Create(rw, rh, 1);
                if (!bmp) throw new Error('RASTER_FAILED');
                var png64 = '';
                try {
                    var bgArg = background ? 0xFFFFFFFF : 0x00000000;
                    pdfium.FPDFBitmap_FillRect(bmp, 0, 0, rw, rh, bgArg);
                    pdfium.FPDF_RenderPageBitmap(bmp, page, 0, 0, rw, rh, 0, 0);
                    var stride = pdfium.FPDFBitmap_GetStride(bmp);
                    var fmtv = pdfium.FPDFBitmap_GetFormat(bmp);
                    var bufPtr = pdfium.FPDFBitmap_GetBuffer(bmp);
                    var src = u8(bufPtr, Math.abs(stride) * rh);
                    var rgba = new Uint8Array(rw * rh * 4);
                    var bpp = fmtv === 1 ? 1 : (fmtv === 2 ? 3 : 4);
                    var rs = Math.abs(stride);
                    for (var y = 0; y < rh; y++) {
                        var srow = y * rs, drow = y * rw * 4;
                        for (var x = 0; x < rw; x++) {
                            var si = srow + x * bpp, di = drow + x * 4;
                            if (fmtv === 1) {
                                var g = src[si]; rgba[di] = g; rgba[di + 1] = g; rgba[di + 2] = g; rgba[di + 3] = 255;
                            } else if (fmtv === 2) {
                                rgba[di] = src[si + 2]; rgba[di + 1] = src[si + 1]; rgba[di + 2] = src[si]; rgba[di + 3] = 255;
                            } else if (fmtv === 3) {
                                rgba[di] = src[si + 2]; rgba[di + 1] = src[si + 1]; rgba[di + 2] = src[si]; rgba[di + 3] = 255;
                            } else {
                                rgba[di] = src[si + 2]; rgba[di + 1] = src[si + 1]; rgba[di + 2] = src[si]; rgba[di + 3] = src[si + 3];
                            }
                        }
                    }
                    png64 = await encodePngBase64(rw, rh, rgba);
                } finally {
                    try { pdfium.FPDFBitmap_Destroy(bmp); } catch (e) {}
                }
                svgParts.push('<image x="0" y="0" width="' + fmt4(ptW) + '" height="' + fmt4(ptH) +
                    '" preserveAspectRatio="none" xlink:href="data:image/png;base64,' + png64 + '"/>');
            } else {
                svgParts.push(body.join(''));
            }
            svgParts.push('</svg>');

            result = {
                svg: svgParts.join(''),
                width: pixelWidth,
                height: pixelHeight,
                ptWidth: ptW,
                ptHeight: ptH,
                pageCount: pageCount,
                rasterized: rasterFallback,
                stats: stats
            };
        } finally {
            if (scratch) { try { raw._free(scratch); } catch (e) {} }
            if (textPage) { try { pdfium.FPDFText_ClosePage(textPage); } catch (e) {} }
            if (page) { try { pdfium.FPDF_ClosePage(page); } catch (e) {} }
            if (doc) { try { pdfium.FPDF_CloseDocument(doc); } catch (e) {} }
            if (mem) { try { raw._free(mem); } catch (e) {} }
        }
        return result;
    }

    async function convert(input, options) {
        var pdfium = await ensureEngine();
        return convertWithModule(pdfium, input, options);
    }

    global.PdfToSvg = {
        convert: convert,
        convertWithModule: convertWithModule,
        ensureEngine: ensureEngine
    };
})(typeof window !== 'undefined' ? window : globalThis);