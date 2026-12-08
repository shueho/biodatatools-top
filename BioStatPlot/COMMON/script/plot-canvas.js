(function (global) {
    'use strict';

    let _styleInjected = false;

    function injectStyle() {
        if (_styleInjected) return;
        _styleInjected = true;
        const s = document.createElement('style');
        s.id = 'plot-canvas-resize-style';
        s.textContent = `
.plot-resize-frame{position:absolute;pointer-events:none;z-index:20;}
.plot-resize-handle{position:absolute;pointer-events:auto;background:transparent;
    transition:background .15s;}
.plot-resize-handle:hover{background:rgba(31,64,104,.18);}
.plot-resize-handle-e{right:0;top:0;width:9px;height:100%;cursor:ew-resize;}
.plot-resize-handle-w{left:0;top:0;width:9px;height:100%;cursor:ew-resize;}
.plot-resize-handle-n{left:0;top:0;height:9px;width:100%;cursor:ns-resize;}
.plot-resize-handle-s{bottom:0;left:0;height:9px;width:100%;cursor:ns-resize;}
.plot-resize-handle-se{right:-6px;bottom:-6px;width:12px;height:12px;
    cursor:nwse-resize;background:rgba(31,64,104,.55);
    border:1px solid #fff;border-radius:2px;
    box-shadow:0 1px 3px rgba(0,0,0,.2);}
.plot-resize-handle-se:hover{background:rgba(31,64,104,.85);}
.plot-resize-handle-sw{left:-6px;bottom:-6px;width:12px;height:12px;
    cursor:pointer;background:rgba(31,64,104,.55);
    border:1px solid #fff;border-radius:2px;
    box-shadow:0 1px 3px rgba(0,0,0,.2);}
.plot-resize-handle-sw:hover{background:rgba(31,64,104,.85);}
.plot-resize-badge{position:absolute;right:16px;bottom:16px;
    background:rgba(31,64,104,.85);color:#fff;font:12px/1.4 monospace;
    padding:3px 8px;border-radius:4px;pointer-events:none;opacity:0;
    transition:opacity .15s;white-space:nowrap;}
.plot-resize-frame.dragging .plot-resize-badge{opacity:1;}
.plot-area-frame{position:absolute;pointer-events:none;z-index:19;
    border:1px dashed #c2740a;
    box-shadow:0 0 0 1px rgba(255,255,255,.7) inset;}
.plot-area-frame.hidden{display:none;}
.plot-area-chip{position:absolute;left:20px;top:5px;height:19px;
    display:flex;align-items:center;gap:4px;
    padding:0 7px;border-radius:3px;
    background:rgba(194,116,10,.92);color:#fff;
    font:11px/1 monospace;white-space:nowrap;
    cursor:move;pointer-events:auto;user-select:none;}
.plot-area-chip:hover{background:rgba(194,116,10,1);}
.plot-area-handle{position:absolute;pointer-events:auto;
    width:11px;height:11px;background:#fff;
    border:1.5px solid #c2740a;border-radius:2px;
    box-shadow:0 1px 2px rgba(0,0,0,.15);}
.plot-area-handle:hover{background:#f6d9ab;}
.plot-area-handle-nw{left:5px;top:5px;cursor:nwse-resize;}
.plot-area-handle-ne{right:5px;top:5px;cursor:nesw-resize;}
.plot-area-handle-sw{left:5px;bottom:5px;cursor:nesw-resize;}
.plot-area-handle-se{right:5px;bottom:5px;cursor:nwse-resize;}
.plot-area-handle-n{left:50%;top:4px;width:18px;height:8px;margin-left:-9px;cursor:ns-resize;}
.plot-area-handle-s{left:50%;bottom:4px;width:18px;height:8px;margin-left:-9px;cursor:ns-resize;}
.plot-area-handle-w{left:4px;top:50%;width:8px;height:18px;margin-top:-9px;cursor:ew-resize;}
.plot-area-handle-e{right:4px;top:50%;width:8px;height:18px;margin-top:-9px;cursor:ew-resize;}
.plot-canvas-resizing{
    align-items:start!important;justify-content:start!important;
    justify-items:start!important;align-content:start!important;
    text-align:left!important;
}
.plot-tool-sidebar{position:absolute;left:6px;top:6px;
    display:flex;flex-direction:column;gap:6px;z-index:30;}
.plot-tool-btn{display:inline-flex;align-items:center;justify-content:center;
    width:30px;height:28px;padding:0;margin:0;
    border:1px solid #c8d0d8;border-radius:4px;background:#fff;
    color:#1f4068;cursor:pointer;font-size:15px;line-height:1;
    font-family:inherit;vertical-align:middle;}
.plot-tool-btn:hover{background:#eef3f8;border-color:#1f4068;}
.plot-tool-btn.active{background:#1f4068;color:#fff;border-color:#1f4068;}
.plot-bg-panel{position:fixed;z-index:9200;width:214px;background:#fff;
    border:1px solid #c8d0d8;border-radius:6px;
    box-shadow:0 10px 30px rgba(8,41,45,.18);
    padding:10px 12px;font:13px/1.4 "Segoe UI","Microsoft YaHei",sans-serif;}
.plot-bg-panel-title{font-weight:700;color:#1f4068;margin-bottom:8px;font-size:12.5px;}
.plot-bg-row{display:flex;align-items:center;gap:8px;margin:7px 0;}
.plot-bg-row label{flex:0 0 52px;color:#444;}
.plot-bg-row input[type=color]{width:38px;height:26px;padding:0;cursor:pointer;
    border:1px solid #c8d0d8;border-radius:3px;background:#fff;}
.plot-bg-row input[type=range]{flex:1;min-width:0;accent-color:#1f4068;}
.plot-bg-val{flex:0 0 38px;text-align:right;font-family:monospace;color:#444;}
.plot-bg-actions{display:flex;gap:6px;margin-top:10px;}
.plot-bg-actions button{flex:1;padding:5px 0;border:1px solid #c8d0d8;
    border-radius:4px;background:#fff;cursor:pointer;font:inherit;color:#1f4068;}
.plot-bg-actions button:hover{background:#eef3f8;border-color:#1f4068;}
`;
        document.head.appendChild(s);
    }

    function hexToRgba(hex, alpha) {
        const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim());
        if (!m) return null;
        const n = parseInt(m[1], 16);
        const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
        if (alpha >= 1) return 'rgb(' + r + ',' + g + ',' + b + ')';
        return 'rgba(' + r + ',' + g + ',' + b + ',' + (Math.round(alpha * 100) / 100) + ')';
    }

    function getCanvasBackground(app) {
        const s = (app && app.state && app.state.canvasBackground) || null;
        return {
            color: (s && s.color) || '#ffffff',
            alpha: s && typeof s.alpha === 'number' ? s.alpha : 1
        };
    }

    function numById(id, fb) {
        const el = document.getElementById(id);
        if (!el) return fb;
        const v = parseFloat(el.value);
        return isFinite(v) ? v : fb;
    }

    function sizeText(w, h) {
        return Math.round(w) + ' × ' + Math.round(h);
    }

    function setInput(id, value) {
        const el = document.getElementById(id);
        if (!el) return;
        el.value = value;
    }

    function injectCanvasInfoBox(container) {
        if (!container || !container.parentNode) return;
        if (document.getElementById('canvasInfoBox')) return;

        const isEn = (global.PlotI18N && typeof PlotI18N.lang === 'function')
            ? PlotI18N.lang() === 'en'
            : window.location.pathname.indexOf('/en/') >= 0;

        const text = isEn
            ? '<strong>Tip:</strong> The dashed frame is the export area — exported SVG / PNG matches it exactly. <strong>Drag any edge</strong> to resize the canvas (the chart stays put). Use the <strong>buttons on the left of the preview</strong>: <em>frame</em> to show / hide the chart frame, <em>center</em> to center the chart, <em>fill</em> to fill the canvas, <em>board</em> to set background color &amp; opacity; then drag its handles to resize or reposition it. <strong>Scroll to zoom</strong>, drag blank space to pan. <strong>Drag the legend</strong> to move it, <strong>scroll over it</strong> to resize it.'
            : '<strong>提示：</strong>虚线框内即导出范围，导出的 SVG / PNG 与框内画面完全一致。<strong>拖动上/下/左/右边界</strong>可调整画布大小，图形位置不变；用<strong>预览框左侧的方块按钮</strong>可显示/隐藏图形框、图形居中、图形铺满、设置画板背景颜色与透明度，再拖动手柄调整图形大小与位置；<strong>滚轮缩放</strong>，空白处拖动平移；若图表含图例，可<strong>拖动图例</strong>调整位置，在图例上<strong>滚动滚轮</strong>可缩放图例。';

        const box = document.createElement('div');
        box.id = 'canvasInfoBox';
        box.className = 'info-box';
        box.style.marginTop = '10px';
        box.innerHTML = text;
        container.parentNode.insertBefore(box, container.nextSibling);
    }

    function create(container, opts) {
        opts = opts || {};
        const app = global.PlotApp && global.PlotApp.current;
        const saved = (app && app.state && app.state.canvasView) || null;

        const plotW = Math.max(40, Number(opts.width) || 700);
        const plotH = Math.max(40, Number(opts.height) || 600);
        const minPlotW = Math.max(40, Number(opts.minPlotW) || 40);
        const minPlotH = Math.max(40, Number(opts.minPlotH) || 40);
        let plotX = (opts.plotX !== undefined && opts.plotX !== null)
            ? Number(opts.plotX) : numById('plotX', 0);
        let plotY = (opts.plotY !== undefined && opts.plotY !== null)
            ? Number(opts.plotY) : numById('plotY', 0);
        if (!isFinite(plotX)) plotX = 0;
        if (!isFinite(plotY)) plotY = 0;

        let canvasW = Math.max(40, Number(opts.canvasWidth) || numById('chartWidth', plotW));
        let canvasH = Math.max(40, Number(opts.canvasHeight) || numById('chartHeight', plotH));

        const fontFamily = opts.fontFamily || 'Times New Roman';
        const bgInit = getCanvasBackground(app);
        const background = hexToRgba(bgInit.color, bgInit.alpha) || opts.background || '#ffffff';
        const showBorder = opts.border !== false;

        if (container.classList) container.classList.remove('plot-canvas-resizing');

        const svg = d3.select(container).html('')
            .append('svg')
            .attr('width', canvasW)
            .attr('height', canvasH)
            .attr('viewBox', '0 0 ' + canvasW + ' ' + canvasH)
            .attr('xmlns', 'http://www.w3.org/2000/svg')
            .style('background', background)
            .style('font-family', fontFamily)
            .style('max-width', 'none')
            .style('flex', '0 0 auto')
            .style('height', canvasH + 'px')
            .style('overflow', 'hidden')
            .style('cursor', 'grab')
            .style('touch-action', 'none');

        if (showBorder) {
            svg.append('rect')
                .attr('class', 'canvas-border')
                .attr('x', 0.5).attr('y', 0.5)
                .attr('width', Math.max(0, canvasW - 1))
                .attr('height', Math.max(0, canvasH - 1))
                .attr('fill', 'none')
                .attr('stroke', '#c0c8d4')
                .attr('stroke-width', 1)
                .attr('stroke-dasharray', '4 3')
                .attr('pointer-events', 'none');
        }

        const viewport = svg.append('g').attr('class', 'viewport');
        const stage = viewport.append('g')
            .attr('class', 'plot-stage')
            .attr('transform', 'translate(' + plotX + ',' + plotY + ')');

        const svgNode = svg.node();

        const savedOffset = (app && app.state && app.state.canvasOffset) || null;
        if (savedOffset && (savedOffset.x || savedOffset.y)) {
            applyOffset(savedOffset.x, savedOffset.y);
        }

        const view = {
            x: saved ? (saved.x || 0) : 0,
            y: saved ? (saved.y || 0) : 0,
            k: saved ? (saved.k || 1) : 1,
            minK: 0.2,
            maxK: 8
        };

        function persist() {
            if (app && app.state) {
                app.state.canvasView = { x: view.x, y: view.y, k: view.k };
            }
        }

        let syncOverlay = function () {};

        function applyView() {
            viewport.attr('transform', 'translate(' + view.x + ',' + view.y + ') scale(' + view.k + ')');
            persist();
            syncOverlay();
        }

        function resetView() {
            view.x = 0;
            view.y = 0;
            view.k = 1;
            applyView();
        }

        function zoomAt(px, py, factor) {
            const next = Math.min(view.maxK, Math.max(view.minK, view.k * factor));
            if (next === view.k) return;
            const real = next / view.k;
            view.x = px - (px - view.x) * real;
            view.y = py - (py - view.y) * real;
            view.k = next;
            applyView();
        }

        svg.on('wheel.zoom', function (event) {
            event.preventDefault();
            const rect = this.getBoundingClientRect();
            const px = event.clientX - rect.left;
            const py = event.clientY - rect.top;
            const factor = Math.pow(1.0015, -event.deltaY);
            zoomAt(px, py, factor);
        });

        let dragStart = null;
        const panDrag = d3.drag()
            .filter(function (event) {
                return event.button === 0 && event.target === svg.node();
            })
            .on('start', function (event) {
                dragStart = { x: view.x, y: view.y, px: event.x, py: event.y };
                svg.style('cursor', 'grabbing');
            })
            .on('drag', function (event) {
                if (!dragStart) return;
                view.x = dragStart.x + (event.x - dragStart.px);
                view.y = dragStart.y + (event.y - dragStart.py);
                applyView();
            })
            .on('end', function () {
                dragStart = null;
                svg.style('cursor', 'grab');
            });
        svg.call(panDrag);

        svg.on('dblclick.reset', function () {
            resetView();
        });

        function setCanvasSize(w, h) {
            canvasW = Math.max(40, Math.min(8000, w));
            canvasH = Math.max(40, Math.min(8000, h));
            svgNode.setAttribute('width', canvasW);
            svgNode.setAttribute('height', canvasH);
            svgNode.setAttribute('viewBox', '0 0 ' + canvasW + ' ' + canvasH);
            svgNode.style.height = canvasH + 'px';
            const border = svgNode.querySelector('.canvas-border');
            if (border) {
                border.setAttribute('width', Math.max(0, canvasW - 1));
                border.setAttribute('height', Math.max(0, canvasH - 1));
            }
            syncAlign();
        }

        function applyOffset(ox, oy) {
            container.style.alignItems = 'start';
            container.style.justifyContent = 'start';
            svgNode.style.marginLeft = (Math.round(ox * 10) / 10) + 'px';
            svgNode.style.marginTop = (Math.round(oy * 10) / 10) + 'px';
            if (app && app.state) app.state.canvasOffset = { x: ox, y: oy };
        }

        function syncAlign() {
            if (!container.classList) return;
            const cs = getComputedStyle(container);
            const avail = (container.clientWidth || 0)
                - (parseFloat(cs.paddingLeft) || 0)
                - (parseFloat(cs.paddingRight) || 0);
            if (avail > 0 && canvasW > avail + 1) {
                container.classList.add('plot-canvas-resizing');
                if (container.style.paddingRight !== '15px') container.style.paddingRight = '15px';
                if (container.style.paddingBottom !== '16px') container.style.paddingBottom = '16px';
            } else {
                if (container.style.paddingRight) container.style.paddingRight = '';
                if (container.style.paddingBottom) container.style.paddingBottom = '';
            }
        }

        function setupOverlay() {
            injectStyle();
            if (getComputedStyle(container).position === 'static') {
                container.style.position = 'relative';
            }

            const canvasFrame = document.createElement('div');
            canvasFrame.className = 'plot-resize-frame';
            ['n', 'w', 'e', 's', 'se', 'sw'].forEach(function (pos) {
                const h = document.createElement('div');
                h.className = 'plot-resize-handle plot-resize-handle-' + pos;
                h.dataset.pos = pos;
                canvasFrame.appendChild(h);
            });
            const canvasBadge = document.createElement('div');
            canvasBadge.className = 'plot-resize-badge';
            canvasFrame.appendChild(canvasBadge);
            container.appendChild(canvasFrame);

            const plotFrame = document.createElement('div');
            plotFrame.className = 'plot-area-frame';

            const chip = document.createElement('div');
            chip.className = 'plot-area-chip';
            chip.dataset.pos = 'move';
            chip.innerHTML = '<span class="plot-area-chip-text"></span><span style="opacity:.7">✥</span>';
            plotFrame.appendChild(chip);

            ['nw', 'ne', 'sw', 'se', 'n', 's', 'w', 'e'].forEach(function (pos) {
                const h = document.createElement('div');
                h.className = 'plot-area-handle plot-area-handle-' + pos;
                h.dataset.pos = pos;
                plotFrame.appendChild(h);
            });
            container.appendChild(plotFrame);

            let plotVisible = !!(app && app.state && app.state.plotFrameVisible);

            function setPlotVisible(v) {
                plotVisible = !!v;
                if (app && app.state) app.state.plotFrameVisible = plotVisible;
                plotFrame.classList.toggle('hidden', !plotVisible);
                syncOverlay();
                syncToolbarButtons();
            }

            function applyBackground(color, alpha) {
                const css = hexToRgba(color, alpha) || '#ffffff';
                svgNode.style.background = css;
                if (app && app.state) {
                    app.state.canvasBackground = { color: color, alpha: alpha };
                }
            }

            function openBgPanel(anchor) {
                let panel = document.getElementById('plotBgPanel');
                if (!panel) {
                    panel = document.createElement('div');
                    panel.id = 'plotBgPanel';
                    panel.className = 'plot-bg-panel';
                    document.body.appendChild(panel);
                }
                const en = isEn();
                const bg = getCanvasBackground(app);
                panel.innerHTML =
                    '<div class="plot-bg-panel-title">' + (en ? 'Canvas background' : '画板背景') + '</div>' +
                    '<div class="plot-bg-row"><label>' + (en ? 'Color' : '颜色') + '</label>' +
                        '<input type="color" class="plot-bg-color" value="' + bg.color + '"></div>' +
                    '<div class="plot-bg-row"><label>' + (en ? 'Opacity' : '透明度') + '</label>' +
                        '<input type="range" class="plot-bg-alpha" min="0" max="100" value="' + Math.round(bg.alpha * 100) + '">' +
                        '<span class="plot-bg-val">' + Math.round(bg.alpha * 100) + '%</span></div>' +
                    '<div class="plot-bg-actions">' +
                        '<button type="button" data-act="reset">' + (en ? 'Reset' : '重置') + '</button>' +
                        '<button type="button" data-act="close">' + (en ? 'Close' : '关闭') + '</button></div>';

                panel.style.display = 'block';
                const ar = anchor.getBoundingClientRect();
                const pw = panel.offsetWidth || 214;
                const ph = panel.offsetHeight || 150;
                panel.style.left = Math.max(4, Math.min(ar.right + 8, window.innerWidth - pw - 8)) + 'px';
                panel.style.top = Math.max(4, Math.min(ar.top, window.innerHeight - ph - 8)) + 'px';

                const colorEl = panel.querySelector('.plot-bg-color');
                const alphaEl = panel.querySelector('.plot-bg-alpha');
                const valEl = panel.querySelector('.plot-bg-val');
                const update = function () {
                    valEl.textContent = alphaEl.value + '%';
                    applyBackground(colorEl.value, Number(alphaEl.value) / 100);
                };
                colorEl.addEventListener('input', update);
                alphaEl.addEventListener('input', update);

                const closePanel = function () {
                    panel.style.display = 'none';
                    document.removeEventListener('pointerdown', onOutside, true);
                    document.removeEventListener('keydown', onKey, true);
                };
                const onOutside = function (ev) {
                    if (panel.contains(ev.target) || anchor.contains(ev.target)) return;
                    closePanel();
                };
                const onKey = function (ev) {
                    if (ev.key === 'Escape') closePanel();
                };
                panel.querySelectorAll('button[data-act]').forEach(function (btn) {
                    btn.onclick = function () {
                        if (btn.dataset.act === 'reset') {
                            colorEl.value = '#ffffff';
                            alphaEl.value = 100;
                            update();
                        } else {
                            closePanel();
                        }
                    };
                });
                setTimeout(function () {
                    document.addEventListener('pointerdown', onOutside, true);
                    document.addEventListener('keydown', onKey, true);
                }, 0);
            }

            function syncToolbarButtons() {
                let bar = container.querySelector ? container.querySelector('.plot-tool-sidebar') : null;
                if (!bar) {
                    bar = document.createElement('div');
                    bar.className = 'plot-tool-sidebar';
                    container.appendChild(bar);
                }
                if (container.classList && container.classList.contains('chart-preview')) {
                    if (container.style.paddingLeft !== '44px') {
                        container.style.paddingLeft = '44px';
                    }
                }
                const en = isEn();
                const svg = function (inner) {
                    return '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" ' +
                        'stroke="currentColor" stroke-width="1.8" stroke-linecap="round" ' +
                        'stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
                };
                const frameOn = svg('<rect x="4" y="4" width="16" height="16" rx="1.5"/>' +
                    '<path d="M9 4v16M15 4v16M4 9h16M4 15h16" stroke-width="1"/>');
                const frameOff = svg('<rect x="4" y="4" width="16" height="16" rx="1.5" stroke-dasharray="3 2.5"/>' +
                    '<path d="M5 19L19 5" stroke-width="1.6"/>');
                const defs = [
                    { act: 'toggle', on: plotVisible,
                      title: en ? 'Show / hide chart frame' : '显示 / 隐藏图形框',
                      icon: plotVisible ? frameOn : frameOff },
                    { act: 'center', on: false,
                      title: en ? 'Center chart' : '图形居中',
                      icon: svg('<rect x="5" y="5" width="14" height="14" rx="1.5"/>' +
                        '<path d="M12 1.5v5M12 17.5v5M1.5 12h5M17.5 12h5"/>') },
                    { act: 'fit', on: false,
                      title: en ? 'Fill canvas' : '图形铺满',
                      icon: svg('<rect x="3.5" y="3.5" width="17" height="17" rx="1.5" stroke-dasharray="3 2"/>' +
                        '<rect x="7" y="7" width="10" height="10" rx="1" fill="currentColor" stroke="none"/>') },
                    { act: 'bg', on: false,
                      title: en ? 'Canvas background color & opacity' : '画板背景颜色与透明度',
                      icon: svg('<path d="M12 2.5c-5.2 0-9.5 4.3-9.5 9.5s4.3 9.5 9.5 9.5c1.1 0 1.9-.9 1.9-1.9 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-1.9 1.9-1.9h1.9c3.1 0 5.6-2.5 5.6-5.6 0-5.2-4.3-9.5-9.5-9.5z"/>' +
                        '<circle cx="7.5" cy="11.5" r="1.1" fill="currentColor" stroke="none"/>' +
                        '<circle cx="10.5" cy="7.5" r="1.1" fill="currentColor" stroke="none"/>' +
                        '<circle cx="15" cy="8.5" r="1.1" fill="currentColor" stroke="none"/>') }
                ];
                bar.innerHTML = '';
                defs.forEach(function (d) {
                    const b = document.createElement('button');
                    b.type = 'button';
                    b.className = 'plot-tool-btn' + (d.on ? ' active' : '');
                    b.setAttribute('data-act', d.act);
                    b.title = d.title;
                    b.setAttribute('aria-label', d.title);
                    b.innerHTML = d.icon;
                    b.onclick = function (e) {
                        e.preventDefault();
                        e.stopPropagation();
                        if (d.act === 'toggle') {
                            setPlotVisible(!plotVisible);
                        } else if (d.act === 'bg') {
                            openBgPanel(b);
                        } else {
                            const PC = global.PlotCommon;
                            if (PC && typeof PC.applyPlotBoxPreset === 'function') {
                                PC.applyPlotBoxPreset(d.act);
                            }
                        }
                    };
                    bar.appendChild(b);
                });
            }

            setPlotVisible(plotVisible);

            function frameOrigin() {
                const cr = container.getBoundingClientRect();
                const sr = svgNode.getBoundingClientRect();
                const baseL = sr.left - cr.left + container.scrollLeft;
                const baseT = sr.top - cr.top + container.scrollTop;
                const scale = canvasW > 0 ? sr.width / canvasW : 1;
                return { baseL: baseL, baseT: baseT, scale: scale || 1, sr: sr, cr: cr };
            }

            syncOverlay = function () {
                if (!container.parentNode) return;
                const o = frameOrigin();
                canvasFrame.style.left = o.baseL + 'px';
                canvasFrame.style.top = o.baseT + 'px';
                canvasFrame.style.width = o.sr.width + 'px';
                canvasFrame.style.height = o.sr.height + 'px';
                const k = view.k;
                canvasBadge.textContent = sizeText(canvasW, canvasH) +
                    (Math.abs(k - 1) > 0.001 ? ' · ' + Math.round(k * 100) + '%' : '');

                plotFrame.style.left = (o.baseL + (view.x + plotX * k) * o.scale) + 'px';
                plotFrame.style.top = (o.baseT + (view.y + plotY * k) * o.scale) + 'px';
                plotFrame.style.width = Math.max(1, plotW * k * o.scale) + 'px';
                plotFrame.style.height = Math.max(1, plotH * k * o.scale) + 'px';
                const textEl = chip.querySelector('.plot-area-chip-text');
                if (textEl) {
                    textEl.textContent = (isEn() ? 'Chart ' : '图形 ') + sizeText(plotW, plotH);
                }
            };

            requestAnimationFrame(syncOverlay);
            window.addEventListener('resize', syncOverlay);

            let dragCanvas = null;

            canvasFrame.addEventListener('pointerdown', function (e) {
                if (e.button !== 0) return;
                const handle = e.target.closest ? e.target.closest('.plot-resize-handle') : null;
                if (!handle) return;
                e.preventDefault();
                e.stopPropagation();
                const pos = handle.dataset.pos;
                if (pos === 'sw') return;

                const o = frameOrigin();
                const cs = getComputedStyle(container);
                const padL = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.borderLeftWidth) || 0);
                const padT = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.borderTopWidth) || 0);
                const curMx = parseFloat(svgNode.style.marginLeft) || 0;
                const curMy = parseFloat(svgNode.style.marginTop) || 0;
                const ox = o.sr.left - o.cr.left + container.scrollLeft - padL;
                const oy = o.sr.top - o.cr.top + container.scrollTop - padT;

                dragCanvas = {
                    pos: pos,
                    sx: e.clientX,
                    sy: e.clientY,
                    w: canvasW,
                    h: canvasH,
                    x: plotX,
                    y: plotY,
                    ox: ox,
                    oy: oy,
                    padL: padL,
                    padT: padT,
                    scrollLeft: container.scrollLeft,
                    scrollTop: container.scrollTop,
                    scale: o.scale,
                    lockX: ox - curMx,
                    lockY: oy - curMy,
                    offX: 0,
                    offY: 0,
                    leftLimit: -Infinity
                };

                const sidebarEl = container.querySelector ? container.querySelector('.plot-tool-sidebar') : null;
                if (sidebarEl && sidebarEl.getBoundingClientRect) {
                    const sbr = sidebarEl.getBoundingClientRect();
                    const btnRight = sbr.right - o.cr.left + container.scrollLeft;
                    dragCanvas.leftLimit = btnRight + 6 - o.baseL;
                }

                container.classList.add('plot-canvas-resizing');
                svgNode.style.transform =
                    'translate(' + dragCanvas.lockX + 'px,' + dragCanvas.lockY + 'px)';
                syncOverlay();

                canvasFrame.classList.add('dragging');
                document.body.style.cursor =
                    (pos === 's' || pos === 'n') ? 'ns-resize' :
                    (pos === 'e' || pos === 'w') ? 'ew-resize' : 'nwse-resize';

                try { handle.setPointerCapture(e.pointerId); } catch (err) {}
                handle.addEventListener('pointermove', onCanvasMove);
                handle.addEventListener('pointerup', onCanvasUp, { once: true });
                handle.addEventListener('pointercancel', onCanvasUp, { once: true });
            });

            function onCanvasMove(e) {
                if (!dragCanvas) return;
                const pos = dragCanvas.pos;
                const dx = (e.clientX - dragCanvas.sx) / dragCanvas.scale;
                const dy = (e.clientY - dragCanvas.sy) / dragCanvas.scale;

                let w = dragCanvas.w + ((pos === 'e' || pos === 'se') ? dx : 0);
                let h = dragCanvas.h + ((pos === 's' || pos === 'se') ? dy : 0);
                let offX = 0;
                let offY = 0;

                if (pos === 'w') {
                    w = Math.round(Math.max(40, dragCanvas.w - dx));
                    offX = dragCanvas.w - w;
                    const minOff = Math.min(0, dragCanvas.scrollLeft - dragCanvas.padL + 6 - dragCanvas.ox);
                    const limit = Math.max(minOff, dragCanvas.leftLimit);
                    if (offX < limit) {
                        offX = Math.round(limit);
                        w = dragCanvas.w - offX;
                    }
                }
                if (pos === 'n') {
                    h = Math.round(Math.max(40, dragCanvas.h - dy));
                    offY = dragCanvas.h - h;
                    const minOff = Math.min(0, dragCanvas.scrollTop - dragCanvas.padT + 6 - dragCanvas.oy);
                    if (offY < minOff) {
                        offY = Math.round(minOff);
                        h = dragCanvas.h - offY;
                    }
                }
                if (pos === 'e' || pos === 'se') w = Math.round(Math.max(40, w));
                if (pos === 's' || pos === 'se') h = Math.round(Math.max(40, h));

                dragCanvas.offX = offX;
                dragCanvas.offY = offY;

                setCanvasSize(w, h);
                svgNode.style.transform = 'translate(' + (dragCanvas.lockX + offX) + 'px,' +
                    (dragCanvas.lockY + offY) + 'px)';
                if (pos === 'w' || pos === 'n') {
                    stage.attr('transform', 'translate(' + (dragCanvas.x - offX) + ',' +
                        (dragCanvas.y - offY) + ')');
                }
                syncOverlay();
            }

            function onCanvasUp(e) {
                if (!dragCanvas) return;
                const handle = e.currentTarget;
                try { handle.releasePointerCapture(e.pointerId); } catch (err) {}
                handle.removeEventListener('pointermove', onCanvasMove);

                const pos = dragCanvas.pos;
                const offX = dragCanvas.offX || 0;
                const offY = dragCanvas.offY || 0;
                const targetOx = dragCanvas.ox + offX;
                const targetOy = dragCanvas.oy + offY;

                dragCanvas = null;
                canvasFrame.classList.remove('dragging');
                document.body.style.cursor = '';

                const snapW = Math.round(canvasW);
                const snapH = Math.round(canvasH);
                if (snapW !== canvasW || snapH !== canvasH) {
                    setCanvasSize(snapW, snapH);
                }

                setInput('chartWidth', snapW);
                setInput('chartHeight', snapH);

                if (pos === 'w' && offX) {
                    plotX = Math.round(plotX - offX);
                    setInput('plotX', plotX);
                }
                if (pos === 'n' && offY) {
                    plotY = Math.round(plotY - offY);
                    setInput('plotY', plotY);
                }
                stage.attr('transform', 'translate(' + plotX + ',' + plotY + ')');

                applyOffset(targetOx, targetOy);
                svgNode.style.transform = 'none';
                syncOverlay();
            }

            chip.addEventListener('dblclick', function (ev) {
                ev.preventDefault();
                ev.stopPropagation();
                setPlotVisible(false);
            });

            let dragPlot = null;

            plotFrame.addEventListener('pointerdown', function (e) {
                if (e.button !== 0) return;
                const target = e.target.closest
                    ? e.target.closest('.plot-area-handle, .plot-area-chip')
                    : null;
                if (!target) return;
                e.preventDefault();
                e.stopPropagation();

                const o = frameOrigin();
                const unit = 1 / (Math.max(0.01, view.k) * o.scale);
                dragPlot = {
                    pos: target.dataset.pos || 'move',
                    sx: e.clientX,
                    sy: e.clientY,
                    x: plotX,
                    y: plotY,
                    w: plotW,
                    h: plotH,
                    unit: unit
                };
                document.body.style.cursor = (dragPlot.pos === 'move') ? 'move' : 'crosshair';

                try { target.setPointerCapture(e.pointerId); } catch (err) {}
                target.addEventListener('pointermove', onPlotMove);
                target.addEventListener('pointerup', onPlotUp, { once: true });
                target.addEventListener('pointercancel', onPlotUp, { once: true });
            });

            function onPlotMove(e) {
                if (!dragPlot) return;
                const dx = (e.clientX - dragPlot.sx) * dragPlot.unit;
                const dy = (e.clientY - dragPlot.sy) * dragPlot.unit;
                const pos = dragPlot.pos;

                let x = dragPlot.x;
                let y = dragPlot.y;
                let w = dragPlot.w;
                let h = dragPlot.h;

                if (pos === 'move') {
                    x = dragPlot.x + dx;
                    y = dragPlot.y + dy;
                } else {
                    if (pos.indexOf('e') >= 0) w = dragPlot.w + dx;
                    if (pos.indexOf('s') >= 0) h = dragPlot.h + dy;
                    if (pos.indexOf('w') >= 0) { x = dragPlot.x + dx; w = dragPlot.w - dx; }
                    if (pos.indexOf('n') >= 0) { y = dragPlot.y + dy; h = dragPlot.h - dy; }
                }

                if (w < 40) { if (pos.indexOf('w') >= 0) x -= (40 - w); w = 40; }
                if (h < 40) { if (pos.indexOf('n') >= 0) y -= (40 - h); h = 40; }
                if (w < minPlotW) { if (pos.indexOf('w') >= 0) x -= (minPlotW - w); w = minPlotW; }
                if (h < minPlotH) { if (pos.indexOf('n') >= 0) y -= (minPlotH - h); h = minPlotH; }

                dragPlot.next = { x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h) };

                const o = frameOrigin();
                const k = view.k;
                plotFrame.style.left = (o.baseL + (view.x + dragPlot.next.x * k) * o.scale) + 'px';
                plotFrame.style.top = (o.baseT + (view.y + dragPlot.next.y * k) * o.scale) + 'px';
                plotFrame.style.width = Math.max(1, dragPlot.next.w * k * o.scale) + 'px';
                plotFrame.style.height = Math.max(1, dragPlot.next.h * k * o.scale) + 'px';
                const textEl = chip.querySelector('.plot-area-chip-text');
                if (textEl) {
                    textEl.textContent = (isEn() ? 'Chart ' : '图形 ')
                        + sizeText(dragPlot.next.w, dragPlot.next.h);
                }
            }

            function onPlotUp(e) {
                if (!dragPlot) return;
                const target = e.currentTarget;
                try { target.releasePointerCapture(e.pointerId); } catch (err) {}
                target.removeEventListener('pointermove', onPlotMove);

                const next = dragPlot.next || {
                    x: Math.round(plotX), y: Math.round(plotY),
                    w: Math.round(plotW), h: Math.round(plotH)
                };
                dragPlot = null;
                document.body.style.cursor = '';

                setInput('plotX', next.x);
                setInput('plotY', next.y);
                setInput('plotWidth', next.w);
                setInput('plotHeight', next.h);

                if (app && typeof app.drawChart === 'function') app.drawChart();
            }
        }

        function isEn() {
            return (global.PlotI18N && typeof PlotI18N.lang === 'function')
                ? PlotI18N.lang() === 'en'
                : window.location.pathname.indexOf('/en/') >= 0;
        }

        applyView();
        setupOverlay();
        injectCanvasInfoBox(container);
        syncAlign();

        const pwEl = document.getElementById('plotWidth');
        const phEl = document.getElementById('plotHeight');
        const plotWText = String(Math.round(plotW));
        const plotHText = String(Math.round(plotH));
        if (pwEl && String(pwEl.value).trim() !== plotWText) {
            pwEl.value = plotWText;
        }
        if (phEl && String(phEl.value).trim() !== plotHText) {
            phEl.value = plotHText;
        }

        return {
            svg: svg,
            root: stage,
            stage: stage,
            viewport: viewport,
            node: svgNode,
            view: view,
            plotBox: { x: plotX, y: plotY, width: plotW, height: plotH },
            resetView: resetView,
            zoomAt: zoomAt,
            applyView: applyView,
            syncOverlay: function () { syncOverlay(); }
        };
    }

    function getSvgWithoutBorder(node) {
        if (!node) return null;
        const clone = node.cloneNode(true);
        clone.querySelectorAll('.canvas-border').forEach(el => el.remove());
        clone.style.marginLeft = '';
        clone.style.marginTop = '';
        clone.style.transform = '';
        clone.style.cursor = '';
        return clone;
    }

    global.PlotCanvas = {
        create: create,
        getSvgWithoutBorder: getSvgWithoutBorder,
        injectCanvasInfoBox: injectCanvasInfoBox
    };
})(window);
