(function () {
    'use strict';

    var F = window.BioFestival;
    if (!F) return;

    var TREE = '<svg viewBox="0 0 64 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
        '<ellipse cx="32" cy="97" rx="24" ry="2.8" fill="#e9eef3" opacity="0.55"/>' +
        '<path d="M24.5 78 L24.5 91 Q24.5 96.5 30 96.5 L34 96.5 Q39.5 96.5 39.5 91 L39.5 78 Z" fill="#a9714b" stroke="#5a3d30" stroke-width="1.8" stroke-linejoin="round"/>' +
        '<path d="M32 41 Q44.5 52 60 74.5 Q63.5 80 56 81 Q48.5 83 42.6 79 Q36.7 83 30.8 79 Q24.9 83 19 79 Q11.9 83 5 81 Q0.5 80 4 74.5 Q19.5 52 32 41 Z" fill="#4f9d6e" stroke="#5a3d30" stroke-width="1.8" stroke-linejoin="round"/>' +
        '<path d="M32 28 Q41.2 41 54.4 58 Q58.4 63 51.8 64 Q45.2 66 39.9 62 Q33.3 66 26.7 62 Q20.1 66 14.9 64 Q7 63 10.9 58 Q22.8 41 32 28 Z" fill="#57a877" stroke="#5a3d30" stroke-width="1.8" stroke-linejoin="round"/>' +
        '<path d="M32 13 Q36.8 13 39.8 18.5 Q44 27 47 40 Q48.8 44.5 43.4 45.5 Q38.6 47.5 34.4 44.5 Q32 47.5 28.4 44.5 Q23 47.5 18.2 45.5 Q12.8 44.5 14.6 40 Q17.6 27 24.2 18.5 Q27.2 13 32 13 Z" fill="#62b283" stroke="#5a3d30" stroke-width="1.8" stroke-linejoin="round"/>' +
        '<path d="M21.4 39 Q32 35 43.8 31" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.95"/>' +
        '<path d="M13.1 57 Q32 62 52.1 52" fill="none" stroke="#ffffff" stroke-width="2.8" stroke-linecap="round" opacity="0.95"/>' +
        '<path d="M6 74 Q32 81 59.1 71" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.95"/>' +
        '<circle cx="27" cy="33" r="2.5" fill="#d9534f"/>' +
        '<circle cx="37" cy="29" r="2.1" fill="#6aa9d8"/>' +
        '<circle cx="19" cy="53" r="2.7" fill="#f2c94c"/>' +
        '<circle cx="32" cy="57" r="2.7" fill="#6aa9d8"/>' +
        '<circle cx="44" cy="48" r="2.6" fill="#d9534f"/>' +
        '<circle cx="14.5" cy="73" r="2.7" fill="#6aa9d8"/>' +
        '<circle cx="26" cy="78" r="2.8" fill="#d9534f"/>' +
        '<circle cx="37.5" cy="76" r="2.7" fill="#f2c94c"/>' +
        '<circle cx="49.5" cy="72" r="2.6" fill="#8fd18a"/>' +
        '<polygon class="bdtx-star" points="32,1 34.09,6.11 39.66,6.52 35.39,10.1 36.73,15.51 32,12.57 27.27,15.51 28.61,10.1 24.34,6.52 29.91,6.11" fill="#f6c744" stroke="#f6c744" stroke-width="2.4" stroke-linejoin="round"/>' +
        '</svg>';

    var SNOWMAN = '<svg viewBox="0 0 64 92" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
        '<ellipse cx="34" cy="90" rx="21" ry="2.4" fill="#e9eef3" opacity="0.5"/>' +
        '<path d="M15 63 Q8 60 4 53" fill="none" stroke="#7a5238" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M9 58 Q6 59 3 56.5" fill="none" stroke="#7a5238" stroke-width="1.6" stroke-linecap="round"/>' +
        '<path d="M53 63 Q60 60 62 52" fill="none" stroke="#7a5238" stroke-width="1.8" stroke-linecap="round"/>' +
        '<path d="M59 58 Q62 59 63.5 55.5" fill="none" stroke="#7a5238" stroke-width="1.6" stroke-linecap="round"/>' +
        '<circle cx="34" cy="68" r="21" fill="#ffffff" stroke="#5a3d30" stroke-width="1.8"/>' +
        '<circle cx="34" cy="39" r="15" fill="#ffffff" stroke="#5a3d30" stroke-width="1.8"/>' +
        '<circle cx="34" cy="64" r="2.2" fill="#6b4a3a"/>' +
        '<circle cx="34" cy="73" r="2.2" fill="#6b4a3a"/>' +
        '<circle cx="34" cy="82" r="2.2" fill="#6b4a3a"/>' +
        '<path d="M20.5 51.5 Q34 57.5 47.5 50.5 L46.5 56 Q34 62.5 21.5 56.5 Z" fill="#d9534f" stroke="#8f3a35" stroke-width="1.5" stroke-linejoin="round"/>' +
        '<path d="M40 56 Q42.5 64 39.5 72.5 L45.5 71.5 Q47.5 63 45 55 Z" fill="#d9534f" stroke="#8f3a35" stroke-width="1.5" stroke-linejoin="round"/>' +
        '<g transform="translate(34 26.5) rotate(-8) scale(0.92)">' +
        '<path fill="#d9534f" stroke="#8f3a35" stroke-width="1.1" stroke-linejoin="round" d="M-10.5,-1C-9.5,-10-3,-17.5,4.5,-18.5C10,-19.2,15,-15.5,17.5,-10C14,-12.5,10,-12.8,7.5,-11C9.5,-7,10.5,-4,11,-1Z"/>' +
        '<path fill="#8f3a35" d="M7.5,-11C10,-12.8,14,-12.5,17.5,-10C15.5,-11,12,-11,9.5,-9.5C10.2,-6.5,10.8,-3.8,11,-1C10.5,-4,9.5,-7,7.5,-11Z"/>' +
        '<rect fill="#ffffff" x="-13" y="-4" width="26" height="6.5" rx="3.25"/>' +
        '<circle fill="#ffffff" cx="17.8" cy="-9.5" r="3.2"/>' +
        '</g>' +
        '<ellipse cx="28.5" cy="37" rx="1.7" ry="2.1" fill="#4a3328"/>' +
        '<ellipse cx="39.5" cy="37" rx="1.7" ry="2.1" fill="#4a3328"/>' +
        '<path d="M22.8 43.2 L25 41.8 M24.4 44.4 L26.6 43" fill="none" stroke="#f2a7a0" stroke-width="1.4" stroke-linecap="round"/>' +
        '<path d="M42.4 41.8 L44.6 43.2 M41.4 43 L43.6 44.4" fill="none" stroke="#f2a7a0" stroke-width="1.4" stroke-linecap="round"/>' +
        '<polygon points="34,39 22.5,42 34,42.8" fill="#f0a04b" stroke="#c97b2e" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<path d="M30.5 46.4 Q33.2 49 36 46.4" fill="none" stroke="#6b4a3a" stroke-width="1.5" stroke-linecap="round"/>' +
        '</svg>';

    var ITEMS = [
        { svg: TREE, ratio: 0.92, aspect: 0.64 },
        { svg: SNOWMAN, ratio: 0.68, aspect: 0.7 }
    ];

    var STYLE = '.bdt-xmas-deco{position:absolute;pointer-events:none;display:none;filter:drop-shadow(0 1px 3px rgba(0,0,0,.16));}' +
        '.bdt-xmas-deco svg{width:100%;height:100%;overflow:visible;display:block;}' +
        '.bdt-xmas-deco .bdtx-star{transform-box:fill-box;transform-origin:50% 50%;animation:bdtx-twinkle 2.8s ease-in-out infinite;}' +
        '@keyframes bdtx-twinkle{0%,100%{opacity:1;transform:scale(1) rotate(0deg);}50%{opacity:.6;transform:scale(.88) rotate(8deg);}}' +
        '.bdt-festival-static .bdt-xmas-deco .bdtx-star{animation:none;}';

    function injectStyle() {
        if (document.getElementById('bdt-xmas-style')) return;
        var el = document.createElement('style');
        el.id = 'bdt-xmas-style';
        el.textContent = STYLE;
        document.head.appendChild(el);
    }

    function rand(a, b) {
        return a + Math.random() * (b - a);
    }

    F.register('christmas', {
        mount: function (ctx) {
            var header = ctx.header;
            var layer = ctx.layer;
            var reduced = ctx.reducedMotion;

            injectStyle();
            if (reduced) layer.classList.add('bdt-festival-static');

            var canvasBack = null;
            var canvasFront = null;
            if (!reduced) {
                canvasBack = document.createElement('canvas');
                canvasBack.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
                layer.appendChild(canvasBack);
            }

            var decos = [];
            ITEMS.forEach(function (item) {
                var el = document.createElement('div');
                el.className = 'bdt-xmas-deco';
                el.innerHTML = item.svg;
                layer.appendChild(el);
                decos.push(el);
            });

            if (!reduced) {
                canvasFront = document.createElement('canvas');
                canvasFront.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block;';
                layer.appendChild(canvasFront);
            }

            function place() {
                var wrap = header.querySelector('.header-wrap, .pd-header-wrap, .wrap');
                var hr = header.getBoundingClientRect();
                var H = hr.height;
                var last = null;

                if (wrap && wrap.children.length >= 2 && H >= 86) {
                    var a = wrap.children[0].getBoundingClientRect();
                    var b = wrap.children[wrap.children.length - 1].getBoundingClientRect();
                    if (b.top < a.bottom - 2) last = b;
                }

                if (!last) {
                    decos.forEach(function (el) { el.style.display = 'none'; });
                    return;
                }

                var availH = Math.min(H - 4, 110);
                var edgePad = 4;
                var sep = 8;
                var unitW = 0;
                for (var u = 0; u < ITEMS.length; u++) unitW += ITEMS[u].ratio * ITEMS[u].aspect;

                var rightEdge = last.right - hr.left;
                var span = hr.width - rightEdge;
                var gap = span * 0.382;
                var baseH = Math.min(availH, (span - gap - edgePad - sep) / unitW);

                if (baseH < 46) {
                    gap = Math.max(12, span - edgePad - sep - 46 * unitW);
                    baseH = Math.min(availH, (span - gap - edgePad - sep) / unitW);
                }

                if (baseH < 38) {
                    decos.forEach(function (el) { el.style.display = 'none'; });
                    return;
                }

                var x = rightEdge + gap;

                for (var n = 0; n < decos.length; n++) {
                    var el = decos[n];
                    var h = baseH * ITEMS[n].ratio;
                    var w = h * ITEMS[n].aspect;
                    el.style.display = 'block';
                    el.style.height = Math.round(h) + 'px';
                    el.style.width = Math.round(w) + 'px';
                    el.style.left = Math.round(x) + 'px';
                    el.style.top = Math.round(H - h - 1) + 'px';
                    x += w + sep;
                }
            }

            place();

            if (reduced) {
                var roStatic = window.ResizeObserver ? new ResizeObserver(place) : null;
                if (roStatic) roStatic.observe(header);
                window.addEventListener('resize', place);
                return function () {
                    window.removeEventListener('resize', place);
                    if (roStatic) roStatic.disconnect();
                    decos.forEach(function (el) { if (el.parentNode) el.parentNode.removeChild(el); });
                };
            }

            var gBack = canvasBack.getContext('2d');
            var gFront = canvasFront.getContext('2d');
            if (!gBack || !gFront) {
                return function () {
                    if (canvasBack.parentNode) canvasBack.parentNode.removeChild(canvasBack);
                    if (canvasFront.parentNode) canvasFront.parentNode.removeChild(canvasFront);
                    decos.forEach(function (el) { if (el.parentNode) el.parentNode.removeChild(el); });
                };
            }

            var W = 1, Hh = 1, DPR = 1, flakes = [], raf = 0, lastTs = 0, running = false;

            function makeFlake(initial, w, h) {
                var front = Math.random() < 0.35;
                var r = front ? rand(1.2, 2.6) : rand(0.7, 1.9);
                return {
                    x: rand(-6, w + 6),
                    y: initial ? rand(-h, h) : rand(-h * 0.3, -r * 2),
                    r: r,
                    vy: rand(12, 16) + r * 7,
                    amp: rand(4, 14),
                    w: rand(0.6, 1.8),
                    ph: rand(0, Math.PI * 2),
                    a: front ? rand(0.55, 0.95) : rand(0.35, 0.8),
                    front: front,
                    t: 0
                };
            }

            function build() {
                var count = Math.max(16, Math.min(56, Math.round(W * Hh / 2400)));
                flakes = [];
                for (var i = 0; i < count; i++) flakes.push(makeFlake(true, W, Hh));
            }

            function draw(dt) {
                if (dt) {
                    for (var i = 0; i < flakes.length; i++) {
                        var f = flakes[i];
                        f.t += dt;
                        f.y += f.vy * dt;
                        f.x += (Math.cos(f.t * f.w + f.ph) * f.amp + 4) * dt;
                        if (f.y - f.r > Hh) {
                            var fr = Math.random() < 0.35;
                            f.front = fr;
                            f.r = fr ? rand(1.2, 2.6) : rand(0.7, 1.9);
                            f.y = -f.r * 2;
                            f.x = rand(0, W);
                            f.vy = rand(12, 16) + f.r * 7;
                            f.a = fr ? rand(0.55, 0.95) : rand(0.35, 0.8);
                        }
                        if (f.x < -8) f.x = W + 8;
                        else if (f.x > W + 8) f.x = -8;
                    }
                }
                gBack.clearRect(0, 0, W, Hh);
                gFront.clearRect(0, 0, W, Hh);
                gBack.fillStyle = '#ffffff';
                gFront.fillStyle = '#ffffff';
                for (var j = 0; j < flakes.length; j++) {
                    var k = flakes[j];
                    var fade = Math.min(1, Math.max(0, (Hh - k.y) / (Hh * 0.3)));
                    if (fade <= 0 || k.y < -k.r * 2) continue;
                    var c = k.front ? gFront : gBack;
                    c.globalAlpha = k.a * fade;
                    c.beginPath();
                    c.arc(k.x, k.y, k.r, 0, Math.PI * 2);
                    c.fill();
                    c.globalAlpha = 1;
                }
            }

            function frame(ts) {
                if (!running) return;
                if (!lastTs) lastTs = ts;
                var dt = Math.min(0.05, (ts - lastTs) / 1000);
                lastTs = ts;
                draw(dt);
                raf = window.requestAnimationFrame(frame);
            }

            function start() {
                if (running || document.hidden) return;
                running = true;
                lastTs = 0;
                raf = window.requestAnimationFrame(frame);
            }

            function stop() {
                running = false;
                if (raf) window.cancelAnimationFrame(raf);
                raf = 0;
            }

            function resize() {
                var hr = header.getBoundingClientRect();
                W = Math.max(1, Math.round(hr.width));
                Hh = Math.max(1, Math.round(hr.height));
                DPR = Math.min(window.devicePixelRatio || 1, 2);
                canvasBack.width = Math.round(W * DPR);
                canvasBack.height = Math.round(Hh * DPR);
                canvasFront.width = Math.round(W * DPR);
                canvasFront.height = Math.round(Hh * DPR);
                gBack.setTransform(DPR, 0, 0, DPR, 0, 0);
                gFront.setTransform(DPR, 0, 0, DPR, 0, 0);
                build();
                place();
                if (!running) draw(16);
            }

            function onVis() {
                if (document.hidden) stop();
                else start();
            }

            resize();
            start();

            var ro = window.ResizeObserver ? new ResizeObserver(function () { resize(); }) : null;
            if (ro) ro.observe(header);
            window.addEventListener('resize', resize);
            document.addEventListener('visibilitychange', onVis);

            return function () {
                stop();
                if (ro) ro.disconnect();
                window.removeEventListener('resize', resize);
                document.removeEventListener('visibilitychange', onVis);
                if (canvasBack.parentNode) canvasBack.parentNode.removeChild(canvasBack);
                if (canvasFront.parentNode) canvasFront.parentNode.removeChild(canvasFront);
                decos.forEach(function (el) { if (el.parentNode) el.parentNode.removeChild(el); });
            };
        }
    });
})();