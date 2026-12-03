(function (global) {
'use strict';
const C = global.TreeCore;
const T = global.TreeTraverse;
const L = global.TreeLayout;
const TT = global.TreeText;
const SS = global.TreeStyle;
const W = global.TreeCommonWidgets;
const drawText = (p, x, y, t, s, ts, e) => W.drawTextWithBg(TT, p, x, y, t, s, ts, e);

function fontFam() { return C.state.fontFamily || 'Times New Roman'; }

function drawLegend(customX, customY) {
  const st = C.state;
  if (!st.showLegend || !global.TreeRanges) return 0;
  const colorRanges = global.TreeRanges.colorRanges;
  if (!colorRanges.length) return 0;
  const tc = (global.TreeTracks && global.TreeTracks.trackCommon) || {};
  // 统一由图例排版器（placeTrackLegends）传入绝对坐标；无参调用时沿用旧状态位置
  const baseX = (customX != null) ? Number(customX) : (Number(st.legendX) || 760) + (Number(st.legendOffsetX) || 0);
  const baseY = (customY != null) ? Number(customY) : (Number(st.legendY) || 60) + (Number(st.legendOffsetY) || 0);
  const lx = baseX;
  const ly = baseY;
  const scale = tc.legendScale || 1;
  const tsTitle = SS.textStyle(st.textStyles.legendTitle);
  const tsItem = SS.textStyle(st.textStyles.legendText);
  const fs = Math.max(6, Number(tsItem.fontSize) || 11) * scale;
  const pad = 10;
  const titleFS = Math.max(6, Number(tsTitle.fontSize) || 12) * scale;
  const showTitle = tc.legendTitleShow !== false;
  const title = showTitle ? (st.legendTitle != null ? st.legendTitle : "Groups") : "";
  const maxPerRow = Math.max(0, Number(tc.legendMaxPerRow) || 0);
  const g = C.el("g", { class: "legend-box", "data-legend": "1", "data-legend-range": "1", "data-legend-id": "-1", style: "cursor:move", transform: `translate(${lx} ${ly})` });
  const titleStyle = TT.fromParts({ font: tsTitle.fontFamily || fontFam(), size: titleFS, bold: tsTitle.bold, italic: tsTitle.italic, color: tsTitle.color || "#222222" });
  const itemStyle = TT.fromParts({ font: tsItem.fontFamily || fontFam(), size: fs, bold: tsItem.bold, italic: tsItem.italic, color: tsItem.color || "#222222" });
  let xx = 0, yy = 0, rowItems = 0;
  if (title) { drawText(g, 0, titleFS, title, titleStyle, tsTitle, { "pointer-events": "none" }); yy = titleFS + 14; }
  const items = colorRanges.map((r, i) => ({ label: r.label || ("Range " + r.id), color: r.color }));
  let maxItemW = 0;
  items.forEach(it => { const w = fs + 8 + global.PlotCommon.measureText(it.label, fs); if (w > maxItemW) maxItemW = w; });
  let maxX = 0;
  items.forEach(it => {
    const wItem = fs + 8 + global.PlotCommon.measureText(it.label, fs);
    if (maxPerRow > 0 && rowItems >= maxPerRow) { xx = 0; yy += fs + 6; rowItems = 0; }
    C.el("rect", { x: xx, y: yy, width: fs, height: fs, fill: it.color, rx: 2 }, g);
    drawText(g, xx + fs + 4, yy + fs * 0.85, it.label, itemStyle, tsItem);
    const stepW = (maxPerRow > 0) ? maxItemW : wItem;
    xx += stepW + 8; rowItems++;
    maxX = Math.max(maxX, xx);
  });
  yy += fs + pad;
  C.el("rect", { x: 0, y: 0, width: maxX + pad, height: yy, fill: "transparent", "pointer-events": "all" }, g).setAttribute("class", "legend-hit");
  return yy;
}

let colorRanges = [];
let rangeSeq = 0;
// 分组色带图例的手动位置（与轨道图例同样可拖动/双击单独移动，可随快照保存）
let rangeLegendX = null, rangeLegendY = null, rangeLegendCol = null;
let rangeCover = "label";
// 标签模式下的色条宽度：uniform=全组对齐到最长标签，perGroup=按各组最长标签
let rangeLabelFit = "uniform";
let rangeColorBranches = false;
let rangeColorLabels = false;
let rangeBorder = 0;
let rangeBorderColor = "#333333";
let rangeShowLabels = false;
let rangeLabelSize = 13;
let rangeLabelColor = "";
let rangeLabelBold = true;
let rangeLabelItalic = false;
let rangeLabelFont = "";
let rangeLabelTrackShow = true;
let rangeLabelTrackWidth = 60;
let rangeLabelTrackAutoWidth = false;
let rangeLabelTrackOffset = 0;
let rangeLabelTrackOpacity = 1;
let rangeLabelTrackTextOrientation = 'horizontal';
let rangeLabelTrackTitle = 'Groups';
let rangeLabelTrackTitleShow = true;
let rangeLabelTrackTextOffsetX = 0;
let rangeLabelTrackTextOffsetY = 0;
let ringPalette = "tableau10";

function paletteColor(i) {
  if (global.TreePalette && global.TreePalette.getCategoricalColors) {
    const pal = global.TreePalette.getCategoricalColors(ringPalette || "tableau10", 0);
    return pal[i % Math.max(1, pal.length)] || "#cccccc";
  }
  return "#cccccc";
}
function recolorRangesByPalette() { colorRanges.forEach((r, i) => { r.color = paletteColor(i); }); }
function rangeById(id) { return colorRanges.find(r => r.id === id) || null; }
function getRangeColorForNode(n) {
  if (!n) return null;
  if (!colorRanges.length) return null;
  let cur = n;
  while (cur) {
    if (cur.rangeId != null) {
      const r = colorRanges.find(x => x.id === cur.rangeId);
      return r ? r.color : null;
    }
    cur = cur.parent;
  }
  return null;
}
function rangeMembers(id) {
  const out = [];
  T.allWalk(C.getRoot(), n => { if (n.rangeId === id) out.push(n); });
  return out;
}
function clearAllColorRanges() {
  colorRanges = [];
  T.allWalk(C.getRoot(), n => { if (n.rangeId != null) n.rangeId = null; });
}

function rectangularRangeSegments(leaves, ranges, fallbackHeight) {
  const ordered = [...leaves].sort((a, b) => a.y - b.y);
  const bounds = T.leafRowBounds(ordered, fallbackHeight);
  const ids = new Set(ranges.map(r => r.id));
  const segments = []; let current = null;
  ordered.forEach(leaf => {
    let owner = leaf;
    while (owner && !ids.has(owner.rangeId)) owner = owner.parent;
    if (!owner) { current = null; return; }
    const row = bounds.get(leaf);
    if (!current || current.id !== owner.rangeId) {
      current = { id: owner.rangeId, node: owner, leaves: [], x0: owner.x, top: row.top, bottom: row.bottom, leafRows: new Map() };
      segments.push(current);
    }
    current.leaves.push(leaf);
    current.leafRows.set(leaf.id, row);
    current.x0 = Math.min(current.x0, owner.x);
    current.bottom = row.bottom;
  });
  return segments;
}

// dir：矩形色带的渐变方向。'root' = 由根（固定端）向标签渐显，'label' = 由标签向根渐显。
// 反转时树根在右、标签在左，原来写死的 x1/x2 会让渐变方向整体反过来，所以改成按方向生成。
function rangePaint(range, key, radial, inner, outer, invert, dir) {
  inner = inner || 0; outer = outer || 1;
  if (!C.state.rangeGradient) return range.color;
  const id = `range-gradient-${range.id}-${key}${invert ? '-inv' : ''}`;
  const defs = C.getSvg().querySelector("defs") || C.el("defs");
  const leftToRight = dir === 'label' ? invert : !invert;
  const gradient = radial
    ? C.el("radialGradient", { id, gradientUnits: "userSpaceOnUse", cx: 470, cy: 380, r: outer }, defs)
    : C.el("linearGradient", { id, x1: leftToRight ? "0%" : "100%", y1: "0%", x2: leftToRight ? "100%" : "0%", y2: "0%" }, defs);
  if (radial) {
    const innerPct = Math.min(99, inner / Math.max(1, outer) * 100);
    if (invert) {
      C.el("stop", { offset: "0%", "stop-color": range.color, "stop-opacity": 0 }, gradient);
      C.el("stop", { offset: `${innerPct}%`, "stop-color": range.color, "stop-opacity": 1 }, gradient);
      C.el("stop", { offset: "100%", "stop-color": range.color, "stop-opacity": 0.02 }, gradient);
    } else {
      C.el("stop", { offset: `${innerPct}%`, "stop-color": range.color, "stop-opacity": 0.02 }, gradient);
      C.el("stop", { offset: "100%", "stop-color": range.color, "stop-opacity": 1 }, gradient);
    }
  } else {
    // 0% 端为固定端（根 / 分支 / 轴线），100% 端为标签端
    C.el("stop", { offset: "0%", "stop-color": range.color, "stop-opacity": 0.02 }, gradient);
    C.el("stop", { offset: "100%", "stop-color": range.color, "stop-opacity": 1 }, gradient);
  }
  return `url(#${id})`;
}

// 旧存档值兼容：full 归入对齐轴，none 归入关闭
function normalizeCover() {
  if (rangeCover === "full") rangeCover = "axis";
  else if (rangeCover === "none") rangeCover = "off";
}

// 单叶标签的外缘（反转取最左，常规取最右）
function leafLabelEdge(leaf, isInv, fallback) {
  const lbl = C.getSvg().querySelector('.leaf-label[data-id="' + leaf.id + '"]');
  if (lbl) {
    try {
      const b = lbl.getBBox();
      if (isFinite(b.x) && isFinite(b.width)) {
        return isInv ? b.x - 6 : b.x + b.width + 6;
      }
    } catch (_) {}
  }
  return fallback;
}
// 一组叶子标签的外缘：按组取最长/最左
function groupLabelEdge(leaves, isInv, fallback) {
  let edge = isInv ? Infinity : -Infinity;
  leaves.forEach(l => { edge = isInv ? Math.min(edge, leafLabelEdge(l, isInv, edge)) : Math.max(edge, leafLabelEdge(l, isInv, edge)); });
  return isFinite(edge) ? edge : fallback;
}

function drawRectangularRanges() {
  normalizeCover();
  if (rangeCover === "off") return;
  const leaves = T.visibleLeaves(C.getRoot());
  const st = C.state;
  const isInv = C.isTrue(st.invert);
  const rowH = Math.max(14, st.fontSize * 1.05) * (st.scaleV || 1);
  const segments = rectangularRangeSegments(leaves, colorRanges, rowH);
  let labelEdge;
  if (isInv) {
    labelEdge = Infinity;
    C.getSvg().querySelectorAll(".leaf-label").forEach(label => {
      try {
        const b = label.getBBox();
        if (isFinite(b.x)) labelEdge = Math.min(labelEdge, b.x - 6);
      } catch (_) {}
    });
    if (!isFinite(labelEdge)) labelEdge = global.TreeDrawNode.labelRightEdge();
  } else {
    labelEdge = -Infinity;
    C.getSvg().querySelectorAll(".leaf-label").forEach(label => {
      try {
        const b = label.getBBox();
        if (isFinite(b.x) && isFinite(b.width)) labelEdge = Math.max(labelEdge, b.x + b.width + 6);
      } catch (_) {}
    });
    if (!isFinite(labelEdge)) labelEdge = global.TreeDrawNode.labelRightEdge();
  }
  const root = C.getRoot();
  const maxD = Math.max(T.maxDepth(root, 0), 1);
  const treeW = 560 * (st.scaleH || 1);
  const rootPos = root.x;
  const pxPerUnit = treeW / maxD;
  const tipPos = isInv ? (rootPos - treeW) : (rootPos + treeW);
  function tickPx(v) {
    const t = st.axisReverse ? (maxD - v) : v;
    return isInv ? (rootPos - t * pxPerUnit) : (rootPos + t * pxPerUnit);
  }
  let axisMinX = Math.min(rootPos, tipPos);
  let axisMaxX = Math.max(rootPos, tipPos);
  const rlCfg = st.rangeLabelConfig;
  if (rlCfg && rlCfg.show && rlCfg.field) {
    T.allWalk(root, n => {
      if (!T.hasRealChildren(n)) return;
      const m = (n.meta || []).find(mm => mm.field === rlCfg.field);
      if (m && Array.isArray(m.value) && m.value.length >= 2) {
        const lo = Number(m.value[0]), hi = Number(m.value[1]);
        if (Number.isFinite(lo)) { const x = tickPx(lo); axisMinX = Math.min(axisMinX, x); axisMaxX = Math.max(axisMaxX, x); }
        if (Number.isFinite(hi)) { const x = tickPx(hi); axisMinX = Math.min(axisMinX, x); axisMaxX = Math.max(axisMaxX, x); }
      }
    });
  }
  {
    const r = C.getAxisRange(maxD);
    const xLo = tickPx(r.vLo);
    const xHi = tickPx(r.vHi);
    if (Number.isFinite(xLo) && Number.isFinite(xHi)) {
      axisMinX = Math.min(axisMinX, xLo, xHi);
      axisMaxX = Math.max(axisMaxX, xLo, xHi);
    }
  }
  const bg = C.el("g", { class: "range-backgrounds" });
  C.getSvg().insertBefore(bg, C.getSvg().firstChild);
  segments.forEach((segment, index) => {
    const range = rangeById(segment.id);
    if (!range) return;
    // 固定端（远离标签一侧），由覆盖范围决定；标签端由标签背景范围决定
    let fixed;
    const alignedMode = st.labelPosition === "aligned" && st.lineShape !== "slanted";
    if (rangeCover === "root") fixed = rootPos;
    else if (rangeCover === "axis") fixed = isInv ? axisMaxX : axisMinX;
    else if (rangeCover === "clade") fixed = segment.x0;
    else {
      // 覆盖范围=标签：固定端取标签内缘（贴着文字、朝树的那一侧）
      fixed = alignedMode
        ? C.alignedLabelX()
        : (isInv
          ? Math.max(...segment.leaves.map(l => l.x - 8))   // 反转：标签向左生长，取最靠右的叶尖
          : Math.min(...segment.leaves.map(l => l.x + 8))); // 正向：取最靠左的叶尖
    }
    // 标签端：uniform=全局最长，perGroup=组最长，perLeaf=逐叶
    let edges;
    if (rangeLabelFit === "uniform") edges = [{ x: labelEdge, top: segment.top, bottom: segment.bottom }];
    else if (rangeLabelFit === "perGroup") edges = [{ x: groupLabelEdge(segment.leaves, isInv, labelEdge), top: segment.top, bottom: segment.bottom }];
    else edges = segment.leaves.map(l => {
      const row = segment.leafRows && segment.leafRows.get(l.id);
      return { x: leafLabelEdge(l, isInv, labelEdge), top: row ? row.top : segment.top, bottom: row ? row.bottom : segment.bottom };
    });
    edges.forEach(seg => {
      const edge = seg.x;
      const x0 = isInv ? Math.min(edge, fixed) : Math.min(fixed, edge);
      const width = Math.max(3, Math.abs(fixed - edge));
      const attrs = {
        x: x0, y: seg.top, width,
        height: seg.bottom - seg.top,
        fill: rangePaint(range, index, false, 0, 1, isInv, 'root'),
        opacity: st.rangeOpacity,
        "data-range": range.id, "data-id": segment.node.id,
        class: "range-background clickable"
      };
      if (rangeBorder > 0) { attrs.stroke = rangeBorderColor; attrs["stroke-width"] = rangeBorder; }
      C.el("rect", attrs, bg);
    });
  });
}
function circularSpan(angles, halfStep) {
  const a = angles.map(x => ((Number(x) % 360) + 360) % 360).sort((x, y) => x - y);
  if (!a.length) return null;
  if (a.length === 1) return { a0: a[0] - halfStep, a1: a[0] + halfStep };
  let gap = -1, gi = -1;
  for (let i = 0; i < a.length; i++) {
    const next = (i + 1 < a.length) ? a[i + 1] : a[0] + 360;
    const d = next - a[i];
    if (d > gap) { gap = d; gi = i; }
  }
  if (gap > 359.999) return { a0: a[0] - halfStep, a1: a[0] + halfStep };
  const start = a[(gi + 1) % a.length];
  const end = (gi === a.length - 1) ? a[gi] : a[gi] + 360;
  return { a0: start - halfStep, a1: end + halfStep };
}

// 环形标签的径向锚点：与 tree-draw-node 完全一致（对齐布局用 getRadialLabelR，
// 末端布局用叶尖 ±8，再叠加反转与 labelShift）。返回值与节点坐标同一坐标系。
function radialLabelAnchor(leaf, st, inv, alignedLabels) {
  const shift = Number(st.labelShift || 0) || 0;
  if (alignedLabels) return C.getRadialLabelR() + (inv ? -shift : shift);
  const tipR = leaf.r || 0;
  return Math.max(4, tipR + (inv ? -8 : 8) + (inv ? -shift : shift));
}

// 环形下单叶标签在径向上的 [小半径, 大半径]。
// 反转布局下标签锚点比叶尖更靠近圆心，文字继续朝圆心方向延伸，所以按半径算实际是
// [锚点 - 字宽, 锚点]；正向布局才是 [锚点, 锚点 + 字宽]。
function radialLabelSpan(leaf, st, inv, alignedLabels) {
  const anchor = radialLabelAnchor(leaf, st, inv, alignedLabels);
  let w = Math.max(4, T.labelOf(leaf).length * st.fontSize * (leaf.labelSizeFactor || 1) * 0.6);
  const lbl = C.getSvg().querySelector('.leaf-label[data-id="' + leaf.id + '"]');
  if (lbl) { try { const b = lbl.getBBox(); if (b.width > 0) w = b.width; } catch (_) {} }
  return inv ? [Math.max(0, anchor - w), anchor] : [anchor, anchor + w];
}

function drawColoredRanges(radial) {
  if (C.state.mode === 'unrooted') return;
  normalizeCover();
  if (rangeCover === "off") return;
  if (!radial) { drawRectangularRanges(); return; }
  const st = C.state;
  const inv = C.isTrue(st.invert);
  const root = C.getRoot();
  const maxD = Math.max(T.maxDepth(root, 0), 0.01);
  const maxR = C.radialMaxR(st);
  const innerBase = L.getRadialInnerBase ? L.getRadialInnerBase() : 0;
  const extEndPx = Math.max(0, Number(st.axisExtendEnd) || 0);
  const vl = T.visibleLeaves(root);
  const gl = vl.map(l => l.angle).filter(a => a != null).sort((a, b) => a - b);
  const gStep = gl.length > 1 ? (gl[gl.length - 1] - gl[0]) / (gl.length - 1) : 6;
  const alignedLabels = st.labelPosition === 'aligned' && st.lineShape !== 'slanted';
  const cx = 470, cy = 380;

  // 轴线起点与树根的径向坐标，与轴线绘制（tree-draw-ticks）保持一致
  const ar = C.getAxisRange(maxD);
  const isRev = C.isTrue(st.axisReverse);
  const vToT = v => isRev ? (maxD - v) : v;
  const tToR = t => inv ? innerBase + maxR * (maxD - t) / maxD : innerBase + maxR * t / maxD;
  const tLo = Math.min(0, vToT(ar.vLo), vToT(ar.vHi));
  const tHi = Math.max(maxD, vToT(ar.vLo), vToT(ar.vHi));
  const rAxisStart = Math.max(0, Math.min(
    tToR(tLo - Math.max(0, Number(st.axisExtendStart) || 0) * maxD / maxR),
    tToR(tHi + extEndPx * maxD / maxR)
  ));
  const rRoot = inv ? innerBase + maxR : innerBase;

  // 所有叶的标签径向跨度，uniform 模式共用一个：正向取最靠外的外缘，反转取最靠内的内缘
  const allSpans = vl.map(l => radialLabelSpan(l, st, inv, alignedLabels));
  const uniformEdge = inv
    ? allSpans.reduce((best, sp) => Math.min(best, sp[0]), Infinity)
    : allSpans.reduce((best, sp) => Math.max(best, sp[1]), 0);
  if (!isFinite(uniformEdge)) uniformEdge = 0;

  colorRanges.forEach(rg => {
    const _ms = rangeMembers(rg.id);
    if (!_ms.length) return;
    _ms.forEach(n => {
      const lv = T.leavesUnder(n).filter(l => !l.collapsed && !l.deleted);
      if (!lv.length) return;
      const angs = lv.map(l => l.angle).filter(a => a !== undefined && a !== null);
      if (!angs.length) return;
      const pad = gStep / 2;
      const sp = circularSpan(angs, pad);

      // 每片叶的标签径向跨度：正向 [锚点, 锚点+字宽]，反转 [锚点-字宽, 锚点]
      const spans = lv.map(l => radialLabelSpan(l, st, inv, alignedLabels));
      // 分支模式的固定端取"靠标签那一侧的叶尖"
      const tipNear = inv
        ? Math.min(...lv.map(l => l.r || 0))
        : Math.max(...lv.map(l => l.r || 0));
      const fixed = rangeCover === "root" ? rRoot
        : rangeCover === "axis" ? rAxisStart
        : rangeCover === "clade" ? tipNear
        : (alignedLabels ? C.getRadialLabelR()
          : (inv ? Math.min(...spans.map(x => x[1])) : Math.max(...spans.map(x => x[0]))));

      let arcs;
      if (rangeLabelFit === "uniform") {
        arcs = [{ a0: sp.a0, a1: sp.a1, inner: fixed, edge: uniformEdge }];
      } else if (rangeLabelFit === "perGroup") {
        const groupEdge = inv
          ? spans.reduce((best, x) => Math.min(best, x[0]), Infinity)
          : spans.reduce((best, x) => Math.max(best, x[1]), 0);
        arcs = [{ a0: sp.a0, a1: sp.a1, inner: fixed, edge: isFinite(groupEdge) ? groupEdge : fixed }];
      } else {
        arcs = lv.map((l, i) => {
          const lo = Math.min(spans[i][0], spans[i][1]);
          const hi = Math.max(spans[i][0], spans[i][1]);
          return {
            a0: (l.angle || 0) - pad, a1: (l.angle || 0) + pad,
            // 从固定端一直覆盖到标签外缘，保证整段文字都被盖住
            inner: Math.min(fixed, lo), edge: hi
          };
        });
      }

      arcs.forEach(arc => {
        let rIn = Math.max(0, Math.min(arc.inner, arc.edge));
        let rOut = Math.max(arc.inner, arc.edge);
        if (rOut - rIn < 1) return;
        const p0i = L.polar(cx, cy, rIn, arc.a0), p0o = L.polar(cx, cy, rOut, arc.a0);
        const p1o = L.polar(cx, cy, rOut, arc.a1), p1i = L.polar(cx, cy, rIn, arc.a1);
        const large = (arc.a1 - arc.a0) > 180 ? 1 : 0;
        const d = `M ${p0i.x} ${p0i.y} L ${p0o.x} ${p0o.y} A ${rOut} ${rOut} 0 ${large} 1 ${p1o.x} ${p1o.y} L ${p1i.x} ${p1i.y} A ${rIn} ${rIn} 0 ${large} 0 ${p0i.x} ${p0i.y} Z`;
        const attrs = { d, fill: rangePaint(rg, n.id, true, rIn, rOut, inv), opacity: st.rangeOpacity, "data-id": n.id, class: "range-background clickable" };
        if (rangeBorder > 0) { attrs.stroke = rangeBorderColor; attrs["stroke-width"] = rangeBorder; }
        C.getSvg().insertBefore(C.el("path", attrs), C.getSvg().firstChild);
      });
    });
  });
}


function drawRectangularRangeLabelTrack(xBase, leaves, isInv, opts) {
  const st = C.state;
  const tc = (global.TreeTracks && global.TreeTracks.trackCommon) || {};
  const gap = Math.max(0, Number(tc.trackGap) || 0);
  const rowH = Math.max(14, st.fontSize * 1.05) * (st.scaleV || 1);
  const segments = rectangularRangeSegments(leaves, colorRanges, rowH);
  if (!segments.length) return xBase;
  let trackW = Number(rangeLabelTrackWidth) || 60;
  if (rangeLabelTrackAutoWidth) {
    let maxTextW = 40;
    segments.forEach(seg => {
      const r = rangeById(seg.id); if (!r) return;
      const text = r.label || ('Range ' + r.id);
      const tw = global.PlotCommon.measureText(text, rangeLabelSize);
      if (tw > maxTextW) maxTextW = tw;
    });
    trackW = Math.ceil(maxTextW + 16);
  }
  const offset = Number(rangeLabelTrackOffset) || 0;
  const x0 = isInv ? xBase - offset - trackW : xBase + offset;
  const ts = SS.textStyle(C.state.textStyles.rangeLabel);
  const ff = ts.fontFamily || rangeLabelFont || st.fontFamily;
  const textColor = ts.color || rangeLabelColor || '#333333';
  const vertical = rangeLabelTrackTextOrientation === 'vertical';
  const textStyle = TT.fromParts({ font: ff, size: ts.fontSize || rangeLabelSize, bold: ts.bold != null ? ts.bold : rangeLabelBold, italic: ts.italic != null ? ts.italic : rangeLabelItalic, color: textColor });
  segments.forEach(seg => {
    const range = rangeById(seg.id); if (!range) return;
    C.el("rect", { x: x0, y: seg.top, width: trackW, height: Math.max(1, seg.bottom - seg.top), fill: range.color, opacity: rangeLabelTrackOpacity, "data-range": seg.id, class: "range-label-track" });
    if (rangeShowLabels && range.label) {
      const cx = x0 + trackW / 2 + (Number(rangeLabelTrackTextOffsetX) || 0);
      const cy = (seg.top + seg.bottom) / 2 + (Number(rangeLabelTrackTextOffsetY) || 0);
      const extra = { "text-anchor": "middle", "dominant-baseline": "middle", "pointer-events": "none", class: "range-label-track-text" };
      if (vertical) extra.transform = `rotate(-90 ${cx} ${cy})`;
      TT.draw(null, cx, cy, range.label, textStyle, extra);
    }
  });
  if (rangeLabelTrackTitleShow && rangeLabelTrackTitle) {
    // 标题位置/字号/字重与普通轨道标题统一：同一条基线、同一个字号、同一套加粗斜体设置
    const o = opts || {};
    const titleFs = Number(o.nameFs) || Number(tc.trackNameFontSize) || 11;
    const titleBold = tc.trackNameBold;
    const titleItalic = tc.trackNameItalic;
    const titleAngle = (o.angle != null) ? Number(o.angle) : ((tc.trackNameAngle != null) ? Number(tc.trackNameAngle) : -45);
    let titleY = Number(o.titleY);
    if (!Number.isFinite(titleY)) {
      const angleRad = titleAngle * Math.PI / 180;
      const titleWidth = global.PlotCommon.measureText(rangeLabelTrackTitle, titleFs);
      const lowestOffset = Math.abs((titleWidth / 2) * Math.sin(angleRad)) + Math.abs((titleFs / 2) * Math.cos(angleRad));
      const ys = leaves.map(l => l.y);
      titleY = Math.min(...ys) - rowH * 0.55 - lowestOffset - 4;
    }
    const cx = x0 + trackW / 2;
    const style = TT.fromParts({ font: o.fontFamily || ff, size: titleFs, bold: titleBold, italic: titleItalic, color: "#3a4a4a" });
    TT.draw(null, cx, titleY, rangeLabelTrackTitle, style, {
      "text-anchor": "middle", "dominant-baseline": "middle", class: "range-label-track-title", "data-track-title": "range-label-track",
      transform: titleAngle ? `rotate(${titleAngle} ${cx} ${titleY})` : undefined
    });
  }
  return isInv ? (x0 - gap) : (x0 + trackW + gap);
}

function drawRadialRangeLabelTrack(rBase, leaves, axisAngle) {
  const st = C.state;
  const tc = (global.TreeTracks && global.TreeTracks.trackCommon) || {};
  const gap = Math.max(0, Number(tc.trackGap) || 0);
  const gl = leaves.map(l => l.angle).filter(a => a != null).sort((a, b) => a - b);
  const gStep = gl.length > 1 ? (gl[gl.length - 1] - gl[0]) / (gl.length - 1) : 6;
  const cx = 470, cy = 380;
  // Merge neighbouring leaves that belong to the same group into one block,
  // exactly like the rectangular track: every merged block carries its own
  // centred label instead of one arc spanning the gaps between blocks.
  const ids = new Set(colorRanges.map(r => r.id));
  const byId = new Map(colorRanges.map(r => [r.id, r]));
  const ordered = leaves.filter(l => l.angle != null)
    .map(l => ({ leaf: l, a: Number(l.angle) }))
    .sort((p, q) => p.a - q.a);
  if (ordered.length > 1) {
    let seam = 0, maxGap = -1;
    for (let i = 0; i < ordered.length; i++) {
      const nextA = (i + 1 < ordered.length) ? ordered[i + 1].a : ordered[0].a + 360;
      const d = nextA - ordered[i].a;
      if (d > maxGap) { maxGap = d; seam = (i + 1) % ordered.length; }
    }
    if (seam) ordered.push(...ordered.splice(0, seam));
    let prevA = null;
    ordered.forEach(o => {
      if (prevA != null) { while (o.a < prevA - 1e-6) o.a += 360; }
      prevA = o.a;
    });
  }
  const half = gStep / 2;
  const blocks = [];
  let cur = null;
  ordered.forEach(o => {
    let owner = o.leaf;
    while (owner && !ids.has(owner.rangeId)) owner = owner.parent;
    const rg = owner ? byId.get(owner.rangeId) : null;
    if (!rg) { cur = null; return; }
    if (!cur || cur.range !== rg) {
      cur = { range: rg, a0: o.a - half, a1: o.a + half };
      blocks.push(cur);
    } else {
      cur.a1 = o.a + half;
    }
  });
  if (!blocks.length) return rBase;
  let trackW = Number(rangeLabelTrackWidth) || 60;
  if (rangeLabelTrackAutoWidth) {
    let maxTextW = 40;
    blocks.forEach(b => {
      const text = b.range.label || ('Range ' + b.range.id);
      const tw = global.PlotCommon.measureText(text, rangeLabelSize);
      if (tw > maxTextW) maxTextW = tw;
    });
    trackW = Math.ceil(maxTextW + 16);
  }
  const offset = Number(rangeLabelTrackOffset) || 0;
  const isInv = C.isTrue(st.invert);
  const rIn = isInv ? Math.max(4, rBase - offset) : (rBase + offset);
  const rOut = isInv ? Math.max(4, rIn - trackW) : (rIn + trackW);
  const ts = SS.textStyle(C.state.textStyles.rangeLabel);
  const ff = ts.fontFamily || rangeLabelFont || st.fontFamily;
  const textColor = ts.color || rangeLabelColor || '#333333';
  const vertical = rangeLabelTrackTextOrientation === 'vertical';
  const textStyle = TT.fromParts({ font: ff, size: ts.fontSize || rangeLabelSize, bold: ts.bold != null ? ts.bold : rangeLabelBold, italic: ts.italic != null ? ts.italic : rangeLabelItalic, color: textColor });
  blocks.forEach(b => {
    const a0 = b.a0, a1 = b.a1;
    const p0i = L.polar(cx, cy, rIn, a0), p0o = L.polar(cx, cy, rOut, a0);
    const p1o = L.polar(cx, cy, rOut, a1), p1i = L.polar(cx, cy, rIn, a1);
    const large = (a1 - a0) > 180 ? 1 : 0;
    const d = `M ${p0i.x} ${p0i.y} L ${p0o.x} ${p0o.y} A ${rOut} ${rOut} 0 ${large} 1 ${p1o.x} ${p1o.y} L ${p1i.x} ${p1i.y} A ${rIn} ${rIn} 0 ${large} 0 ${p0i.x} ${p0i.y} Z`;
    C.el("path", { d, fill: b.range.color, opacity: rangeLabelTrackOpacity, "data-range": b.range.id, class: "range-label-track" });
  });
  if (rangeShowLabels) {
    const labelFs = ts.fontSize || rangeLabelSize;
    const midR = (rIn + rOut) / 2 + (Number(rangeLabelTrackTextOffsetX) || 0);
    const tangentShift = Number(rangeLabelTrackTextOffsetY) || 0;
    const measure = t => (global.PlotCommon && global.PlotCommon.measureText)
      ? global.PlotCommon.measureText(t, labelFs) : 0;
    // Every band is painted first: a band drawn later would cover text that
    // spills over its shared boundary with the previous block.
    blocks.forEach(b => {
      const text = b.range.label;
      if (!text) return;
      const mid = (b.a0 + b.a1) / 2;
      const tw = measure(text);
      const arc = (b.a1 - b.a0) * Math.PI / 180 * midR;
      // Radial text is limited by the ring width, tangential text by the arc.
      const avail = vertical ? Math.max(6, trackW - 6) : Math.max(6, arc - 2);
      let stl = textStyle;
      if (tw > 0 && tw > avail) {
        const fs = Math.max(6, labelFs * avail / tw);
        if (fs < labelFs - 0.05) {
          stl = TT.fromParts({ font: ff, size: fs, bold: ts.bold != null ? ts.bold : rangeLabelBold, italic: ts.italic != null ? ts.italic : rangeLabelItalic, color: textColor });
        }
      }
      const lp = L.polar(cx, cy, midR, mid);
      const tp = L.polar(0, 0, tangentShift, mid + 90);
      const tx = lp.x + tp.x, ty = lp.y + tp.y;
      let rot;
      if (vertical) { rot = mid; if (rot > 90 && rot < 270) rot -= 180; }
      else { rot = mid - 90; while (rot > 90) rot -= 180; while (rot < -90) rot += 180; }
      TT.draw(null, tx, ty, text, stl, {
        "text-anchor": "middle", "dominant-baseline": "middle", "pointer-events": "none",
        class: "range-label-track-text", transform: `rotate(${rot} ${tx} ${ty})`
      });
    });
  }
  if (rangeLabelTrackTitleShow && rangeLabelTrackTitle) {
    // 标题与普通轨道标题完全同一套规则：同一条径向（titleAng）、同样的字号，
    // 径向放不下时同样原地转 90° 沿切线排。
    const tc2 = (global.TreeTracks && global.TreeTracks.trackCommon) || {};
    const nameFs = Number(tc2.trackNameFontSize) || 11;
    const midR = (rIn + rOut) / 2;
    const st2 = global.TreeTracks;
    const dirS = (tc2.nameSideRing === 'right') ? -1 : 1;
    const tAng = (axisAngle != null) ? Number(axisAngle)
      : ((Number(st.rotation) || 0) + (Number(st.axisRotation) || 0));
    const geom = (st2 && typeof st2.radialTrackTitleGeom === 'function')
      ? st2.radialTrackTitleGeom(st, tAng, midR, Math.abs(rOut - rIn), nameFs, rangeLabelTrackTitle, dirS)
      : { angle: tAng, rot: tAng - 90, size: nameFs, anchor: 'middle' };
    const tp = L.polar(cx, cy, midR, geom.angle);
    const style = TT.fromParts({ font: ff, size: geom.size, bold: tc2.trackNameBold, italic: tc2.trackNameItalic, color: "#3a4a4a" });
    TT.draw(null, tp.x, tp.y, rangeLabelTrackTitle, style, {
      "text-anchor": geom.anchor, "dominant-baseline": "middle", class: "range-label-track-title", "data-track-title": "range-label-track",
      transform: `rotate(${geom.rot} ${tp.x} ${tp.y})`
    });
  }
  return isInv ? (rOut - gap) : (rOut + gap);
}

function escapeAttr(s) {
  return String(s).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}

function renderRangesPanel() {
  const list = document.getElementById("rpList");
  if (!list) return;
  const I = global.TreeI18N;
  if (!colorRanges.length) { list.innerHTML = `<div class="info-box" style="margin:8px 0;padding:8px;">${I.t('rangesEmpty')}</div>`; return; }
  const existing = list.querySelectorAll(".rp-row");
  if (existing.length !== colorRanges.length) {
    list.innerHTML = colorRanges.map(r =>
      '<div class="rp-row">' +
        '<input class="rp-sw rp-color-edit" data-range-color="' + r.id + '" type="color" value="' + r.color + '">' +
        '<input class="rp-lb-edit" data-range="' + r.id + '" type="text" value="' + escapeAttr(r.label || ("Range " + r.id)) + '">' +
        '<button class="rp-x" data-range="' + r.id + '" type="button">×</button>' +
      '</div>'
    ).join("");
  } else {
    existing.forEach((row, i) => {
      const r = colorRanges[i];
      const cInp = row.querySelector(".rp-color-edit");
      const lInp = row.querySelector(".rp-lb-edit");
      if (cInp && document.activeElement !== cInp) cInp.value = r.color;
      if (lInp && document.activeElement !== lInp) lInp.value = r.label || ("Range " + r.id);
    });
  }
}

function removeRange(id) {
  colorRanges = colorRanges.filter(r => r.id !== id);
  T.allWalk(C.getRoot(), n => { if (n.rangeId === id) n.rangeId = null; });
}

function createRangeForSelected() {
  const n = T.nodeById(C.getSelectedId());
  if (!n) return;
  const id = ++rangeSeq;
  colorRanges.push({ id, label: "Range " + id, color: paletteColor(colorRanges.length) });
  n.rangeId = id;
  renderRangesPanel();
  global.TreeRenderer.draw();
}

function lcaOfLeaves(leaves) {
  if (!leaves.length) return null;
  if (leaves.length === 1) return leaves[0];
  const pathOf = n => { const p = []; let c = n; while (c) { p.push(c); c = c.parent; } return p; };
  const paths = leaves.map(pathOf);
  const ref = paths[0];
  for (let i = 0; i < ref.length; i++) {
    const cand = ref[i];
    if (paths.every(p => p.indexOf(cand) >= 0)) return cand;
  }
  return C.getRoot();
}

function applyOneGroup(leafArr, label, color) {
  if (!leafArr || !leafArr.length) return;
  const id = ++rangeSeq;
  colorRanges.push({ id, label, color });
  const lca = lcaOfLeaves(leafArr);
  const targetSet = new Set(leafArr);
  const lcaLeaves = lca ? T.leavesUnder(lca) : [];
  if (lca && lcaLeaves.length && lcaLeaves.every(l => targetSet.has(l))) lca.rangeId = id;
  else leafArr.forEach(l => { l.rangeId = id; });
}

function applyGroupsByColumn(colName) {
  if (!colName) return;
  const I = global.TreeI18N;
  const tree = C.getRoot(); if (!tree) return;
  const ld = global.TreeAppData && global.TreeAppData.leafData;
  if (!ld || !ld.rows || !ld.rows.length) { alert(I.t('alertNeedDataTable')); return; }
  const nameToLeaf = new Map();
  T.visibleLeaves(tree).forEach(l => {
    const k = String(l.name || T.labelOf(l) || "").trim();
    if (k && !nameToLeaf.has(k)) nameToLeaf.set(k, l);
  });
  const groups = new Map();
  ld.rows.forEach(row => {
    const leafName = String(row.Leaf || "").trim(); if (!leafName) return;
    const leaf = nameToLeaf.get(leafName); if (!leaf) return;
    const gv = String(row[colName] == null ? "" : row[colName]).trim();
    if (!gv || gv === "NA") return;
    if (!groups.has(gv)) groups.set(gv, []);
    groups.get(gv).push(leaf);
  });
  if (!groups.size) { alert(I.t('alertNoGroupData')); return; }
  clearAllColorRanges();
  const sorted = Array.from(groups.entries()).sort((a, b) => String(a[0]).localeCompare(String(b[0])));
  let palette = null;
  if (global.TreePalette && global.TreePalette.getCategoricalColors) {
    palette = global.TreePalette.getCategoricalColors(ringPalette || "tableau10", sorted.length, { cycle: true });
  }
  sorted.forEach(([gv, leaves], i) => {
    const color = (palette && palette[i]) || paletteColor(i);
    applyOneGroup(leaves, gv, color);
  });
  rangeShowLabels = true;
  renderRangesPanel();
  global.TreeRenderer.draw();
  return { count: sorted.length };
}

function applyLeafLabelColumn(colName) {
  if (!colName) return;
  const I = global.TreeI18N;
  const tree = C.getRoot(); if (!tree) return;
  const ld = global.TreeAppData && global.TreeAppData.leafData;
  if (!ld || !ld.rows || !ld.rows.length) { alert(I.t('alertNeedDataTable')); return; }
  const nameToLeaf = new Map();
  T.allWalk(tree, n => {
    if (n.deleted) return;
    const kids = (n.children || []).filter(c => !c.deleted);
    if (kids.length === 0) {
      const k = String(n.name || "").trim();
      if (k && !nameToLeaf.has(k)) nameToLeaf.set(k, n);
    }
  });
  const dataMap = new Map();
  ld.rows.forEach(row => {
    const leafName = String(row.Leaf || "").trim();
    if (!leafName) return;
    const raw = row[colName] == null ? "" : String(row[colName]);
    dataMap.set(leafName, raw.replace(/[\r\n\t\u00a0]/g, " "));
  });
  if (!dataMap.size) { alert(I.t('alertNoColumnData')); return; }
  let count = 0;
  dataMap.forEach((val, leafName) => {
    const leaf = nameToLeaf.get(leafName);
    if (leaf) { leaf.label = val; leaf.styleRuns = null; count++; }
  });
  global.TreeRenderer.draw();
  return { count };
}

function resetLeafLabels() {
  const tree = C.getRoot(); if (!tree) return;
  T.allWalk(tree, n => {
    if (n.deleted) return;
    const kids = (n.children || []).filter(c => !c.deleted);
    if (kids.length === 0) { n.label = null; n.styleRuns = null; }
  });
  global.TreeRenderer.draw();
}

function parseStyleCode(text, code) {
  if (!text || !code) return null;
  const runs = [];
  let currentStyle = 1;
  let pos = 0;
  let segStart = 0;
  function flushSegment(endPos) {
    if (endPos > segStart && currentStyle !== 1) {
      const style = {};
      if (currentStyle === 2) style.italic = true;
      else if (currentStyle === 3) style.sup = true;
      else if (currentStyle === 4) style.sub = true;
      if (Object.keys(style).length) runs.push(Object.assign({ start: segStart, end: endPos }, style));
    }
  }
  for (let i = 0; i < code.length; i++) {
    const ch = code[i];
    if (ch >= '1' && ch <= '4') {
      flushSegment(pos);
      currentStyle = parseInt(ch, 10);
      segStart = pos;
    } else {
      let matchIdx = -1;
      for (let j = pos; j < text.length; j++) { if (text[j] === ch) { matchIdx = j; break; } }
      if (matchIdx >= 0) { flushSegment(matchIdx); pos = matchIdx + 1; segStart = pos; currentStyle = 1; }
    }
  }
  flushSegment(text.length);
  return runs.length ? runs : null;
}

function applyLeafLabelStyleColumn(colName) {
  if (!colName) return { count: 0 };
  const I = global.TreeI18N;
  const tree = C.getRoot(); if (!tree) return { count: 0 };
  const ld = global.TreeAppData && global.TreeAppData.leafData;
  if (!ld || !ld.rows || !ld.rows.length) { alert(I.t('alertNeedDataTable')); return { count: 0 }; }
  const nameToLeaf = new Map();
  T.allWalk(tree, n => {
    if (n.deleted) return;
    const kids = (n.children || []).filter(c => !c.deleted);
    if (kids.length === 0) {
      const k = String(n.name || "").trim();
      if (k && !nameToLeaf.has(k)) nameToLeaf.set(k, n);
    }
  });
  const dataMap = new Map();
  ld.rows.forEach(row => {
    const leafName = String(row.Leaf || "").trim();
    const val = String(row[colName] == null ? "" : row[colName]).trim();
    if (leafName) dataMap.set(leafName, val);
  });
  if (!dataMap.size) { alert(I.t('alertNoColumnData')); return { count: 0 }; }
  let count = 0;
  dataMap.forEach((styleCode, leafName) => {
    const leaf = nameToLeaf.get(leafName);
    if (!leaf) return;
    const text = T.labelOf(leaf);
    if (!text) return;
    if (styleCode === "") { leaf.styleRuns = null; return; }
    const runs = parseStyleCode(text, styleCode);
    leaf.styleRuns = runs;
    if (runs && runs.length) count++;
  });
  global.TreeRenderer.draw();
  return { count };
}

function resetLeafLabelStyles() {
  const tree = C.getRoot(); if (!tree) return;
  T.allWalk(tree, n => {
    if (n.deleted) return;
    const kids = (n.children || []).filter(c => !c.deleted);
    if (kids.length === 0) n.styleRuns = null;
  });
  global.TreeRenderer.draw();
}

C.registerSnapshot('ranges', () => ({
  colorRanges: JSON.parse(JSON.stringify(colorRanges)),
  rangeCover, rangeLabelFit, rangeBorder, rangeBorderColor,
  rangeColorBranches, rangeColorLabels,
  rangeShowLabels, rangeLabelSize, rangeLabelColor, rangeLabelBold, rangeLabelItalic, rangeLabelFont,
  rangeLabelTrackShow, rangeLabelTrackWidth, rangeLabelTrackAutoWidth, rangeLabelTrackOffset,
  rangeLabelTrackOpacity, rangeLabelTrackTextOrientation, rangeLabelTrackTitle, rangeLabelTrackTitleShow,
  rangeLabelTrackTextOffsetX, rangeLabelTrackTextOffsetY,
  rangeLegendX, rangeLegendY, rangeLegendCol,
  rangeSeq, ringPalette
}), s => {
  if (Array.isArray(s.colorRanges)) colorRanges = s.colorRanges;
  if (typeof s.rangeSeq === "number") rangeSeq = s.rangeSeq;
  if (typeof s.ringPalette === "string") ringPalette = s.ringPalette;
  if (typeof s.rangeCover === "string") {
    rangeCover = s.rangeCover;
    if (rangeCover === "none") rangeCover = "off";
    else if (rangeCover === "full") rangeCover = "axis";
  }
  if (s.rangeLabelFit === "uniform" || s.rangeLabelFit === "perGroup" || s.rangeLabelFit === "perLeaf") rangeLabelFit = s.rangeLabelFit;
  if (typeof s.rangeColorBranches === "boolean") rangeColorBranches = s.rangeColorBranches;
  if (typeof s.rangeColorLabels === "boolean") rangeColorLabels = s.rangeColorLabels;
  if (typeof s.rangeBorder === "number") rangeBorder = s.rangeBorder;
  if (typeof s.rangeBorderColor === "string") rangeBorderColor = s.rangeBorderColor;
  if (typeof s.rangeShowLabels === "boolean") rangeShowLabels = s.rangeShowLabels;
  if (typeof s.rangeLabelSize === "number") rangeLabelSize = s.rangeLabelSize;
  if (typeof s.rangeLabelColor === "string") rangeLabelColor = s.rangeLabelColor;
  if (typeof s.rangeLabelBold === "boolean") rangeLabelBold = s.rangeLabelBold;
  if (typeof s.rangeLabelItalic === "boolean") rangeLabelItalic = s.rangeLabelItalic;
  if (typeof s.rangeLabelFont === "string") rangeLabelFont = s.rangeLabelFont;
  if (typeof s.rangeLabelTrackShow === "boolean") rangeLabelTrackShow = s.rangeLabelTrackShow;
  if (typeof s.rangeLabelTrackWidth === "number") rangeLabelTrackWidth = s.rangeLabelTrackWidth;
  if (typeof s.rangeLabelTrackAutoWidth === "boolean") rangeLabelTrackAutoWidth = s.rangeLabelTrackAutoWidth;
  if (typeof s.rangeLabelTrackOffset === "number") rangeLabelTrackOffset = s.rangeLabelTrackOffset;
  if (typeof s.rangeLabelTrackOpacity === "number") rangeLabelTrackOpacity = s.rangeLabelTrackOpacity;
  if (typeof s.rangeLabelTrackTextOrientation === "string") rangeLabelTrackTextOrientation = s.rangeLabelTrackTextOrientation;
  if (typeof s.rangeLabelTrackTitle === "string") rangeLabelTrackTitle = s.rangeLabelTrackTitle;
  if (typeof s.rangeLabelTrackTitleShow === "boolean") rangeLabelTrackTitleShow = s.rangeLabelTrackTitleShow;
  if (typeof s.rangeLabelTrackTextOffsetX === "number") rangeLabelTrackTextOffsetX = s.rangeLabelTrackTextOffsetX;
  if (typeof s.rangeLabelTrackTextOffsetY === "number") rangeLabelTrackTextOffsetY = s.rangeLabelTrackTextOffsetY;
  rangeLegendX = (typeof s.rangeLegendX === "number") ? s.rangeLegendX : null;
  rangeLegendY = (typeof s.rangeLegendY === "number") ? s.rangeLegendY : null;
  rangeLegendCol = (typeof s.rangeLegendCol === "number") ? s.rangeLegendCol : null;
});

global.TreeLegend = { drawLegend };
if (!global.TreeRanges) global.TreeRanges = {};
Object.defineProperties(global.TreeRanges, {
  colorRanges: { get() { return colorRanges; }, configurable: true },
  ringPalette: { get() { return ringPalette; }, set(v) { ringPalette = v; }, configurable: true },
  rangeLegendX: { get() { return rangeLegendX; }, set(v) { rangeLegendX = (v == null || v === '') ? null : Number(v); }, configurable: true },
  rangeLegendY: { get() { return rangeLegendY; }, set(v) { rangeLegendY = (v == null || v === '') ? null : Number(v); }, configurable: true },
  rangeLegendCol: { get() { return rangeLegendCol; }, set(v) { rangeLegendCol = (v == null || v === '') ? null : Number(v); }, configurable: true },
  rangeCover: { get() { return rangeCover; }, set(v) { rangeCover = v; }, configurable: true },
  rangeLabelFit: { get() { return rangeLabelFit; }, set(v) { rangeLabelFit = v; }, configurable: true },
  rangeBorder: { get() { return rangeBorder; }, set(v) { rangeBorder = v; }, configurable: true },
  rangeBorderColor: { get() { return rangeBorderColor; }, set(v) { rangeBorderColor = v; }, configurable: true },
  rangeColorBranches: { get() { return rangeColorBranches; }, set(v) { rangeColorBranches = v; }, configurable: true },
  rangeColorLabels: { get() { return rangeColorLabels; }, set(v) { rangeColorLabels = v; }, configurable: true },
  rangeShowLabels: { get() { return rangeShowLabels; }, set(v) { rangeShowLabels = v; }, configurable: true },
  rangeLabelSize: { get() { return rangeLabelSize; }, set(v) { rangeLabelSize = v; }, configurable: true },
  rangeLabelColor: { get() { return rangeLabelColor; }, set(v) { rangeLabelColor = v; }, configurable: true },
  rangeLabelBold: { get() { return rangeLabelBold; }, set(v) { rangeLabelBold = v; }, configurable: true },
  rangeLabelItalic: { get() { return rangeLabelItalic; }, set(v) { rangeLabelItalic = v; }, configurable: true },
  rangeLabelFont: { get() { return rangeLabelFont; }, set(v) { rangeLabelFont = v; }, configurable: true },
  rangeLabelTrackShow: { get() { return rangeLabelTrackShow; }, set(v) { rangeLabelTrackShow = v; }, configurable: true },
  rangeLabelTrackWidth: { get() { return rangeLabelTrackWidth; }, set(v) { rangeLabelTrackWidth = v; }, configurable: true },
  rangeLabelTrackAutoWidth: { get() { return rangeLabelTrackAutoWidth; }, set(v) { rangeLabelTrackAutoWidth = v; }, configurable: true },
  rangeLabelTrackOffset: { get() { return rangeLabelTrackOffset; }, set(v) { rangeLabelTrackOffset = v; }, configurable: true },
  rangeLabelTrackOpacity: { get() { return rangeLabelTrackOpacity; }, set(v) { rangeLabelTrackOpacity = v; }, configurable: true },
  rangeLabelTrackTextOrientation: { get() { return rangeLabelTrackTextOrientation; }, set(v) { rangeLabelTrackTextOrientation = v; }, configurable: true },
  rangeLabelTrackTitle: { get() { return rangeLabelTrackTitle; }, set(v) { rangeLabelTrackTitle = v; }, configurable: true },
  rangeLabelTrackTitleShow: { get() { return rangeLabelTrackTitleShow; }, set(v) { rangeLabelTrackTitleShow = v; }, configurable: true },
  rangeLabelTrackTextOffsetX: { get() { return rangeLabelTrackTextOffsetX; }, set(v) { rangeLabelTrackTextOffsetX = v; }, configurable: true },
  rangeLabelTrackTextOffsetY: { get() { return rangeLabelTrackTextOffsetY; }, set(v) { rangeLabelTrackTextOffsetY = v; }, configurable: true },
  rangeSeq: { get() { return rangeSeq; }, set(v) { rangeSeq = v; }, configurable: true }
});
Object.assign(global.TreeRanges, {
  getRangeColorForNode, rangeById, rangeMembers, clearAllColorRanges, rectangularRangeSegments, rangePaint,
  drawRectangularRanges, drawColoredRanges, renderRangesPanel, removeRange,
  drawRectangularRangeLabelTrack, drawRadialRangeLabelTrack,
  createRangeForSelected, applyOneGroup, lcaOfLeaves,
  applyGroupsByColumn, applyLeafLabelColumn, resetLeafLabels,
  applyLeafLabelStyleColumn, resetLeafLabelStyles,
  paletteColor, recolorRangesByPalette
});
})(window);