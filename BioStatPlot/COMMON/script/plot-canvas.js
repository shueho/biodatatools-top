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
.plot-box-menu{position:fixed;z-index:9100;min-width:184px;background:#f8f8f8;
    border:1px solid #d4d4d4;border-radius:4px;
    box-shadow:0 20px 45px rgba(8,41,45,.16);
    display:none;font-size:13px;padding:4px 0;text-align:left;}
.plot-box-menu-title{padding:6px 12px;font-weight:700;font-size:12.5px;color:#1f4068;
    border-bottom:1px solid #ddd;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.plot-box-menu-item{display:block;width:100%;text-align:left;border:0;background:none;
    padding:7px 14px;cursor:pointer;font:inherit;color:#000;line-height:1.4;}
.plot-box-menu-item:hover{background:#cfcac6;}
.plot-box-menu-close{border-top:1px solid #ddd;text-align:center;margin-top:4px;}
`;
        document.head.appendChild(s);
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
            ? '<strong>Tip:</strong> The dashed frame marks the export area — the exported SVG / PNG is exactly the area inside it. <strong>Drag the top / bottom / left / right edge</strong> to resize the canvas freely — the chart stays where it is, and anything outside the frame is simply not exported (the top / left edge stops at the preview boundary so the edge line stays visible). <strong>Double-click or right-click the bottom-left / bottom-right square</strong> to show or hide the chart frame, center the chart or fill the canvas; then drag its handles or its label to adjust the chart size and position separately. Use the <strong>mouse wheel to zoom</strong>, drag on the blank area to pan, and drag / wheel over the legend to move / scale it.'
            : '<strong>提示：</strong>虚线框内为图片导出范围，导出的 SVG / PNG 与虚线框内的画面完全一致。<strong>拖拽上/下/左/右边界</strong>可自由调整画布尺寸，图形位置保持不变，框外部分不会出现在导出图片中（上/左边界拖到预览区边缘即停，以保证边界线可见）；<strong>双击或右键左下/右下角的方块</strong>可显示或隐藏图形框、图形居中、图形铺满，再拖动图形框的手柄或标签即可单独调整图形的大小与位置；<strong>鼠标滚轮可调节缩放比例</strong>（双击画布空白处恢复 100%，缩放后的画面即为导出画面）；在空白处按住鼠标拖动可平移画面；若图表含图例，可<strong>拖动图例调整位置</strong>，将鼠标悬停在图例上<strong>滚动滚轮可缩放图例</strong>。';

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
        const background = opts.background || '#ffffff';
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
            const stale = document.getElementById('plotBoxMenu');
            if (stale) stale.remove();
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
                    offY: 0
                };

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
                    if (offX < minOff) {
                        offX = Math.round(minOff);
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

            function showPlotMenu(clientX, clientY) {
                let menu = document.getElementById('plotBoxMenu');
                if (!menu) {
                    menu = document.createElement('div');
                    menu.id = 'plotBoxMenu';
                    menu.className = 'plot-box-menu';
                    document.body.appendChild(menu);
                }

                const isEnMenu = isEn();
                menu.innerHTML =
                    '<div class="plot-box-menu-title">' + (isEnMenu ? 'Chart frame' : '图形框') + '</div>' +
                    '<button type="button" class="plot-box-menu-item" data-act="toggle">' +
                        (plotVisible ? (isEnMenu ? 'Hide chart frame' : '关闭图形框')
                                     : (isEnMenu ? 'Show chart frame' : '显示图形框')) + '</button>' +
                    '<button type="button" class="plot-box-menu-item" data-act="center">' +
                        (isEnMenu ? 'Center chart' : '图形居中') + '</button>' +
                    '<button type="button" class="plot-box-menu-item" data-act="fit">' +
                        (isEnMenu ? 'Fill canvas' : '图形铺满') + '</button>' +
                    '<button type="button" class="plot-box-menu-item plot-box-menu-close" data-act="close">' +
                        (isEnMenu ? 'Close' : '关闭') + '</button>';

                menu.style.display = 'block';
                const w = menu.offsetWidth || 184;
                const h = menu.offsetHeight || 140;
                menu.style.left = Math.max(4, Math.min(clientX, window.innerWidth - w - 8)) + 'px';
                menu.style.top = Math.max(4, Math.min(clientY, window.innerHeight - h - 8)) + 'px';

                const closeMenu = function () {
                    menu.style.display = 'none';
                    document.removeEventListener('pointerdown', onOutside, true);
                    document.removeEventListener('contextmenu', onOutside, true);
                    document.removeEventListener('keydown', onKey, true);
                    window.removeEventListener('resize', closeMenu);
                    window.removeEventListener('scroll', closeMenu, true);
                };

                const onOutside = function (ev) {
                    if (menu.contains(ev.target)) return;
                    closeMenu();
                };

                const onKey = function (ev) {
                    if (ev.key === 'Escape') closeMenu();
                };

                menu.querySelectorAll('.plot-box-menu-item').forEach(function (btn) {
                    btn.onclick = function () {
                        const act = btn.dataset.act;
                        closeMenu();
                        if (act === 'toggle') {
                            setPlotVisible(!plotVisible);
                        } else if (act === 'center' || act === 'fit') {
                            const PC = global.PlotCommon;
                            if (PC && typeof PC.applyPlotBoxPreset === 'function') PC.applyPlotBoxPreset(act);
                        }
                    };
                });

                setTimeout(function () {
                    document.addEventListener('pointerdown', onOutside, true);
                    document.addEventListener('contextmenu', onOutside, true);
                    document.addEventListener('keydown', onKey, true);
                    window.addEventListener('resize', closeMenu);
                    window.addEventListener('scroll', closeMenu, true);
                }, 0);
            }

            canvasFrame.addEventListener('contextmenu', function (e) {
                const handle = e.target.closest ? e.target.closest('.plot-resize-handle') : null;
                if (!handle) return;
                e.preventDefault();
                e.stopPropagation();
                showPlotMenu(e.clientX, e.clientY);
            });

            const boxHandles = [
                canvasFrame.querySelector('.plot-resize-handle-se'),
                canvasFrame.querySelector('.plot-resize-handle-sw')
            ];
            boxHandles.forEach(function (h) {
                h.title = isEn()
                    ? 'Double-click to show / hide the chart frame, right-click for the menu'
                    : '双击显示 / 隐藏图形框，右键弹出菜单';
                h.addEventListener('dblclick', function (ev) {
                    ev.preventDefault();
                    ev.stopPropagation();
                    setPlotVisible(!plotVisible);
                });
            });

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
