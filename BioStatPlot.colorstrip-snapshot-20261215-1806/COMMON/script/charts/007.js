(function () {
    'use strict';

    const PC = window.PlotCommon;
    const EN = PlotI18N.lang() === 'en';
    const T = {
        importInfo: EN
            ? 'Must include a header row with a <strong>category column</strong>, a <strong>value column</strong>, and optionally a <strong>group column</strong> and error-bar columns (<strong>Lower/Upper</strong> or <strong>Error</strong>). You can paste directly from Excel.'
            : '需包含表头，至少包含 <strong>分类列</strong> 和 <strong>数值列</strong>，可选 <strong>分组列</strong> 及误差棒列（<strong>上下限</strong> 或 <strong>误差值</strong>）。可直接粘贴Excel内容。',
        noData: EN ? '❌ Please import data first' : '❌ 请先导入数据',
        selectCols: EN ? '❌ Please select the category and value columns' : '❌ 请选择分类列与数值列',
        noValid: EN ? '❌ Could not generate valid plot data. Please check the value column' : '❌ 未能生成有效绘图数据，请检查数值列',
        noGroup: EN ? 'No group' : '无',
        colorEmpty: EN ? 'Category colors will be shown here after selecting data columns' : '选择数据列后将在此处显示每个类别的颜色'
    };

    

    // 轨道色条：把候选上色列与 {类别->列值} 映射注入到分类轴配置。
    // 独立于绘图流程，便于在轴面板渲染前调用，避免"上色列下拉为空"。
    function injectStripColumns(app, catKey) {
        const state = app.state;
        const axisCfg = state.axis || {};
        const cfg = axisCfg[catKey || 'x'];
        const catCol = state.roles.x;
        if (!cfg || !catCol || !state.data || !state.data.length) return false;

        const cands = (state.headers || []).filter(h => h !== catCol);
        cfg.candidateColumns = cands;
        const colorData = {};
        cands.forEach(function (col) {
            const valueOfLabel = {};
            state.data.forEach(function (row) {
                const cat = String(row[catCol]);
                if (valueOfLabel[cat] === undefined && row[col] !== undefined && row[col] !== null) {
                    valueOfLabel[cat] = String(row[col]);
                }
            });
            colorData[col] = { valueOfLabel: valueOfLabel, labelToColor: {} };
        });
        cfg.colorData = colorData;
        return true;
    }

    // 在轴面板渲染前，把候选列注入到两个轴（确保下拉非空，方向切换后也有值）
    function injectStripForPanel(app) {
        injectStripColumns(app, 'x');
        injectStripColumns(app, 'y');
    }

    // 绘图前：注入当前分类轴数据，并给分类柱状图默认注入一条色条
    function prepareColorStripData(app, prepared) {
        const PlotAxis = window.PlotAxis;
        if (!PlotAxis) return;
        const state = app.state;
        const catKey = (prepared.p.direction === 'horizontal') ? 'y' : 'x';
        injectStripColumns(app, catKey);
        const cfg = prepared.axisCfg[catKey];
        const cands = (cfg.candidateColumns || []).slice();
        if (!cands.length) return;

        // 仅分类柱状图：无轨道时注入一条默认色条
        PlotAxis.ensureDefaultStrip(prepared.axisCfg, catKey, {
            column: cands[0] || '', distance: 6, width: 12
        });
    }

    // 某轴上色条需要预留的法向空间（避免压住图形）；which: +1=刻度对面，-1=刻度侧
    function stripReserve(axisCfg, key, which) {
        const list = (axisCfg && axisCfg[key] && axisCfg[key].colorBlocks) || [];
        let sum = 0;
        list.forEach(function (s) {
            const d = s.distance || 0;
            const onSide = which < 0 ? (d < 0) : (d >= 0);
            if (onSide) sum += Math.abs(d) + (s.width || 12) + 5;
        });
        return sum;
    }

    function prepareData(app) {
        const state = app.state;
        const axisCfg = state.axis;
        const p = Object.assign({},
            PC.readCanvasParams(app, 760, 600),
            BarCommon.readBarParams(app),
            PC.readTitleLegendParams(app)
        );
        p.direction = state.barDirection || 'vertical';

        axisCfg.x.fontFamily = p.fontFamily;
        axisCfg.y.fontFamily = p.fontFamily;

        let catVals = BarCommon.sortXValues(app, BarCommon.getXValues(app));
        catVals = BarCommon.applyCustomOrder(catVals, axisCfg.x.customOrder || axisCfg.y.customOrder);
        const groupVals = BarCommon.getGroupValues(app, p.groupOrder);
        const hasGroup = groupVals.length > 0;

        const cells = BarCommon.buildCells(app, catVals, groupVals, hasGroup);

        const prepared = { p, axisCfg, catVals, groupVals, hasGroup, cells };
        prepareColorStripData(app, prepared);
        return prepared;
    }

    function drawVertical(app, prepared) {
        const { p, axisCfg, catVals, groupVals, hasGroup, cells } = prepared;
        const state = app.state;

        if (!cells.length) { app.showTip(T.noValid, 'error'); return; }

        const isLogY = axisCfg.y.scaleType === 'log';
        const logBaseY = (axisCfg.y.logBase && axisCfg.y.logBase > 0) ? axisCfg.y.logBase : 10;
        const maxY = Math.max.apply(null, cells.map(c => c.ext ? Math.max(c.value, c.ext.upper) : c.value));
        const minYData = Math.min.apply(null, cells.map(c => c.ext ? Math.min(c.value, c.ext.lower) : c.value));
        const minY = isLogY ? minYData : Math.min(0, minYData);

        const margin = 30;
        const areaX = margin;
        const areaY = margin;
        const areaW = p.width - 2 * margin;
        const areaH = p.height - 2 * margin;

        const xLabelFont = axisCfg.x.tickValueShow ? axisCfg.x.tickFontSize : 0;
        const yLabelFont = axisCfg.y.tickValueShow ? axisCfg.y.tickFontSize : 0;
        const xTitleFont = (axisCfg.x.titleShow && axisCfg.x.titleContent) ? axisCfg.x.titleFontSize + 8 : 0;
        const yTitleFont = (axisCfg.y.titleShow && axisCfg.y.titleContent) ? axisCfg.y.titleFontSize + 8 : 0;
        const leftPad = yLabelFont + 10 + yTitleFont + 10;
        // 分类轴在 x：负 distance 的色条落在刻度侧(轴下方)，需额外底部空间
        const xStripNegReserve = stripReserve(axisCfg, 'x', -1);
        const bottomPad = xLabelFont + 12 + xTitleFont + 10 + xStripNegReserve;
        const rightPad = 30;
        const topPad = 20;

        const plotX = areaX + leftPad;
        const plotY = areaY + topPad;
        const plotW = Math.max(20, areaW - leftPad - rightPad);
        const plotH = Math.max(20, areaH - topPad - bottomPad);

        let yDomain = PlotAxis.resolveDomain(axisCfg.y, [minY, maxY]);
        if (isLogY) {
            if (!isFinite(yDomain[0]) || yDomain[0] <= 0) {
                const posVals = cells.map(c => c.value).filter(v => v > 0);
                yDomain[0] = (posVals.length ? Math.min.apply(null, posVals) : 1) * 0.5;
            }
            if (!isFinite(yDomain[1]) || yDomain[1] <= yDomain[0]) {
                yDomain[1] = yDomain[0] * logBaseY;
            }
        }
        let yScaleRaw;
        if (isLogY) {
            yScaleRaw = d3.scaleLog().base(logBaseY).domain(yDomain).range([plotY + plotH, plotY]);
        } else {
            yScaleRaw = d3.scaleLinear().domain(yDomain).range([plotY + plotH, plotY]).nice();
        }
        const yScale = (!isLogY) ? PlotAxis.applyBreak(yScaleRaw, axisCfg.y) : yScaleRaw;
        const yBreakPos = (!isLogY) ? PlotAxis.getBreakPosition(yScale, axisCfg.y) : NaN;

        const xOuter = d3.scaleBand()
            .domain(catVals)
            .range([plotX, plotX + plotW])
            .paddingOuter(p.barOuterGap).paddingInner(p.barOuterGap);
        const xInner = hasGroup
            ? d3.scaleBand().domain(groupVals).range([0, xOuter.bandwidth()]).paddingInner(p.barInnerGap)
            : null;

        let xAxisYFinal = plotY + plotH;
        if (axisCfg.x.crossMode === 'max') xAxisYFinal = plotY;
        else if (axisCfg.x.crossMode === 'zero') xAxisYFinal = isLogY ? (plotY + plotH) : yScale(0);
        else if (axisCfg.x.crossMode === 'custom' && isFinite(axisCfg.x.crossValue)) {
            const v = axisCfg.x.crossValue;
            xAxisYFinal = isLogY ? (v > 0 ? yScale(v) : plotY + plotH) : yScale(v);
        }
        if (!isFinite(xAxisYFinal)) xAxisYFinal = plotY + plotH;

        const yAxisX = plotX;

        const colorKeys = BarCommon.getColorKeys(app);
        const baseColors = app.resolvePaletteColors(colorKeys.length);
        const colorOf = k => {
            if (!k) return '#cccccc';
            const idx = colorKeys.indexOf(k);
            return state.customColors[k] || baseColors[idx] || '#cccccc';
        };

        const canvas = PlotCanvas.create(app.chartPreview, {
            width: p.width, height: p.height, fontFamily: p.fontFamily, border: p.showCanvasBorder
        });
        const svg = canvas.root;
        state.currentSvg = canvas.node;

        if (axisCfg.y.gridShow) {
            const gridY = svg.append('g').attr('class', 'grid grid-y');
            const ticks = yScale.ticks ? yScale.ticks() : yScale.domain();
            ticks.forEach(t => {
                if (!isLogY && axisCfg.y.breakEnable && t > axisCfg.y.breakFrom && t < axisCfg.y.breakTo) return;
                const y = Math.round(yScale(t)) + 0.5;
                if (!isFinite(y)) return;
                gridY.append('line')
                    .attr('x1', plotX).attr('x2', plotX + plotW)
                    .attr('y1', y).attr('y2', y)
                    .attr('stroke', axisCfg.y.gridColor)
                    .attr('stroke-dasharray', axisCfg.y.gridDash)
                    .attr('stroke-width', 1);
            });
        }

        if (axisCfg.x.gridShow) {
            const gridX = svg.append('g').attr('class', 'grid grid-x');
            catVals.forEach(cv => {
                const cx = Math.round(xOuter(cv) + xOuter.bandwidth() / 2) + 0.5;
                gridX.append('line')
                    .attr('x1', cx).attr('x2', cx)
                    .attr('y1', plotY).attr('y2', plotY + plotH)
                    .attr('stroke', axisCfg.x.gridColor)
                    .attr('stroke-dasharray', axisCfg.x.gridDash)
                    .attr('stroke-width', 1);
            });
        }

        const barsG = svg.append('g').attr('class', 'bars');
        cells.forEach(cell => {
            const xPos = xOuter(cell.x);
            const fullBandW = hasGroup ? xInner.bandwidth() : xOuter.bandwidth();
            const bandOriginX = hasGroup ? xPos + xInner(cell.g) : xPos;
            const barW = fullBandW * p.barWidthScale;
            const barX = bandOriginX + (fullBandW - barW) / 2;

            let yVal;
            if (isLogY && cell.value <= 0) yVal = xAxisYFinal;
            else yVal = yScale(cell.value);
            if (!isFinite(yVal)) return;

            const barTop = Math.min(yVal, xAxisYFinal);
            const barBot = Math.max(yVal, xAxisYFinal);
            const barH = barBot - barTop;
            const colorKey = hasGroup ? cell.g : cell.x;

            barsG.append('rect')
                .attr('x', barX).attr('y', barTop)
                .attr('width', barW).attr('height', barH)
                .attr('fill', colorOf(colorKey))
                .attr('stroke', p.barStrokeWidth > 0 ? p.barStrokeColor : 'none')
                .attr('stroke-width', p.barStrokeWidth);

            if (p.barShowValue) {
                barsG.append('text')
                    .attr('x', barX + barW / 2)
                    .attr('y', yVal - 5)
                    .attr('text-anchor', 'middle')
                    .attr('font-size', p.barValueFontSize).attr('paint-order', 'stroke').attr('stroke', '#ffffff').attr('stroke-width', 3)
                    .attr('fill', '#000000')
                    .text(PC.fmtNum(cell.value, 2));
            }

            if (cell.ext) {
                const errColor = PlotErrorBar.resolveErrorColor(state.errBar, colorOf(colorKey));
                let yHi = yScale(cell.ext.upper);
                let yLo = yScale(cell.ext.lower);
                if (isLogY) {
                    if (!isFinite(yHi) || cell.ext.upper <= 0) yHi = xAxisYFinal;
                    if (!isFinite(yLo) || cell.ext.lower <= 0) yLo = xAxisYFinal;
                }
                if (!isFinite(yHi) || !isFinite(yLo)) return;
                BarCommon.drawErrorBar(barsG, {
                    xPx: barX + barW / 2,
                    yPx: 0,
                    barThickness: barW,
                    loPx: yHi,
                    hiPx: yLo,
                    valuePx: yVal,
                    capMode: (cell.ext && cell.ext.capMode) || state.errBar.showWhich,
                    isHorizontal: false,
                    errColor: errColor,
                    errWidth: state.errBar.errWidth,
                    capWidth: state.errBar.capWidth
                });
            }
        });

        if (!isLogY && axisCfg.y.breakEnable) {
            const yRange = yScale.range();
            if (yRange.length === 4) {
                const yTop = Math.min(yRange[1], yRange[2]);
                const yBot = Math.max(yRange[1], yRange[2]);
                svg.append('rect')
                    .attr('class', 'axis-break-mask')
                    .attr('x', plotX).attr('y', yTop)
                    .attr('width', plotW).attr('height', yBot - yTop)
                    .attr('fill', '#ffffff').attr('pointer-events', 'none');
            }
        }

        const xTicks = PlotAxis.resolveTicks(axisCfg.x, xOuter);
        const xAxisFn = d3.axisBottom(xOuter);
        if (xTicks && xTicks.length) xAxisFn.tickValues(xTicks);
        const xAxisG = svg.append('g').attr('class', 'x-axis')
            .attr('transform', 'translate(0, ' + xAxisYFinal + ')')
            .call(xAxisFn);

        xAxisG.selectAll('.tick').attr('transform', d => {
            const cx = Math.round(xOuter(d) + xOuter.bandwidth() / 2) + 0.5;
            return `translate(${cx},0)`;
        });

        PlotAxis.applyAxis(xAxisG, axisCfg.x, 'bottom');

        const yTicks = PlotAxis.resolveTicks(axisCfg.y, yScale);
        let yTickValues = yTicks;
        if (!yTickValues) {
            yTickValues = yScale.ticks ? yScale.ticks() : null;
            if (!isLogY && axisCfg.y.breakEnable && yTickValues) {
                yTickValues = yTickValues.filter(t => !(t > axisCfg.y.breakFrom && t < axisCfg.y.breakTo));
            }
        }
        const yAxisFn = d3.axisLeft(yScale);
        if (yTickValues && yTickValues.length) yAxisFn.tickValues(yTickValues);
        const yAxisG = svg.append('g').attr('class', 'y-axis')
            .attr('transform', 'translate(' + yAxisX + ', 0)')
            .call(yAxisFn);

        yAxisG.selectAll('.tick').attr('transform', d => {
            const y = Math.round(yScale(d)) + 0.5;
            return `translate(0,${y})`;
        });

        PlotAxis.applyAxis(yAxisG, axisCfg.y, 'left', yBreakPos);

        BarCommon.drawAxisTitles(svg, axisCfg, plotX, plotY, plotW, plotH, leftPad, bottomPad);

        PlotAxis.drawFrameAndRefLines(svg, {
            plotX, plotY, plotW, plotH,
            xScale: xOuter,
            yScale: yScale,
            axisCfg: axisCfg
        });

        // 轨道色条：分类轴=x，刻度在轴下方 axisPos
        if (PlotAxis.drawColorBlocks && axisCfg.x.colorBlocks && axisCfg.x.colorBlocks.length) {
            PlotAxis.drawColorBlocks(svg, {
                key: 'x',
                colorBlocks: axisCfg.x.colorBlocks,
                categories: catVals,
                scale: xOuter,
                axisPos: xAxisYFinal,
                colorData: axisCfg.x.colorData,
                gap: 5
            });
        }

        if (p.showLegend && hasGroup && groupVals.length) {
            PC.drawLegendOverlay(svg, {
                p: p,
                items: groupVals.map(g => ({ name: g, percent: null })),
                colors: groupVals.map(g => colorOf(g)),
                shape: 'rect',
                labelFormatter: it => it.name
            });
        }
        PlotAxis.applyFontFamily(svg, p.fontFamily);
    }

    function drawHorizontal(app, prepared) {
        const { p, axisCfg, catVals, groupVals, hasGroup, cells } = prepared;
        const state = app.state;

        if (!cells.length) { app.showTip(T.noValid, 'error'); return; }

        const isLogX = axisCfg.x.scaleType === 'log';
        const logBaseX = (axisCfg.x.logBase && axisCfg.x.logBase > 0) ? axisCfg.x.logBase : 10;
        const maxX = Math.max.apply(null, cells.map(c => c.ext ? Math.max(c.value, c.ext.upper) : c.value));
        const minXData = Math.min.apply(null, cells.map(c => c.ext ? Math.min(c.value, c.ext.lower) : c.value));
        const minX = isLogX ? minXData : Math.min(0, minXData);

        const margin = 30;
        const areaX = margin;
        const areaY = margin;
        const areaW = p.width - 2 * margin;
        const areaH = p.height - 2 * margin;

        const xLabelFont = axisCfg.x.tickValueShow ? axisCfg.x.tickFontSize : 0;
        const yLabelFont = axisCfg.y.tickValueShow ? axisCfg.y.tickFontSize : 0;
        const xTitleFont = (axisCfg.x.titleShow && axisCfg.x.titleContent) ? axisCfg.x.titleFontSize + 8 : 0;
        const yTitleFont = (axisCfg.y.titleShow && axisCfg.y.titleContent) ? axisCfg.y.titleFontSize + 8 : 0;

        let maxCatW = 0;
        catVals.forEach(c => { maxCatW = Math.max(maxCatW, PC.estTextWidth(c, axisCfg.y.tickFontSize)); });
        const catLabelSpace = Math.min(maxCatW + 12, areaW * 0.4);

        // 分类轴在 y：负 distance 的色条落在刻度侧(轴左侧)，需额外左侧空间
        const yStripTickSideReserve = stripReserve(axisCfg, 'y', -1);
        const leftPad = catLabelSpace + yTitleFont + 10 + yStripTickSideReserve;
        const bottomPad = xLabelFont + 12 + xTitleFont + 10;
        const rightPad = 30;
        const topPad = 20;

        const plotX = areaX + leftPad;
        const plotY = areaY + topPad;
        const plotW = Math.max(20, areaW - leftPad - rightPad);
        const plotH = Math.max(20, areaH - topPad - bottomPad);

        let xDomain = PlotAxis.resolveDomain(axisCfg.x, [minX, maxX]);
        if (isLogX) {
            if (!isFinite(xDomain[0]) || xDomain[0] <= 0) {
                const posVals = cells.map(c => c.value).filter(v => v > 0);
                xDomain[0] = (posVals.length ? Math.min.apply(null, posVals) : 1) * 0.5;
            }
            if (!isFinite(xDomain[1]) || xDomain[1] <= xDomain[0]) {
                xDomain[1] = xDomain[0] * logBaseX;
            }
        }
        let xScaleRaw;
        if (isLogX) {
            xScaleRaw = d3.scaleLog().base(logBaseX).domain(xDomain).range([plotX, plotX + plotW]);
        } else {
            xScaleRaw = d3.scaleLinear().domain(xDomain).range([plotX, plotX + plotW]).nice();
        }
        const xScale = (!isLogX) ? PlotAxis.applyBreak(xScaleRaw, axisCfg.x) : xScaleRaw;
        const xBreakPos = (!isLogX) ? PlotAxis.getBreakPosition(xScale, axisCfg.x) : NaN;

        const yOuter = d3.scaleBand()
            .domain(catVals)
            .range([plotY, plotY + plotH])
            .paddingOuter(p.barOuterGap).paddingInner(p.barOuterGap);
        const yInner = hasGroup
            ? d3.scaleBand().domain(groupVals).range([0, yOuter.bandwidth()]).paddingInner(p.barInnerGap)
            : null;

        let xAxisYFinal = plotY + plotH;
        if (axisCfg.x.crossMode === 'max') xAxisYFinal = plotY;
        else if (axisCfg.x.crossMode === 'zero') xAxisYFinal = isLogX ? (plotY + plotH) : xScale(0);
        else if (axisCfg.x.crossMode === 'custom' && isFinite(axisCfg.x.crossValue)) {
            const v = axisCfg.x.crossValue;
            xAxisYFinal = isLogX ? (v > 0 ? xScale(v) : plotX) : xScale(v);
        }
        if (!isFinite(xAxisYFinal)) xAxisYFinal = plotY + plotH;

        let yAxisXFinal = plotX;
        if (axisCfg.y.crossMode === 'max') yAxisXFinal = plotX + plotW;

        const colorKeys = BarCommon.getColorKeys(app);
        const baseColors = app.resolvePaletteColors(colorKeys.length);
        const colorOf = k => {
            if (!k) return '#cccccc';
            const idx = colorKeys.indexOf(k);
            return state.customColors[k] || baseColors[idx] || '#cccccc';
        };

        const canvas = PlotCanvas.create(app.chartPreview, {
            width: p.width, height: p.height, fontFamily: p.fontFamily, border: p.showCanvasBorder
        });
        const svg = canvas.root;
        state.currentSvg = canvas.node;

        if (axisCfg.x.gridShow) {
            const gridX = svg.append('g').attr('class', 'grid grid-x');
            const ticks = xScale.ticks ? xScale.ticks() : xScale.domain();
            ticks.forEach(t => {
                if (!isLogX && axisCfg.x.breakEnable && t > axisCfg.x.breakFrom && t < axisCfg.x.breakTo) return;
                const x = Math.round(xScale(t)) + 0.5;
                if (!isFinite(x)) return;
                gridX.append('line')
                    .attr('x1', x).attr('x2', x)
                    .attr('y1', plotY).attr('y2', plotY + plotH)
                    .attr('stroke', axisCfg.x.gridColor)
                    .attr('stroke-dasharray', axisCfg.x.gridDash)
                    .attr('stroke-width', 1);
            });
        }

        if (axisCfg.y.gridShow) {
            const gridY = svg.append('g').attr('class', 'grid grid-y');
            catVals.forEach(cv => {
                const cy = Math.round(yOuter(cv) + yOuter.bandwidth() / 2) + 0.5;
                gridY.append('line')
                    .attr('x1', plotX).attr('x2', plotX + plotW)
                    .attr('y1', cy).attr('y2', cy)
                    .attr('stroke', axisCfg.y.gridColor)
                    .attr('stroke-dasharray', axisCfg.y.gridDash)
                    .attr('stroke-width', 1);
            });
        }

        const barsG = svg.append('g').attr('class', 'bars');
        cells.forEach(cell => {
            const yPos = yOuter(cell.x);
            const fullBandH = hasGroup ? yInner.bandwidth() : yOuter.bandwidth();
            const bandOriginY = hasGroup ? yPos + yInner(cell.g) : yPos;
            const barH = fullBandH * p.barWidthScale;
            const barY = bandOriginY + (fullBandH - barH) / 2;

            let xVal;
            if (isLogX && cell.value <= 0) xVal = yAxisXFinal;
            else xVal = xScale(cell.value);
            if (!isFinite(xVal)) return;

            const barLeft = Math.min(xVal, yAxisXFinal);
            const barRight = Math.max(xVal, yAxisXFinal);
            const barW = barRight - barLeft;
            const colorKey = hasGroup ? cell.g : cell.x;

            barsG.append('rect')
                .attr('x', barLeft).attr('y', barY)
                .attr('width', barW).attr('height', barH)
                .attr('fill', colorOf(colorKey))
                .attr('stroke', p.barStrokeWidth > 0 ? p.barStrokeColor : 'none')
                .attr('stroke-width', p.barStrokeWidth);

            if (p.barShowValue) {
                const anchor = cell.value >= 0 ? 'start' : 'end';
                const offset = cell.value >= 0 ? 4 : -4;
                barsG.append('text')
                    .attr('x', xVal + offset)
                    .attr('y', barY + barH / 2)
                    .attr('text-anchor', anchor)
                    .attr('dominant-baseline', 'middle')
                    .attr('font-size', p.barValueFontSize).attr('paint-order', 'stroke').attr('stroke', '#ffffff').attr('stroke-width', 3)
                    .attr('fill', '#000000')
                    .text(PC.fmtNum(cell.value, 2));
            }

            if (cell.ext) {
                const errColor = PlotErrorBar.resolveErrorColor(state.errBar, colorOf(colorKey));
                let xHi = xScale(cell.ext.upper);
                let xLo = xScale(cell.ext.lower);
                if (isLogX) {
                    if (!isFinite(xHi) || cell.ext.upper <= 0) xHi = yAxisXFinal;
                    if (!isFinite(xLo) || cell.ext.lower <= 0) xLo = yAxisXFinal;
                }
                if (!isFinite(xHi) || !isFinite(xLo)) return;
                BarCommon.drawErrorBar(barsG, {
                    xPx: 0,
                    yPx: barY + barH / 2,
                    barThickness: barH,
                    loPx: xLo,
                    hiPx: xHi,
                    valuePx: xVal,
                    capMode: (cell.ext && cell.ext.capMode) || state.errBar.showWhich,
                    isHorizontal: true,
                    errColor: errColor,
                    errWidth: state.errBar.errWidth,
                    capWidth: state.errBar.capWidth
                });
            }
        });

        if (!isLogX && axisCfg.x.breakEnable) {
            const xRange = xScale.range();
            if (xRange.length === 4) {
                const xLeft = Math.min(xRange[1], xRange[2]);
                const xRight = Math.max(xRange[1], xRange[2]);
                svg.append('rect')
                    .attr('class', 'axis-break-mask')
                    .attr('x', xLeft).attr('y', plotY)
                    .attr('width', xRight - xLeft).attr('height', plotH)
                    .attr('fill', '#ffffff').attr('pointer-events', 'none');
            }
        }

        const xTicks = PlotAxis.resolveTicks(axisCfg.x, xScale);
        let xTickValues = xTicks;
        if (!xTickValues) {
            xTickValues = xScale.ticks ? xScale.ticks() : null;
            if (!isLogX && axisCfg.x.breakEnable && xTickValues) {
                xTickValues = xTickValues.filter(t => !(t > axisCfg.x.breakFrom && t < axisCfg.x.breakTo));
            }
        }
        const xAxisFn = d3.axisBottom(xScale);
        if (xTickValues && xTickValues.length) xAxisFn.tickValues(xTickValues);
        const xAxisG = svg.append('g').attr('class', 'x-axis')
            .attr('transform', 'translate(0, ' + xAxisYFinal + ')')
            .call(xAxisFn);

        xAxisG.selectAll('.tick').attr('transform', d => {
            const x = Math.round(xScale(d)) + 0.5;
            return `translate(${x},0)`;
        });

        PlotAxis.applyAxis(xAxisG, axisCfg.x, 'bottom', xBreakPos);

        const yAxisFn = d3.axisLeft(yOuter);
        const yAxisG = svg.append('g').attr('class', 'y-axis')
            .attr('transform', 'translate(' + yAxisXFinal + ', 0)')
            .call(yAxisFn);

        yAxisG.selectAll('.tick').attr('transform', d => {
            const cy = Math.round(yOuter(d) + yOuter.bandwidth() / 2) + 0.5;
            return `translate(0,${cy})`;
        });

        PlotAxis.applyAxis(yAxisG, axisCfg.y, 'left');

        BarCommon.drawAxisTitles(svg, axisCfg, plotX, plotY, plotW, plotH, leftPad, bottomPad);

        PlotAxis.drawFrameAndRefLines(svg, {
            plotX, plotY, plotW, plotH,
            xScale: xScale,
            yScale: yOuter,
            axisCfg: axisCfg
        });

        // 轨道色条：分类轴=y，刻度在轴左侧 axisPos
        if (PlotAxis.drawColorBlocks && axisCfg.y.colorBlocks && axisCfg.y.colorBlocks.length) {
            PlotAxis.drawColorBlocks(svg, {
                key: 'y',
                colorBlocks: axisCfg.y.colorBlocks,
                categories: catVals,
                scale: yOuter,
                axisPos: yAxisXFinal,
                colorData: axisCfg.y.colorData,
                gap: 5
            });
        }

        if (p.showLegend && hasGroup && groupVals.length) {
            PC.drawLegendOverlay(svg, {
                p: p,
                items: groupVals.map(g => ({ name: g, percent: null })),
                colors: groupVals.map(g => colorOf(g)),
                shape: 'rect',
                labelFormatter: it => it.name
            });
        }
        PlotAxis.applyFontFamily(svg, p.fontFamily);
    }

    function drawChart(app) {
        const state = app.state;
        if (!state.data.length) { app.showTip(T.noData, 'error'); return; }
        if (!state.roles.x || !state.roles.y) { app.showTip(T.selectCols, 'error'); return; }

        const prepared = prepareData(app);
        if (!prepared.cells.length) { app.showTip(T.noValid, 'error'); return; }

        if ((state.barDirection || 'vertical') === 'horizontal') {
            drawHorizontal(app, prepared);
        } else {
            drawVertical(app, prepared);
        }

        app.exportSvgBtn.disabled = false;
        app.exportPngBtn.disabled = false;
        app.showTip(PlotI18N.t('drawDone'), 'success');
    }

    PlotApp.create({
        exportName: 'grouped_bar_chart',
        exampleData: PlotExamples.get('007'),
        importInfo: T.importInfo,
        stateExtra: BarCommon.createStateExtra(),

        syncLegendTitle: function (app) {
            const input = app.$('legendTitle');
            if (!app.state.legendTitleEdited && input) {
                input.value = app.state.roles.group || app.state.roles.x || '';
            }
        },

        setup: function (app) {
            BarCommon.fillRoleSelects(app, T.noGroup);
            injectStripForPanel(app);
            BarCommon.refreshAxisPanel(app);
            BarCommon.refreshErrorBarPanel(app);
            BarCommon.fillGroupOrderInput(app);
            BarCommon.bindRoleEvents(app, null, null, null);
        },

        onDataImported: function (app, res) {
            const state = app.state;
            state.columnTypes = res.columnTypes || {};
            const cats = res.headers.filter(h => state.columnTypes[h] === 'categorical' || state.columnTypes[h] === 'date');
            const nums = res.headers.filter(h => state.columnTypes[h] === 'numeric');
            state.roles.x = cats[0] || res.headers[0];
            state.roles.group = cats[1] || '';
            state.roles.y = nums[0] || res.headers[1] || res.headers[0];
            state.customColors = {};
            state.errBar.mode = 'none';
            state.errBar.lowerCol = '';
            state.errBar.upperCol = '';
            state.errBar.errCol = '';
            state.axis.x.titleEdited = false;
            state.axis.y.titleEdited = false;
            app.syncLegendTitle();
            BarCommon.syncAxisTitlesByDirection(app);
            BarCommon.fillRoleSelects(app, T.noGroup);
            BarCommon.fillGroupOrderInput(app);
            injectStripForPanel(app);
            BarCommon.refreshAxisPanel(app);
            BarCommon.refreshErrorBarPanel(app);
        },

        onReset: function (app) {
            const state = app.state;
            state.columnTypes = {};
            state.roles = { x: '', group: '', y: '' };
            state.customColors = {};
            state.errBar.mode = 'none';
            state.errBar.lowerCol = '';
            state.errBar.upperCol = '';
            state.errBar.errCol = '';
            state.axis = PlotAxis.defaultState();
            state.axis.x.titleEdited = false;
            state.axis.y.titleEdited = false;
            const goEl = app.$('groupOrder');
            if (goEl) goEl.value = '';
            BarCommon.fillRoleSelects(app, T.noGroup);
            injectStripForPanel(app);
            BarCommon.refreshAxisPanel(app);
            BarCommon.refreshErrorBarPanel(app);
        },

        onStateRestored: function (app) {
            BarCommon.fillRoleSelects(app, T.noGroup);
            injectStripForPanel(app);
            BarCommon.refreshAxisPanel(app);
            BarCommon.refreshErrorBarPanel(app);
            BarCommon.refreshGroupColors(app, T.colorEmpty);
        },

        refreshColors: function (app) {
            BarCommon.refreshGroupColors(app, T.colorEmpty);
        },

        drawChart: function (app) {
            drawChart(app);
        }
    });
})();