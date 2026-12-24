window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["066"] = {
    zh: {
        s1: "❌ 请选择PDF文件。",
        s2: "❌ 文件读取失败。",
        s3: "正在加载PDF解析引擎...",
        s4: "正在解析PDF...",
        s5: "PDF导入成功",
        s6: "PDF解析引擎加载失败：",
        s7: "PDF解析失败：",
        s8: "正在渲染预览...",
        s9: "预览渲染失败：",
        s10: "❌ 请先导入PDF。",
        s11: "❌ 导出尺寸过大（",
        s12: "），请减小尺寸后重试。",
        s13: "❌ 单边尺寸不能超过16384 px。",
        s14: "导出中...",
        s15: "正在加载SVG矢量引擎，请稍候...",
        s16: "未能生成导出文件",
        s17: "❌ 导出失败：",
        s18: "已导出",
        s19: "SVG矢量引擎不可用",
        s20: "（该页部分内容已以内嵌位图输出）",
        s21: "（内置位图SVG）",
        s22: "在线SVG引擎加载失败或不兼容，已改用内置SVG模式：",
        s23: "请输入要导出的页码。",
        s24: "导出文件总大小超出 ZIP 限制。"
    },
    en: {
        s1: "❌ Please choose a PDF file.",
        s2: "❌ Failed to read the file.",
        s3: "Loading PDF parsing engine...",
        s4: "Parsing PDF...",
        s5: "PDF imported",
        s6: "Failed to load the PDF parsing engine: ",
        s7: "Failed to parse PDF: ",
        s8: "Rendering preview...",
        s9: "Preview rendering failed: ",
        s10: "❌ Please import a PDF first.",
        s11: "❌ Export size is too large (",
        s12: "). Please reduce the size and try again.",
        s13: "❌ Each side must not exceed 16384 px.",
        s14: "Exporting...",
        s15: "Loading SVG vector engine, please wait...",
        s16: "Failed to generate export file",
        s17: "❌ Export failed: ",
        s18: "Exported ",
        s19: "SVG vector engine unavailable",
        s20: " (part of this page was output as an embedded bitmap)",
        s21: " (built-in bitmap SVG)",
        s22: "Online SVG engine failed or is incompatible; used built-in SVG mode instead: ",
        s23: "Please enter page numbers to export.",
        s24: "The total export size exceeds the ZIP limit."
    }
};
window.__SITE_I18N_FMT = window.__SITE_I18N_FMT || {};
window.__SITE_I18N_FMT["066"] = {
    imported: {
        zh: "✅ 已导入PDF：共 {{0}} 页，当前第 {{1}} 页（{{2}} × {{3}} pt）",
        en: "✅ PDF imported: {{0}} page(s), showing page {{1}} ({{2}} × {{3}} pt)"
    },
    pageOut: {
        zh: "❌ 页码超出范围（1–{{0}}）。",
        en: "❌ Page number out of range (1–{{0}})."
    },
    sizeInfo: {
        zh: "导出像素：{{0}} × {{1}} px（页面 {{2}} × {{3}} pt，有效 DPI：{{4}}）",
        en: "Export size: {{0}} × {{1}} px (page {{2}} × {{3}} pt, effective DPI: {{4}})"
    },
    exportOk: {
        zh: "✅ 已导出 {{0}}（{{1}} × {{2}} px，{{3}}）",
        en: "✅ Exported {{0}} ({{1}} × {{2}} px, {{3}})"
    },
    pageInfo: {
        zh: "第 {{0}} / {{1}} 页",
        en: "Page {{0}} / {{1}}"
    },
    multiProgress: {
        zh: "正在导出第 {{0}} / {{1}} 页...",
        en: "Exporting page {{0}} / {{1}}..."
    },
    multiPackaging: {
        zh: "正在打包 ZIP 压缩包...",
        en: "Packaging ZIP archive..."
    },
    exportMultiOk: {
        zh: "✅ 已导出 {{0}} 个文件到 {{1}}（第 {{2}} 页）",
        en: "✅ Exported {{0}} file(s) to {{1}} (pages {{2}})"
    },
    multiToast: {
        zh: "已导出压缩包（{{0}} 个文件）",
        en: "Exported ZIP ({{0}} files)"
    },
    badPageRange: {
        zh: "❌ 页码格式无效：{{0}}",
        en: "❌ Invalid page number: {{0}}"
    },
    pageOutRange: {
        zh: "❌ 页码超出范围：{{0}}（共 {{1}} 页）",
        en: "❌ Page out of range: {{0}} (total {{1}} pages)"
    },
    pagePrefix: {
        zh: "第 {{0}} 页：",
        en: "Page {{0}}: "
    }
};

const __i18nT = window.SITE_I18N.t.bind(null, "066");
const __i18nF = window.SITE_I18N.f.bind(null, "066");

(function () {
    'use strict';

    const SCRIPT_BASE = (function () {
        try {
            const s = document.currentScript;
            if (s && s.src) return s.src.replace(/[^\/]*$/, '');
        } catch (e) {}
        return '../COMMON/script/';
    })();

    const pdfFile = document.getElementById('pdfFile');
    const loadBtn = document.getElementById('loadBtn');
    const msgTip = document.getElementById('msgTip');

    const formatSelect = document.getElementById('formatSelect');
    const sizeModeSelect = document.getElementById('sizeModeSelect');
    const dpiInput = document.getElementById('dpiInput');
    const widthInput = document.getElementById('widthInput');
    const bgColorInput = document.getElementById('bgColorInput');
    const transparentBg = document.getElementById('transparentBg');

    const dpiLabel = document.getElementById('dpiLabel');
    const widthLabel = document.getElementById('widthLabel');
    const bgLabel = document.getElementById('bgLabel');
    const transparentLabel = document.getElementById('transparentLabel');
    const sizePreview = document.getElementById('sizePreview');

    const exportBtn = document.getElementById('exportBtn');
    const multiExportBtn = document.getElementById('multiExportBtn');
    const resultMsg = document.getElementById('resultMsg');
    const pageRangeInput = document.getElementById('pageRangeInput');
    const previewArea = document.getElementById('previewArea');
    const previewBox = document.getElementById('previewBox');
    const emptyPreview = document.getElementById('emptyPreview');
    const firstPageBtn = document.getElementById('firstPageBtn');
    const prevPageBtn = document.getElementById('prevPageBtn');
    const nextPageBtn = document.getElementById('nextPageBtn');
    const lastPageBtn = document.getElementById('lastPageBtn');
    const pageNow = document.getElementById('pageNow');
    const pageTotal = document.getElementById('pageTotal');
    const jumpInput = document.getElementById('jumpInput');
    const jumpBtn = document.getElementById('jumpBtn');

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

    function createState() {
        return {
            fileBytes: null,
            filename: '',
            pdfDoc: null,
            pageCount: 0,
            page: 1,
            pageW: 0,
            pageH: 0,
            renderToken: 0
        };
    }

    let state = createState();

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

    const PDFJS_SOURCES = [
        {
            lib: 'https://cdn.jsdmirror.com/npm/pdfjs-dist@3.11.174/build/pdf.min.js',
            worker: 'https://cdn.jsdmirror.com/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js',
            base: 'https://cdn.jsdmirror.com/npm/pdfjs-dist@3.11.174/'
        },
        {
            lib: 'https://cdn.bootcdn.net/ajax/libs/pdf.js/3.11.174/pdf.min.js',
            worker: 'https://cdn.bootcdn.net/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
            base: ''
        },
        {
            lib: 'https://cdn.staticfile.org/pdf.js/3.11.174/pdf.min.js',
            worker: 'https://cdn.staticfile.org/pdf.js/3.11.174/pdf.worker.min.js',
            base: ''
        }
    ];

    let activePdfJsSource = null;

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

    let pdfjsPromise = null;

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

    function clearResultMsg() {
        resultMsg.innerHTML = '';
    }

    function getDpi() {
        let dpi = parseInt(dpiInput.value, 10);
        if (isNaN(dpi) || dpi < 36) dpi = 300;
        if (dpi > 1200) dpi = 1200;
        return dpi;
    }

    function calcSizeForPage(pageW, pageH) {
        const mode = sizeModeSelect.value;
        if (mode === 'width') {
            let targetW = parseInt(widthInput.value, 10);
            if (isNaN(targetW) || targetW < 1) targetW = 1600;
            const h = Math.max(1, Math.round(targetW * pageH / pageW));
            return {
                w: Math.max(1, targetW),
                h: h,
                dpi: Math.max(1, Math.min(65535, Math.round(targetW * 72 / pageW)))
            };
        }
        const dpi = getDpi();
        return {
            w: Math.max(1, Math.round(pageW / 72 * dpi)),
            h: Math.max(1, Math.round(pageH / 72 * dpi)),
            dpi: dpi
        };
    }

    function calcExportSize() {
        return calcSizeForPage(state.pageW || 595.28, state.pageH || 841.89);
    }

    function validateExportSize(size) {
        if (size.w * size.h > 268435456) {
            return __i18nT('s11') + size.w + ' × ' + size.h + __i18nT('s12');
        }
        if (size.w > 16384 || size.h > 16384) {
            return __i18nT('s13');
        }
        return '';
    }

    function refreshSizePreview() {
        if (!sizePreview) return;
        if (!state.pdfDoc || !state.pageW) {
            sizePreview.textContent = '';
            return;
        }
        const size = calcExportSize();
        sizePreview.textContent = __i18nF('sizeInfo', [
            size.w,
            size.h,
            state.pageW.toFixed(1),
            state.pageH.toFixed(1),
            size.dpi
        ]);
    }

    function onFormatChange() {
        const f = formatSelect.value;
        const supportsTransparent = (f === 'png' || f === 'svg' || f === 'svgjs');
        transparentLabel.style.display = supportsTransparent ? 'inline-flex' : 'none';
        if (!supportsTransparent) transparentBg.checked = false;
        bgLabel.style.display = 'inline-flex';
        refreshSizePreview();
    }

    function onSizeModeChange() {
        const mode = sizeModeSelect.value;
        dpiLabel.style.display = (mode === 'dpi') ? 'inline-flex' : 'none';
        widthLabel.style.display = (mode === 'width') ? 'inline-flex' : 'none';
        refreshSizePreview();
    }

    async function renderPagePreview(pageNo) {
        const token = ++state.renderToken;
        previewArea.style.display = 'block';
        emptyPreview.style.display = 'none';
        previewBox.innerHTML = '<div class="tip-text">' + escapeHtml(__i18nT('s8')) + '</div>';

        const page = await state.pdfDoc.getPage(pageNo);
        const baseVp = page.getViewport({ scale: 1 });
        if (token !== state.renderToken) return;
        state.pageW = baseVp.width;
        state.pageH = baseVp.height;

        const previewScale = Math.max(0.2, Math.min(3, 1000 / state.pageW));
        const viewport = page.getViewport({ scale: previewScale });
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(viewport.width));
        canvas.height = Math.max(1, Math.round(viewport.height));
        const ctx = canvas.getContext('2d');
        await page.render({
            canvasContext: ctx,
            viewport: viewport,
            background: '#ffffff'
        }).promise;
        if (token !== state.renderToken) return;

        canvas.style.maxWidth = '100%';
        canvas.style.height = 'auto';
        canvas.style.display = 'block';
        canvas.style.background = '#ffffff';
        canvas.style.boxShadow = '0 1px 4px rgba(0,0,0,0.08)';
        previewBox.innerHTML = '';
        previewBox.appendChild(canvas);
    }

    function updatePageNav() {
        if (!state.pdfDoc || !state.pageCount) {
            pageNow.textContent = '1';
            pageTotal.textContent = '1';
            jumpInput.max = 1;
            jumpInput.value = '1';
            firstPageBtn.disabled = true;
            prevPageBtn.disabled = true;
            nextPageBtn.disabled = true;
            lastPageBtn.disabled = true;
            jumpBtn.disabled = true;
            return;
        }
        pageNow.textContent = state.page;
        pageTotal.textContent = state.pageCount;
        jumpInput.max = state.pageCount;
        jumpInput.value = state.page;
        jumpBtn.disabled = false;
        const atFirst = state.page <= 1;
        const atLast = state.page >= state.pageCount;
        firstPageBtn.disabled = atFirst;
        prevPageBtn.disabled = atFirst;
        nextPageBtn.disabled = atLast;
        lastPageBtn.disabled = atLast;
    }

    function resetWorkspace() {
        if (state.pdfDoc) {
            try { state.pdfDoc.destroy(); } catch (e) {}
        }
        state = createState();
        previewArea.style.display = 'none';
        emptyPreview.style.display = 'block';
        previewBox.innerHTML = '';
        if (sizePreview) sizePreview.textContent = '';
        exportBtn.disabled = true;
        multiExportBtn.disabled = true;
        pageRangeInput.disabled = true;
        pageRangeInput.value = '';
        resultMsg.innerHTML = '';
        updatePageNav();
    }

    async function loadPdfFromFile() {
        const file = pdfFile.files && pdfFile.files[0];
        if (!file) {
            showMsg(msgTip, __i18nT('s1'), 'error');
            return;
        }

        loadBtn.disabled = true;
        const oldText = loadBtn.textContent;
        loadBtn.textContent = __i18nT('s3');
        msgTip.textContent = __i18nT('s3');

        try {
            let buffer;
            try {
                buffer = await file.arrayBuffer();
            } catch (readErr) {
                throw new Error(__i18nT('s2'));
            }
            if (!buffer || !buffer.byteLength) throw new Error(__i18nT('s2'));

            resetWorkspace();

            let pdfjsLib;
            try {
                pdfjsLib = await ensurePdfJs();
            } catch (libErr) {
                console.error(libErr);
                throw new Error(__i18nT('s6') + (libErr && libErr.message ? libErr.message : libErr));
            }

            loadBtn.textContent = __i18nT('s4');
            msgTip.textContent = __i18nT('s4');
            const dataCopy = new Uint8Array(buffer.slice(0));
            const doc = await pdfjsLib.getDocument(Object.assign({ data: dataCopy }, pdfDocOptions())).promise;

            state.fileBytes = new Uint8Array(buffer);
            state.filename = file.name || 'converted.pdf';
            state.pdfDoc = doc;
            state.pageCount = doc.numPages;
            state.page = 1;
            updatePageNav();

            await renderPagePreview(1);
            refreshSizePreview();
            exportBtn.disabled = false;
            multiExportBtn.disabled = false;
            pageRangeInput.disabled = false;

            msgTip.textContent = '';
            toast(__i18nF('imported', [
                doc.numPages,
                1,
                state.pageW.toFixed(1),
                state.pageH.toFixed(1)
            ]));
        } catch (e) {
            console.error(e);
            const text = e && e.message ? e.message : e;
            if (text.indexOf(__i18nT('s6')) === 0) showMsg(msgTip, text, 'error');
            else showMsg(msgTip, __i18nT('s7') + text, 'error');
        } finally {
            loadBtn.textContent = oldText;
            loadBtn.disabled = false;
        }
    }

    async function goToPage(p) {
        if (!state.pdfDoc) return;
        p = parseInt(p, 10);
        if (isNaN(p)) {
            updatePageNav();
            return;
        }
        p = Math.max(1, Math.min(state.pageCount, p));
        if (p === state.page) {
            updatePageNav();
            return;
        }
        state.page = p;
        updatePageNav();
        clearResultMsg();
        try {
            await renderPagePreview(p);
            if (state.page !== p) return;
            refreshSizePreview();
            toast(__i18nF('imported', [
                state.pageCount,
                p,
                state.pageW.toFixed(1),
                state.pageH.toFixed(1)
            ]));
            msgTip.textContent = '';
        } catch (e) {
            if (state.page !== p) return;
            console.error(e);
            showMsg(msgTip, __i18nT('s9') + (e && e.message ? e.message : e), 'error');
        }
    }

    function canvasToBlob(canvas, mime, quality) {
        return new Promise(function (resolve, reject) {
            canvas.toBlob(function (blob) {
                if (blob) resolve(blob);
                else reject(new Error(__i18nT('s16')));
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

    function buildFilename(base, pageNo, ext) {
        let name = String(base || 'converted').replace(/\.[^.]+$/, '');
        name = name.replace(/[\\/:*?"<>|]+/g, '_').trim() || 'converted';
        return name + '_' + pageNo + '.' + ext;
    }

    function buildZipFilename(base) {
        let name = String(base || 'converted').replace(/\.[^.]+$/, '');
        name = name.replace(/[\\/:*?"<>|]+/g, '_').trim() || 'converted';
        return name + '.zip';
    }

    let crc32Table = null;

    function getCrc32Table() {
        if (crc32Table) return crc32Table;
        crc32Table = new Uint32Array(256);
        for (let n = 0; n < 256; n++) {
            let c = n;
            for (let k = 0; k < 8; k++) {
                c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
            }
            crc32Table[n] = c >>> 0;
        }
        return crc32Table;
    }

    function crc32Bytes(bytes) {
        const table = getCrc32Table();
        let c = 0xFFFFFFFF;
        for (let i = 0; i < bytes.length; i++) {
            c = table[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
        }
        return (c ^ 0xFFFFFFFF) >>> 0;
    }

    function buildZip(files) {
        if (files.length > 65535) throw new Error(__i18nT('s24'));
        const encoder = new TextEncoder();
        const now = new Date();
        const dosTime = ((now.getHours() & 31) << 11) |
            ((now.getMinutes() & 63) << 5) |
            ((Math.floor(now.getSeconds() / 2)) & 31);
        const dosDate = (((now.getFullYear() - 1980) & 127) << 9) |
            (((now.getMonth() + 1) & 15) << 5) |
            (now.getDate() & 31);
        const parts = [];
        const central = [];
        let offset = 0;

        for (let i = 0; i < files.length; i++) {
            const nameBytes = encoder.encode(files[i].name);
            const data = files[i].bytes;
            const crc = crc32Bytes(data);
            const size = data.length;
            if (offset + 30 + nameBytes.length + size > 0xFFFFFFFF) {
                throw new Error(__i18nT('s24'));
            }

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
        if (offset + centralSize + 22 > 0xFFFFFFFF) {
            throw new Error(__i18nT('s24'));
        }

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

    function bytesToBase64(bytes) {
        let out = '';
        const chunk = 0x8000;
        for (let i = 0; i < bytes.length; i += chunk) {
            out += String.fromCharCode.apply(null, bytes.subarray(i, Math.min(i + chunk, bytes.length)));
        }
        return btoa(out);
    }

    async function renderPageCanvas(pageNo, size, transparent, bg) {
        const page = await state.pdfDoc.getPage(pageNo);
        const baseVp = page.getViewport({ scale: 1 });
        const viewport = page.getViewport({ scale: size.w / baseVp.width });
        const renderCanvas = document.createElement('canvas');
        renderCanvas.width = size.w;
        renderCanvas.height = size.h;
        const ctx = renderCanvas.getContext('2d');
        await page.render({
            canvasContext: ctx,
            viewport: viewport,
            background: transparent ? 'rgba(0,0,0,0)' : bg
        }).promise;

        if (transparent) return renderCanvas;
        const finalCanvas = document.createElement('canvas');
        finalCanvas.width = size.w;
        finalCanvas.height = size.h;
        const fctx = finalCanvas.getContext('2d');
        fctx.fillStyle = bg;
        fctx.fillRect(0, 0, size.w, size.h);
        fctx.drawImage(renderCanvas, 0, 0);
        return finalCanvas;
    }

    async function exportBuiltinSvg(pageNo, size, transparent, bg) {
        const canvas = await renderPageCanvas(pageNo, size, transparent, bg);
        const pngBlob = await canvasToBlob(canvas, 'image/png');
        const pngBytes = new Uint8Array(await pngBlob.arrayBuffer());
        const base64 = bytesToBase64(pngBytes);
        const svg = '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="' +
            size.w + '" height="' + size.h + '" viewBox="0 0 ' + size.w + ' ' + size.h + '">' +
            '<image x="0" y="0" width="' + size.w + '" height="' + size.h +
            '" preserveAspectRatio="none" xlink:href="data:image/png;base64,' + base64 + '"/></svg>';
        return new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    }

    let pdfSvgPromise = null;

    function ensurePdfToSvg() {
        if (window.PdfToSvg && typeof window.PdfToSvg.convert === 'function') {
            return Promise.resolve(window.PdfToSvg);
        }
        if (!pdfSvgPromise) {
            pdfSvgPromise = loadScriptTag(SCRIPT_BASE + 'pdf-svg.js').then(function () {
                if (!window.PdfToSvg || typeof window.PdfToSvg.convert !== 'function') {
                    throw new Error(__i18nT('s19'));
                }
                return window.PdfToSvg;
            });
            pdfSvgPromise.catch(function () { pdfSvgPromise = null; });
        }
        return pdfSvgPromise;
    }

    async function exportVectorSvg(pageNo, size, transparent, bg) {
        const PdfToSvg = await ensurePdfToSvg();
        const res = await PdfToSvg.convert(state.fileBytes, {
            page: pageNo,
            pixelWidth: size.w,
            pixelHeight: size.h,
            background: transparent ? null : bg
        });
        return {
            blob: new Blob([res.svg], { type: 'image/svg+xml;charset=utf-8' }),
            rasterized: !!res.rasterized
        };
    }

    async function exportRaster(format, pageNo, size, transparent, bg) {
        await ensurePdfJs();
        const finalCanvas = await renderPageCanvas(pageNo, size, transparent, bg);

        if (format === 'tiff') {
            return canvasToTiffBlob(finalCanvas, { dpi: size.dpi });
        }
        if (format === 'png') {
            let blob = await canvasToBlob(finalCanvas, 'image/png');
            return applyPngDpi(blob, size.dpi);
        }
        let blob = await canvasToBlob(finalCanvas, 'image/jpeg', 0.92);
        return applyJpegDpi(blob, size.dpi);
    }

    async function exportPageBlob(pageNo, format, size, transparent, bg, skipVectorScript) {
        const result = {
            blob: null,
            prefixNote: '',
            suffixNote: '',
            msgType: 'success',
            scriptFailed: false
        };
        if (format === 'svg') {
            result.blob = await exportBuiltinSvg(pageNo, size, transparent, bg);
            result.suffixNote = __i18nT('s21');
        } else if (format === 'svgjs') {
            if (skipVectorScript) {
                result.blob = await exportBuiltinSvg(pageNo, size, transparent, bg);
                result.suffixNote = __i18nT('s21');
            } else {
                try {
                    const out = await exportVectorSvg(pageNo, size, transparent, bg);
                    result.blob = out.blob;
                    if (out.rasterized) result.suffixNote = __i18nT('s20');
                } catch (e) {
                    console.warn(e);
                    result.prefixNote = __i18nT('s22');
                    result.msgType = 'error';
                    result.scriptFailed = true;
                    result.blob = await exportBuiltinSvg(pageNo, size, transparent, bg);
                }
            }
        } else {
            result.blob = await exportRaster(format, pageNo, size, transparent, bg);
        }
        if (!result.blob) throw new Error(__i18nT('s16'));
        return result;
    }

    function wait(ms) {
        return new Promise(function (resolve) { setTimeout(resolve, ms); });
    }

    function parsePageTokens(text, total) {
        const raw = String(text || '').trim();
        if (!raw) return { error: __i18nT('s23') };
        const parts = raw.split(/[\s,，、;；]+/).filter(Boolean);
        if (!parts.length) return { error: __i18nT('s23') };
        const set = new Set();
        for (let i = 0; i < parts.length; i++) {
            const token = parts[i];
            const m = token.match(/^(\d+)(?:[-~－](\d+))?$/);
            if (!m) return { error: __i18nF('badPageRange', [token]) };
            let a = parseInt(m[1], 10);
            let b = m[2] ? parseInt(m[2], 10) : a;
            if (a < 1 || b < 1 || a > total || b > total) {
                return { error: __i18nF('pageOutRange', [token, total]) };
            }
            if (a > b) {
                const t = a;
                a = b;
                b = t;
            }
            for (let p = a; p <= b; p++) set.add(p);
        }
        return { pages: Array.from(set).sort(function (a, b) { return a - b; }) };
    }

    async function doExport() {
        if (!state.fileBytes || !state.pdfDoc) {
            showMsg(resultMsg, __i18nT('s10'), 'error');
            return;
        }

        const format = formatSelect.value;
        const pageNo = state.page;
        const size = calcExportSize();
        const sizeError = validateExportSize(size);
        if (sizeError) {
            showMsg(resultMsg, sizeError, 'error');
            return;
        }

        exportBtn.disabled = true;
        multiExportBtn.disabled = true;
        const oldText = exportBtn.textContent;
        exportBtn.textContent = __i18nT('s14');
        resultMsg.innerHTML = '';

        try {
            const isSvg = (format === 'svg' || format === 'svgjs');
            const transparent = transparentBg.checked && (format === 'png' || isSvg);
            const bg = bgColorInput.value || '#ffffff';
            const ext = isSvg ? 'svg' : (format === 'tiff' ? 'tif' : format);
            const filename = buildFilename(state.filename, pageNo, ext);

            if (format === 'svgjs') {
                exportBtn.textContent = __i18nT('s15');
                resultMsg.textContent = __i18nT('s15');
            } else {
                resultMsg.textContent = __i18nT('s14');
            }

            const out = await exportPageBlob(pageNo, format, size, transparent, bg, false);
            downloadBlob(out.blob, filename);

            const typeText = isSvg ? 'SVG' : ('DPI ' + size.dpi);
            showMsg(resultMsg, out.prefixNote + __i18nF('exportOk', [filename, size.w, size.h, typeText]) + out.suffixNote, out.msgType);
            toast(__i18nT('s18') + ext.toUpperCase());
        } catch (e) {
            console.error(e);
            showMsg(resultMsg, __i18nT('s17') + (e && e.message ? e.message : e), 'error');
        } finally {
            exportBtn.textContent = oldText;
            exportBtn.disabled = false;
            multiExportBtn.disabled = false;
        }
    }

    async function doExportMulti() {
        if (!state.fileBytes || !state.pdfDoc) {
            showMsg(resultMsg, __i18nT('s10'), 'error');
            return;
        }

        const parsed = parsePageTokens(pageRangeInput.value, state.pageCount);
        if (parsed.error) {
            showMsg(resultMsg, parsed.error, 'error');
            return;
        }

        const pages = parsed.pages;
        const format = formatSelect.value;
        const isSvg = (format === 'svg' || format === 'svgjs');
        const transparent = transparentBg.checked && (format === 'png' || isSvg);
        const bg = bgColorInput.value || '#ffffff';
        const ext = isSvg ? 'svg' : (format === 'tiff' ? 'tif' : format);

        exportBtn.disabled = true;
        multiExportBtn.disabled = true;
        pageRangeInput.disabled = true;
        const oldMultiText = multiExportBtn.textContent;
        multiExportBtn.textContent = __i18nT('s14');
        resultMsg.innerHTML = '';

        let currentPage = null;
        try {
            let prefixNote = '';
            let suffixNote = '';
            let msgType = 'success';
            let vectorUnavailable = false;
            const total = pages.length;
            const files = [];

            for (let i = 0; i < total; i++) {
                const p = pages[i];
                currentPage = p;
                const progressText = __i18nF('multiProgress', [i + 1, total]);
                resultMsg.textContent = progressText;

                const page = await state.pdfDoc.getPage(p);
                const baseVp = page.getViewport({ scale: 1 });
                const size = calcSizeForPage(baseVp.width, baseVp.height);
                const sizeError = validateExportSize(size);
                if (sizeError) {
                    throw new Error(__i18nF('pagePrefix', [p]) + sizeError);
                }

                const filename = buildFilename(state.filename, p, ext);
                if (format === 'svgjs' && !vectorUnavailable) {
                    resultMsg.textContent = __i18nT('s15');
                }

                const out = await exportPageBlob(p, format, size, transparent, bg, vectorUnavailable);
                if (out.scriptFailed) vectorUnavailable = true;
                resultMsg.textContent = progressText;
                if (out.prefixNote && !prefixNote) {
                    prefixNote = out.prefixNote;
                    msgType = 'error';
                }
                if (out.suffixNote) {
                    if (format === 'svg') suffixNote = out.suffixNote;
                    else if (!suffixNote) suffixNote = out.suffixNote;
                }

                files.push({
                    name: filename,
                    bytes: new Uint8Array(await out.blob.arrayBuffer())
                });
            }

            if (format === 'svg' && !suffixNote) suffixNote = __i18nT('s21');
            resultMsg.textContent = __i18nF('multiPackaging', []);
            const zipBlob = buildZip(files);
            const zipName = buildZipFilename(state.filename);
            downloadBlob(zipBlob, zipName);

            const pageText = pages.join(', ');
            resultMsg.innerHTML = '';
            showMsg(resultMsg, prefixNote + __i18nF('exportMultiOk', [pages.length, zipName, pageText]) + suffixNote, msgType);
            toast(__i18nF('multiToast', [pages.length]));
        } catch (e) {
            console.error(e);
            const pageNote = currentPage ? __i18nF('pagePrefix', [currentPage]) : '';
            showMsg(resultMsg, __i18nT('s17') + pageNote + (e && e.message ? e.message : e), 'error');
        } finally {
            multiExportBtn.textContent = oldMultiText;
            exportBtn.disabled = false;
            multiExportBtn.disabled = false;
            pageRangeInput.disabled = false;
        }
    }

    pdfFile.addEventListener('change', function (e) {
        if (!e.target.files || e.target.files.length === 0) return;
        loadPdfFromFile();
    });

    loadBtn.addEventListener('click', loadPdfFromFile);
    formatSelect.addEventListener('change', onFormatChange);
    sizeModeSelect.addEventListener('change', onSizeModeChange);
    dpiInput.addEventListener('input', refreshSizePreview);
    widthInput.addEventListener('input', refreshSizePreview);
    firstPageBtn.addEventListener('click', function () {
        if (state.page > 1) goToPage(1);
    });
    prevPageBtn.addEventListener('click', function () {
        if (state.page > 1) goToPage(state.page - 1);
    });
    nextPageBtn.addEventListener('click', function () {
        if (state.page < state.pageCount) goToPage(state.page + 1);
    });
    lastPageBtn.addEventListener('click', function () {
        if (state.page < state.pageCount) goToPage(state.pageCount);
    });
    jumpBtn.addEventListener('click', function () {
        goToPage(jumpInput.value);
    });
    jumpInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            goToPage(jumpInput.value);
        }
    });
    exportBtn.addEventListener('click', doExport);
    multiExportBtn.addEventListener('click', doExportMulti);
    pageRangeInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            doExportMulti();
        }
    });

    onFormatChange();
    onSizeModeChange();
    updatePageNav();
})();