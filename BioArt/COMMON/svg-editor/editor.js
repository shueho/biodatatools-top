(function () {
    'use strict';

    const SVG_NS = 'http://www.w3.org/2000/svg';
    const LANG = window.EDITOR_LANG || (document.documentElement.lang.toLowerCase().startsWith('zh') ? 'zh' : 'en');
    const TEXTS = {
        zh: {
            newDoc: '新建画布',
            openSvg: '导入SVG',
            importImage: '导入图片',
            saveSvg: '导出SVG',
            undo: '撤销',
            redo: '重做',
            fit: '适应画布',
            grid: '网格',
            snap: '吸附',
            select: '选择',
            pan: '平移',
            rect: '矩形',
            ellipse: '椭圆',
            line: '直线',
            polygon: '多边形',
            path: '路径',
            text: '文本',
            image: '图片',
            raw: '矢量',
            group: '组合',
            ungroup: '取消组合',
            splitRaw: '拆分组合',
            groupItems: '项',
            expandGroup: '展开组合',
            collapseGroup: '折叠组合',
            importedGroup: '导入的SVG',
            artboard: '画板',
            artboardSub: '主画板',
            noSelection: '未选择对象',
            noSelectionSub: '点击画板或对象进行编辑',
            emptyLayers: '暂无元素，可用上方工具绘制或插入图片/SVG。',
            showLayer: '显示',
            hideLayer: '隐藏',
            dragLayer: '拖动调整顺序或分组',
            collapseObjects: '折叠对象栏',
            expandObjects: '展开对象栏',
            collapseInspector: '折叠属性栏',
            expandInspector: '展开属性栏',
            multiObjects: '多选对象',
            textGroup: '文本组',
            textDefault: '双击编辑文字',
            fillColor: '填充颜色',
            fillTextColor: '文字颜色',
            fontEmbedded: '嵌入字体',
            fontImported: '导入字体',
            fontLocal: '本地字体',
            fontCommon: '常用字体',
            fontCurrent: '当前字体',
            loadFonts: '读取本地字体',
            loadFontsLoading: '读取中…',
            loadFontsDone: '已读取本地字体',
            fontsLoading: '正在读取本地字体，请稍候…',
            fontsLoaded: '已读取{n}个本地字体',
            fontsReady: '本地字体已读取（{n}个）',
            fontsDenied: '未获得读取本地字体的权限',
            fontsUnsupported: '当前浏览器不支持读取全部本地字体',
            cmCut: '剪切',
            cmCopy: '复制',
            cmPaste: '粘贴',
            cmDuplicate: '创建副本',
            cmFront: '置于顶层',
            cmForward: '上移一层',
            cmBackward: '下移一层',
            cmBack: '置于底层',
            cmFlipH: '水平翻转',
            cmFlipV: '垂直翻转',
            cmGroup: '组合',
            cmUngroup: '取消组合',
            cmSplitRaw: '拆分组合',
            cmEditText: '编辑文本',
            cmMarkdownText: '转换为Markdown文本',
            cmPlainText: '转换为普通文本',
            cmSelectSame: '选择相同属性对象',
            sameAll: '全部属性',
            sameFill: '填充颜色',
            sameStroke: '轮廓颜色',
            sameStrokeWidth: '轮廓粗细',
            sameStrokeDash: '轮廓线型',
            sameOpacity: '不透明度',
            sameRadius: '圆角半径',
            sameArrows: '端点标记',
            sameFont: '字体',
            sameFontSize: '字号',
            sameFontWeight: '字重',
            sameFontStyle: '斜体样式',
            sameTextAnchor: '文字对齐',
            sameType: '对象类型',
            cmConvertSvg: '转换为SVG',
            cmDelete: '删除',
            cmSelectAll: '全选',
            cmFit: '适应画布',
            cmZoom100: '原始比例',
            cmShowGrid: '显示网格',
            cmHideGrid: '隐藏网格',
            toastNew: '已新建空白画布',
            toastOpened: '已导入SVG文件',
            toastOpenFail: '无法解析该SVG文件',
            toastCodeCopied: '已复制SVG代码',
            toastCodeCopyFail: '复制失败，请手动选择代码复制',
            toastCodeEmpty: 'SVG代码为空',
            codeLines: '行',
            codeLine: '行',
            svgCode: 'SVG代码',
            toastImported: '已嵌入图片',
            toastImportedSvg: '已插入可编辑SVG对象',
            toastImportedMany: '已嵌入{n}个图片、PDF或SVG对象',
            toastImportedFail: '无法读取该图片文件',
            toastPdfImporting: '正在读取PDF…',
            toastPdfImportFail: '无法读取该PDF文件',
            toastPdfSourceMissing: '找不到对应PDF源文件',
            toastPdfConverting: '正在加载PDF引擎并转换为SVG…',
            toastPdfEngineLoading: 'PDF引擎加载中，请稍候…',
            toastPdfConverted: '已转换为可编辑的SVG矢量对象',
            toastPdfConvertedBitmap: '复杂页面已转换为内嵌位图的SVG',
            toastPdfConvertFail: 'PDF转换SVG失败',
            pdfFormatLabel: '当前格式',
            pdfFormatBitmap: 'PDF位图',
            pdfFormatSvg: 'SVG矢量',
            pdfFormatSvgBitmap: 'SVG（位图回退）',
            btnPdfToSvg: '转换为SVG',
            pdfConverting: '转换中…',
            toastSaved: 'SVG文件已导出',
            toastDuplicate: '已复制对象',
            toastDeleted: '已删除对象',
            toastGrouped: '已组合所选对象',
            toastUngrouped: '已取消组合',
            toastSelectedSame: '已选择{n}个相同属性对象',
            toastSelectedSameBy: '已按“{attr}”选择{n}个对象',
            toastUngroup: '已拆分组合',
            toastPasted: '已粘贴对象',
            toastCopied: '已复制到剪贴板',
            toastMarkdownOn: '已转换为Markdown文本',
            toastMarkdownOff: '已转换为普通文本',
            toastUndo: '已撤销',
            toastRedo: '已重做',
            confirmNew: '新建画布将清空当前内容，是否继续？',
            confirmOpen: '导入SVG将替换当前主画板和内容，是否继续？',
            untitled: '未命名作品',
            objects: '个对象',
            selected: '已选',
            lock: '锁定',
            unlock: '解锁',
            cmLock: '锁定对象',
            cmUnlock: '解锁对象',
            cmEditPath: '编辑路径节点',
            cmEditPolygon: '编辑多边形顶点',
            toastLocked: '对象已锁定，请先解锁',
            toastLockDone: '已锁定对象',
            toastUnlocked: '已解锁对象',
            toastNodeEdit: '拖动节点 · 双击线段加点 · Delete删点 · Esc退出',
            toastNodeMin: '路径至少保留两个节点',
            toastPolygonNodeEdit: '拖动顶点 · 双击边添加顶点 · Delete删除顶点 · Esc退出',
            toastPolygonMin: '多边形至少保留三个顶点',
            polygonPanelTitle: '多边形绘制',
            polygonModeLabel: '绘制方式',
            polygonModeRegular: '正多边形（输入边数）',
            polygonModeManual: '手动选点',
            polygonSidesLabel: '边数',
            polygonHintTitle: '操作提示',
            polyHintRegular: '输入边数后，在画布拖动确定中心和大小；单击可放置默认大小。',
            polyHintManual: '依次点击添加顶点，右键、双击或回车完成；Backspace删除上一点，Esc取消。',
            toastCropOn: '裁剪模式已开启，选择图片后拖动边框进行裁剪',
            toastCropOff: '已退出裁剪模式',
            subArtboard: '子画板',
            alignTitle: '对齐',
            alignTo: '对齐到',
            alignToArtboard: '画板',
            alignToSubArtboard: '子画板',
            alignToSelection: '选区',
            toastSubArtboardAdded: '已添加子画板',
            toastSubArtboardWrapped: '已创建子画板并加入所选对象',
            toastNoSubArtboard: '请先添加子画板',
            cmAddSubArtboard: '添加子画板'
        },
        en: {
            newDoc: 'New Canvas',
            openSvg: 'Import SVG',
            importImage: 'Import Image',
            saveSvg: 'Export SVG',
            undo: 'Undo',
            redo: 'Redo',
            fit: 'Fit to Screen',
            grid: 'Grid',
            snap: 'Snap',
            select: 'Select',
            pan: 'Pan',
            rect: 'Rectangle',
            ellipse: 'Ellipse',
            line: 'Line',
            polygon: 'Polygon',
            path: 'Path',
            text: 'Text',
            image: 'Image',
            raw: 'Vector',
            group: 'Group',
            ungroup: 'Ungroup',
            splitRaw: 'Split Group',
            groupItems: 'items',
            expandGroup: 'Expand group',
            collapseGroup: 'Collapse group',
            importedGroup: 'Imported SVG',
            artboard: 'Artboard',
            artboardSub: 'Main artboard',
            noSelection: 'No selection',
            noSelectionSub: 'Click the artboard or an object to edit',
            emptyLayers: 'No objects yet. Draw with the tools above or insert an image / SVG.',
            showLayer: 'Show',
            hideLayer: 'Hide',
            dragLayer: 'Drag to reorder or move between groups',
            collapseObjects: 'Collapse object panel',
            expandObjects: 'Expand object panel',
            collapseInspector: 'Collapse properties panel',
            expandInspector: 'Expand properties panel',
            multiObjects: 'Multiple objects',
            textGroup: 'Text group',
            textDefault: 'Double-click to edit',
            fillColor: 'Fill color',
            fillTextColor: 'Text color',
            fontEmbedded: 'Embedded fonts',
            fontImported: 'Imported fonts',
            fontLocal: 'Local fonts',
            fontCommon: 'Common fonts',
            fontCurrent: 'Current font',
            loadFonts: 'Load local fonts',
            loadFontsLoading: 'Loading…',
            loadFontsDone: 'Local fonts loaded',
            fontsLoading: 'Loading local fonts, please wait…',
            fontsLoaded: '{n} local fonts loaded',
            fontsReady: '{n} local fonts already loaded',
            fontsDenied: 'Permission to read local fonts was not granted',
            fontsUnsupported: 'This browser cannot list all local fonts',
            cmCut: 'Cut',
            cmCopy: 'Copy',
            cmPaste: 'Paste',
            cmDuplicate: 'Duplicate',
            cmFront: 'Bring to Front',
            cmForward: 'Bring Forward',
            cmBackward: 'Send Backward',
            cmBack: 'Send to Back',
            cmFlipH: 'Flip Horizontal',
            cmFlipV: 'Flip Vertical',
            cmGroup: 'Group',
            cmUngroup: 'Ungroup',
            cmSplitRaw: 'Split Group',
            cmEditText: 'Edit Text',
            cmMarkdownText: 'Convert to Markdown Text',
            cmPlainText: 'Convert to Plain Text',
            cmSelectSame: 'Select Same',
            sameAll: 'All Attributes',
            sameFill: 'Fill Color',
            sameStroke: 'Stroke Color',
            sameStrokeWidth: 'Stroke Weight',
            sameStrokeDash: 'Stroke Style',
            sameOpacity: 'Opacity',
            sameRadius: 'Corner Radius',
            sameArrows: 'End Markers',
            sameFont: 'Font Family',
            sameFontSize: 'Font Size',
            sameFontWeight: 'Font Weight',
            sameFontStyle: 'Font Style',
            sameTextAnchor: 'Text Alignment',
            sameType: 'Object Type',
            cmConvertSvg: 'Convert to SVG',
            cmDelete: 'Delete',
            cmSelectAll: 'Select All',
            cmFit: 'Fit to Screen',
            cmZoom100: 'Actual Size',
            cmShowGrid: 'Show Grid',
            cmHideGrid: 'Hide Grid',
            toastNew: 'New blank canvas created',
            toastOpened: 'SVG file imported',
            toastOpenFail: 'Could not parse this SVG file',
            toastCodeCopied: 'SVG code copied',
            toastCodeCopyFail: 'Copy failed. Select the code and copy it manually.',
            toastCodeEmpty: 'SVG code is empty',
            codeLines: 'lines',
            codeLine: 'line',
            svgCode: 'SVG Code',
            toastImported: 'Image embedded',
            toastImportedSvg: 'Editable SVG objects inserted',
            toastImportedMany: '{n} images, PDF or SVG objects embedded',
            toastImportedFail: 'Could not read this image file',
            toastPdfImporting: 'Reading PDF…',
            toastPdfImportFail: 'Could not read this PDF file',
            toastPdfSourceMissing: 'PDF source not available',
            toastPdfConverting: 'Loading PDF engine and converting to SVG…',
            toastPdfEngineLoading: 'Loading PDF engine, please wait…',
            toastPdfConverted: 'Converted to editable SVG vector objects',
            toastPdfConvertedBitmap: 'Complex page converted to SVG with embedded bitmap',
            toastPdfConvertFail: 'PDF to SVG conversion failed',
            pdfFormatLabel: 'Current format',
            pdfFormatBitmap: 'PDF bitmap',
            pdfFormatSvg: 'SVG vector',
            pdfFormatSvgBitmap: 'SVG (bitmap fallback)',
            btnPdfToSvg: 'Convert to SVG',
            pdfConverting: 'Converting…',
            toastSaved: 'SVG file exported',
            toastDuplicate: 'Object duplicated',
            toastDeleted: 'Object deleted',
            toastGrouped: 'Selected objects grouped',
            toastUngrouped: 'Group removed',
            toastSelectedSame: '{n} objects with same attributes selected',
            toastSelectedSameBy: '{n} objects selected by “{attr}”',
            toastUngroup: 'Group split',
            toastPasted: 'Object pasted',
            toastCopied: 'Copied to clipboard',
            toastMarkdownOn: 'Converted to Markdown text',
            toastMarkdownOff: 'Converted to plain text',
            toastUndo: 'Undone',
            toastRedo: 'Redone',
            confirmNew: 'Creating a new canvas will clear the current content. Continue?',
            confirmOpen: 'Importing an SVG will replace the current main artboard and content. Continue?',
            untitled: 'untitled',
            objects: 'objects',
            selected: 'selected',
            lock: 'Lock',
            unlock: 'Unlock',
            cmLock: 'Lock',
            cmUnlock: 'Unlock',
            cmEditPath: 'Edit Path Nodes',
            cmEditPolygon: 'Edit Polygon Vertices',
            toastLocked: 'Object is locked. Unlock it first.',
            toastLockDone: 'Object locked',
            toastUnlocked: 'Object unlocked',
            toastNodeEdit: 'Drag nodes · Double-click segment to add · Delete removes · Esc exits',
            toastNodeMin: 'A path needs at least two nodes',
            toastPolygonNodeEdit: 'Drag vertices · Double-click an edge to add · Delete removes · Esc exits',
            toastPolygonMin: 'A polygon needs at least three vertices',
            polygonPanelTitle: 'Polygon',
            polygonModeLabel: 'Draw mode',
            polygonModeRegular: 'Regular polygon (sides)',
            polygonModeManual: 'Manual points',
            polygonSidesLabel: 'Sides',
            polygonHintTitle: 'How to draw',
            polyHintRegular: 'Enter the side count, then drag on the canvas to set center and size; click to place with default size.',
            polyHintManual: 'Click to add vertices; right-click, double-click or Enter finishes. Backspace removes the last point, Esc cancels.',
            toastCropOn: 'Crop mode on: select an image and drag the frame to crop',
            toastCropOff: 'Crop mode off',
            subArtboard: 'Sub-artboard',
            alignTitle: 'Align',
            alignTo: 'Align to',
            alignToArtboard: 'Artboard',
            alignToSubArtboard: 'Sub-artboard',
            alignToSelection: 'Selection',
            toastSubArtboardAdded: 'Sub-artboard added',
            toastSubArtboardWrapped: 'Sub-artboard created with selected objects',
            toastNoSubArtboard: 'Add a sub-artboard first',
            cmAddSubArtboard: 'Add Sub-artboard'
        }
    };
    const T = TEXTS[LANG];
    const NUM_SEP = LANG === 'zh' ? '' : ' ';

    const $ = id => document.getElementById(id);
    const svg = $('editorSvg');
    const scene = $('scene');
    const contentLayer = $('contentLayer');
    const overlayLayer = $('overlayLayer');
    const paperRect = $('paperRect');
    const paperClipRect = $('paperClipRect');
    const gridRect = $('gridRect');
    const gridPattern = $('gridPattern');
    const gridPath = $('gridPath');
    const importedDefs = $('importedDefs') || (function () {
        const d = document.createElementNS(SVG_NS, 'defs');
        d.id = 'importedDefs';
        svg.insertBefore(d, svg.firstChild);
        return d;
    })();
    const stageWrap = $('stageWrap');
    const inspector = $('inspector');
    const statusInfo = $('statusInfo');
    const zoomLabel = $('zoomLabel');
    const toolPalette = $('toolPalette');
    const layerList = $('layerList');
    const artboardRow = $('artboardRow');
    const artboardMeta = $('artboardMeta');
    const artboardPanel = $('artboardPanel');
    const inspectorTitle = $('inspectorTitle');
    const inspectorSub = $('inspectorSub');
    const inspectorMark = $('inspectorMark');
    const selectionPanel = $('selectionPanel');
    const subArtboardSection = $('subArtboardSection');
    const subFill = $('subFill');
    const subFillNone = $('subFillNone');
    const subFillOpacity = $('subFillOpacity');
    const subStroke = $('subStroke');
    const subStrokeNone = $('subStrokeNone');
    const subStrokeWidth = $('subStrokeWidth');
    const subStrokeDash = $('subStrokeDash');
    const appearanceSection = $('appearanceSection');
    const alignTargetSel = $('alignTarget');
    const textSection = $('textSection');
    const textBoxSection = $('textBoxSection');
    const textContentField = $('textContentField');
    const textFormatField = $('textFormatField');
    const propTextFormat = $('propTextFormat');
    const propName = $('propName');
    const propFontSize = $('propFontSize');
    const btnBold = $('btnBold');
    const btnItalic = $('btnItalic');
    const propFontFamily = $('propFontFamily');
    const propTextAnchor = $('propTextAnchor');
    const propTextVAlign = $('propTextVAlign');
    const textVAlignField = $('textVAlignField');
    const btnLoadFonts = $('btnLoadFonts');
    const contextMenu = $('contextMenu');
    const svgCodeModal = $('svgCodeModal');
    const helpModal = $('helpModal');
    const usageModal = $('usageModal');
    const donateModal = $('donateModal');
    const svgCodeText = $('svgCodeText');
    const svgCodeStatus = $('svgCodeStatus');
    const btnCopySvgCode = $('btnCopySvgCode');
    const btnApplySvgCode = $('btnApplySvgCode');
    const propRadiusField = $('propRadiusField');
    const fillField = $('fillField');
    const strokeField = $('strokeField');
    const strokeWidthField = $('strokeWidthField');
    const strokeDashField = $('strokeDashField');
    const opacityField = $('opacityField');
    const lineSection = $('lineSection');
    const propStrokeDash = $('propStrokeDash');
    const propStartArrow = $('propStartArrow');
    const propEndArrow = $('propEndArrow');
    const propMarkerSize = $('propMarkerSize');
    const propFill = $('propFill');
    const distGapH = $('distGapH');
    const distGapV = $('distGapV');
    const propStroke = $('propStroke');
    const propFillHex = $('propFillHex');
    const propStrokeHex = $('propStrokeHex');
    const fillRow = $('fillRow');
    const strokeRow = $('strokeRow');
    const propFillNone = $('propFillNone');
    const propStrokeNone = $('propStrokeNone');
    const fillFieldLabel = $('fillFieldLabel');
    const propBoxFill = $('propBoxFill');
    const propBoxFillHex = $('propBoxFillHex');
    const propBoxFillNone = $('propBoxFillNone');
    const boxFillRow = $('boxFillRow');
    const propBoxStroke = $('propBoxStroke');
    const propBoxStrokeHex = $('propBoxStrokeHex');
    const propBoxStrokeNone = $('propBoxStrokeNone');
    const boxStrokeRow = $('boxStrokeRow');
    const propBoxStrokeDash = $('propBoxStrokeDash');
    const docBg = $('docBg');
    const docBgHex = $('docBgHex');
    const docBgNone = $('docBgNone');
    const fileSvg = $('fileSvg');
    const fileImage = $('fileImage');
    const pdfSection = $('pdfSection');
    const pdfFormatValue = $('pdfFormatValue');
    const btnPdfToSvg = $('btnPdfToSvg');
    const editorToast = $('editorToast');
    const btnUndo = $('btnUndo');
    const btnRedo = $('btnRedo');
    const btnGroup = $('btnGroup');
    const btnUngroup = $('btnUngroup');
    const btnGrid = $('btnGrid');
    const btnSnap = $('btnSnap');
    const btnCrop = $('btnCrop');
    const polygonPanel = $('polygonPanel');
    const polygonModeSel = $('polygonMode');
    const polygonSidesInput = $('polygonSides');
    const polygonSidesField = $('polygonSidesField');
    const polygonHint = $('polygonHint');

    const state = {
        doc: { width: 1200, height: 800, background: '#ffffff' },
        objects: [],
        groups: [],
        selectedGroupId: null,
        artboardSelected: true,
        layerAnchor: null,
        selection: new Set(),
        tool: 'select',
        zoom: 1,
        pan: { x: 0, y: 0 },
        showGrid: true,
        snap: true,
        cropMode: false,
        alignTarget: 'artboard',
        enteredSubGroupId: null,
        polygonMode: 'regular',
        polygonSides: 5,
        gridSize: 20,
        draft: null,
        marquee: null,
        guides: { x: [], y: [] },
        nodeEdit: null
    };

    let uid = 0;
    let importSeq = 0;
    let history = [];
    let historyIndex = -1;
    let drag = null;
    let layerDrag = null;
    let spaceDown = false;
    let clipboard = [];
    let clipboardGroup = null;
    let collapsedMemory = {};
    let inlineEdit = null;
    const inlineTextEditor = document.createElement('textarea');
    inlineTextEditor.id = 'canvasTextEditor';
    inlineTextEditor.className = 'canvas-text-editor';
    inlineTextEditor.hidden = true;
    inlineTextEditor.spellcheck = false;
    inlineTextEditor.setAttribute('autocomplete', 'off');
    inlineTextEditor.setAttribute('aria-label', T.cmEditText);
    stageWrap.appendChild(inlineTextEditor);
    let toastTimer = null;
    const typeCounters = { rect: 0, ellipse: 0, line: 0, polygon: 0, path: 0, text: 0, image: 0, raw: 0, group: 0, subArtboard: 0 };
    const measureCanvas = document.createElement('canvas');
    const measureCtx = measureCanvas.getContext('2d');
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
        'YouYuan',
        'Hiragino Sans GB', 'Noto Sans CJK SC', 'Noto Serif CJK SC', 'Source Han Sans SC',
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
    const embeddedFontFamilies = new Set();
    const importedFontFamilies = new Set();
    const localFontFamilies = new Set();
    const registeredFontFaces = new Set();
    let localFontsState = 'idle';
    let localFontsPromise = null;
    let fontDataSignature = '';
    let contextPoint = null;
    let contextRawText = null;

    function clamp(value, min, max) {
        return Math.min(max, Math.max(min, value));
    }

    function deepCopy(value) {
        return JSON.parse(JSON.stringify(value));
    }

    function esc(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function round(value, digits) {
        const p = Math.pow(10, digits == null ? 2 : digits);
        return Math.round(Number(value) * p) / p;
    }

    function docUiScale() {
        const doc = state.doc || {};
        const sx = Number(doc.scaleX);
        const sy = Number(doc.scaleY);
        const hasX = isFinite(sx) && sx > 0 && Math.abs(sx - 1) > 1e-9;
        const hasY = isFinite(sy) && sy > 0 && Math.abs(sy - 1) > 1e-9;
        if (hasX && hasY) return (sx + sy) / 2;
        if (hasX) return sx;
        if (hasY) return sy;
        return 1;
    }

    function toUiUnits(value) {
        const n = Number(value);
        return round((isFinite(n) ? n : 0) * docUiScale(), 2);
    }

    function fromUiUnits(value) {
        const n = Number(value);
        return (isFinite(n) ? n : 0) / docUiScale();
    }

    function toHexColor(value, fallback) {
        const fb = fallback || '#dbeafe';
        if (!value) return fb;
        const v = String(value).trim().toLowerCase();
        if (v === 'none' || v === 'transparent') return 'none';
        if (/^#[0-9a-f]{6}$/.test(v)) return v;
        if (/^#[0-9a-f]{3}$/.test(v)) {
            return '#' + v[1] + v[1] + v[2] + v[2] + v[3] + v[3];
        }
        const m = v.match(/^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/);
        if (m) {
            return '#' + [m[1], m[2], m[3]].map(n => Number(n).toString(16).padStart(2, '0')).join('');
        }
        return fb;
    }

    function toast(message) {
        if (!editorToast) return;
        editorToast.textContent = message;
        editorToast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => editorToast.classList.remove('show'), 1800);
    }

    function cleanFontName(value) {
        return String(value || '').trim().replace(/^['"]+|['"]+$/g, '').trim();
    }

    function splitFontStack(value) {
        const names = [];
        let current = '';
        let quote = '';
        const text = String(value || '');
        for (let i = 0; i < text.length; i += 1) {
            const ch = text[i];
            if (quote) {
                if (ch === quote) quote = '';
                else current += ch;
            } else if (ch === '"' || ch === "'") {
                quote = ch;
            } else if (ch === ',') {
                if (current.trim()) names.push(current.trim());
                current = '';
            } else {
                current += ch;
            }
        }
        if (current.trim()) names.push(current.trim());
        return names.map(cleanFontName).filter(Boolean);
    }

    function addFontStackNames(value, target) {
        if (!target) return;
        splitFontStack(value).forEach(name => {
            if (!name || GENERIC_FONTS.indexOf(name.toLowerCase()) !== -1) return;
            target.add(name);
        });
    }

    function registerEmbeddedFontFaces(rules) {
        const dataRules = (rules || []).filter(rule => /@font-face/i.test(rule) && /url\(\s*['"]?data:/i.test(rule));
        if (!dataRules.length) return;
        let styleEl = document.getElementById('embeddedFontStyles');
        if (!styleEl) {
            styleEl = document.createElement('style');
            styleEl.id = 'embeddedFontStyles';
            document.head.appendChild(styleEl);
        }
        let changed = false;
        dataRules.forEach(rule => {
            const key = rule.replace(/\s+/g, ' ').trim();
            if (key && !registeredFontFaces.has(key)) {
                registeredFontFaces.add(key);
                changed = true;
            }
        });
        if (changed) styleEl.textContent = Array.from(registeredFontFaces).join('\n');
    }

    function collectFontsFromSvgText(svgText) {
        const text = String(svgText || '');
        const styleTexts = [];
        const attrValues = [];
        try {
            const parsed = new DOMParser().parseFromString(text, 'image/svg+xml');
            if (!parsed.querySelector('parsererror')) {
                parsed.querySelectorAll('style').forEach(el => styleTexts.push(el.textContent || ''));
                parsed.querySelectorAll('[font-family]').forEach(el => attrValues.push(el.getAttribute('font-family') || ''));
                parsed.querySelectorAll('[style]').forEach(el => {
                    const style = el.getAttribute('style') || '';
                    const matches = style.match(/font-family\s*:\s*([^;]+)/gi) || [];
                    matches.forEach(m => attrValues.push(m.replace(/^font-family\s*:\s*/i, '')));
                });
            }
        } catch (err) {
            if (!text) return;
        }
        const css = styleTexts.join('\n');
        const faceRules = css.match(/@font-face\s*\{[^}]*\}/gi) || [];
        faceRules.forEach(rule => {
            const m = rule.match(/font-family\s*:\s*([^;}{]+)/i);
            if (!m) return;
            const names = splitFontStack(m[1]);
            names.forEach(name => {
                embeddedFontFamilies.add(name);
                importedFontFamilies.add(name);
            });
        });
        registerEmbeddedFontFaces(faceRules);
        const cssDecls = css.match(/font-family\s*:\s*[^;}{]+/gi) || [];
        cssDecls.forEach(decl => addFontStackNames(decl.replace(/^font-family\s*:\s*/i, ''), importedFontFamilies));
        attrValues.forEach(value => addFontStackNames(value, importedFontFamilies));
    }

    function commonFontEntry(name) {
        return {
            value: name,
            label: LANG === 'zh' && COMMON_FONT_LABELS[name] ? COMMON_FONT_LABELS[name] : name
        };
    }

    function buildFontSelectHtml(current) {
        const allUsed = new Set();
        const pickUnique = list => {
            const out = [];
            list.forEach(item => {
                const entry = typeof item === 'string' ? { value: item, label: item } : item;
                if (!entry.value || allUsed.has(entry.value)) return;
                allUsed.add(entry.value);
                out.push(entry);
            });
            return out;
        };
        const common = pickUnique(DEFAULT_FONTS.concat(GENERIC_FONTS).map(commonFontEntry));
        const embedded = pickUnique(Array.from(embeddedFontFamilies).sort((a, b) => a.localeCompare(b)));
        const imported = pickUnique(Array.from(importedFontFamilies).sort((a, b) => a.localeCompare(b)));
        const local = pickUnique(Array.from(localFontFamilies).sort((a, b) => a.localeCompare(b)));
        const groups = [
            { label: T.fontCommon, fonts: common },
            { label: T.fontEmbedded, fonts: embedded },
            { label: T.fontImported, fonts: imported },
            { label: T.fontLocal + (local.length ? (LANG === 'zh' ? '（' + local.length + '）' : ' (' + local.length + ')') : ''), fonts: local }
        ];
        let html = '';
        groups.forEach(group => {
            if (!group.fonts.length) return;
            html += '<optgroup label="' + esc(group.label) + '">';
            group.fonts.forEach(font => {
                html += '<option value="' + esc(font.value) + '">' + esc(font.label) + '</option>';
            });
            html += '</optgroup>';
        });
        const cur = String(current || '').trim();
        if (cur && !allUsed.has(cur)) {
            html = '<optgroup label="' + esc(T.fontCurrent) + '"><option value="' + esc(cur) + '">' + esc(cur) + '</option></optgroup>' + html;
        }
        return html;
    }

    function populateFontSelect(current) {
        if (!propFontFamily) return;
        const cur = String(current || '').trim();
        const signature = [embeddedFontFamilies, importedFontFamilies, localFontFamilies]
            .map(set => Array.from(set).sort().join('\u0001'))
            .join('\u0002');
        if (signature === fontDataSignature && propFontFamily.options.length) {
            const exists = Array.from(propFontFamily.options).some(op => op.value === cur);
            if (!cur || exists) {
                propFontFamily.value = cur;
                return;
            }
        }
        fontDataSignature = signature;
        propFontFamily.innerHTML = buildFontSelectHtml(cur);
        if (cur) propFontFamily.value = cur;
        if (!propFontFamily.value && propFontFamily.options.length) propFontFamily.selectedIndex = 0;
    }

    function refreshFontOptions() {
        if (!propFontFamily || !textSection || textSection.hidden) return;
        if (document.activeElement === propFontFamily) return;
        const current = propFontFamily.value;
        populateFontSelect(current);
    }

    function updateLocalFontsButton() {
        if (!btnLoadFonts) return;
        if (localFontsState === 'loading') {
            btnLoadFonts.disabled = true;
            btnLoadFonts.textContent = T.loadFontsLoading;
        } else if (localFontsState === 'loaded') {
            btnLoadFonts.disabled = true;
            btnLoadFonts.textContent = T.loadFontsDone;
        } else {
            btnLoadFonts.disabled = false;
            btnLoadFonts.textContent = T.loadFonts;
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
                const name = cleanFontName(font && font.family);
                if (name) localFontFamilies.add(name);
            });
            localFontsState = 'loaded';
            updateLocalFontsButton();
            refreshFontOptions();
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

    function rawHasText(o) {
        return !!(o && o.type === 'raw' && /<text[\s>]/i.test(o.markup || ''));
    }

    function isTextEditableObject(o) {
        return !!(o && (o.type === 'text' || rawHasText(o)));
    }

    function getViewportSize() {
        return { w: svg.clientWidth || 900, h: svg.clientHeight || 600 };
    }

    function snapshot() {
        return deepCopy({
            doc: state.doc,
            objects: state.objects,
            groups: state.groups,
            importedDefs: importedDefs.innerHTML,
            importedDefsClass: importedDefs.getAttribute('class') || ''
        });
    }

    function resetHistory() {
        history = [snapshot()];
        historyIndex = 0;
        updateHistoryButtons();
    }

    function commit() {
        if (historyIndex < history.length - 1) history = history.slice(0, historyIndex + 1);
        history.push(snapshot());
        if (history.length > 80) history.shift();
        historyIndex = history.length - 1;
        updateHistoryButtons();
    }

    function restoreSnapshot(snap) {
        state.doc = deepCopy(snap.doc);
        state.objects = deepCopy(snap.objects);
        state.groups = deepCopy(snap.groups || []);
        state.groups.forEach(g => {
            if (Object.prototype.hasOwnProperty.call(collapsedMemory, g.id)) g.collapsed = !!collapsedMemory[g.id];
        });
        const groupIds = new Set(state.groups.map(g => g.id));
        if (state.selectedGroupId) {
            const sg = state.groups.find(g => g.id === state.selectedGroupId);
            if (!groupIds.has(state.selectedGroupId) || !sg || !groupDescendantObjectIds(sg).every(id => state.selection.has(id))) state.selectedGroupId = null;
        }
        importedDefs.innerHTML = snap.importedDefs || '';
        if (snap.importedDefsClass) importedDefs.setAttribute('class', snap.importedDefsClass);
        else importedDefs.removeAttribute('class');
        const valid = new Set(state.objects.map(o => o.id));
        state.selection = new Set([...state.selection].filter(id => valid.has(id)));
        state.draft = null;
        state.marquee = null;
        renderAll();
    }

    function undo() {
        if (historyIndex <= 0) return;
        historyIndex -= 1;
        restoreSnapshot(history[historyIndex]);
        updateHistoryButtons();
        toast(T.toastUndo);
    }

    function redo() {
        if (historyIndex >= history.length - 1) return;
        historyIndex += 1;
        restoreSnapshot(history[historyIndex]);
        updateHistoryButtons();
        toast(T.toastRedo);
    }

    function updateHistoryButtons() {
        if (btnUndo) btnUndo.disabled = historyIndex <= 0;
        if (btnRedo) btnRedo.disabled = historyIndex >= history.length - 1;
    }

    function nextId() {
        uid += 1;
        return 'o' + uid.toString(36) + '_' + Math.random().toString(36).slice(2, 6);
    }

    function defaultName(type) {
        typeCounters[type] = (typeCounters[type] || 0) + 1;
        const label = T[type] || type;
        return label + NUM_SEP + typeCounters[type];
    }

    function createObject(type, props) {
        const uiScale = docUiScale();
        const base = {
            id: nextId(),
            type: type,
            name: defaultName(type),
            x: 0,
            y: 0,
            w: 100,
            h: 80,
            rotation: 0,
            fill: '#dbeafe',
            stroke: '#4d86c6',
            strokeWidth: 2 / uiScale,
            strokeDash: 'solid',
            startArrow: false,
            endArrow: false,
            startMarker: 'none',
            endMarker: 'none',
            markerSize: 12 / uiScale,
            opacity: 1,
            hidden: false,
            flipX: false,
            flipY: false
        };
        if (type === 'rect') {
            base.radius = 0;
        } else if (type === 'ellipse') {
            base.fill = '#edf7ef';
            base.stroke = '#6fb08b';
        } else if (type === 'line') {
            base.fill = 'none';
            base.stroke = '#3d7cbd';
            base.strokeWidth = 3 / uiScale;
            base.revX = false;
            base.revY = false;
            base.h = 1;
        } else if (type === 'polygon') {
            base.points = [];
        } else if (type === 'path') {
            base.fill = 'none';
            base.stroke = '#3d7cbd';
            base.strokeWidth = 3 / uiScale;
            base.points = [];
        } else if (type === 'text') {
            base.fill = '#000000';
            base.stroke = 'none';
            base.strokeWidth = 0;
            base.text = T.textDefault;
            base.fontSize = 24 / uiScale;
            base.fontWeight = '400';
            base.fontStyle = 'normal';
            base.fontFamily = '"Microsoft YaHei", "Segoe UI", sans-serif';
            base.textAnchor = 'start';
            base.lineHeight = 1.25;
            base.letterSpacing = 0;
            base.markdown = false;
            base.boxFill = 'none';
            base.boxRadius = 0;
            base.boxAuto = true;
            base.textVAlign = 'top';
            base.w = 120;
            base.h = 30;
        } else if (type === 'image') {
            base.fill = 'none';
            base.stroke = 'none';
            base.strokeWidth = 0;
            base.href = '';
            base.isSvg = false;
            base.pdfSourceId = '';
            base.pdfRasterized = false;
            base.crop = { x: 0, y: 0, w: 1, h: 1 };
        } else if (type === 'raw') {
            base.fill = '#1f4068';
            base.stroke = 'none';
            base.strokeWidth = 0;
            base.markup = '';
            base.bx = 0;
            base.by = 0;
            base.bw = 1;
            base.bh = 1;
            base.scope = '';
            base.wrapperStyle = '';
            base.rawFill = null;
            base.rawStroke = null;
            base.rawStrokeWidth = null;
            base.fillOverride = false;
            base.strokeOverride = false;
            base.strokeWidthOverride = false;
            base.dashOverride = false;
            base.ancestorDepth = 0;
            base.textFontFamily = '';
            base.textFontSize = 12;
            base.textFontWeight = '400';
            base.textFontStyle = 'normal';
            base.textTextAnchor = 'start';
            base.fontFamilyOverride = false;
            base.fontSizeOverride = false;
            base.fontWeightOverride = false;
            base.fontStyleOverride = false;
            base.textAnchorOverride = false;
        }
        return Object.assign(base, props || {});
    }

    function selectedObjects() {
        return state.objects.filter(o => state.selection.has(o.id));
    }

    function groupById(id) {
        if (!id) return null;
        return state.groups.find(g => g.id === id) || null;
    }

    function groupOfObject(id) {
        return state.groups.find(g => g.childIds && g.childIds.indexOf(id) !== -1) || null;
    }

    function isSubArtboardGroup(g) {
        return !!(g && (g.kind === 'subartboard' || g.isSubArtboard));
    }

    function directChildGroups(container) {
        const pid = container ? container.id : null;
        return state.groups.filter(x => !isSubArtboardGroup(x) && (x.parentId || null) === pid);
    }

    function groupDescendantObjectIds(g, seen) {
        if (!g) return [];
        const visited = seen || new Set();
        if (visited.has(g.id)) return [];
        visited.add(g.id);
        const ids = [];
        (g.childIds || []).forEach(id => {
            if (ids.indexOf(id) === -1 && state.objects.some(o => o.id === id)) ids.push(id);
        });
        directChildGroups(g).forEach(cg => {
            groupDescendantObjectIds(cg, visited).forEach(id => {
                if (ids.indexOf(id) === -1) ids.push(id);
            });
        });
        return ids;
    }

    function isGroupDescendantOf(g, ancestorId) {
        if (!g || !ancestorId) return false;
        let cur = g;
        let guard = 0;
        while (cur && guard < 16) {
            if (cur.id === ancestorId) return true;
            cur = cur.parentId ? groupById(cur.parentId) : null;
            guard += 1;
        }
        return false;
    }

    function owningSubOfGroup(g) {
        if (!g) return null;
        if (isSubArtboardGroup(g)) return g;
        let cur = g;
        let guard = 0;
        while (cur && guard < 16) {
            if (isSubArtboardGroup(cur)) return cur;
            cur = cur.parentId ? groupById(cur.parentId) : null;
            guard += 1;
        }
        return null;
    }

    function owningSubOfObject(id) {
        return owningSubOfGroup(groupOfObject(id));
    }

    function subArtboardMemberIds(g) {
        if (!g) return [];
        return groupDescendantObjectIds(g);
    }

    function subArtboardGroups() {
        return state.groups.filter(isSubArtboardGroup);
    }

    function subArtboardBounds(g) {
        if (!g) return { x: 0, y: 0, w: 0, h: 0 };
        return {
            x: Number(g.x) || 0,
            y: Number(g.y) || 0,
            w: Math.max(1, Number(g.w) || 1),
            h: Math.max(1, Number(g.h) || 1)
        };
    }

    function findSubArtboardForBox(box) {
        if (!box) return null;
        const cx = box.x + box.w / 2;
        const cy = box.y + box.h / 2;
        let best = null;
        let bestArea = Infinity;
        subArtboardGroups().forEach(g => {
            if (g.hidden || g.locked) return;
            const b = subArtboardBounds(g);
            if (cx < b.x || cx > b.x + b.w || cy < b.y || cy > b.y + b.h) return;
            const area = b.w * b.h;
            if (area < bestArea) {
                bestArea = area;
                best = g;
            }
        });
        return best;
    }

    function attachNewObjectToSubArtboard(o) {
        if (!o) return null;
        const g = findSubArtboardForBox(objectBBox(o));
        if (!g) return null;
        if (g.childIds.indexOf(o.id) === -1) g.childIds.push(o.id);
        return g;
    }

    function selectCreatedObject(o, attached) {
        if (attached) {
            state.selection = groupSelectionSet(attached);
            state.selectedGroupId = attached.id;
            state.enteredSubGroupId = null;
            state.layerAnchor = 'g:' + attached.id;
        } else {
            state.selection = new Set([o.id]);
            state.selectedGroupId = null;
            state.enteredSubGroupId = null;
            state.layerAnchor = 'o:' + o.id;
        }
        state.artboardSelected = false;
    }

    function activeGroup() {
        const g = groupById(state.selectedGroupId);
        if (!g) return null;
        const ids = groupDescendantObjectIds(g);
        if (isSubArtboardGroup(g)) return ids.every(id => state.selection.has(id)) ? g : null;
        const hasAll = ids.length && ids.every(id => state.selection.has(id));
        return hasAll ? g : null;
    }

    function layerRowKey(row) {
        if (!row) return '';
        if (row.dataset.id) return 'o:' + row.dataset.id;
        if (row.dataset.groupId) return 'g:' + row.dataset.groupId;
        return '';
    }

    function groupSelectionSet(g) {
        if (!g) return new Set();
        return new Set(groupDescendantObjectIds(g).filter(id => state.objects.some(o => o.id === id)));
    }

    function groupDirectUnits(g) {
        const units = [];
        if (!g) return units;
        (g.childIds || []).forEach(id => {
            const o = state.objects.find(x => x.id === id);
            if (o) units.push({ kind: 'object', object: o });
        });
        directChildGroups(g).forEach(cg => units.push({ kind: 'group', group: cg }));
        return units;
    }

    function groupDirectUnitCount(g) {
        if (!g) return 0;
        return (g.childIds || []).filter(id => state.objects.some(o => o.id === id)).length + directChildGroups(g).length;
    }

    function selectionUnits() {
        const su = selectedUnits(state.selection);
        const units = [];
        su.groups.forEach(g => units.push({ kind: 'group', group: g }));
        su.objects.forEach(id => {
            const o = state.objects.find(x => x.id === id);
            if (o) units.push({ kind: 'object', object: o });
        });
        return units;
    }

    function unitBounds(unit) {
        if (!unit) return { x: 0, y: 0, w: 0, h: 0 };
        return unit.kind === 'group' ? groupBounds(unit.group) : objectBBox(unit.object);
    }

    function unitLocked(unit) {
        if (!unit) return true;
        return unit.kind === 'group' ? !!unit.group.locked : isObjectLocked(unit.object);
    }

    function translateUnit(unit, dx, dy) {
        if (!unit || (!dx && !dy)) return;
        if (unit.kind === 'object') {
            unit.object.x += dx;
            unit.object.y += dy;
            return;
        }
        const g = unit.group;
        if (!g) return;
        groupDescendantObjectIds(g).forEach(id => {
            const o = state.objects.find(x => x.id === id);
            if (!o) return;
            o.x += dx;
            o.y += dy;
        });
        state.groups.forEach(sg => {
            if (sg !== g && isSubArtboardGroup(sg) && isGroupDescendantOf(sg, g.id)) {
                sg.x += dx;
                sg.y += dy;
            }
        });
    }

    function selectedUnits(selectionSet) {
        const sel = selectionSet || state.selection;
        const normal = state.groups.filter(g => !isSubArtboardGroup(g));
        const full = [];
        normal.forEach(g => {
            const ids = groupDescendantObjectIds(g);
            if (ids.length && ids.every(id => sel.has(id))) full.push(g);
        });
        const fullIds = new Set(full.map(g => g.id));
        const top = full.filter(g => {
            let p = g.parentId;
            let guard = 0;
            while (p && guard < 16) {
                if (fullIds.has(p)) return false;
                p = (groupById(p) || {}).parentId || null;
                guard += 1;
            }
            return true;
        });
        const covered = new Set();
        top.forEach(g => groupDescendantObjectIds(g).forEach(id => covered.add(id)));
        const objects = [];
        state.objects.forEach(o => {
            if (sel.has(o.id) && !covered.has(o.id)) objects.push(o.id);
        });
        return { groups: top, objects: objects };
    }

    function normalizeGroups() {
        let guard = 0;
        while (guard < 60) {
            guard += 1;
            state.groups.forEach(g => {
                g.childIds = (g.childIds || []).filter(id => state.objects.some(o => o.id === id));
                if (!isSubArtboardGroup(g)) {
                    if (!g.parentId) {
                        g.parentId = null;
                    } else {
                        const p = groupById(g.parentId);
                        if (!p || p === g || isSubArtboardGroup(g) || isGroupDescendantOf(p, g.id)) g.parentId = null;
                    }
                }
            });
            let target = null;
            let onlyChildGroup = null;
            for (let i = 0; i < state.groups.length; i += 1) {
                const g = state.groups[i];
                if (isSubArtboardGroup(g)) continue;
                const kidsObj = g.childIds.length;
                const kidsGroups = directChildGroups(g);
                const total = kidsObj + kidsGroups.length;
                if (total <= 1) {
                    target = g;
                    if (kidsGroups.length === 1) onlyChildGroup = kidsGroups[0];
                    break;
                }
            }
            if (!target) break;
            if (onlyChildGroup) {
                onlyChildGroup.parentId = target.parentId || null;
            } else if (target.childIds.length === 1) {
                const parent = target.parentId ? groupById(target.parentId) : null;
                if (parent && parent.childIds.indexOf(target.childIds[0]) === -1) parent.childIds.push(target.childIds[0]);
            }
            const tid = target.id;
            state.groups = state.groups.filter(g => g.id !== tid);
            if (state.selectedGroupId === tid) state.selectedGroupId = null;
            if (state.layerAnchor === 'g:' + tid) state.layerAnchor = null;
            delete collapsedMemory[tid];
        }
    }

    function applyLayerRange(targetKey) {
        const from = state.layerAnchor;
        if (!from || !targetKey || !layerList) return false;
        const keys = Array.from(layerList.querySelectorAll('.layer-row')).map(layerRowKey).filter(Boolean);
        const a = keys.indexOf(from);
        const b = keys.indexOf(targetKey);
        if (a < 0 || b < 0) return false;
        const lo = Math.min(a, b);
        const hi = Math.max(a, b);
        const next = new Set();
        for (let i = lo; i <= hi; i += 1) {
            const key = keys[i];
            if (key.indexOf('o:') === 0) {
                const id = key.slice(2);
                if (state.objects.some(o => o.id === id)) next.add(id);
            } else if (key.indexOf('g:') === 0) {
                const g = groupById(key.slice(2));
                if (g) groupDescendantObjectIds(g).forEach(id => {
                    next.add(id);
                });
            }
        }
        if (!next.size) return false;
        state.selection = next;
        state.selectedGroupId = null;
        return true;
    }

    function groupChildOrder(g, fromTop, excludeId) {
        if (!g) return null;
        const set = new Set(groupDescendantObjectIds(g));
        const ids = state.objects.filter(o => set.has(o.id) && o.id !== excludeId).map(o => o.id);
        if (!ids.length) return null;
        return fromTop ? ids[ids.length - 1] : ids[0];
    }

    function refreshLayerGroupData() {
        normalizeGroups();
    }

    function resolveLayerDrop(e, info) {
        if (!layerList) return null;
        const lr = layerList.getBoundingClientRect();
        if (e.clientX < lr.left || e.clientX > lr.right || e.clientY < lr.top || e.clientY > lr.bottom) return null;
        const el = document.elementFromPoint(e.clientX, e.clientY);
        let row = el && el.closest ? el.closest('.layer-row') : null;
        if (row && !layerList.contains(row)) row = null;
        if (!row && el && el.closest) {
            const wrap = el.closest('.layer-children');
            if (wrap && layerList.contains(wrap)) {
                const rows = Array.from(wrap.querySelectorAll('.layer-row'));
                let best = null;
                let bestD = Infinity;
                rows.forEach(r => {
                    const rc = r.getBoundingClientRect();
                    const d = Math.abs(e.clientY - (rc.top + rc.height / 2));
                    if (d < bestD) {
                        bestD = d;
                        best = r;
                    }
                });
                row = best;
            }
        }
        if (!row) {
            const rows = Array.from(layerList.querySelectorAll('.layer-row'));
            if (!rows.length) return null;
            const first = rows[0].getBoundingClientRect();
            return { type: 'root', place: e.clientY < first.top ? 'top' : 'end', rowEl: null };
        }
        const rr = row.getBoundingClientRect();
        const rel = clamp((e.clientY - rr.top) / Math.max(1, rr.height), 0, 1);
        const isGroupRow = row.classList.contains('group-row');
        if (info.kind === 'group') {
            let targetGroupId = '';
            let targetRow = row;
            let place = rel < 0.5 ? 'before' : 'after';
            if (isGroupRow) {
                targetGroupId = row.dataset.groupId;
            } else {
                const objId = row.dataset.id;
                const pg = groupOfObject(objId);
                if (pg) {
                    targetGroupId = pg.id;
                    const pgRow = layerList.querySelector('.layer-row.group-row[data-group-id="' + pg.id + '"]');
                    if (pgRow && pgRow !== row) {
                        targetRow = pgRow;
                        const pr = pgRow.getBoundingClientRect();
                        place = e.clientY < pr.top + pr.height / 2 ? 'before' : 'after';
                    }
                } else {
                    if (objId === info.id) return null;
                    return { type: 'object', id: objId, place: place, rowEl: row };
                }
            }
            if (!targetGroupId || targetGroupId === info.id) return null;
            const tg = groupById(targetGroupId);
            const dragG = groupById(info.id);
            if (!tg || !dragG) return null;
            if (rel >= 0.28 && rel <= 0.72 && !isSubArtboardGroup(dragG) && tg !== dragG && !isGroupDescendantOf(tg, dragG.id)) {
                if (tg.locked) return null;
                return { type: 'group', id: targetGroupId, place: 'inside', rowEl: targetRow };
            }
            return { type: 'group', id: targetGroupId, place: place, rowEl: targetRow };
        }
        if (isGroupRow) {
            const gid = row.dataset.groupId;
            const g = groupById(gid);
            if (!g) return null;
            if (rel >= 0.28 && rel <= 0.72) {
                if (g.locked) return null;
                return { type: 'group', id: gid, place: 'inside', rowEl: row };
            }
            return { type: 'group', id: gid, place: rel < 0.28 ? 'before' : 'after', rowEl: row };
        }
        const targetId = row.dataset.id;
        if (!targetId || targetId === info.id) return null;
        const pg = groupOfObject(targetId);
        if (pg && pg.locked) return null;
        return { type: 'object', id: targetId, place: rel < 0.5 ? 'before' : 'after', rowEl: row };
    }

    function applyObjectLayerDrop(info, drop) {
        const o = state.objects.find(x => x.id === info.id);
        if (!o) return false;
        let targetGroup = null;
        let refId = null;
        let refPlace = '';
        let insideAppend = false;
        if (drop.type === 'object') {
            const target = state.objects.find(x => x.id === drop.id);
            if (!target) return false;
            targetGroup = groupOfObject(target.id);
            if (targetGroup && targetGroup.locked) return false;
            refId = drop.id;
            refPlace = drop.place;
        } else if (drop.type === 'group') {
            const g = groupById(drop.id);
            if (!g) return false;
            if (drop.place === 'inside') {
                if (g.locked) return false;
                targetGroup = g;
                refId = groupChildOrder(g, true, info.id);
                refPlace = 'before';
                if (!refId) {
                    if (isSubArtboardGroup(g)) insideAppend = true;
                    else return false;
                }
            } else {
                if (g.locked) return false;
                refId = groupChildOrder(g, drop.place === 'before', info.id);
                refPlace = drop.place;
                if (!refId) return false;
            }
        } else if (drop.type !== 'root') {
            return false;
        }
        if (refId && refId === info.id) return false;
        if (refId && !state.objects.some(x => x.id === refId)) return false;
        const oldGroup = groupOfObject(info.id);
        if (oldGroup && (!targetGroup || oldGroup.id !== targetGroup.id)) {
            oldGroup.childIds = oldGroup.childIds.filter(id => id !== info.id);
        }
        if (targetGroup && targetGroup.childIds.indexOf(info.id) === -1) {
            targetGroup.childIds.push(info.id);
        }
        refreshLayerGroupData();
        if (targetGroup && state.groups.indexOf(targetGroup) === -1) return false;
        const cur = state.objects.indexOf(o);
        if (cur >= 0) state.objects.splice(cur, 1);
        if (drop.type === 'root') {
            if (drop.place === 'top') state.objects.push(o);
            else state.objects.unshift(o);
        } else if (insideAppend) {
            state.objects.push(o);
        } else {
            const ref = state.objects.find(x => x.id === refId);
            if (!ref) return false;
            const ri = state.objects.indexOf(ref);
            const insertAt = refPlace === 'before' ? ri + 1 : ri;
            state.objects.splice(insertAt, 0, o);
        }
        if (targetGroup) {
            targetGroup.collapsed = false;
            collapsedMemory[targetGroup.id] = false;
        }
        state.selection = new Set([o.id]);
        state.selectedGroupId = null;
        state.layerAnchor = 'o:' + o.id;
        return true;
    }

    function applyGroupLayerDrop(info, drop) {
        const g = groupById(info.id);
        if (!g || g.locked) return false;
        if (drop.type === 'group' && (drop.id === g.id || isSubArtboardGroup(g))) return false;
        const allIds = groupDescendantObjectIds(g);
        if (!allIds.length) return false;
        if (drop.type === 'group' && drop.place === 'inside') {
            const tg = groupById(drop.id);
            if (!tg || tg === g || tg.locked || isSubArtboardGroup(g) || isGroupDescendantOf(tg, g.id)) return false;
            state.groups.forEach(x => {
                if (x === g) return;
                x.childIds = x.childIds.filter(id => g.childIds.indexOf(id) === -1);
            });
            g.parentId = tg.id;
            tg.collapsed = false;
            collapsedMemory[tg.id] = false;
            const block = state.objects.filter(o => allIds.indexOf(o.id) !== -1);
            state.objects = state.objects.filter(o => allIds.indexOf(o.id) === -1).concat(block);
            state.selection = groupSelectionSet(g);
            state.selectedGroupId = g.id;
            state.enteredSubGroupId = null;
            state.layerAnchor = 'g:' + g.id;
            normalizeGroups();
            return true;
        }
        if (drop.type === 'object' && g.childIds.indexOf(drop.id) !== -1) return false;
        const blockSet = new Set(allIds);
        let refId = null;
        let refPlace = '';
        if (drop.type === 'group') {
            const tg = groupById(drop.id);
            if (!tg || tg === g) return false;
            refId = groupChildOrder(tg, drop.place === 'before', null);
            refPlace = drop.place;
            if (!refId) return false;
        } else if (drop.type === 'object') {
            if (!state.objects.some(o => o.id === drop.id) || blockSet.has(drop.id)) return false;
            refId = drop.id;
            refPlace = drop.place;
        } else if (drop.type !== 'root') {
            return false;
        }
        const ref = refId ? state.objects.find(o => o.id === refId) : null;
        if (refId && (!ref || blockSet.has(refId))) return false;
        if (!isSubArtboardGroup(g)) {
            if (drop.type === 'root') {
                g.parentId = null;
            } else if (drop.type === 'group') {
                const tg2 = groupById(drop.id);
                if (tg2 && !isSubArtboardGroup(tg2) && tg2.parentId) g.parentId = tg2.parentId;
                else g.parentId = null;
            } else if (drop.type === 'object') {
                const pg = groupOfObject(drop.id);
                g.parentId = pg ? pg.id : null;
            }
        }
        const block = state.objects.filter(o => blockSet.has(o.id));
        state.objects = state.objects.filter(o => !blockSet.has(o.id));
        let insertAt = 0;
        if (drop.type === 'root') {
            insertAt = drop.place === 'top' ? state.objects.length : 0;
        } else {
            const ri = state.objects.indexOf(ref);
            insertAt = refPlace === 'before' ? ri + 1 : ri;
        }
        state.objects.splice(insertAt, 0, ...block);
        state.selection = groupSelectionSet(g);
        state.selectedGroupId = g.id;
        state.enteredSubGroupId = null;
        state.layerAnchor = 'g:' + g.id;
        normalizeGroups();
        return true;
    }

    function clearLayerDropStyles() {
        if (!layerList) return;
        layerList.querySelectorAll('.drop-before, .drop-after, .drop-inside').forEach(el => {
            el.classList.remove('drop-before', 'drop-after', 'drop-inside');
        });
    }

    function onLayerDragMove(e) {
        if (!layerDrag) return;
        const dx = e.clientX - layerDrag.startX;
        const dy = e.clientY - layerDrag.startY;
        if (!layerDrag.active) {
            if (Math.hypot(dx, dy) < 4) return;
            layerDrag.active = true;
            if (layerDrag.rowEl) layerDrag.rowEl.classList.add('layer-row-dragging');
            document.body.classList.add('layer-drag-active');
        }
        e.preventDefault();
        if (layerList) {
            const lr = layerList.getBoundingClientRect();
            if (e.clientY < lr.top + 26) layerList.scrollTop -= 8;
            else if (e.clientY > lr.bottom - 26) layerList.scrollTop += 8;
        }
        layerDrag.drop = resolveLayerDrop(e, layerDrag);
        clearLayerDropStyles();
        const drop = layerDrag.drop;
        if (drop && drop.rowEl) {
            drop.rowEl.classList.add(drop.place === 'inside' ? 'drop-inside' : (drop.place === 'before' ? 'drop-before' : 'drop-after'));
        }
    }

    function onLayerDragEnd(e) {
        if (!layerDrag) return;
        const info = layerDrag;
        const drop = info.active ? resolveLayerDrop(e, info) : null;
        layerDrag = null;
        if (info.rowEl) info.rowEl.classList.remove('layer-row-dragging');
        document.body.classList.remove('layer-drag-active');
        clearLayerDropStyles();
        if (!info.active || !drop) return;
        const changed = info.kind === 'group' ? applyGroupLayerDrop(info, drop) : applyObjectLayerDrop(info, drop);
        if (!changed) return;
        state.tool = 'select';
        state.draft = null;
        state.marquee = null;
        state.artboardSelected = false;
        state.nodeEdit = null;
        commit();
        renderAll();
    }

    function isObjectHidden(o) {
        if (!o || o.hidden) return true;
        let g = groupOfObject(o.id);
        let guard = 0;
        while (g && guard < 16) {
            if (g.hidden) return true;
            g = isSubArtboardGroup(g) ? null : (g.parentId ? groupById(g.parentId) : null);
            guard += 1;
        }
        return false;
    }

    function isObjectLocked(o) {
        if (!o || o.locked) return true;
        let g = groupOfObject(o.id);
        let guard = 0;
        while (g && guard < 16) {
            if (g.locked) return true;
            g = isSubArtboardGroup(g) ? null : (g.parentId ? groupById(g.parentId) : null);
            guard += 1;
        }
        return false;
    }

    function defaultGroupName() {
        typeCounters.group = (typeCounters.group || 0) + 1;
        return T.group + NUM_SEP + typeCounters.group;
    }

    function defaultSubArtboardName() {
        typeCounters.subArtboard = (typeCounters.subArtboard || 0) + 1;
        return T.subArtboard + NUM_SEP + typeCounters.subArtboard;
    }

    function groupBounds(group) {
        if (!group) return { x: 0, y: 0, w: 0, h: 0 };
        if (isSubArtboardGroup(group)) return subArtboardBounds(group);
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        groupDescendantObjectIds(group).forEach(id => {
            const o = state.objects.find(x => x.id === id);
            if (!o) return;
            const b = objectBBox(o);
            minX = Math.min(minX, b.x);
            minY = Math.min(minY, b.y);
            maxX = Math.max(maxX, b.x + b.w);
            maxY = Math.max(maxY, b.y + b.h);
        });
        if (!isFinite(minX)) return { x: 0, y: 0, w: 0, h: 0 };
        return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
    }

    function canGroupSelection() {
        const sel = selectedObjects();
        if (sel.length < 2) return false;
        if (sel.some(o => isObjectLocked(o))) return false;
        const units = selectedUnits(state.selection);
        return units.groups.length + units.objects.length >= 2;
    }

    function rotatePoint(px, py, cx, cy, deg) {
        const rad = (deg || 0) * Math.PI / 180;
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);
        const dx = px - cx;
        const dy = py - cy;
        return { x: cx + dx * cos - dy * sin, y: cy + dx * sin + dy * cos };
    }

    function objectCorners(o) {
        const cx = o.x + o.w / 2;
        const cy = o.y + o.h / 2;
        return [
            [o.x, o.y],
            [o.x + o.w, o.y],
            [o.x + o.w, o.y + o.h],
            [o.x, o.y + o.h]
        ].map(p => rotatePoint(p[0], p[1], cx, cy, o.rotation));
    }

    function lineEndpointArt(o, which) {
        const isStart = which === 'start';
        let px = isStart ? (o.revX ? o.w : 0) : (o.revX ? 0 : o.w);
        let py = isStart ? (o.revY ? o.h : 0) : (o.revY ? 0 : o.h);
        if (o.flipX) px = o.w - px;
        if (o.flipY) py = o.h - py;
        return rotatePoint(o.x + px, o.y + py, o.x + o.w / 2, o.y + o.h / 2, o.rotation || 0);
    }

    function setLineEndpoints(o, a, b) {
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        o.x = Math.min(a.x, b.x);
        o.y = Math.min(a.y, b.y);
        o.w = Math.max(0.001, Math.abs(dx));
        o.h = Math.max(0.001, Math.abs(dy));
        o.revX = dx < 0;
        o.revY = dy < 0;
        o.rotation = 0;
        o.flipX = false;
        o.flipY = false;
    }

    function objectBBox(o) {
        const cs = objectCorners(o);
        const xs = cs.map(p => p.x);
        const ys = cs.map(p => p.y);
        const minX = Math.min.apply(null, xs);
        const maxX = Math.max.apply(null, xs);
        const minY = Math.min.apply(null, ys);
        const maxY = Math.max.apply(null, ys);
        return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
    }

    function selectionBoundsArt() {
        const sel = selectedObjects();
        if (!sel.length) return { x: 0, y: 0, w: 0, h: 0 };
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        sel.forEach(o => {
            const b = objectBBox(o);
            minX = Math.min(minX, b.x);
            minY = Math.min(minY, b.y);
            maxX = Math.max(maxX, b.x + b.w);
            maxY = Math.max(maxY, b.y + b.h);
        });
        return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
    }

    function toScreen(p) {
        return { x: state.pan.x + p.x * state.zoom, y: state.pan.y + p.y * state.zoom };
    }

    function toArt(sx, sy) {
        return { x: (sx - state.pan.x) / state.zoom, y: (sy - state.pan.y) / state.zoom };
    }

    function isPointInArtboard(p) {
        return p.x >= 0 && p.y >= 0 && p.x <= state.doc.width && p.y <= state.doc.height;
    }

    function snapValue(v) {
        if (!state.snap || state.gridSize <= 0) return v;
        return Math.round(v / state.gridSize) * state.gridSize;
    }

    function snapPoint(p) {
        return { x: snapValue(p.x), y: snapValue(p.y) };
    }

    function parseMarkdownInline(src, acc) {
        const base = acc || {};
        const runs = [];
        let buf = '';
        let i = 0;
        const flush = () => {
            if (buf) {
                runs.push(Object.assign({}, base, { text: buf }));
                buf = '';
            }
        };
        while (i < src.length) {
            const ch = src[i];
            if (ch === '\\' && i + 1 < src.length) {
                buf += src[i + 1];
                i += 2;
                continue;
            }
            if (ch === '$') {
                if (src.startsWith('$$', i)) {
                    const end = src.indexOf('$$', i + 2);
                    if (end > i + 2) {
                        flush();
                        runs.push(Object.assign({}, base, { math: true, display: true, text: src.slice(i + 2, end) }));
                        i = end + 2;
                        continue;
                    }
                } else {
                    let end = -1;
                    for (let j = i + 1; j < src.length; j += 1) {
                        if (src[j] === '\\') {
                            j += 1;
                            continue;
                        }
                        if (src[j] === '$') {
                            end = j;
                            break;
                        }
                    }
                    if (end > i + 1) {
                        flush();
                        runs.push(Object.assign({}, base, { math: true, text: src.slice(i + 1, end) }));
                        i = end + 1;
                        continue;
                    }
                }
            }
            if (ch === '`') {
                const end = src.indexOf('`', i + 1);
                if (end > i + 1) {
                    flush();
                    runs.push(Object.assign({}, base, { code: true, text: src.slice(i + 1, end) }));
                    i = end + 1;
                    continue;
                }
            }
            if (src.startsWith('~~', i)) {
                const end = src.indexOf('~~', i + 2);
                if (end > i + 2) {
                    flush();
                    runs.push.apply(runs, parseMarkdownInline(src.slice(i + 2, end), Object.assign({}, base, { strike: true })));
                    i = end + 2;
                    continue;
                }
            }
            if (src.startsWith('***', i) || src.startsWith('___', i)) {
                const tok = src.slice(i, i + 3);
                const end = src.indexOf(tok, i + 3);
                if (end > i + 3) {
                    flush();
                    runs.push.apply(runs, parseMarkdownInline(src.slice(i + 3, end), Object.assign({}, base, { bold: true, italic: true })));
                    i = end + 3;
                    continue;
                }
            }
            if (src.startsWith('**', i) || src.startsWith('__', i)) {
                const tok = src.slice(i, i + 2);
                const end = src.indexOf(tok, i + 2);
                if (end > i + 2) {
                    flush();
                    runs.push.apply(runs, parseMarkdownInline(src.slice(i + 2, end), Object.assign({}, base, { bold: true })));
                    i = end + 2;
                    continue;
                }
            }
            if (ch === '*' || ch === '_') {
                const prev = i > 0 ? src[i - 1] : '';
                const openOk = ch === '*' || !/[A-Za-z0-9]/.test(prev);
                const end = src.indexOf(ch, i + 1);
                const nextAfter = end !== -1 ? (src[end + 1] || '') : '';
                const closeOk = end > i + 1 && (ch === '*' || !/[A-Za-z0-9]/.test(nextAfter));
                if (openOk && closeOk) {
                    flush();
                    runs.push.apply(runs, parseMarkdownInline(src.slice(i + 1, end), Object.assign({}, base, { italic: true })));
                    i = end + 1;
                    continue;
                }
            }
            if (ch === '[') {
                const m = src.slice(i).match(/^\[([^\]]+)\]\(([^)]+)\)/);
                if (m) {
                    flush();
                    runs.push(Object.assign({}, base, { underline: true, text: m[1] }));
                    i += m[0].length;
                    continue;
                }
            }
            buf += ch;
            i += 1;
        }
        flush();
        return runs;
    }

    const MATH_SYMBOLS = {
        alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ', vartheta: 'ϑ', iota: 'ι', kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', upsilon: 'υ', phi: 'φ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω',
        Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π', Sigma: 'Σ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
        times: '×', div: '÷', cdot: '·', pm: '±', mp: '∓', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', approx: '≈', equiv: '≡', propto: '∝', infty: '∞', partial: '∂', nabla: '∇', sum: '∑', prod: '∏', int: '∫', to: '→', rightarrow: '→', leftarrow: '←', leftrightarrow: '↔', Rightarrow: '⇒', uparrow: '↑', downarrow: '↓', degree: '°', circ: '∘', angle: '∠', perp: '⊥', parallel: '∥', in: '∈', notin: '∉', subset: '⊂', supset: '⊃', cup: '∪', cap: '∩', forall: '∀', exists: '∃', ldots: '…', cdots: '⋯', dots: '…', vdots: '⋮', ddots: '⋱', limits: '', nolimits: '', sin: 'sin', cos: 'cos', tan: 'tan', log: 'log', ln: 'ln', lg: 'lg', exp: 'exp', lim: 'lim', max: 'max', min: 'min', det: 'det', deg: 'deg', mod: 'mod'
    };

    function parseMathNodes(src) {
        const s = String(src == null ? '' : src);
        let i = 0;
        function skipWs() {
            while (i < s.length && /\s/.test(s[i])) i += 1;
        }
        function readCommand() {
            i += 1;
            if (i >= s.length) return '';
            if (/[A-Za-z]/.test(s[i])) {
                const start = i;
                while (i < s.length && /[A-Za-z]/.test(s[i])) i += 1;
                return s.slice(start, i);
            }
            return s[i++];
        }
        function readGroupRaw() {
            skipWs();
            if (s[i] === '{') {
                i += 1;
                const start = i;
                let depth = 1;
                while (i < s.length) {
                    if (s[i] === '{') depth += 1;
                    else if (s[i] === '}') {
                        depth -= 1;
                        if (depth === 0) break;
                    }
                    i += 1;
                }
                const out = s.slice(start, i);
                if (s[i] === '}') i += 1;
                return out;
            }
            return s[i++] || '';
        }
        function readGroupNodes() {
            skipWs();
            if (s[i] === '{') {
                i += 1;
                const nodes = parseUntil('}');
                if (s[i] === '}') i += 1;
                return nodes;
            }
            const atom = readAtom();
            return atom ? [atom] : [];
        }
        function readAtom() {
            skipWs();
            if (i >= s.length) return null;
            const ch = s[i];
            if (ch === '{') {
                i += 1;
                const nodes = parseUntil('}');
                if (s[i] === '}') i += 1;
                return { kind: 'group', nodes };
            }
            if (ch === '\\') {
                const cmd = readCommand();
                if (cmd === 'frac' || cmd === 'dfrac' || cmd === 'tfrac') {
                    const num = readGroupNodes();
                    const den = readGroupNodes();
                    return { kind: 'frac', num, den };
                }
                if (cmd === 'sqrt') {
                    skipWs();
                    if (s[i] === '[') {
                        while (i < s.length && s[i] !== ']') i += 1;
                        if (s[i] === ']') i += 1;
                    }
                    return { kind: 'sqrt', body: readGroupNodes() };
                }
                if (cmd === 'overline' || cmd === 'bar') {
                    return { kind: 'overline', body: readGroupNodes() };
                }
                if (cmd === 'vec' || cmd === 'overrightarrow') {
                    return { kind: 'vec', body: readGroupNodes() };
                }
                if (cmd === 'mathbf' || cmd === 'bf' || cmd === 'boldsymbol') {
                    return { kind: 'bold', nodes: readGroupNodes() };
                }
                if (cmd === 'begin') {
                    const env = readGroupRaw().trim();
                    const endTok = '\\end{' + env + '}';
                    const end = s.indexOf(endTok, i);
                    const raw = end >= 0 ? s.slice(i, end) : s.slice(i);
                    i = end >= 0 ? end + endTok.length : s.length;
                    const rowParts = raw.indexOf('\\\\') >= 0 ? raw.split('\\\\') : (raw.indexOf('\\ ') >= 0 ? raw.split('\\ ') : raw.split('\n'));
                    const rows = rowParts.map(rp => rp.split('&').map(c => parseMathNodes(c.trim()))).filter(r => r.length && r.some(c => c.length));
                    return { kind: 'env', env, rows };
                }
                if (cmd === 'text' || cmd === 'mathrm' || cmd === 'operatorname') {
                    return { kind: 'text', text: readGroupRaw(), upright: true };
                }
                if (cmd === 'left' || cmd === 'right') {
                    skipWs();
                    if (s[i] === '\\') {
                        const dcmd = readCommand();
                        const dsym = MATH_SYMBOLS[dcmd];
                        return { kind: 'text', text: dsym != null ? dsym : dcmd };
                    }
                    const d = s[i++] || '';
                    return { kind: 'text', text: d === '.' ? '' : d };
                }
                if (cmd === 'quad' || cmd === 'qquad') return { kind: 'text', text: '  ' };
                if (cmd === ',' || cmd === ';' || cmd === ':' || cmd === '!' || cmd === '\\') return { kind: 'text', text: ' ' };
                const sym = MATH_SYMBOLS[cmd];
                if (sym != null) return { kind: 'text', text: sym };
                return { kind: 'text', text: cmd };
            }
            i += 1;
            return { kind: 'text', text: ch === '-' ? '−' : ch };
        }
        function parseUntil(stop) {
            const nodes = [];
            while (i < s.length) {
                skipWs();
                if (stop && s[i] === stop) break;
                if (s[i] === '}' && !stop) {
                    i += 1;
                    continue;
                }
                if (s[i] === '_' || s[i] === '^') {
                    const op = s[i++];
                    const operand = readGroupNodes();
                    const prev = nodes.length ? nodes.pop() : null;
                    const field = op === '_' ? 'sub' : 'sup';
                    if (prev && prev.kind === 'script' && !prev[field]) {
                        prev[field] = operand;
                        nodes.push(prev);
                    } else {
                        nodes.push({ kind: 'script', base: prev ? [prev] : [], sub: op === '_' ? operand : null, sup: op === '^' ? operand : null });
                    }
                    continue;
                }
                const atom = readAtom();
                if (!atom) break;
                nodes.push(atom);
            }
            return nodes;
        }
        return parseUntil(null);
    }

    function layoutMathSeq(nodes, size, style) {
        const baseWeight = style && style.weight ? style.weight : '400';
        const baseStyle = style && style.style ? style.style : 'normal';
        const baseFamily = style && style.family ? style.family : 'sans-serif';
        const atoms = [];
        const lines = [];
        let cursor = 0;
        let height = size;
        const measureAtom = (text, atomSize, atomStyle) => {
            measureCtx.font = atomStyle + ' ' + baseWeight + ' ' + atomSize + 'px ' + baseFamily;
            return measureCtx.measureText(text).width;
        };
        const place = (res, dx, dy) => {
            res.atoms.forEach(a => atoms.push({ text: a.text, x: a.x + dx, dy: a.dy + dy, size: a.size, weight: a.weight, style: a.style, family: a.family }));
            res.lines.forEach(l => lines.push({ x1: l.x1 + dx, x2: l.x2 + dx, y: l.y + dy }));
        };
        (nodes || []).forEach(node => {
            if (!node) return;
            if (node.kind === 'text') {
                const text = node.text || '';
                if (!text) return;
                const st = node.upright ? 'normal' : baseStyle;
                const w = measureAtom(text, size, st);
                atoms.push({ text, x: cursor, dy: 0, size, weight: baseWeight, style: st, family: baseFamily });
                cursor += w;
                height = Math.max(height, size);
                return;
            }
            if (node.kind === 'group') {
                const r = layoutMathSeq(node.nodes, size, style);
                place(r, cursor, 0);
                cursor += r.width;
                height = Math.max(height, r.height);
                return;
            }
            if (node.kind === 'script') {
                const rb = layoutMathSeq(node.base, size, style);
                place(rb, cursor, 0);
                cursor += rb.width;
                height = Math.max(height, rb.height);
                const ss = size * 0.68;
                let subW = 0;
                let supW = 0;
                if (node.sub && node.sub.length) {
                    const rs = layoutMathSeq(node.sub, ss, style);
                    place(rs, cursor, size * 0.5);
                    subW = rs.width;
                    height = Math.max(height, size * 0.5 + rs.height);
                }
                if (node.sup && node.sup.length) {
                    const rs = layoutMathSeq(node.sup, ss, style);
                    place(rs, cursor, -size * 0.12);
                    supW = rs.width;
                }
                cursor += Math.max(subW, supW);
                return;
            }
            if (node.kind === 'frac') {
                const ss = size * 0.68;
                const rn = layoutMathSeq(node.num, ss, style);
                const rd = layoutMathSeq(node.den, ss, style);
                const pad = size * 0.12;
                const fw = Math.max(rn.width, rd.width) + pad * 2;
                place(rn, cursor + (fw - rn.width) / 2, 0);
                place(rd, cursor + (fw - rd.width) / 2, size * 0.62);
                lines.push({ x1: cursor + pad * 0.4, x2: cursor + fw - pad * 0.4, y: size * 0.56 });
                cursor += fw;
                height = Math.max(height, size * 0.62 + rd.height);
                return;
            }
            if (node.kind === 'sqrt') {
                const radW = Math.max(size * 0.55, measureAtom('√', size, baseStyle));
                atoms.push({ text: '√', x: cursor, dy: 0, size, weight: baseWeight, style: baseStyle, family: baseFamily });
                const bodyStart = cursor + radW;
                const rb = layoutMathSeq(node.body, size, style);
                place(rb, bodyStart, size * 0.06);
                cursor = bodyStart + rb.width;
                height = Math.max(height, rb.height + size * 0.06);
                if (rb.width > 0) lines.push({ x1: bodyStart, x2: cursor, y: size * 0.08 });
                return;
            }
            if (node.kind === 'overline') {
                const rb = layoutMathSeq(node.body, size, style);
                place(rb, cursor, 0);
                if (rb.width > 0) lines.push({ x1: cursor, x2: cursor + rb.width, y: size * 0.08 });
                cursor += rb.width;
                height = Math.max(height, rb.height);
                return;
            }
            if (node.kind === 'vec') {
                const rb = layoutMathSeq(node.body, size, style);
                place(rb, cursor, 0);
                const arrowSize = size * 0.7;
                const arrowW = measureAtom('→', arrowSize, baseStyle);
                atoms.push({ text: '→', x: cursor + Math.max(0, (rb.width - arrowW) / 2), dy: -size * 0.34, size: arrowSize, weight: baseWeight, style: baseStyle, family: baseFamily });
                cursor += rb.width;
                height = Math.max(height, rb.height);
                return;
            }
            if (node.kind === 'bold') {
                const r = layoutMathSeq(node.nodes, size, { weight: '700', style: style.style, family: style.family });
                place(r, cursor, 0);
                cursor += r.width;
                height = Math.max(height, r.height);
                return;
            }
            if (node.kind === 'env') {
                const env = node.env || 'matrix';
                const rows = node.rows || [];
                const colCount = Math.max(1, ...rows.map(r => r.length));
                const cellRes = rows.map(row => {
                    const out = [];
                    for (let c = 0; c < colCount; c += 1) out.push(layoutMathSeq(row[c] || [], size, style));
                    return out;
                });
                const colWidths = new Array(colCount).fill(0);
                cellRes.forEach(row => row.forEach((res, c) => { colWidths[c] = Math.max(colWidths[c], res.width); }));
                const rowHeights = cellRes.map(row => Math.max(size * 1.2, ...row.map(res => res.height)));
                const colGap = size * 0.65;
                const rowGap = size * 0.28;
                const gridW = colWidths.reduce((a, b) => a + b, 0) + colGap * Math.max(0, colCount - 1);
                const gridH = rowHeights.reduce((a, b) => a + b, 0) + rowGap * Math.max(0, rows.length - 1);
                let leftW = 0;
                let rightGlyph = '';
                let leftGlyph = '';
                if (env === 'cases') {
                    leftGlyph = '{';
                } else if (env === 'pmatrix') {
                    leftGlyph = '(';
                    rightGlyph = ')';
                } else if (env === 'bmatrix') {
                    leftGlyph = '[';
                    rightGlyph = ']';
                } else if (env === 'Bmatrix') {
                    leftGlyph = '{';
                    rightGlyph = '}';
                } else if (env === 'vmatrix') {
                    leftGlyph = '|';
                    rightGlyph = '|';
                } else if (env === 'Vmatrix') {
                    leftGlyph = '‖';
                    rightGlyph = '‖';
                }
                const delimSize = Math.max(size * 1.35, gridH * 1.08);
                if (leftGlyph) {
                    leftW = measureAtom(leftGlyph, delimSize, baseStyle) * 0.92;
                    atoms.push({ text: leftGlyph, x: cursor, dy: 0, size: delimSize, weight: baseWeight, style: baseStyle, family: baseFamily });
                }
                const gridStart = cursor + leftW + (leftGlyph ? size * 0.18 : 0);
                let rowTop = 0;
                cellRes.forEach((row, r) => {
                    let colX = 0;
                    row.forEach((res, c) => {
                        const cw = colWidths[c] || 0;
                        const cx = gridStart + colX + (cw - res.width) / 2;
                        place(res, cx, rowTop + Math.max(0, (rowHeights[r] - res.height) / 2));
                        colX += cw + colGap;
                    });
                    rowTop += rowHeights[r] + rowGap;
                });
                cursor = gridStart + gridW;
                if (rightGlyph) {
                    const rw = measureAtom(rightGlyph, delimSize, baseStyle);
                    atoms.push({ text: rightGlyph, x: cursor + size * 0.12, dy: 0, size: delimSize, weight: baseWeight, style: baseStyle, family: baseFamily });
                    cursor += size * 0.12 + rw;
                }
                height = Math.max(height, gridH);
            }
        });
        return { atoms, lines, width: cursor, height };
    }

    function splitMarkdownTableLine(line) {
        let s = String(line || '').trim();
        if (s.startsWith('|')) s = s.slice(1);
        if (s.endsWith('|')) s = s.slice(0, -1);
        const cells = [];
        let cur = '';
        let inCode = false;
        let inMath = false;
        for (let i = 0; i < s.length; i += 1) {
            const ch = s[i];
            if (ch === '\\' && i + 1 < s.length) {
                cur += ch + s[i + 1];
                i += 1;
                continue;
            }
            if (ch === '`') {
                inCode = !inCode;
                cur += ch;
                continue;
            }
            if (ch === '$' && !inCode) {
                inMath = !inMath;
                cur += ch;
                continue;
            }
            if (ch === '|' && !inCode && !inMath) {
                cells.push(cur.trim());
                cur = '';
                continue;
            }
            cur += ch;
        }
        cells.push(cur.trim());
        return cells;
    }

    function isMarkdownTableDelimiter(line) {
        if (!line || line.indexOf('-') < 0 || line.indexOf('|') < 0) return false;
        const cells = splitMarkdownTableLine(line);
        return cells.length > 0 && cells.every(c => /^:?-{3,}:?$/.test(c.trim()));
    }

    function parseMarkdownLines(o) {
        const text = String(o.text == null ? '' : o.text).replace(/\r\n?/g, '\n');
        const rawLines = text.split('\n');
        const out = [];
        const headingScales = [1.55, 1.35, 1.2, 1.1, 1.03, 1];
        let fence = false;
        let idx = 0;
        while (idx < rawLines.length) {
            const line = rawLines[idx].replace(/\t/g, '    ');
            if (/^\s{0,3}```/.test(line)) {
                fence = !fence;
                idx += 1;
                continue;
            }
            if (fence) {
                out.push({ type: 'line', runs: [{ text: line || ' ', code: true }], scale: 1, lineHeightFactor: 1.15 });
                idx += 1;
                continue;
            }
            if (!line.trim()) {
                out.push({ type: 'line', runs: [{ text: ' ' }], scale: 1, empty: true });
                idx += 1;
                continue;
            }
            if (/^\s{0,3}\$\$/.test(line)) {
                const rest = line.replace(/^\s{0,3}\$\$/, '');
                const close = rest.indexOf('$$');
                let content = '';
                if (close >= 0) {
                    content = rest.slice(0, close);
                    idx += 1;
                } else {
                    const parts = [rest];
                    idx += 1;
                    while (idx < rawLines.length) {
                        const rl = rawLines[idx].replace(/\t/g, '    ');
                        const p = rl.indexOf('$$');
                        if (p >= 0) {
                            parts.push(rl.slice(0, p));
                            idx += 1;
                            break;
                        }
                        parts.push(rl);
                        idx += 1;
                    }
                    content = parts.join(' ');
                }
                out.push({ type: 'math', text: content.trim() });
                continue;
            }
            if (line.indexOf('|') >= 0 && idx + 1 < rawLines.length && isMarkdownTableDelimiter(rawLines[idx + 1])) {
                const header = splitMarkdownTableLine(line).map(c => parseMarkdownInline(c, { bold: true }));
                const delimiter = splitMarkdownTableLine(rawLines[idx + 1]);
                const aligns = delimiter.map(c => {
                    const s = c.trim();
                    if (/^:.*:$/.test(s)) return 'center';
                    if (/:$/.test(s)) return 'right';
                    return 'left';
                });
                let colCount = Math.max(header.length, delimiter.length);
                const rows = [];
                let j = idx + 2;
                while (j < rawLines.length) {
                    const rl = rawLines[j];
                    if (!rl.trim() || rl.indexOf('|') < 0) break;
                    if (/^\s{0,3}(#{1,6}\s|>|```)/.test(rl)) break;
                    rows.push(splitMarkdownTableLine(rl).map(c => parseMarkdownInline(c, {})));
                    j += 1;
                }
                while (header.length < colCount) header.push([]);
                rows.forEach(r => { while (r.length < colCount) r.push([]); if (r.length > colCount) r.length = colCount; });
                out.push({ type: 'table', header, rows, colCount, aligns });
                idx = j;
                continue;
            }
            if (/^\s{0,3}((-\s*){3,}|(\*\s*){3,}|(_\s*){3,})$/.test(line)) {
                out.push({ type: 'line', runs: [{ text: '────────────' }], scale: 1 });
                idx += 1;
                continue;
            }
            const hm = line.match(/^\s{0,3}(#{1,6})\s+(.*?)\s*#*\s*$/);
            if (hm) {
                out.push({
                    type: 'line',
                    runs: parseMarkdownInline(hm[2], { bold: true }),
                    scale: headingScales[hm[1].length - 1] || 1,
                    bold: true,
                    heading: hm[1].length,
                    lineHeightFactor: 1.15
                });
                idx += 1;
                continue;
            }
            const qm = line.match(/^\s{0,3}>\s?(.*)$/);
            if (qm) {
                const runs = parseMarkdownInline(qm[1], {});
                runs.unshift({ text: '▍ ' });
                out.push({ type: 'line', runs: runs, scale: 1 });
                idx += 1;
                continue;
            }
            const tm = line.match(/^(\s*)[-*+]\s+\[([ xX])\]\s+(.*)$/);
            if (tm) {
                const indent = Math.min(4, Math.floor(tm[1].length / 2));
                out.push({
                    type: 'line',
                    runs: [{ text: '\u00A0\u00A0'.repeat(indent) + (tm[2] === ' ' ? '☐ ' : '☑ ') }].concat(parseMarkdownInline(tm[3], {})),
                    scale: 1
                });
                idx += 1;
                continue;
            }
            const um = line.match(/^(\s*)[-*+]\s+(.*)$/);
            if (um) {
                const indent = Math.min(4, Math.floor(um[1].length / 2));
                out.push({
                    type: 'line',
                    runs: [{ text: '\u00A0\u00A0'.repeat(indent) + '• ' }].concat(parseMarkdownInline(um[2], {})),
                    scale: 1
                });
                idx += 1;
                continue;
            }
            const om = line.match(/^(\s*)(\d+)[.)]\s+(.*)$/);
            if (om) {
                const indent = Math.min(4, Math.floor(om[1].length / 2));
                out.push({
                    type: 'line',
                    runs: [{ text: '\u00A0\u00A0'.repeat(indent) + om[2] + '. ' }].concat(parseMarkdownInline(om[3], {})),
                    scale: 1
                });
                idx += 1;
                continue;
            }
            out.push({ type: 'line', runs: parseMarkdownInline(line, {}), scale: 1 });
            idx += 1;
        }
        if (!out.length) out.push({ type: 'line', runs: [], scale: 1, empty: true });
        return out;
    }

    function layoutMarkdownRuns(o, runs, size, lineBold, spacingScale) {
        const baseWeight = String(o.fontWeight || '400');
        const baseWeightNum = parseInt(baseWeight, 10) || 400;
        const baseBold = baseWeightNum >= 600;
        const baseItalic = /italic|oblique/i.test(String(o.fontStyle || 'normal'));
        const baseFamily = o.fontFamily || 'sans-serif';
        const spacing = Number(o.letterSpacing) || 0;
        const sScale = spacingScale == null ? 1 : spacingScale;
        let mathH = 0;
        const list = (runs || []).map(run => {
            const bold = !!(run.bold || lineBold || baseBold);
            const italic = !!(run.italic || baseItalic);
            const weight = bold ? (baseWeightNum >= 600 ? baseWeight : '700') : baseWeight;
            const style = italic ? 'italic' : String(o.fontStyle || 'normal');
            const family = run.code ? '"Consolas", "Courier New", monospace' : baseFamily;
            if (run.math) {
                const m = layoutMathSeq(parseMathNodes(run.text || ''), size, { weight, style, family });
                mathH = Math.max(mathH, m.height);
                return { math: true, m, w: m.width, size, run };
            }
            const text = run.text || '';
            measureCtx.font = style + ' ' + weight + ' ' + size + 'px ' + family;
            const w = measureCtx.measureText(text).width + Math.max(0, text.length - 1) * spacing * sScale;
            return { text, weight, style, family, w, size, run };
        });
        return { runs: list, width: list.reduce((a, r) => a + r.w, 0), mathHeight: mathH };
    }

    function markdownTextLayout(o) {
        const baseSize = Number(o.fontSize) || 24;
        const baseLH = clamp(Number(o.lineHeight) || 1.25, 0.5, 5);
        const blocks = parseMarkdownLines(o);
        let totalH = 0;
        let maxW = 1;
        const items = [];
        blocks.forEach(block => {
            if (block.type === 'table') {
                const cellSize = baseSize * 0.9;
                const padX = cellSize * 0.55;
                const rowH = cellSize * 1.6;
                const colCount = Math.max(1, block.colCount || 1);
                const colWidths = new Array(colCount).fill(cellSize * 1.8);
                const layoutRow = cells => {
                    const row = [];
                    for (let c = 0; c < colCount; c += 1) {
                        const lr = layoutMarkdownRuns(o, (cells && cells[c]) || [], cellSize, false, cellSize / baseSize);
                        colWidths[c] = Math.max(colWidths[c], lr.width + padX * 2);
                        row.push(lr);
                    }
                    return row;
                };
                const header = layoutRow(block.header);
                const rows = block.rows.map(layoutRow);
                const width = colWidths.reduce((a, b) => a + b, 0);
                const height = rowH * (rows.length + 1);
                if (width > maxW) maxW = width;
                items.push({ type: 'table', top: totalH, height, width, cellSize, padX, rowH, colWidths, header, rows, aligns: block.aligns || [] });
                totalH += height;
            } else if (block.type === 'math') {
                const mathSize = baseSize * 1.08;
                const m = layoutMathSeq(parseMathNodes(String(block.text || '').replace(/\s*\n\s*/g, ' ')), mathSize, { weight: String(o.fontWeight || '400'), style: /italic|oblique/i.test(String(o.fontStyle || 'normal')) ? 'italic' : 'normal', family: o.fontFamily || 'sans-serif' });
                const height = Math.max(mathSize * 1.45, m.height + mathSize * 0.2);
                if (m.width > maxW) maxW = m.width;
                items.push({ type: 'math', top: totalH, height, width: m.width, size: mathSize, m });
                totalH += height;
            } else {
                const scale = Number(block.scale) || 1;
                const size = baseSize * scale;
                const lr = layoutMarkdownRuns(o, block.runs || [], size, !!block.bold, scale);
                const lineH = Math.max(size * baseLH * (block.lineHeightFactor || 1), (lr.mathHeight || 0) + size * 0.12);
                if (lr.width > maxW) maxW = lr.width;
                items.push({ type: 'line', runs: lr.runs, width: lr.width, top: totalH, height: lineH });
                totalH += lineH;
            }
        });
        return { lines: items, w: Math.max(4, Math.ceil(maxW)), h: Math.max(4, Math.ceil(totalH)) };
    }

    function markdownTextMarkup(o) {
        const layout = markdownTextLayout(o);
        const size = Number(o.fontSize) || 24;
        const spacing = Number(o.letterSpacing) || 0;
        const anchor = o.textAnchor || 'start';
        const boxW = Number(o.w) || layout.w;
        const color = o.fill && o.fill !== 'none' ? o.fill : '#000000';
        const baseFamily = o.fontFamily || 'sans-serif';
        const textParts = [];
        const gridParts = [];
        const addMath = (m, x, y, baseSize) => {
            m.atoms.forEach(a => {
                const attrs = ' x="' + round(x + a.x) + '" y="' + round(y + a.dy) + '" font-family="' + esc(a.family) + '" font-size="' + round(a.size) + '" font-weight="' + esc(a.weight) + '" font-style="' + esc(a.style) + '"';
                textParts.push('<tspan' + attrs + '>' + esc(a.text || ' ') + '</tspan>');
            });
            m.lines.forEach(l => {
                gridParts.push('<line x1="' + round(x + l.x1) + '" y1="' + round(y + l.y) + '" x2="' + round(x + l.x2) + '" y2="' + round(y + l.y) + '" fill="none" stroke="' + esc(color) + '" stroke-opacity="0.9" stroke-width="' + round(Math.max(0.6, baseSize * 0.045)) + '"/>');
            });
        };
        const addRun = (r, x, y) => {
            if (r.math) {
                addMath(r.m, x, y, r.size);
                return;
            }
            let attrs = ' x="' + round(x) + '" y="' + round(y) + '" font-family="' + esc(r.family) + '" font-size="' + round(r.size) + '" font-weight="' + esc(r.weight) + '" font-style="' + esc(r.style) + '"';
            const deco = [];
            if (r.run && r.run.strike) deco.push('line-through');
            if (r.run && r.run.underline) deco.push('underline');
            if (deco.length) attrs += ' text-decoration="' + deco.join(' ') + '"';
            textParts.push('<tspan' + attrs + '>' + esc(r.text || ' ') + '</tspan>');
        };
        layout.lines.forEach(item => {
            const startX = anchor === 'middle' ? boxW / 2 - item.width / 2 : (anchor === 'end' ? boxW - item.width : 0);
            if (item.type === 'math') {
                const offsetY = Math.max(0, (item.height - item.m.height) / 2);
                addMath(item.m, startX, item.top + offsetY, item.size);
                return;
            }
            if (item.type === 'table') {
                const x0 = startX;
                const y0 = item.top;
                const sw = Math.max(0.75, item.cellSize * 0.045);
                gridParts.push('<rect x="' + round(x0) + '" y="' + round(y0) + '" width="' + round(item.width) + '" height="' + round(item.height) + '" fill="' + esc(color) + '" fill-opacity="0.08" stroke="none"/>');
                gridParts.push('<rect x="' + round(x0) + '" y="' + round(y0) + '" width="' + round(item.width) + '" height="' + round(item.height) + '" fill="none" stroke="' + esc(color) + '" stroke-opacity="0.45" stroke-width="' + round(sw) + '"/>');
                for (let r = 1; r <= item.rows.length; r += 1) {
                    const ly = y0 + r * item.rowH;
                    gridParts.push('<line x1="' + round(x0) + '" y1="' + round(ly) + '" x2="' + round(x0 + item.width) + '" y2="' + round(ly) + '" fill="none" stroke="' + esc(color) + '" stroke-opacity="0.35" stroke-width="' + round(sw) + '"/>');
                }
                let cx = x0;
                for (let c = 0; c < item.colWidths.length - 1; c += 1) {
                    cx += item.colWidths[c];
                    gridParts.push('<line x1="' + round(cx) + '" y1="' + round(y0) + '" x2="' + round(cx) + '" y2="' + round(y0 + item.height) + '" fill="none" stroke="' + esc(color) + '" stroke-opacity="0.35" stroke-width="' + round(sw) + '"/>');
                }
                const allRows = [item.header].concat(item.rows);
                allRows.forEach((cells, r) => {
                    const rowTop = y0 + r * item.rowH;
                    const ty = rowTop + (item.rowH - item.cellSize) * 0.42;
                    let colX = x0;
                    cells.forEach((cell, c) => {
                        const colW = item.colWidths[c] || 0;
                        const align = item.aligns[c] || 'left';
                        let tx = align === 'center' ? colX + (colW - cell.width) / 2 : (align === 'right' ? colX + colW - item.padX - cell.width : colX + item.padX);
                        cell.runs.forEach(run => {
                            addRun(run, tx, ty);
                            tx += run.w || 0;
                        });
                        colX += colW;
                    });
                });
            } else {
                let x = startX;
                const runs = item.runs.length ? item.runs : [{ text: ' ', weight: o.fontWeight || '400', style: o.fontStyle || 'normal', family: baseFamily, size: size }];
                runs.forEach(r => {
                    addRun(r, x, item.top);
                    x += r.w || 0;
                });
            }
        });
        const textEl = '<text x="0" y="0" dominant-baseline="text-before-edge" stroke="none" font-family="' + esc(baseFamily) + '" font-size="' + round(size) + '" font-weight="' + esc(o.fontWeight || '400') + '" font-style="' + esc(o.fontStyle || 'normal') + '" text-anchor="start"' + (Math.abs(spacing) > 1e-6 ? ' letter-spacing="' + round(spacing, 3) + '"' : '') + ' xml:space="preserve">' + textParts.join('') + '</text>';
        const vFactor = o.textVAlign === 'middle' ? 0.5 : (o.textVAlign === 'bottom' ? 1 : 0);
        const offsetY = ((Number(o.h) || layout.h) - layout.h) * vFactor;
        return '<g transform="translate(0 ' + round(offsetY, 3) + ')">' + gridParts.join('') + textEl + '</g>';
    }

    function textMetrics(o) {
        if (o.markdown) {
            const m = markdownTextLayout(o);
            return { w: m.w, h: m.h };
        }
        const size = Number(o.fontSize) || 24;
        const weight = o.fontWeight || '400';
        const style = o.fontStyle || 'normal';
        const family = o.fontFamily || '"Microsoft YaHei", sans-serif';
        const lineHeight = clamp(Number(o.lineHeight) || 1.25, 0.5, 5);
        const spacing = Number(o.letterSpacing) || 0;
        measureCtx.font = style + ' ' + weight + ' ' + size + 'px ' + family;
        const lines = String(o.text == null ? '' : o.text).split('\n');
        let maxW = 1;
        lines.forEach(line => {
            const w = measureCtx.measureText(line || ' ').width + Math.max(0, (line || '').length - 1) * spacing;
            if (w > maxW) maxW = w;
        });
        return {
            w: Math.max(4, Math.ceil(maxW)),
            h: Math.max(4, Math.ceil(lines.length * size * lineHeight))
        };
    }

    function refreshTextSize(o) {
        if (o.boxAuto === false) return;
        const m = textMetrics(o);
        o.w = m.w;
        o.h = m.h;
    }

    function smoothPath(points, w, h) {
        if (!points || !points.length) return '';
        const pts = points.map(p => ({ x: p.x * w, y: p.y * h }));
        if (pts.length === 1) return 'M ' + round(pts[0].x) + ' ' + round(pts[0].y);
        let d = 'M ' + round(pts[0].x) + ' ' + round(pts[0].y);
        for (let i = 0; i < pts.length - 1; i += 1) {
            const p0 = pts[i - 1] || pts[i];
            const p1 = pts[i];
            const p2 = pts[i + 1];
            const p3 = pts[i + 2] || p2;
            const c1x = p1.x + (p2.x - p0.x) / 6;
            const c1y = p1.y + (p2.y - p0.y) / 6;
            const c2x = p2.x - (p3.x - p1.x) / 6;
            const c2y = p2.y - (p3.y - p1.y) / 6;
            d += ' C ' + round(c1x) + ' ' + round(c1y) + ' ' + round(c2x) + ' ' + round(c2y) + ' ' + round(p2.x) + ' ' + round(p2.y);
        }
        return d;
    }

    function transformAttr(o) {
        const fx = o.flipX ? -1 : 1;
        const fy = o.flipY ? -1 : 1;
        let t = 'translate(' + round(o.x + (o.flipX ? o.w : 0), 3) + ' ' + round(o.y + (o.flipY ? o.h : 0), 3) + ')';
        if (o.flipX || o.flipY) t += ' scale(' + fx + ' ' + fy + ')';
        t += ' rotate(' + round(o.rotation || 0, 2) + ' ' + round(o.w / 2, 3) + ' ' + round(o.h / 2, 3) + ')';
        return t;
    }

    function dashArrayFor(sw, style) {
        const u = Math.max(1, Number(sw) || 1);
        if (style === 'dotted') return '0.1 ' + round(clamp(u * 3, 2, 24), 3);
        return round(u * 3, 3) + ' ' + round(u * 2, 3);
    }

    function isNodeEditable(o) {
        return !!o && (o.type === 'path' || o.type === 'polygon');
    }

    function polygonPointsAttr(o) {
        return (o.points || []).map(p => round(p.x * o.w) + ',' + round(p.y * o.h)).join(' ');
    }

    function cropRectOf(o) {
        const c = o && o.crop;
        if (!c) return { x: 0, y: 0, w: 1, h: 1 };
        const rawW = Number(c.w);
        const rawH = Number(c.h);
        if (!isFinite(rawW) || !isFinite(rawH) || rawW <= 0 || rawH <= 0) return { x: 0, y: 0, w: 1, h: 1 };
        const w = clamp(rawW, 0.0001, 1);
        const h = clamp(rawH, 0.0001, 1);
        const x = clamp(Number(c.x) || 0, 0, 1 - w);
        const y = clamp(Number(c.y) || 0, 0, 1 - h);
        return { x: x, y: y, w: w, h: h };
    }

    function objectLocalToArt(o, lx, ly) {
        const r = rotatePoint(lx, ly, o.w / 2, o.h / 2, o.rotation || 0);
        const mx = o.flipX ? o.w - r.x : r.x;
        const my = o.flipY ? o.h - r.y : r.y;
        return { x: o.x + mx, y: o.y + my };
    }

    function cropArtToLocal(o, p) {
        let mx = p.x - o.x;
        let my = p.y - o.y;
        if (o.flipX) mx = o.w - mx;
        if (o.flipY) my = o.h - my;
        const rad = (o.rotation || 0) * Math.PI / 180;
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);
        const dx = mx - o.w / 2;
        const dy = my - o.h / 2;
        return { x: dx * cos + dy * sin + o.w / 2, y: -dx * sin + dy * cos + o.h / 2 };
    }

    function cropLocalDeltaToArt(o, dx, dy) {
        const rad = (o.rotation || 0) * Math.PI / 180;
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);
        const rx = dx * cos - dy * sin;
        const ry = dx * sin + dy * cos;
        return { x: o.flipX ? -rx : rx, y: o.flipY ? -ry : ry };
    }

    function beginCropDrag(handle, ap) {
        const valid = { n: 1, s: 1, e: 1, w: 1, nw: 1, ne: 1, se: 1, sw: 1 };
        if (!valid[handle]) return false;
        const sel = selectedObjects();
        const o = sel.find(x => x.type === 'image');
        if (!o) return false;
        if (isObjectLocked(o)) {
            toast(T.toastLocked);
            return true;
        }
        const c = cropRectOf(o);
        drag = {
            type: 'crop',
            id: o.id,
            handle: handle,
            startObject: deepCopy(o),
            crop: c,
            fullW: o.w / c.w,
            fullH: o.h / c.h,
            moved: false
        };
        return true;
    }

    function updateCropDrag(o, d, ap) {
        const s = d.startObject;
        const c = d.crop;
        const fullW = d.fullW;
        const fullH = d.fullH;
        const local = cropArtToLocal(s, ap);
        const nx = c.x + local.x / fullW;
        const ny = c.y + local.y / fullH;
        const minW = Math.min(c.w * 0.95, 10 / Math.max(0.01, state.zoom * fullW));
        const minH = Math.min(c.h * 0.95, 10 / Math.max(0.01, state.zoom * fullH));
        let l = c.x;
        let t = c.y;
        let r = c.x + c.w;
        let b = c.y + c.h;
        const h = d.handle;
        if (h.indexOf('w') !== -1) l = clamp(nx, 0, r - minW);
        if (h.indexOf('e') !== -1) r = clamp(nx, l + minW, 1);
        if (h.indexOf('n') !== -1) t = clamp(ny, 0, b - minH);
        if (h.indexOf('s') !== -1) b = clamp(ny, t + minH, 1);
        const nw = r - l;
        const nh = b - t;
        if (nw <= 0 || nh <= 0) return;
        const newW = round(fullW * nw, 3);
        const newH = round(fullH * nh, 3);
        const centerLocalX = -c.x * fullW + (l + nw / 2) * fullW;
        const centerLocalY = -c.y * fullH + (t + nh / 2) * fullH;
        const delta = cropLocalDeltaToArt(s, centerLocalX - s.w / 2, centerLocalY - s.h / 2);
        const centerX = s.x + s.w / 2 + delta.x;
        const centerY = s.y + s.h / 2 + delta.y;
        o.x = round(centerX - newW / 2, 3);
        o.y = round(centerY - newH / 2, 3);
        o.w = newW;
        o.h = newH;
        o.crop = { x: round(l, 6), y: round(t, 6), w: round(nw, 6), h: round(nh, 6) };
    }

    function markerKind(o, which) {
        const key = which === 'start' ? 'startMarker' : 'endMarker';
        const v = o ? o[key] : null;
        if (v === 'arrow' || v === 'dot' || v === 'none') return v;
        const legacy = which === 'start' ? o && o.startArrow : o && o.endArrow;
        return legacy ? 'arrow' : 'none';
    }

    function effectiveMarkerSize(o, sw) {
        const n = Number(o && o.markerSize);
        if (isFinite(n) && n > 0) return n;
        const strokeW = sw != null ? sw : (Number(o && o.strokeWidth) || 0);
        return Math.max(10, strokeW * 4);
    }

    function arrowMarkup(endX, endY, fromX, fromY, size, stroke) {
        if (!stroke || stroke === 'none') return '';
        const dx = endX - fromX;
        const dy = endY - fromY;
        const len = Math.hypot(dx, dy);
        if (len < 1e-6) return '';
        const s = Math.max(1, Number(size) || 10);
        const ux = dx / len;
        const uy = dy / len;
        const ox = endX + ux * s;
        const oy = endY + uy * s;
        const half = s * 0.42;
        const px = -uy;
        const py = ux;
        return '<polygon points="' + round(ox) + ',' + round(oy) + ' ' + round(endX + px * half) + ',' + round(endY + py * half) + ' ' + round(endX - px * half) + ',' + round(endY - py * half) + '" fill="' + esc(stroke) + '" stroke="none"/>';
    }

    function dotMarkup(cx, cy, size, stroke) {
        if (!stroke || stroke === 'none') return '';
        const s = Math.max(1, Number(size) || 10);
        return '<circle cx="' + round(cx) + '" cy="' + round(cy) + '" r="' + round(s * 0.42) + '" fill="' + esc(stroke) + '" stroke="none"/>';
    }

    function markerMarkup(kind, x, y, fromX, fromY, size, stroke) {
        if (kind === 'arrow') return arrowMarkup(x, y, fromX, fromY, size, stroke);
        if (kind === 'dot') return dotMarkup(x, y, size, stroke);
        return '';
    }

    function textBoxRectMarkup(o) {
        const fill = o.boxFill && o.boxFill !== 'none' ? o.boxFill : 'none';
        const sw = Math.max(0, Number(o.strokeWidth) || 0);
        const stroke = o.stroke && o.stroke !== 'none' && sw > 0 ? o.stroke : 'none';
        const r = Math.max(0, Number(o.boxRadius) || 0);
        const dash = stroke !== 'none' && (o.strokeDash === 'dashed' || o.strokeDash === 'dotted') ? ' stroke-dasharray="' + dashArrayFor(sw, o.strokeDash) + '"' : '';
        return '<rect class="art-textbox" x="0" y="0" width="' + round(o.w) + '" height="' + round(o.h) + '" rx="' + round(r) + '" ry="' + round(r) + '" fill="' + esc(fill) + '" stroke="' + esc(stroke) + '" stroke-width="' + round(sw) + '"' + dash + ' pointer-events="all"/>';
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

    function normalizeSvgExportDataHref(href) {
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

    function inlineSvgExportMarkup(svgText, id, x, y, w, h) {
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
                const sw = parseFloat(clone.getAttribute('width')) || Math.max(1, Number(w) || 300);
                const sh = parseFloat(clone.getAttribute('height')) || Math.max(1, Number(h) || 200);
                vb = '0 0 ' + round(sw, 4) + ' ' + round(sh, 4);
            }
            const safeId = String(id || 'img').replace(/[^a-zA-Z0-9_-]/g, '');
            const prefix = 'se-svg-' + safeId + '-';
            const all = [clone].concat(Array.from(clone.querySelectorAll('*')));
            const idMap = new Map();
            const seenIds = new Set();
            all.forEach(el => {
                const oldId = el.getAttribute('id');
                if (!oldId) return;
                if (!idMap.has(oldId)) idMap.set(oldId, prefix + oldId);
                if (seenIds.has(oldId)) {
                    el.removeAttribute('id');
                    return;
                }
                seenIds.add(oldId);
                el.setAttribute('id', idMap.get(oldId));
            });
            const rewriteUrl = val => {
                if (!idMap.size) return val;
                return val.replace(/url\(\s*(['"]?)#([^)'"]+)\1\s*\)/g, (m, q, oldId) => idMap.has(oldId) ? 'url(#' + idMap.get(oldId) + ')' : m);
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
                            const oldId = val.slice(1);
                            val = '#' + (idMap.get(oldId) || oldId);
                        } else if (/^data:image\/svg\+xml/i.test(val)) {
                            val = normalizeSvgExportDataHref(val);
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
                    css = css.replace(/url\(\s*(['"]?)#([^)'"]+)\1\s*\)/g, (m, q, oldId) => idMap.has(oldId) ? 'url(#' + idMap.get(oldId) + ')' : m);
                    css = css.replace(/#([A-Za-z_][\w:-]*)/g, (m, oldId) => idMap.has(oldId) ? '#' + idMap.get(oldId) : m);
                    el.textContent = css;
                }
            });
            clone.setAttribute('x', round(x, 4));
            clone.setAttribute('y', round(y, 4));
            clone.setAttribute('width', round(w, 4));
            clone.setAttribute('height', round(h, 4));
            clone.setAttribute('viewBox', vb);
            clone.setAttribute('preserveAspectRatio', 'none');
            clone.setAttribute('overflow', 'hidden');
            return new XMLSerializer().serializeToString(clone);
        } catch (err) {
            return '';
        }
    }

    function normalizeRawMarkupForExport(markup, id) {
        const src = String(markup || '');
        if (!/href\s*=/i.test(src)) return src;
        try {
            const parsed = new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">' + src + '</svg>', 'image/svg+xml');
            const wrap = parsed.documentElement;
            if (!wrap || parsed.querySelector('parsererror')) return src;
            wrap.querySelectorAll('*').forEach(el => {
                const attrs = Array.from(el.attributes);
                attrs.forEach(attr => {
                    if (attr.name.indexOf('xmlns') === 0) return;
                    if (attr.localName === 'href') {
                        let val = attr.value;
                        if (/^data:image\/svg\+xml/i.test(val)) val = normalizeSvgExportDataHref(val);
                        el.removeAttribute(attr.name);
                        el.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', val);
                    }
                });
            });
            let out = '';
            Array.from(wrap.childNodes).forEach(node => {
                out += new XMLSerializer().serializeToString(node);
            });
            return out || src;
        } catch (err) {
            return src;
        }
    }

    function shapeMarkup(o, forExport) {
        const raw = o.type === 'raw';
        const isLineOrPath = o.type === 'line' || o.type === 'path';
        const fill = raw && !o.fillOverride && o.rawFill != null ? o.rawFill : (isLineOrPath ? 'none' : (o.fill || 'none'));
        const stroke = raw && !o.strokeOverride && o.rawStroke != null ? o.rawStroke : (o.stroke || 'none');
        const sw = raw && !o.strokeWidthOverride && o.rawStrokeWidth != null ? o.rawStrokeWidth : Math.max(0, Number(o.strokeWidth) || 0);
        const opacity = clamp(Number(o.opacity == null ? 1 : o.opacity), 0, 1);
        const hasDash = o.strokeDash === 'dashed' || o.strokeDash === 'dotted';
        const dashVal = hasDash ? dashArrayFor(sw, o.strokeDash) : 'none';
        let inner = '';
        if (o.type === 'rect') {
            const r = Math.max(0, Number(o.radius) || 0);
            inner = '<rect x="0" y="0" width="' + round(o.w) + '" height="' + round(o.h) + '" rx="' + round(r) + '" ry="' + round(r) + '"/>';
        } else if (o.type === 'ellipse') {
            inner = '<ellipse cx="' + round(o.w / 2) + '" cy="' + round(o.h / 2) + '" rx="' + round(o.w / 2) + '" ry="' + round(o.h / 2) + '"/>';
        } else if (o.type === 'line') {
            const x1 = o.revX ? o.w : 0;
            const y1 = o.revY ? o.h : 0;
            const x2 = o.revX ? 0 : o.w;
            const y2 = o.revY ? 0 : o.h;
            const ms = effectiveMarkerSize(o, sw);
            const startMk = markerKind(o, 'start');
            const endMk = markerKind(o, 'end');
            inner = '<line x1="' + round(x1) + '" y1="' + round(y1) + '" x2="' + round(x2) + '" y2="' + round(y2) + '" stroke-linecap="round"/>';
            if (startMk !== 'none') inner += markerMarkup(startMk, x1, y1, x2, y2, ms, stroke);
            if (endMk !== 'none') inner += markerMarkup(endMk, x2, y2, x1, y1, ms, stroke);
        } else if (o.type === 'path') {
            const ms = effectiveMarkerSize(o, sw);
            const startMk = markerKind(o, 'start');
            const endMk = markerKind(o, 'end');
            inner = '<path d="' + smoothPath(o.points || [], o.w, o.h) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
            const pts = (o.points || []).map(p => ({ x: p.x * o.w, y: p.y * o.h }));
            if (pts.length >= 2) {
                if (startMk !== 'none') inner += markerMarkup(startMk, pts[0].x, pts[0].y, pts[1].x, pts[1].y, ms, stroke);
                if (endMk !== 'none') {
                    const end = pts[pts.length - 1];
                    const prev = pts[pts.length - 2];
                    inner += markerMarkup(endMk, end.x, end.y, prev.x, prev.y, ms, stroke);
                }
            }
        } else if (o.type === 'polygon') {
            const pts = (o.points || []).map(p => ({ x: p.x * o.w, y: p.y * o.h }));
            inner = '<polygon points="' + polygonPointsAttr(o) + '" stroke-linejoin="round"/>';
            if (pts.length >= 2) {
                const ms = effectiveMarkerSize(o, sw);
                const startMk = markerKind(o, 'start');
                const endMk = markerKind(o, 'end');
                if (startMk !== 'none') inner += markerMarkup(startMk, pts[0].x, pts[0].y, pts[1].x, pts[1].y, ms, stroke);
                if (endMk !== 'none') {
                    const end = pts[pts.length - 1];
                    const prev = pts[pts.length - 2];
                    inner += markerMarkup(endMk, end.x, end.y, prev.x, prev.y, ms, stroke);
                }
            }
        } else if (o.type === 'text') {
            const box = textBoxRectMarkup(o);
            if (o.markdown) {
                inner = box + markdownTextMarkup(o);
            } else {
                const lines = String(o.text == null ? '' : o.text).split('\n');
                const size = Number(o.fontSize) || 24;
                const anchor = o.textAnchor || 'start';
                const tx = anchor === 'middle' ? o.w / 2 : (anchor === 'end' ? o.w : 0);
                const lineHeight = size * clamp(Number(o.lineHeight) || 1.25, 0.5, 5);
                const spacing = Number(o.letterSpacing) || 0;
                const tspans = lines.map((line, i) => {
                    return '<tspan x="' + round(tx) + '" y="' + round(i * lineHeight) + '">' + esc(line || ' ') + '</tspan>';
                }).join('');
                const vFactor = o.textVAlign === 'middle' ? 0.5 : (o.textVAlign === 'bottom' ? 1 : 0);
                const offsetY = (o.h - lines.length * lineHeight) * vFactor;
                inner = box + '<g transform="translate(0 ' + round(offsetY, 3) + ')"><text x="' + round(tx) + '" y="0" dominant-baseline="text-before-edge" stroke="none" font-family="' + esc(o.fontFamily || 'sans-serif') + '" font-size="' + round(size) + '" font-weight="' + esc(o.fontWeight || '400') + '" font-style="' + esc(o.fontStyle || 'normal') + '" text-anchor="' + esc(anchor) + '"' + (Math.abs(spacing) > 1e-6 ? ' letter-spacing="' + round(spacing, 3) + '"' : '') + ' xml:space="preserve">' + tspans + '</text></g>';
            }
        } else if (o.type === 'image') {
            const cr = cropRectOf(o);
            const svgHref = /^data:image\/svg\+xml/i.test(String(o.href || ''));
            if (forExport && svgHref) {
                const svgText = decodeSvgDataHref(o.href);
                const fullW = o.w / cr.w;
                const fullH = o.h / cr.h;
                const cropped = !(cr.x === 0 && cr.y === 0 && cr.w === 1 && cr.h === 1);
                const inlined = svgText ? inlineSvgExportMarkup(svgText, o.id, cropped ? -cr.x * fullW : 0, cropped ? -cr.y * fullH : 0, cropped ? fullW : o.w, cropped ? fullH : o.h) : '';
                if (inlined) {
                    inner = cropped ? '<svg x="0" y="0" width="' + round(o.w) + '" height="' + round(o.h) + '" viewBox="0 0 ' + round(o.w) + ' ' + round(o.h) + '" preserveAspectRatio="none" overflow="hidden">' + inlined + '</svg>' : inlined;
                } else {
                    const href = esc(normalizeSvgExportDataHref(o.href || ''));
                    inner = '<image x="0" y="0" width="' + round(o.w) + '" height="' + round(o.h) + '" xlink:href="' + href + '" preserveAspectRatio="xMidYMid meet"/>';
                }
            } else {
                const href = esc(o.href || '');
                const hrefAttrs = forExport ? ' xlink:href="' + href + '"' : ' href="' + href + '"';
                if (cr.x === 0 && cr.y === 0 && cr.w === 1 && cr.h === 1) {
                    inner = '<image x="0" y="0" width="' + round(o.w) + '" height="' + round(o.h) + '"' + hrefAttrs + ' preserveAspectRatio="xMidYMid meet"/><rect x="0" y="0" width="' + round(o.w) + '" height="' + round(o.h) + '" fill="none" pointer-events="none"/>';
                } else {
                    const fullW = o.w / cr.w;
                    const fullH = o.h / cr.h;
                    inner = '<svg x="0" y="0" width="' + round(o.w) + '" height="' + round(o.h) + '" viewBox="0 0 ' + round(o.w) + ' ' + round(o.h) + '" preserveAspectRatio="none" overflow="hidden"><image x="' + round(-cr.x * fullW, 3) + '" y="' + round(-cr.y * fullH, 3) + '" width="' + round(fullW, 3) + '" height="' + round(fullH, 3) + '"' + hrefAttrs + ' preserveAspectRatio="xMidYMid meet"/></svg><rect x="0" y="0" width="' + round(o.w) + '" height="' + round(o.h) + '" fill="none" pointer-events="none"/>';
                }
            }
        } else if (o.type === 'raw') {
            const bw = Math.max(0.0001, Number(o.bw) || 1);
            const bh = Math.max(0.0001, Number(o.bh) || 1);
            const sx = o.w / bw;
            const sy = o.h / bh;
            const rawMarkup = forExport ? normalizeRawMarkupForExport(o.markup || '', o.id) : (o.markup || '');
            inner = '<g transform="scale(' + round(sx, 5) + ' ' + round(sy, 5) + ') translate(' + round(-(o.bx || 0), 4) + ' ' + round(-(o.by || 0), 4) + ')">' + rawMarkup + '</g>';
        }
        let cls = 'art-obj';
        if (raw && o.scope) cls += ' ' + o.scope;
        if (raw && o.fillOverride) cls += ' raw-fill-on';
        if (raw && o.strokeOverride) cls += ' raw-stroke-on';
        if (raw && o.strokeWidthOverride) cls += ' raw-sw-on';
        if (raw && o.dashOverride) cls += ' raw-dash-on';
        if (raw && o.dashOverride && o.strokeDash === 'dotted') cls += ' raw-dot-on';
        if (raw && o.fontFamilyOverride) cls += ' raw-font-on';
        if (raw && o.fontSizeOverride) cls += ' raw-fontsize-on';
        if (raw && o.fontWeightOverride) cls += ' raw-fontweight-on';
        if (raw && o.fontStyleOverride) cls += ' raw-fontstyle-on';
        if (raw && o.textAnchorOverride) cls += ' raw-anchor-on';
        let styleAttr = '';
        if (raw) {
            const parts = [];
            if (o.wrapperStyle) parts.push(o.wrapperStyle);
            if (o.fillOverride) parts.push('--raw-fill:' + String(o.fill || 'none'));
            if (o.strokeOverride) parts.push('--raw-stroke:' + String(o.stroke || 'none'));
            if (o.strokeWidthOverride) parts.push('--raw-sw:' + round(Math.max(0, Number(o.strokeWidth) || 0), 4) + 'px');
            if (o.dashOverride) parts.push('--raw-dash:' + (hasDash ? dashVal : 'none'));
            if (o.fontFamilyOverride) parts.push('--raw-font-family:' + String(o.textFontFamily || 'sans-serif'));
            if (o.fontSizeOverride) parts.push('--raw-font-size:' + round(Math.max(0.001, Number(o.textFontSize) || 12), 4) + 'px');
            if (o.fontWeightOverride) parts.push('--raw-font-weight:' + String(o.textFontWeight || '400'));
            if (o.fontStyleOverride) parts.push('--raw-font-style:' + String(o.textFontStyle || 'normal'));
            if (o.textAnchorOverride) parts.push('--raw-anchor:' + String(o.textTextAnchor || 'start'));
            if (parts.length) styleAttr = ' style="' + esc(parts.join(';')) + '"';
        }
        const dashAttr = !raw && hasDash ? ' stroke-dasharray="' + dashVal + '"' : '';
        const capAttr = !raw && o.strokeDash === 'dotted' ? ' stroke-linecap="round"' : '';
        return '<g class="' + cls + '" data-id="' + o.id + '" transform="' + transformAttr(o) + '" opacity="' + round(opacity, 3) + '" fill="' + esc(fill) + '" stroke="' + esc(stroke) + '" stroke-width="' + round(sw) + '"' + dashAttr + capAttr + styleAttr + '>' + inner + '</g>';
    }

    function subArtboardTransformAttr(g) {
        return 'translate(' + round(Number(g.x) || 0, 3) + ' ' + round(Number(g.y) || 0, 3) + ')';
    }

    function subArtboardMarkup(g) {
        if (!g || g.hidden) return '';
        const uiScale = docUiScale();
        const b = subArtboardBounds(g);
        const fill = g.fill && g.fill !== 'none' ? g.fill : 'none';
        const sw = Math.max(0, Number(g.strokeWidth) || 1.4 / uiScale);
        const stroke = g.stroke && g.stroke !== 'none' && sw > 0 ? g.stroke : 'none';
        const dashStyle = g.strokeDash === 'solid' || g.strokeDash === 'dotted' ? g.strokeDash : 'dashed';
        const dash = stroke !== 'none' && dashStyle !== 'solid' ? ' stroke-dasharray="' + dashArrayFor(sw, dashStyle) + '"' : '';
        const opacity = clamp(Number(g.opacity == null ? 1 : g.opacity), 0, 1);
        const fillOpacity = clamp(Number(g.fillOpacity == null ? 0.72 : g.fillOpacity), 0, 1);
        return '<g class="art-subartboard" data-subartboard-id="' + g.id + '" transform="' + subArtboardTransformAttr(g) + '" opacity="' + round(opacity, 3) + '">' +
            '<rect class="art-subartboard-frame" data-subartboard-hit="' + g.id + '" x="0" y="0" width="' + round(b.w) + '" height="' + round(b.h) + '" rx="1.5" fill="' + esc(fill) + '" fill-opacity="' + round(fillOpacity, 3) + '" stroke="' + esc(stroke) + '" stroke-width="' + round(sw) + '"' + dash + '/>' +
            '</g>';
    }

    function refreshSubArtboardElement(g) {
        if (!g) return;
        const old = contentLayer.querySelector('.art-subartboard[data-subartboard-id="' + g.id + '"]');
        if (!old) return;
        const holder = document.createElementNS(SVG_NS, 'g');
        holder.innerHTML = subArtboardMarkup(g);
        const fresh = holder.firstElementChild;
        if (fresh && old.parentNode) old.parentNode.replaceChild(fresh, old);
    }

    function applySceneTransform() {
        scene.setAttribute('transform', 'translate(' + round(state.pan.x, 3) + ' ' + round(state.pan.y, 3) + ') scale(' + round(state.zoom, 5) + ')');
        gridPath.setAttribute('stroke-width', String(round(0.85 / state.zoom, 5)));
    }

    function refreshObjectElement(o) {
        if (!o) return;
        if (inlineEdit && inlineEdit.kind === 'text' && inlineEdit.id === o.id) return;
        const old = contentLayer.querySelector('.art-obj[data-id="' + o.id + '"]');
        if (!old) return;
        const holder = document.createElementNS(SVG_NS, 'g');
        holder.innerHTML = shapeMarkup(o);
        const fresh = holder.firstElementChild;
        if (fresh && old.parentNode) old.parentNode.replaceChild(fresh, old);
    }

    function renderCanvas() {
        const doc = state.doc;
        paperRect.setAttribute('width', doc.width);
        paperRect.setAttribute('height', doc.height);
        paperRect.setAttribute('fill', doc.background === 'none' ? 'url(#transparentPattern)' : doc.background);
        if (paperClipRect) {
            paperClipRect.setAttribute('width', doc.width);
            paperClipRect.setAttribute('height', doc.height);
        }
        gridRect.setAttribute('width', doc.width);
        gridRect.setAttribute('height', doc.height);
        gridRect.style.display = state.showGrid ? '' : 'none';
        syncGridPattern();
        applySceneTransform();
        let html = '';
        state.groups.forEach(g => {
            if (isSubArtboardGroup(g) && !g.hidden) html += subArtboardMarkup(g);
        });
        state.objects.forEach(o => {
            if (isObjectHidden(o)) return;
            if (inlineEdit && inlineEdit.kind === 'text' && inlineEdit.id === o.id) return;
            html += shapeMarkup(o);
        });
        contentLayer.innerHTML = html;
        applyRawInlineHide();
        renderOverlay();
        renderStatus();
    }

    function handleMarkup(name, x, y, single, artboard) {
        const size = 9;
        const cursors = {
            nw: 'nwse-resize', se: 'nwse-resize',
            ne: 'nesw-resize', sw: 'nesw-resize',
            n: 'ns-resize', s: 'ns-resize',
            e: 'ew-resize', w: 'ew-resize'
        };
        const c = single ? (cursors[name] || 'move') : (cursors[name] || 'resize');
        return '<rect class="ov-handle" data-handle="' + name + '"' + (artboard ? ' data-artboard="1"' : '') + ' x="' + round(x - size / 2) + '" y="' + round(y - size / 2) + '" width="' + size + '" height="' + size + '" rx="1.5" style="cursor:' + c + '"/>';
    }

    function renderOverlay() {
        let html = '';
        if (state.marquee) {
            const m = state.marquee;
            html += '<rect class="ov-marquee" x="' + round(Math.min(m.x1, m.x2)) + '" y="' + round(Math.min(m.y1, m.y2)) + '" width="' + round(Math.abs(m.x2 - m.x1)) + '" height="' + round(Math.abs(m.y2 - m.y1)) + '"/>';
        }
        if (state.draft) {
            const d = state.draft;
            if (d.type === 'path') {
                const pts = (d.points || []).map(p => {
                    const s = toScreen(p);
                    return round(s.x) + ',' + round(s.y);
                }).join(' ');
                if (pts) html += '<polyline class="ov-draft-line" points="' + pts + '"/>';
            } else if (d.type === 'polygon') {
                const pts = (d.points || []).map(p => toScreen(p));
                const cur = d.current ? toScreen(d.current) : (pts.length ? pts[pts.length - 1] : null);
                const live = pts.slice();
                if (cur && (!pts.length || Math.hypot(cur.x - pts[pts.length - 1].x, cur.y - pts[pts.length - 1].y) > 0.5)) live.push(cur);
                if (live.length > 1) html += '<polyline class="ov-draft-line" points="' + live.map(p => round(p.x) + ',' + round(p.y)).join(' ') + '"/>';
                if (pts.length >= 2 && cur) html += '<line class="ov-draft-close" x1="' + round(cur.x) + '" y1="' + round(cur.y) + '" x2="' + round(pts[0].x) + '" y2="' + round(pts[0].y) + '"/>';
                pts.forEach((p, i) => {
                    html += '<circle class="ov-draft-node' + (i === 0 ? ' first' : '') + '" cx="' + round(p.x) + '" cy="' + round(p.y) + '" r="' + (i === 0 ? 5 : 3.5) + '"/>';
                });
            } else if (d.type === 'regularPolygon') {
                const center = d.center;
                let edge = d.current || center;
                if (Math.hypot(edge.x - center.x, edge.y - center.y) * state.zoom < 4) {
                    edge = { x: center.x, y: center.y - 60 };
                }
                const sides = Math.max(3, Math.round(Number(d.sides) || 5));
                const verts = regularPolygonVertices(center, edge, sides).map(p => toScreen(p));
                html += '<polygon class="ov-draft" points="' + verts.map(p => round(p.x) + ',' + round(p.y)).join(' ') + '"/>';
                const cs = toScreen(center);
                const es = toScreen(edge);
                html += '<line class="ov-draft-line" x1="' + round(cs.x) + '" y1="' + round(cs.y) + '" x2="' + round(es.x) + '" y2="' + round(es.y) + '"/>';
                html += '<circle class="ov-draft-node first" cx="' + round(cs.x) + '" cy="' + round(cs.y) + '" r="4"/>';
                html += '<circle class="ov-draft-node" cx="' + round(es.x) + '" cy="' + round(es.y) + '" r="3"/>';
            } else if (d.type === 'line') {
                const a = toScreen(d.start);
                const b = toScreen(d.current);
                html += '<line class="ov-draft-line" x1="' + round(a.x) + '" y1="' + round(a.y) + '" x2="' + round(b.x) + '" y2="' + round(b.y) + '"/>';
            } else if (d.type === 'ellipse') {
                const a = toScreen(d.start);
                const b = toScreen(d.current);
                const cx = (a.x + b.x) / 2;
                const cy = (a.y + b.y) / 2;
                html += '<ellipse class="ov-draft" cx="' + round(cx) + '" cy="' + round(cy) + '" rx="' + round(Math.abs(b.x - a.x) / 2) + '" ry="' + round(Math.abs(b.y - a.y) / 2) + '"/>';
            } else if (d.type === 'rect') {
                const a = toScreen(d.start);
                const b = toScreen(d.current);
                html += '<rect class="ov-draft" x="' + round(Math.min(a.x, b.x)) + '" y="' + round(Math.min(a.y, b.y)) + '" width="' + round(Math.abs(b.x - a.x)) + '" height="' + round(Math.abs(b.y - a.y)) + '"/>';
            }
        }
        subArtboardGroups().forEach(g => {
            if (g.hidden) return;
            const b = subArtboardBounds(g);
            const p = toScreen({ x: b.x, y: b.y });
            const label = g.name || T.subArtboard;
            let tw = 16;
            Array.from(label).forEach(ch => { tw += ch.charCodeAt(0) > 255 ? 12 : 7; });
            const ty = p.y >= 22 ? p.y - 20 : p.y + 4;
            html += '<g class="ov-subartboard-tag"><rect x="' + round(p.x) + '" y="' + round(ty) + '" width="' + round(tw) + '" height="18" rx="4"/><text x="' + round(p.x + 7) + '" y="' + round(ty + 12.5) + '">' + esc(label) + '</text></g>';
        });
        const sel = selectedObjects();
        const ovSubGroup = activeGroup() && isSubArtboardGroup(activeGroup()) ? activeGroup() : null;
        const nodeObj = state.nodeEdit && sel.length === 1 && sel[0].id === state.nodeEdit.id && isNodeEditable(sel[0]) ? sel[0] : null;
        if (ovSubGroup) {
            const gb = subArtboardBounds(ovSubGroup);
            const p1 = toScreen({ x: gb.x, y: gb.y });
            const p2 = toScreen({ x: gb.x + gb.w, y: gb.y + gb.h });
            const x1 = Math.min(p1.x, p2.x), y1 = Math.min(p1.y, p2.y);
            const x2 = Math.max(p1.x, p2.x), y2 = Math.max(p1.y, p2.y);
            html += '<rect class="sel-outline solid" x="' + round(x1) + '" y="' + round(y1) + '" width="' + round(x2 - x1) + '" height="' + round(y2 - y1) + '"/>';
            const hx = (x1 + x2) / 2, hy = (y1 + y2) / 2;
            const handles = {
                nw: [x1, y1], n: [hx, y1], ne: [x2, y1], e: [x2, hy],
                se: [x2, y2], s: [hx, y2], sw: [x1, y2], w: [x1, hy]
            };
            Object.keys(handles).forEach(k => {
                html += handleMarkup(k, handles[k][0], handles[k][1], false);
            });
        } else if (nodeObj) {
            const pts = (nodeObj.points || []).map(p => {
                const art = rotatePoint(nodeObj.x + p.x * nodeObj.w, nodeObj.y + p.y * nodeObj.h, nodeObj.x + nodeObj.w / 2, nodeObj.y + nodeObj.h / 2, nodeObj.rotation || 0);
                return toScreen(art);
            });
            const ptStr = pts.map(p => round(p.x) + ',' + round(p.y)).join(' ');
            if (pts.length) html += '<' + (nodeObj.type === 'polygon' ? 'polygon' : 'polyline') + ' class="ov-node-path" points="' + ptStr + '"/>';
            pts.forEach((p, i) => {
                html += '<circle class="ov-node' + (state.nodeEdit.index === i ? ' selected' : '') + '" data-node="' + i + '" cx="' + round(p.x) + '" cy="' + round(p.y) + '" r="4.5"/>';
            });
        } else if (sel.length === 1) {
            const o = sel[0];
            const cx = o.x + o.w / 2;
            const cy = o.y + o.h / 2;
            const pt = (lx, ly) => {
                const art = rotatePoint(o.x + lx, o.y + ly, cx, cy, o.rotation || 0);
                return toScreen(art);
            };
            const cropTarget = state.cropMode && o.type === 'image' && !state.selectedGroupId;
            if (cropTarget) {
                const cr = cropRectOf(o);
                const fullW = o.w / cr.w;
                const fullH = o.h / cr.h;
                const fx = -cr.x * fullW;
                const fy = -cr.y * fullH;
                const outerPath = 'M' + round(fx, 3) + ' ' + round(fy, 3) + 'h' + round(fullW, 3) + 'v' + round(fullH, 3) + 'h' + round(-fullW, 3) + 'Z';
                const innerPath = 'M0 0h' + round(o.w, 3) + 'v' + round(o.h, 3) + 'h' + round(-o.w, 3) + 'Z';
                html += '<defs><clipPath id="ovCropOutsideClip"><path d="' + outerPath + innerPath + '" clip-rule="evenodd"/></clipPath></defs>';
                html += '<g transform="translate(' + round(state.pan.x, 3) + ' ' + round(state.pan.y, 3) + ') scale(' + round(state.zoom, 5) + ')"><g transform="' + transformAttr(o) + '"><image class="ov-crop-outside" x="' + round(fx, 3) + '" y="' + round(fy, 3) + '" width="' + round(fullW, 3) + '" height="' + round(fullH, 3) + '" href="' + esc(o.href || '') + '" preserveAspectRatio="xMidYMid meet" clip-path="url(#ovCropOutsideClip)"/></g></g>';
                const cropPts = {
                    nw: toScreen(objectLocalToArt(o, 0, 0)),
                    n: toScreen(objectLocalToArt(o, o.w / 2, 0)),
                    ne: toScreen(objectLocalToArt(o, o.w, 0)),
                    e: toScreen(objectLocalToArt(o, o.w, o.h / 2)),
                    se: toScreen(objectLocalToArt(o, o.w, o.h)),
                    s: toScreen(objectLocalToArt(o, o.w / 2, o.h)),
                    sw: toScreen(objectLocalToArt(o, 0, o.h)),
                    w: toScreen(objectLocalToArt(o, 0, o.h / 2))
                };
                const order = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'];
                const poly = order.map(k => round(cropPts[k].x) + ',' + round(cropPts[k].y)).join(' ');
                html += '<polygon class="sel-outline solid ov-crop-frame" points="' + poly + '"/>';
                const edgeDefs = [['n', 'nw', 'ne'], ['e', 'ne', 'se'], ['s', 'se', 'sw'], ['w', 'sw', 'nw']];
                edgeDefs.forEach(edge => {
                    const a = cropPts[edge[1]];
                    const b = cropPts[edge[2]];
                    const edgeCursor = edge[0] === 'n' || edge[0] === 's' ? 'ns-resize' : 'ew-resize';
                    html += '<line class="ov-crop-edge" data-crop-handle="' + edge[0] + '" x1="' + round(a.x) + '" y1="' + round(a.y) + '" x2="' + round(b.x) + '" y2="' + round(b.y) + '" style="cursor:' + edgeCursor + '"/>';
                });
                const cropCursors = { n: 'ns-resize', s: 'ns-resize', e: 'ew-resize', w: 'ew-resize', nw: 'nwse-resize', se: 'nwse-resize', ne: 'nesw-resize', sw: 'nesw-resize' };
                order.forEach(k => {
                    html += '<rect class="ov-crop-handle" data-crop-handle="' + k + '" x="' + round(cropPts[k].x - 4.5) + '" y="' + round(cropPts[k].y - 4.5) + '" width="9" height="9" rx="1.5" style="cursor:' + cropCursors[k] + '"/>';
                });
            } else if (o.type === 'line' && !state.selectedGroupId) {
                const a = toScreen(lineEndpointArt(o, 'start'));
                const b = toScreen(lineEndpointArt(o, 'end'));
                html += '<circle class="ov-line-end" data-line-end="start" cx="' + round(a.x) + '" cy="' + round(a.y) + '" r="5.5" style="cursor:move"/>';
                html += '<circle class="ov-line-end" data-line-end="end" cx="' + round(b.x) + '" cy="' + round(b.y) + '" r="5.5" style="cursor:move"/>';
            } else {
                const pts = {
                    nw: pt(0, 0),
                    n: pt(o.w / 2, 0),
                    ne: pt(o.w, 0),
                    e: pt(o.w, o.h / 2),
                    se: pt(o.w, o.h),
                    s: pt(o.w / 2, o.h),
                    sw: pt(0, o.h),
                    w: pt(0, o.h / 2)
                };
                const order = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'];
                const poly = order.map(k => round(pts[k].x) + ',' + round(pts[k].y)).join(' ');
                html += '<polygon class="sel-outline solid" points="' + poly + '"/>';
                const centerS = toScreen({ x: cx, y: cy });
                let vx = pts.n.x - centerS.x;
                let vy = pts.n.y - centerS.y;
                const len = Math.hypot(vx, vy) || 1;
                vx /= len;
                vy /= len;
                const rh = { x: pts.n.x + vx * 26, y: pts.n.y + vy * 26 };
                html += '<line class="ov-rot-line" x1="' + round(pts.n.x) + '" y1="' + round(pts.n.y) + '" x2="' + round(rh.x) + '" y2="' + round(rh.y) + '"/>';
                html += '<circle class="ov-rot-handle" data-handle="rotate" cx="' + round(rh.x) + '" cy="' + round(rh.y) + '" r="6" style="cursor:grab"/>';
                order.forEach(k => {
                    html += handleMarkup(k, pts[k].x, pts[k].y, true);
                });
            }
        } else if (sel.length > 1) {
            const b = selectionBoundsArt();
            const p1 = toScreen({ x: b.x, y: b.y });
            const p2 = toScreen({ x: b.x + b.w, y: b.y + b.h });
            const x1 = Math.min(p1.x, p2.x), y1 = Math.min(p1.y, p2.y);
            const x2 = Math.max(p1.x, p2.x), y2 = Math.max(p1.y, p2.y);
            html += '<rect class="sel-outline" x="' + round(x1) + '" y="' + round(y1) + '" width="' + round(x2 - x1) + '" height="' + round(y2 - y1) + '"/>';
            const hx = (x1 + x2) / 2, hy = (y1 + y2) / 2;
            const handles = {
                nw: [x1, y1], n: [hx, y1], ne: [x2, y1], e: [x2, hy],
                se: [x2, y2], s: [hx, y2], sw: [x1, y2], w: [x1, hy]
            };
            Object.keys(handles).forEach(k => {
                html += handleMarkup(k, handles[k][0], handles[k][1], false);
            });
        } else if (state.artboardSelected && !state.draft && !state.marquee && (!drag || drag.type === 'artboardResize')) {
            const p1 = toScreen({ x: 0, y: 0 });
            const p2 = toScreen({ x: state.doc.width, y: state.doc.height });
            const x1 = Math.min(p1.x, p2.x), y1 = Math.min(p1.y, p2.y);
            const x2 = Math.max(p1.x, p2.x), y2 = Math.max(p1.y, p2.y);
            html += '<rect class="ov-artboard-outline" x="' + round(x1) + '" y="' + round(y1) + '" width="' + round(x2 - x1) + '" height="' + round(y2 - y1) + '"/>';
            const hx = (x1 + x2) / 2, hy = (y1 + y2) / 2;
            const handles = {
                nw: [x1, y1], n: [hx, y1], ne: [x2, y1], e: [x2, hy],
                se: [x2, y2], s: [hx, y2], sw: [x1, y2], w: [x1, hy]
            };
            Object.keys(handles).forEach(k => {
                html += handleMarkup(k, handles[k][0], handles[k][1], true, true);
            });
        }
        if (state.guides && (state.guides.x.length || state.guides.y.length)) {
            const vp = getViewportSize();
            state.guides.x.forEach(gx => {
                const sx = toScreen({ x: gx, y: 0 }).x;
                html += '<line class="ov-guide" x1="' + round(sx) + '" y1="0" x2="' + round(sx) + '" y2="' + round(vp.h) + '"/>';
            });
            state.guides.y.forEach(gy => {
                const sy = toScreen({ x: 0, y: gy }).y;
                html += '<line class="ov-guide" x1="0" y1="' + round(sy) + '" x2="' + round(vp.w) + '" y2="' + round(sy) + '"/>';
            });
        }
        overlayLayer.innerHTML = html;
    }

    function renderStatus() {
        if (zoomLabel) zoomLabel.textContent = Math.round(state.zoom * 100) + '%';
        if (!statusInfo) return;
        statusInfo.textContent = state.doc.width + ' × ' + state.doc.height + ' · ' + Math.round(state.zoom * 100) + '% · ' + state.objects.length + NUM_SEP + T.objects + (state.selection.size ? ' · ' + state.selection.size + NUM_SEP + T.selected : '');
    }

    function eyeMarkup(visible) {
        if (visible) {
            return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.6"/></svg>';
        }
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l16 16"/><path d="M9.8 6.3A10.7 10.7 0 0112 6c6 0 9.5 6 9.5 6a17 17 0 01-3.2 3.8M6.2 8.1A16.6 16.6 0 002.5 12s3.5 6 9.5 6c1.1 0 2.1-.2 3-.5"/></svg>';
    }

    function lockMarkup(locked) {
        if (locked) {
            return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 017 0v3"/></svg>';
        }
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 016.7-1.4"/></svg>';
    }

    function chevronMarkup() {
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
    }

    function gripMarkup() {
        return '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="8.5" cy="6" r="2.1"/><circle cx="15.5" cy="6" r="2.1"/><circle cx="8.5" cy="12" r="2.1"/><circle cx="15.5" cy="12" r="2.1"/><circle cx="8.5" cy="18" r="2.1"/><circle cx="15.5" cy="18" r="2.1"/></svg>';
    }

    function groupThumbMarkup() {
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>';
    }

    function artboardThumbMarkup() {
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 15l4.5-4.5 3.5 3.5 2.5-2.5L20 16"/></svg>';
    }

    function polygonThumbMarkup() {
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5l7.5 5.4-2.9 8.8H7.4L4.5 8.9z"/></svg>';
    }

    function objectSwatchColor(o) {
        if (!o) return '#dbeafe';
        let swatch = o.type === 'image' ? '#cfe3f7' : (o.fill && o.fill !== 'none' ? o.fill : 'transparent');
        if (!/^#[0-9a-f]{3,8}$/i.test(swatch)) swatch = '#dbeafe';
        return swatch;
    }

    function objectThumbIsIcon(o) {
        return !!(o && (o.type === 'image' || isTextEditableObject(o)));
    }

    function objectThumbMarkup(o) {
        if (o && o.type === 'image') return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4" width="17" height="16" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="M4 17l4.5-4 3.5 3 2.5-2 5 4"/></svg>';
        if (isTextEditableObject(o)) return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7V4.5h14V7"/><path d="M12 4.5v15"/><path d="M8.5 19.5h7"/></svg>';
        return '<span class="layer-swatch" style="background:' + esc(objectSwatchColor(o)) + '"></span>';
    }

    function subArtboardThumbMarkup() {
        return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="2" stroke-dasharray="2.5 2"/><rect x="7.5" y="8.5" width="9" height="7" rx="1" stroke-width="1.5"/></svg>';
    }

    function objectTypeLabel(o) {
        if (!o) return '';
        if (o.type === 'image' && o.pdfSourceId) return o.isSvg ? 'SVG' : 'PDF';
        if (o.type === 'image' && o.isSvg) return 'SVG';
        if (o.type === 'raw' && rawHasText(o)) {
            const marks = (o.markup || '').match(/<text[\s>]/gi);
            return marks && marks.length > 1 ? T.textGroup : T.text;
        }
        return T[o.type] || o.type;
    }

    function layerObjectHtml(o, parentGroup) {
        const groupSelected = !!(parentGroup && state.selectedGroupId === parentGroup.id);
        const active = state.selection.has(o.id) && !groupSelected ? ' active' : '';
        const hidden = o.hidden ? ' hidden' : '';
        const parentHidden = parentGroup && parentGroup.hidden ? ' parent-hidden' : '';
        const locked = o.locked ? ' locked' : '';
        const parentLocked = parentGroup && parentGroup.locked ? ' parent-locked' : '';
        const child = parentGroup ? ' child' : '';
        const typeLabel = objectTypeLabel(o);
        const visTitle = o.hidden ? T.showLayer : T.hideLayer;
        const lockTitle = locked || parentLocked ? T.unlock : T.lock;
        return '<div class="layer-row' + child + active + hidden + parentHidden + locked + parentLocked + '" data-id="' + o.id + '">' +
            '<span class="layer-drag" title="' + esc(T.dragLayer) + '" aria-label="' + esc(T.dragLayer) + '">' + gripMarkup() + '</span>' +
            '<button class="layer-vis" data-vis="' + o.id + '" title="' + esc(visTitle) + '">' + eyeMarkup(!o.hidden) + '</button>' +
            '<button class="layer-lock' + (locked || parentLocked ? ' active' : '') + '" data-lock="' + o.id + '"' + (parentLocked ? ' disabled' : '') + ' title="' + esc(lockTitle) + '">' + lockMarkup(!!(locked || parentLocked)) + '</button>' +
            '<span class="layer-thumb' + (objectThumbIsIcon(o) ? ' object-thumb' : '') + '">' + objectThumbMarkup(o) + '</span>' +
            '<span class="layer-info">' +
            '<span class="layer-name">' + esc(o.name || typeLabel) + '</span>' +
            '<span class="layer-sub layer-type">' + esc(typeLabel) + '</span>' +
            '</span>' +
            '</div>';
    }

    function layerChildNodes(container) {
        const containerId = container ? container.id : null;
        const childGroupMap = new Map();
        state.groups.forEach(g => {
            if (!isSubArtboardGroup(g) && (g.parentId || null) === containerId) childGroupMap.set(g.id, g);
        });
        const nodes = [];
        const emitted = new Set();
        for (let i = state.objects.length - 1; i >= 0; i -= 1) {
            const o = state.objects[i];
            const directParent = groupOfObject(o.id);
            if (!directParent) {
                if (!container) nodes.push({ object: o });
                continue;
            }
            if (container && directParent.id === containerId) {
                nodes.push({ object: o });
                continue;
            }
            if (isSubArtboardGroup(directParent)) continue;
            let top = directParent;
            let guard = 0;
            while (top && top.parentId && top.parentId !== containerId && guard < 16) {
                top = groupById(top.parentId);
                guard += 1;
            }
            if (!top || isSubArtboardGroup(top)) continue;
            const belongs = container ? top.parentId === containerId : !top.parentId;
            if (belongs && childGroupMap.has(top.id) && !emitted.has(top.id)) {
                emitted.add(top.id);
                nodes.push({ group: top });
            }
        }
        childGroupMap.forEach((g, id) => {
            if (!emitted.has(id)) nodes.push({ group: g });
        });
        return nodes;
    }

    function layerGroupHtml(g, isSub) {
        if (!g) return '';
        const active = state.selectedGroupId === g.id ? ' active' : '';
        const hidden = g.hidden ? ' hidden' : '';
        const locked = g.locked ? ' locked' : '';
        const rowCls = isSub ? ' subartboard-row' : '';
        const groupCls = isSub ? ' subartboard-group' : '';
        const thumb = isSub ? subArtboardThumbMarkup() : groupThumbMarkup();
        const subText = isSub ? T.subArtboard : T.group;
        const nameFallback = isSub ? T.subArtboard : T.group;
        const count = groupDirectUnitCount(g);
        let html = '<div class="layer-group' + groupCls + '" data-layer-group="' + g.id + '">';
        html += '<div class="layer-row group-row' + rowCls + active + hidden + locked + '" data-group-id="' + g.id + '">' +
            '<span class="layer-drag" title="' + esc(T.dragLayer) + '" aria-label="' + esc(T.dragLayer) + '">' + gripMarkup() + '</span>' +
            '<button class="layer-toggle' + (g.collapsed ? '' : ' open') + '" data-toggle-group="' + g.id + '" title="' + esc(g.collapsed ? T.expandGroup : T.collapseGroup) + '" aria-expanded="' + (!g.collapsed) + '">' + chevronMarkup() + '</button>' +
            '<button class="layer-vis" data-vis-group="' + g.id + '" title="' + esc(g.hidden ? T.showLayer : T.hideLayer) + '">' + eyeMarkup(!g.hidden) + '</button>' +
            '<button class="layer-lock' + (g.locked ? ' active' : '') + '" data-lock-group="' + g.id + '" title="' + esc(g.locked ? T.unlock : T.lock) + '">' + lockMarkup(!!g.locked) + '</button>' +
            '<span class="layer-thumb group-thumb' + (isSub ? ' subartboard-thumb' : '') + '">' + thumb + '</span>' +
            '<span class="layer-info">' +
            '<span class="layer-name">' + esc(g.name || nameFallback) + '</span>' +
            '<span class="layer-sub">' + esc(subText) + ' · ' + count + NUM_SEP + esc(T.groupItems) + '</span>' +
            '</span>' +
            '</div>';
        if (!g.collapsed) {
            html += '<div class="layer-children" data-group-children="' + g.id + '">';
            layerChildNodes(g).forEach(node => {
                if (node.object) html += layerObjectHtml(node.object, g);
                else html += layerGroupHtml(node.group, false);
            });
            html += '</div>';
        }
        html += '</div>';
        return html;
    }

    function renderLayers() {
        const doc = state.doc;
        if (artboardMeta) artboardMeta.textContent = doc.width + ' × ' + doc.height;
        if (artboardRow) artboardRow.classList.toggle('active', state.selection.size === 0 && state.artboardSelected);
        const lc = $('layerCount');
        if (lc) lc.textContent = String(state.objects.length);
        if (!layerList) return;
        const subGroups = subArtboardGroups();
        if (!state.objects.length && !subGroups.length) {
            layerList.innerHTML = '<div class="layer-empty">' + esc(T.emptyLayers) + '</div>';
            return;
        }
        let html = '';
        subGroups.slice().reverse().forEach(g => {
            html += layerGroupHtml(g, true);
        });
        layerChildNodes(null).forEach(node => {
            if (node.object) html += layerObjectHtml(node.object, null);
            else html += layerGroupHtml(node.group, false);
        });
        layerList.innerHTML = html;
    }

    function setValue(id, value) {
        const el = $(id);
        if (el && document.activeElement !== el) el.value = value;
    }

    function setDisabled(id, disabled) {
        const el = $(id);
        if (el) el.disabled = disabled;
    }

    function syncAlignTargetUi() {
        if (!alignTargetSel) return;
        const hasSub = subArtboardGroups().length > 0;
        if (state.alignTarget === 'subartboard' && !hasSub) state.alignTarget = 'artboard';
        const subOpt = alignTargetSel.querySelector('option[value="subartboard"]');
        if (subOpt) subOpt.disabled = !hasSub;
        if (document.activeElement !== alignTargetSel) alignTargetSel.value = state.alignTarget;
    }

    function renderInspector() {
        if (!inspector) return;
        const doc = state.doc;
        setValue('docWidth', doc.width);
        setValue('docHeight', doc.height);
        setValue('gridSize', state.gridSize);
        const bgNone = doc.background === 'none';
        const bgHex = toHexColor(doc.background, '#ffffff');
        if (docBg && document.activeElement !== docBg) docBg.value = bgHex === 'none' ? '#ffffff' : bgHex;
        if (docBgHex) docBgHex.textContent = doc.background;
        if (docBgNone) docBgNone.classList.toggle('active', bgNone);
        if (artboardMeta) artboardMeta.textContent = doc.width + ' × ' + doc.height;
        const polygonActive = state.tool === 'polygon';
        if (polygonPanel) polygonPanel.hidden = !polygonActive;
        if (polygonActive) {
            if (artboardPanel) artboardPanel.hidden = true;
            if (selectionPanel) selectionPanel.hidden = true;
            if (inspectorTitle) inspectorTitle.textContent = T.polygonPanelTitle;
            if (inspectorSub) inspectorSub.textContent = state.polygonMode === 'manual' ? T.polygonModeManual : T.polygonModeRegular;
            if (inspectorMark) {
                inspectorMark.classList.add('has-thumb');
                inspectorMark.style.background = '';
                inspectorMark.innerHTML = polygonThumbMarkup();
            }
            if (polygonModeSel && document.activeElement !== polygonModeSel) polygonModeSel.value = state.polygonMode;
            if (polygonSidesInput && document.activeElement !== polygonSidesInput) polygonSidesInput.value = String(polygonSideCount());
            if (polygonSidesField) polygonSidesField.hidden = state.polygonMode !== 'regular';
            if (polygonHint) polygonHint.textContent = state.polygonMode === 'manual' ? T.polyHintManual : T.polyHintRegular;
            return;
        }

        syncAlignTargetUi();
        const sel = selectedObjects();
        const hasSel = sel.length > 0;
        const single = sel.length === 1 ? sel[0] : null;
        const activeG = activeGroup();
        const activeSub = !!(activeG && isSubArtboardGroup(activeG));
        const showSelection = hasSel || activeSub;
        const artboardActive = !showSelection && state.artboardSelected;
        const groupBox = activeG ? groupBounds(activeG) : null;
        const selectionBadge = $('selectionCount');
        if (selectionBadge) selectionBadge.textContent = sel.length > 1 ? sel.length + NUM_SEP + T.selected : '';
        if (artboardPanel) artboardPanel.hidden = !artboardActive;
        if (selectionPanel) selectionPanel.hidden = !showSelection;
        if (inspectorTitle) {
            inspectorTitle.textContent = showSelection
                ? (activeG ? (activeG.name || (activeSub ? T.subArtboard : T.group)) : (single ? (single.name || objectTypeLabel(single)) : sel.length + NUM_SEP + T.selected))
                : (artboardActive ? T.artboard : T.noSelection);
        }
        if (inspectorSub) {
            inspectorSub.textContent = showSelection
                ? (activeG ? (activeSub ? T.subArtboard : T.group) + ' · ' + groupDirectUnitCount(activeG) + NUM_SEP + T.groupItems + ' · ' + round(groupBox.w) + ' × ' + round(groupBox.h) : (single ? objectTypeLabel(single) + ' · ' + round(single.w) + ' × ' + round(single.h) : T.multiObjects))
                : (artboardActive ? T.artboardSub + ' · ' + doc.width + ' × ' + doc.height : T.noSelectionSub);
        }
        if (inspectorMark) {
            let thumbHtml = '';
            if (activeG) thumbHtml = activeSub ? subArtboardThumbMarkup() : groupThumbMarkup();
            else if (single) thumbHtml = objectThumbMarkup(single);
            else if (sel.length > 1) thumbHtml = groupThumbMarkup();
            else if (artboardActive) thumbHtml = artboardThumbMarkup();
            inspectorMark.classList.toggle('has-thumb', !!thumbHtml);
            inspectorMark.style.background = '';
            inspectorMark.innerHTML = thumbHtml;
        }
        if (!showSelection) {
            if (btnGroup) btnGroup.disabled = true;
            if (btnUngroup) {
                btnUngroup.disabled = true;
                btnUngroup.textContent = T.ungroup;
            }
            document.querySelectorAll('[data-distribute]').forEach(btn => { btn.disabled = true; });
            if (textSection) textSection.hidden = true;
            if (textBoxSection) textBoxSection.hidden = true;
            if (lineSection) lineSection.hidden = true;
            if (pdfSection) pdfSection.hidden = true;
            if (subArtboardSection) subArtboardSection.hidden = true;
            return;
        }
        const nameTarget = activeG || single;
        setDisabled('propName', !nameTarget);
        setValue('propName', nameTarget ? (nameTarget.name || (activeSub ? T.subArtboard : (activeG ? T.group : ''))) : '');
        if (btnGroup) btnGroup.disabled = !canGroupSelection();
        if (btnUngroup) {
            btnUngroup.disabled = !(activeG || (single && canSplitRaw(single)));
            btnUngroup.textContent = activeG ? T.ungroup : ((single && canSplitRaw(single)) ? T.splitRaw : T.ungroup);
        }
        const distCount = activeG ? groupDirectUnits(activeG).length : selectionUnits().length;
        document.querySelectorAll('[data-distribute]').forEach(btn => { btn.disabled = distCount < 2; });
        const b = activeG ? groupBox : (single ? { x: single.x, y: single.y, w: single.w, h: single.h } : selectionBoundsArt());
        setValue('propX', round(b.x));
        setValue('propY', round(b.y));
        setValue('propW', round(b.w));
        setValue('propH', round(b.h));
        setValue('propRot', single ? round(single.rotation || 0) : 0);
        ['propX', 'propY', 'propW', 'propH'].forEach(id => setDisabled(id, !(single || activeSub)));
        setDisabled('propRot', !single);

        if (activeSub) {
            if (propRadiusField) propRadiusField.style.display = 'none';
            if (appearanceSection) appearanceSection.hidden = true;
            if (textBoxSection) textBoxSection.hidden = true;
            if (textSection) textSection.hidden = true;
            if (lineSection) lineSection.hidden = true;
            if (pdfSection) pdfSection.hidden = true;
            if (subArtboardSection) subArtboardSection.hidden = false;
            const subNoFill = !activeG.fill || activeG.fill === 'none';
            if (subFill && document.activeElement !== subFill) subFill.value = toHexColor(activeG.fill, '#f8fbff');
            if (subFillNone) subFillNone.classList.toggle('active', subNoFill);
            setValue('subFillOpacity', Math.round(clamp(Number(activeG.fillOpacity == null ? 0.72 : activeG.fillOpacity), 0, 1) * 100));
            const subNoStroke = !activeG.stroke || activeG.stroke === 'none';
            if (subStroke && document.activeElement !== subStroke) subStroke.value = toHexColor(activeG.stroke, '#8fb1d4');
            if (subStrokeNone) subStrokeNone.classList.toggle('active', subNoStroke);
            setValue('subStrokeWidth', round(toUiUnits(activeG.strokeWidth == null ? 1.4 / docUiScale() : activeG.strokeWidth)));
            if (subStrokeDash && document.activeElement !== subStrokeDash) subStrokeDash.value = ['solid', 'dashed', 'dotted'].indexOf(activeG.strokeDash) >= 0 ? activeG.strokeDash : 'dashed';
            return;
        }
        if (subArtboardSection) subArtboardSection.hidden = true;
        if (appearanceSection) appearanceSection.hidden = false;
        if (propRadiusField) propRadiusField.style.display = single && single.type === 'rect' ? '' : 'none';
        if (single && single.type === 'rect') setValue('propRadius', round(single.radius || 0));

        const supportsFill = o => o.type !== 'image' && o.type !== 'line' && o.type !== 'path';
        const showFill = sel.every(supportsFill);
        if (fillField) fillField.hidden = !showFill;
        const showBoxStyle = !!(single && single.type === 'text');
        const allNativeText = sel.every(o => o.type === 'text');
        if (fillFieldLabel) fillFieldLabel.textContent = allNativeText ? T.fillTextColor : T.fillColor;
        if (strokeField) strokeField.hidden = showBoxStyle;
        if (strokeWidthField) strokeWidthField.hidden = showBoxStyle;
        if (strokeDashField) strokeDashField.hidden = showBoxStyle;
        if (opacityField) opacityField.classList.remove('full');
        if (textBoxSection) textBoxSection.hidden = !showBoxStyle;

        const first = single || sel[0];
        const allFillNone = sel.every(o => !o.fill || o.fill === 'none');
        const allStrokeNone = sel.every(o => !o.stroke || o.stroke === 'none');
        const fillHex = toHexColor(first.fill, '#dbeafe');
        const strokeHex = toHexColor(first.stroke, '#4d86c6');
        if (propFill && document.activeElement !== propFill) propFill.value = fillHex === 'none' ? '#dbeafe' : fillHex;
        if (propStroke && document.activeElement !== propStroke) propStroke.value = strokeHex === 'none' ? '#4d86c6' : strokeHex;
        if (propFillHex) propFillHex.textContent = allFillNone ? 'none' : (first.fill || 'none');
        if (propStrokeHex) propStrokeHex.textContent = allStrokeNone ? 'none' : (first.stroke || 'none');
        if (fillRow) fillRow.classList.toggle('none-active', allFillNone);
        if (strokeRow) strokeRow.classList.toggle('none-active', allStrokeNone);
        if (propFillNone) propFillNone.classList.toggle('active', allFillNone);
        if (propStrokeNone) propStrokeNone.classList.toggle('active', allStrokeNone);
        setValue('propStrokeWidth', toUiUnits(first.strokeWidth == null ? 0 : first.strokeWidth));
        if (propStrokeDash && document.activeElement !== propStrokeDash) propStrokeDash.value = first.strokeDash === 'dashed' || first.strokeDash === 'dotted' ? first.strokeDash : 'solid';
        setValue('propOpacity', Math.round(clamp(first.opacity == null ? 1 : first.opacity, 0, 1) * 100));
        if (showBoxStyle) {
            const boxFillNone = !single.boxFill || single.boxFill === 'none';
            const boxFillHex = boxFillNone ? '#ffffff' : toHexColor(single.boxFill, '#ffffff');
            if (propBoxFill && document.activeElement !== propBoxFill) propBoxFill.value = boxFillHex;
            if (propBoxFillHex) propBoxFillHex.textContent = boxFillNone ? 'none' : (single.boxFill || 'none');
            if (boxFillRow) boxFillRow.classList.toggle('none-active', boxFillNone);
            if (propBoxFillNone) propBoxFillNone.classList.toggle('active', boxFillNone);
            const boxStrokeNone = !single.stroke || single.stroke === 'none';
            const boxStrokeHex = boxStrokeNone ? '#4d86c6' : toHexColor(single.stroke, '#4d86c6');
            if (propBoxStroke && document.activeElement !== propBoxStroke) propBoxStroke.value = boxStrokeHex;
            if (propBoxStrokeHex) propBoxStrokeHex.textContent = boxStrokeNone ? 'none' : (single.stroke || 'none');
            if (boxStrokeRow) boxStrokeRow.classList.toggle('none-active', boxStrokeNone);
            if (propBoxStrokeNone) propBoxStrokeNone.classList.toggle('active', boxStrokeNone);
            setValue('propBoxStrokeWidth', toUiUnits(single.strokeWidth == null ? 0 : single.strokeWidth));
            if (propBoxStrokeDash && document.activeElement !== propBoxStrokeDash) propBoxStrokeDash.value = single.strokeDash === 'dashed' || single.strokeDash === 'dotted' ? single.strokeDash : 'solid';
            setValue('propBoxRadius', round(single.boxRadius || 0));
        }

        const pdfTarget = single && single.type === 'image' && single.pdfSourceId ? single : null;
        if (pdfSection) pdfSection.hidden = !pdfTarget;
        if (pdfTarget) {
            const isConverting = convertingPdfIds.has(pdfTarget.id);
            if (pdfFormatValue) pdfFormatValue.textContent = pdfTarget.isSvg ? (pdfTarget.pdfRasterized ? T.pdfFormatSvgBitmap : T.pdfFormatSvg) : T.pdfFormatBitmap;
            if (btnPdfToSvg) {
                btnPdfToSvg.hidden = !!pdfTarget.isSvg;
                btnPdfToSvg.disabled = isConverting;
                btnPdfToSvg.textContent = isConverting ? T.pdfConverting : T.btnPdfToSvg;
            }
        }

        const isLineLike = sel.every(o => o.type === 'line' || o.type === 'path' || o.type === 'polygon');
        if (lineSection) lineSection.hidden = !isLineLike;
        if (isLineLike) {
            if (propStartArrow && document.activeElement !== propStartArrow) propStartArrow.value = markerKind(first, 'start');
            if (propEndArrow && document.activeElement !== propEndArrow) propEndArrow.value = markerKind(first, 'end');
            if (propMarkerSize) setValue('propMarkerSize', toUiUnits(effectiveMarkerSize(first, Number(first.strokeWidth) || 0)));
        }

        const isNativeText = !!(single && single.type === 'text');
        const isRawText = !!(single && rawHasText(single));
        const isText = isNativeText || isRawText;
        const lhField = $('lineHeightField');
        const lsField = $('letterSpacingField');
        if (lhField) lhField.style.display = isNativeText ? '' : 'none';
        if (lsField) lsField.style.display = isNativeText ? '' : 'none';
        if (textVAlignField) textVAlignField.hidden = !isNativeText;
        if (textSection) textSection.hidden = !isText;
        if (isText) {
            if (textContentField) textContentField.hidden = !isNativeText;
            if (textFormatField) textFormatField.hidden = !isNativeText;
            if (isNativeText) {
                setValue('propText', single.text || '');
                setValue('propTextFormat', single.markdown ? 'markdown' : 'plain');
                setValue('propFontSize', toUiUnits(single.fontSize || 24));
                setValue('propTextAnchor', single.textAnchor || 'start');
                setValue('propTextVAlign', single.textVAlign === 'middle' || single.textVAlign === 'bottom' ? single.textVAlign : 'top');
                setValue('propLineHeight', round(clamp(Number(single.lineHeight) || 1.25, 0.5, 5), 2));
                setValue('propLetterSpacing', toUiUnits(single.letterSpacing || 0));
            } else {
                setValue('propFontSize', toUiUnits(single.textFontSize || 12));
                setValue('propTextAnchor', single.textTextAnchor || 'start');
            }
            const activeWeight = parseInt(isNativeText ? (single.fontWeight || '400') : (single.textFontWeight || '400'), 10) || 400;
            const activeStyle = isNativeText ? (single.fontStyle || 'normal') : (single.textFontStyle || 'normal');
            const isBold = activeWeight >= 600;
            const isItalic = /italic|oblique/i.test(activeStyle);
            if (btnBold) {
                btnBold.classList.toggle('active', isBold);
                btnBold.setAttribute('aria-pressed', isBold ? 'true' : 'false');
            }
            if (btnItalic) {
                btnItalic.classList.toggle('active', isItalic);
                btnItalic.setAttribute('aria-pressed', isItalic ? 'true' : 'false');
            }
            if (propFontFamily && document.activeElement !== propFontFamily) {
                populateFontSelect(isNativeText ? (single.fontFamily || '') : (single.textFontFamily || ''));
            }
        }
    }

    function renderAll() {
        if (state.nodeEdit) {
            const no = state.objects.find(o => o.id === state.nodeEdit.id);
            if (!no || !isNodeEditable(no) || state.selection.size !== 1 || !state.selection.has(no.id)) state.nodeEdit = null;
        }
        if (state.selection.size) state.artboardSelected = false;
        renderCanvas();
        renderLayers();
        renderInspector();
        updateToolUI();
    }

    function updateToolUI() {
        if (toolPalette) {
            toolPalette.querySelectorAll('[data-tool]').forEach(btn => {
                const active = btn.dataset.tool === state.tool && !(state.cropMode && btn.dataset.tool === 'select');
                btn.classList.toggle('active', active);
            });
        }
        if (svg) {
            svg.classList.remove('tool-select', 'tool-pan', 'tool-rect', 'tool-ellipse', 'tool-line', 'tool-polygon', 'tool-path', 'tool-text');
            svg.classList.add('tool-' + state.tool);
            svg.classList.toggle('space-pan', spaceDown);
        }
        if (btnGrid) btnGrid.classList.toggle('active', state.showGrid);
        if (btnSnap) btnSnap.classList.toggle('active', state.snap);
        if (btnCrop) btnCrop.classList.toggle('active', !!state.cropMode);
        updateHistoryButtons();
    }

    function setTool(tool) {
        if (!tool) return;
        if (tool !== 'select' && state.cropMode) state.cropMode = false;
        state.tool = tool;
        state.draft = null;
        state.guides = { x: [], y: [] };
        state.nodeEdit = null;
        drag = null;
        renderOverlay();
        updateToolUI();
        renderInspector();
    }

    function syncGridPattern() {
        const gs = Math.max(2, Number(state.gridSize) || 20);
        gridPattern.setAttribute('width', gs);
        gridPattern.setAttribute('height', gs);
        gridPath.setAttribute('d', 'M' + gs + ' 0H0V' + gs);
    }

    function ensureGridFitsDoc() {
        const minDim = Math.min(Number(state.doc.width) || 1, Number(state.doc.height) || 1);
        if (state.gridSize > Math.max(2, minDim / 10)) {
            state.gridSize = clamp(Math.round(minDim / 25), 2, 500);
            if ($('gridSize')) $('gridSize').value = state.gridSize;
            syncGridPattern();
        }
    }

    function fitToScreen() {
        const vp = getViewportSize();
        const z = Math.min((vp.w - 90) / state.doc.width, (vp.h - 90) / state.doc.height, 16);
        state.zoom = Math.max(0.05, z || 1);
        state.pan.x = (vp.w - state.doc.width * state.zoom) / 2;
        state.pan.y = (vp.h - state.doc.height * state.zoom) / 2;
        renderCanvas();
    }

    function setZoom(newZoom, centerScreen) {
        const vp = getViewportSize();
        const cx = centerScreen ? centerScreen.x : vp.w / 2;
        const cy = centerScreen ? centerScreen.y : vp.h / 2;
        const art = toArt(cx, cy);
        state.zoom = clamp(newZoom, 0.05, 30);
        state.pan.x = cx - art.x * state.zoom;
        state.pan.y = cy - art.y * state.zoom;
        applySceneTransform();
        renderOverlay();
        renderStatus();
    }

    function updateDocFields() {
        if ($('docWidth')) $('docWidth').value = state.doc.width;
        if ($('docHeight')) $('docHeight').value = state.doc.height;
        if (docBg) docBg.value = toHexColor(state.doc.background, '#ffffff');
        if (docBgHex) docBgHex.textContent = state.doc.background;
        if ($('gridSize')) $('gridSize').value = state.gridSize;
    }

    function addTextAt(x, y) {
        const o = createObject('text', { x: snapValue(x), y: snapValue(y) });
        refreshTextSize(o);
        state.objects.push(o);
        const attached = attachNewObjectToSubArtboard(o);
        selectCreatedObject(o, attached);
        setTool('select');
        commit();
        renderAll();
        beginNativeInlineEdit(o);
    }

    function isSvgFile(file) {
        if (!file) return false;
        return /svg/i.test(file.type || '') || /\.svg$/i.test(file.name || '');
    }

    function fileBaseName(name) {
        return String(name || '').replace(/\.[^.]+$/, '').trim();
    }

    function isPdfFile(file) {
        if (!file) return false;
        return /pdf/i.test(file.type || '') || /\.pdf$/i.test(file.name || '');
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
            const viewport = page.getViewport({ scale: scale });
            const canvas = document.createElement('canvas');
            canvas.width = Math.max(1, Math.round(viewport.width));
            canvas.height = Math.max(1, Math.round(viewport.height));
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            await page.render({ canvasContext: ctx, viewport: viewport, background: '#ffffff' }).promise;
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

    async function addPdfFromFile(file) {
        const name = fileBaseName(file.name) || 'PDF';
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
            return placeImageObject({
                href: bmp.href,
                nw: bmp.width,
                nh: bmp.height,
                name: name,
                isSvg: false,
                pdfSourceId: sid
            });
        } catch (err) {
            console.error(err);
            toast(T.toastPdfImportFail);
            return null;
        }
    }

    async function convertPdfImageToSvg(o) {
        if (!o || o.type !== 'image' || !o.pdfSourceId || o.isSvg || convertingPdfIds.has(o.id)) return false;
        const src = pdfSources.get(o.pdfSourceId);
        if (!src) {
            toast(T.toastPdfSourceMissing);
            return false;
        }
        convertingPdfIds.add(o.id);
        if (state.selection.has(o.id)) renderInspector();
        toast(T.toastPdfConverting);
        try {
            const PdfToSvg = await ensurePdfToSvgScript();
            if (!state.objects.some(x => x.id === o.id)) return false;
            toast(T.toastPdfEngineLoading);
            const scale = Math.max(1, (src.bitmapWidth || o.w) / Math.max(1, o.w));
            const pixelWidth = Math.max(1, Math.round(o.w * scale));
            const pixelHeight = Math.max(1, Math.round(o.h * scale));
            const res = await PdfToSvg.convert(src.bytes, {
                page: 1,
                pixelWidth: pixelWidth,
                pixelHeight: pixelHeight,
                background: '#ffffff'
            });
            if (!res || !res.svg) throw new Error('empty converted svg');
            const live = state.objects.find(x => x.id === o.id);
            if (!live) return false;
            if (!res.rasterized) {
                const editable = replaceImageWithEditableSvg(live, res.svg, live.name || src.name);
                if (editable) {
                    src.vectorSvg = res.svg;
                    convertingPdfIds.delete(o.id);
                    commit();
                    renderAll();
                    toast(T.toastPdfConverted);
                    return true;
                }
            }
            live.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(res.svg);
            live.isSvg = true;
            live.pdfRasterized = !!res.rasterized;
            src.vectorSvg = res.svg;
            convertingPdfIds.delete(o.id);
            commit();
            renderAll();
            toast(res.rasterized ? T.toastPdfConvertedBitmap : T.toastPdfConverted);
            return true;
        } catch (err) {
            console.error(err);
            toast(T.toastPdfConvertFail);
            return false;
        } finally {
            convertingPdfIds.delete(o.id);
            if (state.selection.has(o.id)) renderInspector();
        }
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
            const wAttr = root.getAttribute('width') || '';
            const hAttr = root.getAttribute('height') || '';
            const wPx = svgLengthValuePx(wAttr);
            const hPx = svgLengthValuePx(hAttr);
            const vb = (root.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number);
            const hasVb = vb.length === 4 && vb.every(n => !isNaN(n)) && vb[2] > 0 && vb[3] > 0;
            if (hasVb) {
                if (wPx && hPx) return { w: wPx, h: hPx };
                if (wPx) return { w: wPx, h: wPx * vb[3] / vb[2] };
                if (hPx) return { w: hPx * vb[2] / vb[3], h: hPx };
                return { w: vb[2], h: vb[3] };
            }
            let w = wPx;
            let h = hPx;
            if (!w && !h) {
                w = 300;
                h = 150;
            } else if (!w) {
                w = h;
            } else if (!h) {
                h = w;
            }
            return { w: w, h: h };
        } catch (err) {
            return null;
        }
    }

    function imagePlacementRect(nwRaw, nhRaw, fitArtboard) {
        const nw = Math.max(1, Number(nwRaw) || 300);
        const nh = Math.max(1, Number(nhRaw) || 200);
        const fill = fitArtboard ? 0.8 : 0.6;
        const maxW = Math.max(1, state.doc.width * fill);
        const maxH = Math.max(1, state.doc.height * fill);
        const ratio = fitArtboard ? Math.min(maxW / nw, maxH / nh) : Math.min(maxW / nw, maxH / nh, 1);
        const w = Math.max(1, round(nw * ratio, 2));
        const h = Math.max(1, round(nh * ratio, 2));
        const offset = (state.objects.length % 6) * 16;
        return {
            x: round((state.doc.width - w) / 2 + offset, 2),
            y: round((state.doc.height - h) / 2 + offset, 2),
            w: w,
            h: h
        };
    }

    function placeImageObject(props) {
        const rect = imagePlacementRect(props.nw, props.nh, !!props.fitArtboard);
        const o = createObject('image', {
            x: rect.x,
            y: rect.y,
            w: rect.w,
            h: rect.h,
            href: props.href,
            name: props.name || T.image,
            isSvg: !!props.isSvg,
            pdfSourceId: props.pdfSourceId || '',
            pdfRasterized: false
        });
        state.objects.push(o);
        return o;
    }

    function addImageFromFile(file) {
        if (!file) return Promise.resolve(null);
        if (isPdfFile(file)) return addPdfFromFile(file);
        return new Promise(resolve => {
            const name = fileBaseName(file.name) || (isSvgFile(file) ? 'SVG' : T.image);
            if (isSvgFile(file)) {
                const reader = new FileReader();
                reader.onload = () => {
                    const text = String(reader.result || '');
                    const size = svgIntrinsicSize(text);
                    if (!size) {
                        toast(T.toastOpenFail);
                        resolve(null);
                        return;
                    }
                    const href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(text);
                    collectFontsFromSvgText(text);
                    const rect = imagePlacementRect(size.w, size.h, true);
                    const inserted = insertEditableSvg(text, name, rect, { select: false });
                    if (inserted) {
                        resolve({ objects: inserted.objects, group: inserted.group });
                        return;
                    }
                    resolve(placeImageObject({ href: href, nw: size.w, nh: size.h, name: name, isSvg: true, fitArtboard: true }));
                };
                reader.onerror = () => {
                    toast(T.toastImportedFail);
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
                    resolve(placeImageObject({
                        href: dataUrl,
                        nw: img.naturalWidth || 300,
                        nh: img.naturalHeight || 200,
                        name: name,
                        isSvg: false
                    }));
                };
                img.onerror = () => {
                    toast(T.toastImportedFail);
                    resolve(null);
                };
                img.src = dataUrl;
            };
            reader.onerror = () => {
                toast(T.toastImportedFail);
                resolve(null);
            };
            reader.readAsDataURL(file);
        });
    }

    function addImageFiles(files) {
        const list = Array.from(files || []);
        if (!list.length) return;
        Promise.all(list.map(file => addImageFromFile(file))).then(made => {
            const ok = made.filter(Boolean);
            if (!ok.length) return;
            const ids = [];
            let singleGroup = null;
            let editableCount = 0;
            ok.forEach(r => {
                if (r.objects) {
                    editableCount += 1;
                    r.objects.forEach(o => ids.push(o.id));
                    if (r.group) singleGroup = r.group;
                } else if (r.id) {
                    ids.push(r.id);
                }
            });
            if (!singleGroup) {
                ids.forEach(id => {
                    const o = state.objects.find(x => x.id === id);
                    if (o) attachNewObjectToSubArtboard(o);
                });
            }
            state.selection = new Set(ids);
            state.selectedGroupId = ok.length === 1 && singleGroup ? singleGroup.id : null;
            state.artboardSelected = false;
            state.draft = null;
            state.marquee = null;
            setTool('select');
            commit();
            renderAll();
            const singleSvg = ok.length === 1 && editableCount === 1;
            toast(ok.length > 1 ? T.toastImportedMany.replace('{n}', String(ok.length)) : (singleSvg ? T.toastImportedSvg : T.toastImported));
        });
    }

    function newDocument() {
        if (state.objects.length && !window.confirm(T.confirmNew)) return;
        state.doc = { width: 1200, height: 800, background: '#ffffff' };
        state.objects = [];
        state.groups = [];
        state.selectedGroupId = null;
        state.enteredSubGroupId = null;
        state.layerAnchor = null;
        clipboardGroup = null;
        collapsedMemory = {};
        pdfSources.clear();
        convertingPdfIds.clear();
        state.selection.clear();
        state.artboardSelected = true;
        state.layerAnchor = null;
        state.draft = null;
        state.marquee = null;
        importedDefs.innerHTML = '';
        importedDefs.removeAttribute('class');
        state.gridSize = 20;
        state.tool = 'select';
        updateDocFields();
        resetHistory();
        fitToScreen();
        renderAll();
        toast(T.toastNew);
    }

    function downloadBlob(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
    }

    function docExportSize(doc) {
        const sx = Number(doc.scaleX) > 0 ? Number(doc.scaleX) : 1;
        const sy = Number(doc.scaleY) > 0 ? Number(doc.scaleY) : 1;
        return { w: Math.round(doc.width * sx * 100) / 100, h: Math.round(doc.height * sy * 100) / 100 };
    }

    function buildExportSvg() {
        const doc = state.doc;
        const size = docExportSize(doc);
        let out = '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" width="' + size.w + '" height="' + size.h + '" viewBox="0 0 ' + doc.width + ' ' + doc.height + '">';
        const defsHtml = importedDefs.innerHTML.trim();
        if (defsHtml) {
            const defsClass = importedDefs.getAttribute('class');
            out += '<defs' + (defsClass ? ' class="' + esc(defsClass) + '"' : '') + '>' + defsHtml + '</defs>';
        }
        out += '<style>.art-obj.raw-fill-on *{fill:var(--raw-fill)!important}.art-obj.raw-stroke-on *{stroke:var(--raw-stroke)!important}.art-obj.raw-sw-on *{stroke-width:var(--raw-sw)!important}.art-obj.raw-dash-on *{stroke-dasharray:var(--raw-dash)!important}.art-obj.raw-font-on text,.art-obj.raw-font-on text tspan{font-family:var(--raw-font-family)!important}.art-obj.raw-fontsize-on text,.art-obj.raw-fontsize-on text tspan{font-size:var(--raw-font-size)!important}.art-obj.raw-fontweight-on text,.art-obj.raw-fontweight-on text tspan{font-weight:var(--raw-font-weight)!important}.art-obj.raw-fontstyle-on text,.art-obj.raw-fontstyle-on text tspan{font-style:var(--raw-font-style)!important}.art-obj.raw-anchor-on text,.art-obj.raw-anchor-on text tspan{text-anchor:var(--raw-anchor)!important}</style>';
        if (doc.background && doc.background !== 'none') out += '<rect data-editor-bg="1" width="' + doc.width + '" height="' + doc.height + '" fill="' + esc(doc.background) + '"/>';
        state.groups.forEach(g => {
            if (isSubArtboardGroup(g) && !g.hidden) out += subArtboardMarkup(g);
        });
        state.objects.forEach(o => {
            if (isObjectHidden(o)) return;
            out += shapeMarkup(o, true);
        });
        out += '</svg>';
        return out;
    }

    function saveSvg() {
        const blob = new Blob([buildExportSvg()], { type: 'image/svg+xml;charset=utf-8' });
        downloadBlob(blob, T.untitled + '.svg');
        toast(T.toastSaved);
    }

    function formatSvgCodeForDisplay(svg) {
        try {
            const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
            if (!doc.documentElement || doc.querySelector('parsererror')) return svg;
            const walk = (node, depth) => {
                const pad = '  '.repeat(depth);
                const tag = node.nodeName;
                const attrs = Array.from(node.attributes).map(a => ' ' + a.name + '="' + esc(a.value) + '"').join('');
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
        if (!svgCodeStatus || !svgCodeText) return;
        const n = svgCodeText.value.split('\n').length;
        svgCodeStatus.textContent = n + NUM_SEP + (n === 1 ? T.codeLine : T.codeLines);
    }

    function openSvgCodeModal() {
        if (!svgCodeModal || !svgCodeText) return;
        hideContextMenu();
        if (helpModal && !helpModal.hidden) closeHelpModal();
        if (usageModal && !usageModal.hidden) closeUsageModal();
        if (donateModal && !donateModal.hidden) closeDonateModal();
        svgCodeText.value = formatSvgCodeForDisplay(buildExportSvg());
        updateSvgCodeStatus();
        svgCodeModal.hidden = false;
        document.body.classList.add('code-modal-open');
        setTimeout(() => {
            try {
                svgCodeText.focus();
                svgCodeText.setSelectionRange(0, 0);
                svgCodeText.scrollTop = 0;
                svgCodeText.scrollLeft = 0;
            } catch (err) {}
        }, 0);
    }

    function closeSvgCodeModal() {
        if (!svgCodeModal) return;
        svgCodeModal.hidden = true;
        if ((!helpModal || helpModal.hidden) && (!usageModal || usageModal.hidden) && (!donateModal || donateModal.hidden)) document.body.classList.remove('code-modal-open');
    }

    function openHelpModal() {
        if (!helpModal) return;
        hideContextMenu();
        if (svgCodeModal && !svgCodeModal.hidden) closeSvgCodeModal();
        if (usageModal && !usageModal.hidden) closeUsageModal();
        if (donateModal && !donateModal.hidden) closeDonateModal();
        helpModal.hidden = false;
        document.body.classList.add('code-modal-open');
    }

    function closeHelpModal() {
        if (!helpModal) return;
        helpModal.hidden = true;
        if ((!svgCodeModal || svgCodeModal.hidden) && (!usageModal || usageModal.hidden) && (!donateModal || donateModal.hidden)) document.body.classList.remove('code-modal-open');
    }

    function openUsageModal() {
        if (!usageModal) return;
        hideContextMenu();
        if (helpModal && !helpModal.hidden) closeHelpModal();
        if (svgCodeModal && !svgCodeModal.hidden) closeSvgCodeModal();
        if (donateModal && !donateModal.hidden) closeDonateModal();
        usageModal.hidden = false;
        document.body.classList.add('code-modal-open');
    }

    function closeUsageModal() {
        if (!usageModal) return;
        usageModal.hidden = true;
        if ((!svgCodeModal || svgCodeModal.hidden) && (!helpModal || helpModal.hidden) && (!donateModal || donateModal.hidden)) document.body.classList.remove('code-modal-open');
    }

    function openDonateModal() {
        if (!donateModal) return;
        hideContextMenu();
        if (helpModal && !helpModal.hidden) closeHelpModal();
        if (usageModal && !usageModal.hidden) closeUsageModal();
        if (svgCodeModal && !svgCodeModal.hidden) closeSvgCodeModal();
        donateModal.hidden = false;
        document.body.classList.add('code-modal-open');
    }

    function closeDonateModal() {
        if (!donateModal) return;
        donateModal.hidden = true;
        if ((!svgCodeModal || svgCodeModal.hidden) && (!helpModal || helpModal.hidden) && (!usageModal || usageModal.hidden)) document.body.classList.remove('code-modal-open');
    }

    function copySvgCodeText() {
        const text = svgCodeText.value;
        const fallback = () => {
            try {
                svgCodeText.focus();
                svgCodeText.select();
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

    function applySvgCodeText() {
        const code = svgCodeText.value.trim();
        if (!code) {
            toast(T.toastCodeEmpty);
            return;
        }
        if (importSvgText(code, T.svgCode)) closeSvgCodeModal();
    }

    function sanitizeLiveSvg(root) {
        root.querySelectorAll('script, foreignObject, iframe, object, embed').forEach(el => el.remove());
        root.querySelectorAll('*').forEach(el => {
            Array.from(el.attributes).forEach(attr => {
                const n = attr.name.toLowerCase();
                if (n.indexOf('on') === 0) el.removeAttribute(attr.name);
                if ((n === 'href' || n === 'xlink:href') && /^\s*javascript:/i.test(attr.value)) el.removeAttribute(attr.name);
            });
        });
    }

    function stripStyleProp(styleText, prop) {
            if (!styleText) return '';
            return styleText.split(';').map(p => p.trim()).filter(Boolean).filter(p => {
                const key = p.split(':')[0].trim().toLowerCase();
                return key !== prop;
            }).join('; ');
        }

        function normalizePaint(value, fallback) {
            const v = String(value == null ? '' : value).trim();
            if (!v) return fallback;
            const low = v.toLowerCase();
            if (low === 'none' || low === 'transparent') return 'none';
            if (/^#[0-9a-f]{6}$/i.test(v)) return low;
            if (/^#[0-9a-f]{3}$/i.test(v)) {
                return '#' + low[1] + low[1] + low[2] + low[2] + low[3] + low[3];
            }
            const m = v.match(/^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/);
            if (m) {
                return '#' + [m[1], m[2], m[3]].map(n => Number(n).toString(16).padStart(2, '0')).join('');
            }
            return v;
        }

        function computedBgColor(cs) {
            const c = (cs && cs.backgroundColor) || '';
            const m = c.match(/^rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s/]+([\d.]+))?/);
            if (!m) return null;
            if (m[4] != null && parseFloat(m[4]) === 0) return null;
            return '#' + [m[1], m[2], m[3]].map(n => Number(n).toString(16).padStart(2, '0')).join('');
        }

        function readViewBox(root) {
            const raw = root.getAttribute('viewBox');
            if (!raw) return null;
            const n = raw.trim().split(/[\s,]+/).map(Number);
            if (n.length === 4 && n.every(v => !isNaN(v)) && n[2] > 0 && n[3] > 0) {
                return { x: n[0], y: n[1], w: n[2], h: n[3] };
            }
            return null;
        }

        function svgLengthToPx(value) {
            const raw = String(value == null ? '' : value).trim();
            if (!raw) return null;
            const m = raw.match(/^([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(px|cm|mm|in|pt|pc|q)?$/i);
            if (!m) return null;
            const n = parseFloat(m[1]);
            if (!isFinite(n) || n <= 0) return null;
            const unit = (m[2] || 'px').toLowerCase();
            const factors = { px: 1, in: 96, cm: 96 / 2.54, mm: 96 / 25.4, pt: 96 / 72, pc: 16, q: 96 / 101.6 };
            return n * factors[unit];
        }

        function svgTagOf(el) {
            return (el.localName || el.nodeName || '').toLowerCase();
        }

        function escapeRegExpText(str) {
            return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        }

        function prefixSvgIds(root, prefix) {
            const map = {};
            root.querySelectorAll('*').forEach(el => {
                const id = el.getAttribute('id');
                if (id) {
                    map[id] = prefix + id;
                    el.setAttribute('id', map[id]);
                }
            });
            const oldIds = Object.keys(map).sort((a, b) => b.length - a.length);
            const rewriteValue = value => {
                if (!value || !oldIds.length) return value;
                let out = value;
                out = out.replace(/url\(\s*(['"]?)#([^)'"\s]+)\1\s*\)/g, (m, q, id) => map[id] ? 'url(#' + map[id] + ')' : m);
                if (out.indexOf('#') !== -1) {
                    oldIds.forEach(oldId => {
                        const re = new RegExp('#' + escapeRegExpText(oldId) + '(?![\\w-])', 'g');
                        out = out.replace(re, '#' + map[oldId]);
                    });
                }
                return out;
            };
            const refAttrs = ['fill', 'stroke', 'clip-path', 'mask', 'filter', 'marker-start', 'marker-mid', 'marker-end', 'href', 'xlink:href', 'style'];
            root.querySelectorAll('*').forEach(el => {
                refAttrs.forEach(attr => {
                    if (!el.hasAttribute(attr)) return;
                    const oldVal = el.getAttribute(attr);
                    const newVal = rewriteValue(oldVal);
                    if (newVal !== oldVal) el.setAttribute(attr, newVal);
                });
                if (svgTagOf(el) === 'style' && el.textContent) {
                    const oldCss = el.textContent;
                    const newCss = rewriteValue(oldCss);
                    if (newCss !== oldCss) el.textContent = newCss;
                }
            });
            return { map: map, rewrite: rewriteValue };
        }

        function splitTopLevelCommas(text) {
            const parts = [];
            let cur = '';
            let quote = '';
            let paren = 0;
            let bracket = 0;
            for (let i = 0; i < text.length; i += 1) {
                const ch = text[i];
                if (quote) {
                    cur += ch;
                    if (ch === '\\' && i + 1 < text.length) {
                        cur += text[i + 1];
                        i += 1;
                    } else if (ch === quote) {
                        quote = '';
                    }
                    continue;
                }
                if (ch === '"' || ch === "'") {
                    quote = ch;
                    cur += ch;
                    continue;
                }
                if (ch === '/' && text[i + 1] === '*') {
                    const end = text.indexOf('*/', i + 2);
                    const stop = end === -1 ? text.length : end + 2;
                    cur += text.slice(i, stop);
                    i = stop - 1;
                    continue;
                }
                if (ch === '(') paren += 1;
                else if (ch === ')') paren = Math.max(0, paren - 1);
                else if (ch === '[') bracket += 1;
                else if (ch === ']') bracket = Math.max(0, bracket - 1);
                if (ch === ',' && paren === 0 && bracket === 0) {
                    parts.push(cur);
                    cur = '';
                    continue;
                }
                cur += ch;
            }
            if (cur.trim()) parts.push(cur);
            return parts;
        }

        function scopeCss(css, scope) {
            let out = '';
            let i = 0;
            const n = css.length;
            const scopeSelector = selector => {
                let sel = selector.trim();
                while (/^\/\*/.test(sel)) {
                    const end = sel.indexOf('*/');
                    sel = end === -1 ? '' : sel.slice(end + 2).trim();
                }
                if (!sel) return '';
                if (sel.indexOf(':root') !== -1) return sel.replace(/:root/g, '.' + scope);
                if (/^svg(?![\w-])/i.test(sel)) return sel.replace(/^svg/i, '.' + scope);
                if (/^(html|body)(?![\w-])/i.test(sel)) return sel.replace(/^(html|body)/i, '.' + scope);
                return '.' + scope + ' ' + sel;
            };
            while (i < n) {
                while (i < n && /\s/.test(css[i])) {
                    out += css[i];
                    i += 1;
                }
                if (i >= n) break;
                if (css[i] === '/' && css[i + 1] === '*') {
                    const end = css.indexOf('*/', i + 2);
                    const stop = end === -1 ? n : end + 2;
                    out += css.slice(i, stop);
                    i = stop;
                    continue;
                }
                const start = i;
                let quote = '';
                let paren = 0;
                while (i < n) {
                    const ch = css[i];
                    if (quote) {
                        if (ch === '\\') {
                            i += 2;
                            continue;
                        }
                        if (ch === quote) quote = '';
                        i += 1;
                        continue;
                    }
                    if (ch === '"' || ch === "'") {
                        quote = ch;
                        i += 1;
                        continue;
                    }
                    if (ch === '/' && css[i + 1] === '*') {
                        const end = css.indexOf('*/', i + 2);
                        i = end === -1 ? n : end + 2;
                        continue;
                    }
                    if (ch === '(') paren += 1;
                    else if (ch === ')') paren = Math.max(0, paren - 1);
                    if (paren === 0 && (ch === '{' || ch === ';')) break;
                    i += 1;
                }
                const prelude = css.slice(start, i).trim();
                if (i >= n) {
                    if (prelude) out += prelude;
                    break;
                }
                if (css[i] === ';') {
                    if (prelude) out += prelude + ';';
                    i += 1;
                    continue;
                }
                let j = i + 1;
                let depth = 1;
                quote = '';
                while (j < n && depth > 0) {
                    const ch = css[j];
                    if (quote) {
                        if (ch === '\\') {
                            j += 2;
                            continue;
                        }
                        if (ch === quote) quote = '';
                        j += 1;
                        continue;
                    }
                    if (ch === '"' || ch === "'") {
                        quote = ch;
                        j += 1;
                        continue;
                    }
                    if (ch === '/' && css[j + 1] === '*') {
                        const end = css.indexOf('*/', j + 2);
                        j = end === -1 ? n : end + 2;
                        continue;
                    }
                    if (ch === '{') depth += 1;
                    else if (ch === '}') depth -= 1;
                    j += 1;
                }
                const body = css.slice(i + 1, Math.max(i + 1, j - 1));
                i = j;
                if (!prelude) continue;
                if (prelude[0] === '@') {
                    const lower = prelude.toLowerCase();
                    if (/^@(media|supports|layer|container|document)\b/.test(lower)) {
                        out += prelude + '{' + scopeCss(body, scope) + '}';
                    } else {
                        out += prelude + '{' + body + '}';
                    }
                } else {
                    const sels = splitTopLevelCommas(prelude).map(scopeSelector).filter(Boolean);
                    if (sels.length) out += sels.join(', ') + '{' + body + '}';
                }
            }
            return out;
        }

        const NON_RENDER_TAGS = new Set(['defs', 'style', 'title', 'desc', 'metadata', 'script', 'clippath', 'mask', 'pattern', 'marker', 'symbol', 'lineargradient', 'radialgradient', 'filter', 'font', 'font-face', 'foreignobject', 'animate', 'animatetransform', 'animatemotion', 'set', 'view']);
        const CONTAINER_TAGS = new Set(['g', 'a', 'switch', 'svg']);
        const DEF_TAGS = new Set(['clippath', 'mask', 'pattern', 'marker', 'symbol', 'lineargradient', 'radialgradient', 'filter', 'font', 'font-face']);

        function graphicChildrenOf(el) {
            return Array.from(el.children).filter(ch => !NON_RENDER_TAGS.has(svgTagOf(ch)));
        }

        function leafCountOf(el) {
            const kids = graphicChildrenOf(el);
            if (!kids.length) return 1;
            let sum = 0;
            kids.forEach(k => { sum += leafCountOf(k); });
            return sum;
        }

        function containsTextOf(el) {
            if (svgTagOf(el) === 'text') return true;
            return !!(el.querySelector && el.querySelector('text'));
        }

        function pickSvgNodes(root) {
            const picked = [];
            const topKids = graphicChildrenOf(root);
            const topContainers = topKids.filter(k => CONTAINER_TAGS.has(svgTagOf(k))).length;
            let budget = Math.max(400, Math.min(2400, (topContainers + 1) * 400));
            const visit = (list, ancestors, depth) => {
                list.forEach(el => {
                    if (el.getAttribute && el.getAttribute('data-editor-bg') === '1') return;
                    if (budget <= 0) {
                        picked.push({ el: el, ancestors: ancestors.slice() });
                        return;
                    }
                    const tag = svgTagOf(el);
                    const kids = graphicChildrenOf(el);
                    const isContainer = CONTAINER_TAGS.has(tag) && kids.length > 0 && depth < 6;
                    if (isContainer) {
                        const leaves = leafCountOf(el);
                        const topWide = depth === 0 && kids.length <= 24;
                        const small = leaves <= 60 && leaves <= budget;
                        const splitText = containsTextOf(el) && leaves <= 360 && leaves <= budget;
                        const single = kids.length === 1;
                        if (splitText || small || topWide || single) {
                            visit(kids, ancestors.concat([el]), depth + 1);
                            return;
                        }
                    }
                    picked.push({ el: el, ancestors: ancestors.slice() });
                    budget -= 1;
                });
            };
            visit(topKids, [], 0);
            return picked;
        }

        function collectDefNodes(root) {
            const nodes = [];
            const seen = new Set();
            const add = node => {
                if (node && !seen.has(node)) {
                    seen.add(node);
                    nodes.push(node);
                }
            };
            root.querySelectorAll('defs').forEach(defsEl => {
                Array.from(defsEl.children).forEach(ch => {
                    if (svgTagOf(ch) !== 'style') add(ch);
                });
            });
            Array.from(root.children).forEach(ch => {
                const tag = svgTagOf(ch);
                if (tag !== 'defs' && tag !== 'style' && DEF_TAGS.has(tag)) add(ch);
            });
            return nodes;
        }

        function inheritedStyleFromRoot(root) {
            const cs = window.getComputedStyle(root);
            const props = {
                fontFamily: 'font-family',
                fontSize: 'font-size',
                fontWeight: 'font-weight',
                fontStyle: 'font-style',
                fontVariant: 'font-variant',
                textAnchor: 'text-anchor',
                dominantBaseline: 'dominant-baseline',
                letterSpacing: 'letter-spacing',
                wordSpacing: 'word-spacing',
                fillRule: 'fill-rule',
                clipRule: 'clip-rule',
                strokeLinecap: 'stroke-linecap',
                strokeLinejoin: 'stroke-linejoin',
                strokeMiterlimit: 'stroke-miterlimit',
                strokeDasharray: 'stroke-dasharray',
                strokeDashoffset: 'stroke-dashoffset',
                paintOrder: 'paint-order',
                color: 'color'
            };
            const parts = [];
            Object.keys(props).forEach(key => {
                const value = cs[key];
                if (value !== undefined && value !== null && value !== '') {
                    parts.push(props[key] + ':' + value);
                }
            });
            return parts.join(';');
        }

        function cleanImportedClone(el) {
            const clone = el.cloneNode(true);
            clone.removeAttribute('opacity');
            let style = clone.getAttribute('style') || '';
            style = stripStyleProp(style, 'opacity');
            style = style ? style + '; opacity:1 !important' : 'opacity:1 !important';
            clone.setAttribute('style', style);
            return clone;
        }

        function buildImportedMarkup(el, ancestors, vb) {
            let node = cleanImportedClone(el);
            for (let i = ancestors.length - 1; i >= 0; i -= 1) {
                const anc = ancestors[i];
                const shell = document.createElementNS(SVG_NS, svgTagOf(anc));
                Array.from(anc.attributes).forEach(attr => {
                    const lower = attr.name.toLowerCase();
                    if (lower === 'id' || lower === 'data-id' || lower === 'data-editor-bg') return;
                    if (lower === 'class') {
                        const cleaned = attr.value.split(/\s+/).filter(c => c && c !== 'art-obj' && !/^imp\d+$/.test(c)).join(' ');
                        if (cleaned) shell.setAttribute('class', cleaned);
                        return;
                    }
                    shell.setAttribute(attr.name, attr.value);
                });
                shell.appendChild(node);
                node = shell;
            }
            const wrap = document.createElementNS(SVG_NS, 'g');
            if (vb.x !== 0 || vb.y !== 0) {
                wrap.setAttribute('transform', 'translate(' + round(-vb.x, 4) + ' ' + round(-vb.y, 4) + ')');
            }
            wrap.appendChild(node);
            return new XMLSerializer().serializeToString(wrap);
        }

        function measureElementBox(el, rootRect, rootCTM, vb) {
            const r = el.getBoundingClientRect();
            const sx = rootRect.width / Math.max(0.0001, vb.w);
            const sy = rootRect.height / Math.max(0.0001, vb.h);
            let x = (r.left - rootRect.left) / sx;
            let y = (r.top - rootRect.top) / sy;
            let w = r.width / sx;
            let h = r.height / sy;
            if ((w < 0.01 && h < 0.01) && rootCTM) {
                try {
                    const bb = el.getBBox();
                    const elCTM = el.getScreenCTM();
                    if (!elCTM) return null;
                    const m = rootCTM.inverse().multiply(elCTM);
                    const pts = [
                        [bb.x, bb.y],
                        [bb.x + bb.width, bb.y],
                        [bb.x + bb.width, bb.y + bb.height],
                        [bb.x, bb.y + bb.height]
                    ].map(p => ({
                        x: m.a * p[0] + m.c * p[1] + m.e - vb.x,
                        y: m.b * p[0] + m.d * p[1] + m.f - vb.y
                    }));
                    const xs = pts.map(p => p.x);
                    const ys = pts.map(p => p.y);
                    x = Math.min.apply(null, xs);
                    y = Math.min.apply(null, ys);
                    w = Math.max.apply(null, xs) - x;
                    h = Math.max.apply(null, ys) - y;
                } catch (err) {
                    return null;
                }
            }
            if (!isFinite(x) || !isFinite(y) || !isFinite(w) || !isFinite(h)) return null;
            if (w < 0.01 && h < 0.01) return null;
            const rw = Math.max(0.5, w);
            const rh = Math.max(0.5, h);
            x -= (rw - w) / 2;
            y -= (rh - h) / 2;
            return { x: x, y: y, w: rw, h: rh };
        }

        function parseSvgImport(svgText, sourceName, silentFail) {
            const parser = new DOMParser();
            const parsed = parser.parseFromString(svgText, 'image/svg+xml');
            if (parsed.querySelector('parsererror') || !parsed.documentElement || parsed.documentElement.nodeName.toLowerCase() !== 'svg') {
                if (!silentFail) toast(T.toastOpenFail);
                return null;
            }
            collectFontsFromSvgText(svgText);
            const sourceRoot = parsed.documentElement;
            const host = document.createElement('div');
            host.style.cssText = 'position:fixed;left:-100000px;top:-100000px;width:1200px;height:900px;overflow:hidden;opacity:0;pointer-events:none;';
            const liveRoot = document.importNode(sourceRoot, true);
            sanitizeLiveSvg(liveRoot);
            host.appendChild(liveRoot);
            document.body.appendChild(host);

            let vb = readViewBox(liveRoot);
            const sourceWidthPx = svgLengthToPx(sourceRoot.getAttribute('width'));
            const sourceHeightPx = svgLengthToPx(sourceRoot.getAttribute('height'));
            let docW = 0;
            let docH = 0;
            if (vb) {
                docW = Math.max(1, round(vb.w, 2));
                docH = Math.max(1, round(vb.h, 2));
            } else {
                const r0 = liveRoot.getBoundingClientRect();
                docW = Math.max(1, round(r0.width || 0, 2));
                docH = Math.max(1, round(r0.height || 0, 2));
                if (docW <= 1 && docH <= 1) {
                    docW = 800;
                    docH = 600;
                }
                vb = { x: 0, y: 0, w: docW, h: docH };
            }
            const measureMax = 1200;
            const measureScale = measureMax / Math.max(1, vb.w, vb.h);
            const measureW = Math.max(1, round(vb.w * measureScale, 2));
            const measureH = Math.max(1, round(vb.h * measureScale, 2));
            liveRoot.setAttribute('width', measureW);
            liveRoot.setAttribute('height', measureH);
            if (!sourceRoot.getAttribute('viewBox')) {
                liveRoot.setAttribute('viewBox', '0 0 ' + docW + ' ' + docH);
            }
            liveRoot.style.width = measureW + 'px';
            liveRoot.style.height = measureH + 'px';

            const rootCS = window.getComputedStyle(liveRoot);
            const rootRect = liveRoot.getBoundingClientRect();
            const rootCTM = liveRoot.getScreenCTM();
            const rootOpacity = clamp(parseFloat(rootCS.opacity), 0, 1);
            if (!isNaN(parseFloat(rootCS.opacity)) && rootOpacity <= 0.001) {
                host.remove();
                if (!silentFail) toast(T.toastOpenFail);
                return null;
            }
            const exportBgNode = sourceRoot.querySelector('[data-editor-bg="1"]');
            const exportBgFill = exportBgNode ? (exportBgNode.getAttribute('fill') || '') : '';
            const docBackground = exportBgFill || computedBgColor(rootCS) || '#ffffff';
            const inheritStyle = inheritedStyleFromRoot(liveRoot);
            const picked = pickSvgNodes(liveRoot);
            const entries = [];
            picked.forEach(item => {
                const el = item.el;
                const cs = window.getComputedStyle(el);
                if (cs.display === 'none' || cs.visibility === 'hidden') return;
                const textEl = el.nodeName && el.nodeName.toLowerCase() === 'text' ? el : (el.querySelector ? el.querySelector('text') : null);
                const tcs = textEl ? window.getComputedStyle(textEl) : cs;
                const box = measureElementBox(el, rootRect, rootCTM, vb);
                if (!box) return;
                const ownOpacity = parseFloat(cs.opacity);
                const opacity = clamp((isNaN(ownOpacity) ? 1 : ownOpacity) * (isNaN(parseFloat(rootCS.opacity)) ? 1 : rootOpacity), 0, 1);
                const oldId = el.getAttribute('id');
                const clsAttr = el.getAttribute('class') || '';
                const tag = svgTagOf(el);
                const name = oldId || (tag + (clsAttr ? '.' + clsAttr.split(/\s+/)[0] : '') + ' ' + (entries.length + 1));
                entries.push({
                    el: el,
                    ancestors: item.ancestors,
                    box: box,
                    name: name,
                    opacity: opacity,
                    fill: cs.fill || '#000000',
                    stroke: cs.stroke || 'none',
                    strokeWidth: parseFloat(cs.strokeWidth) || 0,
                    textFontFamily: tcs.fontFamily || cs.fontFamily || '',
                    textFontSize: parseFloat(tcs.fontSize) || parseFloat(cs.fontSize) || 12,
                    textFontWeight: tcs.fontWeight || cs.fontWeight || '400',
                    textFontStyle: tcs.fontStyle || cs.fontStyle || 'normal',
                    textTextAnchor: tcs.textAnchor || cs.textAnchor || 'start'
                });
            });

            importSeq += 1;
            const scope = 'imp' + importSeq;
            const prefix = scope + '_';
            const idInfo = prefixSvgIds(liveRoot, prefix);

            const objects = entries.map(entry => {
                const bx = round(entry.box.x, 3);
                const by = round(entry.box.y, 3);
                const bw = Math.max(0.5, round(entry.box.w, 3));
                const bh = Math.max(0.5, round(entry.box.h, 3));
                const fillPaint = normalizePaint(idInfo.rewrite(entry.fill), '#000000');
                const strokePaint = normalizePaint(idInfo.rewrite(entry.stroke), 'none');
                const hexFill = toHexColor(fillPaint, '#1f4068');
                const hexStroke = toHexColor(strokePaint, '#4d86c6');
                return createObject('raw', {
                    name: entry.name,
                    x: bx,
                    y: by,
                    w: bw,
                    h: bh,
                    bx: bx,
                    by: by,
                    bw: bw,
                    bh: bh,
                    fill: hexFill === 'none' ? 'none' : hexFill,
                    stroke: hexStroke === 'none' ? 'none' : hexStroke,
                    strokeWidth: entry.strokeWidth,
                    rawFill: fillPaint,
                    rawStroke: strokePaint,
                    rawStrokeWidth: entry.strokeWidth,
                    opacity: entry.opacity,
                    markup: buildImportedMarkup(entry.el, entry.ancestors, vb),
                    scope: scope,
                    ancestorDepth: entry.ancestors.length,
                    wrapperStyle: inheritStyle,
                    textFontFamily: entry.textFontFamily,
                    textFontSize: entry.textFontSize,
                    textFontWeight: entry.textFontWeight,
                    textFontStyle: entry.textFontStyle,
                    textTextAnchor: entry.textTextAnchor
                });
            });

            const styleTexts = [];
            liveRoot.querySelectorAll('style').forEach(styleEl => {
                const txt = (styleEl.textContent || '').trim();
                if (txt) styleTexts.push(txt);
            });
            const defsNodes = collectDefNodes(liveRoot);
            const scopedCss = scopeCss(styleTexts.join('\n'), scope);
            host.remove();

            if (!objects.length) {
                if (!silentFail) toast(T.toastOpenFail);
                return null;
            }
            const titleNode = sourceRoot.querySelector('title');
            const titleText = titleNode && titleNode.textContent ? titleNode.textContent.trim() : '';
            return {
                objects: objects,
                scope: scope,
                defsNodes: defsNodes,
                scopedCss: scopedCss,
                docWidth: docW,
                docHeight: docH,
                docBackground: docBackground,
                vb: vb,
                sourceWidthPx: sourceWidthPx,
                sourceHeightPx: sourceHeightPx,
                titleText: titleText
            };
        }

        function appendImportedDefs(data, clearExisting) {
            if (clearExisting) {
                importedDefs.textContent = '';
                if (data.scope) importedDefs.setAttribute('class', data.scope);
                else importedDefs.removeAttribute('class');
            }
            data.defsNodes.forEach(node => {
                importedDefs.appendChild(document.importNode(node, true));
            });
            const css = String(data.scopedCss || '').trim();
            if (css) {
                const styleNode = document.createElementNS(SVG_NS, 'style');
                styleNode.textContent = css;
                importedDefs.appendChild(styleNode);
            }
        }

        function importedGroupName(data, sourceName) {
            const fileName = fileBaseName(sourceName || '');
            const rawGroupName = data.titleText || fileName || T.importedGroup;
            return rawGroupName.length > 40 ? rawGroupName.slice(0, 40) + '…' : rawGroupName;
        }

        function importSvgText(svgText, sourceName) {
            if (state.objects.length && !window.confirm(T.confirmOpen)) return false;
            const data = parseSvgImport(svgText, sourceName, false);
            if (!data) return false;
            appendImportedDefs(data, true);
            state.doc = {
                width: data.docWidth,
                height: data.docHeight,
                background: data.docBackground,
                scaleX: data.sourceWidthPx ? data.sourceWidthPx / data.vb.w : 1,
                scaleY: data.sourceHeightPx ? data.sourceHeightPx / data.vb.h : 1
            };
            state.objects = data.objects;
            if (data.objects.length > 1) {
                const gid = nextId();
                collapsedMemory = {};
                collapsedMemory[gid] = true;
                state.groups = [{
                    id: gid,
                    name: importedGroupName(data, sourceName),
                    childIds: data.objects.map(o => o.id),
                    collapsed: true,
                    hidden: false
                }];
            } else {
                collapsedMemory = {};
                state.groups = [];
            }
            state.selectedGroupId = null;
            state.selection.clear();
            state.draft = null;
            state.marquee = null;
            state.tool = 'select';
            state.showGrid = false;
            state.gridSize = Math.max(2, Math.round(Math.min(data.docWidth, data.docHeight) / 25));
            updateDocFields();
            fitToScreen();
            commit();
            renderAll();
            updateToolUI();
            toast(T.toastOpened);
            return true;
        }

        function insertEditableSvg(svgText, sourceName, targetBox, options) {
            const opts = options || {};
            const data = parseSvgImport(svgText, sourceName, true);
            if (!data) return null;
            const box = targetBox || { x: 0, y: 0, w: data.docWidth, h: data.docHeight };
            const vbW = Math.max(0.0001, Number(data.vb && data.vb.w) || data.docWidth || 1);
            const vbH = Math.max(0.0001, Number(data.vb && data.vb.h) || data.docHeight || 1);
            const scale = Math.min(box.w / vbW, box.h / vbH);
            const usedW = vbW * scale;
            const usedH = vbH * scale;
            const originX = box.x + (box.w - usedW) / 2;
            const originY = box.y + (box.h - usedH) / 2;
            data.objects.forEach(o => {
                o.x = round(originX + o.x * scale, 3);
                o.y = round(originY + o.y * scale, 3);
                o.w = Math.max(0.5, round(o.w * scale, 3));
                o.h = Math.max(0.5, round(o.h * scale, 3));
            });
            appendImportedDefs(data, false);
            let group = null;
            if (opts.group !== false) {
                group = {
                    id: nextId(),
                    name: importedGroupName(data, sourceName),
                    childIds: data.objects.map(o => o.id),
                    collapsed: opts.expanded ? false : true,
                    hidden: false
                };
                state.groups.push(group);
            }
            if (opts.index != null && opts.index >= 0 && opts.index <= state.objects.length) {
                const removeCount = Math.max(0, Number(opts.removeCount) || 0);
                const args = [opts.index, removeCount].concat(data.objects);
                Array.prototype.splice.apply(state.objects, args);
            } else {
                data.objects.forEach(o => state.objects.push(o));
            }
            if (opts.select !== false) {
                state.selection = new Set(data.objects.map(o => o.id));
                state.selectedGroupId = group ? group.id : null;
                state.artboardSelected = false;
            }
            return { group: group, objects: data.objects, scope: data.scope };
        }

        function replaceImageWithEditableSvg(o, svgText, sourceName) {
            if (!o || o.type !== 'image') return null;
            const idx = state.objects.findIndex(x => x.id === o.id);
            if (idx < 0) return null;
            const parentGroup = state.groups.find(g => (g.childIds || []).indexOf(o.id) !== -1) || null;
            const box = { x: o.x, y: o.y, w: o.w, h: o.h };
            const res = insertEditableSvg(svgText, sourceName || o.name, box, {
                index: idx,
                removeCount: 1,
                select: false,
                group: !parentGroup
            });
            if (!res) return null;
            if (parentGroup) {
                const pos = parentGroup.childIds.indexOf(o.id);
                if (pos !== -1) {
                    parentGroup.childIds.splice.apply(parentGroup.childIds, [pos, 1].concat(res.objects.map(x => x.id)));
                }
                res.group = parentGroup;
            }
            if (state.selection.has(o.id)) {
                state.selection.delete(o.id);
                res.objects.forEach(no => state.selection.add(no.id));
                state.selectedGroupId = res.group ? res.group.id : null;
                state.artboardSelected = false;
            }
            if (state.layerAnchor === o.id) state.layerAnchor = null;
            return res;
        }
    function splitInfoOf(o) {
        if (!o || o.type !== 'raw' || !o.markup) return null;
        const parsed = new DOMParser().parseFromString(o.markup, 'image/svg+xml');
        const wrap = parsed.documentElement;
        if (!wrap || parsed.querySelector('parsererror')) return null;
        let primary = wrap.firstElementChild;
        const depth = Math.max(0, Number(o.ancestorDepth) || 0);
        for (let i = 0; i < depth && primary; i += 1) {
            primary = primary.firstElementChild;
        }
        if (!primary || !CONTAINER_TAGS.has(svgTagOf(primary))) return null;
        const kids = Array.from(primary.children).filter(ch => !NON_RENDER_TAGS.has(svgTagOf(ch)));
        if (kids.length < 2) return null;
        return { wrap: wrap, primary: primary, kids: kids };
    }

    function canSplitRaw(o) {
        return !!splitInfoOf(o);
    }

    function dissolveGroup(group) {
        if (!group) return;
        const ids = groupDescendantObjectIds(group).slice();
        const parent = group.parentId ? groupById(group.parentId) : null;
        const childGroups = directChildGroups(group);
        if (isSubArtboardGroup(group)) {
            childGroups.forEach(cg => {
                cg.parentId = null;
            });
        } else {
            childGroups.forEach(cg => {
                cg.parentId = parent ? parent.id : null;
            });
            if (parent) {
                group.childIds.forEach(id => {
                    if (parent.childIds.indexOf(id) === -1) parent.childIds.push(id);
                });
            }
        }
        state.groups = state.groups.filter(g => g.id !== group.id);
        if (state.selectedGroupId === group.id) state.selectedGroupId = null;
        state.selection = new Set(ids);
        state.enteredSubGroupId = null;
        state.layerAnchor = null;
        normalizeGroups();
        commit();
        renderAll();
        toast(T.toastUngrouped);
    }

    function groupSelection() {
        if (!canGroupSelection()) return;
        const units = selectedUnits(state.selection);
        if (units.groups.length + units.objects.length < 2) return;
        let commonParentId = null;
        if (units.groups.length) {
            commonParentId = units.groups[0].parentId || null;
        } else if (units.objects.length) {
            const pg = groupOfObject(units.objects[0]);
            commonParentId = pg ? pg.id : null;
        }
        if (commonParentId && !groupById(commonParentId)) commonParentId = null;
        const sameParent = units.groups.every(ug => (ug.parentId || null) === commonParentId) &&
            units.objects.every(id => {
                const pg = groupOfObject(id);
                return (pg ? pg.id : null) === commonParentId;
            });
        if (!sameParent) {
            const owners = [];
            units.groups.forEach(ug => {
                const og = owningSubOfGroup(ug);
                if (og) owners.push(og.id);
            });
            units.objects.forEach(id => {
                const og = owningSubOfObject(id);
                if (og) owners.push(og.id);
            });
            const allInOneSub = owners.length > 0 && owners.length === units.groups.length + units.objects.length && owners.every(id => id === owners[0]);
            commonParentId = allInOneSub ? owners[0] : null;
        }
        if (commonParentId && units.groups.some(ug => isGroupDescendantOf(groupById(commonParentId), ug.id))) commonParentId = null;
        const g = {
            id: nextId(),
            name: defaultGroupName(),
            childIds: units.objects.slice(),
            parentId: commonParentId,
            collapsed: false,
            hidden: false
        };
        units.objects.forEach(id => {
            state.groups.forEach(x => {
                x.childIds = x.childIds.filter(cid => cid !== id);
            });
        });
        units.groups.forEach(ug => {
            ug.parentId = g.id;
        });
        state.groups.push(g);
        collapsedMemory[g.id] = false;
        normalizeGroups();
        state.selection = groupSelectionSet(g);
        state.selectedGroupId = g.id;
        state.enteredSubGroupId = null;
        state.layerAnchor = 'g:' + g.id;
        state.artboardSelected = false;
        commit();
        renderAll();
        toast(T.toastGrouped);
    }

    function addSubArtboard() {
        const active = activeGroup();
        if (active && isSubArtboardGroup(active) && active.locked) {
            toast(T.toastLocked);
            return;
        }
        let units = { groups: [], objects: [] };
        let ids = [];
        if (!(active && isSubArtboardGroup(active)) && state.selection.size) {
            const selList = selectedObjects();
            if (selList.some(o => isObjectLocked(o))) {
                toast(T.toastLocked);
                return;
            }
            ids = state.objects.map(o => o.id).filter(id => state.selection.has(id));
            units = selectedUnits(state.selection);
        }
        const doc = state.doc;
        const uiScale = docUiScale();
        let x = 0, y = 0, w = 0, h = 0;
        if (ids.length) {
            let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
            state.objects.forEach(o => {
                if (ids.indexOf(o.id) === -1) return;
                const b = objectBBox(o);
                minX = Math.min(minX, b.x);
                minY = Math.min(minY, b.y);
                maxX = Math.max(maxX, b.x + b.w);
                maxY = Math.max(maxY, b.y + b.h);
            });
            const pad = Math.max(8, Math.round((state.gridSize || 20) * 0.75));
            x = round(minX - pad, 3);
            y = round(minY - pad, 3);
            w = Math.max(4, round(maxX - minX + pad * 2, 3));
            h = Math.max(4, round(maxY - minY + pad * 2, 3));
        } else {
            const vp = getViewportSize();
            const c = toArt(vp.w / 2, vp.h / 2);
            const docW = Math.max(1, Number(doc.width) || 1);
            const docH = Math.max(1, Number(doc.height) || 1);
            w = Math.min(docW, Math.min(360, Math.max(120, docW * 0.5)));
            h = Math.min(docH, Math.min(260, Math.max(100, docH * 0.5)));
            const cx = c.x - w / 2;
            const cy = c.y - h / 2;
            x = round(docW >= w ? clamp(cx, 0, docW - w) : 0, 3);
            y = round(docH >= h ? clamp(cy, 0, docH - h) : 0, 3);
        }
        const g = {
            id: nextId(),
            name: defaultSubArtboardName(),
            kind: 'subartboard',
            isSubArtboard: true,
            childIds: units.objects.slice(),
            collapsed: false,
            hidden: false,
            locked: false,
            x: x,
            y: y,
            w: w,
            h: h,
            fill: '#f8fbff',
            fillOpacity: 0.72,
            stroke: '#8fb1d4',
            strokeWidth: 1.4 / uiScale,
            strokeDash: 'dashed',
            opacity: 1
        };
        if (units.objects.length || units.groups.length) {
            units.objects.forEach(id => {
                state.groups.forEach(x => {
                    x.childIds = x.childIds.filter(cid => cid !== id);
                });
            });
            units.groups.forEach(ug => {
                ug.parentId = g.id;
            });
        }
        state.groups.push(g);
        collapsedMemory[g.id] = false;
        normalizeGroups();
        state.selection = groupSelectionSet(g);
        state.selectedGroupId = g.id;
        state.enteredSubGroupId = null;
        state.layerAnchor = 'g:' + g.id;
        state.artboardSelected = false;
        state.tool = 'select';
        state.draft = null;
        state.marquee = null;
        state.nodeEdit = null;
        if (state.alignTarget === 'subartboard') syncAlignTargetUi();
        commit();
        renderAll();
        toast(ids.length ? T.toastSubArtboardWrapped : T.toastSubArtboardAdded);
    }

    function ungroupSelection() {
        const ag = activeGroup();
        if (ag) {
            dissolveGroup(ag);
            return;
        }
        const covering = state.groups.find(g => {
            if (g === ag) return false;
            const ids = groupDescendantObjectIds(g);
            return ids.length > 1 && ids.every(id => state.selection.has(id));
        });
        if (covering) {
            dissolveGroup(covering);
            return;
        }
        const sel = selectedObjects();
        if (sel.length !== 1) return;
        const o = sel[0];
        const info = splitInfoOf(o);
        if (!info) return;
        const depth = Math.max(0, Number(o.ancestorDepth) || 0);
        const wrapperClone = info.wrap.cloneNode(true);
        let skeletonPrimary = wrapperClone.firstElementChild;
        for (let i = 0; i < depth && skeletonPrimary; i += 1) {
            skeletonPrimary = skeletonPrimary.firstElementChild;
        }
        if (!skeletonPrimary) return;
        while (skeletonPrimary.firstChild) skeletonPrimary.removeChild(skeletonPrimary.firstChild);
        const pieces = info.kids.map((child, idx) => {
            const skeleton = wrapperClone.cloneNode(true);
            let primary = skeleton.firstElementChild;
            for (let i = 0; i < depth && primary; i += 1) {
                primary = primary.firstElementChild;
            }
            if (!primary) return null;
            primary.appendChild(document.importNode(child, true));
            const markup = new XMLSerializer().serializeToString(skeleton);
            const cidRaw = child.getAttribute('id') || '';
            const cleanId = o.scope && cidRaw.indexOf(o.scope + '_') === 0 ? cidRaw.slice(o.scope.length + 1) : cidRaw;
            const clsAttr = child.getAttribute('class') || '';
            const tag = svgTagOf(child);
            const name = cleanId || (tag + (clsAttr ? '.' + clsAttr.split(/\s+/)[0] : '') + ' ' + (idx + 1));
            return { markup: markup, name: name };
        }).filter(Boolean);
        if (!pieces.length) return;

        const host = document.createElement('div');
        host.style.cssText = 'position:fixed;left:-100000px;top:0;opacity:0;pointer-events:none;';
        const tempSvg = document.createElementNS(SVG_NS, 'svg');
        tempSvg.setAttribute('width', state.doc.width);
        tempSvg.setAttribute('height', state.doc.height);
        tempSvg.setAttribute('viewBox', '0 0 ' + state.doc.width + ' ' + state.doc.height);
        const defsClone = importedDefs.cloneNode(true);
        if (defsClone.childNodes.length) tempSvg.appendChild(defsClone);
        host.appendChild(tempSvg);
        const holders = [];
        pieces.forEach(piece => {
            const holder = document.createElementNS(SVG_NS, 'g');
            if (o.scope) holder.setAttribute('class', o.scope);
            holder.innerHTML = piece.markup;
            tempSvg.appendChild(holder);
            holders.push(holder);
        });
        document.body.appendChild(host);
        const svgRect = tempSvg.getBoundingClientRect();
        const made = [];
        pieces.forEach((piece, idx) => {
            const holder = holders[idx];
            const frag = holder.firstElementChild;
            if (!frag) return;
            const r = frag.getBoundingClientRect();
            let x = r.left - svgRect.left;
            let y = r.top - svgRect.top;
            let w = r.width;
            let h = r.height;
            if (w < 0.01 && h < 0.01) return;
            const rw = Math.max(0.5, w);
            const rh = Math.max(0.5, h);
            x -= (rw - w) / 2;
            y -= (rh - h) / 2;
            const sample = holder.querySelector('path,rect,circle,ellipse,line,polyline,polygon,text,use,image') || holder.firstElementChild || holder;
            const cs = window.getComputedStyle(sample);
            const textSample = holder.querySelector('text');
            const tcs = textSample ? window.getComputedStyle(textSample) : cs;
            const fillPaint = normalizePaint(cs.fill, '#000000');
            const strokePaint = normalizePaint(cs.stroke, 'none');
            const sw = parseFloat(cs.strokeWidth) || 0;
            const fillHex = toHexColor(fillPaint, '#1f4068');
            const strokeHex = toHexColor(strokePaint, '#4d86c6');
            const bx = round(x, 3);
            const by = round(y, 3);
            const bw = Math.max(0.5, round(rw, 3));
            const bh = Math.max(0.5, round(rh, 3));
            const obj = createObject('raw', {
                name: piece.name,
                x: bx,
                y: by,
                w: bw,
                h: bh,
                bx: bx,
                by: by,
                bw: bw,
                bh: bh,
                fill: o.fillOverride ? o.fill : (fillHex === 'none' ? 'none' : fillHex),
                stroke: o.strokeOverride ? o.stroke : (strokeHex === 'none' ? 'none' : strokeHex),
                strokeWidth: o.strokeWidthOverride ? o.strokeWidth : sw,
                rawFill: o.fillOverride ? o.rawFill : fillPaint,
                rawStroke: o.strokeOverride ? o.rawStroke : strokePaint,
                rawStrokeWidth: o.strokeWidthOverride ? o.rawStrokeWidth : sw,
                fillOverride: !!o.fillOverride,
                strokeOverride: !!o.strokeOverride,
                strokeWidthOverride: !!o.strokeWidthOverride,
                opacity: o.opacity,
                markup: piece.markup,
                scope: o.scope,
                ancestorDepth: o.ancestorDepth,
                wrapperStyle: o.wrapperStyle,
                textFontFamily: o.fontFamilyOverride ? o.textFontFamily : (tcs.fontFamily || ''),
                textFontSize: o.fontSizeOverride ? o.textFontSize : (parseFloat(tcs.fontSize) || 12),
                textFontWeight: o.fontWeightOverride ? o.textFontWeight : (tcs.fontWeight || '400'),
                textFontStyle: o.fontStyleOverride ? o.textFontStyle : (tcs.fontStyle || 'normal'),
                textTextAnchor: o.textAnchorOverride ? o.textTextAnchor : (tcs.textAnchor || 'start'),
                fontFamilyOverride: !!o.fontFamilyOverride,
                fontSizeOverride: !!o.fontSizeOverride,
                fontWeightOverride: !!o.fontWeightOverride,
                fontStyleOverride: !!o.fontStyleOverride,
                textAnchorOverride: !!o.textAnchorOverride
            });
            made.push(obj);
        });
        host.remove();
        if (!made.length) return;
        const idx = state.objects.findIndex(x => x.id === o.id);
        if (idx < 0) return;
        const parent = groupOfObject(o.id);
        state.objects.splice(idx, 1, ...made);
        if (parent) {
            const pos = parent.childIds.indexOf(o.id);
            if (pos >= 0) parent.childIds.splice(pos, 1, ...made.map(x => x.id));
            if (state.selectedGroupId === parent.id) state.selectedGroupId = null;
        }
        state.selection = new Set(made.map(x => x.id));
        commit();
        renderAll();
        toast(T.toastUngroup);
    }

    function copiesBounds(list) {
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        list.forEach(o => {
            const b = objectBBox(o);
            if (b.x < minX) minX = b.x;
            if (b.y < minY) minY = b.y;
            if (b.x + b.w > maxX) maxX = b.x + b.w;
            if (b.y + b.h > maxY) maxY = b.y + b.h;
        });
        return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
    }

    function adaptiveCopyOffset(list) {
        const base = state.snap ? Math.max(state.gridSize, 10) : 20;
        const docW = Math.max(1, Number(state.doc.width) || 1);
        const docH = Math.max(1, Number(state.doc.height) || 1);
        const b = copiesBounds(list);
        let dx = Math.min(base, Math.max(0.5, Math.min(docW, docH) * 0.05));
        let dy = dx;
        const rightRoom = docW - (b.x + b.w);
        if (dx > rightRoom) {
            if (b.x >= dx) dx = -dx;
            else dx = Math.max(-b.x, Math.min(rightRoom, dx));
        }
        const bottomRoom = docH - (b.y + b.h);
        if (dy > bottomRoom) {
            if (b.y >= dy) dy = -dy;
            else dy = Math.max(-b.y, Math.min(bottomRoom, dy));
        }
        return { dx: round(dx, 3), dy: round(dy, 3) };
    }

    function cloneGroupSubtree(group, parentId, idMap) {
        if (!group || isSubArtboardGroup(group)) return null;
        const copy = {
            id: nextId(),
            name: group.name + ' +',
            childIds: (group.childIds || []).map(id => idMap[id]).filter(Boolean),
            parentId: parentId || null,
            collapsed: group.collapsed,
            hidden: group.hidden
        };
        state.groups.push(copy);
        collapsedMemory[copy.id] = !!copy.collapsed;
        directChildGroups(group).forEach(cg => cloneGroupSubtree(cg, copy.id, idMap));
        return copy;
    }

    function duplicateSelection() {
        const sel = selectedObjects();
        const activeG = activeGroup();
        if (activeG && isSubArtboardGroup(activeG)) {
            const gb = subArtboardBounds(activeG);
            const off = adaptiveCopyOffset(sel.length ? sel : [{ id: '_sub_' + activeG.id, type: 'rect', x: gb.x, y: gb.y, w: gb.w, h: gb.h, rotation: 0 }]);
            const dx = off.dx;
            const dy = off.dy;
            const idMap = {};
            const copies = sel.map(o => {
                const copy = deepCopy(o);
                copy.id = nextId();
                idMap[o.id] = copy.id;
                copy.name = (o.name || T[o.type] || o.type) + ' +';
                copy.locked = false;
                copy.x += dx;
                copy.y += dy;
                return copy;
            });
            copies.forEach(c => state.objects.push(c));
            const childIds = activeG.childIds.map(id => idMap[id]).filter(Boolean);
            const ng = {
                id: nextId(),
                name: (activeG.name || T.subArtboard) + ' +',
                kind: 'subartboard',
                isSubArtboard: true,
                childIds: childIds,
                collapsed: activeG.collapsed,
                hidden: false,
                locked: false,
                x: gb.x + dx,
                y: gb.y + dy,
                w: gb.w,
                h: gb.h,
                fill: activeG.fill,
                fillOpacity: activeG.fillOpacity,
                stroke: activeG.stroke,
                strokeWidth: activeG.strokeWidth,
                strokeDash: activeG.strokeDash,
                opacity: activeG.opacity
            };
            state.groups.push(ng);
            collapsedMemory[ng.id] = !!ng.collapsed;
            directChildGroups(activeG).forEach(cg => cloneGroupSubtree(cg, ng.id, idMap));
            state.selection = new Set(copies.map(c => c.id));
            state.selectedGroupId = ng.id;
            state.enteredSubGroupId = null;
            state.layerAnchor = 'g:' + ng.id;
            state.artboardSelected = false;
            commit();
            renderAll();
            toast(T.toastDuplicate);
            return;
        }
        if (!sel.length) return;
        const off = adaptiveCopyOffset(sel);
        const dx = off.dx;
        const dy = off.dy;
        const idMap = {};
        const copies = sel.map(o => {
            const copy = deepCopy(o);
            copy.id = nextId();
            idMap[o.id] = copy.id;
            copy.name = (o.name || T[o.type] || o.type) + ' +';
            copy.locked = false;
            copy.x += dx;
            copy.y += dy;
            return copy;
        });
        copies.forEach(c => state.objects.push(c));
        if (activeG) {
            const ng = cloneGroupSubtree(activeG, activeG.parentId || null, idMap);
            if (ng) {
                state.selectedGroupId = ng.id;
                state.enteredSubGroupId = owningSubOfGroup(ng) ? owningSubOfGroup(ng).id : null;
            } else {
                state.selectedGroupId = null;
            }
        } else {
            state.selectedGroupId = null;
        }
        state.selection = new Set(copies.map(c => c.id));
        commit();
        renderAll();
        toast(T.toastDuplicate);
    }

    function deleteSelection() {
        const agDel = activeGroup();
        if (agDel && isSubArtboardGroup(agDel)) {
            if (agDel.locked) {
                toast(T.toastLocked);
                return;
            }
            const ids = new Set(groupSelectionSet(agDel));
            const deadGroups = new Set([agDel.id]);
            state.groups.forEach(g => {
                if (owningSubOfGroup(g) === agDel) deadGroups.add(g.id);
            });
            state.objects = state.objects.filter(o => !ids.has(o.id));
            state.groups = state.groups.filter(g => !deadGroups.has(g.id));
            state.groups.forEach(g => {
                g.childIds = g.childIds.filter(id => !ids.has(id));
            });
            normalizeGroups();
            state.selection.clear();
            state.selectedGroupId = null;
            state.enteredSubGroupId = null;
            state.layerAnchor = null;
            commit();
            renderAll();
            toast(T.toastDeleted);
            return;
        }
        if (!state.selection.size) return;
        const ids = new Set(Array.from(state.selection).filter(id => {
            const o = state.objects.find(x => x.id === id);
            return o && !isObjectLocked(o);
        }));
        if (!ids.size) {
            toast(T.toastLocked);
            return;
        }
        state.objects = state.objects.filter(o => !ids.has(o.id));
        state.groups.forEach(g => {
            g.childIds = g.childIds.filter(id => !ids.has(id));
        });
        normalizeGroups();
        if (state.selectedGroupId && !groupById(state.selectedGroupId)) state.selectedGroupId = null;
        state.selection.clear();
        state.selectedGroupId = null;
        state.enteredSubGroupId = null;
        state.layerAnchor = null;
        commit();
        renderAll();
        toast(T.toastDeleted);
    }

    function reorderSelection(mode) {
        if (!state.selection.size) return;
        if (selectedObjects().some(o => isObjectLocked(o))) {
            toast(T.toastLocked);
            return;
        }
        const selected = o => state.selection.has(o.id);
        if (mode === 'front') {
            const moved = state.objects.filter(selected);
            state.objects = state.objects.filter(o => !selected(o)).concat(moved);
        } else if (mode === 'back') {
            const moved = state.objects.filter(selected);
            state.objects = moved.concat(state.objects.filter(o => !selected(o)));
        } else if (mode === 'up') {
            for (let i = state.objects.length - 2; i >= 0; i -= 1) {
                if (selected(state.objects[i]) && !selected(state.objects[i + 1])) {
                    const tmp = state.objects[i];
                    state.objects[i] = state.objects[i + 1];
                    state.objects[i + 1] = tmp;
                }
            }
        } else if (mode === 'down') {
            for (let i = 1; i < state.objects.length; i += 1) {
                if (selected(state.objects[i]) && !selected(state.objects[i - 1])) {
                    const tmp = state.objects[i];
                    state.objects[i] = state.objects[i - 1];
                    state.objects[i - 1] = tmp;
                }
            }
        }
        commit();
        renderAll();
    }

    function alignDelta(b, bounds, mode) {
        if (mode === 'left') return { dx: bounds.x - b.x, dy: 0 };
        if (mode === 'right') return { dx: (bounds.x + bounds.w) - (b.x + b.w), dy: 0 };
        if (mode === 'hcenter') return { dx: (bounds.x + bounds.w / 2) - (b.x + b.w / 2), dy: 0 };
        if (mode === 'top') return { dx: 0, dy: bounds.y - b.y };
        if (mode === 'bottom') return { dx: 0, dy: (bounds.y + bounds.h) - (b.y + b.h) };
        if (mode === 'vcenter') return { dx: 0, dy: (bounds.y + bounds.h / 2) - (b.y + b.h / 2) };
        return { dx: 0, dy: 0 };
    }

    function pickSubArtboardTarget(objs) {
        const subs = subArtboardGroups().filter(g => !g.hidden);
        if (!subs.length) return null;
        const owners = new Set();
        objs.forEach(o => {
            const g = owningSubOfObject(o.id);
            if (g && !g.hidden) owners.add(g);
        });
        if (owners.size === 1) return Array.from(owners)[0];
        if (objs.length) {
            let best = null;
            let bestScore = -1;
            subs.forEach(g => {
                const b = subArtboardBounds(g);
                let score = 0;
                objs.forEach(o => {
                    const bb = objectBBox(o);
                    const cx = bb.x + bb.w / 2;
                    const cy = bb.y + bb.h / 2;
                    if (cx >= b.x && cx <= b.x + b.w && cy >= b.y && cy <= b.y + b.h) score += 1;
                });
                if (score > bestScore) {
                    bestScore = score;
                    best = g;
                }
            });
            if (best) return best;
        }
        return subs[0];
    }

    function alignSelection(mode) {
        const ag = activeGroup();
        if (ag && ag.locked) {
            toast(T.toastLocked);
            return;
        }
        const target = state.alignTarget || 'artboard';
        const subs = subArtboardGroups();
        if (target === 'subartboard' && !subs.length) {
            toast(T.toastNoSubArtboard);
            return;
        }
        const mainBounds = { x: 0, y: 0, w: state.doc.width, h: state.doc.height };
        if (ag && isSubArtboardGroup(ag)) {
            if (target === 'subartboard') {
                const bounds = subArtboardBounds(ag);
                const units = groupDirectUnits(ag).filter(u => !unitLocked(u));
                if (!units.length) {
                    if (groupDescendantObjectIds(ag).length) toast(T.toastLocked);
                    return;
                }
                units.forEach(u => {
                    const d = alignDelta(unitBounds(u), bounds, mode);
                    translateUnit(u, d.dx, d.dy);
                });
                commit();
                renderAll();
                return;
            }
            const gb = subArtboardBounds(ag);
            const d = alignDelta(gb, mainBounds, mode);
            ag.x += d.dx;
            ag.y += d.dy;
            groupDescendantObjectIds(ag).forEach(id => {
                const o = state.objects.find(x => x.id === id);
                if (!o) return;
                o.x += d.dx;
                o.y += d.dy;
            });
            state.groups.forEach(sg => {
                if (sg !== ag && isSubArtboardGroup(sg) && isGroupDescendantOf(sg, ag.id)) {
                    sg.x += d.dx;
                    sg.y += d.dy;
                }
            });
            commit();
            renderAll();
            return;
        }
        if (ag) {
            let bounds = mainBounds;
            if (target === 'subartboard') {
                const subsTarget = pickSubArtboardTarget(groupDescendantObjectIds(ag).map(id => state.objects.find(o => o.id === id)).filter(Boolean));
                if (!subsTarget) {
                    toast(T.toastNoSubArtboard);
                    return;
                }
                bounds = subArtboardBounds(subsTarget);
            }
            const gb = groupBounds(ag);
            const d = alignDelta(gb, bounds, mode);
            translateUnit({ kind: 'group', group: ag }, d.dx, d.dy);
            commit();
            renderAll();
            return;
        }
        const sel = selectedObjects();
        if (!sel.length) return;
        const units = selectionUnits().filter(u => !unitLocked(u));
        if (!units.length) {
            toast(T.toastLocked);
            return;
        }
        let bounds = mainBounds;
        if (target === 'subartboard') {
            const targetSub = pickSubArtboardTarget(sel);
            if (!targetSub) {
                toast(T.toastNoSubArtboard);
                return;
            }
            bounds = subArtboardBounds(targetSub);
        } else if (target === 'selection' && units.length > 1) {
            bounds = selectionBoundsArt();
        }
        units.forEach(u => {
            const d = alignDelta(unitBounds(u), bounds, mode);
            translateUnit(u, d.dx, d.dy);
        });
        commit();
        renderAll();
    }

    function distributeSelection(axis) {
        const ag = activeGroup();
        if (ag && ag.locked) {
            toast(T.toastLocked);
            return;
        }
        let units = ag ? groupDirectUnits(ag) : selectionUnits();
        units = units.filter(u => !unitLocked(u));
        const gapInput = axis === 'h' ? distGapH : distGapV;
        const gapRaw = gapInput ? String(gapInput.value).trim() : '';
        let fixedGap = null;
        if (gapRaw !== '') {
            const gv = parseFloat(gapRaw);
            if (!isNaN(gv)) fixedGap = Math.max(0, gv);
        }
        if (fixedGap == null ? units.length < 3 : units.length < 2) return;
        const sizeKey = axis === 'h' ? 'w' : 'h';
        const posKey = axis === 'h' ? 'x' : 'y';
        const entries = units.map(u => ({ unit: u, b: unitBounds(u) })).sort((a, b) => a.b[posKey] - b.b[posKey]);
        if (fixedGap != null) {
            const first = entries[0];
            let cursor = first.b[posKey] + first.b[sizeKey] + fixedGap;
            for (let i = 1; i < entries.length; i += 1) {
                const e = entries[i];
                const delta = cursor - e.b[posKey];
                if (axis === 'h') translateUnit(e.unit, delta, 0);
                else translateUnit(e.unit, 0, delta);
                cursor += e.b[sizeKey] + fixedGap;
            }
            commit();
            renderAll();
            return;
        }
        const first = entries[0];
        const last = entries[entries.length - 1];
        const spanStart = first.b[posKey];
        const spanEnd = last.b[posKey] + last.b[sizeKey];
        let total = 0;
        entries.forEach(e => { total += e.b[sizeKey]; });
        const gap = (spanEnd - spanStart - total) / (entries.length - 1);
        let cursor = spanStart + first.b[sizeKey] + gap;
        for (let i = 1; i < entries.length - 1; i += 1) {
            const e = entries[i];
            const delta = cursor - e.b[posKey];
            if (axis === 'h') translateUnit(e.unit, delta, 0);
            else translateUnit(e.unit, 0, delta);
            cursor += e.b[sizeKey] + gap;
        }
        commit();
        renderAll();
    }

    function setSelectionLock(locked) {
        const ag = activeGroup();
        if (ag) {
            ag.locked = locked;
        } else {
            const sel = selectedObjects();
            if (!sel.length) return;
            sel.forEach(o => {
                o.locked = locked;
                if (!locked) {
                    const g = groupOfObject(o.id);
                    if (g && g.locked) g.locked = false;
                }
            });
        }
        if (locked) {
            state.nodeEdit = null;
            state.selection.clear();
            state.selectedGroupId = null;
            state.layerAnchor = null;
            state.artboardSelected = false;
        }
        commit();
        renderAll();
        toast(locked ? T.toastLockDone : T.toastUnlocked);
    }

    function applyInspectorField(el, commitNow) {
        const id = el.id;
        if (!id) return;
        const sel = selectedObjects();
        if (id === 'propName') {
            const agName = activeGroup();
            const val = String(el.value || '').trim();
            if (agName) {
                agName.name = val || (isSubArtboardGroup(agName) ? T.subArtboard : T.group);
                if (inspectorTitle) inspectorTitle.textContent = agName.name;
                renderLayers();
                if (commitNow) {
                    commit();
                    renderInspector();
                }
                return;
            }
            if (sel.length !== 1) return;
            const o = sel[0];
            o.name = val || objectTypeLabel(o);
            if (inspectorTitle) inspectorTitle.textContent = o.name;
            renderLayers();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'docWidth' || id === 'docHeight') {
            const v = parseFloat(el.value);
            if (isNaN(v) || v < 1) return;
            state.doc[id === 'docWidth' ? 'width' : 'height'] = Math.min(10000, Math.round(v));
            ensureGridFitsDoc();
            renderCanvas();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'docBg') {
            state.doc.background = el.value;
            if (docBgHex) docBgHex.textContent = el.value;
            if (docBgNone) docBgNone.classList.remove('active');
            renderCanvas();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'gridSize') {
            const v = parseFloat(el.value);
            if (isNaN(v) || v < 2) return;
            state.gridSize = clamp(Math.round(v), 2, 500);
            renderCanvas();
            if (commitNow) renderInspector();
            return;
        }
        if (id === 'alignTarget') {
            state.alignTarget = el.value === 'subartboard' || el.value === 'selection' ? el.value : 'artboard';
            return;
        }
        const activeEditGroup = activeGroup();
        if (activeEditGroup && isSubArtboardGroup(activeEditGroup)) {
            if (activeEditGroup.locked) {
                if (commitNow) {
                    renderInspector();
                    toast(T.toastLocked);
                }
                return;
            }
            if (['propX', 'propY', 'propW', 'propH'].indexOf(id) < 0 && ['subFill', 'subFillOpacity', 'subStroke', 'subStrokeWidth', 'subStrokeDash'].indexOf(id) < 0) return;
            const g = activeEditGroup;
            if (id === 'subFill') {
                g.fill = el.value;
                renderCanvas();
                if (commitNow) {
                    commit();
                    renderInspector();
                }
                return;
            }
            if (id === 'subFillOpacity') {
                const v = parseFloat(el.value);
                if (isNaN(v)) return;
                g.fillOpacity = clamp(v / 100, 0, 1);
                renderCanvas();
                if (commitNow) {
                    commit();
                    renderInspector();
                }
                return;
            }
            if (id === 'subStroke') {
                g.stroke = el.value;
                renderCanvas();
                if (commitNow) {
                    commit();
                    renderInspector();
                }
                return;
            }
            if (id === 'subStrokeWidth') {
                const v = parseFloat(el.value);
                if (isNaN(v)) return;
                g.strokeWidth = Math.max(0, fromUiUnits(v));
                renderCanvas();
                if (commitNow) {
                    commit();
                    renderInspector();
                }
                return;
            }
            if (id === 'subStrokeDash') {
                g.strokeDash = el.value === 'solid' || el.value === 'dotted' ? el.value : 'dashed';
                renderCanvas();
                if (commitNow) {
                    commit();
                    renderInspector();
                }
                return;
            }
            const v = parseFloat(el.value);
            if (isNaN(v)) return;
            if (id === 'propX') {
                const dx = v - (Number(g.x) || 0);
                g.x = v;
                groupDescendantObjectIds(g).forEach(id => {
                    const o = state.objects.find(x => x.id === id);
                    if (o) o.x += dx;
                });
                state.groups.forEach(sg => {
                    if (sg !== g && sg.parentId === g.id && isSubArtboardGroup(sg)) sg.x += dx;
                });
            } else if (id === 'propY') {
                const dy = v - (Number(g.y) || 0);
                g.y = v;
                groupDescendantObjectIds(g).forEach(id => {
                    const o = state.objects.find(x => x.id === id);
                    if (o) o.y += dy;
                });
                state.groups.forEach(sg => {
                    if (sg !== g && sg.parentId === g.id && isSubArtboardGroup(sg)) sg.y += dy;
                });
            } else if (id === 'propW') {
                g.w = Math.max(1, v);
            } else if (id === 'propH') {
                g.h = Math.max(1, v);
            }
            renderCanvas();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (!sel.length) return;
        if (sel.some(o => isObjectLocked(o))) {
            if (commitNow) {
                renderInspector();
                toast(T.toastLocked);
            }
            return;
        }

        if (id === 'propX' || id === 'propY' || id === 'propW' || id === 'propH' || id === 'propRot') {
            if (sel.length !== 1) return;
            const o = sel[0];
            const v = parseFloat(el.value);
            if (isNaN(v)) return;
            if (id === 'propX') o.x = v;
            else if (id === 'propY') o.y = v;
            else if (id === 'propW') o.w = Math.max(1, v);
            else if (id === 'propH') o.h = Math.max(1, v);
            else if (id === 'propRot') o.rotation = v;
            if (o.type === 'text' && (id === 'propW' || id === 'propH')) o.boxAuto = false;
            renderCanvas();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'propRadius') {
            if (sel.length !== 1 || sel[0].type !== 'rect') return;
            const v = parseFloat(el.value);
            sel[0].radius = isNaN(v) ? 0 : Math.max(0, v);
            renderCanvas();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'propBoxFill') {
            const color = el.value;
            sel.forEach(o => {
                if (o.type === 'text') o.boxFill = color;
            });
            if (propBoxFillHex) propBoxFillHex.textContent = color;
            if (boxFillRow) boxFillRow.classList.remove('none-active');
            if (propBoxFillNone) propBoxFillNone.classList.remove('active');
            renderCanvas();
            renderLayers();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'propBoxStroke') {
            const color = el.value;
            sel.forEach(o => {
                if (o.type !== 'text') return;
                o.stroke = color;
                if (!(Number(o.strokeWidth) > 0)) o.strokeWidth = 2 / docUiScale();
            });
            if (propBoxStrokeHex) propBoxStrokeHex.textContent = color;
            if (boxStrokeRow) boxStrokeRow.classList.remove('none-active');
            if (propBoxStrokeNone) propBoxStrokeNone.classList.remove('active');
            renderCanvas();
            renderLayers();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'propBoxStrokeWidth') {
            const v = parseFloat(el.value);
            if (isNaN(v) || v < 0) return;
            const unitV = Math.max(0, fromUiUnits(v));
            sel.forEach(o => {
                if (o.type === 'text') o.strokeWidth = unitV;
            });
            renderCanvas();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'propBoxStrokeDash') {
            const dash = el.value === 'dashed' || el.value === 'dotted' ? el.value : 'solid';
            sel.forEach(o => {
                if (o.type === 'text') o.strokeDash = dash;
            });
            renderCanvas();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'propBoxRadius') {
            const v = parseFloat(el.value);
            if (isNaN(v)) return;
            sel.forEach(o => {
                if (o.type === 'text') o.boxRadius = Math.max(0, v);
            });
            renderCanvas();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'propFill') {
            const color = el.value;
            sel.forEach(o => {
                o.fill = color;
                if (o.type === 'raw') o.fillOverride = true;
            });
            if (propFillHex) propFillHex.textContent = color;
            if (fillRow) fillRow.classList.remove('none-active');
            if (propFillNone) propFillNone.classList.remove('active');
            renderCanvas();
            renderLayers();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'propStroke') {
            const color = el.value;
            sel.forEach(o => {
                o.stroke = color;
                if (o.type === 'raw') o.strokeOverride = true;
                else if (!(Number(o.strokeWidth) > 0)) o.strokeWidth = 2 / docUiScale();
            });
            if (propStrokeHex) propStrokeHex.textContent = color;
            if (strokeRow) strokeRow.classList.remove('none-active');
            if (propStrokeNone) propStrokeNone.classList.remove('active');
            renderCanvas();
            renderLayers();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'propStrokeWidth') {
            const v = parseFloat(el.value);
            if (isNaN(v) || v < 0) return;
            const unitV = Math.max(0, fromUiUnits(v));
            sel.forEach(o => {
                o.strokeWidth = unitV;
                if (o.type === 'raw') o.strokeWidthOverride = true;
            });
            renderCanvas();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'propStrokeDash') {
            const dash = el.value === 'dashed' || el.value === 'dotted' ? el.value : 'solid';
            sel.forEach(o => {
                o.strokeDash = dash;
                if (o.type === 'raw') o.dashOverride = true;
            });
            renderCanvas();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'propStartArrow' || id === 'propEndArrow') {
            const kind = el.value === 'arrow' || el.value === 'dot' ? el.value : 'none';
            let changed = false;
            sel.forEach(o => {
                if (o.type !== 'line' && o.type !== 'path' && o.type !== 'polygon') return;
                if (id === 'propStartArrow') {
                    o.startMarker = kind;
                    o.startArrow = kind === 'arrow';
                } else {
                    o.endMarker = kind;
                    o.endArrow = kind === 'arrow';
                }
                changed = true;
            });
            if (!changed) return;
            renderCanvas();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'propMarkerSize') {
            const v = parseFloat(el.value);
            if (isNaN(v)) return;
            const size = clamp(fromUiUnits(v), 0.5, 10000);
            let changed = false;
            sel.forEach(o => {
                if (o.type !== 'line' && o.type !== 'path' && o.type !== 'polygon') return;
                o.markerSize = size;
                changed = true;
            });
            if (!changed) return;
            renderCanvas();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'propOpacity') {
            const v = parseFloat(el.value);
            if (isNaN(v)) return;
            const op = clamp(v / 100, 0, 1);
            sel.forEach(o => { o.opacity = op; });
            renderCanvas();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'propText') {
            if (sel.length !== 1 || sel[0].type !== 'text') return;
            sel[0].text = el.value;
            refreshTextSize(sel[0]);
            renderCanvas();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'propTextFormat') {
            if (sel.length !== 1 || sel[0].type !== 'text') return;
            const next = el.value === 'markdown';
            if (!!sel[0].markdown === next) return;
            sel[0].markdown = next;
            refreshTextSize(sel[0]);
            renderCanvas();
            if (commitNow) {
                commit();
                renderAll();
                toast(next ? T.toastMarkdownOn : T.toastMarkdownOff);
            }
            return;
        }
        if (id === 'propLineHeight' || id === 'propLetterSpacing') {
            if (sel.length !== 1 || sel[0].type !== 'text') return;
            const v = parseFloat(el.value);
            if (isNaN(v)) return;
            const o = sel[0];
            if (id === 'propLineHeight') o.lineHeight = clamp(v, 0.5, 5);
            else o.letterSpacing = fromUiUnits(clamp(v, -200, 200));
            refreshTextSize(o);
            renderCanvas();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'propFontSize') {
            const v = parseFloat(el.value);
            if (isNaN(v) || v < 0.1) return;
            const unitV = Math.max(0.001, fromUiUnits(v));
            let changed = false;
            sel.forEach(o => {
                if (o.type === 'text') {
                    o.fontSize = unitV;
                    refreshTextSize(o);
                    changed = true;
                } else if (rawHasText(o)) {
                    o.textFontSize = unitV;
                    o.fontSizeOverride = true;
                    changed = true;
                }
            });
            if (!changed) return;
            renderCanvas();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'propTextAnchor') {
            let changed = false;
            sel.forEach(o => {
                if (o.type === 'text') {
                    o.textAnchor = el.value;
                    refreshTextSize(o);
                    changed = true;
                } else if (rawHasText(o)) {
                    o.textTextAnchor = el.value;
                    o.textAnchorOverride = true;
                    changed = true;
                }
            });
            if (!changed) return;
            renderCanvas();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'propTextVAlign') {
            const v = el.value === 'middle' || el.value === 'bottom' ? el.value : 'top';
            let changed = false;
            sel.forEach(o => {
                if (o.type === 'text') {
                    o.textVAlign = v;
                    changed = true;
                }
            });
            if (!changed) return;
            renderCanvas();
            if (commitNow) {
                commit();
                renderInspector();
            }
            return;
        }
        if (id === 'propFontFamily') {
            const family = String(el.value || '');
            let changed = false;
            sel.forEach(o => {
                if (o.type === 'text') {
                    o.fontFamily = family;
                    refreshTextSize(o);
                    changed = true;
                } else if (rawHasText(o)) {
                    o.textFontFamily = family;
                    o.fontFamilyOverride = true;
                    changed = true;
                }
            });
            if (!changed) return;
            renderCanvas();
            if (commitNow) {
                commit();
                renderInspector();
            }
        }
    }

    function captureSelectionClipboard(sel) {
        clipboard = deepCopy(sel);
        const ag = activeGroup();
        clipboardGroup = ag ? {
            name: ag.name,
            childIds: ag.childIds.slice(),
            collapsed: ag.collapsed,
            isSubArtboard: isSubArtboardGroup(ag),
            x: ag.x,
            y: ag.y,
            w: ag.w,
            h: ag.h,
            fill: ag.fill,
            fillOpacity: ag.fillOpacity,
            stroke: ag.stroke,
            strokeWidth: ag.strokeWidth,
            strokeDash: ag.strokeDash,
            opacity: ag.opacity
        } : null;
    }

    function copySelectionToClipboard() {
        const sel = selectedObjects();
        if (!sel.length) return false;
        captureSelectionClipboard(sel);
        toast(T.toastCopied);
        return true;
    }

    function cutSelectionToClipboard() {
        const sel = selectedObjects();
        if (!sel.length) return;
        captureSelectionClipboard(sel);
        deleteSelection();
    }

    function pasteClipboardAt(point) {
        if (!clipboard.length) return;
        const idMap = {};
        const copies = clipboard.map(o => {
            const copy = deepCopy(o);
            copy.id = nextId();
            idMap[o.id] = copy.id;
            copy.name = (o.name || T[o.type] || o.type) + ' +';
            copy.locked = false;
            return copy;
        });
        if (point) {
            const b0 = copiesBounds(copies);
            const dx0 = point.x - b0.x;
            const dy0 = point.y - b0.y;
            copies.forEach(o => {
                o.x += dx0;
                o.y += dy0;
            });
            const b = copiesBounds(copies);
            const docW = Math.max(1, Number(state.doc.width) || 1);
            const docH = Math.max(1, Number(state.doc.height) || 1);
            let fixX = 0;
            let fixY = 0;
            if (b.x < 0) fixX = -b.x;
            else if (b.x + b.w > docW && b.w <= docW) fixX = docW - (b.x + b.w);
            if (b.y < 0) fixY = -b.y;
            else if (b.y + b.h > docH && b.h <= docH) fixY = docH - (b.y + b.h);
            if (fixX || fixY) {
                copies.forEach(o => {
                    o.x += fixX;
                    o.y += fixY;
                });
            }
        } else {
            const off = adaptiveCopyOffset(copies);
            copies.forEach(o => {
                o.x += off.dx;
                o.y += off.dy;
            });
        }
        copies.forEach(c => state.objects.push(c));
        if (clipboardGroup) {
            const childIds = clipboardGroup.childIds.map(id => idMap[id]).filter(Boolean);
            if (clipboardGroup.isSubArtboard) {
                let fdx = 0, fdy = 0;
                const firstChildId = clipboardGroup.childIds[0];
                if (firstChildId && idMap[firstChildId]) {
                    const orig = clipboard.find(o => o.id === firstChildId);
                    const copy = copies.find(o => o.id === idMap[firstChildId]);
                    if (orig && copy) {
                        fdx = copy.x - orig.x;
                        fdy = copy.y - orig.y;
                    }
                }
                const ng = {
                    id: nextId(),
                    name: (clipboardGroup.name || T.subArtboard) + ' +',
                    kind: 'subartboard',
                    isSubArtboard: true,
                    childIds: childIds,
                    collapsed: !!clipboardGroup.collapsed,
                    hidden: false,
                    locked: false,
                    x: (Number(clipboardGroup.x) || 0) + fdx,
                    y: (Number(clipboardGroup.y) || 0) + fdy,
                    w: Math.max(1, Number(clipboardGroup.w) || 1),
                    h: Math.max(1, Number(clipboardGroup.h) || 1),
                    fill: clipboardGroup.fill,
                    fillOpacity: clipboardGroup.fillOpacity,
                    stroke: clipboardGroup.stroke,
                    strokeWidth: clipboardGroup.strokeWidth,
                    strokeDash: clipboardGroup.strokeDash,
                    opacity: clipboardGroup.opacity
                };
                state.groups.push(ng);
                collapsedMemory[ng.id] = !!ng.collapsed;
                state.selectedGroupId = ng.id;
                clipboardGroup = deepCopy({ name: ng.name, childIds: childIds, collapsed: ng.collapsed, isSubArtboard: true, x: ng.x, y: ng.y, w: ng.w, h: ng.h, fill: ng.fill, fillOpacity: ng.fillOpacity, stroke: ng.stroke, strokeWidth: ng.strokeWidth, strokeDash: ng.strokeDash, opacity: ng.opacity });
            } else if (childIds.length > 1) {
                const ng = {
                    id: nextId(),
                    name: clipboardGroup.name + ' +',
                    childIds: childIds,
                    collapsed: !!clipboardGroup.collapsed,
                    hidden: false
                };
                state.groups.push(ng);
                collapsedMemory[ng.id] = !!ng.collapsed;
                state.selectedGroupId = ng.id;
                clipboardGroup = { name: ng.name, childIds: childIds.slice(), collapsed: ng.collapsed };
            } else {
                state.selectedGroupId = null;
                clipboardGroup = null;
            }
        } else {
            state.selectedGroupId = null;
        }
        state.selection = new Set(copies.map(c => c.id));
        clipboard = deepCopy(copies);
        commit();
        renderAll();
        toast(T.toastPasted);
    }

    function focusTextEditor(o) {
        if (!o || o.type !== 'text') return;
        state.selection = new Set([o.id]);
        setTool('select');
        renderAll();
        setTimeout(() => {
            const ta = $('propText');
            if (ta) {
                ta.focus();
                ta.select();
            }
        }, 20);
    }

    function liveRawInlineText() {
        if (!inlineEdit || inlineEdit.kind !== 'raw') return null;
        const objEl = contentLayer.querySelector('.art-obj[data-id="' + inlineEdit.id + '"]');
        if (!objEl) return null;
        return Array.from(objEl.querySelectorAll('text'))[inlineEdit.index] || null;
    }

    function applyRawInlineHide() {
        const live = liveRawInlineText();
        if (live) live.style.visibility = 'hidden';
    }

    function stageOffset() {
        const sr = svg.getBoundingClientRect();
        const wr = stageWrap.getBoundingClientRect();
        return { x: sr.left - wr.left, y: sr.top - wr.top };
    }

    function positionNativeInlineEditor(o) {
        const ta = inlineTextEditor;
        const size = Number(o.fontSize) || 24;
        const w = Math.max(48, (Number(o.w) || 4) * state.zoom + 18);
        const h = Math.max(26, (Number(o.h) || size) * state.zoom + 6);
        const center = toScreen({ x: o.x + o.w / 2, y: o.y + o.h / 2 });
        const off = stageOffset();
        ta.style.left = (off.x + center.x - w / 2) + 'px';
        ta.style.top = (off.y + center.y - h / 2) + 'px';
        ta.style.width = w + 'px';
        ta.style.height = h + 'px';
        ta.style.fontFamily = o.fontFamily || '"Microsoft YaHei", "Segoe UI", sans-serif';
        ta.style.fontSize = Math.max(6, size * state.zoom) + 'px';
        ta.style.fontWeight = o.fontWeight || '400';
        ta.style.fontStyle = o.fontStyle || 'normal';
        ta.style.lineHeight = String(clamp(Number(o.lineHeight) || 1.25, 0.5, 5));
        ta.style.letterSpacing = round((Number(o.letterSpacing) || 0) * state.zoom, 3) + 'px';
        ta.style.textAlign = o.textAnchor === 'middle' ? 'center' : (o.textAnchor === 'end' ? 'right' : 'left');
        let contentH = 0;
        if (o.markdown) {
            contentH = markdownTextLayout(o).h;
        } else {
            const lineH = size * clamp(Number(o.lineHeight) || 1.25, 0.5, 5);
            contentH = String(o.text == null ? '' : o.text).split('\n').length * lineH;
        }
        const vFactor = o.textVAlign === 'middle' ? 0.5 : (o.textVAlign === 'bottom' ? 1 : 0);
        const vOffset = ((Number(o.h) || contentH) - contentH) * vFactor;
        ta.style.paddingTop = Math.max(2, 2 + vOffset * state.zoom) + 'px';
        ta.style.color = o.fill && o.fill !== 'none' ? o.fill : '#000000';
        ta.style.transform = 'rotate(' + (Number(o.rotation) || 0) + 'deg) scale(' + (o.flipX ? -1 : 1) + ',' + (o.flipY ? -1 : 1) + ')';
        ta.style.transformOrigin = '50% 50%';
    }

    function positionRawInlineEditor(textEl) {
        const ta = inlineTextEditor;
        const wr = stageWrap.getBoundingClientRect();
        const r = textEl.getBoundingClientRect();
        const cs = getComputedStyle(textEl);
        const ctm = textEl.getScreenCTM ? textEl.getScreenCTM() : null;
        const scale = ctm ? (Math.hypot(ctm.a, ctm.b) || 1) : state.zoom;
        const fontPx = Math.max(10, (parseFloat(cs.fontSize) || 16) * scale);
        const w = Math.max(38, r.width + Math.max(16, fontPx * 0.5));
        const h = Math.max(26, r.height + 10, fontPx * 1.25 + 8);
        ta.style.left = (r.left - wr.left - 4) + 'px';
        ta.style.top = (r.top - wr.top - 3) + 'px';
        ta.style.width = w + 'px';
        ta.style.height = h + 'px';
        ta.style.fontFamily = cs.fontFamily || 'sans-serif';
        ta.style.fontSize = fontPx + 'px';
        ta.style.fontWeight = cs.fontWeight || '400';
        ta.style.fontStyle = cs.fontStyle || 'normal';
        ta.style.letterSpacing = 'normal';
        ta.style.lineHeight = '1.2';
        ta.style.textAlign = 'left';
        ta.style.color = cs.fill && cs.fill !== 'none' && cs.fill !== 'rgba(0, 0, 0, 0)' ? cs.fill : '#000000';
        ta.style.transform = 'none';
        ta.style.transformOrigin = '50% 50%';
    }

    function beginNativeInlineEdit(o) {
        if (!o || o.type !== 'text') return;
        if (inlineEdit) finishInlineEdit(true);
        state.selection = new Set([o.id]);
        state.selectedGroupId = null;
        setTool('select');
        inlineEdit = { kind: 'text', id: o.id, original: String(o.text == null ? '' : o.text) };
        renderAll();
        inlineTextEditor.value = inlineEdit.original;
        positionNativeInlineEditor(o);
        inlineTextEditor.hidden = false;
        inlineTextEditor.focus();
        inlineTextEditor.select();
    }

    function beginRawInlineEdit(o, textEl) {
        if (!o || o.type !== 'raw' || !textEl) return;
        const host = textEl.closest ? textEl.closest('.art-obj') : null;
        const rootEl = host || contentLayer.querySelector('.art-obj[data-id="' + o.id + '"]');
        const texts = rootEl ? Array.from(rootEl.querySelectorAll('text')) : [];
        const idx = texts.indexOf(textEl);
        if (idx < 0) return;
        if (inlineEdit) finishInlineEdit(true);
        state.selection = new Set([o.id]);
        state.selectedGroupId = null;
        setTool('select');
        inlineEdit = { kind: 'raw', id: o.id, index: idx, original: textEl.textContent || '' };
        renderAll();
        const live = liveRawInlineText();
        if (!live) {
            inlineEdit = null;
            renderAll();
            return;
        }
        positionRawInlineEditor(live);
        inlineTextEditor.value = inlineEdit.original;
        inlineTextEditor.hidden = false;
        inlineTextEditor.focus();
        inlineTextEditor.select();
    }

    function finishInlineEdit(shouldCommit) {
        if (!inlineEdit) return;
        const info = inlineEdit;
        const value = inlineTextEditor.value;
        inlineEdit = null;
        inlineTextEditor.hidden = true;
        if (info.kind === 'text') {
            const o = state.objects.find(x => x.id === info.id);
            if (!o) {
                renderAll();
                return;
            }
            o.text = shouldCommit ? value : info.original;
            refreshTextSize(o);
            if (shouldCommit && value !== info.original) {
                commit();
                renderAll();
            } else {
                renderAll();
            }
            return;
        }
        const o = state.objects.find(x => x.id === info.id);
        if (!o || !shouldCommit || value === info.original) {
            renderAll();
            return;
        }
        const parsed = new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">' + (o.markup || '') + '</svg>', 'image/svg+xml');
        if (parsed.querySelector('parsererror')) {
            renderAll();
            return;
        }
        const target = Array.from(parsed.documentElement.querySelectorAll('text'))[info.index];
        if (!target) {
            renderAll();
            return;
        }
        target.textContent = value;
        let out = '';
        Array.from(parsed.documentElement.childNodes).forEach(node => {
            out += new XMLSerializer().serializeToString(node);
        });
        if (out) o.markup = out;
        commit();
        renderAll();
    }

    inlineTextEditor.addEventListener('pointerdown', e => {
        e.stopPropagation();
    });
    inlineTextEditor.addEventListener('input', () => {
        if (!inlineEdit) return;
        if (inlineEdit.kind === 'text') {
            const o = state.objects.find(x => x.id === inlineEdit.id);
            if (!o) return;
            o.text = inlineTextEditor.value;
            refreshTextSize(o);
            renderCanvas();
            positionNativeInlineEditor(o);
        } else {
            const live = liveRawInlineText();
            if (live) live.textContent = inlineTextEditor.value;
        }
    });
    inlineTextEditor.addEventListener('keydown', e => {
        if (!inlineEdit) return;
        e.stopPropagation();
        if (e.key === 'Escape') {
            e.preventDefault();
            finishInlineEdit(false);
            return;
        }
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            finishInlineEdit(true);
        }
    });
    inlineTextEditor.addEventListener('blur', () => {
        if (inlineEdit) finishInlineEdit(true);
    });

    function closestTextElement(el, root) {
        let node = el;
        while (node && node !== root) {
            if (node.nodeName && node.nodeName.toLowerCase() === 'text') return node;
            node = node.parentNode;
        }
        return null;
    }

    function editRawTextContent(info) {
        if (!info) return;
        const o = state.objects.find(x => x.id === info.id);
        if (!o || o.type !== 'raw') return;
        const parsed = new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">' + (o.markup || '') + '</svg>', 'image/svg+xml');
        if (parsed.querySelector('parsererror')) return;
        const texts = Array.from(parsed.documentElement.querySelectorAll('text'));
        const target = texts[info.index];
        if (!target) return;
        const current = target.textContent || '';
        const next = window.prompt(T.cmEditText, current);
        if (next == null || next === current) return;
        target.textContent = next;
        let out = '';
        Array.from(parsed.documentElement.childNodes).forEach(node => {
            out += new XMLSerializer().serializeToString(node);
        });
        if (!out) return;
        o.markup = out;
        commit();
        renderAll();
    }

    function toggleFontStyle(kind) {
        const sel = selectedObjects();
        if (!sel.length) return;
        sel.forEach(o => {
            if (o.type === 'text') {
                if (kind === 'bold') {
                    o.fontWeight = (parseInt(o.fontWeight || '400', 10) || 400) >= 600 ? '400' : '700';
                } else {
                    o.fontStyle = /italic|oblique/i.test(o.fontStyle || 'normal') ? 'normal' : 'italic';
                }
                refreshTextSize(o);
            } else if (rawHasText(o)) {
                if (kind === 'bold') {
                    o.textFontWeight = (parseInt(o.textFontWeight || '400', 10) || 400) >= 600 ? '400' : '700';
                    o.fontWeightOverride = true;
                } else {
                    o.textFontStyle = /italic|oblique/i.test(o.textFontStyle || 'normal') ? 'normal' : 'italic';
                    o.fontStyleOverride = true;
                }
            }
        });
        commit();
        renderAll();
    }

    function attrToken(v) {
        return String(v == null ? '' : v).trim().toLowerCase().replace(/\s+/g, ' ');
    }

    function effectiveFillToken(o) {
        if (o.type === 'raw' && !o.fillOverride && o.rawFill != null) return attrToken(o.rawFill);
        return attrToken(o.fill);
    }

    function effectiveStrokeToken(o) {
        if (o.type === 'raw' && !o.strokeOverride && o.rawStroke != null) return attrToken(o.rawStroke);
        return attrToken(o.stroke);
    }

    function effectiveStrokeWidth(o) {
        if (o.type === 'raw' && !o.strokeWidthOverride && o.rawStrokeWidth != null) return Number(o.rawStrokeWidth) || 0;
        return Number(o.strokeWidth) || 0;
    }

    function fontWeightToken(v) {
        const s = attrToken(v || '400');
        if (s === 'normal') return '400';
        if (s === 'bold') return '700';
        return s;
    }

    function sameAttributeKey(o) {
        if (o.type === 'text') {
            return ['text', effectiveFillToken(o), effectiveStrokeToken(o), attrToken(effectiveStrokeWidth(o)), attrToken(o.fontFamily), attrToken((Number(o.fontSize) || 0).toFixed(3)), fontWeightToken(o.fontWeight), attrToken(o.fontStyle || 'normal'), attrToken(o.textAnchor || 'start')].join('|');
        }
        if (o.type === 'raw') {
            if (rawHasText(o)) {
                return ['rawtext', effectiveFillToken(o), effectiveStrokeToken(o), attrToken(effectiveStrokeWidth(o)), attrToken(o.textFontFamily), attrToken((Number(o.textFontSize) || 0).toFixed(3)), fontWeightToken(o.textFontWeight), attrToken(o.textFontStyle || 'normal'), attrToken(o.textTextAnchor || 'start')].join('|');
            }
            return ['raw', effectiveFillToken(o), effectiveStrokeToken(o), attrToken(effectiveStrokeWidth(o))].join('|');
        }
        const base = [o.type, effectiveFillToken(o), effectiveStrokeToken(o), attrToken(effectiveStrokeWidth(o)), attrToken(o.radius || 0)].join('|');
        if (o.type === 'line' || o.type === 'path' || o.type === 'polygon') return base + '|' + sameAttributeToken(o, 'arrows');
        return base;
    }

    function sameAttributeToken(o, attr) {
        if (attr === 'fill') return effectiveFillToken(o);
        if (attr === 'stroke') return effectiveStrokeToken(o);
        if (attr === 'strokeWidth') return attrToken(effectiveStrokeWidth(o).toFixed(3));
        if (attr === 'strokeDash') return attrToken(o.strokeDash || 'solid');
        if (attr === 'opacity') return attrToken(clamp(Number(o.opacity == null ? 1 : o.opacity), 0, 1).toFixed(3));
        if (attr === 'radius') return attrToken((Number(o.radius) || 0).toFixed(3));
        if (attr === 'arrows') {
            const s = markerKind(o, 'start');
            const e = markerKind(o, 'end');
            if (s === 'none' && e === 'none') return 'none';
            return s + '|' + e + '|' + attrToken(effectiveMarkerSize(o, effectiveStrokeWidth(o)).toFixed(3));
        }
        const isRawText = o.type === 'raw' && rawHasText(o);
        if (attr === 'fontFamily') return attrToken(isRawText ? o.textFontFamily : o.fontFamily);
        if (attr === 'fontSize') return attrToken((Number(isRawText ? o.textFontSize : o.fontSize) || 0).toFixed(3));
        if (attr === 'fontWeight') return fontWeightToken(isRawText ? o.textFontWeight : o.fontWeight);
        if (attr === 'fontStyle') return attrToken((isRawText ? o.textFontStyle : o.fontStyle) || 'normal');
        if (attr === 'textAnchor') return attrToken((isRawText ? o.textTextAnchor : o.textAnchor) || 'start');
        if (attr === 'type') return attrToken(o.type);
        return sameAttributeKey(o);
    }

    function sameAttributeOptions(o) {
        const list = [{ label: T.sameAll, attr: 'all' }];
        const lineLike = o.type === 'line' || o.type === 'path' || o.type === 'polygon';
        const rawText = o.type === 'raw' && rawHasText(o);
        if (o.type !== 'image' && !lineLike) list.push({ label: T.sameFill, attr: 'fill' });
        list.push({ label: T.sameStroke, attr: 'stroke' });
        list.push({ label: T.sameStrokeWidth, attr: 'strokeWidth' });
        list.push({ label: T.sameStrokeDash, attr: 'strokeDash' });
        list.push({ label: T.sameOpacity, attr: 'opacity' });
        if (o.type === 'rect') list.push({ label: T.sameRadius, attr: 'radius' });
        if (lineLike) list.push({ label: T.sameArrows, attr: 'arrows' });
        if (o.type === 'text' || rawText) {
            list.push({ label: T.sameFont, attr: 'fontFamily' });
            list.push({ label: T.sameFontSize, attr: 'fontSize' });
            list.push({ label: T.sameFontWeight, attr: 'fontWeight' });
            list.push({ label: T.sameFontStyle, attr: 'fontStyle' });
            list.push({ label: T.sameTextAnchor, attr: 'textAnchor' });
        }
        list.push({ label: T.sameType, attr: 'type' });
        return list;
    }

    function sameFillGroup(o) {
        if (o.type === 'text' || (o.type === 'raw' && rawHasText(o))) return 'text';
        if (o.type === 'rect' || o.type === 'ellipse' || o.type === 'path' || o.type === 'polygon') return 'shape';
        return o.type;
    }

    function selectSameAttributes(attr) {
        const sel = selectedObjects();
        if (sel.length !== 1) return;
        const mode = attr || 'all';
        const target = sel[0];
        const value = sameAttributeToken(target, mode);
        const fillGroup = mode === 'fill' ? sameFillGroup(target) : null;
        const ids = state.objects.filter(o => !isObjectHidden(o) && sameAttributeToken(o, mode) === value && (mode !== 'fill' || sameFillGroup(o) === fillGroup)).map(o => o.id);
        state.selectedGroupId = null;
        state.selection = new Set(ids);
        renderAll();
        if (mode === 'all') {
            toast(T.toastSelectedSame.replace('{n}', String(ids.length)));
        } else {
            const opt = sameAttributeOptions(target).find(x => x.attr === mode);
            const label = opt ? opt.label : mode;
            toast(T.toastSelectedSameBy.replace('{attr}', label).replace('{n}', String(ids.length)));
        }
    }

    let cmSubHideTimer = null;
    function openContextSubmenu(wrap) {
        if (!contextMenu || !wrap) return;
        clearTimeout(cmSubHideTimer);
        const sub = wrap.querySelector('.cm-submenu');
        if (!sub) return;
        const trigger = wrap.querySelector('[data-cm-sub]');
        if (!sub.hidden && trigger && trigger.getAttribute('aria-expanded') === 'true') return;
        contextMenu.querySelectorAll('.cm-submenu').forEach(other => {
            if (other !== sub) {
                other.hidden = true;
                other.classList.remove('flip');
            }
        });
        contextMenu.querySelectorAll('[data-cm-sub]').forEach(btn => {
            btn.setAttribute('aria-expanded', btn.closest('.cm-sub-wrap') === wrap ? 'true' : 'false');
        });
        sub.hidden = false;
        sub.classList.remove('flip');
        sub.style.top = '-6px';
        const r0 = sub.getBoundingClientRect();
        if (r0.right > window.innerWidth - 6) sub.classList.add('flip');
        const r = sub.getBoundingClientRect();
        let shift = 0;
        if (r.bottom > window.innerHeight - 6) shift = window.innerHeight - 6 - r.bottom;
        if (r.top + shift < 6) shift += 6 - (r.top + shift);
        if (shift) sub.style.top = (-6 + shift) + 'px';
    }

    function hideContextMenu() {
        if (!contextMenu) return;
        clearTimeout(cmSubHideTimer);
        contextMenu.hidden = true;
        contextMenu.innerHTML = '';
        contextPoint = null;
        contextRawText = null;
    }

    function showContextMenu(x, y, onObject) {
        if (!contextMenu) return;
        const sel = selectedObjects();
        const single = sel.length === 1 ? sel[0] : null;
        const activeG = activeGroup();
        const activeSub = !!(activeG && isSubArtboardGroup(activeG));
        const anyLocked = !!(activeG && activeG.locked) || sel.some(o => isObjectLocked(o));
        const items = [];
        const add = (label, action, opts) => {
            items.push(Object.assign({ label: label, action: action }, opts || {}));
        };
        const sep = () => items.push({ sep: true });
        if (onObject && (sel.length || activeSub)) {
            if (anyLocked) {
                add(T.cmUnlock, 'unlock');
            } else {
                if (sel.length) {
                    add(T.cmCut, 'cut', { shortcut: 'Ctrl+X' });
                    add(T.cmCopy, 'copy', { shortcut: 'Ctrl+C' });
                    add(T.cmPaste, 'paste', { shortcut: 'Ctrl+V', disabled: !clipboard.length });
                    add(T.cmDuplicate, 'duplicate', { shortcut: 'Ctrl+D' });
                    if (sel.length > 1 && canGroupSelection()) add(T.cmGroup, 'group', { shortcut: 'Ctrl+G' });
                    if (single && isNodeEditable(single)) add(single.type === 'polygon' ? T.cmEditPolygon : T.cmEditPath, 'editPath');
                    if (single && (single.type === 'text' || (rawHasText(single) && contextRawText))) add(T.cmEditText, 'editText');
                    if (single && single.type === 'text') add(single.markdown ? T.cmPlainText : T.cmMarkdownText, 'toggleMarkdown');
                    if (single && single.type === 'image' && single.pdfSourceId && !single.isSvg) {
                        const busy = convertingPdfIds.has(single.id);
                        add(busy ? T.pdfConverting : T.cmConvertSvg, 'convertSvg', { disabled: busy });
                    }
                    if (single) add(T.cmSelectSame, 'same', { submenu: sameAttributeOptions(single) });
                } else {
                    add(T.cmDuplicate, 'duplicate', { shortcut: 'Ctrl+D' });
                }
                if (!activeSub) add(T.cmAddSubArtboard, 'addSubArtboard');
                sep();
                if (sel.length) {
                    add(T.cmFront, 'front');
                    add(T.cmForward, 'up');
                    add(T.cmBackward, 'down');
                    add(T.cmBack, 'back');
                }
                if (activeG) add(T.cmUngroup, 'ungroup');
                else if (single && canSplitRaw(single)) add(T.cmSplitRaw, 'ungroup');
                if (sel.length) {
                    add(T.cmFlipH, 'flipH');
                    add(T.cmFlipV, 'flipV');
                }
                add(T.cmLock, 'lock');
                sep();
                add(T.cmDelete, 'delete', { shortcut: 'Delete', danger: true });
            }
        } else {
            add(T.cmPaste, 'paste', { shortcut: 'Ctrl+V', disabled: !clipboard.length });
            add(T.cmSelectAll, 'selectAll', { shortcut: 'Ctrl+A', disabled: !state.objects.some(o => !isObjectHidden(o)) });
            add(T.cmAddSubArtboard, 'addSubArtboard');
            sep();
            add(T.cmFit, 'fit');
            add(T.cmZoom100, 'zoom100');
            add(state.showGrid ? T.cmHideGrid : T.cmShowGrid, 'toggleGrid');
        }
        let html = '';
        items.forEach(it => {
            if (it.sep) {
                html += '<div class="cm-sep"></div>';
                return;
            }
            if (it.submenu) {
                html += '<div class="cm-sub-wrap"><button type="button" role="menuitem" aria-haspopup="true" aria-expanded="false" data-cm-sub="' + esc(it.action) + '"><span>' + esc(it.label) + '</span><span class="cm-sub-arrow">▸</span></button><div class="cm-submenu" role="menu" hidden>';
                it.submenu.forEach(sub => {
                    html += '<button type="button" role="menuitem" data-cm="selectSame:' + esc(sub.attr) + '"><span>' + esc(sub.label) + '</span></button>';
                });
                html += '</div></div>';
                return;
            }
            let cls = '';
            if (it.danger) cls = ' class="cm-danger"';
            html += '<button type="button" role="menuitem" data-cm="' + it.action + '"' + (it.disabled ? ' disabled' : '') + cls + '><span>' + esc(it.label) + '</span>';
            if (it.shortcut) html += '<span class="cm-shortcut">' + esc(it.shortcut) + '</span>';
            html += '</button>';
        });
        contextMenu.innerHTML = html;
        contextMenu.hidden = false;
        const w = contextMenu.offsetWidth || 200;
        const h = contextMenu.offsetHeight || 200;
        const left = Math.min(Math.max(4, x), Math.max(4, window.innerWidth - w - 4));
        const top = Math.min(Math.max(4, y), Math.max(4, window.innerHeight - h - 4));
        contextMenu.style.left = left + 'px';
        contextMenu.style.top = top + 'px';
    }

    function applyContextAction(action) {
        if (!action) return;
        const point = contextPoint;
        const rawTextInfo = contextRawText;
        hideContextMenu();
        if (action === 'cut') return cutSelectionToClipboard();
        if (action === 'copy') return copySelectionToClipboard();
        if (action === 'paste') return pasteClipboardAt(point);
        if (action === 'editText') {
            const o = selectedObjects()[0];
            if (o && o.type === 'text') return focusTextEditor(o);
            return editRawTextContent(rawTextInfo);
        }
        if (action === 'toggleMarkdown') {
            const o = selectedObjects()[0];
            if (o && o.type === 'text') {
                o.markdown = !o.markdown;
                refreshTextSize(o);
                commit();
                renderAll();
                toast(o.markdown ? T.toastMarkdownOn : T.toastMarkdownOff);
            }
            return;
        }
        if (action === 'convertSvg') {
            const o = selectedObjects()[0];
            if (o && o.type === 'image' && o.pdfSourceId && !o.isSvg) return convertPdfImageToSvg(o);
            return;
        }
        if (action === 'selectSame') return selectSameAttributes('all');
        if (action.indexOf('selectSame:') === 0) return selectSameAttributes(action.slice(11));
        if (action === 'editPath') {
            const o = selectedObjects()[0];
            if (o && isNodeEditable(o) && !isObjectLocked(o)) beginNodeEdit(o);
            return;
        }
        if (action === 'lock') return setSelectionLock(true);
        if (action === 'unlock') return setSelectionLock(false);
        if (action === 'selectAll') {
            state.selectedGroupId = null;
            state.selection = new Set(state.objects.filter(o => !isObjectHidden(o) && !isObjectLocked(o)).map(o => o.id));
            renderAll();
            return;
        }
        applyAction(action);
    }

    function applyAction(action) {
        if (!action) return;
        if (action === 'new') return newDocument();
        if (action === 'openSvg') {
            fileSvg.value = '';
            fileSvg.click();
            return;
        }
        if (action === 'importImage') {
            fileImage.value = '';
            fileImage.click();
            return;
        }
        if (action === 'pdfToSvg') {
            const sel = selectedObjects();
            if (sel.length === 1 && sel[0].type === 'image' && sel[0].pdfSourceId && !sel[0].isSvg) {
                if (isObjectLocked(sel[0])) {
                    toast(T.toastLocked);
                    return;
                }
                convertPdfImageToSvg(sel[0]);
            }
            return;
        }
        if (action === 'saveSvg') return saveSvg();
        if (action === 'openSvgCode') return openSvgCodeModal();
        if (action === 'addSubArtboard') return addSubArtboard();
        if (action === 'openHelp') return openHelpModal();
        if (action === 'openUsage') return openUsageModal();
        if (action === 'openDonate') return openDonateModal();
        if (action === 'docBgNone') {
            state.doc.background = 'none';
            renderCanvas();
            commit();
            renderInspector();
            return;
        }
        if (action === 'undo') return undo();
        if (action === 'redo') return redo();
        if (action === 'zoomIn') return setZoom(state.zoom * 1.2);
        if (action === 'zoomOut') return setZoom(state.zoom / 1.2);
        if (action === 'zoom100') return setZoom(1);
        if (action === 'fit') return fitToScreen();
        if (action === 'toggleGrid') {
            state.showGrid = !state.showGrid;
            updateToolUI();
            renderCanvas();
            return;
        }
        if (action === 'toggleSnap') {
            state.snap = !state.snap;
            updateToolUI();
            return;
        }
        if (action === 'toggleCrop') {
            const next = !state.cropMode;
            state.cropMode = next;
            if (next) {
                state.marquee = null;
                setTool('select');
            } else {
                if (drag && drag.type === 'crop') drag = null;
                updateToolUI();
            }
            renderAll();
            toast(next ? T.toastCropOn : T.toastCropOff);
            return;
        }
        if (action === 'duplicate') return duplicateSelection();
        if (action === 'group') return groupSelection();
        if (action === 'ungroup') return ungroupSelection();
        if (action === 'delete') return deleteSelection();
        if (action === 'front' || action === 'back' || action === 'up' || action === 'down') return reorderSelection(action);
        if (action === 'flipH' || action === 'flipV') {
            const sel = selectedObjects().filter(o => !isObjectLocked(o));
            if (!sel.length) {
                if (state.selection.size) toast(T.toastLocked);
                return;
            }
            sel.forEach(o => {
                if (action === 'flipH') o.flipX = !o.flipX;
                else o.flipY = !o.flipY;
            });
            commit();
            renderAll();
            return;
        }
        if (action === 'fillNone') {
            const sel = selectedObjects().filter(o => !isObjectLocked(o));
            if (!sel.length) {
                if (state.selection.size) toast(T.toastLocked);
                return;
            }
            sel.forEach(o => {
                o.fill = 'none';
                if (o.type === 'raw') o.fillOverride = true;
            });
            commit();
            renderAll();
            return;
        }
        if (action === 'strokeNone') {
            const sel = selectedObjects().filter(o => !isObjectLocked(o));
            if (!sel.length) {
                if (state.selection.size) toast(T.toastLocked);
                return;
            }
            sel.forEach(o => {
                o.stroke = 'none';
                if (o.type === 'raw') o.strokeOverride = true;
            });
            commit();
            renderAll();
            return;
        }
        if (action === 'boxFillNone') {
            const sel = selectedObjects().filter(o => !isObjectLocked(o) && o.type === 'text');
            if (!sel.length) {
                if (state.selection.size) toast(T.toastLocked);
                return;
            }
            sel.forEach(o => { o.boxFill = 'none'; });
            commit();
            renderAll();
            return;
        }
        if (action === 'boxStrokeNone') {
            const sel = selectedObjects().filter(o => !isObjectLocked(o) && o.type === 'text');
            if (!sel.length) {
                if (state.selection.size) toast(T.toastLocked);
                return;
            }
            sel.forEach(o => { o.stroke = 'none'; });
            commit();
            renderAll();
            return;
        }
        if (action === 'subFillNone' || action === 'subStrokeNone') {
            const g = activeGroup();
            if (!g || !isSubArtboardGroup(g)) return;
            if (g.locked) {
                toast(T.toastLocked);
                return;
            }
            if (action === 'subFillNone') g.fill = 'none';
            else g.stroke = 'none';
            commit();
            renderAll();
        }
    }

    function getPoint(e) {
        const r = svg.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    function beginNodeEdit(o) {
        if (!o || !isNodeEditable(o) || isObjectLocked(o)) return;
        const minNodes = o.type === 'polygon' ? 3 : 2;
        if (!o.points || o.points.length < minNodes) return;
        state.selection = new Set([o.id]);
        state.selectedGroupId = null;
        state.layerAnchor = 'o:' + o.id;
        state.nodeEdit = { id: o.id, index: -1 };
        state.tool = 'select';
        state.draft = null;
        state.marquee = null;
        state.guides = { x: [], y: [] };
        renderAll();
        toast(o.type === 'polygon' ? T.toastPolygonNodeEdit : T.toastNodeEdit);
    }

    function normalizePathBounds(o) {
        if (!o || !isNodeEditable(o) || !o.points || !o.points.length) return;
        const xs = o.points.map(p => p.x * o.w);
        const ys = o.points.map(p => p.y * o.h);
        let minX = Math.min.apply(null, xs);
        let maxX = Math.max.apply(null, xs);
        let minY = Math.min.apply(null, ys);
        let maxY = Math.max.apply(null, ys);
        let nw = maxX - minX;
        let nh = maxY - minY;
        if (nw < 1) {
            const pad = (1 - nw) / 2;
            minX -= pad;
            maxX += pad;
            nw = 1;
        }
        if (nh < 1) {
            const pad = (1 - nh) / 2;
            minY -= pad;
            maxY += pad;
            nh = 1;
        }
        const rad = (o.rotation || 0) * Math.PI / 180;
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);
        const cx = o.x + o.w / 2;
        const cy = o.y + o.h / 2;
        const lx = (minX + maxX) / 2 - o.w / 2;
        const ly = (minY + maxY) / 2 - o.h / 2;
        const ncx = cx + lx * cos - ly * sin;
        const ncy = cy + lx * sin + ly * cos;
        const oldW = o.w;
        const oldH = o.h;
        o.points = o.points.map(p => ({
            x: round((p.x * oldW - minX) / nw, 5),
            y: round((p.y * oldH - minY) / nh, 5)
        }));
        o.w = round(nw, 3);
        o.h = round(nh, 3);
        o.x = round(ncx - nw / 2, 3);
        o.y = round(ncy - nh / 2, 3);
    }

    function artToObjectLocal(o, p) {
        const cx = o.x + o.w / 2;
        const cy = o.y + o.h / 2;
        const rad = (o.rotation || 0) * Math.PI / 180;
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);
        const dx = p.x - cx;
        const dy = p.y - cy;
        return { x: dx * cos + dy * sin + o.w / 2, y: -dx * sin + dy * cos + o.h / 2 };
    }

    function addNodeAtPoint(o, ap) {
        if (!o || !o.points || o.points.length < 2) return false;
        const local = artToObjectLocal(o, ap);
        const pts = o.points;
        const abs = pts.map(p => ({ x: p.x * o.w, y: p.y * o.h }));
        let best = null;
        const segCount = o.type === 'polygon' ? abs.length : abs.length - 1;
        for (let i = 0; i < segCount; i += 1) {
            const a = abs[i];
            const b = abs[(i + 1) % abs.length];
            const vx = b.x - a.x;
            const vy = b.y - a.y;
            const len2 = vx * vx + vy * vy;
            const t = len2 > 1e-9 ? clamp(((local.x - a.x) * vx + (local.y - a.y) * vy) / len2, 0, 1) : 0;
            const px = a.x + vx * t;
            const py = a.y + vy * t;
            const dist = Math.hypot(local.x - px, local.y - py);
            if (!best || dist < best.dist) best = { dist: dist, i: i, px: px, py: py };
        }
        if (!best || best.dist > 10 / state.zoom) return false;
        const insertAt = o.type === 'polygon' && best.i === abs.length - 1 ? abs.length : best.i + 1;
        pts.splice(insertAt, 0, { x: round(clamp(best.px / o.w, 0, 1), 5), y: round(clamp(best.py / o.h, 0, 1), 5) });
        state.nodeEdit.index = insertAt;
        commit();
        renderAll();
        return true;
    }

    function removeSelectedNode() {
        if (!state.nodeEdit) return false;
        const o = state.objects.find(x => x.id === state.nodeEdit.id);
        if (!o || !isNodeEditable(o) || !o.points) return false;
        if (state.nodeEdit.index < 0) return true;
        const minNodes = o.type === 'polygon' ? 3 : 2;
        if (o.points.length <= minNodes) {
            toast(o.type === 'polygon' ? T.toastPolygonMin : T.toastNodeMin);
            return true;
        }
        o.points.splice(state.nodeEdit.index, 1);
        state.nodeEdit.index = Math.min(state.nodeEdit.index, o.points.length - 1);
        normalizePathBounds(o);
        commit();
        renderAll();
        return true;
    }

    function moveSnapStep() {
        let step = Math.max(0.01, Number(state.gridSize) || 20);
        while (step * state.zoom > 24 && step > 0.01) step /= 2;
        return step;
    }

    function buildSnapTargets(sel, excludeSubId) {
        const xs = [];
        const ys = [];
        const addBox = b => {
            xs.push(b.x, b.x + b.w / 2, b.x + b.w);
            ys.push(b.y, b.y + b.h / 2, b.y + b.h);
        };
        addBox({ x: 0, y: 0, w: state.doc.width, h: state.doc.height });
        subArtboardGroups().forEach(g => {
            if (!g.hidden && g.id !== excludeSubId) addBox(subArtboardBounds(g));
        });
        state.objects.forEach(o => {
            if (sel.has(o.id) || isObjectHidden(o)) return;
            addBox(objectBBox(o));
        });
        return { x: xs, y: ys };
    }

    function snapMoveDelta(b, dx, dy, targets, axisLock) {
        const threshold = 6 / state.zoom;
        const guides = { x: [], y: [] };
        const snapAxis = (pos, size, list, delta, locked, key) => {
            if (locked) return delta;
            const edges = [pos, pos + size / 2, pos + size];
            let best = null;
            edges.forEach(e => {
                list.forEach(t => {
                    const diff = t - (e + delta);
                    if (Math.abs(diff) <= threshold && (!best || Math.abs(diff) < Math.abs(best.diff))) best = { diff: diff, target: t };
                });
            });
            let out = delta;
            guides[key] = [];
            if (best) {
                out = delta + best.diff;
                guides[key].push(best.target);
            } else if (state.snap) {
                const step = moveSnapStep();
                const base = pos + delta;
                out = delta + (Math.round(base / step) * step - base);
            }
            return out;
        };
        const ndx = snapAxis(b.x, b.w, targets.x, dx, axisLock === 'y', 'x');
        const ndy = snapAxis(b.y, b.h, targets.y, dy, axisLock === 'x', 'y');
        return { dx: ndx, dy: ndy, guides: guides };
    }

    function beginSingleResize(handle, sp, ap) {
        const o = selectedObjects()[0];
        drag = {
            type: 'resize',
            handle: handle,
            startArt: ap,
            startObject: deepCopy(o),
            startFontSize: o.fontSize,
            moved: false
        };
    }

    function beginLineEndDrag(which, ap) {
        const o = selectedObjects()[0];
        if (!o || o.type !== 'line') return false;
        if (isObjectLocked(o)) {
            toast(T.toastLocked);
            return false;
        }
        drag = {
            type: 'lineEnd',
            id: o.id,
            which: which === 'start' ? 'start' : 'end',
            startArt: ap,
            startObject: deepCopy(o),
            fixed: lineEndpointArt(o, which === 'start' ? 'end' : 'start'),
            moved: false
        };
        return true;
    }

    function updateLineEndDrag(o, d, ap) {
        const m = state.snap ? snapPoint(ap) : ap;
        if (d.which === 'start') setLineEndpoints(o, m, d.fixed);
        else setLineEndpoints(o, d.fixed, m);
    }

    function beginMultiResize(handle, ap) {
        const sel = selectedObjects();
        drag = {
            type: 'resizeMulti',
            handle: handle,
            startArt: ap,
            bbox: selectionBoundsArt(),
            startObjects: deepCopy(sel),
            moved: false
        };
    }

    function beginArtboardResize(handle, sp) {
        drag = {
            type: 'artboardResize',
            handle: handle,
            startScreen: sp,
            startPan: { x: state.pan.x, y: state.pan.y },
            startDoc: { width: state.doc.width, height: state.doc.height },
            startObjects: state.objects.map(o => ({ id: o.id, x: o.x, y: o.y })),
            moved: false
        };
    }

    function resizeArtboard(d, sp) {
        const dx = (sp.x - d.startScreen.x) / state.zoom;
        const dy = (sp.y - d.startScreen.y) / state.zoom;
        const handle = d.handle;
        const left = handle.indexOf('w') !== -1;
        const right = handle.indexOf('e') !== -1;
        const top = handle.indexOf('n') !== -1;
        const bottom = handle.indexOf('s') !== -1;
        const minW = Math.min(20, Math.max(1, d.startDoc.width * 0.5));
        const minH = Math.min(20, Math.max(1, d.startDoc.height * 0.5));
        let w = d.startDoc.width;
        let h = d.startDoc.height;
        if (right) w = d.startDoc.width + dx;
        else if (left) w = d.startDoc.width - dx;
        if (bottom) h = d.startDoc.height + dy;
        else if (top) h = d.startDoc.height - dy;
        if (w < minW) w = minW;
        if (h < minH) h = minH;
        w = round(w, 2);
        h = round(h, 2);
        const doc = state.doc;
        doc.width = w;
        doc.height = h;
        ensureGridFitsDoc();
        const shiftX = left ? w - d.startDoc.width : 0;
        const shiftY = top ? h - d.startDoc.height : 0;
        state.pan.x = left ? d.startPan.x + (d.startDoc.width - w) * state.zoom : d.startPan.x;
        state.pan.y = top ? d.startPan.y + (d.startDoc.height - h) * state.zoom : d.startPan.y;
        d.startObjects.forEach(s => {
            const o = state.objects.find(x => x.id === s.id);
            if (!o) return;
            o.x = s.x + shiftX;
            o.y = s.y + shiftY;
            const el = contentLayer.querySelector('.art-obj[data-id="' + o.id + '"]');
            if (el) el.setAttribute('transform', transformAttr(o));
        });
        paperRect.setAttribute('width', doc.width);
        paperRect.setAttribute('height', doc.height);
        if (paperClipRect) {
            paperClipRect.setAttribute('width', doc.width);
            paperClipRect.setAttribute('height', doc.height);
        }
        gridRect.setAttribute('width', doc.width);
        gridRect.setAttribute('height', doc.height);
        applySceneTransform();
        setValue('docWidth', doc.width);
        setValue('docHeight', doc.height);
        if (artboardMeta) artboardMeta.textContent = doc.width + ' × ' + doc.height;
        if (inspectorSub) inspectorSub.textContent = T.artboardSub + ' · ' + doc.width + ' × ' + doc.height;
        renderOverlay();
        renderStatus();
        if (Math.abs(doc.width - d.startDoc.width) > 0.001 || Math.abs(doc.height - d.startDoc.height) > 0.001) d.moved = true;
    }

    function beginSubArtboardResize(handle, ap) {
        const g = activeGroup();
        if (!g || !isSubArtboardGroup(g)) return;
        if (g.locked) {
            toast(T.toastLocked);
            return;
        }
        drag = {
            type: 'subArtboardResize',
            id: g.id,
            handle: handle,
            startBounds: subArtboardBounds(g),
            startArt: ap,
            moved: false
        };
    }

    function resizeSubArtboard(d, ap) {
        const g = groupById(d.id);
        if (!g || !isSubArtboardGroup(g)) return;
        const s = d.startBounds;
        let dx = ap.x - d.startArt.x;
        let dy = ap.y - d.startArt.y;
        if (state.snap) {
            const step = moveSnapStep();
            dx = Math.round((s.x + dx) / step) * step - s.x;
            dy = Math.round((s.y + dy) / step) * step - s.y;
        }
        let l = s.x, t = s.y, r = s.x + s.w, b = s.y + s.h;
        const h = d.handle || '';
        if (h.indexOf('w') !== -1) l = s.x + dx;
        if (h.indexOf('e') !== -1) r = s.x + s.w + dx;
        if (h.indexOf('n') !== -1) t = s.y + dy;
        if (h.indexOf('s') !== -1) b = s.y + s.h + dy;
        const minSize = 10;
        if (r - l < minSize) {
            if (h.indexOf('w') !== -1) l = r - minSize;
            else r = l + minSize;
        }
        if (b - t < minSize) {
            if (h.indexOf('n') !== -1) t = b - minSize;
            else b = t + minSize;
        }
        g.x = round(l, 3);
        g.y = round(t, 3);
        g.w = round(r - l, 3);
        g.h = round(b - t, 3);
        refreshSubArtboardElement(g);
        d.moved = true;
    }

    function attachDraggedSelectionToSub() {
        const sel = selectedObjects();
        if (!sel.length) return null;
        const target = findSubArtboardForBox(selectionBoundsArt());
        const ag = activeGroup();
        const units = selectedUnits(state.selection);
        const list = [];
        if (ag && !isSubArtboardGroup(ag)) list.push(ag);
        else units.groups.forEach(g => list.push(g));
        let changed = false;
        let anyGroup = false;
        list.forEach(g => {
            if (!g || g.locked || isSubArtboardGroup(g)) return;
            const cur = owningSubOfGroup(g);
            if (target) {
                if (cur && cur.id === target.id) return;
                if (cur) cur.childIds = cur.childIds.filter(id => g.childIds.indexOf(id) === -1);
                state.groups.forEach(x => {
                    if (x === g) return;
                    x.childIds = x.childIds.filter(id => g.childIds.indexOf(id) === -1);
                });
                g.parentId = target.id;
                changed = true;
                anyGroup = true;
            } else if (cur) {
                g.parentId = null;
                changed = true;
                anyGroup = true;
            }
        });
        const loose = sel.filter(o => {
            const pg = groupOfObject(o.id);
            return !pg || isSubArtboardGroup(pg);
        });
        loose.forEach(o => {
            const pg = groupOfObject(o.id);
            if (target) {
                if (pg && pg.id === target.id) return;
                if (pg && isSubArtboardGroup(pg)) pg.childIds = pg.childIds.filter(id => id !== o.id);
                if (target.childIds.indexOf(o.id) === -1) target.childIds.push(o.id);
                changed = true;
            } else if (pg && isSubArtboardGroup(pg)) {
                pg.childIds = pg.childIds.filter(id => id !== o.id);
                changed = true;
            }
        });
        if (!changed) return null;
        if (target) {
            target.collapsed = false;
            collapsedMemory[target.id] = false;
        }
        normalizeGroups();
        if (anyGroup && !loose.length) {
            state.selection = new Set(list.reduce((acc, g) => acc.concat(groupDescendantObjectIds(g)), []));
            state.selectedGroupId = list.length === 1 && groupById(list[0].id) ? list[0].id : null;
            state.enteredSubGroupId = target ? target.id : null;
            state.layerAnchor = state.selectedGroupId ? 'g:' + state.selectedGroupId : null;
        } else {
            state.selection = new Set(sel.map(o => o.id));
            state.selectedGroupId = null;
            state.enteredSubGroupId = target ? target.id : null;
            state.layerAnchor = state.selection.size === 1 ? 'o:' + Array.from(state.selection)[0] : null;
        }
        return target || list[0] || null;
    }

    function makeSubArtboardMoveDrag(sg, ap) {
        const ids = Array.from(groupSelectionSet(sg));
        state.selection = new Set(ids);
        state.selectedGroupId = sg.id;
        state.layerAnchor = 'g:' + sg.id;
        state.artboardSelected = false;
        const elements = {};
        ids.forEach(oid => {
            const el = contentLayer.querySelector('.art-obj[data-id="' + oid + '"]');
            if (el) elements[oid] = el;
        });
        return {
            type: 'move',
            subArtboardId: sg.id,
            startArt: ap,
            startSub: { x: Number(sg.x) || 0, y: Number(sg.y) || 0 },
            startObjects: ids.map(oid => {
                const o = state.objects.find(x => x.id === oid);
                return { id: oid, x: o.x, y: o.y };
            }),
            startBounds: subArtboardBounds(sg),
            snapTargets: buildSnapTargets(state.selection, sg.id),
            elements: elements,
            moved: false
        };
    }

    function startHandleDrag(handle, e, sp, ap) {
        const agHandle = activeGroup();
        if (agHandle && isSubArtboardGroup(agHandle)) {
            if (handle === 'rotate') return;
            beginSubArtboardResize(handle, ap);
            return;
        }
        const sel = selectedObjects();
        if (!sel.length) return;
        if (handle === 'rotate' && sel.length === 1) {
            const o = sel[0];
            const center = { x: o.x + o.w / 2, y: o.y + o.h / 2 };
            const startAngle = Math.atan2(ap.y - center.y, ap.x - center.x) * 180 / Math.PI;
            drag = {
                type: 'rotate',
                id: o.id,
                center: center,
                startAngle: startAngle,
                startRot: o.rotation || 0,
                moved: false
            };
            return;
        }
        if (sel.length === 1) beginSingleResize(handle, sp, ap);
        else if (handle !== 'rotate') beginMultiResize(handle, ap);
    }

    function onPointerDown(e) {
        if (e.button === 2) return;
        const sp = getPoint(e);
        const ap = toArt(sp.x, sp.y);
        state.guides = { x: [], y: [] };
        if (e.button === 1 || spaceDown || state.tool === 'pan') {
            drag = { type: 'pan', startScreen: sp, startPan: { x: state.pan.x, y: state.pan.y } };
            svg.classList.add('dragging');
            e.preventDefault();
            return;
        }
        const nodeEl = e.target.closest ? e.target.closest('.ov-node') : null;
        if (nodeEl && state.nodeEdit) {
            const o = state.objects.find(x => x.id === state.nodeEdit.id);
            const idx = Number(nodeEl.dataset.node);
            if (o && isNodeEditable(o) && isFinite(idx)) {
                state.nodeEdit.index = idx;
                drag = { type: 'node', id: o.id, index: idx, startObject: deepCopy(o), moved: false };
                renderOverlay();
                e.preventDefault();
                return;
            }
        }
        const cropEl = e.target.closest ? e.target.closest('.ov-crop-handle, .ov-crop-edge') : null;
        if (cropEl && state.cropMode) {
            if (beginCropDrag(cropEl.dataset.cropHandle, ap)) {
                e.preventDefault();
                return;
            }
        }
        const lineEndEl = e.target.closest ? e.target.closest('.ov-line-end') : null;
        if (lineEndEl && state.tool !== 'polygon') {
            if (beginLineEndDrag(lineEndEl.dataset.lineEnd, ap)) {
                e.preventDefault();
                return;
            }
        }
        const handleEl = e.target.closest ? e.target.closest('.ov-handle, .ov-rot-handle') : null;
        if (handleEl && state.tool !== 'polygon') {
            if (handleEl.dataset.artboard === '1') beginArtboardResize(handleEl.dataset.handle, sp);
            else startHandleDrag(handleEl.dataset.handle, e, sp, ap);
            e.preventDefault();
            return;
        }
        if (state.tool === 'select') {
            const subHit = e.target.closest ? e.target.closest('[data-subartboard-hit]') : null;
            if (subHit) {
                const sg = groupById(subHit.dataset.subartboardHit);
                if (sg && isSubArtboardGroup(sg)) {
                    if (sg.locked) {
                        toast(T.toastLocked);
                        e.preventDefault();
                        return;
                    }
                    if (inlineEdit) finishInlineEdit(true);
                    state.nodeEdit = null;
                    state.enteredSubGroupId = null;
                    drag = makeSubArtboardMoveDrag(sg, ap);
                    renderOverlay();
                    renderLayers();
                    renderInspector();
                    e.preventDefault();
                    return;
                }
            }
            const objEl = e.target.closest ? e.target.closest('.art-obj') : null;
            if (objEl) {
                const id = objEl.dataset.id;
                const obj = state.objects.find(o => o.id === id);
                if (!obj) return;
                if (isObjectLocked(obj)) {
                    toast(T.toastLocked);
                    e.preventDefault();
                    return;
                }
                const parentGroup = groupOfObject(id);
                const ownerSub = owningSubOfGroup(parentGroup);
                const nestedGroup = parentGroup && !isSubArtboardGroup(parentGroup) ? parentGroup : null;
                const enteredSub = !!(ownerSub && state.enteredSubGroupId === ownerSub.id);
                const selectedGroup = state.selectedGroupId ? groupById(state.selectedGroupId) : null;
                const selectedGroupCovers = !!(selectedGroup && groupDescendantObjectIds(selectedGroup).includes(id));
                let topGroup = nestedGroup;
                let topGuard = 0;
                while (topGroup && topGroup.parentId && topGuard < 16) {
                    const nextParent = groupById(topGroup.parentId);
                    if (!nextParent || isSubArtboardGroup(nextParent)) break;
                    topGroup = nextParent;
                    topGuard += 1;
                }
                const keepIndividual = !state.selectedGroupId && state.selection.size === 1 && state.selection.has(id);
                const keepMultiSelection = !state.selectedGroupId && state.selection.size > 1 && state.selection.has(id);
                const nestedSelected = !!(nestedGroup && (state.selectedGroupId === nestedGroup.id || selectedGroupCovers));
                if (ownerSub && !enteredSub && !e.shiftKey && !nestedSelected && !keepMultiSelection) {
                    if (ownerSub.locked) {
                        toast(T.toastLocked);
                        e.preventDefault();
                        return;
                    }
                    if (inlineEdit) finishInlineEdit(true);
                    state.enteredSubGroupId = null;
                    state.nodeEdit = null;
                    drag = makeSubArtboardMoveDrag(ownerSub, ap);
                    renderOverlay();
                    renderLayers();
                    renderInspector();
                    e.preventDefault();
                    return;
                }
                if (e.shiftKey) {
                    state.enteredSubGroupId = ownerSub ? ownerSub.id : null;
                    if (state.selection.has(id)) state.selection.delete(id);
                    else state.selection.add(id);
                    state.selectedGroupId = null;
                } else if (keepMultiSelection) {
                    state.enteredSubGroupId = ownerSub ? ownerSub.id : null;
                } else if (selectedGroupCovers && selectedGroup) {
                    state.selection = groupSelectionSet(selectedGroup);
                    state.selectedGroupId = selectedGroup.id;
                    state.enteredSubGroupId = ownerSub ? ownerSub.id : null;
                } else if (parentGroup && parentGroup.collapsed) {
                    state.selection = groupSelectionSet(parentGroup);
                    state.selectedGroupId = parentGroup.id;
                    state.enteredSubGroupId = ownerSub ? ownerSub.id : null;
                } else if (topGroup && !keepIndividual) {
                    state.selection = groupSelectionSet(topGroup);
                    state.selectedGroupId = topGroup.id;
                    state.enteredSubGroupId = ownerSub ? ownerSub.id : null;
                } else if (nestedGroup && ownerSub && enteredSub) {
                    state.selection = groupSelectionSet(nestedGroup);
                    state.selectedGroupId = nestedGroup.id;
                    state.enteredSubGroupId = ownerSub.id;
                } else if (nestedGroup && nestedSelected) {
                    state.selection = groupSelectionSet(nestedGroup);
                    state.selectedGroupId = nestedGroup.id;
                    state.enteredSubGroupId = ownerSub ? ownerSub.id : null;
                } else if (state.selectedGroupId) {
                    const sg = groupById(state.selectedGroupId);
                    const inGroup = !!(sg && groupDescendantObjectIds(sg).includes(id));
                    if (!inGroup) {
                        state.selection = new Set([id]);
                        state.selectedGroupId = null;
                        state.enteredSubGroupId = ownerSub && enteredSub ? ownerSub.id : null;
                    }
                } else if (!state.selection.has(id)) {
                    state.selection = new Set([id]);
                    if (parentGroup && isSubArtboardGroup(parentGroup)) state.enteredSubGroupId = parentGroup.id;
                }
                if (ownerSub) {
                    if (state.selectedGroupId === ownerSub.id) state.enteredSubGroupId = null;
                    else state.enteredSubGroupId = ownerSub.id;
                } else {
                    state.enteredSubGroupId = null;
                }
                state.artboardSelected = false;
                if (e.shiftKey) {
                    if (!state.layerAnchor) state.layerAnchor = 'o:' + id;
                } else if (state.selectedGroupId) {
                    state.layerAnchor = 'g:' + state.selectedGroupId;
                } else if (state.selection.size === 1) {
                    state.layerAnchor = 'o:' + Array.from(state.selection)[0];
                } else {
                    state.layerAnchor = null;
                }
                if (state.nodeEdit && (state.nodeEdit.id !== id || state.selection.size !== 1)) state.nodeEdit = null;
                renderOverlay();
                renderLayers();
                renderInspector();
                if (state.selection.size) {
                    const ids = Array.from(state.selection);
                    const elements = {};
                    ids.forEach(oid => {
                        const el = contentLayer.querySelector('.art-obj[data-id="' + oid + '"]');
                        if (el) elements[oid] = el;
                    });
                    drag = {
                        type: 'move',
                        startArt: ap,
                        startObjects: ids.map(oid => {
                            const o = state.objects.find(x => x.id === oid);
                            return { id: oid, x: o.x, y: o.y };
                        }),
                        startBounds: selectionBoundsArt(),
                        snapTargets: buildSnapTargets(state.selection),
                        elements: elements,
                        moved: false
                    };
                }
            } else {
                const insideArtboard = isPointInArtboard(ap);
                if (inlineEdit) finishInlineEdit(true);
                state.nodeEdit = null;
                state.enteredSubGroupId = null;
                if (!insideArtboard) {
                    state.selection.clear();
                    state.selectedGroupId = null;
                    state.layerAnchor = null;
                    state.artboardSelected = false;
                } else if (!e.shiftKey) {
                    state.selection.clear();
                    state.selectedGroupId = null;
                    state.layerAnchor = null;
                    state.artboardSelected = true;
                }
                drag = {
                    type: 'marquee',
                    startScreen: sp,
                    currentScreen: sp,
                    baseSelection: new Set(state.selection),
                    insideArtboard: insideArtboard,
                    moved: false
                };
                state.marquee = { x1: sp.x, y1: sp.y, x2: sp.x, y2: sp.y };
                renderOverlay();
                renderLayers();
                renderInspector();
            }
            e.preventDefault();
            return;
        }
        if (state.tool === 'polygon') {
            const p = snapPoint(ap);
            if (state.polygonMode === 'regular') {
                const sides = polygonSideCount();
                drag = { type: 'drawRegularPolygon', center: p, currentArt: p, sides: sides };
                state.draft = { type: 'regularPolygon', center: p, current: p, sides: sides };
                renderOverlay();
                e.preventDefault();
                return;
            }
            const d = state.draft && state.draft.type === 'polygon' ? state.draft : null;
            if (!d) {
                state.draft = { type: 'polygon', points: [p], current: p };
            } else {
                const pScreen = toScreen(p);
                const firstScreen = toScreen(d.points[0]);
                if (Math.hypot(pScreen.x - firstScreen.x, pScreen.y - firstScreen.y) <= 10) {
                    if (d.points.length >= 3) {
                        finishPolygonDraft();
                        e.preventDefault();
                        return;
                    }
                } else {
                    const lastScreen = toScreen(d.points[d.points.length - 1]);
                    if (Math.hypot(pScreen.x - lastScreen.x, pScreen.y - lastScreen.y) > 3) d.points.push(p);
                    d.current = p;
                    state.draft = d;
                }
            }
            renderOverlay();
            e.preventDefault();
            return;
        }
        if (state.tool === 'text') {
            addTextAt(ap.x, ap.y);
            e.preventDefault();
            return;
        }
        if (state.tool === 'path') {
            drag = { type: 'drawPath', points: [ap], currentArt: ap };
            state.draft = { type: 'path', points: [ap] };
            renderOverlay();
            e.preventDefault();
            return;
        }
        if (state.tool === 'rect' || state.tool === 'ellipse' || state.tool === 'line') {
            const start = snapPoint(ap);
            drag = { type: 'drawShape', tool: state.tool, startArt: start, currentArt: start };
            state.draft = { type: state.tool, start: start, current: start };
            renderOverlay();
            e.preventDefault();
        }
    }

    function resizeSingleObject(o, d, ap, e) {
        const s = d.startObject;
        const rot = s.rotation || 0;
        const rad = rot * Math.PI / 180;
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);
        const cx = s.x + s.w / 2;
        const cy = s.y + s.h / 2;
        const artToLocal = p => {
            const dx = p.x - cx;
            const dy = p.y - cy;
            return {
                x: dx * cos + dy * sin + s.w / 2,
                y: -dx * sin + dy * cos + s.h / 2
            };
        };
        const startL = artToLocal(d.startArt);
        const curL = artToLocal(ap);
        const dl = curL.x - startL.x;
        const dt = curL.y - startL.y;
        let l = 0, t = 0, r = s.w, b = s.h;
        const handle = d.handle;
        if (handle.indexOf('w') !== -1) l = dl;
        if (handle.indexOf('e') !== -1) r = s.w + dl;
        if (handle.indexOf('n') !== -1) t = dt;
        if (handle.indexOf('s') !== -1) b = s.h + dt;
        const minSize = 4;
        if (r - l < minSize) {
            if (handle.indexOf('w') !== -1) l = r - minSize;
            else r = l + minSize;
        }
        if (b - t < minSize) {
            if (handle.indexOf('n') !== -1) t = b - minSize;
            else b = t + minSize;
        }
        if (handle.length === 2) {
            const ratio = s.w / Math.max(1, s.h);
            let nw = r - l;
            let nh = b - t;
            if (nw / Math.max(1, nh) > ratio) nh = nw / ratio;
            else nw = nh * ratio;
            if (handle.indexOf('w') !== -1) l = r - nw;
            else r = l + nw;
            if (handle.indexOf('n') !== -1) t = b - nh;
            else b = t + nh;
        }
        const nw = r - l;
        const nh = b - t;
        let ax, ay;
        if (handle === 'n' || handle === 's') {
            ax = s.w / 2;
            ay = handle === 'n' ? s.h : 0;
        } else if (handle === 'e' || handle === 'w') {
            ax = handle === 'w' ? s.w : 0;
            ay = s.h / 2;
        } else {
            ax = handle.indexOf('w') !== -1 ? s.w : 0;
            ay = handle.indexOf('n') !== -1 ? s.h : 0;
        }
        const anchorArt = {
            x: cx + (ax - s.w / 2) * cos - (ay - s.h / 2) * sin,
            y: cy + (ax - s.w / 2) * sin + (ay - s.h / 2) * cos
        };
        let nax, nay;
        if (handle === 'n' || handle === 's') {
            nax = nw / 2;
            nay = handle === 'n' ? nh : 0;
        } else if (handle === 'e' || handle === 'w') {
            nax = handle === 'w' ? nw : 0;
            nay = nh / 2;
        } else {
            nax = handle.indexOf('w') !== -1 ? nw : 0;
            nay = handle.indexOf('n') !== -1 ? nh : 0;
        }
        const dxL = nax - nw / 2;
        const dyL = nay - nh / 2;
        const ncx = anchorArt.x - (dxL * cos - dyL * sin);
        const ncy = anchorArt.y - (dxL * sin + dyL * cos);
        o.x = ncx - nw / 2;
        o.y = ncy - nh / 2;
        o.w = nw;
        o.h = nh;
        if (o.type === 'text') o.boxAuto = false;
    }

    function resizeMultiObjects(d, ap, e) {
        const handle = d.handle;
        const b = d.bbox;
        const dx = ap.x - d.startArt.x;
        const dy = ap.y - d.startArt.y;
        let l = b.x, t = b.y, r = b.x + b.w, bt = b.y + b.h;
        if (handle.indexOf('w') !== -1) l = b.x + dx;
        if (handle.indexOf('e') !== -1) r = b.x + b.w + dx;
        if (handle.indexOf('n') !== -1) t = b.y + dy;
        if (handle.indexOf('s') !== -1) bt = b.y + b.h + dy;
        if (r - l < 6) {
            if (handle.indexOf('w') !== -1) l = r - 6;
            else r = l + 6;
        }
        if (bt - t < 6) {
            if (handle.indexOf('n') !== -1) t = bt - 6;
            else bt = t + 6;
        }
        if (handle.length === 2) {
            const ratio = b.w / Math.max(1, b.h);
            let nw = r - l;
            let nh = bt - t;
            if (nw / Math.max(1, nh) > ratio) nh = nw / ratio;
            else nw = nh * ratio;
            if (handle.indexOf('w') !== -1) l = r - nw;
            else r = l + nw;
            if (handle.indexOf('n') !== -1) t = bt - nh;
            else bt = t + nh;
        }
        const sx = b.w > 0 ? (r - l) / b.w : 1;
        const sy = b.h > 0 ? (bt - t) / b.h : 1;
        d.startObjects.forEach(s => {
            const o = state.objects.find(x => x.id === s.id);
            if (!o) return;
            o.x = l + (s.x - b.x) * sx;
            o.y = t + (s.y - b.y) * sy;
            o.w = Math.max(1, s.w * sx);
            o.h = Math.max(1, s.h * sy);
            if (o.type === 'text') o.boxAuto = false;
        });
    }

    function polygonSideCount() {
        const n = Math.round(Number(state.polygonSides));
        return isFinite(n) ? clamp(n, 3, 60) : 5;
    }

    function regularPolygonVertices(center, edge, sides) {
        const n = Math.max(3, Math.round(Number(sides) || 5));
        const dx = edge.x - center.x;
        const dy = edge.y - center.y;
        let r = Math.hypot(dx, dy);
        let a0 = Math.atan2(dy, dx);
        if (!isFinite(r) || r < 0.0001) {
            r = 60;
            a0 = -Math.PI / 2;
        }
        const pts = [];
        for (let i = 0; i < n; i += 1) {
            const a = a0 + i * Math.PI * 2 / n;
            pts.push({ x: center.x + r * Math.cos(a), y: center.y + r * Math.sin(a) });
        }
        return pts;
    }

    function addPolygonFromPoints(pts) {
        const clean = (pts || []).filter(p => p && isFinite(p.x) && isFinite(p.y));
        if (clean.length < 3) return null;
        let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
        clean.forEach(p => {
            minX = Math.min(minX, p.x);
            minY = Math.min(minY, p.y);
            maxX = Math.max(maxX, p.x);
            maxY = Math.max(maxY, p.y);
        });
        const w = maxX - minX;
        const h = maxY - minY;
        if (w < 2 || h < 2) return null;
        const norm = clean.map(p => ({ x: round((p.x - minX) / w, 5), y: round((p.y - minY) / h, 5) }));
        const o = createObject('polygon', { x: round(minX, 3), y: round(minY, 3), w: round(w, 3), h: round(h, 3), points: norm });
        state.objects.push(o);
        const attached = attachNewObjectToSubArtboard(o);
        selectCreatedObject(o, attached);
        state.draft = null;
        setTool('select');
        commit();
        renderAll();
        return o;
    }

    function finishRegularPolygonDraft(d) {
        if (!d || d.type !== 'drawRegularPolygon') return;
        const center = d.center;
        let edge = d.currentArt || center;
        if (Math.hypot(edge.x - center.x, edge.y - center.y) * state.zoom < 4) {
            edge = { x: center.x, y: center.y - 60 };
        }
        const pts = regularPolygonVertices(center, edge, d.sides || polygonSideCount());
        state.draft = null;
        addPolygonFromPoints(pts);
    }

    function finishPolygonDraft() {
        const d = state.draft;
        if (!d || d.type !== 'polygon') return;
        const pts = (d.points || []).slice();
        if (pts.length < 3) return;
        const first = pts[0];
        const last = pts[pts.length - 1];
        if (Math.hypot(first.x - last.x, first.y - last.y) < 0.0001) pts.pop();
        if (pts.length < 3) return;
        addPolygonFromPoints(pts);
    }

    function finishDraft() {
        const d = drag;
        if (!d) return;
        if (d.type === 'drawShape') {
            const a = d.startArt;
            const c = d.currentArt;
            const x = Math.min(a.x, c.x);
            const y = Math.min(a.y, c.y);
            const w = Math.abs(c.x - a.x);
            const h = Math.abs(c.y - a.y);
            const minArt = Math.max(0.25, 4 / Math.max(0.05, state.zoom));
            if (d.tool === 'line') {
                if (Math.hypot(w, h) < minArt) return;
                const o = createObject('line', {
                    x: x,
                    y: y,
                    w: Math.max(0.5, w),
                    h: Math.max(0.5, h),
                    revX: c.x < a.x,
                    revY: c.y < a.y
                });
                state.objects.push(o);
                attachNewObjectToSubArtboard(o);
                state.selection = new Set([o.id]);
            } else {
                if (w < minArt || h < minArt) return;
                const o = createObject(d.tool, { x: x, y: y, w: w, h: h });
                state.objects.push(o);
                attachNewObjectToSubArtboard(o);
                state.selection = new Set([o.id]);
            }
            setTool('select');
            commit();
            renderAll();
        } else if (d.type === 'drawPath') {
            const pts = d.points || [];
            if (pts.length >= 2) {
                let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
                pts.forEach(p => {
                    minX = Math.min(minX, p.x);
                    minY = Math.min(minY, p.y);
                    maxX = Math.max(maxX, p.x);
                    maxY = Math.max(maxY, p.y);
                });
                const w = Math.max(1, maxX - minX);
                const h = Math.max(1, maxY - minY);
                const norm = pts.map(p => ({ x: (p.x - minX) / w, y: (p.y - minY) / h }));
                const o = createObject('path', { x: minX, y: minY, w: w, h: h, points: norm });
                state.objects.push(o);
                attachNewObjectToSubArtboard(o);
                state.selection = new Set([o.id]);
                setTool('select');
                commit();
                renderAll();
            }
        }
    }

    function onPointerMove(e) {
        if (!drag) {
            if (state.draft && state.draft.type === 'polygon') {
                const sp = getPoint(e);
                const ap = toArt(sp.x, sp.y);
                state.draft.current = state.snap ? snapPoint(ap) : ap;
                renderOverlay();
            }
            return;
        }
        const sp = getPoint(e);
        const ap = toArt(sp.x, sp.y);
        if (drag.type === 'drawRegularPolygon') {
            drag.currentArt = snapPoint(ap);
            state.draft = { type: 'regularPolygon', center: drag.center, current: drag.currentArt, sides: drag.sides };
            renderOverlay();
            return;
        }
        if (drag.type === 'pan') {
            state.pan.x = drag.startPan.x + (sp.x - drag.startScreen.x);
            state.pan.y = drag.startPan.y + (sp.y - drag.startScreen.y);
            applySceneTransform();
            renderOverlay();
            return;
        }
        if (drag.type === 'artboardResize') {
            resizeArtboard(drag, sp);
            return;
        }
        if (drag.type === 'subArtboardResize') {
            resizeSubArtboard(drag, ap);
            renderOverlay();
            return;
        }
        if (drag.type === 'node') {
            const o = state.objects.find(x => x.id === drag.id);
            if (!o || !isNodeEditable(o) || !o.points || !o.points[drag.index]) return;
            const s = drag.startObject;
            const local = artToObjectLocal(s, ap);
            let nx = local.x / Math.max(0.0001, s.w);
            let ny = local.y / Math.max(0.0001, s.h);
            if (e.shiftKey) {
                const pts = s.points || [];
                const nIdx = o.type === 'polygon' ? (drag.index - 1 + pts.length) % pts.length : (drag.index > 0 ? drag.index - 1 : drag.index + 1);
                const nb = pts[nIdx];
                if (nb) {
                    const bx = nb.x * s.w;
                    const by = nb.y * s.h;
                    const vx = local.x - bx;
                    const vy = local.y - by;
                    const len = Math.hypot(vx, vy);
                    const ang = Math.round(Math.atan2(vy, vx) / (Math.PI / 4)) * (Math.PI / 4);
                    nx = (bx + Math.cos(ang) * len) / Math.max(0.0001, s.w);
                    ny = (by + Math.sin(ang) * len) / Math.max(0.0001, s.h);
                }
            }
            o.points[drag.index] = { x: round(clamp(nx, -5, 6), 5), y: round(clamp(ny, -5, 6), 5) };
            drag.moved = true;
            refreshObjectElement(o);
            renderOverlay();
            return;
        }
        if (drag.type === 'move') {
            let dx = ap.x - drag.startArt.x;
            let dy = ap.y - drag.startArt.y;
            if (!drag.moved && Math.hypot(dx, dy) * state.zoom < 2) return;
            let axisLock = '';
            if (e.shiftKey) {
                if (Math.abs(dx) > Math.abs(dy)) {
                    dy = 0;
                    axisLock = 'y';
                } else {
                    dx = 0;
                    axisLock = 'x';
                }
            }
            if (drag.startBounds && drag.snapTargets) {
                const snapped = snapMoveDelta(drag.startBounds, dx, dy, drag.snapTargets, axisLock);
                dx = snapped.dx;
                dy = snapped.dy;
                state.guides = snapped.guides;
            } else {
                state.guides = { x: [], y: [] };
            }
            if (Math.abs(dx) > 0.0001 || Math.abs(dy) > 0.0001) drag.moved = true;
            if (drag.subArtboardId) {
                const sg = groupById(drag.subArtboardId);
                if (sg && isSubArtboardGroup(sg)) {
                    sg.x = drag.startSub.x + dx;
                    sg.y = drag.startSub.y + dy;
                    const el = contentLayer.querySelector('.art-subartboard[data-subartboard-id="' + sg.id + '"]');
                    if (el) el.setAttribute('transform', subArtboardTransformAttr(sg));
                }
            }
            drag.startObjects.forEach(s => {
                const o = state.objects.find(x => x.id === s.id);
                if (!o) return;
                o.x = s.x + dx;
                o.y = s.y + dy;
                const el = drag.elements && drag.elements[s.id];
                if (el) el.setAttribute('transform', transformAttr(o));
            });
            renderOverlay();
            return;
        }
        if (drag.type === 'resize') {
            const o = state.objects.find(x => x.id === drag.startObject.id);
            if (!o) return;
            resizeSingleObject(o, drag, ap, e);
            drag.moved = true;
            refreshObjectElement(o);
            renderOverlay();
            return;
        }
        if (drag.type === 'lineEnd') {
            const o = state.objects.find(x => x.id === drag.id);
            if (!o || o.type !== 'line') return;
            updateLineEndDrag(o, drag, ap);
            drag.moved = true;
            refreshObjectElement(o);
            renderOverlay();
            return;
        }
        if (drag.type === 'crop') {
            const o = state.objects.find(x => x.id === drag.id);
            if (!o || o.type !== 'image') return;
            updateCropDrag(o, drag, ap);
            drag.moved = true;
            refreshObjectElement(o);
            renderOverlay();
            return;
        }
        if (drag.type === 'resizeMulti') {
            resizeMultiObjects(drag, ap, e);
            drag.moved = true;
            drag.startObjects.forEach(s => {
                const o = state.objects.find(x => x.id === s.id);
                if (o) refreshObjectElement(o);
            });
            renderOverlay();
            return;
        }
        if (drag.type === 'rotate') {
            const o = state.objects.find(x => x.id === drag.id);
            if (!o) return;
            const ang = Math.atan2(ap.y - drag.center.y, ap.x - drag.center.x) * 180 / Math.PI;
            let rot = drag.startRot + (ang - drag.startAngle);
            if (e.shiftKey) rot = Math.round(rot / 15) * 15;
            o.rotation = round(rot, 2);
            const el = contentLayer.querySelector('.art-obj[data-id="' + o.id + '"]');
            if (el) el.setAttribute('transform', transformAttr(o));
            drag.moved = true;
            renderOverlay();
            return;
        }
        if (drag.type === 'marquee') {
            drag.currentScreen = sp;
            drag.moved = Math.hypot(sp.x - drag.startScreen.x, sp.y - drag.startScreen.y) > 2;
            state.marquee = { x1: drag.startScreen.x, y1: drag.startScreen.y, x2: sp.x, y2: sp.y };
            renderOverlay();
            return;
        }
        if (drag.type === 'drawShape') {
            drag.currentArt = snapPoint(ap);
            state.draft = { type: drag.tool, start: drag.startArt, current: drag.currentArt };
            renderOverlay();
            return;
        }
        if (drag.type === 'drawPath') {
            const last = drag.points[drag.points.length - 1];
            if (Math.hypot(ap.x - last.x, ap.y - last.y) > 2 / state.zoom) {
                const p = state.snap ? snapPoint(ap) : ap;
                drag.points.push(p);
                state.draft = { type: 'path', points: drag.points };
                renderOverlay();
            }
        }
    }

    function onPointerUp(e) {
        if (!drag) return;
        const d = drag;
        const sp = getPoint(e);
        if (d.type === 'pan') {
            drag = null;
            svg.classList.remove('dragging');
            applySceneTransform();
            renderOverlay();
            return;
        }
        if (d.type === 'node') {
            drag = null;
            if (d.moved) {
                const o = state.objects.find(x => x.id === d.id);
                normalizePathBounds(o);
                commit();
                renderAll();
            } else {
                renderOverlay();
            }
            return;
        }
        if (d.type === 'move') {
            drag = null;
            state.guides = { x: [], y: [] };
            if (d.moved) {
                if (!d.subArtboardId) attachDraggedSelectionToSub();
                commit();
                renderAll();
            } else {
                renderOverlay();
            }
            return;
        }
        if (d.type === 'artboardResize') {
            drag = null;
            if (d.moved) {
                commit();
                renderAll();
            } else {
                renderOverlay();
            }
            return;
        }
        if (d.type === 'subArtboardResize') {
            drag = null;
            if (d.moved) {
                commit();
                renderAll();
            } else {
                renderOverlay();
            }
            return;
        }
        if (d.type === 'resize' || d.type === 'resizeMulti' || d.type === 'rotate' || d.type === 'lineEnd' || d.type === 'crop') {
            drag = null;
            if (d.moved) {
                commit();
                renderAll();
            } else {
                renderOverlay();
            }
            return;
        }
        if (d.type === 'marquee') {
            const rect = {
                x1: Math.min(d.startScreen.x, sp.x),
                y1: Math.min(d.startScreen.y, sp.y),
                x2: Math.max(d.startScreen.x, sp.x),
                y2: Math.max(d.startScreen.y, sp.y)
            };
            const p1 = toArt(rect.x1, rect.y1);
            const p2 = toArt(rect.x2, rect.y2);
            const artRect = { x: p1.x, y: p1.y, w: p2.x - p1.x, h: p2.y - p1.y };
            const inside = o => {
                const b = objectBBox(o);
                return b.x < artRect.x + artRect.w && b.x + b.w > artRect.x && b.y < artRect.y + artRect.h && b.y + b.h > artRect.y;
            };
            if (d.moved) {
                const next = new Set(d.baseSelection);
                state.objects.forEach(o => {
                    if (isObjectHidden(o) || isObjectLocked(o)) return;
                    if (inside(o)) next.add(o.id);
                });
                state.selection = next;
                if (next.size) state.artboardSelected = false;
                else if (!e.shiftKey) state.artboardSelected = !!d.insideArtboard;
            } else if (!e.shiftKey) {
                state.selection.clear();
                state.selectedGroupId = null;
                state.artboardSelected = !!d.insideArtboard;
            }
            state.marquee = null;
            drag = null;
            renderAll();
            return;
        }
        if (d.type === 'drawShape' || d.type === 'drawPath' || d.type === 'drawRegularPolygon') {
            const finished = drag;
            drag = null;
            finishDraftFrom(finished);
        }
    }

    function finishDraftFrom(d) {
        if (d.type === 'drawRegularPolygon') {
            state.draft = null;
            finishRegularPolygonDraft(d);
            return;
        }
        if (d.type === 'drawShape') {
            const a = d.startArt;
            const c = d.currentArt || a;
            const x = Math.min(a.x, c.x);
            const y = Math.min(a.y, c.y);
            const w = Math.abs(c.x - a.x);
            const h = Math.abs(c.y - a.y);
            state.draft = null;
            if (d.tool === 'line') {
                if (Math.hypot(w, h) < 4) {
                    renderOverlay();
                    return;
                }
                const o = createObject('line', {
                    x: x,
                    y: y,
                    w: Math.max(0.5, w),
                    h: Math.max(0.5, h),
                    revX: c.x < a.x,
                    revY: c.y < a.y
                });
                state.objects.push(o);
                const attached = attachNewObjectToSubArtboard(o);
                selectCreatedObject(o, attached);
            } else {
                if (w < 4 || h < 4) {
                    renderOverlay();
                    return;
                }
                const o = createObject(d.tool, { x: x, y: y, w: w, h: h });
                state.objects.push(o);
                const attached = attachNewObjectToSubArtboard(o);
                selectCreatedObject(o, attached);
            }
            setTool('select');
            commit();
            renderAll();
        } else if (d.type === 'drawPath') {
            const pts = d.points || [];
            state.draft = null;
            if (pts.length >= 2) {
                let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
                pts.forEach(p => {
                    minX = Math.min(minX, p.x);
                    minY = Math.min(minY, p.y);
                    maxX = Math.max(maxX, p.x);
                    maxY = Math.max(maxY, p.y);
                });
                const w = Math.max(1, maxX - minX);
                const h = Math.max(1, maxY - minY);
                const norm = pts.map(p => ({ x: (p.x - minX) / w, y: (p.y - minY) / h }));
                const o = createObject('path', { x: minX, y: minY, w: w, h: h, points: norm });
                state.objects.push(o);
                const attached = attachNewObjectToSubArtboard(o);
                selectCreatedObject(o, attached);
                setTool('select');
                commit();
                renderAll();
            } else {
                renderOverlay();
            }
        }
    }

    function onKeyDown(e) {
        if (donateModal && !donateModal.hidden) {
            if (e.key === 'Escape') {
                e.preventDefault();
                closeDonateModal();
            }
            return;
        }
        if (usageModal && !usageModal.hidden) {
            if (e.key === 'Escape') {
                e.preventDefault();
                closeUsageModal();
            }
            return;
        }
        if (helpModal && !helpModal.hidden) {
            if (e.key === 'Escape') {
                e.preventDefault();
                closeHelpModal();
            }
            return;
        }
        if (svgCodeModal && !svgCodeModal.hidden) {
            if (e.key === 'Escape') {
                e.preventDefault();
                closeSvgCodeModal();
            }
            return;
        }
        const tag = (e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '');
        const editing = tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable);
        if (editing) return;
        const mod = e.ctrlKey || e.metaKey;
        if (e.code === 'Space') {
            if (!spaceDown) {
                spaceDown = true;
                svg.classList.add('space-pan');
            }
            e.preventDefault();
            return;
        }
        if (mod) {
            const key = e.key.toLowerCase();
            if (key === 'z') {
                e.preventDefault();
                if (e.shiftKey) redo();
                else undo();
                return;
            }
            if (key === 'y') {
                e.preventDefault();
                redo();
                return;
            }
            if (key === 'd') {
                e.preventDefault();
                duplicateSelection();
                return;
            }
            if (key === 'g') {
                e.preventDefault();
                if (e.shiftKey) ungroupSelection();
                else groupSelection();
                return;
            }
            if (key === 'a') {
                e.preventDefault();
                state.selectedGroupId = null;
                state.selection = new Set(state.objects.filter(o => !isObjectHidden(o) && !isObjectLocked(o)).map(o => o.id));
                renderAll();
                return;
            }
            if (key === 's') {
                e.preventDefault();
                saveSvg();
                return;
            }
            if (key === 'c') {
                copySelectionToClipboard();
                return;
            }
            if (key === 'x') {
                cutSelectionToClipboard();
                return;
            }
            if (key === 'v') {
                if (!clipboard.length) return;
                e.preventDefault();
                pasteClipboardAt(null);
                return;
            }
        }
        if (state.draft && state.draft.type === 'polygon') {
            if (e.key === 'Enter') {
                e.preventDefault();
                finishPolygonDraft();
                return;
            }
            if (e.key === 'Backspace') {
                e.preventDefault();
                if (state.draft.points.length > 1) {
                    state.draft.points.pop();
                    state.draft.current = state.draft.points[state.draft.points.length - 1];
                } else {
                    state.draft = null;
                }
                renderOverlay();
                return;
            }
        }
        if (e.key === 'Delete' || e.key === 'Backspace') {
            if (state.nodeEdit) {
                e.preventDefault();
                removeSelectedNode();
                return;
            }
            if (state.selection.size) {
                e.preventDefault();
                deleteSelection();
            }
            return;
        }
        if (e.key === 'Escape') {
            hideContextMenu();
            if (state.nodeEdit) {
                state.nodeEdit = null;
                renderAll();
                return;
            }
            state.draft = null;
            state.marquee = null;
            state.guides = { x: [], y: [] };
            state.selection.clear();
            state.selectedGroupId = null;
            state.layerAnchor = null;
            state.artboardSelected = false;
            drag = null;
            setTool('select');
            renderAll();
            return;
        }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
            const dirX = e.key === 'ArrowLeft' ? -1 : (e.key === 'ArrowRight' ? 1 : 0);
            const dirY = e.key === 'ArrowUp' ? -1 : (e.key === 'ArrowDown' ? 1 : 0);
            const uiStep = e.shiftKey ? 10 : 1;
            if (state.nodeEdit) {
                const o = state.objects.find(x => x.id === state.nodeEdit.id);
                if (o && o.points && state.nodeEdit.index >= 0 && o.points[state.nodeEdit.index]) {
                    e.preventDefault();
                    const step = uiStep / Math.max(1e-9, docUiScale());
                    const p = o.points[state.nodeEdit.index];
                    p.x = round(p.x + dirX * step / Math.max(0.0001, o.w), 5);
                    p.y = round(p.y + dirY * step / Math.max(0.0001, o.h), 5);
                    normalizePathBounds(o);
                    commit();
                    renderAll();
                }
                return;
            }
            if (!state.selection.size) return;
            e.preventDefault();
            selectedObjects().filter(o => !isObjectLocked(o)).forEach(o => {
                o.x += dirX * uiStep;
                o.y += dirY * uiStep;
            });
            commit();
            renderAll();
            return;
        }
        const shortcuts = { v: 'select', h: 'pan', r: 'rect', e: 'ellipse', l: 'line', g: 'polygon', p: 'path', t: 'text' };
        const key = e.key.toLowerCase();
        if (shortcuts[key]) {
            setTool(shortcuts[key]);
        }
    }

    function onKeyUp(e) {
        if (e.code === 'Space') {
            spaceDown = false;
            svg.classList.remove('space-pan');
        }
    }

    function setupEvents() {
        svg.addEventListener('pointerdown', onPointerDown);
        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('keyup', onKeyUp);

        if (polygonModeSel) {
            polygonModeSel.addEventListener('change', () => {
                state.polygonMode = polygonModeSel.value === 'manual' ? 'manual' : 'regular';
                state.draft = null;
                drag = null;
                renderOverlay();
                renderInspector();
            });
        }
        if (polygonSidesInput) {
            polygonSidesInput.addEventListener('input', () => {
                const raw = parseInt(polygonSidesInput.value, 10);
                if (isFinite(raw) && raw >= 3) {
                    state.polygonSides = clamp(raw, 3, 60);
                    if (state.draft && state.draft.type === 'regularPolygon') {
                        state.draft.sides = state.polygonSides;
                        renderOverlay();
                    }
                }
            });
            polygonSidesInput.addEventListener('change', () => {
                const raw = parseInt(polygonSidesInput.value, 10);
                state.polygonSides = isFinite(raw) ? clamp(raw, 3, 60) : 5;
                polygonSidesInput.value = String(state.polygonSides);
                if (state.draft && state.draft.type === 'regularPolygon') {
                    state.draft.sides = state.polygonSides;
                    renderOverlay();
                }
            });
        }

        svg.addEventListener('wheel', e => {
            e.preventDefault();
            const sp = getPoint(e);
            const factor = Math.exp(-e.deltaY * 0.0014);
            setZoom(state.zoom * factor, sp);
        }, { passive: false });

        svg.addEventListener('dblclick', e => {
            if (state.draft && state.draft.type === 'polygon') {
                if (state.draft.points && state.draft.points.length >= 3) {
                    e.preventDefault();
                    finishPolygonDraft();
                }
                return;
            }
            if (state.nodeEdit) {
                const no = state.objects.find(x => x.id === state.nodeEdit.id);
                if (no && isNodeEditable(no)) {
                    const nodeHit = e.target.closest ? e.target.closest('.ov-node') : null;
                    if (!nodeHit) {
                        const sp = getPoint(e);
                        const ap = toArt(sp.x, sp.y);
                        if (addNodeAtPoint(no, ap)) {
                            e.preventDefault();
                            return;
                        }
                        state.nodeEdit = null;
                        state.selection.clear();
                        state.artboardSelected = isPointInArtboard(ap);
                        renderAll();
                        e.preventDefault();
                        return;
                    }
                }
                return;
            }
            const objEl = e.target.closest ? e.target.closest('.art-obj') : null;
            if (!objEl) return;
            const o = state.objects.find(x => x.id === objEl.dataset.id);
            if (!o || isObjectLocked(o)) return;
            const parentGroup = groupOfObject(o.id);
            const ownerSub = owningSubOfGroup(parentGroup);
            if (parentGroup && !isSubArtboardGroup(parentGroup) && ownerSub) {
                if (state.selectedGroupId === parentGroup.id) {
                    e.preventDefault();
                    state.selection = new Set([o.id]);
                    state.selectedGroupId = null;
                    state.enteredSubGroupId = ownerSub.id;
                    state.tool = 'select';
                    state.draft = null;
                    state.marquee = null;
                    state.layerAnchor = 'o:' + o.id;
                    renderAll();
                    return;
                }
                if (state.enteredSubGroupId === ownerSub.id || state.selectedGroupId === ownerSub.id) {
                    e.preventDefault();
                    state.selection = groupSelectionSet(parentGroup);
                    state.selectedGroupId = parentGroup.id;
                    state.enteredSubGroupId = ownerSub.id;
                    state.tool = 'select';
                    state.draft = null;
                    state.marquee = null;
                    state.layerAnchor = 'g:' + parentGroup.id;
                    renderAll();
                    return;
                }
            }
            let enteredGroup = false;
            if (parentGroup && parentGroup.collapsed) {
                parentGroup.collapsed = false;
                collapsedMemory[parentGroup.id] = false;
                enteredGroup = true;
            }
            if (parentGroup && (enteredGroup || state.selectedGroupId === parentGroup.id || state.selection.size > 1)) {
                e.preventDefault();
                state.selection = new Set([o.id]);
                state.selectedGroupId = null;
                state.enteredSubGroupId = isSubArtboardGroup(parentGroup) ? parentGroup.id : null;
                state.tool = 'select';
                state.draft = null;
                state.marquee = null;
                renderAll();
                return;
            }
            if (o.type === 'text') {
                e.preventDefault();
                beginNativeInlineEdit(o);
                return;
            }
            if (o.type === 'path' || o.type === 'polygon') {
                e.preventDefault();
                beginNodeEdit(o);
                return;
            }
            if (o.type === 'raw' && rawHasText(o)) {
                const textEl = closestTextElement(e.target, objEl);
                if (!textEl) return;
                e.preventDefault();
                beginRawInlineEdit(o, textEl);
            }
        });

        svg.addEventListener('contextmenu', e => {
            if (state.tool === 'polygon' && state.draft && state.draft.type === 'polygon') {
                e.preventDefault();
                if (state.draft.points && state.draft.points.length >= 3) finishPolygonDraft();
                return;
            }
            e.preventDefault();
            hideContextMenu();
            const spCtx = getPoint(e);
            const apCtx = toArt(spCtx.x, spCtx.y);
            const subHitCtx = e.target.closest ? e.target.closest('[data-subartboard-hit]') : null;
            if (subHitCtx) {
                const sgCtx = groupById(subHitCtx.dataset.subartboardHit);
                if (sgCtx && isSubArtboardGroup(sgCtx)) {
                    if (inlineEdit) finishInlineEdit(true);
                    state.selection = groupSelectionSet(sgCtx);
                    state.selectedGroupId = sgCtx.id;
                    state.enteredSubGroupId = null;
                    state.layerAnchor = 'g:' + sgCtx.id;
                    state.artboardSelected = false;
                    state.tool = 'select';
                    state.draft = null;
                    state.marquee = null;
                    state.nodeEdit = null;
                    renderAll();
                    contextPoint = apCtx;
                    showContextMenu(e.clientX, e.clientY, true);
                    return;
                }
            }
            const objEl = e.target.closest ? e.target.closest('.art-obj') : null;
            if (objEl) {
                const o = state.objects.find(x => x.id === objEl.dataset.id);
                if (!o) return;
                const parentGroup = groupOfObject(o.id);
                const ownerCtxSub = owningSubOfGroup(parentGroup);
                if (state.selection.size > 1 && !state.selectedGroupId && state.selection.has(o.id)) {
                    if (inlineEdit) finishInlineEdit(true);
                    state.enteredSubGroupId = ownerCtxSub ? ownerCtxSub.id : null;
                    state.tool = 'select';
                    state.draft = null;
                    state.marquee = null;
                    state.nodeEdit = null;
                    contextRawText = null;
                    renderAll();
                    contextPoint = apCtx;
                    showContextMenu(e.clientX, e.clientY, true);
                    return;
                }
                const nestedCtx = parentGroup && !isSubArtboardGroup(parentGroup) ? parentGroup : null;
                const nestedCtxSelected = !!(nestedCtx && state.selectedGroupId === nestedCtx.id);
                if (ownerCtxSub && state.enteredSubGroupId !== ownerCtxSub.id && !nestedCtxSelected) {
                    if (ownerCtxSub.locked) {
                        toast(T.toastLocked);
                        return;
                    }
                    if (inlineEdit) finishInlineEdit(true);
                    state.selection = groupSelectionSet(ownerCtxSub);
                    state.selectedGroupId = ownerCtxSub.id;
                    state.enteredSubGroupId = null;
                    state.layerAnchor = 'g:' + ownerCtxSub.id;
                    state.artboardSelected = false;
                    state.tool = 'select';
                    state.draft = null;
                    state.marquee = null;
                    state.nodeEdit = null;
                    renderAll();
                    contextPoint = apCtx;
                    showContextMenu(e.clientX, e.clientY, true);
                    return;
                }
                if (parentGroup && parentGroup.collapsed) {
                    state.selection = groupSelectionSet(parentGroup);
                    state.selectedGroupId = parentGroup.id;
                } else if (state.selectedGroupId) {
                    const sgCtx = groupById(state.selectedGroupId);
                    const inCtxGroup = !!(sgCtx && groupDescendantObjectIds(sgCtx).includes(o.id));
                    if (!inCtxGroup) {
                        state.selection = new Set([o.id]);
                        state.selectedGroupId = null;
                    }
                } else if (!state.selection.has(o.id)) {
                    state.selection = new Set([o.id]);
                }
                state.enteredSubGroupId = ownerCtxSub ? ownerCtxSub.id : null;
                state.tool = 'select';
                state.draft = null;
                state.marquee = null;
                let rawTextInfo = null;
                if (o.type === 'raw' && rawHasText(o)) {
                    const textEl = closestTextElement(e.target, objEl);
                    if (textEl) {
                        const textList = Array.from(objEl.querySelectorAll('text'));
                        const idx = textList.indexOf(textEl);
                        if (idx >= 0) rawTextInfo = { id: o.id, index: idx, value: textEl.textContent || '' };
                    }
                }
                contextRawText = rawTextInfo;
                renderAll();
                const sp = getPoint(e);
                contextPoint = toArt(sp.x, sp.y);
                showContextMenu(e.clientX, e.clientY, true);
                return;
            }
            const sp = getPoint(e);
            const ap = toArt(sp.x, sp.y);
            if (inlineEdit) finishInlineEdit(true);
            state.selection.clear();
            state.selectedGroupId = null;
            state.enteredSubGroupId = null;
            state.layerAnchor = null;
            state.artboardSelected = isPointInArtboard(ap);
            state.tool = 'select';
            state.draft = null;
            state.marquee = null;
            renderAll();
            contextPoint = ap;
            showContextMenu(e.clientX, e.clientY, false);
        });

        if (contextMenu) {
            contextMenu.addEventListener('click', e => {
                const subBtn = e.target.closest ? e.target.closest('button[data-cm-sub]') : null;
                if (subBtn && !subBtn.disabled) {
                    e.preventDefault();
                    e.stopPropagation();
                    const wrap = subBtn.closest('.cm-sub-wrap');
                    const sub = wrap ? wrap.querySelector('.cm-submenu') : null;
                    if (sub && sub.hidden) openContextSubmenu(wrap);
                    return;
                }
                const btn = e.target.closest ? e.target.closest('button[data-cm]') : null;
                if (!btn || btn.disabled) return;
                e.preventDefault();
                e.stopPropagation();
                applyContextAction(btn.dataset.cm);
            });
            contextMenu.addEventListener('pointerover', e => {
                const wrap = e.target.closest ? e.target.closest('.cm-sub-wrap') : null;
                if (wrap) openContextSubmenu(wrap);
            });
            contextMenu.addEventListener('pointerout', e => {
                const wrap = e.target.closest ? e.target.closest('.cm-sub-wrap') : null;
                if (!wrap) return;
                if (e.relatedTarget && wrap.contains(e.relatedTarget)) return;
                clearTimeout(cmSubHideTimer);
                cmSubHideTimer = setTimeout(() => {
                    if (wrap.matches(':hover')) return;
                    const sub = wrap.querySelector('.cm-submenu');
                    if (!sub || sub.hidden) return;
                    sub.hidden = true;
                    const btn = wrap.querySelector('[data-cm-sub]');
                    if (btn) btn.setAttribute('aria-expanded', 'false');
                }, 180);
            });
            contextMenu.addEventListener('contextmenu', e => e.preventDefault());
        }

        document.addEventListener('pointerdown', e => {
            if (contextMenu && !contextMenu.hidden && !contextMenu.contains(e.target)) hideContextMenu();
        }, true);

        if (btnLoadFonts) {
            btnLoadFonts.textContent = T.loadFonts;
            btnLoadFonts.addEventListener('click', e => {
                e.preventDefault();
                loadLocalFonts(true);
            });
        }

        const moreFormatsLink = $('linkMoreFormats');
        if (moreFormatsLink) {
            moreFormatsLink.addEventListener('click', () => {
                try {
                    window.localStorage.setItem('bioartSvgTransfer', JSON.stringify({
                        svg: buildExportSvg(),
                        ts: Date.now()
                    }));
                } catch (err) {
                }
            });
        }
        document.addEventListener('click', e => {
            const actionEl = e.target.closest ? e.target.closest('[data-action]') : null;
            if (actionEl && !actionEl.disabled) {
                e.preventDefault();
                applyAction(actionEl.dataset.action);
                return;
            }
            const alignEl = e.target.closest ? e.target.closest('[data-align]') : null;
            if (alignEl) {
                e.preventDefault();
                alignSelection(alignEl.dataset.align);
                return;
            }
            const distEl = e.target.closest ? e.target.closest('[data-distribute]') : null;
            if (distEl) {
                e.preventDefault();
                distributeSelection(distEl.dataset.distribute);
                return;
            }
            const toolEl = e.target.closest ? e.target.closest('[data-tool]') : null;
            if (toolEl) {
                setTool(toolEl.dataset.tool);
            }
        });

        if (layerList) {
            layerList.addEventListener('pointerdown', e => {
                const handle = e.target.closest ? e.target.closest('.layer-drag') : null;
                if (!handle) return;
                const row = handle.closest('.layer-row');
                if (!row) return;
                const isGroup = row.classList.contains('group-row');
                if (isGroup) {
                    const g = groupById(row.dataset.groupId);
                    if (!g) return;
                    if (g.locked) {
                        toast(T.toastLocked);
                        return;
                    }
                    e.preventDefault();
                    e.stopPropagation();
                    layerDrag = {
                        kind: 'group',
                        id: g.id,
                        key: layerRowKey(row),
                        rowEl: row,
                        startX: e.clientX,
                        startY: e.clientY,
                        active: false,
                        drop: null
                    };
                    return;
                }
                const id = row.dataset.id;
                const o = state.objects.find(x => x.id === id);
                if (!o) return;
                if (isObjectLocked(o)) {
                    toast(T.toastLocked);
                    return;
                }
                e.preventDefault();
                e.stopPropagation();
                layerDrag = {
                    kind: 'object',
                    id: o.id,
                    key: layerRowKey(row),
                    rowEl: row,
                    startX: e.clientX,
                    startY: e.clientY,
                    active: false,
                    drop: null
                };
            });
            document.addEventListener('pointermove', onLayerDragMove);
            document.addEventListener('pointerup', onLayerDragEnd);
            document.addEventListener('pointercancel', onLayerDragEnd);

            layerList.addEventListener('click', e => {
                if (e.target.closest && e.target.closest('.layer-drag')) return;
                const toggleBtn = e.target.closest('[data-toggle-group]');
                if (toggleBtn) {
                    e.stopPropagation();
                    const g = groupById(toggleBtn.dataset.toggleGroup);
                    if (g) {
                        g.collapsed = !g.collapsed;
                        collapsedMemory[g.id] = g.collapsed;
                        renderLayers();
                    }
                    return;
                }
                const lockGroupBtn = e.target.closest('[data-lock-group]');
                if (lockGroupBtn) {
                    e.stopPropagation();
                    const g = groupById(lockGroupBtn.dataset.lockGroup);
                    if (g) {
                        g.locked = !g.locked;
                        if (g.locked) {
                            g.childIds.forEach(id => state.selection.delete(id));
                            groupDescendantObjectIds(g).forEach(id => state.selection.delete(id));
                            if (state.selectedGroupId === g.id) state.selectedGroupId = null;
                            state.layerAnchor = null;
                            state.nodeEdit = null;
                        }
                        commit();
                        renderAll();
                        toast(g.locked ? T.toastLockDone : T.toastUnlocked);
                    }
                    return;
                }
                const lockBtn = e.target.closest('[data-lock]');
                if (lockBtn) {
                    e.stopPropagation();
                    const o = state.objects.find(x => x.id === lockBtn.dataset.lock);
                    if (o) {
                        o.locked = !o.locked;
                        if (o.locked) {
                            state.selection.delete(o.id);
                            if (state.layerAnchor === 'o:' + o.id) state.layerAnchor = null;
                            if (state.nodeEdit && state.nodeEdit.id === o.id) state.nodeEdit = null;
                        }
                        commit();
                        renderAll();
                        toast(o.locked ? T.toastLockDone : T.toastUnlocked);
                    }
                    return;
                }
                const visGroupBtn = e.target.closest('[data-vis-group]');
                if (visGroupBtn) {
                    e.stopPropagation();
                    const g = groupById(visGroupBtn.dataset.visGroup);
                    if (g) {
                        g.hidden = !g.hidden;
                        if (g.hidden) {
                            g.childIds.forEach(id => state.selection.delete(id));
                            groupDescendantObjectIds(g).forEach(id => state.selection.delete(id));
                            if (state.selectedGroupId === g.id) state.selectedGroupId = null;
                        }
                        commit();
                        renderAll();
                    }
                    return;
                }
                const visBtn = e.target.closest('[data-vis]');
                if (visBtn) {
                    e.stopPropagation();
                    const o = state.objects.find(x => x.id === visBtn.dataset.vis);
                    if (o) {
                        o.hidden = !o.hidden;
                        commit();
                        renderAll();
                    }
                    return;
                }
                const groupRow = e.target.closest('.layer-row.group-row');
                if (groupRow) {
                    const g = groupById(groupRow.dataset.groupId);
                    if (!g) return;
                    const key = 'g:' + g.id;
                    if (e.shiftKey && state.layerAnchor && state.layerAnchor !== key && applyLayerRange(key)) {
                        state.tool = 'select';
                        state.draft = null;
                        state.marquee = null;
                        renderAll();
                        return;
                    }
                    if (e.ctrlKey || e.metaKey) {
                        const gids = groupDescendantObjectIds(g);
                        const allIn = gids.length && gids.every(did => state.selection.has(did));
                        if (allIn) gids.forEach(did => state.selection.delete(did));
                        else gids.forEach(did => state.selection.add(did));
                        state.selectedGroupId = null;
                        state.enteredSubGroupId = null;
                        state.layerAnchor = key;
                        state.tool = 'select';
                        state.draft = null;
                        state.marquee = null;
                        renderAll();
                        return;
                    }
                    state.selection = groupSelectionSet(g);
                    state.selectedGroupId = g.id;
                    state.enteredSubGroupId = null;
                    state.layerAnchor = key;
                    state.tool = 'select';
                    state.draft = null;
                    state.marquee = null;
                    renderAll();
                    return;
                }
                const row = e.target.closest('.layer-row');
                if (!row || !row.dataset.id) return;
                const id = row.dataset.id;
                const key = 'o:' + id;
                if (e.shiftKey && state.layerAnchor && state.layerAnchor !== key && applyLayerRange(key)) {
                    state.tool = 'select';
                    state.draft = null;
                    state.marquee = null;
                    renderAll();
                    return;
                }
                if (e.ctrlKey || e.metaKey) {
                    if (state.selection.has(id)) state.selection.delete(id);
                    else state.selection.add(id);
                    if (!state.selection.has(id)) state.layerAnchor = null;
                    else state.layerAnchor = key;
                } else {
                    state.selection = new Set([id]);
                    state.layerAnchor = key;
                }
                state.selectedGroupId = null;
                const pgRow = groupOfObject(id);
                const ownerRow = owningSubOfGroup(pgRow);
                state.enteredSubGroupId = (state.selection.size === 1 && ownerRow) ? ownerRow.id : null;
                state.tool = 'select';
                state.draft = null;
                state.marquee = null;
                renderAll();
            });

            layerList.addEventListener('contextmenu', e => {
                const groupRow = e.target.closest('.layer-row.group-row');
                if (groupRow) {
                    e.preventDefault();
                    hideContextMenu();
                    const g = groupById(groupRow.dataset.groupId);
                    if (!g) return;
                    const gids = groupDescendantObjectIds(g);
                    const keepMulti = state.selection.size > gids.length && gids.length && gids.every(did => state.selection.has(did)) && !state.selectedGroupId;
                    if (!keepMulti) {
                        state.selection = groupSelectionSet(g);
                        state.selectedGroupId = g.id;
                        state.layerAnchor = 'g:' + g.id;
                    }
                    state.enteredSubGroupId = null;
                    state.tool = 'select';
                    state.draft = null;
                    state.marquee = null;
                    contextRawText = null;
                    renderAll();
                    contextPoint = null;
                    showContextMenu(e.clientX, e.clientY, true);
                    return;
                }
                const row = e.target.closest('.layer-row');
                if (!row || !row.dataset.id) return;
                e.preventDefault();
                hideContextMenu();
                const id = row.dataset.id;
                const pgCtx = groupOfObject(id);
                const ownerCtx = owningSubOfGroup(pgCtx);
                if (state.selection.size > 1 && !state.selectedGroupId && state.selection.has(id)) {
                    state.enteredSubGroupId = ownerCtx ? ownerCtx.id : null;
                    state.tool = 'select';
                    state.draft = null;
                    state.marquee = null;
                    contextRawText = null;
                    renderAll();
                    contextPoint = null;
                    showContextMenu(e.clientX, e.clientY, true);
                    return;
                }
                const nestedCtxSelected = !!(pgCtx && !isSubArtboardGroup(pgCtx) && state.selectedGroupId === pgCtx.id);
                if (ownerCtx && state.enteredSubGroupId !== ownerCtx.id && !nestedCtxSelected) {
                    e.preventDefault();
                    hideContextMenu();
                    state.selection = groupSelectionSet(ownerCtx);
                    state.selectedGroupId = ownerCtx.id;
                    state.enteredSubGroupId = null;
                    state.layerAnchor = 'g:' + ownerCtx.id;
                    state.tool = 'select';
                    state.draft = null;
                    state.marquee = null;
                    contextRawText = null;
                    renderAll();
                    contextPoint = null;
                    showContextMenu(e.clientX, e.clientY, true);
                    return;
                }
                if (!state.selection.has(id) || state.selectedGroupId) state.selection = new Set([id]);
                state.selectedGroupId = null;
                state.enteredSubGroupId = ownerCtx ? ownerCtx.id : null;
                state.layerAnchor = 'o:' + id;
                state.tool = 'select';
                state.draft = null;
                state.marquee = null;
                contextRawText = null;
                renderAll();
                contextPoint = null;
                showContextMenu(e.clientX, e.clientY, true);
            });
        }

        if (artboardRow) {
            const chooseArtboard = () => {
                state.selection.clear();
                state.selectedGroupId = null;
                state.enteredSubGroupId = null;
                state.layerAnchor = null;
                state.artboardSelected = true;
                state.draft = null;
                state.marquee = null;
                state.tool = 'select';
                renderAll();
            };
            artboardRow.addEventListener('click', chooseArtboard);
            artboardRow.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    chooseArtboard();
                }
            });
        }

        if (inspector) {
            inspector.addEventListener('click', e => {
                const toggle = e.target.closest ? e.target.closest('[data-font-toggle]') : null;
                if (!toggle) return;
                e.preventDefault();
                toggleFontStyle(toggle.dataset.fontToggle);
            });
            inspector.addEventListener('input', e => {
                if (e.target.matches('input, textarea, select')) applyInspectorField(e.target, false);
            });
            inspector.addEventListener('change', e => {
                if (e.target.matches('input, textarea, select')) applyInspectorField(e.target, true);
            });
        }

        document.querySelectorAll('[data-panel-toggle]').forEach(btn => {
            btn.addEventListener('click', e => {
                e.preventDefault();
                e.stopPropagation();
                const which = btn.dataset.panelToggle;
                const panel = which === 'objects' ? $('objectsPanel') : $('inspector');
                if (!panel) return;
                const collapsed = !panel.classList.contains('collapsed');
                panel.classList.toggle('collapsed', collapsed);
                const suffix = which === 'objects' ? 'Objects' : 'Inspector';
                panel.querySelectorAll('[data-panel-toggle]').forEach(b => {
                    b.setAttribute('aria-expanded', String(!collapsed));
                    b.title = collapsed ? T['expand' + suffix] : T['collapse' + suffix];
                });
            });
        });

        fileSvg.addEventListener('change', () => {
            const file = fileSvg.files && fileSvg.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => importSvgText(String(reader.result || ''), file.name);
            reader.readAsText(file);
        });

        fileImage.addEventListener('change', () => {
            if (fileImage.files && fileImage.files.length) addImageFiles(fileImage.files);
        });

        let dragDepth = 0;
        stageWrap.addEventListener('dragenter', e => {
            e.preventDefault();
            dragDepth += 1;
            stageWrap.classList.add('drag-over');
        });
        stageWrap.addEventListener('dragover', e => {
            e.preventDefault();
            if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
            stageWrap.classList.add('drag-over');
        });
        stageWrap.addEventListener('dragleave', e => {
            dragDepth = Math.max(0, dragDepth - 1);
            if (!dragDepth || !stageWrap.contains(e.relatedTarget)) {
                dragDepth = 0;
                stageWrap.classList.remove('drag-over');
            }
        });
        stageWrap.addEventListener('drop', e => {
            e.preventDefault();
            dragDepth = 0;
            stageWrap.classList.remove('drag-over');
            const files = Array.from((e.dataTransfer && e.dataTransfer.files) || []);
            if (!files.length) return;
            const first = files[0];
            const canvasEmpty = state.objects.length === 0;
            if (canvasEmpty && isSvgFile(first)) {
                const rest = files.slice(1);
                const reader = new FileReader();
                reader.onload = () => {
                    const opened = importSvgText(String(reader.result || ''), first.name);
                    if (opened && rest.length) addImageFiles(rest);
                };
                reader.readAsText(first);
            } else {
                addImageFiles(files);
            }
        });

        if (svgCodeModal) {
            svgCodeModal.addEventListener('click', e => {
                if (e.target.closest('[data-code-close]')) closeSvgCodeModal();
            });
            if (svgCodeText) svgCodeText.addEventListener('input', updateSvgCodeStatus);
            if (btnCopySvgCode) btnCopySvgCode.addEventListener('click', copySvgCodeText);
            if (btnApplySvgCode) btnApplySvgCode.addEventListener('click', applySvgCodeText);
        }
        if (helpModal) {
            helpModal.addEventListener('click', e => {
                if (e.target.closest('[data-help-close]')) closeHelpModal();
            });
        }
        if (usageModal) {
            usageModal.addEventListener('click', e => {
                if (e.target.closest('[data-usage-close]')) closeUsageModal();
            });
        }
        if (donateModal) {
            donateModal.addEventListener('click', e => {
                if (e.target.closest('[data-donate-close]')) {
                    closeDonateModal();
                    return;
                }
                if (e.target.closest('[data-donate-usage]')) {
                    closeDonateModal();
                    openUsageModal();
                }
            });
        }
        let resizeTimer = null;
        window.addEventListener('resize', () => {
            hideContextMenu();
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                syncAppHeight();
                renderCanvas();
            }, 80);
        });
    }

    function syncAppHeight() {
        const app = $('editorApp');
        const header = document.querySelector('.pd-header');
        if (!app) return;
        const headerHeight = header ? header.getBoundingClientRect().height : 0;
        app.style.height = Math.max(540, window.innerHeight - headerHeight) + 'px';
    }

    function init() {
        syncAppHeight();
        updateDocFields();
        setupEvents();
        resetHistory();
        renderAll();
        requestAnimationFrame(() => {
            syncAppHeight();
            fitToScreen();
            renderAll();
        });
        setTimeout(() => {
            syncAppHeight();
            if (state.zoom === 1 && state.pan.x === 0 && state.pan.y === 0) fitToScreen();
        }, 120);
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();