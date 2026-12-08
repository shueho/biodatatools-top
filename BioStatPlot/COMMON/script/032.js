(function () {
    'use strict';

    const PC = window.PlotCommon;
    const EN = PlotI18N.lang() === 'en';
    const PS = window.PlotShapes || null;

    const T = {
        noData: EN ? '❌ Please import data first' : '❌ 请先导入数据',
        selectCols: EN ? '❌ Please select a category column and at least one numeric column' : '❌ 请选择分类列并勾选至少一个数值列',
        noValid: EN ? '❌ Could not generate valid plot data' : '❌ 未能生成有效绘图数据',
        colorEmpty: EN ? 'Colors will be shown here after selecting columns' : '选择数据列后将在此处显示颜色',
        noDataPlaceholder: EN ? '— Please import data first —' : '— 请先导入数据 —',
        noNumeric: EN ? '— No numeric column —' : '— 没有数值列 —',
        unnamed: EN ? '(blank)' : '(空)',
        category: EN ? 'Category' : '分类',
        singleColorTip: EN ? 'All bubbles share one color; pick it above' : '统一色模式：所有气泡使用同一颜色，可在上方选择'
    };

    function makeExampleData() {
        const cols = ['Sample_A', 'Sample_B', 'Sample_C', 'Sample_D', 'Sample_E', 'Sample_F'];
        const rows = ['Gene_001', 'Gene_002', 'Gene_003', 'Gene_004',
            'Gene_005', 'Gene_006', 'Gene_007', 'Gene_008'];
        let seed = 20261209;
        const rnd = function () {
            seed = (seed * 1103515245 + 12345) % 2147483648;
            return seed / 2147483648;
        };
        const lines = [['Metabolite'].concat(cols).join('\t')];
        rows.forEach(function (r) {
            const vals = cols.map(function () {
                return (1 + rnd() * 27.5).toFixed(2);
            });
            lines.push([r].concat(vals).join('\t'));
        });
        return lines.join('\n');
    }

    const EX_DATA = makeExampleData();

    function textW(str, fs) {
        let w = 0;
        for (const ch of String(str)) {
            w += /[\u4e00-\u9fa5\uff00-\uffef]/.test(ch) ? 1 : 0.52;
        }
        return w * fs;
    }

    function ensureRoles(s) {
        if (!s.roles) s.roles = {};
        if (typeof s.roles.category !== 'string') s.roles.category = '';
        if (!Array.isArray(s.roles.values)) s.roles.values = [];
        if (['value', 'single'].indexOf(s.roles.colorBy) < 0) s.roles.colorBy = 'category';
        if (s.barDirection !== 'horizontal') s.barDirection = 'vertical';
    }

    function toggleSingleColor(app) {
        const wrap = app.$('singleColorWrap');
        if (!wrap) return;
        wrap.classList.toggle('hide', app.state.roles.colorBy !== 'single');
    }

    function roleSelects(app) {
        const s = app.state;
        ensureRoles(s);
        const xSel = app.$('xColSel');
        const box = app.$('yColsBox');
        const colorBy = app.$('colorBySel');
        if (colorBy) colorBy.value = s.roles.colorBy;
        toggleSingleColor(app);
        if (!xSel || !box) return;

        if (!s.headers.length) {
            xSel.innerHTML = '<option value="">' + T.noDataPlaceholder + '</option>';
            xSel.disabled = true;
            box.innerHTML = '<span style="color:#999;">' + T.noDataPlaceholder + '</span>';
            return;
        }
        xSel.disabled = false;
        const types = s.columnTypes || {};
        const cats = s.headers.filter(function (h) { return types[h] !== 'numeric'; });
        const catOpts = cats.length ? cats : s.headers;
        if (catOpts.indexOf(s.roles.category) < 0) s.roles.category = catOpts[0];
        xSel.innerHTML = catOpts.map(function (h) {
            return '<option value="' + PC.escapeHtml(h) + '"' +
                (h === s.roles.category ? ' selected' : '') + '>' + PC.escapeHtml(h) + '</option>';
        }).join('');
        xSel.value = s.roles.category;

        const nums = s.headers.filter(function (h) { return types[h] === 'numeric'; });
        if (!s.roles.values.length) s.roles.values = nums.slice();
        renderValueCheckboxes(app);
    }

    function renderValueCheckboxes(app) {
        const s = app.state;
        const box = app.$('yColsBox');
        if (!box) return;
        const types = s.columnTypes || {};
        const nums = s.headers.filter(function (h) { return types[h] === 'numeric'; });
        if (!nums.length) {
            box.innerHTML = '<span style="color:#999;">' + T.noNumeric + '</span>';
            return;
        }
        const chosen = s.roles.values || [];
        box.innerHTML = nums.map(function (h) {
            const on = chosen.indexOf(h) >= 0 ? ' checked' : '';
            return '<label><input type="checkbox" class="value-col-cb" value="' +
                PC.escapeHtml(h) + '"' + on + '> ' + PC.escapeHtml(h) + '</label>';
        }).join('');

        if (box._delegated) return;
        box._delegated = true;
        box.addEventListener('change', function (e) {
            if (!e.target.classList.contains('value-col-cb')) return;
            const st = app.state;
            st.roles.values = Array.from(box.querySelectorAll('.value-col-cb:checked'))
                .map(function (x) { return x.value; });
            st.customColors = {};
            refreshCategoryColors(app);
            if (st.currentSvg) app.drawChart();
        });
    }

    function buildModel(app) {
        const s = app.state;
        const catKey = s.roles.category;
        const cols = (s.roles.values || []).filter(Boolean);
        if (!catKey || !cols.length || !s.data.length) return null;

        const categories = [];
        const seen = new Set();
        s.data.forEach(function (row) {
            let label = row[catKey] == null ? '' : String(row[catKey]);
            if (!label) label = T.unnamed;
            let unique = label;
            let n = 2;
            while (seen.has(unique)) {
                unique = label + ' (' + n + ')';
                n++;
            }
            seen.add(unique);
            categories.push(unique);
        });

        const cells = [];
        let zMin = Infinity;
        let zMax = -Infinity;
        s.data.forEach(function (row, ri) {
            cols.forEach(function (k, ci) {
                const raw = parseFloat(row[k]);
                const v = isFinite(raw) && raw >= 0 ? raw : 0;
                if (v < zMin) zMin = v;
                if (v > zMax) zMax = v;
                cells.push({ ri: ri, ci: ci, category: categories[ri], column: k, value: v });
            });
        });
        if (!isFinite(zMin)) { zMin = 0; zMax = 1; }
        if (zMax === zMin) zMax = zMin + 1;
        return { categories: categories, columns: cols, cells: cells, zMin: zMin, zMax: zMax };
    }

    function colorKeys(app, model) {
        const s = app.state;
        if (s.roles.colorBy === 'single') return [];
        return s.roles.colorBy === 'value' ? model.columns : model.categories;
    }

    function refreshCategoryColors(app) {
        const container = app.$('colorAssignContainer');
        if (!container) return;
        const s = app.state;
        const model = buildModel(app);
        if (s.roles.colorBy === 'single') {
            container.innerHTML = '<div class="color-assign-empty">' + T.singleColorTip + '</div>';
            return;
        }
        const keys = model ? colorKeys(app, model) : [];
        if (!keys.length) {
            container.innerHTML = '<div class="color-assign-empty">' + T.colorEmpty + '</div>';
            return;
        }
        const base = app.resolvePaletteColors(keys.length);
        PC.renderColorAssignment(container, {
            items: keys.map(function (k, i) {
                return { name: k, color: s.customColors[k] || base[i] };
            }),
            onChange: function (idx, c) {
                s.customColors[keys[idx]] = c;
                if (s.currentSvg) app.drawChart();
            },
            onResetAll: function () {
                s.customColors = {};
                refreshCategoryColors(app);
                if (s.currentSvg) app.drawChart();
            }
        });
    }

    function refreshAxisPanel(app) {
        const s = app.state;
        PlotAxis.renderFor(app, {
            axisTypes: { x: 'category', y: 'category' },
            showDirection: true,
            direction: s.barDirection || 'vertical',
            syncTitles: syncAxisTitles
        });
    }

    function syncAxisTitles(app) {
        const s = app.state;
        if (!s.axis) return;
        if (!s.axis.x.titleEdited) s.axis.x.titleContent = '';
        if (!s.axis.y.titleEdited) s.axis.y.titleContent = '';
    }

    function readBubbleParams(app) {
        const num = function (id, fb, min, max) {
            const el = app.$(id);
            if (!el) return fb;
            const v = parseFloat(el.value);
            if (!isFinite(v)) return fb;
            return Math.max(min, Math.min(max, v));
        };
        const colorEl = app.$('bubbleStrokeColor');
        const shapeEl = app.$('bubbleShape');
        const scaleEl = app.$('sizeScale');
        const legendChk = app.$('showSizeLegend');
        const legendTitleEl = app.$('sizeLegendTitle');
        const legendValuesEl = app.$('sizeLegendValues');
        const legendBoldEl = app.$('sizeLegendBold');
        const legendItalicEl = app.$('sizeLegendItalic');
        const legendColorEl = app.$('sizeLegendColor');
        const legendStrokeColorEl = app.$('sizeLegendStrokeColor');
        const readValues = function (el) {
            if (!el) return [];
            return String(el.value || '').split(/[\s,;，、]+/)
                .map(function (t) { return parseFloat(t); })
                .filter(function (v) { return isFinite(v); })
                .slice(0, 12);
        };
        return {
            shape: shapeEl ? shapeEl.value : 'circle',
            minSize: num('bubbleMinSize', 6, 2, 120),
            maxSize: num('bubbleMaxSize', 40, 2, 160),
            alpha: num('bubbleAlpha', 1, 0.05, 1),
            strokeColor: colorEl ? colorEl.value : '#333333',
            strokeWidth: num('bubbleStrokeWidth', 0, 0, 8),
            scaleType: scaleEl ? scaleEl.value : 'sqrt',
            showLegend: legendChk ? !!legendChk.checked : true,
            legendTitle: legendTitleEl ? String(legendTitleEl.value || '').trim() : '',
            legendValues: readValues(legendValuesEl),
            legendBold: legendBoldEl ? !!legendBoldEl.checked : false,
            legendItalic: legendItalicEl ? !!legendItalicEl.checked : false,
            legendColor: legendColorEl ? legendColorEl.value : '#8c9196',
            legendStrokeColor: legendStrokeColorEl ? legendStrokeColorEl.value : '#333333',
            legendStrokeWidth: num('sizeLegendStrokeWidth', 0, 0, 8),
            legendFontSize: num('sizeLegendFontSize', 13, 6, 36)
        };
    }

    function appendMarker(parent, opts) {
        const shapeId = opts.shape || 'circle';
        const hollow = !!(PS && PS.isHollow(shapeId));
        const usePath = shapeId !== 'circle' && PS && PS.buildSymbolPath;
        const r = Math.max(0.2, opts.r);
        let el;
        let baseScale = 1;
        if (usePath) {
            el = parent.append('path')
                .attr('d', PS.buildSymbolPath(shapeId, r * 2))
                .attr('data-cx', opts.x)
                .attr('data-cy', opts.y);
            baseScale = markerScale(el.node(), r);
            el.attr('data-base-scale', baseScale)
                .attr('transform', 'translate(' + opts.x + ',' + opts.y + ') scale(' + baseScale + ')');
        } else {
            el = parent.append('circle')
                .attr('cx', opts.x)
                .attr('cy', opts.y)
                .attr('r', r);
        }
        el.attr('data-base-r', r);
        const sw = (opts.strokeWidth || 0) / baseScale;
        if (hollow) {
            el.attr('fill', 'none')
                .attr('stroke', opts.strokeWidth > 0 ? opts.strokeColor : opts.color)
                .attr('stroke-width', Math.max(1.2, sw))
                .attr('stroke-opacity', opts.alpha == null ? 1 : opts.alpha);
        } else {
            el.attr('fill', opts.color)
                .attr('fill-opacity', opts.alpha == null ? 1 : opts.alpha)
                .attr('stroke', opts.strokeWidth > 0 ? opts.strokeColor : 'none')
                .attr('stroke-width', sw);
        }
        return el;
    }

    function markerScale(node, r) {
        if (!node || !node.getBBox) return 1;
        let bb;
        try { bb = node.getBBox(); } catch (e) { return 1; }
        if (!bb || (!bb.width && !bb.height)) return 1;
        const ext = Math.max(
            Math.abs(bb.x), Math.abs(bb.y),
            Math.abs(bb.x + bb.width), Math.abs(bb.y + bb.height)
        );
        return ext > 0 ? r / ext : 1;
    }

    function fillShapeSelect() {
        const sel = document.getElementById('bubbleShape');
        if (!sel || !PS || !PS.SHAPES || sel.options.length) return;
        const lang = EN ? 'en' : 'zh';
        sel.innerHTML = PS.SHAPES.map(function (sp) {
            return '<option value="' + sp.id + '">' + (sp[lang] || sp.zh) + '</option>';
        }).join('');
        sel.value = 'circle';
    }

    function installFixedSizeZoom(canvas, bubblesG) {
        const node = canvas.node;
        d3.select(node).on('wheel.zoom', null);
        node.addEventListener('wheel', function (event) {
            event.preventDefault();
            const rect = node.getBoundingClientRect();
            const px = event.clientX - rect.left;
            const py = event.clientY - rect.top;
            const factor = Math.pow(1.0015, -event.deltaY);
            const before = canvas.view.k;
            canvas.zoomAt(px, py, factor);
            const k = canvas.view.k;
            if (k === before) return;
            bubblesG.selectAll('circle[data-base-r]').attr('r', function () {
                return parseFloat(this.getAttribute('data-base-r')) / k;
            });
            bubblesG.selectAll('path[data-base-r]').attr('transform', function () {
                const s = parseFloat(this.getAttribute('data-base-scale')) || 1;
                return 'translate(' + this.getAttribute('data-cx') + ',' +
                    this.getAttribute('data-cy') + ') scale(' + (s / k) + ')';
            });
        }, { passive: false });
    }

    function drawSizeLegend(parent, opts) {
        const fs = opts.fontSize;
        const values = (opts.values || []).slice();
        const n = values.length;
        const title = opts.title || '';
        const titleFs = fs + 2;
        const gap = Math.max(4, Math.round(fs * 0.55));
        const radii = values.map(function (v) { return opts.radius(v); });
        let maxR = 0;
        radii.forEach(function (r) { maxR = Math.max(maxR, r); });

        const headH = title ? titleFs + 10 : 6;
        let sumD = 0;
        radii.forEach(function (r) { sumD += r * 2; });
        const avail = opts.maxH - headH - gap * Math.max(0, n - 1) - 6;
        let scale = 1;
        if (sumD > avail && sumD > 0) scale = Math.max(0.25, avail / sumD);
        const rs = radii.map(function (r) { return r * scale; });
        let bodyH = 0;
        rs.forEach(function (r, i) { bodyH += r * 2 + (i < n - 1 ? gap : 0); });
        const boxH = headH + bodyH + 6;

        let maxValW = 0;
        values.forEach(function (v) {
            maxValW = Math.max(maxValW, textW(PC.fmtNum(v, 3), fs));
        });
        const titleW = title ? textW(title, titleFs) : 0;
        const boxW = Math.max(titleW + 8, maxR * 2 + maxValW + 22);
        const boxX = opts.x;
        const cx = boxX + maxR + 4;
        const canvasH = opts.canvasH;
        const off = opts.offset || { dx: 0, dy: 0 };

        const g = parent.append('g')
            .attr('class', 'bubble-size-legend')
            .attr('transform', 'translate(' + off.dx + ',' + off.dy + ')')
            .datum({ dx: off.dx, dy: off.dy });

        const y = Math.max(4, Math.min(opts.y + (opts.maxH - boxH) / 2, canvasH - boxH - 4));

        g.append('rect')
            .attr('class', 'legend-hit')
            .attr('x', boxX - 6).attr('y', y)
            .attr('width', boxW + 12).attr('height', boxH)
            .attr('fill', 'transparent').attr('pointer-events', 'all');
        if (title) {
            g.append('text')
                .attr('x', boxX).attr('y', y + titleFs + 2)
                .attr('font-size', titleFs)
                .attr('font-weight', opts.bold ? 'bold' : 'normal')
                .attr('font-style', opts.italic ? 'italic' : 'normal')
                .attr('fill', '#222')
                .text(title);
        }

        const valueX = cx + maxR + 16;
        let cursor = y + headH;
        values.forEach(function (v, i) {
            const r = rs[i];
            const cy = cursor + r;
            cursor = cy + r + gap;
            appendMarker(g, {
                shape: opts.shape,
                x: cx, y: cy, r: Math.max(0.8, r),
                color: opts.color,
                alpha: 1,
                strokeColor: opts.strokeColor,
                strokeWidth: opts.strokeWidth
            });
            g.append('text')
                .attr('x', valueX).attr('y', cy + fs * 0.35)
                .attr('font-size', fs)
                .attr('font-weight', opts.bold ? 'bold' : 'normal')
                .attr('font-style', opts.italic ? 'italic' : 'normal')
                .attr('fill', '#333')
                .text(PC.fmtNum(v, 3));
        });

        const st = opts.state;
        g.style('cursor', 'move');
        g.call(d3.drag()
            .on('start', function (event) {
                if (event.sourceEvent) event.sourceEvent.stopPropagation();
                g.raise();
            })
            .on('drag', function (event) {
                const d = g.datum();
                const k = opts.viewK ? Math.max(0.2, opts.viewK()) : 1;
                d.dx += event.dx / k;
                d.dy += event.dy / k;
                if (st) st.sizeLegendOffset = { dx: d.dx, dy: d.dy };
                g.attr('transform', 'translate(' + d.dx + ',' + d.dy + ')');
            }));

        return g;
    }

    function drawChart(app) {
        const s = app.state;
        app.toolbarTip.textContent = '';

        if (!s.data.length) { app.showTip('msgTip3', T.noData, 'error'); return; }
        const model = buildModel(app);
        if (!model) { app.showTip('msgTip3', T.selectCols, 'error'); return; }

        const p = PC.readCommonParams(app, { width: 800, height: 600 });
        const axisCfg = s.axis;
        axisCfg.x.fontFamily = p.fontFamily;
        axisCfg.y.fontFamily = p.fontFamily;
        const b = readBubbleParams(app);

        const vertical = s.barDirection !== 'horizontal';
        const xLabels = vertical ? model.columns : model.categories;
        const yLabels = vertical ? model.categories : model.columns;
        const keys = colorKeys(app, model);
        const baseColors = app.resolvePaletteColors(Math.max(1, keys.length));
        const singleEl = app.$('bubbleSingleColor');
        const singleColor = singleEl ? singleEl.value : '#4e79a7';
        const colorOf = function (key) {
            if (s.roles.colorBy === 'single') return singleColor;
            const i = keys.indexOf(key);
            return s.customColors[key] || baseColors[i] || baseColors[0] || '#4e79a7';
        };

        let legendValues = [];
        b.legendValues.forEach(function (v) {
            const r = Math.round(v * 1e6) / 1e6;
            if (legendValues.indexOf(r) < 0) legendValues.push(r);
        });
        let autoFilled = false;
        if (!legendValues.length) {
            legendValues = [Math.round(model.zMin * 1e6) / 1e6, Math.round(model.zMax * 1e6) / 1e6];
            autoFilled = true;
            const lv = app.$('sizeLegendValues');
            if (lv) lv.value = PC.fmtNum(model.zMin, 2) + ', ' + PC.fmtNum(model.zMax, 2);
        }
        if (autoFilled && legendValues[0] === legendValues[1]) legendValues = [legendValues[0]];
        const legendDomain = [model.zMin, model.zMax > model.zMin ? model.zMax : model.zMin + 1];

        const radius = (b.scaleType === 'linear' ? d3.scaleLinear() : d3.scaleSqrt())
            .domain(legendDomain)
            .range([b.minSize / 2, b.maxSize / 2])
            .clamp(true);
        const maxR = radius(legendDomain[1]);

        const fX = axisCfg.x.tickValueShow ? axisCfg.x.tickFontSize : 0;
        const fY = axisCfg.y.tickValueShow ? axisCfg.y.tickFontSize : 0;
        const xTitleFont = (axisCfg.x.titleShow && axisCfg.x.titleContent) ? axisCfg.x.titleFontSize + 8 : 0;
        const yTitleFont = (axisCfg.y.titleShow && axisCfg.y.titleContent) ? axisCfg.y.titleFontSize + 8 : 0;
        let maxXText = 0;
        let maxYText = 0;
        xLabels.forEach(function (t) { maxXText = Math.max(maxXText, textW(String(t), fX)); });
        yLabels.forEach(function (t) { maxYText = Math.max(maxYText, textW(String(t), fY)); });

        let maxValW = 0;
        if (b.showLegend) {
            legendValues.forEach(function (v) {
                maxValW = Math.max(maxValW, textW(PC.fmtNum(v, 3), b.legendFontSize));
            });
        }
        const legendW = b.showLegend
            ? Math.max(textW(b.legendTitle, b.legendFontSize + 2) + 8, maxR * 2 + maxValW + 26) + b.legendStrokeWidth
            : 0;

        const margin = 20;
        const leftPad = Math.min(280, Math.max(46, maxYText + 20 + yTitleFont)) + maxR;
        const rightPad = 16 + maxR + legendW + 12;
        const topPad = 20 + maxR;
        const areaW = p.width - 2 * margin;
        const areaH = p.height - 2 * margin;
        const plotX = margin + leftPad;
        const plotY = margin + topPad;
        const plotW = Math.max(30, areaW - leftPad - rightPad);
        const stepX = plotW / Math.max(1, xLabels.length);
        const rotateX = fX > 0 && stepX < maxXText * 1.15 + 8;
        const bottomPad = Math.min(220, Math.max(42, maxXText + 18 + xTitleFont) + (rotateX ? maxXText * 0.6 : 0)) + maxR;
        const plotH = Math.max(30, areaH - topPad - bottomPad);

        const xScale = d3.scalePoint().domain(xLabels).range([plotX, plotX + plotW]).padding(0.5);
        const yDomain = yLabels.slice().reverse();
        const yScale = d3.scalePoint().domain(yDomain).range([plotY + plotH, plotY]).padding(0.5);

        const canvas = PlotCanvas.create(app.chartPreview, {
            width: p.width, height: p.height,
            fontFamily: p.fontFamily, border: p.showCanvasBorder
        });
        const svg = canvas.root;
        s.currentSvg = canvas.node;

        if (axisCfg.x.gridShow) {
            const gx = svg.append('g').attr('class', 'grid grid-x');
            xLabels.forEach(function (lab) {
                const x = Math.round(xScale(lab)) + 0.5;
                gx.append('line')
                    .attr('x1', x).attr('x2', x)
                    .attr('y1', plotY).attr('y2', plotY + plotH)
                    .attr('stroke', axisCfg.x.gridColor)
                    .attr('stroke-dasharray', axisCfg.x.gridDash)
                    .attr('stroke-width', 1);
            });
        }
        if (axisCfg.y.gridShow) {
            const gy = svg.append('g').attr('class', 'grid grid-y');
            yLabels.forEach(function (lab) {
                const y = Math.round(yScale(lab)) + 0.5;
                gy.append('line')
                    .attr('x1', plotX).attr('x2', plotX + plotW)
                    .attr('y1', y).attr('y2', y)
                    .attr('stroke', axisCfg.y.gridColor)
                    .attr('stroke-dasharray', axisCfg.y.gridDash)
                    .attr('stroke-width', 1);
            });
        }

        const bubblesG = svg.append('g').attr('class', 'bubbles');
        model.cells.forEach(function (d) {
            const cx = xScale(vertical ? d.column : d.category);
            const cy = yScale(vertical ? d.category : d.column);
            if (!isFinite(cx) || !isFinite(cy)) return;
            const r = radius(d.value);
            const key = s.roles.colorBy === 'value' ? d.column : d.category;
            const el = appendMarker(bubblesG, {
                shape: b.shape,
                x: cx, y: cy, r: r,
                color: colorOf(key),
                alpha: b.alpha,
                strokeColor: b.strokeColor,
                strokeWidth: b.strokeWidth
            });
            el.append('title').text(
                (s.roles.category || T.category) + ': ' + d.category + '\n' +
                d.column + ': ' + d.value
            );
        });

        const xAxisG = svg.append('g').attr('class', 'x-axis')
            .attr('transform', 'translate(0,' + (plotY + plotH) + ')')
            .call(d3.axisBottom(xScale).tickValues(xLabels));
        xAxisG.selectAll('.tick').attr('transform', function (d) {
            return 'translate(' + (Math.round(xScale(d)) + 0.5) + ',0)';
        });
        PlotAxis.applyAxis(xAxisG, axisCfg.x, 'bottom');
        if (rotateX) {
            xAxisG.selectAll('.tick text')
                .attr('transform', 'rotate(-40)')
                .attr('text-anchor', 'end')
                .attr('dx', '-6')
                .attr('dy', '4');
        }

        const yAxisG = svg.append('g').attr('class', 'y-axis')
            .attr('transform', 'translate(' + plotX + ',0)')
            .call(d3.axisLeft(yScale).tickValues(yLabels));
        yAxisG.selectAll('.tick').attr('transform', function (d) {
            return 'translate(0,' + (Math.round(yScale(d)) + 0.5) + ')';
        });
        PlotAxis.applyAxis(yAxisG, axisCfg.y, 'left');

        BarCommon.drawAxisTitles(svg, axisCfg, plotX, plotY, plotW, plotH, leftPad, bottomPad);
        PlotAxis.drawFrameAndRefLines(svg, {
            plotX: plotX, plotY: plotY, plotW: plotW, plotH: plotH,
            xScale: xScale, yScale: yScale, axisCfg: axisCfg
        });
        PlotAxis.applyFontFamily(svg, p.fontFamily);

        if (b.showLegend) {
            drawSizeLegend(svg, {
                x: plotX + plotW + 20,
                y: plotY + 6,
                maxH: plotH,
                canvasH: p.height,
                values: legendValues,
                radius: radius,
                fontSize: b.legendFontSize,
                title: b.legendTitle,
                color: b.legendColor,
                strokeColor: b.legendStrokeColor,
                strokeWidth: b.legendStrokeWidth,
                shape: b.shape,
                bold: b.legendBold,
                italic: b.legendItalic,
                offset: s.sizeLegendOffset || { dx: 0, dy: 0 },
                state: s,
                viewK: function () { return canvas.view.k; }
            });
        }

        installFixedSizeZoom(canvas, bubblesG);

        app.exportSvgBtn.disabled = false;
        app.exportPngBtn.disabled = false;
        app.showTip('msgTip3', PlotI18N.t('drawDone'), 'success');
    }

    PlotApp.create({
        exportName: 'bubble_matrix',
        exampleData: EX_DATA,
        importInfo: EN
            ? 'Must include a header row with a <strong>category column</strong> and at least one <strong>numeric column</strong>. Each selected numeric column becomes one bubble column.'
            : '需包含表头，至少有一列<b>分类列</b>与一列<b>数值列</b>；勾选的每个数值列会生成一列气泡。',

        stateExtra: (function () {
            const base = BarCommon.createStateExtra();
            base.roles = { category: '', values: [], colorBy: 'category' };
            return base;
        })(),

        refreshColors: function (app) {
            refreshCategoryColors(app);
        },

        setup: function (app) {
            const s = app.state;
            fillShapeSelect();
            ensureRoles(s);
            syncAxisTitles(app);
            refreshAxisPanel(app);
            roleSelects(app);

            const xSel = app.$('xColSel');
            const colorBy = app.$('colorBySel');
            if (xSel) xSel.addEventListener('change', function () {
                s.roles.category = xSel.value;
                s.customColors = {};
                refreshCategoryColors(app);
                if (s.currentSvg) app.drawChart();
            });
            if (colorBy) colorBy.addEventListener('change', function () {
                s.roles.colorBy = colorBy.value;
                s.customColors = {};
                toggleSingleColor(app);
                refreshCategoryColors(app);
                if (s.currentSvg) app.drawChart();
            });
        },

        onDataImported: function (app, res) {
            const s = app.state;
            s.columnTypes = res.columnTypes || {};
            const types = s.columnTypes;
            const nums = res.headers.filter(function (h) { return types[h] === 'numeric'; });
            const cats = res.headers.filter(function (h) { return types[h] !== 'numeric'; });
            s.roles.category = cats[0] || res.headers[0] || '';
            s.roles.values = nums.slice();
            s.roles.colorBy = 'category';
            s.barDirection = 'vertical';
            s.sizeLegendOffset = { dx: 0, dy: 0 };
            s.customColors = {};
            if (s.axis) {
                s.axis.x.titleEdited = false;
                s.axis.y.titleEdited = false;
            }
            syncAxisTitles(app);
            roleSelects(app);
            refreshAxisPanel(app);
            refreshCategoryColors(app);
            const m0 = buildModel(app);
            const lv = app.$('sizeLegendValues');
            if (lv) lv.value = m0 ? PC.fmtNum(m0.zMin, 2) + ', ' + PC.fmtNum(m0.zMax, 2) : '';
        },

        onReset: function (app) {
            const s = app.state;
            s.columnTypes = {};
            s.roles = { category: '', values: [], colorBy: 'category' };
            s.barDirection = 'vertical';
            s.sizeLegendOffset = { dx: 0, dy: 0 };
            s.customColors = {};
            s.axis = PlotAxis.defaultState();
            const lv = app.$('sizeLegendValues');
            const lb = app.$('sizeLegendBold');
            const li = app.$('sizeLegendItalic');
            if (lv) lv.value = '';
            if (lb) lb.checked = false;
            if (li) li.checked = false;
            syncAxisTitles(app);
            roleSelects(app);
            refreshAxisPanel(app);
            refreshCategoryColors(app);
        },

        onStateRestored: function (app) {
            ensureRoles(app.state);
            roleSelects(app);
            refreshAxisPanel(app);
            refreshCategoryColors(app);
        },

        drawChart: function (app) {
            drawChart(app);
        }
    });
})();
