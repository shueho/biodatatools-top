(function () {
    'use strict';

    const PC = window.PlotCommon;
    const EN = PlotI18N.lang() === 'en';

    const T = EN ? {
        importInfo: 'Wide format required. The first column can be a label; each numeric column is drawn as one ridge. <strong>Headers are required.</strong>',
        noData: '❌ Import data first',
        noSeries: '❌ Select at least one series column',
        noValid: '❌ No valid numeric data',
        colorEmpty: 'Series colors will be shown here after selecting series columns',
        noDataPlaceholder: '— Please import data first —'
    } : {
        importInfo: '需使用宽表。首列可为标签列，其余每个数值列绘制为一条峰峦。<strong>需包含表头。</strong>',
        noData: '❌ 请先导入数据',
        noSeries: '❌ 请至少选择一个系列列',
        noValid: '❌ 未能生成有效数值',
        colorEmpty: '选择系列列后将在此处显示每个系列的颜色',
        noDataPlaceholder: '— 请先导入数据 —'
    };

    // Example wide table: first column is a sample label; the rest are numeric features.
    const EX =
        'Sample\tFeature-1\tFeature-2\tFeature-3\tFeature-4\tFeature-5\tFeature-6\n' +
        'PT30_07\t10.83\t21.32\t3.20\t15.84\t6.58\t21.64\n' +
        'PT30_14\t10.79\t19.06\t6.98\t20.27\t7.76\t17.64\n' +
        'PT30_21\t7.49\t23.10\t2.69\t14.87\t7.16\t17.52\n' +
        'PT30_28\t8.23\t25.92\t4.87\t15.05\t6.39\t18.55\n' +
        'PT30_35\t9.70\t29.35\t4.74\t15.46\t8.73\t14.82\n' +
        'PT30_42\t10.22\t28.28\t5.70\t16.59\t7.10\t22.58\n' +
        'PT30_49\t10.26\t24.37\t3.78\t15.53\t8.13\t20.73\n' +
        'PT31_07\t9.81\t19.18\t5.48\t15.87\t5.71\t28.84\n' +
        'PT31_14\t14.43\t29.07\t4.43\t13.54\t4.93\t17.74\n' +
        'PT31_21\t13.06\t19.51\t5.03\t17.18\t7.20\t15.59\n' +
        'PT31_28\t11.75\t30.46\t3.17\t16.24\t8.48\t22.73\n' +
        'PT31_35\t8.43\t13.84\t5.23\t17.82\t6.39\t22.47\n' +
        'PT31_42\t11.70\t24.90\t4.11\t18.01\t8.57\t22.09\n' +
        'PT31_49\t14.22\t28.49\t6.97\t13.87\t5.07\t24.67\n' +
        'PT32_07\t8.60\t28.08\t4.20\t13.60\t7.41\t22.84\n' +
        'PT32_14\t10.02\t15.98\t5.78\t16.74\t8.07\t18.44\n' +
        'PT32_21\t6.52\t28.06\t2.86\t19.82\t5.25\t23.93\n' +
        'PT32_28\t11.61\t18.31\t6.23\t16.51\t6.49\t18.53\n' +
        'PT32_35\t10.84\t26.46\t5.58\t16.91\t5.90\t21.50\n' +
        'PT32_42\t10.08\t24.16\t5.59\t12.98\t7.46\t15.46';

    function defaultRidgeSettings() {
        return {
            sampleCount: 100,
            padding: 0.1,
            topMargin: 0,
            trim: false,
            colorMode: 'series',
            uniformColor: '#cccccc',
            fillAlpha: 0.6,
            strokeColor: '#000000',
            strokeAsFill: true,
            strokeWidth: 1.33,
            strokeOpacity: 1,
            medianShow: false,
            medianAsFill: true,
            medianColor: '#000000',
            medianWidth: 1,
            medianDash: '3',
            medianOpacity: 1,
            pointShow: false,
            pointSize: 4,
            pointColorMode: 'uniform',
            pointColor: '#000000',
            pointAlpha: 1,
            pointStrokeColor: '#000000',
            pointStrokeWidth: 2,
            pointStrokeOpacity: 1,
            pointJitter: 0.5
        };
    }

    const PANEL_T = EN ? {
        title: 'Ridgeline Settings',
        density: 'Density & Layout',
        sampleCount: 'Density points',
        padding: 'Ridge padding',
        topMargin: 'Top margin',
        trim: 'Trim to series range',
        stroke: 'Fill & Stroke',
        colorMode: 'Fill mode',
        bySeries: 'By series palette',
        uniform: 'Uniform',
        uniformColor: 'Uniform color',
        fillAlpha: 'Fill opacity',
        strokeAsFill: 'Stroke same as fill',
        strokeColor: 'Stroke color',
        strokeWidth: 'Stroke width',
        strokeOpacity: 'Stroke opacity',
        median: 'Median line',
        show: 'Show',
        medianAsFill: 'Stroke same as fill',
        medianColor: 'Stroke color',
        medianWidth: 'Stroke width',
        medianDash: 'Dash array',
        medianOpacity: 'Stroke opacity',
        points: 'Distribution points',
        pointSize: 'Point size',
        pointColorMode: 'Fill mode',
        pointColor: 'Fill color',
        pointAlpha: 'Fill opacity',
        pointStrokeColor: 'Stroke color',
        pointStrokeWidth: 'Stroke width',
        pointStrokeOpacity: 'Stroke opacity',
        pointJitter: 'Jitter',
        tip: 'Switch layout direction in the axis panel above (Vertical / Horizontal). One axis is numeric and the other is categorical.'
    } : {
        title: '峰峦图设置',
        density: '密度与布局',
        sampleCount: '密度采样点数',
        padding: '峰峦重叠间距',
        topMargin: '顶部留白',
        trim: '裁剪到系列数据范围',
        stroke: '填充与描边',
        colorMode: '填充模式',
        bySeries: '按系列色板',
        uniform: '统一颜色',
        uniformColor: '统一填充色',
        fillAlpha: '填充透明度',
        strokeAsFill: '描边同填充色',
        strokeColor: '描边颜色',
        strokeWidth: '描边宽度',
        strokeOpacity: '描边透明度',
        median: '中位线',
        show: '显示',
        medianAsFill: '描边同填充色',
        medianColor: '描边颜色',
        medianWidth: '描边宽度',
        medianDash: '虚线样式',
        medianOpacity: '描边透明度',
        points: '分布点',
        pointSize: '点大小',
        pointColorMode: '填充模式',
        pointColor: '填充颜色',
        pointAlpha: '填充透明度',
        pointStrokeColor: '描边颜色',
        pointStrokeWidth: '描边宽度',
        pointStrokeOpacity: '描边透明度',
        pointJitter: '抖动幅度',
        tip: '在上方坐标轴面板中切换"纵向 / 横向"改变布局方向，一条轴为数值轴、一条为分类轴。'
    };

    function renderRidgePanel(container, opts) {
        if (!container) return;
        opts = opts || {};
        const st = Object.assign(defaultRidgeSettings(), opts.state || {});
        const t = PANEL_T;
        container.className = 'param-panel';
        container._settings = st;

        container.innerHTML =
            '<div class="param-panel-title">' + t.title + '</div>' +

            '<div class="param-subsection">' + t.density + '</div>' +
            '<div class="param-grid cols-4">' +
                '<div class="param-item"><label>' + t.sampleCount + '</label><input type="number" class="rg-sample" value="' + st.sampleCount + '" min="10" max="500" step="10"></div>' +
                '<div class="param-item"><label>' + t.padding + '</label><input type="number" class="rg-padding" value="' + st.padding + '" min="0" max="0.9" step="0.05"></div>' +
                '<div class="param-item"><label>' + t.topMargin + '</label><input type="number" class="rg-top" value="' + st.topMargin + '" min="0" max="120" step="2"></div>' +
                '<div class="param-item"><label class="mini-check"><input type="checkbox" class="rg-trim" ' + (st.trim ? 'checked' : '') + '>' + t.trim + '</label></div>' +
            '</div>' +

            '<div class="param-subsection">' + t.stroke + '</div>' +
            '<div class="param-grid cols-4">' +
                '<div class="param-item"><label>' + t.colorMode + '</label><select class="rg-color-mode">' +
                    '<option value="series"' + (st.colorMode === 'series' ? ' selected' : '') + '>' + t.bySeries + '</option>' +
                    '<option value="uniform"' + (st.colorMode === 'uniform' ? ' selected' : '') + '>' + t.uniform + '</option>' +
                '</select></div>' +
                '<div class="param-item rg-uniform-item" style="' + (st.colorMode === 'uniform' ? '' : 'display:none;') + '"><label>' + t.uniformColor + '</label><input type="color" class="rg-uniform-color" value="' + st.uniformColor + '"></div>' +
                '<div class="param-item"><label>' + t.fillAlpha + '</label><input type="number" class="rg-alpha" value="' + st.fillAlpha + '" min="0" max="1" step="0.05"></div>' +
                '<div class="param-item"><label class="mini-check"><input type="checkbox" class="rg-stroke-fill" ' + (st.strokeAsFill ? 'checked' : '') + '>' + t.strokeAsFill + '</label></div>' +
                '<div class="param-item rg-stroke-color-item" style="' + (st.strokeAsFill ? 'display:none;' : '') + '"><label>' + t.strokeColor + '</label><input type="color" class="rg-stroke-color" value="' + st.strokeColor + '"></div>' +
                '<div class="param-item"><label>' + t.strokeWidth + '</label><input type="number" class="rg-stroke-w" value="' + st.strokeWidth + '" min="0" max="8" step="0.25"></div>' +
                '<div class="param-item"><label>' + t.strokeOpacity + '</label><input type="number" class="rg-stroke-alpha" value="' + st.strokeOpacity + '" min="0" max="1" step="0.05"></div>' +
            '</div>' +

            '<div class="param-subsection">' + t.median + '</div>' +
            '<div class="param-grid cols-4">' +
                '<div class="param-item"><label class="mini-check"><input type="checkbox" class="rg-median-show" ' + (st.medianShow ? 'checked' : '') + '>' + t.show + '</label></div>' +
                '<div class="param-item"><label class="mini-check"><input type="checkbox" class="rg-median-fill" ' + (st.medianAsFill ? 'checked' : '') + '>' + t.medianAsFill + '</label></div>' +
                '<div class="param-item rg-median-color-item" style="' + (st.medianAsFill ? 'display:none;' : '') + '"><label>' + t.medianColor + '</label><input type="color" class="rg-median-color" value="' + st.medianColor + '"></div>' +
                '<div class="param-item"><label>' + t.medianWidth + '</label><input type="number" class="rg-median-w" value="' + st.medianWidth + '" min="0" max="6" step="0.5"></div>' +
                '<div class="param-item"><label>' + t.medianDash + '</label><input type="text" class="rg-median-dash" value="' + st.medianDash + '" style="width:90px;"></div>' +
                '<div class="param-item"><label>' + t.medianOpacity + '</label><input type="number" class="rg-median-alpha" value="' + st.medianOpacity + '" min="0" max="1" step="0.05"></div>' +
            '</div>' +

            '<div class="param-subsection">' + t.points + '</div>' +
            '<div class="param-grid cols-4">' +
                '<div class="param-item"><label class="mini-check"><input type="checkbox" class="rg-point-show" ' + (st.pointShow ? 'checked' : '') + '>' + t.show + '</label></div>' +
                '<div class="param-item"><label>' + t.pointSize + '</label><input type="number" class="rg-point-size" value="' + st.pointSize + '" min="0.5" max="10" step="0.5"></div>' +
                '<div class="param-item"><label>' + t.pointColorMode + '</label><select class="rg-point-mode">' +
                    '<option value="uniform"' + (st.pointColorMode === 'uniform' ? ' selected' : '') + '>' + t.uniform + '</option>' +
                    '<option value="series"' + (st.pointColorMode === 'series' ? ' selected' : '') + '>' + t.bySeries + '</option>' +
                '</select></div>' +
                '<div class="param-item rg-point-color-item" style="' + (st.pointColorMode === 'uniform' ? '' : 'display:none;') + '"><label>' + t.pointColor + '</label><input type="color" class="rg-point-color" value="' + st.pointColor + '"></div>' +
                '<div class="param-item"><label>' + t.pointAlpha + '</label><input type="number" class="rg-point-alpha" value="' + st.pointAlpha + '" min="0" max="1" step="0.05"></div>' +
                '<div class="param-item"><label>' + t.pointStrokeColor + '</label><input type="color" class="rg-point-stroke-c" value="' + st.pointStrokeColor + '"></div>' +
                '<div class="param-item"><label>' + t.pointStrokeWidth + '</label><input type="number" class="rg-point-stroke-w" value="' + st.pointStrokeWidth + '" min="0" max="8" step="0.25"></div>' +
                '<div class="param-item"><label>' + t.pointStrokeOpacity + '</label><input type="number" class="rg-point-stroke-alpha" value="' + st.pointStrokeOpacity + '" min="0" max="1" step="0.05"></div>' +
                '<div class="param-item"><label>' + t.pointJitter + '</label><input type="number" class="rg-point-jitter" value="' + st.pointJitter + '" min="0" max="1" step="0.05"></div>' +
            '</div>' +
            '<div class="info-box">' + t.tip + '</div>';

        const q = function (sel) { return container.querySelector(sel); };
        const toggle = function (sel, target, show) {
            const el = q(sel);
            if (el) el.addEventListener('change', function () {
                const t2 = container.querySelector(target);
                if (t2) t2.style.display = show(el) ? '' : 'none';
                if (opts.onChange) opts.onChange();
            });
        };
        toggle('.rg-color-mode', '.rg-uniform-item', function (el) { return el.value === 'uniform'; });
        toggle('.rg-stroke-fill', '.rg-stroke-color-item', function (el) { return !el.checked; });
        toggle('.rg-median-fill', '.rg-median-color-item', function (el) { return !el.checked; });
        toggle('.rg-point-mode', '.rg-point-color-item', function (el) { return el.value === 'uniform'; });

        container.querySelectorAll('input,select').forEach(function (el) {
            el.addEventListener('change', function () { if (opts.onChange) opts.onChange(); });
        });
    }

    function readRidgeSettings(container) {
        const st = Object.assign(defaultRidgeSettings(), (container && container._settings) || {});
        if (!container) return st;
        const q = function (sel) { return container.querySelector(sel); };
        const val = function (sel, key, parse) {
            const el = q(sel);
            if (el) st[key] = parse ? parseFloat(el.value) : el.value;
        };
        const chk = function (sel, key) {
            const el = q(sel);
            if (el) st[key] = el.checked;
        };
        val('.rg-sample', 'sampleCount', true);
        val('.rg-padding', 'padding', true);
        val('.rg-top', 'topMargin', true);
        chk('.rg-trim', 'trim');
        val('.rg-color-mode', 'colorMode');
        val('.rg-uniform-color', 'uniformColor');
        val('.rg-alpha', 'fillAlpha', true);
        chk('.rg-stroke-fill', 'strokeAsFill');
        val('.rg-stroke-color', 'strokeColor');
        val('.rg-stroke-w', 'strokeWidth', true);
        val('.rg-stroke-alpha', 'strokeOpacity', true);
        chk('.rg-median-show', 'medianShow');
        chk('.rg-median-fill', 'medianAsFill');
        val('.rg-median-color', 'medianColor');
        val('.rg-median-w', 'medianWidth', true);
        val('.rg-median-dash', 'medianDash');
        val('.rg-median-alpha', 'medianOpacity', true);
        chk('.rg-point-show', 'pointShow');
        val('.rg-point-size', 'pointSize', true);
        val('.rg-point-mode', 'pointColorMode');
        val('.rg-point-color', 'pointColor');
        val('.rg-point-alpha', 'pointAlpha', true);
        val('.rg-point-stroke-c', 'pointStrokeColor');
        val('.rg-point-stroke-w', 'pointStrokeWidth', true);
        val('.rg-point-stroke-alpha', 'pointStrokeOpacity', true);
        val('.rg-point-jitter', 'pointJitter', true);
        return st;
    }

    function readParams(app) {
        const p = Object.assign({},
            PC.readCanvasParams(app, 760, 600),
            PC.readTitleLegendParams(app)
        );
        p.direction = app.state.barDirection || 'horizontal';
        p.ridge = readRidgeSettings(app.$('ridgePanelContainer'));
        p.series = orderedSeries(app);
        return p;
    }

    function orderedSeries(app) {
        const s = app.state;
        const chosen = Array.isArray(s.roles.series) ? s.roles.series : [];
        const selected = chosen.filter(function (h) { return s.headers.indexOf(h) >= 0; });
        const order = String(s.ridgeOrder || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean);
        const out = [];
        order.forEach(function (h) {
            if (selected.indexOf(h) >= 0 && out.indexOf(h) < 0) out.push(h);
        });
        selected.forEach(function (h) { if (out.indexOf(h) < 0) out.push(h); });
        return out;
    }

    function renderSeriesBox(app) {
        const s = app.state;
        const box = app.$('seriesColsBox');
        if (!box) return;
        if (!s.headers.length) {
            box.innerHTML = '<span style="color:#999;">' + T.noDataPlaceholder + '</span>';
            return;
        }
        const candsBase = s.headers.slice(1);
        const numeric = candsBase.filter(function (h) { return s.columnTypes[h] === 'numeric'; });
        const cands = numeric.length ? numeric : candsBase;
        if (!cands.length) {
            box.innerHTML = '<span style="color:#999;">' + T.noValid + '</span>';
            return;
        }
        const sel = Array.isArray(s.roles.series) ? s.roles.series : [];
        // 参考 003 的勾选样式：普通 label + checkbox，交给 param-inline 的 gap 控制间距
        box.innerHTML = cands.map(function (h) {
            const checked = sel.indexOf(h) >= 0 ? ' checked' : '';
            return '<label><input type="checkbox" class="rg-series-cb" value="' + PC.escapeHtml(h) + '"' +
                checked + '> ' + PC.escapeHtml(h) + '</label>';
        }).join('');

        if (box._delegated) return;
        box._delegated = true;
        box.addEventListener('change', function (e) {
            if (!e.target.classList.contains('rg-series-cb')) return;
            s.roles.series = Array.prototype.map.call(
                box.querySelectorAll('.rg-series-cb:checked'), function (x) { return x.value; }
            );
            s.customColors = {};
            const orderEl = app.$('ridgeOrder');
            if (orderEl) orderEl.value = s.roles.series.join(',');
            app.syncLegendTitle();
            refreshColors(app);
            if (s.currentSvg) app.drawChart();
        });
    }

    function refreshColors(app) {
        const c = app.$('colorAssignContainer');
        if (!c) return;
        const list = orderedSeries(app);
        if (!list.length) {
            c.innerHTML = '<div class="color-assign-empty">' + T.colorEmpty + '</div>';
            return;
        }
        const base = app.resolvePaletteColors(list.length);
        PC.renderColorAssignment(c, {
            items: list.map(function (h, i) {
                return { name: h, color: app.state.customColors[h] || base[i] };
            }),
            onChange: function (i, color) {
                app.state.customColors[list[i]] = color;
                if (app.state.currentSvg) app.drawChart();
            },
            onResetAll: function () {
                app.state.customColors = {};
                refreshColors(app);
                if (app.state.currentSvg) app.drawChart();
            }
        });
    }

    // 数值轴/分类轴标题保持英文默认；方向切换时随角色对调
    function syncAxisTitles(app) {
        const s = app.state;
        const dir = s.barDirection || 'horizontal';
        const valueKey = (dir === 'horizontal') ? 'x' : 'y';
        const catKey = (dir === 'horizontal') ? 'y' : 'x';
        if (!s.axis[valueKey].titleEdited) s.axis[valueKey].titleContent = 'Value';
        if (!s.axis[catKey].titleEdited) s.axis[catKey].titleContent = 'Series';
    }

    function refreshAxisPanel(app) {
        PlotAxis.renderFor(app, {
            direction: app.state.barDirection || 'horizontal',
            showDirection: true,
            syncTitles: syncAxisTitles
        });
    }

    function seededRand(seed) {
        const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
        return x - Math.floor(x);
    }

    // 高斯核密度：连续曲线，比分箱直方图更顺滑；sampleCount 控制采样点数
    function computeDensity(values, opts) {
        const sorted = values.slice().sort(function (a, b) { return a - b; });
        const n = sorted.length;
        if (n === 0) return { xs: [0], ys: [0], lo: 0, hi: 1 };
        if (n === 1) return { xs: [sorted[0]], ys: [1], lo: sorted[0], hi: sorted[0] };

        let sum = 0;
        for (let i = 0; i < n; i++) sum += sorted[i];
        const mean = sum / n;
        let ss = 0;
        for (let i = 0; i < n; i++) { const d = sorted[i] - mean; ss += d * d; }
        const sd = Math.sqrt(ss / (n - 1));

        const S = window.StatCommon;
        const q1 = S ? S.quantile(sorted, 0.25) : sorted[Math.floor(n * 0.25)];
        const q3 = S ? S.quantile(sorted, 0.75) : sorted[Math.floor(n * 0.75)];
        const iqr = q3 - q1;

        const sigma = Math.min(sd, iqr / 1.34);
        let bw = 0.9 * sigma * Math.pow(n, -0.2);
        if (!isFinite(bw) || bw <= 0) bw = (sorted[n - 1] - sorted[0]) / 10 || 1;

        const lo = sorted[0], hi = sorted[n - 1];
        const pad = (hi - lo) * 0.15 || bw;
        const evalLo = opts.trim ? lo : lo - pad;
        const evalHi = opts.trim ? hi : hi + pad;

        const M = Math.max(10, Math.min(500, Math.round(opts.sampleCount || 100)));
        const step = (evalHi - evalLo) / (M - 1) || 1;
        const xs = [], ys = [];
        const norm = n * bw * Math.sqrt(2 * Math.PI);
        for (let i = 0; i < M; i++) {
            const x = evalLo + i * step;
            let acc = 0;
            for (let j = 0; j < n; j++) {
                const u = (x - sorted[j]) / bw;
                acc += Math.exp(-0.5 * u * u);
            }
            xs.push(x);
            ys.push(acc / norm);
        }
        return { xs: xs, ys: ys, lo: lo, hi: hi };
    }

    function prepareSeries(app, p) {
        const s = app.state;
        const ridge = p.ridge;
        const out = [];
        let gLo = Infinity, gHi = -Infinity;

        p.series.forEach(function (name) {
            const values = [];
            s.data.forEach(function (row) {
                const v = parseFloat(row[name]);
                if (isFinite(v)) values.push(v);
            });
            if (!values.length) return;
            const sorted = values.slice().sort(function (a, b) { return a - b; });
            const density = computeDensity(sorted, {
                trim: ridge.trim,
                sampleCount: ridge.sampleCount
            });
            sorted.forEach(function (v) {
                if (v < gLo) gLo = v;
                if (v > gHi) gHi = v;
            });
            out.push({
                name: name, values: values, sorted: sorted,
                median: d3.median(sorted),
                xs: density.xs, ys: density.ys
            });
        });
        if (!isFinite(gLo) || !isFinite(gHi)) return { items: [], lo: 0, hi: 1 };

        return { items: out, lo: gLo, hi: gHi };
    }

    function computeValueDomain(cfg, lo, hi) {
        const span = (hi - lo) || 1;
        if (cfg.domainAuto) {
            let d = [lo - span / 3, hi + span / 3];
            if (cfg.scaleType === 'log' && d[0] <= 0) d[0] = Math.max(lo, 1e-6);
            return d;
        }
        return PlotAxis.resolveDomain(cfg, [lo, hi]);
    }

    function interpolatedFreq(item, x) {
        const xs = item.xs, ys = item.ys;
        if (!xs || xs.length < 2) return ys && ys.length ? ys[0] : 0;
        for (let i = 0; i < xs.length - 1; i++) {
            if (x >= xs[i] && x <= xs[i + 1]) {
                const t = (x - xs[i]) / (xs[i + 1] - xs[i] || 1);
                return ys[i] + (ys[i + 1] - ys[i]) * t;
            }
        }
        return x < xs[0] ? ys[0] : ys[ys.length - 1];
    }

    function plotGeometry(p, axisCfg) {
        const margin = 30;
        const areaX = margin, areaY = margin;
        const areaW = p.width - 2 * margin, areaH = p.height - 2 * margin;
        const xLabelFont = axisCfg.x.tickValueShow ? axisCfg.x.tickFontSize : 0;
        const yLabelFont = axisCfg.y.tickValueShow ? axisCfg.y.tickFontSize : 0;
        const xTitleFont = (axisCfg.x.titleShow && axisCfg.x.titleContent) ? axisCfg.x.titleFontSize + 8 : 0;
        const yTitleFont = (axisCfg.y.titleShow && axisCfg.y.titleContent) ? axisCfg.y.titleFontSize + 8 : 0;
        const leftPad = yLabelFont + 10 + yTitleFont + 10;
        const bottomPad = xLabelFont + 12 + xTitleFont + 10;
        const rightPad = 30, topPad = 20;
        return {
            plotX: areaX + leftPad,
            plotY: areaY + topPad,
            plotW: Math.max(20, areaW - leftPad - rightPad),
            plotH: Math.max(20, areaH - topPad - bottomPad),
            leftPad: leftPad, bottomPad: bottomPad
        };
    }

    function makeColorOf(app, p, baseColors) {
        return function (name) {
            const i = p.series.indexOf(name);
            return app.state.customColors[name] || baseColors[i] || '#cccccc';
        };
    }

    function drawHorizontal(app, p, axisCfg, prepared) {
        const s = app.state;
        const ridge = p.ridge;
        const geo = plotGeometry(p, axisCfg);
        const plotX = geo.plotX, plotY = geo.plotY, plotW = geo.plotW, plotH = geo.plotH;

        const isLogX = axisCfg.x.scaleType === 'log';
        const logBaseX = axisCfg.x.logBase > 0 ? axisCfg.x.logBase : 10;
        const xDomain = computeValueDomain(axisCfg.x, prepared.lo, prepared.hi);
        if (isLogX && xDomain[0] <= 0) xDomain[0] = Math.max(prepared.lo, 1e-6);

        const xScaleRaw = isLogX
            ? d3.scaleLog().base(logBaseX).domain(xDomain).range([plotX, plotX + plotW])
            : d3.scaleLinear().domain(xDomain).range([plotX, plotX + plotW]).nice();
        const xScale = isLogX ? xScaleRaw : PlotAxis.applyBreak(xScaleRaw, axisCfg.x);
        const xBreakPos = isLogX ? NaN : PlotAxis.getBreakPosition(xScale, axisCfg.x);

        const bandNames = [''].concat(p.series);
        const yBand = d3.scaleBand().domain(bandNames)
            .range([plotY + Math.max(0, ridge.topMargin || 0), plotY + plotH])
            .padding(Math.max(0, Math.min(0.9, ridge.padding || 0)));

        const baseColors = app.resolvePaletteColors(p.series.length);
        const colorOf = makeColorOf(app, p, baseColors);

        const canvas = PlotCanvas.create(app.chartPreview, {
            width: p.width, height: p.height,
            fontFamily: p.fontFamily, border: p.showCanvasBorder
        });
        const svg = canvas.root;
        s.currentSvg = canvas.node;

        if (axisCfg.x.gridShow) {
            const grid = svg.append('g').attr('class', 'grid grid-x');
            (xScale.ticks ? xScale.ticks() : xScale.domain()).forEach(function (t) {
                if (!isLogX && axisCfg.x.breakEnable && t > axisCfg.x.breakFrom && t < axisCfg.x.breakTo) return;
                const x = Math.round(xScale(t)) + 0.5;
                if (!isFinite(x)) return;
                grid.append('line').attr('x1', x).attr('x2', x)
                    .attr('y1', plotY).attr('y2', plotY + plotH)
                    .attr('stroke', axisCfg.x.gridColor)
                    .attr('stroke-dasharray', axisCfg.x.gridDash).attr('stroke-width', 1);
            });
        }

        let maxFreq = 0;
        prepared.items.forEach(function (item) {
            item.ys.forEach(function (v) { if (v > maxFreq) maxFreq = v; });
        });
        if (!(maxFreq > 0)) maxFreq = 1;
        const ridgeScale = d3.scaleLinear().domain([0, maxFreq]).range([0, yBand.bandwidth() * 2]);

        prepared.items.forEach(function (item, itemIdx) {
            const baseY = yBand(item.name) + yBand.bandwidth() / 2;
            const g = svg.append('g').attr('class', 'ridgeline-item').attr('data-series', item.name);
            const pts = item.xs.map(function (x, i) { return { x: x, f: item.ys[i] }; });
            const fillColor = ridge.colorMode === 'uniform' ? ridge.uniformColor : colorOf(item.name);
            const strokeColor = ridge.strokeAsFill ? fillColor : ridge.strokeColor;
            const line = d3.line()
                .x(function (d) { return xScale(d.x); })
                .y(function (d) { return baseY - ridgeScale(d.f); })
                .curve(d3.curveBumpX);
            const outer = line(pts);
            if (!outer) return;
            const d = 'M ' + xScale(pts[0].x) + ' ' + baseY + ' ' + outer.slice(1) +
                ' L ' + xScale(pts[pts.length - 1].x) + ' ' + baseY + ' Z';

            g.append('path')
                .attr('class', 'ridge-body')
                .attr('d', d)
                .attr('fill', hexToRgba(fillColor, ridge.fillAlpha))
                .attr('stroke', strokeColor)
                .attr('stroke-width', ridge.strokeWidth)
                .attr('stroke-opacity', ridge.strokeOpacity)
                .attr('stroke-linejoin', 'round');

            if (ridge.medianShow && isFinite(item.median)) {
                const mx = xScale(item.median);
                const mFreq = interpolatedFreq(item, item.median);
                g.append('line')
                    .attr('class', 'ridge-median')
                    .attr('x1', mx).attr('x2', mx)
                    .attr('y1', baseY)
                    .attr('y2', baseY - ridgeScale(mFreq))
                    .attr('stroke', ridge.medianAsFill ? fillColor : ridge.medianColor)
                    .attr('stroke-width', ridge.medianWidth)
                    .attr('stroke-opacity', ridge.medianOpacity)
                    .attr('stroke-dasharray', ridge.medianDash || null);
            }

            if (ridge.pointShow) {
                const ptFill = ridge.pointColorMode === 'series' ? fillColor : ridge.pointColor;
                const jitterSpan = Math.max(0, ridge.pointJitter) * yBand.bandwidth();
                item.values.forEach(function (v, i) {
                    const jitter = (seededRand(itemIdx * 1000 + i + 1) - 0.5) * jitterSpan;
                    g.append('circle')
                        .attr('class', 'ridge-point')
                        .attr('cx', xScale(v))
                        .attr('cy', baseY + jitter)
                        .attr('r', ridge.pointSize)
                        .attr('fill', ptFill)
                        .attr('fill-opacity', ridge.pointAlpha)
                        .attr('stroke', ridge.pointStrokeColor)
                        .attr('stroke-width', ridge.pointStrokeWidth)
                        .attr('stroke-opacity', ridge.pointStrokeOpacity);
                });
            }
        });

        const xAxisFn = d3.axisBottom(xScale);
        const xTicks = PlotAxis.resolveTicks(axisCfg.x, xScale);
        if (xTicks && xTicks.length) xAxisFn.tickValues(xTicks);
        const xAxisG = svg.append('g').attr('class', 'x-axis')
            .attr('transform', 'translate(0,' + (plotY + plotH) + ')').call(xAxisFn);
        xAxisG.selectAll('.tick').attr('transform', function (d) {
            return 'translate(' + (Math.round(xScale(d)) + 0.5) + ',0)';
        });
        PlotAxis.applyAxis(xAxisG, axisCfg.x, 'bottom', xBreakPos);

        const yAxisG = svg.append('g').attr('class', 'y-axis')
            .attr('transform', 'translate(' + plotX + ',0)')
            .call(d3.axisLeft(yBand).tickValues(p.series).tickSizeOuter(0));
        PlotAxis.applyAxis(yAxisG, axisCfg.y, 'left');

        BarCommon.drawAxisTitles(svg, axisCfg, plotX, plotY, plotW, plotH, geo.leftPad, geo.bottomPad);
        PlotAxis.drawFrameAndRefLines(svg, {
            plotX: plotX, plotY: plotY, plotW: plotW, plotH: plotH,
            xScale: xScale, yScale: yBand, axisCfg: axisCfg
        });

        drawLegend(svg, app, p);
        PlotAxis.applyFontFamily(svg, p.fontFamily);
    }

    function drawVertical(app, p, axisCfg, prepared) {
        const s = app.state;
        const ridge = p.ridge;
        const geo = plotGeometry(p, axisCfg);
        const plotX = geo.plotX, plotY = geo.plotY, plotW = geo.plotW, plotH = geo.plotH;

        const isLogY = axisCfg.y.scaleType === 'log';
        const logBaseY = axisCfg.y.logBase > 0 ? axisCfg.y.logBase : 10;
        const yDomain = computeValueDomain(axisCfg.y, prepared.lo, prepared.hi);
        if (isLogY && yDomain[0] <= 0) yDomain[0] = Math.max(prepared.lo, 1e-6);

        const yScaleRaw = isLogY
            ? d3.scaleLog().base(logBaseY).domain(yDomain).range([plotY + plotH, plotY])
            : d3.scaleLinear().domain(yDomain).range([plotY + plotH, plotY]).nice();
        const yScale = isLogY ? yScaleRaw : PlotAxis.applyBreak(yScaleRaw, axisCfg.y);
        const yBreakPos = isLogY ? NaN : PlotAxis.getBreakPosition(yScale, axisCfg.y);

        const bandNames = [''].concat(p.series);
        const xBand = d3.scaleBand().domain(bandNames)
            .range([plotX + Math.max(0, ridge.topMargin || 0), plotX + plotW])
            .padding(Math.max(0, Math.min(0.9, ridge.padding || 0)));

        const baseColors = app.resolvePaletteColors(p.series.length);
        const colorOf = makeColorOf(app, p, baseColors);

        const canvas = PlotCanvas.create(app.chartPreview, {
            width: p.width, height: p.height,
            fontFamily: p.fontFamily, border: p.showCanvasBorder
        });
        const svg = canvas.root;
        s.currentSvg = canvas.node;

        if (axisCfg.y.gridShow) {
            const grid = svg.append('g').attr('class', 'grid grid-y');
            (yScale.ticks ? yScale.ticks() : yScale.domain()).forEach(function (t) {
                if (!isLogY && axisCfg.y.breakEnable && t > axisCfg.y.breakFrom && t < axisCfg.y.breakTo) return;
                const y = Math.round(yScale(t)) + 0.5;
                if (!isFinite(y)) return;
                grid.append('line').attr('x1', plotX).attr('x2', plotX + plotW)
                    .attr('y1', y).attr('y2', y)
                    .attr('stroke', axisCfg.y.gridColor)
                    .attr('stroke-dasharray', axisCfg.y.gridDash).attr('stroke-width', 1);
            });
        }

        let maxFreq = 0;
        prepared.items.forEach(function (item) {
            item.ys.forEach(function (v) { if (v > maxFreq) maxFreq = v; });
        });
        if (!(maxFreq > 0)) maxFreq = 1;
        const ridgeScale = d3.scaleLinear().domain([0, maxFreq]).range([0, xBand.bandwidth() * 2]);

        prepared.items.forEach(function (item, itemIdx) {
            const baseX = xBand(item.name) + xBand.bandwidth() / 2;
            const g = svg.append('g').attr('class', 'ridgeline-item').attr('data-series', item.name);
            const pts = item.xs.map(function (x, i) { return { x: x, f: item.ys[i] }; });
            const fillColor = ridge.colorMode === 'uniform' ? ridge.uniformColor : colorOf(item.name);
            const strokeColor = ridge.strokeAsFill ? fillColor : ridge.strokeColor;
            const line = d3.line()
                .x(function (d) { return baseX + ridgeScale(d.f); })
                .y(function (d) { return yScale(d.x); })
                .curve(d3.curveBumpY);
            const outer = line(pts);
            if (!outer) return;
            const d = 'M ' + baseX + ' ' + yScale(pts[0].x) + ' ' + outer.slice(1) +
                ' L ' + baseX + ' ' + yScale(pts[pts.length - 1].x) + ' Z';

            g.append('path')
                .attr('class', 'ridge-body')
                .attr('d', d)
                .attr('fill', hexToRgba(fillColor, ridge.fillAlpha))
                .attr('stroke', strokeColor)
                .attr('stroke-width', ridge.strokeWidth)
                .attr('stroke-opacity', ridge.strokeOpacity)
                .attr('stroke-linejoin', 'round');

            if (ridge.medianShow && isFinite(item.median)) {
                const my = yScale(item.median);
                const mFreq = interpolatedFreq(item, item.median);
                g.append('line')
                    .attr('class', 'ridge-median')
                    .attr('y1', my).attr('y2', my)
                    .attr('x1', baseX)
                    .attr('x2', baseX + ridgeScale(mFreq))
                    .attr('stroke', ridge.medianAsFill ? fillColor : ridge.medianColor)
                    .attr('stroke-width', ridge.medianWidth)
                    .attr('stroke-opacity', ridge.medianOpacity)
                    .attr('stroke-dasharray', ridge.medianDash || null);
            }

            if (ridge.pointShow) {
                const ptFill = ridge.pointColorMode === 'series' ? fillColor : ridge.pointColor;
                const jitterSpan = Math.max(0, ridge.pointJitter) * xBand.bandwidth();
                item.values.forEach(function (v, i) {
                    const jitter = (seededRand(itemIdx * 1000 + i + 1) - 0.5) * jitterSpan;
                    g.append('circle')
                        .attr('class', 'ridge-point')
                        .attr('cx', baseX + jitter)
                        .attr('cy', yScale(v))
                        .attr('r', ridge.pointSize)
                        .attr('fill', ptFill)
                        .attr('fill-opacity', ridge.pointAlpha)
                        .attr('stroke', ridge.pointStrokeColor)
                        .attr('stroke-width', ridge.pointStrokeWidth)
                        .attr('stroke-opacity', ridge.pointStrokeOpacity);
                });
            }
        });

        const yAxisFn = d3.axisLeft(yScale);
        const yTicks = PlotAxis.resolveTicks(axisCfg.y, yScale);
        if (yTicks && yTicks.length) yAxisFn.tickValues(yTicks);
        const yAxisG = svg.append('g').attr('class', 'y-axis')
            .attr('transform', 'translate(' + plotX + ',0)').call(yAxisFn);
        yAxisG.selectAll('.tick').attr('transform', function (d) {
            return 'translate(0,' + (Math.round(yScale(d)) + 0.5) + ')';
        });
        PlotAxis.applyAxis(yAxisG, axisCfg.y, 'left', yBreakPos);

        const xAxisG = svg.append('g').attr('class', 'x-axis')
            .attr('transform', 'translate(0,' + (plotY + plotH) + ')')
            .call(d3.axisBottom(xBand).tickValues(p.series).tickSizeOuter(0));
        PlotAxis.applyAxis(xAxisG, axisCfg.x, 'bottom');

        BarCommon.drawAxisTitles(svg, axisCfg, plotX, plotY, plotW, plotH, geo.leftPad, geo.bottomPad);
        PlotAxis.drawFrameAndRefLines(svg, {
            plotX: plotX, plotY: plotY, plotW: plotW, plotH: plotH,
            xScale: xBand, yScale: yScale, axisCfg: axisCfg
        });

        drawLegend(svg, app, p);
        PlotAxis.applyFontFamily(svg, p.fontFamily);
    }

    function drawLegend(svg, app, p) {
        if (!p.showLegend || !p.series.length) return;
        const baseColors = app.resolvePaletteColors(p.series.length);
        const colorOf = makeColorOf(app, p, baseColors);
        PC.drawLegendOverlay(svg, {
            p: p,
            items: p.series.map(function (h) { return { name: h, percent: null }; }),
            colors: p.series.map(function (h) {
                return p.ridge.colorMode === 'uniform' ? p.ridge.uniformColor : colorOf(h);
            }),
            shape: 'rect',
            labelFormatter: function (it) { return it.name; }
        });
    }

    function drawChart(app) {
        const s = app.state;
        if (app.toolbarTip) app.toolbarTip.textContent = '';
        if (!s.data.length) { app.showTip('msgTip3', T.noData, 'error'); return; }

        const p = readParams(app);
        if (!p.series.length) { app.showTip('msgTip3', T.noSeries, 'error'); return; }

        const axisCfg = s.axis;
        axisCfg.x.fontFamily = p.fontFamily;
        axisCfg.y.fontFamily = p.fontFamily;

        const prepared = prepareSeries(app, p);
        if (!prepared.items.length) { app.showTip('msgTip3', T.noValid, 'error'); return; }

        if (p.direction === 'vertical') drawVertical(app, p, axisCfg, prepared);
        else drawHorizontal(app, p, axisCfg, prepared);

        app.exportSvgBtn.disabled = false;
        app.exportPngBtn.disabled = false;
        app.showTip('msgTip3', PlotI18N.t('drawDone'), 'success');
    }

    function hexToRgba(hex, alpha) {
        const c = PC.hexToRgb(hex);
        return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + alpha + ')';
    }

    function refreshRidgePanel(app) {
        const container = app.$('ridgePanelContainer');
        if (!container) return;
        renderRidgePanel(container, {
            state: app.state.ridge,
            onChange: function () {
                app.state.ridge = readRidgeSettings(container);
                if (app.state.currentSvg) app.drawChart();
            }
        });
    }

    PlotApp.create({
        exportName: 'ridgeline_plot',
        exampleData: EX,
        importInfo: T.importInfo,

        stateExtra: (function () {
            const base = BarCommon.createStateExtra();
            base.roles = { series: [] };
            base.ridgeOrder = '';
            base.ridge = defaultRidgeSettings();
            base.barDirection = 'horizontal';
            return base;
        })(),

        syncLegendTitle: function (app) {
            const input = app.$('legendTitle');
            if (app.state.legendTitleEdited) return;
            if (input) input.value = 'Series';
        },

        setup: function (app) {
            renderSeriesBox(app);
            const orderEl = app.$('ridgeOrder');
            if (orderEl) {
                orderEl.value = (app.state.roles.series || []).join(',');
                orderEl.addEventListener('input', function () {
                    app.state.ridgeOrder = orderEl.value;
                    app.syncLegendTitle();
                    refreshColors(app);
                    if (app.state.currentSvg) app.drawChart();
                });
            }
            syncAxisTitles(app);
            refreshAxisPanel(app);
            refreshRidgePanel(app);
        },

        onDataImported: function (app, res) {
            const s = app.state;
            s.columnTypes = res.columnTypes || {};
            const cands = res.headers.slice(1);
            const numeric = cands.filter(function (h) { return s.columnTypes[h] === 'numeric'; });
            // 默认勾选除第一列（标签列）外的所有数值列
            s.roles.series = (numeric.length ? numeric : cands).slice();
            s.ridgeOrder = s.roles.series.join(',');
            s.customColors = {};
            s.axis.x.titleEdited = false;
            s.axis.y.titleEdited = false;
            syncAxisTitles(app);
            app.syncLegendTitle();
            renderSeriesBox(app);
            const orderEl = app.$('ridgeOrder');
            if (orderEl) orderEl.value = s.ridgeOrder;
            refreshAxisPanel(app);
            refreshColors(app);
            refreshRidgePanel(app);
        },

        onReset: function (app) {
            const s = app.state;
            s.columnTypes = {};
            s.roles = { series: [] };
            s.ridgeOrder = '';
            s.customColors = {};
            s.axis = PlotAxis.defaultState();
            s.axis.x.titleEdited = false;
            s.axis.y.titleEdited = false;
            s.barDirection = 'horizontal';
            s.ridge = defaultRidgeSettings();
            syncAxisTitles(app);
            const orderEl = app.$('ridgeOrder');
            if (orderEl) orderEl.value = '';
            renderSeriesBox(app);
            refreshAxisPanel(app);
            refreshColors(app);
            refreshRidgePanel(app);
        },

        onStateRestored: function (app) {
            renderSeriesBox(app);
            const orderEl = app.$('ridgeOrder');
            if (orderEl) orderEl.value = app.state.ridgeOrder || (app.state.roles.series || []).join(',');
            syncAxisTitles(app);
            refreshAxisPanel(app);
            refreshColors(app);
            refreshRidgePanel(app);
        },

        refreshColors: function (app) {
            refreshColors(app);
        },

        drawChart: function (app) {
            drawChart(app);
        }
    });
})();
