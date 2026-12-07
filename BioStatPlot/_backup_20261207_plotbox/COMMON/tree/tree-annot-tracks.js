(function (global) {
'use strict';
const C = global.TreeCore;
const T = global.TreeTraverse;
const L = global.TreeLayout;
const N = global.TreeDrawNode;
const TT = global.TreeText;
const I = global.TreeI18N;
const SS = global.TreeStyle;
const W = global.TreeCommonWidgets;
const drawText = (p, x, y, t, s, ts, e) => W.drawTextWithBg(TT, p, x, y, t, s, ts, e);

function fontFam() { return C.state.fontFamily || 'Times New Roman'; }

function trackTextStyle(t) {
  const base = Object.assign({}, C.state.textStyles.trackText || {});
  const ts = t.textStyle || {};
  return SS.textStyle(Object.assign({}, base, {
    fontFamily: ts.fontFamily || base.fontFamily || C.state.fontFamily,
    fontSize: ts.fontSize != null ? ts.fontSize : (t.textFontSize || base.fontSize || 10),
    bold: ts.bold != null ? ts.bold : (t.textBold != null ? t.textBold : base.bold),
    italic: ts.italic != null ? ts.italic : (t.textItalic != null ? t.textItalic : base.italic),
    color: ts.color || t.textColor || base.color || '#333333',
    opacity: ts.opacity != null ? ts.opacity : (base.opacity != null ? base.opacity : 1),
    bgShow: ts.bgShow != null ? ts.bgShow : base.bgShow,
    bgColor: ts.bgColor || base.bgColor,
    bgOpacity: ts.bgOpacity != null ? ts.bgOpacity : base.bgOpacity,
    bgBorderColor: ts.bgBorderColor || base.bgBorderColor,
    bgBorderWidth: ts.bgBorderWidth != null ? ts.bgBorderWidth : base.bgBorderWidth,
    align: ts.align || base.align,
    x: ts.x != null ? ts.x : base.x,
    y: ts.y != null ? ts.y : base.y,
    offsetTangent: ts.offsetTangent != null ? ts.offsetTangent : base.offsetTangent,
    offsetRadial: ts.offsetRadial != null ? ts.offsetRadial : base.offsetRadial
  }));
}
function trackBorderStyle(t) {
  const bs = t.borderStyle || {};
  return SS.lineStyle({
    stroke: bs.stroke || t.borderColor || '#ffffff',
    strokeWidth: bs.strokeWidth != null ? bs.strokeWidth : (t.borderWidth || 0),
    opacity: bs.opacity != null ? bs.opacity : 1,
    lineStyle: bs.lineStyle || (t.boxDashed ? 'dashed' : 'solid'),
    dashSize: bs.dashSize != null ? bs.dashSize : 4,
    gapSize: bs.gapSize != null ? bs.gapSize : 3
  });
}
function trackShapeStyle(t) {
  const ss = t.shapeStyle || {};
  return SS.shapeStyle({
    shape: ss.shape || t.shape || 'square',
    size: ss.size != null ? ss.size : (t.binarySize || t.symbolSize || 0),
    fillColor: ss.fillColor || t.fill1 || '#E64B35',
    fillOpacity: ss.fillOpacity != null ? ss.fillOpacity : 1,
    strokeColor: ss.strokeColor || t.outlineColor || '#333333',
    strokeWidth: ss.strokeWidth != null ? ss.strokeWidth : (t.outlineWidth || 0)
  });
}

let customTracks = [];
let trackSeq = 0;
let trackCommon = {
  legendTitleShow: true, legendFontSize: 15, legendBold: false, legendItalic: false,
  legendTitleFontSize: 30, legendTitleBold: true, legendTitleItalic: false,
  trackGap: 50, legendMaxPerRow: 0, legendScale: 1, legendColumns: 0,
  // 环形布局的厚度权重：0 表示固定像素厚度；正数让外圈轨道按半径比例变厚，
  // 负数让外圈变薄，用于抵消半径变化带来的视觉差异。
  radialWidthWeight: 0,
  axisOffset: 0, axisSide: 'bottom', nameSide: 'top', nameSideRing: 'right', axisFontSize: 20,
  axisColor: '#333333', axisLineWidth: 0.8, axisBold: false, axisItalic: false,
  trackNameShow: true, trackNameFontSize: 26, trackNameBold: true,
  trackNameItalic: false, trackNameAngle: -45, trackNameColor: '#3a4a4a',
  autoShapeSize: true,
  extendLineShow: false,
  extendLineStyle: {
    stroke: '#a0b8cc', strokeWidth: 1, opacity: 0.5,
    lineStyle: 'dashed', dashSize: 4, gapSize: 4
  }
};
const TRACK_TYPE_LABEL_KEYS = {
  colorstrip: 'trackTypeColorstrip', binary: 'trackTypeBinary', heatstrip: 'trackTypeHeatstrip',
  bar: 'trackTypeBar', text: 'trackTypeText', multisymbol: 'trackTypeMultisymbol',
  stackedbar: 'trackTypeStackedbar', pie: 'trackTypePie', groupedbar: 'trackTypeGroupedbar',
  multiheatmap: 'trackTypeMultiheatmap', legend: 'trackTypeLegend', connect: 'trackTypeConnect',
  feature: 'trackTypeFeature', gene: 'trackTypeGene', bubble: 'trackTypeBubble',
  msa: 'trackTypeMsa'
};

function trackAxisOnTop() { return trackCommon.axisSide === 'top' || trackCommon.axisSide === 'right'; }
// 轴线与轨道条带之间的距离：矩形布局用 axisOffset 在这 6px 的基础上加/减，
// 环形布局的 axisOffset 另有含义（轴线沿开口方向旋转），不参与这里。
function trackAxisGap() {
  const extra = Number(trackCommon.axisOffset) || 0;
  return Math.max(1, 6 + extra);
}
function trackAxisGapDelta() { return trackAxisGap() - 6; }
function trackAxisY(yTop, yBottom) {
  const gap = trackAxisGap();
  return trackAxisOnTop() ? (yTop - gap) : (yBottom + gap);
}
function trackAxisTickDir() { return trackAxisOnTop() ? -1 : 1; }
function trackAxisTickLen(fs) {
  const v = Number(fs);
  const size = (Number.isFinite(v) && v > 0) ? v : trackAxisFont(null);
  return Math.max(2, Math.round(size * 0.3));
}
function trackAxisFont(track) {
  const common = Number(trackCommon.axisFontSize);
  const base = (Number.isFinite(common) && common > 0) ? common : 20;
  const explicit = track && track.textStyle && Number(track.textStyle.fontSize);
  return Math.max(5, (Number.isFinite(explicit) && explicit > 0) ? explicit : base);
}
// 轴线/刻度的公共外观：颜色、线宽、字重。列名与刻度数字共用同一套字重设置。
function trackAxisColor() {
  const c = trackCommon.axisColor;
  return (typeof c === 'string' && c) ? c : '#333333';
}
function trackAxisWidth() {
  const w = Number(trackCommon.axisLineWidth);
  return (Number.isFinite(w) && w > 0) ? Math.max(0.1, w) : 0.8;
}
function trackAxisBold() { return !!trackCommon.axisBold; }
function trackAxisItalic() { return !!trackCommon.axisItalic; }
function trackAxisStyle(font, size, extra) {
  const o = extra || {};
  return TT.fromParts({
    font, size, bold: !!o.bold || trackAxisBold(), italic: !!o.italic || trackAxisItalic(),
    color: o.color || trackAxisColor()
  });
}
function trackNameColor() {
  const c = trackCommon.trackNameColor;
  return (typeof c === 'string' && c) ? c : '#3a4a4a';
}
// 估算刻度文字宽度：用于沿轴向做自适应对齐（start/end），避免大字号时溢出轴线两端。
function measureAxisText(txt, fs) {
  const s = String(txt == null ? '' : txt);
  try {
    const w = global.PlotCommon && global.PlotCommon.measureText ? global.PlotCommon.measureText(s, fs) : 0;
    if (w > 0) return w;
  } catch (e) { /* fall through */ }
  return s.length * fs * 0.58;
}
function trackAxisLabelY(yAxis, fs) {
  return trackAxisOnTop() ? (yAxis - 4) : (yAxis + fs + 4);
}
function trackTypeLabel(type) { const k = TRACK_TYPE_LABEL_KEYS[type]; return k ? I.t(k) : type; }
function trackTypeLabelEn(type) {
  const k = TRACK_TYPE_LABEL_KEYS[type];
  const d = (I.dict && I.dict.en) ? I.dict.en : null;
  const s = (k && d && d[k] != null) ? d[k] : '';
  return s || (k ? I.t(k) : type);
}
function trackDefaultName(type, column) { return column ? column : trackTypeLabelEn(type); }
// 只涉及一列数据的轨道：新建时名称留空，选定数据列后默认采用该列名。
const SINGLE_COLUMN_TRACKS = new Set(['colorstrip', 'binary', 'heatstrip', 'bar', 'text', 'multisymbol']);
function isSingleColumnTrack(type) { return SINGLE_COLUMN_TRACKS.has(type); }
// 图例标题回退：用户未填时依次取轨道名称、数据列名、轨道类型的英文名称
function effectiveLegendTitle(t) {
  if (!t) return '';
  if (t.legendTitle) return String(t.legendTitle);
  if (t.name) return String(t.name);
  if (t.column) return String(t.column);
  return trackTypeLabelEn(t.type);
}

function newTrackDefaults(type) {
  return {
    id: ++trackSeq, type, name: isSingleColumnTrack(type) ? '' : trackDefaultName(type),
    column: '', columns: [], colorColumn: '', shapeColumn: '',
    collapsed: false, offset: 0, offsetX: 0, width: 0,
    palette: 'tableau10',
    borderColor: '#ffffff', borderWidth: 0,
    borderStyle: null,
    showBorder: true, mergeGroups: false, customColors: {},
    shape: 'square', outlineColor: '#333333', outlineWidth: 1,
    shapeStyle: null,
    binarySize: 0, symbolSize: 0,
    fill0: '#ffffff', fill1: '#E64B35',
    binaryLogic: 'eq', binaryValue: '',
    binaryTrueColor: '#E64B35', binaryFalseColor: '#cccccc',
    binaryShowFalse: false,
    gradient: 'Viridis', gradientMin: null, gradientMax: null,
    gradientReverse: false, gradientStops: null,
    legendTickInterval: null, legendTickDecimals: 2,
    legendTickCount: 3, legendTickBold: true,
    heatShowValues: false, heatValueFontSize: 9, heatValueColor: '#222222',
    heatValueBold: false, heatValueItalic: false,
    heatValueDecimals: 2, heatNormalize: 'none', heatNormDirection: 'col', heatNormStd: 'sample',
    legendBarLength: 0, legendBarWidth: 0,
    barColor: '#4DBBD5', barColorMode: 'uniform', barColorColumn: '',
    barAxisValue: 0,
    _barColorCache: null, _barColorMap: null,
    barOutlineColor: '#333333', barOutlineWidth: 0, barOutlineDashed: false,
    boxColor: '#bbbbbb', boxWidth: 0.5, boxDashed: false, showBox: false,
    barLength: 100, barWidth: 0, showValues: true, showAxisNumbers: true,
    refLines: [], axisMin: null, axisMax: null, axisInterval: null,
    textBold: false, textItalic: false, textFontSize: 10, textAlign: 'left',
    textOrientation: 'horizontal', textAutoWidth: false, textStyle: null,
    fillOpacity: 1, showText: false, textColor: '#333333',
    colorstripTextOffsetX: 0, colorstripTextOffsetY: 0,
    uniformShape: 'square', shapeMap: {}, columnColors: {},
    percentMode: false, pieRadius: 9,
    showColLabels: true, colLabelFontSize: 10, colLabelColor: '#333333',
    colLabelOffset: 6, colLabelOrientation: 'vertical',
    showLegend: true, legendTitle: '', legendOrientation: 'horizontal', legendMode: 'items',
    legendX: null, legendY: null,
    featureColumn: '', featureLengthColumn: '',
    geneRaw: '', geneHeight: 12, geneGapX: 2, geneFontSize: 9, geneFontBold: true,
    geneInputMode: 'text', geneColumn: '', geneArrowMode: false, geneArrowScale: 0.7,
    geneOutlineMode: 'uniform', geneOutlineColor: '#333333', geneOutlineWidth: 0.4,
    geneExclColor: '#0000cc', geneExclLineLength: 0, geneExclFontSize: 0,
    geneTypes: null, geneTypeMap: {},
    msaInputMode: 'text', msaColumn: '', msaRaw: '', msaSeqType: 'dna', msaColorMode: 'builtin',
    msaScheme: 'dna_base', msaCustomGroups: '', msaColorSource: 'scheme', msaPalette: 'tableau10',
    msaLetterFont: 'Consolas', msaFontSize: 9, msaFontBold: true, msaShowLetters: true,
    msaLetterColor: '#182320', msaLetterCase: 'origin', msaSameMode: 'origin', msaSameChar: '',
    msaDiffMode: 'origin', msaDiffChar: '', msaGapChar: '-',
    msaRefMode: 'none', msaRefName: '', msaRefText: '', msaRefIgnoreGaps: true, msaRefThreshold: 0,
    msaColorTarget: 'background', msaColorThreshold: 0, msaColorSame: true, msaColorDiff: true,
    msaColorGap: false, msaGapColor: '#d9d9d9', msaUniformBgColor: '#ffffff',
    msaUncoloredColor: '#f2f2f2', msaUncoloredTextColor: '#888888',
    msaHeight: 14, msaCellWidth: 8, msaCellGap: 0, msaFillOpacity: 1,
    msaAxisTickInterval: 0,
    msaBorderColor: '#ffffff', msaBorderWidth: 0,
    featureInputMode: 'string',
    featureTableRows: [], featureTableRaw: '',
    featureSpecialEnable: false,
    featureSpecialTypes: "5' UTR,3' UTR",
    featureSpecialHeightRatio: 0.6,
    featureMin: null, featureMax: null,
    featureTickInterval: null,
    featureAlign: false,
    featureBarHeight: 0.6,
    featureArrow: false, featureArrowSize: 0,
    featureShowLabel: false, featureLabelFontSize: 8, featureLabelColor: '#ffffff',
    featureLineColor: '#888888', featureLineWidth: 1,
    featureLineGap: 0,
    featureBaselineRect: false,
    featureBaselineRectHeight: 1,
    featureBaselineRectOpacity: 1,
    featureLinkEnable: false, featureLinkGenes: '',
    featureLinkColorMode: 'palette', featureLinkColor: '#4DBBD5',
    featureLinkOpacity: 0.35, featureLinkCurve: 0.5,
    connectHeaders: [], connectSourceColumn: '', connectTargetColumn: '', connectColorColumn: '',
    connectOffset: 0, connectOffsetRect: null, curveInset: null, connectReverse: false,
    connectArrow: 'off',
    _connectRawRows: [],
    lineWidth: 1, lineOpacity: 0.6, lineStyle: 'solid',
    _connectColorCache: null,
    excludedValues: [],
    _colorCache: null, _shapeCache: null,
    bubbleSizeMode: 'auto', bubbleMinSize: 2, bubbleMaxSize: 10, bubbleFixedSize: 5,
    bubbleMin: null, bubbleMax: null,
    bubbleShowValues: false, bubbleValueFontSize: 9, bubbleValueColor: '#333333', bubbleValueDecimals: 2,
    bubbleShowGrid: false, bubbleGridColor: '#dddddd', bubbleGridWidth: 1, bubbleGridDashed: false,bubbleValueBold: true,
    cellGap: 0,
    bubbleLegendTicks: 3,
    bubbleBgShow: false, bubbleBgColor: '#f0f4f8', bubbleBgOpacity: 0.6,
    bubbleBgBorderWidth: 0, bubbleBgBorderColor: '#b9c6d2',
    legendItems: []
  };
}

function getLeafData() { return global.TreeAppData && global.TreeAppData.leafData; }
function datasetValue(ds, leaf) {
  if (!ds || !ds.data) return null;
  const v = ds.data[leaf.name];
  if (v != null) return v;
  return ds.data[T.labelOf(leaf)];
}
function getLeafColumnValue(leaf, column) {
  const ld = getLeafData();
  if (!ld || !column) return null;
  const candidates = [];
  if (leaf.name) candidates.push(String(leaf.name).trim());
  const lbl = T.labelOf(leaf);
  if (lbl && candidates.indexOf(String(lbl).trim()) < 0) candidates.push(String(lbl).trim());
  for (let ci = 0; ci < candidates.length; ci++) {
    const key = candidates[ci];
    if (!key) continue;
    if (ld.leafMap) { const row = ld.leafMap.get(key); if (row) return row[column]; }
    if (ld.rows) {
      for (let i = 0; i < ld.rows.length; i++) {
        if (String(ld.rows[i].Leaf || '').trim() === key) return ld.rows[i][column];
      }
    }
  }
  return null;
}
function getBarColumnValues(track) {
  if (!track || !track.barColorColumn) return [];
  const out = []; const seen = new Set();
  T.visibleLeaves(C.getRoot()).forEach(l => {
    const v = getLeafColumnValue(l, track.barColorColumn);
    if (v == null || v === '') return;
    const s = String(v);
    if (seen.has(s)) return;
    if (isExcluded(track, s)) return;   

    seen.add(s); out.push(s);
  });
  out.sort();
  return out;
}
function getBarColorMap(track) {
  if (track._barColorMap) return track._barColorMap;
  const map = {};
  if (track.barColorMode !== 'column' || !track.barColorColumn) { track._barColorMap = map; return map; }
  const vals = getBarColumnValues(track);
  const pal = global.TreePalette.getCategoricalScheme(track.palette || 'tableau10');
  vals.forEach((v, i) => { map[v] = (track.customColors && track.customColors[v]) || pal[i % pal.length]; });
  track._barColorMap = map;
  return map;
}
function barColorOf(track, leaf, colorMap) {
  const mode = track.barColorMode || 'uniform';
  if (mode === 'leafGroup' && global.TreeRanges && typeof global.TreeRanges.getRangeColorForNode === 'function') {
    const c = global.TreeRanges.getRangeColorForNode(leaf);
    if (c) return c;
    return track.barColor || '#4DBBD5';
  }
  if (mode === 'column' && track.barColorColumn) {
    const v = getLeafColumnValue(leaf, track.barColorColumn);
    if (v == null || v === '') return track.barColor || '#4DBBD5';
    const s = String(v);
    if (/^#[0-9a-fA-F]{3,8}$/.test(s) || /^rgb/.test(s)) return s;
    const map = getBarColorMap(track);
    return map[s] || track.barColor || '#4DBBD5';
  }
  return track.barColor || '#4DBBD5';
}
function buildTrackData(column) {
  const ld = getLeafData(); const data = {};
  if (!ld || !ld.rows || !column) return data;
  ld.rows.forEach(r => {
    const k = String(r.Leaf || '').trim(); if (!k) return;
    const v = r[column];
    if (v === undefined || v === null || v === '') return;
    data[k] = v;
  });
  return data;
}
function buildMultiTrackData(columns) {
  const ld = getLeafData(); const data = {};
  if (!ld || !ld.rows || !columns || !columns.length) return data;
  ld.rows.forEach(r => {
    const k = String(r.Leaf || '').trim(); if (!k) return;
    const vals = columns.map(c => parseFloat(r[c]));
    data[k] = vals.join(',');
  });
  return data;
}
function refreshTrackData(t) {
  if (!t) return;
  // 数据集变更后，任何“值 → 颜色”映射都必须重算（此前只清 _colorCache，
  // 导致换树/换数据后按列上色退化成单色、图例也跟着错）
  t._barColorMap = null;
  t._barColorCache = null;
  if (t.type === 'feature') {
    const ld = getLeafData(); const data = {};
    if (t.featureInputMode === 'table' && Array.isArray(t.featureTableRows) && t.featureTableRows.length) {
      const byLeaf = {};
      t.featureTableRows.forEach(r => {
        if (!r || !r.leaf) return;
        const k = String(r.leaf).trim(); if (!k) return;
        if (!byLeaf[k]) byLeaf[k] = [];
        byLeaf[k].push(`${r.name || 'Domain'}=${r.start}-${r.end}`);
      });
      const lenMap = {};
      if (ld && ld.rows && t.featureLengthColumn) {
        ld.rows.forEach(r => {
          const k = String(r.Leaf || '').trim(); if (!k) return;
          const v = parseFloat(r[t.featureLengthColumn]);
          if (Number.isFinite(v) && v > 0) lenMap[k] = v;
        });
      }
      if (ld && ld.rows) {
        ld.rows.forEach(r => {
          const k = String(r.Leaf || '').trim(); if (!k) return;
          data[k] = { len: lenMap[k] || null, raw: (byLeaf[k] || []).join('|') };
        });
      }
      Object.keys(byLeaf).forEach(k => {
        if (!data[k]) data[k] = { len: lenMap[k] || null, raw: byLeaf[k].join('|') };
      });
    } else {
      if (ld && ld.rows) {
        ld.rows.forEach(r => {
          const k = String(r.Leaf || '').trim(); if (!k) return;
          const raw = t.featureColumn ? String(r[t.featureColumn] == null ? '' : r[t.featureColumn]) : '';
          const lenNum = parseFloat(t.featureLengthColumn ? r[t.featureLengthColumn] : null);
          data[k] = { len: Number.isFinite(lenNum) && lenNum > 0 ? lenNum : null, raw };
        });
      }
    }
    t.data = data;
    t._colorCache = null;
    return;
  }
  if (t.type === 'gene') {
    const data = {};
    if (t.geneInputMode === 'column' && t.geneColumn) {
      const ld = getLeafData();
      if (ld && ld.rows) ld.rows.forEach(r => {
        const k = String(r.Leaf || '').trim(); if (!k) return;
        const rawVal = String(r[t.geneColumn] == null ? '' : r[t.geneColumn]).trim();
        if (!rawVal) return;
        const genes = rawVal.split('|').map(s => s.trim()).filter(Boolean)
          .map(parseGeneToken).filter(g => g.name);
        if (!genes.length) return;
        data[k] = genes.map(geneTokenString).join('\t');
      });
    } else {
      geneParseRows(t.geneRaw).forEach(r => {
        data[r.leaf] = r.genes.map(geneTokenString).join('\t');
      });
    }
    t.data = data;
    return;
  }
  if (t.type === 'msa') {
    t.data = {};
    msaRowsOf(t).forEach(r => { t.data[r.leaf] = r.seq; });
    t._msaColorCache = null;
    return;
  }
  if (t.type === 'connect') {
    const rawRows = Array.isArray(t._connectRawRows) ? t._connectRawRows : [];
    t._connectRawRows = rawRows;
    t.data = rawRows.map(row => {
      if (!row || typeof row !== 'object') return { source: '', target: '', colorBy: '' };
      const source = String(row[t.connectSourceColumn] || '').trim();
      const target = String(row[t.connectTargetColumn] || '').trim();
      const colorBy = t.connectColorColumn ? String(row[t.connectColorColumn] || '').trim() : '';
      return { source, target, colorBy };
    }).filter(p => p.source && p.target);
    t._connectColorCache = null;
    return;
  }
  if (t.type === 'stackedbar' || t.type === 'pie' || t.type === 'groupedbar' || t.type === 'multiheatmap' || t.type === 'bubble') t.data = buildMultiTrackData(t.columns);  else if (t.type === 'multisymbol') t.data = buildTrackData(t.column || t.shapeColumn);
  else t.data = buildTrackData(t.column);
  t._colorCache = null; t._shapeCache = null;
}
function defaultLegendTitle(t) {
  if (!t) return '';
  if (t.type === 'stackedbar' || t.type === 'pie' || t.type === 'groupedbar') return (t.columns && t.columns[0]) || '';
  if (t.type === 'multisymbol') return t.column || t.shapeColumn || '';
  if (t.type === 'feature') return t.featureColumn || '';
  if (t.type === 'gene') return 'Gene order';
  return t.column || '';
}
function addCustomTrack(cfg) {
  const t = newTrackDefaults(cfg.type || 'colorstrip');
  Object.assign(t, cfg);
  if (t.type === 'multisymbol' && !t.column && t.shapeColumn) t.column = t.shapeColumn;
  // 名称留空但已指定数据列时，默认名取列名
  if (!t.name && t.column) t.name = t.column;
  if (t.type === 'gene') {
    t.geneTypes = geneTypesOf(t);
    t.geneTypeMap = (t.geneTypeMap && typeof t.geneTypeMap === 'object') ? t.geneTypeMap : {};
    if (!t.geneInputMode) t.geneInputMode = 'text';
  }
  refreshTrackData(t);
  t.base = t.barColor || t.fill1 || '#4DBBD5';
  if (!t.legendTitle) t.legendTitle = defaultLegendTitle(t);
  customTracks.push(t);
  return t;
}
function updateCustomTrack(id, patch) {
  const t = customTracks.find(x => x.id === id); if (!t) return;
  const oldDefault = defaultLegendTitle(t);
  const titleWasDefault = !t.legendTitle || t.legendTitle === oldDefault;
  // 名称仍是"自动名"（空或等于旧列名）时，换数据列后默认名跟着换
  const nameFollowsColumn = !t.name || t.name === t.column;
  Object.assign(t, patch);
  if ('column' in patch && !('name' in patch) && nameFollowsColumn) t.name = patch.column || '';
  if (['column', 'columns', 'shapeColumn', 'colorColumn', 'featureColumn', 'featureLengthColumn', 'geneColumn', 'geneInputMode', 'msaColumn', 'msaInputMode'].some(k => k in patch)) {
    refreshTrackData(t);
    if (titleWasDefault) t.legendTitle = defaultLegendTitle(t);
  }
  if (['msaColorMode', 'msaScheme', 'msaCustomGroups', 'msaColorSource', 'msaPalette', 'customColors'].some(k => k in patch)) {
    t._msaColorCache = null;
    refreshTrackData(t);
  }
  if (msaDataFields.some(k => k in patch)) refreshTrackData(t);
  if (patch.palette || patch.customColors) t._colorCache = null;
  if (patch.palette || patch.customColors || patch.barColorColumn || patch.barColorMode || patch.barColor) t._barColorMap = null;
  if (['barColorMode','barColorColumn','barColor','palette','customColors'].some(k => k in patch)) t._barColorCache = null;
  if (patch.shapeStyle) t._shapeCache = null;
  if (patch.palette || patch.customColors || patch.data || patch.connectColorColumn) t._connectColorCache = null;
}
function removeCustomTrack(id) { customTracks = customTracks.filter(x => x.id !== id); }
function toggleCustomTrack(id) {
  const t = customTracks.find(x => x.id === id);
  if (t) t.collapsed = !t.collapsed;
}

function collectUniqueValues(t) {
  const out = []; const seen = new Set();
  const excluded = new Set((t.excludedValues || []).map(String));
  const leaves = T.visibleLeaves(C.getRoot());
  const add = v => { const s = String(v); if (excluded.has(s)) return; if (!seen.has(s)) { seen.add(s); out.push(s); } };
  if (t.type === 'gene') return out;
  if (t.type === 'feature') {
    leaves.forEach(l => {
      const info = datasetValue(t, l);
      if (!info) return;
      parseFeatureString(info.raw).forEach(d => { if (d.name) add(d.name); });
    });
    return out;
  }
  leaves.forEach(l => {
    const raw = datasetValue(t, l);
    if (raw == null || raw === '') return;
    if (t.type === 'multisymbol') add(String(raw));
    else if (t.type !== 'stackedbar' && t.type !== 'pie') add(String(raw).split(',')[0]);
  });
  return out;
}
function getTrackColorMap(t) {
  if (t._colorCache) return t._colorCache;
  const pal = global.TreePalette.getCategoricalScheme(t.palette || 'tableau10');
  const cache = {};
  const uniq = collectUniqueValues(t);
  uniq.forEach((v, i) => { cache[v] = (t.customColors && t.customColors[v]) || pal[i % pal.length]; });
  t._colorCache = cache;
  return cache;
}

function getConnectColorMap(track) {
  if (track._connectColorCache) return track._connectColorCache;
  const pal = global.TreePalette.getCategoricalScheme(track.palette || 'tableau10');
  const uniq = [];
  const seen = new Set();
  const dataArr = Array.isArray(track.data) ? track.data : [];
  dataArr.forEach(d => {
    if (!d) return;
    const v = String(d.colorBy == null ? '' : d.colorBy);
    if (!seen.has(v)) { seen.add(v); uniq.push(v); }
  });
  const cache = {};
  uniq.forEach((v, i) => { cache[v] = (track.customColors && track.customColors[v]) || pal[i % pal.length]; });
  track._connectColorCache = cache;
  return cache;
}
function colorOf(track, value, colorMap, fallbackColor) {
  const v = String(value);
  const custom = track.customColors && track.customColors[v];
  if (custom) return custom;
  if (fallbackColor) return fallbackColor;
  return colorMap[v] || '#cccccc';
}
function isExcluded(track, value) {
  if (!track || !track.excludedValues || !track.excludedValues.length) return false;
  const s = String(value);
  for (let i = 0; i < track.excludedValues.length; i++) if (String(track.excludedValues[i]) === s) return true;
  return false;
}
function computeTrackWidth(track, opts) {
  opts = opts || {};
  if (track.type === 'legend') return 0;
  if (opts.radial && track.type === 'gene') return 0;
  if (opts.radial && track.type === 'msa') return 0;
  if (!opts.radial && track.type === 'colorstrip' && track.textAutoWidth && track.showText) {
    const ld = getLeafData();
    const ts = trackTextStyle(track);
    let maxW = 40;
    if (ld && ld.rows && track.column) {
      const seen = new Set();
      ld.rows.forEach(r => {
        const v = r[track.column];
        if (v == null || v === '') return;
        const s = String(v);
        if (seen.has(s)) return;
        seen.add(s);
        const tw = global.PlotCommon.measureText(s, ts.fontSize);
        if (tw > maxW) maxW = tw;
      });
    }
    return Math.max(20, Math.ceil(maxW + 16));
  }
  if (Number(track.width) > 0) return Number(track.width);
  return defaultTrackWidth(track.type, opts, track);
}
// 各类型轨道的默认长度（面板上显示的默认值也来自这里，保证“显示值 = 实际生效值”）
function defaultTrackWidth(type, opts, track) {
  opts = opts || {};
  const radial = !!opts.radial;
  switch (type) {
    case 'colorstrip': return 20;
    case 'heatstrip': return 20;
    case 'binary': return 22;
    case 'bar': return 200;
    case 'text': return 96;
    case 'multisymbol': return 22;
    case 'stackedbar': return 160;
    case 'connect': return 200;
    case 'feature': return 350;
    case 'gene': return radial ? 0 : Math.max(24, geneNaturalWidth(track || {}) + 2);
    case 'msa': return radial ? 0 : Math.max(40, msaNaturalWidth(track || {}) + 2);
    case 'pie': return 30;
    case 'groupedbar': return 200;
    case 'multiheatmap': {
      const cellW = Number(track && track.cellWidth) > 0 ? Number(track.cellWidth) : 20;
      const n = Math.max(1, ((track && track.columns) || []).length);
      return cellW * n;
    }
    case 'bubble': {
      const n = Math.max(1, ((track && track.columns) || []).length);
      const cw = Number(track && track.cellWidth) > 0 ? Number(track.cellWidth) : 24;
      const cg = Math.max(0, Number(track && track.cellGap) || 0);
      return cw * n + cg * (n - 1);
    }
    default: return 22;
  }
}
// 面板输入框里应显示的“轨道长度”：用户填过的用填写值，没填的显示该类型当前布局下的默认值
function trackWidthForInput(track, radial) {
  const w = Number(track && track.width);
  if (w > 0) return w;
  return defaultTrackWidth(track ? track.type : '', { radial: !!radial }, track);
}
// 环形布局下的厚度权重：以第一圈起点半径为基准做幂次缩放。
// 0 = 固定像素（保持原样）；正数让外圈按半径比例变厚；负数让外圈变薄。
// 半径越大，同样像素厚度在圆周上占的圆心角越小，用它可以抵消这种视觉差异。
function radialTrackWidthWeighted(baseW, rMid, refR) {
  const weight = Math.max(-1, Math.min(1, Number(trackCommon.radialWidthWeight) || 0));
  if (!weight) return baseW;
  const k = Math.pow(Math.max(1, rMid) / Math.max(1, refR), weight);
  return Math.max(4, baseW * Math.max(0.25, Math.min(4, k)));
}
const msaDataFields = ['msaSeqType', 'msaRefMode', 'msaRefName', 'msaRefText', 'msaRefIgnoreGaps', 'msaRefThreshold'];
const MSA_SCHEMES = {
  dna_base: { seqType: 'dna', labelKey: 'msaSchemeDnaBase', groups: [
    { name: 'A', letters: ['A'], defaultColor: '#109648' },
    { name: 'C', letters: ['C'], defaultColor: '#255C99' },
    { name: 'G', letters: ['G'], defaultColor: '#F7B32B' },
    { name: 'T/U', letters: ['T', 'U'], defaultColor: '#D62839' }
  ] },
  dna_purine: { seqType: 'dna', labelKey: 'msaSchemeDnaPurine', groups: [
    { name: 'Purine', letters: ['A', 'G'], defaultColor: '#D62839' },
    { name: 'Pyrimidine', letters: ['C', 'T', 'U'], defaultColor: '#255C99' }
  ] },
  dna_hbond: { seqType: 'dna', labelKey: 'msaSchemeDnaHbond', groups: [
    { name: 'Strong', letters: ['G', 'C'], defaultColor: '#D62839' },
    { name: 'Weak', letters: ['A', 'T', 'U'], defaultColor: '#109648' }
  ] },
  dna_aminoketo: { seqType: 'dna', labelKey: 'msaSchemeDnaAminoketo', groups: [
    { name: 'Amino', letters: ['A', 'C'], defaultColor: '#255C99' },
    { name: 'Keto', letters: ['G', 'T', 'U'], defaultColor: '#F7B32B' }
  ] },
  protein_meme8: { seqType: 'protein', labelKey: 'msaSchemeProteinMeme8', groups: [
    { name: 'Hydrophobic', letters: ['A', 'C', 'F', 'I', 'L', 'M', 'V', 'W'], defaultColor: '#0000CC' },
    { name: 'Acidic', letters: ['D', 'E'], defaultColor: '#FF00FF' },
    { name: 'Basic', letters: ['K', 'R'], defaultColor: '#CC0000' },
    { name: 'Histidine', letters: ['H'], defaultColor: '#FFCCCC' },
    { name: 'Polar', letters: ['N', 'Q', 'S', 'T'], defaultColor: '#008000' },
    { name: 'Tyrosine', letters: ['Y'], defaultColor: '#33E6CC' },
    { name: 'Glycine', letters: ['G'], defaultColor: '#FFB300' },
    { name: 'Proline', letters: ['P'], defaultColor: '#FFFF00' }
  ] },
  protein_murphy5: { seqType: 'protein', labelKey: 'msaSchemeProteinMurphy5', groups: [
    { name: 'Hydrophobic', letters: ['A', 'C', 'F', 'I', 'L', 'M', 'V', 'W'], defaultColor: '#1F2937' },
    { name: 'Acidic', letters: ['D', 'E'], defaultColor: '#DC2626' },
    { name: 'Basic', letters: ['H', 'K', 'R'], defaultColor: '#2563EB' },
    { name: 'Polar', letters: ['N', 'Q', 'S', 'T', 'Y'], defaultColor: '#2E8B57' },
    { name: 'Special', letters: ['G', 'P'], defaultColor: '#6B7280' }
  ] },
  protein_gavli7: { seqType: 'protein', labelKey: 'msaSchemeProteinGavli7', groups: [
    { name: 'GAVLI', letters: ['G', 'A', 'V', 'L', 'I'], defaultColor: '#1F2937' },
    { name: 'Aromatic', letters: ['F', 'Y', 'W'], defaultColor: '#92400E' },
    { name: 'Sulfur', letters: ['C', 'M'], defaultColor: '#B45309' },
    { name: 'Small Polar', letters: ['S', 'T'], defaultColor: '#2E8B57' },
    { name: 'Basic', letters: ['K', 'R', 'H'], defaultColor: '#DC2626' },
    { name: 'Acidic / Amide', letters: ['D', 'E', 'N', 'Q'], defaultColor: '#7C3AED' },
    { name: 'Proline', letters: ['P'], defaultColor: '#6B7280' }
  ] },
  protein_dayhoff6: { seqType: 'protein', labelKey: 'msaSchemeProteinDayhoff6', groups: [
    { name: 'C', letters: ['C'], defaultColor: '#EAB308' },
    { name: 'STPAG', letters: ['S', 'T', 'P', 'A', 'G'], defaultColor: '#2E8B57' },
    { name: 'NDEQ', letters: ['N', 'D', 'E', 'Q'], defaultColor: '#7C3AED' },
    { name: 'HRK', letters: ['H', 'R', 'K'], defaultColor: '#2563EB' },
    { name: 'MILV', letters: ['M', 'I', 'L', 'V'], defaultColor: '#1F2937' },
    { name: 'FYW', letters: ['F', 'Y', 'W'], defaultColor: '#92400E' }
  ] },
  protein_tri3: { seqType: 'protein', labelKey: 'msaSchemeProteinTri3', groups: [
    { name: 'Hydrophobic', letters: ['A', 'C', 'F', 'I', 'L', 'M', 'V', 'W', 'P', 'G'], defaultColor: '#1F2937' },
    { name: 'Polar', letters: ['N', 'Q', 'S', 'T', 'Y'], defaultColor: '#2E8B57' },
    { name: 'Charged', letters: ['D', 'E', 'K', 'R', 'H'], defaultColor: '#DC2626' }
  ] },
  protein_chemistry: { seqType: 'protein', labelKey: 'msaSchemeProteinChemistry', groups: [
    { name: 'Polar', letters: ['G', 'S', 'T', 'Y', 'C'], defaultColor: '#2E8B57' },
    { name: 'Neutral', letters: ['Q', 'N'], defaultColor: '#8B5CF6' },
    { name: 'Basic', letters: ['K', 'R', 'H'], defaultColor: '#2563EB' },
    { name: 'Acidic', letters: ['D', 'E'], defaultColor: '#DC2626' },
    { name: 'Hydrophobic', letters: ['A', 'V', 'L', 'I', 'P', 'W', 'F', 'M'], defaultColor: '#1F2937' }
  ] },
  protein_clustal: { seqType: 'protein', labelKey: 'msaSchemeProteinClustal', groups: [
    { name: 'Acidic', letters: ['D', 'E'], defaultColor: '#DC2626' },
    { name: 'Basic', letters: ['K', 'R'], defaultColor: '#2563EB' },
    { name: 'Polar', letters: ['S', 'T', 'N', 'Q'], defaultColor: '#2E8B57' },
    { name: 'Hydrophobic', letters: ['A', 'V', 'L', 'I', 'M'], defaultColor: '#1F2937' },
    { name: 'Aromatic', letters: ['F', 'W', 'Y'], defaultColor: '#92400E' },
    { name: 'Special', letters: ['G', 'P', 'C'], defaultColor: '#6B7280' },
    { name: 'Histidine', letters: ['H'], defaultColor: '#0EA5E9' }
  ] },
  protein_charges: { seqType: 'protein', labelKey: 'msaSchemeProteinCharges', groups: [
    { name: 'Positive', letters: ['K', 'R', 'H'], defaultColor: '#2563EB' },
    { name: 'Negative', letters: ['D', 'E'], defaultColor: '#DC2626' },
    { name: 'Polar', letters: ['S', 'T', 'N', 'Q', 'C', 'Y'], defaultColor: '#2E8B57' },
    { name: 'Hydrophobic', letters: ['A', 'V', 'L', 'I', 'M', 'F', 'W', 'P'], defaultColor: '#1F2937' },
    { name: 'Special', letters: ['G'], defaultColor: '#6B7280' }
  ] }
};
const MSA_PALETTES = {
  classic: ['#109648', '#255C99', '#F7B32B', '#D62839', '#8E44AD', '#16A0A0', '#E67E22', '#7F8C8D'],
  clustal: ['#DC2626', '#2563EB', '#2E8B57', '#1F2937', '#92400E', '#FFB300', '#FFFF00', '#0EA5E9'],
  taylor: ['#1F2937', '#DC2626', '#2563EB', '#2E8B57', '#7C3AED', '#EAB308', '#0EA5E9', '#DB2777'],
  pastel: ['#8FD3A0', '#8FB8E8', '#F6D08A', '#F2A6A6', '#C9B2E8', '#8FD6D6', '#F3B98F', '#CFCFCF'],
  mono: ['#4B5563', '#6B7280', '#9CA3AF', '#D1D5DB', '#374151', '#111827', '#E5E7EB', '#F3F4F6']
};
function msaSchemes(seqType) {
  if (!seqType) return MSA_SCHEMES;
  const out = {};
  Object.keys(MSA_SCHEMES).forEach(k => { if (MSA_SCHEMES[k].seqType === seqType) out[k] = MSA_SCHEMES[k]; });
  return out;
}
function msaPalettes() { return MSA_PALETTES; }
function msaSeqTypeOf(track) {
  return (track && track.msaSeqType === 'protein') ? 'protein' : 'dna';
}
function msaParseCustomGroups(text) {
  const raw = String(text == null ? '' : text);
  if (!raw.trim()) return [];
  const parts = raw.indexOf('\n') >= 0 ? raw.split(/\r?\n/) : raw.split(/[;；]/);
  const out = [];
  parts.forEach((part, idx) => {
    const line = part.trim();
    if (!line) return;
    let name = 'Group ' + (idx + 1);
    let lettersPart = line;
    const m = line.match(/^([^:：]+)[:：](.+)$/);
    if (m) { name = m[1].trim(); lettersPart = m[2]; }
    const letters = lettersPart.replace(/[^A-Za-z]/g, '').toUpperCase().split('');
    if (!letters.length) return;
    out.push({ name, letters, defaultColor: null });
  });
  return out;
}
function msaGroupsOf(track) {
  const seqType = msaSeqTypeOf(track);
  const mode = (track && track.msaColorMode) || 'builtin';
  let scheme;
  if (mode === 'custom') {
    scheme = { seqType, labelKey: 'msaSchemeCustom', groups: msaParseCustomGroups(track.msaCustomGroups) };
  } else if (mode === 'none') {
    const letters = seqType === 'protein' ? 'ACDEFGHIKLMNPQRSTVWY'.split('') : 'ACGTU'.split('');
    scheme = { seqType, labelKey: 'msaSchemeNone', groups: letters.map(L => ({ name: L, letters: [L], defaultColor: null })) };
  } else {
    const fallback = seqType === 'protein' ? 'protein_meme8' : 'dna_base';
    const key = (track && track.msaScheme) || fallback;
    scheme = MSA_SCHEMES[key] || MSA_SCHEMES[fallback];
  }
  const groups = scheme.groups.map(g => ({ name: g.name, letters: g.letters.slice(), defaultColor: g.defaultColor || null }));
  const actual = new Set();
  msaRowsOf(track).forEach(r => {
    const ms = String(r.seq).match(/[A-Za-z]/g);
    if (ms) ms.forEach(L => actual.add(L.toUpperCase()));
  });
  if (actual.size) {
    const defined = new Set();
    groups.forEach(g => g.letters.forEach(L => defined.add(L)));
    const other = [];
    actual.forEach(L => { if (!defined.has(L)) other.push(L); });
    if (other.length) {
      other.sort();
      const og = groups.find(g => g.name.toLowerCase() === 'other');
      if (og) other.forEach(L => { if (og.letters.indexOf(L) < 0) og.letters.push(L); });
      else groups.push({ name: 'Other', letters: other, defaultColor: '#9CA3AF' });
    }
  }
  return { seqType, labelKey: scheme.labelKey, groups };
}
function msaGroupColors(track) {
  if (track && track._msaColorCache) return track._msaColorCache;
  const groups = msaGroupsOf(track).groups;
  const name = (track && track.msaPalette) || 'tableau10';
  let pal = MSA_PALETTES[name];
  if (!pal && global.TreePalette && global.TreePalette.getCategoricalScheme) {
    try { pal = global.TreePalette.getCategoricalScheme(name); } catch (_) { pal = null; }
  }
  if (!pal || !pal.length) pal = MSA_PALETTES.classic;
  const source = (track && track.msaColorSource) || 'scheme';
  const map = {};
  groups.forEach((g, i) => {
    const custom = track && track.customColors && track.customColors[g.name];
    map[g.name] = custom || (source === 'scheme' && g.defaultColor) || pal[i % pal.length] || g.defaultColor || '#cccccc';
  });
  if (track) track._msaColorCache = map;
  return map;
}
function msaLetterGroup(track, ch) {
  const up = String(ch == null ? '' : ch).toUpperCase();
  const groups = msaGroupsOf(track).groups;
  for (let i = 0; i < groups.length; i++) {
    if (groups[i].letters.indexOf(up) >= 0) return groups[i];
  }
  return null;
}
function msaColorOf(track, ch) {
  const g = msaLetterGroup(track, ch);
  return g ? msaGroupColors(track)[g.name] : null;
}
function msaIsGap(ch) { return ch === '-' || ch === '*' || ch === '.'; }
function msaNormalizeSeq(raw) { return String(raw == null ? '' : raw).trim().toUpperCase().replace(/[.\s_*]/g, '-'); }
function parseMsaFasta(raw) {
  const out = [];
  let cur = null;
  String(raw == null ? '' : raw).split(/\r?\n/).forEach(line => {
    const s = String(line).trim();
    if (!s) return;
    if (s.charAt(0) === '>') {
      if (cur) out.push(cur);
      cur = { id: s.slice(1).trim().split(/\s+/)[0] || '', seq: '' };
    } else if (cur) {
      cur.seq += s.replace(/\s+/g, '').toUpperCase();
    }
  });
  if (cur) out.push(cur);
  return out;
}
function msaRowsOf(track) {
  const out = [];
  if (!track) return out;
  if (track.msaInputMode === 'column' && track.msaColumn) {
    const ld = getLeafData();
    if (ld && ld.rows) ld.rows.forEach(r => {
      const k = String(r.Leaf || '').trim();
      if (!k) return;
      const v = r[track.msaColumn];
      if (v == null || v === '') return;
      out.push({ leaf: k, seq: msaNormalizeSeq(v) });
    });
  } else {
    parseMsaFasta(track.msaRaw).forEach(o => {
      if (!o.id || !o.seq) return;
      out.push({ leaf: o.id, seq: msaNormalizeSeq(o.seq) });
    });
  }
  return out;
}
function applyMsaText(track, text) {
  if (!track) return 0;
  track.msaRaw = text == null ? '' : String(text);
  track._msaColorCache = null;
  refreshTrackData(track);
  return msaRowsOf(track).length;
}
function generateMsaExample(track) {
  const seqType = msaSeqTypeOf(track);
  const alphabet = seqType === 'protein' ? 'ACDEFGHIKLMNPQRSTVWY' : 'ACGT';
  const leaves = T.visibleLeaves(C.getRoot());
  const n = Math.max(1, Math.min(10, leaves.length || 8));
  const L = 48;
  const base = [];
  for (let j = 0; j < L; j++) base.push(alphabet.charAt(Math.floor(Math.random() * alphabet.length)));
  const pool = leaves.slice();
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
  }
  const lines = [];
  for (let i = 0; i < n; i++) {
    const leaf = pool[i] ? (pool[i].name || T.labelOf(pool[i])) : ('Seq_' + (i + 1));
    const seq = base.map(ch => (Math.random() < 0.12 ? alphabet.charAt(Math.floor(Math.random() * alphabet.length)) : ch)).join('');
    lines.push('>' + leaf + '\n' + seq);
  }
  return lines.join('\n');
}
function msaNaturalWidth(track) {
  let maxLen = 1;
  msaRowsOf(track).forEach(r => { if (r.seq.length > maxLen) maxLen = r.seq.length; });
  const cw = Number(track && track.msaCellWidth) > 0 ? Number(track.msaCellWidth) : 8;
  return Math.max(40, Math.min(1600, maxLen * cw));
}
function msaReferenceOf(track, rows, L) {
  const mode = (track && track.msaRefMode) || 'none';
  if (mode === 'none') return null;
  if (mode === 'name') {
    const row = rows.find(r => r.leaf === track.msaRefName) || rows[0];
    return row ? row.seq : null;
  }
  if (mode === 'manual') {
    const seq = msaNormalizeSeq(track.msaRefText);
    if (!seq) return null;
    return seq.length === L ? seq : seq.slice(0, L).padEnd(L, '-');
  }
  const ignoreGaps = track.msaRefIgnoreGaps !== false;
  const threshold = Math.max(0, Math.min(1, Number(track.msaRefThreshold) || 0));
  const out = [];
  for (let j = 0; j < L; j++) {
    const counts = {};
    let total = 0;
    rows.forEach(r => {
      const ch = r.seq.charAt(j) || '-';
      if (ignoreGaps && msaIsGap(ch)) return;
      counts[ch] = (counts[ch] || 0) + 1;
      total++;
    });
    let best = '-', bestCount = 0;
    Object.keys(counts).forEach(ch => {
      if (counts[ch] > bestCount || (counts[ch] === bestCount && ch < best)) { best = ch; bestCount = counts[ch]; }
    });
    if (bestCount === 0 || (total > 0 && bestCount / total < threshold)) best = msaSeqTypeOf(track) === 'protein' ? 'X' : 'N';
    out.push(best);
  }
  return out.join('');
}
function msaColumnRatios(rows, L) {
  const total = rows.length || 1;
  const ratios = new Array(L);
  for (let j = 0; j < L; j++) {
    const counts = {};
    rows.forEach(r => {
      const ch = r.seq.charAt(j);
      if (!ch || msaIsGap(ch)) return;
      counts[ch] = (counts[ch] || 0) + 1;
    });
    const map = {};
    Object.keys(counts).forEach(ch => { map[ch] = counts[ch] / total; });
    ratios[j] = map;
  }
  return ratios;
}
function msaApplyCase(ch, mode) {
  if (!ch) return '';
  if (mode === 'upper') return ch.toUpperCase();
  if (mode === 'lower') return ch.toLowerCase();
  return ch;
}
function msaDisplayLetter(track, ch, refCh) {
  if (msaIsGap(ch)) return track.msaGapChar != null ? String(track.msaGapChar) : '-';
  let mode = 'origin', custom = '';
  if (refCh != null && ch === refCh) {
    mode = (track && track.msaSameMode) || 'origin';
    custom = (track && track.msaSameChar) || '';
  } else {
    mode = (track && track.msaDiffMode) || 'origin';
    custom = (track && track.msaDiffChar) || '';
  }
  return mode === 'custom' ? custom : msaApplyCase(ch, (track && track.msaLetterCase) || 'origin');
}
function msaDefaultSchemeColors(track) {
  const scheme = MSA_SCHEMES[(track && track.msaScheme) || (msaSeqTypeOf(track) === 'protein' ? 'protein_meme8' : 'dna_base')];
  if (!scheme) return;
  track.customColors = track.customColors || {};
  scheme.groups.forEach(g => { if (g.defaultColor) track.customColors[g.name] = g.defaultColor; });
}
function drawMsaTrackRect(track, x, w, leaves, rowOf) {
  const rows = msaRowsOf(track);
  if (!rows.length) return;
  const byLeaf = {};
  let maxLen = 1;
  rows.forEach(r => {
    byLeaf[r.leaf] = r.seq;
    if (r.seq.length > maxLen) maxLen = r.seq.length;
  });
  const ref = msaReferenceOf(track, rows, maxLen);
  const ratios = msaColumnRatios(rows, maxLen);
  const cellW = w / maxLen;
  if (!(cellW > 0)) return;
  const H = Math.max(4, Math.min(60, Number(track.msaHeight) || 14));
  const gapPx = Math.max(0, Math.min(cellW * 0.6, Number(track.msaCellGap) || 0));
  const showLetters = track.msaShowLetters !== false;
  const font = track.msaLetterFont || 'Consolas';
  const fs = Math.max(4, Number(track.msaFontSize) || 9);
  const bold = track.msaFontBold !== false;
  const colorTarget = track.msaColorTarget === 'text' ? 'text' : 'background';
  const uniformBg = track.msaUniformBgColor || '#ffffff';
  const uncoloredBg = track.msaUncoloredColor || '#f2f2f2';
  const uncoloredText = track.msaUncoloredTextColor || '#888888';
  const letterColor = track.msaLetterColor || '#182320';
  const opa = Math.max(0, Math.min(1, track.msaFillOpacity != null ? Number(track.msaFillOpacity) : 1));
  const threshold = Math.max(0, Math.min(1, Number(track.msaColorThreshold) || 0));
  const colorSame = track.msaColorSame !== false;
  const colorDiff = track.msaColorDiff !== false;
  const colorGap = !!track.msaColorGap;
  const gapColor = track.msaGapColor || '#d9d9d9';
  const border = track.msaBorderColor || null;
  const bw = Math.max(0, Number(track.msaBorderWidth) || 0);
  leaves.forEach(l => {
    const key = l.name || T.labelOf(l);
    const seq = byLeaf[key] || byLeaf[T.labelOf(l)] || '';
    if (!seq) return;
    const row = rowOf(l);
    const cy = (row.top + row.bottom) / 2;
    const y = cy - H / 2;
    for (let j = 0; j < seq.length; j++) {
      const ch = seq.charAt(j);
      const cx = x + j * cellW;
      const isGap = msaIsGap(ch);
      const refCh = ref ? ref.charAt(j) : null;
      const same = !!(ref && refCh && ch === refCh);
      let colored = false;
      let fillColor = uncoloredBg;
      if (isGap) {
        colored = colorGap;
        fillColor = gapColor;
      } else {
        const enabled = same ? colorSame : colorDiff;
        const share = ratios[j] ? (ratios[j][ch] || 0) : 0;
        colored = enabled && share >= threshold;
        fillColor = msaColorOf(track, ch) || uncoloredBg;
      }
      let rectFill, textFill, rectOpacity = 1, textOpacity = 1;
      if (colorTarget === 'text') {
        rectFill = uniformBg;
        textFill = colored ? fillColor : uncoloredText;
        if (colored) textOpacity = opa;
      } else {
        rectFill = colored ? fillColor : uncoloredBg;
        textFill = letterColor;
        if (colored) rectOpacity = opa;
      }
      const attrs = {
        x: cx, y, width: Math.max(0.5, cellW - gapPx), height: H,
        fill: rectFill, 'fill-opacity': rectOpacity, 'pointer-events': 'none'
      };
      if (border && bw > 0) { attrs.stroke = border; attrs['stroke-width'] = bw; }
      C.el('rect', attrs);
      if (showLetters) {
        const disp = msaDisplayLetter(track, ch, refCh);
        if (disp) {
          const st = TT.fromParts({ font, size: Math.min(fs, cellW * 1.05, H * 0.95), bold, italic: false, color: textFill });
          TT.draw(null, cx + cellW / 2, cy, disp, st, {
            'text-anchor': 'middle', 'dominant-baseline': 'central',
            'fill-opacity': textOpacity, 'pointer-events': 'none'
          });
        }
      }
    }
  });
  {
    let yTop = Infinity, yBot = -Infinity;
    leaves.forEach(l => {
      const r = rowOf(l);
      if (r.top < yTop) yTop = r.top;
      if (r.bottom > yBot) yBot = r.bottom;
    });
    const lineY = trackAxisY(yTop, yBot);
    const dir = trackAxisTickDir();
    const axisColor = trackAxisColor();
    const axisWidth = trackAxisWidth();
    const aFontSize = trackAxisFont(track);
    const tickLen = trackAxisTickLen(aFontSize);
    const stepRaw = Math.max(0, Math.round(Number(track.msaAxisTickInterval) || 0));
    const step = stepRaw > 0 ? stepRaw : Math.max(1, Math.ceil(maxLen / 20));
    if (axisWidth > 0) {
      C.el('line', { x1: x, x2: x + w, y1: lineY, y2: lineY, stroke: axisColor, 'stroke-width': axisWidth, 'pointer-events': 'none' });
    }
    const ts = trackAxisStyle(fontFam(), aFontSize);
    for (let j = 0; j < maxLen; j++) {
      if (j % step !== 0 && j !== maxLen - 1) continue;
      const tx = x + (j + 0.5) * cellW;
      C.el('line', { x1: tx, x2: tx, y1: lineY, y2: lineY + tickLen * dir, stroke: axisColor, 'stroke-width': axisWidth, 'pointer-events': 'none' });
      TT.draw(null, tx, trackAxisLabelY(lineY, aFontSize), String(j + 1), ts, {
        'text-anchor': 'middle', 'pointer-events': 'none'
      });
    }
  }
}
/* ---------- 基因排列（gene order）轨道 ---------- */
function geneDefaultTypes() {
  return [
    { id: 't1', name: I.t('geneType1'), legend: 'tRNA', widthRatio: 0.67, fontStyle: 'normal', rotate: false, color: '#C3D899', preset: true },
    { id: 't2', name: I.t('geneType2'), legend: 'tRNA', widthRatio: 0.67, fontStyle: 'normal', rotate: true, color: '#C3D899', preset: true },
    { id: 't3', name: I.t('geneType3'), legend: 'Protein/rRNA', widthRatio: 2, fontStyle: 'italic', rotate: false, color: '#8FB5E4', preset: true },
    { id: 't4', name: I.t('geneType4'), legend: 'Short protein', widthRatio: 0.67, fontStyle: 'italic', rotate: true, color: '#8064A0', preset: true }
  ];
}

function parseGeneToken(token) {
  const src = String(token == null ? '' : token).trim();
  let hasMinus = false, hasColon = false, hasExclam = false;
  let geneName = '';
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (ch === '-') hasMinus = true;
    else if (ch === ':') hasColon = true;
    else if (ch === '!') hasExclam = true;
    else if (ch === ' ') continue;
    else { geneName = src.substring(i).replace(/\s/g, ''); break; }
  }
  return { name: geneName, minus: hasMinus, colon: hasColon, excl: hasExclam, brk: geneName === '//' };
}

function geneTokenString(g) {
  return (g.minus ? '-' : '') + (g.colon ? ':' : '') + (g.excl ? '!' : '') + (g.name || '');
}

function geneParseRows(raw) {
  const rows = [];
  String(raw == null ? '' : raw).split(/\r?\n/).forEach(line => {
    const s = String(line).replace(/\s+$/, '');
    if (!s.trim()) return;
    if (/^\s*#/.test(s)) return;
    const parts = s.split(/\t/);
    if (parts.length < 2) return;
    const leaf = String(parts[0] || '').trim();
    if (!leaf) return;
    const genes = [];
    for (let i = 1; i < parts.length; i++) {
      const tok = String(parts[i] == null ? '' : parts[i]).trim();
      if (!tok) continue;
      const g = parseGeneToken(tok);
      if (!g.name) continue;
      genes.push(g);
    }
    rows.push({ leaf, genes });
  });
  return rows;
}

function geneTypesOf(t) {
  if (!t) return geneDefaultTypes();
  if (!Array.isArray(t.geneTypes)) t.geneTypes = geneDefaultTypes();
  return t.geneTypes;
}

function geneRuleType(name) {
  const geneName = String(name || '');
  const up = geneName.toUpperCase();
  if (/^[A-Z]$/.test(geneName) && !/^[BZX]$/i.test(geneName)) return 't1';
  if (/(NAD|COX|ATP|CYTB|COB|RRN)/.test(up)) return 't3';
  if (/\d/.test(geneName)) return 't2';
  if (/^(RRNS|RRNL)$/.test(up)) return 't2';
  if (/^ATP8$/.test(up)) return 't4';
  if (geneName.length >= 4) return 't3';
  return 't1';
}

function geneTypeOf(t, name) {
  const map = (t && t.geneTypeMap) || {};
  const id = map[name];
  if (!id) return null;
  const types = geneTypesOf(t);
  for (let i = 0; i < types.length; i++) if (types[i].id === id) return types[i];
  return null;
}

function geneRowsOf(t) {
  const data = (t && t.data) || {};
  const out = [];
  Object.keys(data).forEach(k => {
    const genes = String(data[k] == null ? '' : data[k]).split('\t').filter(Boolean)
      .map(parseGeneToken).filter(g => g.name);
    out.push({ leaf: k, genes });
  });
  return out;
}

function geneH(t) {
  return Math.max(2, Math.min(80, Number(t && t.geneHeight) || 12));
}
function geneTypeWidth(t, ty) {
  const H = geneH(t);
  let r = Number(ty && ty.widthRatio);
  if (!Number.isFinite(r) || r <= 0) {
    const legacy = Number(ty && ty.width);
    r = (Number.isFinite(legacy) && legacy > 0) ? legacy / H : 0.67;
  }
  return Math.max(2, r * H);
}
function geneBreakFontSize(H) {
  return Math.max(4, H * 1.4);
}
function geneBreakWidth(t) {
  const H = geneH(t);
  const fs = geneBreakFontSize(H);
  let w = fs * 0.55;
  try {
    if (global.PlotCommon && typeof global.PlotCommon.measureText === 'function') w = global.PlotCommon.measureText('//', fs);
  } catch (_) {}
  return Math.max(4, w);
}
function geneNodeWidth(t, ty, g) {
  if (g && g.brk) return geneBreakWidth(t);
  const H = geneH(t);
  let base = geneTypeWidth(t, ty);
  if (t && t.geneArrowMode && !(g && g.excl)) {
    const aScale = Math.max(0.1, Number(t.geneArrowScale) || 0.7);
    base += Math.max(2, H * aScale);
  }
  const exclLen = Math.max(0, Number(t && t.geneExclLineLength) || 0);
  if (g && g.excl && exclLen > base) return exclLen;
  return base;
}
function geneNaturalWidth(t) {
  const types = geneTypesOf(t);
  const byId = {};
  types.forEach(ty => { byId[ty.id] = ty; });
  const gap = Math.max(0, Number(t.geneGapX) || 0);
  let maxW = 0;
  geneRowsOf(t).forEach(row => {
    let w = 0;
    row.genes.forEach((g, i) => {
      const ty = geneTypeOf(t, g.name) || byId[geneRuleType(g.name)] || types[0];
      w += geneNodeWidth(t, ty, g) + (i ? gap : 0);
    });
    if (w > maxW) maxW = w;
  });
  return maxW;
}

function geneRowPitch() {
  let pitch = 0;
  customTracks.forEach(t => {
    if (!t || t.type !== 'gene') return;
    const H = geneH(t);
    const arrow = !!t.geneArrowMode;
    let two = false;
    if (!arrow) geneRowsOf(t).forEach(row => { if (row.genes.some(g => g.minus)) two = true; });
    pitch = Math.max(pitch, two ? 2 * H + 4 : H + 4);
  });
  return pitch;
}

function geneUniqueNames(t) {
  const out = []; const seen = {};
  geneRowsOf(t).forEach(row => row.genes.forEach(g => {
    if (g.brk) return;
    if (seen[g.name]) return;
    seen[g.name] = 1; out.push(g.name);
  }));
  out.sort();
  return out;
}

function applyGeneText(t, text) {
  if (!t) return 0;
  t.geneRaw = text == null ? '' : String(text);
  t.geneTypes = geneTypesOf(t);
  t.geneTypeMap = (t.geneTypeMap && typeof t.geneTypeMap === 'object') ? t.geneTypeMap : {};
  refreshTrackData(t);
  const types = geneTypesOf(t);
  geneUniqueNames(t).forEach(n => {
    if (t.geneTypeMap[n]) return;
    const rule = geneRuleType(n);
    const exists = types.some(ty => ty.id === rule);
    t.geneTypeMap[n] = exists ? rule : (types.length ? types[0].id : '');
  });
  return geneUniqueNames(t).length;
}

function geneFillLeaves() {
  const leaves = T.visibleLeaves(C.getRoot());
  return leaves.map(l => T.labelOf(l) + '\t').join('\n');
}

function generateGeneExample() {
  const EX = [
    ['cox1', 'L2', 'cox2', 'K', 'D', 'atp8', 'atp6', 'cox3', 'G', 'R', 'nad3', 'A', '-nad1', '-L1', 'N', 'rrnS', '-W', ':I', ':E', ':S1', '!-CR', '-cob', '-T', 'nad5', 'F', '-H', '-nad4', '-nad4L', '-P', 'nad6', 'S2', 'rrnL', '-V', '-Q', 'M', 'nad2', '-C', '-Y'],
    ['cox1', 'L2', 'cox2', ':K', 'D', 'atp8', 'atp6', 'cox3', 'G', 'R', 'nad3', 'A', '-nad1', '-L1', 'N', 'rrnS', ':-W', ':I', '-S1', '-E', '!CR', '-cob', '-T', 'nad5', 'F', '-H', '-nad4', '-nad4L', '-P', 'nad6', 'S2', '-rrnL', '-V', '-Q', 'M', 'nad2', '-C', '-Y'],
    ['cox1', 'L2', 'cox2', 'K', 'D', 'atp8', 'atp6', 'cox3', '//', 'G', 'R'],
    ['cox1', 'L2', 'cox2', ':K', 'D', 'atp8', 'atp6', 'cox3', 'G', 'R', 'nad3', '//', 'A', '-nad1', '-L1', 'N'],
    ['cox1', 'L2', 'cox2', ':K', 'D', 'atp8', 'atp6', 'cox3', 'G', 'R', 'nad3', 'A', '-nad1', '-L1', 'N', 'rrnS', ':-W', ':I', '-S1', '-//', '-E', '!CR', '-cob', '-T']
  ];
  const leaves = T.visibleLeaves(C.getRoot());
  return leaves.map(l => (l.name || T.labelOf(l)) + '\t' + EX[Math.floor(Math.random() * EX.length)].join('\t')).join('\n');
}

function fitGeneFs(text, maxLen, fsBase) {
  let fs = Math.max(4, Number(fsBase) || 9);
  if (!text || !(maxLen > 2)) return fs;
  if (!global.PlotCommon || typeof global.PlotCommon.measureText !== 'function') return fs;
  while (fs > 4.5) {
    let w = 0;
    try { w = global.PlotCommon.measureText(String(text), fs); } catch (_) { return fs; }
    if (w <= maxLen) break;
    fs -= 0.5;
  }
  return Math.max(4.5, fs);
}

function drawGeneTrackRect(track, x, w, leaves, rowOf) {
  const types = geneTypesOf(track);
  if (!types || !types.length) return;
  const byId = {};
  types.forEach(ty => { byId[ty.id] = ty; });
  const ff = fontFam();
  const ow = Math.max(0, track.geneOutlineWidth == null ? 0.4 : Number(track.geneOutlineWidth) || 0);
  const uniformOutline = track.geneOutlineMode !== 'fill';
  const outlineColor = track.geneOutlineColor || '#333333';
  const exclColor = track.geneExclColor || '#0000cc';
  const strokeW = Math.max(0.4, ow);
  const H = geneH(track);
  const gap = Math.max(0, Number(track.geneGapX) || 0);
  const fsBase = Math.max(4, Number(track.geneFontSize) || 9);
  const bold = track.geneFontBold !== false;
  const arrow = !!track.geneArrowMode;
  const nat = geneNaturalWidth(track);
  const k = (Number(track.width) > 0 && nat > 0) ? Math.max(0.05, w / nat) : 1;
  const pick = g => geneTypeOf(track, g.name) || byId[geneRuleType(g.name)] || types[0];

  leaves.forEach(l => {
    const raw = datasetValue(track, l);
    if (raw == null || raw === '') return;
    const genes = String(raw).split('\t').filter(Boolean).map(parseGeneToken).filter(g => g.name);
    if (!genes.length) return;
    const row = rowOf(l);
    const cy = (row.top + row.bottom) / 2;
    const hasMinus = genes.some(g => g.minus);
    const two = hasMinus && !arrow;
    let cur = x + 1;
    genes.forEach((g, idx) => {
      const ty = pick(g);
      let slot = 0;
      if (g.brk) {
        slot = Math.max(4, geneBreakWidth(track) * k);
        const cx = cur + slot / 2;
        const by = arrow ? cy : (two ? (g.minus ? cy + H / 2 : cy - H / 2) : cy);
        const st = TT.fromParts({ font: ff, size: geneBreakFontSize(H), bold: false, italic: false, color: '#000000' });
        TT.draw(null, cx, by, '//', st, { 'text-anchor': 'middle', dy: '0.35em', 'pointer-events': 'none' });
      } else if (g.excl) {
        const baseW = geneTypeWidth(track, ty);
        const exclLenRaw = Math.max(0, Number(track.geneExclLineLength) || 0);
        slot = Math.max(2, (exclLenRaw > baseW ? exclLenRaw : baseW) * k);
        const lineLen = Math.max(2, (exclLenRaw > 0 ? exclLenRaw : baseW) * k);
        const exclFs = Math.max(0, Number(track.geneExclFontSize) || 0);
        const fs = exclFs > 0 ? exclFs : fitGeneFs(g.name, lineLen - 2, Math.min(fsBase, H * 0.9));
        let ly, textY, textDy = null;
        if (two) {
          ly = cy;
          if (g.minus) textY = cy + fs + 2;
          else textY = cy - 2;
        } else {
          ly = cy + H / 2;
          textY = cy;
          textDy = '0.35em';
        }
        const cx = cur + slot / 2;
        C.el('line', {
          x1: cx - lineLen / 2, y1: ly, x2: cx + lineLen / 2, y2: ly,
          stroke: exclColor, 'stroke-width': strokeW, 'pointer-events': 'none', class: 'gene-shape', 'data-gene-shape': '1'
        });
        if (fs >= 3) {
          const st = TT.fromParts({ font: ff, size: fs, bold, italic: ty.fontStyle === 'italic', color: exclColor });
          const extra = { 'text-anchor': 'middle', 'pointer-events': 'none' };
          if (textDy) extra.dy = textDy;
          TT.draw(null, cx, textY, g.name, st, extra);
        }
      } else if (arrow) {
        const rw = Math.max(2, geneTypeWidth(track, ty) * k);
        const aScale = Math.max(0.1, Number(track.geneArrowScale) || 0.7);
        const tl = Math.max(2, H * aScale * k);
        slot = rw + tl;
        const fill = g.colon ? '#ffffff' : (ty.color || '#cccccc');
        const strokeC = uniformOutline ? outlineColor : (ty.color || '#333333');
        const sw = g.colon ? strokeW : ow;
        const x0 = cur;
        const pts = g.minus
          ? `${x0},${cy} ${x0 + tl},${cy - H / 2} ${x0 + tl + rw},${cy - H / 2} ${x0 + tl + rw},${cy + H / 2} ${x0 + tl},${cy + H / 2}`
          : `${x0},${cy - H / 2} ${x0 + rw},${cy - H / 2} ${x0 + rw + tl},${cy} ${x0 + rw},${cy + H / 2} ${x0},${cy + H / 2}`;
        const poly = { points: pts, fill: fill, 'pointer-events': 'none', class: 'gene-shape', 'data-gene-shape': '1' };
        if (sw > 0) { poly.stroke = strokeC; poly['stroke-width'] = sw; }
        if (g.colon) { poly['stroke-dasharray'] = '4 2'; }
        C.el('polygon', poly);
        const cx = (g.minus ? x0 + tl : x0) + rw / 2;
        const fs0 = ty.rotate ? Math.min(fsBase, Math.max(3, rw * 0.9)) : fsBase;
        const fs = fitGeneFs(g.name, ty.rotate ? H - 1 : rw - 2, fs0);
        if (fs >= 3) {
          const st = TT.fromParts({ font: ff, size: fs, bold, italic: ty.fontStyle === 'italic', color: '#000000' });
          const extra = { 'text-anchor': 'middle', dy: '0.35em', 'pointer-events': 'none' };
          if (ty.rotate) extra.transform = `rotate(-90 ${cx} ${cy})`;
          TT.draw(null, cx, cy, g.name, st, extra);
        }
      } else {
        slot = Math.max(2, geneTypeWidth(track, ty) * k);
        const boxY = two ? (g.minus ? cy : cy - H) : (cy - H / 2);
        const cx = cur + slot / 2;
        const cyy = boxY + H / 2;
        const attrs = {
          x: cur, y: boxY, width: slot, height: H,
          fill: g.colon ? '#ffffff' : (ty.color || '#cccccc'),
          'pointer-events': 'none', class: 'gene-shape', 'data-gene-shape': '1'
        };
        if (g.colon) {
          attrs.stroke = uniformOutline ? outlineColor : '#333333';
          attrs['stroke-width'] = strokeW;
          attrs['stroke-dasharray'] = '4 2';
        } else if (ow > 0) {
          attrs.stroke = uniformOutline ? outlineColor : (ty.color || '#333333');
          attrs['stroke-width'] = ow;
        }
        C.el('rect', attrs);
        const fs0 = ty.rotate ? Math.min(fsBase, Math.max(3, slot * 0.9)) : fsBase;
        const fs = fitGeneFs(g.name, ty.rotate ? H - 1 : slot - 2, fs0);
        if (fs >= 3) {
          const st = TT.fromParts({ font: ff, size: fs, bold, italic: ty.fontStyle === 'italic', color: '#000000' });
          const extra = { 'text-anchor': 'middle', dy: '0.35em', 'pointer-events': 'none' };
          if (ty.rotate) extra.transform = `rotate(-90 ${cx} ${cyy})`;
          TT.draw(null, cx, cyy, g.name, st, extra);
        }
      }
      const nextBrk = !!(genes[idx + 1] && genes[idx + 1].brk);
      cur += slot + ((idx < genes.length - 1 && !g.brk && !nextBrk) ? gap : 0);
    });
  });
}

function drawTrackSymbol(shape, cx, cy, s, fill, stroke, sw, parent, fillOpacity) {
  const attrs = { fill };
  if (fillOpacity != null && fillOpacity < 1) attrs["fill-opacity"] = fillOpacity;
  if (stroke && sw > 0) { attrs.stroke = stroke; attrs['stroke-width'] = sw; }
  if (shape === 'line') {
    const lineAttrs = { x1: cx - s, y1: cy, x2: cx + s, y2: cy, 'stroke-linecap': 'round' };
    if (stroke && sw > 0) { lineAttrs.stroke = stroke; lineAttrs['stroke-width'] = sw; }
    else { lineAttrs.stroke = fill; lineAttrs['stroke-width'] = 1.5; }
    return C.el('line', lineAttrs, parent);
  }
  if (shape === 'square') return C.el('rect', { x: cx - s, y: cy - s, width: s * 2, height: s * 2, ...attrs }, parent);
  if (shape === 'triangle') return C.el('polygon', { points: `${cx},${cy - s} ${cx + s},${cy + s} ${cx - s},${cy + s}`, ...attrs }, parent);
  if (shape === 'star') {
    let pts = '';
    for (let i = 0; i < 10; i++) {
      const r = i % 2 ? s * 0.45 : s;
      const a = (-90 + i * 36) * Math.PI / 180;
      pts += `${cx + r * Math.cos(a)},${cy + r * Math.sin(a)} `;
    }
    return C.el('polygon', { points: pts.trim(), ...attrs }, parent);
  }
  if (shape === 'diamond2' || shape === 'diamond') {
    return C.el('polygon', { points: `${cx},${cy - s} ${cx + s},${cy} ${cx},${cy + s} ${cx - s},${cy}`, ...attrs }, parent);
  }
  return C.el('circle', { cx, cy, r: s, ...attrs }, parent);
}
function getGradientStops(track) {
  if (Array.isArray(track.gradientStops) && track.gradientStops.length >= 2) return track.gradientStops.slice();
  return global.TreePalette.getContinuousColors(track.gradient || 'Viridis', 9);
}
function sampleTrackColor(track, t) {
  const stops = getGradientStops(track);
  t = Math.max(0, Math.min(1, t));
  if (stops.length === 2) return global.TreePalette.mixColor(stops[0], stops[1], t);
  return global.TreePalette.sampleStops(stops, t);
}
function evalBinaryLogic(track, v) {
  const logic = track.binaryLogic || 'eq';
  const s = String(v).trim();
  const n = parseFloat(s);
  const tv = parseFloat(track.binaryValue);
  const ts = String(track.binaryValue == null ? '' : track.binaryValue).trim();
  switch (logic) {
    case 'gt': return Number.isFinite(n) && Number.isFinite(tv) && n > tv;
    case 'gte': return Number.isFinite(n) && Number.isFinite(tv) && n >= tv;
    case 'lt': return Number.isFinite(n) && Number.isFinite(tv) && n < tv;
    case 'lte': return Number.isFinite(n) && Number.isFinite(tv) && n <= tv;
    case 'eq': return s === ts || (Number.isFinite(n) && Number.isFinite(tv) && n === tv);
    case 'ne': return !(s === ts || (Number.isFinite(n) && Number.isFinite(tv) && n === tv));
    case 'truthy': return /^(1|true|yes|y|t)$/i.test(s);
    case 'falsy': return /^(0|false|no|n|f)$/i.test(s);
    case 'contains': return s.includes(ts);
    case 'startswith': return s.startsWith(ts);
    case 'endswith': return s.endsWith(ts);
    default: return false;
  }
}
function parseFeatureString(raw) {
  if (raw == null || raw === '') return [];
  const out = [];
  String(raw).split('|').forEach(seg => {
    const s = seg.trim();
    if (!s) return;
    const eq = s.indexOf('=');
    let name = '', rangePart = s;
    if (eq >= 0) { name = s.slice(0, eq).trim(); rangePart = s.slice(eq + 1).trim(); }
    const m = rangePart.match(/^(-?\d+(?:\.\d+)?)\s*-\s*(-?\d+(?:\.\d+)?)$/);
    if (!m) return;
    const a = Number(m[1]), b = Number(m[2]);
    if (!Number.isFinite(a) || !Number.isFinite(b)) return;
    // 保留方向：终点小于起点表示反向（dir = -1），start/end 仍取小/大值供坐标换算使用
    out.push({ start: Math.min(a, b), end: Math.max(a, b), name, dir: b < a ? -1 : 1 });
  });
  return out;
}
function parseFeatureTableText(text) {
  if (!text || !text.trim()) return [];
  const parsed = global.PlotCommon.parseTable(text);
  if (!parsed.headers.length || !parsed.data.length) return [];
  const h = parsed.headers;
  const colLeaf = h[0], colName = h[1], colStart = h[2], colEnd = h[3];
  const rows = [];
  parsed.data.forEach(r => {
    const leaf = String(r[colLeaf] == null ? '' : r[colLeaf]).trim();
    const name = String(r[colName] == null ? '' : r[colName]).trim();
    const s = Number(r[colStart]); const e = Number(r[colEnd]);
    if (!leaf || !name || !Number.isFinite(s) || !Number.isFinite(e)) return;
    rows.push({ leaf, name, start: s, end: e });
  });
  return rows;
}
function applyFeatureTable(track, text) {
  track.featureTableRaw = text || '';
  track.featureTableRows = parseFeatureTableText(text);
  refreshTrackData(track);
  return track.featureTableRows.length;
}
function generateRandomFeatureTable(track) {
  if (!C.getRoot()) return 0;
  const leaves = T.visibleLeaves(C.getRoot());
  const names = Array.from(new Set(leaves.map(l => String(l.name || '').trim()).filter(Boolean)));
  if (!names.length) return 0;
  const specialTypes = String(track.featureSpecialTypes || "5' UTR,3' UTR")
    .split(/[,，]/).map(s => s.trim()).filter(Boolean);
  const utr5 = specialTypes[0] || "5' UTR";
  const utr3 = specialTypes[1] || "3' UTR";
  const rows = [];
  rows.push(['Leaf', 'Domain', 'Start', 'End']);
  names.forEach(name => {
    const total = 800 + Math.floor(Math.random() * 800);
    const s5 = 1 + Math.floor(Math.random() * 20);
    const e5 = s5 + 60 + Math.floor(Math.random() * 60);
    rows.push([name, utr5, s5, e5]);
    let cursor = e5 + 20;
    const nCds = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < nCds; i++) {
      const len = 100 + Math.floor(Math.random() * 300);
      const s = cursor, e = s + len;
      if (e > total - 120) break;
      rows.push(i % 3 === 2 ? [name, 'cds', e, s] : [name, 'cds', s, e]);
      cursor = e + 20 + Math.floor(Math.random() * 30);
    }
    const s3 = cursor;
    const e3 = Math.min(total, s3 + 80);
    if (e3 > s3) rows.push([name, utr3, s3, e3]);
  });
  track.featureTableRaw = rows.map(r => r.join('\t')).join('\n');
  track.featureTableRows = rows.slice(1).map(r => ({ leaf: r[0], name: r[1], start: Number(r[2]), end: Number(r[3]) }));
  refreshTrackData(track);
  return rows.length - 1;
}
function computeFeatureDomain(track, leaves) {
  let dataMax = 0;
  leaves.forEach(l => {
    const info = datasetValue(track, l);
    if (!info) return;
    parseFeatureString(info.raw).forEach(d => { const m = Math.max(d.start, d.end); if (m > dataMax) dataMax = m; });
    if (info.len != null && info.len > dataMax) dataMax = info.len;
  });
  const userMin = Number(track.featureMin);
  const userMax = Number(track.featureMax);
  const axMin = Number.isFinite(userMin) ? userMin : 0;
  let axMax = Number.isFinite(userMax) && userMax > axMin ? userMax : dataMax;
  if (!(axMax > axMin)) axMax = axMin + 1;
  return { axMin, axMax };
}
function drawOneTrack(track, x, w, leaves, rowH, rowBounds, invert) {
  const colorMap = getTrackColorMap(track);
  const ff = fontFam();
  const bs = trackBorderStyle(track);
  const showBorder = (track.showBorder !== false) && bs.strokeWidth > 0;
  const stroke = showBorder ? bs.stroke : 'none';
  const sw = showBorder ? bs.strokeWidth : 0;
  const dashArr = showBorder ? SS.dashArrayOf(bs) : '';
  const opa = showBorder ? bs.opacity : 1;
  const rowOf = l => (rowBounds && rowBounds.get(l)) || { top: l.y - rowH / 2, bottom: l.y + rowH / 2 };
  const ts = trackTextStyle(track);

  if (track.type === 'colorstrip') {
    const fillOpacity = track.fillOpacity != null ? Number(track.fillOpacity) : 1;
    const showText = !!track.showText;
    const vertical = track.textOrientation === 'vertical';
    const textStyle = TT.fromParts({ font: ts.fontFamily || ff, size: ts.fontSize, bold: ts.bold, italic: ts.italic, color: ts.color });
    const drawBlock = (top, bottom, value) => {
      const attrs = { x, y: top, width: w, height: Math.max(1, bottom - top), fill: colorOf(track, value, colorMap), opacity: fillOpacity };
      if (showBorder) { attrs.stroke = stroke; attrs["stroke-width"] = sw; attrs["stroke-dasharray"] = dashArr; attrs["stroke-opacity"] = opa; }
      C.el("rect", attrs);
      if (showText && value != null && value !== '') {
        const cy = (top + bottom) / 2 + (Number(track.colorstripTextOffsetY) || 0);
        const cx = x + w / 2 + (Number(track.colorstripTextOffsetX) || 0);
        const extra = { "text-anchor": "middle", "dominant-baseline": "middle", "pointer-events": "none" };
        if (vertical) extra.transform = `rotate(-90 ${cx} ${cy})`;
        drawText(null, cx, cy, String(value), textStyle, ts, extra);
      }
    };
    if (track.mergeGroups) {
      const ordered = [...leaves].sort((a, b) => a.y - b.y);
      let curV = null, curTop = 0, curBot = 0;
      const segs = [];
      ordered.forEach(l => {
        const v = datasetValue(track, l);
        const row = rowOf(l);
        if (v == null || v === '' || isExcluded(track, v)) {
          if (curV !== null) { segs.push({ v: curV, top: curTop, bot: curBot }); curV = null; }
          return;
        }
        if (String(v) !== curV) {
          if (curV !== null) segs.push({ v: curV, top: curTop, bot: curBot });
          curV = String(v); curTop = row.top; curBot = row.bottom;
        } else curBot = row.bottom;
      });
      if (curV !== null) segs.push({ v: curV, top: curTop, bot: curBot });
      segs.forEach(s => drawBlock(s.top, s.bot, s.v));
    } else {
      leaves.forEach(l => {
        const v = datasetValue(track, l);
        if (v == null || v === '') return;
        if (isExcluded(track, v)) return;
        const row = rowOf(l);
        drawBlock(row.top, row.bottom, v);
      });
    }
  } else if (track.type === 'heatstrip') {
    const ctx = heatColorContext(track, leaves);
    const valueStyle = TT.fromParts({ font: ts.fontFamily || ff, size: Math.max(6, Number(track.heatValueFontSize) || 9), bold: !!track.heatValueBold, italic: !!track.heatValueItalic, color: track.heatValueColor || ts.color || '#222222' });
    leaves.forEach(l => {
      const rowValues = ctx.valuesByLeaf.get(l) || [];
      const v = rowValues[0]; if (!Number.isFinite(v)) return;
      let t = (v - ctx.mn) / (ctx.mx - ctx.mn);
      if (track.gradientReverse) t = 1 - t;
      const fill = sampleTrackColor(track, t);
      const row = rowOf(l);
      const attrs = { x, y: row.top, width: w, height: row.bottom - row.top, fill };
      if (showBorder) { attrs.stroke = stroke; attrs["stroke-width"] = sw; attrs["stroke-dasharray"] = dashArr; attrs["stroke-opacity"] = opa; }
      C.el("rect", attrs);
      if (track.heatShowValues) {
        const raw = (ctx.rawByLeaf.get(l) || [])[0];
        if (Number.isFinite(raw)) TT.draw(null, x + w / 2, (row.top + row.bottom) / 2, heatValueText(track, raw), valueStyle, { 'text-anchor': 'middle', 'dominant-baseline': 'middle', 'pointer-events': 'none' });
      }
    });
  } else if (track.type === 'binary') {
    const shapeStyle = trackShapeStyle(track);
    leaves.forEach(l => {
      const v = datasetValue(track, l);
      if (v == null || v === '') return;
      if (isExcluded(track, v)) return;
      const ok = evalBinaryLogic(track, v);
      if (!ok && !track.binaryShowFalse) return;
      const fill = ok ? track.binaryTrueColor : track.binaryFalseColor;
      const row = rowOf(l);
      const cy = (row.top + row.bottom) / 2;
      const autoSize = Math.min(row.bottom - row.top, w) * 0.42;
      const useManual = (trackCommon.autoShapeSize === false) && Number(shapeStyle.size) > 0;
      const size = useManual ? Math.max(1, Number(shapeStyle.size)) : autoSize;
      drawTrackSymbol(shapeStyle.shape || 'square', x + w / 2, cy, size, fill, shapeStyle.strokeColor, shapeStyle.strokeWidth, null, shapeStyle.fillOpacity);
    });
  } else if (track.type === 'bar') {
    drawBarTrackAdvanced(track, x, w, leaves, rowOf, invert);
  } else if (track.type === 'text') {
    const align = track.textAlign || 'left';
    const actualAlign = invert ? (align === 'left' ? 'right' : align === 'right' ? 'left' : 'center') : align;
    leaves.forEach(l => {
      const v = datasetValue(track, l);
      if (v == null || v === '') return;
      if (isExcluded(track, v)) return;
      const txt = String(v);
      const fill = colorOf(track, txt, colorMap, ts.color);
      const xPos = actualAlign === 'left' ? x + 2 : actualAlign === 'right' ? x + w - 2 : x + w / 2;
      const anchor = actualAlign === 'left' ? 'start' : actualAlign === 'right' ? 'end' : 'middle';
      const style = TT.fromParts({ font: ts.fontFamily || ff, size: ts.fontSize, bold: ts.bold, italic: ts.italic, color: fill });
      drawText(null, xPos, l.y + ts.fontSize * 0.34, txt, style, ts, { 'text-anchor': anchor });
    });
  } else if (track.type === 'multisymbol') {
    const shapeStyle = trackShapeStyle(track);
    leaves.forEach(l => {
      const v = datasetValue(track, l);
      if (v == null || v === '') return;
      if (isExcluded(track, v)) return;
      const key = String(v);
      const shape = (track.shapeMap && track.shapeMap[key]) || shapeStyle.shape || 'square';
      const fill = colorOf(track, key, colorMap);
      const row = rowOf(l);
      const cy = (row.top + row.bottom) / 2;
      const autoSize = Math.min(row.bottom - row.top, w) * 0.42;
      const useManual = (trackCommon.autoShapeSize === false) && Number(shapeStyle.size) > 0;
      const size = useManual ? Math.max(1, Number(shapeStyle.size)) : autoSize;
      drawTrackSymbol(shape, x + w / 2, cy, size, fill, shapeStyle.strokeColor, shapeStyle.strokeWidth, null, shapeStyle.fillOpacity);
    });
  } else if (track.type === 'stackedbar') {
    drawStackedBarAdvanced(track, x, w, leaves, rowOf, invert);
  } else if (track.type === 'pie') {
    const cols = global.TreePalette.getCategoricalScheme(track.palette || 'tableau10');
    const colorFor = (col, i) => (track.columnColors && track.columnColors[col]) || cols[i % cols.length];
    leaves.forEach(l => {
      const raw = datasetValue(track, l);
      if (raw == null || raw === '') return;
      const vals = String(raw).split(',').map(v => {
        const num = parseFloat(v);
        return Number.isFinite(num) ? Math.max(0, num) : 0;
      });
      if (!vals.length) return;
      const row = rowOf(l);
      const cy = (row.top + row.bottom) / 2;
      const rowHpx = Math.max(1, row.bottom - row.top);
      const tot = vals.reduce((a, b) => a + b, 0) || 1;
      // 自适应：半径按行高铺满（受轨道宽度限制）；取消“自适应”才用手填的半径
      const useManualPie = (trackCommon.autoShapeSize === false) && Number(track.pieRadius) > 0;
      const r = useManualPie
        ? Math.max(2, Number(track.pieRadius))
        : Math.max(2, Math.min(rowHpx / 2, w * 0.46));
      let a0 = -90;
      vals.forEach((v, i) => {
        const frac = Math.max(0, v) / tot;
        const a1 = a0 + frac * 360;
        if (frac >= 0.999) { C.el('circle', { cx: x + w / 2, cy, r, fill: colorFor(track.columns[i], i) }); return; }
        const p0 = L.polar(x + w / 2, cy, r, a0);
        const p1 = L.polar(x + w / 2, cy, r, a1);
        const large = (a1 - a0) > 180 ? 1 : 0;
        C.el('path', { d: `M ${x + w / 2} ${cy} L ${p0.x} ${p0.y} A ${r} ${r} 0 ${large} 1 ${p1.x} ${p1.y} Z`, fill: colorFor(track.columns[i], i) });
        a0 = a1;
      });
    });
  } else if (track.type === 'groupedbar') {
    drawGroupedBarAdvanced(track, x, w, leaves, rowOf, invert);
  } else if (track.type === 'multiheatmap') {
    drawMultiHeatmapRect(track, x, w, leaves, rowOf);
  } else if (track.type === 'bubble') {
    drawBubbleTrackRect(track, x, w, leaves, rowOf);
  } else if (track.type === 'feature') {
    drawFeatureTrackRect(track, x, w, leaves, rowOf, invert);
  } else if (track.type === 'gene') {
    drawGeneTrackRect(track, x, w, leaves, rowOf);
  } else if (track.type === 'msa') {
    drawMsaTrackRect(track, x, w, leaves, rowOf);
  }

  const _yTop = Math.min(...leaves.map(l => rowOf(l).top));
  const _yBot = Math.max(...leaves.map(l => rowOf(l).bottom));
  C.el("rect", { x, y: _yTop, width: Math.max(1, w), height: Math.max(1, _yBot - _yTop), fill: "transparent", "pointer-events": "all", "data-track-band": track.id, style: "cursor:grab" });
}



function drawArrowHead(x, y, dx, dy, size, color, parent) {
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) return;
  const ux = dx / len, uy = dy / len;
  const px = -uy, py = ux;
  const bx = x - ux * size;
  const by = y - uy * size;
  const w = size * 0.5;
  const pts = `${x},${y} ${bx + px * w},${by + py * w} ${bx - px * w},${by - py * w}`;
  C.el('polygon', { points: pts, fill: color, 'pointer-events': 'none' }, parent);
}

function drawOneConnectTrack(track, x, w, leaves, rowH, invert) {
  const colorMap = getConnectColorMap(track);
  const lineW = Number(track.lineWidth) || 1;
  const lineOp = track.lineOpacity != null ? Number(track.lineOpacity) : 0.6;
  const dash = track.lineStyle === 'dashed' ? '4 3' : '';

  const nameToLeaf = new Map();
  leaves.forEach(l => {
    const key = String(l.name || '').trim();
    if (!key) return;
    if (!nameToLeaf.has(key)) nameToLeaf.set(key, l);
  });

  const offset = Number(track.connectOffsetRect != null ? track.connectOffsetRect : 0) || 0;
  const xEnd = (invert ? (x - w) : (x + w)) + offset;
  const xStart = x + offset;
  const raw = track.curveInset;
  const curveAmt = (raw != null && raw !== '' && Number.isFinite(Number(raw)))
    ? Math.max(0, Math.min(1, Number(raw))) : 1;
  const reverse = !!track.connectReverse;
  const span = xEnd - xStart;
  const xCtrl = reverse
    ? (xStart - span * curveAmt)
    : (xStart + span * curveAmt);
  const hitW = Math.max(10, lineW + 8);

  const arrowMode = track.connectArrow || 'off';
  const hasStartArrow = arrowMode === 'both';
  const hasEndArrow = arrowMode === 'both' || arrowMode === 'single';
  const arrowSize = (arrowMode !== 'off') ? Math.max(6, Math.min(14, lineW * 4)) : 0;
  const dirSign = Math.sign(xStart - xCtrl) || 1;  

  let curveStartX = xStart;
  let curveEndX = xStart;
  if (curveAmt >= 0.01) {
    if (hasStartArrow) curveStartX = xStart - dirSign * arrowSize;
    if (hasEndArrow) curveEndX = xStart - dirSign * arrowSize;
  }

  const dataArr = Array.isArray(track.data) ? track.data : [];
  dataArr.forEach(d => {
    if (!d || !d.source || !d.target) return;
    const src = nameToLeaf.get(d.source);
    const tgt = nameToLeaf.get(d.target);
    if (!src || !tgt) return;
    const y1 = src.y, y2 = tgt.y;
    if (!isFinite(y1) || !isFinite(y2)) return;
    if (Math.abs(y1 - y2) < 0.5) return;
    const color = colorMap[String(d.colorBy == null ? '' : d.colorBy)] || '#cccccc';
    const dPath = (curveAmt < 0.01)
      ? `M ${xStart} ${y1} L ${xStart} ${y2}`
      : `M ${curveStartX} ${y1} C ${xCtrl} ${y1}, ${xCtrl} ${y2}, ${curveEndX} ${y2}`;
    C.el('path', {
      d: dPath, fill: 'none', stroke: color,
      'stroke-width': lineW, opacity: lineOp,
      'stroke-dasharray': dash, 'stroke-linecap': 'round',
      'pointer-events': 'none'
    });
    C.el('path', {
      d: dPath, fill: 'none', stroke: 'transparent',
      'stroke-width': hitW, 'stroke-linecap': 'round',
      'data-connect-line': track.id,
      'pointer-events': 'stroke',
      style: 'cursor:grab'
    });

    if (arrowMode !== 'off') {
      let sdx, sdy, edx, edy;
      if (curveAmt < 0.01) {
        sdx = 0; sdy = y1 - y2;
        edx = 0; edy = y2 - y1;
      } else {
        sdx = dirSign; sdy = 0;
        edx = dirSign; edy = 0;
      }
      if (hasStartArrow) {
        drawArrowHead(xStart, y1, sdx, sdy, arrowSize, color, null);
      }
      if (hasEndArrow) {
        drawArrowHead(xStart, y2, edx, edy, arrowSize, color, null);
      }
    }
  });
}
function drawOneConnectTrackRadial(track, ringStart, ringW, leaves, invert) {
  const colorMap = getConnectColorMap(track);
  const lineOp = track.lineOpacity != null ? Number(track.lineOpacity) : 0.6;
  const dash = track.lineStyle === 'dashed' ? '4 3' : '';

  const nameToLeaf = new Map();
  leaves.forEach(l => {
    if (l.angle == null) return;
    const key = String(l.name || '').trim();
    if (!key) return;
    if (!nameToLeaf.has(key)) nameToLeaf.set(key, l);
  });

  const cx = 470, cy = 380;

  const offset = Number(track.connectOffset) || 0;
  const raw = track.curveInset;
  const curveAmt = (raw != null && raw !== '' && Number.isFinite(Number(raw)))
    ? Math.max(0, Math.min(1, Number(raw))) : 0.65;
  const rEnd = Math.max(0, ringStart + offset);
  // 环形下连线沿弧/放射方向走，同样的像素宽看起来明显更细：
  // 按半径加权（越靠外圈越粗），不反转时再统一加粗一档；只改权重，不改结构。
  const lineW = (Number(track.lineWidth) || 1) * radialLineWeight(rEnd, invert ? 1.5 : 1.9);
  const bandW = Math.max(16, Number(ringW) || 0);
  // 反向布局（树向内生长，中心为空）沿用原来的比例弯曲算法；“反向”开关控制向外/向内凸。
  // 正向布局改走磁力线式折线，这里只需要环带宽度。
  const rCtrl = (invert && !track.connectReverse)
    ? rEnd * (1 - curveAmt)
    : rEnd + bandW * curveAmt;
  const hitW = Math.max(10, lineW + 8);
  const arrowMode = track.connectArrow || 'off';

  const dataArr = Array.isArray(track.data) ? track.data : [];
  dataArr.forEach(d => {
    if (!d || !d.source || !d.target) return;
    const src = nameToLeaf.get(d.source);
    const tgt = nameToLeaf.get(d.target);
    if (!src || !tgt) return;
    const a1 = src.angle, a2 = tgt.angle;
    if (!isFinite(a1) || !isFinite(a2)) return;
    // 角度可能跨 360°，先归一化；跨度超过半圈时改走另一侧（近路），
    // 否则相邻两叶之间的连线会绕着整棵树转一大圈。
    let spanDeg = (((a2 - a1) % 360) + 360) % 360;
    if (spanDeg < 0.01 || spanDeg > 359.99) return;
    let aEnd = a1 + spanDeg, sweep = 1;
    if (spanDeg > 180) { spanDeg = 360 - spanDeg; aEnd = a1 - spanDeg; sweep = 0; }

    const p0 = L.polar(cx, cy, rEnd, a1);
    const p3 = L.polar(cx, cy, rEnd, a2);
    let dPath, startDir, endDir;
    if (!invert) {
      // 正向环形：沿半径抬升到环带外侧 → 沿同心弧绕行 → 沿半径落回终点，
      // 拐角用二次贝塞尔做圆角过渡，线条是连续的弧线而不是折线。
      // 抬升高度随角跨度增大（长连线抬得更高），上限不超过预留环带宽度。
      const liftRatio = curveAmt * (0.35 + 0.65 * Math.min(1, spanDeg / 180));
      const lift = Math.max(3, Math.min(bandW, bandW * liftRatio));
      const rLift = rEnd + lift;
      const dirSign = sweep ? 1 : -1;
      const arcLen = Math.abs(aEnd - a1) * Math.PI / 180 * rLift;
      // 圆角半径（弧长计）：不超过抬升高度的 85%，也不超过弧长的 30%，
      // 保证 A1/p0 之间的直线段与中间的长弧都还剩得下。
      const f = Math.min(lift * 0.9, arcLen * 0.35);
      if (f < 0.6) {
        const pA = L.polar(cx, cy, rLift, a1);
        const pB = L.polar(cx, cy, rLift, aEnd);
        dPath = `M ${p0.x} ${p0.y} L ${pA.x} ${pA.y}`
          + ` A ${rLift} ${rLift} 0 0 ${sweep} ${pB.x} ${pB.y}`
          + ` L ${p3.x} ${p3.y}`;
        startDir = [p0.x - pA.x, p0.y - pA.y];
        endDir = [p3.x - pB.x, p3.y - pB.y];
      } else {
        const fa = f / rLift * 180 / Math.PI;          // 圆角对应的角度
        const a1a = a1, a1b = a1 + dirSign * fa;
        const a2a = aEnd - dirSign * fa, a2b = aEnd;
        const q1 = L.polar(cx, cy, rLift, a1a);        // 拐点 A
        const s1 = L.polar(cx, cy, rLift - f, a1a);    // A 的入点（径向段末端）
        const e1 = L.polar(cx, cy, rLift, a1b);        // A 的出点（弧线起点）
        const s2 = L.polar(cx, cy, rLift, a2a);        // B 的入点（弧线终点）
        const q2 = L.polar(cx, cy, rLift, a2b);        // 拐点 B
        const e2 = L.polar(cx, cy, rLift - f, a2b);    // B 的出点（径向段起点）
        dPath = `M ${p0.x} ${p0.y} L ${s1.x} ${s1.y}`
          + ` Q ${q1.x} ${q1.y} ${e1.x} ${e1.y}`
          + ` A ${rLift} ${rLift} 0 0 ${sweep} ${s2.x} ${s2.y}`
          + ` Q ${q2.x} ${q2.y} ${e2.x} ${e2.y}`
          + ` L ${p3.x} ${p3.y}`;
        startDir = [p0.x - s1.x, p0.y - s1.y];
        endDir = [p3.x - e2.x, p3.y - e2.y];
      }
    } else if (curveAmt < 0.01) {
      dPath = `M ${p0.x} ${p0.y} L ${p3.x} ${p3.y}`;
      startDir = [p0.x - p3.x, p0.y - p3.y];
      endDir = [p3.x - p0.x, p3.y - p0.y];
    } else {
      const cp1 = L.polar(cx, cy, rCtrl, a1);
      const cp2 = L.polar(cx, cy, rCtrl, a2);
      dPath = `M ${p0.x} ${p0.y} C ${cp1.x} ${cp1.y}, ${cp2.x} ${cp2.y}, ${p3.x} ${p3.y}`;
      startDir = [p0.x - cp1.x, p0.y - cp1.y];
      endDir = [p3.x - cp2.x, p3.y - cp2.y];
    }
    const color = colorMap[String(d.colorBy == null ? '' : d.colorBy)] || '#cccccc';

    C.el('path', {
      d: dPath, fill: 'none', stroke: color,
      'stroke-width': lineW, opacity: lineOp,
      'stroke-dasharray': dash, 'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'pointer-events': 'none'
    });
    C.el('path', {
      d: dPath, fill: 'none', stroke: 'transparent',
      'stroke-width': hitW, 'stroke-linecap': 'round',
      'data-connect-line': track.id,
      'pointer-events': 'stroke',
      style: 'cursor:grab'
    });

    if (arrowMode !== 'off') {
      const arrowSize = Math.max(6, Math.min(14, lineW * 4));
      if (arrowMode === 'both') {
        drawArrowHead(p0.x, p0.y, startDir[0], startDir[1], arrowSize, color, null);
      }
      if (arrowMode === 'both' || arrowMode === 'single') {
        drawArrowHead(p3.x, p3.y, endDir[0], endDir[1], arrowSize, color, null);
      }
    }
  });
}
// 环形布局中“开口边缘”的角度：开口 = 360 - arc，居中在 rotation 上，
// 其角度较小的一侧（屏幕上偏左、也是树的逆时针端）就是刻度数字能排进空白的那一侧。
// 开口为 0（满圆）时退回 rotation。
// 轴线紧贴这条边摆放：留出的空隙按“像素”折算成角度（约 7px），
// 与矩形布局里轴线挨着轨道的那点距离相当，半径变大也不会被撑开。
// 注意：这里不含 st.axisRotation —— 那个角度只旋转进化树自身的轴与轴线色带，
// 轨道轴线的位置由“自定义轨道通用设置”里的整体偏移单独控制。
function radialGapEdgeAngle(st, refR, side) {
  const rot = Number(st.rotation) || 0;
  const arcRaw = Number(st.arc);
  const arc = (Number.isFinite(arcRaw) && arcRaw > 0) ? Math.min(360, arcRaw) : 360;
  const openGap = Math.max(0, 360 - arc);
  const right = side === 'right';
  const edge = right ? (rot + openGap / 2) : (rot + 360 - openGap / 2);
  const r = Math.max(80, Number(refR) || 400);
  const insetDeg = Math.min(openGap * 0.35, (7 / r) * 180 / Math.PI);
  return edge + (right ? -insetDeg : insetDeg);
}
// 轨道名所在的边缘，与轴线所在的边缘**互不相干**：轴线可以只在左边缘、名字在右边缘。
// 'left' = 左边缘（名字朝顺时针方向让开轴线）／'right' = 右边缘（朝逆时针方向让开）。
// 兼容旧值：'top' 视作左边缘、'bottom' 视作右边缘。
function radialNameEdge(nameSide) {
  return (nameSide === 'right' || nameSide === 'bottom') ? 'right' : 'left';
}
// 环形布局所有轨道标题共用的“那一条半径”：在名字自己选定的那条边缘上，
// 朝开口内侧贴边排开，因此名字永远落在开口里、不会压到环带。
// 名字与轴线同边时再多让开一个名字宽度，避免压住轴线；名字在对侧时没有轴线可避，
// 偏移归零——否则文字会横跨整个开口，撞到另一端的数值标签。
// 用统一的参考半径折算像素偏移，所有轨道的标题都排在**同一条径向**上，
// 而不是各按自己的半径各偏一点。自定义轨道与分组色带共用这个角度。
function radialTrackTitleAngle(st, refR, fs, side, nameSide) {
  const nameFs = Math.max(6, Number(fs) || 11);
  // 刻度数字也在轴线外侧排，而且偏移随刻度字号增长：名字必须让到它们外面，
  // 否则放大刻度字号后名字会和刻度数字叠在一起。
  const axFs = trackAxisFont(null);
  const tickOuter = Math.max(2.4, axFs * 0.22) + axFs * 0.62 + 2 + axFs * 0.5;
  const nameOffPx = Math.max(9, nameFs * 1.35, tickOuter + nameFs * 0.5 + 4);
  const openGapDeg = Math.max(0, 360 - (Number(st.arc) || 335));
  const maxOff = Math.max(1, openGapDeg * 0.8);
  const baseOff = (nameOffPx / Math.max(40, Number(refR) || 400)) * 180 / Math.PI;
  const edge = radialNameEdge(nameSide);
  const axisEdge = (side === 'right') ? 'right' : 'left';
  const sign = (edge === 'right') ? -1 : 1;
  const off = (edge === axisEdge) ? Math.min(baseOff, maxOff) : 0;
  return radialGapEdgeAngle(st, refR, edge) + sign * off;
}
// 环形布局的轨道标题几何。字号永远不变（统一用轨道名称字号）；
// 默认沿半径排（径向），若文字按径向放不进环带，就把标题原地旋转 90°
// ——锚点仍是同一点、仍从相同的“离轴线的距离”开始，只是改成沿切线排，
// 这样窄轨道也能完整显示标题而不必缩小字号。
// dir = 开口内侧方向（+1 顺时针 / -1 逆时针）：切线排字时朝开口内侧延伸，
// 右边缘（-1）用 end 锚点，文字才不会越过轴线压到环带上。
function radialTrackTitleGeom(st, titleAng, midR, bandW, fs, label, dir) {
  const nameFs = Math.max(6, Number(fs) || 11);
  const angle = Number(titleAng) || 0;
  const inward = (dir === -1) ? -1 : 1;
  let tw = 0;
  try { tw = global.PlotCommon.measureText(String(label || ''), nameFs); } catch (_) {}
  const availLen = Math.max(16, (Number(bandW) || 0) - 4);
  const tangential = tw > availLen;      // 径向放不下 → 转 90°
  let rot;
  if (tangential) {
    rot = angle % 360;                   // 切线方向，从靠近轴线的一端开始写
  } else {
    rot = angle - 90;                    // 径向：文字基线沿半径方向
    while (rot > 90) rot -= 180;
    while (rot < -90) rot += 180;
  }
  return { angle, rot, size: nameFs, anchor: tangential ? (inward < 0 ? 'end' : 'start') : 'middle', tangential };
}
// 环形布局的线宽权重：同样像素宽度的线，在环/放射方向上看起来比直线细，
// 因此按半径补偿——越靠外圈越粗；反向布局越靠近根部越粗。只动权重，不改结构。
function radialLineWeight(r, extra) {
  const st = C.state;
  const inner = Number(global.TreeCommon && global.TreeCommon._radialInnerR) || 0;
  const maxR = Math.max(1, C.radialMaxR(st));
  const t = Math.max(0, Math.min(1, (Math.abs(Number(r) || 0) - inner) / maxR));
  return (Number(extra) || 1) * (0.8 + 0.7 * t);
}
// 环形布局的数值轴：线性布局底部那根“轴线 + 刻度”在环形里对应一条从内向外
// 的半径标尺，位置取轴线角度（与轨道名称同一条半径），刻度值沿半径排布。
// opts.block = { from, to }：让开轨道名称所占的半径区间（轴线断开、该区间的数字跳过）。
function drawRadialValueAxis(cx, cy, angDeg, rFrom, rTo, ticks, opts) {
  const o = opts || {};
  const r0 = Math.min(rFrom, rTo), r1 = Math.max(rFrom, rTo);
  if (!(r1 - r0 > 0.5)) return;
  const col = o.lineColor || trackAxisColor();
  const lw = (o.lineWidth != null) ? o.lineWidth : trackAxisWidth();
  const fs = Math.max(5, Number(o.fontSize) || 10);
  const tickLen = trackAxisTickLen(fs);
  // 刻度数字整块排在轴线外侧：先让出刻度线长度，再按字号留出文字高度，
  // 字号调大后数字不会压在轴线上。
  const labelOff = tickLen + fs * 0.62 + 2;
  const rad = (angDeg - 90) * Math.PI / 180;
  const tx = -Math.sin(rad), ty = Math.cos(rad);   // 切线方向（角度增大）：数字贴着轴线一侧排
  const sideDir = (o.dir === -1) ? -1 : 1;         // 朝开口内侧：右边缘为 -1（逆时针）
  const block = o.block;
  const hasBlock = !!(block && block.to > block.from);
  const seg = (ra, rb) => {
    if (rb - ra < 0.3) return;
    const pa = L.polar(cx, cy, ra, angDeg), pb = L.polar(cx, cy, rb, angDeg);
    C.el('line', {
      x1: pa.x, y1: pa.y, x2: pb.x, y2: pb.y,
      stroke: col, 'stroke-width': lw, 'pointer-events': 'none'
    });
  };
  if (hasBlock) {
    seg(r0, Math.max(r0, Math.min(block.from, r1)));
    seg(Math.min(r1, Math.max(block.to, r0)), r1);
  } else seg(r0, r1);
  let rot = angDeg;
  while (rot > 90) rot -= 180;
  while (rot < -90) rot += 180;
  // 字号很大时同一根轴上的数字会互相压住：按半径顺序排，放不下的那条只画刻度不写数字。
  const placed = [];
  (ticks || []).forEach(t => {
    if (!t) return;
    const r = Number(t.r);
    if (!Number.isFinite(r) || r < r0 - 0.2 || r > r1 + 0.2) return;
    const p = L.polar(cx, cy, r, angDeg);
    // 刻度线只朝刻度数字那一侧伸，不再跨过轴线两边
    C.el('line', {
      x1: p.x, y1: p.y,
      x2: p.x + tx * tickLen * sideDir, y2: p.y + ty * tickLen * sideDir,
      stroke: col, 'stroke-width': lw, 'pointer-events': 'none'
    });
    if (o.showLabels === false) return;
    if (hasBlock && r > block.from && r < block.to) return;
    const label = (t.label != null) ? String(t.label) : '';
    if (!label) return;
    const lx = p.x + tx * labelOff * sideDir, ly = p.y + ty * labelOff * sideDir;
    const half = fs * 0.62;
    let clash = false;
    for (let i = 0; i < placed.length; i++) {
      if (r + half + 2 > placed[i][0] && r - half - 2 < placed[i][1]) { clash = true; break; }
    }
    if (clash) return;
    placed.push([r - half, r + half]);
    const anchor = ((sideDir * ((Math.cos(rot * Math.PI / 180) * Math.cos(angDeg * Math.PI / 180)
      + Math.sin(rot * Math.PI / 180) * Math.sin(angDeg * Math.PI / 180)) >= 0 ? 1 : -1)) > 0) ? 'start' : 'end';
    TT.draw(null, lx, ly, label, o.style, {
      'text-anchor': anchor, 'dominant-baseline': 'middle',
      transform: `rotate(${rot} ${lx} ${ly})`, 'pointer-events': 'none'
    });
  });
}
function barDomain(track, leaves, percent) {
  const allVals = leaves.map(l => {
    const raw = datasetValue(track, l);
    if (raw == null) return [];
    return String(raw).split(',').map(parseFloat).filter(Number.isFinite);
  });
  const isStack = track.type === 'stackedbar';
  const sums = allVals.map(v => v.reduce((a, b) => a + Math.max(0, b), 0));
  const flat = allVals.flat();
  let mn = track.axisMin, mx = track.axisMax;
  if (percent && isStack) { mn = Number.isFinite(mn) ? mn : 0; mx = Number.isFinite(mx) ? mx : 100; }
  else {
    if (!Number.isFinite(mn)) mn = Math.min(0, ...(isStack ? sums : flat));
    if (!Number.isFinite(mx)) mx = Math.max(...(isStack ? sums : flat));
  }
  if (track.type === 'bar') {
    const ax = Number(track.barAxisValue) || 0;
    if (mn > ax) mn = ax;
    if (mx < ax) mx = ax;
  }
  if (mn === mx) mx = mn + 1;
  return { mn, mx };
}

function drawStackedBarAdvanced(track, x, w, leaves, rowOf, invert) {
  const { mn, mx } = barDomain(track, leaves, track.percentMode);
  const range = mx - mn || 1;
  const pos = v => invert ? (x + w - (v - mn) / range * w) : (x + (v - mn) / range * w);
  const cols = global.TreePalette.getCategoricalScheme(track.palette || 'tableau10');
  const colorFor = (col, i) => (track.columnColors && track.columnColors[col]) || cols[i % cols.length];
  const yTop = Math.min(...leaves.map(l => rowOf(l).top));
  const yBottom = Math.max(...leaves.map(l => rowOf(l).bottom));
  const sampleRow = rowOf(leaves[0]);
  const rowHeight = sampleRow.bottom - sampleRow.top;
  const h = Math.min(rowHeight, track.barWidth || 12);
  leaves.forEach(l => {
    const raw = datasetValue(track, l);
    if (raw == null || raw === '') return;
    let vals = String(raw).split(',').map(parseFloat);
    if (!vals.length) return;
    if (track.percentMode) {
      const tot0 = vals.reduce((a, b) => a + (Number.isFinite(b) ? Math.max(0, b) : 0), 0) || 1;
      vals = vals.map(v => Number.isFinite(v) ? Math.max(0, v) / tot0 * 100 : 0);
    }
    const row = rowOf(l);
    const cy = (row.top + row.bottom) / 2;
    let cursor = pos(mn);
    let cum = 0;
    vals.forEach((v, i) => {
      const nextVal = cum + (Number.isFinite(v) ? Math.max(0, v) : 0);
      const nextPos = pos(mn + nextVal);
      const segStart = Math.min(cursor, nextPos);
      const segWidth = Math.abs(nextPos - cursor);
      C.el('rect', { x: segStart, y: cy - h / 2, width: Math.max(0, segWidth), height: h, fill: colorFor(track.columns[i], i) });
      cursor = nextPos; cum = nextVal;
    });
  });
  const ff = fontFam();
  const ts = trackTextStyle(track);
  const fs = trackAxisFont(track);
  if (track.showBox) {
    const yAxis = trackAxisOnTop() ? (yTop - 24 - fs - trackAxisGapDelta()) : (yBottom + 24 + fs + trackAxisGapDelta());
    C.el('rect', { x, y: trackAxisOnTop() ? yAxis : yTop, width: w, height: Math.abs(yAxis - yTop), fill: 'none', stroke: track.boxColor || '#bbb', 'stroke-width': Number(track.boxWidth) || 0.5, 'stroke-dasharray': track.boxDashed ? '4 3' : '' });
  }
  const yAxis = trackAxisY(yTop, yBottom);
  C.el('line', { x1: x, y1: yAxis, x2: x + w, y2: yAxis, stroke: trackAxisColor(), 'stroke-width': trackAxisWidth() });
  const baseX = pos(mn);
  C.el('line', { x1: baseX, y1: trackAxisOnTop() ? yBottom : yTop, x2: baseX, y2: yAxis, stroke: trackAxisColor(), 'stroke-width': trackAxisWidth() });
  if (track.showAxisNumbers) {
    const interval = track.axisInterval || (mx - mn) / 2;
    const ticks = [];
    const start = Math.ceil(mn / interval) * interval;
    for (let v = start; v <= mx + 1e-9; v += interval) ticks.push(v);
    const tickStyle = trackAxisStyle(ff, fs);
    ticks.forEach(v => {
      const px = pos(v);
      C.el('line', { x1: px, y1: yAxis, x2: px, y2: yAxis + trackAxisTickLen(fs) * trackAxisTickDir(), stroke: trackAxisColor(), 'stroke-width': trackAxisWidth() });
      TT.draw(null, px, trackAxisLabelY(yAxis, fs), track.percentMode ? v.toFixed(0) + '%' : Number(v.toFixed(2)), tickStyle, { 'text-anchor': 'middle' });
    });
  }
}

function drawBarTrackAdvanced(track, x, w, leaves, rowOf, invert) {
  const { mn, mx } = barDomain(track, leaves, false);
  const axVal = Number(track.barAxisValue) || 0;
  const range = mx - mn || 1;
  const pos = v => invert ? (x + w - (v - mn) / range * w) : (x + (v - mn) / range * w);
  const ff = fontFam();
  const ts = trackTextStyle(track);
  const colorMap = getTrackColorMap(track);
  const yTop = Math.min(...leaves.map(l => rowOf(l).top));
  const yBottom = Math.max(...leaves.map(l => rowOf(l).bottom));
  const sampleRow = rowOf(leaves[0]);
  const rowHeight = sampleRow.bottom - sampleRow.top;
  const barW = Math.max(1, Math.min(Number(track.barWidth) || rowHeight * 0.6, 40));
  const fs = Math.max(6, Number(ts.fontSize) || 10);
  const valStyle = TT.fromParts({ font: ff, size: fs, color: ts.color || '#333', bold: ts.bold });
  const tickFs = trackAxisFont(track);
  const tickStyle = trackAxisStyle(ff, tickFs);
  const baseX = pos(axVal);
  if (track.showBox) {
    const yAxis = trackAxisOnTop() ? (yTop - 24 - fs - trackAxisGapDelta()) : (yBottom + 24 + fs + trackAxisGapDelta());
    C.el('rect', { x, y: trackAxisOnTop() ? yAxis : yTop, width: w, height: Math.abs(yAxis - yTop), fill: 'none', stroke: track.boxColor || '#bbb', 'stroke-width': Number(track.boxWidth) || 0.5, 'stroke-dasharray': track.boxDashed ? '4 3' : '' });
  }
  leaves.forEach(l => {
    const v = parseFloat(datasetValue(track, l)); if (!Number.isFinite(v)) return;
    const vx = pos(v);
    const barLen = Math.abs(vx - baseX);
    const rectX = Math.min(vx, baseX);
    C.el('rect', {
      x: rectX, y: l.y - barW / 2, width: Math.max(0.5, barLen), height: barW,
      fill: barColorOf(track, l, colorMap),
      stroke: track.barOutlineWidth > 0 ? track.barOutlineColor : 'none',
      'stroke-width': track.barOutlineWidth || 0,
      'stroke-dasharray': (track.barOutlineWidth > 0 && track.barOutlineDashed) ? '4 3' : ''
    });
    if (track.showValues) {
      const textX = invert ? (vx - 4) : (vx + 4);
      TT.draw(null, textX, l.y + fs * 0.34, Number(v).toFixed(2), valStyle, { 'text-anchor': invert ? 'end' : 'start' });
    }
  });
  const yAxis = trackAxisY(yTop, yBottom);
  C.el('line', { x1: x, y1: yAxis, x2: x + w, y2: yAxis, stroke: trackAxisColor(), 'stroke-width': trackAxisWidth() });
  C.el('line', { x1: baseX, y1: trackAxisOnTop() ? yBottom : yTop, x2: baseX, y2: yAxis, stroke: trackAxisColor(), 'stroke-width': trackAxisWidth() });
  if (track.showAxisNumbers) {
    const interval = track.axisInterval || (mx - mn) / 2;
    const ticks = [];
    const start = Math.ceil(mn / interval) * interval;
    for (let v = start; v <= mx + 1e-9; v += interval) ticks.push(v);
    ticks.forEach(v => {
      const px = pos(v);
      C.el('line', { x1: px, y1: yAxis, x2: px, y2: yAxis + trackAxisTickLen(tickFs) * trackAxisTickDir(), stroke: trackAxisColor(), 'stroke-width': trackAxisWidth() });
      TT.draw(null, px, trackAxisLabelY(yAxis, tickFs), Number(v.toFixed(2)), tickStyle, { 'text-anchor': 'middle' });
    });
  }
  (track.refLines || []).forEach(rl => {
    if (!Number.isFinite(Number(rl.value))) return;
    const px = pos(Number(rl.value));
    C.el('line', { x1: px, y1: yTop, x2: px, y2: yBottom, stroke: rl.color || '#e74c3c', 'stroke-width': Number(rl.width) || 1, 'stroke-dasharray': rl.dashed ? '4 3' : '' });
  });
}

function drawGroupedBarAdvanced(track, x, w, leaves, rowOf, invert) {
  const cols = track.columns || [];
  if (!cols.length) return;
  const N = cols.length;
  const { mn, mx } = barDomain(track, leaves, false);
  const range = mx - mn || 1;
  const pos = v => invert ? (x + w - (v - mn) / range * w) : (x + (v - mn) / range * w);
  const ff = fontFam();
  const yTop = Math.min(...leaves.map(l => rowOf(l).top));
  const yBottom = Math.max(...leaves.map(l => rowOf(l).bottom));
  const sampleRow = rowOf(leaves[0]);
  const rowHeight = sampleRow.bottom - sampleRow.top;
  const barH = (rowHeight * 0.85) / N;
  const palette = global.TreePalette.getCategoricalScheme(track.palette || 'tableau10');
  const colorFor = (col, i) => (track.columnColors && track.columnColors[col]) || palette[i % palette.length];
  const ts = trackTextStyle(track);
  const fs = Math.max(6, Number(ts.fontSize) || 10);
  const tickFs = trackAxisFont(track);
  const tickStyle = trackAxisStyle(ff, tickFs);
  if (track.showBox) {
    const yAxis = trackAxisOnTop() ? (yTop - 24 - tickFs - trackAxisGapDelta()) : (yBottom + 24 + tickFs + trackAxisGapDelta());
    C.el('rect', { x, y: trackAxisOnTop() ? yAxis : yTop, width: w, height: Math.abs(yAxis - yTop), fill: 'none', stroke: track.boxColor || '#bbb', 'stroke-width': Number(track.boxWidth) || 0.5, 'stroke-dasharray': track.boxDashed ? '4 3' : '' });
  }
  const baseX = pos(mn);
  leaves.forEach(l => {
    const raw = datasetValue(track, l);
    if (raw == null || raw === '') return;
    const vals = String(raw).split(',').map(parseFloat);
    const row = rowOf(l);
    const cy = (row.top + row.bottom) / 2;
    const startY = cy - (barH * N) / 2;
    vals.forEach((v, i) => {
      if (!Number.isFinite(v) || i >= N) return;
      const vx = pos(v);
      const barLen = Math.abs(vx - baseX);
      const rectX = Math.min(vx, baseX);
      const rectY = startY + i * barH;
      C.el('rect', {
        x: rectX, y: rectY + barH * 0.1, width: Math.max(0.5, barLen), height: barH * 0.8,
        fill: colorFor(cols[i], i),
        stroke: track.barOutlineWidth > 0 ? track.barOutlineColor : 'none',
        'stroke-width': track.barOutlineWidth || 0,
        'stroke-dasharray': (track.barOutlineWidth > 0 && track.barOutlineDashed) ? '4 3' : ''
      });
    });
  });
  const yAxis = trackAxisY(yTop, yBottom);
  C.el('line', { x1: x, y1: yAxis, x2: x + w, y2: yAxis, stroke: trackAxisColor(), 'stroke-width': trackAxisWidth() });
  C.el('line', { x1: baseX, y1: trackAxisOnTop() ? yBottom : yTop, x2: baseX, y2: yAxis, stroke: trackAxisColor(), 'stroke-width': trackAxisWidth() });
  if (track.showAxisNumbers) {
    const interval = track.axisInterval || (mx - mn) / 2;
    const ticks = [];
    const start = Math.ceil(mn / interval) * interval;
    for (let v = start; v <= mx + 1e-9; v += interval) ticks.push(v);
    ticks.forEach(v => {
      const px = pos(v);
      C.el('line', { x1: px, y1: yAxis, x2: px, y2: yAxis + trackAxisTickLen(tickFs) * trackAxisTickDir(), stroke: trackAxisColor(), 'stroke-width': trackAxisWidth() });
      TT.draw(null, px, trackAxisLabelY(yAxis, tickFs), Number(v.toFixed(2)), tickStyle, { 'text-anchor': 'middle' });
    });
  }
  (track.refLines || []).forEach(rl => {
    if (!Number.isFinite(Number(rl.value))) return;
    const px = pos(Number(rl.value));
    C.el('line', { x1: px, y1: yTop, x2: px, y2: yBottom, stroke: rl.color || '#e74c3c', 'stroke-width': Number(rl.width) || 1, 'stroke-dasharray': rl.dashed ? '4 3' : '' });
  });
}
function computeBubbleDomain(track, leaves) {
  const allNums = [];
  const arr = leaves || (C.getRoot() ? T.visibleLeaves(C.getRoot()) : []);
  arr.forEach(l => {
    const raw = datasetValue(track, l);
    if (raw == null || raw === '') return;
    String(raw).split(',').forEach(s => { const v = parseFloat(s); if (Number.isFinite(v)) allNums.push(v); });
  });
  let mn = (track.bubbleMin != null && Number.isFinite(Number(track.bubbleMin))) ? Number(track.bubbleMin) : (allNums.length ? Math.min(...allNums) : 0);
  let mx = (track.bubbleMax != null && Number.isFinite(Number(track.bubbleMax))) ? Number(track.bubbleMax) : (allNums.length ? Math.max(...allNums) : 1);
  if (mn === mx) mx = mn + 1;
  return { min: mn, max: mx };
}
function drawBubbleTrackRect(track, x, w, leaves, rowOf) {
  const cols = track.columns || [];
  if (!cols.length) return;
  const N = cols.length;
  const gap = Math.max(0, Number(track.cellGap) || 0);
  const cellW = Math.max(2, (w - gap * (N - 1)) / N);
  const ff = C.state.fontFamily || 'Times New Roman';

  const allNums = [];
  leaves.forEach(l => {
    const raw = datasetValue(track, l);
    if (raw == null || raw === '') return;
    String(raw).split(',').forEach(s => { const v = parseFloat(s); if (Number.isFinite(v)) allNums.push(v); });
  });
  let gMin = (track.bubbleMin != null && Number.isFinite(Number(track.bubbleMin))) ? Number(track.bubbleMin) : (allNums.length ? Math.min(...allNums) : 0);
  let gMax = (track.bubbleMax != null && Number.isFinite(Number(track.bubbleMax))) ? Number(track.bubbleMax) : (allNums.length ? Math.max(...allNums) : 1);
  if (gMin === gMax) gMax = gMin + 1;

  const palette = global.TreePalette.getCategoricalScheme(track.palette || 'tableau10');
  const colorFor = (col, i) => (track.columnColors && track.columnColors[col]) || palette[i % palette.length];

  const yTop = Math.min(...leaves.map(l => rowOf(l).top));
  const yBot = Math.max(...leaves.map(l => rowOf(l).bottom));

  if (track.bubbleShowGrid) {
    const gC = track.bubbleGridColor || '#dddddd';
    const gW = Math.max(0.5, Number(track.bubbleGridWidth) || 1);
    const gD = track.bubbleGridDashed ? '4 3' : '';
    for (let i = 0; i < N; i++) {
      const cx = x + i * (cellW + gap) + cellW / 2;
      C.el('line', { x1: cx, y1: yTop, x2: cx, y2: yBot, stroke: gC, 'stroke-width': gW, 'stroke-dasharray': gD, 'pointer-events': 'none' });
    }
  }

  const shapeStyle = trackShapeStyle(track);
  const shape = shapeStyle.shape || track.shape || 'circle';
  const fixedMode = (track.bubbleSizeMode === 'fixed');
  const fixedSize = Math.max(1, Number(track.bubbleFixedSize) || 5);
  const minSize = Math.max(1, Number(track.bubbleMinSize) || 2);
  const maxSize = Math.max(minSize, Number(track.bubbleMaxSize) || 10);
  const showVals = !!track.bubbleShowValues;
  const fs = Math.max(5, Number(track.bubbleValueFontSize) || 9);
  const dec = Math.max(0, Math.min(6, Number(track.bubbleValueDecimals) || 2));
  const vStyle = TT.fromParts({ font: ff, size: fs, color: track.bubbleValueColor || '#333333', bold: track.bubbleValueBold !== false });

  leaves.forEach(l => {
    const raw = datasetValue(track, l);
    if (raw == null || raw === '') return;
    const vals = String(raw).split(',').map(parseFloat);
    const row = rowOf(l);
    const cy = (row.top + row.bottom) / 2;
    vals.forEach((v, i) => {
      if (!Number.isFinite(v) || i >= N) return;
      const cx = x + i * (cellW + gap) + cellW / 2;
      let size;
      if (fixedMode) size = fixedSize;
      else {
        const t = Math.max(0, Math.min(1, (v - gMin) / (gMax - gMin)));
        size = minSize + t * (maxSize - minSize);
      }
      const fill = colorFor(cols[i], i);
      drawTrackSymbol(shape, cx, cy, size, fill, shapeStyle.strokeColor, shapeStyle.strokeWidth, null, shapeStyle.fillOpacity);
      if (showVals) {
        TT.draw(null, cx, cy + fs * 0.34, Number(v).toFixed(dec), vStyle, { 'text-anchor': 'middle', 'pointer-events': 'none' });
      }
    });
  });

  const colCenters = cols.map((c, i) => x + i * (cellW + gap) + cellW / 2);
  drawColumnLabelsRect(track, cols, colCenters, yTop, yBot);
}
function heatValueText(track, v) {
  const d = Number.isFinite(Number(track.heatValueDecimals)) ? Math.max(0, Math.min(6, Number(track.heatValueDecimals))) : 2;
  return Number.isFinite(v) ? v.toFixed(d) : '';
}
// 多列热图 / 点阵图的列名：矩形布局下跟着轴线走（轴线在下侧就写在下方，在上侧就写在上方）。
function drawColumnLabelsRect(track, cols, centers, yTop, yBot) {
  if (track.showColLabels === false || !cols || !cols.length) return;
  const fs = Math.max(6, Number(track.colLabelFontSize) || 10);
  const offset = Number(track.colLabelOffset) || 6;
  const color = track.colLabelColor || '#333333';
  const vertical = (track.colLabelOrientation || 'vertical') === 'vertical';
  const ff = C.state.fontFamily || 'Times New Roman';
  const onTop = trackAxisOnTop();
  const yAnchor = onTop ? (yTop - offset - trackAxisGapDelta()) : (yBot + offset + trackAxisGapDelta());
  // 列名的字重与轴线刻度统一，不再单独设一套
  const style = TT.fromParts({ font: ff, size: fs, bold: trackAxisBold(), italic: trackAxisItalic(), color });
  cols.forEach((col, i) => {
    const anchorX = centers[i];
    if (anchorX == null || !Number.isFinite(anchorX)) return;
    if (vertical) {
      TT.draw(null, anchorX, yAnchor, col, style, {
        'text-anchor': onTop ? 'start' : 'end', 'dominant-baseline': 'middle',
        transform: `rotate(-90 ${anchorX} ${yAnchor})`
      });
    } else {
      TT.draw(null, anchorX, yAnchor, col, style, {
        'text-anchor': 'middle', 'dominant-baseline': onTop ? 'auto' : 'hanging'
      });
    }
  });
}
// 环形布局的列名：列沿半径排列，列名写在轴线一侧（开口内），随轴线位置左右切换。
function drawColumnLabelsRadial(track, cols, ringStart, ringW, isInv, angleDeg, dirSign, cx, cy) {
  if (track.showColLabels === false || !cols || !cols.length) return;
  const N = cols.length;
  if (!(N > 0) || !(ringW > 0.5)) return;
  const fs = Math.max(6, Number(track.colLabelFontSize) || 10);
  const offset = Math.max(0, Number(track.colLabelOffset) || 6);
  const color = track.colLabelColor || '#333333';
  const cellW = ringW / N;
  const refR = Math.max(40, ringStart + ringW / 2);
  const offDeg = ((offset + fs * 0.55) / refR) * 180 / Math.PI;
  const ang = angleDeg + (dirSign === -1 ? -offDeg : offDeg);
  let rot = angleDeg;
  while (rot > 90) rot -= 180;
  while (rot < -90) rot += 180;
  const along = (Math.cos(rot * Math.PI / 180) * Math.cos(angleDeg * Math.PI / 180)
    + Math.sin(rot * Math.PI / 180) * Math.sin(angleDeg * Math.PI / 180)) >= 0 ? 1 : -1;
  const anchor = (dirSign * along > 0) ? 'start' : 'end';
  const ocx = Number.isFinite(cx) ? cx : 470, ocy = Number.isFinite(cy) ? cy : 380;
  const style = TT.fromParts({ font: fontFam(), size: fs, bold: trackAxisBold(), italic: trackAxisItalic(), color });
  cols.forEach((col, i) => {
    const r = isInv ? (ringStart + ringW - (i + 0.5) * cellW) : (ringStart + (i + 0.5) * cellW);
    const p = L.polar(ocx, ocy, r, ang);
    TT.draw(null, p.x, p.y, col, style, {
      'text-anchor': anchor, 'dominant-baseline': 'middle',
      'pointer-events': 'none', transform: `rotate(${rot} ${p.x} ${p.y})`
    });
  });
}
function heatColorContext(track, leaves) {
  const cols = track.type === 'heatstrip' ? [''] : (track.columns || []);
  const nCols = Math.max(1, cols.length);
  const rawRows = leaves.map(l => {
    if (track.type === 'heatstrip') return [parseFloat(datasetValue(track, l))];
    const raw = datasetValue(track, l);
    const parts = String(raw == null ? '' : raw).split(',').map(parseFloat);
    return Array.from({ length: nCols }, (_, i) => Number.isFinite(parts[i]) ? parts[i] : NaN);
  });
  let method = track.heatNormalize || 'none';
  let dir = track.heatNormDirection === 'row' ? 'row' : 'col';
  if (method === 'zrow') { method = 'zscore'; dir = 'row'; }
  else if (method === 'zcol') { method = 'zscore'; dir = 'col'; }
  else if (method === 'mmrow') { method = 'minmax'; dir = 'row'; }
  else if (method === 'mmcol') { method = 'minmax'; dir = 'col'; }
  const single = track.type === 'heatstrip';
  if (single) dir = 'col';
  const values = rawRows.map(r => r.slice());
  if (method !== 'none') {
    const byRow = dir === 'row';
    const sampleStd = track.heatNormStd !== 'population';
    const len = byRow ? values.length : nCols;
    for (let idx = 0; idx < len; idx++) {
      const line = byRow ? values[idx] : values.map(r => r[idx]);
      const finite = line.filter(Number.isFinite);
      if (!finite.length) continue;
      const n = finite.length;
      const mean = finite.reduce((a, b) => a + b, 0) / n;
      const mn0 = Math.min(...finite), mx0 = Math.max(...finite);
      const range = mx0 - mn0;
      const sum = finite.reduce((a, b) => a + b, 0);
      let std = 0;
      if (method === 'zscore' || method === 'pareto') {
        const denom = (sampleStd && n > 1) ? n - 1 : n;
        std = Math.sqrt(finite.reduce((a, b) => a + (b - mean) * (b - mean), 0) / denom);
      }
      line.forEach((v, k) => {
        if (!Number.isFinite(v)) return;
        let out;
        if (method === 'minmax') out = range === 0 ? 0 : (v - mn0) / range;
        else if (method === 'zscore') out = std === 0 ? 0 : (v - mean) / std;
        else if (method === 'mean') out = range === 0 ? 0 : (v - mean) / range;
        else if (method === 'pareto') out = std === 0 ? 0 : (v - mean) / Math.sqrt(std);
        else if (method === 'center') out = v - mean;
        else if (method === 'relative') out = sum === 0 ? 0 : v / sum;
        else out = v;
        if (byRow) values[idx][k] = out; else values[k][idx] = out;
      });
    }
  }
  const all = values.flat().filter(Number.isFinite);
  const gMinRaw = track.gradientMin, gMaxRaw = track.gradientMax;
  let mn = (gMinRaw !== null && gMinRaw !== '' && Number.isFinite(Number(gMinRaw))) ? Number(gMinRaw) : (all.length ? Math.min(...all) : 0);
  let mx = (gMaxRaw !== null && gMaxRaw !== '' && Number.isFinite(Number(gMaxRaw))) ? Number(gMaxRaw) : (all.length ? Math.max(...all) : 1);
  if (mn === mx) mx = mn + 1;
  const valuesByLeaf = new Map(), rawByLeaf = new Map();
  leaves.forEach((l, i) => { valuesByLeaf.set(l, values[i]); rawByLeaf.set(l, rawRows[i]); });
  return { mn, mx, valuesByLeaf, rawByLeaf, nCols };
}
function drawMultiHeatmapRect(track, x, w, leaves, rowOf) {
  const cols = track.columns || [];
  if (!cols.length) return;
  const N = cols.length;
  const cellW = w / N;
  const ctx = heatColorContext(track, leaves);
  const gMin = ctx.mn, gMax = ctx.mx;
  const valueStyle = TT.fromParts({ font: C.state.fontFamily || 'Times New Roman', size: Math.max(5, Number(track.heatValueFontSize) || 8), bold: !!track.heatValueBold, italic: !!track.heatValueItalic, color: track.heatValueColor || '#222222' });
  const bs = trackBorderStyle(track);
  const showBorder = (track.showBorder !== false) && bs.strokeWidth > 0;
  const stroke = showBorder ? bs.stroke : 'none';
  const sw = showBorder ? bs.strokeWidth : 0;
  const dashArr = showBorder ? SS.dashArrayOf(bs) : '';
  const opa = showBorder ? bs.opacity : 1;
  leaves.forEach(l => {
    const vals = ctx.valuesByLeaf.get(l) || [];
    const raws = ctx.rawByLeaf.get(l) || [];
    const row = rowOf(l);
    vals.forEach((v, i) => {
      if (!Number.isFinite(v) || i >= N) return;
      let t = (v - gMin) / (gMax - gMin);
      if (track.gradientReverse) t = 1 - t;
      const fill = sampleTrackColor(track, t);
      const attrs = { x: x + i * cellW, y: row.top, width: cellW, height: Math.max(1, row.bottom - row.top), fill };
      if (showBorder) { attrs.stroke = stroke; attrs["stroke-width"] = sw; attrs["stroke-dasharray"] = dashArr; attrs["stroke-opacity"] = opa; }
      C.el('rect', attrs);
      if (track.heatShowValues && Number.isFinite(raws[i])) {
        TT.draw(null, x + (i + 0.5) * cellW, (row.top + row.bottom) / 2, heatValueText(track, raws[i]), valueStyle, { 'text-anchor': 'middle', 'dominant-baseline': 'middle', 'pointer-events': 'none' });
      }
    });
  });
  const colCenters = cols.map((c, i) => x + (i + 0.5) * cellW);
  const yTopCells = Math.min(...leaves.map(l => rowOf(l).top));
  const yBotCells = Math.max(...leaves.map(l => rowOf(l).bottom));
  drawColumnLabelsRect(track, cols, colCenters, yTopCells, yBotCells);
}
// 箭头几何：返回 { tri, body }（像素）。箭头长度同时充当矩形段的最小长度：
// 矩形段短于箭头长度时，整条只用三角形表示（总长仍等于区间长度，不额外延长）。
function featureLinkGeneSet(track) {
  const raw = String(track.featureLinkGenes == null ? '' : track.featureLinkGenes).trim();
  if (!raw) return null;
  const set = new Set();
  raw.split(/[,，]/).forEach(s => { const v = s.trim(); if (v) set.add(v); });
  return set.size ? set : null;
}
function featureLinkFill(track, name, colorMap) {
  const mode = String(track.featureLinkColorMode || 'palette');
  if (mode === 'uniform') {
    const c = track.featureLinkColor;
    return (typeof c === 'string' && c) ? c : '#4DBBD5';
  }
  return colorOf(track, name, colorMap);
}
function featureLinkOpacityOf(track) {
  const v = Number(track.featureLinkOpacity);
  return Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0.35;
}
function featureLinkCurveOf(track) {
  const v = Number(track.featureLinkCurve);
  return Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0.5;
}
// 矩形：把相邻两行同名结构域用一条带子连起来。
// 端点沿色块真实轮廓取样：平边一侧贴整条边（上一块下边→下一块上边），
// 箭头一侧沿三角斜边收窄到尖端，两种边界由同一条带子同时照顾。
function featureLinkEdgeY(box, x, face) {
  const edge = face > 0 ? box.b : box.t;
  if (!box.arrow) return edge;
  const tip = box.tip, base = box.base;
  if (!(Math.abs(tip - base) > 1e-6)) return edge;
  const inArrow = base < tip ? x > base : x < base;
  if (!inArrow) return edge;
  const t = Math.max(0, Math.min(1, (tip - x) / (tip - base)));
  return box.y + (edge - box.y) * t;
}
function featureLinkEdgePts(box, face) {
  const f = box.arrow
    ? Math.max(0, Math.min(1, (box.base - box.l) / Math.max(1e-6, box.r - box.l)))
    : 0.5;
  return [box.l, box.l + (box.r - box.l) * f, box.r]
    .map(x => ({ x, y: featureLinkEdgeY(box, x, face) }));
}
function drawFeatureLinkRect(parent, a, b, fill, opacity, curve) {
  const faceA = b.y >= a.y ? 1 : -1;
  const pa = featureLinkEdgePts(a, faceA);
  const pb = featureLinkEdgePts(b, -faceA);
  const bend = (p, q) => {
    const cc = (q.y - p.y) * curve * 0.5;
    return ` C ${p.x} ${p.y + cc} ${q.x} ${q.y - cc} ${q.x} ${q.y}`;
  };
  const d = `M ${pa[0].x} ${pa[0].y}` + bend(pa[0], pb[0])
    + ` L ${pb[1].x} ${pb[1].y} L ${pb[2].x} ${pb[2].y}`
    + bend(pb[2], pa[2])
    + ` L ${pa[1].x} ${pa[1].y} L ${pa[0].x} ${pa[0].y} Z`;
  C.el('path', { d, fill, opacity, 'pointer-events': 'none' }, parent);
}
// 环形：沿半径范围把相邻两行同名结构域连成一段环带（不跨越开口缺口）。
function drawFeatureLinkRadial(parent, cx, cy, aL, aR, rInA, rOutA, rInB, rOutB, fill, opacity, curve) {
  if (!(Math.abs(aR - aL) > 0.01)) return;
  // 两端各按自己的厚度成型，中间靠贝塞尔过渡，因此不再要求两个径向区间相交
  // （同名结构域在不同行可以落在不同半径上）。
  if (!(rOutA - rInA > 0.01) || !(rOutB - rInB > 0.01)) return;
  const t = Math.max(0, Math.min(1, Number(curve) || 0));
  const mid = (aL + aR) / 2;
  // 端点是“枝干延长线（叶子的径向线）与结构域块的交线段”，
  // 即两条径向线段；带子的边按曲率在“直线弦”与“沿环带弯”之间过渡。
  const p0 = L.polar(cx, cy, rInA, aL), p1 = L.polar(cx, cy, rInB, aR);
  const p2 = L.polar(cx, cy, rOutB, aR), p3 = L.polar(cx, cy, rOutA, aL);
  // 曲率 0 时控制点落在弦中点上（直边），1 时落在环带的中点角上（随环带弯）
  const mixPt = (a, b, q) => {
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    return { x: mx + (q.x - mx) * t, y: my + (q.y - my) * t };
  };
  const arcIn = L.polar(cx, cy, (rInA + rInB) / 2, mid);
  const arcOut = L.polar(cx, cy, (rOutA + rOutB) / 2, mid);
  const cIn = mixPt(p0, p1, arcIn);
  const cOut = mixPt(p3, p2, arcOut);
  const d = `M ${p0.x} ${p0.y} Q ${cIn.x} ${cIn.y} ${p1.x} ${p1.y}`
    + ` L ${p2.x} ${p2.y} Q ${cOut.x} ${cOut.y} ${p3.x} ${p3.y} Z`;
  C.el('path', { d, fill, opacity, 'pointer-events': 'none' }, parent);
}
// 箭头长度的默认上限（px）：默认取“区块较短边的一半”，再压到这以内，
// 否则厚块会带出一个很长的三角，看着不像箭头。
const FEATURE_ARROW_MAX = 24;
function featureArrowGeom(track, span, thick) {
  const total = Math.max(0, Number(span) || 0);
  if (!(total > 0)) return { tri: 0, body: 0 };
  let a = Number(track.featureArrowSize);
  if (!Number.isFinite(a) || a <= 0) {
    // 留空=自动：取长度与厚度中较短者的一半，并受 FEATURE_ARROW_MAX 封顶
    const shortSide = Math.min(total, Math.max(1, Number(thick) || 1));
    a = Math.max(1, Math.min(shortSide * 0.5, FEATURE_ARROW_MAX));
  }
  a = Math.min(a, total);
  const body = total - a;
  if (body < a) return { tri: total, body: 0 };
  return { tri: a, body };
}
// 环形布局的箭头：沿半径展开，尖端指向 rTip，底边沿切向张开（宽度 = 环带厚度）
function drawFeatureArcArrow(cx, cy, angleDeg, rTail, rTip, thick, geom, fill) {
  const rad = ((Number(angleDeg) || 0) - 90) * Math.PI / 180;   // 与 L.polar 的角度约定一致
  const tx = -Math.sin(rad), ty = Math.cos(rad);                // 切向单位向量
  const halfW = thick / 2;
  const dirR = rTip >= rTail ? 1 : -1;
  const rBase = (geom.tri < Math.abs(rTip - rTail) - 0.01)
    ? rTip - dirR * geom.tri
    : rTail;
  const tailC = L.polar(cx, cy, rTail, angleDeg);
  const baseC = L.polar(cx, cy, rBase, angleDeg);
  const tip = L.polar(cx, cy, rTip, angleDeg);
  const pts = (Math.abs(rBase - rTail) > 0.01)
    ? [
      [tailC.x + tx * halfW, tailC.y + ty * halfW],
      [baseC.x + tx * halfW, baseC.y + ty * halfW],
      [tip.x, tip.y],
      [baseC.x - tx * halfW, baseC.y - ty * halfW],
      [tailC.x - tx * halfW, tailC.y - ty * halfW]
    ]
    : [
      [baseC.x + tx * halfW, baseC.y + ty * halfW],
      [tip.x, tip.y],
      [baseC.x - tx * halfW, baseC.y - ty * halfW]
    ];
  C.el('polygon', {
    points: pts.map(p => p[0] + ',' + p[1]).join(' '),
    fill, 'pointer-events': 'none'
  });
}
function drawFeatureTrackRect(track, x, w, leaves, rowOf, invert) {
  const colorMap = getTrackColorMap(track);
  const ff = fontFam();
  const ts = trackTextStyle(track);
  const tfs = trackAxisFont(track);
  const specialSet = (track.featureSpecialEnable && track.featureSpecialTypes)
    ? new Set(String(track.featureSpecialTypes).split(/[,，]/).map(s => s.trim()).filter(Boolean))
    : null;
  const specialRatio = Math.max(0.1, Math.min(1, Number(track.featureSpecialHeightRatio) || 0.6));

  const { axMin, axMax } = computeFeatureDomain(track, leaves);
  const pos = v => invert
    ? (x + w - (v - axMin) / (axMax - axMin) * w)
    : (x + (v - axMin) / (axMax - axMin) * w);

  const bh = Math.max(0.05, Math.min(0.98, Number(track.featureBarHeight) || 0.6));
  const lineC = track.featureLineColor || '#888888';
  const lineW = Math.max(0.2, Number(track.featureLineWidth) || 1);
  const showLabel = !!track.featureShowLabel;
  const lfs = Math.max(5, Number(track.featureLabelFontSize) || 8);
  const labelColor = track.featureLabelColor || '#ffffff';
  const alignRight = !!track.featureAlign;
  const yTop = Math.min(...leaves.map(l => rowOf(l).top));
  const yBot = Math.max(...leaves.map(l => rowOf(l).bottom));

  if (track.showBox) {
    const yAxis = trackAxisOnTop() ? (yTop - 24 - tfs - trackAxisGapDelta()) : (yBot + 24 + tfs + trackAxisGapDelta());
    C.el('rect', {
      x, y: trackAxisOnTop() ? yAxis : yTop, width: w, height: Math.abs(yAxis - yTop), fill: 'none',
      stroke: track.boxColor || '#bbbbbb', 'stroke-width': Number(track.boxWidth) || 0.5,
      'stroke-dasharray': track.boxDashed ? '4 3' : ''
    });
  }

  const linkOn = !!track.featureLinkEnable;
  const linkSet = linkOn ? featureLinkGeneSet(track) : null;
  const linkOp = featureLinkOpacityOf(track);
  const linkCurve = featureLinkCurveOf(track);
  const linkG = linkOn ? C.el('g', { class: 'feature-links', 'pointer-events': 'none' }) : null;
  const linkBoxes = new Map();

  leaves.forEach(l => {
    const info = datasetValue(track, l);
    const doms = info ? parseFeatureString(info.raw) : [];
    let rowMax = 0;
    doms.forEach(d => { if (d.end > rowMax) rowMax = d.end; });
    if (info && info.len != null && info.len > rowMax) rowMax = info.len;
    const row = rowOf(l);
    const cy = (row.top + row.bottom) / 2;
    const rowH = row.bottom - row.top;
    const barH = Math.max(2, rowH * bh);

    const endValue = alignRight ? axMax : (rowMax > axMin ? rowMax : 0);
    if (endValue > axMin) {
      const px1 = pos(axMin), px2 = pos(endValue);
      const left = Math.min(px1, px2);
      const right = Math.max(px1, px2);
      if (track.featureBaselineRect) {
        const ratio = Math.max(0.05, Math.min(5, Number(track.featureBaselineRectHeight) || 1));
        const rectH = barH * ratio;
        const rectY = cy - rectH / 2;
        C.el('rect', {
          x: left, y: rectY, width: Math.max(0.5, right - left), height: rectH,
          fill: lineC,
          opacity: track.featureBaselineRectOpacity != null ? Number(track.featureBaselineRectOpacity) : 1,
          'pointer-events': 'none'
        });
      } else {
        C.el('line', {
          x1: px1, y1: cy, x2: px2, y2: cy,
          stroke: lineC, 'stroke-width': lineW, 'stroke-linecap': 'round',
          'pointer-events': 'none'
        });
      }
    }

    doms.forEach(d => {
      const forward = (d.dir || 1) > 0;
      const tipX = pos(forward ? d.end : d.start);     // 箭头尖：指向 end（反向时指向小坐标）
      const tailX = pos(forward ? d.start : d.end);    // 尾端
      const left = Math.min(tipX, tailX);
      const width = Math.max(1, Math.abs(tipX - tailX));
      const isSpecial = specialSet && specialSet.has(String(d.name));
      const thisBarH = isSpecial ? barH * specialRatio : barH;
      const fill = colorOf(track, d.name, colorMap);
      const top = cy - thisBarH / 2, bot = cy + thisBarH / 2;
      const dirPx = tipX >= tailX ? 1 : -1;
      const arrowOn = !!(track.featureArrow && thisBarH >= 1);
      const ag = arrowOn ? featureArrowGeom(track, width, thisBarH) : null;
      let labelCx = left + width / 2, labelW = width - 2;
      if (linkOn && d.name) {
        if (!linkBoxes.has(l)) linkBoxes.set(l, new Map());
        // base 是三角箭头的底边：平边区取块上下边，箭头区沿斜边收到尖端。
        const baseX = ag && ag.body > 0.01 ? tipX - dirPx * ag.tri : tailX;
        linkBoxes.get(l).set(String(d.name), {
          l: left, r: left + width, y: cy, t: top, b: bot,
          arrow: arrowOn, base: baseX, tip: tipX
        });
      }
      if (arrowOn) {
        const g = ag;
        let pts;
        if (g.body <= 0.01) {
          // 区间太短：矩形段不足箭头长度，整条只画三角形
          pts = [[tailX, top], [tipX, cy], [tailX, bot]];
          labelW = width * 0.5;
        } else {
          const baseX = tipX - dirPx * g.tri;
          pts = [[tailX, top], [baseX, top], [tipX, cy], [baseX, bot], [tailX, bot]];
          labelCx = (tailX + baseX) / 2;
          labelW = Math.max(0, g.body - 2);
        }
        C.el('polygon', {
          points: pts.map(p => p[0] + ',' + p[1]).join(' '),
          fill, 'pointer-events': 'none'
        });
      } else {
        C.el('rect', { x: left, y: top, width, height: thisBarH, fill, 'pointer-events': 'none' });
      }
      if (showLabel && d.name && width >= 10 && labelW >= 6) {
        const txt = global.TreeDrawNode && global.TreeDrawNode.fitText
          ? global.TreeDrawNode.fitText(d.name, labelW, lfs) : d.name;
        if (txt) {
          const st = TT.fromParts({ font: ff, size: lfs, color: labelColor });
          TT.draw(null, labelCx, cy + lfs * 0.34, txt, st,
            { 'text-anchor': 'middle', 'pointer-events': 'none' });
        }
      }
    });
  });

  if (linkOn) {
    for (let i = 0; i + 1 < leaves.length; i++) {
      const A = linkBoxes.get(leaves[i]);
      const B = linkBoxes.get(leaves[i + 1]);
      if (!A || !B) continue;
      A.forEach((ba, key) => {
        if (linkSet && !linkSet.has(key)) return;
        const bb = B.get(key);
        if (!bb) return;
        drawFeatureLinkRect(linkG, ba, bb, featureLinkFill(track, key, colorMap), linkOp, linkCurve);
      });
    }
  }

  const yAxis = trackAxisY(yTop, yBot);
  C.el('line', { x1: x, y1: yAxis, x2: x + w, y2: yAxis, stroke: trackAxisColor(), 'stroke-width': trackAxisWidth() });

  const intRaw = Number(track.featureTickInterval);
  let ticks;
  if (Number.isFinite(intRaw) && intRaw > 0) {
    ticks = [];
    for (let v = axMin; v <= axMax + 1e-9; v += intRaw) { ticks.push(v); if (ticks.length > 500) break; }
  } else {
    ticks = [axMin, (axMin + axMax) / 2, axMax];
  }
  const tickStyle = trackAxisStyle(ff, tfs);
  const fmtTick = v => {
    if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v));
    const dec = Math.abs(axMax - axMin) < 10 ? 2 : 1;
    return Number(v.toFixed(dec)).toString();
  };
  ticks.forEach(v => {
    if (v < axMin - 1e-9 || v > axMax + 1e-9) return;
    const px = pos(v);
    C.el('line', { x1: px, y1: yAxis, x2: px, y2: yAxis + trackAxisTickLen(tfs) * trackAxisTickDir(), stroke: trackAxisColor(), 'stroke-width': trackAxisWidth() });
    TT.draw(null, px, trackAxisLabelY(yAxis, tfs), fmtTick(v), tickStyle, { 'text-anchor': 'middle' });
  });
}
function legendTextStyles() {
  const tsTitle = SS.textStyle(C.state.textStyles.legendTitle);
  const tsItem = SS.textStyle(C.state.textStyles.legendText);
  return { tsTitle, tsItem };
}

function drawGradientLegendBar(track, x, y, mn, mx, title, titleStyle, itemStyle, fs, titleFS, scale, tsTitleRaw, tsItemRaw) {
  const isVertical = track.legendOrientation === 'vertical';
  const tickDecimals = Math.max(0, Math.min(6, track.legendTickDecimals != null && Number.isFinite(Number(track.legendTickDecimals)) ? Number(track.legendTickDecimals) : 2));
  const tickInterval = Number(track.legendTickInterval);
  let stops = getGradientStops(track);
  if (track.gradientReverse) stops = stops.slice().reverse();
  let ticks;
  if (Number.isFinite(tickInterval) && tickInterval > 0) {
    ticks = [];
    const start = Math.ceil(mn / tickInterval - 1e-9) * tickInterval;
    for (let v = start; v <= mx + 1e-9; v += tickInterval) { ticks.push(Number(v.toFixed(10))); if (ticks.length > 200) break; }
    if (!ticks.length) ticks = [mn, mx];
  } else {
    const tickCount = Math.max(2, Math.min(11, Number(track.legendTickCount) || 3));
    ticks = [];
    for (let i = 0; i < tickCount; i++) ticks.push(mn + (mx - mn) * i / (tickCount - 1));
  }
  const gid = 'tkl-grad-' + track.id + '-' + Math.random().toString(36).slice(2, 8);
  const defs = C.getSvg().querySelector('defs') || C.el('defs');
  const grad = C.el('linearGradient', { id: gid, x1: '0%', y1: isVertical ? '100%' : '0%', x2: isVertical ? '0%' : '100%', y2: '0%' }, defs);
  stops.forEach((c, i) => C.el('stop', { offset: (i / (stops.length - 1) * 100) + '%', 'stop-color': c }, grad));
  const barL = Number(track.legendBarLength) > 0 ? Number(track.legendBarLength) : 80;
  const barT = Number(track.legendBarWidth) > 0 ? Number(track.legendBarWidth) : 12;
  const barW = (isVertical ? barT : barL) * scale;
  const barH = (isVertical ? barL : barT) * scale;
  const g = C.el('g', { class: 'track-legend legend-box', 'data-legend': '1', 'data-track-id': track.id, 'data-legend-id': String(track.id), style: 'cursor:move', transform: `translate(${x} ${y})` });
  let cursorY = 0;
  if (title) { drawText(g, 0, titleFS, title, titleStyle, tsTitleRaw); cursorY = titleFS + 14; }
  C.el('rect', { x: 0, y: cursorY, width: barW, height: barH, fill: `url(#${gid})`, stroke: '#999', 'stroke-width': 0.5 }, g);
  ticks.forEach(v => {
    const t = Math.max(0, Math.min(1, (v - mn) / (mx - mn)));
    const pos = isVertical ? (cursorY + (1 - t) * barH) : (t * barW);
    const labelX = isVertical ? (barW + 4) : pos;
    const labelY = isVertical ? (pos + fs * 0.34) : (cursorY + barH + fs + 3);
    drawText(g, labelX, labelY, Number(v).toFixed(tickDecimals), itemStyle, tsItemRaw, { 'text-anchor': isVertical ? 'start' : 'middle' });
  });
  return cursorY + barH + fs + 8;
}
function drawCustomLegend(track, x, y) {
  const tc = trackCommon;
  const ff = fontFam();
  const { tsTitle, tsItem } = legendTextStyles();
  const scale = tc.legendScale || 1;
  const fs = Math.max(6, Number(tsItem.fontSize) || 11) * scale;
  const titleFS = Math.max(6, Number(tsTitle.fontSize) || 12) * scale;
  const title = (tc.legendTitleShow && effectiveLegendTitle(track)) ? String(effectiveLegendTitle(track)) : '';
  const maxPerRow = Math.max(0, Number(tc.legendMaxPerRow) || 0);
  const items = track.legendItems || [];
  const titleStyle = TT.fromParts({ font: tsTitle.fontFamily || ff, size: titleFS, bold: tsTitle.bold, italic: tsTitle.italic, color: tsTitle.color });
  const itemStyle = TT.fromParts({ font: tsItem.fontFamily || ff, size: fs, bold: tsItem.bold, italic: tsItem.italic, color: tsItem.color });
  if (track.legendMode === 'gradient') {
    let mn = Number(track.gradientMin), mx = Number(track.gradientMax);
    if (!Number.isFinite(mn)) mn = 0;
    if (!Number.isFinite(mx)) mx = mn + 1;
    if (mx === mn) mx = mn + 1;
    return drawGradientLegendBar(track, x, y, mn, mx, title, titleStyle, itemStyle, fs, titleFS, scale, tsTitle, tsItem);
  }
  if (!items.length && !title) return 0;
  const g = C.el('g', { class: 'track-legend legend-box', 'data-legend': '1', 'data-track-id': track.id, 'data-legend-id': String(track.id), style: 'cursor:move', transform: `translate(${x} ${y})` });
  let xx = 0, yy = 0, rowItems = 0;
  if (title) { drawText(g, 0, titleFS, title, titleStyle, tsTitle); yy = titleFS + 14; }
  const symWidthOf = it => (it.shape === 'line') ? fs * 2 : fs;
  let maxItemW = 0;
  items.forEach(it => {
    const w = symWidthOf(it) + 8 + global.PlotCommon.measureText(it.label || '', fs);
    if (w > maxItemW) maxItemW = w;
  });
  items.forEach(it => {
    const symW = symWidthOf(it);
    const wItem = symW + 8 + global.PlotCommon.measureText(it.label || '', fs);
    if (maxPerRow > 0 && rowItems >= maxPerRow) { xx = 0; yy += fs + 6; rowItems = 0; }
    const symS = it.shape === 'line' ? (symW / 2) : fs * 0.45;
    drawTrackSymbol(it.shape || 'square', xx + symW / 2, yy + fs / 2, symS, it.fillColor || '#4DBBD5', it.strokeColor || '#333333', Number(it.strokeWidth) || 0, g);
    drawText(g, xx + symW + 4, yy + fs * 0.85, it.label || '', itemStyle, tsItem);
    xx += (maxPerRow > 0 ? maxItemW : wItem) + 8;
    rowItems++;
  });
  return yy + fs + 8;
}

function drawTrackLegend(track, x, y, colorMap) {
  if (!track.showLegend || track.type === 'text') return 0;
  if (track.type === 'legend') return drawCustomLegend(track, x, y);
  const tc = trackCommon;
  const ff = fontFam();
  const { tsTitle, tsItem } = legendTextStyles();
  const scale = tc.legendScale || 1;
  const fs = Math.max(6, Number(tsItem.fontSize) || 11) * scale;
  const titleFS = Math.max(6, Number(tsTitle.fontSize) || 12) * scale;
  const _fallbackTitle = (track.type === 'bar' && track.barColorMode === 'column' && track.barColorColumn) ? track.barColorColumn : '';
  const _effectiveTitle = track.legendTitle || _fallbackTitle || effectiveLegendTitle(track);
  const title = (tc.legendTitleShow && _effectiveTitle) ? String(_effectiveTitle) : '';
  const maxPerRow = Math.max(0, Number(tc.legendMaxPerRow) || 0);
  const titleStyle = TT.fromParts({ font: tsTitle.fontFamily || ff, size: titleFS, bold: tsTitle.bold, italic: tsTitle.italic, color: tsTitle.color });
  const itemStyle = TT.fromParts({ font: tsItem.fontFamily || ff, size: fs, bold: tsItem.bold, italic: tsItem.italic, color: tsItem.color });
  let items = [];
  let drawAsSymbol = false;
  let drawAsLine = false;
  if (track.type === 'bar') {
    if (track.barColorMode === 'column' && track.barColorColumn) {
      const _vals = getBarColumnValues(track);
      const _cmap = getBarColorMap(track);
      items = _vals.map(v => ({ label: v, color: _cmap[v] || track.barColor || '#4DBBD5' }));
    } else return 0;
  } else if (track.type === 'multisymbol') {
    drawAsSymbol = true;
    items = collectUniqueValues(track).map(v => ({ label: v, color: colorOf(track, v, colorMap), shape: (track.shapeMap && track.shapeMap[v]) || track.uniformShape || 'square' }));
  } else if (track.type === 'colorstrip' || track.type === 'text' || track.type === 'feature') {
    items = collectUniqueValues(track).map(v => ({ label: v, color: colorOf(track, v, colorMap) }));
  } else if (track.type === 'gene') {
    const gTypes = geneTypesOf(track);
    const byId = {};
    gTypes.forEach(ty => { byId[ty.id] = ty; });
    const used = new Set();
    geneRowsOf(track).forEach(row => row.genes.forEach(g => {
      if (g.brk) return;
      const ty = geneTypeOf(track, g.name) || byId[geneRuleType(g.name)] || gTypes[0];
      if (ty) used.add(ty.id);
    }));
    const seen = new Set();
    gTypes.forEach(ty => {
      if (!used.has(ty.id)) return;
      const label = (ty.legend != null && String(ty.legend) !== '') ? String(ty.legend) : String(ty.name || '');
      const color = ty.color || '#cccccc';
      const key = label + '\u0000' + color;
      if (seen.has(key)) return;
      seen.add(key);
      items.push({ label, color });
    });
  } else if (track.type === 'msa') {
    const groups = msaGroupsOf(track).groups;
    const cmap = msaGroupColors(track);
    const seen = new Set();
    groups.forEach(g => {
      const key = g.name + '\u0000' + cmap[g.name];
      if (seen.has(key)) return;
      seen.add(key);
      items.push({ label: g.name, color: cmap[g.name] });
    });
  } else if (track.type === 'binary') {
    items = [{ label: 'True', color: track.binaryTrueColor }, { label: 'False', color: track.binaryFalseColor }];
  } else if (track.type === 'connect') {
    drawAsLine = true;
    const cmap = getConnectColorMap(track);
    const keys = Object.keys(cmap).filter(k => k !== '');
    if (keys.length) {
      items = keys.map(k => ({ label: k, color: cmap[k] }));
    } else if (Object.keys(cmap).length) {
      items = [{ label: '', color: cmap[''] || '#cccccc' }];
    }
  } else if (track.type === 'stackedbar' || track.type === 'pie' || track.type === 'groupedbar') {
    const cols = global.TreePalette.getCategoricalScheme(track.palette || 'tableau10');
    items = (track.columns || []).map((c, i) => ({ label: c, color: (track.columnColors && track.columnColors[c]) || cols[i % cols.length] }));
  } else if (track.type === 'bubble') {
    drawAsSymbol = true;
    const cols = global.TreePalette.getCategoricalScheme(track.palette || 'tableau10');
    const shape = (trackShapeStyle(track).shape) || 'circle';
    items = (track.columns || []).map((c, i) => ({
      label: c,
      color: (track.columnColors && track.columnColors[c]) || cols[i % cols.length],
      shape
    }));
  } else if (track.type === 'heatstrip' || track.type === 'multiheatmap') {
    const heatLegLeaves = C.getRoot() ? T.visibleLeaves(C.getRoot()) : [];
    const heatCtx = heatColorContext(track, heatLegLeaves);
    let mn = heatCtx.mn, mx = heatCtx.mx;
    const isVertical = track.legendOrientation === 'vertical';
    const tickDecimals = Math.max(0, Math.min(6, track.legendTickDecimals != null && Number.isFinite(Number(track.legendTickDecimals)) ? Number(track.legendTickDecimals) : 2));
    const tickInterval = Number(track.legendTickInterval);
    let stops = getGradientStops(track);
    if (track.gradientReverse) stops = stops.slice().reverse();
    let ticks;
    if (Number.isFinite(tickInterval) && tickInterval > 0) {
      ticks = [];
      const start = Math.ceil(mn / tickInterval - 1e-9) * tickInterval;
      for (let v = start; v <= mx + 1e-9; v += tickInterval) { ticks.push(Number(v.toFixed(10))); if (ticks.length > 200) break; }
      if (!ticks.length) ticks = [mn, mx];
    } else {
      const tickCount = Math.max(2, Math.min(11, Number(track.legendTickCount) || 3));
      ticks = [];
      for (let i = 0; i < tickCount; i++) ticks.push(mn + (mx - mn) * i / (tickCount - 1));
    }
    const gid = 'tkl-grad-' + track.id + '-' + Math.random().toString(36).slice(2, 8);
    const defs = C.getSvg().querySelector('defs') || C.el('defs');
    const grad = C.el('linearGradient', { id: gid, x1: '0%', y1: isVertical ? '100%' : '0%', x2: isVertical ? '0%' : '100%', y2: '0%' }, defs);
    stops.forEach((c, i) => C.el('stop', { offset: (i / (stops.length - 1) * 100) + '%', 'stop-color': c }, grad));
    const barL = Number(track.legendBarLength) > 0 ? Number(track.legendBarLength) : 80;
    const barT = Number(track.legendBarWidth) > 0 ? Number(track.legendBarWidth) : 12;
    const barW = (isVertical ? barT : barL) * scale;
    const barH = (isVertical ? barL : barT) * scale;
    const g = C.el('g', { class: 'track-legend legend-box', 'data-legend': '1', 'data-track-id': track.id, 'data-legend-id': String(track.id), style: 'cursor:move', transform: `translate(${x} ${y})` });
    let cursorY = 0;
    if (title) { drawText(g, 0, titleFS, title, titleStyle, tsTitle); cursorY = titleFS + 14; }
    C.el('rect', { x: 0, y: cursorY, width: barW, height: barH, fill: `url(#${gid})`, stroke: '#999', 'stroke-width': 0.5 }, g);
    ticks.forEach(v => {
      const t = Math.max(0, Math.min(1, (v - mn) / (mx - mn)));
      const pos = isVertical ? (cursorY + (1 - t) * barH) : (t * barW);
      const labelX = isVertical ? (barW + 4) : pos;
      const labelY = isVertical ? (pos + fs * 0.34) : (cursorY + barH + fs + 3);
      const anchor = isVertical ? 'start' : 'middle';
      drawText(g, labelX, labelY, Number(v).toFixed(tickDecimals), itemStyle, tsItem, { 'text-anchor': anchor });
    });
    return cursorY + barH + fs + 8;
  }
  if (!items.length) return 0;
  const g = C.el('g', { class: 'track-legend legend-box', 'data-legend': '1', 'data-track-id': track.id, 'data-legend-id': String(track.id), style: 'cursor:move', transform: `translate(${x} ${y})` });
  let xx = 0, yy = 0, rowItems = 0;
  if (title) { drawText(g, 0, titleFS, title, titleStyle, tsTitle); yy = titleFS + 14; }
  const bubbleSymSize = track.type === 'bubble' ? Math.max(4, Math.max(6, Number(tsItem.fontSize) || 11) * 0.45) : 0;
  const symW = drawAsLine ? fs * 1.6 : (track.type === 'bubble' ? bubbleSymSize * 2 : fs);
  let maxItemW = 0;
  items.forEach(it => { const w = symW + 8 + global.PlotCommon.measureText(it.label, fs); if (w > maxItemW) maxItemW = w; });
  items.forEach(it => {
    const wItem = symW + 8 + global.PlotCommon.measureText(it.label, fs);
    if (maxPerRow > 0 && rowItems >= maxPerRow) { xx = 0; yy += fs + 6; rowItems = 0; }
    if (drawAsLine) {
      const lw = Number(track.lineWidth) || 1;
      const lop = track.lineOpacity != null ? Number(track.lineOpacity) : 0.6;
      const ldash = track.lineStyle === 'dashed' ? '4 3' : '';
      C.el('line', {
        x1: xx, y1: yy + fs / 2, x2: xx + symW, y2: yy + fs / 2,
        stroke: it.color, 'stroke-width': lw, opacity: lop,
        'stroke-dasharray': ldash, 'stroke-linecap': 'round'
      }, g);
    } else if (drawAsSymbol) {
      const shapeStyle = trackShapeStyle(track);
      const sSize = track.type === 'bubble' ? bubbleSymSize : fs * 0.45;
      drawTrackSymbol(it.shape, xx + symW / 2, yy + fs / 2, sSize, it.color, shapeStyle.strokeColor, shapeStyle.strokeWidth, g, shapeStyle.fillOpacity);
    } else {
      C.el('rect', { x: xx, y: yy, width: fs, height: fs, fill: it.color, rx: 2 }, g);
    }
    drawText(g, xx + symW + 4, yy + fs * 0.85, it.label, itemStyle, tsItem);
    xx += (maxPerRow > 0 ? maxItemW : wItem) + 8;
    rowItems++;
  });
  let extraHeight = 0;
  if (track.type === 'bubble' && track.bubbleSizeMode !== 'fixed') {
    const tickN = Math.max(2, Math.min(10, Number(track.bubbleLegendTicks) || 3));
    const minS = Math.max(1, Number(track.bubbleMinSize) || 2);
    const maxS = Math.max(minS, Number(track.bubbleMaxSize) || 10);
    const domain = computeBubbleDomain(track);
    const shapeStyle = trackShapeStyle(track);
    const shape = shapeStyle.shape || 'circle';
    const dec = Math.max(0, Math.min(6, Number(track.bubbleValueDecimals) || 2));
    const gSize = C.el('g', { class: 'track-legend-size', transform: `translate(0 ${yy + fs + 12})` }, g);
    const rowH = Math.max(maxS * 2 + 8, fs + 6);
    const cx0 = maxS + 4;
    const tx = cx0 + maxS + 8;
    for (let i = 0; i < tickN; i++) {
      const t = tickN === 1 ? 0 : i / (tickN - 1);
      const val = domain.min + (domain.max - domain.min) * t;
      const size = minS + (maxS - minS) * t;
      const cy0 = i * rowH + maxS;
      drawTrackSymbol(shape, cx0, cy0, size, '#bbbbbb', shapeStyle.strokeColor, shapeStyle.strokeWidth, gSize, shapeStyle.fillOpacity);
      drawText(gSize, tx, cy0, Number(val).toFixed(dec), itemStyle, tsItem, { 'text-anchor': 'start', 'dominant-baseline': 'middle' });
    }
    extraHeight = tickN * rowH;
  }
  return yy + fs + 8 + extraHeight;
}

// 统一摆放所有图例框（各轨道图例 + 分组色带图例）。默认从上到下排一列；
// trackCommon.legendColumns > 1 时排成多列网格，同列等宽、同行等高（列/行都对齐）。
function findLegendGroup(id) {
  const svg = C.getSvg();
  if (!svg || !svg.querySelectorAll) return null;
  try {
    const list = svg.querySelectorAll('g.track-legend[data-track-id="' + id + '"]');
    return list && list.length ? list[list.length - 1] : null;
  } catch (_) { return null; }
}
function findRangeLegendGroup() {
  const svg = C.getSvg();
  if (!svg || !svg.querySelectorAll) return null;
  try { return svg.querySelector('g.legend-box[data-legend-range="1"]'); } catch (_) { return null; }
}
function rangeLegendVisible() {
  return !!(C.state.showLegend && global.TreeRanges && global.TreeRanges.colorRanges && global.TreeRanges.colorRanges.length);
}
// 图例条目：轨道图例 + 分组色带图例（range），后者与前者共用同一套排版与拖动状态
function entryPin(en) {
  if (en.range) {
    const R = global.TreeRanges;
    const x = R ? R.rangeLegendX : null, y = R ? R.rangeLegendY : null;
    return (x != null && y != null) ? { x: Number(x), y: Number(y) } : null;
  }
  const t = en.track;
  if (!t) return null;
  return (t.legendX != null && t.legendY != null) ? { x: Number(t.legendX), y: Number(t.legendY) } : null;
}
function entryColOf(en) {
  if (en.range) { const R = global.TreeRanges; return (R && R.rangeLegendCol != null) ? Number(R.rangeLegendCol) : null; }
  return en.track && en.track.legendCol != null ? Number(en.track.legendCol) : null;
}
function entrySetCol(en, k) {
  if (en.range) { if (global.TreeRanges) global.TreeRanges.rangeLegendCol = k; }
  else if (en.track) en.track.legendCol = k;
}
function entryEl(en) {
  if (en.range) return findRangeLegendGroup();
  return en.track ? findLegendGroup(en.track.id) : null;
}
function drawLegendEntry(en, x, y) {
  if (en.range) return (global.TreeLegend && global.TreeLegend.drawLegend) ? (global.TreeLegend.drawLegend(x, y) || 0) : 0;
  return drawTrackLegend(en.track, x, y, getTrackColorMap(en.track));
}
function placeTrackLegends(placed, x0, y0) {
  const entries = [];
  (placed || []).forEach(it => {
    if (it && it.track && it.track.showLegend !== false && it.track.type !== 'text') entries.push({ track: it.track, range: false });
  });
  if (rangeLegendVisible()) entries.push({ track: null, range: true });
  if (!entries.length) return y0;
  const cols = Math.max(0, Math.floor(Number(trackCommon.legendColumns) || 0));
  // 单列：逐个向下堆叠；手动拖过的图例仍画在自己被拖到的位置，但保留它原本占的排布空间
  if (cols <= 1) {
    let y = y0;
    entries.forEach(en => {
      const pin = entryPin(en);
      const h = pin ? drawLegendEntry(en, pin.x, pin.y) : drawLegendEntry(en, x0, y);
      y += (h || 0) + 10;
    });
    return y;
  }
  // 多列：手动拖过的图例保持原位，不参与自动排版
  let bottom = y0;
  const free = [];
  entries.forEach(en => {
    const pin = entryPin(en);
    if (!pin) { free.push(en); return; }
    const h = drawLegendEntry(en, pin.x, pin.y);
    if (h > 0) bottom = Math.max(bottom, pin.y + h + 10);
    const c = entryColOf(en);
    if (c != null) {
      const gp = entryEl(en);
      if (gp && gp.setAttribute) gp.setAttribute('data-legend-col', String(c));
    }
  });
  // 多列：先画在原点量出尺寸（同时参考绘制函数返回的高度与实际外框），再统一摆放
  const cells = [];
  free.forEach(en => {
    const h = drawLegendEntry(en, 0, 0);
    if (!h) return;
    const g = entryEl(en);
    let w = 0, hh = h, bx = 0;
    if (g) {
      try {
        const bb = g.getBBox();
        if (bb) {
          if (isFinite(bb.width) && bb.width > 0) w = bb.width;
          if (isFinite(bb.height) && bb.height > 0) hh = Math.max(hh, bb.height + 6);
          // 有些图例（饼图、分组柱等）的内容起点在负坐标，直接按宽度排列会向左溢出压到前一列
          if (isFinite(bb.x)) bx = bb.x;
        }
      } catch (_) {}
    }
    cells.push({ en, g, bx, w: (w || 120) + Math.max(0, -bx) + 8, h: hh });
  });
  if (!cells.length) return bottom;
  const n = cells.length;
  const rows = Math.ceil(n / cols);
  const colW = new Array(cols).fill(0);
  const rowH = new Array(rows).fill(0);
  cells.forEach((c, i) => {
    const r = Math.floor(i / cols), k = i % cols;
    if (c.w > colW[k]) colW[k] = c.w;
    if (c.h > rowH[r]) rowH[r] = c.h;
  });
  const gapX = 18, gapY = 10;
  const colX = [], rowY = [];
  let acc = 0;
  for (let k = 0; k < cols; k++) { colX[k] = acc; acc += colW[k] + gapX; }
  acc = 0;
  for (let r = 0; r < rows; r++) { rowY[r] = acc; acc += rowH[r] + gapY; }
  cells.forEach((c, i) => {
    if (!c.g || !c.g.setAttribute) return;
    const r = Math.floor(i / cols), k = i % cols;
    // 用 -bx 把内容左边缘对齐到格子左边界（bx 为负时相当于整体右移，消除左侧溢出）
    c.g.setAttribute('transform', `translate(${x0 + colX[k] - c.bx} ${y0 + rowY[r]})`);
    // 记住所属列：拖动时整列一起移动
    c.g.setAttribute('data-legend-col', String(k));
    entrySetCol(c.en, k);
  });
  return Math.max(bottom, y0 + acc - gapY + 10);
}

function applyBubbleTrackBg(radial, placed, leaves, rowH, rowBounds, halfStep) {
  if (!placed || !placed.length || !leaves || !leaves.length) return;
  const svgEl = C.getSvg();
  if (!svgEl) return;
  const guideG = svgEl.querySelector('.track-guide-lines');
  const cx = 470, cy = 380;
  placed.forEach(item => {
    const track = item.track;
    if (!track || track.type !== 'bubble' || !track.bubbleBgShow) return;
    const fillColor = track.bubbleBgColor || '#f0f4f8';
    const op = track.bubbleBgOpacity != null ? track.bubbleBgOpacity : 0.6;
    // 背景框线：粗细 0（默认）时保持原来的无描边外观
    const bwRaw = Number(track.bubbleBgBorderWidth);
    const bw = (Number.isFinite(bwRaw) && bwRaw > 0) ? bwRaw : 0;
    const borderAttrs = bw > 0
      ? { stroke: track.bubbleBgBorderColor || '#b9c6d2', 'stroke-width': bw }
      : null;
    let node = null;
    if (!radial) {
      if (item.w == null || item.w <= 0) return;
      const fallbackH = rowH || 14;
      const ys = leaves.map(l => {
        const b = rowBounds && rowBounds.get(l);
        return b ? [b.top, b.bottom] : [l.y - fallbackH / 2, l.y + fallbackH / 2];
      });
      const yTop = Math.min(...ys.map(p => p[0]));
      const yBot = Math.max(...ys.map(p => p[1]));
      node = C.el("rect", Object.assign({
        x: item.x, y: yTop, width: Math.max(1, item.w), height: Math.max(1, yBot - yTop),
        fill: fillColor, "fill-opacity": op, "pointer-events": "none", class: "bubble-bg"
      }, borderAttrs || {}));
    } else {
      const rIn = item.ringStart;
      const rOut = item.ringStart + item.ringW;
      if (!(rOut > rIn + 0.5)) return;
      const angs = leaves.map(l => l.angle).filter(a => a != null);
      if (!angs.length) return;
      const maxBubbleSize = Math.max(Number(track.bubbleMaxSize) || 10, Number(track.bubbleFixedSize) || 5);
      const midR = Math.max(1, (rIn + rOut) / 2);
      const angPad = (maxBubbleSize / midR) * 180 / Math.PI;
      const pad = Math.max(halfStep || 0, angPad);
      const a0 = Math.min(...angs) - pad;
      const a1 = Math.max(...angs) + pad;
      const p0i = L.polar(cx, cy, rIn, a0), p0o = L.polar(cx, cy, rOut, a0);
      const p1o = L.polar(cx, cy, rOut, a1), p1i = L.polar(cx, cy, rIn, a1);
      const large = (a1 - a0) > 180 ? 1 : 0;
      const d = `M ${p0i.x} ${p0i.y} L ${p0o.x} ${p0o.y} A ${rOut} ${rOut} 0 ${large} 1 ${p1o.x} ${p1o.y} L ${p1i.x} ${p1i.y} A ${rIn} ${rIn} 0 ${large} 0 ${p0i.x} ${p0i.y} Z`;
      node = C.el("path", Object.assign({
        d, fill: fillColor, "fill-opacity": op, "pointer-events": "none", class: "bubble-bg"
      }, borderAttrs || {}));
    }
    if (!node) return;
    if (guideG && guideG.parentNode === svgEl) svgEl.insertBefore(node, guideG);
    else svgEl.insertBefore(node, svgEl.firstChild);
  });
}

let legendTrackIds = null;
function resetLegendPins() {
  const st = C.state;
  st.legendOffsetX = 0; st.legendOffsetY = 0;
  if (global.TreeRanges) {
    global.TreeRanges.rangeLegendX = null;
    global.TreeRanges.rangeLegendY = null;
    global.TreeRanges.rangeLegendCol = null;
  }
  (customTracks || []).forEach(t => { if (t) { t.legendX = null; t.legendY = null; t.legendCol = null; } });
  if (global.TreeTracks) global.TreeTracks.legendSoloId = 0;
}
function syncLegendSoloClass() {
  const svg = C.getSvg(); if (!svg) return;
  const solo = Number(global.TreeTracks && global.TreeTracks.legendSoloId) || 0;
  svg.querySelectorAll('.legend-box').forEach(el => {
    const raw = el.getAttribute('data-legend-id');
    const tid = (raw != null && raw !== '') ? (Number(raw) || 0) : (Number(el.getAttribute('data-track-id')) || 0);
    if (solo && tid === solo) el.classList.add('is-solo');
    else el.classList.remove('is-solo');
  });
}
// Only a newly added track resets the manual legend positions; every other
// change keeps the legends exactly where the user put them.
function syncLegendNewTrack() {
  const ids = (customTracks || []).map(t => t && t.id).filter(v => v != null);
  if (legendTrackIds) {
    const known = new Set(legendTrackIds);
    if (ids.some(id => !known.has(id))) resetLegendPins();
  }
  legendTrackIds = ids;
}
function finishLegendLayout() {
  syncLegendSoloClass();
}

function renderCustomTracks(radial) {
  const maxD = Math.max(T.maxDepth(C.getRoot(), 0), 0.01);
  const st = C.state;
  if (st.mode === 'unrooted') return;
  const leaves = T.visibleLeaves(C.getRoot());
  if (!leaves.length) return;
  syncLegendNewTrack();
  const tc = trackCommon;
  const gap = Math.max(0, Number(tc.trackGap) || 0);
  const ff = fontFam();

  if (!radial) {
    const ys = leaves.map(l => l.y);
    const rowH = leaves.length > 1 ? (Math.max(...ys) - Math.min(...ys)) / (leaves.length - 1) : 24;
    const rowBounds = T.leafRowBounds(leaves, Math.max(14, st.fontSize * 1.05) * (st.scaleV || 1));
    const isInv = (st.invert === true || st.invert === "true");
    let xBase;
    if (isInv) {
      let labelLeft = Infinity;
      C.getSvg().querySelectorAll(".leaf-label").forEach(label => {
        try { const b = label.getBBox(); labelLeft = Math.min(labelLeft, b.x - 6); } catch (_) {}
      });
      if (!isFinite(labelLeft)) labelLeft = C.alignedLabelX() - C.ctx.maxTextWidth - 20;
      xBase = labelLeft - 16;
    } else {
      xBase = N.labelRightEdge() + 16;
    }
    const nameFs = Number(tc.trackNameFontSize) || 11;
    const trackNameAngle = (tc.trackNameAngle != null) ? Number(tc.trackNameAngle) : -45;
    const angleRad = trackNameAngle * Math.PI / 180;
    let maxNameWidth = 0;
    customTracks.forEach(t => { if (t.name) { const w = global.PlotCommon.measureText(t.name, nameFs); if (w > maxNameWidth) maxNameWidth = w; } });
    // 分组色带的标题与普通轨道标题共用同一条基线与同一种字号，也要参与宽度估算
    if (global.TreeRanges && global.TreeRanges.rangeLabelTrackShow && global.TreeRanges.colorRanges.length
      && global.TreeRanges.rangeLabelTrackTitleShow && global.TreeRanges.rangeLabelTrackTitle) {
      const w = global.PlotCommon.measureText(global.TreeRanges.rangeLabelTrackTitle, nameFs);
      if (w > maxNameWidth) maxNameWidth = w;
    }
    const lowestOffset = Math.abs((maxNameWidth / 2) * Math.sin(angleRad)) + Math.abs((nameFs / 2) * Math.cos(angleRad));
    // 轴线/刻度数字/列名占用的额外高度：标题必须在它们的外侧，不能压着轴线。
    const axisFs = trackAxisFont(null);
    let colSpace = 0;
    customTracks.forEach(t => {
      if (!t || t.showColLabels === false) return;
      if (t.type !== 'multiheatmap' && t.type !== 'bubble') return;
      const cfs = Math.max(6, Number(t.colLabelFontSize) || 10);
      const horizontal = (t.colLabelOrientation || 'vertical') === 'horizontal';
      let w = 0;
      (t.columns || []).forEach(c => {
        const tw = global.PlotCommon.measureText(String(c == null ? '' : c), cfs);
        if (tw > w) w = tw;
      });
      const need = (Number(t.colLabelOffset) || 6) + (horizontal ? cfs + 2 : w);
      if (need > colSpace) colSpace = need;
    });
    const axisBlock = Math.max(24 + axisFs, colSpace + 4) + trackAxisGapDelta();
    const titleY = (tc.nameSide === 'bottom')
      ? (Math.max(...ys) + rowH * 0.55 + lowestOffset + 4 + (trackAxisOnTop() ? 0 : axisBlock))
      : (Math.min(...ys) - rowH * 0.55 - lowestOffset - 4 - (trackAxisOnTop() ? axisBlock : 0));
    if (global.TreeRanges && global.TreeRanges.colorRanges.length && global.TreeRanges.rangeLabelTrackShow) {
      xBase = global.TreeRanges.drawRectangularRangeLabelTrack(xBase, leaves, isInv, {
        titleY, nameFs, fontFamily: ff, angle: trackNameAngle
      });
    }
    const placed = [];
    const titleStyle = TT.fromParts({ font: ff, size: nameFs, bold: tc.trackNameBold, italic: tc.trackNameItalic, color: trackNameColor() });
    customTracks.forEach(track => {
      if (track.type === 'legend') { placed.push({ track, x: xBase, w: 0 }); return; }
      if (track.type === 'connect') return;
      const w = computeTrackWidth(track);
      let x;
      if (isInv) {
        x = xBase - gap - (Number(track.offset) || 0) - (Number(track.offsetX) || 0) - w;
        xBase = x;
      } else {
        x = xBase + gap + (Number(track.offset) || 0) + (Number(track.offsetX) || 0);
        xBase = x + w;
      }
      if (tc.trackNameShow && track.name) {
        const cx = x + w / 2;
        TT.draw(null, cx, titleY, track.name, titleStyle, {
          "text-anchor": "middle", "dominant-baseline": "middle", "data-track-title": track.id,
          transform: trackNameAngle ? `rotate(${trackNameAngle} ${cx} ${titleY})` : undefined
        });
      }
      drawOneTrack(track, x, w, leaves, rowH, rowBounds, isInv);
      placed.push({ track, x, w });
    });
    customTracks.forEach(track => {
      if (track.type !== 'connect') return;
      const w = computeTrackWidth(track);
      let x;
      if (isInv) {
        x = xBase - gap - (Number(track.offset) || 0) - w;
        xBase = x;
      } else {
        x = xBase + gap + (Number(track.offset) || 0);
        xBase = x + w;
      }
      if (tc.trackNameShow && track.name) {
        const cx = x + w / 2;
        TT.draw(null, cx, titleY, track.name, titleStyle, {
          "text-anchor": "middle", "dominant-baseline": "middle", "data-track-title": track.id,
          transform: trackNameAngle ? `rotate(${trackNameAngle} ${cx} ${titleY})` : undefined
        });
      }

      drawOneConnectTrack(track, x, w, leaves, rowH, isInv);
      placed.push({ track, x, w });
    });
    if (tc.extendLineShow && customTracks.some(t => t.type !== 'legend')) {
      const ls = SS.lineStyle(tc.extendLineStyle || {});
      const lineAttrs = SS.lineAttrs(ls);
      lineAttrs['pointer-events'] = 'none';
      const svgEl = C.getSvg();
      const guideG = C.el('g', { class: 'track-guide-lines', 'pointer-events': 'none' });
      svgEl.insertBefore(guideG, svgEl.firstChild);
      const labelBoxMap = new Map();
      svgEl.querySelectorAll('.leaf-label').forEach(lbl => {
        const id = lbl.getAttribute('data-id');
        if (!id) return;
        try { labelBoxMap.set(id, lbl.getBBox()); } catch (_) {}
      });
      const endX = xBase;
      leaves.forEach(l => {
        const b = labelBoxMap.get(l.id);
        let startX;
        if (b && isFinite(b.x) && isFinite(b.width)) {
          startX = isInv ? (b.x - 4) : (b.x + b.width + 4);
        } else {
          startX = isInv ? (l.x - 30) : (l.x + 30);
        }
        C.el('line', Object.assign({}, lineAttrs, {
          x1: startX, y1: l.y, x2: endX, y2: l.y
        }), guideG);
      });
    }
    applyBubbleTrackBg(false, placed, leaves, rowH, rowBounds, 0);

    let autoLegendX;
    if (isInv) {
      const root = C.getRoot();
      autoLegendX = (root ? (root.x || 0) : 800) + 40;
    } else autoLegendX = xBase + 24;
    let legendY = Math.min(...ys) - rowH * 0.85 - 10;
    placeTrackLegends(placed, autoLegendX, legendY);
  } else {
    const cx = 470, cy = 380;
    const maxD2 = Math.max(T.maxDepth(C.getRoot(), 0), 0.01);
    const gl = leaves.map(l => l.angle).filter(a => a != null).sort((a, b) => a - b);
    const gStep = gl.length > 1 ? (gl[gl.length - 1] - gl[0]) / (gl.length - 1) : 6;
    const halfStep = gStep / 2;
    const isInv = C.isTrue(st.invert);
    // 环形数值轴 / 轨道名所在的角度：取开口的左缘（树的逆时针端），
    // 随“开口角度(arc)”和“旋转角度(rotation)”自适应，刻度数字朝开口内侧排，
    // 不会压住开口另一侧的叶标签与分支；“轴线旋转角度”再叠加一个相对偏移。
    const nameFS = Math.max(6, Number(tc.trackNameFontSize) || 11);
    const labelEdges = leaves.map(l => {
      let w = T.labelOf(l).length * st.fontSize * (l.labelSizeFactor || 1) * 0.6;
      const lbl = C.getSvg().querySelector('.leaf-label[data-id="' + l.id + '"]');
      if (lbl) { try { w = lbl.getBBox().width; } catch (_) {} }
      return isInv ? Math.max(4, C.getRadialLabelR() - w - 4) : (C.getRadialLabelR() + w + 4);
    });
    const ar = C.getAxisRange(maxD2);
    const tMaxUsed = Math.max(maxD2, ar.vHi);
    const rOutMax = L.getRadialInnerBase() + C.radialMaxR(st) * tMaxUsed / maxD2;
    let rBase;
    if (isInv) rBase = Math.max(20, Math.min(...labelEdges) - 20);
    else rBase = Math.max(...labelEdges, C.getRadialLabelR(), rOutMax) + 20;
    // 轴线角度（贴开口边缘）与标题角度（轴线内侧让开）各算一次，
    // 所有轨道（含分组色带）共用同一个标题角度 —— 标题排在同一条径向上。
    // 环形里的“轴线偏移(px)”等价于把轴线沿开口方向旋转（像素换算成角度），
    // 不再推动整圈环带；刻度数字与轨道名跟着轴线一起转。
    const axisSide = (tc.axisSide === 'right' || tc.axisSide === 'top') ? 'right' : 'left';
    const gapDir = axisSide === 'right' ? -1 : 1;
    const refR = rBase + 40;
    const axisOffsetDeg = ((Number(tc.axisOffset) || 0) / Math.max(40, refR)) * 180 / Math.PI * gapDir;
    // 轨道名角度：由环形自己的“轨道名位置”（左边缘/右边缘）决定，
    // 与轴线在哪条边缘无关——轴在左边缘时名字也可以落在右边缘。
    // 名字与轴线同边时跟着轴线一起让开（保持间距）；不同边时不受轴线偏移影响。
    const nameEdge = radialNameEdge(tc.nameSideRing);
    const titleOffsetDeg = (nameEdge === axisSide) ? axisOffsetDeg : 0;
    const titleAng = radialTrackTitleAngle(st, refR, tc.trackNameFontSize, axisSide, tc.nameSideRing) + titleOffsetDeg;
    if (global.TreeRanges && global.TreeRanges.colorRanges.length && global.TreeRanges.rangeLabelTrackShow) {
      rBase = global.TreeRanges.drawRadialRangeLabelTrack(rBase, leaves, titleAng);
    }
    const axisAng = radialGapEdgeAngle(st, rBase + 40, axisSide) + axisOffsetDeg;
    const placed = [];
    const connectBands = new Map();
    // 环形厚度权重的基准半径：所有轨道厚度都相对“第一圈起点”缩放，
    // 这样半径变化时内外圈厚度的比例关系可预期（见 radialTrackWidthWeighted）。
    const rTrack0 = rBase;
    customTracks.forEach(track => {
      if (track.type === 'legend') { placed.push({ track, ringW: 0, ringStart: rBase }); return; }
      if (track.type === 'connect') {
        // 反向布局沿用旧行为：不占环带，统一画在所有轨道内侧；
        // 正向布局必须为连线预留一段环带，否则没有任何空间可画。
        const connRows = Array.isArray(track.data) ? track.data : [];
        if (!isInv && connRows.length) {
          const baseW = Math.max(24, computeTrackWidth(track, { radial: true }));
          rBase += (gap + (Number(track.offset) || 0));
          const bandStart = rBase;
          const bandW = radialTrackWidthWeighted(baseW, bandStart + baseW / 2, rTrack0);
          rBase = bandStart + bandW;
          connectBands.set(track.id, { ringStart: bandStart, ringW: bandW });
          placed.push({ track, ringW: bandW, ringStart: bandStart });
        }
        return;
      }
      if (track.type === 'gene') return;
      if (track.type === 'msa') return;
      const baseW = Math.max(6, computeTrackWidth(track, { radial: true }));
      const colorMap = getTrackColorMap(track);
      const trackOffset = Number(track.offset) || 0;
      let ringStart, rMid, ringW = baseW;
      if (isInv) {
        rBase -= (gap + trackOffset);
        const outer = rBase;
        ringW = radialTrackWidthWeighted(baseW, outer - baseW / 2, rTrack0);
        ringStart = Math.max(4, outer - ringW);
        const _customInner = Number(st.circularInvertInnerRadius);
        const _userBoundary = (Number.isFinite(_customInner) && _customInner > 0) ? _customInner : 0;
        if (_userBoundary > 0 && ringStart < _userBoundary) ringStart = _userBoundary;
        rMid = ringStart + ringW / 2;
        rBase = ringStart;
      } else {
        rBase += (gap + trackOffset);
        ringStart = rBase;
        // 先按固定厚度估一个中点，再据此缩放：外圈半径越大，同一厚度占的圆心角越小，
        // 权重为正时按比例补偿，为负时反向压缩。
        ringW = radialTrackWidthWeighted(baseW, ringStart + baseW / 2, rTrack0);
        rMid = ringStart + ringW / 2;
      }
      const isBarLike = track.type === 'bar' || track.type === 'stackedbar' || track.type === 'groupedbar';
      let halfAngle = halfStep;
      let stackDomain = null;
      let colRanges = null;
      if (isBarLike) {
        const fullArcPx = (2 * halfStep) * Math.PI / 180 * rMid;
        const bw = Number(track.barWidth);
        const barPx = (bw > 0) ? bw : fullArcPx * 0.6;
        const ratio = Math.max(0.05, Math.min(1, barPx / Math.max(1, fullArcPx)));
        halfAngle = halfStep * ratio;
      }
      if (track.type === 'stackedbar') stackDomain = barDomain(track, leaves, track.percentMode);
      else if (track.type === 'groupedbar') stackDomain = barDomain(track, leaves, false);
      else if (track.type === 'multiheatmap') {
        // 与矩形布局/图例共用同一色域来源
        colRanges = heatColorContext(track, leaves);
      } else if (track.type === 'bubble') {
        const bd = computeBubbleDomain(track, leaves);
        colRanges = { min: bd.min, max: bd.max };
      }
      if (track.type === 'bubble' && track.bubbleShowGrid) {
        const N = (track.columns || []).length;
        if (N) {
          const ggap = Math.max(0, Number(track.cellGap) || 0);
          const cellW = Math.max(2, (ringW - ggap * (N - 1)) / N);
          const angles = leaves.map(l => l.angle).filter(a => a != null);
          if (angles.length) {
            const aStart = Math.min(...angles) - halfStep;
            const aEnd = Math.max(...angles) + halfStep;
            const large = (aEnd - aStart) > 180 ? 1 : 0;
            const gC = track.bubbleGridColor || '#dddddd';
            const gW = Math.max(0.5, Number(track.bubbleGridWidth) || 1);
            const gD = track.bubbleGridDashed ? '4 3' : '';
            for (let i = 0; i < N; i++) {
              const subR = isInv
                ? (ringStart + ringW - (i * (cellW + ggap) + cellW / 2))
                : (ringStart + i * (cellW + ggap) + cellW / 2);
              const p0 = L.polar(cx, cy, subR, aStart);
              const p1 = L.polar(cx, cy, subR, aEnd);
              C.el('path', { d: `M ${p0.x} ${p0.y} A ${subR} ${subR} 0 ${large} 1 ${p1.x} ${p1.y}`, fill: 'none', stroke: gC, 'stroke-width': gW, 'stroke-dasharray': gD, 'pointer-events': 'none' });
            }
          }
        }
      }
      let barBoxAngles = null;
      if (isBarLike) {
        const sortedA = leaves.map(l => l.angle).filter(a => a != null).sort((a, b) => a - b);
        if (sortedA.length) {
          const aStart = sortedA[0] - halfAngle;
          const aEnd = sortedA[sortedA.length - 1] + halfAngle;
          barBoxAngles = { aStart, aEnd };
          if (track.showBox) {
            const large = (aEnd - aStart) > 180 ? 1 : 0;
            const rOuter = ringStart + ringW;
            const rInner = Math.max(0.5, ringStart);
            const p0i = L.polar(cx, cy, rInner, aStart);
            const p0o = L.polar(cx, cy, rOuter, aStart);
            const p1o = L.polar(cx, cy, rOuter, aEnd);
            const p1i = L.polar(cx, cy, rInner, aEnd);
            C.el('path', {
              d: `M ${p0i.x} ${p0i.y} L ${p0o.x} ${p0o.y} A ${rOuter} ${rOuter} 0 ${large} 1 ${p1o.x} ${p1o.y} L ${p1i.x} ${p1i.y} A ${rInner} ${rInner} 0 ${large} 0 ${p0i.x} ${p0i.y} Z`,
              fill: 'none', stroke: track.boxColor || '#bbbbbb', 'stroke-width': Number(track.boxWidth) || 0.5, 'stroke-dasharray': track.boxDashed ? '4 3' : ''
            });
          }
        }
      }
      // 环形下的单元格描边：此前色条/热条/多热图的“轨道边框”参数在环形完全不生效
      const bsRad = trackBorderStyle(track);
      const showBorderRad = (track.showBorder !== false) && bsRad.strokeWidth > 0;
      const borderAttrs = showBorderRad ? {
        stroke: bsRad.stroke, 'stroke-width': bsRad.strokeWidth,
        'stroke-dasharray': SS.dashArrayOf(bsRad), 'stroke-opacity': bsRad.opacity
      } : null;
      // 与叶子无关的值域只算一次（原先放在 leaves.forEach 内，叶子多时性能很差）
      let heatRange = null;
      if (track.type === 'heatstrip') heatRange = heatColorContext(track, leaves);
      const radialBarDom = (track.type === 'bar') ? barDomain(track, leaves, false) : null;
      // 结构域：坐标域/线宽等与叶子无关，先算一次（原先每个叶子都重算一遍）
      let featCtx = null;
      if (track.type === 'feature') {
        const featMidR = ringStart + ringW / 2;
        // 槽位弧长只用来封顶：块厚按“轨道厚度 × 高度比例”算，
        // 若按弧长算，外圈半径一大块就膨胀成一大片、相邻行连成一块。
        const featArc = (2 * halfStep) * Math.PI / 180 * featMidR;
        const featBh = Math.max(0.05, Math.min(0.98, Number(track.featureBarHeight) || 0.6));
        featCtx = {
          dom: computeFeatureDomain(track, leaves),
          lineC: track.featureLineColor || '#888888',
          lineW: Math.max(0.2, Number(track.featureLineWidth) || 1),
          lineGap: Math.max(0, Number(track.featureLineGap) || 0),
          domStrokeW: Math.max(0.5, Math.min(ringW * featBh, featArc * 0.82)),
          specialSet: (track.featureSpecialEnable && track.featureSpecialTypes)
            ? new Set(String(track.featureSpecialTypes).split(/[,，]/).map(s => s.trim()).filter(Boolean))
            : null,
          specialRatio: Math.max(0.1, Math.min(1, Number(track.featureSpecialHeightRatio) || 0.6))
        };
      }
      // 条形/堆叠/分组柱的描边（环形下此前完全没有画）
      const barOutlineAttrs = (Number(track.barOutlineWidth) > 0) ? {
        stroke: track.barOutlineColor || '#333333',
        'stroke-width': Number(track.barOutlineWidth),
        'stroke-dasharray': track.barOutlineDashed ? '4 3' : ''
      } : null;
      // 桑基带：环形里以“枝干延长线与结构域块的交线段”为两端，带子画在色块下面，
      // 因此有箭头时末端的收窄不会在带子上留下空白或变形。
      const featLinkOn = (track.type === 'feature') && !!track.featureLinkEnable;
      const featLinkSet = featLinkOn ? featureLinkGeneSet(track) : null;
      const featLinkOp = featureLinkOpacityOf(track);
      const featLinkCurve = featureLinkCurveOf(track);
      const featLinkG = featLinkOn ? C.el('g', { class: 'feature-links', 'pointer-events': 'none' }) : null;
      const featLinkBoxes = new Map();
      leaves.forEach(l => {
        if (l.angle == null) return;
        const v = datasetValue(track, l);
        const a0 = l.angle - halfAngle, a1 = l.angle + halfAngle;
        const drawRingSegment = (rIn, rOut, fill, extra) => {
          const p0i = L.polar(cx, cy, rIn, a0), p0o = L.polar(cx, cy, rOut, a0);
          const p1o = L.polar(cx, cy, rOut, a1), p1i = L.polar(cx, cy, rIn, a1);
          C.el("path", Object.assign({ d: `M ${p0i.x} ${p0i.y} L ${p0o.x} ${p0o.y} A ${rOut} ${rOut} 0 0 1 ${p1o.x} ${p1o.y} L ${p1i.x} ${p1i.y} A ${rIn} ${rIn} 0 0 0 ${p0i.x} ${p0i.y} Z`, fill }, extra || {}));
        };
        const segInner = (t) => isInv ? (ringStart + ringW * (1 - t)) : (ringStart + ringW * t);
        if (track.type === 'colorstrip') {
          if (v == null || v === '') return;
          if (isExcluded(track, v)) return;
          const fillOpacity = track.fillOpacity != null ? Number(track.fillOpacity) : 1;
          const p0i = L.polar(cx, cy, ringStart, a0), p0o = L.polar(cx, cy, ringStart + ringW, a0);
          const p1o = L.polar(cx, cy, ringStart + ringW, a1), p1i = L.polar(cx, cy, ringStart, a1);
          C.el("path", Object.assign({
            d: `M ${p0i.x} ${p0i.y} L ${p0o.x} ${p0o.y} A ${ringStart + ringW} ${ringStart + ringW} 0 0 1 ${p1o.x} ${p1o.y} L ${p1i.x} ${p1i.y} A ${ringStart} ${ringStart} 0 0 0 ${p0i.x} ${p0i.y} Z`,
            fill: colorOf(track, v, colorMap), opacity: fillOpacity
          }, borderAttrs || {}));
        } else if (track.type === 'heatstrip') {
          const num = parseFloat(v); if (!Number.isFinite(num)) return;
          const hr = heatRange || { mn: 0, mx: 1 };
          const rowVals = hr.valuesByLeaf.get(l) || [];
          const normNum = Number.isFinite(rowVals[0]) ? rowVals[0] : num;
          let t = (normNum - hr.mn) / (hr.mx - hr.mn);
          if (track.gradientReverse) t = 1 - t;
          drawRingSegment(ringStart, ringStart + ringW, sampleTrackColor(track, t), borderAttrs);
          if (track.heatShowValues) {
            const rawCell = (hr.rawByLeaf.get(l) || [])[0];
            if (Number.isFinite(rawCell)) {
              const pv = L.polar(cx, cy, ringStart + ringW / 2, l.angle);
              let rot = l.angle - 90;
              if (l.angle > 180 && l.angle < 360) rot += 180;
              const vs = TT.fromParts({ font: ff, size: Math.max(5, Number(track.heatValueFontSize) || 8), bold: !!track.heatValueBold, italic: !!track.heatValueItalic, color: track.heatValueColor || '#222222' });
              TT.draw(null, pv.x, pv.y, heatValueText(track, rawCell), vs, { 'text-anchor': 'middle', 'dominant-baseline': 'middle', 'pointer-events': 'none', transform: `rotate(${rot} ${pv.x} ${pv.y})` });
            }
          }
        } else if (track.type === 'binary') {
          if (v == null || v === '') return;
          if (isExcluded(track, v)) return;
          const ok = evalBinaryLogic(track, v);
          if (!ok && !track.binaryShowFalse) return;
          const fill = ok ? track.binaryTrueColor : track.binaryFalseColor;
          const p = L.polar(cx, cy, rMid, l.angle);
          const autoSize = Math.min(ringW * 0.42, (gStep * Math.PI / 180) * rMid * 0.42);
          const shapeStyle = trackShapeStyle(track);
          const useManual = (tc.autoShapeSize === false) && Number(shapeStyle.size) > 0;
          const size = useManual ? Math.max(1, Number(shapeStyle.size)) : autoSize;
          const el = drawTrackSymbol(shapeStyle.shape || 'square', p.x, p.y, size, fill, shapeStyle.strokeColor, shapeStyle.strokeWidth, null, shapeStyle.fillOpacity);
          if (el) el.setAttribute("transform", `rotate(${(l.angle - 90)} ${p.x} ${p.y})`);
        } else if (track.type === 'bar') {
          const dom = radialBarDom || barDomain(track, leaves, false);
          const { mn, mx } = dom;
          const axVal = Number(track.barAxisValue) || 0;
          const num = parseFloat(v); if (!Number.isFinite(num)) return;
          const t = Math.max(0, Math.min(1, (num - mn) / (mx - mn)));
          const tAxis = Math.max(0, Math.min(1, (axVal - mn) / (mx - mn)));
          const rStart = segInner(tAxis);
          const rEnd = segInner(t);
          const barColor = barColorOf(track, l, colorMap);
          drawRingSegment(Math.min(rStart, rEnd), Math.max(rStart, rEnd), barColor, barOutlineAttrs);
          if (track.showValues) {
            const tsB = trackTextStyle(track);
            const fs = Math.max(6, Number(tsB.fontSize) || 10);
            const pad = fs * 0.8 + 4;
            const rTxt = isInv ? (rEnd - pad) : (rEnd + pad);
            const pTxt = L.polar(cx, cy, rTxt, l.angle);
            let rot = l.angle - 90;
            if (l.angle > 180 && l.angle < 360) rot += 180;
            const style = TT.fromParts({ font: ff, size: fs, color: tsB.color || '#333', bold: tsB.bold });
            TT.draw(null, pTxt.x, pTxt.y, Number(num).toFixed(2), style, { 'text-anchor': 'middle', 'dominant-baseline': 'middle', transform: `rotate(${rot} ${pTxt.x} ${pTxt.y})` });
          }
        } else if (track.type === 'text') {
          if (v == null || v === '') return;
          if (isExcluded(track, v)) return;
          const txt = String(v);
          const ts = trackTextStyle(track);
          const fill = colorOf(track, txt, colorMap, ts.color);
          const p = L.polar(cx, cy, rMid, l.angle);
          let rot = l.angle - 90, anchor = 'start';
          if (l.angle > 180 && l.angle < 360) { rot += 180; anchor = 'end'; }
          const style = TT.fromParts({ font: ts.fontFamily || ff, size: ts.fontSize, bold: ts.bold, italic: ts.italic, color: fill });
          drawText(null, p.x, p.y, txt, style, ts, { 'text-anchor': anchor, 'dominant-baseline': 'middle', transform: `rotate(${rot} ${p.x} ${p.y})` });
        } else if (track.type === 'multisymbol') {
          if (v == null || v === '') return;
          if (isExcluded(track, v)) return;
          const key = String(v);
          const shapeStyle = trackShapeStyle(track);
          const shape = (track.shapeMap && track.shapeMap[key]) || shapeStyle.shape || 'square';
          const fill = colorOf(track, key, colorMap);
          const p = L.polar(cx, cy, rMid, l.angle);
          const autoSize = Math.min(ringW * 0.42, (gStep * Math.PI / 180) * rMid * 0.42);
          const useManual = (tc.autoShapeSize === false) && Number(shapeStyle.size) > 0;
          const size = useManual ? Math.max(1, Number(shapeStyle.size)) : autoSize;
          const el = drawTrackSymbol(shape, p.x, p.y, size, fill, shapeStyle.strokeColor, shapeStyle.strokeWidth, null, shapeStyle.fillOpacity);
          if (el) el.setAttribute("transform", `rotate(${(l.angle - 90)} ${p.x} ${p.y})`);
        } else if (track.type === 'stackedbar') {
          if (v == null || v === '') return;
          let vals = String(v).split(',').map(parseFloat);
          if (!vals.length) return;
          if (track.percentMode) {
            const tot0 = vals.reduce((a, b) => a + (Number.isFinite(b) ? Math.max(0, b) : 0), 0) || 1;
            vals = vals.map(x => Number.isFinite(x) ? Math.max(0, x) / tot0 * 100 : 0);
          }
          const span = stackDomain ? (stackDomain.mx - stackDomain.mn) : 1;
          const cols = global.TreePalette.getCategoricalScheme(track.palette || 'tableau10');
          let cum = 0;
          vals.forEach((val, i) => {
            const vv = Number.isFinite(val) ? Math.max(0, val) : 0;
            const nextCum = cum + vv;
            const r0 = isInv ? (ringStart + ringW * (1 - nextCum / (span || 1))) : (ringStart + ringW * cum / (span || 1));
            const r1 = isInv ? (ringStart + ringW * (1 - cum / (span || 1))) : (ringStart + ringW * nextCum / (span || 1));
            const color = (track.columnColors && track.columnColors[track.columns[i]]) || cols[i % cols.length];
            drawRingSegment(Math.min(r0, r1), Math.max(r0, r1), color, barOutlineAttrs);
            cum = nextCum;
          });
        } else if (track.type === 'pie') {
          if (v == null || v === '') return;
          const vals = String(v).split(',').map(x => { const num = parseFloat(x); return Number.isFinite(num) ? Math.max(0, num) : 0; });
          if (!vals.length) return;
          const center = L.polar(cx, cy, rMid, l.angle);
          const tot = vals.reduce((a, b) => a + b, 0) || 1;
          const useManual = (tc.autoShapeSize === false) && Number(track.pieRadius) > 0;
          // 自适应：半径同时受环带厚度与单叶弧长限制（各留 8% 缝），不再被默认半径 9 卡住
          const cellArc = (gStep * Math.PI / 180) * rMid;
          const rPie = useManual
            ? Math.max(2, Number(track.pieRadius))
            : Math.max(2, Math.min(ringW * 0.46, cellArc * 0.46));
          const cols = global.TreePalette.getCategoricalScheme(track.palette || 'tableau10');
          let pa0 = -90;
          vals.forEach((val, i) => {
            const frac = Math.max(0, val) / tot;
            const pa1 = pa0 + frac * 360;
            const color = (track.columnColors && track.columnColors[track.columns[i]]) || cols[i % cols.length];
            if (frac >= 0.999) { C.el('circle', { cx: center.x, cy: center.y, r: rPie, fill: color }); return; }
            const pp0 = L.polar(center.x, center.y, rPie, pa0);
            const pp1 = L.polar(center.x, center.y, rPie, pa1);
            const large = (pa1 - pa0) > 180 ? 1 : 0;
            C.el('path', { d: `M ${center.x} ${center.y} L ${pp0.x} ${pp0.y} A ${rPie} ${rPie} 0 ${large} 1 ${pp1.x} ${pp1.y} Z`, fill: color });
            pa0 = pa1;
          });
        } else if (track.type === 'groupedbar') {
          if (v == null || v === '') return;
          const vals = String(v).split(',').map(parseFloat);
          const N = (track.columns || []).length;
          if (!N) return;
          const dom = stackDomain || barDomain(track, leaves, false);
          const span = dom.mx - dom.mn || 1;
          const localHalf = halfAngle / N;
          const pal = global.TreePalette.getCategoricalScheme(track.palette || 'tableau10');
          vals.forEach((val, i) => {
            if (!Number.isFinite(val) || i >= N) return;
            const t = Math.max(0, Math.min(1, (val - dom.mn) / span));
            const rStart = isInv ? (ringStart + ringW) : ringStart;
            const rEnd = isInv ? (ringStart + ringW * (1 - t)) : (ringStart + ringW * t);
            const rIn = Math.min(rStart, rEnd);
            const rOut = Math.max(rStart, rEnd);
            const centerAngle = l.angle + (i - (N - 1) / 2) * (2 * localHalf);
            const a0b = centerAngle - localHalf, a1b = centerAngle + localHalf;
            const color = (track.columnColors && track.columnColors[track.columns[i]]) || pal[i % pal.length];
            const p0i = L.polar(cx, cy, rIn, a0b), p0o = L.polar(cx, cy, rOut, a0b);
            const p1o = L.polar(cx, cy, rOut, a1b), p1i = L.polar(cx, cy, rIn, a1b);
            C.el("path", Object.assign({ d: `M ${p0i.x} ${p0i.y} L ${p0o.x} ${p0o.y} A ${rOut} ${rOut} 0 0 1 ${p1o.x} ${p1o.y} L ${p1i.x} ${p1i.y} A ${rIn} ${rIn} 0 0 0 ${p0i.x} ${p0i.y} Z`, fill: color }, barOutlineAttrs || {}));
          });
        } else if (track.type === 'multiheatmap') {
          if (v == null || v === '') return;
          if (!colRanges) return;
          const vals = colRanges.valuesByLeaf.get(l) || [];
          const N = (track.columns || []).length;
          if (!N) return;
          const cellW = ringW / N;
          vals.forEach((val, i) => {
            if (!Number.isFinite(val) || i >= N) return;
            let t = (val - colRanges.mn) / (colRanges.mx - colRanges.mn);
            if (track.gradientReverse) t = 1 - t;
            const fill = sampleTrackColor(track, t);
            // 与气泡图保持一致：反向布局下第 1 列也在外圈
            const ra = isInv ? (ringStart + ringW - i * cellW) : (ringStart + i * cellW);
            const rb = isInv ? (ringStart + ringW - (i + 1) * cellW) : (ringStart + (i + 1) * cellW);
            const r0 = Math.min(ra, rb), r1 = Math.max(ra, rb);
            const a0b = l.angle - halfStep, a1b = l.angle + halfStep;
            const p0i = L.polar(cx, cy, r0, a0b), p0o = L.polar(cx, cy, r1, a0b);
            const p1o = L.polar(cx, cy, r1, a1b), p1i = L.polar(cx, cy, r0, a1b);
            C.el("path", Object.assign({ d: `M ${p0i.x} ${p0i.y} L ${p0o.x} ${p0o.y} A ${r1} ${r1} 0 0 1 ${p1o.x} ${p1o.y} L ${p1i.x} ${p1i.y} A ${r0} ${r0} 0 0 0 ${p0i.x} ${p0i.y} Z`, fill }, borderAttrs || {}));
            if (track.heatShowValues) {
              const rawCell = (colRanges.rawByLeaf.get(l) || [])[i];
              if (Number.isFinite(rawCell)) {
                const pv = L.polar(cx, cy, (r0 + r1) / 2, l.angle);
                let rot = l.angle - 90;
                if (l.angle > 180 && l.angle < 360) rot += 180;
                const vs = TT.fromParts({ font: ff, size: Math.max(5, Number(track.heatValueFontSize) || 8), bold: !!track.heatValueBold, italic: !!track.heatValueItalic, color: track.heatValueColor || '#222222' });
                TT.draw(null, pv.x, pv.y, heatValueText(track, rawCell), vs, { 'text-anchor': 'middle', 'dominant-baseline': 'middle', 'pointer-events': 'none', transform: `rotate(${rot} ${pv.x} ${pv.y})` });
              }
            }
          });
        } else if (track.type === 'bubble') {
          if (v == null || v === '') return;
          const vals = String(v).split(',').map(parseFloat);
          const N = (track.columns || []).length;
          if (!N) return;
          const ggap = Math.max(0, Number(track.cellGap) || 0);
          const cellW = Math.max(2, (ringW - ggap * (N - 1)) / N);
          const fixedMode = (track.bubbleSizeMode === 'fixed');
          const fixedSize = Math.max(1, Number(track.bubbleFixedSize) || 5);
          const minSize = Math.max(1, Number(track.bubbleMinSize) || 2);
          const maxSize = Math.max(minSize, Number(track.bubbleMaxSize) || 10);
          const shapeStyle = trackShapeStyle(track);
          const shape = shapeStyle.shape || track.shape || 'circle';
          const showVals = !!track.bubbleShowValues;
          const vfs = Math.max(5, Number(track.bubbleValueFontSize) || 9);
          const vdec = Math.max(0, Math.min(6, Number(track.bubbleValueDecimals) || 2));
          const vStyle = TT.fromParts({ font: ff, size: vfs, color: track.bubbleValueColor || '#333333', bold: track.bubbleValueBold !== false });
          const palette = global.TreePalette.getCategoricalScheme(track.palette || 'tableau10');
          const colorFor = (col, i) => (track.columnColors && track.columnColors[col]) || palette[i % palette.length];
          const arcLenMax = (2 * halfStep) * Math.PI / 180 * rMid;
          vals.forEach((val, i) => {
            if (!Number.isFinite(val) || i >= N) return;
            const subR = isInv
              ? (ringStart + ringW - (i * (cellW + ggap) + cellW / 2))
              : (ringStart + i * (cellW + ggap) + cellW / 2);
            let size;
            if (fixedMode) size = fixedSize;
            else if (colRanges) {
              const t = Math.max(0, Math.min(1, (val - colRanges.min) / (colRanges.max - colRanges.min || 1)));
              size = minSize + t * (maxSize - minSize);
            } else size = minSize;
            size = Math.min(size, Math.max(1, cellW * 0.45), Math.max(1, arcLenMax * 0.45));
            const p = L.polar(cx, cy, subR, l.angle);
            const fill = colorFor(track.columns[i], i);
            const el = drawTrackSymbol(shape, p.x, p.y, size, fill, shapeStyle.strokeColor, shapeStyle.strokeWidth, null, shapeStyle.fillOpacity);
            if (el) el.setAttribute("transform", `rotate(${(l.angle - 90)} ${p.x} ${p.y})`);
            if (showVals) {
              const pTxt = L.polar(cx, cy, subR, l.angle);
              let rot = l.angle - 90;
              if (l.angle > 180 && l.angle < 360) rot += 180;
              TT.draw(null, pTxt.x, pTxt.y, Number(val).toFixed(vdec), vStyle, {
                'text-anchor': 'middle', 'dominant-baseline': 'middle',
                transform: `rotate(${rot} ${pTxt.x} ${pTxt.y})`, 'pointer-events': 'none'
              });
            }
          });
        } else if (track.type === 'feature') {
          const info = datasetValue(track, l);
          if (!info) return;
          const doms = parseFeatureString(info.raw);
          let rowMax = 0;
          doms.forEach(d => { const m = Math.max(d.start, d.end); if (m > rowMax) rowMax = m; });
          if (info.len != null && info.len > rowMax) rowMax = info.len;

          const dom = (featCtx && featCtx.dom) || computeFeatureDomain(track, leaves);
          const toR = v => isInv
            ? (ringStart + ringW * (1 - (v - dom.axMin) / (dom.axMax - dom.axMin)))
            : (ringStart + ringW * ((v - dom.axMin) / (dom.axMax - dom.axMin)));
          const endValue = track.featureAlign ? dom.axMax : rowMax;

          const lineC = (featCtx && featCtx.lineC) || track.featureLineColor || '#888888';
          const lineW = (featCtx && featCtx.lineW) || Math.max(0.2, Number(track.featureLineWidth) || 1);
          const lineGap = featCtx ? featCtx.lineGap : Math.max(0, Number(track.featureLineGap) || 0);
          const domStrokeW = (featCtx && featCtx.domStrokeW) || 1;

          if (endValue > dom.axMin) {
            const r0 = isInv ? (toR(dom.axMin) - lineGap) : (toR(dom.axMin) + lineGap);
            const r1 = toR(endValue);
            const p0 = L.polar(cx, cy, Math.max(0, r0), l.angle);
            const p1 = L.polar(cx, cy, Math.max(0, r1), l.angle);
            if (track.featureBaselineRect) {
              const rectRatio = Math.max(0.05, Math.min(5, Number(track.featureBaselineRectHeight) || 1));
              const rectStrokeW = Math.max(1, domStrokeW * rectRatio);
              const rectOp = track.featureBaselineRectOpacity != null ? Number(track.featureBaselineRectOpacity) : 1;
              C.el('line', {
                x1: p0.x, y1: p0.y, x2: p1.x, y2: p1.y,
                stroke: lineC, 'stroke-width': rectStrokeW, 'stroke-linecap': 'butt',
                opacity: rectOp,
                'pointer-events': 'none'
              });
            } else {
              C.el('line', {
                x1: p0.x, y1: p0.y, x2: p1.x, y2: p1.y,
                stroke: lineC, 'stroke-width': lineW, 'stroke-linecap': 'round',
                'pointer-events': 'none'
              });
            }
          }

          const specialSet = featCtx ? featCtx.specialSet : ((track.featureSpecialEnable && track.featureSpecialTypes)
            ? new Set(String(track.featureSpecialTypes).split(/[,，]/).map(s => s.trim()).filter(Boolean))
            : null);
          const specialRatio = featCtx ? featCtx.specialRatio : Math.max(0.1, Math.min(1, Number(track.featureSpecialHeightRatio) || 0.6));
          doms.forEach(d => {
            const rA = toR(d.start), rB = toR(d.end);
            const isSpecial = specialSet && specialSet.has(String(d.name));
            const thisStrokeW = isSpecial ? domStrokeW * specialRatio : domStrokeW;
            if (featLinkOn && d.name) {
              if (!featLinkBoxes.has(l)) featLinkBoxes.set(l, new Map());
              // 只记径向区间：连接线的角度锚点用槽位的中心线（l.angle），
              // 不取槽位边界——画成箭头时边界处的切向宽度会收窄到 0，
              // 带子如果从边界起笔就会悬在色块外侧、看着没连上。
              featLinkBoxes.get(l).set(String(d.name), {
                rIn: Math.min(rA, rB),
                rOut: Math.max(rA, rB)
              });
            }
            const fill = colorOf(track, d.name, colorMap);
            if (!(track.featureArrow && thisStrokeW >= 1)) {
              const p0 = L.polar(cx, cy, rA, l.angle);
              const p1 = L.polar(cx, cy, rB, l.angle);
              C.el('line', {
                x1: p0.x, y1: p0.y, x2: p1.x, y2: p1.y,
                stroke: fill, 'stroke-width': thisStrokeW, 'stroke-linecap': 'butt',
                'pointer-events': 'none'
              });
              return;
            }
            // 环形：箭头沿半径方向，尖端指向坐标终点，底边沿切向张开（宽度 = 环带厚度）
            const forward = (d.dir || 1) > 0;
            const rTip = forward ? rB : rA;
            const rTail = forward ? rA : rB;
            const g = featureArrowGeom(track, Math.abs(rTip - rTail), thisStrokeW);
            drawFeatureArcArrow(cx, cy, l.angle, rTail, rTip, thisStrokeW, g, fill);
          });
        }
      });
      if (featLinkOn) {
        for (let i = 0; i + 1 < leaves.length; i++) {
          const l1 = leaves[i], l2 = leaves[i + 1];
          if (l1.angle == null || l2.angle == null) continue;
          const A = featLinkBoxes.get(l1), B = featLinkBoxes.get(l2);
          if (!A || !B) continue;
          const da = ((l2.angle - l1.angle + 540) % 360) - 180;
          if (Math.abs(da) > 2.6 * halfStep) continue;
          const sgn = da > 0 ? 1 : -1;
          A.forEach((ba, key) => {
            if (featLinkSet && !featLinkSet.has(key)) return;
            const bb = B.get(key);
            if (!bb) return;
            // 两端都锚在槽位中心线上，带子从色块中间长出，箭头收窄也不会错位
            drawFeatureLinkRadial(featLinkG, cx, cy, l1.angle, l2.angle,
              ba.rIn, ba.rOut, bb.rIn, bb.rOut,
              featureLinkFill(track, key, colorMap), featLinkOp, featLinkCurve);
          });
        }
      }
      if (track.type === 'colorstrip' && track.showText) {
        const tsLocal = trackTextStyle(track);
        const verticalText = track.textOrientation === 'vertical';
        const drawOneText = (angle0, angle1, textVal) => {
          const midAngle = (angle0 + angle1) / 2;
          const radialOff = Number(track.colorstripTextOffsetX) || 0;
          const tangentOff = Number(track.colorstripTextOffsetY) || 0;
          const pR = L.polar(cx, cy, rMid + radialOff, midAngle);
          const pT = L.polar(0, 0, tangentOff, midAngle + 90);
          const p = { x: pR.x + pT.x, y: pR.y + pT.y };
          const arcLength = Math.max(2, (angle1 - angle0) * Math.PI / 180 * rMid);
          const availLength = verticalText ? Math.max(4, ringW - 4) : Math.max(4, arcLength - 4);
          const text = global.TreeDrawNode && global.TreeDrawNode.fitText
            ? global.TreeDrawNode.fitText(String(textVal), availLength, tsLocal.fontSize)
            : String(textVal);
          if (!text) return;
          let rot;
          if (verticalText) { rot = midAngle; if (midAngle > 90 && midAngle < 270) rot += 180; }
          else { rot = midAngle - 90; if (rot > 90) rot -= 180; if (rot < -90) rot += 180; }
          const style = TT.fromParts({
            font: tsLocal.fontFamily || ff, size: tsLocal.fontSize,
            bold: tsLocal.bold, italic: tsLocal.italic, color: tsLocal.color
          });
          drawText(null, p.x, p.y, text, style, tsLocal, {
            "text-anchor": "middle", "dominant-baseline": "middle",
            "pointer-events": "none",
            transform: `rotate(${rot} ${p.x} ${p.y})`
          });
        };
        if (track.mergeGroups) {
          let i = 0;
          while (i < leaves.length) {
            let j = i + 1;
            const v = String(datasetValue(track, leaves[i]) || '');
            while (j < leaves.length && String(datasetValue(track, leaves[j]) || '') === v) j++;
            if (v !== '' && leaves[i].angle != null) {
              drawOneText(leaves[i].angle - halfStep, leaves[j - 1].angle + halfStep, v);
            }
            i = j;
          }
        } else {
          leaves.forEach(l => {
            const v = datasetValue(track, l);
            if (v == null || v === '' || l.angle == null) return;
            drawOneText(l.angle - halfStep, l.angle + halfStep, v);
          });
        }
      }
      if ((track.type === 'multiheatmap' || track.type === 'bubble') && (track.columns || []).length) {
        drawColumnLabelsRadial(track, track.columns, ringStart, ringW, isInv, axisAng, gapDir, cx, cy);
      }
      if (track.type === 'feature' && featCtx) {
        const fdom = featCtx.dom;
        const toR = v => isInv
          ? (ringStart + ringW * (1 - (v - fdom.axMin) / (fdom.axMax - fdom.axMin)))
          : (ringStart + ringW * ((v - fdom.axMin) / (fdom.axMax - fdom.axMin)));
        // 轨道外框：showBox 此前在环形下完全不生效
        if (track.showBox) {
          const angsB = leaves.map(x => x.angle).filter(a => a != null);
          if (angsB.length) {
            const aB0 = Math.min(...angsB) - halfStep, aB1 = Math.max(...angsB) + halfStep;
            const rLo = Math.min(toR(fdom.axMin), toR(fdom.axMax));
            const rHi = Math.max(toR(fdom.axMin), toR(fdom.axMax));
            const p0i = L.polar(cx, cy, rLo, aB0), p0o = L.polar(cx, cy, rHi, aB0);
            const p1o = L.polar(cx, cy, rHi, aB1), p1i = L.polar(cx, cy, rLo, aB1);
            const lgB = (aB1 - aB0) > 180 ? 1 : 0;
            C.el('path', {
              d: `M ${p0i.x} ${p0i.y} L ${p0o.x} ${p0o.y} A ${rHi} ${rHi} 0 ${lgB} 1 ${p1o.x} ${p1o.y} L ${p1i.x} ${p1i.y} A ${rLo} ${rLo} 0 ${lgB} 0 ${p0i.x} ${p0i.y} Z`,
              fill: 'none', stroke: track.boxColor || '#bbbbbb',
              'stroke-width': Number(track.boxWidth) || 0.5,
              'stroke-dasharray': track.boxDashed ? '4 3' : '', 'pointer-events': 'none'
            });
          }
        }
        // 结构域名：此前环形下 featureShowLabel 也完全不生效
        if (track.featureShowLabel) {
          const lfs = Math.max(5, Number(track.featureLabelFontSize) || 8);
          const lblStyle = TT.fromParts({ font: ff, size: lfs, color: track.featureLabelColor || '#ffffff' });
          leaves.forEach(l => {
            if (l.angle == null) return;
            const info = datasetValue(track, l);
            if (!info) return;
            parseFeatureString(info.raw).forEach(d => {
              if (!d.name) return;
              const isSpecial = featCtx.specialSet && featCtx.specialSet.has(String(d.name));
              const thick = isSpecial ? featCtx.domStrokeW * featCtx.specialRatio : featCtx.domStrokeW;
              const forward = (d.dir || 1) > 0;
              const rTip = toR(forward ? d.end : d.start);
              const rTail = toR(forward ? d.start : d.end);
              const span = Math.abs(rTip - rTail);
              let rBodyB = rTip, avail = span - 2;
              if (track.featureArrow && thick >= 1) {
                const g = featureArrowGeom(track, span, thick);
                const dirR = rTip >= rTail ? 1 : -1;
                if (g.body <= 0.01) avail = span * 0.4;
                else { rBodyB = rTip - dirR * g.tri; avail = Math.abs(rBodyB - rTail) - 2; }
              }
              if (avail < 6) return;
              const txt = global.TreeDrawNode && global.TreeDrawNode.fitText
                ? global.TreeDrawNode.fitText(String(d.name), avail, lfs) : String(d.name);
              if (!txt) return;
              const p = L.polar(cx, cy, (rTail + rBodyB) / 2, l.angle);
              let rot = l.angle - 90;
              if (rot > 90) rot -= 180;
              if (rot < -90) rot += 180;
              TT.draw(null, p.x, p.y, txt, lblStyle, {
                'text-anchor': 'middle', 'dominant-baseline': 'middle',
                'pointer-events': 'none', transform: `rotate(${rot} ${p.x} ${p.y})`
              });
            });
          });
        }
        // 数值轴：线性布局底部那根“轴线 + 刻度”在环形里是沿半径的标尺（此前环形完全没有轴线）
        const fTs = trackTextStyle(track);
        const fTickFS = trackAxisFont(track);
        const fInt = Number(track.featureTickInterval);
        let fTickVals;
        if (Number.isFinite(fInt) && fInt > 0) {
          fTickVals = [];
          for (let v = fdom.axMin; v <= fdom.axMax + 1e-9; v += fInt) { fTickVals.push(v); if (fTickVals.length > 500) break; }
        } else fTickVals = [fdom.axMin, (fdom.axMin + fdom.axMax) / 2, fdom.axMax];
        const fFmt = v => {
          if (Math.abs(v - Math.round(v)) < 1e-9) return String(Math.round(v));
          const dec = Math.abs(fdom.axMax - fdom.axMin) < 10 ? 2 : 1;
          return Number(v.toFixed(dec)).toString();
        };
        const fMid = ringStart + ringW / 2;
        const fHalf = nameFS * 0.62 + fTickFS * 0.6;
        drawRadialValueAxis(cx, cy, axisAng, toR(fdom.axMin), toR(fdom.axMax),
          fTickVals.filter(v => v >= fdom.axMin - 1e-9 && v <= fdom.axMax + 1e-9)
            .map(v => ({ r: toR(v), label: fFmt(v) })),
          {
            fontSize: fTickFS,
            dir: gapDir,
            lineColor: trackAxisColor(),
            lineWidth: trackAxisWidth(),
            style: trackAxisStyle(ff, fTickFS),
            // 轨道名已挪到轴线顺时针一侧，轴线不再需要为它断开
            block: null
          });
      }
      if (isBarLike && barBoxAngles) {
        const { aStart, aEnd } = barBoxAngles;
        const large = (aEnd - aStart) > 180 ? 1 : 0;
        const domAxis = stackDomain || radialBarDom || barDomain(track, leaves, track.percentMode);
        if (track.showAxisNumbers) {
          const dom = domAxis;
          const axV = track.type === 'bar' ? (Number(track.barAxisValue) || 0) : dom.mn;
          const tAxis = (dom.mx - dom.mn) ? (axV - dom.mn) / (dom.mx - dom.mn) : 0;
          const segAxis = isInv ? (ringStart + ringW * (1 - Math.max(0, Math.min(1, tAxis)))) : (ringStart + ringW * Math.max(0, Math.min(1, tAxis)));
          const pb0 = L.polar(cx, cy, segAxis, aStart);
          const pb1 = L.polar(cx, cy, segAxis, aEnd);
          C.el('path', { d: `M ${pb0.x} ${pb0.y} A ${segAxis} ${segAxis} 0 ${large} 1 ${pb1.x} ${pb1.y}`, fill: 'none', stroke: trackAxisColor(), 'stroke-width': trackAxisWidth() });
          // 半径标尺 + 刻度数字（线性布局底部那根“轴线 + 刻度”在环形里的对应物）
          const bTs = trackTextStyle(track);
          const bFS = trackAxisFont(track);
          const spanV = (dom.mx - dom.mn) || 1;
          const rOfV = v => {
            const t = Math.max(0, Math.min(1, (v - dom.mn) / spanV));
            return isInv ? (ringStart + ringW * (1 - t)) : (ringStart + ringW * t);
          };
          const bInt = Number(track.axisInterval) > 0 ? Number(track.axisInterval) : spanV / 2;
          const bTicks = [];
          if (bInt > 0) {
            const v0 = Math.ceil(dom.mn / bInt - 1e-9) * bInt;
            for (let v = v0; v <= dom.mx + 1e-9; v += bInt) { bTicks.push(v); if (bTicks.length > 200) break; }
          }
          if (!bTicks.length) bTicks.push(dom.mn, dom.mx);
          const bMid = ringStart + ringW / 2;
          const bHalf = nameFS * 0.62 + bFS * 0.6;
          drawRadialValueAxis(cx, cy, axisAng, ringStart, ringStart + ringW,
            bTicks.filter(v => v >= dom.mn - 1e-9 && v <= dom.mx + 1e-9)
              .map(v => ({ r: rOfV(v), label: Number(v.toFixed(2)).toString() })),
            {
              fontSize: bFS,
              dir: gapDir,
              lineColor: trackAxisColor(),
              lineWidth: trackAxisWidth(),
              style: trackAxisStyle(ff, bFS),
              block: null
            });
        }
        // 参考线：环形下画成横跨该轨道的圆弧（此前 refLines 在环形完全没有输出）
        (track.refLines || []).forEach(rl => {
          if (!Number.isFinite(Number(rl.value))) return;
          const spanV = domAxis.mx - domAxis.mn || 1;
          const tRaw = (Number(rl.value) - domAxis.mn) / spanV;
          const t = Math.max(0, Math.min(1, tRaw));
          const rRef = isInv ? (ringStart + ringW * (1 - t)) : (ringStart + ringW * t);
          const pr0 = L.polar(cx, cy, rRef, aStart);
          const pr1 = L.polar(cx, cy, rRef, aEnd);
          C.el('path', {
            d: `M ${pr0.x} ${pr0.y} A ${rRef} ${rRef} 0 ${large} 1 ${pr1.x} ${pr1.y}`,
            fill: 'none', stroke: rl.color || '#e74c3c',
            'stroke-width': Number(rl.width) || 1,
            'stroke-dasharray': rl.dashed ? '4 3' : '',
            'pointer-events': 'none'
          });
        });
      }
      if (tc.trackNameShow && track.name) {
        const midR = ringStart + ringW / 2;
        // 轨道名不压轴线：所有轨道的标题都落在同一条径向（titleAng）上。
        // 径向放不下的窄轨道，标题原地转 90° 沿切线排，字号不变。
        const geom = radialTrackTitleGeom(st, titleAng, midR, ringW, tc.trackNameFontSize, track.name, nameEdge === 'right' ? -1 : 1);
        const p = L.polar(cx, cy, midR, geom.angle);
        const style = TT.fromParts({ font: ff, size: geom.size, bold: tc.trackNameBold, italic: tc.trackNameItalic, color: trackNameColor() });
        TT.draw(null, p.x, p.y, track.name, style, { "text-anchor": geom.anchor, "dominant-baseline": "middle", "data-track-title": track.id, transform: `rotate(${geom.rot} ${p.x} ${p.y})` });
      }
      const hitAngs = leaves.map(l => l.angle).filter(a => a != null);
      if (hitAngs.length) {
        const aStartHit = Math.min(...hitAngs) - halfStep;
        const aEndHit = Math.max(...hitAngs) + halfStep;
        const arcSpan2 = aEndHit - aStartHit;
        const largeArc = arcSpan2 > 180 ? 1 : 0;
        const p0i = L.polar(cx, cy, ringStart, aStartHit);
        const p0o = L.polar(cx, cy, ringStart, aEndHit);
        const p1o = L.polar(cx, cy, ringStart + ringW, aEndHit);
        const p1i = L.polar(cx, cy, ringStart + ringW, aStartHit);
        C.el("path", {
          d: `M ${p0i.x} ${p0i.y} A ${ringStart} ${ringStart} 0 ${largeArc} 1 ${p0o.x} ${p0o.y} L ${p1o.x} ${p1o.y} A ${ringStart + ringW} ${ringStart + ringW} 0 ${largeArc} 0 ${p1i.x} ${p1i.y} Z`,
          fill: "transparent", stroke: "none", "pointer-events": "all", "data-track-band": track.id, style: "cursor:grab"
        });
      }
      placed.push({ track, ringW, ringStart });
      rBase = isInv ? ringStart : (ringStart + ringW);
    });
    customTracks.forEach(track => {
      if (track.type !== 'connect') return;
      const band = connectBands.get(track.id);
      if (band) {
        drawOneConnectTrackRadial(track, band.ringStart, band.ringW, leaves, false);
        return;
      }
      if (isInv) {
        const baseR = rBase;
        drawOneConnectTrackRadial(track, baseR, 0, leaves, true);
        placed.push({ track, ringW: 0, ringStart: baseR });
      }
    });
    if (tc.extendLineShow && customTracks.some(t => t.type !== 'legend')) {
      const ls = SS.lineStyle(tc.extendLineStyle || {});
      const lineAttrs = SS.lineAttrs(ls);
      lineAttrs['pointer-events'] = 'none';
      const svgEl = C.getSvg();
      const guideG = C.el('g', { class: 'track-guide-lines', 'pointer-events': 'none' });
      svgEl.insertBefore(guideG, svgEl.firstChild);
      const labelR = C.getRadialLabelR();
      const endR = rBase;
      leaves.forEach(l => {
        if (l.angle == null) return;
        const startR = isInv ? (labelR - 4) : (labelR + 4);
        const p1 = L.polar(cx, cy, Math.max(0, startR), l.angle);
        const p2 = L.polar(cx, cy, Math.max(0, endR), l.angle);
        C.el('line', Object.assign({}, lineAttrs, {
          x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y
        }), guideG);
      });
    }
    applyBubbleTrackBg(true, placed, leaves, 0, null, halfStep);

    const _rootR = L.getRadialInnerBase() + C.radialMaxR(st) * tMaxUsed / maxD2;
    const _ringEdge = Math.max(0, rBase - Math.max(0, Number(tc.trackGap) || 0));
    if (C.setRadialOuterR) C.setRadialOuterR(_ringEdge);
    // 比例尺用真实外缘（最后一圈轨道/标签的外边界），不再减 trackGap
    if (C.setRadialContentR) C.setRadialContentR(Math.max(rBase, _rootR));
    const legendX = isInv ? (cx + _rootR + 16) : (cx + _ringEdge + 20);
    let legendY = isInv ? (cy - _rootR) : (cy - 150);
    placeTrackLegends(placed, legendX, legendY);
  }
  finishLegendLayout();
}

C.registerSnapshot('customTracks', () => ({
  tracks: JSON.parse(JSON.stringify(customTracks, (k, v) => {
    if (k === '_colorCache' || k === '_shapeCache' || k === 'data') return undefined;
    return v;
  })),
  trackSeq,
  trackCommon: { ...trackCommon }
}), s => {
  if (Array.isArray(s.tracks)) {
    customTracks = s.tracks;
    customTracks.forEach(t => {
      if (!t) return;
      if (t.type === 'connect') {
        if (t.connectOffsetRect == null && t.connectOffset != null) {
          t.connectOffsetRect = Number(t.connectOffset) || 0;
        }
        if (!Array.isArray(t._connectRawRows)) t._connectRawRows = [];
        if (!Array.isArray(t.data)) t.data = [];
      } else if (t.type !== 'legend') {
        if (!t.data || typeof t.data !== 'object' || Array.isArray(t.data)) t.data = {};
      }
      if (!Array.isArray(t.columns)) t.columns = [];
      if (!Array.isArray(t.refLines)) t.refLines = [];
      if (!Array.isArray(t.legendItems)) t.legendItems = [];
      if (!Array.isArray(t.excludedValues)) t.excludedValues = [];
      if (!t.customColors || typeof t.customColors !== 'object') t.customColors = {};
      if (!t.columnColors || typeof t.columnColors !== 'object') t.columnColors = {};
      if (!t.shapeMap || typeof t.shapeMap !== 'object') t.shapeMap = {};
      if (t.type === 'gene') {
        if (t.geneRaw == null) t.geneRaw = '';
        if (!Array.isArray(t.geneTypes)) t.geneTypes = geneDefaultTypes();
        if (!t.geneTypeMap || typeof t.geneTypeMap !== 'object' || Array.isArray(t.geneTypeMap)) t.geneTypeMap = {};
        if (t.geneHeight == null) t.geneHeight = 12;
        if (t.geneGapX == null) t.geneGapX = 2;
        if (t.geneFontSize == null) t.geneFontSize = 9;
        if (t.geneFontBold == null) t.geneFontBold = true;
        if (t.geneInputMode !== 'column') t.geneInputMode = 'text';
        if (t.geneColumn == null) t.geneColumn = '';
        if (t.geneOutlineMode !== 'fill') t.geneOutlineMode = 'uniform';
        if (t.geneOutlineColor == null) t.geneOutlineColor = '#333333';
        if (t.geneOutlineWidth == null) t.geneOutlineWidth = 0.4;
        if (t.geneExclColor == null) t.geneExclColor = '#0000cc';
        if (t.geneExclLineLength == null) t.geneExclLineLength = 0;
        if (t.geneExclFontSize == null) t.geneExclFontSize = 0;
        if (t.geneArrowMode == null) t.geneArrowMode = false;
        if (t.geneArrowScale == null) t.geneArrowScale = 0.7;
        const defTypes = geneDefaultTypes();
        t.geneTypes.forEach(ty => {
          const d = defTypes.find(x => x.id === ty.id);
          if (ty.widthRatio == null) {
            if (d && d.widthRatio != null) ty.widthRatio = d.widthRatio;
            else ty.widthRatio = Math.max(0.1, (Number(ty.width) || 20) / Math.max(4, Number(t.geneHeight) || 12));
          }
          if (ty.legend == null) ty.legend = d ? d.legend : String(ty.name || '');
        });
        if (!t.legendTitle || t.legendTitle === I.t('trackTypeGene')) t.legendTitle = 'Gene order';
      }
      if (t.type === 'msa') {
        if (t.msaInputMode !== 'column') t.msaInputMode = 'text';
        if (t.msaColumn == null) t.msaColumn = '';
        if (t.msaRaw == null) t.msaRaw = '';
        if (t.msaSeqType !== 'protein') t.msaSeqType = 'dna';
        if (!['builtin', 'custom', 'none'].includes(t.msaColorMode)) t.msaColorMode = 'builtin';
        if (!t.msaScheme) t.msaScheme = t.msaSeqType === 'protein' ? 'protein_meme8' : 'dna_base';
        if (t.msaCustomGroups == null) t.msaCustomGroups = '';
        if (!['scheme', 'palette'].includes(t.msaColorSource)) t.msaColorSource = 'scheme';
        if (!t.msaPalette) t.msaPalette = 'tableau10';
        if (!t.msaLetterFont) t.msaLetterFont = 'Consolas';
        if (t.msaFontSize == null) t.msaFontSize = 9;
        if (t.msaFontBold == null) t.msaFontBold = true;
        if (t.msaShowLetters == null) t.msaShowLetters = true;
        if (t.msaLetterColor == null) t.msaLetterColor = '#182320';
        if (!t.msaLetterCase) t.msaLetterCase = 'origin';
        if (!t.msaSameMode) t.msaSameMode = 'origin';
        if (t.msaSameChar == null) t.msaSameChar = '';
        if (!t.msaDiffMode) t.msaDiffMode = 'origin';
        if (t.msaDiffChar == null) t.msaDiffChar = '';
        if (t.msaGapChar == null) t.msaGapChar = '-';
        if (!t.msaRefMode) t.msaRefMode = 'none';
        if (t.msaRefName == null) t.msaRefName = '';
        if (t.msaRefText == null) t.msaRefText = '';
        if (t.msaRefIgnoreGaps == null) t.msaRefIgnoreGaps = true;
        if (t.msaRefThreshold == null) t.msaRefThreshold = 0;
        if (t.msaColorTarget !== 'text') t.msaColorTarget = 'background';
        if (t.msaColorThreshold == null) t.msaColorThreshold = 0;
        if (t.msaColorSame == null) t.msaColorSame = true;
        if (t.msaColorDiff == null) t.msaColorDiff = true;
        if (t.msaShowGap != null && t.msaColorGap == null) { t.msaColorGap = !!t.msaShowGap; delete t.msaShowGap; }
        if (t.msaColorGap == null) t.msaColorGap = false;
        if (t.msaGapColor == null) t.msaGapColor = '#d9d9d9';
        if (t.msaUniformBgColor == null) t.msaUniformBgColor = '#ffffff';
        if (t.msaUncoloredColor == null) t.msaUncoloredColor = '#f2f2f2';
        if (t.msaUncoloredTextColor == null) t.msaUncoloredTextColor = '#888888';
        if (t.msaHeight == null) t.msaHeight = 14;
        if (t.msaCellWidth == null) t.msaCellWidth = 8;
        if (t.msaCellGap == null) t.msaCellGap = 0;
        if (t.msaFillOpacity == null) t.msaFillOpacity = 1;
        if (t.msaAxisTickInterval == null) t.msaAxisTickInterval = 0;
        if (t.msaBorderColor == null) t.msaBorderColor = '#ffffff';
        if (t.msaBorderWidth == null) t.msaBorderWidth = 0;
        if (!t.legendTitle || t.legendTitle === I.t('trackTypeMsa')) t.legendTitle = I.t('msaLegendDefault');
        t._msaColorCache = null;
      }
      if (t.type === 'feature') {
        if (!t.featureInputMode) t.featureInputMode = 'string';
        if (!Array.isArray(t.featureTableRows)) t.featureTableRows = [];
        if (t.featureSpecialTypes == null) t.featureSpecialTypes = "5' UTR,3' UTR";
        if (t.featureSpecialEnable == null) t.featureSpecialEnable = false;
        if (t.featureSpecialHeightRatio == null) t.featureSpecialHeightRatio = 0.6;
        if (t.featureArrow == null) t.featureArrow = false;
        if (t.featureArrowSize == null) t.featureArrowSize = 1;
        if (t.featureLinkEnable == null) t.featureLinkEnable = false;
        if (t.featureLinkGenes == null) t.featureLinkGenes = '';
        if (t.featureLinkColorMode == null) t.featureLinkColorMode = 'palette';
        if (t.featureLinkColor == null) t.featureLinkColor = '#4DBBD5';
        if (t.featureLinkOpacity == null) t.featureLinkOpacity = 0.35;
        if (t.featureLinkCurve == null) t.featureLinkCurve = 0.5;
      }
      if (t.type === 'bubble') {
        if (t.bubbleBgShow == null) t.bubbleBgShow = false;
        if (t.bubbleBgColor == null) t.bubbleBgColor = '#f0f4f8';
        if (t.bubbleBgOpacity == null) t.bubbleBgOpacity = 0.6;
        if (t.bubbleBgBorderWidth == null) t.bubbleBgBorderWidth = 0;
        if (t.bubbleBgBorderColor == null) t.bubbleBgBorderColor = '#b9c6d2';
      }
    });
  }
  if (typeof s.trackSeq === 'number') trackSeq = s.trackSeq;
  if (s.trackCommon) Object.assign(trackCommon, s.trackCommon);
  // 快照恢复（撤销/重做/换工程）时同步“已知轨道 id”：
  // 否则被恢复回来的旧轨道会被误判成“新增轨道”，从而清空所有手动图例位置。
  legendTrackIds = (customTracks || []).map(t => t && t.id).filter(v => v != null);
  if (global.TreeTracks && global.TreeTracks.tracks) {
    global.TreeTracks.tracks.forEach(t => {
      try { refreshTrackData(t); } catch (err) { console.warn('[customTracks set] refreshTrackData failed:', err, t && t.type, t && t.id); }
    });
    global.TreeTracks.tracks.forEach(t => {
      if (!t) return;
      if (t.type === 'connect') { if (!Array.isArray(t.data)) t.data = []; }
      else if (t.type !== 'legend') { if (!t.data || typeof t.data !== 'object' || Array.isArray(t.data)) t.data = {}; }
    });
  }
});
global.TreeTracks = {
  get tracks() { return customTracks; },
  get trackCommon() { return trackCommon; }, set trackCommon(v) { Object.assign(trackCommon, v); },
  trackTypeLabel, trackDefaultName, newTrackDefaults,
  addCustomTrack, updateCustomTrack, removeCustomTrack, toggleCustomTrack,
  buildTrackData, buildMultiTrackData, refreshTrackData,
  parseFeatureTableText, applyFeatureTable, generateRandomFeatureTable,
  geneTypesOf, geneRuleType, geneUniqueNames, geneRowPitch, applyGeneText, generateGeneExample, geneFillLeaves,
  msaSchemes, msaPalettes, msaGroupsOf, msaGroupColors, msaColorOf, msaRowsOf,
  applyMsaText, generateMsaExample, msaNaturalWidth,
  msaSeqTypeOf, msaParseCustomGroups, msaReferenceOf, msaColumnRatios,
  msaDisplayLetter, msaApplyCase, msaDefaultSchemeColors, msaIsGap, msaNormalizeSeq,
  drawMsaTrackRect,
  getTrackColorMap, collectUniqueValues, renderCustomTracks,
  computeTrackWidth, defaultTrackWidth, trackWidthForInput, radialTrackWidthWeighted,
  featureNamesOf: collectUniqueValues,
  datasetValue, getBarColumnValues, getBarColorMap,
  drawTrackSymbol, sampleTrackColor, evalBinaryLogic,
  featureArrowGeom, drawFeatureArcArrow,
  radialTrackTitleGeom, radialTrackTitleAngle, radialNameEdge,
  trackTextStyle, trackBorderStyle, trackShapeStyle,
  resetLegendPins, syncLegendSoloClass, finishLegendLayout, legendSoloId: 0,
  _legendDrawn: false
};
})(window);