(function () {
    'use strict';

    var F = window.BioFestival;
    if (!F) return;

    var COLORS = ['#e6c56f', '#d9807c', '#86b6d8', '#f0e6cf', '#e8a7c3', '#b9a7e6', '#93d9c0', '#f3b37a'];

    var STYLE = '.bdt-ny{position:absolute;inset:0;pointer-events:none;overflow:hidden;}' +
        '.bdt-ny canvas{position:absolute;inset:0;width:100%;height:100%;display:block;}' +
        '.bdt-ny-art{position:absolute;pointer-events:none;display:none;}' +
        '.bdt-ny-art svg{display:block;width:100%;height:100%;overflow:visible;}' +
        '.bdt-ny-art text{font-family:"Segoe Print","Comic Sans MS","Chalkboard SE","Marker Felt",cursive;font-weight:700;}' +
        '.bdt-ny-anim{transform-box:fill-box;transform-origin:center;animation:bdt-ny-bob 2.8s ease-in-out infinite;}' +
        '@keyframes bdt-ny-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.2px)}}';

    function injectStyle() {
        if (document.getElementById('bdt-ny-style')) return;
        var el = document.createElement('style');
        el.id = 'bdt-ny-style';
        el.textContent = STYLE;
        document.head.appendChild(el);
    }

    function rand(a, b) {
        return a + Math.random() * (b - a);
    }

    function pick(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    function makeBag(count) {
        var arr = [];
        for (var i = 0; i < count; i++) arr.push(i);
        for (var j = arr.length - 1; j > 0; j--) {
            var k = Math.floor(Math.random() * (j + 1));
            var t = arr[j];
            arr[j] = arr[k];
            arr[k] = t;
        }
        return arr;
    }

    function artSvg(anim) {
        var cls = anim ? ' class="bdt-ny-anim"' : '';
        var letters = [
            { x: 28, y: 45, r: -7, c: '#f2d68b', ch: 'H', d: '0s', s: 34 },
            { x: 53, y: 42, r: 5, c: '#eda9a4', ch: 'a', d: '.25s', s: 34 },
            { x: 74, y: 46, r: -3, c: '#9cc3e0', ch: 'p', d: '.5s', s: 34 },
            { x: 96, y: 41, r: 6, c: '#a8dcc4', ch: 'p', d: '.75s', s: 34 },
            { x: 118, y: 46, r: -5, c: '#f3ead2', ch: 'y', d: '1s', s: 34 },
            { x: 12, y: 86, r: 5, c: '#a8dcc4', ch: 'N', d: '.15s', s: 27 },
            { x: 34, y: 84, r: -4, c: '#f2d68b', ch: 'e', d: '.4s', s: 27 },
            { x: 52, y: 88, r: 3, c: '#eda9a4', ch: 'w', d: '.65s', s: 27 },
            { x: 78, y: 84, r: -6, c: '#9cc3e0', ch: 'Y', d: '.9s', s: 27 },
            { x: 99, y: 88, r: 4, c: '#f3ead2', ch: 'e', d: '1.15s', s: 27 },
            { x: 117, y: 84, r: -3, c: '#f2d68b', ch: 'a', d: '1.4s', s: 27 },
            { x: 135, y: 86, r: 5, c: '#eda9a4', ch: 'r', d: '1.65s', s: 27 }
        ];
        var out = '<svg viewBox="0 0 156 104" preserveAspectRatio="xMidYMid meet" aria-hidden="true">';
        out += '<path d="M14 97 Q40 90 66 96 T118 94 T150 95" fill="none" stroke="#f2d68b" stroke-opacity=".55" stroke-width="2.2" stroke-linecap="round"/>';
        out += '<path d="M18 22 l3 -7 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 z" fill="#f3ead2" fill-opacity=".8"/>';
        out += '<path d="M128 12 l2 -5 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 z" fill="#f2d68b" fill-opacity=".85"/>';
        out += '<circle cx="143" cy="64" r="2" fill="#9cc3e0" fill-opacity=".8"/>';
        out += '<circle cx="70" cy="99" r="1.8" fill="#eda9a4" fill-opacity=".8"/>';
        out += '<circle cx="4" cy="64" r="1.8" fill="#a8dcc4" fill-opacity=".8"/>';
        for (var i = 0; i < letters.length; i++) {
            var L = letters[i];
            out += '<g transform="rotate(' + L.r + ' ' + L.x + ' ' + L.y + ')">';
            out += '<text' + cls + ' style="animation-delay:' + L.d + '" x="' + L.x + '" y="' + L.y + '" font-size="' + L.s + '" fill="' + L.c + '" fill-opacity=".92">' + L.ch + '</text>';
            out += '</g>';
        }
        out += '</svg>';
        return out;
    }

    F.register('newyear', {
        mount: function (ctx) {
            var header = ctx.header;
            var layer = ctx.layer;
            var reduced = ctx.reducedMotion;

            injectStyle();

            var box = document.createElement('div');
            box.className = 'bdt-ny';
            var canvas = document.createElement('canvas');
            box.appendChild(canvas);
            layer.appendChild(box);

            var art = document.createElement('div');
            art.className = 'bdt-ny-art';
            art.innerHTML = artSvg(!reduced);
            layer.appendChild(art);

            var g = canvas.getContext('2d');
            if (!g) {
                return function () {
                    if (box.parentNode) box.parentNode.removeChild(box);
                    if (art.parentNode) art.parentNode.removeChild(art);
                };
            }

            var W = 1, Hh = 1, DPR = 1, raf = 0, lastTs = 0, running = false, now = 0, nextAt = 0.35;
            var rockets = [], sparks = [], flashes = [], zoneBag = [];

            function placeArt() {
                var hr = header.getBoundingClientRect();
                var wrap = header.querySelector('.header-wrap, .pd-header-wrap, .wrap');
                if (!wrap || wrap.children.length < 2) {
                    art.style.display = 'none';
                    return;
                }
                var cs = window.getComputedStyle(header);
                var padR = parseFloat(cs.paddingRight) || 16;
                var rightLimit = hr.right - padR;
                var last = wrap.children[wrap.children.length - 1];
                var br = last.getBoundingClientRect();
                var span = rightLimit - br.right;
                var maxH = Math.min(hr.height * 0.76, 86);
                var aspect = 1.5;
                var gap = span * 0.382;
                var availW = span - gap - 6;
                var w = Math.min(availW, maxH * aspect);
                if (w < 104) {
                    w = Math.min(104, rightLimit - br.right - 8);
                    if (w < 64) {
                        art.style.display = 'none';
                        return;
                    }
                }
                var h = w / aspect;
                if (h > maxH) {
                    h = maxH;
                    w = h * aspect;
                }
                if (h < 40) {
                    art.style.display = 'none';
                    return;
                }
                var left = br.right + gap;
                if (left + w > rightLimit) left = rightLimit - w;
                if (left < br.right + 8) left = br.right + 8;
                var top = Math.max(2, (hr.height - h) / 2);
                art.style.left = Math.round(left - hr.left) + 'px';
                art.style.top = Math.round(top) + 'px';
                art.style.width = Math.round(w) + 'px';
                art.style.height = Math.round(h) + 'px';
                art.style.display = 'block';
            }

            function resize() {
                var hr = header.getBoundingClientRect();
                W = Math.max(1, Math.round(hr.width));
                Hh = Math.max(1, Math.round(hr.height));
                DPR = Math.min(window.devicePixelRatio || 1, 2);
                canvas.width = Math.round(W * DPR);
                canvas.height = Math.round(Hh * DPR);
                g.setTransform(DPR, 0, 0, DPR, 0, 0);
                placeArt();
                if (reduced) drawStatic();
                else if (!running) draw(0.016);
            }

            function drawBurst(cx, cy, color, accent, rings, rr, dots) {
                g.globalCompositeOperation = 'lighter';
                g.lineCap = 'round';
                g.strokeStyle = color;
                g.fillStyle = color;
                g.lineWidth = 2;
                g.globalAlpha = 0.85;
                var i, a;
                for (i = 0; i < 16; i++) {
                    a = (Math.PI * 2 * i) / 16;
                    g.beginPath();
                    g.moveTo(cx + Math.cos(a) * rr * 0.32, cy + Math.sin(a) * rr * 0.32);
                    g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
                    g.stroke();
                    if (dots) {
                        g.beginPath();
                        g.arc(cx + Math.cos(a) * (rr + 4), cy + Math.sin(a) * (rr + 4), 1.5, 0, Math.PI * 2);
                        g.fill();
                    }
                }
                if (rings) {
                    g.strokeStyle = accent;
                    g.lineWidth = 1.8;
                    for (i = 0; i < 10; i++) {
                        a = (Math.PI * 2 * i) / 10 + 0.3;
                        g.beginPath();
                        g.moveTo(cx + Math.cos(a) * rr * 0.18, cy + Math.sin(a) * rr * 0.18);
                        g.lineTo(cx + Math.cos(a) * rr * 0.55, cy + Math.sin(a) * rr * 0.55);
                        g.stroke();
                    }
                }
                g.globalAlpha = 1;
                g.globalCompositeOperation = 'source-over';
            }

            function drawStatic() {
                g.clearRect(0, 0, W, Hh);
                var pos = [0.1, 0.3, 0.5, 0.7, 0.9];
                for (var p = 0; p < pos.length; p++) {
                    var cx = W * pos[p];
                    var cy = Hh * (p % 2 ? 0.36 : 0.46);
                    var color = COLORS[p % COLORS.length];
                    var accent = COLORS[(p + 3) % COLORS.length];
                    var rr = Math.min(Hh * 0.24, 24);
                    drawBurst(cx, cy, color, accent, p % 2 === 0, rr, true);
                }
            }

            function spawn() {
                if (rockets.length >= 3) return;
                if (!zoneBag.length) zoneBag = makeBag(9);
                var zone = zoneBag.pop();
                var x = ((zone + rand(0.15, 0.85)) / 9) * W;
                var ty = rand(Hh * 0.1, Hh * 0.5);
                var dur = rand(0.75, 1.15);
                rockets.push({
                    x: x,
                    y: Hh + 3,
                    ty: ty,
                    vy: -(Hh + 3 - ty) / dur,
                    vx: rand(-12, 12),
                    color: pick(COLORS),
                    accent: pick(COLORS)
                });
            }

            function explode(x, y, color, accent) {
                flashes.push({
                    x: x,
                    y: y,
                    life: 0,
                    ttl: 0.38,
                    rr: Math.min(Hh * 0.34, rand(20, 28)),
                    color: color
                });
                var power = Math.min(Hh * 0.55, rand(24, 40));
                var tilt = rand(0, Math.PI * 2);
                var ox = Math.cos(tilt);
                var oy = Math.sin(tilt);
                var squash = rand(0.7, 1);
                var n = Math.round(rand(18, 26));
                var i, a, sp, dx, dy;
                for (i = 0; i < n; i++) {
                    a = (Math.PI * 2 * i) / n + rand(-0.16, 0.16);
                    sp = power * rand(0.55, 1);
                    dx = Math.cos(a);
                    dy = Math.sin(a) * squash;
                    sparks.push({
                        x: x,
                        y: y,
                        px: x,
                        py: y,
                        vx: (dx * ox - dy * oy) * sp,
                        vy: (dx * oy + dy * ox) * sp,
                        r: rand(1.2, 2.3),
                        color: Math.random() < 0.22 ? accent : color,
                        life: 0,
                        ttl: rand(1.3, 2),
                        trail: Math.random() < 0.45
                    });
                }
                if (Math.random() < 0.55) {
                    var n2 = Math.round(rand(9, 13));
                    var p2 = power * 0.46;
                    for (i = 0; i < n2; i++) {
                        a = (Math.PI * 2 * i) / n2 + 0.25 + rand(-0.14, 0.14);
                        sp = p2 * rand(0.7, 1);
                        dx = Math.cos(a);
                        dy = Math.sin(a) * squash;
                        sparks.push({
                            x: x,
                            y: y,
                            px: x,
                            py: y,
                            vx: (dx * ox - dy * oy) * sp,
                            vy: (dx * oy + dy * ox) * sp,
                            r: rand(1.1, 1.9),
                            color: accent,
                            life: 0,
                            ttl: rand(1, 1.6),
                            trail: false
                        });
                    }
                }
                if (sparks.length > 460) sparks.splice(0, sparks.length - 460);
            }

            function draw(dt) {
                now += dt;
                if (now >= nextAt) {
                    spawn();
                    nextAt = now + rand(0.34, 0.66);
                }

                g.clearRect(0, 0, W, Hh);

                var i;
                for (i = rockets.length - 1; i >= 0; i--) {
                    var r = rockets[i];
                    r.y += r.vy * dt;
                    r.x += r.vx * dt;
                    if (r.y <= r.ty) {
                        explode(r.x, r.y, r.color, r.accent);
                        rockets.splice(i, 1);
                    }
                }

                for (i = flashes.length - 1; i >= 0; i--) {
                    flashes[i].life += dt;
                    if (flashes[i].life >= flashes[i].ttl) flashes.splice(i, 1);
                }

                for (i = sparks.length - 1; i >= 0; i--) {
                    var s = sparks[i];
                    s.life += dt;
                    if (s.life >= s.ttl) {
                        sparks.splice(i, 1);
                        continue;
                    }
                    s.px = s.x;
                    s.py = s.y;
                    s.vx -= s.vx * 1.25 * dt;
                    s.vy -= s.vy * 1.25 * dt;
                    s.vy += 19 * dt;
                    s.x += s.vx * dt;
                    s.y += s.vy * dt;
                }

                g.globalCompositeOperation = 'lighter';
                g.lineCap = 'round';

                for (i = 0; i < flashes.length; i++) {
                    var fl = flashes[i];
                    var fk = 1 - fl.life / fl.ttl;
                    var grad = g.createRadialGradient(fl.x, fl.y, 0, fl.x, fl.y, fl.rr * (1.4 - fk * 0.4));
                    grad.addColorStop(0, fl.color);
                    grad.addColorStop(1, 'rgba(0,0,0,0)');
                    g.globalAlpha = fk * 0.46;
                    g.fillStyle = grad;
                    g.beginPath();
                    g.arc(fl.x, fl.y, fl.rr * (1.4 - fk * 0.4), 0, Math.PI * 2);
                    g.fill();
                }

                for (i = 0; i < rockets.length; i++) {
                    var rk = rockets[i];
                    g.globalAlpha = 0.9;
                    g.strokeStyle = rk.color;
                    g.lineWidth = 1.7;
                    g.beginPath();
                    g.moveTo(rk.x - rk.vx * 0.05, rk.y - rk.vy * 0.05);
                    g.lineTo(rk.x, rk.y);
                    g.stroke();
                    g.fillStyle = '#fff6df';
                    g.beginPath();
                    g.arc(rk.x, rk.y, 1.6, 0, Math.PI * 2);
                    g.fill();
                }

                for (i = 0; i < sparks.length; i++) {
                    var sp2 = sparks[i];
                    var k = 1 - sp2.life / sp2.ttl;
                    var al = Math.min(1, k * 1.3);
                    if (sp2.trail) {
                        g.globalAlpha = al * 0.55;
                        g.strokeStyle = sp2.color;
                        g.lineWidth = Math.max(0.8, sp2.r * 0.9);
                        g.beginPath();
                        g.moveTo(sp2.px, sp2.py);
                        g.lineTo(sp2.x, sp2.y);
                        g.stroke();
                    }
                    g.globalAlpha = al * 0.95;
                    g.fillStyle = sp2.color;
                    g.beginPath();
                    g.arc(sp2.x, sp2.y, sp2.r * (0.55 + 0.45 * k), 0, Math.PI * 2);
                    g.fill();
                }

                g.globalAlpha = 1;
                g.globalCompositeOperation = 'source-over';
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

            function onVis() {
                if (document.hidden) stop();
                else start();
            }

            resize();
            if (!reduced) start();

            var ro = window.ResizeObserver ? new ResizeObserver(function () { resize(); }) : null;
            if (ro) ro.observe(header);
            if (!reduced) document.addEventListener('visibilitychange', onVis);

            return function () {
                stop();
                if (ro) ro.disconnect();
                document.removeEventListener('visibilitychange', onVis);
                if (box.parentNode) box.parentNode.removeChild(box);
                if (art.parentNode) art.parentNode.removeChild(art);
            };
        }
    });
})();