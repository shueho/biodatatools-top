(function () {
    'use strict';

    const SVG_NS = 'http://www.w3.org/2000/svg';
    const MM_PER_PT = 25.4 / 72;
    const BASE_SCALE = 96 / 25.4;
    const DEFAULT_IMAGE_ZOOM = 0.8;
    const LANG = window.COMPOSER_LANG || (document.documentElement.lang.toLowerCase().startsWith('zh') ? 'zh' : 'en');

    const TEXTS = {
        zh: {
            artboard: '画板',
            artboardSub: '主画板',
            grid: '网格线',
            labels: '子图标签',
            image: '图片',
            noSelection: '未选择对象',
            noSelectionSub: '点击左侧对象或画板进行编辑',
            emptyLayers: '还没有图片，点击上方“导入图片”或拖入文件。',
            showLayer: '显示',
            hideLayer: '隐藏',
            fixed: '固定',
            notExported: '不导出',
            noLabel: '不显示',
            directionRow: '逐行',
            directionCol: '逐列',
            rowSpanUnit: '行',
            colSpanUnit: '列',
            cellUnit: '格',
            rowLabel: '第{n}行',
            cellOptionRowCol: '第{r}行第{c}格',
            cellOptionOther: '第{r}行第{c}格',
            labelBracketUpper: '(A)',
            labelBracketLower: '(a)',
            labelUpper: 'A',
            labelLower: 'a',
            loadFonts: '读取本地字体',
            loadFontsLoading: '读取中…',
            loadFontsDone: '已读取本地字体',
            fontsLoading: '正在读取本地字体，请稍候…',
            fontsLoaded: '已读取{n}个本地字体',
            fontsReady: '本地字体已读取（{n}个）',
            fontsDenied: '未获得读取本地字体的权限',
            fontsUnsupported: '当前浏览器不支持读取全部本地字体',
            fontCommon: '常用字体',
            fontLocal: '本地字体',
            fontCurrent: '当前字体',
            importImage: '导入图片',
            toastImported: '已导入{n}张图片',
            toastImportFail: '无法读取该图片文件',
            toastImportNone: '没有可导入的图片文件',
            toastNoFreeCell: '所有单元格已占用，新图片未导入',
            toastImportOverflow: '单元格已满，多余的{m}张图片未导入',
            toastImportedSkip: '已导入{n}张图片，单元格已满，{m}张图片未导入',
            toastPdfImporting: '正在读取PDF…',
            toastPdfImportFail: '无法读取该PDF文件',
            toastPdfSourceMissing: '找不到对应PDF源文件',
            toastPdfConverting: '正在加载PDF引擎并转换为SVG…',
            toastPdfEngineLoading: 'PDF引擎加载中，请稍候…',
            toastPdfConverted: '已转换为SVG',
            toastPdfConvertedBitmap: '复杂页面已转换为内嵌位图的SVG',
            toastPdfConvertFail: 'PDF转换SVG失败',
            pdfFormatBitmap: 'PDF位图',
            pdfFormatSvg: 'SVG矢量',
            pdfFormatSvgBitmap: 'SVG（位图回退）',
            pdfConverting: '转换中…',
            btnPdfToSvg: '转换为SVG',
            toastCropOn: '裁剪模式已开启，选择图片后拖动边框进行裁剪',
            toastCropOff: '已退出裁剪模式',
            toastCropNeedImage: '请先选择一张图片',
            toastCropReset: '已重置裁剪',
            toastZoomReset: '已恢复80%缩放',
            toastFreeOn: '已开启自由移动，可直接拖动图片',
            toastFreeOff: '图片已恢复到所在单元格',
            freeMoveTitle: '图片操作',
            freeMoveButton: '自由移动图片',
            freeMoveHint: '点击后可在画板上随意拖动',
            freeRestoreButton: '恢复单元格位置',
            freeRestoreHint: '点击后回到所在单元格',
            freeBadge: '自由移动',
            toastLabelOffsetReset: '已重置标签偏移',
            toastGridEven: '已均分网格',
            toastGridReset: '已重置网格',
            toastMerged: '已合并单元格',
            toastMergeOverlap: '合并后的区域会与其他单元格重叠，请先调整边线',
            toastMergeBothImages: '两个单元格内都有图片，请先移动其中一个',
            toastNoSharedEdge: '这条边没有相邻的公共边',
            mergeMenuTitle: '公共边操作',
            mergeCellButton: '合并单元格',
            quickAlign: '相邻边联动对齐',
            quickAlignTitle: '开启后所有单元格自动保持公共边，拖动公共边会同时移动两侧；关闭后可调整间隙',
            toastQuickAlignOn: '相邻边联动对齐已开启，所有单元格保持公共边',
            toastQuickAlignOff: '相邻边联动对齐已关闭，可以调整间隙',
            toastQuickAlignAutoOff: '已设置间隙，相邻边联动对齐自动关闭',
            toastSaved: 'SVG文件已保存',
            toastPng: 'PNG图片已导出',
            toastPngFail: 'PNG导出失败，请检查图片数据',
            toastUndo: '已撤销',
            toastRedo: '已重做',
            toastDeleted: '已删除图片',
            toastImportPdfNeed: '请先选择PDF图片',
            cropOn: '关闭裁剪',
            cropOff: '开启裁剪',
            spacingError: '尺寸数值无效',
            imageDeleted: '图片已删除'
        },
        en: {
            artboard: 'Artboard',
            artboardSub: 'Main artboard',
            grid: 'Grid',
            labels: 'Panel Labels',
            image: 'Image',
            noSelection: 'No selection',
            noSelectionSub: 'Click an object or the artboard to edit',
            emptyLayers: 'No images yet. Click “Import Image” or drop files here.',
            showLayer: 'Show',
            hideLayer: 'Hide',
            fixed: 'Fixed',
            notExported: 'Guide',
            noLabel: 'Hidden',
            directionRow: 'Rows',
            directionCol: 'Columns',
            rowSpanUnit: 'rows',
            colSpanUnit: 'cols',
            cellUnit: 'cells',
            rowLabel: 'Row {n}',
            cellOptionRowCol: 'Row {r}, cell {c}',
            cellOptionOther: 'Row {r}, cell {c}',
            labelBracketUpper: '(A)',
            labelBracketLower: '(a)',
            labelUpper: 'A',
            labelLower: 'a',
            loadFonts: 'Load local fonts',
            loadFontsLoading: 'Loading…',
            loadFontsDone: 'Local fonts loaded',
            fontsLoading: 'Loading local fonts, please wait…',
            fontsLoaded: '{n} local fonts loaded',
            fontsReady: '{n} local fonts already loaded',
            fontsDenied: 'Permission to read local fonts was not granted',
            fontsUnsupported: 'This browser cannot list all local fonts',
            fontCommon: 'Common fonts',
            fontLocal: 'Local fonts',
            fontCurrent: 'Current font',
            importImage: 'Import Image',
            toastImported: '{n} image(s) imported',
            toastImportFail: 'Could not read this image file',
            toastImportNone: 'No importable image files found',
            toastNoFreeCell: 'All cells are occupied; the new image was not imported',
            toastImportOverflow: 'All cells are occupied; {m} extra image(s) were not imported',
            toastImportedSkip: 'Imported {n} image(s); all cells are occupied, {m} extra image(s) were not imported',
            toastPdfImporting: 'Reading PDF…',
            toastPdfImportFail: 'Could not read this PDF file',
            toastPdfSourceMissing: 'PDF source not available',
            toastPdfConverting: 'Loading PDF engine and converting to SVG…',
            toastPdfEngineLoading: 'Loading PDF engine, please wait…',
            toastPdfConverted: 'Converted to SVG',
            toastPdfConvertedBitmap: 'Complex page converted to SVG with embedded bitmap',
            toastPdfConvertFail: 'PDF to SVG conversion failed',
            pdfFormatBitmap: 'PDF bitmap',
            pdfFormatSvg: 'SVG vector',
            pdfFormatSvgBitmap: 'SVG (bitmap fallback)',
            pdfConverting: 'Converting…',
            btnPdfToSvg: 'Convert to SVG',
            toastCropOn: 'Crop mode on. Select an image and drag the crop frame.',
            toastCropOff: 'Crop mode off',
            toastCropNeedImage: 'Select an image first',
            toastCropReset: 'Crop reset',
            toastZoomReset: 'Scale reset to 80%',
            toastFreeOn: 'Free move on: drag the image anywhere',
            toastFreeOff: 'Image returned to its cell',
            freeMoveTitle: 'Image Actions',
            freeMoveButton: 'Free Move',
            freeMoveHint: 'Click, then drag the image anywhere on the artboard',
            freeRestoreButton: 'Return to Cell',
            freeRestoreHint: 'Click to place the image back in its cell',
            freeBadge: 'Free',
            toastLabelOffsetReset: 'Label offset reset',
            toastGridEven: 'Grid tracks evened',
            toastGridReset: 'Grid reset',
            toastMerged: 'Cells merged',
            toastMergeOverlap: 'The merged area would overlap other cells. Adjust the edges first.',
            toastMergeBothImages: 'Both cells contain images. Move one of them first.',
            toastNoSharedEdge: 'No adjacent shared edge here',
            mergeMenuTitle: 'Shared Edge',
            mergeCellButton: 'Merge with this cell',
            quickAlign: 'Adjacent Edge Align',
            quickAlignTitle: 'When on, all cells keep shared edges and dragging a shared edge moves both sides together; turn it off to adjust gaps',
            toastQuickAlignOn: 'Adjacent edge align on: all cells keep shared edges',
            toastQuickAlignOff: 'Adjacent edge align off: gaps can now be adjusted',
            toastQuickAlignAutoOff: 'Gap set; adjacent edge align turned off automatically',
            toastSaved: 'SVG file saved',
            toastPng: 'PNG image exported',
            toastPngFail: 'PNG export failed. Check the image data.',
            toastUndo: 'Undone',
            toastRedo: 'Redone',
            toastDeleted: 'Image deleted',
            toastImportPdfNeed: 'Select a PDF image first',
            cropOn: 'Turn Off Crop',
            cropOff: 'Start Crop',
            spacingError: 'Invalid dimension value',
            imageDeleted: 'Image deleted'
        }
    };
    const T = TEXTS[LANG] || TEXTS.zh;

    const $ = id => document.getElementById(id);
    const svg = $('editorSvg');
    const stageWrap = $('stageWrap');
    const viewport = $('viewport');
    const stageDefs = $('stageDefs');
    const paperRect = $('paperRect');
    const imageLayer = $('imageLayer');
    const labelLayer = $('labelLayer');
    const gridLayer = $('gridLayer');
    const selectionLayer = $('selectionLayer');
    const layerList = $('layerList');
    const fileInput = $('fileImage');
    const editorToast = $('editorToast');

    function defaultState() {
        return {
            doc: { width: 180, height: 120, bg: '#ffffff', presetValue: 'custom' },
            grid: {
                visible: true,
                rows: 2,
                cols: 2,
                blocks: [],
                quickAlign: true,
                margins: { top: 10, right: 10, bottom: 10, left: 10 },
                gaps: { row: 0, col: 0 }
            },
            labels: {
                visible: true,
                style: 'bracketUpper',
                direction: 'row',
                fontFamily: 'Times New Roman',
                fontSize: 10,
                bold: false,
                italic: false,
                color: '#000000',
                offsetX: 0,
                offsetY: 0,
                itemOffsets: {}
            },
            images: []
        };
    }

    let state = defaultState();
    const view = { scale: BASE_SCALE, tx: 0, ty: 0 };
    let selection = 'artboard';
    let cropMode = false;
    let cropEditAnchor = null;
    let drag = null;
    let lastEdgeContact = null;
    let individualLabelId = null;
    let lastLabelClick = null;
    let spaceDown = false;
    let imageSeq = 0;
    let currentLayout = null;
    const history = [];
    let historyIndex = -1;

    function clamp(value, min, max) {
        return Math.min(max, Math.max(min, value));
    }

    function round(value, digits) {
        const p = Math.pow(10, digits == null ? 2 : digits);
        return Math.round(Number(value) * p) / p;
    }

    function num(value, fallback) {
        const n = Number(value);
        return isFinite(n) ? n : (fallback || 0);
    }

    function deepCopy(value) {
        return JSON.parse(JSON.stringify(value));
    }

    function esc(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    function escAttr(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/"/g, '&quot;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    function fmt(value, digits) {
        const v = round(num(value), digits == null ? 3 : digits);
        return String(Object.is(v, -0) ? 0 : v);
    }

    function fmtMm(value) {
        const v = round(num(value), 2);
        return String(Number(v.toFixed(2)));
    }

    let toastTimer = null;
    function toast(message) {
        if (!editorToast) return;
        editorToast.textContent = message;
        editorToast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => editorToast.classList.remove('show'), 1900);
    }

    function downloadBlob(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1200);
    }

    function baseName(name) {
        return String(name || '').replace(/\.[^.]+$/, '').trim();
    }

    function isPdfFile(file) {
        return !!file && (/pdf/i.test(file.type || '') || /\.pdf$/i.test(file.name || ''));
    }

    function isSvgFile(file) {
        return !!file && (/svg/i.test(file.type || '') || /\.svg$/i.test(file.name || ''));
    }

    function selectedImage() {
        if (typeof selection !== 'string' || selection.indexOf('image:') !== 0) return null;
        const id = selection.slice(6);
        return state.images.find(o => o.id === id) || null;
    }

    function sumArray(arr) {
        return arr.reduce((a, b) => a + b, 0);
    }

    let blockSeq = 0;
    function nextBlockId() {
        blockSeq += 1;
        return 'blk_' + Date.now().toString(36) + '_' + blockSeq;
    }

    function initialCellRect(r, c, rows, cols, margins, gaps, doc) {
        const left = Math.max(0, num(margins.left));
        const top = Math.max(0, num(margins.top));
        const right = Math.max(0, num(margins.right));
        const bottom = Math.max(0, num(margins.bottom));
        const gapX = Math.max(0, num(gaps.col));
        const gapY = Math.max(0, num(gaps.row));
        const usableW = Math.max(1, num(doc.width) - left - right - gapX * (cols - 1));
        const usableH = Math.max(1, num(doc.height) - top - bottom - gapY * (rows - 1));
        const colW = usableW / cols;
        const rowH = usableH / rows;
        const x0 = left + c * (colW + gapX);
        const y0 = top + r * (rowH + gapY);
        return { x0: x0, y0: y0, x1: x0 + colW, y1: y0 + rowH };
    }

    function decorateBlock(block) {
        let cells = Array.isArray(block.cells) ? block.cells : [];
        cells = cells.map(cell => [Math.round(num(cell && cell[0], 0)), Math.round(num(cell && cell[1], 0))]);
        if (!cells.length) cells = [[0, 0]];
        const seen = new Set();
        block.cells = cells.filter(cell => {
            const key = cell[0] + ':' + cell[1];
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        });
        let minR = Infinity;
        let minC = Infinity;
        let maxR = -Infinity;
        let maxC = -Infinity;
        block.cells.forEach(cell => {
            minR = Math.min(minR, cell[0]);
            maxR = Math.max(maxR, cell[0]);
            minC = Math.min(minC, cell[1]);
            maxC = Math.max(maxC, cell[1]);
        });
        block.rowStart = minR;
        block.colStart = minC;
        block.rowSpan = maxR - minR + 1;
        block.colSpan = maxC - minC + 1;
        const r = block.rect || {};
        let x0 = num(r.x0, 0);
        let y0 = num(r.y0, 0);
        let x1 = num(r.x1, x0 + 10);
        let y1 = num(r.y1, y0 + 10);
        if (x1 < x0) {
            const t = x0;
            x0 = x1;
            x1 = t;
        }
        if (y1 < y0) {
            const t = y0;
            y0 = y1;
            y1 = t;
        }
        block.rect = { x0: x0, y0: y0, x1: x1, y1: y1 };
        return block;
    }

    function sortBlocks() {
        state.grid.blocks.sort((a, b) => a.rowStart - b.rowStart || a.colStart - b.colStart || a.id.localeCompare(b.id));
    }

    function createInitialBlocks(rows, cols) {
        const g = state.grid;
        const blocks = [];
        for (let r = 0; r < rows; r += 1) {
            for (let c = 0; c < cols; c += 1) {
                blocks.push(decorateBlock({
                    id: nextBlockId(),
                    cells: [[r, c]],
                    rect: initialCellRect(r, c, rows, cols, g.margins, g.gaps, state.doc)
                }));
            }
        }
        return blocks;
    }

    function ensureGrid() {
        const g = state.grid;
        g.rows = clamp(Math.round(num(g.rows, 2)), 1, 12);
        g.cols = clamp(Math.round(num(g.cols, 2)), 1, 12);
        if (!g.margins) g.margins = { top: 10, right: 10, bottom: 10, left: 10 };
        if (!g.gaps) g.gaps = { row: 0, col: 0 };
        if (typeof g.quickAlign !== 'boolean') g.quickAlign = true;
        if (g.quickAlign) {
            g.gaps.row = 0;
            g.gaps.col = 0;
        }
        if (!Array.isArray(g.blocks) || !g.blocks.length) {
            g.blocks = createInitialBlocks(g.rows, g.cols);
        }
        g.blocks.forEach(decorateBlock);
        sortBlocks();
    }

    function computeLayout() {
        ensureGrid();
        const g = state.grid;
        return {
            rows: g.rows,
            cols: g.cols,
            blocks: g.blocks
        };
    }

    function scaleGridWithDoc(oldW, oldH, newW, newH) {
        const sx = num(newW, oldW) / Math.max(1, num(oldW, 1));
        const sy = num(newH, oldH) / Math.max(1, num(oldH, 1));
        if (!isFinite(sx) || !isFinite(sy) || sx <= 0 || sy <= 0) return;
        const g = state.grid;
        if (g) {
            if (Array.isArray(g.blocks)) {
                g.blocks.forEach(b => {
                    if (!b || !b.rect) return;
                    b.rect = {
                        x0: b.rect.x0 * sx,
                        y0: b.rect.y0 * sy,
                        x1: b.rect.x1 * sx,
                        y1: b.rect.y1 * sy
                    };
                });
            }
            if (g.margins) {
                g.margins.left = round(num(g.margins.left, 0) * sx, 2);
                g.margins.right = round(num(g.margins.right, 0) * sx, 2);
                g.margins.top = round(num(g.margins.top, 0) * sy, 2);
                g.margins.bottom = round(num(g.margins.bottom, 0) * sy, 2);
            }
            if (g.gaps) {
                g.gaps.col = round(num(g.gaps.col, 0) * sx, 2);
                g.gaps.row = round(num(g.gaps.row, 0) * sy, 2);
            }
        }
        state.images.forEach(o => {
            if (!o || !o.free) return;
            o.freeDx = round(num(o.freeDx, 0) * sx, 2);
            o.freeDy = round(num(o.freeDy, 0) * sy, 2);
        });
        if (state.labels) {
            state.labels.offsetX = round(num(state.labels.offsetX, 0) * sx, 2);
            state.labels.offsetY = round(num(state.labels.offsetY, 0) * sy, 2);
            const offsets = state.labels.itemOffsets;
            if (offsets && typeof offsets === 'object') {
                Object.keys(offsets).forEach(key => {
                    const item = offsets[key];
                    if (!item) return;
                    offsets[key] = { x: round(num(item.x, 0) * sx, 2), y: round(num(item.y, 0) * sy, 2) };
                });
            }
        }
    }

    function blockRect(block) {
        if (!block || !block.rect) return { x: 0, y: 0, w: 1, h: 1 };
        const r = block.rect;
        return { x: r.x0, y: r.y0, w: Math.max(0.001, r.x1 - r.x0), h: Math.max(0.001, r.y1 - r.y0) };
    }

    function rectsOverlap(a, b, eps) {
        const e = eps == null ? 0.001 : eps;
        return Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0) > e &&
            Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0) > e;
    }

    function blockAtPoint(pt, layout) {
        const blocks = layout.blocks;
        for (let i = blocks.length - 1; i >= 0; i -= 1) {
            const b = blocks[i];
            const r = b.rect;
            if (pt.x >= r.x0 && pt.x <= r.x1 && pt.y >= r.y0 && pt.y <= r.y1) return b;
        }
        return null;
    }

    function getImageBlock(o, layout) {
        const blocks = layout.blocks;
        if (!blocks.length) return null;
        return blocks.find(b => b.id === o.blockId) || blocks[0];
    }

    function computeImageRegion(o, layout) {
        const block = getImageBlock(o, layout);
        if (!block) return { x: 0, y: 0, w: 1, h: 1, block: null, blockId: null };
        const rect = blockRect(block);
        return { x: rect.x, y: rect.y, w: rect.w, h: rect.h, block: block, blockId: block.id };
    }

    function freeBlockIds(layout) {
        const occupied = new Set();
        state.images.forEach(o => {
            const block = getImageBlock(o, layout);
            if (block) occupied.add(block.id);
        });
        return layout.blocks.filter(b => !occupied.has(b.id)).map(b => b.id);
    }

    function normalizeImagePlacements(preferredId) {
        const layout = computeLayout();
        if (!layout.blocks.length) return;
        const ordered = state.images.slice();
        if (preferredId) {
            const idx = ordered.findIndex(o => o.id === preferredId);
            if (idx > 0) ordered.splice(0, 0, ordered.splice(idx, 1)[0]);
        }
        const used = new Set();
        ordered.forEach(o => {
            let block = layout.blocks.find(b => b.id === o.blockId);
            if (!block || used.has(block.id)) {
                const free = layout.blocks.find(b => !used.has(b.id));
                if (free) block = free;
                else if (!block) block = layout.blocks[0];
            }
            o.blockId = block.id;
            used.add(block.id);
        });
    }

    function captureAnchors() {
        const layout = computeLayout();
        const map = new Map();
        state.images.forEach(o => {
            const block = getImageBlock(o, layout);
            if (block) map.set(o.id, { r: block.rowStart, c: block.colStart });
        });
        return map;
    }

    function resetGridForCounts(rows, cols, anchors) {
        const g = state.grid;
        const oldAnchors = anchors || captureAnchors();
        g.rows = clamp(Math.round(num(rows, g.rows)), 1, 12);
        g.cols = clamp(Math.round(num(cols, g.cols)), 1, 12);
        g.blocks = createInitialBlocks(g.rows, g.cols);
        if (state.labels) state.labels.itemOffsets = {};
        individualLabelId = null;
        ensureGrid();
        const layout = computeLayout();
        state.images.forEach(o => {
            const old = oldAnchors.get(o.id);
            let block = null;
            if (old) {
                const r = clamp(old.r, 0, g.rows - 1);
                const c = clamp(old.c, 0, g.cols - 1);
                block = layout.blocks.find(b => b.cells.some(cell => cell[0] === r && cell[1] === c)) || layout.blocks[0];
            }
            if (!block) block = layout.blocks.find(b => b.id === o.blockId) || layout.blocks[0];
            o.blockId = block.id;
        });
        normalizeImagePlacements();
    }

    function relayoutBlocksKeepingMerges() {
        const g = state.grid;
        ensureGrid();
        g.blocks.forEach(block => {
            let minX = Infinity;
            let minY = Infinity;
            let maxX = -Infinity;
            let maxY = -Infinity;
            block.cells.forEach(cell => {
                const r = cell[0];
                const c = cell[1];
                if (r < 0 || r >= g.rows || c < 0 || c >= g.cols) return;
                const cr = initialCellRect(r, c, g.rows, g.cols, g.margins, g.gaps, state.doc);
                minX = Math.min(minX, cr.x0);
                minY = Math.min(minY, cr.y0);
                maxX = Math.max(maxX, cr.x1);
                maxY = Math.max(maxY, cr.y1);
            });
            if (isFinite(minX) && isFinite(minY) && isFinite(maxX) && isFinite(maxY)) {
                block.rect = { x0: minX, y0: minY, x1: maxX, y1: maxY };
            }
        });
    }

    function findSharedNeighbors(block, side, layout) {
        const eps = 0.3;
        const r = block.rect;
        const result = [];
        layout.blocks.forEach(other => {
            if (other.id === block.id) return;
            const o = other.rect;
            let overlap = 0;
            if (side === 'top') {
                if (Math.abs(o.y1 - r.y0) <= eps) overlap = Math.min(o.x1, r.x1) - Math.max(o.x0, r.x0);
            } else if (side === 'bottom') {
                if (Math.abs(o.y0 - r.y1) <= eps) overlap = Math.min(o.x1, r.x1) - Math.max(o.x0, r.x0);
            } else if (side === 'left') {
                if (Math.abs(o.x1 - r.x0) <= eps) overlap = Math.min(o.y1, r.y1) - Math.max(o.y0, r.y0);
            } else if (side === 'right') {
                if (Math.abs(o.x0 - r.x1) <= eps) overlap = Math.min(o.y1, r.y1) - Math.max(o.y0, r.y0);
            }
            if (overlap > 0.8) result.push({ block: other, overlap: overlap });
        });
        return result;
    }

    const OPPOSITE_SIDES = { left: 'right', right: 'left', top: 'bottom', bottom: 'top' };

    function orthogonalOverlap(a, b, side) {
        if (side === 'left' || side === 'right') return Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
        return Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0);
    }

    function edgeHasContact(a, side, b, eps) {
        const e = eps == null ? 0.3 : eps;
        const r = a.rect;
        const o = b.rect;
        if (orthogonalOverlap(r, o, side) <= 0.5) return false;
        if (side === 'right') return Math.abs(o.x0 - r.x1) <= e;
        if (side === 'left') return Math.abs(o.x1 - r.x0) <= e;
        if (side === 'bottom') return Math.abs(o.y0 - r.y1) <= e;
        return Math.abs(o.y1 - r.y0) <= e;
    }

    function findContactNeighbor(block, side, blocks, pt) {
        const cands = blocks.filter(b => b.id !== block.id && edgeHasContact(block, side, b, 0.4));
        if (!cands.length) return null;
        if (pt) {
            const pick = cands.find(b => side === 'left' || side === 'right'
                ? (pt.y >= b.rect.y0 - 0.5 && pt.y <= b.rect.y1 + 0.5)
                : (pt.x >= b.rect.x0 - 0.5 && pt.x <= b.rect.x1 + 0.5));
            if (pick) return pick;
        }
        return cands[0];
    }

    function edgeBarrier(originRect, blockId, side, blocks, excludeIds) {
        let barrier = null;
        const skip = new Set(excludeIds || []);
        skip.add(blockId);
        blocks.forEach(o => {
            if (skip.has(o.id)) return;
            const or = o.rect;
            if (orthogonalOverlap(originRect, or, side) <= 0.5) return;
            if (side === 'right') {
                if (or.x0 >= originRect.x1 - 0.3 && (barrier === null || or.x0 < barrier)) barrier = or.x0;
            } else if (side === 'left') {
                if (or.x1 <= originRect.x0 + 0.3 && (barrier === null || or.x1 > barrier)) barrier = or.x1;
            } else if (side === 'bottom') {
                if (or.y0 >= originRect.y1 - 0.3 && (barrier === null || or.y0 < barrier)) barrier = or.y0;
            } else if (side === 'top') {
                if (or.y1 <= originRect.y0 + 0.3 && (barrier === null || or.y1 > barrier)) barrier = or.y1;
            }
        });
        return barrier;
    }

    function snapEdgeCoord(raw, low, high, vertical, movingIds) {
        const threshold = 6 / view.scale;
        const exclude = new Set(movingIds || []);
        let best = null;
        state.grid.blocks.forEach(b => {
            if (exclude.has(b.id)) return;
            [vertical ? b.rect.x0 : b.rect.y0, vertical ? b.rect.x1 : b.rect.y1].forEach(t => {
                if (t < low - 0.001 || t > high + 0.001) return;
                const diff = t - raw;
                if (Math.abs(diff) <= threshold && (!best || Math.abs(diff) < Math.abs(best.diff))) best = { target: t, diff: diff };
            });
        });
        if (best) return { value: best.target, guide: best.target };
        return { value: clamp(raw, low, high), guide: null };
    }

    function mergeBlocks(idA, idB) {
        const layout = computeLayout();
        const a = layout.blocks.find(b => b.id === idA);
        const b = layout.blocks.find(b => b.id === idB);
        if (!a || !b) return;
        const affected = state.images.filter(o => getImageBlock(o, layout).id === a.id || getImageBlock(o, layout).id === b.id);
        if (affected.length > 1) {
            toast(T.toastMergeBothImages);
            return;
        }
        const union = {
            x0: Math.min(a.rect.x0, b.rect.x0),
            y0: Math.min(a.rect.y0, b.rect.y0),
            x1: Math.max(a.rect.x1, b.rect.x1),
            y1: Math.max(a.rect.y1, b.rect.y1)
        };
        const overlapOther = layout.blocks.some(o => o.id !== a.id && o.id !== b.id && rectsOverlap(union, o.rect, 0.15));
        if (overlapOther) {
            toast(T.toastMergeOverlap);
            return;
        }
        const cells = [];
        a.cells.concat(b.cells).forEach(cell => {
            if (!cells.some(x => x[0] === cell[0] && x[1] === cell[1])) cells.push([cell[0], cell[1]]);
        });
        const mergedId = nextBlockId();
        const merged = decorateBlock({ id: mergedId, cells: cells, rect: union });
        state.grid.blocks = state.grid.blocks.filter(o => o.id !== a.id && o.id !== b.id);
        state.grid.blocks.push(merged);
        if (state.labels) {
            const offsets = state.labels.itemOffsets || {};
            const keep = offsets[a.id];
            delete offsets[a.id];
            delete offsets[b.id];
            if (keep) offsets[mergedId] = keep;
            state.labels.itemOffsets = offsets;
        }
        if (individualLabelId === a.id || individualLabelId === b.id) individualLabelId = mergedId;
        sortBlocks();
        if (affected.length === 1) affected[0].blockId = mergedId;
        normalizeImagePlacements();
        commit();
        renderAll();
        toast(T.toastMerged);
    }

    function computeLabelAssignments(layout) {
        let active = layout.blocks.slice();
        if (state.labels.direction === 'col') {
            active.sort((a, b) => a.colStart - b.colStart || a.rowStart - b.rowStart || a.id.localeCompare(b.id));
        } else {
            active.sort((a, b) => a.rowStart - b.rowStart || a.colStart - b.colStart || a.id.localeCompare(b.id));
        }
        const map = new Map();
        active.forEach((block, i) => {
            map.set(block.id, { letter: letterForIndex(i), order: i });
        });
        return { active: active, map: map };
    }

    function letterForIndex(index) {
        let n = index;
        let s = '';
        do {
            s = String.fromCharCode(65 + (n % 26)) + s;
            n = Math.floor(n / 26) - 1;
        } while (n >= 0);
        return s;
    }

    function labelTextForIndex(letter) {
        const style = state.labels.style;
        if (style === 'none') return '';
        if (style === 'bracketLower') return '(' + letter.toLowerCase() + ')';
        if (style === 'bracketUpper') return '(' + letter + ')';
        if (style === 'lower') return letter.toLowerCase();
        return letter;
    }

    function labelItemOffset(blockId) {
        const map = state.labels && state.labels.itemOffsets;
        const entry = map && blockId ? map[blockId] : null;
        return { x: num(entry && entry.x, 0), y: num(entry && entry.y, 0) };
    }

    function setLabelItemOffset(blockId, x, y) {
        if (!state.labels.itemOffsets || typeof state.labels.itemOffsets !== 'object') state.labels.itemOffsets = {};
        state.labels.itemOffsets[blockId] = { x: round(x, 2), y: round(y, 2) };
    }

    function computeLabelItems(layout) {
        if (!state.labels.visible || state.labels.style === 'none') return [];
        const assign = computeLabelAssignments(layout);
        const fontMm = clamp(num(state.labels.fontSize, 10), 4, 72) * MM_PER_PT;
        const ox = num(state.labels.offsetX, 0);
        const oy = num(state.labels.offsetY, 0);
        return assign.active.map(block => {
            const info = assign.map.get(block.id);
            const text = labelTextForIndex(info.letter);
            const itemOffset = labelItemOffset(block.id);
            const x = block.rect.x0 + ox + itemOffset.x;
            const yTop = block.rect.y0 + oy + itemOffset.y;
            const bounds = {
                x: x - fontMm * 0.14,
                y: yTop - fontMm * 0.1,
                w: Math.max(fontMm * 0.8, text.length * fontMm * 0.62 + fontMm * 0.28),
                h: fontMm * 1.22
            };
            return {
                blockId: block.id,
                letter: info.letter,
                text: text,
                x: x,
                baseline: yTop + fontMm * 0.82,
                yTop: yTop,
                fontMm: fontMm,
                bounds: bounds
            };
        });
    }

    function normalizeCrop(crop) {
        let x = clamp(num(crop && crop.x, 0), 0, 1);
        let y = clamp(num(crop && crop.y, 0), 0, 1);
        let w = clamp(num(crop && crop.w, 1), 0.02, 1);
        let h = clamp(num(crop && crop.h, 1), 0.02, 1);
        if (x + w > 1) w = Math.max(0.02, 1 - x);
        if (x + w > 1) x = Math.max(0, 1 - w);
        if (y + h > 1) h = Math.max(0.02, 1 - y);
        if (y + h > 1) y = Math.max(0, 1 - h);
        return { x: x, y: y, w: w, h: h };
    }

    function computeImageGeometry(o, layout, preserveFullAnchor) {
        const baseRegion = computeImageRegion(o, layout);
        const region = o.free ? {
            x: baseRegion.x + num(o.freeDx, 0),
            y: baseRegion.y + num(o.freeDy, 0),
            w: baseRegion.w,
            h: baseRegion.h,
            block: baseRegion.block,
            blockId: baseRegion.blockId
        } : baseRegion;
        const nw = Math.max(1, num(o.nw, 300));
        const nh = Math.max(1, num(o.nh, 200));
        const fit = Math.min(region.w / nw, region.h / nh);
        const zoom = clamp(num(o.zoom, DEFAULT_IMAGE_ZOOM), 0.1, 5);
        const fullW = nw * fit * zoom;
        const fullH = nh * fit * zoom;
        const ax = o.alignH === 'left' ? 0 : (o.alignH === 'right' ? 1 : 0.5);
        const ay = o.alignV === 'top' ? 0 : (o.alignV === 'bottom' ? 1 : 0.5);
        const crop = normalizeCrop(o.crop);
        let fullX;
        let fullY;
        let cropX;
        let cropY;
        const cropW = crop.w * fullW;
        const cropH = crop.h * fullH;
        if (preserveFullAnchor && cropEditAnchor && cropEditAnchor.id === o.id) {
            fullX = cropEditAnchor.fullX;
            fullY = cropEditAnchor.fullY;
            cropX = fullX + crop.x * fullW;
            cropY = fullY + crop.y * fullH;
        } else if (preserveFullAnchor) {
            fullX = region.x + (region.w - fullW) * ax;
            fullY = region.y + (region.h - fullH) * ay;
            cropX = fullX + crop.x * fullW;
            cropY = fullY + crop.y * fullH;
        } else {
            cropX = region.x + (region.w - cropW) * ax;
            cropY = region.y + (region.h - cropH) * ay;
            fullX = cropX - crop.x * fullW;
            fullY = cropY - crop.y * fullH;
        }
        return {
            region: region,
            nw: nw,
            nh: nh,
            zoom: zoom,
            fullX: fullX,
            fullY: fullY,
            fullW: fullW,
            fullH: fullH,
            crop: crop,
            cropX: cropX,
            cropY: cropY,
            cropW: cropW,
            cropH: cropH
        };
    }

    function imageSvgMarkup(o, x, y, w, h, forExport) {
        const nw = Math.max(1, num(o.nw, 300));
        const nh = Math.max(1, num(o.nh, 200));
        const style = forExport ? '' : ' style="pointer-events:none"';
        return '<svg x="' + fmt(x) + '" y="' + fmt(y) + '" width="' + fmt(w) + '" height="' + fmt(h) +
            '" viewBox="0 0 ' + fmt(nw) + ' ' + fmt(nh) + '" preserveAspectRatio="none"' + style + '>' +
            '<image href="' + escAttr(o.href) + '" x="0" y="0" width="' + fmt(nw) + '" height="' + fmt(nh) +
            '" preserveAspectRatio="none"/></svg>';
    }

    function eyeSvg(hidden) {
        if (hidden) {
            return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 3.5l17 17"/><path d="M10.6 6.2A9.8 9.8 0 0112 6c6 0 9.5 6 9.5 6a17 17 0 01-2.7 3.4"/><path d="M6.3 7.8C3.9 9.6 2.5 12 2.5 12s3.5 6 9.5 6a9 9 0 003.4-.6"/></svg>';
        }
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.6"/></svg>';
    }

    function renderImages(layout) {
        const defs = [];
        const parts = [];
        defs.push('<clipPath id="fc_artboard_clip"><rect x="0" y="0" width="' + fmt(state.doc.width) + '" height="' + fmt(state.doc.height) + '"/></clipPath>');
        state.images.forEach((o, idx) => {
            if (!o.visible) return;
            const isSelected = selection === 'image:' + o.id;
            const cropOn = cropMode && isSelected;
            const geo = computeImageGeometry(o, layout, cropOn);
            const cellClipId = 'fc_clip_cell_' + idx;
            const cropClipId = 'fc_clip_crop_' + idx;
            if (!o.free) defs.push('<clipPath id="' + cellClipId + '"><rect x="' + fmt(geo.region.x) + '" y="' + fmt(geo.region.y) + '" width="' + fmt(geo.region.w) + '" height="' + fmt(geo.region.h) + '"/></clipPath>');
            defs.push('<clipPath id="' + cropClipId + '"><rect x="' + fmt(geo.cropX) + '" y="' + fmt(geo.cropY) + '" width="' + fmt(geo.cropW) + '" height="' + fmt(geo.cropH) + '"/></clipPath>');
            if (cropOn) {
                parts.push('<g clip-path="url(#fc_artboard_clip)">');
                parts.push(imageSvgMarkup(o, geo.fullX, geo.fullY, geo.fullW, geo.fullH, false));
                const topH = Math.max(0, geo.cropY - geo.fullY);
                const bottomTop = geo.cropY + geo.cropH;
                const bottomH = Math.max(0, geo.fullY + geo.fullH - bottomTop);
                const leftW = Math.max(0, geo.cropX - geo.fullX);
                const rightX = geo.cropX + geo.cropW;
                const rightW = Math.max(0, geo.fullX + geo.fullW - rightX);
                if (topH > 0) parts.push('<rect class="fc-crop-mask" x="' + fmt(geo.fullX) + '" y="' + fmt(geo.fullY) + '" width="' + fmt(geo.fullW) + '" height="' + fmt(topH) + '"/>');
                if (bottomH > 0) parts.push('<rect class="fc-crop-mask" x="' + fmt(geo.fullX) + '" y="' + fmt(bottomTop) + '" width="' + fmt(geo.fullW) + '" height="' + fmt(bottomH) + '"/>');
                if (leftW > 0) parts.push('<rect class="fc-crop-mask" x="' + fmt(geo.fullX) + '" y="' + fmt(geo.cropY) + '" width="' + fmt(leftW) + '" height="' + fmt(geo.cropH) + '"/>');
                if (rightW > 0) parts.push('<rect class="fc-crop-mask" x="' + fmt(rightX) + '" y="' + fmt(geo.cropY) + '" width="' + fmt(rightW) + '" height="' + fmt(geo.cropH) + '"/>');
                parts.push('<rect class="fc-image-hit" data-image-id="' + escAttr(o.id) + '" x="' + fmt(geo.cropX) + '" y="' + fmt(geo.cropY) +
                    '" width="' + fmt(Math.max(0.1, geo.cropW)) + '" height="' + fmt(Math.max(0.1, geo.cropH)) + '" style="cursor:default"/>');
                parts.push('</g>');
            } else if (o.free) {
                parts.push('<g clip-path="url(#' + cropClipId + ')">' +
                    imageSvgMarkup(o, geo.fullX, geo.fullY, geo.fullW, geo.fullH, false) +
                    '</g>');
                parts.push('<rect class="fc-image-hit" data-image-id="' + escAttr(o.id) + '" x="' + fmt(geo.cropX) + '" y="' + fmt(geo.cropY) +
                    '" width="' + fmt(Math.max(0.1, geo.cropW)) + '" height="' + fmt(Math.max(0.1, geo.cropH)) + '" style="cursor:move"/>');
            } else {
                parts.push('<g clip-path="url(#' + cellClipId + ')"><g clip-path="url(#' + cropClipId + ')">' +
                    imageSvgMarkup(o, geo.fullX, geo.fullY, geo.fullW, geo.fullH, false) +
                    '</g></g>');
                parts.push('<rect class="fc-image-hit" data-image-id="' + escAttr(o.id) + '" x="' + fmt(geo.cropX) + '" y="' + fmt(geo.cropY) +
                    '" width="' + fmt(Math.max(0.1, geo.cropW)) + '" height="' + fmt(Math.max(0.1, geo.cropH)) + '"/>');
            }
        });
        stageDefs.innerHTML = defs.join('');
        imageLayer.innerHTML = parts.join('');
    }

    function renderLabels(layout) {
        const items = computeLabelItems(layout);
        const fontFamily = state.labels.fontFamily || 'Times New Roman';
        const weight = state.labels.bold ? '700' : '400';
        const fontStyle = state.labels.italic ? 'italic' : 'normal';
        const fill = state.labels.color || '#000000';
        const parts = [];
        items.forEach(item => {
            parts.push('<text class="fc-label" x="' + fmt(item.x) + '" y="' + fmt(item.baseline) + '" font-family="' + escAttr(fontFamily) +
                '" font-size="' + fmt(item.fontMm, 4) + '" font-weight="' + weight + '" font-style="' + fontStyle +
                '" fill="' + escAttr(fill) + '">' + esc(item.text) + '</text>');
            parts.push('<rect class="fc-label-hit" data-label-hit="1" data-label-id="' + escAttr(item.blockId) + '" x="' + fmt(item.bounds.x) + '" y="' + fmt(item.bounds.y) +
                '" width="' + fmt(item.bounds.w) + '" height="' + fmt(item.bounds.h) + '"/>');
        });
        return parts.join('');
    }

    function renderGrid(layout) {
        if (!state.grid.visible) return '';
        const u = 1 / view.scale;
        const parts = [];
        const selected = selection === 'grid';
        layout.blocks.forEach(block => {
            const r = block.rect;
            parts.push('<rect class="fc-grid-cell' + (selected ? ' selected' : '') + '" x="' + fmt(r.x0) + '" y="' + fmt(r.y0) +
                '" width="' + fmt(Math.max(0.001, r.x1 - r.x0)) + '" height="' + fmt(Math.max(0.001, r.y1 - r.y0)) + '"/>');
        });
        layout.blocks.forEach(block => {
            const r = block.rect;
            const w = r.x1 - r.x0;
            const h = r.y1 - r.y0;
            if (w <= 0.01 || h <= 0.01) return;
            const t = Math.min(Math.max(7 * u, 0.5), w * 0.35, h * 0.35);
            const idAttr = escAttr(block.id);
            parts.push('<rect class="fc-cell-edge" data-block-edge="top" data-block-id="' + idAttr + '" x="' + fmt(r.x0) +
                '" y="' + fmt(r.y0) + '" width="' + fmt(w) + '" height="' + fmt(t) + '"/>');
            parts.push('<rect class="fc-cell-edge" data-block-edge="bottom" data-block-id="' + idAttr + '" x="' + fmt(r.x0) +
                '" y="' + fmt(r.y1 - t) + '" width="' + fmt(w) + '" height="' + fmt(t) + '"/>');
            parts.push('<rect class="fc-cell-edge" data-block-edge="left" data-block-id="' + idAttr + '" x="' + fmt(r.x0) +
                '" y="' + fmt(r.y0 + t) + '" width="' + fmt(t) + '" height="' + fmt(Math.max(0.01, h - t * 2)) + '"/>');
            parts.push('<rect class="fc-cell-edge" data-block-edge="right" data-block-id="' + idAttr + '" x="' + fmt(r.x1 - t) +
                '" y="' + fmt(r.y0 + t) + '" width="' + fmt(t) + '" height="' + fmt(Math.max(0.01, h - t * 2)) + '"/>');
        });
        if (drag && drag.type === 'image' && drag.targetRect) {
            parts.push('<rect class="fc-cell-highlight" x="' + fmt(drag.targetRect.x) + '" y="' + fmt(drag.targetRect.y) +
                '" width="' + fmt(drag.targetRect.w) + '" height="' + fmt(drag.targetRect.h) + '"/>');
        }
        return parts.join('');
    }

    function renderSelection(layout) {
        const u = 1 / view.scale;
        const parts = [];
        if (selection === 'artboard') {
            parts.push('<rect class="fc-artboard-outline" x="0" y="0" width="' + fmt(state.doc.width) + '" height="' + fmt(state.doc.height) + '"/>');
        }
        if (state.grid.visible && drag && drag.type === 'edge' && drag.guides) {
            if (drag.guides.x !== null && drag.guides.x !== undefined) {
                parts.push('<line class="fc-align-guide-line" x1="' + fmt(drag.guides.x) + '" y1="0" x2="' + fmt(drag.guides.x) +
                    '" y2="' + fmt(state.doc.height) + '"/>');
            }
            if (drag.guides.y !== null && drag.guides.y !== undefined) {
                parts.push('<line class="fc-align-guide-line" x1="0" y1="' + fmt(drag.guides.y) + '" x2="' + fmt(state.doc.width) +
                    '" y2="' + fmt(drag.guides.y) + '"/>');
            }
        }
        if (selection === 'labels') {
            computeLabelItems(layout).forEach(item => {
                const b = item.bounds;
                parts.push('<rect class="fc-label-outline' + (individualLabelId === item.blockId ? ' fc-label-outline-individual' : '') + '" x="' + fmt(b.x) + '" y="' + fmt(b.y) + '" width="' + fmt(b.w) + '" height="' + fmt(b.h) + '"/>');
            });
        }
        const o = selectedImage();
        if (o && o.visible) {
            const geo = computeImageGeometry(o, layout, cropMode);
            if (cropMode) {
                parts.push('<rect class="fc-crop-frame" x="' + fmt(geo.cropX) + '" y="' + fmt(geo.cropY) +
                    '" width="' + fmt(geo.cropW) + '" height="' + fmt(geo.cropH) + '"/>');
                const hs = Math.max(8 * u, 1.2);
                const cx = geo.cropX + geo.cropW / 2;
                const cy = geo.cropY + geo.cropH / 2;
                const handles = [
                    ['nw', geo.cropX, geo.cropY, 'nwse-resize'],
                    ['n', cx, geo.cropY, 'ns-resize'],
                    ['ne', geo.cropX + geo.cropW, geo.cropY, 'nesw-resize'],
                    ['e', geo.cropX + geo.cropW, cy, 'ew-resize'],
                    ['se', geo.cropX + geo.cropW, geo.cropY + geo.cropH, 'nwse-resize'],
                    ['s', cx, geo.cropY + geo.cropH, 'ns-resize'],
                    ['sw', geo.cropX, geo.cropY + geo.cropH, 'nesw-resize'],
                    ['w', geo.cropX, cy, 'ew-resize']
                ];
                handles.forEach(h => {
                    parts.push('<rect class="fc-crop-handle" data-crop-handle="' + h[0] + '" x="' + fmt(h[1] - hs / 2) +
                        '" y="' + fmt(h[2] - hs / 2) + '" width="' + fmt(hs) + '" height="' + fmt(hs) +
                        '" style="cursor:' + h[3] + '"/>');
                });
            } else {
                parts.push('<rect class="fc-image-outline" x="' + fmt(geo.cropX) + '" y="' + fmt(geo.cropY) +
                    '" width="' + fmt(geo.cropW) + '" height="' + fmt(geo.cropH) + '"/>');
            }
        }
        return parts.join('');
    }

    function renderCanvas() {
        ensureGrid();
        const layout = computeLayout();
        currentLayout = layout;
        paperRect.setAttribute('width', fmt(state.doc.width));
        paperRect.setAttribute('height', fmt(state.doc.height));
        paperRect.setAttribute('fill', state.doc.bg || '#ffffff');
        renderImages(layout);
        labelLayer.innerHTML = renderLabels(layout);
        gridLayer.innerHTML = renderGrid(layout);
        selectionLayer.innerHTML = renderSelection(layout);
    }

    function labelStyleShort() {
        const map = {
            bracketUpper: '(A)',
            bracketLower: '(a)',
            upper: 'A',
            lower: 'a',
            none: T.noLabel
        };
        return map[state.labels.style] || '(A)';
    }

    function blockCellText(block) {
        if (!block) return '';
        const r1 = block.rowStart + 1;
        const r2 = block.rowStart + block.rowSpan;
        const c1 = block.colStart + 1;
        const c2 = block.colStart + block.colSpan;
        if (r1 === r2 && c1 === c2) {
            return T.cellOptionRowCol.replace('{r}', String(r1)).replace('{c}', String(c1));
        }
        if (LANG === 'zh') {
            if (r1 === r2) return '第' + r1 + '行第' + c1 + '-' + c2 + '列';
            if (c1 === c2) return '第' + r1 + '-' + r2 + '行第' + c1 + '列';
            return '第' + r1 + '-' + r2 + '行第' + c1 + '-' + c2 + '列';
        }
        if (r1 === r2) return 'Row ' + r1 + ', cols ' + c1 + '-' + c2;
        if (c1 === c2) return 'Rows ' + r1 + '-' + r2 + ', col ' + c1;
        return 'Rows ' + r1 + '-' + r2 + ', cols ' + c1 + '-' + c2;
    }

    function renderLayers() {
        const layout = currentLayout || computeLayout();
        const doc = state.doc;
        $('artboardMeta').textContent = LANG === 'zh'
            ? fmtMm(doc.width) + '×' + fmtMm(doc.height) + 'mm'
            : fmtMm(doc.width) + ' × ' + fmtMm(doc.height) + ' mm';
        const gridSub = LANG === 'zh'
            ? layout.rows + '×' + layout.cols + '，' + layout.blocks.length + T.cellUnit
            : layout.rows + ' × ' + layout.cols + ', ' + layout.blocks.length + ' ' + T.cellUnit;
        const labelsSub = labelStyleShort() + (LANG === 'zh' ? '，' : ', ') + (state.labels.direction === 'col' ? T.directionCol : T.directionRow);
        const gridRow = '<div class="layer-row' + (selection === 'grid' ? ' active' : '') + (state.grid.visible ? '' : ' hidden') +
            '" data-layer="grid" id="layerGridRow">' +
            '<span class="layer-thumb fc-layer-thumb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M3.5 12h17M12 4v16"/></svg></span>' +
            '<span class="layer-info"><span class="layer-name">' + esc(T.grid) + '</span><span class="layer-sub">' +
            esc(gridSub) + '</span></span>' +
            '<button class="layer-vis" type="button" data-eye="grid" title="' + esc(state.grid.visible ? T.hideLayer : T.showLayer) + '">' + eyeSvg(!state.grid.visible) + '</button>' +
            '<span class="layer-tag">' + esc(T.notExported) + '</span>' +
            '</div>';
        const labelsRow = '<div class="layer-row' + (selection === 'labels' ? ' active' : '') + (state.labels.visible ? '' : ' hidden') +
            '" data-layer="labels" id="layerLabelsRow">' +
            '<span class="layer-thumb fc-layer-thumb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 7.5v9M19.5 7.5v9"/><path d="M8.2 16.2l3.8-8.4 3.8 8.4M9.6 13.2h4.8"/></svg></span>' +
            '<span class="layer-info"><span class="layer-name">' + esc(T.labels) + '</span><span class="layer-sub">' +
            esc(labelsSub) + '</span></span>' +
            '<button class="layer-vis" type="button" data-eye="labels" title="' + esc(state.labels.visible ? T.hideLayer : T.showLayer) + '">' + eyeSvg(!state.labels.visible) + '</button>' +
            '<span class="layer-tag">' + esc(labelStyleShort()) + '</span>' +
            '</div>';
        let html = gridRow + labelsRow;
        state.images.forEach(o => {
            const region = computeImageRegion(o, layout);
            const tag = o.pdfSourceId ? (o.isSvg ? 'SVG' : 'PDF') : (o.isSvg ? 'SVG' : '');
            const imageSub = (o.free ? T.freeBadge : blockCellText(region.block)) + (LANG === 'zh' ? '，' : ', ') + Math.round(num(o.zoom, DEFAULT_IMAGE_ZOOM) * 100) + '%';
            html += '<div class="layer-row' + (selection === 'image:' + o.id ? ' active' : '') + (o.visible ? '' : ' hidden') +
                '" data-layer="image" data-id="' + escAttr(o.id) + '">' +
                '<span class="layer-thumb fc-layer-thumb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4" width="17" height="16" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="M4 17l4.5-4 3.5 3 2.5-2 5 4"/></svg></span>' +
                '<span class="layer-info"><span class="layer-name">' + esc(o.name || T.image) + '</span><span class="layer-sub">' +
                esc(imageSub) + '</span></span>' +
                '<button class="layer-vis" type="button" data-eye="image" data-id="' + escAttr(o.id) + '" title="' + esc(o.visible ? T.hideLayer : T.showLayer) + '">' + eyeSvg(!o.visible) + '</button>' +
                (tag ? '<span class="layer-tag">' + tag + '</span>' : '') +
                '</div>';
        });
        if (!state.images.length) {
            html += '<div class="layer-empty">' + esc(T.emptyLayers) + '</div>';
        }
        layerList.innerHTML = html;
        $('layerCount').textContent = String(2 + state.images.length);
        $('btnGrid').classList.toggle('active', !!state.grid.visible);
    }

    function blockOptionsHtml(selectedId, layout) {
        const assign = computeLabelAssignments(layout);
        let html = '';
        layout.blocks.forEach(block => {
            const info = assign.map.get(block.id);
            const label = info ? (LANG === 'zh' ? '（' + info.letter + '）' : ' (' + info.letter + ')') : '';
            html += '<option value="' + escAttr(block.id) + '">' + esc(blockCellText(block) + label) + '</option>';
        });
        return html;
    }

    function populateLabelFontSelect(current) {
        const select = $('labelFont');
        if (!select) return;
        const cur = String(current || state.labels.fontFamily || 'Times New Roman').trim();
        const used = new Set();
        const pushUnique = (list) => {
            const out = [];
            list.forEach(entry => {
                const item = typeof entry === 'string' ? { value: entry, label: entry } : entry;
                if (!item.value || used.has(item.value)) return;
                used.add(item.value);
                out.push(item);
            });
            return out;
        };
        const common = pushUnique(DEFAULT_FONTS.concat(GENERIC_FONTS).map(commonFontEntry));
        const local = pushUnique(Array.from(localFontFamilies).sort((a, b) => a.localeCompare(b)));
        let html = '';
        if (common.length) {
            html += '<optgroup label="' + esc(T.fontCommon) + '">';
            common.forEach(f => { html += '<option value="' + escAttr(f.value) + '">' + esc(f.label) + '</option>'; });
            html += '</optgroup>';
        }
        if (local.length) {
            html += '<optgroup label="' + esc(T.fontLocal + (LANG === 'zh' ? '（' + local.length + '）' : ' (' + local.length + ')')) + '">';
            local.forEach(f => { html += '<option value="' + escAttr(f.value) + '">' + esc(f.label) + '</option>'; });
            html += '</optgroup>';
        }
        if (cur && !used.has(cur)) {
            html = '<optgroup label="' + esc(T.fontCurrent) + '"><option value="' + escAttr(cur) + '">' + esc(cur) + '</option></optgroup>' + html;
        }
        select.innerHTML = html;
        select.value = cur;
        if (!select.value && select.options.length) select.selectedIndex = 0;
    }

    function updateLocalFontsButton() {
        const btn = $('btnLoadLocalFonts');
        if (!btn) return;
        if (localFontsState === 'loading') {
            btn.disabled = true;
            btn.textContent = T.loadFontsLoading;
        } else if (localFontsState === 'loaded') {
            btn.disabled = true;
            btn.textContent = T.loadFontsDone;
        } else {
            btn.disabled = false;
            btn.textContent = T.loadFonts;
        }
    }

    function loadLocalFonts(manual) {
        if (!('queryLocalFonts' in window)) {
            if (manual) toast(T.fontsUnsupported);
            return Promise.resolve(false);
        }
        if (localFontsState === 'loading') {
            if (manual) toast(T.fontsLoading);
            return localFontsPromise || Promise.resolve(false);
        }
        if (localFontsState === 'loaded') {
            if (manual) toast(T.fontsReady.replace('{n}', String(localFontFamilies.size)));
            return Promise.resolve(true);
        }
        if (localFontsState === 'denied') {
            if (manual) toast(T.fontsDenied);
            return Promise.resolve(false);
        }
        localFontsState = 'loading';
        updateLocalFontsButton();
        if (manual) toast(T.fontsLoading);
        localFontsPromise = window.queryLocalFonts().then(list => {
            (list || []).forEach(font => {
                const name = String(font && font.family || '').trim().replace(/^['"]+|['"]+$/g, '').trim();
                if (name) localFontFamilies.add(name);
            });
            localFontsState = 'loaded';
            updateLocalFontsButton();
            populateLabelFontSelect(state.labels.fontFamily);
            if (manual) toast(T.fontsLoaded.replace('{n}', String(localFontFamilies.size)));
            return true;
        }).catch(() => {
            localFontsState = 'denied';
            updateLocalFontsButton();
            if (manual) toast(T.fontsDenied);
            return false;
        }).finally(() => {
            localFontsPromise = null;
        });
        return localFontsPromise;
    }

    const GENERIC_FONTS = ['sans-serif', 'serif', 'monospace', 'cursive', 'fantasy', 'system-ui'];
    const DEFAULT_FONTS = [
        'Times New Roman', 'Arial', 'Calibri', 'Cambria', 'Georgia', 'Garamond', 'Courier New',
        'Consolas', 'Microsoft YaHei', 'SimSun', 'SimHei', 'KaiTi', 'FangSong', 'DengXian',
        'Arial Black', 'Arial Narrow', 'Candara', 'Century Gothic', 'Comic Sans MS', 'Constantia',
        'Corbel', 'Courier', 'DejaVu Sans', 'DejaVu Sans Mono', 'DejaVu Serif', 'Franklin Gothic Medium',
        'Futura', 'Geneva', 'Gill Sans', 'Helvetica', 'Helvetica Neue', 'Impact', 'Inter', 'Lato',
        'Liberation Mono', 'Liberation Sans', 'Liberation Serif', 'Lucida Console', 'Lucida Grande',
        'Lucida Sans', 'Menlo', 'Monaco', 'Montserrat', 'Noto Sans', 'Noto Serif', 'Open Sans', 'Optima',
        'Palatino Linotype', 'Roboto', 'Segoe UI', 'Tahoma', 'Times', 'Trebuchet MS', 'Ubuntu', 'Verdana',
        'PingFang SC', 'Heiti SC', 'NSimSun', 'STSong', 'STKaiti', 'STHeiti', 'STFangsong', 'LiSu',
        'YouYuan', 'Hiragino Sans GB', 'Noto Sans CJK SC', 'Noto Serif CJK SC', 'Source Han Sans SC',
        'Source Han Serif SC', 'WenQuanYi Micro Hei'
    ];
    const COMMON_FONT_LABELS = {
        'Times New Roman': 'Times New Roman（新罗马）',
        'Courier New': 'Courier New（等宽）',
        'Microsoft YaHei': 'Microsoft YaHei（微软雅黑）',
        'SimSun': 'SimSun（宋体）',
        'SimHei': 'SimHei（黑体）',
        'KaiTi': 'KaiTi（楷体）',
        'FangSong': 'FangSong（仿宋）',
        'DengXian': 'DengXian（等线）',
        'NSimSun': 'NSimSun（新宋体）',
        'STSong': 'STSong（华文宋体）',
        'STKaiti': 'STKaiti（华文楷体）',
        'STHeiti': 'STHeiti（华文黑体）',
        'STFangsong': 'STFangsong（华文仿宋）',
        'LiSu': 'LiSu（隶书）',
        'YouYuan': 'YouYuan（幼圆）'
    };
    const localFontFamilies = new Set();
    let localFontsState = 'idle';
    let localFontsPromise = null;

    function commonFontEntry(name) {
        return {
            value: name,
            label: LANG === 'zh' && COMMON_FONT_LABELS[name] ? COMMON_FONT_LABELS[name] : name
        };
    }

    function showPanel(panelId) {
        ['artboardPanel', 'gridPanel', 'labelsPanel', 'imagePanel', 'emptyPanel'].forEach(id => {
            const el = $(id);
            if (el) el.hidden = id !== panelId;
        });
    }

    function syncCropInputs(o) {
        if (!o) return;
        const c = normalizeCrop(o.crop);
        $('cropX').value = String(round(c.x * 100, 1));
        $('cropY').value = String(round(c.y * 100, 1));
        $('cropW').value = String(round(c.w * 100, 1));
        $('cropH').value = String(round(c.h * 100, 1));
    }

    function syncImagePanel(o) {
        if (!o) return;
        const layout = currentLayout || computeLayout();
        const block = getImageBlock(o, layout);
        $('imgName').value = o.name || '';
        $('imgSlot').innerHTML = blockOptionsHtml(block ? block.id : '', layout);
        $('imgSlot').value = block ? block.id : '';
        $('imgZoom').value = String(Math.round(num(o.zoom, DEFAULT_IMAGE_ZOOM) * 100));
        document.querySelectorAll('#imgAlignH button').forEach(b => {
            b.classList.toggle('active', b.dataset.alignH === (o.alignH || 'center'));
        });
        document.querySelectorAll('#imgAlignV button').forEach(b => {
            b.classList.toggle('active', b.dataset.alignV === (o.alignV || 'middle'));
        });
        $('btnToggleCrop').textContent = cropMode ? T.cropOn : T.cropOff;
        const freeBtn = $('btnToggleFree');
        if (freeBtn) freeBtn.textContent = o.free ? T.freeRestoreButton : T.freeMoveButton;
        syncCropInputs(o);
        const pdfSection = $('pdfSection');
        const isPdf = !!(o.pdfSourceId);
        pdfSection.hidden = !isPdf;
        if (isPdf) {
            const converting = convertingPdfIds.has(o.id);
            $('pdfFormatValue').textContent = o.isSvg ? (o.pdfRasterized ? T.pdfFormatSvgBitmap : T.pdfFormatSvg) : T.pdfFormatBitmap;
            const btn = $('btnPdfToSvg');
            btn.hidden = !!o.isSvg;
            btn.disabled = converting;
            btn.textContent = converting ? T.pdfConverting : T.btnPdfToSvg;
        }
    }

    function refreshInspectorHeader() {
        const titleEl = $('inspectorTitle');
        const subEl = $('inspectorSub');
        const doc = state.doc;
        if (selection === 'artboard') {
            titleEl.textContent = T.artboard;
            subEl.textContent = LANG === 'zh'
                ? T.artboardSub + fmtMm(doc.width) + '×' + fmtMm(doc.height) + 'mm'
                : T.artboardSub + ', ' + fmtMm(doc.width) + ' × ' + fmtMm(doc.height) + ' mm';
        } else if (selection === 'grid') {
            const layout = currentLayout || computeLayout();
            titleEl.textContent = T.grid;
            subEl.textContent = LANG === 'zh'
                ? layout.rows + '×' + layout.cols + '，' + layout.blocks.length + T.cellUnit
                : layout.rows + ' × ' + layout.cols + ', ' + layout.blocks.length + ' ' + T.cellUnit;
        } else if (selection === 'labels') {
            const dir = state.labels.direction === 'col' ? T.directionCol : T.directionRow;
            titleEl.textContent = T.labels;
            subEl.textContent = labelStyleShort() + (LANG === 'zh' ? '，' : ', ') + dir;
        } else if (selectedImage()) {
            const o = selectedImage();
            const layout = currentLayout || computeLayout();
            const region = computeImageRegion(o, layout);
            titleEl.textContent = T.image;
            subEl.textContent = (o.name || T.image) + (LANG === 'zh' ? '，' : ', ') + (o.free ? T.freeBadge : blockCellText(region.block)) + (LANG === 'zh' ? '，' : ', ') + Math.round(num(o.zoom, DEFAULT_IMAGE_ZOOM) * 100) + '%';
        } else {
            titleEl.textContent = T.noSelection;
            subEl.textContent = T.noSelectionSub;
        }
    }

    function syncInspector() {
        ensureGrid();
        const layout = currentLayout || computeLayout();
        if (selection === 'artboard') {
            showPanel('artboardPanel');
            const doc = state.doc;
            $('docWidth').value = String(fmtMm(doc.width));
            $('docHeight').value = String(fmtMm(doc.height));
            $('docBg').value = /^#[0-9a-f]{6}$/i.test(doc.bg || '') ? doc.bg : '#ffffff';
            $('docBgHex').textContent = doc.bg || '#ffffff';
            const preset = $('journalPreset');
            const opts = Array.from(preset.options).filter(op => op.value !== 'custom');
            const match = doc.presetValue && doc.presetValue !== 'custom' ? opts.find(op => op.value === doc.presetValue && Math.abs(Number(op.dataset.width) - num(doc.width)) < 0.01) : null;
            preset.value = match ? match.value : 'custom';
            if (match) doc.presetValue = match.value;
            else doc.presetValue = 'custom';
        } else if (selection === 'grid') {
            showPanel('gridPanel');
            const g = state.grid;
            $('gridRows').value = String(g.rows);
            $('gridCols').value = String(g.cols);
            $('gridMarginTop').value = String(g.margins.top);
            $('gridMarginRight').value = String(g.margins.right);
            $('gridMarginBottom').value = String(g.margins.bottom);
            $('gridMarginLeft').value = String(g.margins.left);
            $('gridGapRow').value = String(g.gaps.row);
            $('gridGapCol').value = String(g.gaps.col);
        } else if (selection === 'labels') {
            showPanel('labelsPanel');
            const l = state.labels;
            $('labelStyle').value = l.style;
            $('labelDirection').value = l.direction;
            populateLabelFontSelect(l.fontFamily);
            $('labelFontSize').value = String(l.fontSize);
            $('labelColor').value = /^#[0-9a-f]{6}$/i.test(l.color || '') ? l.color : '#000000';
            $('labelColorHex').textContent = l.color || '#000000';
            $('labelOffsetX').value = String(round(l.offsetX, 2));
            $('labelOffsetY').value = String(round(l.offsetY, 2));
            $('btnLabelBold').classList.toggle('active', !!l.bold);
            $('btnLabelBold').setAttribute('aria-pressed', l.bold ? 'true' : 'false');
            $('btnLabelItalic').classList.toggle('active', !!l.italic);
            $('btnLabelItalic').setAttribute('aria-pressed', l.italic ? 'true' : 'false');
            updateLocalFontsButton();
        } else if (selectedImage()) {
            showPanel('imagePanel');
            syncImagePanel(selectedImage());
        } else {
            showPanel('emptyPanel');
        }
        refreshInspectorHeader();
    }

    function renderAll() {
        currentLayout = computeLayout();
        renderCanvas();
        renderLayers();
        syncInspector();
        syncQuickAlignButton();
        updateHistoryButtons();
    }

    function syncQuickAlignButton() {
        const btn = $('btnQuickAlign');
        if (!btn) return;
        const on = !!state.grid.quickAlign;
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    }

    function toggleGridQuickAlign(enabled) {
        const on = typeof enabled === 'boolean' ? enabled : !state.grid.quickAlign;
        if (state.grid.quickAlign === on) {
            syncQuickAlignButton();
            return;
        }
        state.grid.quickAlign = on;
        lastEdgeContact = null;
        individualLabelId = null;
        if (on) {
            state.grid.gaps.row = 0;
            state.grid.gaps.col = 0;
            relayoutBlocksKeepingMerges();
        }
        syncQuickAlignButton();
    }

    function commit() {
        ensureGrid();
        const snap = deepCopy(state);
        if (historyIndex >= 0 && historyIndex < history.length - 1) history.splice(historyIndex + 1);
        history.push(snap);
        if (history.length > 40) history.shift();
        historyIndex = history.length - 1;
        updateHistoryButtons();
    }

    function updateHistoryButtons() {
        const undoBtn = $('btnUndo');
        const redoBtn = $('btnRedo');
        if (undoBtn) undoBtn.disabled = historyIndex <= 0;
        if (redoBtn) redoBtn.disabled = historyIndex >= history.length - 1;
    }

    function undo() {
        if (historyIndex <= 0) return;
        historyIndex -= 1;
        state = deepCopy(history[historyIndex]);
        individualLabelId = null;
        exitCropMode();
        closeImagePopover();
        closeMergeMenu();
        ensureGrid();
        if (selectedImage()) {
        } else if (selection && selection.indexOf('image:') === 0) {
            selection = 'grid';
        }
        normalizeImagePlacements();
        renderAll();
        toast(T.toastUndo);
    }

    function redo() {
        if (historyIndex >= history.length - 1) return;
        historyIndex += 1;
        state = deepCopy(history[historyIndex]);
        individualLabelId = null;
        exitCropMode();
        closeImagePopover();
        closeMergeMenu();
        ensureGrid();
        if (selection && selection.indexOf('image:') === 0 && !selectedImage()) selection = 'grid';
        normalizeImagePlacements();
        renderAll();
        toast(T.toastRedo);
    }

    function clientToDoc(clientX, clientY) {
        const rect = svg.getBoundingClientRect();
        return {
            x: (clientX - rect.left - view.tx) / view.scale,
            y: (clientY - rect.top - view.ty) / view.scale
        };
    }

    function applyView() {
        viewport.setAttribute('transform', 'translate(' + fmt(view.tx, 3) + ' ' + fmt(view.ty, 3) + ') scale(' + fmt(view.scale, 5) + ')');
        $('zoomLabel').textContent = Math.round(view.scale / BASE_SCALE * 100) + '%';
    }

    function fitView() {
        const rect = stageWrap.getBoundingClientRect();
        const w = Math.max(100, rect.width || 800);
        const h = Math.max(100, rect.height || 600);
        const margin = 56;
        const scale = Math.max(BASE_SCALE * 0.1, Math.min(BASE_SCALE * 20, Math.min((w - margin) / state.doc.width, (h - margin) / state.doc.height)));
        view.scale = scale;
        view.tx = (w - state.doc.width * scale) / 2;
        view.ty = (h - state.doc.height * scale) / 2;
        applyView();
        renderCanvas();
    }

    function zoomAt(clientX, clientY, factor) {
        const rect = svg.getBoundingClientRect();
        const sx = clientX - rect.left;
        const sy = clientY - rect.top;
        const docX = (sx - view.tx) / view.scale;
        const docY = (sy - view.ty) / view.scale;
        const nextScale = clamp(view.scale * factor, BASE_SCALE * 0.1, BASE_SCALE * 20);
        view.scale = nextScale;
        view.tx = sx - docX * nextScale;
        view.ty = sy - docY * nextScale;
        applyView();
        renderCanvas();
    }

    function zoomCenter(factor) {
        const rect = svg.getBoundingClientRect();
        zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, factor);
    }

    function setZoom100() {
        const rect = stageWrap.getBoundingClientRect();
        view.scale = BASE_SCALE;
        view.tx = ((rect.width || 800) - state.doc.width * view.scale) / 2;
        view.ty = ((rect.height || 600) - state.doc.height * view.scale) / 2;
        applyView();
        renderCanvas();
    }

    function svgLengthValuePx(value) {
        const raw = String(value == null ? '' : value).trim();
        if (!raw) return 0;
        const m = raw.match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(px|cm|mm|in|pt|pc|q)?$/i);
        if (!m) return 0;
        const n = parseFloat(m[1]);
        if (!isFinite(n) || n <= 0) return 0;
        const unit = (m[2] || 'px').toLowerCase();
        const factors = { px: 1, in: 96, cm: 96 / 2.54, mm: 96 / 25.4, pt: 96 / 72, pc: 16, q: 96 / 101.6 };
        return n * factors[unit];
    }

    function svgIntrinsicSize(text) {
        try {
            const parsed = new DOMParser().parseFromString(text, 'image/svg+xml');
            const root = parsed.documentElement;
            if (!root || parsed.querySelector('parsererror')) return null;
            const wPx = svgLengthValuePx(root.getAttribute('width') || '');
            const hPx = svgLengthValuePx(root.getAttribute('height') || '');
            const vb = (root.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number);
            const hasVb = vb.length === 4 && vb.every(n => !isNaN(n)) && vb[2] > 0 && vb[3] > 0;
            if (hasVb) {
                if (wPx && hPx) return { w: wPx, h: hPx };
                if (wPx) return { w: wPx, h: wPx * vb[3] / vb[2] };
                if (hPx) return { w: hPx * vb[2] / vb[3], h: hPx };
                return { w: vb[2], h: vb[3] };
            }
            if (!wPx && !hPx) return { w: 300, h: 150 };
            if (!wPx) return { w: hPx, h: hPx };
            if (!hPx) return { w: wPx, h: wPx };
            return { w: wPx, h: hPx };
        } catch (err) {
            return null;
        }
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
    let pdfjsPromise = null;
    let pdfSvgScriptPromise = null;
    let pdfSourceSeq = 0;
    const pdfSources = new Map();
    const convertingPdfIds = new Set();

    function loadScriptTag(url, timeoutMs) {
        return new Promise((resolve, reject) => {
            const tag = document.createElement('script');
            let settled = false;
            const timer = setTimeout(() => {
                if (settled) return;
                settled = true;
                tag.onload = null;
                tag.onerror = null;
                if (tag.parentNode) tag.parentNode.removeChild(tag);
                reject(new Error('load timeout: ' + url));
            }, timeoutMs || 30000);
            tag.src = url;
            tag.async = true;
            tag.onload = () => {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                resolve();
            };
            tag.onerror = () => {
                if (settled) return;
                settled = true;
                clearTimeout(timer);
                if (tag.parentNode) tag.parentNode.removeChild(tag);
                reject(new Error('load failed: ' + url));
            };
            document.head.appendChild(tag);
        });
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

    function ensurePdfJs() {
        if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
        if (!pdfjsPromise) {
            pdfjsPromise = (async function () {
                let lastError = null;
                for (let i = 0; i < PDFJS_SOURCES.length; i += 1) {
                    const src = PDFJS_SOURCES[i];
                    try {
                        await loadScriptTag(src.lib, 30000);
                        if (!window.pdfjsLib) throw new Error('pdfjsLib unavailable');
                        window.pdfjsLib.GlobalWorkerOptions.workerSrc = src.worker;
                        activePdfJsSource = src;
                        return window.pdfjsLib;
                    } catch (err) {
                        lastError = err;
                    }
                }
                throw lastError || new Error('pdf.js load failed');
            })();
            pdfjsPromise.catch(() => { pdfjsPromise = null; });
        }
        return pdfjsPromise;
    }

    function ensurePdfToSvgScript() {
        if (window.PdfToSvg && typeof window.PdfToSvg.convert === 'function') return Promise.resolve(window.PdfToSvg);
        if (!pdfSvgScriptPromise) {
            const url = new URL('../../COMMON/script/pdf-svg.js', window.location.href).href;
            pdfSvgScriptPromise = loadScriptTag(url, 30000).then(() => {
                if (!window.PdfToSvg || typeof window.PdfToSvg.convert !== 'function') throw new Error('PdfToSvg unavailable');
                return window.PdfToSvg;
            });
            pdfSvgScriptPromise.catch(() => { pdfSvgScriptPromise = null; });
        }
        return pdfSvgScriptPromise;
    }

    async function renderPdfFirstPageToBitmap(bytes) {
        const pdfjsLib = await ensurePdfJs();
        const data = bytes instanceof Uint8Array ? bytes.slice() : new Uint8Array(bytes);
        const doc = await pdfjsLib.getDocument(Object.assign({ data: data }, pdfDocOptions())).promise;
        try {
            const page = await doc.getPage(1);
            const base = page.getViewport({ scale: 1 });
            const maxSide = Math.max(1, base.width, base.height);
            const scale = Math.max(0.1, Math.min(2.5, 1600 / maxSide));
            const view = page.getViewport({ scale: scale });
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(view.width));
            canvas.height = Math.max(1, Math.round(view.height));
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            await page.render({ canvasContext: ctx, viewport: view, background: '#ffffff' }).promise;
            return {
                href: canvas.toDataURL('image/png'),
                width: canvas.width,
                height: canvas.height,
                pageCount: doc.numPages
            };
        } finally {
            try { await doc.destroy(); } catch (err) {}
        }
    }

    function nextBlockForNewImage(layout) {
        const free = freeBlockIds(layout);
        if (free.length) return { blockId: free[0], noFree: false };
        return { blockId: null, noFree: true };
    }

    function makeImageRecord(props) {
        const layout = computeLayout();
        const blockInfo = nextBlockForNewImage(layout);
        if (blockInfo.noFree || !blockInfo.blockId) return null;
        imageSeq += 1;
        return {
            id: 'img_' + Date.now().toString(36) + '_' + imageSeq,
            name: props.name || T.image,
            href: props.href,
            nw: Math.max(1, props.nw || 300),
            nh: Math.max(1, props.nh || 200),
            isSvg: !!props.isSvg,
            pdfSourceId: props.pdfSourceId || '',
            pdfRasterized: false,
            blockId: blockInfo.blockId,
            zoom: DEFAULT_IMAGE_ZOOM,
            free: false,
            freeDx: 0,
            freeDy: 0,
            alignH: 'center',
            alignV: 'middle',
            crop: { x: 0, y: 0, w: 1, h: 1 },
            visible: true
        };
    }

    async function addPdfFromFile(file) {
        const name = baseName(file.name) || 'PDF';
        try {
            const buffer = await file.arrayBuffer();
            const bytes = new Uint8Array(buffer);
            if (!bytes.length) throw new Error('empty pdf');
            toast(T.toastPdfImporting);
            const bmp = await renderPdfFirstPageToBitmap(bytes);
            pdfSourceSeq += 1;
            const sid = 'pdf_' + Date.now().toString(36) + '_' + pdfSourceSeq;
            pdfSources.set(sid, {
                bytes: bytes,
                fileName: file.name || name + '.pdf',
                name: name,
                bitmapHref: bmp.href,
                bitmapWidth: bmp.width,
                bitmapHeight: bmp.height,
                pageCount: bmp.pageCount,
                vectorSvg: null
            });
            const o = makeImageRecord({ href: bmp.href, nw: bmp.width, nh: bmp.height, name: name, isSvg: false, pdfSourceId: sid });
            if (!o) {
                pdfSources.delete(sid);
                return null;
            }
            state.images.push(o);
            return o;
        } catch (err) {
            console.error(err);
            toast(T.toastPdfImportFail);
            return null;
        }
    }

    function addImageFromFile(file) {
        if (!file) return Promise.resolve(null);
        if (isPdfFile(file)) return addPdfFromFile(file);
        return new Promise(resolve => {
            const name = baseName(file.name) || (isSvgFile(file) ? 'SVG' : T.image);
            if (isSvgFile(file)) {
                const reader = new FileReader();
                reader.onload = () => {
                    const text = String(reader.result || '');
                    const size = svgIntrinsicSize(text);
                    if (!size) {
                        toast(T.toastImportFail);
                        resolve(null);
                        return;
                    }
                    const href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(text);
                    const o = makeImageRecord({ href: href, nw: size.w, nh: size.h, name: name, isSvg: true });
                    if (!o) {
                        resolve(null);
                        return;
                    }
                    state.images.push(o);
                    resolve(o);
                };
                reader.onerror = () => {
                    toast(T.toastImportFail);
                    resolve(null);
                };
                reader.readAsText(file);
                return;
            }
            const reader = new FileReader();
            reader.onload = () => {
                const dataUrl = String(reader.result || '');
                const img = new Image();
                img.onload = () => {
                    const o = makeImageRecord({
                        href: dataUrl,
                        nw: img.naturalWidth || 300,
                        nh: img.naturalHeight || 200,
                        name: name,
                        isSvg: false
                    });
                    if (!o) {
                        resolve(null);
                        return;
                    }
                    state.images.push(o);
                    resolve(o);
                };
                img.onerror = () => {
                    toast(T.toastImportFail);
                    resolve(null);
                };
                img.src = dataUrl;
            };
            reader.onerror = () => {
                toast(T.toastImportFail);
                resolve(null);
            };
            reader.readAsDataURL(file);
        });
    }

    async function importFiles(files) {
        const list = Array.from(files || []);
        if (!list.length) return;
        const ok = [];
        let overflow = 0;
        for (let i = 0; i < list.length; i += 1) {
            if (!freeBlockIds(computeLayout()).length) {
                overflow = list.length - i;
                break;
            }
            const made = await addImageFromFile(list[i]);
            if (made) ok.push(made);
        }
        if (!ok.length) {
            if (overflow) toast(T.toastImportOverflow.replace('{m}', String(overflow)));
            else toast(T.toastImportNone);
            return;
        }
        normalizeImagePlacements(ok[ok.length - 1].id);
        selection = 'image:' + ok[ok.length - 1].id;
        commit();
        renderAll();
        if (overflow) toast(T.toastImportedSkip.replace('{n}', String(ok.length)).replace('{m}', String(overflow)));
        else toast(T.toastImported.replace('{n}', String(ok.length)));
    }

    async function convertSelectedPdfToSvg() {
        const o = selectedImage();
        if (!o || !o.pdfSourceId) {
            toast(T.toastImportPdfNeed);
            return;
        }
        if (o.isSvg || convertingPdfIds.has(o.id)) return;
        const src = pdfSources.get(o.pdfSourceId);
        if (!src) {
            toast(T.toastPdfSourceMissing);
            return;
        }
        convertingPdfIds.add(o.id);
        syncImagePanel(o);
        toast(T.toastPdfConverting);
        try {
            const PdfToSvg = await ensurePdfToSvgScript();
            if (!state.images.some(x => x.id === o.id)) return;
            toast(T.toastPdfEngineLoading);
            const pixelWidth = Math.max(1, Math.round(src.bitmapWidth || 1600));
            const pixelHeight = Math.max(1, Math.round(src.bitmapHeight || 1600));
            const res = await PdfToSvg.convert(src.bytes, {
                page: 1,
                pixelWidth: pixelWidth,
                pixelHeight: pixelHeight,
                background: '#ffffff'
            });
            if (!res || !res.svg) throw new Error('empty converted svg');
            const live = state.images.find(x => x.id === o.id);
            if (!live) return;
            live.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(res.svg);
            live.isSvg = true;
            live.pdfRasterized = !!res.rasterized;
            src.vectorSvg = res.svg;
            const size = svgIntrinsicSize(res.svg);
            if (size) {
                live.nw = size.w;
                live.nh = size.h;
            }
            convertingPdfIds.delete(o.id);
            commit();
            renderAll();
            toast(res.rasterized ? T.toastPdfConvertedBitmap : T.toastPdfConverted);
        } catch (err) {
            console.error(err);
            toast(T.toastPdfConvertFail);
            convertingPdfIds.delete(o.id);
            if (selectedImage() === o) syncImagePanel(o);
        }
    }

    function buildExportSvg() {
        const layout = computeLayout();
        const doc = state.doc;
        const defs = [];
        const body = [];
        state.images.forEach((o, idx) => {
            if (!o.visible) return;
            const geo = computeImageGeometry(o, layout);
            const cellClipId = 'exp_clip_cell_' + idx;
            const cropClipId = 'exp_clip_crop_' + idx;
            if (!o.free) defs.push('<clipPath id="' + cellClipId + '"><rect x="' + fmt(geo.region.x) + '" y="' + fmt(geo.region.y) +
                '" width="' + fmt(geo.region.w) + '" height="' + fmt(geo.region.h) + '"/></clipPath>');
            defs.push('<clipPath id="' + cropClipId + '"><rect x="' + fmt(geo.cropX) + '" y="' + fmt(geo.cropY) +
                '" width="' + fmt(geo.cropW) + '" height="' + fmt(geo.cropH) + '"/></clipPath>');
            if (o.free) body.push('<g clip-path="url(#' + cropClipId + ')">' +
                imageSvgMarkup(o, geo.fullX, geo.fullY, geo.fullW, geo.fullH, true) + '</g>');
            else body.push('<g clip-path="url(#' + cellClipId + ')"><g clip-path="url(#' + cropClipId + ')">' +
                imageSvgMarkup(o, geo.fullX, geo.fullY, geo.fullW, geo.fullH, true) + '</g></g>');
        });
        const labelItems = computeLabelItems(layout);
        const fontFamily = state.labels.fontFamily || 'Times New Roman';
        const weight = state.labels.bold ? '700' : '400';
        const fontStyle = state.labels.italic ? 'italic' : 'normal';
        const fill = state.labels.color || '#000000';
        labelItems.forEach(item => {
            body.push('<text x="' + fmt(item.x) + '" y="' + fmt(item.baseline) + '" font-family="' + escAttr(fontFamily) +
                '" font-size="' + fmt(item.fontMm, 4) + '" font-weight="' + weight + '" font-style="' + fontStyle +
                '" fill="' + escAttr(fill) + '">' + esc(item.text) + '</text>');
        });
        return '<?xml version="1.0" encoding="UTF-8"?>\n' +
            '<svg xmlns="http://www.w3.org/2000/svg" width="' + fmtMm(doc.width) + 'mm" height="' + fmtMm(doc.height) +
            'mm" viewBox="0 0 ' + fmt(doc.width, 4) + ' ' + fmt(doc.height, 4) + '">\n' +
            '<defs>' + defs.join('') + '</defs>\n' +
            '<rect x="0" y="0" width="' + fmt(doc.width, 4) + '" height="' + fmt(doc.height, 4) + '" fill="' + escAttr(doc.bg || '#ffffff') + '"/>\n' +
            body.join('\n') + '\n</svg>';
    }

    function saveSvgFile() {
        const text = buildExportSvg();
        downloadBlob(new Blob([text], { type: 'image/svg+xml;charset=utf-8' }), 'figure-composer.svg');
        toast(T.toastSaved);
    }

    function exportPngFile() {
        const svgText = buildExportSvg();
        const img = new Image();
        img.onload = () => {
            const dpi = 300;
            let width = Math.max(1, Math.round(num(state.doc.width) / 25.4 * dpi));
            let height = Math.max(1, Math.round(num(state.doc.height) / 25.4 * dpi));
            const maxSide = 8000;
            const scale = Math.min(1, maxSide / Math.max(width, height));
            width = Math.max(1, Math.round(width * scale));
            height = Math.max(1, Math.round(height * scale));
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = state.doc.bg || '#ffffff';
            ctx.fillRect(0, 0, width, height);
            ctx.drawImage(img, 0, 0, width, height);
            canvas.toBlob(blob => {
                if (!blob) {
                    toast(T.toastPngFail);
                    return;
                }
                downloadBlob(blob, 'figure-composer.png');
                toast(T.toastPng);
            }, 'image/png');
        };
        img.onerror = () => toast(T.toastPngFail);
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgText);
    }

    function refreshCropAnchorForSelected() {
        if (!cropMode) {
            cropEditAnchor = null;
            return;
        }
        const o = selectedImage();
        if (!o) {
            cropEditAnchor = null;
            return;
        }
        const geo = computeImageGeometry(o, computeLayout(), false);
        cropEditAnchor = { id: o.id, fullX: geo.fullX, fullY: geo.fullY };
    }

    function exitCropMode() {
        cropMode = false;
        cropEditAnchor = null;
        const btn = $('btnCrop');
        if (btn) btn.classList.remove('fc-crop-on');
    }

    function toggleCropMode(force) {
        const prevMode = cropMode;
        cropMode = typeof force === 'boolean' ? force : !cropMode;
        if (cropMode) {
            const o = selectedImage();
            if (o && (!prevMode || !cropEditAnchor || cropEditAnchor.id !== o.id)) {
                const geo = computeImageGeometry(o, computeLayout(), false);
                cropEditAnchor = { id: o.id, fullX: geo.fullX, fullY: geo.fullY };
            }
        } else {
            cropEditAnchor = null;
        }
        $('btnCrop').classList.toggle('fc-crop-on', cropMode);
        if (cropMode && !selectedImage()) {
            toast(T.toastCropNeedImage);
        } else if (cropMode) {
            toast(T.toastCropOn);
        } else {
            toast(T.toastCropOff);
        }
        renderCanvas();
        if (selectedImage()) syncImagePanel(selectedImage());
    }

    function parseCropFromInputs(o) {
        if (!o) return;
        const cur = normalizeCrop(o.crop);
        let x = clamp(num($('cropX').value, cur.x * 100), 0, 100) / 100;
        let y = clamp(num($('cropY').value, cur.y * 100), 0, 100) / 100;
        let w = clamp(num($('cropW').value, cur.w * 100), 1, 100) / 100;
        let h = clamp(num($('cropH').value, cur.h * 100), 1, 100) / 100;
        if (x + w > 1) {
            w = Math.max(0.01, 1 - x);
            if (x + w > 1) x = Math.max(0, 1 - w);
        }
        if (y + h > 1) {
            h = Math.max(0.01, 1 - y);
            if (y + h > 1) y = Math.max(0, 1 - h);
        }
        o.crop = { x: x, y: y, w: w, h: h };
        syncCropInputs(o);
    }

    function parseInputNumber(el, fallback, min, max) {
        const v = Number(el.value);
        if (!isFinite(v)) return fallback;
        return clamp(v, min, max);
    }

    function beginPointerPan(e) {
        drag = {
            type: 'pan',
            startClientX: e.clientX,
            startClientY: e.clientY,
            startTx: view.tx,
            startTy: view.ty
        };
        svg.classList.add('dragging');
    }

    function onPointerDown(e) {
        if (e.button === 2) return;
        if (e.button === 1 || spaceDown) {
            beginPointerPan(e);
            e.preventDefault();
            return;
        }
        const pt = clientToDoc(e.clientX, e.clientY);
        const target = e.target;
        if (individualLabelId) {
            const activeHit = target.closest && target.closest('[data-label-hit]');
            if (!activeHit || activeHit.dataset.labelId !== individualLabelId) {
                individualLabelId = null;
                renderCanvas();
            }
        }
        if (!(target.closest && target.closest('[data-label-hit]'))) lastLabelClick = null;
        const cropHandle = target.closest && target.closest('[data-crop-handle]');
        const oSel = selectedImage();
        if (cropHandle && cropMode && oSel) {
            const geo = computeImageGeometry(oSel, currentLayout || computeLayout(), true);
            drag = {
                type: 'crop',
                id: oSel.id,
                handle: cropHandle.dataset.cropHandle,
                startX: pt.x,
                startY: pt.y,
                fullW: geo.fullW,
                fullH: geo.fullH,
                startCrop: normalizeCrop(oSel.crop)
            };
            e.preventDefault();
            return;
        }
        const edgeEl = target.closest && target.closest('[data-block-edge]');
        if (edgeEl && state.grid.visible) {
            let block = state.grid.blocks.find(b => b.id === edgeEl.dataset.blockId);
            let side = edgeEl.dataset.blockEdge;
            if (block) {
                if (state.grid.quickAlign) {
                    lastEdgeContact = null;
                    const layout = computeLayout();
                    const neighbors = findSharedNeighbors(block, side, layout);
                    if (neighbors.length) {
                        const participants = [{
                            id: block.id,
                            side: side,
                            rect: { x0: block.rect.x0, y0: block.rect.y0, x1: block.rect.x1, y1: block.rect.y1 }
                        }];
                        neighbors.forEach(n => {
                            participants.push({
                                id: n.block.id,
                                side: OPPOSITE_SIDES[side],
                                rect: { x0: n.block.rect.x0, y0: n.block.rect.y0, x1: n.block.rect.x1, y1: n.block.rect.y1 }
                            });
                        });
                        drag = {
                            type: 'edge',
                            shared: true,
                            participants: participants,
                            blockId: block.id,
                            side: side,
                            startClientX: e.clientX,
                            startClientY: e.clientY,
                            clientX: e.clientX,
                            clientY: e.clientY,
                            startX: pt.x,
                            startY: pt.y,
                            lastPt: pt,
                            rect: { x0: block.rect.x0, y0: block.rect.y0, x1: block.rect.x1, y1: block.rect.y1 },
                            moved: false,
                            clamped: false
                        };
                        closeMergeMenu();
                        selection = 'grid';
                        renderLayers();
                        syncInspector();
                        renderCanvas();
                        e.preventDefault();
                        return;
                    }
                }
                const clickedId = block.id;
                const clickedSide = side;
                let redirected = false;
                if (lastEdgeContact && lastEdgeContact.blockId === clickedId && lastEdgeContact.side === clickedSide) {
                    const neighbor = findContactNeighbor(block, clickedSide, state.grid.blocks, pt);
                    if (neighbor) {
                        block = neighbor;
                        side = OPPOSITE_SIDES[clickedSide];
                        redirected = true;
                    } else {
                        lastEdgeContact = null;
                    }
                } else {
                    lastEdgeContact = null;
                }
                drag = {
                    type: 'edge',
                    blockId: block.id,
                    side: side,
                    redirected: redirected,
                    startClientX: e.clientX,
                    startClientY: e.clientY,
                    clientX: e.clientX,
                    clientY: e.clientY,
                    startX: pt.x,
                    startY: pt.y,
                    lastPt: pt,
                    rect: { x0: block.rect.x0, y0: block.rect.y0, x1: block.rect.x1, y1: block.rect.y1 },
                    moved: false,
                    clamped: false
                };
                closeMergeMenu();
                selection = 'grid';
                renderLayers();
                syncInspector();
                renderCanvas();
                e.preventDefault();
                return;
            }
        }
        const imgHit = target.closest && target.closest('[data-image-id]');
        if (imgHit) {
            const id = imgHit.dataset.imageId;
            const o = state.images.find(x => x.id === id);
            if (!o) return;
            const wasSelected = selection === 'image:' + id;
            selection = 'image:' + id;
            if (cropMode && (!wasSelected || !cropEditAnchor || cropEditAnchor.id !== id)) {
                const geo = computeImageGeometry(o, computeLayout(), false);
                cropEditAnchor = { id: id, fullX: geo.fullX, fullY: geo.fullY };
            }
            syncInspector();
            renderLayers();
            renderCanvas();
            if (!(cropMode && o.id === id)) {
                if (o.free) {
                    drag = {
                        type: 'image-free',
                        id: id,
                        startX: pt.x,
                        startY: pt.y,
                        startFreeDx: num(o.freeDx, 0),
                        startFreeDy: num(o.freeDy, 0),
                        moved: false
                    };
                } else {
                    drag = {
                        type: 'image',
                        id: id,
                        startX: pt.x,
                        startY: pt.y,
                        startBlockId: o.blockId,
                        moved: false,
                        target: null,
                        targetRect: null
                    };
                }
            }
            e.preventDefault();
            return;
        }
        const labelHit = target.closest && target.closest('[data-label-hit]');
        if (labelHit) {
            const labelId = labelHit.dataset.labelId || '';
            const now = Date.now();
            const isDouble = !!(labelId && lastLabelClick && lastLabelClick.id === labelId && now - lastLabelClick.time <= 420);
            lastLabelClick = labelId ? { id: labelId, time: now } : null;
            if (isDouble) individualLabelId = labelId;
            selection = 'labels';
            syncInspector();
            renderLayers();
            if (labelId && individualLabelId === labelId) {
                const off = labelItemOffset(labelId);
                drag = {
                    type: 'label-item',
                    labelId: labelId,
                    startX: pt.x,
                    startY: pt.y,
                    startOffsetX: off.x,
                    startOffsetY: off.y,
                    moved: false
                };
            } else {
                drag = {
                    type: 'label',
                    startX: pt.x,
                    startY: pt.y,
                    startOffsetX: state.labels.offsetX,
                    startOffsetY: state.labels.offsetY
                };
            }
            renderCanvas();
            e.preventDefault();
            return;
        }
        if (target.closest && target.closest('[data-hit="artboard"]')) {
            selection = 'artboard';
            renderLayers();
            renderCanvas();
            syncInspector();
            return;
        }
        if (pt.x < 0 || pt.y < 0 || pt.x > state.doc.width || pt.y > state.doc.height) {
            selection = null;
            renderLayers();
            renderCanvas();
            syncInspector();
        }
    }

    function findTargetForImageDrag(dragInfo, pt) {
        const layout = currentLayout || computeLayout();
        const moving = state.images.find(o => o.id === dragInfo.id);
        if (!moving) return null;
        for (let i = state.images.length - 1; i >= 0; i -= 1) {
            const o = state.images[i];
            if (o.id === dragInfo.id || !o.visible) continue;
            const region = computeImageRegion(o, layout);
            if (pt.x >= region.x && pt.x <= region.x + region.w && pt.y >= region.y && pt.y <= region.y + region.h) {
                return { type: 'image', id: o.id, rect: region };
            }
        }
        const block = blockAtPoint(pt, layout);
        if (block) {
            const rect = blockRect(block);
            return { type: 'block', id: block.id, rect: rect };
        }
        return null;
    }

    function onPointerMove(e) {
        if (!drag) return;
        if (drag.type === 'pan') {
            view.tx = drag.startTx + (e.clientX - drag.startClientX);
            view.ty = drag.startTy + (e.clientY - drag.startClientY);
            applyView();
            return;
        }
        const pt = clientToDoc(e.clientX, e.clientY);
        if (drag.type === 'image-free') {
            const d = Math.abs(pt.x - drag.startX) + Math.abs(pt.y - drag.startY);
            if (d > 0.15) drag.moved = true;
            if (!drag.moved) return;
            const o = state.images.find(x => x.id === drag.id);
            if (!o) return;
            o.freeDx = round(drag.startFreeDx + pt.x - drag.startX, 2);
            o.freeDy = round(drag.startFreeDy + pt.y - drag.startY, 2);
            renderCanvas();
            refreshInspectorHeader();
            return;
        }
        if (drag.type === 'image') {
            const d = Math.abs(pt.x - drag.startX) + Math.abs(pt.y - drag.startY);
            if (d > 0.15) drag.moved = true;
            if (!drag.moved) return;
            const target = findTargetForImageDrag(drag, pt);
            const prevKey = drag.target ? (drag.target.type + ':' + (drag.target.id || drag.target.index)) : '';
            const nextKey = target ? (target.type + ':' + (target.id || target.index)) : '';
            drag.target = target;
            drag.targetRect = target ? target.rect : null;
            if (prevKey !== nextKey) renderCanvas();
            return;
        }
        if (drag.type === 'label') {
            state.labels.offsetX = round(drag.startOffsetX + (pt.x - drag.startX), 2);
            state.labels.offsetY = round(drag.startOffsetY + (pt.y - drag.startY), 2);
            $('labelOffsetX').value = String(state.labels.offsetX);
            $('labelOffsetY').value = String(state.labels.offsetY);
            renderCanvas();
            return;
        }
        if (drag.type === 'label-item') {
            const dx = pt.x - drag.startX;
            const dy = pt.y - drag.startY;
            if (!drag.moved && Math.hypot(dx, dy) < 0.1) return;
            drag.moved = true;
            setLabelItemOffset(drag.labelId, drag.startOffsetX + dx, drag.startOffsetY + dy);
            renderCanvas();
            return;
        }
        if (drag.type === 'edge') {
            drag.clientX = e.clientX;
            drag.clientY = e.clientY;
            drag.lastPt = pt;
            if (!drag.moved) {
                if (Math.hypot(e.clientX - drag.startClientX, e.clientY - drag.startClientY) < 3) return;
                drag.moved = true;
            }
            const block = state.grid.blocks.find(b => b.id === drag.blockId);
            if (!block) return;
            const dx = pt.x - drag.startX;
            const dy = pt.y - drag.startY;
            const doc = state.doc;
            const minSize = Math.min(4, Math.max(0.5, Math.min(num(doc.width, 10), num(doc.height, 10)) * 0.05));
            if (drag.shared) {
                const blocks = state.grid.blocks;
                const vertical = drag.side === 'left' || drag.side === 'right';
                const movingIds = drag.participants.map(p => p.id);
                const p0 = drag.participants[0];
                let c;
                if (vertical) c = p0.side === 'right' ? p0.rect.x1 : p0.rect.x0;
                else c = p0.side === 'bottom' ? p0.rect.y1 : p0.rect.y0;
                let low = 0;
                let high = vertical ? doc.width : doc.height;
                drag.participants.forEach(p => {
                    const r = p.rect;
                    if (vertical) {
                        if (p.side === 'right') {
                            low = Math.max(low, r.x0 + minSize);
                            const b = edgeBarrier(r, p.id, 'right', blocks, movingIds);
                            if (b !== null) high = Math.min(high, b);
                        } else {
                            high = Math.min(high, r.x1 - minSize);
                            const b = edgeBarrier(r, p.id, 'left', blocks, movingIds);
                            if (b !== null) low = Math.max(low, b);
                        }
                    } else if (p.side === 'bottom') {
                        low = Math.max(low, r.y0 + minSize);
                        const b = edgeBarrier(r, p.id, 'bottom', blocks, movingIds);
                        if (b !== null) high = Math.min(high, b);
                    } else {
                        high = Math.min(high, r.y1 - minSize);
                        const b = edgeBarrier(r, p.id, 'top', blocks, movingIds);
                        if (b !== null) low = Math.max(low, b);
                    }
                });
                high = Math.max(low, high);
                const raw = c + (vertical ? dx : dy);
                const snapped = snapEdgeCoord(raw, low, high, vertical, movingIds);
                const next = snapped.value;
                drag.guides = vertical ? { x: snapped.guide, y: null } : { x: null, y: snapped.guide };
                drag.participants.forEach(p => {
                    const live = blocks.find(b => b.id === p.id);
                    if (!live) return;
                    const r = { x0: p.rect.x0, y0: p.rect.y0, x1: p.rect.x1, y1: p.rect.y1 };
                    if (vertical) {
                        if (p.side === 'right') r.x1 = next;
                        else r.x0 = next;
                    } else if (p.side === 'bottom') {
                        r.y1 = next;
                    } else {
                        r.y0 = next;
                    }
                    live.rect = r;
                });
                renderCanvas();
                refreshInspectorHeader();
                return;
            }
            const barrier = edgeBarrier(drag.rect, drag.blockId, drag.side, state.grid.blocks);
            const r = {
                x0: drag.rect.x0,
                y0: drag.rect.y0,
                x1: drag.rect.x1,
                y1: drag.rect.y1
            };
            if (drag.side === 'left') {
                const raw = drag.rect.x0 + dx;
                let low = 0;
                if (barrier !== null) {
                    low = Math.max(low, barrier);
                    if (raw < barrier) drag.clamped = true;
                }
                const high = Math.max(low, r.x1 - minSize);
                const sn = snapEdgeCoord(raw, low, high, true, [drag.blockId]);
                r.x0 = sn.value;
                drag.guides = { x: sn.guide, y: null };
            } else if (drag.side === 'right') {
                const raw = drag.rect.x1 + dx;
                let high = doc.width;
                if (barrier !== null) {
                    high = Math.min(high, barrier);
                    if (raw > barrier) drag.clamped = true;
                }
                const low = Math.min(high, r.x0 + minSize);
                const sn = snapEdgeCoord(raw, low, high, true, [drag.blockId]);
                r.x1 = sn.value;
                drag.guides = { x: sn.guide, y: null };
            } else if (drag.side === 'top') {
                const raw = drag.rect.y0 + dy;
                let low = 0;
                if (barrier !== null) {
                    low = Math.max(low, barrier);
                    if (raw < barrier) drag.clamped = true;
                }
                const high = Math.max(low, r.y1 - minSize);
                const sn = snapEdgeCoord(raw, low, high, false, [drag.blockId]);
                r.y0 = sn.value;
                drag.guides = { x: null, y: sn.guide };
            } else if (drag.side === 'bottom') {
                const raw = drag.rect.y1 + dy;
                let high = doc.height;
                if (barrier !== null) {
                    high = Math.min(high, barrier);
                    if (raw > barrier) drag.clamped = true;
                }
                const low = Math.min(high, r.y0 + minSize);
                const sn = snapEdgeCoord(raw, low, high, false, [drag.blockId]);
                r.y1 = sn.value;
                drag.guides = { x: null, y: sn.guide };
            }
            block.rect = r;
            renderCanvas();
            refreshInspectorHeader();
            return;
        }
        if (drag.type === 'crop') {
            const o = selectedImage();
            if (!o) return;
            const dx = drag.fullW > 0 ? (pt.x - drag.startX) / drag.fullW : 0;
            const dy = drag.fullH > 0 ? (pt.y - drag.startY) / drag.fullH : 0;
            const c = drag.startCrop;
            let l = c.x;
            let t = c.y;
            let r = c.x + c.w;
            let b = c.y + c.h;
            const hnd = drag.handle;
            if (hnd.indexOf('w') !== -1) l = c.x + dx;
            if (hnd.indexOf('e') !== -1) r = c.x + c.w + dx;
            if (hnd.indexOf('n') !== -1) t = c.y + dy;
            if (hnd.indexOf('s') !== -1) b = c.y + c.h + dy;
            l = clamp(l, 0, 1);
            t = clamp(t, 0, 1);
            r = clamp(r, 0, 1);
            b = clamp(b, 0, 1);
            const minSize = 0.03;
            if (r - l < minSize) {
                if (hnd.indexOf('w') !== -1) l = Math.max(0, r - minSize);
                else r = Math.min(1, l + minSize);
            }
            if (b - t < minSize) {
                if (hnd.indexOf('n') !== -1) t = Math.max(0, b - minSize);
                else b = Math.min(1, t + minSize);
            }
            o.crop = { x: l, y: t, w: r - l, h: b - t };
            syncCropInputs(o);
            renderCanvas();
            refreshInspectorHeader();
            return;
        }
    }

    let mergeMenuEl = null;

    function closeMergeMenu() {
        if (mergeMenuEl) {
            mergeMenuEl.hidden = true;
            mergeMenuEl.innerHTML = '';
        }
    }

    function ensureMergeMenu() {
        if (mergeMenuEl) return mergeMenuEl;
        mergeMenuEl = document.createElement('div');
        mergeMenuEl.className = 'fc-merge-menu';
        mergeMenuEl.hidden = true;
        document.body.appendChild(mergeMenuEl);
        mergeMenuEl.addEventListener('click', e => {
            const btn = e.target.closest && e.target.closest('[data-merge-target]');
            if (!btn) return;
            const sourceId = mergeMenuEl.dataset.sourceId;
            const targetId = btn.dataset.mergeTarget;
            closeMergeMenu();
            mergeBlocks(sourceId, targetId);
        });
        document.addEventListener('pointerdown', e => {
            if (mergeMenuEl && !mergeMenuEl.hidden && !mergeMenuEl.contains(e.target)) closeMergeMenu();
        }, true);
        return mergeMenuEl;
    }

    function openMergeMenu(blockId, side, clientX, clientY) {
        const layout = computeLayout();
        const block = layout.blocks.find(b => b.id === blockId);
        if (!block) return;
        const neighbors = findSharedNeighbors(block, side, layout);
        if (!neighbors.length) {
            toast(T.toastNoSharedEdge);
            return;
        }
        const el = ensureMergeMenu();
        let html = '<div class="fc-merge-menu-title">' + esc(T.mergeMenuTitle) + '</div>';
        neighbors.forEach(n => {
            const pair = esc(blockCellText(block) + ' + ' + blockCellText(n.block));
            html += '<button type="button" class="fc-merge-menu-btn" data-merge-target="' + escAttr(n.block.id) + '">' +
                esc(T.mergeCellButton) + '<span>' + pair + '</span></button>';
        });
        el.dataset.sourceId = blockId;
        el.innerHTML = html;
        el.style.left = '0px';
        el.style.top = '0px';
        el.hidden = false;
        const mw = el.offsetWidth || 220;
        const mh = el.offsetHeight || 80;
        const x = clamp(clientX + 8, 8, Math.max(8, window.innerWidth - mw - 8));
        const y = clamp(clientY + 8, 8, Math.max(8, window.innerHeight - mh - 8));
        el.style.left = x + 'px';
        el.style.top = y + 'px';
    }

    function closeImagePopover() {
        const el = $('imagePopover');
        if (el) el.hidden = true;
    }

    function openImagePopover(o, clientX, clientY) {
        if (!o) return;
        const el = $('imagePopover');
        if (!el) return;
        let html = '<div class="fc-merge-menu-title">' + esc(T.freeMoveTitle) + '</div>';
        if (o.free) {
            html += '<button type="button" class="fc-merge-menu-btn" data-action="toggleFreeImage">' +
                esc(T.freeRestoreButton) + '<span>' + esc(T.freeRestoreHint) + '</span></button>';
        } else {
            html += '<button type="button" class="fc-merge-menu-btn" data-action="toggleFreeImage">' +
                esc(T.freeMoveButton) + '<span>' + esc(T.freeMoveHint) + '</span></button>';
        }
        el.innerHTML = html;
        el.style.left = '0px';
        el.style.top = '0px';
        el.hidden = false;
        const mw = el.offsetWidth || 220;
        const mh = el.offsetHeight || 80;
        const x = clamp(clientX + 8, 8, Math.max(8, window.innerWidth - mw - 8));
        const y = clamp(clientY + 8, 8, Math.max(8, window.innerHeight - mh - 8));
        el.style.left = x + 'px';
        el.style.top = y + 'px';
    }

    function toggleFreeMoveForSelected() {
        const o = selectedImage();
        if (!o) return;
        const next = !o.free;
        if (next && cropMode) exitCropMode();
        o.free = next;
        o.freeDx = 0;
        o.freeDy = 0;
        closeImagePopover();
        syncImagePanel(o);
        renderCanvas();
        renderLayers();
        refreshInspectorHeader();
        commit();
        toast(next ? T.toastFreeOn : T.toastFreeOff);
    }

    function onPointerUp(e) {
        if (!drag) return;
        const d = drag;
        drag = null;
        if (d.type === 'pan') {
            svg.classList.remove('dragging');
            return;
        }
        if (d.type === 'edge') {
            if (!d.moved) {
                renderCanvas();
                openMergeMenu(d.blockId, d.side, (e && e.clientX) || d.startClientX, (e && e.clientY) || d.startClientY);
                return;
            }
            if (d.shared) {
                lastEdgeContact = null;
                commit();
                renderAll();
                return;
            }
            const block = state.grid.blocks.find(b => b.id === d.blockId);
            if (block && d.clamped) {
                const neighbor = findContactNeighbor(block, d.side, state.grid.blocks, d.lastPt);
                lastEdgeContact = neighbor ? { blockId: block.id, side: d.side, neighborId: neighbor.id } : null;
            } else {
                lastEdgeContact = null;
            }
            commit();
            renderAll();
            return;
        }
        if (d.type === 'image-free') {
            const o = state.images.find(x => x.id === d.id);
            if (!o) {
                renderCanvas();
                return;
            }
            if (d.moved) {
                commit();
                selection = 'image:' + o.id;
                renderAll();
            } else {
                renderCanvas();
                openImagePopover(o, (e && e.clientX) || 0, (e && e.clientY) || 0);
            }
            return;
        }
        if (d.type === 'image') {
            const o = state.images.find(x => x.id === d.id);
            if (o && d.moved && d.target) {
                closeImagePopover();
                if (d.target.type === 'image') {
                    const other = state.images.find(x => x.id === d.target.id);
                    if (other) {
                        const tmp = o.blockId;
                        o.blockId = other.blockId;
                        other.blockId = tmp;
                        normalizeImagePlacements(o.id);
                    }
                } else if (d.target.type === 'block') {
                    o.blockId = d.target.id;
                    normalizeImagePlacements(o.id);
                }
                commit();
                selection = 'image:' + o.id;
                renderAll();
            } else {
                renderCanvas();
                if (o && !d.moved) openImagePopover(o, (e && e.clientX) || 0, (e && e.clientY) || 0);
            }
            return;
        }
        if (d.type === 'label-item') {
            if (d.moved) {
                individualLabelId = null;
                lastLabelClick = null;
                commit();
            }
            renderCanvas();
            renderLayers();
            refreshInspectorHeader();
            return;
        }
        if (d.type === 'label' || d.type === 'crop') {
            if (d.type === 'crop') syncCropInputs(selectedImage());
            commit();
            renderCanvas();
            renderLayers();
            refreshInspectorHeader();
            return;
        }
    }

    function onWheel(e) {
        e.preventDefault();
        const factor = Math.exp(-e.deltaY * 0.0014);
        zoomAt(e.clientX, e.clientY, factor);
    }

    function openHelpModal() {
        const modal = $('helpModal');
        if (!modal) return;
        const usage = $('usageModal');
        if (usage) usage.hidden = true;
        const donate = $('donateModal');
        if (donate) donate.hidden = true;
        modal.hidden = false;
        document.body.classList.add('code-modal-open');
    }

    function closeHelpModal() {
        const modal = $('helpModal');
        if (!modal) return;
        modal.hidden = true;
        const usage = $('usageModal');
        const donate = $('donateModal');
        if ((!usage || usage.hidden) && (!donate || donate.hidden)) document.body.classList.remove('code-modal-open');
    }

    function openUsageModal() {
        const modal = $('usageModal');
        if (!modal) return;
        const help = $('helpModal');
        if (help) help.hidden = true;
        const donate = $('donateModal');
        if (donate) donate.hidden = true;
        modal.hidden = false;
        document.body.classList.add('code-modal-open');
    }

    function closeUsageModal() {
        const modal = $('usageModal');
        if (!modal) return;
        modal.hidden = true;
        const help = $('helpModal');
        const donate = $('donateModal');
        if ((!help || help.hidden) && (!donate || donate.hidden)) document.body.classList.remove('code-modal-open');
    }

    function openDonateModal() {
        const modal = $('donateModal');
        if (!modal) return;
        const help = $('helpModal');
        const usage = $('usageModal');
        if (help) help.hidden = true;
        if (usage) usage.hidden = true;
        modal.hidden = false;
        document.body.classList.add('code-modal-open');
    }

    function closeDonateModal() {
        const modal = $('donateModal');
        if (!modal) return;
        modal.hidden = true;
        const help = $('helpModal');
        const usage = $('usageModal');
        if ((!help || help.hidden) && (!usage || usage.hidden)) document.body.classList.remove('code-modal-open');
    }

    function handleAction(action) {
        if (action === 'importImage') {
            fileInput.click();
        } else if (action === 'toggleCrop') {
            toggleCropMode();
        } else if (action === 'undo') {
            undo();
        } else if (action === 'redo') {
            redo();
        } else if (action === 'zoomOut') {
            zoomCenter(1 / 1.2);
        } else if (action === 'zoomIn') {
            zoomCenter(1.2);
        } else if (action === 'fit') {
            fitView();
        } else if (action === 'zoom100') {
            setZoom100();
        } else if (action === 'toggleGrid') {
            state.grid.visible = !state.grid.visible;
            renderCanvas();
            renderLayers();
            commit();
        } else if (action === 'toggleQuickAlign') {
            const on = !state.grid.quickAlign;
            toggleGridQuickAlign(on);
            commit();
            renderAll();
            toast(on ? T.toastQuickAlignOn : T.toastQuickAlignOff);
        } else if (action === 'saveSvg') {
            saveSvgFile();
        } else if (action === 'exportPng') {
            exportPngFile();
        } else if (action === 'openHelp') {
            openHelpModal();
        } else if (action === 'openUsage') {
            openUsageModal();
        } else if (action === 'openDonate') {
            openDonateModal();
        } else if (action === 'toggleFreeImage') {
            toggleFreeMoveForSelected();
        }
    }

    function bindEvents() {
        document.addEventListener('pointerdown', e => {
            const pop = $('imagePopover');
            if (pop && !pop.hidden && !pop.contains(e.target)) pop.hidden = true;
        }, true);
        document.addEventListener('click', e => {
            const helpClose = e.target.closest && e.target.closest('[data-help-close]');
            if (helpClose) {
                closeHelpModal();
                return;
            }
            const usageClose = e.target.closest && e.target.closest('[data-usage-close]');
            if (usageClose) {
                closeUsageModal();
                return;
            }
            const donateClose = e.target.closest && e.target.closest('[data-donate-close]');
            if (donateClose) {
                closeDonateModal();
                return;
            }
            const donateUsage = e.target.closest && e.target.closest('[data-donate-usage]');
            if (donateUsage) {
                closeDonateModal();
                openUsageModal();
                return;
            }
            const panelToggle = e.target.closest && e.target.closest('[data-panel-toggle]');
            if (panelToggle) {
                const which = panelToggle.dataset.panelToggle;
                const panel = which === 'objects' ? $('objectsPanel') : $('inspector');
                const collapsed = panel.classList.toggle('collapsed');
                panel.querySelectorAll('[data-panel-toggle]').forEach(btn => {
                    btn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
                });
                return;
            }
            const actionEl = e.target.closest && e.target.closest('[data-action]');
            if (actionEl) {
                handleAction(actionEl.dataset.action);
            }
        });

        $('artboardRow').addEventListener('click', () => {
            selection = 'artboard';
            renderLayers();
            renderCanvas();
            syncInspector();
        });

        layerList.addEventListener('click', e => {
            const eyeBtn = e.target.closest && e.target.closest('[data-eye]');
            if (eyeBtn) {
                e.stopPropagation();
                const kind = eyeBtn.dataset.eye;
                if (kind === 'grid') {
                    state.grid.visible = !state.grid.visible;
                } else if (kind === 'labels') {
                    state.labels.visible = !state.labels.visible;
                } else if (kind === 'image') {
                    const o = state.images.find(x => x.id === eyeBtn.dataset.id);
                    if (o) o.visible = !o.visible;
                }
                commit();
                renderAll();
                return;
            }
            const row = e.target.closest && e.target.closest('.layer-row[data-layer]');
            if (!row) return;
            const kind = row.dataset.layer;
            if (kind === 'grid') selection = 'grid';
            else if (kind === 'labels') selection = 'labels';
            else if (kind === 'image') {
                const nextSel = 'image:' + row.dataset.id;
                const changed = selection !== nextSel;
                selection = nextSel;
                if (cropMode && (changed || !cropEditAnchor || cropEditAnchor.id !== row.dataset.id)) refreshCropAnchorForSelected();
            }
            renderLayers();
            renderCanvas();
            syncInspector();
        });

        fileInput.addEventListener('change', () => {
            const files = Array.from(fileInput.files || []);
            fileInput.value = '';
            importFiles(files);
        });

        ['dragenter', 'dragover'].forEach(evt => {
            stageWrap.addEventListener(evt, e => {
                e.preventDefault();
                if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
                stageWrap.classList.add('drag-over');
            });
        });
        stageWrap.addEventListener('dragleave', e => {
            if (e.relatedTarget && stageWrap.contains(e.relatedTarget)) return;
            stageWrap.classList.remove('drag-over');
        });
        stageWrap.addEventListener('drop', e => {
            e.preventDefault();
            stageWrap.classList.remove('drag-over');
            if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
                importFiles(e.dataTransfer.files);
            }
        });

        svg.addEventListener('pointerdown', onPointerDown);
        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
        stageWrap.addEventListener('wheel', onWheel, { passive: false });

        window.addEventListener('keydown', e => {
            if (e.code === 'Space' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement && document.activeElement.tagName || '')) {
                spaceDown = true;
                e.preventDefault();
            }
            const mod = e.ctrlKey || e.metaKey;
            if (mod && e.key.toLowerCase() === 'z') {
                e.preventDefault();
                if (e.shiftKey) redo();
                else undo();
            } else if (mod && e.key.toLowerCase() === 'y') {
                e.preventDefault();
                redo();
            } else if (e.key === 'Escape') {
                const donate = $('donateModal');
                if (donate && !donate.hidden) {
                    closeDonateModal();
                    return;
                }
                const help = $('helpModal');
                if (help && !help.hidden) {
                    closeHelpModal();
                    return;
                }
                const usage = $('usageModal');
                if (usage && !usage.hidden) {
                    closeUsageModal();
                    return;
                }
                if (drag) {
                    drag = null;
                    svg.classList.remove('dragging');
                    renderCanvas();
                }
            }
        });
        window.addEventListener('keyup', e => {
            if (e.code === 'Space') spaceDown = false;
        });

        $('journalPreset').addEventListener('change', () => {
            const presetEl = $('journalPreset');
            const opt = presetEl.options[presetEl.selectedIndex];
            if (!opt || opt.value === 'custom') return;
            const val = Number(opt.dataset.width);
            if (!isFinite(val)) return;
            const oldW = state.doc.width;
            const oldH = state.doc.height;
            state.doc.width = clamp(val, 10, 2000);
            state.doc.presetValue = opt.value;
            scaleGridWithDoc(oldW, oldH, state.doc.width, state.doc.height);
            refreshCropAnchorForSelected();
            $('docWidth').value = String(fmtMm(state.doc.width));
            fitView();
            renderLayers();
            refreshInspectorHeader();
            commit();
        });

        $('docWidth').addEventListener('input', () => {
            if ($('docWidth').value.trim() === '') return;
            const v = Number($('docWidth').value);
            if (!isFinite(v)) return;
            const oldW = state.doc.width;
            const oldH = state.doc.height;
            state.doc.width = clamp(v, 10, 2000);
            state.doc.presetValue = 'custom';
            scaleGridWithDoc(oldW, oldH, state.doc.width, state.doc.height);
            refreshCropAnchorForSelected();
            $('journalPreset').value = 'custom';
            renderCanvas();
            renderLayers();
            refreshInspectorHeader();
        });
        $('docWidth').addEventListener('change', () => {
            const oldW = state.doc.width;
            const oldH = state.doc.height;
            const v = clamp(parseInputNumber($('docWidth'), state.doc.width, 10, 2000), 10, 2000);
            state.doc.width = v;
            scaleGridWithDoc(oldW, oldH, state.doc.width, state.doc.height);
            refreshCropAnchorForSelected();
            $('docWidth').value = String(fmtMm(v));
            fitView();
            renderLayers();
            syncInspector();
            commit();
        });
        $('docHeight').addEventListener('input', () => {
            if ($('docHeight').value.trim() === '') return;
            const v = Number($('docHeight').value);
            if (!isFinite(v)) return;
            const oldW = state.doc.width;
            const oldH = state.doc.height;
            state.doc.height = clamp(v, 10, 2000);
            scaleGridWithDoc(oldW, oldH, state.doc.width, state.doc.height);
            refreshCropAnchorForSelected();
            renderCanvas();
            renderLayers();
            refreshInspectorHeader();
        });
        $('docHeight').addEventListener('change', () => {
            const oldW = state.doc.width;
            const oldH = state.doc.height;
            const v = clamp(parseInputNumber($('docHeight'), state.doc.height, 10, 2000), 10, 2000);
            state.doc.height = v;
            scaleGridWithDoc(oldW, oldH, state.doc.width, state.doc.height);
            refreshCropAnchorForSelected();
            $('docHeight').value = String(fmtMm(v));
            fitView();
            renderLayers();
            syncInspector();
            commit();
        });
        $('docBg').addEventListener('input', () => {
            state.doc.bg = $('docBg').value;
            $('docBgHex').textContent = state.doc.bg;
            renderCanvas();
        });
        $('docBg').addEventListener('change', () => commit());

        $('gridRows').addEventListener('change', () => {
            const rows = clamp(Math.round(num($('gridRows').value, state.grid.rows)), 1, 12);
            if (rows === state.grid.rows) {
                $('gridRows').value = String(state.grid.rows);
                return;
            }
            const anchors = captureAnchors();
            resetGridForCounts(rows, state.grid.cols, anchors);
            commit();
            renderAll();
        });

        $('gridCols').addEventListener('change', () => {
            const cols = clamp(Math.round(num($('gridCols').value, state.grid.cols)), 1, 12);
            if (cols === state.grid.cols) {
                $('gridCols').value = String(state.grid.cols);
                return;
            }
            const anchors = captureAnchors();
            resetGridForCounts(state.grid.rows, cols, anchors);
            commit();
            renderAll();
        });

        const bindGridNumber = (id, setter) => {
            const el = $(id);
            el.addEventListener('input', () => {
                if (el.value.trim() === '') return;
                const v = Number(el.value);
                if (!isFinite(v) || v < 0) return;
                setter(v);
                relayoutBlocksKeepingMerges();
                renderCanvas();
            });
            el.addEventListener('change', () => {
                const v = clamp(num(el.value, 0), 0, 2000);
                el.value = String(v);
                setter(v);
                relayoutBlocksKeepingMerges();
                commit();
                renderAll();
            });
        };
        const gridGapSetter = (key) => (v) => {
            if (v > 0 && state.grid.quickAlign) {
                toggleGridQuickAlign(false);
                toast(T.toastQuickAlignAutoOff);
            }
            state.grid.gaps[key] = v;
        };
        bindGridNumber('gridMarginTop', v => { state.grid.margins.top = v; });
        bindGridNumber('gridMarginRight', v => { state.grid.margins.right = v; });
        bindGridNumber('gridMarginBottom', v => { state.grid.margins.bottom = v; });
        bindGridNumber('gridMarginLeft', v => { state.grid.margins.left = v; });
        bindGridNumber('gridGapRow', gridGapSetter('row'));
        bindGridNumber('gridGapCol', gridGapSetter('col'));

        $('btnEvenGrid').addEventListener('click', () => {
            const anchors = captureAnchors();
            resetGridForCounts(state.grid.rows, state.grid.cols, anchors);
            commit();
            renderAll();
            toast(T.toastGridReset);
        });

        $('labelStyle').addEventListener('change', () => {
            state.labels.style = $('labelStyle').value;
            renderCanvas();
            renderLayers();
            refreshInspectorHeader();
            commit();
        });
        $('labelDirection').addEventListener('change', () => {
            state.labels.direction = $('labelDirection').value;
            renderCanvas();
            renderLayers();
            refreshInspectorHeader();
            commit();
        });
        $('labelFont').addEventListener('change', () => {
            state.labels.fontFamily = $('labelFont').value;
            renderCanvas();
            refreshInspectorHeader();
            commit();
        });
        $('labelFontSize').addEventListener('input', () => {
            if ($('labelFontSize').value.trim() === '') return;
            const v = Number($('labelFontSize').value);
            if (!isFinite(v)) return;
            state.labels.fontSize = clamp(v, 4, 72);
            renderCanvas();
        });
        $('labelFontSize').addEventListener('change', () => {
            state.labels.fontSize = clamp(num($('labelFontSize').value, 10), 4, 72);
            $('labelFontSize').value = String(state.labels.fontSize);
            renderCanvas();
            commit();
        });
        $('labelColor').addEventListener('input', () => {
            state.labels.color = $('labelColor').value;
            $('labelColorHex').textContent = state.labels.color;
            renderCanvas();
        });
        $('labelColor').addEventListener('change', () => commit());
        $('btnLabelBold').addEventListener('click', () => {
            state.labels.bold = !state.labels.bold;
            $('btnLabelBold').classList.toggle('active', state.labels.bold);
            $('btnLabelBold').setAttribute('aria-pressed', state.labels.bold ? 'true' : 'false');
            renderCanvas();
            commit();
        });
        $('btnLabelItalic').addEventListener('click', () => {
            state.labels.italic = !state.labels.italic;
            $('btnLabelItalic').classList.toggle('active', state.labels.italic);
            $('btnLabelItalic').setAttribute('aria-pressed', state.labels.italic ? 'true' : 'false');
            renderCanvas();
            commit();
        });
        const bindLabelOffset = (id, key) => {
            const el = $(id);
            el.addEventListener('input', () => {
                const v = Number(el.value);
                if (!isFinite(v)) return;
                state.labels[key] = v;
                renderCanvas();
            });
            el.addEventListener('change', () => {
                const v = num(el.value, 0);
                el.value = String(round(v, 2));
                state.labels[key] = round(v, 2);
                renderCanvas();
                commit();
            });
        };
        bindLabelOffset('labelOffsetX', 'offsetX');
        bindLabelOffset('labelOffsetY', 'offsetY');
        $('btnResetLabelOffset').addEventListener('click', () => {
            state.labels.offsetX = 0;
            state.labels.offsetY = 0;
            state.labels.itemOffsets = {};
            individualLabelId = null;
            $('labelOffsetX').value = '0';
            $('labelOffsetY').value = '0';
            renderCanvas();
            renderLayers();
            commit();
            toast(T.toastLabelOffsetReset);
        });
        $('btnLoadLocalFonts').addEventListener('click', () => loadLocalFonts(true));

        $('imgName').addEventListener('input', () => {
            const o = selectedImage();
            if (!o) return;
            o.name = $('imgName').value;
            renderLayers();
            refreshInspectorHeader();
        });
        $('imgName').addEventListener('change', () => commit());

        $('imgSlot').addEventListener('change', () => {
            const o = selectedImage();
            if (!o) return;
            const layout = computeLayout();
            const id = $('imgSlot').value;
            if (!layout.blocks.some(b => b.id === id)) return;
            o.blockId = id;
            o.free = false;
            o.freeDx = 0;
            o.freeDy = 0;
            normalizeImagePlacements(o.id);
            refreshCropAnchorForSelected();
            commit();
            renderAll();
        });

        $('imgZoom').addEventListener('input', () => {
            if ($('imgZoom').value.trim() === '') return;
            const o = selectedImage();
            if (!o) return;
            const v = Number($('imgZoom').value);
            if (!isFinite(v)) return;
            o.zoom = clamp(v, 10, 500) / 100;
            refreshCropAnchorForSelected();
            renderCanvas();
            renderLayers();
            refreshInspectorHeader();
        });
        $('imgZoom').addEventListener('change', () => {
            const o = selectedImage();
            if (!o) return;
            const v = clamp(num($('imgZoom').value, 80), 10, 500);
            o.zoom = v / 100;
            $('imgZoom').value = String(Math.round(v));
            refreshCropAnchorForSelected();
            renderCanvas();
            commit();
        });
        $('btnResetZoom').addEventListener('click', () => {
            const o = selectedImage();
            if (!o) return;
            o.zoom = DEFAULT_IMAGE_ZOOM;
            $('imgZoom').value = '80';
            refreshCropAnchorForSelected();
            renderCanvas();
            renderLayers();
            refreshInspectorHeader();
            commit();
            toast(T.toastZoomReset);
        });

        $('imgAlignH').addEventListener('click', e => {
            const btn = e.target.closest && e.target.closest('[data-align-h]');
            const o = selectedImage();
            if (!btn || !o) return;
            o.alignH = btn.dataset.alignH;
            refreshCropAnchorForSelected();
            syncImagePanel(o);
            renderCanvas();
            commit();
        });
        $('imgAlignV').addEventListener('click', e => {
            const btn = e.target.closest && e.target.closest('[data-align-v]');
            const o = selectedImage();
            if (!btn || !o) return;
            o.alignV = btn.dataset.alignV;
            refreshCropAnchorForSelected();
            syncImagePanel(o);
            renderCanvas();
            commit();
        });

        $('btnToggleCrop').addEventListener('click', () => toggleCropMode());
        $('btnResetCrop').addEventListener('click', () => {
            const o = selectedImage();
            if (!o) return;
            o.crop = { x: 0, y: 0, w: 1, h: 1 };
            syncCropInputs(o);
            renderCanvas();
            commit();
            toast(T.toastCropReset);
        });
        ['cropX', 'cropY', 'cropW', 'cropH'].forEach(id => {
            $(id).addEventListener('change', () => {
                const o = selectedImage();
                if (!o) return;
                parseCropFromInputs(o);
                renderCanvas();
                refreshInspectorHeader();
                commit();
            });
        });
        $('btnPdfToSvg').addEventListener('click', convertSelectedPdfToSvg);
        $('btnDeleteImage').addEventListener('click', () => {
            const o = selectedImage();
            if (!o) return;
            state.images = state.images.filter(x => x.id !== o.id);
            normalizeImagePlacements();
            selection = 'grid';
            exitCropMode();
            closeImagePopover();
            commit();
            renderAll();
            toast(T.toastDeleted);
        });
    }

    function init() {
        ensureGrid();
        populateLabelFontSelect(state.labels.fontFamily);
        updateLocalFontsButton();
        bindEvents();
        history.push(deepCopy(state));
        historyIndex = 0;
        currentLayout = computeLayout();
        renderAll();
        fitView();
    }

    init();
})();