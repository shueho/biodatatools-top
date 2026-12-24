
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["046"] = { zh: {"s1":"SVG解析失败：","s2":"未找到 <svg> 根元素","s3":"❌ 内容为空，请选择文件或粘贴SVG源码。","s4":"✅ 已解析SVG：原始尺寸 ","s5":"已解析SVG","s6":"❌ 请选择文件。","s7":"❌ 文件读取失败。","s11":"（物理尺寸约 ","s12":" pt）","s13":"（DPI：","s14":"）","s15":"导出像素：","s16":"SVG图像渲染失败","s17":"Canvas导出失败","s18":"❌ 请先导入SVG。","s19":"❌ 导出尺寸过大（","s20":"），请减小尺寸后重试。","s21":"❌ 单边尺寸不能超过16384 px。","s22":"导出中...","s23":"未能生成导出文件","s24":"，DPI ","s25":"✅ 已导出","s26":"（","s27":"）","s28":"已导出","s29":"❌ 导出失败：","s30":"❌ 请选择文件或粘贴SVG源码。","s31":"该SVG含暂不支持的元素（滤镜/位图/引用），已改为位图PDF：","s34":"在线库加载失败或该SVG不兼容，已改用内置矢量模式："}, en: {"s1":"SVG parsing failed: ","s2":"<svg> root element not found","s3":"❌ Content is empty. Please choose a file or paste SVG source.","s4":"✅ SVG parsed: original size ","s5":"SVG parsed","s6":"❌ Please choose a file.","s7":"❌ File read failed.","s11":" (physical size approx. ","s12":" pt)","s13":" (DPI: ","s14":")","s15":"Export pixels: ","s16":"SVG image rendering failed","s17":"Canvas export failed","s18":"❌ Please import an SVG first.","s19":"❌ Export size is too large (","s20":"). Please reduce the size and try again.","s21":"❌ Each side must not exceed 16384 px.","s22":"Exporting...","s23":"Failed to generate export file","s24":", DPI ","s25":"✅ Exported ","s26":" (","s27":")","s28":"Exported ","s29":"❌ Export failed: ","s30":"❌ Please choose a file or paste SVG source.","s31":"The SVG contains unsupported elements (filters/raster/references); exported as raster PDF: ","s34":"Online library failed to load or the SVG is incompatible; used the built-in vector mode instead: "} };

const __i18nT = window.SITE_I18N.t.bind(null, "046");
(function () {
            'use strict';

            const svgFile = document.getElementById('svgFile');
            const svgText = document.getElementById('svgText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');

            const formatSelect = document.getElementById('formatSelect');
            const sizeModeSelect = document.getElementById('sizeModeSelect');
            const scaleInput = document.getElementById('scaleInput');
            const widthInput = document.getElementById('widthInput');
            const dpiInput = document.getElementById('dpiInput');
            const bgColorInput = document.getElementById('bgColorInput');
            const transparentBg = document.getElementById('transparentBg');

            const scaleLabel = document.getElementById('scaleLabel');
            const widthLabel = document.getElementById('widthLabel');
            const dpiLabel = document.getElementById('dpiLabel');
            const bgLabel = document.getElementById('bgLabel');
            const transparentLabel = document.getElementById('transparentLabel');
            const sizePreview = document.getElementById('sizePreview');

            const exportBtn = document.getElementById('exportBtn');
            const resultMsg = document.getElementById('resultMsg');
            const previewArea = document.getElementById('previewArea');
            const previewBox = document.getElementById('previewBox');
            const emptyPreview = document.getElementById('emptyPreview');

            const EXAMPLE = [
                '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">',
                '  <defs>',
                '    <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">',
                '      <stop offset="0%" stop-color="#4773AA"/>',
                '      <stop offset="100%" stop-color="#1f4068"/>',
                '    </linearGradient>',
                '  </defs>',
                '  <rect x="0" y="0" width="400" height="300" fill="#f0f4f8"/>',
                '  <circle cx="120" cy="140" r="70" fill="url(#g1)" opacity="0.9"/>',
                '  <rect x="200" y="70" width="160" height="140" rx="14" fill="#4773AA" opacity="0.8"/>',
                '  <text x="200" y="262" font-family="Arial, sans-serif" font-size="20" fill="#1f4068" text-anchor="middle">SVG → PNG / JPG / PDF</text>',
                '</svg>'
            ].join('\n');

            const CRC_TABLE = (function () {
                const table = new Uint32Array(256);
                for (let n = 0; n < 256; n++) {
                    let c = n;
                    for (let k = 0; k < 8; k++) {
                        c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
                    }
                    table[n] = c >>> 0;
                }
                return table;
            })();

            function crc32(bytes) {
                let c = 0xFFFFFFFF;
                for (let i = 0; i < bytes.length; i++) {
                    c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
                }
                return (c ^ 0xFFFFFFFF) >>> 0;
            }

            let state = {
                svgText: '',
                origW: 0,
                origH: 0,
                baseW: 0,
                baseH: 0,
                physWIn: 0,
                physHIn: 0,
                filename: ''
            };

            function showMsg(el, msg, type) {
                el.innerHTML = '<span class="' + type + '">' + msg + '</span>';
                setTimeout(function () {
                    if (el.innerHTML === '<span class="' + type + '">' + msg + '</span>') el.innerHTML = '';
                }, 8000);
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function escapeHtml(s) {
                if (s === null || s === undefined) return '';
                return String(s).replace(/[&<>"]/g, function (m) {
                    if (m === '&') return '&amp;';
                    if (m === '<') return '&lt;';
                    if (m === '>') return '&gt;';
                    if (m === '"') return '&quot;';
                    return m;
                });
            }

            function parseSvgLength(raw) {
                if (!raw) return null;
                const match = String(raw).trim().match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*([a-z%]*)$/i);
                if (!match) return null;
                const value = parseFloat(match[1]);
                if (!isFinite(value) || value <= 0) return null;
                const unit = (match[2] || 'px').toLowerCase();
                const toPx = { px: 1, in: 96, cm: 96 / 2.54, mm: 96 / 25.4, pt: 96 / 72, pc: 16, q: 96 / 101.6 };
                if (!Object.prototype.hasOwnProperty.call(toPx, unit)) return null;
                const px = value * toPx[unit];
                return { px: px, inch: px / 96, physical: unit !== 'px' };
            }

            function parseSvgText(text) {
                const parser = new DOMParser();
                const doc = parser.parseFromString(text, 'image/svg+xml');
                const err = doc.querySelector('parsererror');
                if (err) throw new Error(__i18nT('s1') + err.textContent.split('\n')[0]);

                const svgEl = doc.querySelector('svg');
                if (!svgEl) throw new Error(__i18nT('s2'));

                if (!svgEl.getAttribute('xmlns')) {
                    svgEl.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
                }

                let vbW = 0, vbH = 0;
                const vb = svgEl.getAttribute('viewBox');
                if (vb) {
                    const parts = vb.replace(/,/g, ' ').trim().split(/\s+/).map(Number);
                    if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
                        vbW = parts[2];
                        vbH = parts[3];
                    }
                }

                const widthInfo = parseSvgLength(svgEl.getAttribute('width'));
                const heightInfo = parseSvgLength(svgEl.getAttribute('height'));
                let physWIn = widthInfo && widthInfo.physical ? widthInfo.inch : 0;
                let physHIn = heightInfo && heightInfo.physical ? heightInfo.inch : 0;
                if (physWIn && !physHIn) {
                    if ((vbW && vbH) || (widthInfo && heightInfo)) {
                        const ratioH = vbW && vbH ? vbH / vbW : heightInfo.px / widthInfo.px;
                        physHIn = physWIn * ratioH;
                    }
                } else if (physHIn && !physWIn) {
                    if ((vbW && vbH) || (widthInfo && heightInfo)) {
                        const ratioW = vbW && vbH ? vbW / vbH : widthInfo.px / heightInfo.px;
                        physWIn = physHIn * ratioW;
                    }
                }
                if (!physWIn || !physHIn) {
                    physWIn = 0;
                    physHIn = 0;
                }

                let baseW = 0, baseH = 0;
                if (physWIn && physHIn) {
                    baseW = physWIn * 96;
                    baseH = physHIn * 96;
                } else if (vbW && vbH) {
                    baseW = vbW;
                    baseH = vbH;
                } else {
                    if (widthInfo) baseW = widthInfo.px;
                    if (heightInfo) baseH = heightInfo.px;
                }

                if (!baseW || !baseH) {
                    baseW = 800;
                    baseH = 600;
                }

                if (!svgEl.getAttribute('width')) svgEl.setAttribute('width', String(baseW));
                if (!svgEl.getAttribute('height')) svgEl.setAttribute('height', String(baseH));

                const normalized = new XMLSerializer().serializeToString(svgEl);
                return {
                    svgText: normalized,
                    baseW: baseW,
                    baseH: baseH,
                    physWIn: physWIn,
                    physHIn: physHIn
                };
            }

            function computeOrigSize() {
                if (state.physWIn > 0 && state.physHIn > 0) {
                    const dpi = getDpi();
                    return { w: state.physWIn * dpi, h: state.physHIn * dpi };
                }
                return { w: state.baseW || 800, h: state.baseH || 600 };
            }

            function syncOrigSizeFromDpi() {
                const size = computeOrigSize();
                state.origW = size.w;
                state.origH = size.h;
            }

            function loadFromText(text, filename) {
                if (!text || !text.trim()) {
                    showMsg(msgTip, __i18nT('s3'), 'error');
                    return;
                }
                let parsed;
                try {
                    parsed = parseSvgText(text);
                } catch (e) {
                    showMsg(msgTip, '❌ ' + e.message, 'error');
                    return;
                }

                state.svgText = parsed.svgText;
                state.baseW = parsed.baseW;
                state.baseH = parsed.baseH;
                state.physWIn = parsed.physWIn;
                state.physHIn = parsed.physHIn;
                syncOrigSizeFromDpi();
                state.filename = filename || '';

                renderPreview();
                refreshSizePreview();
                clearResultMsg();
                exportBtn.disabled = false;

                msgTip.innerHTML = '';
                toast(__i18nT('s4') + Math.round(state.origW) + ' × ' + Math.round(state.origH) + ' px');
            }

            function loadFromFile() {
                const file = svgFile.files && svgFile.files[0];
                if (!file) {
                    showMsg(msgTip, __i18nT('s6'), 'error');
                    return;
                }
                const reader = new FileReader();
                reader.onload = function (e) {
                    loadFromText(e.target.result, file.name);
                };
                reader.onerror = function () {
                    showMsg(msgTip, __i18nT('s7'), 'error');
                };
                reader.readAsText(file);
            }

            function loadExample() {
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                switchInput();
                svgText.value = EXAMPLE;
                loadFromText(EXAMPLE, '');
            }

            function renderPreview() {
                previewArea.style.display = 'block';
                emptyPreview.style.display = 'none';

                previewBox.innerHTML = '';
                const wrap = document.createElement('div');
                wrap.style.width = '100%';
                wrap.style.maxWidth = '100%';
                wrap.style.display = 'flex';
                wrap.style.justifyContent = 'center';
                wrap.innerHTML = state.svgText;

                const svgEl = wrap.querySelector('svg');
                if (svgEl && state.baseW > 0 && state.baseH > 0) {
                    const MIN_PREVIEW_WIDTH = 320;
                    const MIN_PREVIEW_HEIGHT = 200;
                    const MAX_PREVIEW_HEIGHT = 480;
                    const boxStyle = window.getComputedStyle(previewBox);
                    const padX = (parseFloat(boxStyle.paddingLeft) || 0) + (parseFloat(boxStyle.paddingRight) || 0);
                    const boxWidth = previewBox.clientWidth > padX ? previewBox.clientWidth - padX : 800;
                    const fitScale = Math.min(boxWidth / state.baseW, MAX_PREVIEW_HEIGHT / state.baseH);
                    const minScale = Math.max(MIN_PREVIEW_WIDTH / state.baseW, MIN_PREVIEW_HEIGHT / state.baseH);
                    let previewScale = Math.min(fitScale, Math.max(1, minScale));
                    if (!isFinite(previewScale) || previewScale <= 0) previewScale = 1;
                    const previewW = Math.max(1, Math.round(state.baseW * previewScale));
                    const previewH = Math.max(1, Math.round(state.baseH * previewScale));
                    svgEl.setAttribute('width', String(previewW));
                    svgEl.setAttribute('height', String(previewH));
                    svgEl.style.maxWidth = '100%';
                    svgEl.style.height = 'auto';
                    svgEl.style.display = 'block';
                    svgEl.style.flexShrink = '0';
                    svgEl.style.background = '#ffffff';
                }
                previewBox.appendChild(wrap);

            }

            function clearResultMsg() {
                resultMsg.innerHTML = '';
            }

            function getDpi() {
                let dpi = parseInt(dpiInput.value, 10);
                if (isNaN(dpi) || dpi < 36) dpi = 300;
                if (dpi > 1200) dpi = 1200;
                return dpi;
            }

            function calcExportSize() {
                const origW = state.origW || 800;
                const origH = state.origH || 600;
                const mode = sizeModeSelect.value;
                if (mode === 'scale') {
                    let scale = parseFloat(scaleInput.value);
                    if (isNaN(scale) || scale <= 0) scale = 1;
                    scale = Math.max(0.1, Math.min(20, scale));
                    return {
                        w: Math.max(1, Math.round(origW * scale)),
                        h: Math.max(1, Math.round(origH * scale))
                    };
                } else {
                    let targetW = parseInt(widthInput.value, 10);
                    if (isNaN(targetW) || targetW < 1) targetW = 1920;
                    const h = Math.round(targetW * origH / origW);
                    return { w: Math.max(1, targetW), h: Math.max(1, h) };
                }
            }

            function calcPhysicalSize(w, h) {
                const dpi = getDpi();
                return {
                    wPt: w / dpi * 72,
                    hPt: h / dpi * 72
                };
            }

            const PDF_LIB_SOURCES = {
                jspdf: [
                    'https://cdn.jsdmirror.com/npm/jspdf@2.5.2/dist/jspdf.umd.min.js',
                    'https://cdn.bootcdn.net/ajax/libs/jspdf/2.5.2/jspdf.umd.min.js',
                    'https://cdn.staticfile.org/jspdf/2.5.2/jspdf.umd.min.js'
                ],
                svg2pdf: [
                    'https://cdn.jsdmirror.com/npm/svg2pdf.js@2.2.3/dist/svg2pdf.umd.min.js',
                    'https://unpkg.com/svg2pdf.js@2.2.3/dist/svg2pdf.umd.min.js',
                    'https://cdn.jsdmirror.com/npm/svg2pdf.js@2.2.3/dist/svg2pdf.umd.js'
                ]
            };

            function loadScriptTag(url) {
                return new Promise(function (resolve, reject) {
                    const tag = document.createElement('script');
                    tag.src = url;
                    tag.async = true;
                    tag.onload = function () { resolve(); };
                    tag.onerror = function () { reject(new Error('load failed: ' + url)); };
                    document.head.appendChild(tag);
                });
            }

            async function loadFromMirrors(urls) {
                let lastError = null;
                for (let i = 0; i < urls.length; i++) {
                    try {
                        await loadScriptTag(urls[i]);
                        return;
                    } catch (e) {
                        lastError = e;
                    }
                }
                throw lastError || new Error('load failed');
            }

            let libPromise = null;

            function ensurePdfLibs() {
                if (window.jspdf && window.jspdf.jsPDF && window.svg2pdf) return Promise.resolve();
                if (!libPromise) {
                    libPromise = (async function () {
                        if (!(window.jspdf && window.jspdf.jsPDF)) {
                            await loadFromMirrors(PDF_LIB_SOURCES.jspdf);
                        }
                        if (!window.svg2pdf) {
                            await loadFromMirrors(PDF_LIB_SOURCES.svg2pdf);
                        }
                    })();
                    libPromise.catch(function () {
                        libPromise = null;
                    });
                }
                return libPromise;
            }

            async function buildPdfWithLibs(svgText, wPt, hPt, bg) {
                const host = document.createElement('div');
                host.setAttribute('style', 'position:fixed;left:-100000px;top:0;width:' + wPt +
                    'pt;height:' + hPt + 'pt;opacity:0;pointer-events:none;overflow:hidden;');
                host.innerHTML = svgText;
                document.body.appendChild(host);
                try {
                    const el = host.querySelector('svg');
                    if (!el) throw new Error(__i18nT('s2'));
                    const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT, null);
                    let tn = walker.nextNode();
                    while (tn) {
                        if (/[\u2212\u2010\u2011\u2012\u2013\u2014]/.test(tn.nodeValue)) {
                            tn.nodeValue = tn.nodeValue.replace(/[\u2212\u2010\u2011\u2012\u2013\u2014]/g, '-');
                        }
                        tn = walker.nextNode();
                    }
                    el.setAttribute('width', wPt + 'pt');
                    el.setAttribute('height', hPt + 'pt');
                    const Ctor = window.jspdf.jsPDF;
                    const doc = new Ctor({
                        orientation: wPt > hPt ? 'landscape' : 'portrait',
                        unit: 'pt',
                        format: [wPt, hPt],
                        compress: true
                    });
                    if (doc.internal.pageSize.width !== wPt || doc.internal.pageSize.height !== hPt) {
                        doc.internal.pageSize.width = wPt;
                        doc.internal.pageSize.height = hPt;
                    }
                    if (bg) {
                        doc.setFillColor(bg);
                        doc.rect(0, 0, wPt, hPt, 'F');
                    }
                    const svg2pdfFn = window.svg2pdf && (window.svg2pdf.svg2pdf || window.svg2pdf.default);
                    const convert = typeof svg2pdfFn === 'function' ? svg2pdfFn : window.svg2pdf;
                    if (typeof convert !== 'function') throw new Error('svg2pdf unavailable');
                    await convert(el, doc, { x: 0, y: 0, width: wPt, height: hPt });
                    return doc.output('blob');
                } finally {
                    document.body.removeChild(host);
                }
            }

            function isPdfFormat(f) {
                return f === 'pdf' || f === 'pdfjs';
            }

            function refreshSizePreview() {
                if (!sizePreview) return;
                if (!state.svgText) {
                    sizePreview.textContent = '';
                    return;
                }
                const size = calcExportSize();
                const format = formatSelect.value;
                let extra = '';
                if (isPdfFormat(format)) {
                    const p = calcPhysicalSize(size.w, size.h);
                    extra = __i18nT('s11') + p.wPt.toFixed(1) + ' × ' + p.hPt.toFixed(1) + __i18nT('s12');
                } else if (format === 'png' || format === 'jpg' || format === 'tiff') {
                    extra = __i18nT('s13') + getDpi() + __i18nT('s14');
                }
                sizePreview.textContent = __i18nT('s15') + size.w + ' × ' + size.h + ' px ' + extra;
            }

            function onFormatChange() {
                const f = formatSelect.value;
                const isRaster = (f === 'png' || f === 'jpg' || f === 'webp' || f === 'tiff');
                const isPDF = isPdfFormat(f);
                const supportsTransparent = (f === 'png' || f === 'webp');
                const supportsDpi = (f === 'png' || f === 'jpg' || f === 'tiff' || isPDF);

                dpiLabel.style.display = supportsDpi ? 'inline-flex' : 'none';
                transparentLabel.style.display = supportsTransparent ? 'inline-flex' : 'none';
                if (!supportsTransparent) transparentBg.checked = false;
                bgLabel.style.display = isRaster || isPDF ? 'inline-flex' : 'none';

                refreshSizePreview();
            }

            function onSizeModeChange() {
                const mode = sizeModeSelect.value;
                scaleLabel.style.display = (mode === 'scale') ? 'inline-flex' : 'none';
                widthLabel.style.display = (mode === 'width') ? 'inline-flex' : 'none';
                refreshSizePreview();
            }

            function svgToImage(svgString) {
                return new Promise(function (resolve, reject) {
                    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
                    const url = URL.createObjectURL(blob);
                    const img = new Image();
                    img.onload = function () {
                        URL.revokeObjectURL(url);
                        resolve(img);
                    };
                    img.onerror = function () {
                        URL.revokeObjectURL(url);
                        reject(new Error(__i18nT('s16')));
                    };
                    img.src = url;
                });
            }

            async function renderToCanvas(targetW, targetH) {
                const img = await svgToImage(state.svgText);
                const canvas = document.createElement('canvas');
                canvas.width = targetW;
                canvas.height = targetH;
                const ctx = canvas.getContext('2d');

                const format = formatSelect.value;
                const wantTransparent = transparentBg.checked &&
                    (format === 'png' || format === 'webp');

                if (!wantTransparent) {
                    ctx.fillStyle = bgColorInput.value || '#ffffff';
                    ctx.fillRect(0, 0, targetW, targetH);
                }

                ctx.drawImage(img, 0, 0, targetW, targetH);
                return canvas;
            }

            function canvasToBlob(canvas, mime, quality) {
                return new Promise(function (resolve, reject) {
                    canvas.toBlob(function (blob) {
                        if (blob) resolve(blob);
                        else reject(new Error(__i18nT('s17')));
                    }, mime, quality);
                });
            }

            function findPngChunk(buf, type) {
                let pos = 8;
                while (pos + 8 <= buf.length) {
                    const len = (buf[pos] << 24) | (buf[pos + 1] << 16) |
                        (buf[pos + 2] << 8) | buf[pos + 3];
                    const t = String.fromCharCode(buf[pos + 4], buf[pos + 5],
                        buf[pos + 6], buf[pos + 7]);
                    if (t === type) return { start: pos, length: len >>> 0 };
                    pos += 12 + (len >>> 0);
                }
                return null;
            }

            function buildPngPhysChunk(dpi) {
                const ppm = Math.round(dpi / 0.0254);
                const chunk = new Uint8Array(21);
                const dv = new DataView(chunk.buffer);
                dv.setUint32(0, 9);
                chunk[4] = 0x70; chunk[5] = 0x48; chunk[6] = 0x59; chunk[7] = 0x73;
                dv.setUint32(8, ppm);
                dv.setUint32(12, ppm);
                chunk[16] = 1;
                dv.setUint32(17, crc32(chunk.subarray(4, 17)));
                return chunk;
            }

            async function applyPngDpi(blob, dpi) {
                const buf = new Uint8Array(await blob.arrayBuffer());
                if (buf.length < 33 || buf[0] !== 0x89 || buf[1] !== 0x50) return blob;
                const chunk = buildPngPhysChunk(dpi);
                const found = findPngChunk(buf, 'pHYs');
                if (found) {
                    const cut = found.start + 12 + found.length;
                    return new Blob([buf.subarray(0, found.start), chunk, buf.subarray(cut)],
                        { type: 'image/png' });
                }
                const insertAt = 33;
                return new Blob([buf.subarray(0, insertAt), chunk, buf.subarray(insertAt)],
                    { type: 'image/png' });
            }

            function buildJfifApp0(dpi) {
                const app0 = new Uint8Array(18);
                app0[0] = 0xFF; app0[1] = 0xE0;
                app0[2] = 0x00; app0[3] = 0x10;
                app0[4] = 0x4A; app0[5] = 0x46; app0[6] = 0x49;
                app0[7] = 0x46; app0[8] = 0x00;
                app0[9] = 0x01; app0[10] = 0x01;
                app0[11] = 0x01;
                app0[12] = (dpi >> 8) & 0xFF; app0[13] = dpi & 0xFF;
                app0[14] = (dpi >> 8) & 0xFF; app0[15] = dpi & 0xFF;
                app0[16] = 0x00; app0[17] = 0x00;
                return app0;
            }

            async function applyJpegDpi(blob, dpi) {
                const buf = new Uint8Array(await blob.arrayBuffer());
                if (buf.length < 4 || buf[0] !== 0xFF || buf[1] !== 0xD8) return blob;

                const hasJfif = buf.length >= 18 &&
                    buf[2] === 0xFF && buf[3] === 0xE0 &&
                    buf[4] === 0x00 && buf[5] === 0x10 &&
                    buf[6] === 0x4A && buf[7] === 0x46 &&
                    buf[8] === 0x49 && buf[9] === 0x46 &&
                    buf[10] === 0x00;

                if (hasJfif) {
                    const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
                    buf[13] = 0x01;
                    dv.setUint16(14, dpi);
                    dv.setUint16(16, dpi);
                    return new Blob([buf], { type: 'image/jpeg' });
                }

                const app0 = buildJfifApp0(dpi);
                return new Blob([buf.subarray(0, 2), app0, buf.subarray(2)],
                    { type: 'image/jpeg' });
            }

            function createPDF(jpegBytes, imgW, imgH, pageW, pageH) {
                const encoder = new TextEncoder();
                const chunks = [];
                const offsets = [0];
                let totalLength = 0;

                function addStr(s) {
                    const b = encoder.encode(s);
                    chunks.push(b);
                    totalLength += b.length;
                }
                function addBytes(b) {
                    chunks.push(b);
                    totalLength += b.length;
                }
                function offsetNow() { return totalLength; }

                const header = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2D, 0x31, 0x2E, 0x34, 0x0A, 0x25, 0xFF, 0xFF, 0xFF, 0xFF, 0x0A]);
                addBytes(header);

                offsets.push(offsetNow());
                addStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

                offsets.push(offsetNow());
                addStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

                offsets.push(offsetNow());
                addStr('3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' +
                    pageW.toFixed(3) + ' ' + pageH.toFixed(3) +
                    '] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n');

                offsets.push(offsetNow());
                addStr('4 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + imgW +
                    ' /Height ' + imgH +
                    ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' +
                    jpegBytes.length + ' >>\nstream\n');
                addBytes(jpegBytes);
                addStr('\nendstream\nendobj\n');

                const contentStr = 'q\n' + pageW.toFixed(3) + ' 0 0 ' + pageH.toFixed(3) +
                    ' 0 0 cm\n/Im0 Do\nQ';
                const contentBytes = encoder.encode(contentStr);
                offsets.push(offsetNow());
                addStr('5 0 obj\n<< /Length ' + contentBytes.length + ' >>\nstream\n');
                addBytes(contentBytes);
                addStr('\nendstream\nendobj\n');

                const xrefOffset = offsetNow();
                let xref = 'xref\n0 6\n0000000000 65535 f \n';
                for (let i = 1; i <= 5; i++) {
                    xref += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
                }
                addStr(xref);
                addStr('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' +
                    xrefOffset + '\n%%EOF\n');

                return new Blob(chunks, { type: 'application/pdf' });
            }

            
            async function doExport() {
                if (!state.svgText) {
                    showMsg(resultMsg, __i18nT('s18'), 'error');
                    return;
                }

                const format = formatSelect.value;
                const size = calcExportSize();

                if (size.w * size.h > 268435456) {
                    showMsg(resultMsg, __i18nT('s19') + size.w + ' × ' + size.h +
                        __i18nT('s20'), 'error');
                    return;
                }
                if (size.w > 16384 || size.h > 16384) {
                    showMsg(resultMsg, __i18nT('s21'), 'error');
                    return;
                }

                exportBtn.disabled = true;
                const oldText = exportBtn.textContent;
                exportBtn.textContent = __i18nT('s22');
                resultMsg.innerHTML = '';

                try {
                    const phys = calcPhysicalSize(size.w, size.h);

                    let blob = null;
                    let vectorNote = '';
                    const ext = isPdfFormat(format) ? 'pdf' : (format === 'tiff' ? 'tif' : format);
                    const filename = 'converted.' + ext;
                    const dpi = getDpi();

                    if (format === 'pdfjs') {
                        try {
                            await ensurePdfLibs();
                            blob = await buildPdfWithLibs(state.svgText, phys.wPt, phys.hPt, bgColorInput.value || '#ffffff');
                        } catch (libErr) {
                            console.warn(libErr);
                            vectorNote = __i18nT('s34');
                        }
                    }

                    if (!blob && (format === 'pdf' || format === 'pdfjs') && window.SvgToPdf) {
                        try {
                            const bytes = window.SvgToPdf.convert(state.svgText, {
                                widthPt: phys.wPt,
                                heightPt: phys.hPt,
                                background: bgColorInput.value || '#ffffff'
                            });
                            blob = new Blob([bytes], { type: 'application/pdf' });
                        } catch (ve) {
                            console.warn(ve);
                            vectorNote = __i18nT('s31');
                        }
                    }

                    if (!blob) {
                        const canvas = await renderToCanvas(size.w, size.h);

                        if (format === 'png') {
                            blob = await canvasToBlob(canvas, 'image/png');
                            blob = await applyPngDpi(blob, dpi);
                        } else if (format === 'jpg') {
                            blob = await canvasToBlob(canvas, 'image/jpeg', 0.92);
                            blob = await applyJpegDpi(blob, dpi);
                        } else if (format === 'webp') {
                            blob = await canvasToBlob(canvas, 'image/webp', 0.92);
                        } else if (format === 'tiff') {
                            blob = await canvasToTiffBlob(canvas, { dpi: dpi });
                        } else if (format === 'pdf' || format === 'pdfjs') {
                            const jpegBlob = await canvasToBlob(canvas, 'image/jpeg', 0.92);
                            const jpegBytes = new Uint8Array(await jpegBlob.arrayBuffer());
                            blob = createPDF(jpegBytes, size.w, size.h, phys.wPt, phys.hPt);
                        }
                    }

                    if (!blob) throw new Error(__i18nT('s23'));

                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = filename;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);

                    let extra = '';
                    if (format === 'png' || format === 'jpg' || format === 'tiff') {
                        extra = __i18nT('s24') + dpi;
                    }
                    showMsg(resultMsg, vectorNote + __i18nT('s25') + filename + __i18nT('s26') + size.w + ' × ' +
                        size.h + ' px' + extra + __i18nT('s27'), vectorNote ? 'error' : 'success');
                    toast(__i18nT('s28') + ext.toUpperCase());
                } catch (e) {
                    console.error(e);
                    showMsg(resultMsg, __i18nT('s29') + (e.message || e), 'error');
                } finally {
                    exportBtn.textContent = oldText;
                    exportBtn.disabled = false;
                }
            }

            window.switchInput = function () {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    svgFile.disabled = false;
                    svgText.disabled = true;
                    svgText.value = '';
                } else {
                    svgFile.disabled = true;
                    svgFile.value = '';
                    svgText.disabled = false;
                }

                state = { svgText: '', origW: 0, origH: 0, baseW: 0, baseH: 0, physWIn: 0, physHIn: 0, filename: '' };
                previewArea.style.display = 'none';
                emptyPreview.style.display = 'block';
                previewBox.innerHTML = '';
                if (sizePreview) sizePreview.textContent = '';
                exportBtn.disabled = true;
                msgTip.innerHTML = '';
                resultMsg.innerHTML = '';
            };

            svgFile.addEventListener('change', function (e) {
                if (!e.target.files || e.target.files.length === 0) return;
                loadFromFile();
            });

            svgText.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    loadFromText(svgText.value, '');
                }
            });

            loadBtn.addEventListener('click', function () {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    if (!svgFile.files || svgFile.files.length === 0) {
                        if (svgText.value.trim()) { loadFromText(svgText.value, ''); return; }
                        showMsg(msgTip, __i18nT('s30'), 'error');
                        return;
                    }
                    loadFromFile();
                } else {
                    loadFromText(svgText.value, '');
                }
            });

            exampleBtn.addEventListener('click', loadExample);

            formatSelect.addEventListener('change', onFormatChange);
            sizeModeSelect.addEventListener('change', onSizeModeChange);
            scaleInput.addEventListener('input', refreshSizePreview);
            widthInput.addEventListener('input', refreshSizePreview);
            dpiInput.addEventListener('input', function () {
                if (state.physWIn > 0 && state.physHIn > 0) syncOrigSizeFromDpi();
                refreshSizePreview();
            });

            exportBtn.addEventListener('click', doExport);

            switchInput();
            onFormatChange();
            onSizeModeChange();
            const incomingParams = new URLSearchParams(window.location.search);
            if (incomingParams.get('from') === 'bioart') {
                let incomingRaw = null;
                try {
                    incomingRaw = window.localStorage.getItem('bioartSvgTransfer');
                    window.localStorage.removeItem('bioartSvgTransfer');
                } catch (e) {
                }
                let incomingPayload = null;
                if (incomingRaw) {
                    try {
                        incomingPayload = JSON.parse(incomingRaw);
                    } catch (e) {
                    }
                }
                if (incomingPayload && typeof incomingPayload.svg === 'string' && incomingPayload.svg.trim() &&
                    (!incomingPayload.ts || Date.now() - Number(incomingPayload.ts) <= 600000)) {
                    const textRadio = document.querySelector('input[name="inputMode"][value="text"]');
                    if (textRadio) textRadio.checked = true;
                    switchInput();
                    svgText.value = incomingPayload.svg;
                    loadFromText(incomingPayload.svg, 'BioArt.svg');
                }
            }
        })();
