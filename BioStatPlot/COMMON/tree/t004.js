(function (global) {
'use strict';
const C = global.TreeCore;
const P = global.TreeParser;

const LANG = (document.documentElement.lang || 'zh-CN').toLowerCase().startsWith('en') ? 'en' : 'zh';
const I18N = {
  zh: {
    readFileFailed: '读取文件失败',
    emptyContent: '内容为空',
    unsupportedXML: '不支持的XML',
    parseFailed: '解析失败',
    selectFileFirst: '请先选择文件',
    pasteTextFirst: '请先粘贴文本',
    exampleLoadFailed: '示例加载失败',
    loading: '加载中...',
    fileMode: '上传文件',
    textMode: '粘贴文本',
    loadBtn: '导入数据',
    exampleBtn: '加载示例',
    treeALoaded: '树A已加载',
    treeBLoaded: '树B已加载',
    nexusMultiWarn: '该NEXUS含{n}棵树，仅加载第一棵"{name}"',
    lengthFrom: '枝长来源',
    treeA: '树A',
    treeB: '树B',
    suffixMode: '属性名后缀',
    suffixAll: '全部添加',
    suffixConflict: '仅冲突添加',
    suffixNone: '不添加',
    suffixALabel: '树A后缀',
    suffixBLabel: '树B后缀',
    suffixHint: '合并元数据时给属性名加后缀，"仅冲突添加"只在两棵树都有同名属性时区分。两棵树的枝长会作为branchLength字段一并保留在表格中。',
    checkMergeBtn: '检查一致性并合并',
    needBoth: '请先导入两棵树',
    consistent: '两棵树叶名与拓扑完全一致，已合并',
    inconsistentLeaves: '叶名集合不一致，无法合并',
    inconsistentTopo: '拓扑结构不一致，无法合并',
    exportTree: '导出合并树',
    copyTree: '复制合并树',
    exportSvg: '导出SVG',
    includeMeta: '导出包含元数据',
    treeExported: '合并树已导出',
    treeCopied: '合并树已复制到剪贴板',
    copyFailed: '复制失败',
    svgExported: 'SVG已导出',
    loadFailed: '加载失败',
    duplicateLeaves: '检测到重复叶名，拓扑判断可能不准确',
    leafNode: '叶节点',
    internalNode: '内部节点',
    metaItems: '项元数据',
    noMeta: '无元数据',
    closePanel: '关闭',
    nameLabel: '名称',
    lengthLabel: '枝长',
    fieldHead: '字段',
    valueHead: '值',
    guideTitle: '如何在进化树可视化中叠加显示多个support',
    guideBody: '合并完成后导出带元数据的树文件，再到"进化树可视化"工具导入该文件。在"节点标签显示（可叠加多个）"里连续添加标签，列选择带后缀的support字段（如support_1、support_2），即可在同一棵树上叠加显示两棵树的support。小数位数留空可保持数值原值，后缀可在上方自定义。'
  },
  en: {
    readFileFailed: 'Failed to read file',
    emptyContent: 'Empty content',
    unsupportedXML: 'Unsupported XML',
    parseFailed: 'Parse failed',
    selectFileFirst: 'Please select a file first',
    pasteTextFirst: 'Please paste text first',
    exampleLoadFailed: 'Failed to load example',
    loading: 'Loading...',
    fileMode: 'Upload file',
    textMode: 'Paste text',
    loadBtn: 'Load data',
    exampleBtn: 'Load example',
    treeALoaded: 'Tree A loaded',
    treeBLoaded: 'Tree B loaded',
    nexusMultiWarn: 'This NEXUS contains {n} trees; only the first "{name}" was loaded',
    lengthFrom: 'Branch length source',
    treeA: 'Tree A',
    treeB: 'Tree B',
    suffixMode: 'Field name suffix',
    suffixAll: 'Add to all',
    suffixConflict: 'Add on conflict only',
    suffixNone: 'Do not add',
    suffixALabel: 'Tree A suffix',
    suffixBLabel: 'Tree B suffix',
    suffixHint: 'Add a suffix to metadata field names when merging. "Add on conflict only" adds suffixes only when both trees share the same field. Branch lengths from both trees are kept as branchLength fields.',
    checkMergeBtn: 'Check consistency and merge',
    needBoth: 'Please load both trees first',
    consistent: 'The two trees match in leaf names and topology; merged',
    inconsistentLeaves: 'Leaf name sets differ; cannot merge',
    inconsistentTopo: 'Topologies differ; cannot merge',
    exportTree: 'Export merged tree',
    copyTree: 'Copy merged tree',
    exportSvg: 'Export SVG',
    includeMeta: 'Include metadata in export',
    treeExported: 'Merged tree exported',
    treeCopied: 'Merged tree copied to clipboard',
    copyFailed: 'Copy failed',
    svgExported: 'SVG exported',
    loadFailed: 'Load failed',
    duplicateLeaves: 'Duplicate leaf names detected; topology check may be inaccurate',
    leafNode: 'Leaf',
    internalNode: 'Internal node',
    metaItems: 'metadata fields',
    noMeta: 'No metadata',
    closePanel: 'Close',
    nameLabel: 'Name',
    lengthLabel: 'Branch length',
    fieldHead: 'Field',
    valueHead: 'Value',
    guideTitle: 'How to overlay multiple support values in tree visualization',
    guideBody: 'After merging, export the tree file with metadata, then import it in the Phylogenetic Tree Visualization tool. Under "Node labels (stackable)", add several labels and pick the suffixed support fields (e.g. support_1, support_2) to overlay both trees\' support values on one tree. Leave decimals empty to keep original values; suffixes can be customized above.'
  }
};
function txt(key, vars) {
  let s = (I18N[LANG] && I18N[LANG][key]) || I18N.zh[key] || key;
  if (vars) Object.keys(vars).forEach(k => { s = s.split('{' + k + '}').join(String(vars[k])); });
  return s;
}

const state = {
  treeA: null, treeB: null, merged: null,
  lengthFrom: 'A', suffixMode: 'all', suffix1: '_1', suffix2: '_2',
  consistent: false, metaCount: 0
};

function showToast(msg, type) { if (global.TreeCommon && global.TreeCommon.showToast) global.TreeCommon.showToast(msg, type); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); }

function readFileAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error(txt('readFileFailed')));
    reader.readAsText(file, 'utf-8');
  });
}

function parseTreeText(text) {
  const fmt = (P.detectTreeFormat && P.detectTreeFormat(text)) || 'newick';
  if (fmt === 'empty') throw new Error(txt('emptyContent'));
  if (fmt === 'xml') throw new Error(txt('unsupportedXML'));
  const tree = (P.parseTree && P.parseTree(text)) || P.parseNewick(text);
  if (!tree) throw new Error(txt('parseFailed'));
  P.assign(tree, null);
  normalizeSupport(tree);
  return tree;
}

function normalizeSupport(root) {
  (function rec(n) {
    if (!Array.isArray(n.meta)) n.meta = [];
    const sup = (n.support != null && String(n.support).trim() !== '') ? String(n.support).trim() : '';
    const existing = n.meta.find(m => m && String(m.field) === 'support');
    if (sup && !existing) n.meta.push({ field: 'support', value: sup });
    if (existing && (existing.value == null || String(existing.value).trim() === '') && sup) existing.value = sup;
    activeKids(n).forEach(rec);
  })(root);
}

function activeKids(n) { return (n.children || []).filter(c => !c.deleted); }

function leafNames(root) {
  const out = [];
  (function rec(n) {
    const kids = activeKids(n);
    if (!kids.length) {
      const name = String(n.name || '').trim();
      if (name) out.push(name);
      return;
    }
    kids.forEach(rec);
  })(root);
  return out.sort();
}

function nodeKey(node) {
  const kids = activeKids(node);
  if (!kids.length) return 'L:' + String(node.name || '').trim();
  return 'S:' + leafNames(node).join('\u0001');
}

function collectNodeMap(root) {
  const map = new Map();
  (function rec(n) {
    const key = nodeKey(n);
    if (!map.has(key)) map.set(key, n);
    activeKids(n).forEach(rec);
  })(root);
  return map;
}

function internalKeySet(root) {
  const set = new Set();
  (function rec(n) {
    const kids = activeKids(n);
    if (!kids.length) return;
    set.add(nodeKey(n));
    kids.forEach(rec);
  })(root);
  return set;
}

function hasDuplicateLeaves(root) {
  const names = leafNames(root);
  return new Set(names).size !== names.length;
}

function checkConsistency(a, b) {
  const la = leafNames(a), lb = leafNames(b);
  if (la.join('\u0001') !== lb.join('\u0001')) return { ok: false, reason: 'leaves' };
  const sa = internalKeySet(a), sb = internalKeySet(b);
  if (sa.size !== sb.size) return { ok: false, reason: 'topo' };
  for (const k of sa) if (!sb.has(k)) return { ok: false, reason: 'topo' };
  return { ok: true };
}

function sameValue(a, b) {
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((v, i) => v === b[i]);
  return a === b;
}

function mergeMeta(ma, mb, opts) {
  const out = [];
  const fa = new Map((ma || []).filter(m => m && m.field != null).map(m => [String(m.field), m.value]));
  const fb = new Map((mb || []).filter(m => m && m.field != null).map(m => [String(m.field), m.value]));
  const fields = [...new Set([...fa.keys(), ...fb.keys()])];
  fields.forEach(f => {
    const hasA = fa.has(f), hasB = fb.has(f);
    if (opts.suffixMode === 'all') {
      if (hasA) out.push({ field: f + opts.suffix1, value: fa.get(f) });
      if (hasB) out.push({ field: f + opts.suffix2, value: fb.get(f) });
    } else if (opts.suffixMode === 'conflict') {
      if (hasA && hasB) {
        out.push({ field: f + opts.suffix1, value: fa.get(f) });
        out.push({ field: f + opts.suffix2, value: fb.get(f) });
      } else if (hasA) out.push({ field: f, value: fa.get(f) });
      else if (hasB) out.push({ field: f, value: fb.get(f) });
    } else {
      if (hasA && hasB) {
        const va = fa.get(f), vb = fb.get(f);
        out.push({ field: f, value: sameValue(va, vb) ? va : [va, vb] });
      } else if (hasA) out.push({ field: f, value: fa.get(f) });
      else if (hasB) out.push({ field: f, value: fb.get(f) });
    }
  });
  return out;
}

function withBranchLength(meta, node) {
  const arr = Array.isArray(meta) ? meta.slice() : [];
  if (node && node.length != null && node.length !== '') {
    arr.push({ field: 'branchLength', value: node.length });
  }
  return arr;
}

function cloneStruct(n) {
  return {
    name: n.name, length: n.length, support: n.support,
    collapsed: false, deleted: false, color: null, label: null, highlight: false,
    meta: [], _hasExplicitLength: n._hasExplicitLength,
    children: activeKids(n).map(cloneStruct), parent: null
  };
}

function restoreParents(root) {
  activeKids(root).forEach(c => { c.parent = root; restoreParents(c); });
}

function countMeta(root) {
  let n = 0;
  (function rec(x) { n += activeMetaCount(x); activeKids(x).forEach(rec); })(root);
  return n;
}
function activeMetaCount(n) { return Array.isArray(n.meta) ? n.meta.length : 0; }

function mergeTrees(a, b, opts) {
  const mapB = collectNodeMap(b);
  const merged = cloneStruct(a);
  restoreParents(merged);
  (function apply(nodeM, nodeA) {
    const nodeB = mapB.get(nodeKey(nodeA)) || null;
    const src = opts.lengthFrom === 'B' ? nodeB : nodeA;
    nodeM.length = src ? src.length : nodeA.length;
    nodeM.support = '';
    nodeM._hasExplicitLength = src ? src._hasExplicitLength : nodeA._hasExplicitLength;
    nodeM.meta = mergeMeta(
      withBranchLength(nodeA.meta, nodeA),
      nodeB ? withBranchLength(nodeB.meta, nodeB) : [],
      opts
    );
    const kidsA = activeKids(nodeA), kidsM = activeKids(nodeM);
    for (let i = 0; i < kidsA.length; i++) apply(kidsM[i], kidsA[i]);
  })(merged, a);
  return merged;
}

function nhxEscape(v) {
  const s = String(v == null ? '' : v);
  if (/[;:,\[\]()"\s]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}
function newickName(s) {
  const raw = String(s || '');
  if (!raw) return '';
  return /[\s(),:;\[\]']/.test(raw) ? "'" + raw.replace(/'/g, "''") + "'" : raw;
}
function toNewick(root, includeMeta) {
  function r(n) {
    const kids = activeKids(n);
    const name = newickName(n.name);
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
      if (parts.length) metaStr = '[&&NHX:' + parts.join(',') + ']';
    }
    const len = (n.length != null && n.parent) ? ':' + Number(n.length) : '';
    if (kids.length) return '(' + kids.map(r).join(',') + ')' + name + metaStr + len;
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

function legacyCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
  document.body.removeChild(ta);
  return ok;
}

function copyText(text) {
  const done = () => showToast(txt('treeCopied'), 'success');
  const fail = () => showToast(txt('copyFailed'), 'error');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, () => legacyCopy(text) ? done() : fail());
    return;
  }
  legacyCopy(text) ? done() : fail();
}

function ensureSvg() {
  const preview = document.getElementById('mergedPreview');
  if (!preview) return null;
  let svg = document.getElementById('mergedSvg');
  if (!svg) {
    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.id = 'mergedSvg';
    svg.setAttribute('preserveAspectRatio', 'xMidYMin meet');
    svg.style.width = '100%';
    svg.style.display = 'block';
    preview.insertBefore(svg, preview.firstChild);
    const ph = preview.querySelector('.placeholder');
    if (ph) ph.remove();
  }
  C.setSvg(svg);
  return svg;
}

function metaRowsFor(node) {
  const rows = [];
  rows.push({ k: txt('nameLabel'), v: (node.name != null && String(node.name) !== '') ? String(node.name) : (node.id || '') });
  rows.push({ k: txt('lengthLabel'), v: (node.length != null && node.length !== '') ? String(node.length) : '' });
  const meta = Array.isArray(node.meta) ? node.meta : [];
  meta.forEach(m => {
    if (!m || m.field == null) return;
    const v = Array.isArray(m.value) ? m.value.map(x => String(x)).join(', ') : m.value;
    rows.push({ k: String(m.field), v: (v == null ? '' : String(v)) });
  });
  return rows;
}

function hideMetaPanel(panel) {
  panel = panel || document.getElementById('metaInfoPanel');
  if (panel) panel.style.display = 'none';
}

function showMetaPanel(node, clientX, clientY) {
  let panel = document.getElementById('metaInfoPanel');
  if (!panel) {
    panel = document.createElement('div');
    panel.id = 'metaInfoPanel';
    panel.className = 'node-meta-panel';
    document.body.appendChild(panel);
    panel.addEventListener('click', e => e.stopPropagation());
  }
  const rows = metaRowsFor(node);
  const label = (node.name != null && String(node.name) !== '') ? String(node.name) : (node.id || '');
  const kids = (node.children || []).filter(c => !c.deleted);
  const kind = kids.length ? txt('internalNode') : txt('leafNode');
  const sep = LANG === 'zh' ? '' : ' · ';
  const numSep = LANG === 'zh' ? '' : ' ';
  const title = esc(label) + sep + kind + sep + rows.length + numSep + txt('metaItems');
  const head = `<thead><tr><th>${txt('fieldHead')}</th><th>${txt('valueHead')}</th></tr></thead>`;
  const body = rows.length
    ? '<tbody>' + rows.map(r => `<tr><td>${esc(r.k || '-')}</td><td>${esc(r.v || '-')}</td></tr>`).join('') + '</tbody>'
    : `<tbody><tr><td colspan="2" style="text-align:center;">${txt('noMeta')}</td></tr></tbody>`;
  panel.innerHTML =
    `<div class="nmp-title">${title}</div>` +
    `<div class="table-wrap nmp-table"><table>${head}${body}</table></div>` +
    `<button type="button" class="nmp-close">${txt('closePanel')}</button>`;
  panel.querySelector('.nmp-close')?.addEventListener('click', () => hideMetaPanel(panel));
  panel.style.display = 'block';
  const w = panel.offsetWidth || 320;
  const h = panel.offsetHeight || 320;
  panel.style.left = Math.max(8, Math.min(clientX + 12, window.innerWidth - w - 8)) + 'px';
  panel.style.top = Math.max(8, Math.min(clientY + 12, window.innerHeight - h - 8)) + 'px';
}

function bindNodeClick(svg) {
  if (svg.dataset.metaBound === '1') return;
  svg.dataset.metaBound = '1';
  svg.addEventListener('click', e => {
    hideMetaPanel();
    const el = e.target.closest('[data-id]');
    if (!el || !C.getRoot()) return;
    const id = el.getAttribute('data-id');
    const node = global.TreeTraverse && global.TreeTraverse.nodeById(id);
    if (!node) return;
    e.stopPropagation();
    showMetaPanel(node, e.clientX, e.clientY);
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('.node-meta-panel')) hideMetaPanel();
  });
}

function renderPreview() {
  if (!state.merged || !global.TreeRenderer) return;
  const svg = ensureSvg();
  if (!svg) return;
  bindNodeClick(svg);
  P.assign(state.merged, null);
  C.setRoot(state.merged);
  C.state.mode = 'rectangular';
  C.state.lineShape = 'straight';
  C.state.ignoreLength = false;
  C.state.showLength = false;
  C.state.labels = true;
  C.state.fontFamily = 'Times New Roman';
  C.state.fontSize = 16;
  global.TreeRenderer.draw();
  const vb = C.getViewBox();
  const w = Math.max(360, (document.getElementById('mergedPreview')?.clientWidth || 900) - 20);
  svg.style.height = Math.min(1000, Math.max(360, Math.round(w * vb.h / Math.max(1, vb.w)))) + 'px';
}

function doMerge() {
  if (!state.treeA || !state.treeB) { showToast(txt('needBoth'), 'warn'); return; }
  const check = checkConsistency(state.treeA, state.treeB);
  if (!check.ok) {
    state.consistent = false;
    state.merged = null;
    showToast(check.reason === 'leaves' ? txt('inconsistentLeaves') : txt('inconsistentTopo'), 'error');
    return;
  }
  const opts = { lengthFrom: state.lengthFrom, suffixMode: state.suffixMode, suffix1: state.suffix1, suffix2: state.suffix2 };
  state.merged = mergeTrees(state.treeA, state.treeB, opts);
  state.consistent = true;
  state.metaCount = countMeta(state.merged);
  showToast(txt('consistent'), 'success');
  if (hasDuplicateLeaves(state.merged)) showToast(txt('duplicateLeaves'), 'warn');
  renderPreview();
  document.querySelectorAll('[data-export]').forEach(b => { b.disabled = false; });
}

function importPanelHtml(prefix, placeholder) {
  return `
    <div class="mode-tabs">
      <label><input type="radio" name="${prefix}Mode" value="file" checked> ${txt('fileMode')}</label>
      <label><input type="radio" name="${prefix}Mode" value="text"> ${txt('textMode')}</label>
    </div>
    <div class="file-input">
      <input type="file" id="${prefix}FileInput" class="import-file" accept=".tre,.nwk,.newick,.nex,.nexus,.xml,.phyloxml,.txt">
    </div>
    <div class="text-input">
      <textarea id="${prefix}TextInput" class="import-text" placeholder="${placeholder}" disabled></textarea>
    </div>
    <div class="btn-group">
      <button class="btn" type="button" id="${prefix}LoadBtn">${txt('loadBtn')}</button>
      <button class="btn" type="button" id="${prefix}ExampleBtn">${txt('exampleBtn')}</button>
    </div>
  `;
}

function exampleText(which) {
  if (which === 'A') {
    return '(((Alectoris_chukar_NC_020585:0.0030117607,Alectoris_magna_s1:0.0029044468)100:0.1466717308,((Pternistis_ahantensis_MW574385:0.0359175875,Pternistis_bicalcaratus_MW574386:0.0449281142)97:0.0093246739,Pternistis_swainsonii_MW574387:0.0372925638)100:0.0809533245)93:0.0080860281,((Tetraogallus_altaicus_MW574391:0.0113922518,Tetraogallus_himalayensis_NC_027279:0.0099173172)100:0.0362478940,Tetraogallus_tibetanus_NC_023939:0.0360465960)100:0.0801450354)80:0.0046376890,((((Coturnix_coturnix_MW574359:0.0144991728,Coturnix_japonica_NC_003408:0.0147419369)100:0.0452989695,Coturnix_sinensis_MW574360:0.0150000000)99:0.0300000000)95:0.0200000000)90:0.0060000000;';
  }
  return '(((Alectoris_chukar_NC_020585:0.0051199932,Alectoris_magna_s1:0.0017426681)99:0.3373449808,((Pternistis_ahantensis_MW574385:0.0395093463,Pternistis_bicalcaratus_MW574386:0.0853634170)95:0.0074597391,Pternistis_swainsonii_MW574387:0.0969606659)99:0.1133346543)90:0.0040430140,((Tetraogallus_altaicus_MW574391:0.0239237288,Tetraogallus_himalayensis_NC_027279:0.0128925124)99:0.0326231046,Tetraogallus_tibetanus_NC_023939:0.0648838728)99:0.1923480850)88:0.0032463823,((((Coturnix_coturnix_MW574359:0.0231986765,Coturnix_japonica_NC_003408:0.0324322612)99:0.0385041241,Coturnix_sinensis_MW574360:0.0172500000)99:0.0840000000)95:0.0290000000)90:0.0057000000;';
}

function attachImportPanel(host, prefix, which, onLoad) {
  const fileInput = host.querySelector('#' + prefix + 'FileInput');
  const textInput = host.querySelector('#' + prefix + 'TextInput');
  const radios = host.querySelectorAll('input[name="' + prefix + 'Mode"]');
  function applyMode() {
    const mode = host.querySelector('input[name="' + prefix + 'Mode"]:checked').value;
    fileInput.disabled = mode !== 'file';
    textInput.disabled = mode !== 'text';
    if (mode === 'text') fileInput.value = '';
  }
  radios.forEach(r => r.addEventListener('change', applyMode));
  applyMode();
  fileInput.addEventListener('change', async e => {
    const f = e.target.files[0];
    if (!f) return;
    try { onLoad(await readFileAsText(f), f.name, ''); }
    catch (err) { onLoad('', '', err.message || String(err)); }
  });
  host.querySelector('#' + prefix + 'LoadBtn').addEventListener('click', async () => {
    try {
      const mode = host.querySelector('input[name="' + prefix + 'Mode"]:checked').value;
      if (mode === 'file') {
        if (!fileInput.files || !fileInput.files[0]) { onLoad('', '', txt('selectFileFirst')); return; }
        const f = fileInput.files[0];
        onLoad(await readFileAsText(f), f.name, '');
      } else {
        const v = textInput.value;
        if (!v || !v.trim()) { onLoad('', '', txt('pasteTextFirst')); return; }
        onLoad(v, '(text)', '');
      }
    } catch (err) { onLoad('', '', err.message || String(err)); }
  });
  host.querySelector('#' + prefix + 'ExampleBtn').addEventListener('click', () => {
    const text = exampleText(which);
    textInput.value = text;
    const textRadio = host.querySelector('input[name="' + prefix + 'Mode"][value="text"]');
    if (textRadio && !textRadio.checked) { textRadio.checked = true; textRadio.dispatchEvent(new Event('change')); }
    onLoad(text, '(example)', '');
  });
}

function handleLoad(which, text, name, err) {
  if (err) { showToast(txt('loadFailed') + '：' + err, 'error'); return; }
  try {
    const tree = parseTreeText(text);
    if (which === 'A') {
      state.treeA = tree;
      showToast(txt('treeALoaded'), 'success');
    } else {
      state.treeB = tree;
      showToast(txt('treeBLoaded'), 'success');
    }
    if (tree._alternativeTrees > 1) {
      showToast(txt('nexusMultiWarn', { n: tree._alternativeTrees, name: tree._chosenTreeName || 'tree1' }), 'warn');
    }
    if (hasDuplicateLeaves(tree)) showToast(txt('duplicateLeaves'), 'warn');
    state.merged = null;
    state.consistent = false;
    document.querySelectorAll('[data-export]').forEach(b => { b.disabled = true; });
  } catch (e) {
    showToast(txt('loadFailed') + '：' + (e.message || String(e)), 'error');
  }
}

function buildUI() {
  const aHost = document.getElementById('treeAImportHost');
  const bHost = document.getElementById('treeBImportHost');
  if (aHost) { aHost.innerHTML = importPanelHtml('a', '((Species_A:0.01,Species_B:0.02)95:0.1,Species_C:0.2);'); attachImportPanel(aHost, 'a', 'A', (t, n, e) => handleLoad('A', t, n, e)); }
  if (bHost) { bHost.innerHTML = importPanelHtml('b', '((Species_A:0.01,Species_B:0.02)90:0.1,Species_C:0.2);'); attachImportPanel(bHost, 'b', 'B', (t, n, e) => handleLoad('B', t, n, e)); }

  document.getElementById('lengthFrom')?.addEventListener('change', e => { state.lengthFrom = e.target.value; });
  document.getElementById('suffixMode')?.addEventListener('change', e => { state.suffixMode = e.target.value; });
  document.getElementById('suffix1')?.addEventListener('input', e => { state.suffix1 = e.target.value; });
  document.getElementById('suffix2')?.addEventListener('input', e => { state.suffix2 = e.target.value; });
  document.getElementById('mergeBtn')?.addEventListener('click', doMerge);

  document.querySelectorAll('[data-export]').forEach(btn => {
    btn.disabled = true;
    btn.addEventListener('click', () => {
      if (!state.merged) return;
      const kind = btn.getAttribute('data-export');
      if (kind === 'tree') {
        const inc = document.getElementById('includeMeta')?.checked !== false;
        const name = 'merged_tree' + (inc ? '_with_meta' : '') + '.nwk';
        download(name, toNewick(state.merged, inc), 'text/plain;charset=utf-8');
        showToast(txt('treeExported'), 'success');
      } else if (kind === 'copy') {
        const inc = document.getElementById('includeMeta')?.checked !== false;
        copyText(toNewick(state.merged, inc));
      } else if (kind === 'svg') {
        const svg = document.getElementById('mergedSvg');
        if (!svg) return;
        const clone = svg.cloneNode(true);
        clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        const vb = C.getViewBox();
        clone.setAttribute('viewBox', `${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
        const str = new XMLSerializer().serializeToString(clone);
        download('merged_tree.svg', '<?xml version="1.0" encoding="UTF-8"?>\n' + str, 'image/svg+xml;charset=utf-8');
        showToast(txt('svgExported'), 'success');
      }
    });
  });
}

function init() { buildUI(); }

global.T004 = {
  state, init, txt, parseTreeText, leafNames, nodeKey, checkConsistency,
  mergeTrees, mergeMeta, toNewick, countMeta, hasDuplicateLeaves
};
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})(window);
