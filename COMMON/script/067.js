(function () {
    'use strict';

    const IS_EN = window.SITE_I18N && window.SITE_I18N.lang === 'en';
    function T(zh, en) { return IS_EN ? en : zh; }

    const fileInput = document.getElementById('fileInput');
    const folderInput = document.getElementById('folderInput');
    const fileInputWrap = document.getElementById('fileInputWrap');
    const folderInputWrap = document.getElementById('folderInputWrap');
    const msgTip = document.getElementById('msgTip');
    const fileListWrap = document.getElementById('fileListWrap');
    const fileList = document.getElementById('fileList');
    const clearWrap = document.getElementById('clearWrap');
    const clearFilesBtn = document.getElementById('clearFilesBtn');
    const resultContainer = document.getElementById('resultContainer');
    const emptyResult = document.getElementById('emptyResult');
    const resTip = document.getElementById('resTip');
    const formatSelect = document.getElementById('formatSelect');
    const dpiInput = document.getElementById('dpiInput');
    const tiffCompression = document.getElementById('tiffCompression');
    const tiffCompressionLabel = document.getElementById('tiffCompressionLabel');
    const mergeMultipage = document.getElementById('mergeMultipage');
    const mergeMultipageLabel = document.getElementById('mergeMultipageLabel');
    const exportBtn = document.getElementById('exportBtn');
    const resultMsg = document.getElementById('resultMsg');

    const SUPPORTED = ['tif', 'tiff', 'png', 'jpg', 'jpeg', 'webp', 'svg', 'pdf'];
    const state = {
        items: [],
        nextId: 1,
        results: [],
        zip: null,
        converting: false
    };

    function showMsg(el, msg, type) {
        if (!el) return;
        el.innerHTML = '<span class="' + type + '">' + msg + '</span>';
        const current = el.innerHTML;
        setTimeout(function () {
            if (el.innerHTML === current) el.innerHTML = '';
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

    function extOf(name) {
        const idx = String(name).lastIndexOf('.');
        return idx >= 0 ? String(name).slice(idx + 1).toLowerCase() : '';
    }

    function baseNameOf(name) {
        return String(name || 'image').replace(/\.[^.]+$/, '').replace(/[\\/:*?"<>|]+/g, '_').trim() || 'image';
    }

    function formatSize(bytes) {
        if (!bytes && bytes !== 0) return '';
        if (bytes < 1024) return bytes + ' B';
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
    }

    function formatLabel(ext) {
        if (ext === 'tif' || ext === 'tiff') return 'TIFF';
        if (ext === 'jpg' || ext === 'jpeg') return 'JPG';
        if (ext === 'webp') return 'WEBP';
        if (ext === 'png') return 'PNG';
        if (ext === 'svg') return 'SVG';
        if (ext === 'pdf') return 'PDF';
        return ext.toUpperCase();
    }

    function getDpi() {
        let dpi = parseInt(dpiInput.value, 10);
        if (isNaN(dpi) || dpi < 36) dpi = 300;
        if (dpi > 1200) dpi = 1200;
        return dpi;
    }

    function loadImage(url) {
        return new Promise(function (resolve, reject) {
            const img = new Image();
            img.onload = function () { resolve(img); };
            img.onerror = function () { reject(new Error(T('图片读取失败', 'Failed to load image'))); };
            img.src = url;
        });
    }

    function makeThumbFromCanvas(source, maxSize) {
        const limit = maxSize || 112;
        const w = source.width;
        const h = source.height;
        if (!w || !h) return '';
        const scale = Math.min(limit / w, limit / h, 1);
        const tw = Math.max(1, Math.round(w * scale));
        const th = Math.max(1, Math.round(h * scale));
        const canvas = document.createElement('canvas');
        canvas.width = tw;
        canvas.height = th;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, tw, th);
        ctx.drawImage(source, 0, 0, tw, th);
        return canvas.toDataURL('image/png');
    }

    function makeThumbFromRGBA(page) {
        const canvas = document.createElement('canvas');
        canvas.width = page.width;
        canvas.height = page.height;
        const ctx = canvas.getContext('2d');
        ctx.putImageData(new ImageData(page.data, page.width, page.height), 0, 0);
        return makeThumbFromCanvas(canvas, 112);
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

    function parseSvgInfo(text) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(text, 'image/svg+xml');
        const err = doc.querySelector('parsererror');
        if (err) throw new Error(T('SVG 解析失败', 'SVG parsing failed'));
        const svg = doc.querySelector('svg');
        if (!svg) throw new Error(T('未找到 SVG 根元素', 'SVG root element not found'));
        if (!svg.getAttribute('xmlns')) svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        let vbW = 0;
        let vbH = 0;
        const vb = svg.getAttribute('viewBox');
        if (vb) {
            const parts = vb.replace(/,/g, ' ').trim().split(/\s+/).map(Number);
            if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
                vbW = parts[2];
                vbH = parts[3];
            }
        }
        const widthInfo = parseSvgLength(svg.getAttribute('width'));
        const heightInfo = parseSvgLength(svg.getAttribute('height'));
        let baseW = widthInfo ? widthInfo.px : (vbW || 800);
        let baseH = heightInfo ? heightInfo.px : (vbH || 600);
        if (!widthInfo && heightInfo && vbW && vbH) baseW = baseH * vbW / vbH;
        if (!heightInfo && widthInfo && vbW && vbH) baseH = baseW * vbH / vbW;
        let physWIn = widthInfo && widthInfo.physical ? widthInfo.inch : 0;
        let physHIn = heightInfo && heightInfo.physical ? heightInfo.inch : 0;
        if (physWIn && !physHIn) physHIn = physWIn * baseH / baseW;
        if (physHIn && !physWIn) physWIn = physHIn * baseW / baseH;
        if (!svg.getAttribute('width')) svg.setAttribute('width', String(baseW));
        if (!svg.getAttribute('height')) svg.setAttribute('height', String(baseH));
        return {
            text: new XMLSerializer().serializeToString(doc),
            baseW: baseW,
            baseH: baseH,
            physWIn: physWIn,
            physHIn: physHIn
        };
    }

    function getSvgRenderSize(item, dpi) {
        if (item.physWIn && item.physHIn) {
            return {
                w: Math.max(1, Math.round(item.physWIn * dpi)),
                h: Math.max(1, Math.round(item.physHIn * dpi))
            };
        }
        return {
            w: Math.max(1, Math.round(item.baseW || 800)),
            h: Math.max(1, Math.round(item.baseH || 600))
        };
    }

    function validateSize(w, h) {
        if (w > 16384 || h > 16384) throw new Error(T('图片单边尺寸不能超过 16384 px', 'Each side must not exceed 16384 px'));
        if (w * h > 268435456) throw new Error(T('导出尺寸过大', 'Export size is too large'));
    }

    async function renderSvgToCanvas(svgText, item, dpi, thumbLimit) {
        let size = getSvgRenderSize(item, dpi);
        if (thumbLimit) {
            const scale = Math.min(thumbLimit / size.w, thumbLimit / size.h, 1);
            size = { w: Math.max(1, Math.round(size.w * scale)), h: Math.max(1, Math.round(size.h * scale)) };
        } else {
            validateSize(size.w, size.h);
        }
        const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        try {
            const img = await loadImage(url);
            const canvas = document.createElement('canvas');
            canvas.width = size.w;
            canvas.height = size.h;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, size.w, size.h);
            return canvas;
        } finally {
            URL.revokeObjectURL(url);
        }
    }

    const PDFJS_SOURCES = [
        {
            lib: 'https://fastly.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js',
            worker: 'https://fastly.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js',
            base: 'https://fastly.jsdelivr.net/npm/pdfjs-dist@3.11.174/'
        },
        {
            lib: 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
            worker: 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
            base: ''
        }
    ];

    let activePdfJsSource = null;
    let pdfjsPromise = null;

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

    function ensurePdfJs() {
        if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
        if (!pdfjsPromise) {
            pdfjsPromise = (async function () {
                let lastError = null;
                for (let i = 0; i < PDFJS_SOURCES.length; i++) {
                    const src = PDFJS_SOURCES[i];
                    try {
                        await loadScriptTag(src.lib);
                        if (!window.pdfjsLib) throw new Error('pdfjsLib unavailable');
                        window.pdfjsLib.GlobalWorkerOptions.workerSrc = src.worker;
                        activePdfJsSource = src;
                        return window.pdfjsLib;
                    } catch (e) {
                        lastError = e;
                    }
                }
                throw lastError || new Error('pdf.js load failed');
            })();
            pdfjsPromise.catch(function () {
                pdfjsPromise = null;
            });
        }
        return pdfjsPromise;
    }

    function pdfDocOptions() {
        const opts = {};
        if (activePdfJsSource && activePdfJsSource.base) {
            opts.cMapUrl = activePdfJsSource.base + 'cmaps/';
            opts.cMapPacked = true;
            opts.standardFontDataUrl = activePdfJsSource.base + 'standard_fonts/';
        }
        return opts;
    }

    async function readRasterDpi(file) {
        try {
            const slice = await file.slice(0, Math.min(file.size, 512 * 1024)).arrayBuffer();
            const buf = new Uint8Array(slice);
            const dv = new DataView(slice);
            if (buf.length > 24 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4E && buf[3] === 0x47) {
                let pos = 8;
                while (pos + 12 <= buf.length) {
                    const len = dv.getUint32(pos);
                    const type = String.fromCharCode(buf[pos + 4], buf[pos + 5], buf[pos + 6], buf[pos + 7]);
                    if (type === 'pHYs' && pos + 21 <= buf.length) {
                        const ppmX = dv.getUint32(pos + 8);
                        if (ppmX > 0) {
                            const dpi = Math.round(ppmX * 0.0254);
                            if (dpi >= 10 && dpi <= 2400) return dpi;
                        }
                        break;
                    }
                    if (type === 'IDAT' || type === 'IEND') break;
                    pos += 12 + len;
                }
                return null;
            }
            if (buf.length > 4 && buf[0] === 0xFF && buf[1] === 0xD8) {
                let pos = 2;
                while (pos + 4 <= buf.length) {
                    if (buf[pos] !== 0xFF) { pos++; continue; }
                    const marker = buf[pos + 1];
                    if (marker === 0xD8 || marker === 0x01 || (marker >= 0xD0 && marker <= 0xD7)) { pos += 2; continue; }
                    if (marker === 0xDA || marker === 0xD9) break;
                    const len = dv.getUint16(pos + 2);
                    if (marker === 0xE0 && len >= 16 && pos + 18 <= buf.length) {
                        if (buf[pos + 4] === 0x4A && buf[pos + 5] === 0x46 && buf[pos + 6] === 0x49 && buf[pos + 7] === 0x46) {
                            const units = buf[pos + 11];
                            const xd = dv.getUint16(pos + 12);
                            if (units === 1 && xd > 0) return xd;
                            if (units === 2 && xd > 0) return Math.round(xd * 2.54);
                        }
                    }
                    pos += 2 + len;
                }
            }
        } catch (e) {
            return null;
        }
        return null;
    }

    async function createItem(file) {
        const ext = extOf(file.name);
        if (ext === 'tif' || ext === 'tiff') {
            const buffer = await file.arrayBuffer();
            const pages = await window.decodeTiff(new Uint8Array(buffer));
            const first = pages[0];
            return {
                id: state.nextId++,
                kind: 'tiff',
                name: file.name,
                ext: ext,
                file: file,
                pageCount: pages.length,
                pageSelection: 'all',
                width: first.width,
                height: first.height,
                dpi: first.dpi,
                thumb: makeThumbFromRGBA(first)
            };
        }
        if (ext === 'png' || ext === 'jpg' || ext === 'jpeg' || ext === 'webp') {
            const url = URL.createObjectURL(file);
            try {
                const img = await loadImage(url);
                const width = img.naturalWidth || img.width;
                const height = img.naturalHeight || img.height;
                const dpi = await readRasterDpi(file);
                return {
                    id: state.nextId++,
                    kind: 'raster',
                    name: file.name,
                    ext: ext,
                    file: file,
                    pageCount: 1,
                    pageSelection: 'all',
                    width: width,
                    height: height,
                    dpi: dpi,
                    thumb: makeThumbFromCanvas(img, 112)
                };
            } finally {
                URL.revokeObjectURL(url);
            }
        }
        if (ext === 'svg') {
            const text = await file.text();
            const info = parseSvgInfo(text);
            const tempItem = {
                physWIn: info.physWIn,
                physHIn: info.physHIn,
                baseW: info.baseW,
                baseH: info.baseH
            };
            const canvas = await renderSvgToCanvas(info.text, tempItem, 300, 112);
            return {
                id: state.nextId++,
                kind: 'svg',
                name: file.name,
                ext: ext,
                file: file,
                pageCount: 1,
                pageSelection: 'all',
                width: Math.round(info.physWIn ? info.physWIn * 300 : info.baseW),
                height: Math.round(info.physHIn ? info.physHIn * 300 : info.baseH),
                dpi: null,
                svgText: info.text,
                baseW: info.baseW,
                baseH: info.baseH,
                physWIn: info.physWIn,
                physHIn: info.physHIn,
                thumb: canvas.toDataURL('image/png')
            };
        }
        if (ext === 'pdf') {
            const pdfjsLib = await ensurePdfJs();
            const data = new Uint8Array(await file.arrayBuffer());
            const doc = await pdfjsLib.getDocument(Object.assign({ data: data }, pdfDocOptions())).promise;
            const page = await doc.getPage(1);
            const vp = page.getViewport({ scale: 1 });
            const scale = Math.min(112 / vp.width, 112 / vp.height, 1);
            const thumbVp = page.getViewport({ scale: scale });
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(thumbVp.width));
            canvas.height = Math.max(1, Math.round(thumbVp.height));
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            await page.render({ canvasContext: ctx, viewport: thumbVp }).promise;
            return {
                id: state.nextId++,
                kind: 'pdf',
                name: file.name,
                ext: ext,
                file: file,
                pageCount: doc.numPages,
                pageSelection: 'all',
                width: Math.round(vp.width),
                height: Math.round(vp.height),
                dpi: 72,
                pdfDoc: doc,
                thumb: canvas.toDataURL('image/png')
            };
        }
        throw new Error(T('不支持的文件类型', 'Unsupported file type'));
    }

    function isSupportedFile(file) {
        return file && SUPPORTED.indexOf(extOf(file.name)) >= 0;
    }

    async function processFiles(files) {
        const list = Array.from(files || []).filter(isSupportedFile);
        if (!list.length) {
            showMsg(msgTip, T('未找到支持的文件，请导入 TIFF、PNG、JPG、WEBP、SVG 或 PDF', 'No supported files found. Import TIFF, PNG, JPG, WEBP, SVG or PDF'), 'error');
            return;
        }
        showMsg(msgTip, T('正在读取 ' + list.length + ' 个文件...', 'Reading ' + list.length + ' file(s)...'), 'info');
        resetResults();
        let ok = 0;
        let failed = 0;
        for (let i = 0; i < list.length; i++) {
            try {
                const item = await createItem(list[i]);
                state.items.push(item);
                ok++;
            } catch (e) {
                failed++;
                console.warn(e);
            }
        }
        renderFileList();
        if (ok > 0) {
            const msg = T('已导入 ' + ok + ' 个文件' + (failed ? '，' + failed + ' 个读取失败' : ''), 'Imported ' + ok + ' file(s)' + (failed ? ', ' + failed + ' failed' : ''));
            showMsg(msgTip, msg, failed ? 'warn' : 'success');
            toast(msg);
        } else {
            showMsg(msgTip, T('文件读取失败，请检查文件是否损坏', 'Failed to read files. Please check whether they are valid.'), 'error');
        }
    }

    function itemInfo(item) {
        const extLabel = formatLabel(item.ext);
        const parts = [extLabel];
        if (item.pageCount > 1) {
            parts.push(T(item.pageCount + ' 页', item.pageCount + ' pages'));
        }
        if (item.kind === 'pdf') {
            parts.push(item.width + ' × ' + item.height + ' pt');
        } else if (item.kind === 'svg') {
            parts.push(T('矢量', 'Vector'));
        } else {
            parts.push(item.width + ' × ' + item.height + ' px');
        }
        if (item.dpi) parts.push(item.dpi + ' DPI');
        if (item.file && item.file.size) parts.push(formatSize(item.file.size));
        return parts.join(', ');
    }

    function pageOptionsHtml(item) {
        if (!item.pageCount || item.pageCount <= 1) return '';
        let html = '<div class="file-page-select"><select onchange="setItemPage(' + item.id + ', this.value)">';
        html += '<option value="all"' + (item.pageSelection === 'all' ? ' selected' : '') + '>' + T('全部页', 'All pages') + ' (' + item.pageCount + ')</option>';
        for (let p = 1; p <= item.pageCount; p++) {
            const value = String(p);
            html += '<option value="' + value + '"' + (item.pageSelection === value ? ' selected' : '') + '>' + T('第 ', 'Page ') + p + T(' 页', '') + '</option>';
        }
        html += '</select></div>';
        return html;
    }

    function renderFileList() {
        const has = state.items.length > 0;
        fileListWrap.style.display = 'block';
        clearWrap.style.display = has ? 'block' : 'none';
        exportBtn.disabled = !has || state.converting;
        if (!has) {
            fileList.innerHTML = '<p style="padding:12px; margin:0; color:#6c757d;">' + T('选择文件夹或文件后，文件列表将展示在此处', 'File list will appear here after folder or file selection') + '</p>';
            return;
        }
        let html = '';
        state.items.forEach(function (item, idx) {
            html += '<div class="file-item">' +
                '<span class="index">' + (idx + 1) + '</span>' +
                '<img class="file-thumb" src="' + item.thumb + '" alt="">' +
                '<div class="file-meta">' +
                    '<div class="file-name">' + escapeHtml(item.name) + '</div>' +
                    '<div class="file-info">' + escapeHtml(itemInfo(item)) + '</div>' +
                '</div>' +
                pageOptionsHtml(item) +
                '<div class="controls">' +
                    '<button class="btn-sm" onclick="moveItem(' + item.id + ', -1)"' + (idx === 0 ? ' disabled' : '') + '>' + T('上移', 'Up') + '</button>' +
                    '<button class="btn-sm" onclick="moveItem(' + item.id + ', 1)"' + (idx === state.items.length - 1 ? ' disabled' : '') + '>' + T('下移', 'Down') + '</button>' +
                    '<button class="btn-sm btn-del" onclick="removeItem(' + item.id + ')">' + T('删除', 'Delete') + '</button>' +
                '</div>' +
            '</div>';
        });
        fileList.innerHTML = html;
    }

    window.switchInputMode = function () {
        const mode = document.querySelector('input[name="inputMode"]:checked').value;
        if (mode === 'files') {
            fileInputWrap.style.display = 'block';
            folderInputWrap.style.display = 'none';
            fileInput.disabled = false;
            folderInput.disabled = true;
        } else {
            fileInputWrap.style.display = 'none';
            folderInputWrap.style.display = 'block';
            fileInput.disabled = true;
            folderInput.disabled = false;
        }
    };

    window.moveItem = function (id, delta) {
        const idx = state.items.findIndex(function (it) { return it.id === id; });
        if (idx < 0) return;
        const next = idx + delta;
        if (next < 0 || next >= state.items.length) return;
        const temp = state.items[idx];
        state.items[idx] = state.items[next];
        state.items[next] = temp;
        resetResults();
        renderFileList();
    };

    window.removeItem = function (id) {
        const idx = state.items.findIndex(function (it) { return it.id === id; });
        if (idx < 0) return;
        const item = state.items[idx];
        if (item.pdfDoc && item.pdfDoc.destroy) item.pdfDoc.destroy();
        state.items.splice(idx, 1);
        resetResults();
        renderFileList();
    };

    window.setItemPage = function (id, value) {
        const item = state.items.find(function (it) { return it.id === id; });
        if (!item) return;
        item.pageSelection = value;
        resetResults();
    };

    fileInput.addEventListener('change', function (e) {
        if (e.target.files && e.target.files.length) processFiles(e.target.files);
        this.value = '';
    });

    folderInput.addEventListener('change', function (e) {
        if (e.target.files && e.target.files.length) {
            const files = Array.from(e.target.files).sort(function (a, b) {
                const pa = a.webkitRelativePath || a.name;
                const pb = b.webkitRelativePath || b.name;
                return pa.localeCompare(pb);
            });
            processFiles(files);
        }
        this.value = '';
    });

    clearFilesBtn.addEventListener('click', function () {
        state.items.forEach(function (item) {
            if (item.pdfDoc && item.pdfDoc.destroy) item.pdfDoc.destroy();
        });
        state.items = [];
        resetResults();
        renderFileList();
        fileInput.value = '';
        folderInput.value = '';
        msgTip.innerHTML = '';
        resultMsg.innerHTML = '';
    });

    function resetResults() {
        state.results = [];
        state.zip = null;
        if (resTip) resTip.innerHTML = '';
        if (resultContainer) {
            resultContainer.innerHTML = '';
            resultContainer.style.display = 'none';
        }
        if (emptyResult) emptyResult.style.display = 'block';
    }

    function renderResults() {
        if (!state.results.length) {
            resetResults();
            return;
        }
        if (emptyResult) emptyResult.style.display = 'none';
        resultContainer.style.display = 'flex';
        const n = state.results.length;
        let html = '';
        if (n === 1) {
            const r = state.results[0];
            const info = (r.pages ? T('多页 TIFF，共 ' + r.pages + ' 页，', 'Multi-page TIFF, ' + r.pages + ' pages, ') : '') + formatSize(r.blob.size);
            const thumbs = (r.thumbs && r.thumbs.length) ? r.thumbs : (r.thumb ? [r.thumb] : []);
            html = '<div class="res-card">' +
                '<div class="res-title">' + escapeHtml(r.name) + '</div>' +
                (thumbs.length ? '<div class="page-thumb-strip">' + thumbs.map(function (src) { return '<img class="batch-thumb" src="' + src + '" alt="">'; }).join('') + '</div>' : '') +
                '<div class="file-info">' + info + '</div>' +
                '<div class="res-btn-group"><button class="btn" onclick="downloadResult(0)">' + T('下载文件', 'Download file') + '</button></div>' +
            '</div>';
        } else {
            html = '<div class="res-card">' +
                '<div class="res-title">' + T('转换结果（共 ' + n + ' 个文件）', 'Converted results (' + n + ' files)') + '</div>' +
                '<div class="batch-container"><div class="batch-head">' +
                '<label><input type="checkbox" onchange="toggleAllResults(this)"> ' + T('全选', 'Select all') + '</label>' +
                '<button class="btn btn-sm" onclick="downloadSelectedResults()">' + T('批量下载选中项', 'Download selected') + '</button>' +
                (state.zip ? '<button class="btn btn-sm" onclick="downloadZipResult()">' + T('下载全部（ZIP）', 'Download all (ZIP)') + '</button>' : '') +
                '</div><div class="batch-scroll">';
            state.results.forEach(function (r, i) {
                html += '<div class="batch-item">' +
                    '<label class="batch-label">' +
                    '<input type="checkbox" class="result-check" data-idx="' + i + '">' +
                    (r.thumb ? '<img class="batch-thumb" src="' + r.thumb + '" alt="">' : '') +
                    '<span>' + escapeHtml(r.name) + '</span>' +
                    '</label>' +
                    '<div style="display:flex;align-items:center;gap:10px;flex:0 0 auto;">' +
                    '<span class="file-info" style="margin:0;">' + formatSize(r.blob.size) + '</span>' +
                    '<button class="btn btn-sm" onclick="downloadResult(' + i + ')">' + T('单独下载', 'Download') + '</button>' +
                    '</div>' +
                '</div>';
            });
            html += '</div></div></div>';
        }
        resultContainer.innerHTML = html;
    }

    window.toggleAllResults = function (box) {
        const checks = document.querySelectorAll('.result-check');
        for (let i = 0; i < checks.length; i++) checks[i].checked = box.checked;
    };

    window.downloadSelectedResults = function () {
        const checks = document.querySelectorAll('.result-check:checked');
        if (!checks.length) {
            toast(T('请先勾选需要下载的文件', 'Please select files to download first'));
            return;
        }
        let k = 0;
        checks.forEach(function (c) {
            const idx = parseInt(c.getAttribute('data-idx'), 10);
            const r = state.results[idx];
            if (!r) return;
            setTimeout(function () { downloadBlob(r.blob, r.name); }, k * 120);
            k++;
        });
    };

    window.downloadResult = function (idx) {
        const r = state.results[idx];
        if (r) downloadBlob(r.blob, r.name);
    };

    window.downloadZipResult = function () {
        if (state.zip) downloadBlob(state.zip.blob, state.zip.name);
    };

    window.addEventListener('dragover', function (e) { e.preventDefault(); });
    window.addEventListener('drop', function (e) { e.preventDefault(); });

    function updateFormatOptions() {
        const isTiff = formatSelect.value === 'tiff';
        tiffCompressionLabel.style.display = isTiff ? 'inline-flex' : 'none';
        mergeMultipageLabel.style.display = isTiff ? 'inline-flex' : 'none';
    }

    formatSelect.addEventListener('change', updateFormatOptions);

    function selectedPageIndices(item) {
        const count = item.pageCount || 1;
        if (item.pageSelection && item.pageSelection !== 'all') {
            const idx = parseInt(item.pageSelection, 10) - 1;
            if (idx >= 0 && idx < count) return [idx];
        }
        const all = [];
        for (let i = 0; i < count; i++) all.push(i);
        return all;
    }

    async function loadItemPages(item, dpi) {
        if (item.kind === 'raster') {
            const bitmap = await createImageBitmap(item.file);
            const canvas = document.createElement('canvas');
            canvas.width = bitmap.width;
            canvas.height = bitmap.height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(bitmap, 0, 0);
            if (bitmap.close) bitmap.close();
            return [{ canvas: canvas, pageNo: 1 }];
        }
        if (item.kind === 'tiff') {
            const pages = await window.decodeTiff(new Uint8Array(await item.file.arrayBuffer()));
            const indices = selectedPageIndices(item);
            const result = [];
            for (let i = 0; i < indices.length; i++) {
                const idx = indices[i];
                const page = pages[idx];
                if (!page) continue;
                const canvas = document.createElement('canvas');
                canvas.width = page.width;
                canvas.height = page.height;
                const ctx = canvas.getContext('2d');
                ctx.putImageData(new ImageData(page.data, page.width, page.height), 0, 0);
                result.push({ canvas: canvas, pageNo: idx + 1 });
            }
            return result;
        }
        if (item.kind === 'svg') {
            const canvas = await renderSvgToCanvas(item.svgText, item, dpi);
            return [{ canvas: canvas, pageNo: 1 }];
        }
        if (item.kind === 'pdf') {
            const indices = selectedPageIndices(item);
            const result = [];
            for (let i = 0; i < indices.length; i++) {
                const idx = indices[i];
                const page = await item.pdfDoc.getPage(idx + 1);
                const vp = page.getViewport({ scale: dpi / 72 });
                const w = Math.max(1, Math.round(vp.width));
                const h = Math.max(1, Math.round(vp.height));
                validateSize(w, h);
                const canvas = document.createElement('canvas');
                canvas.width = w;
                canvas.height = h;
                const ctx = canvas.getContext('2d');
                ctx.fillStyle = '#ffffff';
                ctx.fillRect(0, 0, w, h);
                await page.render({ canvasContext: ctx, viewport: vp }).promise;
                result.push({ canvas: canvas, pageNo: idx + 1 });
            }
            return result;
        }
        throw new Error(T('不支持的文件类型', 'Unsupported file type'));
    }

    const CRC_TABLE = (function () {
        const table = new Uint32Array(256);
        for (let n = 0; n < 256; n++) {
            let c = n;
            for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
            table[n] = c >>> 0;
        }
        return table;
    })();

    function crc32(bytes) {
        let c = 0xFFFFFFFF;
        for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
        return (c ^ 0xFFFFFFFF) >>> 0;
    }

    function findPngChunk(buf, type) {
        let pos = 8;
        while (pos + 8 <= buf.length) {
            const len = ((buf[pos] << 24) | (buf[pos + 1] << 16) | (buf[pos + 2] << 8) | buf[pos + 3]) >>> 0;
            const t = String.fromCharCode(buf[pos + 4], buf[pos + 5], buf[pos + 6], buf[pos + 7]);
            if (t === type) return { start: pos, length: len };
            pos += 12 + len;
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
            return new Blob([buf.subarray(0, found.start), chunk, buf.subarray(cut)], { type: 'image/png' });
        }
        return new Blob([buf.subarray(0, 33), chunk, buf.subarray(33)], { type: 'image/png' });
    }

    function buildJfifApp0(dpi) {
        const app0 = new Uint8Array(18);
        app0[0] = 0xFF; app0[1] = 0xE0;
        app0[2] = 0x00; app0[3] = 0x10;
        app0[4] = 0x4A; app0[5] = 0x46; app0[6] = 0x49;
        app0[7] = 0x46; app0[8] = 0x00;
        app0[9] = 0x01; app0[10] = 0x01; app0[11] = 0x01;
        app0[12] = (dpi >> 8) & 0xFF; app0[13] = dpi & 0xFF;
        app0[14] = (dpi >> 8) & 0xFF; app0[15] = dpi & 0xFF;
        return app0;
    }

    async function applyJpegDpi(blob, dpi) {
        const buf = new Uint8Array(await blob.arrayBuffer());
        if (buf.length < 4 || buf[0] !== 0xFF || buf[1] !== 0xD8) return blob;
        const hasJfif = buf.length >= 18 &&
            buf[2] === 0xFF && buf[3] === 0xE0 && buf[4] === 0x00 && buf[5] === 0x10 &&
            buf[6] === 0x4A && buf[7] === 0x46 && buf[8] === 0x49 && buf[9] === 0x46 && buf[10] === 0x00;
        if (hasJfif) {
            const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
            buf[13] = 0x01;
            dv.setUint16(14, dpi);
            dv.setUint16(16, dpi);
            return new Blob([buf], { type: 'image/jpeg' });
        }
        return new Blob([buf.subarray(0, 2), buildJfifApp0(dpi), buf.subarray(2)], { type: 'image/jpeg' });
    }

    function canvasToBlob(canvas, mime, quality) {
        return new Promise(function (resolve, reject) {
            canvas.toBlob(function (blob) {
                if (blob) resolve(blob);
                else reject(new Error(T('Canvas 导出失败', 'Canvas export failed')));
            }, mime, quality);
        });
    }

    function flattenCanvas(source) {
        const canvas = document.createElement('canvas');
        canvas.width = source.width;
        canvas.height = source.height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(source, 0, 0);
        return canvas;
    }

    async function encodeCanvasForFormat(canvas, format, dpi, compression) {
        if (format === 'tiff') {
            const ctx = canvas.getContext('2d');
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const res = window.encodeTiffPages([{ imageData: imageData, width: canvas.width, height: canvas.height }], {
                dpi: dpi,
                compression: compression
            });
            return new Blob([res.bytes], { type: 'image/tiff' });
        }
        if (format === 'png') {
            const blob = await canvasToBlob(canvas, 'image/png');
            return applyPngDpi(blob, dpi);
        }
        if (format === 'jpg') {
            const flat = flattenCanvas(canvas);
            const blob = await canvasToBlob(flat, 'image/jpeg', 0.92);
            return applyJpegDpi(blob, dpi);
        }
        if (format === 'webp') {
            return canvasToBlob(canvas, 'image/webp', 0.92);
        }
        throw new Error(T('不支持的输出格式', 'Unsupported output format'));
    }

    let zipCrcTable = null;
    function getZipCrcTable() {
        if (zipCrcTable) return zipCrcTable;
        zipCrcTable = new Uint32Array(256);
        for (let n = 0; n < 256; n++) {
            let c = n;
            for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
            zipCrcTable[n] = c >>> 0;
        }
        return zipCrcTable;
    }

    function zipCrc32(bytes) {
        const table = getZipCrcTable();
        let c = 0xFFFFFFFF;
        for (let i = 0; i < bytes.length; i++) c = table[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
        return (c ^ 0xFFFFFFFF) >>> 0;
    }

    function buildZip(files) {
        const encoder = new TextEncoder();
        const now = new Date();
        const dosTime = ((now.getHours() & 31) << 11) | ((now.getMinutes() & 63) << 5) | ((Math.floor(now.getSeconds() / 2)) & 31);
        const dosDate = (((now.getFullYear() - 1980) & 127) << 9) | (((now.getMonth() + 1) & 15) << 5) | (now.getDate() & 31);
        const parts = [];
        const central = [];
        let offset = 0;
        for (let i = 0; i < files.length; i++) {
            const nameBytes = encoder.encode(files[i].name);
            const data = files[i].bytes;
            const crc = zipCrc32(data);
            const size = data.length;
            const local = new Uint8Array(30 + nameBytes.length);
            const lv = new DataView(local.buffer);
            lv.setUint32(0, 0x04034b50, true);
            lv.setUint16(4, 20, true);
            lv.setUint16(6, 0x0800, true);
            lv.setUint16(8, 0, true);
            lv.setUint16(10, dosTime, true);
            lv.setUint16(12, dosDate, true);
            lv.setUint32(14, crc, true);
            lv.setUint32(18, size, true);
            lv.setUint32(22, size, true);
            lv.setUint16(26, nameBytes.length, true);
            lv.setUint16(28, 0, true);
            local.set(nameBytes, 30);
            parts.push(local, data);

            const cd = new Uint8Array(46 + nameBytes.length);
            const cv = new DataView(cd.buffer);
            cv.setUint32(0, 0x02014b50, true);
            cv.setUint16(4, 20, true);
            cv.setUint16(6, 20, true);
            cv.setUint16(8, 0x0800, true);
            cv.setUint16(10, 0, true);
            cv.setUint16(12, dosTime, true);
            cv.setUint16(14, dosDate, true);
            cv.setUint32(16, crc, true);
            cv.setUint32(20, size, true);
            cv.setUint32(24, size, true);
            cv.setUint16(28, nameBytes.length, true);
            cv.setUint16(30, 0, true);
            cv.setUint16(32, 0, true);
            cv.setUint16(34, 0, true);
            cv.setUint16(36, 0, true);
            cv.setUint32(38, 0, true);
            cv.setUint32(42, offset, true);
            cd.set(nameBytes, 46);
            central.push(cd);
            offset += local.length + size;
        }
        let centralSize = 0;
        for (let i = 0; i < central.length; i++) centralSize += central[i].length;
        const eocd = new Uint8Array(22);
        const ev = new DataView(eocd.buffer);
        ev.setUint32(0, 0x06054b50, true);
        ev.setUint16(4, 0, true);
        ev.setUint16(6, 0, true);
        ev.setUint16(8, files.length, true);
        ev.setUint16(10, files.length, true);
        ev.setUint32(12, centralSize, true);
        ev.setUint32(16, offset, true);
        ev.setUint16(20, 0, true);
        return new Blob(parts.concat(central, [eocd]), { type: 'application/zip' });
    }

    function downloadBlob(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    }

    function uniqueName(name, used) {
        if (!used[name]) {
            used[name] = 1;
            return name;
        }
        const dot = name.lastIndexOf('.');
        const base = dot > 0 ? name.slice(0, dot) : name;
        const ext = dot > 0 ? name.slice(dot) : '';
        let n = used[name] + 1;
        let candidate = base + '_' + n + ext;
        while (used[candidate]) {
            n++;
            candidate = base + '_' + n + ext;
        }
        used[name] = n;
        used[candidate] = 1;
        return candidate;
    }

    async function handleExport() {
        if (state.converting || !state.items.length) return;
        state.converting = true;
        exportBtn.disabled = true;
        resetResults();
        resultMsg.innerHTML = '<span>' + T('正在转换...', 'Converting...') + '</span>';
        try {
            const format = formatSelect.value;
            const dpi = getDpi();
            const compression = tiffCompression.value === 'none' ? 'none' : 'lzw';
            const merge = format === 'tiff' && mergeMultipage.checked;
            const outputs = [];
            const usedNames = {};

            if (merge) {
                const frames = [];
                for (let i = 0; i < state.items.length; i++) {
                    showMsg(resultMsg, T('正在转换 ', 'Converting ') + (i + 1) + '/' + state.items.length, 'info');
                    const pages = await loadItemPages(state.items[i], dpi);
                    for (let p = 0; p < pages.length; p++) {
                        const canvas = pages[p].canvas;
                        const ctx = canvas.getContext('2d');
                        frames.push({
                            imageData: ctx.getImageData(0, 0, canvas.width, canvas.height),
                            width: canvas.width,
                            height: canvas.height
                        });
                    }
                }
                if (!frames.length) throw new Error(T('没有可转换的页面', 'No pages to convert'));
                const result = window.encodeTiffPages(frames, { dpi: dpi, compression: compression });
                const thumbs = frames.map(function (f) {
                    const thumbCanvas = document.createElement('canvas');
                    thumbCanvas.width = f.width;
                    thumbCanvas.height = f.height;
                    thumbCanvas.getContext('2d').putImageData(f.imageData, 0, 0);
                    return makeThumbFromCanvas(thumbCanvas, 112);
                });
                const name = state.items.length === 1
                    ? uniqueName(baseNameOf(state.items[0].name) + '.tif', usedNames)
                    : uniqueName('merged_multipage.tif', usedNames);
                outputs.push({ name: name, blob: new Blob([result.bytes], { type: 'image/tiff' }), thumb: thumbs[0], thumbs: thumbs, pages: frames.length });
            } else {
                const ext = format === 'jpg' ? 'jpg' : format;
                for (let i = 0; i < state.items.length; i++) {
                    const item = state.items[i];
                    showMsg(resultMsg, T('正在转换 ', 'Converting ') + (i + 1) + '/' + state.items.length, 'info');
                    const pages = await loadItemPages(item, dpi);
                    for (let p = 0; p < pages.length; p++) {
                        const page = pages[p];
                        const blob = await encodeCanvasForFormat(page.canvas, format, dpi, compression);
                        const thumb = makeThumbFromCanvas(page.canvas, 112);
                        const suffix = (item.pageCount > 1) ? '_p' + page.pageNo : '';
                        const name = uniqueName(baseNameOf(item.name) + suffix + '.' + ext, usedNames);
                        outputs.push({ name: name, blob: blob, thumb: thumb });
                    }
                }
            }

            if (!outputs.length) throw new Error(T('没有可导出的结果', 'No output generated'));
            state.results = outputs;
            state.zip = null;
            if (outputs.length === 1) {
                renderResults();
                showMsg(resultMsg, T('转换完成', 'Conversion complete'), 'success');
                toast(T('转换完成', 'Conversion complete'));
            } else {
                const zipFiles = [];
                for (let i = 0; i < outputs.length; i++) {
                    zipFiles.push({
                        name: outputs[i].name,
                        bytes: new Uint8Array(await outputs[i].blob.arrayBuffer())
                    });
                }
                const zipBlob = buildZip(zipFiles);
                const zipName = 'converted_' + format + '.zip';
                state.zip = { name: zipName, blob: zipBlob };
                renderResults();
                showMsg(resultMsg, T('转换完成，共 ' + outputs.length + ' 个文件', 'Converted ' + outputs.length + ' file(s)'), 'success');
                toast(T('转换完成', 'Conversion complete'));
            }
        } catch (e) {
            console.error(e);
            resetResults();
            showMsg(resultMsg, T('转换失败：', 'Conversion failed: ') + escapeHtml(e && e.message ? e.message : e), 'error');
        } finally {
            state.converting = false;
            exportBtn.disabled = !state.items.length;
        }
    }

    exportBtn.addEventListener('click', handleExport);
    updateFormatOptions();
    renderFileList();
    resetResults();
})();