(function () {
    'use strict';

    const PC = window.PlotCommon;
    const BX = window.BoxCommon;
    const EN = PlotI18N.lang() === 'en';

    const T = {
        importInfo: EN
            ? 'Headers required. <strong>Category</strong> and <strong>Value</strong> are mandatory; <strong>Group</strong> is optional.'
            : '需包含表头。<strong>分类列</strong> 与 <strong>数值列</strong> 必填；<strong>分组列</strong> 可选。',
        noData: EN ? '❌ Import data first' : '❌ 请先导入数据',
        selectCols: EN ? '❌ Select Category and Value' : '❌ 请选择分类列与数值列',
        noValid: EN ? '❌ No valid data' : '❌ 未能生成有效数据',
        colorEmpty: EN ? 'Category colors will be shown here after selecting data columns' : '选择数据列后将在此处显示每个类别的颜色',
        noDataPlaceholder: EN ? '— Please import data first —' : '— 请先导入数据 —'
    };

    const EX =
        'Category\tGroup\tValue\n' +
        'A\tCtrl\t10.2\nA\tCtrl\t11.5\nA\tCtrl\t12.1\nA\tCtrl\t12.8\nA\tCtrl\t13.4\nA\tCtrl\t14.0\nA\tCtrl\t14.6\nA\tCtrl\t15.1\nA\tCtrl\t15.8\nA\tCtrl\t16.4\nA\tCtrl\t17.2\nA\tCtrl\t18.1\n' +
        'A\tTrt\t14.5\nA\tTrt\t16.0\nA\tTrt\t17.2\nA\tTrt\t18.4\nA\tTrt\t19.1\nA\tTrt\t19.8\nA\tTrt\t20.5\nA\tTrt\t21.3\nA\tTrt\t22.0\nA\tTrt\t23.2\nA\tTrt\t24.6\nA\tTrt\t26.1\n' +
        'B\tCtrl\t15.1\nB\tCtrl\t16.4\nB\tCtrl\t17.2\nB\tCtrl\t18.0\nB\tCtrl\t18.7\nB\tCtrl\t19.3\nB\tCtrl\t20.0\nB\tCtrl\t20.6\nB\tCtrl\t21.2\nB\tCtrl\t22.0\nB\tCtrl\t22.9\nB\tCtrl\t24.1\n' +
        'B\tTrt\t20.2\nB\tTrt\t21.6\nB\tTrt\t22.8\nB\tTrt\t23.9\nB\tTrt\t24.7\nB\tTrt\t25.4\nB\tTrt\t26.1\nB\tTrt\t26.9\nB\tTrt\t27.7\nB\tTrt\t28.8\nB\tTrt\t30.2\nB\tTrt\t32.0\n' +
        'C\tCtrl\t8.4\nC\tCtrl\t9.7\nC\tCtrl\t10.5\nC\tCtrl\t11.3\nC\tCtrl\t12.0\nC\tCtrl\t12.7\nC\tCtrl\t13.5\nC\tCtrl\t14.2\nC\tCtrl\t15.0\nC\tCtrl\t16.1\nC\tCtrl\t17.4\nC\tCtrl\t19.2\n' +
        'C\tTrt\t12.1\nC\tTrt\t13.6\nC\tTrt\t14.8\nC\tTrt\t15.9\nC\tTrt\t16.8\nC\tTrt\t17.6\nC\tTrt\t18.5\nC\tTrt\t19.3\nC\tTrt\t20.2\nC\tTrt\t21.5\nC\tTrt\t23.1\nC\tTrt\t25.4';

    const OUTER_GAP = 0.3;
    const INNER_GAP = 0.15;

    function defaultRaincloudSettings() {
        return {
            // 通用布局：三图合计占分类带的比例；纵向体现为宽、横向体现为高
            layoutSpan: 0.95,
            cloudWeight: 0.4,
            boxWeight: 0.2,
            rainWeight: 0.4,
            layoutGap: 0.04,

            cloudShow: true,
            cloudAlpha: 0.7,
            cloudFillMode: 'auto',
            cloudFillColor: '#cccccc',
            cloudStrokeWidth: 1,
            cloudStrokeColor: '#333333',
            cloudBandwidthMode: 'auto',
            cloudBandwidth: 0,
            cloudDensityPoints: 100,
            cloudDensityScale: 1,
            cloudTrim: false,
            cloudSide: 'left',

            rainShow: true,
            rainShape: 'circle',
            rainSize: 2.5,
            rainAlpha: 0.75,
            rainColorMode: 'sameAsCloud',
            rainColor: '#333333',

            boxShow: true,
            boxFillEnabled: true,
            boxFillAlpha: 0.85,
            boxFillColor: '#ffffff',
            boxStrokeWidth: 1,
            boxStrokeColor: '#333333',
            boxMedianWidth: 2,
            boxMedianColor: '#333333',
            boxWhiskerWidth: 1,
            boxCapWidth: 0.5
        };
    }

    const PANEL_T = EN ? {
        title: 'Raincloud Settings',
        cloud: 'Cloud (half violin)',
        rain: 'Rain (jittered points)',
        box: 'Box plot',
        layout: 'General Layout',
        span: 'Total size ratio',
        cloudW: 'Cloud weight',
        boxW: 'Box weight',
        rainW: 'Rain weight',
        gap: 'Spacing',
        show: 'Show',
        width: 'Width',
        alpha: 'Fill opacity',
        fillMode: 'Fill mode',
        auto: 'Auto (category color)',
        custom: 'Custom',
        fillColor: 'Fill color',
        strokeWidth: 'Stroke width',
        strokeColor: 'Stroke color',
        bwMode: 'Bandwidth',
        bwAuto: 'Auto',
        bwManual: 'Manual',
        bw: 'Bandwidth value',
        densityPoints: 'Density points',
        densityScale: 'Density scale',
        trim: 'Trim to data range',
        side: 'Cloud side',
        left: 'Left (vertical) / Top (horizontal)',
        right: 'Right (vertical) / Bottom (horizontal)',
        pointShape: 'Point shape',
        pointSize: 'Point size',
        jitter: 'Jitter',
        pointAlpha: 'Point opacity',
        pointColorMode: 'Point color',
        sameAsCloud: 'Same as cloud',
        pointColor: 'Point color',
        boxWidth: 'Box width',
        fill: 'Filled',
        medianWidth: 'Median line width',
        medianColor: 'Median color',
        whiskerWidth: 'Whisker width',
        capWidth: 'Cap width',
        tip: 'Switch layout direction in the axis panel above (Vertical / Horizontal).',
        layoutTip: 'Total size is the share of a category band used by all visible layers (width in vertical, height in horizontal). Weights split that space; hidden layers take no space and the rest stay centered.'
    } : {
        title: '云雨图设置',
        cloud: '云（半小提琴）',
        rain: '雨（抖动散点）',
        box: '箱线图',
        layout: '通用布局',
        span: '总尺寸占比',
        cloudW: '云占比权重',
        boxW: '箱线占比权重',
        rainW: '雨占比权重',
        gap: '元素间距',
        show: '显示',
        width: '宽度',
        alpha: '填充透明度',
        fillMode: '填充模式',
        auto: '自动（分类色）',
        custom: '自定义',
        fillColor: '填充颜色',
        strokeWidth: '描边宽度',
        strokeColor: '描边颜色',
        bwMode: '带宽',
        bwAuto: '自动',
        bwManual: '手动',
        bw: '带宽数值',
        densityPoints: '密度采样点数',
        densityScale: '密度缩放',
        trim: '裁剪到数据范围',
        side: '云所在侧',
        left: '左（纵向）/ 上（横向）',
        right: '右（纵向）/ 下（横向）',
        pointShape: '点形状',
        pointSize: '点大小',
        jitter: '抖动幅度',
        pointAlpha: '点透明度',
        pointColorMode: '点颜色',
        sameAsCloud: '同云颜色',
        pointColor: '点颜色',
        boxWidth: '箱体宽度',
        fill: '填充',
        medianWidth: '中位线宽',
        medianColor: '中位线颜色',
        whiskerWidth: '须线宽',
        capWidth: '须端横帽宽',
        tip: '在上方坐标轴面板中切换"纵向 / 横向"以改变布局方向。',
        layoutTip: '总尺寸是可见图层合计占一个分类带的比例（纵向为宽、横向为高）；权重决定各自分到的空间。隐藏某个图层后它不再占空间，其余图层自动居中。'
    };

    function shapeOptionsHtml(selected) {
        const fallback = [
            { id: 'circle', zh: '实心圆形', en: 'Circle' },
            { id: 'square', zh: '实心方形', en: 'Square' },
            { id: 'diamond', zh: '实心菱形', en: 'Diamond' },
            { id: 'triangle', zh: '实心三角', en: 'Triangle' },
            { id: 'circle-hollow', zh: '空心圆形', en: 'Hollow circle' },
            { id: 'square-hollow', zh: '空心方形', en: 'Hollow square' },
            { id: 'diamond-hollow', zh: '空心菱形', en: 'Hollow diamond' },
            { id: 'triangle-hollow', zh: '空心三角', en: 'Hollow triangle' }
        ];
        const shapes = (window.PlotShapes && PlotShapes.SHAPES) || fallback;
        return shapes.map(function (s) {
            const label = EN ? (s.en || s.zh) : (s.zh || s.en);
            return '<option value="' + s.id + '"' + (s.id === selected ? ' selected' : '') + '>' + label + '</option>';
        }).join('');
    }

    function renderRaincloudPanel(container, opts) {
        if (!container) return;
        opts = opts || {};
        const st = Object.assign(defaultRaincloudSettings(), opts.state || {});
        const t = PANEL_T;
        container.className = 'param-panel';
        container._settings = st;

        container.innerHTML =
            '<div class="param-panel-title">' + t.title + '</div>' +

            '<div class="param-subsection">' + t.layout + '</div>' +
            '<div class="param-grid cols-4">' +
                '<div class="param-item"><label>' + t.span + '</label><input type="number" class="rc-layout-span" value="' + st.layoutSpan + '" min="0.3" max="1" step="0.05"></div>' +
                '<div class="param-item"><label>' + t.cloudW + '</label><input type="number" class="rc-cloud-weight" value="' + st.cloudWeight + '" min="0.05" max="1" step="0.05"></div>' +
                '<div class="param-item"><label>' + t.boxW + '</label><input type="number" class="rc-box-weight" value="' + st.boxWeight + '" min="0.05" max="1" step="0.05"></div>' +
                '<div class="param-item"><label>' + t.rainW + '</label><input type="number" class="rc-rain-weight" value="' + st.rainWeight + '" min="0.05" max="1" step="0.05"></div>' +
                '<div class="param-item"><label>' + t.gap + '</label><input type="number" class="rc-layout-gap" value="' + st.layoutGap + '" min="0" max="0.2" step="0.01"></div>' +
            '</div>' +
            '<div class="info-box">' + t.layoutTip + '</div>' +

            '<div class="param-subsection">' + t.cloud + '</div>' +
            '<div class="param-grid cols-4">' +
                '<div class="param-item"><label class="mini-check"><input type="checkbox" class="rc-cloud-show" ' + (st.cloudShow ? 'checked' : '') + '>' + t.show + '</label></div>' +
                '<div class="param-item"><label>' + t.densityPoints + '</label><input type="number" class="rc-cloud-density" value="' + st.cloudDensityPoints + '" min="20" max="500" step="10"></div>' +
                '<div class="param-item"><label>' + t.densityScale + '</label><input type="number" class="rc-cloud-density-scale" value="' + st.cloudDensityScale + '" min="0.2" max="2" step="0.1"></div>' +
                '<div class="param-item"><label>' + t.alpha + '</label><input type="number" class="rc-cloud-alpha" value="' + st.cloudAlpha + '" min="0" max="1" step="0.05"></div>' +
                '<div class="param-item"><label>' + t.fillMode + '</label><select class="rc-cloud-fill-mode">' +
                    '<option value="auto"' + (st.cloudFillMode === 'auto' ? ' selected' : '') + '>' + t.auto + '</option>' +
                    '<option value="custom"' + (st.cloudFillMode === 'custom' ? ' selected' : '') + '>' + t.custom + '</option>' +
                '</select></div>' +
                '<div class="param-item rc-cloud-fill-color-item" style="' + (st.cloudFillMode === 'custom' ? '' : 'display:none;') + '"><label>' + t.fillColor + '</label><input type="color" class="rc-cloud-fill-color" value="' + st.cloudFillColor + '"></div>' +
                '<div class="param-item"><label>' + t.strokeWidth + '</label><input type="number" class="rc-cloud-stroke-w" value="' + st.cloudStrokeWidth + '" min="0" max="4" step="0.5"></div>' +
                '<div class="param-item"><label>' + t.strokeColor + '</label><input type="color" class="rc-cloud-stroke-c" value="' + st.cloudStrokeColor + '"></div>' +
                '<div class="param-item"><label>' + t.bwMode + '</label><select class="rc-cloud-bw-mode">' +
                    '<option value="auto"' + (st.cloudBandwidthMode === 'auto' ? ' selected' : '') + '>' + t.bwAuto + '</option>' +
                    '<option value="manual"' + (st.cloudBandwidthMode === 'manual' ? ' selected' : '') + '>' + t.bwManual + '</option>' +
                '</select></div>' +
                '<div class="param-item rc-cloud-bw-item" style="' + (st.cloudBandwidthMode === 'manual' ? '' : 'display:none;') + '"><label>' + t.bw + '</label><input type="number" class="rc-cloud-bw" value="' + st.cloudBandwidth + '" min="0.01" max="100" step="0.1"></div>' +
                '<div class="param-item"><label class="mini-check"><input type="checkbox" class="rc-cloud-trim" ' + (st.cloudTrim ? 'checked' : '') + '>' + t.trim + '</label></div>' +
                '<div class="param-item"><label>' + t.side + '</label><select class="rc-cloud-side">' +
                    '<option value="left"' + (st.cloudSide === 'left' ? ' selected' : '') + '>' + t.left + '</option>' +
                    '<option value="right"' + (st.cloudSide === 'right' ? ' selected' : '') + '>' + t.right + '</option>' +
                '</select></div>' +
            '</div>' +

            '<div class="param-subsection">' + t.rain + '</div>' +
            '<div class="param-grid cols-4">' +
                '<div class="param-item"><label class="mini-check"><input type="checkbox" class="rc-rain-show" ' + (st.rainShow ? 'checked' : '') + '>' + t.show + '</label></div>' +
                '<div class="param-item"><label>' + t.pointShape + '</label><select class="rc-rain-shape">' + shapeOptionsHtml(st.rainShape) + '</select></div>' +
                '<div class="param-item"><label>' + t.pointSize + '</label><input type="number" class="rc-rain-size" value="' + st.rainSize + '" min="0.5" max="10" step="0.5"></div>' +
                '<div class="param-item"><label>' + t.pointAlpha + '</label><input type="number" class="rc-rain-alpha" value="' + st.rainAlpha + '" min="0" max="1" step="0.05"></div>' +
                '<div class="param-item"><label>' + t.pointColorMode + '</label><select class="rc-rain-color-mode">' +
                    '<option value="sameAsCloud"' + (st.rainColorMode === 'sameAsCloud' ? ' selected' : '') + '>' + t.sameAsCloud + '</option>' +
                    '<option value="custom"' + (st.rainColorMode === 'custom' ? ' selected' : '') + '>' + t.custom + '</option>' +
                '</select></div>' +
                '<div class="param-item rc-rain-color-item" style="' + (st.rainColorMode === 'custom' ? '' : 'display:none;') + '"><label>' + t.pointColor + '</label><input type="color" class="rc-rain-color" value="' + st.rainColor + '"></div>' +
            '</div>' +

            '<div class="param-subsection">' + t.box + '</div>' +
            '<div class="param-grid cols-4">' +
                '<div class="param-item"><label class="mini-check"><input type="checkbox" class="rc-box-show" ' + (st.boxShow ? 'checked' : '') + '>' + t.show + '</label></div>' +
                '<div class="param-item"><label class="mini-check"><input type="checkbox" class="rc-box-fill" ' + (st.boxFillEnabled ? 'checked' : '') + '>' + t.fill + '</label></div>' +
                '<div class="param-item rc-box-fill-alpha-item" style="' + (st.boxFillEnabled ? '' : 'display:none;') + '"><label>' + t.alpha + '</label><input type="number" class="rc-box-fill-alpha" value="' + st.boxFillAlpha + '" min="0" max="1" step="0.05"></div>' +
                '<div class="param-item"><label>' + t.strokeWidth + '</label><input type="number" class="rc-box-stroke-w" value="' + st.boxStrokeWidth + '" min="0" max="4" step="0.5"></div>' +
                '<div class="param-item"><label>' + t.strokeColor + '</label><input type="color" class="rc-box-stroke-c" value="' + st.boxStrokeColor + '"></div>' +
                '<div class="param-item"><label>' + t.medianWidth + '</label><input type="number" class="rc-box-median-w" value="' + st.boxMedianWidth + '" min="0" max="6" step="0.5"></div>' +
                '<div class="param-item"><label>' + t.medianColor + '</label><input type="color" class="rc-box-median-c" value="' + st.boxMedianColor + '"></div>' +
                '<div class="param-item"><label>' + t.whiskerWidth + '</label><input type="number" class="rc-box-whisker-w" value="' + st.boxWhiskerWidth + '" min="0" max="4" step="0.5"></div>' +
                '<div class="param-item"><label>' + t.capWidth + '</label><input type="number" class="rc-box-cap-w" value="' + st.boxCapWidth + '" min="0" max="1" step="0.1"></div>' +
            '</div>' +

            '<div class="info-box" style="margin-top:8px;">' + t.tip + '</div>';

        const q = function (sel) { return container.querySelector(sel); };
        const bindToggle = function (sel, targetSel) {
            const el = q(sel);
            if (el) el.addEventListener('change', function () {
                const target = q(targetSel);
                if (target) target.style.display = el.value === 'custom' || el.checked ? '' : 'none';
            });
        };
        bindToggle('.rc-cloud-fill-mode', '.rc-cloud-fill-color-item');
        bindToggle('.rc-cloud-bw-mode', '.rc-cloud-bw-item');
        bindToggle('.rc-rain-color-mode', '.rc-rain-color-item');
        bindToggle('.rc-box-fill', '.rc-box-fill-alpha-item');
        // 动态渲染的控件不会走公共 bindRedrawEvents，需自行绑定：任何改动都回写状态并重绘
        container.querySelectorAll('input,select').forEach(function (el) {
            el.addEventListener('change', function () { if (opts.onChange) opts.onChange(); });
        });
    }

    function readRaincloudSettings(container) {
        const st = Object.assign(defaultRaincloudSettings(), (container && container._settings) || {});
        if (!container) return st;
        const q = function (sel) { return container.querySelector(sel); };
        const val = function (sel, key, parse) {
            const el = q(sel);
            if (!el) return;
            st[key] = parse ? parseFloat(el.value) : el.value;
        };
        const chk = function (sel, key) {
            const el = q(sel);
            if (el) st[key] = el.checked;
        };
        val('.rc-layout-span', 'layoutSpan', true);
        val('.rc-cloud-weight', 'cloudWeight', true);
        val('.rc-box-weight', 'boxWeight', true);
        val('.rc-rain-weight', 'rainWeight', true);
        val('.rc-layout-gap', 'layoutGap', true);

        chk('.rc-cloud-show', 'cloudShow');
        val('.rc-cloud-alpha', 'cloudAlpha', true);
        val('.rc-cloud-fill-mode', 'cloudFillMode');
        val('.rc-cloud-fill-color', 'cloudFillColor');
        val('.rc-cloud-stroke-w', 'cloudStrokeWidth', true);
        val('.rc-cloud-stroke-c', 'cloudStrokeColor');
        val('.rc-cloud-bw-mode', 'cloudBandwidthMode');
        val('.rc-cloud-bw', 'cloudBandwidth', true);
        val('.rc-cloud-density', 'cloudDensityPoints', true);
        val('.rc-cloud-density-scale', 'cloudDensityScale', true);
        chk('.rc-cloud-trim', 'cloudTrim');
        val('.rc-cloud-side', 'cloudSide');

        chk('.rc-rain-show', 'rainShow');
        val('.rc-rain-shape', 'rainShape');
        val('.rc-rain-size', 'rainSize', true);
        val('.rc-rain-alpha', 'rainAlpha', true);
        val('.rc-rain-color-mode', 'rainColorMode');
        val('.rc-rain-color', 'rainColor');

        chk('.rc-box-show', 'boxShow');
        chk('.rc-box-fill', 'boxFillEnabled');
        val('.rc-box-fill-alpha', 'boxFillAlpha', true);
        val('.rc-box-stroke-w', 'boxStrokeWidth', true);
        val('.rc-box-stroke-c', 'boxStrokeColor');
        val('.rc-box-median-w', 'boxMedianWidth', true);
        val('.rc-box-median-c', 'boxMedianColor');
        val('.rc-box-whisker-w', 'boxWhiskerWidth', true);
        val('.rc-box-cap-w', 'boxCapWidth', true);
        return st;
    }

    function readParams(app) {
        const p = Object.assign({},
            PC.readCanvasParams(app, 760, 600),
            PC.readTitleLegendParams(app)
        );
        p.direction = app.state.barDirection || 'horizontal';
        p.rc = readRaincloudSettings(app.$('raincloudPanelContainer'));
        return p;
    }

    function fillRoleSelects(app) {
        const s = app.state;
        const xSel = app.$('xColSel');
        const gSel = app.$('groupColSel');
        const ySel = app.$('yColSel');
        if (!xSel || !gSel || !ySel) return;

        const buildOpts = function (cur, allowEmpty) {
            let html = allowEmpty ? '<option value="">' + (EN ? 'None' : '无') + '</option>' : '';
            s.headers.forEach(function (h) {
                html += '<option value="' + h + '"' + (cur === h ? ' selected' : '') + '>' + h + '</option>';
            });
            return html;
        };

        if (!s.headers.length) {
            xSel.innerHTML = '<option value="">' + T.noDataPlaceholder + '</option>';
            ySel.innerHTML = '<option value="">' + T.noDataPlaceholder + '</option>';
            gSel.innerHTML = '<option value="">' + (EN ? 'None' : '无') + '</option>';
            xSel.disabled = ySel.disabled = gSel.disabled = true;
            return;
        }
        xSel.disabled = ySel.disabled = gSel.disabled = false;
        xSel.innerHTML = buildOpts(s.roles.x, false);
        ySel.innerHTML = buildOpts(s.roles.y, false);
        gSel.innerHTML = buildOpts(s.roles.group, true);
    }

    function seededRand(seed) {
        const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
        return x - Math.floor(x);
    }

    function hexToRgba(hex, alpha) {
        const c = PC.hexToRgb(hex);
        return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + alpha + ')';
    }

    function drawRainPoint(parent, x, y, settings, fill) {
        const shapeId = settings.rainShape || 'circle';
        const hollow = (window.PlotShapes && PlotShapes.isHollow)
            ? PlotShapes.isHollow(shapeId)
            : /-hollow$/.test(shapeId);
        if (!window.PlotShapes || !PlotShapes.buildSymbolPath || !PlotShapes.applyShapeStyle) {
            return parent.append('circle')
                .attr('cx', x).attr('cy', y)
                .attr('r', settings.rainSize)
                .attr('fill', fill)
                .attr('stroke', 'none');
        }
        const el = parent.append('path')
            .attr('d', PlotShapes.buildSymbolPath(shapeId, settings.rainSize * 2))
            .attr('transform', 'translate(' + x + ',' + y + ')');
        PlotShapes.applyShapeStyle(el, shapeId, fill, {
            strokeWidth: hollow ? Math.max(1, settings.rainSize * 0.8) : 0,
            hollowFill: 'none'
        });
        return el;
    }

    function prepareCells(app) {
        const s = app.state;
        if (!s.roles.x || !s.roles.y) return { cells: [], hasGroup: false, catOrder: [], grpOrder: [] };
        const xCol = s.roles.x, yCol = s.roles.y, gCol = s.roles.group || '';
        const hasGroup = !!gCol;
        const map = new Map();
        const catOrder = [], grpOrder = [];
        const seenX = new Set(), seenG = new Set();

        s.data.forEach(function (row) {
            const x = String(row[xCol] == null ? '' : row[xCol]);
            if (!x) return;
            const g = hasGroup ? String(row[gCol] == null ? '' : row[gCol]) : '';
            if (!seenX.has(x)) { seenX.add(x); catOrder.push(x); }
            if (hasGroup && !seenG.has(g)) { seenG.add(g); grpOrder.push(g); }
            const key = x + '\u0001' + g;
            if (!map.has(key)) map.set(key, { x: x, g: g, values: [] });
            const v = parseFloat(row[yCol]);
            if (isFinite(v)) map.get(key).values.push(v);
        });

        const applyOrder = function (src, custom) {
            if (!custom) return src;
            const wanted = String(custom).split(/[,，\s]+/).filter(Boolean);
            const set = new Set(src), out = [], used = new Set();
            wanted.forEach(function (w) { if (set.has(w) && !used.has(w)) { out.push(w); used.add(w); } });
            src.forEach(function (v) { if (!used.has(v)) out.push(v); });
            return out;
        };
        const cOrderEl = app.$('catOrder');
        const gOrderEl = app.$('groupOrder');
        const orderedCats = applyOrder(catOrder, cOrderEl ? cOrderEl.value.trim() : '');
        const orderedGrps = hasGroup ? applyOrder(grpOrder, gOrderEl ? gOrderEl.value.trim() : '') : [];

        const cells = [];
        orderedCats.forEach(function (c) {
            (hasGroup ? orderedGrps : ['']).forEach(function (g) {
                const cell = map.get(c + '\u0001' + g);
                if (cell && cell.values.length) cells.push(cell);
            });
        });
        return { cells: cells, hasGroup: hasGroup, catOrder: orderedCats, grpOrder: orderedGrps };
    }

    // 本地版 KDE：与公共版算法一致，额外支持密度采样点数（不改动公共组件）
    function computeKDELocal(values, opts) {
        opts = opts || {};
        if (!values || values.length < 2) return null;
        const sorted = values.slice().sort(function (a, b) { return a - b; });
        const n = sorted.length;

        let sum = 0;
        for (let i = 0; i < n; i++) sum += sorted[i];
        const mean = sum / n;
        let ss = 0;
        for (let i = 0; i < n; i++) { const d = sorted[i] - mean; ss += d * d; }
        const sd = n > 1 ? Math.sqrt(ss / (n - 1)) : 0;

        const S = window.StatCommon;
        const q1 = S ? S.quantile(sorted, 0.25) : sorted[Math.floor(n * 0.25)];
        const q3 = S ? S.quantile(sorted, 0.75) : sorted[Math.floor(n * 0.75)];
        const iqr = q3 - q1;

        let bw;
        if (opts.bandwidthMode === 'manual' && opts.bandwidth > 0) {
            bw = opts.bandwidth;
        } else {
            const sigma = Math.min(sd, iqr / 1.34);
            bw = 0.9 * sigma * Math.pow(n, -0.2);
        }
        if (!isFinite(bw) || bw <= 0) bw = (sorted[n - 1] - sorted[0]) / 10 || 1;

        const lo = sorted[0], hi = sorted[n - 1];
        const pad = (hi - lo) * 0.1 || bw;
        const evalLo = opts.trim ? lo : lo - pad;
        const evalHi = opts.trim ? hi : hi + pad;

        const M = Math.max(20, Math.min(500, Math.round(opts.sampleCount || 100)));
        const step = (evalHi - evalLo) / (M - 1) || 1;
        const xs = [], ys = [];
        for (let i = 0; i < M; i++) {
            const x = evalLo + i * step;
            let d = 0;
            for (let j = 0; j < n; j++) {
                const u = (x - sorted[j]) / bw;
                d += Math.exp(-0.5 * u * u);
            }
            d = d / (n * bw * Math.sqrt(2 * Math.PI));
            xs.push(x); ys.push(d);
        }
        return { xs: xs, ys: ys, bandwidth: bw, lo: lo, hi: hi };
    }

    // 按可见图层与权重分配一个分类带内的空间，整体居中；隐藏图层不占空间
    function computeLayout(bandSize, rc) {
        const weights = { cloud: rc.cloudWeight, box: rc.boxWeight, rain: rc.rainWeight };
        const order = rc.cloudSide === 'right' ? ['rain', 'box', 'cloud'] : ['cloud', 'box', 'rain'];
        const visible = order.filter(function (k) {
            return (k === 'cloud' && rc.cloudShow) || (k === 'box' && rc.boxShow) || (k === 'rain' && rc.rainShow);
        });
        if (!visible.length) return { order: [], segs: {}, gap: 0, total: 0 };
        const sumW = visible.reduce(function (a, k) { return a + Math.max(0.01, weights[k] || 0.01); }, 0);
        const gap = bandSize * Math.max(0, rc.layoutGap || 0);
        const total = bandSize * Math.max(0.1, Math.min(1, rc.layoutSpan || 0.95));
        const usable = Math.max(10, total - gap * (visible.length - 1));
        const segs = {};
        visible.forEach(function (k) {
            segs[k] = usable * Math.max(0.01, weights[k] || 0.01) / sumW;
        });
        const used = visible.reduce(function (a, k) { return a + segs[k]; }, 0) + gap * (visible.length - 1);
        return { order: visible, segs: segs, gap: gap, total: used };
    }

    function prepareStats(prepared, rc) {
        prepared.cells.forEach(function (c) {
            c._stats = BX.computeBoxStats(c.values);
            c._kde = computeKDELocal(c.values, {
                bandwidthMode: rc.cloudBandwidthMode,
                bandwidth: rc.cloudBandwidth,
                trim: rc.cloudTrim,
                sampleCount: rc.cloudDensityPoints
            });
        });
    }

    function computeValueRange(prepared, axisCfg, isLog) {
        let lo = Infinity, hi = -Infinity;
        prepared.cells.forEach(function (c) {
            c.values.forEach(function (v) { if (v < lo) lo = v; if (v > hi) hi = v; });
            if (c._kde) {
                if (c._kde.lo < lo) lo = c._kde.lo;
                if (c._kde.hi > hi) hi = c._kde.hi;
            }
        });
        if (!isFinite(lo)) lo = 0;
        if (!isFinite(hi)) hi = 1;
        if (isLog && lo <= 0) {
            const pos = prepared.cells.map(function (c) { return c._stats ? c._stats.median : NaN; })
                .filter(function (v) { return v > 0; });
            lo = pos.length ? Math.min.apply(null, pos) * 0.5 : 1;
        }
        const domain = PlotAxis.resolveDomain(axisCfg, [Math.min(0, lo), hi]);
        return domain;
    }

    function drawChart(app) {
        const s = app.state;
        app.toolbarTip.textContent = '';
        if (!s.data.length) { app.showTip('msgTip3', T.noData, 'error'); return; }
        if (!s.roles.x || !s.roles.y) { app.showTip('msgTip3', T.selectCols, 'error'); return; }

        const p = readParams(app);
        const axisCfg = s.axis;
        axisCfg.x.fontFamily = p.fontFamily;
        axisCfg.y.fontFamily = p.fontFamily;

        const prepared = prepareCells(app);
        if (!prepared.cells.length) { app.showTip('msgTip3', T.noValid, 'error'); return; }
        prepareStats(prepared, p.rc);

        if (p.direction === 'horizontal') drawHorizontal(app, p, axisCfg, prepared);
        else drawVertical(app, p, axisCfg, prepared);

        app.exportSvgBtn.disabled = false;
        app.exportPngBtn.disabled = false;
        app.showTip('msgTip3', PlotI18N.t('drawDone'), 'success');
    }

    function makeColorOf(app, prepared) {
        const colorKeys = prepared.hasGroup ? prepared.grpOrder : prepared.catOrder;
        const baseColors = app.resolvePaletteColors(colorKeys.length);
        return function (k) {
            if (!k) return '#cccccc';
            const i = colorKeys.indexOf(k);
            return app.state.customColors[k] || baseColors[i] || '#cccccc';
        };
    }

    function drawCloudV(parent, baseX, halfW, kde, yScale, settings, color, sign) {
        if (!kde || !kde.xs.length || halfW <= 0) return;
        const maxY = Math.max.apply(null, kde.ys);
        if (!(maxY > 0)) return;
        let d = 'M ' + baseX + ' ' + yScale(kde.xs[0]);
        for (let i = 0; i < kde.xs.length; i++) {
            d += ' L ' + (baseX + sign * (kde.ys[i] / maxY * halfW)) + ' ' + yScale(kde.xs[i]);
        }
        d += ' Z';
        const fill = settings.cloudFillMode === 'custom'
            ? hexToRgba(settings.cloudFillColor, settings.cloudAlpha)
            : hexToRgba(color, settings.cloudAlpha);
        parent.append('path')
            .attr('d', d)
            .attr('fill', fill)
            .attr('stroke', settings.cloudStrokeColor)
            .attr('stroke-width', settings.cloudStrokeWidth)
            .attr('stroke-linejoin', 'round');
    }

    function drawCloudH(parent, baseY, halfH, kde, xScale, settings, color, sign) {
        if (!kde || !kde.xs.length || halfH <= 0) return;
        const maxY = Math.max.apply(null, kde.ys);
        if (!(maxY > 0)) return;
        let d = 'M ' + xScale(kde.xs[0]) + ' ' + baseY;
        for (let i = 0; i < kde.xs.length; i++) {
            d += ' L ' + xScale(kde.xs[i]) + ' ' + (baseY + sign * (kde.ys[i] / maxY * halfH));
        }
        d += ' Z';
        const fill = settings.cloudFillMode === 'custom'
            ? hexToRgba(settings.cloudFillColor, settings.cloudAlpha)
            : hexToRgba(color, settings.cloudAlpha);
        parent.append('path')
            .attr('d', d)
            .attr('fill', fill)
            .attr('stroke', settings.cloudStrokeColor)
            .attr('stroke-width', settings.cloudStrokeWidth)
            .attr('stroke-linejoin', 'round');
    }

    function boxSettingsFrom(rc) {
        return {
            boxFillEnabled: rc.boxFillEnabled,
            boxFillAlpha: rc.boxFillAlpha,
            boxFillColor: rc.boxFillColor,
            boxStrokeWidth: rc.boxStrokeWidth,
            boxStrokeColor: rc.boxStrokeColor,
            medianStyle: 'line',
            medianWidth: rc.boxMedianWidth,
            medianColor: rc.boxMedianColor,
            whiskerWidth: rc.boxWhiskerWidth,
            whiskerColor: rc.boxStrokeColor,
            capWidth: rc.boxCapWidth,
            pointShow: 'none',
            outlierShow: false
        };
    }

    function drawVertical(app, p, axisCfg, prepared) {
        const s = app.state;
        const rc = p.rc;
        const cells = prepared.cells;
        const catOrder = prepared.catOrder;
        const grpOrder = prepared.grpOrder;
        const hasGroup = prepared.hasGroup;

        const isLogY = axisCfg.y.scaleType === 'log';
        const logBaseY = axisCfg.y.logBase > 0 ? axisCfg.y.logBase : 10;
        const yDomain = computeValueRange(prepared, axisCfg.y, isLogY);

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
        const plotX = areaX + leftPad;
        const plotY = areaY + topPad;
        const plotW = Math.max(20, areaW - leftPad - rightPad);
        const plotH = Math.max(20, areaH - topPad - bottomPad);

        const yScaleRaw = isLogY
            ? d3.scaleLog().base(logBaseY).domain(yDomain).range([plotY + plotH, plotY])
            : d3.scaleLinear().domain(yDomain).range([plotY + plotH, plotY]).nice();
        const yScale = isLogY ? yScaleRaw : PlotAxis.applyBreak(yScaleRaw, axisCfg.y);
        const yBreakPos = isLogY ? NaN : PlotAxis.getBreakPosition(yScale, axisCfg.y);

        const xOuter = d3.scaleBand().domain(catOrder).range([plotX, plotX + plotW])
            .paddingOuter(OUTER_GAP).paddingInner(OUTER_GAP);
        const xInner = hasGroup
            ? d3.scaleBand().domain(grpOrder).range([0, xOuter.bandwidth()]).paddingInner(INNER_GAP)
            : null;

        const colorOf = makeColorOf(app, prepared);
        const canvas = PlotCanvas.create(app.chartPreview, {
            width: p.width, height: p.height,
            fontFamily: p.fontFamily, border: p.showCanvasBorder
        });
        const svg = canvas.root;
        s.currentSvg = canvas.node;

        if (axisCfg.y.gridShow) {
            const gridY = svg.append('g').attr('class', 'grid grid-y');
            (yScale.ticks ? yScale.ticks() : yScale.domain()).forEach(function (t) {
                if (!isLogY && axisCfg.y.breakEnable && t > axisCfg.y.breakFrom && t < axisCfg.y.breakTo) return;
                const y = Math.round(yScale(t)) + 0.5;
                if (!isFinite(y)) return;
                gridY.append('line').attr('x1', plotX).attr('x2', plotX + plotW)
                    .attr('y1', y).attr('y2', y)
                    .attr('stroke', axisCfg.y.gridColor)
                    .attr('stroke-dasharray', axisCfg.y.gridDash).attr('stroke-width', 1);
            });
        }

        const cloudG = svg.append('g').attr('class', 'raincloud-clouds');
        const rainG = svg.append('g').attr('class', 'raincloud-points');
        const boxG = svg.append('g').attr('class', 'raincloud-boxes');
        const bx = boxSettingsFrom(rc);
        const bandFull = hasGroup ? xInner.bandwidth() : xOuter.bandwidth();
        const layout = computeLayout(bandFull, rc);

        cells.forEach(function (cell, cellIdx) {
            const xPos = xOuter(cell.x);
            const fullBandW = bandFull;
            const originX = hasGroup ? xPos + xInner(cell.g) : xPos;
            const cx = originX + fullBandW / 2;
            const color = colorOf(hasGroup ? cell.g : cell.x);

            // 通用布局：可见图层按权重分空间、整体居中；隐藏图层不占位
            const slots = {};
            let cursor = cx - layout.total / 2;
            layout.order.forEach(function (k) {
                slots[k] = { start: cursor, size: layout.segs[k], center: cursor + layout.segs[k] / 2 };
                cursor += layout.segs[k] + layout.gap;
            });
            const cloudOnLeft = rc.cloudSide !== 'right';
            const cloudSlot = slots.cloud, boxSlot = slots.box, rainSlot = slots.rain;
            const cloudHalfW = cloudSlot ? cloudSlot.size * rc.cloudDensityScale : 0;
            const cloudBase = cloudSlot ? (cloudOnLeft ? cloudSlot.start + cloudSlot.size : cloudSlot.start) : 0;
            const cloudSign = cloudOnLeft ? -1 : 1;
            const rainBase = rainSlot ? (cloudOnLeft ? rainSlot.start : rainSlot.start + rainSlot.size) : 0;
            const rainSign = cloudOnLeft ? 1 : -1;

            if (cloudSlot) {
                drawCloudV(cloudG, cloudBase, cloudHalfW, cell._kde, yScale, rc, color, cloudSign);
            }
            if (rainSlot) {
                const jitterHalf = rainSlot.size;
                const fill = rc.rainColorMode === 'custom'
                    ? hexToRgba(rc.rainColor, rc.rainAlpha)
                    : hexToRgba(color, rc.rainAlpha);
                cell.values.forEach(function (v, i) {
                    const r = seededRand(cellIdx * 311 + i * 1.37 + 5);
                    const px = rainBase + rainSign * r * jitterHalf;
                    drawRainPoint(rainG, px, yScale(v), rc, fill);
                });
            }
            if (boxSlot && cell._stats) {
                BX.drawBox(boxG, {
                    cx: boxSlot.center,
                    boxW: Math.max(2, boxSlot.size),
                    stats: cell._stats,
                    yScale: yScale,
                    color: color,
                    settings: bx,
                    seed: cellIdx * 53.7
                });
            }
        });

        const xAxisG = svg.append('g').attr('class', 'x-axis')
            .attr('transform', 'translate(0,' + (plotY + plotH) + ')')
            .call(d3.axisBottom(xOuter).tickSizeOuter(0));
        xAxisG.selectAll('.tick').attr('transform', function (d) {
            return 'translate(' + (Math.round(xOuter(d) + xOuter.bandwidth() / 2) + 0.5) + ',0)';
        });
        PlotAxis.applyAxis(xAxisG, axisCfg.x, 'bottom');

        const yAxisFn = d3.axisLeft(yScale);
        const yTicks = PlotAxis.resolveTicks(axisCfg.y, yScale);
        let yTickVals = yTicks;
        if (!yTickVals) {
            yTickVals = yScale.ticks ? yScale.ticks() : null;
            if (!isLogY && axisCfg.y.breakEnable && yTickVals) {
                yTickVals = yTickVals.filter(function (t) { return !(t > axisCfg.y.breakFrom && t < axisCfg.y.breakTo); });
            }
        }
        if (yTickVals && yTickVals.length) yAxisFn.tickValues(yTickVals);
        const yAxisG = svg.append('g').attr('class', 'y-axis')
            .attr('transform', 'translate(' + plotX + ',0)').call(yAxisFn);
        yAxisG.selectAll('.tick').attr('transform', function (d) {
            return 'translate(0,' + (Math.round(yScale(d)) + 0.5) + ')';
        });
        PlotAxis.applyAxis(yAxisG, axisCfg.y, 'left', yBreakPos);

        BarCommon.drawAxisTitles(svg, axisCfg, plotX, plotY, plotW, plotH, leftPad, bottomPad);
        PlotAxis.drawFrameAndRefLines(svg, {
            plotX: plotX, plotY: plotY, plotW: plotW, plotH: plotH,
            xScale: xOuter, yScale: yScale, axisCfg: axisCfg
        });

        if (p.showLegend && hasGroup && grpOrder.length) {
            PC.drawLegendOverlay(svg, {
                p: p,
                items: grpOrder.map(function (g) { return { name: g, percent: null }; }),
                colors: grpOrder.map(function (g) { return colorOf(g); }),
                shapeOf: function () { return rc.rainShape || 'circle'; },
                labelFormatter: function (it) { return it.name; }
            });
        }
        PlotAxis.applyFontFamily(svg, p.fontFamily);
    }

    function drawHorizontal(app, p, axisCfg, prepared) {
        const s = app.state;
        const rc = p.rc;
        const cells = prepared.cells;
        const catOrder = prepared.catOrder;
        const grpOrder = prepared.grpOrder;
        const hasGroup = prepared.hasGroup;

        const isLogX = axisCfg.x.scaleType === 'log';
        const logBaseX = axisCfg.x.logBase > 0 ? axisCfg.x.logBase : 10;
        const xDomain = computeValueRange(prepared, axisCfg.x, isLogX);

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
        const plotX = areaX + leftPad;
        const plotY = areaY + topPad;
        const plotW = Math.max(20, areaW - leftPad - rightPad);
        const plotH = Math.max(20, areaH - topPad - bottomPad);

        const xScaleRaw = isLogX
            ? d3.scaleLog().base(logBaseX).domain(xDomain).range([plotX, plotX + plotW])
            : d3.scaleLinear().domain(xDomain).range([plotX, plotX + plotW]).nice();
        const xScale = isLogX ? xScaleRaw : PlotAxis.applyBreak(xScaleRaw, axisCfg.x);
        const xBreakPos = isLogX ? NaN : PlotAxis.getBreakPosition(xScale, axisCfg.x);

        const yOuter = d3.scaleBand().domain(catOrder).range([plotY, plotY + plotH])
            .paddingOuter(OUTER_GAP).paddingInner(OUTER_GAP);
        const yInner = hasGroup
            ? d3.scaleBand().domain(grpOrder).range([0, yOuter.bandwidth()]).paddingInner(INNER_GAP)
            : null;

        const colorOf = makeColorOf(app, prepared);
        const canvas = PlotCanvas.create(app.chartPreview, {
            width: p.width, height: p.height,
            fontFamily: p.fontFamily, border: p.showCanvasBorder
        });
        const svg = canvas.root;
        s.currentSvg = canvas.node;

        if (axisCfg.x.gridShow) {
            const gridX = svg.append('g').attr('class', 'grid grid-x');
            (xScale.ticks ? xScale.ticks() : xScale.domain()).forEach(function (t) {
                if (!isLogX && axisCfg.x.breakEnable && t > axisCfg.x.breakFrom && t < axisCfg.x.breakTo) return;
                const x = Math.round(xScale(t)) + 0.5;
                if (!isFinite(x)) return;
                gridX.append('line').attr('x1', x).attr('x2', x)
                    .attr('y1', plotY).attr('y2', plotY + plotH)
                    .attr('stroke', axisCfg.x.gridColor)
                    .attr('stroke-dasharray', axisCfg.x.gridDash).attr('stroke-width', 1);
            });
        }

        const cloudG = svg.append('g').attr('class', 'raincloud-clouds');
        const rainG = svg.append('g').attr('class', 'raincloud-points');
        const boxG = svg.append('g').attr('class', 'raincloud-boxes');
        const bx = boxSettingsFrom(rc);
        const bandFull = hasGroup ? yInner.bandwidth() : yOuter.bandwidth();
        const layout = computeLayout(bandFull, rc);

        cells.forEach(function (cell, cellIdx) {
            const yPos = yOuter(cell.x);
            const fullBandH = bandFull;
            const originY = hasGroup ? yPos + yInner(cell.g) : yPos;
            const cy = originY + fullBandH / 2;
            const color = colorOf(hasGroup ? cell.g : cell.x);

            // 通用布局：left=上、right=下；隐藏图层不占位，其余整体居中
            const slots = {};
            let cursor = cy - layout.total / 2;
            layout.order.forEach(function (k) {
                slots[k] = { start: cursor, size: layout.segs[k], center: cursor + layout.segs[k] / 2 };
                cursor += layout.segs[k] + layout.gap;
            });
            const cloudOnLeft = rc.cloudSide !== 'right';
            const cloudSlot = slots.cloud, boxSlot = slots.box, rainSlot = slots.rain;
            const cloudHalfH = cloudSlot ? cloudSlot.size * rc.cloudDensityScale : 0;
            const cloudBase = cloudSlot ? (cloudOnLeft ? cloudSlot.start + cloudSlot.size : cloudSlot.start) : 0;
            const cloudSign = cloudOnLeft ? -1 : 1;
            const rainBase = rainSlot ? (cloudOnLeft ? rainSlot.start : rainSlot.start + rainSlot.size) : 0;
            const rainSign = cloudOnLeft ? 1 : -1;

            if (cloudSlot) {
                drawCloudH(cloudG, cloudBase, cloudHalfH, cell._kde, xScale, rc, color, cloudSign);
            }
            if (rainSlot) {
                const jitterHalf = rainSlot.size;
                const fill = rc.rainColorMode === 'custom'
                    ? hexToRgba(rc.rainColor, rc.rainAlpha)
                    : hexToRgba(color, rc.rainAlpha);
                cell.values.forEach(function (v, i) {
                    const r = seededRand(cellIdx * 311 + i * 1.37 + 5);
                    const py = rainBase + rainSign * r * jitterHalf;
                    drawRainPoint(rainG, xScale(v), py, rc, fill);
                });
            }
            if (boxSlot && cell._stats) {
                BX.drawBoxHorizontal(boxG, {
                    cy: boxSlot.center,
                    boxH: Math.max(2, boxSlot.size),
                    stats: cell._stats,
                    xScale: xScale,
                    color: color,
                    settings: bx,
                    seed: cellIdx * 53.7
                });
            }
        });

        const xAxisFn = d3.axisBottom(xScale);
        const xTicks = PlotAxis.resolveTicks(axisCfg.x, xScale);
        let xTickVals = xTicks;
        if (!xTickVals) {
            xTickVals = xScale.ticks ? xScale.ticks() : null;
            if (!isLogX && axisCfg.x.breakEnable && xTickVals) {
                xTickVals = xTickVals.filter(function (t) { return !(t > axisCfg.x.breakFrom && t < axisCfg.x.breakTo); });
            }
        }
        if (xTickVals && xTickVals.length) xAxisFn.tickValues(xTickVals);
        const xAxisG = svg.append('g').attr('class', 'x-axis')
            .attr('transform', 'translate(0,' + (plotY + plotH) + ')').call(xAxisFn);
        xAxisG.selectAll('.tick').attr('transform', function (d) {
            return 'translate(' + (Math.round(xScale(d)) + 0.5) + ',0)';
        });
        PlotAxis.applyAxis(xAxisG, axisCfg.x, 'bottom', xBreakPos);

        const yAxisG = svg.append('g').attr('class', 'y-axis')
            .attr('transform', 'translate(' + plotX + ',0)')
            .call(d3.axisLeft(yOuter).tickSizeOuter(0));
        yAxisG.selectAll('.tick').attr('transform', function (d) {
            return 'translate(0,' + (Math.round(yOuter(d) + yOuter.bandwidth() / 2) + 0.5) + ')';
        });
        PlotAxis.applyAxis(yAxisG, axisCfg.y, 'left');

        BarCommon.drawAxisTitles(svg, axisCfg, plotX, plotY, plotW, plotH, leftPad, bottomPad);
        PlotAxis.drawFrameAndRefLines(svg, {
            plotX: plotX, plotY: plotY, plotW: plotW, plotH: plotH,
            xScale: xScale, yScale: yOuter, axisCfg: axisCfg
        });

        if (p.showLegend && hasGroup && grpOrder.length) {
            PC.drawLegendOverlay(svg, {
                p: p,
                items: grpOrder.map(function (g) { return { name: g, percent: null }; }),
                colors: grpOrder.map(function (g) { return colorOf(g); }),
                shapeOf: function () { return rc.rainShape || 'circle'; },
                labelFormatter: function (it) { return it.name; }
            });
        }
        PlotAxis.applyFontFamily(svg, p.fontFamily);
    }

    function refreshRaincloudPanel(app) {
        const container = app.$('raincloudPanelContainer');
        if (!container) return;
        renderRaincloudPanel(container, {
            state: app.state.raincloud,
            onChange: function () {
                app.state.raincloud = readRaincloudSettings(container);
                if (app.state.currentSvg) app.drawChart();
            }
        });
    }

    PlotApp.create({
        exportName: 'raincloud_plot',
        exampleData: EX,
        importInfo: T.importInfo,

        stateExtra: (function () {
            const base = BarCommon.createStateExtra();
            base.barDirection = 'horizontal';
            base.roles = { x: '', group: '', y: '' };
            base.raincloud = defaultRaincloudSettings();
            return base;
        })(),

        syncLegendTitle: function (app) {
            const input = app.$('legendTitle');
            if (app.state.legendTitleEdited) return;
            if (input) input.value = app.state.roles.group || app.state.roles.x || '';
        },

        setup: function (app) {
            fillRoleSelects(app);
            ['catOrder', 'groupOrder'].forEach(function (id) {
                const el = app.$(id);
                if (el) el.addEventListener('input', function () {
                    if (app.state.currentSvg) app.drawChart();
                });
            });
            const bind = function (id, key) {
                const el = app.$(id);
                if (!el) return;
                el.addEventListener('change', function () {
                    app.state.roles[key] = el.value;
                    app.state.customColors = {};
                    app.syncLegendTitle();
                    BarCommon.syncAxisTitlesByDirection(app);
                    if (app.state.currentSvg) app.drawChart();
                    app.refreshColors(app);
                });
            };
            bind('xColSel', 'x');
            bind('groupColSel', 'group');
            bind('yColSel', 'y');
            BarCommon.refreshAxisPanel(app);
            refreshRaincloudPanel(app);
        },

        onDataImported: function (app, res) {
            const s = app.state;
            s.columnTypes = res.columnTypes || {};
            const cats = res.headers.filter(function (h) {
                return s.columnTypes[h] === 'categorical' || s.columnTypes[h] === 'date';
            });
            const nums = res.headers.filter(function (h) { return s.columnTypes[h] === 'numeric'; });
            s.roles.x = cats[0] || res.headers[0];
            s.roles.group = cats[1] || '';
            s.roles.y = res.headers[res.headers.length - 1] || nums[0] || res.headers[0];
            s.customColors = {};
            s.axis.x.titleEdited = false;
            s.axis.y.titleEdited = false;

            app.syncLegendTitle();
            BarCommon.syncAxisTitlesByDirection(app);
            fillRoleSelects(app);

            const seenX = new Set(), catsOut = [];
            const seenG = new Set(), grpsOut = [];
            res.data.forEach(function (r) {
                const vx = r[s.roles.x];
                if (vx !== undefined && vx !== null && vx !== '') {
                    const t = String(vx);
                    if (!seenX.has(t)) { seenX.add(t); catsOut.push(t); }
                }
                if (s.roles.group) {
                    const vg = r[s.roles.group];
                    if (vg !== undefined && vg !== null && vg !== '') {
                        const t = String(vg);
                        if (!seenG.has(t)) { seenG.add(t); grpsOut.push(t); }
                    }
                }
            });
            const cEl = app.$('catOrder');
            if (cEl) cEl.value = catsOut.join(',');
            const gEl = app.$('groupOrder');
            if (gEl) gEl.value = s.roles.group ? grpsOut.join(',') : '';

            BarCommon.refreshAxisPanel(app);
            refreshRaincloudPanel(app);
        },

        onReset: function (app) {
            const s = app.state;
            s.columnTypes = {};
            s.roles = { x: '', group: '', y: '' };
            s.customColors = {};
            s.axis = PlotAxis.defaultState();
            s.axis.x.titleEdited = false;
            s.axis.y.titleEdited = false;
            s.barDirection = 'horizontal';
            s.raincloud = defaultRaincloudSettings();

            const cEl = app.$('catOrder');
            if (cEl) cEl.value = '';
            const gEl = app.$('groupOrder');
            if (gEl) gEl.value = '';

            fillRoleSelects(app);
            BarCommon.refreshAxisPanel(app);
            refreshRaincloudPanel(app);
        },

        onStateRestored: function (app) {
            fillRoleSelects(app);
            BarCommon.refreshAxisPanel(app);
            refreshRaincloudPanel(app);
        },

        refreshColors: function (app) {
            BarCommon.refreshGroupColors(app, T.colorEmpty);
        },

        drawChart: function (app) {
            drawChart(app);
        }
    });
})();
