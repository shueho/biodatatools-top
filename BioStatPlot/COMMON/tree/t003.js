(function (global) {
'use strict';

const P = global.TreeParser;
const PAL = global.TreePalette;
const W = global.TreeCommonWidgets;

const LANG = (document.documentElement.lang || 'zh-CN').toLowerCase().startsWith('en') ? 'en' : 'zh';
const I18N = {
  zh: {
    readFileFailed: '读取文件失败',
    allMirrorsFailed: '所有镜像都失败',
    emptyContent: '内容为空',
    unsupportedXML: '不支持的XML',
    parseFailed: '解析失败',
    emptyTable: '表格为空',
    groupExampleNoTree: '# 请先导入内环树或外环树，再点"加载示例"',
    groupExampleNoLeaf: '# 当前树没有叶标签',
    selectFileFirst: '请先选择文件',
    pasteTextFirst: '请先粘贴文本',
    exampleLoadFailed: '示例加载失败',
    loading: '加载中...',
    leftLoaded: '内环树已加载',
    nexusMultiWarn: '该NEXUS含{n}棵树，仅加载第一棵"{name}"',
    rightLoaded: '外环树已加载',
    groupsLoaded: '已按分组上色，叶数',
    needLeftTree: '请先加载内环树',
    needRightTree: '请先加载外环树',
    needTrees: '请先加载树',
    leftExported: '已导出内环树',
    rightExported: '已导出外环树',
    svgExported: '已导出SVG',
    pngExported: '已导出PNG',
    withMeta: '（含元数据）',
    depthMismatch: '深度对不上',
    unmatched: '没分到组',
    groupStyleTitle: '配色设置',
    groupStyleHint: '这里的颜色会用到所有分组上：换一个色板，或者单独点某一组改颜色。还没导入分组表也没关系，可以先定好“没分到组的叶用什么颜色”“深度对不上时用什么颜色”，导入分组后立刻生效。',
    unmatchedColorLabel: '没分到组的叶用什么颜色',
    mismatchColorLabel: '深度对不上时用什么颜色',
    fileMode: '上传文件',
    textMode: '粘贴文本',
    loadBtn: '导入数据',
    exampleBtn: '加载示例',
    clearGroupsBtn: '清空分组',
    groupsCleared: '分组已清空，已恢复原样'
  },
  en: {
    readFileFailed: 'Failed to read file',
    allMirrorsFailed: 'All mirrors failed',
    emptyContent: 'Empty content',
    unsupportedXML: 'Unsupported XML',
    parseFailed: 'Parse failed',
    emptyTable: 'Empty table',
    groupExampleNoTree: '# Please import the inner-ring or outer-ring tree first, then click "Load example"',
    groupExampleNoLeaf: '# Current tree has no leaf labels',
    selectFileFirst: 'Please select a file first',
    pasteTextFirst: 'Please paste text first',
    exampleLoadFailed: 'Failed to load example',
    loading: 'Loading...',
    leftLoaded: 'Inner-ring tree loaded',
    nexusMultiWarn: 'This NEXUS contains {n} trees; only the first "{name}" was loaded',
    rightLoaded: 'Outer-ring tree loaded',
    groupsLoaded: 'Group colors applied, leaves',
    needLeftTree: 'Please load the inner-ring tree first',
    needRightTree: 'Please load the outer-ring tree first',
    needTrees: 'Please load trees first',
    leftExported: 'Inner-ring tree exported',
    rightExported: 'Outer-ring tree exported',
    svgExported: 'SVG exported',
    pngExported: 'PNG exported',
    withMeta: ' (with metadata)',
    depthMismatch: 'Depth differs',
    unmatched: 'No group',
    groupStyleTitle: 'Color settings',
    groupStyleHint: 'These colors apply to every group: switch the palette, or click a single group to recolor it. You can set the "no group" color and the "depth mismatch" color even before loading a group table — they take effect as soon as groups arrive.',
    unmatchedColorLabel: 'Color for leaves without a group',
    mismatchColorLabel: 'Color when depths disagree',
    fileMode: 'Upload file',
    textMode: 'Paste text',
    loadBtn: 'Load data',
    exampleBtn: 'Load example',
    clearGroupsBtn: 'Clear groups',
    groupsCleared: 'Groups cleared, restored to original state'
  }
};
function T(key) { return (I18N[LANG] && I18N[LANG][key]) || I18N.zh[key] || key; }

const DEG = Math.PI / 180;
const START_A = -90;
const MIN_LEAF_R = 60;

const EXAMPLE_DIR = 'shueho/biodatatools-top@main/BioStatPlot/COMMON/tree';
const EXAMPLE_DIR_RAW = 'https://raw.githubusercontent.com/shueho/biodatatools-top/main/BioStatPlot/COMMON/tree';
function exampleCandidates(filename) {
  const p = EXAMPLE_DIR + '/' + filename;
  return [
    `https://jsd.onmicrosoft.cn/gh/${p}`,
    `https://fastly.jsdelivr.net/gh/${p}`,
    `https://gcore.jsdelivr.net/gh/${p}`,
    `https://cdn.jsdelivr.net/gh/${p}`,
    `${EXAMPLE_DIR_RAW}/${filename}`
  ];
}
async function fetchRemoteExample(filename) {
  let lastErr = null;
  for (const url of exampleCandidates(filename)) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 8000);
      const res = await fetch(url, { signal: controller.signal, cache: 'no-store' });
      clearTimeout(timer);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const text = await res.text();
      if (text && text.trim()) return text;
    } catch (err) {
      lastErr = err;
    }
  }
  throw new Error(lastErr ? lastErr.message : T('allMirrorsFailed'));
}

const state = {
  leftRoot: null,
  rightRoot: null,
  groups: new Map(),
  groupColors: {},
  groupColorOverride: {},
  groupPalette: 'tableau10',
  ignoreLength: true,
  hideLabels: false,
  highlightMismatch: true,
  depthTolerance: null,

  leafRowH: 22,
  treeWidth: 280,
  gapWidth: 460,
  labelFontSize: 13,
  labelFontFamily: 'Times New Roman',
  linkOpacity: 0.65,
  linkWidth: 1.5,
  linkCurve: 0.5,
  linkMatchBranch: false,
  linkDashed: false,
  labelOffset: 0,
  branchWidth: 1.8,
  history: [],

  topoHighlight: true,
  topoPalette: ['#dc3545', '#1f6feb', '#f59e0b', '#12b886', '#7048e8', '#e8590c', '#0b7285', '#c2255c'],

  gapPadding: 160,
  gapAuto: true,
  treeHeightMode: 'adaptive',
  labelBold: false,
  labelItalic: false,
  centerMatchedLabels: false,
  showGuides: true,
  labelAlignMode: 'none',
  linkAlignMode: 'label',
  linkPadding: 8,
  linkMode: 'all',
  unmatchedColor: '#999999',
  mismatchColor: '#dc3545',
  includeMeta: true,
  exportTopoHighlight: false,
  svg: null,
  selectedNode: null,
  swapHighlight: null,
  leftDepths: new Map(),
  rightDepths: new Map(),

  cx: 0,
  cy: 0,
  R1: 0,
  R2: 0,
  Rmax: 0,
  _alignRIn: null,
  _alignROut: null,
  _maxLabelWIn: 0,
  _maxLabelWOut: 0,
  _linkStartR: null,
  _linkEndR: null
};

function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = ev => resolve(ev.target.result || '');
    reader.onerror = () => reject(new Error(T('readFileFailed')));
    reader.readAsText(file);
  });
}
function branchLen(n) {
  if (state.ignoreLength) return 1;
  const v = Number(n.length);
  return Number.isFinite(v) && v > 0 ? v : 0.1;
}
function maxDepth(n, d) {
  d = d || 0;
  const kids = (n.children || []).filter(c => !c._deleted);
  if (!kids.length) return d;
  return Math.max(...kids.map(c => maxDepth(c, d + branchLen(c))));
}
function computeNodeHeights(root) {
  (function calc(n) {
    const kids = (n.children || []).filter(c => !c._deleted);
    let h = 0;
    kids.forEach(c => { const v = calc(c) + 1; if (v > h) h = v; });
    const hh = kids.length ? h : 0;
    n._nodeH = hh;
    return hh;
  })(root);
  return root ? (root._nodeH || 0) : 0;
}
function assignIds(root) {
  let i = 0;
  (function rec(n) {
    n.id = 'tg' + (++i);
    (n.children || []).forEach(rec);
  })(root);
}
function findNode(root, id) {
  let found = null;
  (function rec(n) {
    if (found) return;
    if (n.id === id) { found = n; return; }
    (n.children || []).forEach(rec);
  })(root);
  return found;
}
function leafMap(root) {
  const map = new Map();
  (function rec(n) {
    const kids = (n.children || []).filter(c => !c._deleted);
    if (!kids.length) {
      const key = String(n.name || '').trim();
      if (key && !map.has(key)) map.set(key, n);
    } else kids.forEach(rec);
  })(root);
  return map;
}
function computeDepths(root) {
  const map = new Map();
  if (!root) return map;
  const raw = new Map();
  let maxD = 0;
  (function rec(n, d) {
    const kids = (n.children || []).filter(c => !c._deleted);
    if (!kids.length) {
      const key = String(n.name || '').trim();
      if (key && !raw.has(key)) {
        raw.set(key, d);
        if (d > maxD) maxD = d;
      }
    } else kids.forEach(c => rec(c, d + branchLen(c)));
  })(root, 0);
  const denom = maxD > 0 ? maxD : 1;
  raw.forEach((d, k) => map.set(k, d / denom));
  return map;
}

function rawLabelWidth(s) {
  const t = String(s || '');
  let w = 0;
  for (let i = 0; i < t.length; i++) {
    const c = t.charCodeAt(i);
    w += (c >= 0x4e00 && c <= 0x9fff) ? state.labelFontSize : state.labelFontSize * 0.55;
  }
  if (state.labelBold) w *= 1.06;
  return w;
}
function labelWidth(s) {
  if (state.hideLabels) return 0;
  return rawLabelWidth(s);
}

function parseTreeText(text) {
  const fmt = (P.detectTreeFormat && P.detectTreeFormat(text)) || 'newick';
  if (fmt === 'empty') throw new Error(T('emptyContent'));
  if (fmt === 'xml') throw new Error(T('unsupportedXML'));
  const tree = (P.parseTree && P.parseTree(text)) || P.parseNewick(text);
  if (!tree) throw new Error(T('parseFailed'));
  P.assign(tree, null);
  assignIds(tree);
  return tree;
}
function parseGroupsText(text) {
  const parsed = global.PlotCommon.parseTable(text);
  if (!parsed.headers.length) throw new Error(T('emptyTable'));
  const leafCol = parsed.headers[0];
  const groupCol = parsed.headers[1] || parsed.headers[0];
  const colorCol = parsed.headers[2] || null;
  const map = new Map();
  const colorOverride = {};
  parsed.data.forEach(r => {
    const lf = String(r[leafCol] || '').trim();
    if (!lf) return;
    const gp = String(r[groupCol] || '').trim() || 'NA';
    map.set(lf, gp);
    if (colorCol) {
      const cc = String(r[colorCol] || '').trim();
      if (/^#[0-9a-fA-F]{3,8}$/.test(cc)) colorOverride[gp] = cc;
    }
  });
  return { map, colorOverride };
}

function generateGroupExample() {
  const root = state.leftRoot || state.rightRoot;
  if (!root) return T('groupExampleNoTree');
  function countLeaves(n) {
    let c = 0;
    (function rec(m) {
      const kids = (m.children || []).filter(x => !x._deleted);
      if (!kids.length) { c++; return; }
      kids.forEach(rec);
    })(n);
    return c;
  }
  const TARGET = 5;
  let groups = [root];
  while (groups.length < TARGET) {
    let maxIdx = -1, maxCount = -1;
    groups.forEach((g, i) => {
      const c = countLeaves(g);
      if (c > maxCount) { maxCount = c; maxIdx = i; }
    });
    const g = groups[maxIdx];
    const kids = (g.children || []).filter(c => !c._deleted);
    if (kids.length >= 2) {
      groups.splice(maxIdx, 1, ...kids);
    } else {
      let found = false;
      for (let i = 0; i < groups.length; i++) {
        const kk = (groups[i].children || []).filter(c => !c._deleted);
        if (kk.length >= 2) {
          groups.splice(i, 1, ...kk);
          found = true;
          break;
        }
      }
      if (!found) break;
    }
  }
  const lines = ['Leaf\tGroup'];
  const seen = new Set();
  groups.forEach((g, i) => {
    const groupName = 'Cluster' + (i + 1);
    (function walk(n) {
      const kids = (n.children || []).filter(c => !c._deleted);
      if (!kids.length) {
        const name = String(n.name || '').trim();
        if (name && !seen.has(name)) {
          seen.add(name);
          lines.push(name + '\t' + groupName);
        }
        return;
      }
      kids.forEach(walk);
    })(g);
  });
  return lines.length > 1 ? lines.join('\n') : T('groupExampleNoLeaf');
}

function recolorGroups() {
  const groups = [...new Set(state.groups.values())];
  const colors = PAL.getCategoricalScheme(state.groupPalette);
  const out = {};
  groups.forEach((g, i) => { out[g] = colors[i % colors.length]; });
  Object.assign(out, state.groupColorOverride || {});
  state.groupColors = out;
}

function renderGroupStyle() {
  const host = document.getElementById('groupStyleHost');
  if (!host) return;
  const groups = [...new Set(state.groups.values())];
  host.innerHTML = `
    <div class="param-panel">
      <div class="param-panel-title">${T('groupStyleTitle')}</div>
      <div class="info-box" style="margin:0 0 10px;font-size:12.5px;line-height:1.65;">${T('groupStyleHint')}</div>
      <div id="tgGroupPaletteHost"></div>
      <div class="param-grid cols-4" style="margin-top:10px;">
        <div class="param-item"><label>${T('unmatchedColorLabel')}</label>
          <input type="color" id="tgUnmatchedColor" value="${state.unmatchedColor}"></div>
        <div class="param-item"><label>${T('mismatchColorLabel')}</label>
          <input type="color" id="tgMismatchColor" value="${state.mismatchColor}"></div>
      </div>
    </div>`;
  const palHost = host.querySelector('#tgGroupPaletteHost');
  if (palHost && W && W.palettePanel) {
    W.palettePanel(palHost, {
      palette: state.groupPalette,
      values: groups,
      colors: state.groupColors,
      onPalette: name => {
        state.groupPalette = name;
        state.groupColorOverride = {};
        recolorGroups();
        renderGroupStyle();
        renderLegend();
        drawAll();
      },
      onColor: (v, c) => {
        state.groupColorOverride[v] = c;
        state.groupColors[v] = c;
        renderLegend();
        drawAll();
      },
      onDeleteColor: v => {
        delete state.groupColorOverride[v];
        recolorGroups();
        renderGroupStyle();
        renderLegend();
        drawAll();
      }
    });
  }
  const unmatched = host.querySelector('#tgUnmatchedColor');
  if (unmatched) unmatched.addEventListener('input', e => {
    state.unmatchedColor = e.target.value;
    renderLegend();
    drawAll();
  });
  const mismatch = host.querySelector('#tgMismatchColor');
  if (mismatch) mismatch.addEventListener('input', e => {
    state.mismatchColor = e.target.value;
    renderLegend();
    drawAll();
  });
}

function polar(r, aDeg) {
  return { x: state.cx + r * Math.cos(aDeg * DEG), y: state.cy + r * Math.sin(aDeg * DEG) };
}
function norm360(a) {
  const v = a % 360;
  return v < 0 ? v + 360 : v;
}
function angleDiff(a, b) {
  let d = a - b;
  while (d > 180) d -= 360;
  while (d < -180) d += 360;
  return d;
}

function meanAngleOf(kids) {
  let prev = kids[0]._a;
  let sum = 0;
  kids.forEach(k => {
    let v = k._a;
    while (v < prev - 1e-6) v += 360;
    prev = v;
    sum += v;
  });
  return sum / kids.length;
}

function getLabelPlacement(n, name, dir) {
  const w = rawLabelWidth(name);
  const mode = state.labelAlignMode || 'none';
  const inner = dir > 0;
  const offset = (Number(state.labelOffset) || 0) * (inner ? 1 : -1);
  const maxW = (inner ? state._maxLabelWIn : state._maxLabelWOut) || w;
  const tipR = inner ? n._r + 4 : n._r - 4;
  const alignIn = state._alignInR != null ? state._alignInR : tipR;
  const alignOut = state._alignOutR != null ? state._alignOutR : tipR;

  let anchorR, outward;
  if (mode === 'outer') {
    anchorR = inner ? alignIn : alignOut;
    outward = inner;
  } else if (mode === 'center') {
    anchorR = inner ? alignIn + maxW / 2 : alignOut - maxW / 2;
    outward = null;
  } else if (mode === 'inner') {
    anchorR = inner ? alignIn + maxW : alignOut - maxW;
    outward = !inner;
  } else {
    anchorR = tipR;
    outward = inner;
  }
  anchorR = Math.max(6, Math.min(anchorR + offset, state.R2 - 2));

  let rLo, rHi;
  if (outward === null) { rLo = anchorR - w / 2; rHi = anchorR + w / 2; }
  else if (outward) { rLo = anchorR; rHi = anchorR + w; }
  else { rLo = anchorR - w; rHi = anchorR; }

  const gapEdge = dir > 0 ? rHi : rLo;
  const nodeEdge = dir > 0 ? rLo : rHi;
  return { anchorR, outward, width: w, rLo, rHi, gapEdge, nodeEdge };
}

function computeLabelLayout() {
  state._linkStartR = null;
  state._linkEndR = null;
  state._alignInR = null;
  state._alignOutR = null;

  if (!state.leftRoot && !state.rightRoot) return;

  const lm = state.leftRoot ? leafMap(state.leftRoot) : new Map();
  const rm = state.rightRoot ? leafMap(state.rightRoot) : new Map();

  let maxWIn = 0, maxWOut = 0;
  let maxTipIn = -Infinity, minTipOut = Infinity;
  lm.forEach((ln, name) => {
    const w = rawLabelWidth(name);
    if (w > maxWIn) maxWIn = w;
    if (ln._r > maxTipIn) maxTipIn = ln._r;
  });
  rm.forEach((rn, name) => {
    const w = rawLabelWidth(name);
    if (w > maxWOut) maxWOut = w;
    if (rn._r < minTipOut) minTipOut = rn._r;
  });
  state._maxLabelWIn = maxWIn;
  state._maxLabelWOut = maxWOut;
  state._alignInR = isFinite(maxTipIn) ? maxTipIn + 4 : null;
  state._alignOutR = isFinite(minTipOut) ? minTipOut - 4 : null;

  const linkMode = state.linkAlignMode || 'label';
  const padding = Number(state.linkPadding) || 0;

  if (linkMode === 'alignStart') {
    let maxGapIn = -Infinity, minGapOut = Infinity;
    lm.forEach((ln, name) => {
      const info = getLabelPlacement(ln, name, +1);
      if (info.gapEdge > maxGapIn) maxGapIn = info.gapEdge;
    });
    rm.forEach((rn, name) => {
      const info = getLabelPlacement(rn, name, -1);
      if (info.gapEdge < minGapOut) minGapOut = info.gapEdge;
    });
    state._linkStartR = maxGapIn + padding;
    state._linkEndR = minGapOut - padding;
  }
}

function autoGapWidth() {
  let maxL = 0, maxR = 0;
  if (state.leftRoot && !state.hideLabels) {
    leafMap(state.leftRoot).forEach((_, name) => {
      const w = rawLabelWidth(name);
      if (w > maxL) maxL = w;
    });
  }
  if (state.rightRoot && !state.hideLabels) {
    leafMap(state.rightRoot).forEach((_, name) => {
      const w = rawLabelWidth(name);
      if (w > maxR) maxR = w;
    });
  }
  const pad = Number(state.gapPadding) || 160;
  if (state.centerMatchedLabels) {
    return Math.max(160, Math.ceil(Math.max(maxL, maxR) + pad));
  }
  return Math.max(160, Math.ceil(maxL + maxR + pad));
}
function countLeavesOf(root) {
  let c = 0;
  (function rec(n) {
    const kids = (n.children || []).filter(x => !x._deleted);
    if (!kids.length) { c++; return; }
    kids.forEach(rec);
  })(root);
  return c;
}

function activeKids(n) { return (n.children || []).filter(c => !c._deleted); }

function layoutOne(root, dir, rBase, rSpan, a0, step, angleMap) {
  let idx = 0;
  (function assignA(n) {
    const kids = activeKids(n);
    if (!kids.length) {
      n._i = idx;
      const nm = String(n.name || '').trim();
      n._a = (angleMap && nm && angleMap.has(nm))
        ? angleMap.get(nm)
        : a0 + idx * step;
      idx++;
      return;
    }
    kids.forEach(assignA);
    n._i = (kids[0]._i + kids[kids.length - 1]._i) / 2;
    n._a = angleMap ? meanAngleOf(kids) : a0 + n._i * step;
  })(root);

  const totalD = Math.max(maxDepth(root, 0), 1e-9);
  const scale = rSpan / totalD;
  const treeH = state.ignoreLength ? computeNodeHeights(root) : 0;
  (function assignR(n, cum) {
    const d = state.ignoreLength ? (treeH > 0 ? (treeH - (n._nodeH || 0)) / treeH : 1) : cum / totalD;
    n._r = rBase + dir * d * rSpan;
    activeKids(n).forEach(c => assignR(c, cum + branchLen(c)));
  })(root, 0);
}

function buildMatchAngles(refRoot, refStep, refA0, adjRoot, adjStep, adjA0) {
  const refAngles = new Map();
  let i = 0;
  (function rec(n) {
    const kids = activeKids(n);
    if (!kids.length) {
      const nm = String(n.name || '').trim();
      if (nm && !refAngles.has(nm)) refAngles.set(nm, refA0 + i * refStep);
      i++;
      return;
    }
    kids.forEach(rec);
  })(refRoot);

  const leaves = [];
  (function rec(n) {
    const kids = activeKids(n);
    if (!kids.length) { leaves.push(n); return; }
    kids.forEach(rec);
  })(adjRoot);
  if (!leaves.length) return null;

  const raw = leaves.map(l => {
    const nm = String(l.name || '').trim();
    return refAngles.has(nm) ? refAngles.get(nm) : null;
  });
  const matched = raw.filter(v => v != null).length;
  if (!matched || matched / leaves.length < 0.5) return null;

  let prev = -Infinity;
  const un = raw.map(v => {
    if (v == null) return null;
    let x = v;
    while (x <= prev + 1e-6) x += 360;
    prev = x;
    return x;
  });

  for (let k = 0; k < un.length; k++) {
    if (un[k] != null) continue;
    let p = k - 1, q = k + 1;
    while (p >= 0 && un[p] == null) p--;
    while (q < un.length && un[q] == null) q++;
    const before = p >= 0 ? un[p] : null;
    const after = q < un.length ? un[q] : null;
    if (before != null && after != null) un[k] = before + (after - before) * (k - p) / (q - p);
    else if (before != null) un[k] = before + (k - p) * adjStep;
    else if (after != null) un[k] = after - (q - k) * adjStep;
    else un[k] = adjA0 + k * adjStep;
  }

  for (let k = 1; k < un.length; k++) {
    if (un[k] < un[k - 1] - 1e-6) return null;
  }
  if (un[un.length - 1] - un[0] > 360 + 1e-6) return null;

  const map = new Map();
  leaves.forEach((l, k) => {
    const nm = String(l.name || '').trim();
    if (nm && !map.has(nm)) map.set(nm, un[k]);
  });
  return map;
}

function el(tag, attrs, parent) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  Object.entries(attrs || {}).forEach(([k, v]) => { if (v != null) node.setAttribute(k, v); });
  (parent || state.svg).appendChild(node);
  return node;
}

function arcPathD(r, a1, a2) {
  if (!(r > 0.5)) return null;
  let d = a2 - a1;
  while (d > 360) d -= 360;
  while (d < -360) d += 360;
  if (Math.abs(d) < 1e-6) return null;
  const p1 = polar(r, a1);
  const p2 = polar(r, a2);
  const large = Math.abs(d) > 180 ? 1 : 0;
  const sweep = d > 0 ? 1 : 0;
  return `M ${p1.x} ${p1.y} A ${r} ${r} 0 ${large} ${sweep} ${p2.x} ${p2.y}`;
}

function leafSetOf(n) {
  const s = new Set();
  (function rec(x) {
    const kids = (x.children || []).filter(c => !c._deleted);
    if (!kids.length) {
      const name = String(x.name || '').trim();
      if (name) s.add(name);
      return;
    }
    kids.forEach(rec);
  })(n);
  return s;
}

function computeTopologyMismatch() {
  const L = state.leftRoot, R = state.rightRoot;
  const leftColor = new Map(), rightColor = new Map();
  state._leftTopoMismatch = leftColor;
  state._rightTopoMismatch = rightColor;
  if (!state.topoHighlight) return;
  if (!L || !R) return;

  function prepare(root) {
    (function rec(n) {
      const kids = (n.children || []).filter(c => !c._deleted);
      if (!kids.length) { n._setKey = null; return; }
      kids.forEach(rec);
      const arr = [...leafSetOf(n)].sort();
      n._setKey = arr.length ? arr.join('\u0001') : null;
    })(root);
  }
  prepare(L);
  prepare(R);

  const leftKeyMap = new Map(), rightKeyMap = new Map();
  (function rec(n) {
    const kids = (n.children || []).filter(c => !c._deleted);
    if (!kids.length) return;
    kids.forEach(rec);
    if (n._setKey && !leftKeyMap.has(n._setKey)) leftKeyMap.set(n._setKey, n);
  })(L);
  (function rec(n) {
    const kids = (n.children || []).filter(c => !c._deleted);
    if (!kids.length) return;
    kids.forEach(rec);
    if (n._setKey && !rightKeyMap.has(n._setKey)) rightKeyMap.set(n._setKey, n);
  })(R);

  const leftMismatch = [];
  (function rec(n) {
    const kids = (n.children || []).filter(c => !c._deleted);
    if (!kids.length) return;
    kids.forEach(rec);
    if (!n.parent || !n._setKey) return;
    if (rightKeyMap.has(n._setKey)) return;
    leftMismatch.push({ node: n, set: leafSetOf(n) });
  })(L);

  const rightMismatch = [];
  (function rec(n) {
    const kids = (n.children || []).filter(c => !c._deleted);
    if (!kids.length) return;
    kids.forEach(rec);
    if (!n.parent || !n._setKey) return;
    if (leftKeyMap.has(n._setKey)) return;
    rightMismatch.push({ node: n, set: leafSetOf(n) });
  })(R);

  function addColor(map, id, color) {
    if (!map.has(id)) map.set(id, []);
    const arr = map.get(id);
    if (!arr.includes(color)) arr.push(color);
  }

  const palette = state.topoPalette;
  let colorIdx = 0;
  const fanColorMap = new Map();

  function colorForSet(key) {
    if (!key) return palette[0];
    if (!fanColorMap.has(key)) fanColorMap.set(key, palette[colorIdx++ % palette.length]);
    return fanColorMap.get(key);
  }

  function paint(node, map) {
    const parent = node.parent;
    const color = colorForSet(parent ? parent._setKey : node._setKey);
    addColor(map, node.id, color);
    if (parent) {
      (parent.children || []).forEach(sib => {
        if (sib === node || sib._deleted) return;
        addColor(map, sib.id, color);
      });
    }
  }

  leftMismatch.forEach(lm => paint(lm.node, leftColor));
  rightMismatch.forEach(rm => paint(rm.node, rightColor));
}
function niceAxisStep(total, count) {
  const raw = total / Math.max(1, count);
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  let mult = 1;
  if (norm > 5) mult = 10;
  else if (norm > 2) mult = 5;
  else if (norm > 1) mult = 2;
  return mult * mag;
}

function drawAxis(parent, rIn, spanIn, rootL, rOut, spanOut, rootR) {
  function rings(root, rBase, span, dir) {
    if (!root) return;
    const total = Math.max(maxDepth(root, 0), 1e-9);
    const scale = span / total;
    const step = niceAxisStep(total, 5);
    if (!(step > 0)) return;
    for (let v = 0; v <= total + 1e-9; v += step) {
      const r = rBase + dir * v * scale;
      if (!(r > 2)) continue;
      el('circle', {
        cx: state.cx, cy: state.cy, r,
        fill: 'none', stroke: '#cbd5e1', 'stroke-width': 0.8,
        'stroke-dasharray': '2 6', 'pointer-events': 'none'
      }, parent);
      const p = polar(r, START_A - 7);
      const txt = el('text', {
        x: p.x, y: p.y,
        'font-size': 10,
        'font-family': state.labelFontFamily || 'Times New Roman',
        'text-anchor': 'end', 'dominant-baseline': 'central',
        fill: '#94a3b8', 'pointer-events': 'none'
      }, parent);
      txt.textContent = String(Math.round(v * 1000) / 1000);
    }
  }
  rings(rootL, rIn, spanIn, +1);
  rings(rootR, rOut, spanOut, -1);
}

function drawAll() {
  const svg = state.svg;
  if (!svg) return;
  while (svg.firstChild) svg.removeChild(svg.firstChild);
  if (!state.leftRoot && !state.rightRoot) return;

  state.leftDepths = computeDepths(state.leftRoot);
  state.rightDepths = computeDepths(state.rightRoot);
  computeTopologyMismatch();

  state.gapWidth = state.gapAuto
    ? autoGapWidth()
    : Math.max(20, Number(state.gapWidth) || 200);
  const gapInput = document.getElementById('tgGapWidth');
  if (gapInput && state.gapAuto) gapInput.value = state.gapWidth;

  const nL = state.leftRoot ? countLeavesOf(state.leftRoot) : 0;
  const nR = state.rightRoot ? countLeavesOf(state.rightRoot) : 0;
  const nMax = Math.max(nL, nR, 1);
  state._stepDeg = 360 / nMax;
  const rowH = Number(state.leafRowH) > 0 ? Number(state.leafRowH) : 22;
  const treeW = Math.max(20, Number(state.treeWidth) || 280);
  const heightMode = state.treeHeightMode || 'adaptive';

  const DEFAULT_ROW_H = 22;
  const spacingNeed = nMax * rowH / (2 * Math.PI);
  const rowScale = rowH / DEFAULT_ROW_H;
  const baseR = Math.max(MIN_LEAF_R, (treeW + 12) * rowScale, spacingNeed);

  let stepL, stepR;
  if (heightMode === 'adaptive') {
    stepL = nL ? 360 / nL : 360;
    stepR = nR ? 360 / nR : 360;
  } else {
    stepL = stepR = 360 / nMax;
  }
  const a0L = START_A - (nL - 1) * stepL / 2;
  const a0R = START_A - (nR - 1) * stepR / 2;

  state.R1 = baseR;
  state.R2 = baseR + state.gapWidth;

  const depth = Math.max(24, state.R1 - 12);
  const rRootIn = 12;
  const spanIn = depth;
  const rRootOut = state.R2 + depth;
  const spanOut = depth;

  let mapL = null, mapR = null;
  if (heightMode === 'match' && state.leftRoot && state.rightRoot) {
    const leftIsRef = nL >= nR;
    const map = buildMatchAngles(
      leftIsRef ? state.leftRoot : state.rightRoot,
      leftIsRef ? stepL : stepR,
      leftIsRef ? a0L : a0R,
      leftIsRef ? state.rightRoot : state.leftRoot,
      leftIsRef ? stepR : stepL,
      leftIsRef ? a0R : a0L
    );
    if (map) { if (leftIsRef) mapR = map; else mapL = map; }
  }

  if (state.leftRoot) layoutOne(state.leftRoot, +1, rRootIn, spanIn, a0L, stepL, mapL);
  if (state.rightRoot) layoutOne(state.rightRoot, -1, rRootOut, spanOut, a0R, stepR, mapR);

  let needR = state.R1 + 20;
  if (state.rightRoot) needR = Math.max(needR, rRootOut + 10);
  if (state.leftRoot) {
    let maxLeafR = 0, maxLW = 0;
    leafMap(state.leftRoot).forEach((ln, nm) => {
      if (ln._r > maxLeafR) maxLeafR = ln._r;
      const w = rawLabelWidth(nm);
      if (w > maxLW) maxLW = w;
    });
    needR = Math.max(needR, maxLeafR + 6 + (state.hideLabels ? 0 : maxLW));
  }
  if (state.rightRoot) {
    let minLeafR = Infinity;
    leafMap(state.rightRoot).forEach(rn => { if (rn._r < minLeafR) minLeafR = rn._r; });
    if (isFinite(minLeafR)) needR = Math.max(needR, minLeafR + 6);
  }
  const Rmax = Math.max(needR, state.R1 + 20) + 28;
  state.cx = Rmax;
  state.cy = Rmax;
  state.Rmax = Rmax;
  const canvasW = Rmax * 2, canvasH = Rmax * 2;
  svg.setAttribute('viewBox', `0 0 ${canvasW} ${canvasH}`);

  computeLabelLayout();

  const axisLayer = el('g', { class: 'tg-axis-layer' });
  const linkLayer = el('g', { class: 'tg-link-layer' });
  const branchLayer = el('g', { class: 'tg-branch-layer' });
  const nodeLayer = el('g', { class: 'tg-node-layer' });
  const labelLayer = el('g', { class: 'tg-label-layer' });

  if (!state.ignoreLength) {
    drawAxis(axisLayer, rRootIn, spanIn, state.leftRoot, rRootOut, spanOut, state.rightRoot);
  }

  if (state.leftRoot) drawTree(state.leftRoot, +1, 'left', branchLayer, nodeLayer, labelLayer);
  if (state.rightRoot) drawTree(state.rightRoot, -1, 'right', branchLayer, nodeLayer, labelLayer);
  drawLinks(linkLayer);
}

function drawTree(root, dir, side, branchLayer, nodeLayer, labelLayer) {
  const stemLen = 8;

  function paintBranch(d, colors) {
    if (!d) return;
    if (!colors.length) {
      el('path', {
        d, fill: 'none', stroke: '#333', 'stroke-width': state.branchWidth,
        'pointer-events': 'none'
      }, branchLayer);
      return;
    }
    if (colors.length === 1) {
      el('path', {
        d, fill: 'none', stroke: colors[0], 'stroke-width': state.branchWidth + 1,
        'pointer-events': 'none'
      }, branchLayer);
      return;
    }
    const seg = 8;
    const period = seg * colors.length;
    const multiW = state.branchWidth + 2;
    colors.forEach((col, i) => {
      el('path', {
        d, fill: 'none', stroke: col, 'stroke-width': multiW,
        'stroke-dasharray': `${seg} ${period - seg}`,
        'stroke-dashoffset': String(-i * seg),
        'pointer-events': 'none'
      }, branchLayer);
    });
  }

  if (root && root._r != null) {
    const p0 = polar(Math.max(0, root._r - dir * stemLen), root._a);
    const p1 = polar(root._r, root._a);
    el('line', {
      x1: p0.x, y1: p0.y, x2: p1.x, y2: p1.y,
      stroke: '#333', 'stroke-width': state.branchWidth, 'pointer-events': 'none'
    }, branchLayer);
  }

  (function rec(n) {
    const kids = activeKids(n);
    if (kids.length) {
      const colorMap = (side === 'left')
        ? (state._leftTopoMismatch || new Map())
        : (state._rightTopoMismatch || new Map());
      kids.forEach(c => {
        const arr = state.topoHighlight ? (colorMap.get(c.id) || []) : [];
        const arcD = arcPathD(n._r, n._a, c._a);
        const pArcEnd = polar(n._r, c._a);
        const pTip = polar(c._r, c._a);
        const lineD = `M ${pArcEnd.x} ${pArcEnd.y} L ${pTip.x} ${pTip.y}`;
        const pathD = arcD ? `${arcD} ${lineD}` : lineD;
        paintBranch(arcD, arr);
        paintBranch(lineD, arr);
        if (arr.length) {
          el('path', {
            d: pathD, fill: 'none', stroke: 'transparent', 'stroke-width': 16,
            'data-branch-id': c.id, 'data-branch-side': side,
            'pointer-events': 'stroke', style: 'cursor:pointer'
          }, branchLayer);
        }
        const hl = state.swapHighlight;
        if (hl && !arr.length) {
          const pid = side === 'left' ? hl.pathIdsL : hl.pathIdsR;
          const byId = hl.pathColorById
            ? hl.pathColorById.get((side === 'left' ? 'L:' : 'R:') + c.id)
            : null;
          const onPath = byId || (pid && pid.has(c.id));
          if (onPath) {
            el('path', {
              d: pathD, fill: 'none',
              stroke: byId || hl.color || '#dc3545',
              'stroke-width': state.branchWidth + 1.8,
              'stroke-linecap': 'round',
              'pointer-events': 'none',
              'data-hl-path': '1'
            }, branchLayer);
          }
        }
        rec(c);
      });

      const pc = polar(n._r, n._a);
      const isSel = state.selectedNode && state.selectedNode.id === n.id && state.selectedNode.side === side;
      const g = el('g', { 'data-node-id': n.id, 'data-side': side, style: 'cursor:pointer' }, nodeLayer);
      if (isSel) {
        el('circle', {
          cx: pc.x, cy: pc.y, r: 8.5, fill: 'none',
          stroke: '#ff4b4b', 'stroke-width': 1.6, 'stroke-dasharray': '3 2',
          'pointer-events': 'none'
        }, g);
        [1, -1].forEach(sgn => {
          const ang = n._a + sgn * 90;
          const ux = Math.cos(ang * DEG);
          const uy = Math.sin(ang * DEG);
          const bx = pc.x + ux * 12;
          const by = pc.y + uy * 12;
          el('path', {
            d: 'M -4.4 -3.2 L -4.4 3.2 L 3.6 0 Z',
            transform: `translate(${bx} ${by}) rotate(${ang})`,
            fill: '#ff4b4b', 'pointer-events': 'none'
          }, g);
        });
      } else {
        el('circle', { cx: pc.x, cy: pc.y, r: 3, fill: '#1f4068', opacity: 0.35, 'pointer-events': 'none' }, g);
      }
      el('circle', { cx: pc.x, cy: pc.y, r: 10, fill: 'transparent', stroke: 'transparent', 'pointer-events': 'all' }, g);
    } else if (!state.hideLabels) {
      const lbl = n.name || '';
      const groupName = state.groups.get(lbl);
      const col = state.groupColors[groupName] || '#222';
      const info = getLabelPlacement(n, lbl, dir);
      const lblW = rawLabelWidth(lbl);

      let mergedR = null;
      if (state.centerMatchedLabels && state.leftRoot && state.rightRoot) {
        const otherMap = side === 'left' ? leafMap(state.rightRoot) : leafMap(state.leftRoot);
        const other = otherMap.get(lbl);
        const tol = Math.max(0.35, (state._stepDeg || 5) * 0.5);
        if (other && Math.abs(angleDiff(other._a, n._a)) < tol) {
          const otherInfo = getLabelPlacement(other, lbl, dir > 0 ? -1 : 1);
          mergedR = (info.gapEdge + otherInfo.gapEdge) / 2;
        }
      }

      function guide(rFrom, rTo) {
        if (!(Math.abs(rTo - rFrom) > 6)) return;
        const q1 = polar(rFrom, n._a);
        const q2 = polar(rTo, n._a);
        el('line', {
          x1: q1.x, y1: q1.y, x2: q2.x, y2: q2.y,
          stroke: '#bbb', 'stroke-width': 0.8, 'stroke-dasharray': '3 2',
          'pointer-events': 'none'
        }, branchLayer);
      }

      if (mergedR != null) {
        const edge = dir > 0 ? mergedR - lblW / 2 : mergedR + lblW / 2;
        if (state.showGuides) guide(n._r, edge);
        if (dir < 0) return;
      } else if (state.showGuides) {
        guide(n._r, dir > 0 ? info.rLo : info.rHi);
      }

      const anchorR = Math.max(4, mergedR != null ? mergedR : info.anchorR);
      const na = norm360(n._a);
      const flip = na > 90 && na < 270;
      const p = polar(anchorR, n._a);
      let anchor;
      if (mergedR != null || info.outward === null) anchor = 'middle';
      else if (info.outward) anchor = flip ? 'end' : 'start';
      else anchor = flip ? 'start' : 'end';
      const rot = flip ? na + 180 : na;

      const baseWeight = state.labelBold ? 700 : 400;
      const hl = !!(state.swapHighlight && state.swapHighlight.labels && state.swapHighlight.labels.has(lbl));
      const hlCol = hl
        ? ((state.swapHighlight.labelColor && state.swapHighlight.labelColor.get(lbl)) ||
           (state.swapHighlight && state.swapHighlight.color) || '#dc3545')
        : null;

      const txt = el('text', {
        x: p.x, y: p.y,
        transform: `rotate(${rot} ${p.x} ${p.y})`,
        'dominant-baseline': 'central',
        'font-size': state.labelFontSize,
        'font-family': state.labelFontFamily || 'Times New Roman',
        'font-weight': hl ? 700 : baseWeight,
        'font-style': state.labelItalic ? 'italic' : 'normal',
        'text-anchor': anchor,
        fill: hl ? hlCol : col,
        'pointer-events': 'none'
      }, labelLayer);

      if (hl) {
        txt.setAttribute('data-hl', '1');
        txt.setAttribute('data-glyph-fill', col);
        txt.setAttribute('data-glyph-weight', String(baseWeight));
      }
      txt.textContent = lbl;
    }
  })(root);
}

function isDepthMismatch(name) {
  if (!state.highlightMismatch) return false;
  if (!state.leftDepths.has(name) || !state.rightDepths.has(name)) return false;
  const diff = Math.abs(state.leftDepths.get(name) - state.rightDepths.get(name));
  let tol = state.depthTolerance;
  if (tol == null || !isFinite(tol) || tol < 0) tol = 0.1;
  return diff > tol;
}

function drawLinks(parent) {
  if (!state.leftRoot || !state.rightRoot) return;
  if (state.linkMode === 'none') return;
  const lm = leafMap(state.leftRoot);
  const rm = leafMap(state.rightRoot);
  const linkW = state.linkMatchBranch
    ? Math.max(1, state.leafRowH - state.labelFontSize)
    : state.linkWidth;
  const linkMode = state.linkAlignMode || 'label';
  const padding = Number(state.linkPadding) || 0;
  lm.forEach((ln, name) => {
    const rn = rm.get(name);
    if (!rn) return;
    const dA = Math.abs(angleDiff(ln._a, rn._a));
    const stepDeg = state._stepDeg || 5;
    if (state.linkMode === 'nonHorizontal' && dA < stepDeg * 0.75) return;
    if (state.centerMatchedLabels && dA < stepDeg * 0.5) return;
    let r1, r2;
    if (linkMode === 'node') {
      r1 = ln._r;
      r2 = rn._r;
    } else if (linkMode === 'alignStart') {
      r1 = state._linkStartR != null ? state._linkStartR : (ln._r + labelWidth(name) + padding);
      r2 = state._linkEndR != null ? state._linkEndR : (rn._r - labelWidth(name) - padding);
    } else if (state.hideLabels) {
      r1 = ln._r + padding;
      r2 = rn._r - padding;
    } else {
      const lInfo = getLabelPlacement(ln, name, +1);
      const rInfo = getLabelPlacement(rn, name, -1);
      r1 = lInfo.gapEdge + padding;
      r2 = rInfo.gapEdge - padding;
    }
    if (r2 <= r1) return;
    const p1 = polar(r1, ln._a);
    const p2 = polar(r2, rn._a);
    const ctrl = (r2 - r1) * state.linkCurve;
    const c1 = polar(r1 + ctrl, ln._a);
    const c2 = polar(r2 - ctrl, rn._a);
    const pathD = `M ${p1.x} ${p1.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${p2.x} ${p2.y}`;
    const mismatch = isDepthMismatch(name);
    const groupName = state.groups.get(name);
    const baseColor = groupName ? (state.groupColors[groupName] || state.unmatchedColor) : state.unmatchedColor;
    const color = mismatch ? state.mismatchColor : baseColor;
    const width = mismatch ? linkW + 0.6 : linkW;
    el('path', {
      d: pathD, fill: 'none', stroke: color,
      'stroke-width': width,
      opacity: mismatch ? Math.min(1, state.linkOpacity + 0.15) : state.linkOpacity,
      'stroke-dasharray': state.linkDashed ? '6 4' : null,
      'pointer-events': 'none'
    }, parent);
  });
}
function renderLegend() {
  const box = document.getElementById('tgLegend');
  if (!box) return;
  const items = [];
  items.push(`<label class="mini-check" style="cursor:default;"><span class="tg-swatch" style="background:${state.mismatchColor};"></span>${T('depthMismatch')}</label>`);
  items.push(`<label class="mini-check" style="cursor:default;"><span class="tg-swatch" style="background:${state.unmatchedColor};"></span>${T('unmatched')}</label>`);
  const groups = [...new Set(state.groups.values())];
  groups.forEach(g => {
    const c = state.groupColors[g] || state.unmatchedColor;
    items.push(`<label class="mini-check" style="cursor:default;"><span class="tg-swatch" style="background:${c};"></span>${g}</label>`);
  });
  box.innerHTML = items.join('');
}
function escHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function findSameClade(root, target) {
  let found = null;
  (function rec(n) {
    if (found) return;
    const kids = (n.children || []).filter(c => !c._deleted);
    if (!kids.length) return;
    const s = leafSetOf(n);
    if (s.size === target.size) {
      let ok = true;
      target.forEach(v => { if (!s.has(v)) ok = false; });
      if (ok) { found = n; return; }
    }
    kids.forEach(rec);
  })(root);
  return found;
}

function computeSwapChanges(node, side) {
  const otherRoot = side === 'left' ? state.rightRoot : state.leftRoot;
  const empty = { moved: [], diff: [], stopSet: null };
  if (!otherRoot) return empty;

  let p = node.parent;
  let p2 = null;
  while (p && !p2) {
    p2 = findSameClade(otherRoot, leafSetOf(p));
    if (!p2) p = p.parent;
  }
  if (!p || !p2) return empty;

  const P1 = (p.children || []).filter(c => !c._deleted).map(c => ({ set: leafSetOf(c), used: false }));
  const P2 = (p2.children || []).filter(c => !c._deleted).map(c => ({ set: leafSetOf(c), used: false }));

  const union1 = new Set(), union2 = new Set();
  P1.forEach(x => x.set.forEach(v => union1.add(v)));
  P2.forEach(x => x.set.forEach(v => union2.add(v)));

  const moved = new Set(), diff = new Set();
  const oneSide = v => {
    if (union1.has(v) && union2.has(v)) moved.add(v);
    else diff.add(v);
  };

  P1.forEach(a => {
    let best = null, bestScore = -Infinity, bestSym = Infinity;
    P2.forEach(b => {
      if (b.used) return;
      let inter = 0;
      a.set.forEach(v => { if (b.set.has(v)) inter++; });
      const uni = a.set.size + b.set.size - inter;
      const sym = uni - inter;
      const score = inter * 2 - sym;
      if (score > bestScore || (score === bestScore && sym < bestSym)) {
        bestScore = score;
        bestSym = sym;
        best = b;
      }
    });
    if (best) {
      best.used = true;
      a.set.forEach(v => { if (!best.set.has(v)) oneSide(v); });
      best.set.forEach(v => { if (!a.set.has(v)) oneSide(v); });
    } else {
      a.set.forEach(v => oneSide(v));
    }
  });
  P2.forEach(b => { if (!b.used) b.set.forEach(v => oneSide(v)); });

  return {
    moved: [...moved].sort(),
    diff: [...diff].sort(),
    stopSet: leafSetOf(p)
  };
}

function ensureSwapPanel() {
  let panel = document.getElementById('tgSwapPanel');
  if (panel) return panel;
  panel = document.createElement('div');
  panel.className = 'node-action-panel';
  panel.id = 'tgSwapPanel';
  panel.style.cssText = 'display:none;min-width:180px;max-width:320px;';
  panel.innerHTML =
    '<div class="nap-title" id="tgSwapTitle">' + (LANG === 'en' ? 'Changed labels' : '标签变化') + '</div>' +
    '<div id="tgSwapBody" style="max-height:260px;overflow:auto;font-size:13px;line-height:1.9;padding:2px 4px 6px;"></div>';
  document.body.appendChild(panel);
  return panel;
}

function renderSwapList() {
  const panel = ensureSwapPanel();
  const body = document.getElementById('tgSwapBody');
  const title = document.getElementById('tgSwapTitle');
  if (!panel || !body || !title) return;

  const hl = state.swapHighlight;
  if (!hl) { panel.style.display = 'none'; return; }

  const moved = hl.moved || [];
  const diff = hl.diff || [];
  const total = moved.length + diff.length;

  title.textContent = (LANG === 'en' ? 'Changed labels' : '标签变化') + ` (${total})`;

  const rows = [];
  moved.forEach(nm => rows.push(
    `<span class="tg-chg">${escHtml(nm)}<small>${LANG === 'en' ? 'moved' : '移动'}</small></span>`
  ));
  diff.forEach(nm => rows.push(
    `<span class="tg-chg">${escHtml(nm)}<small>${LANG === 'en' ? 'added/removed' : '增删'}</small></span>`
  ));

  body.innerHTML = rows.length
    ? rows.join('')
    : `<span class="tg-chg" style="color:#666;font-weight:400;">${LANG === 'en' ? 'No topology change in this branch.' : '该分支拓扑没有变化。'}</span>`;

  panel.style.display = 'block';
}

function clearSwapHighlight() {
  if (!state.swapHighlight) return;
  state.swapHighlight = null;
  renderSwapList();
}

function positionSwapList(x, y) {
  const panel = ensureSwapPanel();
  if (!panel) return;
  const w = panel.offsetWidth || 220;
  const h = panel.offsetHeight || 100;
  panel.style.left = Math.min(x + 12, window.innerWidth - w - 8) + 'px';
  panel.style.top = Math.min(y + 12, window.innerHeight - h - 8) + 'px';
}

function pathIdsToClade(root, labels, stopSet) {
  const ids = new Set();
  if (!root || !stopSet) return ids;
  (function rec(n) {
    const kids = (n.children || []).filter(c => !c._deleted);
    if (!kids.length) {
      const nm = String(n.name || '').trim();
      if (labels.has(nm)) {
        let cur = n;
        while (cur) {
          const s = leafSetOf(cur);
          if (s.size >= stopSet.size) {
            let covers = true;
            stopSet.forEach(v => { if (!s.has(v)) covers = false; });
            if (covers) break;
          }
          ids.add(cur.id);
          cur = cur.parent;
        }
      }
      return;
    }
    kids.forEach(rec);
  })(root);
  return ids;
}

function showSwapForBranch(side, id, x, y) {
  const root = side === 'left' ? state.leftRoot : state.rightRoot;
  if (!root || !state.leftRoot || !state.rightRoot) return;
  const node = findNode(root, id);
  if (!node) return;

  const cmap = side === 'left'
    ? (state._leftTopoMismatch || new Map())
    : (state._rightTopoMismatch || new Map());
  const nodeColor = ((cmap.get(node.id) || [])[0]) || '#dc3545';

  const ch = computeSwapChanges(node, side);
  const labels = new Set();
  ch.moved.forEach(v => labels.add(v));
  ch.diff.forEach(v => labels.add(v));

  const stopSet = ch.stopSet || leafSetOf(node.parent || node);
  const pathIdsL = pathIdsToClade(state.leftRoot, labels, stopSet);
  const pathIdsR = pathIdsToClade(state.rightRoot, labels, stopSet);

  state.swapHighlight = {
    side,
    id,
    moved: ch.moved,
    diff: ch.diff,
    labels,
    pathIdsL,
    pathIdsR,
    color: nodeColor
  };

  drawAll();
  renderSwapList();
  positionSwapList(x, y);
}

function bindClick(svg) {
  if (svg.dataset.tgClickBound === '1') return;
  svg.dataset.tgClickBound = '1';
  svg.addEventListener('click', e => {
    const br = e.target.closest && e.target.closest('[data-branch-id]');
    if (br) {
      showSwapForBranch(br.getAttribute('data-branch-side'), br.getAttribute('data-branch-id'), e.clientX, e.clientY);
      return;
    }
    const target = e.target.closest && e.target.closest('[data-node-id]');
    if (!target) return;
    const side = target.getAttribute('data-side');
    const id = target.getAttribute('data-node-id');
    const root = side === 'left' ? state.leftRoot : state.rightRoot;
    if (!root) return;
    const node = findNode(root, id);
    if (!node) return;
    const kids = (node.children || []).filter(c => !c._deleted);
    if (kids.length < 2) return;
    clearSwapHighlight();
    state.selectedNode = { id, side, node };
    drawAll();
    showActionPanel(e.clientX, e.clientY);
  });
  if (!document.__tgDocClickBound) {
    document.__tgDocClickBound = true;
    document.addEventListener('click', e => {
      if (e.target.closest('#tgActionPanel')) return;
      if (e.target.closest('#tgSwapPanel')) return;
      if (e.target.closest('[data-node-id]')) return;
      if (e.target.closest('[data-branch-id]')) return;
      if (!state.selectedNode && !state.swapHighlight) return;
      state.selectedNode = null;
      state.swapHighlight = null;
      renderSwapList();
      hideActionPanel();
      drawAll();
    });
  }
}

function showActionPanel(x, y) {
  const panel = document.getElementById('tgActionPanel');
  if (!panel) return;
  const undoBtn = panel.querySelector('[data-tgact="undo"]');
  if (undoBtn) undoBtn.disabled = !state.history.length;
  panel.style.display = 'block';
  const w = panel.offsetWidth || 240;
  const h = panel.offsetHeight || 90;
  panel.style.left = Math.min(x + 10, window.innerWidth - w - 8) + 'px';
  panel.style.top = Math.min(y + 10, window.innerHeight - h - 8) + 'px';
}
function hideActionPanel() {
  const panel = document.getElementById('tgActionPanel');
  if (panel) panel.style.display = 'none';
}
function snapshotTrees() {
  function cloneTree(n) {
    const o = {
      name: n.name, length: n.length, support: n.support, label: n.label,
      meta: JSON.parse(JSON.stringify(n.meta || [])),
      children: []
    };
    (n.children || []).forEach(c => o.children.push(cloneTree(c)));
    return o;
  }
  return {
    left: state.leftRoot ? cloneTree(state.leftRoot) : null,
    right: state.rightRoot ? cloneTree(state.rightRoot) : null
  };
}
function restoreSnapshot(snap) {
  if (!snap) return;
  state.leftRoot = snap.left ? snap.left : null;
  if (state.leftRoot) {
    P.assign(state.leftRoot, null);
    assignIds(state.leftRoot);
  }
  state.rightRoot = snap.right ? snap.right : null;
  if (state.rightRoot) {
    P.assign(state.rightRoot, null);
    assignIds(state.rightRoot);
  }
}
function leafOrderNames(root) {
  const out = [];
  (function rec(n) {
    const kids = (n.children || []).filter(c => !c._deleted);
    if (!kids.length) {
      const nm = String(n.name || '').trim();
      if (nm) out.push(nm);
      return;
    }
    kids.forEach(rec);
  })(root);
  return out;
}

function sortByReference(root, pos) {
  if (!root) return;
  (function rec(n) {
    const kids = (n.children || []).filter(c => !c._deleted);
    if (!kids.length) return;
    kids.forEach(rec);
    const stat = new Map();
    kids.forEach(c => {
      let sum = 0, cnt = 0, min = Infinity, max = -Infinity;
      leafOrderNames(c).forEach(nm => {
        if (!pos.has(nm)) return;
        const p = pos.get(nm);
        sum += p; cnt++;
        if (p < min) min = p;
        if (p > max) max = p;
      });
      stat.set(c, { mean: cnt ? sum / cnt : Infinity, min, max, cnt });
    });
    const active = kids.slice().sort((a, b) => {
      const sa = stat.get(a), sb = stat.get(b);
      if (!sa.cnt && !sb.cnt) return 0;
      if (!sa.cnt) return 1;
      if (!sb.cnt) return -1;
      if (sa.mean !== sb.mean) return sa.mean - sb.mean;
      return sa.min - sb.min;
    });
    const deleted = (n.children || []).filter(c => c._deleted);
    n.children = active.concat(deleted);
  })(root);
}

function autoAlignTrees() {
  if (state.leftRoot && state.rightRoot) {
    let order = leafOrderNames(state.leftRoot);
    sortByReference(state.rightRoot, new Map(order.map((nm, i) => [nm, i])));
    order = leafOrderNames(state.rightRoot);
    sortByReference(state.leftRoot, new Map(order.map((nm, i) => [nm, i])));
  }
}

function bindActionPanel() {
  const panel = document.getElementById('tgActionPanel');
  if (!panel || panel.dataset.bound === '1') return;
  panel.dataset.bound = '1';
  panel.addEventListener('click', e => {
    const btn = e.target.closest('[data-tgact]');
    if (!btn) return;
    const act = btn.dataset.tgact;
    if (act === 'align') {
      if (!state.leftRoot && !state.rightRoot) return;
      state.history.push(snapshotTrees());
      if (state.history.length > 50) state.history.shift();
      autoAlignTrees();
      state.selectedNode = null;
      hideActionPanel();
      clearSwapHighlight();
      drawAll();
      return;
    }
    if (act === 'confirm') {
      if (!state.selectedNode) return;
      state.history.push(snapshotTrees());
      if (state.history.length > 50) state.history.shift();
      const { node } = state.selectedNode;
      const kids = (node.children || []).filter(c => !c._deleted);
      if (kids.length > 1) node.children.reverse();
      state.selectedNode = null;
      hideActionPanel();
      clearSwapHighlight();
      drawAll();
    } else if (act === 'undo') {
      if (!state.history.length) return;
      const snap = state.history.pop();
      restoreSnapshot(snap);
      state.selectedNode = null;
      hideActionPanel();
      clearSwapHighlight();
      drawAll();
    } else if (act === 'cancel') {
      state.selectedNode = null;
      hideActionPanel();
      drawAll();
    }
  });
}

function newickName(s) {
  const raw = String(s || '');
  if (!raw) return '';
  return /[\s(),:;\[\]']/.test(raw) ? "'" + raw.replace(/'/g, "''") + "'" : raw;
}
function nhxEscape(v) {
  const s = String(v == null ? '' : v);
  if (/[;:,\[\]()"\s]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}
function exportNewick(root, includeMeta) {
  function r(n) {
    const kids = (n.children || []).filter(c => !c._deleted);
    const name = newickName(n.name);
    const support = (n.support != null && String(n.support).trim() !== '')
      ? String(n.support).trim() : '';
    let metaStr = '';
    if (includeMeta && Array.isArray(n.meta) && n.meta.length) {
      const parts = [];
      n.meta.forEach(m => {
        if (!m || m.field == null) return;
        let v = m.value;
        if (v == null || v === '') return;
        if (Array.isArray(v)) v = '{' + v.map(x => String(x)).join(',') + '}';
        parts.push(m.field + '=' + nhxEscape(v));
      });
      if (parts.length) metaStr = '[&&NHX:' + parts.join(':') + ']';
    }
    const len = (n.length != null && n.parent) ? ':' + Number(n.length) : '';
    if (kids.length) {
      let label;
      if (name && support) {
        label = name + '[&&NHX:support=' + nhxEscape(support) + ']';
      } else if (support) {
        label = support;
      } else {
        label = name;
      }
      return '(' + kids.map(r).join(',') + ')' + label + metaStr + len;
    }
    return name + metaStr + len;
  }
  return r(root) + ';';
}
function download(filename, content, type) {
  const blob = new Blob([content], { type: type || 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function buildAllTopoHighlight() {
  const labels = new Set();
  const labelColor = new Map();
  const pathColorById = new Map();
  const pathIdsL = new Set();
  const pathIdsR = new Set();

  ['left', 'right'].forEach(side => {
    const root = side === 'left' ? state.leftRoot : state.rightRoot;
    if (!root) return;
    const map = side === 'left'
      ? (state._leftTopoMismatch || new Map())
      : (state._rightTopoMismatch || new Map());
    map.forEach((arr, id) => {
      const node = findNode(root, id);
      if (!node) return;
      const col = (arr && arr[0]) || '#dc3545';
      const ch = computeSwapChanges(node, side);
      const set = new Set();
      ch.moved.forEach(v => set.add(v));
      ch.diff.forEach(v => set.add(v));
      if (!set.size) return;
      const stopSet = ch.stopSet || leafSetOf(node.parent || node);
      pathIdsToClade(state.leftRoot, set, stopSet).forEach(v => {
        pathIdsL.add(v);
        const k = 'L:' + v;
        if (!pathColorById.has(k)) pathColorById.set(k, col);
      });
      pathIdsToClade(state.rightRoot, set, stopSet).forEach(v => {
        pathIdsR.add(v);
        const k = 'R:' + v;
        if (!pathColorById.has(k)) pathColorById.set(k, col);
      });
      set.forEach(v => {
        labels.add(v);
        if (!labelColor.has(v)) labelColor.set(v, col);
      });
    });
  });

  return {
    side: null,
    id: null,
    moved: [],
    diff: [],
    labels,
    labelColor,
    pathColorById,
    pathIdsL,
    pathIdsR,
    color: '#dc3545'
  };
}

function exportSvgString() {
  const svg = state.svg;
  if (!svg) return '';
  const showHl = !!state.exportTopoHighlight;
  const prev = state.swapHighlight;

  if (showHl) {
    state.swapHighlight = buildAllTopoHighlight();
    drawAll();
  }

  const clone = svg.cloneNode(true);
  clone.querySelectorAll('[data-node-id]').forEach(el => el.remove());
  clone.querySelectorAll('[data-branch-id]').forEach(t => {
    t.removeAttribute('data-branch-id');
    t.removeAttribute('data-branch-side');
  });

  if (showHl) {
    clone.querySelectorAll('[data-hl]').forEach(t => {
      t.removeAttribute('data-hl');
      t.removeAttribute('data-glyph-fill');
      t.removeAttribute('data-glyph-weight');
    });
    clone.querySelectorAll('[data-hl-path]').forEach(t => {
      t.removeAttribute('data-hl-path');
    });
  } else {
    clone.querySelectorAll('[data-hl]').forEach(t => {
      const f = t.getAttribute('data-glyph-fill');
      const w = t.getAttribute('data-glyph-weight');
      if (f) t.setAttribute('fill', f);
      if (w) t.setAttribute('font-weight', w);
      t.removeAttribute('data-hl');
      t.removeAttribute('data-glyph-fill');
      t.removeAttribute('data-glyph-weight');
    });
    clone.querySelectorAll('[data-hl-path]').forEach(el => el.remove());
  }

  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  const vb = (svg.getAttribute('viewBox') || '0 0 1000 600').split(/\s+/).map(Number);
  clone.setAttribute('width', Math.round(vb[2] || 1000));
  clone.setAttribute('height', Math.round(vb[3] || 600));
  clone.style.background = '#fff';
  const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  bg.setAttribute('x', vb[0] || 0);
  bg.setAttribute('y', vb[1] || 0);
  bg.setAttribute('width', vb[2] || 1000);
  bg.setAttribute('height', vb[3] || 600);
  bg.setAttribute('fill', '#fff');
  clone.insertBefore(bg, clone.firstChild);

  const out = new XMLSerializer().serializeToString(clone);

  if (showHl) {
    state.swapHighlight = prev;
    drawAll();
  }
  return out;
}
function downloadSvg() {
  if (!state.svg) return;
  download('tanglegram-circular.svg', exportSvgString(), 'image/svg+xml;charset=utf-8');
}
function downloadPng(scale) {
  scale = scale || 2;
  if (!state.svg) return;
  const svgText = exportSvgString();
  const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const img = new Image();
  img.onload = () => {
    const vb = (state.svg.getAttribute('viewBox') || '0 0 1000 600').split(/\s+/).map(Number);
    const canvas = document.createElement('canvas');
    canvas.width = Math.round((vb[2] || 1000) * scale);
    canvas.height = Math.round((vb[3] || 600) * scale);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    canvas.toBlob(b => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(b);
      a.download = 'tanglegram-circular.png';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }, 'image/png');
  };
  img.onerror = () => URL.revokeObjectURL(url);
  img.src = url;
}

function importPanelHtml(prefix, accept, placeholder) {
  return `
    <div class="mode-tabs">
      <label><input type="radio" name="${prefix}Mode" value="file" checked> ${T('fileMode')}</label>
      <label><input type="radio" name="${prefix}Mode" value="text"> ${T('textMode')}</label>
    </div>
    <div class="file-input">
      <input type="file" id="${prefix}FileInput" class="import-file" accept="${accept}">
    </div>
    <div class="text-input">
      <textarea id="${prefix}TextInput" class="import-text" placeholder="${placeholder}" disabled></textarea>
    </div>
    <div class="btn-group">
      <button class="btn" type="button" id="${prefix}LoadBtn">${T('loadBtn')}</button>
      <button class="btn" type="button" id="${prefix}ExampleBtn">${T('exampleBtn')}</button>
    </div>
  `;
}

function attachImportPanel(host, prefix, onLoad, onExample) {
  const fileInput = host.querySelector(`#${prefix}FileInput`);
  const textInput = host.querySelector(`#${prefix}TextInput`);
  const radios = host.querySelectorAll(`input[name="${prefix}Mode"]`);
  function applyMode() {
    const mode = host.querySelector(`input[name="${prefix}Mode"]:checked`).value;
    if (mode === 'file') {
      fileInput.disabled = false;
      textInput.disabled = true;
    } else {
      fileInput.disabled = true;
      textInput.disabled = false;
      fileInput.value = '';
    }
  }
  radios.forEach(r => r.addEventListener('change', applyMode));
  applyMode();

  fileInput.addEventListener('change', async e => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      const text = await readFileAsText(f);
      onLoad(text, f.name, '');
    } catch (err) {
      onLoad('', '', err.message || String(err));
    }
  });

  host.querySelector(`#${prefix}LoadBtn`).addEventListener('click', async () => {
    try {
      const mode = host.querySelector(`input[name="${prefix}Mode"]:checked`).value;
      if (mode === 'file') {
        if (!fileInput.files || !fileInput.files[0]) { onLoad('', '', T('selectFileFirst')); return; }
        const f = fileInput.files[0];
        const text = await readFileAsText(f);
        onLoad(text, f.name, '');
      } else {
        const v = textInput.value;
        if (!v || !v.trim()) { onLoad('', '', T('pasteTextFirst')); return; }
        onLoad(v, '(text)', '');
      }
    } catch (err) {
      onLoad('', '', err.message || String(err));
    }
  });

  host.querySelector(`#${prefix}ExampleBtn`).addEventListener('click', async () => {
    const btn = host.querySelector(`#${prefix}ExampleBtn`);
    const oldText = btn.textContent;
    const textRadio = host.querySelector(`input[name="${prefix}Mode"][value="text"]`);
    if (textRadio && !textRadio.checked) {
      textRadio.checked = true;
      textRadio.dispatchEvent(new Event('change'));
    }
    btn.disabled = true;
    btn.textContent = T('loading');
    try {
      const text = await Promise.resolve(onExample());
      if (text == null) throw new Error(T('exampleLoadFailed'));
      textInput.value = text;
      onLoad(text, '(example)', '');
    } catch (err) {
      onLoad('', '', err.message || String(err));
    } finally {
      btn.disabled = false;
      btn.textContent = oldText;
    }
  });
}

function showMsg(id, text, cls) {
  global.TreeCommon.showToast(text, cls);
}

function buildUI() {
  const leftHost = document.getElementById('leftImportHost');
  leftHost.innerHTML = importPanelHtml('left', '.nwk,.tre,.tree,.nex,.nexus,.xml,.txt',
    LANG === 'en' ? 'Paste Newick / NEXUS / PhyloXML text here' : '在此粘贴Newick / NEXUS / PhyloXML文本');
  attachImportPanel(leftHost, 'left',
    (text, name, err) => {
      if (err) { showMsg('leftMsg', '❌ ' + err, 'error'); return; }
      try {
        state.leftRoot = parseTreeText(text);
        clearSwapHighlight();
        recolorGroups();
        renderGroupStyle();
        renderLegend();
        drawAll();
        showMsg('leftMsg', '✅ ' + T('leftLoaded') + ': ' + name, 'success');
        if (state.leftRoot._alternativeTrees > 1) {
          showMsg('leftMsg', T('nexusMultiWarn').replace('{n}', state.leftRoot._alternativeTrees).replace('{name}', state.leftRoot._chosenTreeName || 'tree1'), 'warn');
        }
      } catch (e) {
        showMsg('leftMsg', '❌ ' + (e.message || e), 'error');
      }
    },
    () => fetchRemoteExample('BI.tre')
  );

  const rightHost = document.getElementById('rightImportHost');
  rightHost.innerHTML = importPanelHtml('right', '.nwk,.tre,.tree,.nex,.nexus,.xml,.txt',
    LANG === 'en' ? 'Paste Newick / NEXUS / PhyloXML text here' : '在此粘贴Newick / NEXUS / PhyloXML文本');
  attachImportPanel(rightHost, 'right',
    (text, name, err) => {
      if (err) { showMsg('rightMsg', '❌ ' + err, 'error'); return; }
      try {
        state.rightRoot = parseTreeText(text);
        clearSwapHighlight();
        recolorGroups();
        renderGroupStyle();
        renderLegend();
        drawAll();
        showMsg('rightMsg', '✅ ' + T('rightLoaded') + ': ' + name, 'success');
        if (state.rightRoot._alternativeTrees > 1) {
          showMsg('rightMsg', T('nexusMultiWarn').replace('{n}', state.rightRoot._alternativeTrees).replace('{name}', state.rightRoot._chosenTreeName || 'tree1'), 'warn');
        }
      } catch (e) {
        showMsg('rightMsg', '❌ ' + (e.message || e), 'error');
      }
    },
    () => fetchRemoteExample('ml.contree')
  );

  const groupsHost = document.getElementById('groupsImportHost');
  groupsHost.innerHTML = importPanelHtml('groups', '.csv,.tsv,.txt',
    LANG === 'en'
      ? 'Col1 leaf, col2 group, optional col3 #RRGGBB (or press Load example to auto-generate groups from the current tree)'
      : '第一列叶名，第二列分组名，可选第三列 #RRGGBB（或点击“加载示例”按当前树的聚类自动生成）');
  attachImportPanel(groupsHost, 'groups',
    (text, name, err) => {
      if (err) { showMsg('groupsMsg', '❌ ' + err, 'error'); return; }
      try {
        const { map, colorOverride } = parseGroupsText(text);
        state.groups = map;
        state.groupColorOverride = colorOverride || {};
        recolorGroups();
        renderGroupStyle();
        renderLegend();
        drawAll();
        showMsg('groupsMsg', '✅ ' + T('groupsLoaded') + ': ' + map.size, 'success');
      } catch (e) {
        showMsg('groupsMsg', '❌ ' + (e.message || e), 'error');
      }
    },
    () => generateGroupExample()
  );

  const groupsBtnGroup = groupsHost.querySelector('.btn-group');
  if (groupsBtnGroup) {
    const clearBtn = document.createElement('button');
    clearBtn.className = 'btn';
    clearBtn.type = 'button';
    clearBtn.id = 'groupsClearBtn';
    clearBtn.textContent = T('clearGroupsBtn');
    clearBtn.addEventListener('click', () => {
      state.groups = new Map();
      state.groupColorOverride = {};
      recolorGroups();
      renderGroupStyle();
      renderLegend();
      drawAll();
      const gf = document.getElementById('groupsFileInput');
      if (gf) gf.value = '';
      const gt = document.getElementById('groupsTextInput');
      if (gt) gt.value = '';
      showMsg('groupsMsg', '✅ ' + T('groupsCleared'), 'success');
    });
    groupsBtnGroup.appendChild(clearBtn);
  }

  renderGroupStyle();

  const bindNum = (id, key, kind) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      if (kind === 'bool') state[key] = el.checked;
      else if (kind === 'nullable') state[key] = el.value === '' ? null : Number(el.value);
      else state[key] = Number(el.value);
      drawAll();
    });
  };
  bindNum('tgIgnoreLength', 'ignoreLength', 'bool');
  bindNum('tgHideLabels', 'hideLabels', 'bool');
  bindNum('tgHighlightMismatch', 'highlightMismatch', 'bool');
  bindNum('tgDepthTolerance', 'depthTolerance', 'nullable');
  bindNum('tgLeafRowH', 'leafRowH');
  bindNum('tgTreeWidth', 'treeWidth');
  bindNum('tgGapWidth', 'gapWidth');
  bindNum('tgLabelFontSize', 'labelFontSize');
  bindNum('tgLinkWidth', 'linkWidth');
  bindNum('tgLinkOpacity', 'linkOpacity');
  bindNum('tgLinkCurve', 'linkCurve');
  bindNum('tgLinkMatchBranch', 'linkMatchBranch', 'bool');
  bindNum('tgLinkDashed', 'linkDashed', 'bool');
  bindNum('tgLabelOffset', 'labelOffset');
  bindNum('tgBranchWidth', 'branchWidth');
  bindNum('tgLabelBold', 'labelBold', 'bool');
  bindNum('tgLabelItalic', 'labelItalic', 'bool');
  bindNum('tgMergeMatched', 'centerMatchedLabels', 'bool');
  bindNum('tgShowGuides', 'showGuides', 'bool');
  const fontSel = document.getElementById('tgFontFamily');
  if (fontSel) {
    fontSel.value = state.labelFontFamily || 'Times New Roman';
    fontSel.addEventListener('change', () => {
      state.labelFontFamily = fontSel.value || 'Times New Roman';
      drawAll();
    });
  }

  const heightSel = document.getElementById('tgHeightMode');
  if (heightSel) {
    heightSel.value = state.treeHeightMode;
    heightSel.addEventListener('change', () => {
      state.treeHeightMode = heightSel.value;
      if (state.treeHeightMode === 'match' && state.leftRoot && state.rightRoot) {
        state.history.push(snapshotTrees());
        if (state.history.length > 50) state.history.shift();
        autoAlignTrees();
      }
      drawAll();
    });
  }
  const gapAutoChk = document.getElementById('tgGapAuto');
  const gapInput = document.getElementById('tgGapWidth');
  if (gapAutoChk && gapInput) {
    gapAutoChk.checked = state.gapAuto;
    gapInput.readOnly = state.gapAuto;
    gapInput.style.opacity = state.gapAuto ? '0.65' : '1';
    gapAutoChk.addEventListener('change', () => {
      state.gapAuto = gapAutoChk.checked;
      gapInput.readOnly = state.gapAuto;
      gapInput.style.opacity = state.gapAuto ? '0.65' : '1';
      drawAll();
    });
  }

  const topoChk = document.getElementById('tgTopoHighlight');
  if (topoChk) {
    topoChk.checked = state.topoHighlight;
    topoChk.addEventListener('change', () => {
      state.topoHighlight = topoChk.checked;
      drawAll();
    });
  }

  const labelAlignSel = document.getElementById('tgLabelAlignMode');
  if (labelAlignSel) {
    labelAlignSel.value = state.labelAlignMode;
    labelAlignSel.addEventListener('change', () => {
      state.labelAlignMode = labelAlignSel.value;
      drawAll();
    });
  }
  const linkAlignSel = document.getElementById('tgLinkAlignMode');
  if (linkAlignSel) {
    linkAlignSel.value = state.linkAlignMode;
    linkAlignSel.addEventListener('change', () => {
      state.linkAlignMode = linkAlignSel.value;
      drawAll();
    });
  }
  const linkPadInp = document.getElementById('tgLinkPadding');
  if (linkPadInp) {
    linkPadInp.value = state.linkPadding;
    linkPadInp.addEventListener('input', () => {
      state.linkPadding = Number(linkPadInp.value) || 0;
      drawAll();
    });
  }

  const linkModeSel = document.getElementById('tgLinkMode');
  if (linkModeSel) {
    linkModeSel.value = state.linkMode;
    linkModeSel.addEventListener('change', () => {
      state.linkMode = linkModeSel.value;
      drawAll();
    });
  }

  function firstLeafKey(node) {
    let minKey = null;
    (function rec(n) {
      const kids = (n.children || []).filter(c => !c._deleted);
      if (!kids.length) {
        const name = String(n.name || '').trim();
        if (name && (minKey === null || name < minKey)) minKey = name;
        return;
      }
      kids.forEach(rec);
    })(node);
    return minKey || '';
  }
  function groupKey(node) {
    const leaves = [];
    (function rec(n) {
      const kids = (n.children || []).filter(c => !c._deleted);
      if (!kids.length) {
        const name = String(n.name || '').trim();
        if (name) leaves.push(name);
        return;
      }
      kids.forEach(rec);
    })(node);
    leaves.sort();
    const first = leaves[0] || '';
    const g = state.groups.get(first) || '';
    return g + '\u0001' + first;
  }
  function sortOneTree(root, mode) {
    if (!root || mode === 'none') return;
    (function rec(n) {
      const active = (n.children || []).filter(c => !c._deleted);
      if (!active.length) return;
      active.forEach(rec);
      active.sort((a, b) => {
        let ka, kb;
        if (mode === 'group') { ka = groupKey(a); kb = groupKey(b); }
        else { ka = firstLeafKey(a); kb = firstLeafKey(b); }
        return mode === 'labelDesc' ? kb.localeCompare(ka) : ka.localeCompare(kb);
      });
      const deleted = (n.children || []).filter(c => c._deleted);
      n.children = active.concat(deleted);
    })(root);
  }
  const sortSel = document.getElementById('tgSortMode');
  if (sortSel) {
    sortSel.addEventListener('change', () => {
      const mode = sortSel.value;
      sortOneTree(state.leftRoot, mode);
      sortOneTree(state.rightRoot, mode);
      drawAll();
    });
  }

  const incMeta = document.getElementById('tgIncludeMeta');
  if (incMeta) incMeta.addEventListener('change', () => {
    state.includeMeta = incMeta.checked;
  });
  const topoHlChk = document.getElementById('tgExportTopoHl');
  if (topoHlChk) {
    topoHlChk.checked = state.exportTopoHighlight;
    topoHlChk.addEventListener('change', () => {
      state.exportTopoHighlight = topoHlChk.checked;
    });
  }

  document.querySelectorAll('[data-export]').forEach(btn => {
    btn.addEventListener('click', () => {
      const kind = btn.dataset.export;
      if (kind === 'left') {
        if (!state.leftRoot) { showMsg('tgMsg', T('needLeftTree'), 'error'); return; }
        download('inner-tree.nwk', exportNewick(state.leftRoot, state.includeMeta));
        showMsg('tgMsg', '✅ ' + T('leftExported') + (state.includeMeta ? T('withMeta') : ''), 'success');
      } else if (kind === 'right') {
        if (!state.rightRoot) { showMsg('tgMsg', T('needRightTree'), 'error'); return; }
        download('outer-tree.nwk', exportNewick(state.rightRoot, state.includeMeta));
        showMsg('tgMsg', '✅ ' + T('rightExported') + (state.includeMeta ? T('withMeta') : ''), 'success');
      } else if (kind === 'svg') {
        if (!state.leftRoot && !state.rightRoot) { showMsg('tgMsg', T('needTrees'), 'error'); return; }
        downloadSvg();
        showMsg('tgMsg', '✅ ' + T('svgExported'), 'success');
      } else if (kind === 'png') {
        if (!state.leftRoot && !state.rightRoot) { showMsg('tgMsg', T('needTrees'), 'error'); return; }
        downloadPng(2);
        showMsg('tgMsg', '✅ ' + T('pngExported'), 'success');
      }
    });
  });

  bindClick(state.svg);
  bindActionPanel();
}

function init() {
  const svg = document.getElementById('tgSvg');
  if (!svg) return;
  state.svg = svg;
  ensureSwapPanel();
  buildUI();
  renderLegend();
  drawAll();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();

global.Tanglegram = { state, drawAll, renderSwapList, showSwapForBranch, clearSwapHighlight, parseTreeText };
global.CircularTanglegram = global.Tanglegram;
})(window);