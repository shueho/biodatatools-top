(function (global) {
'use strict';
const C = global.TreeCore;
const I = global.TreeI18N;
const S = global.TreeUI;
const W = global.TreeCommonWidgets;

function esc(s) { return S.escapeHtml(s); }
function escA(s) { return S.escapeAttr(s); }
function subTitle(t) { return `<div class="sub-section-title">${t}</div>`; }
function styleBoxTitle(key) { return `<div class="style-box-title">${I.t(key)}</div>`; }
const MSA_FONT_OPTIONS = ['Consolas', 'Courier New', 'Arial', 'Helvetica', 'Verdana', 'Tahoma', 'Times New Roman', 'Monaco', 'DejaVu Sans Mono'];
function msaFontOptions(sel) {
  return MSA_FONT_OPTIONS.map(f => `<option value="${escA(f)}" ${f === sel ? 'selected' : ''}>${esc(f)}</option>`).join('');
}
// 轨道名位置的两个选项：矩形是“上方/下方”（条带的上/下），
// 环形是“左边缘/右边缘”两条边缘——与轴线所在的边缘互相独立，
// 名字在左边缘时朝顺时针方向让开，在右边缘时朝逆时针方向让开。
function nameSideCircular() {
  const m = C.state && C.state.mode;
  return m === 'circular' || m === 'unrooted';
}
function nameSideOptions() {
  return nameSideCircular()
    ? [{ v: 'left', k: 'trackNameSideLeftEdge' }, { v: 'right', k: 'trackNameSideRightEdge' }]
    : [{ v: 'top', k: 'trackNameSideTop' }, { v: 'bottom', k: 'trackNameSideBottom' }];
}
function nameSideProp() {
  return nameSideCircular() ? 'nameSideRing' : 'nameSide';
}
// 轨道长度输入框显示的值：没填过就显示该类型在当前布局下的实际默认值，
// 避免输入框空着或显示与画面上不一致的数字（环形结构域默认就比矩形薄很多）。
function widthVal(t) {
  const T = global.TreeTracks;
  if (T && T.trackWidthForInput) return T.trackWidthForInput(t, nameSideCircular());
  return Number(t && t.width) || 0;
}
// “只连接这些基因”输入框的默认内容：导入数据里出现的结构域名，
// 全部列出等价于“全部连接”，但用户能直接看到有哪些名字可删。
function featureLinkGeneText(t) {
  const raw = t && t.featureLinkGenes != null ? String(t.featureLinkGenes).trim() : '';
  if (raw) return raw;
  const T = global.TreeTracks;
  try {
    const list = (T && T.featureNamesOf) ? T.featureNamesOf(t) : [];
    return (list || []).join(',');
  } catch (e) { return ''; }
}
// ===== 自定义轨道面板：自动值具体化 + 分块整理（仅作用轨道面板） =====
// 从当前轨道数据取数值，把输入框的 auto 占位显示成具体默认值；
// 只影响显示，不修改 t 上的属性，内部自动计算逻辑保持不变。
function panelNumericValues(t) {
  const d = t && t.data;
  const out = [];
  const push = v => { const n = Number(v); if (Number.isFinite(n)) out.push(n); };
  if (Array.isArray(d)) { d.forEach(push); return out; }
  if (d && typeof d === 'object') {
    Object.keys(d).forEach(k => {
      const v = d[k];
      if (v && typeof v === 'object') {
        push(v.len);
        String(v.raw || '').split('|').forEach(seg => {
          const mm = seg.match(/=\s*(-?\d+(?:\.\d+)?)\s*-\s*(-?\d+(?:\.\d+)?)/);
          if (mm) { push(mm[1]); push(mm[2]); }
        });
      } else if (typeof v === 'string') v.split(',').forEach(push);
      else push(v);
    });
  }
  return out;
}
function autoDisplay(t, prop) {
  const raw = t && t[prop];
  const isAutoZero = prop === 'featureArrowSize' && Number(raw) <= 0;
  if (!isAutoZero && raw != null && raw !== '' && Number.isFinite(Number(raw))) return raw;
  const nums = panelNumericValues(t);
  const mn = nums.length ? Math.min.apply(null, nums) : 0;
  const mx = nums.length ? Math.max.apply(null, nums) : 1;
  const span = mx > mn ? mx - mn : 1;
  let v = null;
  switch (prop) {
    case 'curveInset': v = nameSideCircular() ? 0.65 : 1; break;
    case 'featureMin': v = 0; break;
    case 'featureMax': v = mn + span; break;
    case 'featureTickInterval': v = span / 2; break;
    case 'featureArrowSize': v = 10; break;
    case 'axisMin': v = Math.min(0, mn); break;
    case 'axisMax': v = mn + span; break;
    case 'axisInterval': v = span / 4; break;
    case 'gradientMin': v = mn; break;
    case 'gradientMax': v = mn + span; break;
    case 'bubbleMin': v = mn; break;
    case 'bubbleMax': v = mn + span; break;
    case 'legendTickInterval': v = span / 4; break;
    default: v = null;
  }
  if (v == null || !Number.isFinite(Number(v))) return '';
  return Number(Number(v).toFixed(4));
}
// 把原生轨道面板内容按统一模块重排；只移动已有节点，不重建控件，
// 因此所有 data-tprop / data-* 业务钩子与已绑定的函数都保持原样。
function organizeTrackPanels(box) {
  const ORDERS = ['基础设置', '数据导入', '色板与渐变', '轨道特有参数', '数值与坐标', '图例'];
  const BASIC = new Set(['name', 'offset', 'width']);
  const LEGEND_P = new Set(['legendTitle','showLegend','legendMode','legendOrientation','legendTickInterval','legendTickCount','legendTickDecimals','legendBarLength','legendBarWidth','bubbleLegendTicks']);
  const MSA_PALETTE_P = new Set(['msaColorMode','msaScheme','msaCustomGroups','msaColorTarget']);
  const MSA_REF_P = new Set(['msaRefMode','msaRefName','msaRefText','msaRefIgnoreGaps','msaRefThreshold']);
  const MSA_REF_A = new Set(['data-msa-ref-view']);
  const DATA_P = new Set(['column','featureInputMode','featureLengthColumn','featureColumn','geneInputMode','msaInputMode','msaColumn','msaSeqType','connectSourceColumn','connectTargetColumn','connectColorColumn']);
  const PALETTE_P = new Set(['gradientMin','gradientMax','gradientReverse']);
  const NUM_P = new Set(['featureMin','featureMax','featureTickInterval','axisMin','axisMax','axisInterval','barAxisValue','showAxisNumbers','percentMode','heatNormalize','heatNormStd','heatNormDirection']);
  const PALETTE_A = new Set(['data-palette-continuous','data-track-palette-host','data-cw-palette','data-bar-palette-host','data-msa-palette-host','data-customgrad','data-tmode','data-tgrad','data-tcustom']);
  const DATA_A = new Set(['data-feature-apply','data-feature-file','data-feature-random','data-feature-table-textarea','data-feature-table-wrap','data-feature-upload','data-feature-hint','data-gene-apply','data-gene-upload','data-gene-sample','data-gene-autoassign','data-gene-file','data-gene-textarea','data-connect-apply','data-connect-upload','data-connect-genrandom','data-connect-textarea','data-tcol','data-cname','data-gene-assign','data-gt-add','data-gt-del','data-msa-apply','data-msa-upload','data-msa-sample','data-msa-file','data-msa-textarea','data-msa-reset-colors']);
  const LEGEND_A = new Set(['data-lgfield','data-add-legend-item','data-del-legend-item','data-lgtid','data-lgidx','data-legend-text-host','data-legend-title-host']);
  const NUM_A = new Set(['data-add-refline','data-rlprop','data-rlidx','data-del-refline']);
  const HEAD = ['sub-section-title', 'style-box-title'];
  const hasHead = el => !!(el.classList && HEAD.some(c => el.classList.contains(c)));
  const hit = (set, arr) => arr.some(x => set.has(x));
  function propsOf(el) {
    const out = [];
    if (el.dataset && el.dataset.tprop) out.push(el.dataset.tprop);
    Array.prototype.forEach.call(el.querySelectorAll('[data-tprop]'), x => out.push(x.dataset.tprop));
    return out;
  }
  function attrsOf(el) {
    const out = new Set();
    const all = [el].concat(Array.prototype.slice.call(el.querySelectorAll('*')));
    all.forEach(x => Array.prototype.forEach.call(x.attributes || [], a => {
      if (a.name.indexOf('data-') === 0 && a.name !== 'data-tid' && a.name !== 'data-tprop') out.add(a.name);
    }));
    return out;
  }
  function classify(el) {
    const props = propsOf(el), attrs = Array.from(attrsOf(el));
    const ctl = !!el.querySelector('button,input,select,textarea') || /^(BUTTON|INPUT|SELECT|TEXTAREA)$/.test(el.tagName);
    if (!props.length && !attrs.length && !ctl) return null;
    if (hit(LEGEND_P, props) || hit(LEGEND_A, attrs)) return '图例';
    if (hit(PALETTE_A, attrs) || hit(MSA_PALETTE_P, props)) return '色板与渐变';
    if (hit(MSA_REF_P, props) || hit(MSA_REF_A, attrs)) return '轨道特有参数';
    if (props.length && props.every(p => BASIC.has(p))) return '基础设置';
    if (hit(DATA_P, props) || hit(DATA_A, attrs)) return '数据导入';
    if (hit(PALETTE_P, props)) return '色板与渐变';
    if (hit(NUM_P, props) || hit(NUM_A, attrs)) return '数值与坐标';
    return '轨道特有参数';
  }
  function collect(node, out, pending) {
    Array.prototype.slice.call(node.children).forEach(k => {
      if (hasHead(k)) { pending.push(k); return; }
      if (k.classList.contains('param-grid')) {
        const wrappers = Array.prototype.filter.call(k.attributes, a => a.name.indexOf('data-') === 0);
        const st = k.getAttribute('style');
        Array.prototype.slice.call(k.children).forEach(ch => {
          wrappers.forEach(a => { if (!ch.hasAttribute(a.name)) ch.setAttribute(a.name, a.value); });
          if (st) ch.setAttribute('style', st + ';' + (ch.getAttribute('style') || ''));
          out.push({ el: ch, head: pending.slice() });
        });
        return;
      }
      if (k.classList.contains('style-box')) {
        const next = pending.slice();
        const title = k.querySelector('.style-box-title');
        if (title) next.push(title);
        collect(k, out, next);
        return;
      }
      out.push({ el: k, head: pending.slice() });
    });
  }
  Array.prototype.forEach.call(box.querySelectorAll('.track-item'), item => {
    const body = item.querySelector('.track-body');
    if (!body) return;
    const list = [];
    collect(body, list, []);
    const groups = {};
    ORDERS.forEach(n => { groups[n] = []; });
    list.forEach(entry => {
      const cat = classify(entry.el);
      if (!cat) return;
      const g = groups[cat];
      if (entry.head.length) {
        const h = entry.head[entry.head.length - 1];
        if (g.length && g[g.length - 1].isHead) g[g.length - 1] = { el: h, isHead: true };
        else g.push({ el: h, isHead: true });
      }
      g.push({ el: entry.el, isHead: false });
    });
    // 连线轨道：先放数据文本框，再选择起点/终点/上色列，避免输入流程倒置
    const dg = groups['数据导入'];
    const ti = dg.findIndex(e => (e.el.matches && e.el.matches('textarea[data-connect-textarea]')) || (e.el.querySelector && e.el.querySelector('textarea[data-connect-textarea]')));
    if (ti > 0) dg.unshift(dg.splice(ti, 1)[0]);
    const tg = groups['轨道特有参数'];
    const isRefEntry = e => hit(MSA_REF_P, propsOf(e.el)) || hit(MSA_REF_A, Array.from(attrsOf(e.el)));
    if (tg.some(isRefEntry)) {
      const refs = tg.filter(isRefEntry);
      const rest = tg.filter(e => !isRefEntry(e));
      groups['轨道特有参数'] = refs.concat(rest);
    }
    const frag = document.createDocumentFragment();
    ORDERS.forEach(name => {
      const els = groups[name].slice();
      while (els.length && els[els.length - 1].isHead) els.pop();
      if (!els.some(e => !e.isHead)) return;
      const mod = document.createElement('div');
      mod.className = 'tmod';
      const title = document.createElement('div');
      title.className = 'tmod-title';
      title.textContent = name;
      mod.appendChild(title);
      const grid = document.createElement('div');
      grid.className = 'param-grid cols-4 tmod-grid';
      els.forEach(e => { if (!e.isHead) grid.appendChild(e.el); });
      mod.appendChild(grid);
      frag.appendChild(mod);
    });
    while (body.firstChild) body.removeChild(body.firstChild);
    body.appendChild(frag);
  });
}
function syncNameSideLabels() {
  const sel = document.getElementById('tcNameSide');
  if (!sel) return;
  const opts = nameSideOptions();
  const nodes = Array.prototype.slice.call(sel.querySelectorAll('option')).slice(0, 2);
  if (nodes.length < 2) return;
  nodes.forEach((o, i) => { o.value = opts[i].v; o.textContent = I.t(opts[i].k); });
  const tc = global.TreeTracks && global.TreeTracks.trackCommon;
  const cur = tc ? tc[nameSideProp()] : opts[0].v;
  const vals = opts.map(o => o.v);
  sel.value = (vals.indexOf(cur) >= 0) ? cur : opts[0].v;
}

// 图例标题文本框的默认提示：轨道名称有内容时随轨道名称，否则随数据列名，最后用轨道类型英文名
function legendTitlePlaceholder(t) {
  const name = (t && t.name && String(t.name).trim()) ? String(t.name) : '';
  if (name) return name;
  const TT = global.TreeTracks;
  return (TT && TT.trackDefaultName)
    ? TT.trackDefaultName(t.type, t.column || t.shapeColumn || t.featureColumn)
    : '';
}
// 轨道名称输入框留空时的默认提示：单列轨道显示所选列名，其余显示类型英文名
function trackNamePlaceholder(t) {
  const TT = global.TreeTracks;
  return (TT && TT.trackDefaultName)
    ? TT.trackDefaultName(t.type, t.column || t.shapeColumn || t.featureColumn)
    : '';
}

function legendBlock(t, opts) {
  opts = opts || {};
  const isHeatLike = !!opts.heatLike;
  const isBubble = (t.type === 'bubble');
  return `
    <div class="style-box" style="margin-top:8px;">
      <div class="style-box-title">${I.t('legendPanelTitle')}</div>
      <div class="param-grid cols-4">
        <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="showLegend" data-tid="${t.id}" ${t.showLegend !== false ? 'checked' : ''}> ${I.t('legendShowChk')}</label></div>
        <div class="param-item"><label>${I.t('legendTitleLabel')}</label><input type="text" data-tprop="legendTitle" data-tid="${t.id}" value="${escA(t.legendTitle || '')}" placeholder="${escA(legendTitlePlaceholder(t))}"></div>
        ${isHeatLike ? `
          <div class="param-item"><label>${I.t('legendDirection')}</label>
            <select data-tprop="legendOrientation" data-tid="${t.id}">
              <option value="horizontal" ${t.legendOrientation !== 'vertical' ? 'selected' : ''}>${I.t('legendHorizontal')}</option>
              <option value="vertical" ${t.legendOrientation === 'vertical' ? 'selected' : ''}>${I.t('legendVertical')}</option>
            </select></div>
          <div class="param-item"><label>${I.t('heatLegendTickInterval')}</label><input type="number" data-tprop="legendTickInterval" data-tid="${t.id}" value="${autoDisplay(t, 'legendTickInterval')}" min="0" step="any"></div>
          <div class="param-item"><label>${I.t('heatLegendTickDecimals')}</label><input type="number" data-tprop="legendTickDecimals" data-tid="${t.id}" value="${t.legendTickDecimals != null ? t.legendTickDecimals : 2}" min="0" max="6" step="1"></div>
          <div class="param-item"><label>${I.t('heatLegendTickCount')}</label><input type="number" data-tprop="legendTickCount" data-tid="${t.id}" value="${t.legendTickCount != null ? t.legendTickCount : 3}" min="2" max="11" step="1"></div>
          <div class="param-item"><label>${I.t('legendBarLengthLabel')}</label><input type="number" data-tprop="legendBarLength" data-tid="${t.id}" value="${t.legendBarLength != null && t.legendBarLength > 0 ? t.legendBarLength : ''}" min="0" step="1" placeholder="80"></div>
          <div class="param-item"><label>${I.t('legendBarWidthLabel')}</label><input type="number" data-tprop="legendBarWidth" data-tid="${t.id}" value="${t.legendBarWidth != null && t.legendBarWidth > 0 ? t.legendBarWidth : ''}" min="0" step="1" placeholder="12"></div>
        ` : ''}
        ${isBubble ? `
          <div class="param-item"><label>${I.t('bubbleLegendTicks')}</label>
            <input type="number" data-tprop="bubbleLegendTicks" data-tid="${t.id}"
                   value="${t.bubbleLegendTicks != null ? t.bubbleLegendTicks : 3}"
                   min="2" max="10" ${t.bubbleSizeMode === 'fixed' ? 'disabled' : ''}></div>
        ` : ''}
      </div>
    </div>`;
}

// 自定义渐变默认色：三色 蓝-白-红，两色 白-红
const GRAD_DEFAULT_THREE = ['#2166ac', '#ffffff', '#b2182b'];
const GRAD_DEFAULT_TWO = ['#ffffff', '#b2182b'];
function defaultGradientStops(three) {
  return (three ? GRAD_DEFAULT_THREE : GRAD_DEFAULT_TWO).slice();
}
function sameStops(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
  return a.every((c, i) => String(c).toLowerCase() === String(b[i]).toLowerCase());
}
function gradientEditor(t, stops) {
  const three = stops.length >= 3;
  const right = stops[three ? 2 : 1] || stops[stops.length - 1] || GRAD_DEFAULT_TWO[1];
  return `
          <div class="param-item grad-editor" style="grid-column:1/-1;">
            <div class="grad-cells">
              <div class="grad-cell"><label>${I.t('trackGradientMode')}</label>
                <select data-tmode="${t.id}">
                  <option value="two" ${three ? '' : 'selected'}>${I.t('trackGradientTwo')}</option>
                  <option value="three" ${three ? 'selected' : ''}>${I.t('trackGradientThree')}</option>
                </select></div>
              <div class="grad-cell"><label>${I.t('trackLeftColor')}</label><input type="color" data-tgrad="0" data-tid="${t.id}" value="${stops[0]||GRAD_DEFAULT_THREE[0]}"></div>
              ${three ? `<div class="grad-cell"><label>${I.t('trackMidColor')}</label><input type="color" data-tgrad="1" data-tid="${t.id}" value="${stops[1]||GRAD_DEFAULT_THREE[1]}"></div>` : ''}
              <div class="grad-cell"><label>${I.t('trackRightColor')}</label><input type="color" data-tgrad="${three ? 2 : 1}" data-tid="${t.id}" value="${right}"></div>
            </div>
          </div>`;
}
function heatValueOptions(t) {
  const single = t.type === 'heatstrip';
  let m = t.heatNormalize || 'none';
  if (m === 'zrow' || m === 'zcol') m = 'zscore';
  else if (m === 'mmrow' || m === 'mmcol') m = 'minmax';
  const dir = t.heatNormDirection === 'row' ? 'row' : 'col';
  const std = t.heatNormStd === 'population' ? 'population' : 'sample';
  const opt = (v, label) => `<option value="${v}" ${m === v ? 'selected' : ''}>${label}</option>`;
  return `
    ${subTitle(I.t('heatNormalize'))}
    <div class="param-grid cols-4">
      <div class="param-item"><label>${I.t('heatNormalize')}</label>
        <select data-tprop="heatNormalize" data-tid="${t.id}">
          ${opt('none', I.t('heatNormNone'))}${opt('minmax', I.t('heatNormMinMax'))}${opt('zscore', I.t('heatNormZ'))}${opt('mean', I.t('heatNormMean'))}${opt('pareto', I.t('heatNormPareto'))}${opt('center', I.t('heatNormCenter'))}${opt('relative', I.t('heatNormRelative'))}
        </select></div>
      ${single ? '' : `<div class="param-item"><label>${I.t('heatNormDirection')}</label>
        <select data-tprop="heatNormDirection" data-tid="${t.id}">
          <option value="col" ${dir === 'col' ? 'selected' : ''}>${I.t('heatNormDirCol')}</option>
          <option value="row" ${dir === 'row' ? 'selected' : ''}>${I.t('heatNormDirRow')}</option>
        </select></div>`}
      <div class="param-item"><label>${I.t('heatNormStd')}</label>
        <select data-tprop="heatNormStd" data-tid="${t.id}">
          <option value="sample" ${std === 'sample' ? 'selected' : ''}>${I.t('heatNormStdSample')}</option>
          <option value="population" ${std === 'population' ? 'selected' : ''}>${I.t('heatNormStdPop')}</option>
        </select></div>
      <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="heatShowValues" data-tid="${t.id}" ${t.heatShowValues?'checked':''}> ${I.t('heatShowValues')}</label></div>
      <div class="param-item"><label>${I.t('heatValueFontSize')}</label><input type="number" data-tprop="heatValueFontSize" data-tid="${t.id}" value="${t.heatValueFontSize!=null?t.heatValueFontSize:9}" min="5" max="30" step="1"></div>
      <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="heatValueBold" data-tid="${t.id}" ${t.heatValueBold?'checked':''}> ${I.t('heatValueBold')}</label></div>
      <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="heatValueItalic" data-tid="${t.id}" ${t.heatValueItalic?'checked':''}> ${I.t('heatValueItalic')}</label></div>
      <div class="param-item"><label>${I.t('heatValueDecimals')}</label><input type="number" data-tprop="heatValueDecimals" data-tid="${t.id}" value="${t.heatValueDecimals!=null?t.heatValueDecimals:2}" min="0" max="6" step="1"></div>
      <div class="param-item"><label>${I.t('heatValueColor')}</label><input type="color" data-tprop="heatValueColor" data-tid="${t.id}" value="${t.heatValueColor||'#222222'}"></div>
      <div class="param-item" style="grid-column:1/-1;"><div class="info-box" style="margin:0;padding:6px 10px;font-size:12px;">${I.t('heatNormHint')}</div></div>
    </div>`;
}
function toggleTrackAccordion(container, tid) {
  const TT = global.TreeTracks;
  const t = TT.tracks.find(x => x.id === tid);
  if (!t) return;
  const willExpand = !!t.collapsed;
  TT.toggleCustomTrack(tid);
  if (willExpand) TT.tracks.forEach(o => { if (o.id !== tid) o.collapsed = true; });
  refreshTrackList(container);
}

function trackTextStyleOf(t) {
  return t.textStyle || {
    fontFamily: '', fontSize: t.textFontSize || 10,
    bold: t.textBold, italic: t.textItalic,
    color: t.textColor || '#333333', opacity: 1,
    bgShow: false, bgColor: '#ffffff', bgOpacity: 1,
    bgBorderColor: '#999999', bgBorderWidth: 0,
    align: 'middle',
    x: t.colorstripTextOffsetX || 0, y: t.colorstripTextOffsetY || 0,
    offsetTangent: t.colorstripTextOffsetX || 0,
    offsetRadial: t.colorstripTextOffsetY || 0
  };
}

function trackBorderStyleOf(t) {
  return {
    stroke: t.borderColor || '#ffffff', strokeWidth: t.borderWidth || 0,
    opacity: 1, lineStyle: 'solid', dashSize: 2, gapSize: 3
  };
}

function trackShapeStyleOf(t) {
  return t.shapeStyle || {
    shape: t.shape || 'square', size: t.binarySize || t.symbolSize || 0,
    fillColor: t.fill1 || '#E64B35', fillOpacity: 1,
    strokeColor: t.outlineColor || '#333333', strokeWidth: t.outlineWidth || 0
  };
}
function applyConnectData(track, text) {
  if (!text || !text.trim()) return { ok: false };
  const parsed = global.PlotCommon.parseTable(text);
  if (!parsed.headers.length || !parsed.data.length) return { ok: false };
  track.connectHeaders = parsed.headers.slice();
  if (!track.connectSourceColumn || parsed.headers.indexOf(track.connectSourceColumn) < 0) {
    track.connectSourceColumn = parsed.headers[0] || '';
  }
  if (!track.connectTargetColumn || parsed.headers.indexOf(track.connectTargetColumn) < 0) {
    track.connectTargetColumn = parsed.headers[1] || parsed.headers[0] || '';
  }
  if (track.connectColorColumn && parsed.headers.indexOf(track.connectColorColumn) < 0) {
    track.connectColorColumn = '';
  }
  track._connectRawRows = parsed.data;
  global.TreeTracks.refreshTrackData(track);
  return { ok: true, count: Array.isArray(track.data) ? track.data.length : 0 };
}

function generateRandomConnectData(track) {
  const C = global.TreeCore;
  if (!C.getRoot()) return 0;
  const leaves = global.TreeTraverse.visibleLeaves(C.getRoot());
  const names = Array.from(new Set(leaves.map(l => String(l.name || '').trim()).filter(Boolean)));
  if (names.length < 2) return 0;
  const count = Math.min(20, Math.max(5, Math.floor(names.length / 2)));
  const rows = [];
  for (let i = 0; i < count; i++) {
    const a = names[Math.floor(Math.random() * names.length)];
    let b = names[Math.floor(Math.random() * names.length)];
    let guard = 20;
    while (b === a && guard-- > 0) b = names[Math.floor(Math.random() * names.length)];
    if (b === a) continue;
    const c = 'ABCD'[Math.floor(Math.random() * 4)];
    rows.push({ source: a, target: b, group: c });
  }
  track.connectHeaders = ['source', 'target', 'group'];
  track.connectSourceColumn = 'source';
  track.connectTargetColumn = 'target';
  track.connectColorColumn = 'group';
  track._connectRawRows = rows;
  global.TreeTracks.refreshTrackData(track);
  return rows.length;
}
function refreshTrackList(container) {
  const box = container.querySelector('#trackList');
  if (!box) return;
  const TT = global.TreeTracks;
  if (!TT || !TT.tracks.length) { box.innerHTML = ''; return; }

  const savedMultiColScroll = [...box.querySelectorAll('.multi-col-checks')].map(el => el.scrollTop);
  const expanded = TT.tracks.filter(t => !t.collapsed);
  if (expanded.length > 1) {
    const keep = expanded[0];
    TT.tracks.forEach(t => { if (t.id !== keep.id) t.collapsed = true; });
  }
  const ld = global.TreeAppData && global.TreeAppData.leafData;
  const cols = (ld && ld.headers) ? ld.headers.slice() : [];

  box.innerHTML = TT.tracks.map(t => {
    const colOpts = (sel) => `<option value="">${I.t('colPlaceholder')}</option>` + cols.map(c => `<option value="${escA(c)}" ${c===sel?'selected':''}>${esc(c)}</option>`).join('');
    const typeLabel = TT.trackTypeLabel(t.type);
    let body = '';
    if (t.type === 'feature') {
      const isTableMode = t.featureInputMode === 'table';
      const featureTableText = t.featureTableRaw || '';
      body = `
        <div class="param-grid cols-4">
          <div class="param-item"><label>${I.t('trackNameLabel')}</label>
            <input type="text" data-tprop="name" data-tid="${t.id}" value="${escA(t.name)}" placeholder="${escA(trackNamePlaceholder(t))}"></div>
          <div class="param-item"><label>${I.t('trackOffsetLabel')}</label>
            <input type="number" data-tprop="offset" data-tid="${t.id}" value="${t.offset}" step="1"></div>
          <div class="param-item"><label>${I.t('trackTrackLength')}</label>
            <input type="number" data-tprop="width" data-tid="${t.id}" value="${widthVal(t)}" min="40" max="800"></div>
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="featureAlign" data-tid="${t.id}" ${t.featureAlign?'checked':''}> ${I.t('featureAlign')}</label></div>
        </div>
        <div class="style-box" style="margin-top:8px;">
          <div class="style-box-title">${I.t('featureDataSection')}</div>
          <div class="param-grid cols-4">
            <div class="param-item"><label>${I.t('featureInputMode')}</label>
              <select data-tprop="featureInputMode" data-tid="${t.id}">
                <option value="string" ${!isTableMode ? 'selected' : ''}>${I.t('featureInputModeString')}</option>
                <option value="table" ${isTableMode ? 'selected' : ''}>${I.t('featureInputModeTable')}</option>
              </select></div>
            <div class="param-item"><label>${I.t('featureLengthColumn')}</label>
              <select data-tprop="featureLengthColumn" data-tid="${t.id}">${colOpts(t.featureLengthColumn)}</select></div>
            ${!isTableMode ? `
            <div class="param-item" style="grid-column: span 2;"><label>${I.t('featureColumn')}</label>
              <select data-tprop="featureColumn" data-tid="${t.id}">${colOpts(t.featureColumn)}</select></div>
            ` : ''}
          </div>
          ${!isTableMode ? `
          <div class="info-box" style="margin:8px 0 0;font-size:12px;line-height:1.65;">
            ${I.t('featureHint')}
            <span data-feature-hint="${t.id}"></span>
          </div>` : `
          <div style="margin-top:8px;" data-feature-table-wrap="${t.id}">
            <textarea data-feature-table-textarea="${t.id}" rows="6" class="import-text" spellcheck="false" placeholder="${escA(I.t('featureTablePlaceholder'))}" style="width:100%;font-family:Consolas,monospace;font-size:12px;box-sizing:border-box;">${escA(featureTableText)}</textarea>
            <div class="info-box" style="margin-top:6px;font-size:12px;line-height:1.6;">${I.t('featureTableHint')}</div>
            <div class="btn-group" style="margin-top:6px;">
              <button class="btn" data-feature-apply="${t.id}" type="button">${I.t('featureTableApply')}</button>
              <button class="btn" data-feature-random="${t.id}" type="button">${I.t('featureTableRandom')}</button>
              <button class="btn btn-outline" data-feature-upload="${t.id}" type="button">${I.t('featureTableUpload')}</button>
              <input type="file" data-feature-file="${t.id}" accept=".csv,.tsv,.txt" style="display:none;">
            </div>
          </div>`}
        </div>
        ${subTitle(I.t('featureAxisTitle'))}
        <div class="param-grid cols-4">
          <div class="param-item"><label>${I.t('trackMinValue')}</label>
            <input type="number" data-tprop="featureMin" data-tid="${t.id}" value="${autoDisplay(t, 'featureMin')}"></div>
          <div class="param-item"><label>${I.t('trackMaxValue')}</label>
            <input type="number" data-tprop="featureMax" data-tid="${t.id}" value="${autoDisplay(t, 'featureMax')}"></div>
          <div class="param-item"><label>${I.t('trackAxisInterval')}</label>
            <input type="number" data-tprop="featureTickInterval" data-tid="${t.id}" value="${autoDisplay(t, 'featureTickInterval')}"></div>
        </div>
        ${subTitle(I.t('featureBarTitle'))}
        <div class="param-grid cols-4">
          <div class="param-item"><label>${I.t('featureBarHeight')}</label>
            <input type="number" data-tprop="featureBarHeight" data-tid="${t.id}" value="${t.featureBarHeight!=null?t.featureBarHeight:0.6}" min="0.05" max="1" step="0.05"></div>
          <div class="param-item"><label>${I.t('featureLineColor')}</label>
            <input type="color" data-tprop="featureLineColor" data-tid="${t.id}" value="${t.featureLineColor||'#888888'}"></div>
          <div class="param-item"><label>${I.t('featureLineWidth')}</label>
            <input type="number" data-tprop="featureLineWidth" data-tid="${t.id}" value="${t.featureLineWidth||1}" min="0.2" max="6" step="0.1"></div>
          <div class="param-item"><label>${I.t('featureLineGap')}</label>
            <input type="number" data-tprop="featureLineGap" data-tid="${t.id}" value="${t.featureLineGap||0}" min="0" max="80" step="1"
                   title="${I.t('featureLineGapHint')}"></div>
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="featureArrow" data-tid="${t.id}" ${t.featureArrow?'checked':''}> ${I.t('featureArrow')}</label></div>
          ${t.featureArrow ? `
            <div class="param-item"><label>${I.t('featureArrowSize')}</label>
              <input type="number" data-tprop="featureArrowSize" data-tid="${t.id}" value="${autoDisplay(t, 'featureArrowSize')}" min="1" max="200" step="1" title="${I.t('featureArrowSizeHint')}"></div>
          ` : ''}
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="featureBaselineRect" data-tid="${t.id}" ${t.featureBaselineRect?'checked':''}> ${I.t('featureBaselineRect')}</label></div>
          ${t.featureBaselineRect ? `
            <div class="param-item"><label>${I.t('featureBaselineRectHeight')}</label>
              <input type="number" data-tprop="featureBaselineRectHeight" data-tid="${t.id}" value="${t.featureBaselineRectHeight!=null?t.featureBaselineRectHeight:1}" min="0.1" max="5" step="0.1"></div>
            <div class="param-item"><label>${I.t('featureBaselineRectOpacity')}</label>
              <input type="number" data-tprop="featureBaselineRectOpacity" data-tid="${t.id}" value="${t.featureBaselineRectOpacity!=null?t.featureBaselineRectOpacity:1}" min="0" max="1" step="0.05"></div>
          ` : ''}
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="featureShowLabel" data-tid="${t.id}" ${t.featureShowLabel?'checked':''}> ${I.t('featureShowLabel')}</label></div>
          <div class="param-item"><label>${I.t('featureLabelFontSize')}</label>
            <input type="number" data-tprop="featureLabelFontSize" data-tid="${t.id}" value="${t.featureLabelFontSize||8}" min="5" max="20"></div>
          <div class="param-item"><label>${I.t('featureLabelColor')}</label>
            <input type="color" data-tprop="featureLabelColor" data-tid="${t.id}" value="${t.featureLabelColor||'#ffffff'}"></div>
        </div>
        ${subTitle(I.t('featureSpecialTitle'))}
        <div class="param-grid cols-4">
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="featureSpecialEnable" data-tid="${t.id}" ${t.featureSpecialEnable?'checked':''}> ${I.t('featureSpecialEnable')}</label></div>
          <div class="param-item" style="grid-column: span 2;"><label>${I.t('featureSpecialTypes')}</label>
            <input type="text" data-tprop="featureSpecialTypes" data-tid="${t.id}" value="${escA(t.featureSpecialTypes || "5' UTR,3' UTR")}" placeholder="5' UTR,3' UTR"></div>
          <div class="param-item"><label>${I.t('featureSpecialHeightRatio')}</label>
            <input type="number" data-tprop="featureSpecialHeightRatio" data-tid="${t.id}" value="${t.featureSpecialHeightRatio!=null?t.featureSpecialHeightRatio:0.6}" min="0.1" max="1" step="0.05"></div>
        </div>
        ${subTitle(I.t('featureLinkTitle'))}
        <div class="param-grid cols-4">
          <div class="param-item" style="grid-column: span 2;"><label class="mini-check"><input type="checkbox" data-tprop="featureLinkEnable" data-tid="${t.id}" ${t.featureLinkEnable?'checked':''}> ${I.t('featureLinkEnable')}</label></div>
          <div class="param-item" style="grid-column: span 2;"><label>${I.t('featureLinkGenes')}</label>
            <input type="text" data-tprop="featureLinkGenes" data-tid="${t.id}" value="${escA(featureLinkGeneText(t))}" placeholder="${escA(I.t('featureLinkGenesPh'))}"></div>
        </div>
        ${t.featureLinkEnable ? `
        <div class="param-grid cols-4">
          <div class="param-item"><label>${I.t('featureLinkColorMode')}</label>
            <select data-tprop="featureLinkColorMode" data-tid="${t.id}">
              <option value="palette" ${(t.featureLinkColorMode||'palette')!=='uniform'?'selected':''}>${I.t('featureLinkColorModePalette')}</option>
              <option value="uniform" ${(t.featureLinkColorMode||'palette')==='uniform'?'selected':''}>${I.t('featureLinkColorModeUniform')}</option>
            </select></div>
          ${(t.featureLinkColorMode||'palette')==='uniform' ? `
          <div class="param-item"><label>${I.t('featureLinkColor')}</label>
            <input type="color" data-tprop="featureLinkColor" data-tid="${t.id}" value="${t.featureLinkColor||'#4DBBD5'}"></div>` : ''}
          <div class="param-item"><label>${I.t('featureLinkOpacity')}</label>
            <input type="number" data-tprop="featureLinkOpacity" data-tid="${t.id}" value="${t.featureLinkOpacity!=null?t.featureLinkOpacity:0.35}" min="0" max="1" step="0.05"></div>
          <div class="param-item"><label>${I.t('featureLinkCurve')}</label>
            <input type="number" data-tprop="featureLinkCurve" data-tid="${t.id}" value="${t.featureLinkCurve!=null?t.featureLinkCurve:0.5}" min="0" max="1" step="0.05"></div>
        </div>
        <div class="info-box" style="margin:6px 0 0;font-size:12px;line-height:1.6;">${I.t('featureLinkHint')}</div>` : ''}
        <div class="style-box" style="margin-top:8px;">${styleBoxTitle('groupPaletteLabel')}<div data-track-palette-host></div></div>
        ${legendBlock(t)}`;
    }
    if (t.type === 'gene') {
      const geneTypes = TT.geneTypesOf(t);
      const geneMap = t.geneTypeMap || {};
      const geneNames = TT.geneUniqueNames(t);
      const geneText = t.geneRaw || '';
      const isTextMode = (t.geneInputMode || 'text') !== 'column';
      const modeHint = isTextMode ? I.t('geneDataHint') : I.t('geneColumnHint');
      body = `
        <div class="param-grid cols-4">
          <div class="param-item"><label>${I.t('trackNameLabel')}</label>
            <input type="text" data-tprop="name" data-tid="${t.id}" value="${escA(t.name)}" placeholder="${escA(trackNamePlaceholder(t))}"></div>
          <div class="param-item"><label>${I.t('trackOffsetLabel')}</label>
            <input type="number" data-tprop="offset" data-tid="${t.id}" value="${t.offset}" step="1"></div>
          <div class="param-item"><label>${I.t('trackTrackLength')}</label>
            <input type="number" data-tprop="width" data-tid="${t.id}" value="${widthVal(t)}" min="0" max="1600" step="10"></div>
          <div class="param-item"><label>${I.t('geneHeight')}</label>
            <input type="number" data-tprop="geneHeight" data-tid="${t.id}" value="${t.geneHeight != null ? t.geneHeight : 12}" min="4" max="80" step="1"></div>
          <div class="param-item"><label>${I.t('geneGap')}</label>
            <input type="number" data-tprop="geneGapX" data-tid="${t.id}" value="${t.geneGapX != null ? t.geneGapX : 2}" min="0" max="20" step="1"></div>
          <div class="param-item"><label>${I.t('geneFontSize')}</label>
            <input type="number" data-tprop="geneFontSize" data-tid="${t.id}" value="${t.geneFontSize != null ? t.geneFontSize : 9}" min="4" max="30" step="1"></div>
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="geneFontBold" data-tid="${t.id}" ${t.geneFontBold !== false ? 'checked' : ''}> ${I.t('geneFontBold')}</label></div>
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="geneArrowMode" data-tid="${t.id}" ${t.geneArrowMode ? 'checked' : ''}> ${I.t('geneArrowMode')}</label></div>
          <div class="param-item"><label>${I.t('geneArrowScale')}</label>
            <input type="number" data-tprop="geneArrowScale" data-tid="${t.id}" value="${t.geneArrowScale != null ? t.geneArrowScale : 0.7}" min="0.1" max="1" step="0.05"></div>
        </div>
        ${(C.state.mode !== 'rectangular') ? `<div class="info-box" style="margin-top:6px;font-size:12px;line-height:1.6;color:#a33;">${I.t('geneOnlyRectHint')}</div>` : ''}
        <div class="style-box" style="margin-top:8px;">
          <div class="style-box-title">${I.t('geneDataTitle')}</div>
          <div class="param-grid cols-4">
            <div class="param-item"><label>${I.t('geneInputMode')}</label>
              <select data-tprop="geneInputMode" data-tid="${t.id}">
                <option value="column" ${!isTextMode ? 'selected' : ''}>${I.t('geneInputModeColumn')}</option>
                <option value="text" ${isTextMode ? 'selected' : ''}>${I.t('geneInputModeText')}</option>
              </select></div>
            ${!isTextMode ? `<div class="param-item" style="grid-column: span 2;"><label>${I.t('geneColumn')}</label>
              <select data-tprop="geneColumn" data-tid="${t.id}">${colOpts(t.geneColumn)}</select></div>` : ''}
          </div>
          ${isTextMode ? `
          <textarea data-gene-textarea="${t.id}" rows="5" class="import-text" spellcheck="false" placeholder="${escA(I.t('geneTextPlaceholder'))}" style="width:100%;font-family:Consolas,monospace;font-size:12px;box-sizing:border-box;">${escA(geneText)}</textarea>
          <div class="info-box" style="margin-top:6px;font-size:12px;line-height:1.65;">${modeHint}</div>
          <div class="btn-group" style="margin-top:6px;">
            <button class="btn" data-gene-apply="${t.id}" type="button">${I.t('geneApply')}</button>
            <button class="btn" data-gene-sample="${t.id}" type="button">${I.t('geneSample')}</button>
            <button class="btn btn-outline" data-gene-upload="${t.id}" type="button">${I.t('geneUpload')}</button>
            <input type="file" data-gene-file="${t.id}" accept=".txt,.tsv,.tab" style="display:none;">
          </div>` : `
          <div class="info-box" style="margin-top:6px;font-size:12px;line-height:1.65;">${modeHint}</div>`}
        </div>
        <div class="style-box" style="margin-top:8px;">
          <div class="style-box-title">${I.t('geneTypeTitle')}</div>
          <div class="gene-type-grid gene-type-head">
            <div>${I.t('geneTypeName')}</div><div>${I.t('geneTypeLegend')}</div><div>${I.t('geneTypeColor')}</div><div>${I.t('geneTypeWidth')}</div>
            <div>${I.t('geneTypeFont')}</div><div>${I.t('geneTypeRotate')}</div><div></div>
          </div>
          <div class="gene-type-grid">
            ${geneTypes.map((ty, i) => `
              <input type="text" data-gtf="name" data-gti="${i}" data-tid="${t.id}" value="${escA(ty.name || '')}">
              <input type="text" data-gtf="legend" data-gti="${i}" data-tid="${t.id}" value="${escA(ty.legend != null ? ty.legend : (ty.name || ''))}" placeholder="${escA(ty.name || '')}">
              <input type="color" data-gtf="color" data-gti="${i}" data-tid="${t.id}" value="${ty.color || '#cccccc'}">
              <input type="number" data-gtf="widthRatio" data-gti="${i}" data-tid="${t.id}" value="${ty.widthRatio != null ? ty.widthRatio : 0.67}" min="0.1" max="10" step="0.05" title="${escA(I.t('geneTypeWidthHint'))}">
              <select data-gtf="fontStyle" data-gti="${i}" data-tid="${t.id}">
                <option value="normal" ${ty.fontStyle !== 'italic' ? 'selected' : ''}>${I.t('geneFontNormal')}</option>
                <option value="italic" ${ty.fontStyle === 'italic' ? 'selected' : ''}>${I.t('geneFontItalic')}</option>
              </select>
              <label class="mini-check" style="margin:0;"><input type="checkbox" data-gtf="rotate" data-gti="${i}" data-tid="${t.id}" ${ty.rotate ? 'checked' : ''}></label>
              <span><button class="btn btn-outline" data-gt-del="${i}" data-tid="${t.id}" type="button" style="padding:2px 8px;">×</button></span>
            `).join('')}
          </div>
          <button class="btn btn-outline" data-gt-add="${t.id}" type="button" style="margin-top:8px;">${I.t('geneTypeAdd')}</button>
        </div>
        <div class="style-box" style="margin-top:8px;">
          <div class="style-box-title">${I.t('geneAssignTitle')}</div>
          ${geneNames.length ? `<div class="gene-assign-list">
            ${geneNames.map(g => `<div><label>${esc(g)}</label>
              <select data-gene-assign="${escA(g)}" data-tid="${t.id}">
                ${geneTypes.map(ty => `<option value="${ty.id}" ${((geneMap[g] || TT.geneRuleType(g)) === ty.id) ? 'selected' : ''}>${esc(ty.name || '')}</option>`).join('')}
              </select></div>`).join('')}
          </div>` : `<div class="info-box" style="font-size:12px;">${I.t('geneNoData')}</div>`}
          <button class="btn btn-outline" data-gene-autoassign="${t.id}" type="button" style="margin-top:8px;">${I.t('geneAssignAuto')}</button>
        </div>
        <div class="style-box" style="margin-top:8px;">
          <div class="style-box-title">${I.t('geneOutlineTitle')}</div>
          <div class="param-grid cols-4">
            <div class="param-item"><label>${I.t('geneOutlineWidth')}</label>
              <input type="number" data-tprop="geneOutlineWidth" data-tid="${t.id}" value="${t.geneOutlineWidth != null ? t.geneOutlineWidth : 0.4}" min="0" max="8" step="0.1"></div>
            <div class="param-item"><label>${I.t('geneOutlineMode')}</label>
              <select data-tprop="geneOutlineMode" data-tid="${t.id}">
                <option value="uniform" ${t.geneOutlineMode !== 'fill' ? 'selected' : ''}>${I.t('geneOutlineUniform')}</option>
                <option value="fill" ${t.geneOutlineMode === 'fill' ? 'selected' : ''}>${I.t('geneOutlineFill')}</option>
              </select></div>
            <div class="param-item"><label>${I.t('geneOutlineColor')}</label>
              <input type="color" data-tprop="geneOutlineColor" data-tid="${t.id}" value="${t.geneOutlineColor || '#333333'}" ${t.geneOutlineMode === 'fill' ? 'disabled' : ''}></div>
          </div>
        </div>
        <div class="style-box" style="margin-top:8px;">
          <div class="style-box-title">${I.t('geneExclTitle')}</div>
          <div class="param-grid cols-4">
            <div class="param-item"><label>${I.t('geneExclColor')}</label>
              <input type="color" data-tprop="geneExclColor" data-tid="${t.id}" value="${t.geneExclColor || '#0000cc'}"></div>
            <div class="param-item"><label>${I.t('geneExclLineLength')}</label>
              <input type="number" data-tprop="geneExclLineLength" data-tid="${t.id}" value="${t.geneExclLineLength != null ? t.geneExclLineLength : 0}" min="0" max="400" step="1" title="${escA(I.t('geneExclHint'))}"></div>
            <div class="param-item"><label>${I.t('geneExclFontSize')}</label>
              <input type="number" data-tprop="geneExclFontSize" data-tid="${t.id}" value="${t.geneExclFontSize != null ? t.geneExclFontSize : 0}" min="0" max="60" step="1"></div>
          </div>
          <div class="info-box" style="margin-top:6px;font-size:12px;line-height:1.65;">${I.t('geneExclHint')}</div>
        </div>
        ${legendBlock(t)}`;
    }
    if (t.type === 'msa') {
      const T = global.TreeTracks;
      const seqType = T.msaSeqTypeOf(t);
      const schemes = T.msaSchemes(seqType);
      const schemeOpts = Object.keys(schemes).map(k =>
        `<option value="${escA(k)}" ${k === t.msaScheme ? 'selected' : ''}>${esc(I.t(schemes[k].labelKey))}</option>`).join('');
      const isTextMode = (t.msaInputMode || 'text') !== 'column';
      const msaText = t.msaRaw || '';
      const refMode = t.msaRefMode || 'none';
      const refRows = T.msaRowsOf(t);
      if (refMode === 'name' && refRows.length && !refRows.some(r => r.leaf === t.msaRefName)) {
        t.msaRefName = refRows[0].leaf;
      }
      const refNameOpts = refRows.map(r =>
        `<option value="${escA(r.leaf)}" ${r.leaf === t.msaRefName ? 'selected' : ''}>${esc(r.leaf)}</option>`).join('');
      const refMaxLen = refRows.reduce((m, r) => Math.max(m, r.seq.length), 1);
      const refSeqNow = T.msaReferenceOf(t, refRows, refMaxLen) || '';
      const letterCase = t.msaLetterCase || 'origin';
      const sameMode = t.msaSameMode || 'origin';
      const diffMode = t.msaDiffMode || 'origin';
      const colorTarget = t.msaColorTarget || 'background';
      const colorMode = t.msaColorMode || 'builtin';
      const optOrigin = `<option value="origin" ${'origin' === letterCase ? 'selected' : ''}>${I.t('msaCaseOrigin')}</option>`
        + `<option value="upper" ${'upper' === letterCase ? 'selected' : ''}>${I.t('msaCaseUpper')}</option>`
        + `<option value="lower" ${'lower' === letterCase ? 'selected' : ''}>${I.t('msaCaseLower')}</option>`;
      body = `
        <div class="param-grid cols-4">
          <div class="param-item"><label>${I.t('trackNameLabel')}</label>
            <input type="text" data-tprop="name" data-tid="${t.id}" value="${escA(t.name)}" placeholder="${escA(trackNamePlaceholder(t))}"></div>
          <div class="param-item"><label>${I.t('trackOffsetLabel')}</label>
            <input type="number" data-tprop="offset" data-tid="${t.id}" value="${t.offset}" step="1"></div>
          <div class="param-item"><label>${I.t('trackTrackLength')}</label>
            <input type="number" data-tprop="width" data-tid="${t.id}" value="${widthVal(t)}" min="40" max="1600" step="10"></div>
          <div class="param-item"><label>${I.t('msaHeight')}</label>
            <input type="number" data-tprop="msaHeight" data-tid="${t.id}" value="${t.msaHeight != null ? t.msaHeight : 14}" min="4" max="60" step="1"></div>
          <div class="param-item"><label>${I.t('msaCellWidth')}</label>
            <input type="number" data-tprop="msaCellWidth" data-tid="${t.id}" value="${t.msaCellWidth != null ? t.msaCellWidth : 8}" min="1" max="40" step="1"></div>
          <div class="param-item"><label>${I.t('msaCellGap')}</label>
            <input type="number" data-tprop="msaCellGap" data-tid="${t.id}" value="${t.msaCellGap != null ? t.msaCellGap : 0}" min="0" max="10" step="0.5"></div>
        </div>
        ${(C.state.mode !== 'rectangular') ? `<div class="info-box" style="margin-top:6px;font-size:12px;line-height:1.6;color:#a33;">${I.t('msaOnlyRectHint')}</div>` : ''}
        <div class="style-box" style="margin-top:8px;">
          <div class="style-box-title">${I.t('msaDataTitle')}</div>
          <div class="param-grid cols-4">
            <div class="param-item"><label>${I.t('msaInputMode')}</label>
              <select data-tprop="msaInputMode" data-tid="${t.id}">
                <option value="text" ${isTextMode ? 'selected' : ''}>${I.t('msaInputModeFasta')}</option>
                <option value="column" ${!isTextMode ? 'selected' : ''}>${I.t('msaInputModeColumn')}</option>
              </select></div>
            <div class="param-item"><label>${I.t('msaSeqType')}</label>
              <select data-tprop="msaSeqType" data-tid="${t.id}">
                <option value="dna" ${seqType === 'dna' ? 'selected' : ''}>${I.t('msaSeqTypeDna')}</option>
                <option value="protein" ${seqType === 'protein' ? 'selected' : ''}>${I.t('msaSeqTypeProtein')}</option>
              </select></div>
            ${!isTextMode ? `<div class="param-item" style="grid-column: span 2;"><label>${I.t('msaColumn')}</label>
              <select data-tprop="msaColumn" data-tid="${t.id}">${colOpts(t.msaColumn)}</select></div>` : ''}
          </div>
          ${isTextMode ? `
          <textarea data-msa-textarea="${t.id}" rows="5" class="import-text" spellcheck="false" placeholder="${escA(I.t('msaTextPlaceholder'))}" style="width:100%;font-family:Consolas,monospace;font-size:12px;box-sizing:border-box;">${escA(msaText)}</textarea>
          <div class="info-box" style="margin-top:6px;font-size:12px;line-height:1.65;">${I.t('msaDataHint')}</div>
          <div class="btn-group" style="margin-top:6px;">
            <button class="btn" data-msa-apply="${t.id}" type="button">${I.t('msaApply')}</button>
            <button class="btn" data-msa-sample="${t.id}" type="button">${I.t('msaSample')}</button>
            <button class="btn btn-outline" data-msa-upload="${t.id}" type="button">${I.t('msaUpload')}</button>
            <input type="file" data-msa-file="${t.id}" accept=".fa,.fasta,.fna,.fas,.txt" style="display:none;">
          </div>` : `<div class="info-box" style="margin-top:6px;font-size:12px;line-height:1.65;">${I.t('msaColumnHint')}</div>`}
        </div>
        <div class="style-box" style="margin-top:8px;">
          <div class="style-box-title">${I.t('msaRefTitle')}</div>
          <div class="param-grid cols-4">
            <div class="param-item"><label>${I.t('msaRefMode')}</label>
              <select data-tprop="msaRefMode" data-tid="${t.id}">
                <option value="none" ${refMode === 'none' ? 'selected' : ''}>${I.t('msaRefNone')}</option>
                <option value="auto" ${refMode === 'auto' ? 'selected' : ''}>${I.t('msaRefAuto')}</option>
                <option value="name" ${refMode === 'name' ? 'selected' : ''}>${I.t('msaRefName')}</option>
                <option value="manual" ${refMode === 'manual' ? 'selected' : ''}>${I.t('msaRefManual')}</option>
              </select></div>
            ${refMode === 'name' ? `<div class="param-item" style="grid-column: span 2;"><label>${I.t('msaRefSelect')}</label>
              <select data-tprop="msaRefName" data-tid="${t.id}">${refNameOpts}</select></div>` : ''}
            ${refMode === 'auto' ? `
              <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="msaRefIgnoreGaps" data-tid="${t.id}" ${t.msaRefIgnoreGaps !== false ? 'checked' : ''}> ${I.t('msaRefIgnoreGaps')}</label></div>
              <div class="param-item"><label>${I.t('msaRefThreshold')}</label>
                <input type="number" data-tprop="msaRefThreshold" data-tid="${t.id}" value="${t.msaRefThreshold != null ? t.msaRefThreshold : 0}" min="0" max="1" step="0.05"></div>` : ''}
          </div>
          <div class="param-grid cols-4" style="margin-top:6px;">
            <div class="param-item" style="grid-column: span 4;"><label>${I.t('msaRefCurrent')}</label>
              ${refMode === 'manual'
                ? `<textarea data-tprop="msaRefText" data-tid="${t.id}" rows="1" class="import-text" spellcheck="false" style="width:100%;font-family:Consolas,monospace;font-size:12px;box-sizing:border-box;">${escA(t.msaRefText || '')}</textarea>`
                : `<textarea data-msa-ref-view="${t.id}" rows="1" readonly class="import-text" spellcheck="false" style="width:100%;font-family:Consolas,monospace;font-size:12px;box-sizing:border-box;background:#f5f5f5;color:#333;cursor:text;">${escA(refSeqNow)}</textarea>`}
            </div>
          </div>
          <div class="info-box" style="margin-top:6px;font-size:12px;line-height:1.65;">${I.t('msaRefHint')}</div>
        </div>
        <div class="style-box" style="margin-top:8px;">
          <div class="style-box-title">${I.t('msaColorTitle')}</div>
          <div class="param-grid cols-4">
            <div class="param-item"><label>${I.t('msaColorMode')}</label>
              <select data-tprop="msaColorMode" data-tid="${t.id}">
                <option value="builtin" ${colorMode === 'builtin' ? 'selected' : ''}>${I.t('msaColorModeBuiltin')}</option>
                <option value="custom" ${colorMode === 'custom' ? 'selected' : ''}>${I.t('msaColorModeCustom')}</option>
                <option value="none" ${colorMode === 'none' ? 'selected' : ''}>${I.t('msaColorModeNone')}</option>
              </select></div>
            ${colorMode === 'builtin' ? `<div class="param-item" style="grid-column: span 2;"><label>${I.t('msaScheme')}</label>
              <select data-tprop="msaScheme" data-tid="${t.id}">${schemeOpts}</select></div>` : ''}
            ${colorMode === 'custom' ? `<div class="param-item" style="grid-column: span 3;"><label>${I.t('msaCustomGroups')}</label>
              <textarea data-tprop="msaCustomGroups" data-tid="${t.id}" rows="3" class="import-text" spellcheck="false" style="width:100%;font-family:Consolas,monospace;font-size:12px;box-sizing:border-box;">${escA(t.msaCustomGroups || '')}</textarea></div>` : ''}
            <div class="param-item"><label>${I.t('msaColorTarget')}</label>
              <select data-tprop="msaColorTarget" data-tid="${t.id}">
                <option value="background" ${colorTarget === 'background' ? 'selected' : ''}>${I.t('msaTargetBg')}</option>
                <option value="text" ${colorTarget === 'text' ? 'selected' : ''}>${I.t('msaTargetText')}</option>
              </select></div>
          </div>
          ${styleBoxTitle('groupPaletteLabel')}<div data-msa-palette-host></div>
          <div class="param-grid cols-4">
            <div class="param-item"><label>${I.t('msaColorThreshold')}</label>
              <input type="number" data-tprop="msaColorThreshold" data-tid="${t.id}" value="${t.msaColorThreshold != null ? t.msaColorThreshold : 0}" min="0" max="1" step="0.05"></div>
            <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="msaColorSame" data-tid="${t.id}" ${t.msaColorSame !== false ? 'checked' : ''}> ${I.t('msaColorSame')}</label></div>
            <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="msaColorDiff" data-tid="${t.id}" ${t.msaColorDiff !== false ? 'checked' : ''}> ${I.t('msaColorDiff')}</label></div>
            <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="msaColorGap" data-tid="${t.id}" ${t.msaColorGap ? 'checked' : ''}> ${I.t('msaShowGap')}</label></div>
            <div class="param-item"><label>${I.t('msaGapColor')}</label>
              <input type="color" data-tprop="msaGapColor" data-tid="${t.id}" value="${t.msaGapColor || '#d9d9d9'}"></div>
            <div class="param-item"><label>${I.t('msaUniformBgColor')}</label>
              <input type="color" data-tprop="msaUniformBgColor" data-tid="${t.id}" value="${t.msaUniformBgColor || '#ffffff'}"></div>
            <div class="param-item"><label>${I.t('msaUncoloredColor')}</label>
              <input type="color" data-tprop="msaUncoloredColor" data-tid="${t.id}" value="${t.msaUncoloredColor || '#f2f2f2'}"></div>
            <div class="param-item"><label>${I.t('msaUncoloredTextColor')}</label>
              <input type="color" data-tprop="msaUncoloredTextColor" data-tid="${t.id}" value="${t.msaUncoloredTextColor || '#888888'}"></div>
            <div class="param-item"><label>${I.t('msaFillOpacity')}</label>
              <input type="number" data-tprop="msaFillOpacity" data-tid="${t.id}" value="${t.msaFillOpacity != null ? t.msaFillOpacity : 1}" min="0" max="1" step="0.05"></div>
          </div>
        </div>
        <div class="style-box" style="margin-top:8px;">
          <div class="style-box-title">${I.t('msaLetterTitle')}</div>
          <div class="param-grid cols-4">
            <div class="param-item"><label>${I.t('msaLetterFont')}</label>
              <select data-tprop="msaLetterFont" data-tid="${t.id}">${msaFontOptions(t.msaLetterFont || 'Consolas')}</select></div>
            <div class="param-item"><label>${I.t('msaFontSize')}</label>
              <input type="number" data-tprop="msaFontSize" data-tid="${t.id}" value="${t.msaFontSize != null ? t.msaFontSize : 9}" min="4" max="30" step="1"></div>
            <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="msaFontBold" data-tid="${t.id}" ${t.msaFontBold !== false ? 'checked' : ''}> ${I.t('msaFontBold')}</label></div>
            <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="msaShowLetters" data-tid="${t.id}" ${t.msaShowLetters !== false ? 'checked' : ''}> ${I.t('msaShowLetters')}</label></div>
            <div class="param-item"><label>${I.t('msaLetterColor')}</label>
              <input type="color" data-tprop="msaLetterColor" data-tid="${t.id}" value="${t.msaLetterColor || '#182320'}"></div>
            <div class="param-item"><label>${I.t('msaLetterCase')}</label>
              <select data-tprop="msaLetterCase" data-tid="${t.id}">${optOrigin}</select></div>
            <div class="param-item"><label>${I.t('msaSameMode')}</label>
              <div style="display:flex;gap:4px;">
                <select data-tprop="msaSameMode" data-tid="${t.id}" style="flex:1;">
                  <option value="origin" ${sameMode === 'origin' ? 'selected' : ''}>${I.t('msaModeOrigin')}</option>
                  <option value="custom" ${sameMode === 'custom' ? 'selected' : ''}>${I.t('msaModeCustom')}</option>
                </select>
                <input type="text" data-tprop="msaSameChar" data-tid="${t.id}" value="${escA(t.msaSameChar || '')}" maxlength="2" style="width:38px;">
              </div></div>
            <div class="param-item"><label>${I.t('msaDiffMode')}</label>
              <div style="display:flex;gap:4px;">
                <select data-tprop="msaDiffMode" data-tid="${t.id}" style="flex:1;">
                  <option value="origin" ${diffMode === 'origin' ? 'selected' : ''}>${I.t('msaModeOrigin')}</option>
                  <option value="custom" ${diffMode === 'custom' ? 'selected' : ''}>${I.t('msaModeCustom')}</option>
                </select>
                <input type="text" data-tprop="msaDiffChar" data-tid="${t.id}" value="${escA(t.msaDiffChar || '')}" maxlength="2" style="width:38px;">
              </div></div>
            <div class="param-item"><label>${I.t('msaGapChar')}</label>
              <input type="text" data-tprop="msaGapChar" data-tid="${t.id}" value="${escA(t.msaGapChar != null ? t.msaGapChar : '-')}" maxlength="2" style="width:60px;"></div>
          </div>
        </div>
        <div class="style-box" style="margin-top:8px;">
          <div class="style-box-title">${I.t('msaAxisTitle')}</div>
          <div class="param-grid cols-4">
            <div class="param-item"><label>${I.t('msaAxisTickInterval')}</label>
              <input type="number" data-tprop="msaAxisTickInterval" data-tid="${t.id}" value="${t.msaAxisTickInterval != null ? t.msaAxisTickInterval : 0}" min="0" max="1000" step="1"></div>
          </div>
          <div class="info-box" style="margin-top:6px;font-size:12px;line-height:1.65;">${I.t('msaAxisHint')}</div>
        </div>
        ${legendBlock(t)}`;
    }
    if (t.type === 'legend') {
      const items = t.legendItems || [];
      const gradMode = t.legendMode === 'gradient';
      const useCustom = !!(t.gradientStops && t.gradientStops.length >= 2);
      const stops = useCustom ? t.gradientStops : defaultGradientStops(true);
      // 连续渐变色条由图例轨道自己按色板/极值/刻度绘制，不需要“图例项目”
      const legendItemsSection = gradMode ? '' : `
        ${subTitle(I.t('legendItemsTitle'))}
        <div id="legendItemsWrap_${t.id}" style="display:flex;flex-direction:column;gap:6px;">
          ${items.map((it, i) => `
            <div class="param-grid cols-4" style="align-items:end;">
              <div class="param-item"><label>${I.t('legendItemLabel')}</label><input type="text" data-lgfield="label" data-lgtid="${t.id}" data-lgidx="${i}" value="${escA(it.label||'')}"></div>
              <div class="param-item"><label>${I.t('legendItemShape')}</label>
                <select data-lgfield="shape" data-lgtid="${t.id}" data-lgidx="${i}">
                  <option value="square" ${it.shape==='square'?'selected':''}>${I.t('optShapeSquare')}</option>
                  <option value="triangle" ${it.shape==='triangle'?'selected':''}>${I.t('optShapeTriangle')}</option>
                  <option value="circle" ${it.shape==='circle'?'selected':''}>${I.t('optShapeCircle')}</option>
                  <option value="star" ${it.shape==='star'?'selected':''}>${I.t('optShapeStar')}</option>
                  <option value="diamond2" ${it.shape==='diamond2'?'selected':''}>${I.t('optShapeDiamond')}</option>
                  <option value="line" ${it.shape==='line'?'selected':''}>${I.t('optShapeLine')}</option>
                </select></div>
              <div class="param-item"><label>${I.t('legendItemFill')}</label><input type="color" data-lgfield="fillColor" data-lgtid="${t.id}" data-lgidx="${i}" value="${it.fillColor||'#4DBBD5'}"></div>
              <div class="param-item"><label>${I.t('legendItemStroke')}</label><input type="color" data-lgfield="strokeColor" data-lgtid="${t.id}" data-lgidx="${i}" value="${it.strokeColor||'#333333'}"></div>
              <div class="param-item"><label>${I.t('legendItemStrokeWidth')}</label><input type="number" data-lgfield="strokeWidth" data-lgtid="${t.id}" data-lgidx="${i}" value="${Number(it.strokeWidth)||0}" min="0" max="6" step="0.5"></div>
              <div class="param-item" style="align-self:end;"><button class="btn btn-outline" data-del-legend-item="${t.id}" data-lgidx="${i}" type="button" style="padding:4px 10px;">×</button></div>
            </div>`).join('')}
        </div>
        <button class="btn" data-add-legend-item="${t.id}" type="button" style="margin-top:8px;">${I.t('legendAddItem')}</button>`;
      body = `
        <div class="param-grid cols-4">
          <div class="param-item"><label>${I.t('trackNameLabel')}</label><input type="text" data-tprop="name" data-tid="${t.id}" value="${escA(t.name)}" placeholder="${escA(trackNamePlaceholder(t))}"></div>
          <div class="param-item"><label>${I.t('legendTitleLabel')}</label><input type="text" data-tprop="legendTitle" data-tid="${t.id}" value="${escA(t.legendTitle || '')}" placeholder="${escA(legendTitlePlaceholder(t))}"></div>
          <div class="param-item"><label>${I.t('legendMode')}</label>
            <select data-tprop="legendMode" data-tid="${t.id}">
              <option value="items" ${!gradMode?'selected':''}>${I.t('legendModeItems')}</option>
              <option value="gradient" ${gradMode?'selected':''}>${I.t('legendModeGradient')}</option>
            </select></div>
        </div>
        ${gradMode ? `
          ${subTitle(I.t('legendGradientSettings'))}
          <div class="info-box" style="margin:6px 0;font-size:12px;line-height:1.6;">${I.t('legendGradientHint')}</div>
          <div class="param-grid cols-4">
            <div class="param-item" style="grid-column:span 2;"><label>${I.t('trackContinuousPalette')}</label><div class="palette-slot" data-palette-continuous="${t.id}"></div></div>
            <div class="param-item"><label class="mini-check"><input type="checkbox" data-tcustom="${t.id}" ${useCustom?'checked':''}> ${I.t('trackCustomGradient')}</label></div>
            <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="gradientReverse" data-tid="${t.id}" ${t.gradientReverse?'checked':''}> ${I.t('trackReverse')}</label></div>
            <div class="param-item"><label>${I.t('trackMinValue')}</label><input type="number" data-tprop="gradientMin" data-tid="${t.id}" value="${t.gradientMin!=null?t.gradientMin:0}" step="any"></div>
            <div class="param-item"><label>${I.t('trackMaxValue')}</label><input type="number" data-tprop="gradientMax" data-tid="${t.id}" value="${t.gradientMax!=null?t.gradientMax:1}" step="any"></div>
            <div class="param-item"><label>${I.t('legendDirection')}</label>
              <select data-tprop="legendOrientation" data-tid="${t.id}">
                <option value="horizontal" ${t.legendOrientation!=='vertical'?'selected':''}>${I.t('legendHorizontal')}</option>
                <option value="vertical" ${t.legendOrientation==='vertical'?'selected':''}>${I.t('legendVertical')}</option>
              </select></div>
            <div class="param-item"><label>${I.t('heatLegendTickInterval')}</label><input type="number" data-tprop="legendTickInterval" data-tid="${t.id}" value="${autoDisplay(t, 'legendTickInterval')}" step="any"></div>
            <div class="param-item"><label>${I.t('heatLegendTickCount')}</label><input type="number" data-tprop="legendTickCount" data-tid="${t.id}" value="${t.legendTickCount!=null?t.legendTickCount:3}" min="2" max="11" step="1"></div>
            <div class="param-item"><label>${I.t('heatLegendTickDecimals')}</label><input type="number" data-tprop="legendTickDecimals" data-tid="${t.id}" value="${t.legendTickDecimals!=null?t.legendTickDecimals:2}" min="0" max="6" step="1"></div>
            <div class="param-item"><label>${I.t('legendBarLengthLabel')}</label><input type="number" data-tprop="legendBarLength" data-tid="${t.id}" value="${t.legendBarLength>0?t.legendBarLength:''}" min="0" step="1" placeholder="80"></div>
            <div class="param-item"><label>${I.t('legendBarWidthLabel')}</label><input type="number" data-tprop="legendBarWidth" data-tid="${t.id}" value="${t.legendBarWidth>0?t.legendBarWidth:''}" min="0" step="1" placeholder="12"></div>
          </div>
          <div class="param-grid cols-4" style="${useCustom?'':'display:none;'}" data-customgrad="${t.id}">
${gradientEditor(t, stops)}
          </div>
        ` : ''}
        ${legendItemsSection}
`;
    } else if (t.type === 'colorstrip') {
      body = `
        <div class="param-grid cols-4">
          <div class="param-item"><label>${I.t('trackDataColumn')}</label><select data-tprop="column" data-tid="${t.id}">${colOpts(t.column)}</select></div>
          <div class="param-item"><label>${I.t('trackNameLabel')}</label><input type="text" data-tprop="name" data-tid="${t.id}" value="${escA(t.name)}" placeholder="${escA(trackNamePlaceholder(t))}"></div>
          <div class="param-item"><label>${I.t('trackMergeGroups')}</label>
            <select data-tprop="mergeGroups" data-tid="${t.id}"><option value="true" ${t.mergeGroups?'selected':''}>${I.t('trackMergeGroupsOn')}</option><option value="false" ${!t.mergeGroups?'selected':''}>${I.t('trackMergeGroupsOff')}</option></select></div>
          <div class="param-item"><label>${I.t('trackStripWidth')}</label><input type="number" data-tprop="width" data-tid="${t.id}" value="${widthVal(t)}" min="4" max="400" ${t.textAutoWidth?'disabled':''}></div>
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="textAutoWidth" data-tid="${t.id}" ${t.textAutoWidth?'checked':''}> ${I.t('trackTextAutoWidth')}</label></div>
          <div class="param-item"><label>${I.t('trackOffsetLabel')}</label><input type="number" data-tprop="offset" data-tid="${t.id}" value="${t.offset}" step="1"></div>
          <div class="param-item"><label>${I.t('trackBlockOpacity')}</label><input type="number" data-tprop="fillOpacity" data-tid="${t.id}" value="${t.fillOpacity!=null?t.fillOpacity:1}" min="0" max="1" step="0.05"></div>
        </div>
        ${subTitle(I.t('styleBoxTrackBorder'))}
        <div data-track-border-host></div>
        ${subTitle(I.t('trackColorText'))}
        <div class="param-grid cols-4">
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="showText" data-tid="${t.id}" ${t.showText ? 'checked' : ''}> ${I.t('trackShowText')}</label></div>
          <div class="param-item"><label>${I.t('trackTextOrientation')}</label>
            <select data-tprop="textOrientation" data-tid="${t.id}">
              <option value="horizontal" ${t.textOrientation !== 'vertical' ? 'selected' : ''}>${I.t('trackTextHorizontal')}</option>
              <option value="vertical" ${t.textOrientation === 'vertical' ? 'selected' : ''}>${I.t('trackTextVertical')}</option>
            </select></div>
          <div class="param-item"><label>${I.t('colorstripTextOffsetX')}</label><input type="number" data-tprop="colorstripTextOffsetX" data-tid="${t.id}" value="${t.colorstripTextOffsetX || 0}" step="1"></div>
          <div class="param-item"><label>${I.t('colorstripTextOffsetY')}</label><input type="number" data-tprop="colorstripTextOffsetY" data-tid="${t.id}" value="${t.colorstripTextOffsetY || 0}" step="1"></div>
        </div>
        <div data-track-text-host></div>
        <div class="style-box" style="margin-top:8px;">${styleBoxTitle('groupPaletteLabel')}<div data-track-palette-host></div></div>
        ${legendBlock(t)}`;
    } else if (t.type === 'binary') {
      const valOpts = `<option value="eq" ${t.binaryLogic==='eq'?'selected':''}>${I.t('optEq')}</option>
        <option value="ne" ${t.binaryLogic==='ne'?'selected':''}>${I.t('optNe')}</option>
        <option value="gt" ${t.binaryLogic==='gt'?'selected':''}>${I.t('optGt')}</option>
        <option value="gte" ${t.binaryLogic==='gte'?'selected':''}>${I.t('optGte')}</option>
        <option value="lt" ${t.binaryLogic==='lt'?'selected':''}>${I.t('optLt')}</option>
        <option value="lte" ${t.binaryLogic==='lte'?'selected':''}>${I.t('optLte')}</option>
        <option value="truthy" ${t.binaryLogic==='truthy'?'selected':''}>${I.t('optTruthy')}</option>
        <option value="falsy" ${t.binaryLogic==='falsy'?'selected':''}>${I.t('optFalsy')}</option>
        <option value="contains" ${t.binaryLogic==='contains'?'selected':''}>${I.t('optContains')}</option>
        <option value="startswith" ${t.binaryLogic==='startswith'?'selected':''}>${I.t('optStartsWith')}</option>
        <option value="endswith" ${t.binaryLogic==='endswith'?'selected':''}>${I.t('optEndsWith')}</option>`;
      body = `
        <div class="param-grid cols-4">
          <div class="param-item"><label>${I.t('trackDataColumn')}</label><select data-tprop="column" data-tid="${t.id}">${colOpts(t.column)}</select></div>
          <div class="param-item"><label>${I.t('trackNameLabel')}</label><input type="text" data-tprop="name" data-tid="${t.id}" value="${escA(t.name)}" placeholder="${escA(trackNamePlaceholder(t))}"></div>
          <div class="param-item"><label>${I.t('trackBinaryLogic')}</label><select data-tprop="binaryLogic" data-tid="${t.id}">${valOpts}</select></div>
          <div class="param-item"><label>${I.t('trackBinaryValue')}</label><input type="text" data-tprop="binaryValue" data-tid="${t.id}" value="${escA(t.binaryValue||'')}"></div>
          <div class="param-item"><label>${I.t('trackBinaryTrueColor')}</label><input type="color" data-tprop="binaryTrueColor" data-tid="${t.id}" value="${t.binaryTrueColor}"></div>
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="binaryShowFalse" data-tid="${t.id}" ${t.binaryShowFalse?'checked':''}> ${I.t('trackBinaryShowFalse')}</label></div>
          <div class="param-item"><label>${I.t('trackBinaryFalseColor')}</label><input type="color" data-tprop="binaryFalseColor" data-tid="${t.id}" value="${t.binaryFalseColor}"></div>
          <div class="param-item"><label>${I.t('trackOffsetLabel')}</label><input type="number" data-tprop="offset" data-tid="${t.id}" value="${t.offset}" step="1"></div>
        </div>
        ${subTitle(I.t('styleBoxTrackShape'))}
        <div data-track-shape-host></div>
        ${legendBlock(t)}`;
    } else if (t.type === 'heatstrip') {
      const useCustom = !!(t.gradientStops && t.gradientStops.length >= 2);
      const stops = useCustom ? t.gradientStops : defaultGradientStops(true);
      body = `
        <div class="param-grid cols-4">
          <div class="param-item"><label>${I.t('trackDataColumn')}</label><select data-tprop="column" data-tid="${t.id}">${colOpts(t.column)}</select></div>
          <div class="param-item"><label>${I.t('trackNameLabel')}</label><input type="text" data-tprop="name" data-tid="${t.id}" value="${escA(t.name)}" placeholder="${escA(trackNamePlaceholder(t))}"></div>
          <div class="param-item" style="grid-column: span 2;"><label>${I.t('trackContinuousPalette')}</label><div class="palette-slot" data-palette-continuous="${t.id}"></div></div>
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tcustom="${t.id}" ${useCustom?'checked':''}> ${I.t('trackCustomGradient')}</label></div>
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="showBorder" data-tid="${t.id}" ${t.showBorder!==false?'checked':''}> ${I.t('trackShowBorder')}</label></div>
          <div class="param-item"><label>${I.t('trackStripWidth')}</label><input type="number" data-tprop="width" data-tid="${t.id}" value="${widthVal(t)}" min="4" max="80"></div>
          <div class="param-item"><label>${I.t('trackOffsetLabel')}</label><input type="number" data-tprop="offset" data-tid="${t.id}" value="${t.offset}" step="1"></div>
        </div>
        ${subTitle(I.t('styleBoxTrackBorder'))}
        <div data-track-border-host></div>
        ${subTitle(I.t('trackColorSettings'))}
        <div class="param-grid cols-4">
          <div class="param-item"><label>${I.t('trackMinValue')}</label><input type="number" data-tprop="gradientMin" data-tid="${t.id}" value="${autoDisplay(t, 'gradientMin')}"></div>
          <div class="param-item"><label>${I.t('trackMaxValue')}</label><input type="number" data-tprop="gradientMax" data-tid="${t.id}" value="${autoDisplay(t, 'gradientMax')}"></div>
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="gradientReverse" data-tid="${t.id}" ${t.gradientReverse?'checked':''}> ${I.t('trackReverse')}</label></div>
        </div>
        <div class="param-grid cols-4" style="${useCustom?'':'display:none;'}" data-customgrad="${t.id}">
${gradientEditor(t, stops)}
        </div>
        ${heatValueOptions(t)}
        ${legendBlock(t, { heatLike: true })}`;
    } else if (t.type === 'bar') {
      body = `
        <div class="param-grid cols-4">
          <div class="param-item"><label>${I.t('trackDataColumn')}</label><select data-tprop="column" data-tid="${t.id}">${colOpts(t.column)}</select></div>
          <div class="param-item"><label>${I.t('trackNameLabel')}</label><input type="text" data-tprop="name" data-tid="${t.id}" value="${escA(t.name)}" placeholder="${escA(trackNamePlaceholder(t))}"></div>
          <div class="param-item"><label>${I.t('trackBarColor')}</label><input type="color" data-tprop="barColor" data-tid="${t.id}" value="${t.barColor}"></div>
          <div class="param-item"><label>${I.t('trackTrackLength')}</label><input type="number" data-tprop="width" data-tid="${t.id}" value="${widthVal(t)}" min="20" max="800"></div>
          <div class="param-item"><label>${I.t('trackBarWidth')}</label><input type="number" data-tprop="barWidth" data-tid="${t.id}" value="${t.barWidth||0}" min="0" max="40" placeholder="0"></div>
          <div class="param-item"><label>${I.t('trackOffsetLabel')}</label><input type="number" data-tprop="offset" data-tid="${t.id}" value="${t.offset}" step="1"></div>
          <div class="param-item"><label>${I.t('trackBarColorMode')}</label>
            <select data-tprop="barColorMode" data-tid="${t.id}">
              <option value="uniform" ${t.barColorMode!=='leafGroup'&&t.barColorMode!=='column'?'selected':''}>${I.t('trackBarColorModeUniform')}</option>
              <option value="leafGroup" ${t.barColorMode==='leafGroup'?'selected':''}>${I.t('trackBarColorModeLeafGroup')}</option>
              <option value="column" ${t.barColorMode==='column'?'selected':''}>${I.t('trackBarColorModeColumn')}</option>
            </select></div>
          <div class="param-item" style="${t.barColorMode==='column'?'':'display:none;'}"><label>${I.t('trackBarColorColumn')}</label><select data-tprop="barColorColumn" data-tid="${t.id}">${colOpts(t.barColorColumn)}</select></div>
          <div class="param-item"><label>${I.t('trackBarAxisValue')}</label><input type="number" data-tprop="barAxisValue" data-tid="${t.id}" value="${t.barAxisValue!=null?t.barAxisValue:0}" step="any"></div>
        </div>
        ${t.barColorMode==='column' ? `<div class="style-box" style="margin-top:8px;">${styleBoxTitle('groupPaletteLabel')}<div data-bar-palette-host></div></div>` : ''}
        ${subTitle(I.t('trackBarOutline'))}
        <div class="param-grid cols-4">
          <div class="param-item"><label>${I.t('trackBarOutlineColor')}</label><input type="color" data-tprop="barOutlineColor" data-tid="${t.id}" value="${t.barOutlineColor}"></div>
          <div class="param-item"><label>${I.t('trackBarOutlineWidth')}</label><input type="number" data-tprop="barOutlineWidth" data-tid="${t.id}" value="${t.barOutlineWidth}" min="0" max="6"></div>
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="barOutlineDashed" data-tid="${t.id}" ${t.barOutlineDashed?'checked':''}> ${I.t('trackBarOutlineDashed')}</label></div>
        </div>
        ${subTitle(I.t('trackBox'))}
        <div class="param-grid cols-4">
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="showBox" data-tid="${t.id}" ${t.showBox?'checked':''}> ${I.t('trackShowBox')}</label></div>
          <div class="param-item"><label>${I.t('trackBoxColor')}</label><input type="color" data-tprop="boxColor" data-tid="${t.id}" value="${t.boxColor||'#bbbbbb'}"></div>
          <div class="param-item"><label>${I.t('trackBoxWidth')}</label><input type="number" data-tprop="boxWidth" data-tid="${t.id}" value="${t.boxWidth||0.5}" min="0" max="6" step="0.1"></div>
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="boxDashed" data-tid="${t.id}" ${t.boxDashed?'checked':''}> ${I.t('trackBoxDashed')}</label></div>
        </div>
        ${subTitle(I.t('trackXAxis'))}
        <div class="param-grid cols-4">
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="showValues" data-tid="${t.id}" ${t.showValues?'checked':''}> ${I.t('trackShowTopValues')}</label></div>
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="showAxisNumbers" data-tid="${t.id}" ${t.showAxisNumbers!==false?'checked':''}> ${I.t('trackShowAxisTicks')}</label></div>
          <div class="param-item"><label>${I.t('trackMinValue')}</label><input type="number" data-tprop="axisMin" data-tid="${t.id}" value="${autoDisplay(t, 'axisMin')}"></div>
          <div class="param-item"><label>${I.t('trackMaxValue')}</label><input type="number" data-tprop="axisMax" data-tid="${t.id}" value="${autoDisplay(t, 'axisMax')}"></div>
          <div class="param-item"><label>${I.t('trackAxisInterval')}</label><input type="number" data-tprop="axisInterval" data-tid="${t.id}" value="${autoDisplay(t, 'axisInterval')}"></div>
        </div>
        ${subTitle(I.t('trackRefLine'))}<div style="margin-top:4px;"><button class="btn btn-outline" data-add-refline="${t.id}" type="button" style="padding:2px 8px;font-size:12px;">${I.t('trackAddRefLine')}</button></div>
        <div class="refline-list">
          ${(t.refLines||[]).map((rl, i) => `
            <div class="param-grid cols-4" style="margin-top:6px;">
              <div class="param-item"><label>${I.t('trackRefValue')}</label><input type="number" data-rlidx="${i}" data-rlprop="value" data-tid="${t.id}" value="${rl.value!=null?rl.value:''}"></div>
              <div class="param-item"><label>${I.t('trackRefColor')}</label><input type="color" data-rlidx="${i}" data-rlprop="color" data-tid="${t.id}" value="${rl.color||'#e74c3c'}"></div>
              <div class="param-item"><label>${I.t('trackRefWidth')}</label><input type="number" data-rlidx="${i}" data-rlprop="width" data-tid="${t.id}" value="${rl.width||1}" min="0.5" max="4" step="0.5"></div>
              <div class="param-item" style="align-self:end;display:flex;gap:4px;">
                <label class="mini-check"><input type="checkbox" data-rlidx="${i}" data-rlprop="dashed" data-tid="${t.id}" ${rl.dashed?'checked':''}> ${I.t('trackBarOutlineDashed')}</label>
                <button class="btn btn-outline" data-del-refline="${t.id}" data-rlidx="${i}" type="button" style="padding:2px 6px;font-size:12px;">×</button>
              </div>
            </div>`).join('')}
        </div>
        ${legendBlock(t)}`;
    } else if (t.type === 'text') {
      body = `
        <div class="param-grid cols-4">
          <div class="param-item"><label>${I.t('trackDataColumn')}</label><select data-tprop="column" data-tid="${t.id}">${colOpts(t.column)}</select></div>
          <div class="param-item"><label>${I.t('trackNameLabel')}</label><input type="text" data-tprop="name" data-tid="${t.id}" value="${escA(t.name)}" placeholder="${escA(trackNamePlaceholder(t))}"></div>
          <div class="param-item"><label>${I.t('trackAlign')}</label>
            <select data-tprop="textAlign" data-tid="${t.id}">
              <option value="left" ${t.textAlign==='left'?'selected':''}>${I.t('trackAlignLeft')}</option>
              <option value="center" ${t.textAlign==='center'?'selected':''}>${I.t('trackAlignCenter')}</option>
              <option value="right" ${t.textAlign==='right'?'selected':''}>${I.t('trackAlignRight')}</option>
            </select></div>
          <div class="param-item"><label>${I.t('trackOffsetLabel')}</label><input type="number" data-tprop="offset" data-tid="${t.id}" value="${t.offset}" step="1"></div>
        </div>
        <div class="style-box" style="margin-top:8px;">${styleBoxTitle('styleBoxTrackText')}<div data-track-text-host></div></div>
        <div class="style-box" style="margin-top:8px;">${styleBoxTitle('groupPaletteLabel')}<div data-track-palette-host></div></div>`;
    } else if (t.type === 'multisymbol') {
      const vals = TT.collectUniqueValues(t);
      body = `
        <div class="param-grid cols-4">
          <div class="param-item"><label>${I.t('trackMultiColHint')}</label><select data-tprop="column" data-tid="${t.id}">${colOpts(t.column||t.shapeColumn)}</select></div>
          <div class="param-item"><label>${I.t('trackNameLabel')}</label><input type="text" data-tprop="name" data-tid="${t.id}" value="${escA(t.name)}" placeholder="${escA(trackNamePlaceholder(t))}"></div>
          <div class="param-item"><label>${I.t('trackOffsetLabel')}</label><input type="number" data-tprop="offset" data-tid="${t.id}" value="${t.offset}" step="1"></div>
        </div>
        ${subTitle(I.t('styleBoxTrackShape'))}
        <div data-track-shape-host></div>
        ${vals.length ? `<div class="style-box" style="margin-top:8px;">${styleBoxTitle('trackShapeSettings')}<div data-track-shapemap-host></div></div>` : ''}
        <div class="style-box" style="margin-top:8px;">${styleBoxTitle('groupPaletteLabel')}<div data-track-palette-host></div></div>
        ${legendBlock(t)}`;
    } else if (t.type === 'stackedbar' || t.type === 'pie') {
      body = `
        <div class="param-grid cols-4">
          <div class="param-item" style="grid-column: span 2;"><label>${I.t('trackMultiColData')}</label>
            <div class="multi-col-checks" style="max-height:120px;overflow:auto;border:1px solid #ddd;border-radius:4px;padding:6px;">
              ${cols.map(c => `<label class="mini-check" style="display:block;padding:2px 0;"><input type="checkbox" data-tcol="${t.id}" data-cname="${escA(c)}" ${(t.columns||[]).includes(c)?'checked':''}> ${esc(c)}</label>`).join('')}
            </div>
          </div>
          <div class="param-item"><label>${I.t('trackNameLabel')}</label><input type="text" data-tprop="name" data-tid="${t.id}" value="${escA(t.name)}" placeholder="${escA(trackNamePlaceholder(t))}"></div>
          <div class="param-item"><label>${I.t('trackOffsetLabel')}</label><input type="number" data-tprop="offset" data-tid="${t.id}" value="${t.offset}" step="1"></div>
          ${t.type==='pie'?`<div class="param-item"><label>${I.t('trackPieRadius')}</label><input type="number" data-tprop="pieRadius" data-tid="${t.id}" value="${t.pieRadius||9}" min="2" max="40"></div>`:''}
          ${t.type==='stackedbar'?`
            <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="percentMode" data-tid="${t.id}" ${t.percentMode?'checked':''}> ${I.t('trackPercentMode')}</label></div>
            <div class="param-item"><label>${I.t('trackTrackLength')}</label><input type="number" data-tprop="width" data-tid="${t.id}" value="${widthVal(t)}" min="20" max="800"></div>
            <div class="param-item"><label>${I.t('trackBarWidth')}</label><input type="number" data-tprop="barWidth" data-tid="${t.id}" value="${t.barWidth||0}" min="0" max="40" placeholder="0"></div>
          `:''}
        </div>
        ${t.type==='stackedbar'?`
          ${subTitle(I.t('trackBox'))}
          <div class="param-grid cols-4">
            <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="showBox" data-tid="${t.id}" ${t.showBox?'checked':''}> ${I.t('trackShowBox')}</label></div>
            <div class="param-item"><label>${I.t('trackBoxColor')}</label><input type="color" data-tprop="boxColor" data-tid="${t.id}" value="${t.boxColor||'#bbbbbb'}"></div>
            <div class="param-item"><label>${I.t('trackBoxWidth')}</label><input type="number" data-tprop="boxWidth" data-tid="${t.id}" value="${t.boxWidth||0.5}" min="0" max="6" step="0.1"></div>
            <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="boxDashed" data-tid="${t.id}" ${t.boxDashed?'checked':''}> ${I.t('trackBoxDashed')}</label></div>
          </div>
          ${subTitle(I.t('trackXAxis'))}
          <div class="param-grid cols-4">
            <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="showAxisNumbers" data-tid="${t.id}" ${t.showAxisNumbers!==false?'checked':''}> ${I.t('trackShowAxisTicks')}</label></div>
            <div class="param-item"><label>${I.t('trackMinValue')}</label><input type="number" data-tprop="axisMin" data-tid="${t.id}" value="${autoDisplay(t, 'axisMin')}"></div>
            <div class="param-item"><label>${I.t('trackMaxValue')}</label><input type="number" data-tprop="axisMax" data-tid="${t.id}" value="${autoDisplay(t, 'axisMax')}"></div>
            <div class="param-item"><label>${I.t('trackAxisInterval')}</label><input type="number" data-tprop="axisInterval" data-tid="${t.id}" value="${autoDisplay(t, 'axisInterval')}"></div>
          </div>
        `:''}
        <div class="style-box" style="margin-top:8px;">${styleBoxTitle('groupPaletteLabel')}<div data-track-palette-host></div></div>
        ${legendBlock(t)}`;
    } else if (t.type === 'groupedbar') {
      body = `
        <div class="param-grid cols-4">
          <div class="param-item" style="grid-column: span 2;"><label>${I.t('trackMultiColData')}</label>
            <div class="multi-col-checks" style="max-height:120px;overflow:auto;border:1px solid #ddd;border-radius:4px;padding:6px;">
              ${cols.map(c => `<label class="mini-check" style="display:block;padding:2px 0;"><input type="checkbox" data-tcol="${t.id}" data-cname="${escA(c)}" ${(t.columns||[]).includes(c)?'checked':''}> ${esc(c)}</label>`).join('')}
            </div>
          </div>
          <div class="param-item"><label>${I.t('trackNameLabel')}</label><input type="text" data-tprop="name" data-tid="${t.id}" value="${escA(t.name)}" placeholder="${escA(trackNamePlaceholder(t))}"></div>
          <div class="param-item"><label>${I.t('trackOffsetLabel')}</label><input type="number" data-tprop="offset" data-tid="${t.id}" value="${t.offset}" step="1"></div>
          <div class="param-item"><label>${I.t('trackTrackLength')}</label><input type="number" data-tprop="width" data-tid="${t.id}" value="${widthVal(t)}" min="20" max="800"></div>
        </div>
        ${subTitle(I.t('trackBarOutline'))}
        <div class="param-grid cols-4">
          <div class="param-item"><label>${I.t('trackBarOutlineColor')}</label><input type="color" data-tprop="barOutlineColor" data-tid="${t.id}" value="${t.barOutlineColor}"></div>
          <div class="param-item"><label>${I.t('trackBarOutlineWidth')}</label><input type="number" data-tprop="barOutlineWidth" data-tid="${t.id}" value="${t.barOutlineWidth}" min="0" max="6"></div>
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="barOutlineDashed" data-tid="${t.id}" ${t.barOutlineDashed?'checked':''}> ${I.t('trackBarOutlineDashed')}</label></div>
        </div>
        ${subTitle(I.t('trackBox'))}
        <div class="param-grid cols-4">
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="showBox" data-tid="${t.id}" ${t.showBox?'checked':''}> ${I.t('trackShowBox')}</label></div>
          <div class="param-item"><label>${I.t('trackBoxColor')}</label><input type="color" data-tprop="boxColor" data-tid="${t.id}" value="${t.boxColor||'#bbbbbb'}"></div>
          <div class="param-item"><label>${I.t('trackBoxWidth')}</label><input type="number" data-tprop="boxWidth" data-tid="${t.id}" value="${t.boxWidth||0.5}" min="0" max="6" step="0.1"></div>
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="boxDashed" data-tid="${t.id}" ${t.boxDashed?'checked':''}> ${I.t('trackBoxDashed')}</label></div>
        </div>
        ${subTitle(I.t('trackXAxis'))}
        <div class="param-grid cols-4">
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="showAxisNumbers" data-tid="${t.id}" ${t.showAxisNumbers!==false?'checked':''}> ${I.t('trackShowAxisTicks')}</label></div>
          <div class="param-item"><label>${I.t('trackMinValue')}</label><input type="number" data-tprop="axisMin" data-tid="${t.id}" value="${autoDisplay(t, 'axisMin')}"></div>
          <div class="param-item"><label>${I.t('trackMaxValue')}</label><input type="number" data-tprop="axisMax" data-tid="${t.id}" value="${autoDisplay(t, 'axisMax')}"></div>
          <div class="param-item"><label>${I.t('trackAxisInterval')}</label><input type="number" data-tprop="axisInterval" data-tid="${t.id}" value="${autoDisplay(t, 'axisInterval')}"></div>
        </div>
        ${subTitle(I.t('trackRefLine'))}<div style="margin-top:4px;"><button class="btn btn-outline" data-add-refline="${t.id}" type="button" style="padding:2px 8px;font-size:12px;">${I.t('trackAddRefLine')}</button></div>
        <div class="refline-list">
          ${(t.refLines||[]).map((rl, i) => `
            <div class="param-grid cols-4" style="margin-top:6px;">
              <div class="param-item"><label>${I.t('trackRefValue')}</label><input type="number" data-rlidx="${i}" data-rlprop="value" data-tid="${t.id}" value="${rl.value!=null?rl.value:''}"></div>
              <div class="param-item"><label>${I.t('trackRefColor')}</label><input type="color" data-rlidx="${i}" data-rlprop="color" data-tid="${t.id}" value="${rl.color||'#e74c3c'}"></div>
              <div class="param-item"><label>${I.t('trackRefWidth')}</label><input type="number" data-rlidx="${i}" data-rlprop="width" data-tid="${t.id}" value="${rl.width||1}" min="0.5" max="4" step="0.5"></div>
              <div class="param-item" style="align-self:end;display:flex;gap:4px;">
                <label class="mini-check"><input type="checkbox" data-rlidx="${i}" data-rlprop="dashed" data-tid="${t.id}" ${rl.dashed?'checked':''}> ${I.t('trackBarOutlineDashed')}</label>
                <button class="btn btn-outline" data-del-refline="${t.id}" data-rlidx="${i}" type="button" style="padding:2px 6px;font-size:12px;">×</button>
              </div>
            </div>`).join('')}
        </div>
        <div class="style-box" style="margin-top:8px;">${styleBoxTitle('groupPaletteLabel')}<div data-track-palette-host></div></div>
        ${legendBlock(t)}`;
    } else if (t.type === 'bubble') {
      const fixedMode = (t.bubbleSizeMode === 'fixed');
      body = `
        <div class="param-grid cols-4">
          <div class="param-item" style="grid-column: span 2;"><label>${I.t('trackMultiColData')}</label>
            <div class="multi-col-checks" style="max-height:120px;overflow:auto;border:1px solid #ddd;border-radius:4px;padding:6px;">
              ${cols.map(c => `<label class="mini-check" style="display:block;padding:2px 0;"><input type="checkbox" data-tcol="${t.id}" data-cname="${escA(c)}" ${(t.columns||[]).includes(c)?'checked':''}> ${esc(c)}</label>`).join('')}
            </div>
          </div>
          <div class="param-item"><label>${I.t('trackNameLabel')}</label><input type="text" data-tprop="name" data-tid="${t.id}" value="${escA(t.name)}" placeholder="${escA(trackNamePlaceholder(t))}"></div>
          <div class="param-item"><label>${I.t('trackOffsetLabel')}</label><input type="number" data-tprop="offset" data-tid="${t.id}" value="${t.offset}" step="1"></div>
          <div class="param-item"><label>${I.t('bubbleCellWidth')}</label><input type="number" data-tprop="cellWidth" data-tid="${t.id}" value="${t.cellWidth||24}" min="4" max="200"></div>
          <div class="param-item"><label>${I.t('bubbleCellGap')}</label><input type="number" data-tprop="cellGap" data-tid="${t.id}" value="${t.cellGap||0}" min="0" max="80"></div>
        </div>
        ${subTitle(I.t('styleBoxTrackShape'))}
        <div data-track-shape-host></div>
        ${subTitle(I.t('bubbleSizeTitle'))}
        <div class="param-grid cols-4">
          <div class="param-item"><label>${I.t('bubbleSizeMode')}</label>
            <select data-tprop="bubbleSizeMode" data-tid="${t.id}">
              <option value="auto" ${!fixedMode?'selected':''}>${I.t('bubbleSizeAuto')}</option>
              <option value="fixed" ${fixedMode?'selected':''}>${I.t('bubbleSizeFixed')}</option>
            </select></div>
          <div class="param-item" style="${fixedMode?'display:none;':''}"><label>${I.t('bubbleMinSize')}</label><input type="number" data-tprop="bubbleMinSize" data-tid="${t.id}" value="${t.bubbleMinSize||2}" min="1" max="60" step="0.5"></div>
          <div class="param-item" style="${fixedMode?'display:none;':''}"><label>${I.t('bubbleMaxSize')}</label><input type="number" data-tprop="bubbleMaxSize" data-tid="${t.id}" value="${t.bubbleMaxSize||10}" min="1" max="60" step="0.5"></div>
          <div class="param-item" style="${fixedMode?'':'display:none;'}"><label>${I.t('bubbleFixedSize')}</label><input type="number" data-tprop="bubbleFixedSize" data-tid="${t.id}" value="${t.bubbleFixedSize||5}" min="1" max="60" step="0.5"></div>
          <div class="param-item"><label>${I.t('trackMinValue')}</label><input type="number" data-tprop="bubbleMin" data-tid="${t.id}" value="${autoDisplay(t, 'bubbleMin')}"></div>
          <div class="param-item"><label>${I.t('trackMaxValue')}</label><input type="number" data-tprop="bubbleMax" data-tid="${t.id}" value="${autoDisplay(t, 'bubbleMax')}"></div>
        </div>
        ${subTitle(I.t('bubbleValuesTitle'))}
        <div class="param-grid cols-4">
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="bubbleShowValues" data-tid="${t.id}" ${t.bubbleShowValues?'checked':''}> ${I.t('bubbleShowValues')}</label></div>
          <div class="param-item"><label>${I.t('bubbleValueFontSize')}</label><input type="number" data-tprop="bubbleValueFontSize" data-tid="${t.id}" value="${t.bubbleValueFontSize||9}" min="5" max="30"></div>
          <div class="param-item"><label>${I.t('bubbleValueColor')}</label><input type="color" data-tprop="bubbleValueColor" data-tid="${t.id}" value="${t.bubbleValueColor||'#333333'}"></div>
          <div class="param-item"><label>${I.t('bubbleValueDecimals')}</label><input type="number" data-tprop="bubbleValueDecimals" data-tid="${t.id}" value="${t.bubbleValueDecimals!=null?t.bubbleValueDecimals:2}" min="0" max="6"></div>
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="bubbleValueBold" data-tid="${t.id}" ${t.bubbleValueBold!==false?'checked':''}> ${I.t('bubbleValueBold')}</label></div>
        </div>
        ${subTitle(I.t('bubbleGridTitle'))}
        <div class="param-grid cols-4">
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="bubbleShowGrid" data-tid="${t.id}" ${t.bubbleShowGrid?'checked':''}> ${I.t('bubbleShowGrid')}</label></div>
          <div class="param-item"><label>${I.t('bubbleGridColor')}</label><input type="color" data-tprop="bubbleGridColor" data-tid="${t.id}" value="${t.bubbleGridColor||'#dddddd'}"></div>
          <div class="param-item"><label>${I.t('bubbleGridWidth')}</label><input type="number" data-tprop="bubbleGridWidth" data-tid="${t.id}" value="${t.bubbleGridWidth||1}" min="0.5" max="4" step="0.5"></div>
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="bubbleGridDashed" data-tid="${t.id}" ${t.bubbleGridDashed?'checked':''}> ${I.t('bubbleGridDashed')}</label></div>
        </div>
        ${subTitle(I.t('bubbleBgShow'))}
        <div class="param-grid cols-4">
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="bubbleBgShow" data-tid="${t.id}" ${t.bubbleBgShow?'checked':''}> ${I.t('bubbleBgShow')}</label></div>
          <div class="param-item"><label>${I.t('bubbleBgColor')}</label><input type="color" data-tprop="bubbleBgColor" data-tid="${t.id}" value="${t.bubbleBgColor||'#f0f4f8'}"></div>
          <div class="param-item"><label>${I.t('bubbleBgOpacity')}</label><input type="number" data-tprop="bubbleBgOpacity" data-tid="${t.id}" value="${t.bubbleBgOpacity!=null?t.bubbleBgOpacity:0.6}" min="0" max="1" step="0.05"></div>
          <div class="param-item"><label>${I.t('bubbleBgBorderWidth')}</label><input type="number" data-tprop="bubbleBgBorderWidth" data-tid="${t.id}" value="${t.bubbleBgBorderWidth!=null?t.bubbleBgBorderWidth:0}" min="0" max="12" step="0.5" placeholder="0"></div>
          <div class="param-item"><label>${I.t('bubbleBgBorderColor')}</label><input type="color" data-tprop="bubbleBgBorderColor" data-tid="${t.id}" value="${t.bubbleBgBorderColor||'#b9c6d2'}"></div>
        </div>
        ${subTitle(I.t('multiheatmapColLabelsTitle'))}
        <div class="param-grid cols-4">
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="showColLabels" data-tid="${t.id}" ${t.showColLabels!==false?'checked':''}> ${I.t('multiheatmapShowColLabels')}</label></div>
          <div class="param-item"><label>${I.t('multiheatmapColLabelFontSize')}</label><input type="number" data-tprop="colLabelFontSize" data-tid="${t.id}" value="${t.colLabelFontSize||10}" min="6" max="30"></div>
          <div class="param-item"><label>${I.t('multiheatmapColLabelColor')}</label><input type="color" data-tprop="colLabelColor" data-tid="${t.id}" value="${t.colLabelColor||'#333333'}"></div>
          <div class="param-item"><label>${I.t('multiheatmapColLabelOffset')}</label><input type="number" data-tprop="colLabelOffset" data-tid="${t.id}" value="${t.colLabelOffset||6}" step="1"></div>
          <div class="param-item"><label>${I.t('multiheatmapColLabelOrientation')}</label>
            <select data-tprop="colLabelOrientation" data-tid="${t.id}">
              <option value="vertical" ${(t.colLabelOrientation||'vertical')==='vertical'?'selected':''}>${I.t('multiheatmapColLabelVertical')}</option>
              <option value="horizontal" ${t.colLabelOrientation==='horizontal'?'selected':''}>${I.t('multiheatmapColLabelHorizontal')}</option>
            </select></div>
        </div>
        <div class="style-box" style="margin-top:8px;">${styleBoxTitle('groupPaletteLabel')}<div data-track-palette-host></div></div>
        ${legendBlock(t)}`;
    } else if (t.type === 'connect') {
      const headers = t.connectHeaders || [];
      const rawRows = t._connectRawRows || [];
      const dataText = (function() {
        if (!headers.length || !rawRows.length) return '';
        const lines = [headers.join('\t')];
        rawRows.forEach(row => {
          lines.push(headers.map(h => String(row[h] == null ? '' : row[h])).join('\t'));
        });
        return lines.join('\n');
      })();
      const colorColOpts = headers
        .map(h => `<option value="${escA(h)}" ${h===t.connectColorColumn?'selected':''}>${esc(h)}</option>`).join('');
      body = `
        <div class="param-grid cols-4">
          <div class="param-item"><label>${I.t('trackNameLabel')}</label><input type="text" data-tprop="name" data-tid="${t.id}" value="${escA(t.name)}" placeholder="${escA(trackNamePlaceholder(t))}"></div>
          <div class="param-item"><label>${I.t('connectSourceCol')}</label>
            <select data-tprop="connectSourceColumn" data-tid="${t.id}">
              <option value="">${I.t('colPlaceholder')}</option>
              ${headers.map(h => `<option value="${escA(h)}" ${h===t.connectSourceColumn?'selected':''}>${esc(h)}</option>`).join('')}
            </select></div>
          <div class="param-item"><label>${I.t('connectTargetCol')}</label>
            <select data-tprop="connectTargetColumn" data-tid="${t.id}">
              <option value="">${I.t('colPlaceholder')}</option>
              ${headers.map(h => `<option value="${escA(h)}" ${h===t.connectTargetColumn?'selected':''}>${esc(h)}</option>`).join('')}
            </select></div>
          <div class="param-item"><label>${I.t('connectColorCol')}</label>
            <select data-tprop="connectColorColumn" data-tid="${t.id}">
              <option value="" ${!t.connectColorColumn?'selected':''}>${I.t('connectColorUniform')}</option>
              ${colorColOpts}
            </select></div>
          <div class="param-item"><label>${I.t('trackTrackLength')}</label><input type="number" data-tprop="width" data-tid="${t.id}" value="${widthVal(t)}" min="10" max="400"></div>
          <div class="param-item"><label>${I.t('trackLineWidth')}</label><input type="number" data-tprop="lineWidth" data-tid="${t.id}" value="${t.lineWidth||1}" min="0.1" max="10" step="0.1"></div>
          <div class="param-item"><label>${I.t('trackLineOpacity')}</label><input type="number" data-tprop="lineOpacity" data-tid="${t.id}" value="${t.lineOpacity!=null?t.lineOpacity:0.6}" min="0" max="1" step="0.05"></div>
          <div class="param-item"><label>${I.t('trackLineStyle')}</label>
            <select data-tprop="lineStyle" data-tid="${t.id}">
              <option value="solid" ${t.lineStyle!=='dashed'?'selected':''}>${I.t('styleLineSolid')}</option>
              <option value="dashed" ${t.lineStyle==='dashed'?'selected':''}>${I.t('styleLineDashed')}</option>
            </select></div>
          <div class="param-item"><label>${I.t('connectOffsetLabel')}</label>
            <input type="number" data-tconnect-offset data-tid="${t.id}"
                   value="${(C.state.mode === 'circular' ? (t.connectOffset||0) : (t.connectOffsetRect||0))}" step="1"
                   title="${I.t('connectOffsetHint')}"></div>
          <div class="param-item"><label>${I.t('connectCurveInsetLabel')}</label>
            <input type="number" data-tprop="curveInset" data-tid="${t.id}"
                   value="${autoDisplay(t, 'curveInset')}"
                   min="0" max="1" step="0.05"
                   title="${I.t('connectCurveInsetHint')}"></div>
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="connectReverse" data-tid="${t.id}" ${t.connectReverse?'checked':''}> ${I.t('connectReverseLabel')}</label></div>
          <div class="param-item"><label>${I.t('connectArrowLabel')}</label>
            <select data-tprop="connectArrow" data-tid="${t.id}">
              <option value="off" ${((t.connectArrow||'off')==='off')?'selected':''}>${I.t('connectArrowOff')}</option>
              <option value="single" ${t.connectArrow==='single'?'selected':''}>${I.t('connectArrowSingle')}</option>
              <option value="both" ${t.connectArrow==='both'?'selected':''}>${I.t('connectArrowBoth')}</option>
            </select></div>
        </div>
        <div class="style-box" style="margin-top:8px;">
          <div class="style-box-title">${I.t('connectDataTitle')}</div>
          <textarea data-connect-textarea="${t.id}" rows="6" class="import-text" spellcheck="false" placeholder="${escA(I.t('connectDataPlaceholder'))}" style="width:100%;font-family:Consolas,monospace;font-size:12px;box-sizing:border-box;">${escA(dataText)}</textarea>
          <div class="info-box" style="margin-top:6px;font-size:12px;line-height:1.6;">${I.t('connectHint')}</div>
          <div class="btn-group" style="margin-top:6px;">
            <button class="btn" data-connect-apply="${t.id}" type="button">${I.t('connectApplyBtn')}</button>
            <button class="btn" data-connect-genrandom="${t.id}" type="button">${I.t('connectGenRandomBtn')}</button>
            <button class="btn btn-outline" data-connect-upload="${t.id}" type="button">${I.t('connectUploadBtn')}</button>
            <input type="file" data-connect-file="${t.id}" accept=".csv,.tsv,.txt" style="display:none;">
          </div>
        </div>
        <div class="style-box" style="margin-top:8px;">${styleBoxTitle('groupPaletteLabel')}<div data-track-palette-host></div></div>
        ${legendBlock(t)}`;
    } else if (t.type === 'multiheatmap') {
      const useCustom = !!(t.gradientStops && t.gradientStops.length >= 2);
      const stops = useCustom ? t.gradientStops : defaultGradientStops(true);
      body = `
        <div class="param-grid cols-4">
          <div class="param-item" style="grid-column: span 2;"><label>${I.t('trackMultiColData')}</label>
            <div class="multi-col-checks" style="max-height:120px;overflow:auto;border:1px solid #ddd;border-radius:4px;padding:6px;">
              ${cols.map(c => `<label class="mini-check" style="display:block;padding:2px 0;"><input type="checkbox" data-tcol="${t.id}" data-cname="${escA(c)}" ${(t.columns||[]).includes(c)?'checked':''}> ${esc(c)}</label>`).join('')}
            </div>
          </div>
          <div class="param-item"><label>${I.t('trackNameLabel')}</label><input type="text" data-tprop="name" data-tid="${t.id}" value="${escA(t.name)}" placeholder="${escA(trackNamePlaceholder(t))}"></div>
          <div class="param-item"><label>${I.t('trackOffsetLabel')}</label><input type="number" data-tprop="offset" data-tid="${t.id}" value="${t.offset}" step="1"></div>
          <div class="param-item" style="grid-column: span 2;"><label>${I.t('trackContinuousPalette')}</label><div class="palette-slot" data-palette-continuous="${t.id}"></div></div>
          <div class="param-item"><label>${I.t('trackHeatCellWidth')}</label><input type="number" data-tprop="cellWidth" data-tid="${t.id}" value="${t.cellWidth||20}" min="4" max="200"></div>
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="showBorder" data-tid="${t.id}" ${t.showBorder!==false?'checked':''}> ${I.t('trackShowBorder')}</label></div>
        </div>
        ${subTitle(I.t('styleBoxTrackBorder'))}
        <div data-track-border-host></div>
        ${subTitle(I.t('multiheatmapColLabelsTitle'))}
        <div class="param-grid cols-4">
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="showColLabels" data-tid="${t.id}" ${t.showColLabels!==false?'checked':''}> ${I.t('multiheatmapShowColLabels')}</label></div>
          <div class="param-item"><label>${I.t('multiheatmapColLabelFontSize')}</label><input type="number" data-tprop="colLabelFontSize" data-tid="${t.id}" value="${t.colLabelFontSize||10}" min="6" max="30"></div>
          <div class="param-item"><label>${I.t('multiheatmapColLabelColor')}</label><input type="color" data-tprop="colLabelColor" data-tid="${t.id}" value="${t.colLabelColor||'#333333'}"></div>
          <div class="param-item"><label>${I.t('multiheatmapColLabelOffset')}</label><input type="number" data-tprop="colLabelOffset" data-tid="${t.id}" value="${t.colLabelOffset||6}" step="1"></div>
          <div class="param-item"><label>${I.t('multiheatmapColLabelOrientation')}</label>
            <select data-tprop="colLabelOrientation" data-tid="${t.id}">
              <option value="vertical" ${(t.colLabelOrientation||'vertical')==='vertical'?'selected':''}>${I.t('multiheatmapColLabelVertical')}</option>
              <option value="horizontal" ${t.colLabelOrientation==='horizontal'?'selected':''}>${I.t('multiheatmapColLabelHorizontal')}</option>
            </select></div>
        </div>
        ${subTitle(I.t('trackColorSettings'))}
        <div class="param-grid cols-4">
          <div class="param-item"><label>${I.t('trackMinValue')}</label><input type="number" data-tprop="gradientMin" data-tid="${t.id}" value="${autoDisplay(t, 'gradientMin')}"></div>
          <div class="param-item"><label>${I.t('trackMaxValue')}</label><input type="number" data-tprop="gradientMax" data-tid="${t.id}" value="${autoDisplay(t, 'gradientMax')}"></div>
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tprop="gradientReverse" data-tid="${t.id}" ${t.gradientReverse?'checked':''}> ${I.t('trackReverse')}</label></div>
          <div class="param-item"><label class="mini-check"><input type="checkbox" data-tcustom="${t.id}" ${useCustom?'checked':''}> ${I.t('trackCustomGradient')}</label></div>
        </div>
        <div class="param-grid cols-4" style="${useCustom?'':'display:none;'}" data-customgrad="${t.id}">
${gradientEditor(t, stops)}
        </div>
        ${heatValueOptions(t)}
        ${legendBlock(t, { heatLike: true })}`;
    }

    return `
      <div class="track-item" data-track-id="${t.id}">
        <div class="track-header" draggable="true">
          <span class="track-drag-handle" title="${I.t('trackDragHint')}">⋮⋮</span>
          <span class="track-title">${esc(typeLabel)}${I.t('trackTitleSep')}${esc(t.name||I.t('trackUntitled'))}</span>
          <button class="track-toggle" data-tid="${t.id}" type="button">${t.collapsed?'▼':'▲'}</button>
          <button class="track-remove" data-tid="${t.id}" type="button">×</button>
        </div>
        <div class="track-body" style="${t.collapsed?'display:none;':''}">${body}</div>
      </div>`;
  }).join('');

  organizeTrackPanels(box);

  box.querySelectorAll('.multi-col-checks').forEach((el, i) => {
    if (savedMultiColScroll[i] != null) el.scrollTop = savedMultiColScroll[i];
  });

  box.querySelectorAll('[data-tprop]').forEach(el => {
    el.addEventListener('input', e => {
      const id = Number(el.dataset.tid);
      const prop = el.dataset.tprop;
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      let v;
      if (el.type === 'checkbox') v = el.checked;
      else if (el.type === 'number') v = el.value === '' ? null : Number(el.value);
      else if (prop === 'mergeGroups') v = el.value === 'true';
      else v = el.value;
      const patch = { [prop]: v };
      if ((prop === 'column' || prop === 'shapeColumn') && v && !t.name) patch.name = v;
      if (prop === 'connectColorColumn' || prop === 'connectSourceColumn' || prop === 'connectTargetColumn') {
        t[prop] = v;
        global.TreeTracks.refreshTrackData(t);
        global.TreeRenderer.draw();
        setTimeout(() => refreshTrackList(container), 0);
        return;
      }
      TT.updateCustomTrack(id, patch);
      global.TreeRenderer.draw();
      // 图例标题留空时，占位提示随轨道名称实时变化
      if (prop === 'name') {
        const ph = legendTitlePlaceholder(t);
        box.querySelectorAll('input[data-tprop="legendTitle"][data-tid="' + id + '"]').forEach(el => { el.placeholder = ph; });
      }
      if (prop === 'column' || prop === 'shapeColumn' || prop === 'colorColumn'
          || prop === 'featureColumn' || prop === 'featureLengthColumn'
          || prop === 'textAutoWidth' || prop === 'barColorMode' || prop === 'barColorColumn'
          || prop === 'textOrientation' || prop === 'showText' || prop === 'legendOrientation' || prop === 'legendMode' || prop === 'heatNormalize'
          || prop === 'bubbleSizeMode' || prop === 'bubbleBgShow'
          || prop === 'featureInputMode' || prop === 'featureBaselineRect'
          || prop === 'featureArrow'
          || prop === 'featureLinkEnable' || prop === 'featureLinkColorMode'
          || prop === 'geneInputMode' || prop === 'geneOutlineMode' || prop === 'geneColumn'
          || prop === 'msaInputMode' || prop === 'msaColumn' || prop === 'msaSeqType' || prop === 'msaColorMode' || prop === 'msaColorSource' || prop === 'msaScheme' || prop === 'msaRefMode' || prop === 'msaRefName' || prop === 'msaRefIgnoreGaps' || prop === 'msaRefThreshold' || prop === 'msaPalette') {
        setTimeout(() => refreshTrackList(container), 0);
      }
    });
  });
  box.querySelectorAll('[data-tcolor]').forEach(el => {
    el.addEventListener('input', e => {
      const id = Number(el.dataset.tcolor);
      const val = el.dataset.cval;
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      t.customColors = t.customColors || {};
      t.customColors[val] = el.value;
      t._colorCache = null; t._barColorMap = null;
      global.TreeRenderer.draw();
    });
  });
  box.querySelectorAll('[data-tdelcolor]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      const id = Number(el.dataset.tdelcolor);
      const val = el.dataset.cval;
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      t.excludedValues = t.excludedValues || [];
      if (!t.excludedValues.includes(val)) t.excludedValues.push(val);
      if (t.customColors) delete t.customColors[val];
      t._colorCache = null; t._barColorMap = null;
      refreshTrackList(container);
      global.TreeRenderer.draw();
    });
  });
  box.querySelectorAll('[data-tcustom]').forEach(el => {
    el.addEventListener('change', e => {
      const id = Number(el.dataset.tcustom);
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      if (el.checked) {
        TT.updateCustomTrack(id, { gradientStops: defaultGradientStops(true) });
      } else TT.updateCustomTrack(id, { gradientStops: null });
      refreshTrackList(container);
      global.TreeRenderer.draw();
    });
  });
  box.querySelectorAll('[data-tgrad]').forEach(el => {
    el.addEventListener('input', e => {
      const id = Number(el.dataset.tid);
      const idx = Number(el.dataset.tgrad);
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      const cur = (t.gradientStops && t.gradientStops.length >= 2) ? t.gradientStops.slice() : defaultGradientStops(true);
      cur[idx] = e.target.value;
      t.gradientStops = cur;
      global.TreeRenderer.draw();
    });
  });
  box.querySelectorAll('[data-tmode]').forEach(el => {
    el.addEventListener('change', e => {
      const id = Number(el.dataset.tmode);
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      const cur = (t.gradientStops && t.gradientStops.length >= 2) ? t.gradientStops.slice() : defaultGradientStops(true);
      let next;
      if (e.target.value === 'two') {
        // 仍是默认三色（蓝白红）时，切到两色给默认白红
        if (sameStops(cur, GRAD_DEFAULT_THREE)) next = defaultGradientStops(false);
        else next = cur.length >= 3 ? [cur[0], cur[cur.length - 1]] : cur.slice(0, 2);
      } else if (cur.length >= 3) {
        next = cur.slice(0, 3);
      } else if (sameStops(cur, GRAD_DEFAULT_TWO)) {
        // 仍是默认两色（白红）时，切到三色给默认蓝白红
        next = defaultGradientStops(true);
      } else {
        next = [cur[0], global.TreePalette.mixColor(cur[0], cur[1], 0.5), cur[1]];
      }
      t.gradientStops = next;
      refreshTrackList(container);
      global.TreeRenderer.draw();
    });
  });
  box.querySelectorAll('[data-tcol]').forEach(el => {
    el.addEventListener('change', e => {
      const id = Number(el.dataset.tcol);
      const cname = el.dataset.cname;
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      const set = new Set(t.columns || []);
      if (el.checked) set.add(cname); else set.delete(cname);
      t.columns = [...set];
      TT.updateCustomTrack(id, { columns: t.columns });
      global.TreeRenderer.draw();
      refreshTrackList(container);
    });
  });
  box.querySelectorAll('[data-tcolcolor]').forEach(el => {
    el.addEventListener('input', e => {
      const id = Number(el.dataset.tcolcolor);
      const cname = el.dataset.cname;
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      t.columnColors = t.columnColors || {};
      t.columnColors[cname] = el.value;
      global.TreeRenderer.draw();
    });
  });
  box.querySelectorAll('[data-tdelcolcolor]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      const id = Number(el.dataset.tdelcolcolor);
      const cname = el.dataset.cname;
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      if (Array.isArray(t.columns)) {
        t.columns = t.columns.filter(c => c !== cname);
        TT.updateCustomTrack(id, { columns: t.columns });
      }
      if (t.columnColors) delete t.columnColors[cname];
      refreshTrackList(container);
      global.TreeRenderer.draw();
    });
  });
  box.querySelectorAll('[data-add-refline]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.addRefline);
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      t.refLines = t.refLines || [];
      t.refLines.push({ value: 1, color: '#e74c3c', width: 1, dashed: true });
      refreshTrackList(container);
      global.TreeRenderer.draw();
    });
  });
  box.querySelectorAll('[data-del-refline]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.delRefline);
      const idx = Number(btn.dataset.rlidx);
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      t.refLines.splice(idx, 1);
      refreshTrackList(container);
      global.TreeRenderer.draw();
    });
  });
  box.querySelectorAll('[data-rlprop]').forEach(el => {
    el.addEventListener('input', e => {
      const id = Number(el.dataset.tid);
      const idx = Number(el.dataset.rlidx);
      const prop = el.dataset.rlprop;
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      const rl = t.refLines[idx];
      if (!rl) return;
      if (el.type === 'checkbox') rl[prop] = el.checked;
      else if (el.type === 'number') rl[prop] = el.value === '' ? null : Number(el.value);
      else rl[prop] = el.value;
      global.TreeRenderer.draw();
    });
  });
  box.querySelectorAll('.track-toggle').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      toggleTrackAccordion(container, Number(btn.dataset.tid));
    });
  });
  box.querySelectorAll('.track-remove').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      TT.removeCustomTrack(Number(btn.dataset.tid));
      refreshTrackList(container);
      global.TreeRenderer.draw();
    });
  });
  box.querySelectorAll('.track-header').forEach(hdr => {
    hdr.style.cursor = 'pointer';
    hdr.addEventListener('click', e => {
      if (e.target.closest('.track-remove')) return;
      const tid = Number(hdr.querySelector('.track-toggle')?.dataset.tid);
      if (!Number.isFinite(tid)) return;
      toggleTrackAccordion(container, tid);
    });
  });

  let dragSrcId = null;
  box.querySelectorAll('.track-header').forEach(header => {
    const item = header.closest('.track-item');
    if (!item) return;
    header.addEventListener('dragstart', e => {
      if (e.target.closest('button')) { e.preventDefault(); return; }
      const tid = Number(item.dataset.trackId);
      if (!Number.isFinite(tid)) return;
      dragSrcId = tid;
      item.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
      try { e.dataTransfer.setData('text/plain', String(dragSrcId)); } catch (_) {}
    });
    header.addEventListener('dragend', () => {
      dragSrcId = null;
      box.querySelectorAll('.track-item').forEach(i => i.classList.remove('dragging', 'drag-over-top', 'drag-over-bottom'));
    });
  });
  box.querySelectorAll('.track-item').forEach(item => {
    item.addEventListener('dragover', e => {
      if (!dragSrcId) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      const tgtId = Number(item.dataset.trackId);
      if (tgtId === dragSrcId) return;
      const rect = item.getBoundingClientRect();
      const isTop = e.clientY < rect.top + rect.height / 2;
      item.classList.toggle('drag-over-top', isTop);
      item.classList.toggle('drag-over-bottom', !isTop);
    });
    item.addEventListener('dragleave', e => {
      if (item.contains(e.relatedTarget)) return;
      item.classList.remove('drag-over-top', 'drag-over-bottom');
    });
    item.addEventListener('drop', e => {
      e.preventDefault();
      item.classList.remove('drag-over-top', 'drag-over-bottom');
      const tgtId = Number(item.dataset.trackId);
      if (!dragSrcId || tgtId === dragSrcId) { dragSrcId = null; return; }
      const arr = TT.tracks;
      const srcIdx = arr.findIndex(x => x.id === dragSrcId);
      const tgtIdx = arr.findIndex(x => x.id === tgtId);
      if (srcIdx < 0 || tgtIdx < 0) { dragSrcId = null; return; }
      const rect = item.getBoundingClientRect();
      const isTop = e.clientY < rect.top + rect.height / 2;
      const [moved] = arr.splice(srcIdx, 1);
      let insertIdx = tgtIdx;
      if (srcIdx < tgtIdx) insertIdx -= 1;
      if (!isTop) insertIdx += 1;
      arr.splice(insertIdx, 0, moved);
      dragSrcId = null;
      refreshTrackList(container);
      global.TreeRenderer.draw();
    });
  });

  box.querySelectorAll('[data-trestore-excluded]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault(); e.stopPropagation();
      const id = Number(btn.dataset.trestoreExcluded);
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      t.excludedValues = [];
      t._colorCache = null; t._barColorMap = null;
      refreshTrackList(container);
      global.TreeRenderer.draw();
    });
  });

  box.querySelectorAll('textarea[data-gene-textarea]').forEach(ta => {
    ta.addEventListener('input', () => {
      const t = TT.tracks.find(x => x.id === Number(ta.dataset.geneTextarea));
      if (t) t.geneRaw = ta.value;
    });
  });
  const geneApply = (id, text) => {
    const t = TT.tracks.find(x => x.id === id);
    if (!t) return;
    TT.applyGeneText(t, text);
    global.TreeRenderer.draw();
    refreshTrackList(container);
  };
  box.querySelectorAll('[data-gene-apply]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.geneApply);
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      const ta = box.querySelector(`textarea[data-gene-textarea="${id}"]`);
      geneApply(id, ta ? ta.value : t.geneRaw);
    });
  });
  box.querySelectorAll('[data-gene-sample]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.geneSample);
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      const text = TT.generateGeneExample();
      const ta = box.querySelector(`textarea[data-gene-textarea="${id}"]`);
      if (ta) ta.value = text;
      geneApply(id, text);
    });
  });
  box.querySelectorAll('[data-gene-upload]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.geneUpload);
      const inp = box.querySelector(`input[type="file"][data-gene-file="${id}"]`);
      if (inp) inp.click();
    });
  });
  box.querySelectorAll('input[type="file"][data-gene-file]').forEach(inp => {
    inp.addEventListener('change', () => {
      const id = Number(inp.dataset.geneFile);
      const f = inp.files && inp.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = ev => {
        const text = String(ev.target.result || '');
        const ta = box.querySelector(`textarea[data-gene-textarea="${id}"]`);
        if (ta) ta.value = text;
        geneApply(id, text);
      };
      reader.readAsText(f);
      inp.value = '';
    });
  });
  box.querySelectorAll('[data-gtf]').forEach(el => {
    const sync = (rerender) => {
      const t = TT.tracks.find(x => x.id === Number(el.dataset.tid));
      if (!t) return;
      const types = TT.geneTypesOf(t);
      const ty = types[Number(el.dataset.gti)];
      if (!ty) return;
      const f = el.dataset.gtf;
      if (f === 'rotate') ty.rotate = !!el.checked;
      else if (f === 'widthRatio') ty.widthRatio = Math.max(0.1, Number(el.value) || 0.67);
      else ty[f] = el.value;
      global.TreeRenderer.draw();
      if (rerender) refreshTrackList(container);
    };
    if (el.type === 'color') el.addEventListener('input', () => sync(false));
    else el.addEventListener('change', () => sync(true));
  });
  box.querySelectorAll('[data-gt-add]').forEach(btn => {
    btn.addEventListener('click', () => {
      const t = TT.tracks.find(x => x.id === Number(btn.dataset.gtAdd));
      if (!t) return;
      const types = TT.geneTypesOf(t);
      types.push({ id: 'gt' + Date.now() + '_' + types.length, name: I.t('geneTypeNew') + (types.length + 1), width: 20, fontStyle: 'normal', rotate: false, color: '#999999' });
      refreshTrackList(container);
      global.TreeRenderer.draw();
    });
  });
  box.querySelectorAll('[data-gt-del]').forEach(btn => {
    btn.addEventListener('click', () => {
      const t = TT.tracks.find(x => x.id === Number(btn.dataset.tid));
      if (!t) return;
      const types = TT.geneTypesOf(t);
      const idx = Number(btn.dataset.gtDel);
      const ty = types[idx];
      if (!ty) return;
      types.splice(idx, 1);
      const map = t.geneTypeMap || {};
      Object.keys(map).forEach(g => { if (map[g] === ty.id) delete map[g]; });
      refreshTrackList(container);
      global.TreeRenderer.draw();
    });
  });
  box.querySelectorAll('[data-gene-assign]').forEach(sel => {
    sel.addEventListener('change', () => {
      const t = TT.tracks.find(x => x.id === Number(sel.dataset.tid));
      if (!t) return;
      t.geneTypeMap = t.geneTypeMap || {};
      t.geneTypeMap[sel.dataset.geneAssign] = sel.value;
      global.TreeRenderer.draw();
    });
  });
  box.querySelectorAll('[data-gene-autoassign]').forEach(btn => {
    btn.addEventListener('click', () => {
      const t = TT.tracks.find(x => x.id === Number(btn.dataset.geneAutoassign));
      if (!t) return;
      t.geneTypeMap = {};
      const geneTypesNow = TT.geneTypesOf(t);
      TT.geneUniqueNames(t).forEach(n => {
        const id = TT.geneRuleType(n);
        t.geneTypeMap[n] = geneTypesNow.some(x => x.id === id) ? id : (geneTypesNow[0] ? geneTypesNow[0].id : '');
      });
      refreshTrackList(container);
      global.TreeRenderer.draw();
    });
  });

  box.querySelectorAll('textarea[data-msa-textarea]').forEach(ta => {
    ta.addEventListener('input', () => {
      const t = TT.tracks.find(x => x.id === Number(ta.dataset.msaTextarea));
      if (t) t.msaRaw = ta.value;
    });
  });
  const msaApply = (id, text) => {
    const t = TT.tracks.find(x => x.id === id);
    if (!t) return;
    TT.applyMsaText(t, text);
    global.TreeRenderer.draw();
    refreshTrackList(container);
  };
  box.querySelectorAll('[data-msa-apply]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.msaApply);
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      const ta = box.querySelector(`textarea[data-msa-textarea="${id}"]`);
      msaApply(id, ta ? ta.value : t.msaRaw);
    });
  });
  box.querySelectorAll('[data-msa-sample]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.msaSample);
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      const text = TT.generateMsaExample(t);
      const ta = box.querySelector(`textarea[data-msa-textarea="${id}"]`);
      if (ta) ta.value = text;
      msaApply(id, text);
    });
  });
  box.querySelectorAll('[data-msa-upload]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.msaUpload);
      const inp = box.querySelector(`input[type="file"][data-msa-file="${id}"]`);
      if (inp) inp.click();
    });
  });
  box.querySelectorAll('input[type="file"][data-msa-file]').forEach(inp => {
    inp.addEventListener('change', () => {
      const id = Number(inp.dataset.msaFile);
      const f = inp.files && inp.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = ev => {
        const text = String(ev.target.result || '');
        const ta = box.querySelector(`textarea[data-msa-textarea="${id}"]`);
        if (ta) ta.value = text;
        msaApply(id, text);
      };
      reader.readAsText(f);
      inp.value = '';
    });
  });
  function mountTrackStylePanels() {
    box.querySelectorAll('.track-item').forEach(item => {
      const id = Number(item.dataset.trackId);
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      const borderHost = item.querySelector('[data-track-border-host]');
      if (borderHost) {
        W.lineStylePanel(borderHost, trackBorderStyleOf(t), {
          hideDash: true,
          onChange: s => {
            t.borderColor = s.stroke; t.borderWidth = s.strokeWidth;
            t.showBorder = s.strokeWidth > 0;
            global.TreeRenderer.draw();
          }
        });
      }
      const textHost = item.querySelector('[data-track-text-host]');
      if (textHost) {
        W.textStylePanel(textHost, trackTextStyleOf(t), {
          onChange: s => {
            t.textStyle = s;
            t.textFontSize = s.fontSize; t.textColor = s.color;
            t.textBold = s.bold; t.textItalic = s.italic;
            global.TreeRenderer.draw();
          }
        });
      }
      const shapeHost = item.querySelector('[data-track-shape-host]');
      if (shapeHost) {
        W.shapeStylePanel(shapeHost, trackShapeStyleOf(t), {
          hideFillColor: true,
          onChange: s => {
            t.shapeStyle = s;
            t.shape = s.shape;
            if (s.size > 0) { t.binarySize = s.size; t.symbolSize = s.size; }
            t.outlineColor = s.strokeColor;
            t.outlineWidth = s.strokeWidth;
            if (s.fillColor != null) t.fill1 = s.fillColor;
            global.TreeRenderer.draw();
          }
        });
      }
      const msaPalHost = item.querySelector('[data-msa-palette-host]');
      if (msaPalHost && t.type === 'msa') {
        const groups = TT.msaGroupsOf(t).groups;
        const cmap = TT.msaGroupColors(t);
        const names = groups.map(g => g.name);
        const colors = {};
        names.forEach(n => { colors[n] = cmap[n] || '#cccccc'; });
        const selSlot = document.createElement('div');
        msaPalHost.appendChild(selSlot);
        S.renderGroupPaletteDropdown(selSlot, {
          selected: t.msaPalette || 'tableau10',
          previewColors: names.map(n => colors[n]),
          onSelect: name => {
            TT.updateCustomTrack(id, { msaPalette: name, msaColorSource: 'palette', customColors: {}, _msaColorCache: null });
            global.TreeRenderer.draw();
            refreshTrackList(container);
          }
        });
        const list = document.createElement('div');
        list.className = 'custom-color-list';
        list.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;';
        groups.forEach(g => {
          const lab = document.createElement('label');
          lab.style.cssText = 'display:flex;align-items:center;gap:4px;font-size:12px;';
          lab.innerHTML = `<input type="color" value="${S.escapeAttr(colors[g.name] || '#cccccc')}" style="width:30px;height:22px;padding:0;border:1px solid #ccc;border-radius:3px;cursor:pointer;"><span>${S.escapeHtml(g.name)}</span>`;
          const inp = lab.querySelector('input');
          inp.addEventListener('input', e => {
            t.customColors = t.customColors || {};
            t.customColors[g.name] = e.target.value;
            t._msaColorCache = null;
            global.TreeRenderer.draw();
          });
          list.appendChild(lab);
        });
        msaPalHost.appendChild(list);
        const reset = document.createElement('button');
        reset.className = 'btn btn-outline';
        reset.type = 'button';
        reset.textContent = I.t('msaColorReset');
        reset.style.cssText = 'margin-top:6px;';
        reset.addEventListener('click', () => {
          TT.updateCustomTrack(id, { msaColorSource: 'scheme', msaPalette: 'tableau10', customColors: {}, _msaColorCache: null });
          global.TreeRenderer.draw();
          refreshTrackList(container);
        });
        msaPalHost.appendChild(reset);
      }
      const palHost = item.querySelector('[data-track-palette-host]');
      if (palHost) {
        const isConnect = t.type === 'connect';
        const isColumnColored = t.type === 'stackedbar' || t.type === 'pie' || t.type === 'groupedbar' || t.type === 'bubble';
        let vals;
        if (isConnect) {
          const dataArr = Array.isArray(t.data) ? t.data : [];
          vals = Array.from(new Set(dataArr.map(d => String((d && d.colorBy) == null ? '' : d.colorBy))));
        } else if (isColumnColored) {
          vals = t.columns || [];
        } else {
          vals = TT.collectUniqueValues(t);
        }
        W.palettePanel(palHost, {
          palette: t.palette || 'tableau10',
          values: vals,
          colors: isColumnColored ? (t.columnColors || {}) : (t.customColors || {}),
          onPalette: name => {
            const pal = global.TreePalette.getCategoricalScheme(name);
            if (isColumnColored) {
              t.columnColors = {};
              vals.forEach((v, i) => { t.columnColors[v] = pal[i % pal.length]; });
              TT.updateCustomTrack(id, { palette: name, columnColors: t.columnColors });
            } else {
              t.customColors = {};
              vals.forEach((v, i) => { t.customColors[v] = pal[i % pal.length]; });
              TT.updateCustomTrack(id, { palette: name, customColors: t.customColors, _colorCache: null });
              if (isConnect) t._connectColorCache = null;
            }
            global.TreeRenderer.draw();
            refreshTrackList(container);
          },
          onColor: (v, c) => {
            if (isColumnColored) {
              t.columnColors = t.columnColors || {};
              t.columnColors[v] = c;
            } else {
              t.customColors = t.customColors || {};
              t.customColors[v] = c;
              if (isConnect) t._connectColorCache = null;
              else t._colorCache = null;
            }
            global.TreeRenderer.draw();
          },
          onDeleteColor: v => {
            if (isColumnColored) {
              if (t.columnColors) delete t.columnColors[v];
            } else {
              t.excludedValues = t.excludedValues || [];
              if (!t.excludedValues.includes(v)) t.excludedValues.push(v);
              if (t.customColors) delete t.customColors[v];
              if (isConnect) t._connectColorCache = null;
              else t._colorCache = null;
            }
            refreshTrackList(container);
            global.TreeRenderer.draw();
          }
        });
      }
      const barPalHost = item.querySelector('[data-bar-palette-host]');
      if (barPalHost) {
        const vals = TT.getBarColumnValues(t);
        W.palettePanel(barPalHost, {
          palette: t.palette || 'tableau10',
          values: vals,
          colors: t.customColors || {},
          onPalette: name => {
            const pal = global.TreePalette.getCategoricalScheme(name);
            t.customColors = {};
            vals.forEach((v, i) => { t.customColors[v] = pal[i % pal.length]; });
            TT.updateCustomTrack(id, { palette: name, customColors: t.customColors });
            global.TreeRenderer.draw();
            refreshTrackList(container);
          },
          onColor: (v, c) => {
            t.customColors = t.customColors || {};
            t.customColors[v] = c;
            t._barColorMap = null;
            global.TreeRenderer.draw();
          },
          onDeleteColor: v => {
            t.excludedValues = t.excludedValues || [];
            if (!t.excludedValues.includes(v)) t.excludedValues.push(v);
            if (t.customColors) delete t.customColors[v];
            t._barColorMap = null;
            refreshTrackList(container);
            global.TreeRenderer.draw();
          }
        });
      }

      const shapeMapHost = item.querySelector('[data-track-shapemap-host]');
      if (shapeMapHost) {
        const vals = TT.collectUniqueValues(t);
        shapeMapHost.innerHTML = `<div class="shape-map-list" style="display:flex;flex-wrap:wrap;gap:8px;">
          ${vals.map(v => `
            <label style="display:flex;align-items:center;gap:4px;font-size:12px;">
              <select data-tshape="${t.id}" data-sval="${escA(v)}" style="padding:2px 4px;">
                <option value="square" ${(t.shapeMap && t.shapeMap[v])==='square'||(!t.shapeMap||!t.shapeMap[v])?'selected':''}>■</option>
                <option value="triangle" ${t.shapeMap && t.shapeMap[v]==='triangle'?'selected':''}>▲</option>
                <option value="circle" ${t.shapeMap && t.shapeMap[v]==='circle'?'selected':''}>●</option>
                <option value="star" ${t.shapeMap && t.shapeMap[v]==='star'?'selected':''}>★</option>
                <option value="diamond2" ${t.shapeMap && t.shapeMap[v]==='diamond2'?'selected':''}>◆</option>
              </select>
              <span>${esc(v)}</span>
            </label>`).join('')}
        </div>`;
        shapeMapHost.querySelectorAll('[data-tshape]').forEach(el => {
          el.addEventListener('change', e => {
            const tid2 = Number(el.dataset.tshape);
            const val = el.dataset.sval;
            const t2 = TT.tracks.find(x => x.id === tid2);
            if (!t2) return;
            t2.shapeMap = t2.shapeMap || {};
            t2.shapeMap[val] = el.value;
            global.TreeRenderer.draw();
          });
        });
      }
    });
  }
  mountTrackStylePanels();

  box.querySelectorAll('[data-palette-continuous]').forEach(host => {
    const id = Number(host.dataset.paletteContinuous);
    const t = TT.tracks.find(x => x.id === id);
    if (!t || !global.ContinuousPalette) return;
    global.ContinuousPalette.render(host, {
      selected: t.gradient || 'Viridis',
      onSelect: name => {
        TT.updateCustomTrack(id, { gradient: name, gradientStops: null });
        global.TreeRenderer.draw();
        refreshTrackList(container);
      }
    });
  });
  box.querySelectorAll('[data-lgfield]').forEach(el => {
    el.addEventListener('input', () => {
      const tid = Number(el.dataset.lgtid), idx = Number(el.dataset.lgidx), field = el.dataset.lgfield;
      const t = TT.tracks.find(x => x.id === tid);
      if (!t || !t.legendItems || !t.legendItems[idx]) return;
      t.legendItems[idx][field] = el.type === 'number' ? Number(el.value) : el.value;
      global.TreeRenderer.draw();
    });
  });
  box.querySelectorAll('[data-add-legend-item]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.addLegendItem);
      const t = TT.tracks.find(x => x.id === id); if (!t) return;
      t.legendItems = t.legendItems || [];
      t.legendItems.push({ shape: 'square', fillColor: '#4DBBD5', strokeColor: '#333333', strokeWidth: 0, label: 'Item ' + (t.legendItems.length + 1) });
      refreshTrackList(container);
      global.TreeRenderer.draw();
    });
  });
  box.querySelectorAll('[data-del-legend-item]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.delLegendItem), idx = Number(btn.dataset.lgidx);
      const t = TT.tracks.find(x => x.id === id); if (!t || !t.legendItems) return;
      t.legendItems.splice(idx, 1);
      refreshTrackList(container);
      global.TreeRenderer.draw();
    });
  });
  box.querySelectorAll('[data-tconnect-offset]').forEach(inp => {
    inp.addEventListener('input', () => {
      const tid = Number(inp.dataset.tid);
      const t = TT.tracks.find(x => x.id === tid);
      if (!t) return;
      const v = inp.value === '' ? 0 : Number(inp.value);
      if (C.state.mode === 'circular') t.connectOffset = v;
      else t.connectOffsetRect = v;
      global.TreeRenderer.draw();
    });
  });
  box.querySelectorAll('[data-feature-apply]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.featureApply);
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      const ta = box.querySelector(`textarea[data-feature-table-textarea="${id}"]`);
      if (!ta) return;
      const n = TT.applyFeatureTable(t, ta.value);
      global.TreeRenderer.draw();
      refreshTrackList(container);
      const st = document.getElementById('status');
      if (st) st.textContent = I.t('featureTableApplied', { n });
    });
  });
  box.querySelectorAll('[data-feature-random]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.featureRandom);
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      const n = TT.generateRandomFeatureTable(t);
      global.TreeRenderer.draw();
      refreshTrackList(container);
      const st = document.getElementById('status');
      if (st) st.textContent = I.t('featureTableApplied', { n });
    });
  });
  box.querySelectorAll('[data-feature-upload]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.featureUpload);
      const fileInput = box.querySelector(`input[type="file"][data-feature-file="${id}"]`);
      if (fileInput) fileInput.click();
    });
  });
  box.querySelectorAll('input[type="file"][data-feature-file]').forEach(inp => {
    inp.addEventListener('change', e => {
      const id = Number(inp.dataset.featureFile);
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = ev => {
        const text = ev.target.result || '';
        TT.applyFeatureTable(t, text);
        global.TreeRenderer.draw();
        refreshTrackList(container);
      };
      reader.readAsText(f);
      e.target.value = '';
    });
  });

  box.querySelectorAll('[data-connect-apply]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.connectApply);
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      const ta = box.querySelector(`textarea[data-connect-textarea="${id}"]`);
      if (!ta) return;
      applyConnectData(t, ta.value);
      global.TreeRenderer.draw();
      refreshTrackList(container);
    });
  });
  box.querySelectorAll('[data-connect-genrandom]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.connectGenrandom);
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      generateRandomConnectData(t);
      global.TreeRenderer.draw();
      refreshTrackList(container);
    });
  });
  box.querySelectorAll('[data-connect-upload]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.connectUpload);
      const fileInput = box.querySelector(`input[type="file"][data-connect-file="${id}"]`);
      if (fileInput) fileInput.click();
    });
  });
  box.querySelectorAll('input[type="file"][data-connect-file]').forEach(inp => {
    inp.addEventListener('change', e => {
      const id = Number(inp.dataset.connectFile);
      const t = TT.tracks.find(x => x.id === id);
      if (!t) return;
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = ev => {
        applyConnectData(t, ev.target.result);
        global.TreeRenderer.draw();
        refreshTrackList(container);
      };
      reader.readAsText(f);
      e.target.value = '';
    });
  });
}

function bindTrackCommonControls(container) {
  const tc = global.TreeTracks.trackCommon;
  const C = global.TreeCore;
  const W = global.TreeCommonWidgets;

  const sync = () => {
    container.querySelector('#tcLegendTitleShow').checked = tc.legendTitleShow;
    container.querySelector('#tcLegendMaxPerRow').value = tc.legendMaxPerRow;
    const colInp = container.querySelector('#tcLegendColumns');
    if (colInp) colInp.value = tc.legendColumns != null ? tc.legendColumns : 0;
    container.querySelector('#tcLegendScale').value = tc.legendScale;
    container.querySelector('#tcTrackNameShow').checked = tc.trackNameShow;
    container.querySelector('#tcTrackNameFontSize').value = tc.trackNameFontSize;
    container.querySelector('#tcTrackNameBold').checked = tc.trackNameBold;
    container.querySelector('#tcTrackNameItalic').checked = tc.trackNameItalic;
    container.querySelector('#tcTrackNameAngle').value = tc.trackNameAngle;
    container.querySelector('#tcTrackGap').value = tc.trackGap;
    const rwwInp = container.querySelector('#tcRadialWidthWeight');
    if (rwwInp) {
      rwwInp.value = Number(tc.radialWidthWeight) || 0;
      const item = container.querySelector('#tcRadialWidthWeightItem');
      if (item) item.style.display = nameSideCircular() ? '' : 'none';
    }
    container.querySelector('#tcAxisOffset').value = tc.axisOffset || 0;
    const afsInp = container.querySelector('#tcAxisFontSize');
    if (afsInp) afsInp.value = tc.axisFontSize || 20;
    const acInp = container.querySelector('#tcAxisColor');
    if (acInp) acInp.value = tc.axisColor || '#333333';
    const awInp = container.querySelector('#tcAxisLineWidth');
    if (awInp) awInp.value = (Number(tc.axisLineWidth) > 0) ? tc.axisLineWidth : 0.8;
    const abChk = container.querySelector('#tcAxisBold');
    if (abChk) abChk.checked = !!tc.axisBold;
    const aiChk = container.querySelector('#tcAxisItalic');
    if (aiChk) aiChk.checked = !!tc.axisItalic;
    const ncolInp = container.querySelector('#tcTrackNameColor');
    if (ncolInp) ncolInp.value = tc.trackNameColor || '#3a4a4a';
    container.querySelector('#tcAxisSide').value = (tc.axisSide === 'top' || tc.axisSide === 'right') ? 'top' : 'bottom';
    syncNameSideLabels();
    container.querySelector('#tcAutoShapeSize').checked = tc.autoShapeSize !== false;
    const extChk = container.querySelector('#tcExtendLineShow');
    if (extChk) extChk.checked = !!tc.extendLineShow;
  };
  sync();

  const bind = (id, prop, type, opts) => {
    container.querySelector('#' + id)?.addEventListener('input', e => {
      let v;
      if (type === 'bool') v = e.target.checked;
      else if (type === 'num') v = Number(e.target.value);
      else v = e.target.value;
      tc[prop] = v;
      // 图例的列数/每行项数/缩放都会改变图例框尺寸：先解除手动拖动留下的固定位置，
      // 否则新尺寸会按旧坐标重叠，而且新的列数排布也看不出效果。
      if (opts && opts.resetLegends && global.TreeTracks && global.TreeTracks.resetLegendPins) {
        global.TreeTracks.resetLegendPins();
      }
      global.TreeRenderer.draw();
    });
  };
  bind('tcLegendTitleShow', 'legendTitleShow', 'bool');
  bind('tcLegendMaxPerRow', 'legendMaxPerRow', 'num', { resetLegends: true });
  bind('tcLegendColumns', 'legendColumns', 'num', { resetLegends: true });
  bind('tcLegendScale', 'legendScale', 'num', { resetLegends: true });
  container.querySelector('#tcLegendResetBtn')?.addEventListener('click', e => {
    e.preventDefault();
    if (global.TreeTracks && global.TreeTracks.resetLegendPins) global.TreeTracks.resetLegendPins();
    global.TreeRenderer.draw();
  });
  bind('tcTrackNameShow', 'trackNameShow', 'bool');
  bind('tcTrackNameFontSize', 'trackNameFontSize', 'num');
  bind('tcTrackNameBold', 'trackNameBold', 'bool');
  bind('tcTrackNameItalic', 'trackNameItalic', 'bool');
  bind('tcTrackNameAngle', 'trackNameAngle', 'num');
  bind('tcTrackGap', 'trackGap', 'num');
  if (container.querySelector('#tcRadialWidthWeight')) bind('tcRadialWidthWeight', 'radialWidthWeight', 'num');
  bind('tcAxisOffset', 'axisOffset', 'num');
  bind('tcAxisFontSize', 'axisFontSize', 'num');
  bind('tcAxisColor', 'axisColor');
  bind('tcAxisLineWidth', 'axisLineWidth', 'num');
  bind('tcAxisBold', 'axisBold', 'bool');
  bind('tcAxisItalic', 'axisItalic', 'bool');
  bind('tcTrackNameColor', 'trackNameColor');
  bind('tcAxisSide', 'axisSide');
  container.querySelector('#tcAxisSide')?.addEventListener('change', () => syncNameSideLabels());
  syncNameSideLabels();
  const nameSel = container.querySelector('#tcNameSide');
  nameSel?.addEventListener('input', e => {
    const v = e.target.value;
    if (nameSideCircular()) tc.nameSideRing = (v === 'right') ? 'right' : 'left';
    else tc.nameSide = (v === 'bottom') ? 'bottom' : 'top';
    global.TreeRenderer.draw();
  });
  bind('tcAutoShapeSize', 'autoShapeSize', 'bool');
  bind('tcExtendLineShow', 'extendLineShow', 'bool');
  W.lineStylePanel(container.querySelector('[data-track-extend-line-host]'), tc.extendLineStyle || {}, {
    onChange: s => { tc.extendLineStyle = s; global.TreeRenderer.draw(); }
  });
  W.textStylePanel(container.querySelector('[data-legend-title-host]'), C.state.textStyles.legendTitle, {
    onChange: s => { Object.assign(C.state.textStyles.legendTitle, s); global.TreeRenderer.draw(); }
  });
  W.textStylePanel(container.querySelector('[data-legend-text-host]'), C.state.textStyles.legendText, {
    onChange: s => { Object.assign(C.state.textStyles.legendText, s); global.TreeRenderer.draw(); }
  });
}

function syncRangesControls(container) {
  const R = global.TreeRanges;
  if (!R) return;
  const setVal = (sel, val) => { const el = container.querySelector(sel); if (el) el.value = val; };
  const setChk = (sel, v) => { const el = container.querySelector(sel); if (el) el.checked = !!v; };
  const bindOnce = (el, evt, handler) => {
    if (!el) return;
    const key = 'bound' + evt.charAt(0).toUpperCase() + evt.slice(1);
    if (el.dataset[key] === '1') return;
    el.dataset[key] = '1';
    el.addEventListener(evt, handler);
  };
  setVal('#rangeCoverSelect', R.rangeCover || 'label');
  setVal('#rangeLabelFitSelect', R.rangeLabelFit || 'uniform');
  setChk('#rangeColorBranchesChk', !!R.rangeColorBranches);
  setChk('#rangeColorLabelsChk', !!R.rangeColorLabels);
  setVal('#rpBorder', R.rangeBorder);
  setVal('#rpBorderColor', R.rangeBorderColor);
  setVal('#rangeGradient', String(C.state.rangeGradient));
  setVal('#rangeOpacity', (1 - (Number(C.state.rangeOpacity) || 0)).toFixed(2));
  setChk('#rangeLabelTrackShowChk', R.rangeLabelTrackShow !== false);
  setChk('#rangeLabelTrackTitleShowChk', R.rangeLabelTrackTitleShow !== false);
  setVal('#rangeLabelTrackTitle', R.rangeLabelTrackTitle || 'Groups');
  setVal('#rangeLabelTrackOffset', R.rangeLabelTrackOffset || 0);
  setVal('#rangeLabelTextOffsetX', R.rangeLabelTrackTextOffsetX || 0);
  setVal('#rangeLabelTextOffsetY', R.rangeLabelTrackTextOffsetY || 0);
  setChk('#rangeLabelTrackAutoWidthChk', !!R.rangeLabelTrackAutoWidth);
  setVal('#rangeLabelTrackWidth', R.rangeLabelTrackWidth || 60);
  const widthInput = container.querySelector('#rangeLabelTrackWidth');
  if (widthInput) widthInput.disabled = !!R.rangeLabelTrackAutoWidth;
  setVal('#rangeLabelTrackOpacity', R.rangeLabelTrackOpacity != null ? R.rangeLabelTrackOpacity : 1);
  setVal('#rangeLabelTrackTextOrientation', R.rangeLabelTrackTextOrientation || 'horizontal');
  setChk('#rangeShowLabelsSelect', !!R.rangeShowLabels);
  setChk('#showLegendChk', C.state.showLegend);
  setVal('#legendTitle', C.state.legendTitle);

  bindOnce(container.querySelector('#rangeLabelTrackShowChk'), 'change', e => { R.rangeLabelTrackShow = e.target.checked; global.TreeRenderer.draw(); });
  bindOnce(container.querySelector('#rangeLabelTrackTitleShowChk'), 'change', e => { R.rangeLabelTrackTitleShow = e.target.checked; global.TreeRenderer.draw(); });
  bindOnce(container.querySelector('#rangeLabelTrackTitle'), 'input', e => { R.rangeLabelTrackTitle = e.target.value; global.TreeRenderer.draw(); });
  bindOnce(container.querySelector('#rangeLabelTrackOffset'), 'input', e => { R.rangeLabelTrackOffset = Number(e.target.value) || 0; global.TreeRenderer.draw(); });
  bindOnce(container.querySelector('#rangeLabelTextOffsetX'), 'input', e => { R.rangeLabelTrackTextOffsetX = Number(e.target.value) || 0; global.TreeRenderer.draw(); });
  bindOnce(container.querySelector('#rangeLabelTextOffsetY'), 'input', e => { R.rangeLabelTrackTextOffsetY = Number(e.target.value) || 0; global.TreeRenderer.draw(); });
  bindOnce(container.querySelector('#rangeLabelTrackAutoWidthChk'), 'change', e => {
    R.rangeLabelTrackAutoWidth = e.target.checked;
    if (widthInput) widthInput.disabled = e.target.checked;
    global.TreeRenderer.draw();
  });
  bindOnce(container.querySelector('#rangeLabelTrackWidth'), 'input', e => {
    if (e.target.disabled) return;
    R.rangeLabelTrackWidth = Math.max(10, Number(e.target.value) || 60);
    global.TreeRenderer.draw();
  });
  bindOnce(container.querySelector('#rangeLabelTrackOpacity'), 'input', e => { R.rangeLabelTrackOpacity = Math.max(0, Math.min(1, Number(e.target.value))); global.TreeRenderer.draw(); });
  bindOnce(container.querySelector('#rangeLabelTrackTextOrientation'), 'change', e => { R.rangeLabelTrackTextOrientation = e.target.value; global.TreeRenderer.draw(); });
  bindOnce(container.querySelector('#rangeShowLabelsSelect'), 'change', e => { R.rangeShowLabels = e.target.checked; global.TreeRenderer.draw(); });
  bindOnce(container.querySelector('#rangeLabelFitSelect'), 'change', e => { R.rangeLabelFit = e.target.value; global.TreeRenderer.draw(); });
  bindOnce(container.querySelector('#rangeColorBranchesChk'), 'change', e => { R.rangeColorBranches = e.target.checked; global.TreeRenderer.draw(); });
  bindOnce(container.querySelector('#rangeColorLabelsChk'), 'change', e => { R.rangeColorLabels = e.target.checked; global.TreeRenderer.draw(); });
}

function renderDatasetsPanel(container) {
  if (!container) return;
  const R = global.TreeRanges;

  container.innerHTML = `
    <div class="param-panel" id="leafLabelPanel">
      <div class="param-panel-title">${I.t('leafLabelPanel')}</div>
      <div class="param-grid cols-4">
        <div class="param-item" style="grid-column: span 2;"><label>${I.t('leafLabelDataColumn')}</label>
          <select id="leafLabelColumn"><option value="">${I.t('leafLabelUseLeafName')}</option></select></div>
        <div class="param-item" style="align-self:end;">
          <div class="btn-group" style="margin-top:0;gap:8px;">
            <button class="btn" id="applyLeafLabelColumn" type="button">${I.t('applyLeafLabel')}</button>
            <button class="btn btn-outline" id="resetLeafLabelColumn" type="button">${I.t('resetLeafLabel')}</button>
          </div>
        </div>
      </div>
      <div class="sub-section-title" style="margin-top:10px;">${I.t('leafLabelStylePanel')}</div>
      <div class="param-grid cols-4">
        <div class="param-item" style="grid-column: span 2;"><label>${I.t('leafLabelStyleColumn')}</label>
          <select id="leafLabelStyleColumn"><option value="">${I.t('leafLabelStyleNone')}</option></select></div>
        <div class="param-item" style="align-self:end;">
          <div class="btn-group" style="margin-top:0;gap:8px;">
            <button class="btn" id="applyLeafLabelStyleColumn" type="button">${I.t('applyLeafLabelStyle')}</button>
            <button class="btn btn-outline" id="resetLeafLabelStyleColumn" type="button">${I.t('resetLeafLabelStyle')}</button>
          </div>
        </div>
      </div>
      <div class="info-box" style="margin-top:6px;font-size:12px;line-height:1.65;">${I.t('leafLabelStyleHint')}</div>
    </div>
    <div class="param-panel" id="trackCommonPanel">
      <div class="param-panel-title">${I.t('trackCommonPanel')}</div>
      ${subTitle(I.t('trackLegendCommon'))}
      <div class="param-grid cols-4">
        <div class="param-item"><label class="mini-check"><input type="checkbox" id="tcLegendTitleShow" checked> ${I.t('trackLegendTitleShow')}</label></div>
        <div class="param-item"><label>${I.t('trackLegendMaxPerRow')}</label><input id="tcLegendMaxPerRow" type="number" min="0" max="20" value="0" placeholder="0"></div>
        <div class="param-item"><label>${I.t('trackLegendColumns')}</label><input id="tcLegendColumns" type="number" min="0" max="10" value="0" placeholder="0"></div>
        <div class="param-item"><label>${I.t('trackLegendScale')}</label><input id="tcLegendScale" type="number" min="0.3" max="50" step="0.1" value="1"></div>
        <div class="param-item"><label>&nbsp;</label><button class="btn btn-outline" id="tcLegendResetBtn" type="button" style="padding:4px 10px;">${I.t('legendResetBtn')}</button></div>
      </div>
      <div class="info-box" style="margin-top:6px;font-size:12px;line-height:1.65;">${I.t('legendDragHint')}</div>
      <div class="style-box" style="margin-top:8px;">
        <div class="style-box-title">${I.t('styleBoxLegendTitle')}</div>
        <div data-legend-title-host></div>
      </div>
      <div class="style-box" style="margin-top:8px;">
        <div class="style-box-title">${I.t('styleBoxLegendText')}</div>
        <div data-legend-text-host></div>
      </div>
      ${subTitle(I.t('trackNameAndGap'))}
      <div class="param-grid cols-4">
        <div class="param-item"><label class="mini-check"><input type="checkbox" id="tcTrackNameShow" checked> ${I.t('trackNameShow')}</label></div>
        <div class="param-item"><label>${I.t('trackNameFontSize')}</label><input id="tcTrackNameFontSize" type="number" min="6" max="40" value="26"></div>
        <div class="param-item"><label class="mini-check"><input type="checkbox" id="tcTrackNameBold" checked> ${I.t('trackNameBold')}</label></div>
        <div class="param-item"><label class="mini-check"><input type="checkbox" id="tcTrackNameItalic"> ${I.t('trackNameItalic')}</label></div>
        <div class="param-item"><label>${I.t('trackNameColor')}</label><input id="tcTrackNameColor" type="color" value="#3a4a4a"></div>
        <div class="param-item"><label>${I.t('trackNameAngle')}</label><input id="tcTrackNameAngle" type="number" min="-90" max="90" step="1" value="-45"></div>
        <div class="param-item"><label>${I.t('trackGap')}</label><input id="tcTrackGap" type="number" min="0" step="1" value="50"></div>
        <div class="param-item" id="tcRadialWidthWeightItem"><label>${I.t('trackRadialWidthWeight')}</label><input id="tcRadialWidthWeight" type="number" min="-1" max="1" step="0.1" value="0" title="${escA(I.t('trackRadialWidthWeightHint'))}"></div>
      </div>
      ${subTitle(I.t('trackAxisCommon'))}
      <div class="param-grid cols-4">
        <div class="param-item"><label id="tcAxisOffsetLabel">${I.t(C.state.mode === 'circular' || C.state.mode === 'unrooted' ? 'trackAxisOffsetRing' : 'trackAxisOffsetRect')}</label><input id="tcAxisOffset" type="number" step="1" value="0" title="${I.t('trackAxisOffsetHint')}"></div>
        <div class="param-item"><label>${I.t('trackAxisFontSize')}</label><input id="tcAxisFontSize" type="number" min="5" max="40" step="1" value="20"></div>
        <div class="param-item"><label>${I.t('trackAxisColor')}</label><input id="tcAxisColor" type="color" value="#333333"></div>
        <div class="param-item"><label>${I.t('trackAxisLineWidth')}</label><input id="tcAxisLineWidth" type="number" min="0.1" max="6" step="0.1" value="0.8"></div>
        <div class="param-item"><label class="mini-check"><input type="checkbox" id="tcAxisBold"> ${I.t('trackAxisBold')}</label></div>
        <div class="param-item"><label class="mini-check"><input type="checkbox" id="tcAxisItalic"> ${I.t('trackAxisItalic')}</label></div>
        <div class="param-item"><label>${I.t('trackAxisSide')}</label>
          <select id="tcAxisSide">
            <option value="bottom">${I.t('trackAxisSideBottom')} / ${I.t('trackAxisSideLeft')}</option>
            <option value="top">${I.t('trackAxisSideTop')} / ${I.t('trackAxisSideRight')}</option>
          </select></div>
        <div class="param-item"><label>${I.t('trackNameSide')}</label>
          <select id="tcNameSide">
            <option value="top">${I.t(nameSideOptions()[0].k)}</option>
            <option value="bottom">${I.t(nameSideOptions()[1].k)}</option>
          </select></div>
      </div>
      ${subTitle(I.t('trackShapeSizeCommon'))}
      <div class="param-grid cols-4">
        <div class="param-item"><label class="mini-check"><input type="checkbox" id="tcAutoShapeSize" checked> ${I.t('trackAutoShapeSize')}</label></div>
      </div>
      <div class="style-box" style="margin-top:8px;">
        <div class="style-box-title">${I.t('trackExtendLineTitle')}</div>
        <div class="param-grid cols-4">
          <div class="param-item"><label class="mini-check"><input type="checkbox" id="tcExtendLineShow"> ${I.t('trackExtendLineShow')}</label></div>
        </div>
        <div data-track-extend-line-host></div>
      </div>
    </div>

    <div class="param-panel" id="rangeBackgroundPanel">
      <div class="param-panel-title">${I.t('rangeBackgroundPanel')}</div>
      <div class="param-grid cols-4">
        <div class="param-item"><label>${I.t('groupDataColumn')}</label><select id="groupByColumn"><option value="">${I.t('groupChooseColumn')}</option></select></div>
        <div class="param-item"><label>${I.t('groupPaletteLabel')}</label><div id="groupPaletteContainer"></div></div>
        <div class="param-item" style="align-self:end;">
          <div class="btn-group" style="margin-top:0;gap:8px;">
            <button class="btn" id="applyGroupByColumn" type="button">${I.t('applyGroup')}</button>
            <button class="btn btn-outline" id="clearGroupsBtn" type="button">${I.t('clearGroup')}</button>
          </div>
        </div>
      </div>
      <div class="rp-list" id="rpList" style="max-height:220px;overflow:auto;margin-top:10px;border:1px solid #eef1f0;border-radius:4px;"></div>
      ${subTitle(I.t('rangeStyleTitle'))}
      <div class="param-grid cols-4">
        <div class="param-item"><label>${I.t('rangeCoverLabel')}</label>
          <select id="rangeCoverSelect">
            <option value="label">${I.t('rangeCoverOptLabel')}</option>
            <option value="clade">${I.t('rangeCoverOptClade')}</option>
            <option value="root">${I.t('rangeCoverOptRoot')}</option>
            <option value="axis">${I.t('rangeCoverOptAxis')}</option>
            <option value="off">${I.t('rangeCoverOptOff')}</option>
          </select></div>
        <div class="param-item"><label>${I.t('rangeLabelFitLabel')}</label>
          <select id="rangeLabelFitSelect">
            <option value="uniform">${I.t('rangeLabelFitUniform')}</option>
            <option value="perGroup">${I.t('rangeLabelFitPerGroup')}</option>
            <option value="perLeaf">${I.t('rangeLabelFitPerLeaf')}</option>
          </select></div>
        <div class="param-item"><label class="mini-check"><input type="checkbox" id="rangeColorBranchesChk"> ${I.t('rangeColorBranches')}</label></div>
        <div class="param-item"><label class="mini-check"><input type="checkbox" id="rangeColorLabelsChk"> ${I.t('rangeColorLabels')}</label></div>
        <div class="param-item"><label>${I.t('rangeBorderWidth')}</label><input id="rpBorder" type="number" min="0" max="8" step="1" value="0"></div>
        <div class="param-item"><label>${I.t('rangeBorderColor2')}</label><input id="rpBorderColor" type="color" value="#333333"></div>
        <div class="param-item"><label>${I.t('rangeFillStyle')}</label>
          <select id="rangeGradient"><option value="false">${I.t('rangeFillSolid')}</option><option value="true">${I.t('rangeFillGradient')}</option></select></div>
        <div class="param-item"><label>${I.t('rangeOpacity2')}</label><input id="rangeOpacity" type="number" min="0" max="1" step="0.05" value="0.15"></div>
      </div>
      ${subTitle(I.t('rangeLabelTrackTitle2'))}
      <div class="param-grid cols-4">
        <div class="param-item"><label class="mini-check"><input type="checkbox" id="rangeLabelTrackShowChk" checked> ${I.t('rangeLabelTrackShowChk')}</label></div>
        <div class="param-item"><label class="mini-check"><input type="checkbox" id="rangeLabelTrackTitleShowChk" checked> ${I.t('rangeLabelTrackTitleShowChk')}</label></div>
        <div class="param-item"><label>${I.t('rangeLabelTrackTitleLabel')}</label><input id="rangeLabelTrackTitle" type="text" value="Groups"></div>
        <div class="param-item"><label>${I.t('rangeLabelTrackOffsetLabel')}</label><input id="rangeLabelTrackOffset" type="number" step="1" value="0"></div>
        <div class="param-item"><label>${I.t('rangeLabelTextOffsetX')}</label><input id="rangeLabelTextOffsetX" type="number" step="1" value="0"></div>
        <div class="param-item"><label>${I.t('rangeLabelTextOffsetY')}</label><input id="rangeLabelTextOffsetY" type="number" step="1" value="0"></div>
        <div class="param-item"><label class="mini-check"><input type="checkbox" id="rangeLabelTrackAutoWidthChk"> ${I.t('rangeLabelTrackAutoWidthChk')}</label></div>
        <div class="param-item"><label>${I.t('rangeLabelTrackWidthLabel')}</label><input id="rangeLabelTrackWidth" type="number" min="10" max="300" step="1" value="60"></div>
        <div class="param-item"><label>${I.t('rangeLabelTrackOpacityLabel')}</label><input id="rangeLabelTrackOpacity" type="number" min="0" max="1" step="0.05" value="1"></div>
        <div class="param-item"><label>${I.t('rangeLabelTrackTextOrientation')}</label>
          <select id="rangeLabelTrackTextOrientation"><option value="horizontal">${I.t('rangeLabelTextHorizontal')}</option><option value="vertical">${I.t('rangeLabelTextVertical')}</option></select></div>
        <div class="param-item"><label class="mini-check"><input type="checkbox" id="rangeShowLabelsSelect" checked> ${I.t('rangeShowLabelsChk')}</label></div>
      </div>
      <div class="style-box" style="margin-top:8px;">
        <div class="style-box-title">${I.t('rangeLabelTextStyleTitle')}</div>
        <div data-range-label-text-host></div>
      </div>
      ${subTitle(I.t('legendPanelTitle'))}
      <div class="param-grid cols-4">
        <div class="param-item"><label class="mini-check"><input type="checkbox" id="showLegendChk"> ${I.t('legendShowChk')}</label></div>
        <div class="param-item"><label>${I.t('legendTitleLabel')}</label><input id="legendTitle" type="text" value="Groups"></div>
      </div>
    </div>

    <div class="param-panel" id="customTrackPanel">
      <div class="param-panel-title">${I.t('customTrackPanel')}</div>
      <div id="trackList" class="track-list"></div>
      <div class="param-grid cols-4" style="margin-top:12px;">
        <div class="param-item"><label>${I.t('customTrackType')}</label>
        <select id="newTrackType">
            <option value="legend">${I.t('optLegend')}</option>
            <option value="feature">${I.t('optFeature')}</option>
            <option value="gene">${I.t('optGene')}</option>
            <option value="msa">${I.t('optMsa')}</option>
            <option value="connect">${I.t('optConnect')}</option>
            <option value="colorstrip">${I.t('optColorstrip')}</option>
            <option value="binary">${I.t('optBinary')}</option>
            <option value="multisymbol">${I.t('optSymbols')}</option>
            <option value="bar">${I.t('optSimpleBar')}</option>
            <option value="stackedbar">${I.t('optMultibar')}</option>
            <option value="groupedbar">${I.t('optGroupedbar')}</option>
            <option value="pie">${I.t('optPiechart')}</option>
            <option value="heatstrip">${I.t('optGradient')}</option>
            <option value="multiheatmap">${I.t('optMultiheatmap')}</option>
            <option value="bubble">${I.t('optBubble')}</option>
            <option value="text">${I.t('optText')}</option>
          </select></div>
        <div class="param-item" style="align-self:end;">
          <button class="btn" id="addTrackBtn" type="button">${I.t('customTrackAddBtn')}</button>
        </div>
      </div>
    </div>
  `;

  S.renderGroupPaletteDropdown(container.querySelector('#groupPaletteContainer'), {
    selected: R ? R.ringPalette : 'tableau10',
    onSelect: name => {
      if (!R) return;
      R.ringPalette = name;
      if (R.colorRanges.length) { R.recolorRangesByPalette(); if (global.TreeRenderer) global.TreeRenderer.draw(); }
    }
  });

  bindTrackCommonControls(container);
  syncRangesControls(container);

  const leafLabelSel = container.querySelector('#leafLabelColumn');
  const refreshLeafLabelCols = () => {
    const ld = global.TreeAppData && global.TreeAppData.leafData;
    const headers = (ld && ld.headers) ? ld.headers.filter(h => h !== 'Leaf') : [];
    const cur = leafLabelSel.value;
    leafLabelSel.innerHTML = `<option value="">${I.t('leafLabelUseLeafName')}</option>` + headers.map(h => `<option value="${escA(h)}" ${h===cur?'selected':''}>${esc(h)}</option>`).join('');
  };
  if (leafLabelSel) {
    leafLabelSel.addEventListener('pointerdown', refreshLeafLabelCols);
    leafLabelSel.addEventListener('focus', refreshLeafLabelCols);
    refreshLeafLabelCols();
  }
  container.querySelector('#applyLeafLabelColumn')?.addEventListener('click', () => {
    const col = leafLabelSel ? leafLabelSel.value : '';
    if (!col) { R.resetLeafLabels(); return; }
    R.applyLeafLabelColumn(col);
  });
  container.querySelector('#resetLeafLabelColumn')?.addEventListener('click', () => R.resetLeafLabels());
  const leafStyleSel = container.querySelector('#leafLabelStyleColumn');
  const refreshLeafStyleCols = () => {
    if (!leafStyleSel) return;
    const ld = global.TreeAppData && global.TreeAppData.leafData;
    const headers = (ld && ld.headers) ? ld.headers.filter(h => h !== 'Leaf') : [];
    const cur = leafStyleSel.value;
    leafStyleSel.innerHTML = `<option value="">${I.t('leafLabelStyleNone')}</option>` + headers.map(h => `<option value="${escA(h)}" ${h===cur?'selected':''}>${esc(h)}</option>`).join('');
  };
  if (leafStyleSel) {
    leafStyleSel.addEventListener('pointerdown', refreshLeafStyleCols);
    leafStyleSel.addEventListener('focus', refreshLeafStyleCols);
    refreshLeafStyleCols();
  }
  container.querySelector('#applyLeafLabelStyleColumn')?.addEventListener('click', () => {
    const col = leafStyleSel ? leafStyleSel.value : '';
    if (!col) { alert(I.t('leafLabelStyleNone')); return; }
    R.applyLeafLabelStyleColumn(col);
  });
  container.querySelector('#resetLeafLabelStyleColumn')?.addEventListener('click', () => R.resetLeafLabelStyles());
  const groupSel = container.querySelector('#groupByColumn');
  const refreshCols = () => {
    const ld = global.TreeAppData && global.TreeAppData.leafData;
    const headers = (ld && ld.headers) ? ld.headers.slice() : [];
    const cur = groupSel.value;
    groupSel.innerHTML = `<option value="">${I.t('groupChooseColumn')}</option>` + headers.map(h => `<option value="${escA(h)}" ${h===cur?'selected':''}>${esc(h)}</option>`).join('');
  };
  if (groupSel) {
    groupSel.addEventListener('pointerdown', refreshCols);
    groupSel.addEventListener('focus', refreshCols);
    refreshCols();
  }
  container.querySelector('#applyGroupByColumn')?.addEventListener('click', () => {
    const col = groupSel ? groupSel.value : '';
    if (!col) { alert(I.t('groupChooseColumn')); return; }
    R.applyGroupsByColumn(col);
  });
  container.querySelector('#clearGroupsBtn')?.addEventListener('click', () => {
    R.clearAllColorRanges();
    R.renderRangesPanel();
    if (global.TreeRenderer) global.TreeRenderer.draw();
  });
  container.querySelector('#addTrackBtn')?.addEventListener('click', () => {
    const type = container.querySelector('#newTrackType')?.value || 'colorstrip';
    const t = global.TreeTracks.addCustomTrack({ type });
    global.TreeTracks.tracks.forEach(o => { if (o.id !== t.id) o.collapsed = true; });
    refreshTrackList(container);
    global.TreeRenderer.draw();
  });

  const rangeLabelTextHost = container.querySelector('[data-range-label-text-host]');
  if (rangeLabelTextHost) {
    W.textStylePanel(rangeLabelTextHost, C.state.textStyles.rangeLabel, {
      onChange: s => { Object.assign(C.state.textStyles.rangeLabel, s); global.TreeRenderer.draw(); }
    });
  }

  refreshTrackList(container);
}

global.TreeUITracks = { renderDatasetsPanel, refreshTrackList, syncNameSideLabels };
})(window);