(function () {
    'use strict';

    const PC = window.PlotCommon;
    const EN = PlotI18N.lang() === 'en';

    const T = EN ? {
        noData: '❌ Please import data first',
        selectCols: '❌ Please specify the group column',
        wideColsMissing: '❌ Wide format requires a gene string column',
        longColsMissing: '❌ Long format requires start/end columns',
        noValid: '❌ No valid gene data',
        noGenes: '❌ No gene names available for the layer table',
        colorEmpty: 'Gene cluster colors will be shown here after importing data',
        geneColorEmpty: 'Tick "Fill colour" for genes in the layer table to assign colours here',
        noDataPlaceholder: '— Please import data first —',
        none: '(none)',
        importInfo: 'Wide: <code>Name=Start-End|Name=Start-End</code>. Long: <strong>group</strong>, <strong>start</strong>, <strong>end</strong> columns; optional <strong>name</strong> column. Optional <strong>range start/end</strong> columns set each cluster display range. <code>Start &gt; end</code> means backward. Use the <a href="../../en/042.Domain_annotation_merger.html" target="_blank" rel="noopener noreferrer">Domain Annotation Merger</a> for format conversion.'
    } : {
        noData: '❌ 请先导入数据',
        selectCols: '❌ 请指定分组列',
        wideColsMissing: '❌ 宽格式需要指定基因字符串列',
        longColsMissing: '❌ 长格式需要指定起始列和终止列',
        noValid: '❌ 未能生成有效的基因数据',
        noGenes: '❌ 没有可用于图层表的基因名',
        colorEmpty: '导入数据后将在此处显示各基因簇的颜色',
        geneColorEmpty: '在图层表中勾选基因的“填充上色”后，可在此处分配颜色',
        noDataPlaceholder: '— 请先导入数据 —',
        none: '（无）',
        importInfo: '宽格式：<code>名称=起始-终止|名称=起始-终止</code>。长格式：需含 <strong>分组列</strong>、<strong>起始列</strong>、<strong>终止列</strong>，<strong>名称列</strong>可选。<strong>范围起始列/范围终止列</strong>可选，用于指定每个基因簇的显示范围。起点&gt;终点表示反向。可使用 <a href="../../ch/042.Domain_annotation_merger.html" target="_blank" rel="noopener noreferrer">结构域注释合并工具</a> 进行格式转换。'
    };

    function clusterDefault() {
        return {
            arrowHead: 0.42,
            arrowStyle: 'arrow-2',
            strokeColor: '#000000',
            strokeColorMode: 'fixed',
            strokeWidth: 1,
            opacity: 1,
            gradientOn: false,
            gradientStrength: 0.8,
            gradientDirection: 'center',
            backboneShow: true,
            backboneColor: '#000000',
            backboneWidth: 1,
            backboneDash: false,
            backboneLinecap: 'butt',
            backboneExtend: 6,
            labelShow: true,
            labelFontSize: 10,
            labelColor: '#222222',
            labelBold: false,
            labelItalic: false,
            labelPosition: 'inside',
            labelAnchor: 'auto',
            labelMax: 20,
            labelOffset: 0,
            labelOffsetX: 0,
            labelOffsetY: 0,
            labelAngle: 0,
            heightRatio: 0.62,
            groupGap: 0.35,
            rowLabelFontSize: 12,
            rowLabelColor: '#222222',
            rowLabelBold: true,
            rowLabelItalic: false,
            rowLabelAnchor: 'auto',
            rowLabelOffset: 4,
            globalScaler: false,
            scaleAxisShow: false,
            scaleAxisOffset: 0,
            scaleTickLength: 5,
            scaleTickFontSize: 10,
            scaleTickBold: false,
            scaleTickItalic: false,
            scaleTickColor: '#000000',
            scaleLineColor: '#000000',
            scaleLineWidth: 1,
            scaleLineOpacity: 1,
            scaleTickRotate: 0,
            scaleTickAnchor: 'auto',
            scaleTickDx: 0,
            scaleTickDy: 0,
            scaleLength: 2000,
            scaleColor: '#000000',
            scaleStrokeWidth: 2,
            scaleTickHeight: 10,
            scaleTickPosition: 'symmetric',
            scaleTextFontSize: 12,
            scaleTextColor: '#000000',
            scaleTextBold: false,
            scaleTextItalic: false,
            scaleTextOffsetY: 0,
            scaleLegendOffsetX: 0,
            scaleLegendOffsetY: 0,
            tickCount: 0
        };
    }

    function layerStyleDefault() {
        return {
            uncoloredFill: '#ffffff',
            linkShow: true,
            linkColor: '#4a6fa5',
            linkColorMode: 'gene',
            linkType: 'linear',
            linkWidth: 2,
            linkHeight: 6,
            linkOpacity: 0.5
        };
    }

    function breakStyleDefault() {
        return {
            show: false,
            prefix: 'Break',
            gapWidth: 10,
            markColor: '#1f4068',
            markWidth: 1.5,
            markLength: 12,
            maskColor: '#ffffff'
        };
    }

    function normalizeCluster(c) {
        const src = c || {};
        const out = Object.assign(clusterDefault(), src);
        if (out.labelPosition !== 'above') out.labelPosition = 'inside';
        if (out.strokeColorMode !== 'gene') out.strokeColorMode = 'fixed';
        if (out.arrowStyle !== 'arrow-1') out.arrowStyle = 'arrow-2';
        if (out.backboneLinecap !== 'round' && out.backboneLinecap !== 'square') out.backboneLinecap = 'butt';
        if (out.labelAnchor !== 'start' && out.labelAnchor !== 'middle' && out.labelAnchor !== 'end') out.labelAnchor = 'auto';
        if (out.rowLabelAnchor !== 'start' && out.rowLabelAnchor !== 'middle' && out.rowLabelAnchor !== 'end') out.rowLabelAnchor = 'auto';
        out.labelShow = out.labelShow !== false;
        const lox = parseFloat(src.labelOffsetX);
        const loy = parseFloat(src.labelOffsetY);
        const legacyOffset = parseFloat(src.labelOffset);
        out.labelOffsetX = Number.isFinite(lox) ? lox : 0;
        out.labelOffsetY = Number.isFinite(loy) ? loy : (Number.isFinite(legacyOffset) ? -legacyOffset : 0);
        const gs = parseFloat(out.gradientStrength);
        out.gradientStrength = Number.isFinite(gs) ? Math.max(0, Math.min(3, gs)) : 0.8;
        if (out.gradientDirection !== 'up' && out.gradientDirection !== 'down') out.gradientDirection = 'center';
        if (out.scaleTickPosition !== 'top' && out.scaleTickPosition !== 'bottom') out.scaleTickPosition = 'symmetric';
        if (out.scaleTickAnchor !== 'start' && out.scaleTickAnchor !== 'middle' && out.scaleTickAnchor !== 'end') out.scaleTickAnchor = 'auto';
        if (src.scaleTextColor == null) out.scaleTextColor = out.scaleColor || '#000000';
        const sw = parseFloat(out.scaleStrokeWidth);
        out.scaleStrokeWidth = Number.isFinite(sw) ? Math.max(0.1, Math.min(20, sw)) : 2;
        const th = parseFloat(out.scaleTickHeight);
        out.scaleTickHeight = Number.isFinite(th) ? Math.max(0, Math.min(60, th)) : 10;
        const lw = parseFloat(out.scaleLineWidth);
        out.scaleLineWidth = Number.isFinite(lw) ? Math.max(0.1, Math.min(20, lw)) : 1;
        const lo = parseFloat(out.scaleLineOpacity);
        out.scaleLineOpacity = Number.isFinite(lo) ? Math.max(0, Math.min(1, lo)) : 1;
        out.scaleTextBold = !!out.scaleTextBold;
        out.scaleTextItalic = !!out.scaleTextItalic;
        out.gradientOn = !!out.gradientOn;
        return out;
    }

    function normalizeLayerStyle(l) {
        return Object.assign(layerStyleDefault(), l || {});
    }

    function normalizeBreakStyle(b) {
        return Object.assign(breakStyleDefault(), b || {});
    }

    function initStateExtra() {
        return {
            roles: { group: '', genes: '', start: '', end: '', name: '', rangeStart: '', rangeEnd: '' },
            dataFormat: 'wide',
            sortBy: 'input',
            sortDir: 'asc',
            customOrder: '',
            barDirection: 'horizontal',
            customColors: {},
            geneColors: {},
            geneLayers: {},
            layerStyle: layerStyleDefault(),
            breakStyle: breakStyleDefault(),
            cluster: clusterDefault()
        };
    }

    function fillRoleSelects(app) {
        const s = app.state;
        const map = { groupColSel: 'group', genesColSel: 'genes', startColSel: 'start', endColSel: 'end', nameColSel: 'name', rangeStartColSel: 'rangeStart', rangeEndColSel: 'rangeEnd' };
        const headers = s.headers || [];
        Object.keys(map).forEach(id => {
            const sel = app.$(id);
            if (!sel) return;
            const role = map[id];
            const current = s.roles[role];
            sel.innerHTML = '<option value="">' + T.none + '</option>' + headers.map(h =>
                '<option value="' + PC.escapeHtml(h) + '"' + (h === current ? ' selected' : '') + '>' + PC.escapeHtml(h) + '</option>'
            ).join('');
            sel.disabled = headers.length === 0;
        });
    }

    function parseNum(v) {
        if (v == null || v === '') return NaN;
        const n = parseFloat(String(v).replace(/,/g, ''));
        return Number.isFinite(n) ? n : NaN;
    }

    function parseGeneString(raw) {
        if (raw == null || raw === '') return [];
        const out = [];
        String(raw).split(/[|;]/).forEach(seg => {
            const s = seg.trim();
            if (!s) return;
            const eq = s.indexOf('=');
            let name = '', rangePart = s;
            if (eq >= 0) { name = s.slice(0, eq).trim(); rangePart = s.slice(eq + 1).trim(); }
            const m = rangePart.match(/^(-?\d+(?:\.\d+)?)\s*[-~]\s*(-?\d+(?:\.\d+)?)$/);
            if (!m) return;
            const st = Number(m[1]), en = Number(m[2]);
            if (!Number.isFinite(st) || !Number.isFinite(en)) return;
            out.push({ start: st, end: en, name: name });
        });
        return out;
    }

    function buildRows(app) {
        const s = app.state;
        if (!s.roles.group) return [];
        const bp = normalizeBreakStyle(s.breakStyle);
        const prefix = String(bp.prefix || '').trim().toUpperCase();
        const isBreakName = nm => !!prefix && String(nm || '').trim().toUpperCase().startsWith(prefix);
        const map = new Map();
        const order = [];
        const addRow = (key) => {
            if (!map.has(key)) {
                map.set(key, { name: key, genes: [], breaks: [], dataMin: Infinity, dataMax: -Infinity, rangeMin: NaN, rangeMax: NaN });
                order.push(key);
            }
            return map.get(key);
        };
        const addGene = (rec, st, en, nm) => {
            if (!Number.isFinite(st) || !Number.isFinite(en)) return;
            const a = Math.min(st, en), b = Math.max(st, en);
            if (b <= a) return;
            const name = String(nm || '').trim();
            if (isBreakName(name)) rec.breaks.push({ start: a, end: b, name: name });
            else rec.genes.push({ start: a, end: b, name: name, dir: st <= en ? 1 : -1 });
            if (a < rec.dataMin) rec.dataMin = a;
            if (b > rec.dataMax) rec.dataMax = b;
        };

        s.data.forEach(row => {
            const key = String(row[s.roles.group] == null ? '' : row[s.roles.group]).trim();
            if (!key) return;
            const rec = addRow(key);
            if (s.roles.rangeStart) {
                const rs = parseNum(row[s.roles.rangeStart]);
                if (Number.isFinite(rs)) rec.rangeMin = Number.isFinite(rec.rangeMin) ? Math.min(rec.rangeMin, rs) : rs;
            }
            if (s.roles.rangeEnd) {
                const re = parseNum(row[s.roles.rangeEnd]);
                if (Number.isFinite(re)) rec.rangeMax = Number.isFinite(rec.rangeMax) ? Math.max(rec.rangeMax, re) : re;
            }
            if (s.dataFormat === 'long') {
                if (!s.roles.start || !s.roles.end) return;
                const st = parseNum(row[s.roles.start]);
                const en = parseNum(row[s.roles.end]);
                const nm = s.roles.name ? String(row[s.roles.name] == null ? '' : row[s.roles.name]).trim() : '';
                addGene(rec, st, en, nm);
            } else {
                if (!s.roles.genes) return;
                parseGeneString(row[s.roles.genes]).forEach(g => addGene(rec, g.start, g.end, g.name));
            }
        });

        let rows = order.map(k => map.get(k)).filter(r => r.genes.length);
        rows.forEach(r => {
            r.breaks.sort((a, b) => a.start - b.start);
            if (!Number.isFinite(r.rangeMin) || !Number.isFinite(r.rangeMax) || r.rangeMax <= r.rangeMin) {
                r.rangeMin = r.dataMin;
                r.rangeMax = r.dataMax;
            } else {
                r.rangeMin = Math.min(r.rangeMin, r.dataMin);
                r.rangeMax = Math.max(r.rangeMax, r.dataMax);
            }
        });
        const dir = s.sortDir === 'desc' ? -1 : 1;
        if (s.sortBy === 'name') rows.sort((a, b) => String(a.name).localeCompare(String(b.name)) * dir);
        else if (s.sortBy === 'count') rows.sort((a, b) => (a.genes.length - b.genes.length) * dir);
        else if (s.sortBy === 'length') rows.sort((a, b) => ((a.dataMax - a.dataMin) - (b.dataMax - b.dataMin)) * dir);
        else if (s.sortBy === 'custom') {
            const order = String(s.customOrder || '').split(/[\n,，;；\t]+/).map(v => v.trim()).filter(Boolean);
            const pos = n => { const i = order.indexOf(String(n)); return i < 0 ? order.length : i; };
            rows.sort((a, b) => (pos(a.name) - pos(b.name)) * dir);
        }
        return rows;
    }

    function collectGeneNames(rows) {
        const seen = new Set();
        const out = [];
        rows.forEach(r => r.genes.forEach(g => {
            const nm = g.name || String(g.name || '').trim();
            if (!nm || seen.has(nm)) return;
            seen.add(nm);
            out.push(nm);
        }));
        return out;
    }

    const LAYER_COLS = [
        ['label', 'Gene name', '标记基因名称'],
        ['color', 'Fill colour', '标记填充上色'],
        ['link', 'Synteny link', '共线连接']
    ];

    function defaultGeneFlags() {
        return { label: false, color: false, link: false };
    }

    function normalizeGeneLayers(app) {
        if (!app.state.geneLayers) app.state.geneLayers = {};
        return app.state.geneLayers;
    }

    function readLayerTable(app) {
        const out = normalizeGeneLayers(app);
        const container = app.$('layerTableContainer');
        if (!container) return out;
        const inputs = container.querySelectorAll('input[data-gene][data-layer]');
        if (!inputs || !inputs.length) return out;
        inputs.forEach(inp => {
            const gene = inp.getAttribute('data-gene');
            const layer = inp.getAttribute('data-layer');
            if (!gene || !layer) return;
            if (!out[gene]) out[gene] = defaultGeneFlags();
            out[gene][layer] = inp.checked;
        });
        return out;
    }

    function layerFlags(app, gene) {
        const layers = normalizeGeneLayers(app);
        return layers[gene] || defaultGeneFlags();
    }

    function setAllLayerColumn(app, layer, checked) {
        const container = app.$('layerTableContainer');
        if (!container) return;
        container.querySelectorAll('input[data-gene][data-layer="' + layer + '"]').forEach(inp => {
            inp.checked = checked === 'invert' ? !inp.checked : !!checked;
        });
        readLayerTable(app);
        refreshColorPanel(app);
        if (app.state.currentSvg) app.drawChart();
    }

    function renderLayerTable(app) {
        const container = app.$('layerTableContainer');
        if (!container) return;
        const s = app.state;
        const layers = normalizeGeneLayers(app);
        const genes = collectGeneNames(buildRows(app));
        genes.forEach(g => { if (!layers[g]) layers[g] = defaultGeneFlags(); });
        const bkPrefix = normalizeBreakStyle(app.state.breakStyle).prefix || 'Break';
        const layerInfo = EN
            ? '<strong>Gene name</strong>: show this gene name on its arrow. <strong>Fill colour</strong>: enable a per-gene fill colour (assign it in the colour panel below). <strong>Synteny link</strong>: connect this gene across clusters. Gene names starting with the break prefix "<code>' + PC.escapeHtml(bkPrefix) + '</code>" are treated as breaks and their coordinates are compressed.'
            : '<strong>标记基因名称</strong>：在该基因箭头上显示基因名。<strong>标记填充上色</strong>：为该基因单独上色（在下方颜色面板中指定）。<strong>共线连接</strong>：在簇之间连接该基因。以断点前缀“<code>' + PC.escapeHtml(bkPrefix) + '</code>”开头的基因名会作为断点，其坐标会被压缩。';
        const head = '<th>' + (EN ? 'Gene' : '基因名') + '</th>' + LAYER_COLS.map(c =>
            '<th>' + (EN ? c[1] : c[2]) + '<div class="layer-col-actions">' +
            '<button type="button" class="layer-col-btn" data-col-all="' + c[0] + '">' + (EN ? 'All' : '全选') + '</button>' +
            '<button type="button" class="layer-col-btn" data-col-invert="' + c[0] + '">' + (EN ? 'Inv' : '反选') + '</button>' +
            '<button type="button" class="layer-col-btn" data-col-none="' + c[0] + '">' + (EN ? 'None' : '取消') + '</button>' +
            '</div></th>'
        ).join('');
        const rows = genes.map(g => {
            const flags = layers[g] || defaultGeneFlags();
            const cells = LAYER_COLS.map(c =>
                '<td><input type="checkbox" data-gene="' + PC.escapeHtml(g) +
                '" data-layer="' + c[0] + '"' + (flags[c[0]] ? ' checked' : '') + '></td>'
            ).join('');
            return '<tr><td>' + PC.escapeHtml(g) + '</td>' + cells + '</tr>';
        }).join('');
        container.className = 'param-panel layer-config';
        container.innerHTML = `
          <div class="param-panel-title">${EN ? 'Gene Layers' : '基因图层表'}</div>
          ${genes.length ? '<div class="table-wrap layer-table"><table><thead><tr>' + head + '</tr></thead><tbody>' + rows + '</tbody></table></div>' : '<div class="color-assign-empty">' + T.noGenes + '</div>'}
          <div class="info-box">${layerInfo}</div>
        `;
        container.querySelectorAll('input[data-gene][data-layer]').forEach(inp => {
            inp.addEventListener('change', () => {
                readLayerTable(app);
                refreshColorPanel(app);
                if (s.currentSvg) app.drawChart();
            });
        });
        container.querySelectorAll('[data-col-all],[data-col-invert],[data-col-none]').forEach(btn => {
            btn.addEventListener('click', () => {
                if (btn.hasAttribute('data-col-all')) setAllLayerColumn(app, btn.getAttribute('data-col-all'), true);
                else if (btn.hasAttribute('data-col-invert')) setAllLayerColumn(app, btn.getAttribute('data-col-invert'), 'invert');
                else setAllLayerColumn(app, btn.getAttribute('data-col-none'), false);
            });
        });
    }

    function refreshColorPanel(app) {
        const container = app.$('colorAssignContainer');
        if (!container) return;
        const s = app.state;
        const rows = buildRows(app);
        const layers = normalizeGeneLayers(app);
        const geneNames = collectGeneNames(rows).filter(n => layers[n] && layers[n].color);
        const names = geneNames.length ? geneNames : collectGroupNames(rows);
        if (!names.length) {
            container.innerHTML = '<div class="color-assign-empty">' + (geneNames.length ? T.geneColorEmpty : T.colorEmpty) + '</div>';
            return;
        }
        const base = app.resolvePaletteColors(names.length);
        PC.renderColorAssignment(container, {
            items: names.map((n, i) => ({ name: n, color: (geneNames.length ? s.geneColors[n] : s.customColors[n]) || base[i] })),
            onChange: (idx, c) => {
                if (geneNames.length) s.geneColors[names[idx]] = c;
                else s.customColors[names[idx]] = c;
                if (s.currentSvg) app.drawChart();
            },
            onResetAll: () => {
                if (geneNames.length) s.geneColors = {};
                else s.customColors = {};
                refreshColorPanel(app);
                if (s.currentSvg) app.drawChart();
            }
        });
    }

    function collectGroupNames(rows) {
        return rows.map(r => r.name);
    }

    function readSettings(container) {
        const st = normalizeCluster(container && container._state);
        const get = id => {
            const sel = id.charAt(0) === '#' ? id : '#' + id;
            return (container && container.querySelector && container.querySelector(sel)) || document.querySelector(sel);
        };
        const num = (id, fb) => { const el = get(id); if (!el) return fb; const v = parseFloat(el.value); return Number.isFinite(v) ? v : fb; };
        const chk = (id, fb) => { const el = get(id); return el ? el.checked : fb; };
        const val = (id, fb) => { const el = get(id); return el ? el.value : fb; };
        st.arrowHead = num('#gcArrowHead', st.arrowHead);
        st.arrowStyle = val('#gcArrowStyle', st.arrowStyle);
        st.strokeColor = val('#gcStrokeColor', st.strokeColor);
        st.strokeColorMode = val('#gcStrokeColorMode', st.strokeColorMode);
        st.strokeWidth = num('#gcStrokeWidth', st.strokeWidth);
        st.opacity = num('#gcOpacity', st.opacity);
        st.gradientOn = chk('#gcGradientOn', st.gradientOn);
        st.gradientStrength = Math.max(0, Math.min(3, num('#gcGradientStrength', st.gradientStrength)));
        st.gradientDirection = val('#gcGradientDirection', st.gradientDirection);
        st.heightRatio = num('#gcHeightRatio', st.heightRatio);
        st.backboneShow = chk('#gcBackboneShow', st.backboneShow);
        st.backboneColor = val('#gcBackboneColor', st.backboneColor);
        st.backboneWidth = num('#gcBackboneWidth', st.backboneWidth);
        st.backboneDash = chk('#gcBackboneDash', st.backboneDash);
        st.backboneLinecap = val('#gcBackboneLinecap', st.backboneLinecap);
        st.backboneExtend = num('#gcBackboneExtend', st.backboneExtend);
        st.labelShow = chk('#gcLabelShow', st.labelShow);
        st.labelFontSize = num('#gcLabelFontSize', st.labelFontSize);
        st.labelColor = val('#gcLabelColor', st.labelColor);
        st.labelBold = chk('#gcLabelBold', st.labelBold);
        st.labelItalic = chk('#gcLabelItalic', st.labelItalic);
        st.labelPosition = val('#gcLabelPosition', st.labelPosition);
        st.labelAnchor = val('#gcLabelAnchor', st.labelAnchor);
        st.labelOffsetX = num('#gcLabelOffsetX', st.labelOffsetX);
        st.labelOffsetY = num('#gcLabelOffsetY', st.labelOffsetY);
        st.labelAngle = num('#gcLabelAngle', st.labelAngle);
        const maxEl = get('#gcLabelMax');
        st.labelMax = maxEl && String(maxEl.value).trim() === '' ? 0 : num('#gcLabelMax', st.labelMax);
        st.globalScaler = chk('#gcGlobalScaler', st.globalScaler);
        st.scaleAxisShow = chk('#gcScaleAxisShow', st.scaleAxisShow);
        st.scaleAxisOffset = num('#gcScaleAxisOffset', st.scaleAxisOffset);
        st.scaleTickLength = num('#gcScaleTickLength', st.scaleTickLength);
        st.scaleTickFontSize = num('#gcScaleTickFontSize', st.scaleTickFontSize);
        st.scaleTickBold = chk('#gcScaleTickBold', st.scaleTickBold);
        st.scaleTickItalic = chk('#gcScaleTickItalic', st.scaleTickItalic);
        st.scaleTickColor = val('#gcScaleTickColor', st.scaleTickColor);
        st.scaleLineColor = val('#gcScaleLineColor', st.scaleLineColor);
        st.scaleLineWidth = num('#gcScaleLineWidth', st.scaleLineWidth);
        st.scaleLineOpacity = num('#gcScaleLineOpacity', st.scaleLineOpacity);
        st.scaleTickRotate = num('#gcScaleTickRotate', st.scaleTickRotate);
        st.scaleTickAnchor = val('#gcScaleTickAnchor', st.scaleTickAnchor);
        st.scaleTickDx = num('#gcScaleTickDx', st.scaleTickDx);
        st.scaleTickDy = num('#gcScaleTickDy', st.scaleTickDy);
        st.scaleLength = num('#gcScaleLength', st.scaleLength);
        st.scaleColor = val('#gcScaleColor', st.scaleColor);
        st.scaleStrokeWidth = num('#gcScaleStrokeWidth', st.scaleStrokeWidth);
        st.scaleTickHeight = num('#gcScaleTickHeight', st.scaleTickHeight);
        st.scaleTickPosition = val('#gcScaleTickPosition', st.scaleTickPosition);
        st.scaleTextFontSize = num('#gcScaleTextFontSize', st.scaleTextFontSize);
        st.scaleTextColor = val('#gcScaleTextColor', st.scaleTextColor);
        st.scaleTextBold = chk('#gcScaleTextBold', st.scaleTextBold);
        st.scaleTextItalic = chk('#gcScaleTextItalic', st.scaleTextItalic);
        st.scaleTextOffsetY = num('#gcScaleTextOffsetY', st.scaleTextOffsetY);
        st.tickCount = num('#gcTickCount', st.tickCount);
        st.groupGap = num('#gcGroupGap', st.groupGap);
        st.rowLabelFontSize = num('#gcRowLabelFontSize', st.rowLabelFontSize);
        st.rowLabelColor = val('#gcRowLabelColor', st.rowLabelColor);
        st.rowLabelBold = chk('#gcRowLabelBold', st.rowLabelBold);
        st.rowLabelItalic = chk('#gcRowLabelItalic', st.rowLabelItalic);
        st.rowLabelAnchor = val('#gcRowLabelAnchor', st.rowLabelAnchor);
        st.rowLabelOffset = num('#gcRowLabelOffset', st.rowLabelOffset);
        return normalizeCluster(st);
    }

    function readLayerStyle(container) {
        const st = normalizeLayerStyle(container && container._layerState);
        const num = (id, fb) => { const el = container && container.querySelector(id); if (!el) return fb; const v = parseFloat(el.value); return Number.isFinite(v) ? v : fb; };
        const val = (id, fb) => { const el = container && container.querySelector(id); return el ? el.value : fb; };
        const chk = (id, fb) => { const el = container && container.querySelector(id); return el ? el.checked : fb; };
        st.uncoloredFill = val('#lsUncoloredFill', st.uncoloredFill);
        st.linkShow = chk('#lsLinkShow', st.linkShow);
        st.linkColor = val('#lsLinkColor', st.linkColor);
        st.linkColorMode = val('#lsLinkColorMode', st.linkColorMode);
        st.linkType = val('#lsLinkType', st.linkType);
        st.linkWidth = num('#lsLinkWidth', st.linkWidth);
        st.linkHeight = num('#lsLinkHeight', st.linkHeight);
        st.linkOpacity = num('#lsLinkOpacity', st.linkOpacity);
        return st;
    }

    function readBreakStyle(container) {
        const st = normalizeBreakStyle(container && container._breakState);
        const num = (id, fb) => { const el = container && container.querySelector(id); if (!el) return fb; const v = parseFloat(el.value); return Number.isFinite(v) ? v : fb; };
        const val = (id, fb) => { const el = container && container.querySelector(id); return el ? el.value : fb; };
        const chk = (id, fb) => { const el = container && container.querySelector(id); return el ? el.checked : fb; };
        st.show = chk('#bkShow', st.show);
        st.prefix = val('#bkPrefix', st.prefix);
        st.gapWidth = num('#bkGapWidth', st.gapWidth);
        st.markColor = val('#bkMarkColor', st.markColor);
        st.markWidth = num('#bkMarkWidth', st.markWidth);
        st.markLength = num('#bkMarkLength', st.markLength);
        st.maskColor = val('#bkMaskColor', st.maskColor);
        return st;
    }

    function injectClusterPanelStyle() {
        if (document.getElementById('gc-panel-style')) return;
        const s = document.createElement('style');
        s.id = 'gc-panel-style';
        s.textContent = `
#clusterPanelContainer .axis-subsection {
    font-size: 14px;
    font-weight: 700;
    color: var(--primary, #1f4068);
    margin: 14px 0 8px 0;
}
#clusterPanelContainer .param-panel-title + .axis-subsection { margin-top: 6px; }
#clusterPanelContainer .param-grid { row-gap: 10px; }
#clusterPanelContainer.gc-settings-stack > .param-panel:last-child { margin-bottom: 0; }
#legendSettingsPanel .gc-scale-block {
    margin-top: 14px;
    padding-top: 12px;
    border-top: 1px solid var(--border, #c8d2e0);
}
#legendSettingsPanel .gc-scale-title {
    font-size: 13px;
    font-weight: 700;
    color: var(--primary, #1f4068);
    margin: 0 0 6px;
}
#legendSettingsPanel .gc-scale-block .param-inline { margin: 8px 0; }
`;
        document.head.appendChild(s);
    }

    function renderLegendScaleBlock(app, c) {
        const host = app.$('legendSettingsPanel');
        if (!host) return;
        const panel = host.querySelector('.param-panel') || host;
        let block = panel.querySelector('.gc-scale-block');
        if (!block) {
            block = document.createElement('div');
            block.className = 'gc-scale-block';
            panel.appendChild(block);
        }
        block.innerHTML = `
          <div class="gc-scale-title">${EN ? 'Scale Bar' : '比例尺'}</div>
          <div class="param-inline">
              <label>${EN ? 'Length' : '长度'}<input type="number" id="gcScaleLength" value="${c.scaleLength}" min="0" step="100" data-gc-scale></label>
              <label>${EN ? 'Stroke color' : '描边色'}<input type="color" id="gcScaleColor" value="${c.scaleColor}" data-gc-scale></label>
              <label>${EN ? 'Stroke width' : '描边宽度'}<input type="number" id="gcScaleStrokeWidth" value="${c.scaleStrokeWidth}" min="0.1" max="20" step="0.1" data-gc-scale></label>
              <label>${EN ? 'Tick height' : '竖线高度'}<input type="number" id="gcScaleTickHeight" value="${c.scaleTickHeight}" min="0" max="60" step="1" data-gc-scale></label>
          </div>
          <div class="param-inline">
              <label>${EN ? 'Tick position' : '竖线位置'}<select id="gcScaleTickPosition" data-gc-scale>
                  <option value="symmetric"${c.scaleTickPosition === 'symmetric' ? ' selected' : ''}>${EN ? 'Symmetric' : '对称'}</option>
                  <option value="top"${c.scaleTickPosition === 'top' ? ' selected' : ''}>${EN ? 'Top' : '上'}</option>
                  <option value="bottom"${c.scaleTickPosition === 'bottom' ? ' selected' : ''}>${EN ? 'Bottom' : '下'}</option>
              </select></label>
              <label>${EN ? 'Font size' : '字体大小'}<input type="number" id="gcScaleTextFontSize" value="${c.scaleTextFontSize}" min="4" max="40" step="1" data-gc-scale></label>
              <label>${EN ? 'Text color' : '文字颜色'}<input type="color" id="gcScaleTextColor" value="${c.scaleTextColor}" data-gc-scale></label>
              <label>${EN ? 'Vertical offset' : '纵向偏移'}<input type="number" id="gcScaleTextOffsetY" value="${c.scaleTextOffsetY}" min="-100" max="100" step="1" data-gc-scale></label>
          </div>
          <div class="param-inline">
              <label class="mini-check"><input type="checkbox" id="gcScaleTextBold" ${c.scaleTextBold ? 'checked' : ''} data-gc-scale>${EN ? 'Bold' : '加粗'}</label>
              <label class="mini-check"><input type="checkbox" id="gcScaleTextItalic" ${c.scaleTextItalic ? 'checked' : ''} data-gc-scale>${EN ? 'Italic' : '斜体'}</label>
          </div>
        `;
        block.querySelectorAll('[data-gc-scale]').forEach(el => {
            el.addEventListener('change', () => {
                const cc = app.$('clusterPanelContainer');
                const next = readSettings(cc);
                app.state.cluster = next;
                if (cc) {
                    cc._state = next;
                    cc._layerState = readLayerStyle(cc);
                    cc._breakState = readBreakStyle(cc);
                }
                if (app.state.currentSvg) app.drawChart();
            });
        });
    }

    function renderSettingsPanels(app) {
        const container = app.$('clusterPanelContainer');
        if (!container) return;
        injectClusterPanelStyle();
        const c = normalizeCluster(app.state.cluster);
        const ls = normalizeLayerStyle(app.state.layerStyle);
        const bk = normalizeBreakStyle(app.state.breakStyle);
        app.state.cluster = c;
        app.state.layerStyle = ls;
        app.state.breakStyle = bk;
        container.className = 'gc-settings-stack';
        container.innerHTML = `
          <div class="param-panel">
          <div class="param-panel-title">${EN ? 'Gene Cluster Settings' : '基因簇设置'}</div>

          <div class="axis-subsection">${EN ? 'Arrow Settings' : '箭头设置'}</div>
          <div class="param-grid cols-4">
              <div class="param-item"><label>${EN ? 'Arrow style' : '箭头样式'}</label><select id="gcArrowStyle" data-redraw><option value="arrow-1"${c.arrowStyle === 'arrow-1' ? ' selected' : ''}>${EN ? 'Arrow' : '箭头'}</option><option value="arrow-2"${c.arrowStyle !== 'arrow-1' ? ' selected' : ''}>${EN ? 'Triangle' : '三角'}</option></select></div>
              <div class="param-item"><label>${EN ? 'Arrow head size' : '箭头大小'}</label><input type="number" id="gcArrowHead" value="${c.arrowHead}" min="0.1" max="1" step="0.02" data-redraw></div>
              <div class="param-item"><label>${EN ? 'Height' : '高度'}</label><input type="number" id="gcHeightRatio" value="${c.heightRatio}" min="0.1" max="1" step="0.05" data-redraw></div>
              <div class="param-item"><label>${EN ? 'Fill opacity' : '填充透明度'}</label><input type="number" id="gcOpacity" value="${c.opacity}" min="0" max="1" step="0.05" data-redraw></div>
              <div class="param-item"><label>${EN ? 'Uncoloured fill' : '未上色填充'}</label><input type="color" id="lsUncoloredFill" value="${ls.uncoloredFill}" data-style></div>
              <div class="param-item"><label>${EN ? 'Stroke source' : '描边色来源'}</label><select id="gcStrokeColorMode" data-redraw><option value="fixed"${c.strokeColorMode !== 'gene' ? ' selected' : ''}>${EN ? 'Fixed' : '统一色'}</option><option value="gene"${c.strokeColorMode === 'gene' ? ' selected' : ''}>${EN ? 'Same as arrow' : '同箭头色'}</option></select></div>
              <div class="param-item" id="gcStrokeColorItem"><label>${EN ? 'Stroke color' : '描边色'}</label><input type="color" id="gcStrokeColor" value="${c.strokeColor}" data-redraw></div>
              <div class="param-item"><label>${EN ? 'Stroke width' : '描边宽'}</label><input type="number" id="gcStrokeWidth" value="${c.strokeWidth}" min="0" max="6" step="0.1" data-redraw></div>
              <div class="param-item"><label class="mini-check"><input type="checkbox" id="gcGradientOn" ${c.gradientOn ? 'checked' : ''} data-redraw> ${EN ? 'Fill gradient' : '开启渐变'}</label></div>
              <div class="param-item"><label>${EN ? 'Gradient strength' : '渐变强度'}</label><input type="number" id="gcGradientStrength" value="${c.gradientStrength}" min="0" max="3" step="0.1" data-redraw></div>
              <div class="param-item"><label>${EN ? 'Gradient direction' : '渐变方向'}</label><select id="gcGradientDirection" data-redraw><option value="center"${c.gradientDirection === 'center' ? ' selected' : ''}>${EN ? 'From center' : '从中间'}</option><option value="up"${c.gradientDirection === 'up' ? ' selected' : ''}>${EN ? 'Up' : '上'}</option><option value="down"${c.gradientDirection === 'down' ? ' selected' : ''}>${EN ? 'Down' : '下'}</option></select></div>
          </div>

          <div class="axis-subsection">${EN ? 'Backbone Settings' : '骨架线设置'}</div>
          <div class="param-grid cols-4">
              <div class="param-item"><label class="mini-check"><input type="checkbox" id="gcBackboneShow" ${c.backboneShow !== false ? 'checked' : ''} data-redraw> ${EN ? 'Show backbone' : '显示骨架线'}</label></div>
              <div class="param-item"><label>${EN ? 'Color' : '颜色'}</label><input type="color" id="gcBackboneColor" value="${c.backboneColor}" data-redraw></div>
              <div class="param-item"><label>${EN ? 'Width' : '线宽'}</label><input type="number" id="gcBackboneWidth" value="${c.backboneWidth}" min="0.1" max="6" step="0.1" data-redraw></div>
              <div class="param-item"><label class="mini-check"><input type="checkbox" id="gcBackboneDash" ${c.backboneDash ? 'checked' : ''} data-redraw> ${EN ? 'Dashed' : '虚线'}</label></div>
              <div class="param-item"><label>${EN ? 'Line cap' : '端点样式'}</label><select id="gcBackboneLinecap" data-redraw><option value="butt"${c.backboneLinecap !== 'round' && c.backboneLinecap !== 'square' ? ' selected' : ''}>${EN ? 'Butt' : '平头'}</option><option value="round"${c.backboneLinecap === 'round' ? ' selected' : ''}>${EN ? 'Round' : '圆头'}</option><option value="square"${c.backboneLinecap === 'square' ? ' selected' : ''}>${EN ? 'Square' : '方头'}</option></select></div>
              <div class="param-item"><label>${EN ? 'End extension' : '延伸线长度'}</label><input type="number" id="gcBackboneExtend" value="${c.backboneExtend}" min="0" max="80" step="1" data-redraw></div>
          </div>

          
          <div class="axis-subsection">${EN ? 'Layout Settings' : '布局设置'}</div>
          <div class="param-grid cols-4">
              <div class="param-item"><label class="mini-check"><input type="checkbox" id="gcGlobalScaler" ${c.globalScaler ? 'checked' : ''} data-redraw> ${EN ? 'Global alignment (off: independent)' : '全局对齐（关闭则每簇独立）'}</label></div>
              <div class="param-item"><label>${EN ? 'Group gap' : '组间距'}</label><input type="number" id="gcGroupGap" value="${c.groupGap}" min="0" step="0.1" data-redraw></div>
          </div>

          <div class="axis-subsection">${EN ? 'Axis' : '轴线'}</div>
          <div class="param-grid cols-4">
              <div class="param-item"><label class="mini-check"><input type="checkbox" id="gcScaleAxisShow" ${c.scaleAxisShow ? 'checked' : ''} data-redraw> ${EN ? 'Show axis per cluster' : '每簇显示轴线'}</label></div>
              <div class="param-item"><label>${EN ? 'Vertical offset' : '垂直偏移'}</label><input type="number" id="gcScaleAxisOffset" value="${c.scaleAxisOffset}" step="1" data-redraw></div>
              <div class="param-item"><label>${EN ? 'Tick count (0=auto)' : '刻度份数（0=自动）'}</label><input type="number" id="gcTickCount" value="${c.tickCount}" min="0" max="30" step="1" data-redraw></div>
              <div class="param-item"><label>${EN ? 'Tick length' : '刻度长度'}</label><input type="number" id="gcScaleTickLength" value="${c.scaleTickLength}" min="0" step="1" data-redraw></div>
              <div class="param-item"><label>${EN ? 'Tick line color' : '刻度线颜色'}</label><input type="color" id="gcScaleLineColor" value="${c.scaleLineColor}" data-redraw></div>
              <div class="param-item"><label>${EN ? 'Axis line width' : '刻度线宽'}</label><input type="number" id="gcScaleLineWidth" value="${c.scaleLineWidth}" min="0.1" max="20" step="0.1" data-redraw></div>
              <div class="param-item"><label>${EN ? 'Axis line opacity' : '刻度线透明度'}</label><input type="number" id="gcScaleLineOpacity" value="${c.scaleLineOpacity}" min="0" max="1" step="0.05" data-redraw></div>
              <div class="param-item"><label>${EN ? 'Tick font size' : '刻度字号'}</label><input type="number" id="gcScaleTickFontSize" value="${c.scaleTickFontSize}" min="4" max="40" step="1" data-redraw></div>
              <div class="param-item"><label>${EN ? 'Tick text color' : '刻度文字颜色'}</label><input type="color" id="gcScaleTickColor" value="${c.scaleTickColor}" data-redraw></div>
              <div class="param-item"><label class="mini-check"><input type="checkbox" id="gcScaleTickBold" ${c.scaleTickBold ? 'checked' : ''} data-redraw> ${EN ? 'Tick bold' : '刻度加粗'}</label></div>
              <div class="param-item"><label class="mini-check"><input type="checkbox" id="gcScaleTickItalic" ${c.scaleTickItalic ? 'checked' : ''} data-redraw> ${EN ? 'Tick italic' : '刻度斜体'}</label></div>
              <div class="param-item"><label>${EN ? 'Tick anchor' : '文字对齐'}</label><select id="gcScaleTickAnchor" data-redraw><option value="auto"${c.scaleTickAnchor === 'auto' ? ' selected' : ''}>${EN ? 'Auto' : '自动'}</option><option value="start"${c.scaleTickAnchor === 'start' ? ' selected' : ''}>${EN ? 'Left/Top' : '左'}</option><option value="middle"${c.scaleTickAnchor === 'middle' ? ' selected' : ''}>${EN ? 'Center' : '中'}</option><option value="end"${c.scaleTickAnchor === 'end' ? ' selected' : ''}>${EN ? 'Right/Bottom' : '右'}</option></select></div>
              <div class="param-item"><label>${EN ? 'Tick rotate (°)' : '刻度旋转 (°)'}</label><input type="number" id="gcScaleTickRotate" value="${c.scaleTickRotate}" min="-180" max="180" step="1" data-redraw></div>
              <div class="param-item"><label>${EN ? 'Tick offset X' : '刻度横向偏移'}</label><input type="number" id="gcScaleTickDx" value="${c.scaleTickDx}" step="1" data-redraw></div>
              <div class="param-item"><label>${EN ? 'Tick offset Y' : '刻度纵向偏移'}</label><input type="number" id="gcScaleTickDy" value="${c.scaleTickDy}" step="1" data-redraw></div>
          </div>

          <div class="axis-subsection">${EN ? 'Cluster Breaks' : '断点设置'}</div>
          <div class="param-grid cols-4">
              <div class="param-item"><label class="mini-check"><input type="checkbox" id="bkShow" ${bk.show ? 'checked' : ''} data-break> ${EN ? 'Apply breaks' : '应用断点'}</label></div>
              <div class="param-item"><label>${EN ? 'Name prefix' : '名称前缀'}</label><input type="text" id="bkPrefix" value="${bk.prefix}" data-break></div>
              <div class="param-item"><label>${EN ? 'Gap width' : '缺口宽度'}</label><input type="number" id="bkGapWidth" value="${bk.gapWidth}" min="0" max="60" step="1" data-break></div>
              <div class="param-item"><label>${EN ? 'Mask color' : '遮罩颜色'}</label><input type="color" id="bkMaskColor" value="${bk.maskColor}" data-break></div>
              <div class="param-item"><label>${EN ? 'Mark color' : '标记颜色'}</label><input type="color" id="bkMarkColor" value="${bk.markColor}" data-break></div>
              <div class="param-item"><label>${EN ? 'Mark width' : '标记线宽'}</label><input type="number" id="bkMarkWidth" value="${bk.markWidth}" min="0.1" max="6" step="0.1" data-break></div>
              <div class="param-item"><label>${EN ? 'Mark length' : '标记长度'}</label><input type="number" id="bkMarkLength" value="${bk.markLength}" min="2" max="40" step="1" data-break></div>
          </div>
          </div>

          <div class="param-panel">
            <div class="param-panel-title">${EN ? 'Synteny Link Settings' : '共线连线设置'}</div>
            <div class="param-grid cols-4">
                <div class="param-item"><label class="mini-check"><input type="checkbox" id="lsLinkShow" ${ls.linkShow !== false ? 'checked' : ''} data-style> ${EN ? 'Show links' : '显示共线连线'}</label></div>
                <div class="param-item"><label>${EN ? 'Link type' : '连线类型'}</label><select id="lsLinkType" data-style><option value="linear"${ls.linkType !== 'curve' ? ' selected' : ''}>${EN ? 'Linear' : '直线带'}</option><option value="curve"${ls.linkType === 'curve' ? ' selected' : ''}>${EN ? 'Curve' : '曲线带'}</option></select></div>
                <div class="param-item"><label>${EN ? 'Color source' : '颜色来源'}</label>
                  <select id="lsLinkColorMode" data-style>
                    <option value="fixed"${ls.linkColorMode !== 'gene' ? ' selected' : ''}>${EN ? 'Fixed' : '固定颜色'}</option>
                    <option value="gene"${ls.linkColorMode === 'gene' ? ' selected' : ''}>${EN ? 'Gene colour' : '基因颜色'}</option>
                  </select></div>
                <div class="param-item"><label>${EN ? 'Link color' : '连线颜色'}</label><input type="color" id="lsLinkColor" value="${ls.linkColor}" data-style></div>
                <div class="param-item"><label>${EN ? 'Width extension' : '宽度扩展'}</label><input type="number" id="lsLinkWidth" value="${ls.linkWidth}" min="-20" max="20" step="0.5" data-style></div>
                <div class="param-item"><label>${EN ? 'Band height' : '色带高度'}</label><input type="number" id="lsLinkHeight" value="${ls.linkHeight}" min="1" max="20" step="1" data-style></div>
                <div class="param-item"><label>${EN ? 'Fill opacity' : '填充透明度'}</label><input type="number" id="lsLinkOpacity" value="${ls.linkOpacity}" min="0" max="1" step="0.05" data-style></div>
            </div>
          </div>

          <div class="param-panel">
            <div class="param-panel-title">${EN ? 'Label Settings' : '标签设置'}</div>
            <div class="axis-subsection">${EN ? 'Gene Labels' : '基因标签'}</div>
            <div class="param-grid cols-4">
                <div class="param-item"><label class="mini-check"><input type="checkbox" id="gcLabelShow" ${c.labelShow !== false ? 'checked' : ''} data-redraw> ${EN ? 'Show gene labels' : '显示基因标签'}</label></div>
                <div class="param-item"><label>${EN ? 'Font size' : '字号'}</label><input type="number" id="gcLabelFontSize" value="${c.labelFontSize}" min="4" max="40" step="1" data-redraw></div>
                <div class="param-item"><label>${EN ? 'Color' : '颜色'}</label><input type="color" id="gcLabelColor" value="${c.labelColor}" data-redraw></div>
                <div class="param-item"><label class="mini-check"><input type="checkbox" id="gcLabelBold" ${c.labelBold ? 'checked' : ''} data-redraw> ${EN ? 'Bold' : '加粗'}</label></div>
                <div class="param-item"><label class="mini-check"><input type="checkbox" id="gcLabelItalic" ${c.labelItalic ? 'checked' : ''} data-redraw> ${EN ? 'Italic' : '斜体'}</label></div>
                <div class="param-item"><label>${EN ? 'Position' : '位置'}</label><select id="gcLabelPosition" data-redraw><option value="inside"${c.labelPosition !== 'above' ? ' selected' : ''}>${EN ? 'Inside' : '内部显示'}</option><option value="above"${c.labelPosition === 'above' ? ' selected' : ''}>${EN ? 'Above' : '上方显示'}</option></select></div>
                <div class="param-item"><label>${EN ? 'Text anchor' : '文字对齐'}</label><select id="gcLabelAnchor" data-redraw><option value="auto"${c.labelAnchor === 'auto' ? ' selected' : ''}>${EN ? 'Auto' : '自动'}</option><option value="start"${c.labelAnchor === 'start' ? ' selected' : ''}>${EN ? 'Left/Top' : '左'}</option><option value="middle"${c.labelAnchor === 'middle' ? ' selected' : ''}>${EN ? 'Center' : '中'}</option><option value="end"${c.labelAnchor === 'end' ? ' selected' : ''}>${EN ? 'Right/Bottom' : '右'}</option></select></div>
                <div class="param-item"><label>${EN ? 'Offset X' : '横向偏移'}</label><input type="number" id="gcLabelOffsetX" value="${c.labelOffsetX}" step="any" data-redraw></div>
                <div class="param-item"><label>${EN ? 'Offset Y' : '纵向偏移'}</label><input type="number" id="gcLabelOffsetY" value="${c.labelOffsetY}" step="any" data-redraw></div>
                <div class="param-item"><label>${EN ? 'Angle (°)' : '倾斜角度 (°)'}</label><input type="number" id="gcLabelAngle" value="${c.labelAngle}" min="-90" max="90" step="1" data-redraw></div>
                <div class="param-item"><label>${EN ? 'Max chars (blank=no limit)' : '最长字符（留空不截断）'}</label><input type="number" id="gcLabelMax" value="${c.labelMax > 0 ? c.labelMax : ''}" min="1" max="60" step="1" data-redraw></div>
            </div>

            <div class="axis-subsection">${EN ? 'Cluster Labels' : '簇名标签'}</div>
            <div class="param-grid cols-4">
                <div class="param-item"><label>${EN ? 'Cluster label size' : '簇名字号'}</label><input type="number" id="gcRowLabelFontSize" value="${c.rowLabelFontSize}" min="4" max="40" step="1" data-redraw></div>
                <div class="param-item"><label>${EN ? 'Color' : '颜色'}</label><input type="color" id="gcRowLabelColor" value="${c.rowLabelColor}" data-redraw></div>
                <div class="param-item"><label class="mini-check"><input type="checkbox" id="gcRowLabelBold" ${c.rowLabelBold ? 'checked' : ''} data-redraw> ${EN ? 'Bold' : '加粗'}</label></div>
                <div class="param-item"><label class="mini-check"><input type="checkbox" id="gcRowLabelItalic" ${c.rowLabelItalic ? 'checked' : ''} data-redraw> ${EN ? 'Italic' : '斜体'}</label></div>
                <div class="param-item"><label>${EN ? 'Text anchor' : '文字对齐'}</label><select id="gcRowLabelAnchor" data-redraw><option value="auto"${c.rowLabelAnchor === 'auto' ? ' selected' : ''}>${EN ? 'Auto' : '自动'}</option><option value="start"${c.rowLabelAnchor === 'start' ? ' selected' : ''}>${EN ? 'Left/Top' : '左'}</option><option value="middle"${c.rowLabelAnchor === 'middle' ? ' selected' : ''}>${EN ? 'Center' : '中'}</option><option value="end"${c.rowLabelAnchor === 'end' ? ' selected' : ''}>${EN ? 'Right/Bottom' : '右'}</option></select></div>
                <div class="param-item"><label>${EN ? 'Label offset' : '簇名偏移'}</label><input type="number" id="gcRowLabelOffset" value="${c.rowLabelOffset}" step="1" data-redraw></div>
            </div>
          </div>
        `;
        container._state = c;
        container._layerState = ls;
        container._breakState = bk;
        renderLegendScaleBlock(app, c);
        container.querySelectorAll('[data-redraw],[data-style],[data-break]').forEach(el => {
            el.addEventListener('change', () => {
                app.state.cluster = readSettings(container);
                app.state.layerStyle = readLayerStyle(container);
                app.state.breakStyle = readBreakStyle(container);
                if (el.hasAttribute('data-break')) {
                    renderLayerTable(app);
                    refreshColorPanel(app);
                }
                if (app.state.currentSvg) app.drawChart();
            });
        });
        const strokeModeSel = container.querySelector('#gcStrokeColorMode');
        if (strokeModeSel) {
            const updateStrokeColorVisibility = () => {
                const item = container.querySelector('#gcStrokeColorItem');
                if (item) item.style.display = strokeModeSel.value === 'fixed' ? '' : 'none';
            };
            strokeModeSel.addEventListener('change', updateStrokeColorVisibility);
            updateStrokeColorVisibility();
        }
    }

    function renderDataFormatPanel(app) {
        const container = app.$('dataFormatPanelContainer');
        if (!container) return;
        const s = app.state;
        const isLong = s.dataFormat === 'long';
        container.innerHTML = `
          <div class="param-panel">
            <div class="param-panel-title">${EN ? 'Data Format' : '数据格式'}</div>
            <div class="mode-tabs">
              <label><input type="radio" name="gcDataFormat" value="wide" ${!isLong ? 'checked' : ''}> ${EN ? 'Wide: gene string' : '宽格式：基因字符串列'}</label>
              <label><input type="radio" name="gcDataFormat" value="long" ${isLong ? 'checked' : ''}> ${EN ? 'Long: start/end/name' : '长格式：起始/终止/名称列'}</label>
            </div>
          </div>
        `;
        container.querySelectorAll('input[name="gcDataFormat"]').forEach(r => {
            r.addEventListener('change', () => {
                const v = container.querySelector('input[name="gcDataFormat"]:checked').value;
                s.dataFormat = v;
                const long = v === 'long';
                ['genesColItem', 'startColItem', 'endColItem', 'nameColItem'].forEach(id => {
                    const el = app.$(id);
                    if (el) el.style.display = id === 'genesColItem' ? (long ? 'none' : '') : (long ? '' : 'none');
                });
                renderLayerTable(app);
                refreshColorPanel(app);
                if (s.currentSvg) app.drawChart();
            });
        });
        ['genesColItem', 'startColItem', 'endColItem', 'nameColItem'].forEach(id => {
            const el = app.$(id);
            if (!el) return;
            el.style.display = id === 'genesColItem' ? (isLong ? 'none' : '') : (isLong ? '' : 'none');
        });
    }

    function renderRolePanel(app) {
        const container = app.$('rolePanelContainer');
        if (!container) return;
        container.className = 'param-panel';
        container.innerHTML = `
          <div class="param-panel-title">${EN ? 'Data Columns' : '数据列'}</div>
          <div class="param-grid cols-4">
            <div class="param-item"><label>${EN ? 'Group column' : '分组列（每行一个基因簇）'}</label><select id="groupColSel" disabled><option value="">${T.noDataPlaceholder}</option></select></div>
            <div class="param-item" id="genesColItem"><label>${EN ? 'Gene string column' : '基因字符串列'}</label><select id="genesColSel" disabled><option value="">${T.noDataPlaceholder}</option></select></div>
            <div class="param-item" id="startColItem"><label>${EN ? 'Start column' : '起始列'}</label><select id="startColSel" disabled><option value="">${T.noDataPlaceholder}</option></select></div>
            <div class="param-item" id="endColItem"><label>${EN ? 'End column' : '终止列'}</label><select id="endColSel" disabled><option value="">${T.noDataPlaceholder}</option></select></div>
            <div class="param-item" id="nameColItem"><label>${EN ? 'Name column (optional)' : '名称列（可选）'}</label><select id="nameColSel" disabled><option value="">${T.noDataPlaceholder}</option></select></div>
            <div class="param-item"><label>${EN ? 'Range start column (optional)' : '范围起始列（可选）'}</label><select id="rangeStartColSel" disabled><option value="">${T.noDataPlaceholder}</option></select></div>
            <div class="param-item"><label>${EN ? 'Range end column (optional)' : '范围终止列（可选）'}</label><select id="rangeEndColSel" disabled><option value="">${T.noDataPlaceholder}</option></select></div>
          </div>
        `;
        const map = { groupColSel: 'group', genesColSel: 'genes', startColSel: 'start', endColSel: 'end', nameColSel: 'name', rangeStartColSel: 'rangeStart', rangeEndColSel: 'rangeEnd' };
        Object.keys(map).forEach(id => {
            const el = app.$(id);
            if (el) el.addEventListener('change', () => {
                app.state.roles[map[id]] = el.value;
                renderLayerTable(app);
                refreshColorPanel(app);
                if (app.state.currentSvg) app.drawChart();
            });
        });
        fillRoleSelects(app);
    }

    function renderSortPanel(app) {
        const container = app.$('sortPanelContainer');
        if (!container) return;
        const s = app.state;
        if (!s.customOrder) s.customOrder = collectGroupNames(buildRows(app)).join(', ');
        container.className = 'param-panel';
        container.innerHTML = `
          <div class="param-panel-title">${EN ? 'Sort' : '排序'}</div>
          <div class="param-grid cols-4">
            <div class="param-item"><label>${EN ? 'Sort by' : '排序依据'}</label>
              <select id="sortBy">
                <option value="input" ${s.sortBy === 'input' ? 'selected' : ''}>${EN ? 'Input order' : '输入顺序'}</option>
                <option value="name" ${s.sortBy === 'name' ? 'selected' : ''}>${EN ? 'Group name' : '按分组名'}</option>
                <option value="length" ${s.sortBy === 'length' ? 'selected' : ''}>${EN ? 'Cluster length' : '按基因簇长度'}</option>
                <option value="count" ${s.sortBy === 'count' ? 'selected' : ''}>${EN ? 'Gene count' : '按基因数量'}</option>
                <option value="custom" ${s.sortBy === 'custom' ? 'selected' : ''}>${EN ? 'Custom order' : '自定义顺序'}</option>
              </select></div>
            <div class="param-item" id="sortCustomItem"><label>${EN ? 'Custom order' : '自定义顺序'}</label><input type="text" id="sortCustomOrder" style="width:100%;box-sizing:border-box;" value="${PC.escapeHtml(s.customOrder || '')}"></div>
            <div class="param-item"><label>${EN ? 'Direction' : '方向'}</label>
              <select id="sortDir">
                <option value="asc" ${s.sortDir !== 'desc' ? 'selected' : ''}>${EN ? 'Ascending' : '升序'}</option>
                <option value="desc" ${s.sortDir === 'desc' ? 'selected' : ''}>${EN ? 'Descending' : '降序'}</option>
              </select></div>
          </div>
        `;
        const customItem = container.querySelector('#sortCustomItem');
        const updateCustomVisibility = () => {
            if (customItem) customItem.style.display = s.sortBy === 'custom' ? '' : 'none';
        };
        ['sortBy', 'sortDir'].forEach(id => {
            const el = app.$(id);
            if (el) el.addEventListener('change', () => {
                s[id] = el.value;
                updateCustomVisibility();
                if (s.currentSvg) app.drawChart();
            });
        });
        const customOrderEl = app.$('sortCustomOrder');
        if (customOrderEl) customOrderEl.addEventListener('input', () => {
            s.customOrder = customOrderEl.value;
            if (s.currentSvg) app.drawChart();
        });
        updateCustomVisibility();
    }

    let gradientUid = 0;

    function gradientFill(g, fill, vertical) {
        if (!g) return fill;
        const dir = g.direction === 'up' || g.direction === 'down' ? g.direction : 'center';
        const key = (vertical ? 'v|' : 'h|') + dir + '|' + g.strength + '|' + fill;
        if (g.cache.has(key)) return 'url(#' + g.cache.get(key) + ')';
        const base = d3.color(fill);
        if (!base) return fill;
        const id = g.prefix + g.cache.size;
        const light = base.brighter(g.strength).formatHex();
        const grad = g.defs.append('linearGradient').attr('id', id)
            .attr('x1', vertical ? '0%' : '50%')
            .attr('x2', vertical ? '100%' : '50%')
            .attr('y1', vertical ? '50%' : '0%')
            .attr('y2', vertical ? '50%' : '100%');
        if (dir === 'center') {
            grad.append('stop').attr('offset', '0%').attr('stop-color', fill);
            grad.append('stop').attr('offset', '50%').attr('stop-color', light);
            grad.append('stop').attr('offset', '100%').attr('stop-color', fill);
        } else if (dir === 'up') {
            grad.append('stop').attr('offset', '0%').attr('stop-color', light);
            grad.append('stop').attr('offset', '100%').attr('stop-color', fill);
        } else {
            grad.append('stop').attr('offset', '0%').attr('stop-color', fill);
            grad.append('stop').attr('offset', '100%').attr('stop-color', light);
        }
        g.cache.set(key, id);
        return 'url(#' + id + ')';
    }

    function drawArrow(parent, o) {
        const { x1, x2, y, h, dir, head, fill, stroke, strokeWidth, opacity, gradient } = o;
        const left = Math.min(x1, x2), right = Math.max(x1, x2);
        const w = right - left;
        if (w <= 0.5 || h <= 0) return;
        const hh = Math.max(2, Math.min(h * 0.9, w * (head || 0.42)));
        const top = y - h / 2, bot = y + h / 2;
        let d;
        if (o.style === 'arrow-1') {
            const hy = h * 0.75;
            if (dir >= 0) {
                d = 'M' + left + ',' + top + 'L' + (right - hh) + ',' + top + 'L' + (right - hh) + ',' + (y - hy) + 'L' + right + ',' + y + 'L' + (right - hh) + ',' + (y + hy) + 'L' + (right - hh) + ',' + bot + 'L' + left + ',' + bot + 'Z';
            } else {
                d = 'M' + right + ',' + top + 'L' + (left + hh) + ',' + top + 'L' + (left + hh) + ',' + (y - hy) + 'L' + left + ',' + y + 'L' + (left + hh) + ',' + (y + hy) + 'L' + (left + hh) + ',' + bot + 'L' + right + ',' + bot + 'Z';
            }
        } else if (dir >= 0) {
            d = 'M' + left + ',' + top + 'L' + (right - hh) + ',' + top + 'L' + right + ',' + y + 'L' + (right - hh) + ',' + bot + 'L' + left + ',' + bot + 'Z';
        } else {
            d = 'M' + right + ',' + top + 'L' + (left + hh) + ',' + top + 'L' + left + ',' + y + 'L' + (left + hh) + ',' + bot + 'L' + right + ',' + bot + 'Z';
        }
        const el = parent.append('path').attr('d', d).attr('fill', gradientFill(gradient, fill, false)).attr('opacity', opacity);
        if (stroke && strokeWidth > 0) el.attr('stroke', stroke).attr('stroke-width', strokeWidth);
        return el;
    }

    function drawVerticalArrow(parent, o) {
        const { y1, y2, x, w, dir, head, fill, stroke, strokeWidth, opacity, gradient } = o;
        const top = Math.min(y1, y2), bot = Math.max(y1, y2);
        const h = bot - top;
        if (h <= 0.5 || w <= 0) return;
        const hw = Math.max(2, Math.min(w * 0.9, h * (head || 0.42)));
        const left = x - w / 2, right = x + w / 2;
        let d;
        if (o.style === 'arrow-1') {
            const hx = w * 0.75;
            if (dir >= 0) {
                d = 'M' + left + ',' + top + 'L' + left + ',' + (bot - hw) + 'L' + (x - hx) + ',' + (bot - hw) + 'L' + x + ',' + bot + 'L' + (x + hx) + ',' + (bot - hw) + 'L' + right + ',' + (bot - hw) + 'L' + right + ',' + top + 'Z';
            } else {
                d = 'M' + left + ',' + bot + 'L' + left + ',' + (top + hw) + 'L' + (x - hx) + ',' + (top + hw) + 'L' + x + ',' + top + 'L' + (x + hx) + ',' + (top + hw) + 'L' + right + ',' + (top + hw) + 'L' + right + ',' + bot + 'Z';
            }
        } else if (dir >= 0) {
            d = 'M' + left + ',' + top + 'L' + left + ',' + (bot - hw) + 'L' + x + ',' + bot + 'L' + right + ',' + (bot - hw) + 'L' + right + ',' + top + 'Z';
        } else {
            d = 'M' + left + ',' + bot + 'L' + left + ',' + (top + hw) + 'L' + x + ',' + top + 'L' + right + ',' + (top + hw) + 'L' + right + ',' + bot + 'Z';
        }
        const el = parent.append('path').attr('d', d).attr('fill', gradientFill(gradient, fill, true)).attr('opacity', opacity);
        if (stroke && strokeWidth > 0) el.attr('stroke', stroke).attr('stroke-width', strokeWidth);
        return el;
    }

    function clipLabel(text, max) {
        const s = String(text || '');
        if (!(max > 0) || s.length <= max) return s;
        return s.slice(0, Math.max(1, max - 1)) + '…';
    }

    function mergeBreaks(breaks, min, max) {
        if (!breaks || !breaks.length) return [];
        const arr = breaks.map(b => {
            const a = Math.min(b.start, b.end), z = Math.max(b.start, b.end);
            return { start: Math.max(min, a), end: Math.min(max, z) };
        }).filter(b => b.end > b.start).sort((a, b) => a.start - b.start);
        const out = [];
        arr.forEach(b => {
            const last = out[out.length - 1];
            if (last && b.start <= last.end) last.end = Math.max(last.end, b.end);
            else out.push({ start: b.start, end: b.end });
        });
        return out;
    }

    function makeBreakScale(base, breaks, rangeStart, rangeEnd, gapPx) {
        const domain = base.domain();
        const min = domain[0], max = domain[domain.length - 1];
        const merged = mergeBreaks(breaks, min, max);
        const gap = Math.max(0, gapPx || 0);
        if (!merged.length || gap <= 0) return { scale: base, breaks: [] };
        const dir = rangeEnd >= rangeStart ? 1 : -1;
        const len = Math.abs(rangeEnd - rangeStart);
        let removed = 0;
        merged.forEach(b => { removed += Math.abs(base(b.end) - base(b.start)); });
        if (!(removed > 0) || removed >= len) return { scale: base, breaks: [] };
        const rawLen = len - removed;
        const gapRaw = gap * rawLen / Math.max(1, len - gap * merged.length);
        const factor = len / Math.max(1, rawLen + gapRaw * merged.length);
        const domainPoints = [min];
        const rangePoints = [rangeStart];
        let cumulative = 0;
        merged.forEach(b => {
            const bs = (base(b.start) - rangeStart) * dir;
            const be = (base(b.end) - rangeStart) * dir;
            const start = bs - cumulative;
            domainPoints.push(b.start, b.end);
            rangePoints.push(rangeStart + dir * start * factor, rangeStart + dir * (start + gapRaw) * factor);
            cumulative += be - bs;
        });
        domainPoints.push(max);
        rangePoints.push(rangeEnd);
        return { scale: d3.scaleLinear().domain(domainPoints).range(rangePoints), breaks: merged };
    }

    function rowTicks(scale, span, breaks, tickCount) {
        const count = tickCount > 0 ? Math.max(2, Math.min(30, tickCount)) : Math.max(2, Math.min(12, Math.floor(span / 64)));
        let ticks = scale.ticks ? scale.ticks(count) : scale.domain();
        if (breaks && breaks.length) ticks = ticks.filter(v => !breaks.some(b => v >= b.start && v <= b.end));
        return ticks;
    }

    function drawScaleAxis(parent, scale, o) {
        const axisFn = o.isH ? d3.axisBottom(scale) : d3.axisLeft(scale);
        axisFn.tickSizeOuter(0).tickSizeInner(o.tickLength).tickFormat(d3.format(',d'));
        const ticks = rowTicks(scale, o.span, o.breaks, o.tickCount);
        if (ticks && ticks.length) axisFn.tickValues(ticks);
        const lineWidth = o.lineWidth != null ? Math.max(0.1, o.lineWidth) : 1;
        const lineOpacity = o.lineOpacity != null ? Math.max(0, Math.min(1, o.lineOpacity)) : 1;
        const offset = o.thick / 2 + 5 + o.offset;
        const g = parent.append('g').attr('class', 'gene-cluster-scale-axis')
            .attr('transform', o.isH ? `translate(0,${offset})` : `translate(${offset},0)`)
            .call(axisFn);
        const fontSize = o.fontSize || 10;
        g.selectAll('text').attr('font-size', fontSize).attr('fill', o.tickColor)
            .attr('font-weight', o.tickBold ? 'bold' : 'normal')
            .attr('font-style', o.tickItalic ? 'italic' : 'normal')
            .attr('font-family', o.fontFamily || null)
            .attr('dx', o.tickDx || 0)
            .attr('dy', (0.71 + (o.tickDy || 0) / fontSize) + 'em');
        if (o.tickAnchor && o.tickAnchor !== 'auto') {
            g.selectAll('text').attr('text-anchor', o.tickAnchor);
        }
        if (o.tickRotate) {
            g.selectAll('text').each(function () {
                const tx = parseFloat(this.getAttribute('x')) || 0;
                const ty = parseFloat(this.getAttribute('y')) || 0;
                this.setAttribute('transform', `rotate(${o.tickRotate},${tx},${ty})`);
            });
        }
        g.selectAll('line,path').attr('stroke', o.lineColor).attr('stroke-width', lineWidth).attr('stroke-opacity', lineOpacity);
        if (o.tickLength <= 0) g.selectAll('.tick line').attr('display', 'none');
        if (o.breaks && o.breaks.length && o.bk) {
            g.select('.domain').attr('display', 'none');
            const range = scale.range();
            const lo = Math.min(range[0], range[range.length - 1]);
            const hi = Math.max(range[0], range[range.length - 1]);
            const cuts = o.breaks.map(br => {
                const x1 = scale(br.start), x2 = scale(br.end);
                return [Math.min(x1, x2), Math.max(x1, x2)];
            }).filter(c => c[1] > c[0]).sort((a, b) => a[0] - b[0]);
            const seg = (s, e) => {
                if (e - s < 0.5) return;
                const ln = o.isH
                    ? g.append('line').attr('x1', s).attr('y1', 0).attr('x2', e).attr('y2', 0)
                    : g.append('line').attr('x1', 0).attr('y1', s).attr('x2', 0).attr('y2', e);
                ln.attr('class', 'axis-seg').attr('stroke', o.lineColor).attr('stroke-width', lineWidth).attr('stroke-opacity', lineOpacity);
            };
            let cursor = lo;
            cuts.forEach(c => { seg(cursor, Math.min(c[0], hi)); cursor = Math.max(cursor, c[1]); });
            seg(cursor, hi);
            const half = Math.max(1, (o.bk.markLength || 12) / 2);
            const dx = half * 0.6;
            cuts.forEach(c => {
                c.forEach(x => {
                    const mk = o.isH
                        ? g.append('line').attr('x1', x - dx).attr('y1', half).attr('x2', x + dx).attr('y2', -half)
                        : g.append('line').attr('x1', -dx).attr('y1', x - half).attr('x2', dx).attr('y2', x + half);
                    mk.attr('class', 'axis-break-mark').attr('stroke', o.bk.markColor).attr('stroke-width', o.bk.markWidth);
                });
            });
        }
        return g;
    }

    function drawScaleLegend(svg, o) {
        const fmt = d3.format(',d');
        let px = o.plotW / o.maxSpan * o.scaleLength;
        let label = fmt(Math.max(0, Math.round(o.scaleLength)));
        if (px > o.plotW * 0.9) {
            const raw = o.maxSpan / 10;
            const pow = Math.pow(10, Math.floor(Math.log10(raw)));
            const n = raw / pow;
            const autoLen = (n < 1.5 ? 1 : n < 3 ? 2 : n < 7 ? 5 : 10) * pow;
            px = o.plotW / o.maxSpan * autoLen;
            label = fmt(Math.max(0, Math.round(autoLen)));
        }
        if (px <= 4 || px > o.plotW * 0.9) return;
        const y = o.plotY + o.plotH + 18;
        const strokeW = o.strokeWidth != null ? Math.max(0.1, Number(o.strokeWidth)) : 2;
        const tickH = o.tickHeight != null ? Math.max(0, Number(o.tickHeight)) : 10;
        const pos = o.tickPosition || 'symmetric';
        const topTick = pos === 'bottom' ? 0 : (pos === 'top' ? tickH : tickH / 2);
        const botTick = pos === 'top' ? 0 : (pos === 'bottom' ? tickH : tickH / 2);
        const textOffsetY = o.textOffsetY || 0;
        const textY = y - 8 + textOffsetY;
        const g = svg.append('g').attr('class', 'gene-cluster-scale-legend')
            .attr('transform', `translate(${o.offsetX || 0},${o.offsetY || 0})`)
            .style('cursor', 'move');
        const topPad = Math.max(14, topTick + 4, Math.max(0, -textOffsetY) + (o.fontSize || 12) + 4);
        const botPad = Math.max(14, botTick + 4, Math.max(0, textOffsetY) + 4);
        g.append('rect').attr('x', o.plotX - 8).attr('y', y - topPad)
            .attr('width', px + 16).attr('height', topPad + botPad).attr('fill', 'transparent');
        g.append('path').attr('d', `M${o.plotX},${y - topTick}L${o.plotX},${y + botTick}M${o.plotX},${y}L${o.plotX + px},${y}M${o.plotX + px},${y - topTick}L${o.plotX + px},${y + botTick}`)
            .attr('fill', 'none').attr('stroke', o.color).attr('stroke-width', strokeW);
        g.append('text').attr('x', o.plotX + px / 2).attr('y', textY)
            .attr('text-anchor', 'middle').attr('font-size', o.fontSize)
            .attr('font-weight', o.textBold ? 'bold' : 'normal')
            .attr('font-style', o.textItalic ? 'italic' : 'normal')
            .attr('fill', o.textColor || o.color)
            .attr('font-family', o.fontFamily || null).text(label);
        const syncOffsetInputs = () => {
            if (!o.offsetInputs) return;
            if (o.offsetInputs.x) o.offsetInputs.x.value = o.offsetX || 0;
            if (o.offsetInputs.y) o.offsetInputs.y.value = o.offsetY || 0;
        };
        g.call(d3.drag()
            .container(function () { return this.parentNode; })
            .on('start', function (ev) {
                g.raise();
                g.style('cursor', 'grabbing');
                if (ev.sourceEvent) ev.sourceEvent.stopPropagation();
            })
            .on('drag', function (ev) {
                o.offsetX = (o.offsetX || 0) + (ev.dx || 0);
                o.offsetY = (o.offsetY || 0) + (ev.dy || 0);
                g.attr('transform', `translate(${o.offsetX},${o.offsetY})`);
                syncOffsetInputs();
            })
            .on('end', function () {
                g.style('cursor', 'move');
                if (o.onDragEnd) o.onDragEnd(o.offsetX || 0, o.offsetY || 0);
            })
        );
    }

    function ribbonPath(a, b, isH, linear, wext, hext) {
        const u = a.x1 - wext, r = a.x2 + wext;
        const aRow = a.row + hext, bRow = b.row - hext;
        const swap = a.dir !== b.dir;
        const v = swap ? b.x2 + wext : b.x1 - wext;
        const p = swap ? b.x1 - wext : b.x2 + wext;
        if (linear) {
            if (isH) return `M${u},${aRow}L${v},${bRow}L${p},${bRow}L${r},${aRow}Z`;
            return `M${aRow},${u}L${bRow},${v}L${bRow},${p}L${aRow},${r}Z`;
        }
        const link = (x1, y1, x2, y2) => {
            const my = (y1 + y2) / 2;
            return `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`;
        };
        if (isH) {
            return link(u, aRow, v, bRow) + link(p, bRow, r, aRow).replace('M', 'L') + 'Z';
        }
        const linkV = (y1, x1, y2, x2) => {
            const mx = (x1 + x2) / 2;
            return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
        };
        return linkV(u, aRow, v, bRow) + linkV(p, bRow, r, aRow).replace('M', 'L') + 'Z';
    }

    function drawSyntenyLinks(svg, groups, style, isH, colorOf) {
        if (style.linkShow === false) return;
        const names = Object.keys(groups).filter(n => groups[n].length >= 2 && groups[n][0].name);
        if (!names.length) return;
        const g = svg.append('g').attr('class', 'gene-cluster-links').lower();
        const linear = style.linkType !== 'curve';
        const wext = style.linkWidth || 0;
        const hext = Math.max(2, (style.linkHeight || 6));
        names.forEach(name => {
            const pts = groups[name].slice().sort((x, y) => x.row - y.row);
            const fill = style.linkColorMode === 'gene' && colorOf ? colorOf(name) : style.linkColor;
            for (let i = 1; i < pts.length; i++) {
                const a = pts[i - 1], b = pts[i];
                const d = ribbonPath(a, b, isH, linear, wext, hext);
                g.append('path').attr('d', d)
                    .attr('fill', fill).attr('fill-opacity', style.linkOpacity);
            }
        });
    }

    function drawBreakMarks(rowG, o) {
        const { breaks, rowScale, thick, isH, bk } = o;
        if (!breaks || !breaks.length) return;
        const g = rowG.append('g').attr('class', 'gene-cluster-breaks');
        const half = Math.max(1, (bk.markLength || 12) / 2);
        const dx = half * 0.6;
        breaks.forEach(br => {
            const a = rowScale(br.start), b = rowScale(br.end);
            const lo = Math.min(a, b), hi = Math.max(a, b);
            const mask = Math.max(2, hi - lo);
            if (isH) {
                g.append('rect').attr('x', lo).attr('y', -thick / 2 - 2)
                    .attr('width', mask).attr('height', thick + 4)
                    .attr('fill', bk.maskColor).attr('pointer-events', 'none');
                [a, b].forEach(x => {
                    g.append('line').attr('x1', x - dx).attr('y1', half).attr('x2', x + dx).attr('y2', -half)
                        .attr('stroke', bk.markColor).attr('stroke-width', bk.markWidth).attr('pointer-events', 'none');
                });
            } else {
                g.append('rect').attr('x', -thick / 2 - 2).attr('y', lo)
                    .attr('width', thick + 4).attr('height', mask)
                    .attr('fill', bk.maskColor).attr('pointer-events', 'none');
                [a, b].forEach(y => {
                    g.append('line').attr('x1', -dx).attr('y1', y - half).attr('x2', dx).attr('y2', y + half)
                        .attr('stroke', bk.markColor).attr('stroke-width', bk.markWidth).attr('pointer-events', 'none');
                });
            }
        });
    }

    function drawChart(app) {
        const s = app.state;
        if (!s.data.length) { app.showTip(T.noData, 'error'); return; }
        if (!s.roles.group) { app.showTip(T.selectCols, 'error'); return; }
        if (s.dataFormat === 'long' && (!s.roles.start || !s.roles.end)) { app.showTip(T.longColsMissing, 'error'); return; }
        if (s.dataFormat !== 'long' && !s.roles.genes) { app.showTip(T.wideColsMissing, 'error'); return; }

        const rows = buildRows(app);
        if (!rows.length) { app.showTip(T.noValid, 'error'); return; }

        const p = PC.readCommonParams(app, { width: 900, height: 600 });
        p.direction = s.barDirection || 'horizontal';
        const c = readSettings(app.$('clusterPanelContainer'));
        s.cluster = c;
        const ls = readLayerStyle(app.$('clusterPanelContainer'));
        s.layerStyle = ls;
        const bk = readBreakStyle(app.$('clusterPanelContainer'));
        s.breakStyle = bk;
        const layers = readLayerTable(app);
        s.geneLayers = layers;

        let minStart = Infinity, maxEnd = -Infinity;
        rows.forEach(r => {
            if (r.rangeMin < minStart) minStart = r.rangeMin;
            if (r.rangeMax > maxEnd) maxEnd = r.rangeMax;
        });
        if (!isFinite(minStart)) minStart = 0;
        if (!isFinite(maxEnd) || maxEnd <= minStart) maxEnd = minStart + 100;

        const isGlobal = !!c.globalScaler;
        const rawMaxSpan = Math.max(1, maxEnd - minStart);
        rows.forEach(r => {
            const merged = bk.show ? mergeBreaks(r.breaks, r.rangeMin, r.rangeMax) : [];
            let removed = 0;
            merged.forEach(b => { removed += b.end - b.start; });
            r.breakSegments = merged;
            r.effSpan = Math.max(1, (r.rangeMax - r.rangeMin) - removed);
        });
        let maxSpan = isGlobal ? rawMaxSpan : 0;
        if (!isGlobal) {
            rows.forEach(r => { if (r.effSpan > maxSpan) maxSpan = r.effSpan; });
        }
        if (!(maxSpan > 0)) maxSpan = 1;

        const isH = p.direction === 'horizontal';
        const margin = 30;
        const areaX = margin, areaY = margin;
        const areaW = p.width - 2 * margin;
        const areaH = p.height - 2 * margin;
        const axisPad = c.scaleAxisShow
            ? c.scaleTickFontSize + Math.abs(c.scaleTickLength || 0) + Math.abs(c.scaleAxisOffset || 0)
              + Math.abs(c.scaleTickDy || 0) + (c.scaleTickRotate ? c.scaleTickFontSize : 0) + 18
            : 26;
        let plotX, plotY, plotW, plotH, barX, barY, barW, barH;
        if (isH) {
            let maxLabelW = 0;
            rows.forEach(r => { const w = PC.estTextWidth(r.name, c.rowLabelFontSize) + Math.abs(c.rowLabelOffset || 0) + Math.max(0, c.backboneExtend || 0); if (w > maxLabelW) maxLabelW = w; });
            plotX = areaX;
            plotY = areaY + 20;
            plotW = Math.max(20, areaW - 30);
            plotH = Math.max(20, areaH - 20 - axisPad);
            barX = plotX + Math.min(maxLabelW + 6, plotW * 0.45);
            barY = plotY;
            barW = Math.max(20, plotW - (barX - plotX));
            barH = plotH;
        } else {
            plotX = areaX + axisPad;
            plotY = areaY;
            plotW = Math.max(20, areaW - axisPad - 30);
            plotH = Math.max(20, areaH - 34);
            barX = plotX;
            barY = plotY + c.rowLabelFontSize + Math.abs(c.rowLabelOffset || 0) + Math.max(0, c.backboneExtend || 0) + 6;
            barW = plotW;
            barH = Math.max(20, plotH - (barY - plotY));
        }

        const crossStart = isH ? plotY : plotX;
        const crossSpan = isH ? plotH : plotW;
        const rowSlot = crossSpan / Math.max(1, rows.length);
        const rowStep = rowSlot * (1 + Math.max(0, c.groupGap || 0) - 0.35);
        const rowOrigin = crossStart + crossSpan / 2 - (rows.length - 1) / 2 * rowStep;

        const names = collectGroupNames(rows);
        const baseColors = app.resolvePaletteColors(Math.max(1, names.length));
        const colorOf = name => {
            const idx = names.indexOf(name);
            return s.customColors[name] || baseColors[idx] || '#cccccc';
        };
        const geneNames = collectGeneNames(rows);
        const colorGenes = geneNames.filter(n => layers[n] && layers[n].color);
        const geneBase = app.resolvePaletteColors(Math.max(1, colorGenes.length));
        const geneColorOf = name => {
            const idx = colorGenes.indexOf(name);
            if (idx < 0) return ls.uncoloredFill;
            return s.geneColors[name] || geneBase[idx] || '#cccccc';
        };
        const hasColorLayer = colorGenes.length > 0;

        const canvas = PlotCanvas.create(app.chartPreview, {
            width: p.width, height: p.height,
            fontFamily: p.fontFamily, border: p.showCanvasBorder
        });
        const svg = canvas.root;
        svg.attr('font-family', p.fontFamily);
        s.currentSvg = canvas.node;

        const genesG = svg.append('g').attr('class', 'gene-cluster');
        const gradientDefs = svg.append('defs').attr('class', 'gene-cluster-gradients');
        const gradientCache = new Map();
        const gradientState = c.gradientOn ? {
            defs: gradientDefs,
            cache: gradientCache,
            prefix: 'gc-grad-' + (++gradientUid) + '-',
            strength: Math.max(0, Math.min(3, c.gradientStrength)),
            direction: c.gradientDirection
        } : null;
        const linkPoints = {};
        rows.forEach((r, rowIdx) => {
            const catCenter = rowOrigin + rowIdx * rowStep;
            const thick = rowSlot * Math.max(0.1, Math.min(1, c.heightRatio));
            const labelAbove = c.labelPosition === 'above';
            const labelOffset = labelAbove ? thick / 2 + 4 : 0;
            const fill = colorOf(r.name);
            const span = r.effSpan;
            const barLen = isH ? barW : barH;
            const rowW = isGlobal ? barLen : barLen * (span / maxSpan);
            const r0 = isH ? barX : barY + barH;
            const r1 = isH ? barX + rowW : barY + barH - rowW;
            const baseScale = d3.scaleLinear().domain([r.rangeMin, r.rangeMax]).range([r0, r1]);
            const bs = makeBreakScale(baseScale, r.breakSegments || [], r0, r1, bk.gapWidth);
            const rowScale = bs.scale;
            const rowBreaks = bs.breaks;
            const rowG = genesG.append('g').attr('class', 'gene-cluster-row')
                .attr('transform', isH ? `translate(0,${catCenter})` : `translate(${catCenter},0)`);

            if (c.backboneShow !== false && maxEnd > minStart) {
                const q1 = rowScale(r.rangeMin), q2 = rowScale(r.rangeMax);
                if (isFinite(q1) && isFinite(q2)) {
                    const ext = Math.max(0, c.backboneExtend || 0);
                    const line = rowG.append('line')
                        .attr('stroke', c.backboneColor).attr('stroke-width', c.backboneWidth)
                        .attr('stroke-linecap', c.backboneLinecap || 'butt')
                        .attr('pointer-events', 'none');
                    if (c.backboneDash) line.attr('stroke-dasharray', '4 3');
                    if (isH) line.attr('x1', q1 - ext).attr('x2', q2 + ext).attr('y1', 0).attr('y2', 0);
                    else line.attr('y1', q1 + ext).attr('y2', q2 - ext).attr('x1', 0).attr('x2', 0);
                }
            }

            rowG.append('text')
                .attr('class', 'gene-cluster-row-label')
                .attr(isH ? 'x' : 'y', (isH ? barX : barY) - Math.max(0, c.backboneExtend || 0) - (c.rowLabelOffset || 0))
                .attr(isH ? 'y' : 'x', 0)
                .attr('text-anchor', c.rowLabelAnchor && c.rowLabelAnchor !== 'auto' ? c.rowLabelAnchor : (isH ? 'end' : 'middle'))
                .attr('dominant-baseline', 'middle')
                .attr('font-size', c.rowLabelFontSize)
                .attr('font-weight', c.rowLabelBold ? 'bold' : 'normal')
                .attr('font-style', c.rowLabelItalic ? 'italic' : 'normal')
                .attr('fill', c.rowLabelColor)
                .attr('font-family', p.fontFamily)
                .attr('pointer-events', 'none')
                .text(r.name);

            if (c.scaleAxisShow) {
                drawScaleAxis(rowG, rowScale, {
                    isH: isH,
                    thick: thick,
                    offset: c.scaleAxisOffset,
                    tickLength: c.scaleTickLength,
                    fontSize: c.scaleTickFontSize,
                    tickBold: c.scaleTickBold,
                    tickItalic: c.scaleTickItalic,
                    tickColor: c.scaleTickColor,
                    lineColor: c.scaleLineColor,
                    lineWidth: c.scaleLineWidth,
                    lineOpacity: c.scaleLineOpacity,
                    tickRotate: c.scaleTickRotate,
                    tickAnchor: c.scaleTickAnchor,
                    tickDx: c.scaleTickDx,
                    tickDy: c.scaleTickDy,
                    span: span,
                    breaks: rowBreaks,
                    bk: bk,
                    tickCount: c.tickCount,
                    fontFamily: p.fontFamily
                });
            }

            r.genes.forEach(g => {
                const a = rowScale(g.start), b = rowScale(g.end);
                if (!isFinite(a) || !isFinite(b)) return;
                const flags = layers[g.name] || {};
                const colored = hasColorLayer && flags.color;
                const geneFill = hasColorLayer ? (colored ? geneColorOf(g.name) : ls.uncoloredFill) : fill;
                const geneStroke = c.strokeColorMode === 'gene' ? geneFill : c.strokeColor;
                const mid = (a + b) / 2;
                if (flags.link && g.name) {
                    if (!linkPoints[g.name]) linkPoints[g.name] = [];
                    linkPoints[g.name].push({ x1: a, x2: b, row: catCenter, dir: g.dir, name: g.name });
                }
                if (isH) {
                    drawArrow(rowG, {
                        x1: a, x2: b, y: 0, h: thick, dir: g.dir, head: c.arrowHead, style: c.arrowStyle,
                        fill: geneFill, stroke: geneStroke, strokeWidth: c.strokeWidth, opacity: c.opacity,
                        gradient: gradientState
                    });
                    if (c.labelShow !== false && flags.label && g.name) {
                        const label = clipLabel(g.name, c.labelMax);
                        if (label) {
                            const lx = mid + (c.labelOffsetX || 0);
                            const ly = (labelAbove ? -labelOffset : 0) + (c.labelOffsetY || 0);
                            rowG.append('text')
                                .attr('x', lx).attr('y', ly)
                                .attr('transform', `rotate(${c.labelAngle || 0}, ${lx}, ${ly})`)
                                .attr('text-anchor', c.labelAnchor && c.labelAnchor !== 'auto' ? c.labelAnchor : 'middle')
                                .attr('dominant-baseline', labelAbove ? 'auto' : 'middle')
                                .attr('font-size', c.labelFontSize)
                                .attr('font-weight', c.labelBold ? 'bold' : 'normal')
                                .attr('font-style', c.labelItalic ? 'italic' : 'normal')
                                .attr('fill', c.labelColor).attr('font-family', p.fontFamily).attr('pointer-events', 'none')
                                .text(label);
                        }
                    }
                } else {
                    drawVerticalArrow(rowG, {
                        y1: a, y2: b, x: 0, w: thick, dir: g.dir, head: c.arrowHead, style: c.arrowStyle,
                        fill: geneFill, stroke: geneStroke, strokeWidth: c.strokeWidth, opacity: c.opacity,
                        gradient: gradientState
                    });
                    if (c.labelShow !== false && flags.label && g.name) {
                        const label = clipLabel(g.name, c.labelMax);
                        if (label) {
                            const lx = (labelAbove ? -labelOffset : 0) + (c.labelOffsetX || 0);
                            const ly = mid + (c.labelOffsetY || 0);
                            rowG.append('text')
                                .attr('x', lx).attr('y', ly)
                                .attr('transform', `rotate(${c.labelAngle || 0}, ${lx}, ${ly})`)
                                .attr('text-anchor', c.labelAnchor && c.labelAnchor !== 'auto' ? c.labelAnchor : (labelAbove ? 'end' : 'middle'))
                                .attr('dominant-baseline', 'middle')
                                .attr('font-size', c.labelFontSize)
                                .attr('font-weight', c.labelBold ? 'bold' : 'normal')
                                .attr('font-style', c.labelItalic ? 'italic' : 'normal')
                                .attr('fill', c.labelColor).attr('font-family', p.fontFamily).attr('pointer-events', 'none')
                                .text(label);
                        }
                    }
                }
            });
            drawBreakMarks(rowG, { breaks: rowBreaks, rowScale: rowScale, thick: thick, isH: isH, bk: bk });
        });

        drawSyntenyLinks(svg, linkPoints, ls, isH, geneColorOf);

        if (!isGlobal) {
            drawScaleLegend(svg, {
                plotX: barX, plotY: plotY, plotW: barW, plotH: plotH,
                maxSpan: maxSpan, scaleLength: c.scaleLength, color: c.scaleColor,
                strokeWidth: c.scaleStrokeWidth,
                tickHeight: c.scaleTickHeight,
                tickPosition: c.scaleTickPosition,
                fontSize: c.scaleTextFontSize, fontFamily: p.fontFamily,
                textColor: c.scaleTextColor,
                textBold: c.scaleTextBold,
                textItalic: c.scaleTextItalic,
                textOffsetY: c.scaleTextOffsetY,
                offsetX: c.scaleLegendOffsetX || 0,
                offsetY: c.scaleLegendOffsetY || 0,
                onDragEnd: function (x, y) {
                    c.scaleLegendOffsetX = x;
                    c.scaleLegendOffsetY = y;
                    app.state.cluster = c;
                    const panel = app.$('clusterPanelContainer');
                    if (panel && panel._state) {
                        panel._state.scaleLegendOffsetX = x;
                        panel._state.scaleLegendOffsetY = y;
                    }
                }
            });
        }

        if (p.showLegend && names.length) {
            const legendNames = hasColorLayer ? colorGenes : names;
            const legendColors = hasColorLayer ? legendNames.map(n => geneColorOf(n)) : names.map(n => colorOf(n));
            PC.drawLegendOverlay(svg, {
                p: p,
                items: legendNames.map(n => ({ name: n, percent: null })),
                colors: legendColors,
                shape: 'rect',
                labelFormatter: it => it.name
            });
        }

        app.exportSvgBtn.disabled = false;
        app.exportPngBtn.disabled = false;
        app.showTip(PlotI18N.t('drawDone'), 'success');
    }

    PlotApp.create({
        exportName: 'gene_cluster',
        examples: [
            { label: EN ? 'Wide example' : '宽格式示例', data: PlotExamples.get('037', 'wide') },
            { label: EN ? 'Long example' : '长格式示例', data: PlotExamples.get('037', 'long') }
        ],
        importInfo: T.importInfo,
        stateExtra: initStateExtra(),

        syncLegendTitle: function (app) {
            const input = app.$('legendTitle');
            if (!app.state.legendTitleEdited && input) input.value = 'Gene';
        },

        setup: function (app) {
            const s = app.state;
            s.cluster = normalizeCluster(s.cluster);
            s.layerStyle = normalizeLayerStyle(s.layerStyle);
            s.breakStyle = normalizeBreakStyle(s.breakStyle);
            normalizeGeneLayers(app);
            if (s.barDirection == null) s.barDirection = 'horizontal';
            renderRolePanel(app);
            renderDataFormatPanel(app);
            renderSortPanel(app);
            renderLayerTable(app);
            renderSettingsPanels(app);
            refreshColorPanel(app);
        },

        onDataImported: function (app, res) {
            const s = app.state;
            s.columnTypes = res.columnTypes || {};
            const headers = res.headers || [];
            const find = (re, exclude) => headers.find(h => re.test(h) && h !== exclude);
            const groupCol = find(/^(source|group|cluster|sample|species|protein)/i)
                || find(/^(name|id)$/i) || headers[1] || headers[0] || '';
            const genesCol = find(/gene|domain|motif|feature|region|segment/i) || '';
            const startCol = find(/^(start|begin|from)/i) || '';
            const endCol = find(/^(end|stop|to)/i) || '';
            s.dataFormat = (startCol && endCol) ? 'long' : 'wide';
            s.roles = {
                group: groupCol,
                genes: genesCol,
                start: startCol,
                end: endCol,
                name: find(/^(gene|gene_?id|id|name|label)/i, groupCol) || '',
                rangeStart: '',
                rangeEnd: ''
            };
            s.customColors = {};
            s.geneColors = {};
            s.geneLayers = {};
            s.sortBy = 'input';
            s.sortDir = 'asc';
            s.customOrder = '';
            s.cluster = normalizeCluster(s.cluster);
            renderRolePanel(app);
            renderDataFormatPanel(app);
            renderSortPanel(app);
            renderLayerTable(app);
            renderSettingsPanels(app);
            refreshColorPanel(app);
            if (typeof app.syncLegendTitle === 'function') app.syncLegendTitle();
        },

        onReset: function (app) {
            const fresh = initStateExtra();
            app.state.roles = fresh.roles;
            app.state.dataFormat = fresh.dataFormat;
            app.state.sortBy = fresh.sortBy;
            app.state.sortDir = fresh.sortDir;
            app.state.customOrder = fresh.customOrder;
            app.state.customColors = {};
            app.state.geneColors = {};
            app.state.geneLayers = {};
            app.state.layerStyle = layerStyleDefault();
            app.state.breakStyle = breakStyleDefault();
            app.state.cluster = clusterDefault();
            renderRolePanel(app);
            renderDataFormatPanel(app);
            renderSortPanel(app);
            renderLayerTable(app);
            renderSettingsPanels(app);
            refreshColorPanel(app);
        },

        onStateRestored: function (app) {
            const s = app.state;
            s.cluster = normalizeCluster(s.cluster);
            s.layerStyle = normalizeLayerStyle(s.layerStyle);
            s.breakStyle = normalizeBreakStyle(s.breakStyle);
            normalizeGeneLayers(app);
            if (s.barDirection == null) s.barDirection = 'horizontal';
            if (s.customOrder == null) s.customOrder = '';
            if (!s.roles) s.roles = initStateExtra().roles;
            renderRolePanel(app);
            renderDataFormatPanel(app);
            renderSortPanel(app);
            renderLayerTable(app);
            renderSettingsPanels(app);
            refreshColorPanel(app);
        },

        refreshColors: function (app) { refreshColorPanel(app); },

        drawChart: function (app) { drawChart(app); }
    });
})();
