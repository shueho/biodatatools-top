(function () {
    'use strict';

    const SVG_NS = 'http://www.w3.org/2000/svg';
    const MM_PER_PT = 25.4 / 72;
    const BASE_SCALE = 96 / 25.4;
    const DEFAULT_IMAGE_ZOOM = 0.8;
    const LANG = window.COMPOSER_LANG || (document.documentElement.lang.toLowerCase().startsWith('zh') ? 'zh' : 'en');
    const DEFAULT_TEXT_FONT = LANG === 'zh' ? 'Microsoft YaHei' : 'Arial';

    const TEXTS = {
        zh: {
            artboard: '画板',
            artboardSub: '主画板',
            grid: '网格线',
            labels: '子图序号',
            subLabels: '子图标签',
            posTopLeft: '左上',
            posTopRight: '右上',
            posBottomLeft: '左下',
            posBottomRight: '右下',
            posTopCenter: '正上居中',
            posBottomCenter: '正下居中',
            posLeftCenter: '正左居中',
            posRightCenter: '正右居中',
            posRelative: '相对位置',
            alignLeft: '左对齐',
            alignCenter: '居中',
            alignRight: '右对齐',
            subLabelEntriesTitle: '各子图标签内容',
            subLabelEntriesNote: '按子图序号逐项填写标签内容；支持换行。拖动标签会整体移动；相对位置下拖动会按各单元格宽高比例同步移动。',
            subLabelPlaceholder: '输入标签内容',
            subLabelFilled: '{a}/{b}',
            toastSubLabelOffsetReset: '已重置标签偏移',
            image: '图片',
            text: '文本',
            textDefault: '滚滚长江东逝水(≖‿≖)',
            textEmpty: '空文本',
            toastTextOn: '文本工具已开启，点击画板添加文本',
            toastTextOff: '文本工具已关闭',
            toastTextDeleted: '已删除文本',
            noSelection: '未选择对象',
            noSelectionSub: '点击左侧对象或画板进行编辑',
            emptyLayers: '还没有图片或文本，点击上方“导入图片”、拖入文件或使用“文本”工具。',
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
            toastImportOverflow: '网格数量已达上限，本次未使用{m}张图片',
            toastImportedPending: '已导入{n}张图片，当前网格显示前{p}张，其余{q}张将在自动生成网格时使用',
            toastImportedPendingAll: '已导入{n}张图片，当前网格已满，将在自动生成网格时使用',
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
            pdfConvertHint: '将当前PDF位图转换为可编辑SVG',
            toastCropOn: '裁剪模式已开启，选择图片后拖动边框进行裁剪',
            toastCropOff: '已退出裁剪模式',
            toastCropNeedImage: '请先选择一张图片',
            toastCropReset: '已重置裁剪',
            toastZoomReset: '已恢复80%缩放',
            toastFreeOn: '已开启自由移动，可直接拖动图片',
            toastFreeOff: '图片已恢复到所在单元格',
            freeMoveTitle: '图片操作',
            resizeImageButton: '自由调整尺寸',
            resizeImageHint: '点击后显示四角手柄，可等比调整尺寸',
            resizeDoneButton: '完成尺寸调整',
            resizeDoneHint: '隐藏缩放手柄并结束调整',
            toastResizeOn: '尺寸调整已开启，拖动四角手柄等比调整图片大小',
            toastResizeOff: '尺寸调整已结束',
            freeMoveButton: '自由移动图片',
            freeMoveHint: '点击后可在画板上随意拖动',
            freeRestoreButton: '恢复单元格位置',
            freeRestoreHint: '点击后回到所在单元格',
            deleteImageButton: '移出画板',
            deleteImageHint: '从单元格移出并放入未在画板列表',
            freeBadge: '自由移动',
            onBoardImages: '在画板',
            pendingImages: '未上画板',
            removedImages: '移出的图片',
            duplicateImageButton: '创建副本',
            placeOnBoardButton: '上画板',
            deletePendingButton: '彻底删除',
            pendingToggleTitle: '展开或折叠图片分组',
            toastMovedPending: '图片已移出画板，放入移出的图片列表',
            toastPendingDeleted: '图片已彻底删除',
            toastDuplicated: '已创建图片副本',
            toastDuplicatedPending: '当前没有空闲单元格，副本已放入未上画板列表',
            toastPlaced: '图片已放入单元格',
            toastNoFreeCell: '当前没有空闲单元格，请先整理网格或移出图片',
            toastLabelOffsetReset: '已重置序号偏移',
            labelOffsetX: '水平偏移（mm）',
            labelOffsetY: '垂直偏移（mm）',
            toastGridEven: '已均分网格',
            toastGridReset: '已重置网格',
            toastMerged: '已合并单元格',
            toastMergeOverlap: '合并后的区域会与其他单元格重叠，请先调整边线',
            toastMergeBothImages: '两个单元格内都有图片，请先移动其中一个',
            toastNoSharedEdge: '这条边没有相邻的公共边',
            mergeMenuTitle: '公共边操作',
            mergeCellButton: '合并单元格',
            cellMenuTitle: '单元格操作',
            splitAllButton: '拆分为独立单元格',
            splitAllHint: '恢复为{r}×{c}个独立单元格',
            splitRowsButton: '按行拆分',
            splitRowsHint: '每行保留为一个合并块（{n}块）',
            splitColsButton: '按列拆分',
            splitColsHint: '每列保留为一个合并块（{n}块）',
            splitIntoRowsButton: '拆分为{n}行',
            splitIntoRowsHint: '每行恢复为一个独立单元格',
            splitIntoColsButton: '拆分为{n}列',
            splitIntoColsHint: '每列恢复为一个独立单元格',
            splitTargetLabel: '拆分 {x}',
            toastSplit: '已拆分单元格',
            quickAlign: '相邻边联动对齐',
            quickAlignTitle: '开启后拖动公共边会同时移动两侧；行间距和列间距可在网格参数中调整',
            toastQuickAlignOn: '相邻边联动对齐已开启，所有单元格保持公共边',
            toastQuickAlignOff: '相邻边联动对齐已关闭，可以调整间隙',
            toastCollinearLinkOn: '同线联动对齐已开启，拖动边会同时移动同一行或同一列的同向边；关闭相邻边联动时可分开公共边',
            toastCollinearLinkOff: '同线联动对齐已关闭，仅移动当前边',
            toastCollinearLinkHint: '同一行或同一列还有其他公共边，勾选顶部“同线联动对齐”可一起移动',
            toastPanOn: '平移工具已开启，按住画布拖动可移动画板',
            toastPanOff: '平移工具已关闭',
            toastQuickAlignAutoOff: '已设置间隙，相邻边联动对齐自动关闭',
            toastSaved: 'SVG文件已导出',
            toastAutoGridNeedImages: '请先导入图片',
            toastAutoGridDone: '已按图片比例生成网格：{c}列 × {r}行',
            toastSmartMergeNoSpace: '当前网格最多支持144个单元格，无法容纳{n}张图片',
            toastSmartMergeAdapted: '已根据{n}张图片调整为{r}行 × {c}列，并智能合并单元格',
            toastSmartMergeDone: '已按图片比例合并单元格：{r}行 × {c}列，共{n}张图片',
            pendingBadge: '未上板',
            toastPendingHint: '未上画板的图片可拖入画板单元格，或使用智能合并单元格、智能调整尺寸参与排版；移出的图片可拖入画板，或点击右侧按钮彻底删除',
            codeLine: '行',
            codeLines: '行',
            toastCodeCopied: 'SVG代码已复制',
            toastCodeCopyFail: '复制失败，请手动选择代码复制',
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
            labels: 'Panel Numbers',
            subLabels: 'Panel Labels',
            posTopLeft: 'Top left',
            posTopRight: 'Top right',
            posBottomLeft: 'Bottom left',
            posBottomRight: 'Bottom right',
            posTopCenter: 'Top center',
            posBottomCenter: 'Bottom center',
            posLeftCenter: 'Left center',
            posRightCenter: 'Right center',
            posRelative: 'Relative',
            alignLeft: 'Left',
            alignCenter: 'Center',
            alignRight: 'Right',
            subLabelEntriesTitle: 'Panel Label Content',
            subLabelEntriesNote: 'Fill in the label content for each panel by number; line breaks are supported. Dragging moves all labels together; with Relative position, dragging moves labels proportionally to each cell\'s width and height.',
            subLabelPlaceholder: 'Enter label text',
            subLabelFilled: '{a}/{b}',
            toastSubLabelOffsetReset: 'Label offset reset',
            image: 'Image',
            text: 'Text',
            textDefault: 'Text',
            textEmpty: 'Empty text',
            toastTextOn: 'Text tool on: click the artboard to add text',
            toastTextOff: 'Text tool off',
            toastTextDeleted: 'Text deleted',
            noSelection: 'No selection',
            noSelectionSub: 'Click an object or the artboard to edit',
            emptyLayers: 'No images or text yet. Click “Import Image”, drop files here, or use the “Text” tool.',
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
            toastImportOverflow: 'The grid is full; {m} image(s) were not used',
            toastImportedPending: 'Imported {n} image(s); the current grid shows the first {p}, and {q} more will be used by Auto Grid',
            toastImportedPendingAll: 'Imported {n} image(s); the current grid is full, and they will be used by Auto Grid',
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
            pdfConvertHint: 'Convert this PDF bitmap to editable SVG',
            toastCropOn: 'Crop mode on. Select an image and drag the crop frame.',
            toastCropOff: 'Crop mode off',
            toastCropNeedImage: 'Select an image first',
            toastCropReset: 'Crop reset',
            toastZoomReset: 'Scale reset to 80%',
            toastFreeOn: 'Free move on: drag the image anywhere',
            toastFreeOff: 'Image returned to its cell',
            freeMoveTitle: 'Image Actions',
            resizeImageButton: 'Adjust Size Freely',
            resizeImageHint: 'Show corner handles to scale the image proportionally',
            resizeDoneButton: 'Finish Resizing',
            resizeDoneHint: 'Hide the resize handles and finish adjusting',
            toastResizeOn: 'Resize mode on: drag a corner handle to scale the image proportionally',
            toastResizeOff: 'Resize mode off',
            freeMoveButton: 'Free Move',
            freeMoveHint: 'Click, then drag the image anywhere on the artboard',
            freeRestoreButton: 'Return to Cell',
            freeRestoreHint: 'Click to place the image back in its cell',
            deleteImageButton: 'Remove from Artboard',
            deleteImageHint: 'Remove from the cell and move to Not on Artboard',
            freeBadge: 'Free',
            onBoardImages: 'On Artboard',
            pendingImages: 'Not on Artboard',
            removedImages: 'Moved Out Images',
            duplicateImageButton: 'Duplicate',
            placeOnBoardButton: 'Place on Artboard',
            deletePendingButton: 'Delete Permanently',
            pendingToggleTitle: 'Expand or collapse image groups',
            toastMovedPending: 'Moved out of the artboard to Moved Out Images',
            toastPendingDeleted: 'Image permanently deleted',
            toastDuplicated: 'Image duplicated',
            toastDuplicatedPending: 'No free cell available; the copy was moved to Not on Artboard',
            toastPlaced: 'Image placed in the cell',
            toastNoFreeCell: 'No free cell is available; rearrange the grid or move an image out first',
            toastLabelOffsetReset: 'Number offset reset',
            labelOffsetX: 'Horizontal offset (mm)',
            labelOffsetY: 'Vertical offset (mm)',
            toastGridEven: 'Grid tracks evened',
            toastGridReset: 'Grid reset',
            toastMerged: 'Cells merged',
            toastMergeOverlap: 'The merged area would overlap other cells. Adjust the edges first.',
            toastMergeBothImages: 'Both cells contain images. Move one of them first.',
            toastNoSharedEdge: 'No adjacent shared edge here',
            mergeMenuTitle: 'Shared Edge',
            mergeCellButton: 'Merge with this cell',
            cellMenuTitle: 'Cell Actions',
            splitAllButton: 'Split into separate cells',
            splitAllHint: 'Restore {r}×{c} separate cells',
            splitRowsButton: 'Split by rows',
            splitRowsHint: 'Keep one merged block per row ({n} blocks)',
            splitColsButton: 'Split by columns',
            splitColsHint: 'Keep one merged block per column ({n} blocks)',
            splitIntoRowsButton: 'Split into {n} rows',
            splitIntoRowsHint: 'Restore one separate cell per row',
            splitIntoColsButton: 'Split into {n} columns',
            splitIntoColsHint: 'Restore one separate cell per column',
            splitTargetLabel: 'Split {x}',
            toastSplit: 'Cells split',
            quickAlign: 'Adjacent Edge Align',
            quickAlignTitle: 'When on, dragging a shared edge moves both sides together; row and column gaps can be adjusted in Grid settings',
            toastQuickAlignOn: 'Adjacent edge align on: all cells keep shared edges',
            toastQuickAlignOff: 'Adjacent edge align off: gaps can now be adjusted',
            toastCollinearLinkOn: 'Same-line align on: dragging an edge also moves same-side edges on the same row or column; turn off Adjacent Edge Align to split shared edges',
            toastCollinearLinkOff: 'Same-line align off: only the selected edge moves',
            toastCollinearLinkHint: 'Other shared edges lie on the same line; turn on “Same-line Align” in the toolbar to move them together',
            toastPanOn: 'Pan tool on: drag the canvas to move the artboard',
            toastPanOff: 'Pan tool off',
            toastQuickAlignAutoOff: 'Gap set; adjacent edge align turned off automatically',
            toastSaved: 'SVG file exported',
            toastAutoGridNeedImages: 'Import images first',
            toastAutoGridDone: 'Auto grid created: {c} columns × {r} rows',
            toastSmartMergeNoSpace: 'The grid supports up to 144 cells and cannot place {n} images',
            toastSmartMergeAdapted: 'Adjusted to {r} rows × {c} columns for {n} images and smart merged cells',
            toastSmartMergeDone: 'Smart merged cells by image ratio: {r} rows × {c} columns for {n} images',
            pendingBadge: 'Not placed',
            toastPendingHint: 'Not on Artboard images can be dragged into an artboard cell, or included through Smart Merge Cells or Smart Resize; Moved Out Images can be dragged into an artboard cell or deleted permanently with the button on the right',
            codeLine: 'line',
            codeLines: 'lines',
            toastCodeCopied: 'SVG code copied',
            toastCodeCopyFail: 'Copy failed. Select the code and copy it manually.',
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
    const textLayer = $('textLayer');
    const labelLayer = $('labelLayer');
    const subLabelLayer = $('subLabelLayer');
    const gridLayer = $('gridLayer');
    const selectionLayer = $('selectionLayer');
    const layerList = $('layerList');
    const fileInput = $('fileImage');
    const editorToast = $('editorToast');
    const inlineTextEditor = $('inlineTextEditor');

    function defaultState() {
        return {
            doc: { width: 180, height: 120, bg: '#ffffff', presetValue: 'custom' },
            grid: {
                visible: true,
                rows: 2,
                cols: 2,
                blocks: [],
                quickAlign: true,
                collinearLink: false,
                margins: { top: 10, right: 10, bottom: 10, left: 10 },
                gaps: { row: 0, col: 0 }
            },
            labels: {
                visible: true,
                style: 'bracketUpper',
                direction: 'row',
                position: 'topLeft',
                fontFamily: 'Times New Roman',
                fontSize: 10,
                bold: false,
                italic: false,
                color: '#000000',
                offsetX: 0,
                offsetY: 0,
                relativeX: 0,
                relativeY: 0,
                itemOffsets: {}
            },
            subLabels: {
                visible: false,
                position: 'topCenter',
                align: 'center',
                fontFamily: 'Times New Roman',
                fontSize: 10,
                bold: false,
                italic: false,
                color: '#000000',
                offsetX: 0,
                offsetY: 0,
                relativeX: 50,
                relativeY: 0,
                texts: [],
                customTexts: [],
                autoTexts: [],
                autoImageIds: []
            },
            images: [],
            pendingImages: [],
            removedImages: [],
            texts: []
        };
    }

    let state = defaultState();
    const view = { scale: BASE_SCALE, tx: 0, ty: 0 };
    let selection = 'artboard';
    let cropMode = false;
    let cropEditAnchor = null;
    let resizeEditId = null;
    let resizeOffsetId = null;
    let onboardCollapsed = false;
    let pendingCollapsed = false;
    let removedCollapsed = false;
    let listDrag = null;
    let dropHoverBlockId = null;
    let drag = null;
    let lastEdgeContact = null;
    let individualLabelId = null;
    let lastLabelClick = null;
    let lastTextClick = null;
    let spaceDown = false;
    let panTool = false;
    let textTool = false;
    let inlineTextId = null;
    let inlineTextOriginal = '';
    let imageSeq = 0;
    let textSeq = 0;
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

    function selectedText() {
        if (typeof selection !== 'string' || selection.indexOf('text:') !== 0) return null;
        const id = selection.slice(5);
        return (state.texts || []).find(o => o.id === id) || null;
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

    function isLabelPosition(pos) {
        return pos === 'topLeft' || pos === 'topRight' || pos === 'bottomLeft' || pos === 'bottomRight' ||
            pos === 'topCenter' || pos === 'bottomCenter' || pos === 'leftCenter' || pos === 'rightCenter' ||
            pos === 'relative';
    }

    function isCenteredLabelPosition(pos) {
        return pos === 'topCenter' || pos === 'bottomCenter' || pos === 'leftCenter' || pos === 'rightCenter' || pos === 'relative';
    }

    function ensureGrid() {
        const g = state.grid;
        if (!state.labels) state.labels = defaultState().labels;
        if (state.labels.style !== 'bracketUpper' && state.labels.style !== 'bracketLower' && state.labels.style !== 'upper' && state.labels.style !== 'lower' && state.labels.style !== 'none') {
            state.labels.style = 'bracketUpper';
        }
        if (!isLabelPosition(state.labels.position)) {
            state.labels.position = 'topLeft';
        }
        if (!isFinite(Number(state.labels.relativeX))) state.labels.relativeX = 0;
        if (!isFinite(Number(state.labels.relativeY))) state.labels.relativeY = 0;
        state.labels.relativeX = clamp(num(state.labels.relativeX, 0), 0, 100);
        state.labels.relativeY = clamp(num(state.labels.relativeY, 0), 0, 100);
        if (!state.subLabels || typeof state.subLabels !== 'object') state.subLabels = defaultState().subLabels;
        const subDefaults = defaultState().subLabels;
        Object.keys(subDefaults).forEach(key => {
            if (state.subLabels[key] === undefined) state.subLabels[key] = subDefaults[key];
        });
        if (!isLabelPosition(state.subLabels.position)) state.subLabels.position = 'topCenter';
        if (state.subLabels.align !== 'left' && state.subLabels.align !== 'right') state.subLabels.align = 'center';
        if (!Array.isArray(state.subLabels.texts)) state.subLabels.texts = [];
        if (!Array.isArray(state.subLabels.customTexts)) state.subLabels.customTexts = [];
        if (!Array.isArray(state.subLabels.autoTexts)) state.subLabels.autoTexts = [];
        if (!Array.isArray(state.subLabels.autoImageIds)) state.subLabels.autoImageIds = [];
        if (!isFinite(Number(state.subLabels.relativeX))) state.subLabels.relativeX = 50;
        if (!isFinite(Number(state.subLabels.relativeY))) state.subLabels.relativeY = 0;
        state.subLabels.relativeX = clamp(num(state.subLabels.relativeX, 50), 0, 100);
        state.subLabels.relativeY = clamp(num(state.subLabels.relativeY, 0), 0, 100);
        state.subLabels.fontSize = clamp(num(state.subLabels.fontSize, 10), 4, 72);
        state.subLabels.fontFamily = String(state.subLabels.fontFamily || 'Times New Roman');
        if (!/^#[0-9a-f]{6}$/i.test(state.subLabels.color || '')) state.subLabels.color = '#000000';
        state.subLabels.offsetX = num(state.subLabels.offsetX, 0);
        state.subLabels.offsetY = num(state.subLabels.offsetY, 0);
        state.subLabels.bold = !!state.subLabels.bold;
        state.subLabels.italic = !!state.subLabels.italic;
        state.subLabels.visible = state.subLabels.visible !== false;
        g.rows = clamp(Math.round(num(g.rows, 2)), 1, 12);
        g.cols = clamp(Math.round(num(g.cols, 2)), 1, 12);
        if (!g.margins) g.margins = { top: 10, right: 10, bottom: 10, left: 10 };
        if (!g.gaps) g.gaps = { row: 0, col: 0 };
        if (typeof g.quickAlign !== 'boolean') g.quickAlign = true;
        if (typeof g.collinearLink !== 'boolean') g.collinearLink = false;
        if (!Array.isArray(g.blocks) || !g.blocks.length) {
            g.blocks = createInitialBlocks(g.rows, g.cols);
        }
        g.blocks.forEach(decorateBlock);
        sortBlocks();
        if (!Array.isArray(state.texts)) state.texts = [];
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
        if (state.subLabels) {
            state.subLabels.offsetX = round(num(state.subLabels.offsetX, 0) * sx, 2);
            state.subLabels.offsetY = round(num(state.subLabels.offsetY, 0) * sy, 2);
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

    function autoSpanFromRatio(ratio, threshold) {
        if (!(ratio >= threshold)) return 1;
        return clamp(Math.floor(ratio - threshold) + 2, 1, 12);
    }

    function imageAutoMetrics(o) {
        const nw = Math.max(1, num(o.nw, 300));
        const nh = Math.max(1, num(o.nh, 200));
        const crop = normalizeCrop(o.crop);
        const zoom = clamp(num(o.zoom, DEFAULT_IMAGE_ZOOM), 0.1, 5);
        const stretchX = clamp(num(o.stretchX, 1), 0.05, 20);
        const stretchY = clamp(num(o.stretchY, 1), 0.05, 20);
        const root = Math.sqrt((nw * stretchX) / Math.max(0.001, nh * stretchY));
        const ar = clamp((nw * crop.w * stretchX) / Math.max(0.001, nh * crop.h * stretchY), 0.02, 50);
        return {
            ar: ar,
            relW: root * zoom * crop.w,
            relH: (1 / root) * zoom * crop.h
        };
    }

    function autoSpanPriority(it) {
        const cw = Math.min(12, Math.max(1, Math.round(num(it.cw, 1))));
        const rh = Math.min(12, Math.max(1, Math.round(num(it.rh, 1))));
        const overH = Math.max(0, rh - 2);
        const overW = Math.max(0, cw - 2);
        const multiH = rh > 1 ? rh : 0;
        const multiW = cw > 1 ? cw : 0;
        return (overH + overW) * 1000 + (multiH + multiW) * 10 + cw * rh * 0.01;
    }

    function autoSpanCapLoss(baseItems, capW, capH) {
        let loss = 0;
        baseItems.forEach(it => {
            const cw = Math.min(12, Math.max(1, Math.round(num(it.cw, 1))));
            const rh = Math.min(12, Math.max(1, Math.round(num(it.rh, 1))));
            const lostW = Math.max(0, cw - capW);
            const lostH = Math.max(0, rh - capH);
            if (lostW > 0) loss += lostW * (cw > 2 && capW < 3 ? 20 : (cw > 1 && capW < 2 ? 4 : 1));
            if (lostH > 0) loss += lostH * (rh > 2 && capH < 3 ? 20 : (rh > 1 && capH < 2 ? 4 : 1));
        });
        return loss;
    }

    function evaluateAutoGridLayout(items, cols) {
        const g = state.grid;
        const usableW = Math.max(1, num(state.doc.width, 180) - num(g.margins.left, 0) - num(g.margins.right, 0));
        const usableH = Math.max(1, num(state.doc.height, 120) - num(g.margins.top, 0) - num(g.margins.bottom, 0));
        const gapX = Math.max(0, num(g.gaps.col, 0));
        const gapY = Math.max(0, num(g.gaps.row, 0));
        let maxCw = 0;
        items.forEach(it => { maxCw = Math.max(maxCw, Math.min(12, Math.max(1, Math.round(num(it.cw, 1))))); });
        if (cols < maxCw) return null;
        const ordered = items.map((it, idx) => ({ it: it, idx: idx })).sort((a, b) => {
            const pa = autoSpanPriority(a.it);
            const pb = autoSpanPriority(b.it);
            return pb - pa || a.idx - b.idx;
        }).map(x => x.it);
        const occupied = new Set();
        const placements = [];
        let maxRow = 0;
        for (let i = 0; i < ordered.length; i += 1) {
            const it = ordered[i];
            const cw = Math.min(12, Math.max(1, Math.round(num(it.cw, 1))));
            const rh = Math.min(12, Math.max(1, Math.round(num(it.rh, 1))));
            let spot = null;
            for (let r = 0; r + rh <= 12 && !spot; r += 1) {
                for (let c = 0; c + cw <= cols; c += 1) {
                    let free = true;
                    for (let rr = r; rr < r + rh && free; rr += 1) {
                        for (let cc = c; cc < c + cw; cc += 1) {
                            if (occupied.has(rr + ',' + cc)) {
                                free = false;
                                break;
                            }
                        }
                    }
                    if (free) {
                        spot = { r: r, c: c };
                        break;
                    }
                }
            }
            if (!spot) return null;
            for (let rr = spot.r; rr < spot.r + rh; rr += 1) {
                for (let cc = spot.c; cc < spot.c + cw; cc += 1) occupied.add(rr + ',' + cc);
            }
            maxRow = Math.max(maxRow, spot.r + rh);
            placements.push({ img: it.img, ar: it.ar, cw: cw, rh: rh, row: spot.r, col: spot.c });
        }
        const totalRows = maxRow;
        if (totalRows < 1 || totalRows > 12) return null;
        const colW = (usableW - gapX * Math.max(0, cols - 1)) / cols;
        const rowH = (usableH - gapY * Math.max(0, totalRows - 1)) / totalRows;
        let usedCells = 0;
        let score = 0;
        placements.forEach(it => {
            usedCells += it.cw * it.rh;
            const bw = it.cw * colW + (it.cw - 1) * gapX;
            const bh = it.rh * rowH + (it.rh - 1) * gapY;
            const blockAr = Math.max(0.01, bw / Math.max(0.001, bh));
            const ratio = clamp(blockAr / Math.max(0.01, it.ar), 0.02, 50);
            const d = Math.log(ratio);
            score += d * d;
        });
        const holes = cols * totalRows - usedCells;
        return { rows: totalRows, cols: cols, placements: placements, score: score + holes * 1.5 + (totalRows + cols) * 0.0005 };
    }

    function computeAutoGridLayout(images, widthThreshold, heightThreshold) {
        const metrics = images.map(imageAutoMetrics);
        const aspects = metrics.map(m => m.ar);
        const relW = metrics.map(m => m.relW);
        const relH = metrics.map(m => m.relH);
        const minW = Math.min.apply(null, relW);
        const minH = Math.min.apply(null, relH);
        const baseItems = images.map((img, i) => ({
            img: img,
            ar: aspects[i],
            cw: autoSpanFromRatio(relW[i] / minW, widthThreshold),
            rh: autoSpanFromRatio(relH[i] / minH, heightThreshold)
        }));
        const caps = [12, 6, 4, 3, 2, 1];
        const capPairs = [];
        for (let ci = 0; ci < caps.length; ci += 1) {
            for (let cj = 0; cj < caps.length; cj += 1) {
                capPairs.push({
                    capW: caps[ci],
                    capH: caps[cj],
                    loss: autoSpanCapLoss(baseItems, caps[ci], caps[cj]),
                    order: ci * caps.length + cj
                });
            }
        }
        capPairs.sort((a, b) => a.loss - b.loss || a.order - b.order);
        for (let pi = 0; pi < capPairs.length; pi += 1) {
            const pair = capPairs[pi];
            const items = baseItems.map(it => ({
                img: it.img,
                ar: it.ar,
                cw: Math.min(it.cw, pair.capW),
                rh: Math.min(it.rh, pair.capH)
            }));
            let best = null;
            for (let cols = 1; cols <= 12; cols += 1) {
                const candidate = evaluateAutoGridLayout(items, cols);
                if (!candidate) continue;
                if (!best || candidate.score < best.score) best = candidate;
            }
            if (best) return best;
        }
        return null;
    }

    function autoGridFromImages() {
        if (!Array.isArray(state.pendingImages)) state.pendingImages = [];
        const allImages = state.images.concat(state.pendingImages);
        if (!allImages.length) {
            toast(T.toastAutoGridNeedImages);
            return;
        }
        const widthThreshold = clamp(num($('gridAutoWidth').value, 1.8), 1.1, 6);
        const heightThreshold = clamp(num($('gridAutoHeight').value, 1.8), 1.1, 6);
        $('gridAutoWidth').value = String(round(widthThreshold, 2));
        $('gridAutoHeight').value = String(round(heightThreshold, 2));
        const layout = computeAutoGridLayout(allImages, widthThreshold, heightThreshold);
        if (!layout) {
            toast(T.toastAutoGridNeedImages);
            return;
        }
        const g = state.grid;
        g.rows = layout.rows;
        g.cols = layout.cols;
        const blocks = [];
        layout.placements.forEach(it => {
            const cells = [];
            let x0 = Infinity;
            let y0 = Infinity;
            let x1 = -Infinity;
            let y1 = -Infinity;
            for (let r = it.row; r < it.row + it.rh; r += 1) {
                for (let c = it.col; c < it.col + it.cw; c += 1) {
                    cells.push([r, c]);
                    const cr = initialCellRect(r, c, g.rows, g.cols, g.margins, g.gaps, state.doc);
                    x0 = Math.min(x0, cr.x0);
                    y0 = Math.min(y0, cr.y0);
                    x1 = Math.max(x1, cr.x1);
                    y1 = Math.max(y1, cr.y1);
                }
            }
            const id = nextBlockId();
            blocks.push(decorateBlock({ id: id, cells: cells, rect: { x0: x0, y0: y0, x1: x1, y1: y1 } }));
            it.img.blockId = id;
        });
        g.blocks = blocks;
        state.images = allImages;
        state.pendingImages = [];
        if (state.labels) state.labels.itemOffsets = {};
        individualLabelId = null;
        allImages.forEach(o => {
            o.free = false;
            o.freeDx = 0;
            o.freeDy = 0;
            o.boxFx = 0;
            o.boxFy = 0;
        });
        sortBlocks();
        normalizeImagePlacements();
        selection = 'grid';
        commit();
        renderAll();
        toast(T.toastAutoGridDone.replace('{c}', String(g.cols)).replace('{r}', String(g.rows)));
    }

    function allocateGridSpans(weights, total) {
        const n = weights.length;
        if (!n || total < n) return null;
        const sumW = weights.reduce((sum, w) => sum + Math.max(0.0001, num(w, 1)), 0);
        const raw = weights.map(w => Math.max(0.0001, num(w, 1)) / sumW * total);
        const alloc = weights.map(() => 1);
        let used = n;
        while (used < total) {
            let idx = 0;
            let best = -Infinity;
            for (let i = 0; i < n; i += 1) {
                const gap = raw[i] - alloc[i];
                if (gap > best) {
                    best = gap;
                    idx = i;
                }
            }
            alloc[idx] += 1;
            used += 1;
        }
        return alloc;
    }

    function evaluateSmartMergeLayout(items, rows, cols, usableW, usableH, gapX, gapY) {
        const cellW = (usableW - gapX * Math.max(0, cols - 1)) / cols;
        const cellH = (usableH - gapY * Math.max(0, rows - 1)) / rows;
        const maxBands = Math.min(items.length, rows);
        let best = null;
        for (let bandsCount = 1; bandsCount <= maxBands; bandsCount += 1) {
            const base = Math.floor(items.length / bandsCount);
            const extra = items.length % bandsCount;
            const bands = [];
            let cursor = 0;
            let valid = true;
            for (let b = 0; b < bandsCount; b += 1) {
                const size = base + (b < extra ? 1 : 0);
                if (size > cols) {
                    valid = false;
                    break;
                }
                bands.push(items.slice(cursor, cursor + size));
                cursor += size;
            }
            if (!valid) continue;
            const rowWeights = bands.map(band => Math.max.apply(null, band.map(it => it.relH)));
            const rowSpans = allocateGridSpans(rowWeights, rows);
            if (!rowSpans) continue;
            let rowStart = 0;
            let score = 0;
            const placements = [];
            bands.forEach((band, bi) => {
                const colSpans = allocateGridSpans(band.map(it => it.relW), cols);
                if (!colSpans) {
                    valid = false;
                    return;
                }
                const rh = rowSpans[bi];
                let colStart = 0;
                band.forEach((it, ii) => {
                    const cw = colSpans[ii];
                    const bw = cw * cellW + Math.max(0, cw - 1) * gapX;
                    const bh = rh * cellH + Math.max(0, rh - 1) * gapY;
                    const ratio = clamp(Math.max(0.01, bw / Math.max(0.001, bh)) / Math.max(0.01, it.ar), 0.02, 50);
                    const d = Math.log(ratio);
                    score += d * d;
                    placements.push({ img: it.img, cw: cw, rh: rh, row: rowStart, col: colStart });
                    colStart += cw;
                });
                rowStart += rh;
            });
            if (!valid) continue;
            score += (bandsCount + cols) * 0.0005;
            if (!best || score < best.score) best = { score: score, placements: placements };
        }
        return best;
    }

    function smartMergeCellsFromImages() {
        if (!Array.isArray(state.pendingImages)) state.pendingImages = [];
        const allImages = state.images.concat(state.pendingImages);
        if (!allImages.length) {
            toast(T.toastAutoGridNeedImages);
            return;
        }
        const g = state.grid;
        const usableW = Math.max(1, num(state.doc.width, 180) - num(g.margins.left, 0) - num(g.margins.right, 0));
        const usableH = Math.max(1, num(state.doc.height, 120) - num(g.margins.top, 0) - num(g.margins.bottom, 0));
        const gapX = Math.max(0, num(g.gaps.col, 0));
        const gapY = Math.max(0, num(g.gaps.row, 0));
        const items = allImages.map(o => {
            const metrics = imageAutoMetrics(o);
            return { img: o, ar: metrics.ar, relW: metrics.relW, relH: metrics.relH };
        });
        let rows = g.rows;
        let cols = g.cols;
        let best = null;
        let adapted = false;
        if (allImages.length > rows * cols) {
            let bestGrid = null;
            for (let r = 1; r <= 12; r += 1) {
                for (let c = 1; c <= 12; c += 1) {
                    const cells = r * c;
                    if (cells < allImages.length) continue;
                    const candidate = evaluateSmartMergeLayout(items, r, c, usableW, usableH, gapX, gapY);
                    if (!candidate) continue;
                    const total = candidate.score + (cells - allImages.length) * 0.012 + (r + c) * 0.0002;
                    if (!bestGrid || total < bestGrid.total) bestGrid = { rows: r, cols: c, layout: candidate, total: total };
                }
            }
            if (!bestGrid) {
                toast(T.toastSmartMergeNoSpace.replace('{cell}', String(rows * cols)).replace('{n}', String(allImages.length)));
                return;
            }
            rows = bestGrid.rows;
            cols = bestGrid.cols;
            best = bestGrid.layout;
            adapted = true;
        } else {
            best = evaluateSmartMergeLayout(items, rows, cols, usableW, usableH, gapX, gapY);
        }
        if (!best) {
            toast(T.toastSmartMergeNoSpace.replace('{cell}', String(rows * cols)).replace('{n}', String(allImages.length)));
            return;
        }
        g.rows = rows;
        g.cols = cols;
        const blocks = [];
        best.placements.forEach(it => {
            const cells = [];
            let x0 = Infinity;
            let y0 = Infinity;
            let x1 = -Infinity;
            let y1 = -Infinity;
            for (let r = it.row; r < it.row + it.rh; r += 1) {
                for (let c = it.col; c < it.col + it.cw; c += 1) {
                    cells.push([r, c]);
                    const cr = initialCellRect(r, c, g.rows, g.cols, g.margins, g.gaps, state.doc);
                    x0 = Math.min(x0, cr.x0);
                    y0 = Math.min(y0, cr.y0);
                    x1 = Math.max(x1, cr.x1);
                    y1 = Math.max(y1, cr.y1);
                }
            }
            const id = nextBlockId();
            blocks.push(decorateBlock({ id: id, cells: cells, rect: { x0: x0, y0: y0, x1: x1, y1: y1 } }));
            it.img.blockId = id;
        });
        g.blocks = blocks;
        state.images = allImages;
        state.pendingImages = [];
        if (state.labels) state.labels.itemOffsets = {};
        individualLabelId = null;
        allImages.forEach(o => {
            o.free = false;
            o.freeDx = 0;
            o.freeDy = 0;
            o.boxFx = 0;
            o.boxFy = 0;
        });
        sortBlocks();
        normalizeImagePlacements();
        selection = 'grid';
        commit();
        renderAll();
        if (adapted) toast(T.toastSmartMergeAdapted.replace('{n}', String(allImages.length)).replace('{r}', String(g.rows)).replace('{c}', String(g.cols)));
        else toast(T.toastSmartMergeDone.replace('{r}', String(g.rows)).replace('{c}', String(g.cols)).replace('{n}', String(allImages.length)));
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

    function findSameSideLineEdges(block, side, layout) {
        const eps = 0.3;
        const vertical = side === 'left' || side === 'right';
        const lineCoord = vertical
            ? (side === 'right' ? block.rect.x1 : block.rect.x0)
            : (side === 'bottom' ? block.rect.y1 : block.rect.y0);
        const result = [];
        layout.blocks.forEach(b => {
            const r = b.rect;
            const coord = vertical
                ? (side === 'right' ? r.x1 : r.x0)
                : (side === 'bottom' ? r.y1 : r.y0);
            if (Math.abs(coord - lineCoord) > eps) return;
            result.push({
                id: b.id,
                side: side,
                rect: { x0: r.x0, y0: r.y0, x1: r.x1, y1: r.y1 }
            });
        });
        return result;
    }

    function findLinkedEdgeParticipants(block, side, layout) {
        const eps = 0.3;
        const vertical = side === 'left' || side === 'right';
        const lineCoord = vertical
            ? (side === 'right' ? block.rect.x1 : block.rect.x0)
            : (side === 'bottom' ? block.rect.y1 : block.rect.y0);
        const result = [];
        layout.blocks.forEach(b => {
            const r = b.rect;
            let matched = null;
            if (vertical) {
                if (Math.abs(r.x1 - lineCoord) <= eps) matched = 'right';
                else if (Math.abs(r.x0 - lineCoord) <= eps) matched = 'left';
            } else {
                if (Math.abs(r.y1 - lineCoord) <= eps) matched = 'bottom';
                else if (Math.abs(r.y0 - lineCoord) <= eps) matched = 'top';
            }
            if (!matched) return;
            const hasOpposite = layout.blocks.some(other => other.id !== b.id && edgeHasContact(b, matched, other, eps));
            if (!hasOpposite) return;
            result.push({
                id: b.id,
                side: matched,
                rect: { x0: r.x0, y0: r.y0, x1: r.x1, y1: r.y1 }
            });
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

    function splitBlock(blockId, mode) {
        const layout = computeLayout();
        const block = layout.blocks.find(b => b.id === blockId);
        if (!block || block.cells.length <= 1) return;
        const g = state.grid;
        const oldId = block.id;
        const oldRect = { x0: block.rect.x0, y0: block.rect.y0, x1: block.rect.x1, y1: block.rect.y1 };
        const baseRects = new Map();
        let baseX0 = Infinity;
        let baseY0 = Infinity;
        let baseX1 = -Infinity;
        let baseY1 = -Infinity;
        block.cells.forEach(cell => {
            const cr = initialCellRect(cell[0], cell[1], g.rows, g.cols, g.margins, g.gaps, state.doc);
            baseRects.set(cell[0] + ':' + cell[1], cr);
            baseX0 = Math.min(baseX0, cr.x0);
            baseY0 = Math.min(baseY0, cr.y0);
            baseX1 = Math.max(baseX1, cr.x1);
            baseY1 = Math.max(baseY1, cr.y1);
        });
        const sx = (oldRect.x1 - oldRect.x0) / Math.max(0.0001, baseX1 - baseX0);
        const sy = (oldRect.y1 - oldRect.y0) / Math.max(0.0001, baseY1 - baseY0);
        const mapRect = r => ({
            x0: oldRect.x0 + (r.x0 - baseX0) * sx,
            y0: oldRect.y0 + (r.y0 - baseY0) * sy,
            x1: oldRect.x0 + (r.x1 - baseX0) * sx,
            y1: oldRect.y0 + (r.y1 - baseY0) * sy
        });
        const groups = new Map();
        block.cells.forEach(cell => {
            let key;
            if (mode === 'rows') key = 'r' + cell[0];
            else if (mode === 'cols') key = 'c' + cell[1];
            else key = cell[0] + ':' + cell[1];
            if (!groups.has(key)) groups.set(key, []);
            groups.get(key).push(cell);
        });
        if (groups.size <= 1) return;
        const parts = [];
        groups.forEach(cells => {
            const br = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
            cells.forEach(cell => {
                const cr = baseRects.get(cell[0] + ':' + cell[1]);
                br.x0 = Math.min(br.x0, cr.x0);
                br.y0 = Math.min(br.y0, cr.y0);
                br.x1 = Math.max(br.x1, cr.x1);
                br.y1 = Math.max(br.y1, cr.y1);
            });
            parts.push(decorateBlock({ id: nextBlockId(), cells: cells, rect: mapRect(br) }));
        });
        parts.sort((a, b) => a.rowStart - b.rowStart || a.colStart - b.colStart || a.id.localeCompare(b.id));
        const affected = state.images.filter(o => {
            const b = getImageBlock(o, layout);
            return b && b.id === oldId;
        });
        state.grid.blocks = state.grid.blocks.filter(b => b.id !== oldId).concat(parts);
        const firstId = parts[0].id;
        if (state.labels) {
            const offsets = state.labels.itemOffsets || {};
            const keep = offsets[oldId];
            delete offsets[oldId];
            if (keep) offsets[firstId] = keep;
            state.labels.itemOffsets = offsets;
        }
        if (individualLabelId === oldId) individualLabelId = firstId;
        affected.forEach((o, i) => {
            o.blockId = (parts[i] || parts[0]).id;
        });
        lastEdgeContact = null;
        sortBlocks();
        normalizeImagePlacements();
        selection = 'grid';
        closeMergeMenu();
        commit();
        renderAll();
        toast(T.toastSplit);
    }

    function computeLabelAssignments(layout) {
        let active = layout.blocks.filter(block => !block.filler);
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

    let labelMeasureCtx = null;

    function measureLabelTextWidth(text, fontFamily, fontMm, bold, italic) {
        if (!labelMeasureCtx) labelMeasureCtx = document.createElement('canvas').getContext('2d');
        const family = String(fontFamily || 'Times New Roman').replace(/"/g, '\\"');
        labelMeasureCtx.font = (italic ? 'italic ' : '') + (bold ? '700 ' : '400 ') + '100px "' + family + '"';
        return labelMeasureCtx.measureText(String(text == null ? '' : text)).width * fontMm / 100;
    }

    function computeLabelItems(layout) {
        if (!state.labels.visible || state.labels.style === 'none') return [];
        const assign = computeLabelAssignments(layout);
        const fontMm = clamp(num(state.labels.fontSize, 10), 4, 72) * MM_PER_PT;
        const ox = num(state.labels.offsetX, 0);
        const oy = num(state.labels.offsetY, 0);
        const relX = clamp(num(state.labels.relativeX, 0), 0, 100) / 100;
        const relY = clamp(num(state.labels.relativeY, 0), 0, 100) / 100;
        return assign.active.map(block => {
            const info = assign.map.get(block.id);
            const text = labelTextForIndex(info.letter);
            const itemOffset = labelItemOffset(block.id);
            const textW = Math.max(fontMm * 0.8, measureLabelTextWidth(text, state.labels.fontFamily, fontMm, state.labels.bold, state.labels.italic));
            const pos = state.labels.position || 'topLeft';
            const isRight = pos === 'topRight' || pos === 'bottomRight';
            const isBottom = pos === 'bottomLeft' || pos === 'bottomRight' || pos === 'bottomCenter';
            const centerX = (block.rect.x0 + block.rect.x1) / 2;
            const centerY = (block.rect.y0 + block.rect.y1) / 2;
            let x;
            let yTop;
            if (pos === 'relative') {
                x = block.rect.x0 + (block.rect.x1 - block.rect.x0) * relX;
                yTop = block.rect.y0 + (block.rect.y1 - block.rect.y0) * relY;
            } else if (pos === 'topCenter' || pos === 'bottomCenter') {
                x = centerX + ox - textW / 2;
                yTop = isBottom ? block.rect.y1 - oy - fontMm * 1.02 : block.rect.y0 + oy;
            } else if (pos === 'leftCenter') {
                x = block.rect.x0 + ox;
                yTop = centerY + oy - fontMm * 0.51;
            } else if (pos === 'rightCenter') {
                x = block.rect.x1 - ox - textW;
                yTop = centerY + oy - fontMm * 0.51;
            } else {
                x = isRight ? block.rect.x1 - ox - textW : block.rect.x0 + ox;
                yTop = isBottom ? block.rect.y1 - oy - fontMm * 1.02 : block.rect.y0 + oy;
            }
            x += itemOffset.x;
            yTop += itemOffset.y;
            const bounds = {
                x: x - fontMm * 0.14,
                y: yTop - fontMm * 0.1,
                w: Math.max(fontMm * 0.8, textW + fontMm * 0.28),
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

    function displayFileName(name) {
        const base = String(name || '').split(/[\\/]/).pop() || '';
        return baseName(base);
    }

    function syncSubLabelDefaults(layout) {
        const sl = state.subLabels;
        if (!Array.isArray(sl.texts)) sl.texts = [];
        if (!Array.isArray(sl.customTexts)) sl.customTexts = [];
        if (!Array.isArray(sl.autoTexts)) sl.autoTexts = [];
        if (!Array.isArray(sl.autoImageIds)) sl.autoImageIds = [];
        const assign = computeLabelAssignments(layout);
        assign.active.forEach((block, i) => {
            if (sl.customTexts[i]) return;
            const img = (state.images || []).find(o => o.blockId === block.id);
            const imgId = img ? img.id : '';
            const nextText = img ? displayFileName(img.name) : '';
            const tracked = i < sl.autoImageIds.length;
            if (tracked && sl.autoImageIds[i] === imgId) return;
            sl.texts[i] = nextText;
            sl.autoTexts[i] = nextText;
            sl.autoImageIds[i] = imgId;
        });
    }

    function computeSubLabelItems(layout) {
        const sl = state.subLabels;
        if (!sl || !sl.visible) return [];
        const assign = computeLabelAssignments(layout);
        const fontMm = clamp(num(sl.fontSize, 10), 4, 72) * MM_PER_PT;
        const ox = num(sl.offsetX, 0);
        const oy = num(sl.offsetY, 0);
        const relX = clamp(num(sl.relativeX, 50), 0, 100) / 100;
        const relY = clamp(num(sl.relativeY, 0), 0, 100) / 100;
        const lineH = fontMm * 1.22;
        const align = sl.align === 'left' ? 'left' : (sl.align === 'right' ? 'right' : 'center');
        const items = [];
        assign.active.forEach((block, i) => {
            const raw = String((sl.texts && sl.texts[i]) || '');
            if (!raw.trim()) return;
            const info = assign.map.get(block.id);
            const fullText = raw;
            const lines = fullText.split(/\r?\n/);
            let maxW = fontMm * 0.8;
            lines.forEach(line => {
                maxW = Math.max(maxW, measureLabelTextWidth(line, sl.fontFamily, fontMm, sl.bold, sl.italic));
            });
            const totalH = lines.length * lineH;
            const r = block.rect;
            const centerX = (r.x0 + r.x1) / 2;
            const centerY = (r.y0 + r.y1) / 2;
            const pos = sl.position || 'topCenter';
            let boxX;
            let boxY;
            if (pos === 'relative') {
                const anchorX = r.x0 + (r.x1 - r.x0) * relX + ox;
                const anchorY = r.y0 + (r.y1 - r.y0) * relY + oy;
                boxX = align === 'left' ? anchorX : (align === 'right' ? anchorX - maxW : anchorX - maxW / 2);
                boxY = anchorY;
            } else if (pos === 'topCenter') {
                boxX = centerX + ox - maxW / 2;
                boxY = r.y0 + oy;
            } else if (pos === 'bottomCenter') {
                boxX = centerX + ox - maxW / 2;
                boxY = r.y1 - oy - totalH;
            } else if (pos === 'leftCenter') {
                boxX = r.x0 + ox;
                boxY = centerY + oy - totalH / 2;
            } else if (pos === 'rightCenter') {
                boxX = r.x1 - ox - maxW;
                boxY = centerY + oy - totalH / 2;
            } else if (pos === 'topRight') {
                boxX = r.x1 - ox - maxW;
                boxY = r.y0 + oy;
            } else if (pos === 'bottomLeft') {
                boxX = r.x0 + ox;
                boxY = r.y1 - oy - totalH;
            } else if (pos === 'bottomRight') {
                boxX = r.x1 - ox - maxW;
                boxY = r.y1 - oy - totalH;
            } else {
                boxX = r.x0 + ox;
                boxY = r.y0 + oy;
            }
            const anchorX = align === 'left' ? boxX : (align === 'right' ? boxX + maxW : boxX + maxW / 2);
            const textAnchor = align === 'left' ? 'start' : (align === 'right' ? 'end' : 'middle');
            const bounds = {
                x: boxX - fontMm * 0.14,
                y: boxY - fontMm * 0.1,
                w: maxW + fontMm * 0.28,
                h: totalH + fontMm * 0.16
            };
            items.push({
                blockId: block.id,
                letter: info.letter,
                text: fullText,
                lines: lines,
                anchorX: anchorX,
                boxX: boxX,
                boxY: boxY,
                maxW: maxW,
                totalH: totalH,
                textAnchor: textAnchor,
                fontMm: fontMm,
                lineHeight: lineH,
                bounds: bounds
            });
        });
        return items;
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
        const stretchX = clamp(num(o.stretchX, 1), 0.05, 20);
        const stretchY = clamp(num(o.stretchY, 1), 0.05, 20);
        const fullW = nw * fit * zoom * stretchX;
        const fullH = nh * fit * zoom * stretchY;
        const ax = o.alignH === 'left' ? 0 : (o.alignH === 'right' ? 1 : 0.5);
        const ay = o.alignV === 'top' ? 0 : (o.alignV === 'bottom' ? 1 : 0.5);
        const offX = num(o.boxFx, 0) * region.w;
        const offY = num(o.boxFy, 0) * region.h;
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
            fullX = region.x + (region.w - fullW) * ax + offX;
            fullY = region.y + (region.h - fullH) * ay + offY;
            cropX = fullX + crop.x * fullW;
            cropY = fullY + crop.y * fullH;
        } else {
            cropX = region.x + (region.w - cropW) * ax + offX;
            cropY = region.y + (region.h - cropH) * ay + offY;
            fullX = cropX - crop.x * fullW;
            fullY = cropY - crop.y * fullH;
        }
        return {
            region: region,
            nw: nw,
            nh: nh,
            zoom: zoom,
            stretchX: stretchX,
            stretchY: stretchY,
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

    function applyImageResize(o, d, pt) {
        const layout = currentLayout || computeLayout();
        const start = d.startBox;
        const hnd = d.handle;
        const dx = pt.x - d.startX;
        const dy = pt.y - d.startY;
        let l = start.x;
        let t = start.y;
        let r = start.x + start.w;
        let b = start.y + start.h;
        if (hnd.indexOf('w') !== -1) l += dx;
        if (hnd.indexOf('e') !== -1) r += dx;
        if (hnd.indexOf('n') !== -1) t += dy;
        if (hnd.indexOf('s') !== -1) b += dy;
        const minSize = Math.max(0.5, Math.min(3, Math.min(start.w, start.h) * 0.12));
        if (r - l < minSize) {
            if (hnd.indexOf('w') !== -1) l = r - minSize;
            else r = l + minSize;
        }
        if (b - t < minSize) {
            if (hnd.indexOf('n') !== -1) t = b - minSize;
            else b = t + minSize;
        }
        if (hnd.length === 2) {
            const ratio = start.w / Math.max(0.001, start.h);
            let nw = r - l;
            let nh = b - t;
            if (nw / Math.max(0.001, nh) > ratio) nh = nw / ratio;
            else nw = nh * ratio;
            if (hnd.indexOf('w') !== -1) l = r - nw;
            else r = l + nw;
            if (hnd.indexOf('n') !== -1) t = b - nh;
            else b = t + nh;
        }
        const targetW = Math.max(0.1, r - l);
        const targetH = Math.max(0.1, b - t);
        const sx = clamp(num(d.startStretchX, 1), 0.05, 20);
        const sy = clamp(num(d.startStretchY, 1), 0.05, 20);
        if (hnd.length === 2) {
            o.zoom = clamp(d.startZoom * (targetW / Math.max(0.001, start.w)), 0.1, 5);
            o.stretchX = sx;
            o.stretchY = sy;
        } else if (hnd === 'e' || hnd === 'w') {
            o.zoom = d.startZoom;
            o.stretchX = clamp(sx * (targetW / Math.max(0.001, start.w)), 0.05, 20);
            o.stretchY = sy;
        } else {
            o.zoom = d.startZoom;
            o.stretchX = sx;
            o.stretchY = clamp(sy * (targetH / Math.max(0.001, start.h)), 0.05, 20);
        }
        const anchorX = hnd.indexOf('w') !== -1 ? start.x + start.w : start.x;
        const anchorY = hnd.indexOf('n') !== -1 ? start.y + start.h : start.y;
        const fracX = hnd.indexOf('w') !== -1 ? 1 : 0;
        const fracY = hnd.indexOf('n') !== -1 ? 1 : 0;
        o.boxFx = 0;
        o.boxFy = 0;
        const geo = computeImageGeometry(o, layout, false);
        const wantLeft = anchorX - fracX * geo.cropW;
        const wantTop = anchorY - fracY * geo.cropH;
        o.boxFx = round((wantLeft - geo.cropX) / Math.max(0.001, geo.region.w), 4);
        o.boxFy = round((wantTop - geo.cropY) / Math.max(0.001, geo.region.h), 4);
        resizeOffsetId = o.id;
    }

    function settleResizeOffset(save) {
        if (!resizeOffsetId) return false;
        const o = state.images.find(x => x.id === resizeOffsetId);
        resizeOffsetId = null;
        let changed = false;
        if (o && (Math.abs(num(o.boxFx, 0)) > 0.0001 || Math.abs(num(o.boxFy, 0)) > 0.0001)) {
            o.boxFx = 0;
            o.boxFy = 0;
            changed = true;
        }
        if (changed && save) commit();
        return changed;
    }

    function sortImagesByLayoutOrder() {
        const layout = currentLayout || computeLayout();
        state.images.sort((a, b) => {
            const ra = computeImageRegion(a, layout);
            const rb = computeImageRegion(b, layout);
            const ay = Math.round((ra.y + (a.free ? num(a.freeDy, 0) : 0)) * 10) / 10;
            const by = Math.round((rb.y + (b.free ? num(b.freeDy, 0) : 0)) * 10) / 10;
            const ax = Math.round((ra.x + (a.free ? num(a.freeDx, 0) : 0)) * 10) / 10;
            const bx = Math.round((rb.x + (b.free ? num(b.freeDx, 0) : 0)) * 10) / 10;
            return ay - by || ax - bx || a.id.localeCompare(b.id);
        });
    }

    function snapFreeImagePosition(o, layout, freeDx, freeDy) {
        const savedDx = num(o.freeDx, 0);
        const savedDy = num(o.freeDy, 0);
        o.freeDx = 0;
        o.freeDy = 0;
        const geo = computeImageGeometry(o, layout, false);
        o.freeDx = savedDx;
        o.freeDy = savedDy;
        const x = geo.cropX + freeDx;
        const y = geo.cropY + freeDy;
        const w = geo.cropW;
        const h = geo.cropH;
        const xTargets = [0, num(state.doc.width, 180) / 2, num(state.doc.width, 180)];
        const yTargets = [0, num(state.doc.height, 120) / 2, num(state.doc.height, 120)];
        layout.blocks.forEach(block => {
            const r = block.rect;
            xTargets.push(r.x0, r.x1, (r.x0 + r.x1) / 2);
            yTargets.push(r.y0, r.y1, (r.y0 + r.y1) / 2);
        });
        const threshold = 6 / Math.max(0.1, view.scale);
        let xDiff = null;
        let xGuide = null;
        let xBest = threshold + 0.001;
        [x, x + w / 2, x + w].forEach(edge => {
            xTargets.forEach(target => {
                const diff = target - edge;
                if (Math.abs(diff) < xBest) {
                    xBest = Math.abs(diff);
                    xDiff = diff;
                    xGuide = target;
                }
            });
        });
        let yDiff = null;
        let yGuide = null;
        let yBest = threshold + 0.001;
        [y, y + h / 2, y + h].forEach(edge => {
            yTargets.forEach(target => {
                const diff = target - edge;
                if (Math.abs(diff) < yBest) {
                    yBest = Math.abs(diff);
                    yDiff = diff;
                    yGuide = target;
                }
            });
        });
        return {
            dx: freeDx + (xDiff === null ? 0 : xDiff),
            dy: freeDy + (yDiff === null ? 0 : yDiff),
            guides: { x: xGuide, y: yGuide }
        };
    }

    function exportImageHref(href) {
        const s = String(href || '');
        const comma = s.indexOf(',');
        if (comma < 0) return s;
        const prefix = s.slice(0, comma);
        if (!/^data:image\/svg\+xml/i.test(prefix) || /;base64/i.test(prefix)) return s;
        try {
            const text = decodeURIComponent(s.slice(comma + 1));
            const bytes = new TextEncoder().encode(text);
            let bin = '';
            const chunk = 0x8000;
            for (let i = 0; i < bytes.length; i += chunk) {
                bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
            }
            return 'data:image/svg+xml;base64,' + btoa(bin);
        } catch (err) {
            return s;
        }
    }

    function decodeSvgDataHref(href) {
        const s = String(href || '');
        const comma = s.indexOf(',');
        if (comma < 0) return '';
        const prefix = s.slice(0, comma);
        if (!/^data:image\/svg\+xml/i.test(prefix)) return '';
        const payload = s.slice(comma + 1);
        if (/;base64/i.test(prefix)) {
            try {
                const bin = atob(payload);
                const bytes = new Uint8Array(bin.length);
                for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
                return new TextDecoder().decode(bytes);
            } catch (err) {
                return '';
            }
        }
        try {
            return decodeURIComponent(payload);
        } catch (err) {
            return '';
        }
    }

    function inlineSvgMarkupFromText(svgText, o, x, y, w, h) {
        try {
            const doc = new DOMParser().parseFromString(svgText, 'image/svg+xml');
            const root = doc.documentElement;
            if (!root || doc.querySelector('parsererror') || root.localName !== 'svg') return '';
            const clone = root.cloneNode(true);
            clone.removeAttribute('id');
            const rawStyle = clone.getAttribute('style') || '';
            const cleanedStyle = rawStyle.replace(/(^|;)\s*(width|height)\s*:[^;]*/gi, '').replace(/^;+|;+$/g, '').trim();
            if (cleanedStyle) clone.setAttribute('style', cleanedStyle);
            else clone.removeAttribute('style');
            let vb = clone.getAttribute('viewBox');
            if (!vb) {
                const sw = parseFloat(clone.getAttribute('width')) || Math.max(1, num(o.nw, 300));
                const sh = parseFloat(clone.getAttribute('height')) || Math.max(1, num(o.nh, 200));
                vb = '0 0 ' + fmt(sw, 4) + ' ' + fmt(sh, 4);
            }
            const safeId = String(o.id || 'img').replace(/[^a-zA-Z0-9_-]/g, '');
            const prefix = 'fc-svg-' + safeId + '-';
            const all = [clone].concat(Array.from(clone.querySelectorAll('*')));
            const idMap = new Map();
            const seenIds = new Set();
            all.forEach(el => {
                const id = el.getAttribute('id');
                if (!id) return;
                if (!idMap.has(id)) idMap.set(id, prefix + id);
                if (seenIds.has(id)) {
                    el.removeAttribute('id');
                    return;
                }
                seenIds.add(id);
                el.setAttribute('id', idMap.get(id));
            });
            const rewriteUrl = val => {
                if (!idMap.size) return val;
                return val.replace(/url\(\s*(['"]?)#([^)'"]+)\1\s*\)/g, (m, q, id) => idMap.has(id) ? 'url(#' + idMap.get(id) + ')' : m);
            };
            all.forEach(el => {
                const attrs = Array.from(el.attributes);
                attrs.forEach(attr => {
                    const name = attr.name;
                    const local = attr.localName;
                    if (name.indexOf('xmlns') === 0 || local === 'id') return;
                    let val = attr.value;
                    if (local === 'href') {
                        if (val.charAt(0) === '#') {
                            const id = val.slice(1);
                            val = '#' + (idMap.get(id) || id);
                        } else if (/^data:image\/svg\+xml/i.test(val)) {
                            val = exportImageHref(val);
                        }
                        el.removeAttribute(attr.name);
                        el.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', val);
                        return;
                    }
                    const next = rewriteUrl(val);
                    if (next !== val) el.setAttribute(name, next);
                });
                if (el.localName === 'style' && el.textContent && idMap.size) {
                    let css = el.textContent;
                    css = css.replace(/url\(\s*(['"]?)#([^)'"]+)\1\s*\)/g, (m, q, id) => idMap.has(id) ? 'url(#' + idMap.get(id) + ')' : m);
                    css = css.replace(/#([A-Za-z_][\w:-]*)/g, (m, id) => idMap.has(id) ? '#' + idMap.get(id) : m);
                    el.textContent = css;
                }
            });
            clone.setAttribute('x', fmt(x));
            clone.setAttribute('y', fmt(y));
            clone.setAttribute('width', fmt(w));
            clone.setAttribute('height', fmt(h));
            clone.setAttribute('viewBox', vb);
            clone.setAttribute('preserveAspectRatio', 'none');
            clone.setAttribute('overflow', 'hidden');
            return new XMLSerializer().serializeToString(clone);
        } catch (err) {
            return '';
        }
    }

    function imageSvgMarkup(o, x, y, w, h, forExport) {
        const nw = Math.max(1, num(o.nw, 300));
        const nh = Math.max(1, num(o.nh, 200));
        if (forExport) {
            const isSvgHref = /^data:image\/svg\+xml/i.test(String(o.href || ''));
            if (isSvgHref) {
                const svgText = decodeSvgDataHref(o.href);
                if (svgText) {
                    const inline = inlineSvgMarkupFromText(svgText, o, x, y, w, h);
                    if (inline) return inline;
                }
            }
            const href = escAttr(exportImageHref(o.href));
            return '<image x="' + fmt(x) + '" y="' + fmt(y) + '" width="' + fmt(w) + '" height="' + fmt(h) +
                '" preserveAspectRatio="none" xlink:href="' + href + '"/>';
        }
        return '<image href="' + escAttr(o.href) + '" x="' + fmt(x) + '" y="' + fmt(y) + '" width="' + fmt(w) + '" height="' + fmt(h) +
            '" preserveAspectRatio="none" style="pointer-events:none"/>';
    }

    function imageBorderMarkup(o, geo) {
        const sw = clamp(num(o.borderWidth, 0), 0, 20);
        if (!(sw > 0.0001)) return '';
        const color = /^#[0-9a-f]{6}$/i.test(o.borderColor || '') ? o.borderColor : '#4d86c6';
        const dash = o.borderDash || 'solid';
        let dashAttr = '';
        let cap = '';
        if (dash === 'dashed') dashAttr = ' stroke-dasharray="' + fmt(sw * 3, 3) + ' ' + fmt(sw * 2, 3) + '"';
        else if (dash === 'dotted') {
            dashAttr = ' stroke-dasharray="0.001 ' + fmt(Math.max(0.18, sw * 2.4), 3) + '"';
            cap = ' stroke-linecap="round"';
        }
        return '<rect class="fc-image-border" x="' + fmt(geo.cropX) + '" y="' + fmt(geo.cropY) +
            '" width="' + fmt(Math.max(0.01, geo.cropW)) + '" height="' + fmt(Math.max(0.01, geo.cropH)) +
            '" fill="none" stroke="' + escAttr(color) + '" stroke-width="' + fmt(sw, 3) + '"' + dashAttr + cap +
            ' pointer-events="none"/>';
    }

    let textMeasureCtx = null;
    function measureTextWidth(text, o) {
        if (!textMeasureCtx) textMeasureCtx = document.createElement('canvas').getContext('2d');
        const px = 100;
        textMeasureCtx.font = (o.italic ? 'italic ' : '') + (o.bold ? '700 ' : '400 ') + px + 'px ' + (o.fontFamily || DEFAULT_TEXT_FONT);
        const lines = String(text == null ? '' : text).split('\n');
        let max = 0;
        lines.forEach(line => {
            max = Math.max(max, textMeasureCtx.measureText(line || ' ').width);
        });
        const fontMm = clamp(num(o.fontSize, 12), 1, 300) * MM_PER_PT;
        return { w: max * fontMm / px, fontMm: fontMm, lines: Math.max(1, lines.length) };
    }

    function textBounds(o) {
        const m = measureTextWidth(o.text, o);
        const w = Math.max(m.w, m.fontMm * 0.35);
        const lineH = m.fontMm * clamp(num(o.lineHeight, 1.25), 0.5, 5);
        const h = m.fontMm * 1.07 + Math.max(0, m.lines - 1) * lineH;
        const align = o.align === 'center' || o.align === 'right' ? o.align : 'left';
        const left = align === 'center' ? o.x - w / 2 : (align === 'right' ? o.x - w : o.x);
        return {
            x: left,
            y: o.y - m.fontMm * 0.82,
            w: w,
            h: Math.max(h, m.fontMm),
            fontMm: m.fontMm,
            lineH: lineH,
            align: align
        };
    }

    function textSvgMarkup(o) {
        const content = String(o.text == null ? '' : o.text);
        const lines = content.split('\n');
        const b = textBounds(o);
        const anchor = b.align === 'center' ? 'middle' : (b.align === 'right' ? 'end' : 'start');
        const attrs = ' font-family="' + escAttr(o.fontFamily || DEFAULT_TEXT_FONT) + '" font-size="' + fmt(b.fontMm, 4) +
            '" font-weight="' + (o.bold ? '700' : '400') + '" font-style="' + (o.italic ? 'italic' : 'normal') +
            '" fill="' + escAttr(o.color || '#000000') + '" text-anchor="' + anchor + '"';
        let inner;
        if (lines.length <= 1) {
            inner = esc(lines[0] || '');
        } else {
            inner = lines.map((line, i) => '<tspan x="' + fmt(o.x) + '"' + (i ? ' dy="' + fmt(b.lineH, 4) + '"' : '') +
                '>' + esc(line || ' ') + '</tspan>').join('');
        }
        return '<text class="fc-text" x="' + fmt(o.x) + '" y="' + fmt(o.y) + '"' + attrs + ' xml:space="preserve">' + inner + '</text>';
    }

    function renderTexts() {
        const parts = [];
        (state.texts || []).forEach(o => {
            if (!o.visible || inlineTextId === o.id) return;
            const b = textBounds(o);
            parts.push('<g class="fc-text-object" data-text-id="' + escAttr(o.id) + '">' + textSvgMarkup(o) +
                '<rect class="fc-text-hit" data-text-id="' + escAttr(o.id) + '" x="' + fmt(b.x) + '" y="' + fmt(b.y) +
                '" width="' + fmt(Math.max(0.1, b.w)) + '" height="' + fmt(Math.max(0.1, b.h)) + '"/></g>');
        });
        return parts.join('');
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
            const cropClipId = 'fc_clip_crop_' + idx;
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
                parts.push(imageBorderMarkup(o, geo));
                parts.push('<rect class="fc-image-hit" data-image-id="' + escAttr(o.id) + '" x="' + fmt(geo.cropX) + '" y="' + fmt(geo.cropY) +
                    '" width="' + fmt(Math.max(0.1, geo.cropW)) + '" height="' + fmt(Math.max(0.1, geo.cropH)) + '" style="cursor:default"/>');
                parts.push('</g>');
            } else if (o.free) {
                parts.push('<g clip-path="url(#' + cropClipId + ')">' +
                    imageSvgMarkup(o, geo.fullX, geo.fullY, geo.fullW, geo.fullH, false) +
                    '</g>');
                parts.push(imageBorderMarkup(o, geo));
                parts.push('<rect class="fc-image-hit" data-image-id="' + escAttr(o.id) + '" x="' + fmt(geo.cropX) + '" y="' + fmt(geo.cropY) +
                    '" width="' + fmt(Math.max(0.1, geo.cropW)) + '" height="' + fmt(Math.max(0.1, geo.cropH)) + '" style="cursor:move"/>');
            } else {
                parts.push('<g clip-path="url(#' + cropClipId + ')">' +
                    imageSvgMarkup(o, geo.fullX, geo.fullY, geo.fullW, geo.fullH, false) +
                    '</g>');
                parts.push(imageBorderMarkup(o, geo));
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

    function renderSubLabels(layout) {
        const items = computeSubLabelItems(layout);
        const fontFamily = state.subLabels.fontFamily || 'Times New Roman';
        const weight = state.subLabels.bold ? '700' : '400';
        const fontStyle = state.subLabels.italic ? 'italic' : 'normal';
        const fill = state.subLabels.color || '#000000';
        const parts = [];
        items.forEach(item => {
            const spans = item.lines.map((line, i) => {
                const baseline = item.boxY + i * item.lineHeight + item.fontMm * 0.95;
                return '<tspan x="' + fmt(item.anchorX) + '" y="' + fmt(baseline) + '">' + esc(line || ' ') + '</tspan>';
            }).join('');
            parts.push('<text class="fc-label fc-sublabel" xml:space="preserve" text-anchor="' + item.textAnchor + '" font-family="' + escAttr(fontFamily) +
                '" font-size="' + fmt(item.fontMm, 4) + '" font-weight="' + weight + '" font-style="' + fontStyle +
                '" fill="' + escAttr(fill) + '">' + spans + '</text>');
            parts.push('<rect class="fc-label-hit" data-sublabel-hit="1" data-sublabel-id="' + escAttr(item.blockId) + '" x="' + fmt(item.bounds.x) + '" y="' + fmt(item.bounds.y) +
                '" width="' + fmt(item.bounds.w) + '" height="' + fmt(item.bounds.h) + '"/>');
        });
        return parts.join('');
    }

    function renderGrid(layout) {
        const hoverBlock = dropHoverBlockId ? layout.blocks.find(b => b.id === dropHoverBlockId) : null;
        const hoverRect = hoverBlock
            ? '<rect class="fc-cell-highlight" x="' + fmt(hoverBlock.rect.x0) + '" y="' + fmt(hoverBlock.rect.y0) +
                '" width="' + fmt(Math.max(0.001, hoverBlock.rect.x1 - hoverBlock.rect.x0)) + '" height="' + fmt(Math.max(0.001, hoverBlock.rect.y1 - hoverBlock.rect.y0)) + '"/>'
            : '';
        if (!state.grid.visible) return hoverRect;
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
        } else if (hoverRect) {
            parts.push(hoverRect);
        }
        return parts.join('');
    }

    function renderSelection(layout) {
        const u = 1 / view.scale;
        const parts = [];
        if (selection === 'artboard') {
            parts.push('<rect class="fc-artboard-outline" x="0" y="0" width="' + fmt(state.doc.width) + '" height="' + fmt(state.doc.height) + '"/>');
        }
        if (state.grid.visible && drag && (drag.type === 'edge' || drag.type === 'image-free') && drag.guides) {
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
        if (selection === 'subLabels') {
            computeSubLabelItems(layout).forEach(item => {
                const b = item.bounds;
                parts.push('<rect class="fc-label-outline" x="' + fmt(b.x) + '" y="' + fmt(b.y) + '" width="' + fmt(b.w) + '" height="' + fmt(b.h) + '"/>');
            });
        }
        const selText = selectedText();
        if (selText && selText.visible && inlineTextId !== selText.id) {
            const tb = textBounds(selText);
            parts.push('<rect class="fc-text-outline" x="' + fmt(tb.x) + '" y="' + fmt(tb.y) + '" width="' + fmt(Math.max(0.1, tb.w)) + '" height="' + fmt(Math.max(0.1, tb.h)) + '"/>');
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
                if (resizeEditId === o.id) {
                    const hs = Math.max(8 * u, 1.2);
                    const cx = geo.cropX + geo.cropW / 2;
                    const cy = geo.cropY + geo.cropH / 2;
                    const handles = [
                        ['nw', geo.cropX, geo.cropY, 'nwse-resize'],
                        ['ne', geo.cropX + geo.cropW, geo.cropY, 'nesw-resize'],
                        ['se', geo.cropX + geo.cropW, geo.cropY + geo.cropH, 'nwse-resize'],
                        ['sw', geo.cropX, geo.cropY + geo.cropH, 'nesw-resize']
                    ];
                    handles.forEach(h => {
                        parts.push('<rect class="fc-resize-handle" data-image-resize="' + h[0] + '" x="' + fmt(h[1] - hs / 2) +
                            '" y="' + fmt(h[2] - hs / 2) + '" width="' + fmt(hs) + '" height="' + fmt(hs) +
                            '" style="cursor:' + h[3] + '"/>');
                    });
                }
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
        if (textLayer) textLayer.innerHTML = renderTexts();
        labelLayer.innerHTML = renderLabels(layout);
        if (subLabelLayer) subLabelLayer.innerHTML = renderSubLabels(layout);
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

    function positionShort(pos) {
        const map = {
            topLeft: T.posTopLeft,
            topRight: T.posTopRight,
            bottomLeft: T.posBottomLeft,
            bottomRight: T.posBottomRight,
            topCenter: T.posTopCenter,
            bottomCenter: T.posBottomCenter,
            leftCenter: T.posLeftCenter,
            rightCenter: T.posRightCenter,
            relative: T.posRelative
        };
        return map[pos] || T.posTopLeft;
    }

    function alignShort(align) {
        if (align === 'left') return T.alignLeft;
        if (align === 'right') return T.alignRight;
        return T.alignCenter;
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
        const subLabelsSub = positionShort(state.subLabels.position) + (LANG === 'zh' ? '，' : ', ') + alignShort(state.subLabels.align);
        const subLabelTag = state.subLabels.visible ? T.showLayer : T.hideLayer;
        const subLabelsRow = '<div class="layer-row' + (selection === 'subLabels' ? ' active' : '') + (state.subLabels.visible ? '' : ' hidden') +
            '" data-layer="subLabels" id="layerSubLabelsRow">' +
            '<span class="layer-thumb fc-layer-thumb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M7 9h10M7 12.5h10M7 16h6"/></svg></span>' +
            '<span class="layer-info"><span class="layer-name">' + esc(T.subLabels) + '</span><span class="layer-sub">' +
            esc(subLabelsSub) + '</span></span>' +
            '<button class="layer-vis" type="button" data-eye="subLabels" title="' + esc(state.subLabels.visible ? T.hideLayer : T.showLayer) + '">' + eyeSvg(!state.subLabels.visible) + '</button>' +
            '<span class="layer-tag">' + esc(subLabelTag) + '</span>' +
            '</div>';
        let html = gridRow + labelsRow + subLabelsRow;
        const copySvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>';
        const placeSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M12 16V8M8.5 11.5L12 8l3.5 3.5"/></svg>';
        const trashSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V5h6v2M7 7l1 12h8l1-12M10 11v5M14 11v5"/></svg>';
        const imageFormatLabel = o => {
            if (o.pdfSourceId) return o.isSvg ? 'SVG' : 'PDF';
            if (o.isSvg) return 'SVG';
            const match = String(o.href || '').match(/^data:image\/([a-z0-9+.-]+)/i);
            if (!match) return '';
            const fmt = match[1].toUpperCase();
            return fmt === 'JPEG' ? 'JPG' : fmt;
        };
        const imgThumb = '<span class="layer-thumb fc-layer-thumb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4" width="17" height="16" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="M4 17l4.5-4 3.5 3 2.5-2 5 4"/></svg></span>';
        const pendingList = state.pendingImages || [];
        const removedList = state.removedImages || [];
        const countText = n => LANG === 'zh' ? '（' + n + '）' : ' (' + n + ')';
        const groupHeader = (key, label, collapsed, count, toggle) => {
            const svgCaret = '<span class="fc-layer-caret"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4.5l3 3 3-3"/></svg></span>';
            return '<div class="fc-layer-group' + (toggle ? ' fc-layer-toggle' : '') + (collapsed ? ' collapsed' : '') + '"' +
                (toggle ? ' data-toggle-group="' + key + '" title="' + escAttr(T.pendingToggleTitle) + '"' : '') + '>' +
                (toggle ? svgCaret : '') +
                '<span class="fc-layer-group-name">' + esc(label) + esc(countText(count)) + '</span></div>';
        };
        const offBoardRow = (o, layer, group) => {
            const fmt = imageFormatLabel(o);
            const imageSub = T.pendingBadge + (LANG === 'zh' ? '，' : ', ') + Math.round(num(o.zoom, DEFAULT_IMAGE_ZOOM) * 100) + '%' + (fmt ? (LANG === 'zh' ? '，' : ', ') + fmt : '');
            const del = group === 'pending'
                ? '<button class="layer-vis" type="button" data-layer-action="place-pending" data-id="' + escAttr(o.id) + '" title="' + esc(T.placeOnBoardButton) + '">' + placeSvg + '</button>'
                : (group === 'removed'
                    ? '<button class="layer-vis fc-layer-vis-danger" type="button" data-layer-action="delete-removed" data-id="' + escAttr(o.id) + '" title="' + esc(T.deletePendingButton) + '">' + trashSvg + '</button>'
                    : '');
            return '<div class="layer-row fc-layer-pending fc-layer-draggable" draggable="true" data-layer="' + layer + '" data-group="' + group + '" data-id="' + escAttr(o.id) + '">' +
                '<span class="fc-list-grip"><svg viewBox="0 0 10 16" fill="currentColor"><circle cx="2.5" cy="3" r="1.15"/><circle cx="7.5" cy="3" r="1.15"/><circle cx="2.5" cy="8" r="1.15"/><circle cx="7.5" cy="8" r="1.15"/><circle cx="2.5" cy="13" r="1.15"/><circle cx="7.5" cy="13" r="1.15"/></svg></span>' +
                imgThumb +
                '<span class="layer-info"><span class="layer-name">' + esc(o.name || T.image) + '</span><span class="layer-sub">' +
                esc(imageSub) + '</span></span>' +
                del +
                '</div>';
        };
        html += groupHeader('onboard', T.onBoardImages, onboardCollapsed, state.images.length, true);
        if (!onboardCollapsed) {
            html += '<div class="fc-layer-pending-body">';
            state.images.forEach(o => {
                const region = computeImageRegion(o, layout);
                const fmt = imageFormatLabel(o);
                const imageSub = (o.free ? T.freeBadge : blockCellText(region.block)) + (LANG === 'zh' ? '，' : ', ') + Math.round(num(o.zoom, DEFAULT_IMAGE_ZOOM) * 100) + '%' + (fmt ? (LANG === 'zh' ? '，' : ', ') + fmt : '');
                html += '<div class="layer-row' + (selection === 'image:' + o.id ? ' active' : '') + (o.visible ? '' : ' hidden') +
                    '" data-layer="image" data-id="' + escAttr(o.id) + '">' +
                    imgThumb +
                    '<span class="layer-info"><span class="layer-name">' + esc(o.name || T.image) + '</span><span class="layer-sub">' +
                    esc(imageSub) + '</span></span>' +
                    '<button class="layer-vis" type="button" data-eye="image" data-id="' + escAttr(o.id) + '" title="' + esc(o.visible ? T.hideLayer : T.showLayer) + '">' + eyeSvg(!o.visible) + '</button>' +
                    '<button class="layer-vis" type="button" data-layer-action="duplicate" data-id="' + escAttr(o.id) + '" title="' + esc(T.duplicateImageButton) + '">' + copySvg + '</button>' +
                    '</div>';
            });
            html += '</div>';
        }
        html += groupHeader('pending', T.pendingImages, pendingCollapsed, pendingList.length, true);
        if (!pendingCollapsed) {
            html += '<div class="fc-layer-pending-body">';
            pendingList.forEach(o => { html += offBoardRow(o, 'pending-image', 'pending'); });
            html += '</div>';
        }
        html += groupHeader('removed', T.removedImages, removedCollapsed, removedList.length, true);
        if (!removedCollapsed) {
            html += '<div class="fc-layer-pending-body">';
            removedList.forEach(o => { html += offBoardRow(o, 'removed-image', 'removed'); });
            html += '</div>';
        }
        (state.texts || []).forEach(o => {
            const preview = String(o.text == null ? '' : o.text).replace(/\s+/g, ' ').trim() || T.textEmpty;
            html += '<div class="layer-row' + (selection === 'text:' + o.id ? ' active' : '') + (o.visible ? '' : ' hidden') +
                '" data-layer="text" data-id="' + escAttr(o.id) + '">' +
                '<span class="layer-thumb fc-layer-thumb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7V4.5h14V7"/><path d="M12 4.5v15"/><path d="M8.5 19.5h7"/></svg></span>' +
                '<span class="layer-info"><span class="layer-name">' + esc(T.text) + '</span><span class="layer-sub">' +
                esc(preview.slice(0, 18)) + '</span></span>' +
                '<button class="layer-vis" type="button" data-eye="text" data-id="' + escAttr(o.id) + '" title="' + esc(o.visible ? T.hideLayer : T.showLayer) + '">' + eyeSvg(!o.visible) + '</button>' +
                '</div>';
        });
        if (!state.images.length && !(state.pendingImages || []).length && !(state.removedImages || []).length && !(state.texts || []).length) {
            html += '<div class="layer-empty">' + esc(T.emptyLayers) + '</div>';
        }
        layerList.innerHTML = html;
        $('layerCount').textContent = String(3 + state.images.length + (state.pendingImages || []).length + (state.removedImages || []).length + (state.texts || []).length);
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

    function populateFontSelect(select, current, fallback) {
        if (!select) return;
        const cur = String(current || fallback || 'Times New Roman').trim();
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

    function populateLabelFontSelect(current) {
        populateFontSelect($('labelFont'), current, state.labels.fontFamily || 'Times New Roman');
    }

    function populateSubLabelFontSelect(current) {
        populateFontSelect($('subLabelFont'), current, state.subLabels.fontFamily || 'Times New Roman');
    }

    function populateTextFontSelect(current) {
        populateFontSelect($('textFontFamily'), current, DEFAULT_TEXT_FONT);
    }

    function updateLocalFontsButton() {
        ['btnLoadLocalFonts', 'btnLoadLocalFontsText', 'btnLoadLocalFontsSubLabel'].forEach(id => {
            const btn = $(id);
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
        });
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
            populateSubLabelFontSelect(state.subLabels.fontFamily);
            populateTextFontSelect(selectedText() ? selectedText().fontFamily : DEFAULT_TEXT_FONT);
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
        ['artboardPanel', 'gridPanel', 'labelsPanel', 'subLabelsPanel', 'imagePanel', 'textPanel', 'emptyPanel'].forEach(id => {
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
        const deleteBtn = $('btnDeleteImage');
        if (deleteBtn) deleteBtn.textContent = T.deleteImageButton;
        const borderColor = /^#[0-9a-f]{6}$/i.test(o.borderColor || '') ? o.borderColor : '#4d86c6';
        const borderWidth = round(clamp(num(o.borderWidth, 0), 0, 20), 2);
        $('imgBorderColor').value = borderColor;
        $('imgBorderColorHex').textContent = borderColor;
        $('imgBorderWidth').value = String(borderWidth);
        $('imgBorderDash').value = o.borderDash === 'dashed' || o.borderDash === 'dotted' ? o.borderDash : 'solid';
        $('btnImgBorderNone').classList.toggle('active', !(borderWidth > 0));
        const borderRow = $('imgBorderColor').closest('.color-row');
        if (borderRow) borderRow.classList.toggle('none-active', !(borderWidth > 0));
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

    function syncTextPanel(o) {
        if (!o) return;
        const contentEl = $('textContent');
        if (document.activeElement !== contentEl) contentEl.value = o.text == null ? '' : String(o.text);
        populateTextFontSelect(o.fontFamily || DEFAULT_TEXT_FONT);
        $('textFontFamily').value = o.fontFamily || DEFAULT_TEXT_FONT;
        if (document.activeElement !== $('textFontSize')) {
            $('textFontSize').value = String(round(clamp(num(o.fontSize, 12), 1, 300), 2));
        }
        const color = /^#[0-9a-f]{6}$/i.test(o.color || '') ? o.color : '#000000';
        $('textColor').value = color;
        $('textColorHex').textContent = color;
        $('btnTextBold').classList.toggle('active', !!o.bold);
        $('btnTextBold').setAttribute('aria-pressed', o.bold ? 'true' : 'false');
        $('btnTextItalic').classList.toggle('active', !!o.italic);
        $('btnTextItalic').setAttribute('aria-pressed', o.italic ? 'true' : 'false');
        const align = o.align === 'center' || o.align === 'right' ? o.align : 'left';
        document.querySelectorAll('#textAlign button').forEach(b => {
            b.classList.toggle('active', b.dataset.textAlign === align);
        });
        updateLocalFontsButton();
    }

    function syncSubLabelsPanel() {
        const sl = state.subLabels;
        document.querySelectorAll('#subLabelVisible button').forEach(b => {
            b.classList.toggle('active', (b.dataset.sublabelVisible === 'show') === !!sl.visible);
        });
        $('subLabelPosition').value = isLabelPosition(sl.position) ? sl.position : 'topCenter';
        populateSubLabelFontSelect(sl.fontFamily);
        $('subLabelFont').value = sl.fontFamily || 'Times New Roman';
        if (document.activeElement !== $('subLabelFontSize')) {
            $('subLabelFontSize').value = String(round(clamp(num(sl.fontSize, 10), 4, 72), 2));
        }
        const color = /^#[0-9a-f]{6}$/i.test(sl.color || '') ? sl.color : '#000000';
        $('subLabelColor').value = color;
        $('subLabelColorHex').textContent = color;
        const offsetsLocked = isCenteredLabelPosition(sl.position);
        if (document.activeElement !== $('subLabelOffsetX')) $('subLabelOffsetX').value = String(round(num(sl.offsetX, 0), 2));
        if (document.activeElement !== $('subLabelOffsetY')) $('subLabelOffsetY').value = String(round(num(sl.offsetY, 0), 2));
        $('subLabelOffsetX').disabled = offsetsLocked;
        $('subLabelOffsetY').disabled = offsetsLocked;
        $('btnSubLabelBold').classList.toggle('active', !!sl.bold);
        $('btnSubLabelBold').setAttribute('aria-pressed', sl.bold ? 'true' : 'false');
        $('btnSubLabelItalic').classList.toggle('active', !!sl.italic);
        $('btnSubLabelItalic').setAttribute('aria-pressed', sl.italic ? 'true' : 'false');
        const align = sl.align === 'left' || sl.align === 'right' ? sl.align : 'center';
        document.querySelectorAll('#subLabelAlign button').forEach(b => {
            b.classList.toggle('active', b.dataset.sublabelAlign === align);
        });
        updateLocalFontsButton();
        renderSubLabelEntries();
    }

    function renderSubLabelEntries() {
        const box = $('subLabelEntries');
        if (!box) return;
        const layout = currentLayout || computeLayout();
        const assign = computeLabelAssignments(layout);
        let html = '';
        assign.active.forEach((block, i) => {
            const info = assign.map.get(block.id);
            const value = String((state.subLabels.texts && state.subLabels.texts[i]) || '');
            html += '<div class="fc-sublabel-entry"><div class="fc-sublabel-letter">' + esc(info.letter) + '</div>' +
                '<textarea rows="2" data-sublabel-index="' + i + '" placeholder="' + escAttr(T.subLabelPlaceholder) + '">' + esc(value) + '</textarea></div>';
        });
        box.innerHTML = html;
    }

    function fcThumbIcon(kind) {
        if (kind === 'artboard') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 15l4.5-4.5 3.5 3.5 2.5-2.5L20 16"/></svg>';
        if (kind === 'grid') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M3.5 12h17M12 4v16"/></svg>';
        if (kind === 'labels') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 7.5v9M19.5 7.5v9"/><path d="M8.2 16.2l3.8-8.4 3.8 8.4M9.6 13.2h4.8"/></svg>';
        if (kind === 'subLabels') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4" width="17" height="16" rx="2"/><path d="M7 9h10M7 12.5h10M7 16h6"/></svg>';
        if (kind === 'text') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7V4.5h14V7"/><path d="M12 4.5v15"/><path d="M8.5 19.5h7"/></svg>';
        if (kind === 'image') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4" width="17" height="16" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="M4 17l4.5-4 3.5 3 2.5-2 5 4"/></svg>';
        return '';
    }

    function refreshInspectorHeader() {
        const titleEl = $('inspectorTitle');
        const subEl = $('inspectorSub');
        const markEl = $('inspectorMark');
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
        } else if (selection === 'subLabels') {
            titleEl.textContent = T.subLabels;
            subEl.textContent = positionShort(state.subLabels.position) + (LANG === 'zh' ? '，' : ', ') + alignShort(state.subLabels.align) +
                (LANG === 'zh' ? '，' : ', ') + (state.subLabels.visible ? T.showLayer : T.hideLayer);
        } else if (selectedText()) {
            const t = selectedText();
            const preview = String(t.text == null ? '' : t.text).replace(/\s+/g, ' ').trim();
            titleEl.textContent = T.text;
            subEl.textContent = preview ? preview.slice(0, 24) : T.textEmpty;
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
        if (markEl) {
            let kind = '';
            if (selection === 'artboard') kind = 'artboard';
            else if (selection === 'grid') kind = 'grid';
            else if (selection === 'labels') kind = 'labels';
            else if (selection === 'subLabels') kind = 'subLabels';
            else if (selectedText()) kind = 'text';
            else if (selectedImage()) kind = 'image';
            markEl.innerHTML = kind ? fcThumbIcon(kind) : '';
            markEl.classList.toggle('fc-insp-mark', !!kind);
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
            updateJournalGuideButton();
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
            $('labelPosition').value = l.position || 'topLeft';
            populateLabelFontSelect(l.fontFamily);
            $('labelFontSize').value = String(l.fontSize);
            $('labelColor').value = /^#[0-9a-f]{6}$/i.test(l.color || '') ? l.color : '#000000';
            $('labelColorHex').textContent = l.color || '#000000';
            if ($('labelOffsetXLabel')) $('labelOffsetXLabel').textContent = T.labelOffsetX;
            if ($('labelOffsetYLabel')) $('labelOffsetYLabel').textContent = T.labelOffsetY;
            $('labelOffsetX').value = String(round(l.offsetX, 2));
            $('labelOffsetY').value = String(round(l.offsetY, 2));
            const offsetsLocked = isCenteredLabelPosition(l.position);
            $('labelOffsetX').disabled = offsetsLocked;
            $('labelOffsetY').disabled = offsetsLocked;
            $('labelOffsetX').min = '';
            $('labelOffsetX').max = '';
            $('labelOffsetY').min = '';
            $('labelOffsetY').max = '';
            $('btnLabelBold').classList.toggle('active', !!l.bold);
            $('btnLabelBold').setAttribute('aria-pressed', l.bold ? 'true' : 'false');
            $('btnLabelItalic').classList.toggle('active', !!l.italic);
            $('btnLabelItalic').setAttribute('aria-pressed', l.italic ? 'true' : 'false');
            updateLocalFontsButton();
        } else if (selection === 'subLabels') {
            showPanel('subLabelsPanel');
            syncSubLabelsPanel();
        } else if (selectedText()) {
            showPanel('textPanel');
            syncTextPanel(selectedText());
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
        syncSubLabelDefaults(currentLayout);
        renderCanvas();
        renderLayers();
        syncInspector();
        syncQuickAlignButton();
        updateHistoryButtons();
    }

    function updateJournalGuideButton() {
        const presetEl = $('journalPreset');
        const guideBtn = $('journalGuideBtn');
        if (!presetEl || !guideBtn) return;
        const opt = presetEl.options[presetEl.selectedIndex];
        const key = opt && opt.value !== 'custom' ? opt.value.split('-')[0] : '';
        const guides = {
            nature: 'https://www.nature.com/nature/for-authors/final-submission',
            science: 'https://www.science.org/content/page/instructions-preparing-initial-manuscript',
            cell: 'https://www.cell.com/information-for-authors/figure-guidelines',
            pnas: 'https://www.pnas.org/pb-assets/authors/digitalart.pdf',
            elsevier: 'https://www.elsevier.com/about/policies-and-standards/author/artwork-and-media-instructions/artwork-sizing',
            wiley: 'https://advanced.onlinelibrary.wiley.com/hub/journal/15214095/author-guidelines?tabActivePane=DataReportingChecklists',
            acs: 'https://pubs.acs.org/page/4Authors/submission/graphics_prep.html',
            ieee: 'https://journals.ieeeauthorcenter.ieee.org/create-your-ieee-journal-article/create-graphics-for-your-article/resolution-and-size/',
            plos: 'https://journals.plos.org/plosone/s/figures/',
            bioinformatics: 'https://academic.oup.com/bioinformatics/pages/author-guidelines',
            springer: 'https://www.springer.com/journal/10877/submission-guidelines',
            rsc: 'https://www.rsc.org/publishing/publish-with-us/publish-a-journal-article/green-chemistry',
            frontiers: 'https://www.frontiersin.org/guidelines/author-guidelines'
        };
        const url = guides[key] || '';
        guideBtn.disabled = !url;
        guideBtn.dataset.url = url;
        guideBtn.title = url ? (LANG === 'zh' ? '打开所选期刊的官方指南' : 'Open the official guide for the selected journal') : (LANG === 'zh' ? '请先选择期刊预设' : 'Select a journal preset first');
    }

    function syncQuickAlignButton() {
        const btn = $('btnQuickAlign');
        if (btn) {
            const on = !!state.grid.quickAlign;
            btn.classList.toggle('active', on);
            btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        }
        const lineBtn = $('btnCollinearLink');
        if (lineBtn) {
            const on = !!state.grid.collinearLink;
            lineBtn.classList.toggle('active', on);
            lineBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
        }
    }

    function toggleCollinearLink(enabled) {
        const on = typeof enabled === 'boolean' ? enabled : !state.grid.collinearLink;
        state.grid.collinearLink = on;
        syncQuickAlignButton();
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
            const hadGaps = num(state.grid.gaps.row, 0) > 0 || num(state.grid.gaps.col, 0) > 0;
            state.grid.gaps.row = 0;
            state.grid.gaps.col = 0;
            if (hadGaps) relayoutBlocksKeepingMerges();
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

    function closeInlineTextEditor() {
        inlineTextId = null;
        inlineTextOriginal = '';
        if (inlineTextEditor) inlineTextEditor.hidden = true;
    }

    function undo() {
        if (historyIndex <= 0) return;
        historyIndex -= 1;
        state = deepCopy(history[historyIndex]);
        if (!Array.isArray(state.pendingImages)) state.pendingImages = [];
        if (!Array.isArray(state.removedImages)) state.removedImages = [];
        individualLabelId = null;
        closeInlineTextEditor();
        exitCropMode();
        closeImagePopover();
        closeMergeMenu();
        ensureGrid();
        if (selectedImage()) {
        } else if (selection && selection.indexOf('image:') === 0) {
            selection = 'grid';
        }
        if (selection && selection.indexOf('text:') === 0 && !selectedText()) selection = 'grid';
        normalizeImagePlacements();
        renderAll();
        toast(T.toastUndo);
    }

    function redo() {
        if (historyIndex >= history.length - 1) return;
        historyIndex += 1;
        state = deepCopy(history[historyIndex]);
        if (!Array.isArray(state.pendingImages)) state.pendingImages = [];
        if (!Array.isArray(state.removedImages)) state.removedImages = [];
        individualLabelId = null;
        closeInlineTextEditor();
        exitCropMode();
        closeImagePopover();
        closeMergeMenu();
        ensureGrid();
        if (selection && selection.indexOf('image:') === 0 && !selectedImage()) selection = 'grid';
        if (selection && selection.indexOf('text:') === 0 && !selectedText()) selection = 'grid';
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
        const blockId = blockInfo.noFree ? null : blockInfo.blockId;
        if (blockId && Array.isArray(state.grid.blocks)) {
            const targetBlock = state.grid.blocks.find(b => b.id === blockId);
            if (targetBlock) targetBlock.filler = false;
        }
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
            blockId: blockId,
            zoom: DEFAULT_IMAGE_ZOOM,
            stretchX: 1,
            stretchY: 1,
            boxFx: 0,
            boxFy: 0,
            free: false,
            freeDx: 0,
            freeDy: 0,
            alignH: 'center',
            alignV: 'middle',
            crop: { x: 0, y: 0, w: 1, h: 1 },
            borderColor: '#4d86c6',
            borderWidth: 0,
            borderDash: 'solid',
            visible: true
        };
    }

    function storeImageRecord(o) {
        if (!Array.isArray(state.pendingImages)) state.pendingImages = [];
        if (o.blockId) state.images.push(o);
        else state.pendingImages.push(o);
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
            storeImageRecord(o);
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
                    storeImageRecord(o);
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
                    storeImageRecord(o);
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
        const placed = [];
        const pending = [];
        for (let i = 0; i < list.length; i += 1) {
            const made = await addImageFromFile(list[i]);
            if (!made) continue;
            if (made.blockId) placed.push(made);
            else pending.push(made);
        }
        const total = placed.length + pending.length;
        if (!total) {
            toast(T.toastImportNone);
            return;
        }
        if (placed.length) normalizeImagePlacements(placed[placed.length - 1].id);
        selection = placed.length ? 'image:' + placed[placed.length - 1].id : 'grid';
        commit();
        renderAll();
        if (pending.length) {
            if (placed.length) toast(T.toastImportedPending.replace('{n}', String(total)).replace('{p}', String(placed.length)).replace('{q}', String(pending.length)));
            else toast(T.toastImportedPendingAll.replace('{n}', String(pending.length)));
        } else {
            toast(T.toastImported.replace('{n}', String(total)));
        }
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
        closeImagePopover();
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
            const cropClipId = 'exp_clip_crop_' + idx;
            defs.push('<clipPath id="' + cropClipId + '"><rect x="' + fmt(geo.cropX) + '" y="' + fmt(geo.cropY) +
                '" width="' + fmt(geo.cropW) + '" height="' + fmt(geo.cropH) + '"/></clipPath>');
            body.push('<g clip-path="url(#' + cropClipId + ')">' +
                imageSvgMarkup(o, geo.fullX, geo.fullY, geo.fullW, geo.fullH, true) + '</g>');
            const border = imageBorderMarkup(o, geo);
            if (border) body.push(border);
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
        const subLabelItems = computeSubLabelItems(layout);
        const subFontFamily = state.subLabels.fontFamily || 'Times New Roman';
        const subWeight = state.subLabels.bold ? '700' : '400';
        const subFontStyle = state.subLabels.italic ? 'italic' : 'normal';
        const subFill = state.subLabels.color || '#000000';
        subLabelItems.forEach(item => {
            const spans = item.lines.map((line, i) => {
                const baseline = item.boxY + i * item.lineHeight + item.fontMm * 0.95;
                return '<tspan x="' + fmt(item.anchorX) + '" y="' + fmt(baseline) + '">' + esc(line || ' ') + '</tspan>';
            }).join('');
            body.push('<text xml:space="preserve" text-anchor="' + item.textAnchor + '" font-family="' + escAttr(subFontFamily) +
                '" font-size="' + fmt(item.fontMm, 4) + '" font-weight="' + subWeight + '" font-style="' + subFontStyle +
                '" fill="' + escAttr(subFill) + '">' + spans + '</text>');
        });
        (state.texts || []).forEach(o => {
            if (!o.visible) return;
            body.push(textSvgMarkup(o));
        });
        return '<?xml version="1.0" encoding="UTF-8"?>\n' +
            '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" width="' + fmtMm(doc.width) + 'mm" height="' + fmtMm(doc.height) +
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

    function formatSvgCodeForDisplay(svg) {
        try {
            const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
            if (!doc.documentElement || doc.querySelector('parsererror')) return svg;
            const walk = (node, depth) => {
                const pad = '  '.repeat(depth);
                const tag = node.nodeName;
                const attrs = Array.from(node.attributes).map(a => ' ' + a.name + '="' + escAttr(a.value) + '"').join('');
                const children = Array.from(node.childNodes);
                if (!children.length) return pad + '<' + tag + attrs + '/>';
                const hasElement = children.some(c => c.nodeType === 1);
                if (!hasElement) {
                    const text = children.map(c => c.nodeValue || '').join('');
                    return pad + '<' + tag + attrs + '>' + esc(text) + '</' + tag + '>';
                }
                const lines = [pad + '<' + tag + attrs + '>'];
                children.forEach(c => {
                    if (c.nodeType === 1) lines.push(walk(c, depth + 1));
                    else if (c.nodeType === 3 && c.nodeValue.trim()) lines.push('  '.repeat(depth + 1) + esc(c.nodeValue.trim()));
                });
                lines.push(pad + '</' + tag + '>');
                return lines.join('\n');
            };
            return walk(doc.documentElement, 0);
        } catch (err) {
            return svg;
        }
    }

    function updateSvgCodeStatus() {
        const codeText = $('svgCodeText');
        const status = $('svgCodeStatus');
        if (!codeText || !status) return;
        const n = codeText.value.split('\n').length;
        status.textContent = n + ' ' + (n === 1 ? T.codeLine : T.codeLines);
    }

    function openSvgCodeModal() {
        const modal = $('svgCodeModal');
        const codeText = $('svgCodeText');
        if (!modal || !codeText) return;
        const help = $('helpModal');
        const usage = $('usageModal');
        const donate = $('donateModal');
        if (help) help.hidden = true;
        if (usage) usage.hidden = true;
        if (donate) donate.hidden = true;
        codeText.value = formatSvgCodeForDisplay(buildExportSvg());
        updateSvgCodeStatus();
        modal.hidden = false;
        document.body.classList.add('code-modal-open');
        setTimeout(() => {
            try {
                codeText.focus();
                codeText.setSelectionRange(0, 0);
                codeText.scrollTop = 0;
                codeText.scrollLeft = 0;
            } catch (err) {}
        }, 0);
    }

    function closeSvgCodeModal() {
        const modal = $('svgCodeModal');
        if (!modal) return;
        modal.hidden = true;
        const help = $('helpModal');
        const usage = $('usageModal');
        const donate = $('donateModal');
        if ((!help || help.hidden) && (!usage || usage.hidden) && (!donate || donate.hidden)) document.body.classList.remove('code-modal-open');
    }

    function copySvgCodeText() {
        const codeText = $('svgCodeText');
        if (!codeText) return;
        const text = codeText.value;
        const fallback = () => {
            try {
                codeText.focus();
                codeText.select();
                const ok = document.execCommand('copy');
                toast(ok ? T.toastCodeCopied : T.toastCodeCopyFail);
            } catch (err) {
                toast(T.toastCodeCopyFail);
            }
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => toast(T.toastCodeCopied)).catch(fallback);
        } else {
            fallback();
        }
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

    function syncToolPalette() {
        const selectBtn = $('btnSelectTool');
        if (!selectBtn) return;
        const on = !cropMode && !panTool && !textTool;
        selectBtn.classList.toggle('active', on);
        selectBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
        const textBtn = $('btnText');
        if (textBtn) {
            textBtn.classList.toggle('active', textTool);
            textBtn.setAttribute('aria-pressed', textTool ? 'true' : 'false');
        }
        svg.classList.toggle('tool-text', textTool);
    }

    function setTextTool(on) {
        const next = !!on;
        if (next && panTool) setPanTool(false);
        if (next && cropMode) toggleCropMode(false);
        textTool = next;
        syncToolPalette();
    }

    function setCropButtonState() {
        const btn = $('btnCrop');
        if (!btn) return;
        btn.classList.toggle('active', cropMode);
        btn.setAttribute('aria-pressed', cropMode ? 'true' : 'false');
    }

    function exitCropMode() {
        cropMode = false;
        cropEditAnchor = null;
        setCropButtonState();
        syncToolPalette();
    }

    function toggleCropMode(force) {
        const prevMode = cropMode;
        const nextMode = typeof force === 'boolean' ? force : !cropMode;
        if (nextMode && panTool) setPanTool(false);
        if (nextMode && textTool) textTool = false;
        cropMode = nextMode;
        if (cropMode) {
            resizeEditId = null;
            settleResizeOffset(true);
            const o = selectedImage();
            if (o && (!prevMode || !cropEditAnchor || cropEditAnchor.id !== o.id)) {
                const geo = computeImageGeometry(o, computeLayout(), false);
                cropEditAnchor = { id: o.id, fullX: geo.fullX, fullY: geo.fullY };
            }
        } else {
            cropEditAnchor = null;
        }
        setCropButtonState();
        syncToolPalette();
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

    function setPanTool(on) {
        const next = !!on;
        if (next && cropMode) {
            cropMode = false;
            cropEditAnchor = null;
            setCropButtonState();
        }
        if (next && textTool) textTool = false;
        panTool = next;
        const btn = $('btnPan');
        if (btn) {
            btn.classList.toggle('active', panTool);
            btn.setAttribute('aria-pressed', panTool ? 'true' : 'false');
        }
        svg.classList.toggle('tool-pan', panTool);
        syncToolPalette();
    }

    function activateSelectTool() {
        if (panTool) setPanTool(false);
        if (cropMode) toggleCropMode(false);
        if (textTool) textTool = false;
        syncToolPalette();
    }

    function addTextAt(x, y) {
        if (inlineTextId) finishInlineTextEdit(true);
        textSeq += 1;
        const o = {
            id: 'text_' + Date.now().toString(36) + '_' + textSeq,
            text: T.textDefault,
            x: round(clamp(x, 0, state.doc.width), 2),
            y: round(clamp(y, 0, state.doc.height), 2),
            fontFamily: DEFAULT_TEXT_FONT,
            fontSize: 12,
            bold: false,
            italic: false,
            color: '#000000',
            align: 'left',
            lineHeight: 1.25,
            visible: true
        };
        state.texts.push(o);
        textTool = false;
        syncToolPalette();
        selection = 'text:' + o.id;
        commit();
        renderAll();
        beginInlineTextEdit(o);
    }

    function positionInlineTextEditor(o) {
        if (!inlineTextEditor || !o) return;
        const sr = svg.getBoundingClientRect();
        const wr = stageWrap.getBoundingClientRect();
        const b = textBounds(o);
        const fontPx = Math.max(6, b.fontMm * view.scale);
        const w = Math.max(150, b.w * view.scale + 42);
        inlineTextEditor.style.left = (sr.left - wr.left + view.tx + b.x * view.scale - 5) + 'px';
        inlineTextEditor.style.top = (sr.top - wr.top + view.ty + b.y * view.scale - 4) + 'px';
        inlineTextEditor.style.width = w + 'px';
        inlineTextEditor.style.fontFamily = o.fontFamily || DEFAULT_TEXT_FONT;
        inlineTextEditor.style.fontSize = fontPx + 'px';
        inlineTextEditor.style.fontWeight = o.bold ? '700' : '400';
        inlineTextEditor.style.fontStyle = o.italic ? 'italic' : 'normal';
        inlineTextEditor.style.lineHeight = String(clamp(num(o.lineHeight, 1.25), 0.5, 5));
        inlineTextEditor.style.color = o.color || '#000000';
        inlineTextEditor.style.textAlign = b.align;
        inlineTextEditor.style.height = '48px';
        inlineTextEditor.style.height = Math.max(48, inlineTextEditor.scrollHeight + 6) + 'px';
    }

    function beginInlineTextEdit(o) {
        if (!o || !inlineTextEditor) return;
        inlineTextId = o.id;
        inlineTextOriginal = String(o.text == null ? '' : o.text);
        selection = 'text:' + o.id;
        inlineTextEditor.value = inlineTextOriginal;
        inlineTextEditor.hidden = false;
        renderLayers();
        renderCanvas();
        syncInspector();
        refreshInspectorHeader();
        positionInlineTextEditor(o);
        requestAnimationFrame(() => {
            if (inlineTextId !== o.id) return;
            inlineTextEditor.focus();
            inlineTextEditor.select();
        });
    }

    function finishInlineTextEdit(shouldCommit) {
        if (!inlineTextId) return;
        const id = inlineTextId;
        const original = inlineTextOriginal;
        inlineTextId = null;
        inlineTextOriginal = '';
        if (inlineTextEditor) inlineTextEditor.hidden = true;
        const o = (state.texts || []).find(x => x.id === id);
        const changed = !!(shouldCommit && o && String(o.text == null ? '' : o.text) !== original);
        if (changed) commit();
        renderLayers();
        renderCanvas();
        syncInspector();
        refreshInspectorHeader();
    }

    function onPointerDown(e) {
        if (e.button === 2) return;
        if (e.button === 1 || spaceDown || panTool) {
            beginPointerPan(e);
            e.preventDefault();
            return;
        }
        const pt = clientToDoc(e.clientX, e.clientY);
        const target = e.target;
        if (!(target.closest && target.closest('[data-text-id]'))) lastTextClick = null;
        if (inlineTextId) {
            finishInlineTextEdit(true);
            e.preventDefault();
            return;
        }
        if (textTool) {
            if (pt.x >= 0 && pt.y >= 0 && pt.x <= state.doc.width && pt.y <= state.doc.height) addTextAt(pt.x, pt.y);
            else {
                setTextTool(false);
                toast(T.toastTextOff);
            }
            e.preventDefault();
            return;
        }
        if (individualLabelId) {
            const activeHit = target.closest && target.closest('[data-label-hit]');
            if (!activeHit || activeHit.dataset.labelId !== individualLabelId) {
                individualLabelId = null;
                renderCanvas();
            }
        }
        if (!(target.closest && target.closest('[data-label-hit]'))) lastLabelClick = null;
        const cropHandle = target.closest && target.closest('[data-crop-handle]');
        const resizeHandle = target.closest && target.closest('[data-image-resize]');
        const oSel = selectedImage();
        if (resizeHandle && oSel && !cropMode && resizeEditId === oSel.id) {
            const layout = currentLayout || computeLayout();
            const geo = computeImageGeometry(oSel, layout, false);
            selection = 'image:' + oSel.id;
            drag = {
                type: 'image-resize',
                id: oSel.id,
                handle: resizeHandle.dataset.imageResize,
                startX: pt.x,
                startY: pt.y,
                startBox: { x: geo.cropX, y: geo.cropY, w: geo.cropW, h: geo.cropH },
                startZoom: geo.zoom,
                startStretchX: geo.stretchX,
                startStretchY: geo.stretchY,
                moved: false
            };
            closeImagePopover();
            e.preventDefault();
            return;
        }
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
        if (resizeEditId) {
            const sameImage = target.closest && target.closest('[data-image-id]');
            if (!sameImage || sameImage.dataset.imageId !== resizeEditId) {
                settleResizeOffset(true);
                resizeEditId = null;
            }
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
                        const linkedParticipants = findLinkedEdgeParticipants(block, side, layout);
                        const useCollinear = !!state.grid.collinearLink;
                        const participants = useCollinear
                            ? linkedParticipants
                            : [{
                                id: block.id,
                                side: side,
                                rect: { x0: block.rect.x0, y0: block.rect.y0, x1: block.rect.x1, y1: block.rect.y1 }
                            }].concat(neighbors.map(n => ({
                                id: n.block.id,
                                side: OPPOSITE_SIDES[side],
                                rect: { x0: n.block.rect.x0, y0: n.block.rect.y0, x1: n.block.rect.x1, y1: n.block.rect.y1 }
                            })));
                        drag = {
                            type: 'edge',
                            shared: true,
                            participants: participants,
                            collinearHint: !useCollinear && linkedParticipants.length > participants.length,
                            collinearHintShown: false,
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
                if (!state.grid.quickAlign && state.grid.collinearLink) {
                    const layout = computeLayout();
                    const sameSide = findSameSideLineEdges(block, side, layout);
                    if (sameSide.length > 1) {
                        lastEdgeContact = null;
                        drag = {
                            type: 'edge',
                            shared: true,
                            participants: sameSide,
                            collinearHint: false,
                            collinearHintShown: false,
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
        const textHit = target.closest && target.closest('[data-text-id]');
        if (textHit) {
            const tid = textHit.dataset.textId;
            const t = (state.texts || []).find(x => x.id === tid);
            if (!t) return;
            const now = Date.now();
            const isDouble = !!(lastTextClick && lastTextClick.id === tid && now - lastTextClick.time <= 420);
            lastTextClick = isDouble ? null : { id: tid, time: now };
            if (isDouble) {
                e.preventDefault();
                beginInlineTextEdit(t);
                return;
            }
            selection = 'text:' + tid;
            syncInspector();
            renderLayers();
            renderCanvas();
            drag = {
                type: 'text',
                id: tid,
                startX: pt.x,
                startY: pt.y,
                startObjX: num(t.x, 0),
                startObjY: num(t.y, 0),
                moved: false
            };
            e.preventDefault();
            return;
        }
        const imgHit = target.closest && target.closest('[data-image-id]');
        if (imgHit) {
            const id = imgHit.dataset.imageId;
            const o = state.images.find(x => x.id === id);
            if (!o) return;
            const wasSelected = selection === 'image:' + id;
            if (!wasSelected && resizeEditId && resizeEditId !== id) resizeEditId = null;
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
                        guides: null,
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
                const dragBlock = state.grid.blocks.find(b => b.id === labelId);
                const refRect = dragBlock ? blockRect(dragBlock) : { w: num(state.doc.width, 1), h: num(state.doc.height, 1) };
                drag = {
                    type: 'label',
                    labelId: labelId,
                    refW: Math.max(1, num(refRect.w, 1)),
                    refH: Math.max(1, num(refRect.h, 1)),
                    startX: pt.x,
                    startY: pt.y,
                    startOffsetX: state.labels.offsetX,
                    startOffsetY: state.labels.offsetY,
                    startRelX: num(state.labels.relativeX, 0),
                    startRelY: num(state.labels.relativeY, 0)
                };
            }
            renderCanvas();
            e.preventDefault();
            return;
        }
        const subLabelHit = target.closest && target.closest('[data-sublabel-hit]');
        if (subLabelHit) {
            const subId = subLabelHit.dataset.sublabelId || '';
            const dragBlock = state.grid.blocks.find(b => b.id === subId);
            const refRect = dragBlock ? blockRect(dragBlock) : { w: num(state.doc.width, 1), h: num(state.doc.height, 1) };
            selection = 'subLabels';
            syncInspector();
            renderLayers();
            drag = {
                type: 'subLabel',
                labelId: subId,
                refW: Math.max(1, num(refRect.w, 1)),
                refH: Math.max(1, num(refRect.h, 1)),
                startX: pt.x,
                startY: pt.y,
                startOffsetX: num(state.subLabels.offsetX, 0),
                startOffsetY: num(state.subLabels.offsetY, 0),
                startRelX: num(state.subLabels.relativeX, 50),
                startRelY: num(state.subLabels.relativeY, 0),
                moved: false
            };
            renderCanvas();
            e.preventDefault();
            return;
        }
        if (target.closest && target.closest('[data-hit="artboard"]')) {
            const layout = currentLayout || computeLayout();
            const block = blockAtPoint(pt, layout);
            selection = block ? 'grid' : 'artboard';
            resizeEditId = null;
            renderLayers();
            renderCanvas();
            syncInspector();
            return;
        }
        if (pt.x < 0 || pt.y < 0 || pt.x > state.doc.width || pt.y > state.doc.height) {
            selection = null;
            resizeEditId = null;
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
        if (drag.type === 'text') {
            const dx = pt.x - drag.startX;
            const dy = pt.y - drag.startY;
            if (!drag.moved && Math.hypot(dx, dy) < 0.1) return;
            drag.moved = true;
            const t = (state.texts || []).find(x => x.id === drag.id);
            if (!t) return;
            t.x = round(clamp(drag.startObjX + dx, 0, state.doc.width), 2);
            t.y = round(clamp(drag.startObjY + dy, 0, state.doc.height), 2);
            renderCanvas();
            refreshInspectorHeader();
            return;
        }
        if (drag.type === 'image-free') {
            const d = Math.abs(pt.x - drag.startX) + Math.abs(pt.y - drag.startY);
            if (d > 0.15) drag.moved = true;
            if (!drag.moved) return;
            const o = state.images.find(x => x.id === drag.id);
            if (!o) return;
            const rawDx = drag.startFreeDx + pt.x - drag.startX;
            const rawDy = drag.startFreeDy + pt.y - drag.startY;
            const snapped = snapFreeImagePosition(o, currentLayout || computeLayout(), rawDx, rawDy);
            o.freeDx = round(snapped.dx, 2);
            o.freeDy = round(snapped.dy, 2);
            drag.guides = snapped.guides;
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
            if (state.labels.position === 'relative') {
                state.labels.relativeX = round(clamp(drag.startRelX + ((pt.x - drag.startX) / Math.max(1, drag.refW)) * 100, 0, 100), 2);
                state.labels.relativeY = round(clamp(drag.startRelY + ((pt.y - drag.startY) / Math.max(1, drag.refH)) * 100, 0, 100), 2);
            } else {
                state.labels.offsetX = round(drag.startOffsetX + (pt.x - drag.startX), 2);
                state.labels.offsetY = round(drag.startOffsetY + (pt.y - drag.startY), 2);
                if (!isCenteredLabelPosition(state.labels.position)) {
                    $('labelOffsetX').value = String(state.labels.offsetX);
                    $('labelOffsetY').value = String(state.labels.offsetY);
                }
            }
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
        if (drag.type === 'subLabel') {
            const dx = pt.x - drag.startX;
            const dy = pt.y - drag.startY;
            if (!drag.moved && Math.hypot(dx, dy) < 0.1) return;
            drag.moved = true;
            if (state.subLabels.position === 'relative') {
                state.subLabels.relativeX = round(clamp(drag.startRelX + (dx / Math.max(1, drag.refW)) * 100, 0, 100), 2);
                state.subLabels.relativeY = round(clamp(drag.startRelY + (dy / Math.max(1, drag.refH)) * 100, 0, 100), 2);
            } else {
                state.subLabels.offsetX = round(drag.startOffsetX + dx, 2);
                state.subLabels.offsetY = round(drag.startOffsetY + dy, 2);
                if (!isCenteredLabelPosition(state.subLabels.position)) {
                    $('subLabelOffsetX').value = String(state.subLabels.offsetX);
                    $('subLabelOffsetY').value = String(state.subLabels.offsetY);
                }
            }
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
                if (drag.collinearHint && !drag.collinearHintShown) {
                    drag.collinearHintShown = true;
                    toast(T.toastCollinearLinkHint);
                }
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
        if (drag.type === 'image-resize') {
            const o = state.images.find(x => x.id === drag.id);
            if (!o) return;
            if (!drag.moved && Math.hypot(pt.x - drag.startX, pt.y - drag.startY) > 0.05) drag.moved = true;
            if (!drag.moved) return;
            applyImageResize(o, drag, pt);
            const zoomInput = $('imgZoom');
            if (zoomInput && document.activeElement !== zoomInput) zoomInput.value = String(Math.round(num(o.zoom, DEFAULT_IMAGE_ZOOM) * 100));
            renderCanvas();
            renderLayers();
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
            const splitBtn = e.target.closest && e.target.closest('[data-split-mode]');
            if (splitBtn) {
                const targetId = splitBtn.dataset.splitBlockId;
                const mode = splitBtn.dataset.splitMode;
                closeMergeMenu();
                splitBlock(targetId, mode);
                return;
            }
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
        const splitTargets = [];
        if (block.cells.length > 1) splitTargets.push(block);
        neighbors.forEach(n => {
            if (n.block.cells.length > 1 && !splitTargets.some(x => x.id === n.block.id)) splitTargets.push(n.block);
        });
        if (!neighbors.length && !splitTargets.length) {
            toast(T.toastNoSharedEdge);
            return;
        }
        const el = ensureMergeMenu();
        const splitButton = (target, mode, label, hint) =>
            '<button type="button" class="fc-merge-menu-btn" data-split-block-id="' + escAttr(target.id) + '" data-split-mode="' + mode + '">' +
            esc(label) + '<span>' + esc(hint) + '</span></button>';
        let html = '<div class="fc-merge-menu-title">' + esc(splitTargets.length ? T.cellMenuTitle : T.mergeMenuTitle) + '</div>';
        splitTargets.forEach(target => {
            if (splitTargets.length > 1 || target.id !== block.id) {
                html += '<div class="fc-merge-menu-subtitle">' + esc(T.splitTargetLabel.replace('{x}', blockCellText(target))) + '</div>';
            }
            const rs = target.rowSpan;
            const cs = target.colSpan;
            if (rs > 1 && cs > 1) {
                html += splitButton(target, 'all', T.splitAllButton, T.splitAllHint.replace('{r}', String(rs)).replace('{c}', String(cs)));
                html += splitButton(target, 'rows', T.splitRowsButton, T.splitRowsHint.replace('{n}', String(rs)));
                html += splitButton(target, 'cols', T.splitColsButton, T.splitColsHint.replace('{n}', String(cs)));
            } else if (cs > 1) {
                html += splitButton(target, 'cols', T.splitIntoColsButton.replace('{n}', String(cs)), T.splitIntoColsHint.replace('{n}', String(cs)));
            } else if (rs > 1) {
                html += splitButton(target, 'rows', T.splitIntoRowsButton.replace('{n}', String(rs)), T.splitIntoRowsHint.replace('{n}', String(rs)));
            }
        });
        if (neighbors.length) {
            if (splitTargets.length) html += '<div class="fc-merge-menu-subtitle">' + esc(T.mergeMenuTitle) + '</div>';
            neighbors.forEach(n => {
                const pair = esc(blockCellText(block) + ' + ' + blockCellText(n.block));
                html += '<button type="button" class="fc-merge-menu-btn" data-merge-target="' + escAttr(n.block.id) + '">' +
                    esc(T.mergeCellButton) + '<span>' + pair + '</span></button>';
            });
        }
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
        const resizing = resizeEditId === o.id;
        let html = '<div class="fc-merge-menu-title">' + esc(T.freeMoveTitle) + '</div>';
        html += '<button type="button" class="fc-merge-menu-btn' + (resizing ? ' active' : '') + '" data-action="toggleResizeImage">' +
            esc(resizing ? T.resizeDoneButton : T.resizeImageButton) + '<span>' + esc(resizing ? T.resizeDoneHint : T.resizeImageHint) + '</span></button>';
        if (o.free) {
            html += '<button type="button" class="fc-merge-menu-btn" data-action="toggleFreeImage">' +
                esc(T.freeRestoreButton) + '<span>' + esc(T.freeRestoreHint) + '</span></button>';
        } else {
            html += '<button type="button" class="fc-merge-menu-btn" data-action="toggleFreeImage">' +
                esc(T.freeMoveButton) + '<span>' + esc(T.freeMoveHint) + '</span></button>';
        }
        if (o.pdfSourceId && !o.isSvg) {
            const converting = convertingPdfIds.has(o.id);
            html += '<button type="button" class="fc-merge-menu-btn" data-action="convertPdfToSvg"' + (converting ? ' disabled' : '') + '>' +
                esc(converting ? T.pdfConverting : T.btnPdfToSvg) + '<span>' + esc(T.pdfConvertHint) + '</span></button>';
        }
        html += '<button type="button" class="fc-merge-menu-btn fc-merge-menu-danger" data-action="deleteImage">' +
            esc(T.deleteImageButton) + '<span>' + esc(T.deleteImageHint) + '</span></button>';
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

    function deleteSelectedImage() {
        const o = selectedImage();
        if (!o) return;
        state.images = state.images.filter(x => x.id !== o.id);
        o.blockId = null;
        o.free = false;
        o.freeDx = 0;
        o.freeDy = 0;
        o.boxFx = 0;
        o.boxFy = 0;
        if (!Array.isArray(state.removedImages)) state.removedImages = [];
        state.removedImages.push(o);
        normalizeImagePlacements();
        selection = 'grid';
        resizeEditId = null;
        exitCropMode();
        closeImagePopover();
        commit();
        renderAll();
        toast(T.toastMovedPending);
    }

    function duplicateImage(id) {
        const src = state.images.find(o => o.id === id);
        if (!src) return;
        const copy = deepCopy(src);
        imageSeq += 1;
        copy.id = 'img_' + Date.now().toString(36) + '_' + imageSeq;
        copy.name = (src.name || T.image) + (LANG === 'zh' ? ' 副本' : ' Copy');
        copy.free = false;
        copy.freeDx = 0;
        copy.freeDy = 0;
        copy.boxFx = 0;
        copy.boxFy = 0;
        const layout = currentLayout || computeLayout();
        const free = freeBlockIds(layout);
        if (free.length) {
            copy.blockId = free[0];
            const block = layout.blocks.find(b => b.id === free[0]);
            if (block) block.filler = false;
            state.images.push(copy);
            selection = 'image:' + copy.id;
            toast(T.toastDuplicated);
        } else {
            copy.blockId = null;
            if (!Array.isArray(state.pendingImages)) state.pendingImages = [];
            state.pendingImages.push(copy);
            pendingCollapsed = false;
            toast(T.toastDuplicatedPending);
        }
        commit();
        renderAll();
    }

    function deleteRemovedImage(id) {
        if (!Array.isArray(state.removedImages)) return;
        const idx = state.removedImages.findIndex(o => o.id === id);
        if (idx < 0) return;
        state.removedImages.splice(idx, 1);
        if (resizeEditId === id) resizeEditId = null;
        commit();
        renderAll();
        toast(T.toastPendingDeleted);
    }

    function placePendingImage(id, blockId) {
        const layout = currentLayout || computeLayout();
        const block = layout.blocks.find(b => b.id === blockId);
        if (!block) return false;
        let source = null;
        let idx = -1;
        if (Array.isArray(state.pendingImages)) {
            idx = state.pendingImages.findIndex(o => o.id === id);
            if (idx >= 0) source = state.pendingImages;
        }
        if (!source && Array.isArray(state.removedImages)) {
            idx = state.removedImages.findIndex(o => o.id === id);
            if (idx >= 0) source = state.removedImages;
        }
        if (!source || idx < 0) return false;
        const o = source.splice(idx, 1)[0];
        if (!Array.isArray(state.pendingImages)) state.pendingImages = [];
        const occupied = state.images.filter(x => {
            const b = getImageBlock(x, layout);
            return b && b.id === blockId;
        });
        occupied.forEach(x => {
            state.images = state.images.filter(y => y !== x);
            x.blockId = null;
            x.free = false;
            x.freeDx = 0;
            x.freeDy = 0;
            x.boxFx = 0;
            x.boxFy = 0;
            state.pendingImages.push(x);
        });
        block.filler = false;
        o.blockId = blockId;
        o.free = false;
        o.freeDx = 0;
        o.freeDy = 0;
        o.boxFx = 0;
        o.boxFy = 0;
        state.images.push(o);
        selection = 'image:' + o.id;
        resizeEditId = null;
        closeImagePopover();
        commit();
        renderAll();
        toast(T.toastPlaced);
        return true;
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
        if (d.type === 'text') {
            if (d.moved) {
                lastTextClick = null;
                commit();
                selection = 'text:' + d.id;
                renderAll();
            } else {
                renderCanvas();
            }
            return;
        }
        if (d.type === 'image-free') {
            const o = state.images.find(x => x.id === d.id);
            if (!o) {
                renderCanvas();
                return;
            }
            if (d.moved) {
                sortImagesByLayoutOrder();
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
                        o.boxFx = 0;
                        o.boxFy = 0;
                        other.boxFx = 0;
                        other.boxFy = 0;
                        normalizeImagePlacements(o.id);
                    }
                } else if (d.target.type === 'block' && o.blockId !== d.target.id) {
                    o.blockId = d.target.id;
                    o.boxFx = 0;
                    o.boxFy = 0;
                    normalizeImagePlacements(o.id);
                }
                sortImagesByLayoutOrder();
                commit();
                selection = 'image:' + o.id;
                renderAll();
            } else {
                renderCanvas();
                if (o && !d.moved) openImagePopover(o, (e && e.clientX) || 0, (e && e.clientY) || 0);
            }
            return;
        }
        if (d.type === 'image-resize') {
            if (d.moved) {
                selection = 'image:' + d.id;
                commit();
                renderAll();
            } else {
                renderCanvas();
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
        if (d.type === 'label' || d.type === 'crop' || d.type === 'subLabel') {
            if (d.type === 'crop') syncCropInputs(selectedImage());
            commit();
            renderCanvas();
            renderLayers();
            refreshInspectorHeader();
            return;
        }
    }

    function onWheel(e) {
        if (inlineTextId && e.target === inlineTextEditor) return;
        e.preventDefault();
        const factor = Math.exp(-e.deltaY * 0.0014);
        zoomAt(e.clientX, e.clientY, factor);
        if (inlineTextId) {
            const t = selectedText();
            if (t) positionInlineTextEditor(t);
        }
    }

    function openHelpModal() {
        const modal = $('helpModal');
        if (!modal) return;
        const usage = $('usageModal');
        if (usage) usage.hidden = true;
        const donate = $('donateModal');
        if (donate) donate.hidden = true;
        const code = $('svgCodeModal');
        if (code) code.hidden = true;
        modal.hidden = false;
        document.body.classList.add('code-modal-open');
    }

    function closeHelpModal() {
        const modal = $('helpModal');
        if (!modal) return;
        modal.hidden = true;
        const usage = $('usageModal');
        const donate = $('donateModal');
        const code = $('svgCodeModal');
        if ((!usage || usage.hidden) && (!donate || donate.hidden) && (!code || code.hidden)) document.body.classList.remove('code-modal-open');
    }

    function openUsageModal() {
        const modal = $('usageModal');
        if (!modal) return;
        const help = $('helpModal');
        if (help) help.hidden = true;
        const donate = $('donateModal');
        if (donate) donate.hidden = true;
        const code = $('svgCodeModal');
        if (code) code.hidden = true;
        modal.hidden = false;
        document.body.classList.add('code-modal-open');
    }

    function closeUsageModal() {
        const modal = $('usageModal');
        if (!modal) return;
        modal.hidden = true;
        const help = $('helpModal');
        const donate = $('donateModal');
        const code = $('svgCodeModal');
        if ((!help || help.hidden) && (!donate || donate.hidden) && (!code || code.hidden)) document.body.classList.remove('code-modal-open');
    }

    function openDonateModal() {
        const modal = $('donateModal');
        if (!modal) return;
        const help = $('helpModal');
        const usage = $('usageModal');
        const code = $('svgCodeModal');
        if (help) help.hidden = true;
        if (usage) usage.hidden = true;
        if (code) code.hidden = true;
        modal.hidden = false;
        document.body.classList.add('code-modal-open');
    }

    function closeDonateModal() {
        const modal = $('donateModal');
        if (!modal) return;
        modal.hidden = true;
        const help = $('helpModal');
        const usage = $('usageModal');
        const code = $('svgCodeModal');
        if ((!help || help.hidden) && (!usage || usage.hidden) && (!code || code.hidden)) document.body.classList.remove('code-modal-open');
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
        } else if (action === 'toggleCollinearLink') {
            toggleCollinearLink();
            commit();
            renderAll();
            toast(state.grid.collinearLink ? T.toastCollinearLinkOn : T.toastCollinearLinkOff);
        } else if (action === 'togglePan') {
            setPanTool(!panTool);
            toast(panTool ? T.toastPanOn : T.toastPanOff);
        } else if (action === 'selectTool') {
            activateSelectTool();
        } else if (action === 'toggleText') {
            const on = !textTool;
            setTextTool(on);
            toast(on ? T.toastTextOn : T.toastTextOff);
        } else if (action === 'openSvgCode') {
            openSvgCodeModal();
        } else if (action === 'saveSvg') {
            saveSvgFile();
        } else if (action === 'openHelp') {
            openHelpModal();
        } else if (action === 'openUsage') {
            openUsageModal();
        } else if (action === 'openDonate') {
            openDonateModal();
        } else if (action === 'toggleResizeImage') {
            const o = selectedImage();
            if (!o) return;
            closeImagePopover();
            if (cropMode) exitCropMode();
            const on = resizeEditId !== o.id;
            resizeEditId = on ? o.id : null;
            if (!on) settleResizeOffset(true);
            renderCanvas();
            renderLayers();
            refreshInspectorHeader();
            toast(on ? T.toastResizeOn : T.toastResizeOff);
        } else if (action === 'toggleFreeImage') {
            toggleFreeMoveForSelected();
        } else if (action === 'convertPdfToSvg') {
            closeImagePopover();
            convertSelectedPdfToSvg();
        } else if (action === 'deleteImage') {
            deleteSelectedImage();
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
            const codeClose = e.target.closest && e.target.closest('[data-code-close]');
            if (codeClose) {
                closeSvgCodeModal();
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

        const moreFormatsLink = $('linkMoreFormats');
        if (moreFormatsLink) moreFormatsLink.addEventListener('click', () => {
            try {
                localStorage.setItem('bioartSvgTransfer', JSON.stringify({ svg: buildExportSvg(), ts: Date.now() }));
            } catch (err) {}
        });
        const copySvgCodeBtn = $('btnCopySvgCode');
        if (copySvgCodeBtn) copySvgCodeBtn.addEventListener('click', copySvgCodeText);

        $('artboardRow').addEventListener('click', () => {
            selection = 'artboard';
            renderLayers();
            renderCanvas();
            syncInspector();
        });

        layerList.addEventListener('click', e => {
            const groupToggle = e.target.closest && e.target.closest('[data-toggle-group]');
            if (groupToggle) {
                const key = groupToggle.dataset.toggleGroup;
                if (key === 'onboard') onboardCollapsed = !onboardCollapsed;
                else if (key === 'pending') pendingCollapsed = !pendingCollapsed;
                else if (key === 'removed') removedCollapsed = !removedCollapsed;
                renderLayers();
                return;
            }
            const actBtn = e.target.closest && e.target.closest('[data-layer-action]');
            if (actBtn) {
                e.stopPropagation();
                const id = actBtn.dataset.id;
                const act = actBtn.dataset.layerAction;
                if (act === 'duplicate') duplicateImage(id);
                else if (act === 'place-pending') {
                    const layout = currentLayout || computeLayout();
                    const free = freeBlockIds(layout);
                    if (free.length) placePendingImage(id, free[0]);
                    else toast(T.toastNoFreeCell);
                }
                else if (act === 'delete-removed') deleteRemovedImage(id);
                return;
            }
            const eyeBtn = e.target.closest && e.target.closest('[data-eye]');
            if (eyeBtn) {
                e.stopPropagation();
                const kind = eyeBtn.dataset.eye;
                if (kind === 'grid') {
                    state.grid.visible = !state.grid.visible;
                } else if (kind === 'labels') {
                    state.labels.visible = !state.labels.visible;
                } else if (kind === 'subLabels') {
                    state.subLabels.visible = !state.subLabels.visible;
                } else if (kind === 'image') {
                    const o = state.images.find(x => x.id === eyeBtn.dataset.id);
                    if (o) o.visible = !o.visible;
                } else if (kind === 'text') {
                    const t = (state.texts || []).find(x => x.id === eyeBtn.dataset.id);
                    if (t) t.visible = !t.visible;
                }
                commit();
                renderAll();
                return;
            }
            const row = e.target.closest && e.target.closest('.layer-row[data-layer]');
            if (!row) return;
            const kind = row.dataset.layer;
            if (resizeEditId && !(kind === 'image' && row.dataset.id === resizeEditId)) {
                settleResizeOffset(true);
                resizeEditId = null;
            }
            if (kind === 'grid') {
                selection = 'grid';
                resizeEditId = null;
            } else if (kind === 'labels') {
                selection = 'labels';
                resizeEditId = null;
            } else if (kind === 'subLabels') {
                selection = 'subLabels';
                resizeEditId = null;
            } else if (kind === 'image') {
                const nextSel = 'image:' + row.dataset.id;
                const changed = selection !== nextSel;
                if (changed) resizeEditId = null;
                selection = nextSel;
                if (cropMode && (changed || !cropEditAnchor || cropEditAnchor.id !== row.dataset.id)) refreshCropAnchorForSelected();
            } else if (kind === 'pending-image' || kind === 'removed-image') {
                toast(T.toastPendingHint);
                return;
            } else if (kind === 'text') {
                selection = 'text:' + row.dataset.id;
                resizeEditId = null;
            }
            renderLayers();
            renderCanvas();
            syncInspector();
        });

        const clearLayerDropMarks = () => {
            if (!layerList) return;
            layerList.querySelectorAll('.fc-layer-dragging').forEach(el => el.classList.remove('fc-layer-dragging'));
        };
        layerList.addEventListener('dragstart', e => {
            if (e.target.closest && e.target.closest('button')) {
                e.preventDefault();
                return;
            }
            const row = e.target.closest && e.target.closest('.layer-row[data-layer]');
            if (!row) return;
            if (row.dataset.layer === 'pending-image' || row.dataset.layer === 'removed-image') {
                listDrag = { type: 'offboard', id: row.dataset.id, group: row.dataset.group || '' };
                if (e.dataTransfer) {
                    e.dataTransfer.effectAllowed = 'copyMove';
                    e.dataTransfer.setData('text/plain', 'offboard:' + row.dataset.id);
                }
                row.classList.add('fc-layer-dragging');
            }
        });
        layerList.addEventListener('dragend', () => {
            clearLayerDropMarks();
            listDrag = null;
            if (dropHoverBlockId) {
                dropHoverBlockId = null;
                renderCanvas();
            }
        });

        fileInput.addEventListener('change', () => {
            const files = Array.from(fileInput.files || []);
            fileInput.value = '';
            importFiles(files);
        });

        const setDropHover = blockId => {
            const next = blockId || null;
            if (dropHoverBlockId === next) return;
            dropHoverBlockId = next;
            renderCanvas();
        };
        ['dragenter', 'dragover'].forEach(evt => {
            stageWrap.addEventListener(evt, e => {
                e.preventDefault();
                if (e.dataTransfer) e.dataTransfer.dropEffect = listDrag && listDrag.type === 'offboard' ? 'move' : 'copy';
                const layout = currentLayout || computeLayout();
                const pt = clientToDoc(e.clientX, e.clientY);
                const block = blockAtPoint(pt, layout);
                setDropHover(block ? block.id : null);
            });
        });
        stageWrap.addEventListener('dragleave', e => {
            if (e.relatedTarget && stageWrap.contains(e.relatedTarget)) return;
            setDropHover(null);
        });
        stageWrap.addEventListener('drop', e => {
            e.preventDefault();
            setDropHover(null);
            if (listDrag && listDrag.type === 'offboard') {
                const id = listDrag.id;
                listDrag = null;
                clearLayerDropMarks();
                const layout = currentLayout || computeLayout();
                const pt = clientToDoc(e.clientX, e.clientY);
                const block = blockAtPoint(pt, layout);
                if (!block || !placePendingImage(id, block.id)) toast(T.toastPendingHint);
                return;
            }
            if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length) {
                importFiles(e.dataTransfer.files);
            }
        });

        svg.addEventListener('pointerdown', onPointerDown);
        svg.addEventListener('dblclick', e => {
            if (textTool || inlineTextId) return;
            const hit = e.target.closest && e.target.closest('[data-text-id]');
            if (!hit) return;
            const t = (state.texts || []).find(x => x.id === hit.dataset.textId);
            if (!t) return;
            e.preventDefault();
            beginInlineTextEdit(t);
        });
        if (inlineTextEditor) {
            inlineTextEditor.addEventListener('input', () => {
                if (!inlineTextId) return;
                const t = (state.texts || []).find(x => x.id === inlineTextId);
                if (!t) return;
                t.text = inlineTextEditor.value;
                positionInlineTextEditor(t);
                renderLayers();
                renderCanvas();
                refreshInspectorHeader();
                if ($('textContent')) $('textContent').value = t.text;
            });
            inlineTextEditor.addEventListener('blur', () => {
                if (inlineTextId) finishInlineTextEdit(true);
            });
            inlineTextEditor.addEventListener('keydown', e => {
                if (e.key === 'Escape') {
                    e.preventDefault();
                    e.stopPropagation();
                    finishInlineTextEdit(true);
                } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    finishInlineTextEdit(true);
                }
            });
        }
        window.addEventListener('resize', () => {
            const t = selectedText();
            if (inlineTextId && t) positionInlineTextEditor(t);
        });
        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
        stageWrap.addEventListener('wheel', onWheel, { passive: false });

        window.addEventListener('keydown', e => {
            if (e.code === 'Space' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement && document.activeElement.tagName || '')) {
                spaceDown = true;
                e.preventDefault();
            }
            const mod = e.ctrlKey || e.metaKey;
            const ae = document.activeElement;
            const typing = !!(ae && (/INPUT|TEXTAREA|SELECT/.test(ae.tagName) || ae.isContentEditable));
            if (mod && (e.key.toLowerCase() === 'z' || e.key.toLowerCase() === 'y')) {
                if (typing) return;
                e.preventDefault();
                if (e.key.toLowerCase() === 'y' || e.shiftKey) redo();
                else undo();
            } else if (e.key === 'Escape') {
                if (inlineTextId) {
                    finishInlineTextEdit(true);
                    return;
                }
                if (textTool) {
                    setTextTool(false);
                    toast(T.toastTextOff);
                    return;
                }
                const code = $('svgCodeModal');
                if (code && !code.hidden) {
                    closeSvgCodeModal();
                    return;
                }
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

        $('journalGuideBtn').addEventListener('click', () => {
            const url = $('journalGuideBtn').dataset.url;
            if (url) window.open(url, '_blank', 'noopener');
        });

        $('journalPreset').addEventListener('change', () => {
            const presetEl = $('journalPreset');
            const opt = presetEl.options[presetEl.selectedIndex];
            updateJournalGuideButton();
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
            updateJournalGuideButton();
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
            state.grid.gaps[key] = v;
        };
        bindGridNumber('gridMarginTop', v => { state.grid.margins.top = v; });
        bindGridNumber('gridMarginRight', v => { state.grid.margins.right = v; });
        bindGridNumber('gridMarginBottom', v => { state.grid.margins.bottom = v; });
        bindGridNumber('gridMarginLeft', v => { state.grid.margins.left = v; });
        bindGridNumber('gridGapRow', gridGapSetter('row'));
        bindGridNumber('gridGapCol', gridGapSetter('col'));

        $('btnAutoGrid').addEventListener('click', autoGridFromImages);
        if ($('btnSmartMerge')) $('btnSmartMerge').addEventListener('click', smartMergeCellsFromImages);
        ['gridAutoWidth', 'gridAutoHeight'].forEach(id => {
            const el = $(id);
            if (!el) return;
            el.addEventListener('change', () => {
                el.value = String(round(clamp(num(el.value, 1.8), 1.1, 6), 2));
            });
        });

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
        $('labelPosition').addEventListener('change', () => {
            const v = $('labelPosition').value;
            state.labels.position = isLabelPosition(v) ? v : 'topLeft';
            syncInspector();
            renderCanvas();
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
                if (isCenteredLabelPosition(state.labels.position)) return;
                const v = Number(el.value);
                if (!isFinite(v)) return;
                state.labels[key] = v;
                renderCanvas();
            });
            el.addEventListener('change', () => {
                if (isCenteredLabelPosition(state.labels.position)) return;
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
            state.labels.relativeX = 0;
            state.labels.relativeY = 0;
            state.labels.itemOffsets = {};
            individualLabelId = null;
            syncInspector();
            renderCanvas();
            renderLayers();
            commit();
            toast(T.toastLabelOffsetReset);
        });
        $('btnLoadLocalFonts').addEventListener('click', () => loadLocalFonts(true));
        const textFontsBtn = $('btnLoadLocalFontsText');
        if (textFontsBtn) textFontsBtn.addEventListener('click', () => loadLocalFonts(true));
        const subLabelFontsBtn = $('btnLoadLocalFontsSubLabel');
        if (subLabelFontsBtn) subLabelFontsBtn.addEventListener('click', () => loadLocalFonts(true));

        if ($('subLabelPosition')) {
            $('subLabelPosition').addEventListener('change', () => {
                const v = $('subLabelPosition').value;
                state.subLabels.position = isLabelPosition(v) ? v : 'topCenter';
                syncInspector();
                renderCanvas();
                commit();
            });
            $('subLabelFont').addEventListener('change', () => {
                state.subLabels.fontFamily = $('subLabelFont').value;
                renderCanvas();
                refreshInspectorHeader();
                commit();
            });
            $('subLabelFontSize').addEventListener('input', () => {
                if ($('subLabelFontSize').value.trim() === '') return;
                const v = Number($('subLabelFontSize').value);
                if (!isFinite(v)) return;
                state.subLabels.fontSize = clamp(v, 4, 72);
                renderCanvas();
            });
            $('subLabelFontSize').addEventListener('change', () => {
                state.subLabels.fontSize = clamp(num($('subLabelFontSize').value, 10), 4, 72);
                $('subLabelFontSize').value = String(state.subLabels.fontSize);
                renderCanvas();
                commit();
            });
            $('subLabelColor').addEventListener('input', () => {
                state.subLabels.color = $('subLabelColor').value;
                $('subLabelColorHex').textContent = state.subLabels.color;
                renderCanvas();
            });
            $('subLabelColor').addEventListener('change', () => commit());
            $('btnSubLabelBold').addEventListener('click', () => {
                state.subLabels.bold = !state.subLabels.bold;
                $('btnSubLabelBold').classList.toggle('active', state.subLabels.bold);
                $('btnSubLabelBold').setAttribute('aria-pressed', state.subLabels.bold ? 'true' : 'false');
                renderCanvas();
                commit();
            });
            $('btnSubLabelItalic').addEventListener('click', () => {
                state.subLabels.italic = !state.subLabels.italic;
                $('btnSubLabelItalic').classList.toggle('active', state.subLabels.italic);
                $('btnSubLabelItalic').setAttribute('aria-pressed', state.subLabels.italic ? 'true' : 'false');
                renderCanvas();
                commit();
            });
            if ($('subLabelVisible')) {
                $('subLabelVisible').addEventListener('click', e => {
                    const btn = e.target.closest && e.target.closest('[data-sublabel-visible]');
                    if (!btn) return;
                    state.subLabels.visible = btn.dataset.sublabelVisible === 'show';
                    syncSubLabelsPanel();
                    renderCanvas();
                    renderLayers();
                    refreshInspectorHeader();
                    commit();
                });
            }
            $('subLabelAlign').addEventListener('click', e => {
                const btn = e.target.closest && e.target.closest('[data-sublabel-align]');
                if (!btn) return;
                const v = btn.dataset.sublabelAlign;
                state.subLabels.align = v === 'left' || v === 'right' ? v : 'center';
                syncSubLabelsPanel();
                renderCanvas();
                renderLayers();
                refreshInspectorHeader();
                commit();
            });
            const bindSubLabelOffset = (id, key) => {
                const el = $(id);
                if (!el) return;
                el.addEventListener('input', () => {
                    if (isCenteredLabelPosition(state.subLabels.position)) return;
                    const v = Number(el.value);
                    if (!isFinite(v)) return;
                    state.subLabels[key] = v;
                    renderCanvas();
                });
                el.addEventListener('change', () => {
                    if (isCenteredLabelPosition(state.subLabels.position)) return;
                    const v = num(el.value, 0);
                    el.value = String(round(v, 2));
                    state.subLabels[key] = round(v, 2);
                    renderCanvas();
                    commit();
                });
            };
            bindSubLabelOffset('subLabelOffsetX', 'offsetX');
            bindSubLabelOffset('subLabelOffsetY', 'offsetY');
            $('btnResetSubLabelOffset').addEventListener('click', () => {
                state.subLabels.offsetX = 0;
                state.subLabels.offsetY = 0;
                state.subLabels.relativeX = 50;
                state.subLabels.relativeY = 0;
                syncInspector();
                renderCanvas();
                renderLayers();
                commit();
                toast(T.toastSubLabelOffsetReset);
            });
            const entriesBox = $('subLabelEntries');
            if (entriesBox) {
                const updateSubLabelEntry = (e, shouldCommit) => {
                    const ta = e.target.closest && e.target.closest('textarea[data-sublabel-index]');
                    if (!ta) return;
                    const index = Number(ta.dataset.sublabelIndex);
                    if (!isFinite(index) || index < 0) return;
                    if (!Array.isArray(state.subLabels.texts)) state.subLabels.texts = [];
                    if (!Array.isArray(state.subLabels.customTexts)) state.subLabels.customTexts = [];
                    state.subLabels.customTexts[index] = true;
                    state.subLabels.texts[index] = ta.value;
                    if (shouldCommit) {
                        commit();
                        renderCanvas();
                        renderLayers();
                        refreshInspectorHeader();
                    } else {
                        renderCanvas();
                        renderLayers();
                        refreshInspectorHeader();
                    }
                };
                entriesBox.addEventListener('input', e => updateSubLabelEntry(e, false));
                entriesBox.addEventListener('change', e => updateSubLabelEntry(e, true));
            }
        }

        if ($('textContent')) {
            $('textContent').addEventListener('input', () => {
                const t = selectedText();
                if (!t) return;
                t.text = $('textContent').value;
                renderCanvas();
                refreshInspectorHeader();
            });
            $('textContent').addEventListener('change', () => {
                const t = selectedText();
                if (!t) return;
                t.text = $('textContent').value;
                commit();
                renderLayers();
                renderCanvas();
                refreshInspectorHeader();
            });
            $('textFontFamily').addEventListener('change', () => {
                const t = selectedText();
                if (!t) return;
                t.fontFamily = $('textFontFamily').value || DEFAULT_TEXT_FONT;
                renderCanvas();
                refreshInspectorHeader();
                commit();
            });
            $('textFontSize').addEventListener('input', () => {
                if ($('textFontSize').value.trim() === '') return;
                const t = selectedText();
                if (!t) return;
                const v = Number($('textFontSize').value);
                if (!isFinite(v)) return;
                t.fontSize = clamp(v, 1, 300);
                renderCanvas();
                refreshInspectorHeader();
            });
            $('textFontSize').addEventListener('change', () => {
                const t = selectedText();
                if (!t) return;
                const v = clamp(num($('textFontSize').value, 12), 1, 300);
                t.fontSize = round(v, 2);
                $('textFontSize').value = String(t.fontSize);
                renderCanvas();
                refreshInspectorHeader();
                commit();
            });
            $('btnTextBold').addEventListener('click', () => {
                const t = selectedText();
                if (!t) return;
                t.bold = !t.bold;
                syncTextPanel(t);
                renderCanvas();
                refreshInspectorHeader();
                commit();
            });
            $('btnTextItalic').addEventListener('click', () => {
                const t = selectedText();
                if (!t) return;
                t.italic = !t.italic;
                syncTextPanel(t);
                renderCanvas();
                refreshInspectorHeader();
                commit();
            });
            $('textAlign').addEventListener('click', e => {
                const btn = e.target.closest && e.target.closest('[data-text-align]');
                const t = selectedText();
                if (!btn || !t) return;
                t.align = btn.dataset.textAlign === 'center' || btn.dataset.textAlign === 'right' ? btn.dataset.textAlign : 'left';
                syncTextPanel(t);
                renderCanvas();
                refreshInspectorHeader();
                commit();
            });
            $('textColor').addEventListener('input', () => {
                const t = selectedText();
                if (!t) return;
                t.color = $('textColor').value;
                $('textColorHex').textContent = t.color;
                renderCanvas();
            });
            $('textColor').addEventListener('change', () => {
                const t = selectedText();
                if (!t) return;
                t.color = $('textColor').value;
                commit();
            });
            $('btnDeleteText').addEventListener('click', () => {
                const t = selectedText();
                if (!t) return;
                closeInlineTextEditor();
                state.texts = (state.texts || []).filter(x => x.id !== t.id);
                selection = 'grid';
                commit();
                renderAll();
                toast(T.toastTextDeleted);
            });
        }

        $('imgBorderColor').addEventListener('input', () => {
            const o = selectedImage();
            if (!o) return;
            const color = $('imgBorderColor').value;
            o.borderColor = color;
            $('imgBorderColorHex').textContent = color;
            if (!(num(o.borderWidth, 0) > 0)) {
                o.borderWidth = 0.3;
                $('imgBorderWidth').value = '0.3';
            }
            $('btnImgBorderNone').classList.remove('active');
            const row = $('imgBorderColor').closest('.color-row');
            if (row) row.classList.remove('none-active');
            renderCanvas();
        });
        $('imgBorderColor').addEventListener('change', () => commit());
        $('imgBorderWidth').addEventListener('input', () => {
            if ($('imgBorderWidth').value.trim() === '') return;
            const o = selectedImage();
            if (!o) return;
            const v = Number($('imgBorderWidth').value);
            if (!isFinite(v) || v < 0) return;
            o.borderWidth = clamp(v, 0, 20);
            const hasBorder = o.borderWidth > 0;
            $('btnImgBorderNone').classList.toggle('active', !hasBorder);
            const row = $('imgBorderColor').closest('.color-row');
            if (row) row.classList.toggle('none-active', !hasBorder);
            renderCanvas();
        });
        $('imgBorderWidth').addEventListener('change', () => {
            const o = selectedImage();
            if (!o) return;
            o.borderWidth = round(clamp(num($('imgBorderWidth').value, 0), 0, 20), 2);
            syncImagePanel(o);
            renderCanvas();
            commit();
        });
        $('imgBorderDash').addEventListener('change', () => {
            const o = selectedImage();
            if (!o) return;
            const v = $('imgBorderDash').value;
            o.borderDash = v === 'dashed' || v === 'dotted' ? v : 'solid';
            if (!(num(o.borderWidth, 0) > 0)) o.borderWidth = 0.3;
            syncImagePanel(o);
            renderCanvas();
            commit();
        });
        $('btnImgBorderNone').addEventListener('click', () => {
            const o = selectedImage();
            if (!o) return;
            o.borderWidth = 0;
            syncImagePanel(o);
            renderCanvas();
            commit();
        });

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
            o.boxFx = 0;
            o.boxFy = 0;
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
            o.stretchX = 1;
            o.stretchY = 1;
            o.boxFx = 0;
            o.boxFy = 0;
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
            o.boxFx = 0;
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
            o.boxFy = 0;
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
        $('btnDeleteImage').addEventListener('click', deleteSelectedImage);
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