(function () {
    'use strict';

    const PC = window.PlotCommon;
    const EN = PlotI18N.lang() === 'en';

    const T = {
        importInfo: EN
            ? 'Table with a header row: <strong>GC3s</strong> (0–1), <strong>ENC</strong>, an optional <strong>group column</strong> for colouring and an optional <strong>name column</strong> for labelling. ENC values can be computed with CodonW or the <a href="../../en/012.CodonW_indices.html" target="_blank" rel="noopener">CodonW indices tool</a>.'
            : '表格需含表头：<strong>GC3s</strong>（0–1）、<strong>ENC</strong>，可选<strong>分组列</strong>用于着色、可选<strong>名称列</strong>用于标注。ENC 可用 CodonW 或本站的 <a href="../../ch/012.CodonW_indices.html" target="_blank" rel="noopener">CodonW指数工具</a> 计算。',
        noData: EN ? '❌ Please import data first' : '❌ 请先导入数据',
        selectCols: EN ? '❌ Please select the GC3s and ENC columns' : '❌ 请在第2步选择 GC3s 列与 ENC 值列',
        sameCol: EN ? '❌ The GC3s and ENC columns must be different' : '❌ GC3s 列与 ENC 列不能是同一列',
        noValid: EN ? '❌ No valid points. Please check the GC3s / ENC values' : '❌ 未能生成有效数据，请检查 GC3s 与 ENC 的数值',
        noGroup: EN ? '— none —' : '— 不使用 —',
        colorEmpty: EN ? 'Colors will be shown here after selecting a group column' : '选择分组列后将在此处显示每个分组的颜色',
        globalColorName: EN ? 'Points' : '散点',
        noName: EN ? '— none —' : '— 不使用 —'
    };

    function encExpected(x) {
        return 2 + x + 29 / (x * x + (1 - x) * (1 - x));
    }

    function clamp(v, lo, hi) {
        return Math.min(hi, Math.max(lo, v));
    }

    function splitList(text) {
        return String(text == null ? '' : text)
            .split(/[,，;；\s]+/)
            .map(function (s) { return s.trim(); })
            .filter(Boolean);
    }

    function cell(row, key) {
        if (!key) return '';
        const v = row[key];
        return v == null ? '' : String(v).trim();
    }

    function makeExampleData() {
        const rows = [['Group', 'Name', 'GC3s', 'ENC'].join('\t')];
        const groups = [
            { name: 'SpeciesA', n: 24, seed: 1.7, shift: 6 },
            { name: 'SpeciesB', n: 22, seed: 4.3, shift: 11 },
            { name: 'SpeciesC', n: 20, seed: 8.9, shift: 3 }
        ];
        let idx = 0;
        groups.forEach(function (g) {
            for (let i = 0; i < g.n; i++) {
                idx++;
                const t = (i + 0.5) / g.n;
                const x = 0.26 + t * 0.5 + Math.sin(g.seed * i * 1.31) * 0.035;
                const gc = clamp(x, 0.05, 0.95);
                const gap = g.shift + Math.abs(Math.sin(g.seed * 2.1 + i * 0.77)) * 12;
                let y = encExpected(gc) - gap + Math.cos(g.seed * 3.7 + i * 1.13) * 1.6;
                y = clamp(y, 22, 61);
                rows.push([g.name, 'gene' + String(idx).padStart(2, '0'),
                    gc.toFixed(3), y.toFixed(2)].join('\t'));
            }
        });
        return rows.join('\n');
    }

    const EXAMPLE_TABLE = makeExampleData();

    function fillRoleSelect(app, id, key, emptyLabel) {
        const sel = app.$(id);
        if (!sel) return;
        const headers = app.state.headers || [];
        const current = app.state.roles[key] || '';
        if (!headers.length) {
            sel.innerHTML = '<option value="">' + PlotI18N.t('notSelected') + '</option>';
            sel.disabled = true;
            return;
        }
        sel.disabled = false;
        const opts = [];
        if (emptyLabel) opts.push('<option value=""' + (current ? '' : ' selected') + '>' + emptyLabel + '</option>');
        headers.forEach(function (h) {
            opts.push('<option value="' + PC.escapeHtml(h) + '"' +
                (h === current ? ' selected' : '') + '>' + PC.escapeHtml(h) + '</option>');
        });
        sel.innerHTML = opts.join('');
    }

    function fillAllRoleSelects(app) {
        fillRoleSelect(app, 'xColSel', 'x', '');
        fillRoleSelect(app, 'yColSel', 'y', '');
        fillRoleSelect(app, 'groupColSel', 'group', T.noGroup);
        fillRoleSelect(app, 'nameColSel', 'name', T.noName);
    }

    function pickColumn(headers, patterns) {
        for (let i = 0; i < patterns.length; i++) {
            const hit = headers.filter(function (h) { return patterns[i].test(h); })[0];
            if (hit) return hit;
        }
        return '';
    }

    function guessColumns(headers) {
        return {
            x: pickColumn(headers, [/gc3s/i, /gc3/i, /gc.?3/i]),
            y: pickColumn(headers, [/^enc$/i, /enc/]),
            group: pickColumn(headers, [/物种|基因|分组|样品/i, /group|species|gene|sample/i]),
            name: pickColumn(headers, [/^name$/i, /名称|编号|^id$/i, /name|gene.?id|^id$/i])
        };
    }

    function groupKeys(app) {
        const key = app.state.roles.group;
        if (!key) return [];
        const seen = [];
        (app.state.data || []).forEach(function (row) {
            const v = cell(row, key);
            if (v && seen.indexOf(v) < 0) seen.push(v);
        });
        return seen;
    }

    function refreshGroupColors(app) {
        const box = app.$('colorAssignContainer');
        if (!box) return;
        const s = app.state;
        const keys = groupKeys(app);
        if (!keys.length) {
            const palette = app.resolvePaletteColors(1);
            const color = s.customColors.__global__ || (palette && palette[0]) || '#4e79a7';
            PC.renderColorAssignment(box, {
                items: [{ name: T.globalColorName, color: color }],
                onChange: function (idx, c) {
                    s.customColors.__global__ = c;
                    if (s.currentSvg) app.drawChart();
                },
                onResetAll: function () {
                    delete s.customColors.__global__;
                    refreshGroupColors(app);
                    if (s.currentSvg) app.drawChart();
                }
            });
            return;
        }
        const base = app.resolvePaletteColors(keys.length);
        PC.renderColorAssignment(box, {
            items: keys.map(function (g, i) {
                return { name: g, color: s.customColors[g] || base[i] };
            }),
            onChange: function (idx, c) {
                s.customColors[keys[idx]] = c;
                if (s.currentSvg) app.drawChart();
            },
            onResetAll: function () {
                s.customColors = {};
                refreshGroupColors(app);
                if (s.currentSvg) app.drawChart();
            }
        });
    }

    function niceTicks(min, max, target) {
        if (!(max > min)) return [min];
        const count = target || 5;
        const rawStep = (max - min) / count;
        const exp = Math.floor(Math.log10(rawStep));
        const base = Math.pow(10, exp);
        const f = rawStep / base;
        let step;
        if (f <= 1.414) step = base;
        else if (f <= 3.162) step = 2 * base;
        else if (f <= 7.071) step = 5 * base;
        else step = 10 * base;
        const ticks = [];
        const start = Math.ceil(min / step - 1e-9) * step;
        for (let v = start; v <= max + 1e-9; v += step) {
            ticks.push(Math.round(v * 1e6) / 1e6);
        }
        return ticks;
    }

    function pickTicks(cfg, domain) {
        const lo = Math.min(domain[0], domain[1]);
        const hi = Math.max(domain[0], domain[1]);
        if (window.PlotAxis && PlotAxis.resolveTicks) {
            const custom = PlotAxis.resolveTicks(cfg, null);
            if (custom && custom.length) {
                const inRange = custom.filter(function (v) { return v >= lo - 1e-9 && v <= hi + 1e-9; });
                if (inRange.length) return inRange;
            }
        }
        const ticks = niceTicks(lo, hi, 5);
        return ticks.length ? ticks : [lo, hi];
    }

    function fmtAxisValue(v) {
        if (!isFinite(v)) return '';
        if (Number.isInteger(v)) return String(v);
        if (Math.abs(v) < 1) return String(Math.round(v * 100) / 100);
        return String(Math.round(v * 10) / 10);
    }

    function fmtDelta(v) {
        const s = Math.abs(v) < 0.05 ? '0' : String(Math.round(v * 10) / 10);
        return s;
    }

    // ΔENC 参考线标签：所有标签作为一个整体移动/缩放，状态存于 app.state
    function deltaLabelState(app) {
        const s = (app && app.state) || {};
        if (!s.deltaLabelDrag) s.deltaLabelDrag = { dx: 0, dy: 0, k: 1 };
        return s.deltaLabelDrag;
    }

    function attachDeltaLabelInteractions(group, app) {
        const st = deltaLabelState(app);
        let dragging = false, startX = 0, startY = 0;

        function applyTransform() {
            group.attr('transform', 'translate(' + st.dx + ',' + st.dy + ')');
        }
        applyTransform();

        group.style('cursor', 'move');
        group.call(d3.drag()
            .on('start', function (event) {
                dragging = true;
                startX = event.x;
                startY = event.y;
                group.raise();
                group.style('cursor', 'grabbing');
                if (event.sourceEvent) event.sourceEvent.stopPropagation();
            })
            .on('drag', function (event) {
                if (!dragging) return;
                st.dx += event.x - startX;
                st.dy += event.y - startY;
                startX = event.x;
                startY = event.y;
                applyTransform();
            })
            .on('end', function () {
                dragging = false;
                group.style('cursor', 'move');
            }));

        group.on('wheel', function (event) {
            event.preventDefault();
            event.stopPropagation();
            const delta = -event.deltaY * 0.001;
            st.k = Math.max(0.3, Math.min(3, (st.k || 1) + delta));
            if (app.state && app.state.currentSvg) app.drawChart();
        });
    }

    function maxLabelWidth(values, fontSize) {
        let w = 0;
        (values || []).forEach(function (v) {
            w = Math.max(w, PC.estTextWidth(String(v), fontSize));
        });
        return w;
    }

    function axisTitle(parent, opts) {
        parent.append('text')
            .attr('x', opts.x)
            .attr('y', opts.y)
            .attr('transform', opts.transform || null)
            .attr('text-anchor', opts.anchor || 'middle')
            .attr('dominant-baseline', opts.baseline || 'auto')
            .attr('font-size', opts.fontSize)
            .attr('font-weight', opts.bold ? 'bold' : 'normal')
            .attr('font-style', opts.italic ? 'italic' : 'normal')
            .attr('fill', opts.color || '#000000')
            .text(opts.text);
    }

    function createAxisState() {
        const st = PlotAxis.defaultState();
        const x = st.x;
        x.titleShow = true;
        x.titleContent = 'GC3s';
        x.titleFontSize = 20;
        x.titleBold = true;
        x.tickShow = true;
        x.tickValueShow = true;
        x.tickFontSize = 18;
        x.gridShow = false;
        x.lineShow = true;
        x.domainAuto = false;
        x.domainMin = 0;
        x.domainMax = 1;

        const y = st.y;
        y.titleShow = true;
        y.titleContent = 'ENC';
        y.titleFontSize = 20;
        y.titleBold = true;
        y.tickShow = true;
        y.tickValueShow = true;
        y.tickFontSize = 18;
        y.gridShow = false;
        y.lineShow = true;
        return st;
    }

    function ensureAxisState(app) {
        const s = app.state;
        if (!s.axis || !s.axis.x || !s.axis.y || !s.axis.frame) s.axis = createAxisState();
        return s.axis;
    }

    function renderAxisPanel(app) {
        const host = app.$('axisPanelContainer');
        if (!host || !window.PlotAxis) return;
        const s = app.state;
        const axis = ensureAxisState(app);
        PlotAxis.render(host, {
            state: axis,
            showDirection: false,
            axisTypes: { x: 'numeric', y: 'numeric' },
            features: { log: false, break: false, cross: false },
            onChange: function () { if (s.currentSvg) app.drawChart(); }
        });
    }

    function sizeIsAuto(el, canvasSize, prevCanvas) {
        if (!el) return true;
        const raw = String(el.value == null ? '' : el.value).trim();
        if (raw === '') return true;
        const v = Number(raw);
        if (!isFinite(v) || v <= 0) return true;
        if (Math.abs(Math.round(v) - Math.round(canvasSize)) < 1) return true;
        if (prevCanvas && Math.abs(Math.round(v) - Math.round(prevCanvas)) < 1) return true;
        return false;
    }

    function readParams(app) {
        const s = app.state;
        const pwEl = app.$('plotWidth');
        const phEl = app.$('plotHeight');
        const p = PC.readCommonParams(app, { width: 820, height: 620 });
        if (sizeIsAuto(pwEl, p.canvasWidth, s.lastCanvasW)) p.width = p.canvasWidth;
        if (sizeIsAuto(phEl, p.canvasHeight, s.lastCanvasH)) p.height = p.canvasHeight;

        const val = function (id, fb) {
            const el = app.$(id);
            return el ? el.value : fb;
        };
        const chk = function (id, fb) {
            const el = app.$(id);
            return el ? !!el.checked : fb;
        };

        p.pointShape = val('pointShape', 'circle') || 'circle';
        p.pointSize = clamp(PC.num(app, 'pointSize', 6), 1, 30);
        p.pointAlpha = clamp(PC.num(app, 'pointAlpha', 0.85), 0, 1);
        p.pointStrokeWidth = clamp(PC.num(app, 'pointStrokeWidth', 0), 0, 4);
        p.pointStrokeColor = val('pointStrokeColor', '#ffffff') || '#ffffff';

        p.curveShow = chk('curveShow', true);
        p.curveColor = val('curveColor', '#333333') || '#333333';
        p.curveWidth = clamp(PC.num(app, 'curveWidth', 2), 0.5, 8);
        p.curveDash = chk('curveDash', false);
        p.formulaShow = chk('formulaShow', true);
        p.formulaFontSize = clamp(PC.num(app, 'formulaFontSize', 13), 6, 40);
        p.formulaColor = val('formulaColor', '#000000') || '#000000';
        p.formulaBold = chk('formulaBold', false);
        p.formulaItalic = chk('formulaItalic', false);

        p.muteOut = chk('muteOut', true);
        p.muteColor = val('muteColor', '#c9ced6') || '#c9ced6';
        p.hideOut = chk('hideOut', false);

        p.deltaShow = chk('deltaShow', true);
        p.deltaValues = splitList(val('deltaValues', '3 5'));
        p.deltaColor = val('deltaColor', '#c0392b') || '#c0392b';
        p.deltaWidth = clamp(PC.num(app, 'deltaWidth', 1.4), 0.5, 6);
        p.deltaDash = chk('deltaDash', true);
        p.deltaLabelShow = chk('deltaLabelShow', true);
        p.deltaLabelFontSize = clamp(PC.num(app, 'deltaLabelFontSize', 11), 6, 36);
        p.deltaLabelBold = chk('deltaLabelBold', true);
        p.deltaLabelItalic = chk('deltaLabelItalic', false);
        p.deltaLabelColor = val('deltaLabelColor', '#c0392b') || '#c0392b';
        p.deltaLabelOffsetX = clamp(PC.num(app, 'deltaLabelOffsetX', 0), -200, 200);
        p.deltaLabelOffsetY = clamp(PC.num(app, 'deltaLabelOffsetY', 0), -200, 200);

        p.labelShow = chk('labelShow', true);
        p.labelMode = val('labelMode', 'top') || 'top';
        p.labelDir = val('labelDir', 'auto') || 'auto';
        p.labelTopN = Math.max(1, Math.round(PC.num(app, 'labelTopN', 5)));
        p.labelDMin = val('labelDMin', '');
        p.labelDMax = val('labelDMax', '');
        p.labelCustom = val('labelCustom', '');
        p.labelFontSize = clamp(PC.num(app, 'labelFontSize', 12), 6, 36);
        p.labelBold = chk('labelBold', true);
        p.labelItalic = chk('labelItalic', false);
        p.labelColor = val('labelColor', '#1b1b1b') || '#1b1b1b';
        p.labelShowBg = chk('labelShowBg', false);
        p.labelBgColor = val('labelBgColor', '#ffffff') || '#ffffff';
        p.labelBgStroke = val('labelBgStroke', '#9aa5b1') || '#9aa5b1';
        p.labelBgStrokeWidth = clamp(PC.num(app, 'labelBgStrokeWidth', 0.6), 0, 4);
        p.labelLeader = chk('labelLeader', true);
        p.labelLeaderColor = val('labelLeaderColor', '#9aa5b1') || '#9aa5b1';
        p.labelLeaderLen = clamp(PC.num(app, 'labelLeaderLen', 12), 0, 60);

        return p;
    }

    function buildPoints(app) {
        const s = app.state;
        const xKey = s.roles.x;
        const yKey = s.roles.y;
        if (!xKey || !yKey) return [];
        const gKey = s.roles.group;
        const nKey = s.roles.name;
        const out = [];
        (s.data || []).forEach(function (row, i) {
            const x = parseFloat(cell(row, xKey));
            const y = parseFloat(cell(row, yKey));
            if (!isFinite(x) || !isFinite(y)) return;
            const g = gKey ? cell(row, gKey) : '';
            const name = nKey ? cell(row, nKey) : '';
            const expected = encExpected(clamp(x, 0, 1));
            out.push({
                x: x,
                y: y,
                g: g,
                name: name || ('#' + (i + 1)),
                expected: expected,
                delta: y - expected
            });
        });
        return out;
    }

    function pickLabelPoints(points, p) {
        if (!p.labelShow) return [];
        let pool = points.slice();
        const lo = parseFloat(p.labelDMin);
        const hi = parseFloat(p.labelDMax);
        if (isFinite(lo)) pool = pool.filter(function (d) { return d.delta >= lo; });
        if (isFinite(hi)) pool = pool.filter(function (d) { return d.delta <= hi; });
        if (p.labelMode === 'custom') {
            const wanted = splitList(p.labelCustom);
            if (!wanted.length) return [];
            const order = new Map();
            wanted.forEach(function (n, i) { order.set(n, i); });
            return pool
                .filter(function (d) { return order.has(d.name); })
                .sort(function (a, b) { return order.get(a.name) - order.get(b.name); });
        }
        pool.sort(function (a, b) { return Math.abs(b.delta) - Math.abs(a.delta); });
        return pool.slice(0, p.labelTopN);
    }

    function drawLabels(g, app, items, p, fontFam) {
        if (!items.length) return;
        const fs = p.labelFontSize;
        const lineH = fs * 1.25;
        const pad = 4;
        const rects = [];
        const placed = [];

        const rectOf = function (cand) {
            let x0;
            if (cand.anchor === 'start') x0 = cand.tx;
            else if (cand.anchor === 'end') x0 = cand.tx - cand.w;
            else x0 = cand.tx - cand.w / 2;
            return { x: x0 - pad, y: cand.ty - fs * 0.95, w: cand.w + pad * 2, h: lineH };
        };

        const overlaps = function (r) {
            let n = 0;
            rects.forEach(function (o) {
                if (r.x < o.x + o.w && r.x + r.w > o.x && r.y < o.y + o.h && r.y + r.h > o.y) n++;
            });
            return n;
        };

        const outside = function (r, it) {
            let n = 0;
            if (r.x < 0) n += 2;
            if (r.x + r.w > it.innerW) n += 2;
            if (r.y < 0) n += 2;
            if (r.y + r.h > it.innerH) n += 2;
            return n;
        };

        items.slice().sort(function (a, b) { return a.py - b.py; }).forEach(function (it) {
            const w = PC.estTextWidth(it.text, fs);
            const len = p.labelLeaderLen;
            const cands = [
                { tx: it.px + len + 4, ty: it.py + fs * 0.35, anchor: 'start', w: w, dir: 'right' },
                { tx: it.px - len - 4, ty: it.py + fs * 0.35, anchor: 'end', w: w, dir: 'left' },
                { tx: it.px, ty: it.py - len - 4, anchor: 'middle', w: w, dir: 'top' },
                { tx: it.px, ty: it.py + len + fs + 4, anchor: 'middle', w: w, dir: 'bottom' }
            ].filter(function (c) {
                return p.labelDir === 'auto' || c.dir === p.labelDir;
            });
            const scored = cands.map(function (c) {
                const r = rectOf(c);
                return { c: c, score: overlaps(r) * 10 + outside(r, it) };
            }).sort(function (a, b) { return a.score - b.score; });

            let best = null;
            let rect = null;

            for (let i = 0; i < scored.length && !best; i++) {
                if (scored[i].score === 0) {
                    best = scored[i].c;
                    rect = rectOf(best);
                }
            }

            for (let i = 0; i < scored.length && !best; i++) {
                let cand = scored[i].c;
                for (let k = 0; k < 24; k++) {
                    const r = rectOf(cand);
                    if (overlaps(r) === 0 && outside(r, it) === 0) {
                        best = cand;
                        rect = r;
                        break;
                    }
                    cand = Object.assign({}, cand, { ty: cand.ty + Math.max(4, fs * 0.7) });
                }
            }

            if (!best) {
                best = scored[0].c;
                rect = rectOf(best);
            }
            rects.push(rect);
            placed.push({ it: it, cand: best, rect: rect });
        });

        const group = g.append('g').attr('class', 'enc-labels');
        placed.forEach(function (rec) {
            const it = rec.it;
            const cand = rec.cand;
            const rect = rec.rect;
            // 引导线终点始终落在标签框上靠近点的一侧边缘（标签即引导线的另一端）
            const cx = rect.x + rect.w / 2;
            const cy = rect.y + rect.h / 2;
            let lx, ly;
            if (it.px >= rect.x && it.px <= rect.x + rect.w) {
                lx = it.px;
                ly = it.py < cy ? rect.y - 1 : rect.y + rect.h + 1;
            } else {
                lx = it.px < cx ? rect.x - 1 : rect.x + rect.w + 1;
                ly = Math.max(rect.y + 2, Math.min(rect.y + rect.h - 2, it.py));
            }

            if (p.labelLeader) {
                group.append('line')
                    .attr('x1', it.px)
                    .attr('y1', it.py)
                    .attr('x2', lx)
                    .attr('y2', ly)
                    .attr('stroke', p.labelLeaderColor)
                    .attr('stroke-width', 0.9);
            }

            if (p.labelShowBg) {
                group.append('rect')
                    .attr('x', rect.x)
                    .attr('y', rect.y)
                    .attr('width', rect.w)
                    .attr('height', rect.h)
                    .attr('fill', p.labelBgColor)
                    .attr('fill-opacity', 0.9)
                    .attr('stroke', p.labelBgStrokeWidth > 0 ? p.labelBgStroke : 'none')
                    .attr('stroke-width', p.labelBgStrokeWidth);
            }

            group.append('text')
                .attr('x', cand.tx)
                .attr('y', cand.ty)
                .attr('text-anchor', cand.anchor)
                .attr('font-size', fs)
                .attr('font-weight', p.labelBold ? 'bold' : 'normal')
                .attr('font-style', p.labelItalic ? 'italic' : 'normal')
                .attr('fill', p.labelColor)
                .style('font-family', fontFam)
                .text(it.text);
        });
    }

    function drawChart(app) {
        const s = app.state;
        if (!s.data || !s.data.length) { app.showTip('msgTip3', T.noData, 'error'); return; }
        if (!s.roles.x || !s.roles.y) { app.showTip('msgTip3', T.selectCols, 'error'); return; }
        if (s.roles.x === s.roles.y) { app.showTip('msgTip3', T.sameCol, 'error'); return; }

        const points = buildPoints(app);
        if (!points.length) { app.showTip('msgTip3', T.noValid, 'error'); return; }

        const p = readParams(app);

        // Δ 范围为空时，自动填入当前数据的实际最小/最大 ΔENC
        let dLo = Infinity, dHi = -Infinity;
        points.forEach(function (d) {
            if (d.delta < dLo) dLo = d.delta;
            if (d.delta > dHi) dHi = d.delta;
        });
        if (isFinite(dLo) && isFinite(dHi)) {
            // 下限向下取、上限向上取，确保默认范围包含所有点（四舍五入可能漏掉极值点）
            const loStr = String(Math.floor(dLo * 10) / 10);
            const hiStr = String(Math.ceil(dHi * 10) / 10);
            const autoRange = s.autoDeltaRange || { min: '', max: '' };
            const loEl = app.$('labelDMin');
            const hiEl = app.$('labelDMax');
            if (loEl) {
                const cur = String(loEl.value == null ? '' : loEl.value).trim();
                if (!cur || cur === autoRange.min) { loEl.value = loStr; p.labelDMin = loStr; }
            }
            if (hiEl) {
                const cur = String(hiEl.value == null ? '' : hiEl.value).trim();
                if (!cur || cur === autoRange.max) { hiEl.value = hiStr; p.labelDMax = hiStr; }
            }
            s.autoDeltaRange = { min: loStr, max: hiStr };
        }

        const axis = ensureAxisState(app);
        const cfgX = axis.x;
        const cfgY = axis.y;
        cfgX.fontFamily = p.fontFamily;
        cfgY.fontFamily = p.fontFamily;

        const keys = groupKeys(app);
        const baseColors = app.resolvePaletteColors(Math.max(1, keys.length));
        const colorOf = function (key) {
            if (!key) return s.customColors.__global__ || baseColors[0] || '#4e79a7';
            const idx = keys.indexOf(key);
            return s.customColors[key] || baseColors[idx] || '#cccccc';
        };

        let dataMax = 0;
        points.forEach(function (d) { if (d.y > dataMax) dataMax = d.y; });
        const xExtent = [0, 1];
        let yHi = Math.max(65, dataMax + 4);
        let yDomain = PlotAxis.resolveDomain(cfgY, [0, yHi]);
        if (cfgY.domainAuto) {
            const probe = niceTicks(0, Math.max(yDomain[0], yDomain[1]), 5);
            const stp = probe.length > 1 ? probe[1] - probe[0] : (yHi || 1);
            const top = Math.max(Math.max(yDomain[0], yDomain[1]), yHi);
            yDomain = [0, stp > 0 ? Math.ceil(top / stp - 1e-9) * stp : top];
        }
        const xDomain = PlotAxis.resolveDomain(cfgX, xExtent);

        const yTicks = pickTicks(cfgY, yDomain);
        const xTicks = pickTicks(cfgX, xDomain);

        const yTickTextW = cfgY.tickValueShow
            ? maxLabelWidth(yTicks.map(fmtAxisValue), cfgY.tickFontSize) : 0;
        const yTickLen = cfgY.tickShow ? cfgY.tickLength : 0;
        const yTitleRoom = (cfgY.titleShow && cfgY.titleContent) ? cfgY.titleFontSize + 12 : 0;
        const marginLeft = Math.round(10 + yTickLen + (yTickTextW ? yTickTextW + 6 : 0) + yTitleRoom);

        const rot = Math.abs(cfgX.tickRotate || 0) * Math.PI / 180;
        const xLongest = maxLabelWidth(xTicks.map(fmtAxisValue), cfgX.tickFontSize);
        const xLabelDrop = (cfgX.tickShow ? cfgX.tickLength : 0) + 8;
        const xLabelH = cfgX.tickValueShow
            ? (rot > 0.001
                ? Math.min(180, xLabelDrop + Math.sin(rot) * xLongest + cfgX.tickFontSize * 1.15)
                : cfgX.tickFontSize * 1.45)
            : 4;
        const xTitleRoom = (cfgX.titleShow && cfgX.titleContent) ? cfgX.titleFontSize + 8 : 0;
        const axisH = xLabelH + xTitleRoom;

        const margin = {
            top: 18,
            right: 24,
            bottom: Math.round(axisH + 14),
            left: marginLeft
        };

        const boxW = Math.max(240, p.width);
        const boxH = Math.max(180, p.height);
        const innerW = Math.max(80, boxW - margin.left - margin.right);
        const innerH = Math.max(100, boxH - margin.top - margin.bottom);
        const width = margin.left + innerW + margin.right;
        const height = margin.top + innerH + margin.bottom;
        const originX = Number(p.plotX) || 0;
        const originY = Number(p.plotY) || 0;

        const canvas = PlotCanvas.create(app.chartPreview, {
            width: width,
            height: height,
            canvasWidth: p.canvasWidth,
            canvasHeight: p.canvasHeight,
            plotX: originX,
            plotY: originY,
            fontFamily: p.fontFamily,
            border: p.showCanvasBorder
        });
        s.lastCanvasW = p.canvasWidth;
        s.lastCanvasH = p.canvasHeight;
        s.currentSvg = canvas.node;

        const g = canvas.root.append('g')
            .attr('class', 'enc-plot')
            .attr('transform', 'translate(' + margin.left + ',' + margin.top + ')');

        const x = d3.scaleLinear().domain(xDomain).range([0, innerW]);
        const y = d3.scaleLinear().domain(yDomain).range([innerH, 0]);

        PlotAxis.drawGrid(g, x, cfgX, { x: 0, y: 0, w: innerW, h: innerH }, 'x', xTicks);
        PlotAxis.drawGrid(g, y, cfgY, { x: 0, y: 0, w: innerW, h: innerH }, 'y', yTicks);

        const clipId = PC.uid('enc-clip');
        canvas.root.append('defs').append('clipPath')
            .attr('id', clipId)
            .append('rect')
            .attr('x', 0).attr('y', -1)
            .attr('width', innerW)
            .attr('height', innerH + 2);

        const curveG = g.append('g')
            .attr('class', 'enc-curves')
            .attr('clip-path', 'url(#' + clipId + ')');

        const xLo = Math.min(xDomain[0], xDomain[1]);
        const xHi = Math.max(xDomain[0], xDomain[1]);

        function curvePath(fn, offset) {
            let path = '';
            const steps = 220;
            for (let i = 0; i <= steps; i++) {
                const xv = xLo + (xHi - xLo) * i / steps;
                const yv = fn(xv) - (offset || 0);
                if (!isFinite(yv)) continue;
                path += (path ? 'L' : 'M') + x(xv) + ' ' + y(yv) + ' ';
            }
            return path;
        }

        if (p.curveShow) {
            const path = curvePath(encExpected, 0);
            if (path) {
                const el = curveG.append('path')
                    .attr('d', path)
                    .attr('fill', 'none')
                    .attr('stroke', p.curveColor)
                    .attr('stroke-width', p.curveWidth);
                if (p.curveDash) el.attr('stroke-dasharray', '8 5');
            }
        }

        let deltaLabelsG = null;
        if (p.deltaShow && p.deltaValues.length) {
            if (p.deltaLabelShow) deltaLabelsG = g.append('g').attr('class', 'enc-delta-labels');
            const st = deltaLabelState(app);
            p.deltaValues.forEach(function (raw) {
                const d = parseFloat(raw);
                if (!isFinite(d) || d === 0) return;
                const path = curvePath(encExpected, -d);
                if (!path) return;
                const el = curveG.append('path')
                    .attr('d', path)
                    .attr('fill', 'none')
                    .attr('stroke', p.deltaColor)
                    .attr('stroke-width', p.deltaWidth)
                    .attr('opacity', 0.9);
                if (p.deltaDash) el.attr('stroke-dasharray', '7 5');
                if (!deltaLabelsG) return;
                const lx = xLo + (xHi - xLo) * 0.03;
                const fs = p.deltaLabelFontSize * (st.k || 1);
                const text = 'ΔENC = ' + (d < 0 ? '−' : '') + fmtDelta(Math.abs(d));
                const tx = x(lx) + 5 + p.deltaLabelOffsetX;
                const ty = y(encExpected(lx) + d) + fs + 3 + p.deltaLabelOffsetY;
                deltaLabelsG.append('text')
                    .attr('x', tx)
                    .attr('y', ty)
                    .attr('font-size', fs)
                    .attr('font-weight', p.deltaLabelBold ? 'bold' : 'normal')
                    .attr('font-style', p.deltaLabelItalic ? 'italic' : 'normal')
                    .attr('fill', p.deltaLabelColor)
                    .style('font-family', p.fontFamily)
                    .text(text);
            });
        }

        const pointsG = g.append('g')
            .attr('class', 'enc-points')
            .attr('clip-path', 'url(#' + clipId + ')');

        const hollow = (window.PlotShapes && PlotShapes.isHollow)
            ? PlotShapes.isHollow(p.pointShape)
            : /-hollow$/.test(p.pointShape);

        const lo = parseFloat(p.labelDMin);
        const hi = parseFloat(p.labelDMax);
        const rangeOn = isFinite(lo) || isFinite(hi);
        const inRange = function (d) {
            if (!rangeOn) return true;
            if (isFinite(lo) && d.delta < lo) return false;
            if (isFinite(hi) && d.delta > hi) return false;
            return true;
        };

        const order = points.slice().sort(function (a, b) {
            return (inRange(a) ? 1 : 0) - (inRange(b) ? 1 : 0);
        });

        order.forEach(function (d) {
            const active = inRange(d);
            if (!active && p.hideOut) return;
            const px = x(d.x);
            const py = y(d.y);
            const baseColor = d.g ? colorOf(d.g) : colorOf('');
            const color = (!active && p.muteOut) ? p.muteColor : baseColor;
            let sym;
            if (window.PlotShapes && PlotShapes.buildSymbolPath) {
                sym = PlotShapes.buildSymbolPath(p.pointShape, p.pointSize * Math.sqrt(3));
            } else {
                sym = d3.symbol().type(d3.symbolCircle).size(p.pointSize * p.pointSize * 3)();
            }
            const el = pointsG.append('path')
                .attr('d', sym)
                .attr('transform', 'translate(' + px + ',' + py + ')');
            if (window.PlotShapes && PlotShapes.applyShapeStyle) {
                if (hollow) {
                    PlotShapes.applyShapeStyle(el, p.pointShape, color, {
                        strokeWidth: Math.max(1, p.pointStrokeWidth)
                    });
                } else {
                    PlotShapes.applyShapeStyle(el, p.pointShape, color, {
                        stroke: p.pointStrokeWidth > 0 ? p.pointStrokeColor : 'none',
                        strokeWidth: p.pointStrokeWidth
                    });
                }
            } else {
                el.attr('fill', color);
                if (!hollow && p.pointStrokeWidth > 0) {
                    el.attr('stroke', p.pointStrokeColor).attr('stroke-width', p.pointStrokeWidth);
                }
            }
            el.attr('opacity', active ? p.pointAlpha : Math.min(p.pointAlpha, 0.75));
        });

        const yAxis = g.append('g')
            .attr('class', 'enc-y-axis')
            .call(d3.axisLeft(y).tickValues(yTicks).tickFormat(fmtAxisValue));
        PlotAxis.applyAxis(yAxis, cfgY, 'left');

        if (cfgY.titleShow && cfgY.titleContent) {
            const gap = yTickLen + (yTickTextW ? yTickTextW + 6 : 0) + cfgY.titleFontSize * 0.8;
            axisTitle(g, {
                x: 0, y: 0,
                transform: 'translate(' + (-gap) + ',' + (innerH / 2) + ') rotate(-90)',
                text: cfgY.titleContent,
                fontSize: cfgY.titleFontSize,
                bold: cfgY.titleBold,
                italic: cfgY.titleItalic,
                baseline: 'middle'
            });
        }

        const xAxis = g.append('g')
            .attr('class', 'enc-x-axis')
            .attr('transform', 'translate(0,' + innerH + ')')
            .call(d3.axisBottom(x).tickValues(xTicks).tickFormat(fmtAxisValue));
        PlotAxis.applyAxis(xAxis, cfgX, 'bottom');

        if (cfgX.tickRotate) {
            xAxis.selectAll('.tick text')
                .attr('x', 0).attr('y', 0)
                .attr('dx', '-0.25em').attr('dy', '0.35em')
                .attr('text-anchor', 'end')
                .attr('transform', 'translate(0,' + xLabelDrop + ') rotate(' + (-cfgX.tickRotate) + ')');
        }

        if (cfgX.titleShow && cfgX.titleContent) {
            axisTitle(g, {
                x: innerW / 2,
                y: innerH + xLabelH + cfgX.titleFontSize * 0.9,
                text: cfgX.titleContent,
                fontSize: cfgX.titleFontSize,
                bold: cfgX.titleBold,
                italic: cfgX.titleItalic,
                baseline: 'middle'
            });
        }

        const labelItems = pickLabelPoints(points, p).map(function (d) {
            return {
                px: x(d.x),
                py: y(d.y),
                text: d.name,
                innerW: innerW,
                innerH: innerH
            };
        });
        drawLabels(g, app, labelItems, p, p.fontFamily);

        PlotAxis.drawFrameAndRefLines(canvas.root, {
            plotX: margin.left,
            plotY: margin.top,
            plotW: innerW,
            plotH: innerH,
            xScale: function (v) { return margin.left + x(v); },
            yScale: function (v) { return margin.top + y(v); },
            axisCfg: axis,
            exact: true
        });

        if (p.showLegend && keys.length) {
            PC.drawLegendOverlay(canvas.root, {
                p: p,
                items: keys.map(function (k) { return { name: k, percent: null }; }),
                colors: keys.map(function (k) { return colorOf(k); }),
                shapeOf: function () { return p.pointShape; },
                labelFormatter: function (it) { return it.name; }
            });
        }

        if (p.curveShow && p.formulaShow && window.PlotFormula) {
            const formulaP = Object.assign({}, p, { width: width, height: height });
            PlotFormula.draw(canvas.root, {
                app: app,
                p: formulaP,
                lines: [[{ text: 'ENC = 2 + GC3s + 29 / (GC3s² + (1 − GC3s)²)' }]],
                margin: 14,
                fontSize: p.formulaFontSize,
                color: p.formulaColor,
                bold: p.formulaBold,
                italic: p.formulaItalic
            });
        }

        if (deltaLabelsG) {
            deltaLabelsG.raise();
            attachDeltaLabelInteractions(deltaLabelsG, app);
        }

        PlotAxis.applyFontFamily(canvas.root, p.fontFamily);

        app.exportSvgBtn.disabled = false;
        app.exportPngBtn.disabled = false;
        app.showTip('msgTip3', PlotI18N.t('drawDone'), 'success');
    }

    function syncAxisTitles(app) {
        const s = app.state;
        if (!s.axis) return;
        if (!s.axis.x.titleEdited) s.axis.x.titleContent = 'GC3s';
        if (!s.axis.y.titleEdited) s.axis.y.titleContent = 'ENC';
    }

    function toggleLabelMode(app) {
        const sel = app.$('labelMode');
        const box = app.$('labelTopNBox');
        const custom = app.$('labelCustomBox');
        if (!sel) return;
        const isTop = sel.value !== 'custom';
        if (box) box.style.display = isTop ? '' : 'none';
        if (custom) custom.style.display = isTop ? 'none' : '';
    }

    function bindInputs(app) {
        ['xColSel', 'yColSel', 'groupColSel', 'nameColSel'].forEach(function (id) {
            const sel = app.$(id);
            if (!sel) return;
            sel.addEventListener('change', function () {
                if (id === 'xColSel') app.state.roles.x = sel.value;
                if (id === 'yColSel') app.state.roles.y = sel.value;
                if (id === 'groupColSel') {
                    app.state.roles.group = sel.value;
                    app.state.customColors = {};
                    app.syncLegendTitle();
                    refreshGroupColors(app);
                }
                if (id === 'nameColSel') app.state.roles.name = sel.value;
                if (app.state.currentSvg) app.drawChart();
            });
        });

        const modeSel = app.$('labelMode');
        if (modeSel) {
            modeSel.addEventListener('change', function () {
                toggleLabelMode(app);
                if (app.state.currentSvg) app.drawChart();
            });
        }
        toggleLabelMode(app);
    }

    PlotApp.create({
        exportName: 'enc_plot',
        importInfo: T.importInfo,
        exampleData: EXAMPLE_TABLE,

        stateExtra: {
            roles: { x: '', y: '', group: '', name: '' },
            axis: createAxisState()
        },

        setup: function (app) {
            fillAllRoleSelects(app);
            bindInputs(app);
            renderAxisPanel(app);
            refreshGroupColors(app);

            const preview = app.chartPreview;
            if (preview) {
                preview.addEventListener('pointerup', function () {
                    if (!app.state.currentSvg) return;
                    const wEl = app.$('chartWidth');
                    const hEl = app.$('chartHeight');
                    if (!wEl || !hEl) return;
                    const cw = Number(wEl.value);
                    const ch = Number(hEl.value);
                    if (!isFinite(cw) || !isFinite(ch)) return;
                    const dw = Math.abs(cw - (app.state.lastCanvasW || 0));
                    const dh = Math.abs(ch - (app.state.lastCanvasH || 0));
                    if (dw > 0.5 || dh > 0.5) app.drawChart();
                });
            }
        },

        onDataImported: function (app, res) {
            const s = app.state;
            const headers = res.headers || [];
            const types = res.columnTypes || {};
            const guess = guessColumns(headers);

            const nums = headers.filter(function (h) { return types[h] === 'numeric'; });
            s.roles.x = guess.x || nums[0] || headers[0] || '';
            s.roles.y = guess.y || nums[1] || nums[0] || '';
            s.roles.group = guess.group || '';
            s.roles.name = guess.name || '';
            if (s.roles.x === s.roles.y && nums.length > 1) s.roles.y = nums[1];
            s.customColors = {};

            fillAllRoleSelects(app);
            app.syncLegendTitle();
            refreshGroupColors(app);
        },

        onReset: function (app) {
            const s = app.state;
            s.roles = { x: '', y: '', group: '', name: '' };
            s.customColors = {};
            s.deltaLabelDrag = { dx: 0, dy: 0, k: 1 };
            s.autoDeltaRange = { min: '', max: '' };
            s.axis = createAxisState();
            fillAllRoleSelects(app);
            renderAxisPanel(app);
            refreshGroupColors(app);
        },

        onStateRestored: function (app) {
            fillAllRoleSelects(app);
            renderAxisPanel(app);
            toggleLabelMode(app);
            refreshGroupColors(app);
        },

        syncLegendTitle: function (app) {
            const input = app.$('legendTitle');
            if (!app.state.legendTitleEdited && input) {
                input.value = app.state.roles.group || (EN ? 'Group' : '分组');
            }
        },

        refreshColors: function (app) {
            refreshGroupColors(app);
        },

        drawChart: function (app) {
            drawChart(app);
        }
    });
})();
