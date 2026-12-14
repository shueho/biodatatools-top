(function () {
    'use strict';

    const PC = window.PlotCommon;
    const HC = window.HeatmapCommon;
    const EN = PlotI18N.lang() === 'en';

    const T = {
        noData: EN ? '❌ Please import data first' : '❌ 请先导入数据',
        noValid: EN ? '❌ Could not generate valid data' : '❌ 未能生成有效数据',
        drawDone: PlotI18N.t('drawDone'),
        detectedMatrix: EN
            ? '✅ Detected a correlation matrix; switched to matrix mode'
            : '✅ 检测到相关系数矩阵，已自动切换'
    };

    
    
    const state = {
        selectedCols: [],
        method: 'pearson',
        tableDecimals: 2,
        labels: [],
        rMatrix: null,
        pMatrix: null,

        inputIsMatrix: false,

        paletteMode: 'preset',
        paletteName: 'RdBu',
        custom2Low: '#ffffff',
        custom2High: '#d73027',
        custom3Low: '#4575b4',
        custom3Mid: '#ffffff',
        custom3High: '#d73027',
        reverseColors: false,

        colorBar: (window.ColorBarSettings ? window.ColorBarSettings.defaults() : null),
        display: (window.HeatmapCommon ? window.HeatmapCommon.defaultDisplay() : null)
    };

    function setMatrixModeLock(app, locked) {
        const rest = app.$('step2Rest');
        if (rest) {
            rest.style.opacity = locked ? '0.4' : '';
            rest.style.pointerEvents = locked ? 'none' : '';
        }
        const hint = app.$('inputIsMatrixHint');
        if (hint) hint.style.display = locked ? '' : 'none';
        const chk = app.$('inputIsMatrix');
        if (chk) chk.checked = locked;
        state.inputIsMatrix = locked;
    }

    function fillColumnSelect(app) {
        const box = app.$('colSelectBox');
        if (!box) return;
        const s = app.state;

        if (!s.headers.length) {
            box.innerHTML = '<span style="color:#999;">'
                + (EN ? 'Selectable after importing data' : '导入数据后可选择')
                + '</span>';
            state.selectedCols = [];
            return;
        }

        const types = s.columnTypes || {};
        const nums = s.headers.filter(function (h) { return types[h] === 'numeric'; });
        const candidates = nums.length ? nums.slice() : s.headers.slice();

        let needsReset = !state.selectedCols.length;
        if (!needsReset) {
            for (let i = 0; i < state.selectedCols.length; i++) {
                if (candidates.indexOf(state.selectedCols[i]) < 0) {
                    needsReset = true;
                    break;
                }
            }
        }
        if (needsReset) state.selectedCols = candidates.slice();

        const selectedSet = new Set(state.selectedCols);
        box.innerHTML = candidates.map(function (h) {
            const checked = selectedSet.has(h) ? 'checked' : '';
            return '<label class="mini-check"><input type="checkbox" class="col-cb" value="' +
                PC.escapeHtml(h) + '" ' + checked + '> ' + PC.escapeHtml(h) + '</label>';
        }).join('');

        box.querySelectorAll('.col-cb').forEach(function (cb) {
            cb.addEventListener('change', function () {
                state.selectedCols = Array.from(box.querySelectorAll('.col-cb:checked'))
                    .map(function (x) { return x.value; });
                redraw(app);
            });
        });
    }

    function initPaletteDropdown(app) {
        const container = app.$('paletteDropdownContainer');
        if (!container) return;
        if (!window.ContinuousPalette) {
            container.innerHTML = '<div style="color:#c00;padding:8px;">'
                + (EN ? 'Continuous palette component not loaded' : '连续色板组件未加载')
                + '</div>';
            return;
        }
        const validNames = window.ContinuousPalette.listNames();
        if (validNames.indexOf(state.paletteName) < 0) state.paletteName = validNames[0];
        if (validNames.indexOf(app.state.paletteName) < 0) app.state.paletteName = state.paletteName;

        window.ContinuousPalette.render(container, {
            selected: state.paletteName,
            onSelect: function (name) {
                state.paletteName = name;
                app.state.paletteName = name;
                HC.updateColorPreview(app, state);
                renderHeatmap(app);
            }
        });
    }

    function renderHeatmap(app) {
        HC.refreshCorrHeatmap(app, state);
    }

    function redraw(app) {
        if (!app.state.data.length) { app.showTip(T.noData, 'error'); return; }
        const ok = HC.refreshCorrHeatmap(app, state);
        if (ok) app.showTip(T.drawDone, 'success');
        else app.showTip(T.noValid, 'error');
    }

    function syncOtherFromDom(app) {
        const $ = app.$;
        const num = (id, fb) => { const el = $(id); if (!el) return fb; const v = parseFloat(el.value); return isFinite(v) ? v : fb; };
        const chk = (id, fb) => { const el = $(id); return el ? el.checked : fb; };
        const val = (id, fb) => { const el = $(id); return el ? el.value : fb; };

        state.method = val('corrMethod', state.method);
        state.tableDecimals = parseInt(val('tableDecimals', state.tableDecimals), 10) || 2;
        state.reverseColors = chk('reverseColors', state.reverseColors);
    }

    function bindParamEvents(app) {
        const matrixChk = app.$('inputIsMatrix');
        if (matrixChk) {
            matrixChk.addEventListener('change', function () {
                setMatrixModeLock(app, this.checked);
                if (app.state.data.length) renderHeatmap(app);
            });
        }

        ['corrMethod', 'chartWidth', 'chartHeight', 'showCanvasBorder', 'fontFamily']
            .forEach(function (id) {
                const el = app.$(id);
                if (!el) return;
                const evt = (el.type === 'number') ? 'input' : 'change';
                el.addEventListener(evt, function () {
                    syncOtherFromDom(app);
                    renderHeatmap(app);
                });
            });

        const reverseEl = app.$('reverseColors');
        if (reverseEl) {
            reverseEl.addEventListener('change', function () {
                syncOtherFromDom(app);
                HC.updateColorPreview(app, state);
                renderHeatmap(app);
            });
        }

        const decEl = app.$('tableDecimals');
        if (decEl) {
            decEl.addEventListener('change', function () {
                syncOtherFromDom(app);
                HC.renderCorrTable(app.$('corrTableWrap'), {
                    labels: state.labels, rMatrix: state.rMatrix,
                    pMatrix: state.pMatrix, decimals: state.tableDecimals
                });
            });
        }

        const exportBtn = app.$('exportTableBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', function () {
                HC.exportCorrTableCsv({
                    labels: state.labels, rMatrix: state.rMatrix,
                    pMatrix: state.pMatrix, decimals: state.tableDecimals
                });
            });
        }

        const drawBtn = app.$('drawBtn');
        if (drawBtn) {
            drawBtn.addEventListener('click', function () { redraw(app); });
        }
    }

    PlotApp.create({
        exportName: 'correlation_heatmap',
        examples: [
            { label: EN ? 'Raw data example' : '原始数据示例', data: PlotExamples.get('022', 'raw') },
            { label: EN ? 'Correlation matrix example' : '相关系数矩阵示例', data: PlotExamples.get('022', 'matrix') }
        ],
        importInfo: EN
            ? 'Paste a table with a header row. Two formats are supported:<br>' +
              '① <strong>Raw data</strong> (rows = samples, columns = variables). Correlation is computed in this page.<br>' +
              '② <strong>Pre-computed correlation matrix</strong> (first row & first column are variable names). Check the "Imported data is a correlation matrix" option at the top of step 2.<br>' +
              'The lower-left of the matrix is read as correlation coefficients, and the upper-right as significance p-values. <strong>Incorrect placement will produce wrong results.</strong><br>' +
              '<strong>If p-values are not available (e.g. upper-right is empty), the heatmap can still be drawn, but significance markers (stars / p-values / significance color blocks) will not be shown.</strong><br>' +
              'Built-in examples are based on the classic <strong>mtcars</strong> dataset.'
            : '粘贴带表头的表格。支持两种格式：<br>' +
              '① <strong>原始数据</strong>（行=样本，列=变量），将在本网页中计算相关系数。<br>' +
              '② <strong>已算好的相关系数矩阵</strong>（第一行与第一列为变量名），勾选第二步开头的“导入的是相关系数矩阵”。<br>' +
              '内置示例基于 <strong>mtcars</strong> 数据集。左下角数据将被识别为相关性系数，右上角被识别为显著性结果，<strong>如果输入错误将不能得到正确的结果</strong>。<br>' +
              '<strong>如果没有显著性p值（例如右上三角为空），仍可正常绘制热图，但图中不会显示显著性相关信息（星号 / p值 / 显著性色块）。</strong>',

        stateExtra: {
            roles: { category: '', value: '' },
            axis: PlotAxis.defaultState(),
            paletteName: 'RdBu'
        },

        setup: function (app) {
            if (!state.colorBar && window.ColorBarSettings) state.colorBar = window.ColorBarSettings.defaults();
            if (!state.display && window.HeatmapCommon) state.display = window.HeatmapCommon.defaultDisplay();
            if (state.display && window.HeatmapCommon) {
                const def = window.HeatmapCommon.defaultDisplay();
                if (!state.display.thresholds) state.display.thresholds = def.thresholds;
                if (!state.display.diag)       state.display.diag       = def.diag;
                if (!state.display.cell)       state.display.cell       = def.cell;
                if (!state.display.labels)     state.display.labels     = def.labels;
                if (!state.display.areas)      state.display.areas      = def.areas;
            }
            state.colorBar = state.colorBar || {
                show: false, offset: { dx: 0, dy: 0 }, scale: 1,
                orientation: 'vertical', thickness: 16, length: 120,
                rangeAuto: true, min: -1, max: 1,
                tickAuto: true, tickCount: 3, tickCustom: '',
                decimals: 2, labelFontSize: 11
            };
            state.display = state.display || (window.HeatmapCommon ? window.HeatmapCommon.defaultDisplay() : null);

            Object.keys(state).forEach(function (k) {
                if (app.state[k] === undefined) app.state[k] = state[k];
                else state[k] = app.state[k];
            });
            app.state.colorBar = state.colorBar;
            app.state.display = state.display;

            if (state.paletteMode && state.paletteMode !== 'preset') {
                const colors = state.paletteMode === 'custom2'
                    ? [state.custom2Low, state.custom2High]
                    : [state.custom3Low, state.custom3Mid, state.custom3High];
                const name = window.PlotCommon && typeof window.PlotCommon.registerCustomGradient === 'function'
                    ? window.PlotCommon.registerCustomGradient(colors) : '';
                if (name) { state.paletteName = name; app.state.paletteName = name; }
            }
            state.paletteMode = 'preset';

            if (window.HeatmapCommon) {
                window.HeatmapCommon.renderDisplayPanel('heatmapDisplayContainer', state.display);
                window.HeatmapCommon.bindDisplayPanel('heatmapDisplayContainer', state.display, function () {
                    renderHeatmap(app);
                });
            }
            if (window.ColorBarSettings) {
                window.ColorBarSettings.render('colorBarSettingsContainer', state.colorBar);
                window.ColorBarSettings.bind('colorBarSettingsContainer', state.colorBar, {
                    onChange: function () { renderHeatmap(app); }
                });
            }

            bindParamEvents(app);
            fillColumnSelect(app);

            if (app.$('globalSettingsPanel')) {
                PlotCommon.renderGlobalSettings('globalSettingsPanel');
                const cw = app.$('chartWidth');
                const ch = app.$('chartHeight');
                if (cw) cw.value = 700;
                if (ch) ch.value = 600;
            }

            setMatrixModeLock(app, !!state.inputIsMatrix);

            if (window.PlotBootstrap && PlotBootstrap.ensureD3) {
                PlotBootstrap.ensureD3().then(function () {
                    initPaletteDropdown(app);
                    HC.updateColorPreview(app, state);
                    renderHeatmap(app);
                });
            } else {
                initPaletteDropdown(app);
                HC.updateColorPreview(app, state);
                renderHeatmap(app);
            }
        },

        onDataImported: function (app, res) {
            const s = app.state;
            s.columnTypes = (res && res.columnTypes) || {};
            state.selectedCols = [];
            fillColumnSelect(app);

            if (window.HeatmapCommon &&
                window.HeatmapCommon.detectMatrixFormat(res.headers, res.data)) {
                setMatrixModeLock(app, true);
                app.showTip(T.detectedMatrix, 'success');
            } else {
                setMatrixModeLock(app, false);
            }

            if (state.display && (!state.display.orderText || !state.display.orderText.trim())) {
                if (state.selectedCols.length) {
                    state.display.orderText = state.selectedCols.join(',');
                    const wrap = app.$('heatmapDisplayContainer');
                    const inp = wrap && wrap.querySelector('.hd-order-text');
                    if (inp) inp.value = state.display.orderText;
                }
            }

            redraw(app);
        },

        onReset: function (app) {
            state.selectedCols = [];
            state.labels = [];
            state.rMatrix = null;
            state.pMatrix = null;
            state.inputIsMatrix = false;
            setMatrixModeLock(app, false);

            if (state.colorBar) {
                state.colorBar.offset = { dx: 0, dy: 0 };
                state.colorBar.scale = 1;
            }
            fillColumnSelect(app);
            renderHeatmap(app);
        },

        onStateRestored: function (app) {
            Object.keys(state).forEach(function (k) {
                if (app.state[k] !== undefined) state[k] = app.state[k];
            });

            if (state.display && window.HeatmapCommon) {
                const def = window.HeatmapCommon.defaultDisplay();
                if (!state.display.thresholds) state.display.thresholds = def.thresholds;
                if (!state.display.diag)       state.display.diag       = def.diag;
                if (!state.display.cell)       state.display.cell       = def.cell;
                if (!state.display.labels)     state.display.labels     = def.labels;
                if (!state.display.areas)      state.display.areas      = def.areas;
            }

            if (window.HeatmapCommon) {
                window.HeatmapCommon.renderDisplayPanel('heatmapDisplayContainer', state.display);
                window.HeatmapCommon.bindDisplayPanel('heatmapDisplayContainer', state.display, function () {
                    renderHeatmap(app);
                });
            }
            if (window.ColorBarSettings) {
                window.ColorBarSettings.render('colorBarSettingsContainer', state.colorBar);
                window.ColorBarSettings.bind('colorBarSettingsContainer', state.colorBar, {
                    onChange: function () { renderHeatmap(app); }
                });
            }

            setMatrixModeLock(app, !!state.inputIsMatrix);
            initPaletteDropdown(app);
            HC.updateColorPreview(app, state);

            renderHeatmap(app);
        },

        drawChart: function (app) {
            redraw(app);
        }
    });
})();