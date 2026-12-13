(function () {
    'use strict';

    const SC = window.StatCommon;
    const SF = window.StatFitting;
    const PC = window.PlotCommon;

    function isEn() {
        try { return window.PlotI18N.lang() === 'en'; }
        catch (e) { return false; }
    }
    function T(zh, en) { return isEn() ? en : zh; }

    const $ = id => document.getElementById(id);

    const state = {
        headers: [],
        data: [],
        columnTypes: {},
        numericCols: [],
        result: null
    };

    const EXAMPLE_DATA =
        'Concentration\tAbsorbance_1\tAbsorbance_2\n' +
        '0\t0.052\t0.048\n' +
        '10\t0.148\t0.151\n' +
        '20\t0.253\t0.249\n' +
        '30\t0.351\t0.355\n' +
        '40\t0.454\t0.448\n' +
        '50\t0.549\t0.552\n' +
        '60\t0.651\t0.647';

    function fmtNum(v, digits) {
        if (!Number.isFinite(v)) return String(v);
        return v.toFixed(digits === undefined ? 6 : digits);
    }
    function fmtCoef(v) {
        if (!Number.isFinite(v)) return String(v);
        const a = Math.abs(v);
        if (a !== 0 && (a < 1e-4 || a >= 1e6)) return v.toExponential(4);
        return String(Number(v.toFixed(6)));
    }
    function parseXValues(text) {
        return String(text || '').split(/[\s,;]+/)
            .map(function (c) { return Number(c); })
            .filter(function (n) { return Number.isFinite(n); });
    }

    function buildEquation(type, a, b) {
        const A = fmtCoef(a);
        const B = fmtCoef(b);
        const sign = function (v, s) { return v < 0 ? ' - ' + s : ' + ' + s; };
        if (type === 'linear') return 'y = ' + A + sign(b, fmtCoef(Math.abs(b)) + 'x');
        if (type === 'log') return 'y = ' + A + sign(b, fmtCoef(Math.abs(b)) + '·ln(x)');
        if (type === 'exp') return 'y = ' + A + '·e^(' + B + 'x)';
        if (type === 'power') return 'y = ' + A + '·x^' + B;
        return 'y = ' + A + ' + ' + B + 'x';
    }

    function linfit(xs, ys) {
        const r = SF.linearRegression(xs, ys);
        if (!r) throw new Error(T('X值全部相同，无法拟合', 'All X values are identical; cannot fit'));
        return { a: r.intercept, b: r.slope };
    }

    function doFit(type, xs, ys) {
        let a, b, pred;
        if (type === 'linear') {
            const r = linfit(xs, ys);
            a = r.a; b = r.b;
            pred = function (x) { return a + b * x; };
        } else if (type === 'log') {
            const r = linfit(xs.map(function (x) { return Math.log(x); }), ys);
            a = r.a; b = r.b;
            pred = function (x) { return a + b * Math.log(x); };
        } else if (type === 'exp') {
            const r = linfit(xs, ys.map(function (y) { return Math.log(y); }));
            a = Math.exp(r.a); b = r.b;
            pred = function (x) { return a * Math.exp(b * x); };
        } else if (type === 'power') {
            const r = linfit(xs.map(function (x) { return Math.log(x); }),
                ys.map(function (y) { return Math.log(y); }));
            a = Math.exp(r.a); b = r.b;
            pred = function (x) { return a * Math.pow(x, b); };
        } else {
            throw new Error(T('未选择的拟合类型', 'Unsupported fit type'));
        }
        const fitted = xs.map(pred);
        const ybar = SC.mean(ys);
        let ssr = 0, sst = 0;
        for (let i = 0; i < ys.length; i += 1) {
            ssr += Math.pow(ys[i] - fitted[i], 2);
            sst += Math.pow(ys[i] - ybar, 2);
        }
        const r2 = sst === 0 ? 1 : 1 - ssr / sst;
        return {
            a: a, b: b, pred: pred, fitted: fitted, r2: r2,
            type: type, equation: buildEquation(type, a, b)
        };
    }

    function numericColumns() {
        return state.headers.filter(function (h) {
            return state.columnTypes[h] === 'numeric';
        });
    }

    function fillColumnSelects() {
        const xSel = $('xColSel');
        const ySel = $('yColSel');
        const cols = state.numericCols;
        if (!cols.length) {
            const tip = T('— 请先导入数据 —', '— Please import data first —');
            xSel.innerHTML = '<option>' + PC.escapeHtml(tip) + '</option>';
            ySel.innerHTML = '<option>' + PC.escapeHtml(tip) + '</option>';
            xSel.disabled = true;
            ySel.disabled = true;
            return;
        }
        const opts = cols.map(function (h) {
            return '<option value="' + PC.escapeHtml(h) + '">' + PC.escapeHtml(h) + '</option>';
        }).join('');
        xSel.innerHTML = opts;
        ySel.innerHTML = opts;
        xSel.disabled = false;
        ySel.disabled = false;
        xSel.value = cols[0];
        ySel.value = cols.length > 1 ? cols[1] : cols[0];
    }

    function autoFillPredictX() {
        if (!state.numericCols.length) return;
        const col = $('xColSel').value;
        const xs = state.data.map(function (row) { return row[col]; })
            .map(function (v) { return Number(v); })
            .filter(function (v) { return Number.isFinite(v); });
        $('predictX').value = xs.map(function (v) { return String(v); }).join('\n');
    }

    function runFit(silent) {
        const tip = $('msgTip3');
        tip.className = 'tip-text';
        tip.textContent = '';
        if (!state.data.length) {
            if (!silent) setTip(T('❌ 请先导入数据', '❌ Please import data first'), 'error');
            return;
        }
        try {
            const xCol = $('xColSel').value;
            const yCol = $('yColSel').value;
            const type = $('fitTypeSel').value;
            if (!xCol || !yCol || xCol === yCol) throw new Error(T('X列与Y列需为不同的数值列', 'X and Y must be different numeric columns'));
            const pts = state.data.map(function (row) {
                return { x: Number(row[xCol]), y: Number(row[yCol]) };
            }).filter(function (p) { return Number.isFinite(p.x) && Number.isFinite(p.y); });
            const needPosX = type === 'log' || type === 'power';
            const needPosY = type === 'exp' || type === 'power';
            if (needPosX && pts.some(function (p) { return !(p.x > 0); })) {
                throw new Error(T('对数/幂函数要求X大于0', 'Logarithmic and power fits require X > 0'));
            }
            if (needPosY && pts.some(function (p) { return !(p.y > 0); })) {
                throw new Error(T('指数/幂函数要求Y大于0', 'Exponential and power fits require Y > 0'));
            }
            if (pts.length < 2) throw new Error(T('拟合至少需要2个有效数据点', 'Fitting requires at least 2 valid data points'));
            const xs = pts.map(function (p) { return p.x; });
            const ys = pts.map(function (p) { return p.y; });
            const fit = doFit(type, xs, ys);
            let predXs = parseXValues($('predictX').value);
            if (!predXs.length) predXs = xs.slice();
            if (needPosX && predXs.some(function (x) { return !(x > 0); })) {
                throw new Error(T('预测X值需大于0（对数/幂函数）', 'Prediction X values must be > 0 for log/power fits'));
            }
            state.result = {
                type: type,
                equation: fit.equation,
                r2: fit.r2,
                n: pts.length,
                fitRows: pts.map(function (p, i) {
                    return [fmtNum(p.x), fmtNum(p.y), fmtNum(fit.fitted[i]), fmtNum(p.y - fit.fitted[i])];
                }),
                predRows: predXs.map(function (x) {
                    const y = fit.pred(x);
                    return [fmtNum(x), Number.isFinite(y) ? fmtNum(y) : 'NaN'];
                })
            };
            renderResult();
            if (!silent) {
                setTip(T('✅ 拟合与预测完成（有效点 ' + pts.length + ' 个）',
                    '✅ Fit and prediction complete (' + pts.length + ' valid points)'), 'success');
            }
        } catch (e) {
            state.result = null;
            renderResult();
            setTip(T('❌ 拟合失败：' + e.message, '❌ Fit failed: ' + e.message), 'error');
        }
    }

    function setTip(msg, type) {
        const el = $('msgTip3');
        el.className = 'tip-text ' + (type || '');
        el.textContent = msg;
        if (type === 'success') {
            setTimeout(function () {
                if (el.textContent === msg) { el.textContent = ''; el.className = 'tip-text'; }
            }, 3500);
        }
    }

    function tableHtml(headers, rows) {
        const thead = '<tr>' + headers.map(function (h) {
            return '<th>' + PC.escapeHtml(h) + '</th>';
        }).join('') + '</tr>';
        const tbody = rows.map(function (r) {
            return '<tr>' + r.map(function (c) {
                return '<td>' + PC.escapeHtml(c) + '</td>';
            }).join('') + '</tr>';
        }).join('');
        return '<table><thead>' + thead + '</thead><tbody>' + tbody + '</tbody></table>';
    }

    function fitHeaders() {
        return [T('X值', 'X value'), T('Y(观测值)', 'Y (observed)'), T('Y(预测值)', 'Y (predicted)'), T('残差', 'Residual')];
    }

    function renderResult() {
        const r = state.result;
        const resWrap = $('resWrap');
        const emptyTip = $('emptyTip');
        const exportBtn = $('exportCsvBtn');
        const copyBtn = $('copyTableBtn');
        if (!r) {
            resWrap.style.display = 'none';
            emptyTip.style.display = '';
            exportBtn.disabled = true;
            copyBtn.disabled = true;
            $('fitTableWrap').innerHTML = '';
            $('predTableWrap').innerHTML = '';
            return;
        }
        emptyTip.style.display = 'none';
        resWrap.style.display = '';
        exportBtn.disabled = false;
        copyBtn.disabled = false;
        const typeLabel = {
            linear: T('线性', 'Linear'),
            log: T('对数', 'Logarithmic'),
            exp: T('指数', 'Exponential'),
            power: T('幂函数', 'Power')
        }[r.type] || r.type;
        $('eqLine').innerHTML = '<span class="s002-key">' + PC.escapeHtml(T('方程', 'Equation')) + '</span>：' +
            '<span class="s002-val">' + PC.escapeHtml(r.equation) + '</span>' +
            '<span class="s002-meta">' + PC.escapeHtml(T('拟合类型', 'Fit type')) + '：' + PC.escapeHtml(typeLabel) + '</span>';
        $('r2Line').innerHTML = '<span class="s002-key">' + PC.escapeHtml(T('决定系数(R²)', 'Coefficient of determination (R²)')) + '</span>：' +
            '<span class="s002-val">' + fmtNum(r.r2, 6) + '</span>' +
            '<span class="s002-meta">' + PC.escapeHtml(T('有效数据点', 'Valid data points')) + '：' + r.n + '</span>';
        $('fitTableWrap').innerHTML = '<div class="s002-sub">' + PC.escapeHtml(T('拟合数据表', 'Fit data table')) + '</div>' +
            '<div class="table-wrap">' + tableHtml(fitHeaders(), r.fitRows) + '</div>';
        $('predTableWrap').innerHTML = '<div class="s002-sub">' + PC.escapeHtml(T('预测结果表', 'Prediction table')) + '</div>' +
            '<div class="table-wrap">' + tableHtml([T('X值', 'X value'), T('Y(预测值)', 'Y (predicted)')], r.predRows) + '</div>';
    }

    function resultText() {
        const r = state.result;
        if (!r) return '';
        const lines = [];
        lines.push(T('标准曲线拟合结果', 'Standard curve fitting result'));
        lines.push(T('拟合类型', 'Fit type') + '：' + r.type);
        lines.push(T('方程', 'Equation') + '：' + r.equation);
        lines.push(T('决定系数(R²)', 'Coefficient of determination (R²)') + '：' + fmtNum(r.r2, 6));
        lines.push('');
        lines.push('[' + T('拟合数据表', 'Fit data table') + ']');
        lines.push(fitHeaders().join('\t'));
        r.fitRows.forEach(function (row) { lines.push(row.join('\t')); });
        lines.push('');
        lines.push('[' + T('预测结果表', 'Prediction table') + ']');
        lines.push([T('X值', 'X value'), T('Y(预测值)', 'Y (predicted)')].join('\t'));
        r.predRows.forEach(function (row) { lines.push(row.join('\t')); });
        return lines.join('\n');
    }

    function csvText() {
        const r = state.result;
        if (!r) return '';
        const esc = function (v) {
            const s = String(v);
            return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
        };
        const lines = [];
        lines.push(T('标准曲线拟合结果', 'Standard curve fitting result'));
        lines.push(T('拟合类型', 'Fit type') + ',' + r.type);
        lines.push(T('方程', 'Equation') + ',' + esc(r.equation));
        lines.push(T('决定系数(R²)', 'Coefficient of determination (R²)') + ',' + fmtNum(r.r2, 6));
        lines.push('');
        lines.push(T('拟合数据表', 'Fit data table'));
        lines.push(fitHeaders().map(esc).join(','));
        r.fitRows.forEach(function (row) { lines.push(row.map(esc).join(',')); });
        lines.push('');
        lines.push(T('预测结果表', 'Prediction table'));
        lines.push([T('X值', 'X value'), T('Y(预测值)', 'Y (predicted)')].map(esc).join(','));
        r.predRows.forEach(function (row) { lines.push(row.map(esc).join(',')); });
        return '\ufeff' + lines.join('\r\n');
    }

    function downloadBlob(blob, filename) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    }

    function onDataImported(res) {
        state.headers = res.headers;
        state.data = res.data;
        state.columnTypes = res.columnTypes || {};
        state.numericCols = numericColumns();
        state.result = null;
        renderResult();
        fillColumnSelects();
        if (state.numericCols.length < 2) {
            setTip(T('❌ 至少需要两列数值数据', '❌ At least two numeric columns are required'), 'error');
            return;
        }
        autoFillPredictX();
        runFit(true);
    }

    function resetAll() {
        state.headers = [];
        state.data = [];
        state.columnTypes = {};
        state.numericCols = [];
        state.result = null;
        fillColumnSelects();
        $('predictX').value = '';
        $('msgTip3').className = 'tip-text';
        $('msgTip3').textContent = '';
        renderResult();
    }

    function init() {
        PC.renderImportPanel('importPanel', {
            title: T('第一步：导入数据', 'Step 1: Import Data'),
            infoBox: T(
                '需包含表头，两列或多列数值数据，每行一条记录，可直接粘贴Excel内容。示例为浓度与两列吸光度，导入后在第二步选择X列与Y列即可拟合。',
                'Must include a header row and two or more numeric columns, one record per row; you can paste directly from Excel. The example contains concentration and two absorbance columns; choose the X and Y columns in step 2 to fit.'
            ),
            exampleData: EXAMPLE_DATA,
            defaultMode: 'file',
            onImport: onDataImported,
            onReset: resetAll
        });

        $('xColSel').addEventListener('change', function () { autoFillPredictX(); runFit(true); });
        $('yColSel').addEventListener('change', function () { runFit(true); });
        $('fitTypeSel').addEventListener('change', function () { runFit(true); });
        $('predictX').addEventListener('input', function () { runFit(true); });
        $('fitBtn').addEventListener('click', function () { runFit(false); });

        $('exportCsvBtn').addEventListener('click', function () {
            if (!state.result) return;
            downloadBlob(new Blob([csvText()], { type: 'text/csv;charset=utf-8' }), 'standard_curve_fitting.csv');
            $('toolbarTip').innerHTML = '<span class="success">' + PC.escapeHtml(T('✅ 表格导出成功', '✅ Table exported successfully')) + '</span>';
        });

        $('copyTableBtn').addEventListener('click', function () {
            const text = resultText();
            if (!text) return;
            function done() {
                $('toolbarTip').innerHTML = '<span class="success">' + PC.escapeHtml(T('✅ 结果已复制', '✅ Result copied')) + '</span>';
                setTimeout(function () { $('toolbarTip').textContent = ''; }, 2500);
            }
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(done).catch(function () {
                    $('toolbarTip').innerHTML = '<span class="error">' + PC.escapeHtml(T('❌ 复制失败，请手动选择文本', '❌ Copy failed. Please select the text manually')) + '</span>';
                });
            } else {
                $('toolbarTip').innerHTML = '<span class="error">' + PC.escapeHtml(T('❌ 复制失败，请手动选择文本', '❌ Copy failed. Please select the text manually')) + '</span>';
            }
        });

        fillColumnSelects();
        renderResult();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
