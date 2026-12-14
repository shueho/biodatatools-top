(function (global) {
    'use strict';

    const ENC = new TextEncoder();
    const K = 0.5522847498307936;
    const FONTS = {
        F1: 'Helvetica',
        F2: 'Helvetica-Bold',
        F3: 'Helvetica-Oblique',
        F4: 'Helvetica-BoldOblique',
        F5: 'Times-Roman',
        F6: 'Times-Bold',
        F7: 'Times-Italic',
        F8: 'Times-BoldItalic',
        F9: 'Courier',
        F10: 'Courier-Bold'
    };
    const INHERIT = [
        'fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin',
        'stroke-miterlimit', 'stroke-dasharray', 'fill-opacity', 'stroke-opacity',
        'fill-rule', 'font-family', 'font-size', 'font-weight', 'font-style',
        'text-anchor', 'letter-spacing', 'visibility', 'color'
    ];

    function num(v, def) {
        const n = parseFloat(v);
        return isFinite(n) ? n : def;
    }

    function numLen(v, fs, def) {
        if (v === null || v === undefined || v === '') return def;
        const m = /^\s*(-?[\d.]+(?:[eE][-+]?\d+)?)\s*(em|ex|px|pt|pc|mm|cm|in|%)?\s*$/.exec(String(v));
        if (!m) return def;
        const n = parseFloat(m[1]);
        if (!isFinite(n)) return def;
        const u = (m[2] || '').toLowerCase();
        if (u === 'em') return n * fs;
        if (u === 'ex') return n * fs * 0.5;
        if (u === '%') return n / 100 * fs;
        if (u === 'pt') return n * 4 / 3;
        if (u === 'pc') return n * 16;
        if (u === 'mm') return n * 96 / 25.4;
        if (u === 'cm') return n * 96 / 2.54;
        if (u === 'in') return n * 96;
        return n;
    }

    function f(n) {
        if (!isFinite(n)) n = 0;
        let r = Math.round(n * 1000) / 1000;
        if (Object.is(r, -0)) r = 0;
        return String(r);
    }

    function mul(m, t) {
        return [
            m[0] * t[0] + m[2] * t[1],
            m[1] * t[0] + m[3] * t[1],
            m[0] * t[2] + m[2] * t[3],
            m[1] * t[2] + m[3] * t[3],
            m[0] * t[4] + m[2] * t[5] + m[4],
            m[1] * t[4] + m[3] * t[5] + m[5]
        ];
    }

    function isIdentity(m) {
        return m[0] === 1 && m[1] === 0 && m[2] === 0 && m[3] === 1 && m[4] === 0 && m[5] === 0;
    }

    function parseTransform(str) {
        let m = [1, 0, 0, 1, 0, 0];
        if (!str) return m;
        const re = /(matrix|translate|scale|rotate|skewX|skewY)\s*\(([^)]*)\)/g;
        let g;
        while ((g = re.exec(str))) {
            const a = g[2].split(/[\s,]+/).filter(s => s !== '').map(Number);
            let t = null;
            if (g[1] === 'matrix') {
                t = [a[0] || 0, a[1] || 0, a[2] || 0, a[3] || 0, a[4] || 0, a[5] || 0];
            } else if (g[1] === 'translate') {
                t = [1, 0, 0, 1, a[0] || 0, a[1] || 0];
            } else if (g[1] === 'scale') {
                const sx = a[0] === undefined ? 1 : a[0];
                const sy = a.length > 1 ? a[1] : sx;
                t = [sx, 0, 0, sy, 0, 0];
            } else if (g[1] === 'rotate') {
                const rad = (a[0] || 0) * Math.PI / 180;
                const cs = Math.cos(rad);
                const sn = Math.sin(rad);
                if (a.length >= 3) {
                    const cx = a[1];
                    const cy = a[2];
                    t = [cs, sn, -sn, cs, cx - cs * cx + sn * cy, cy - sn * cx - cs * cy];
                } else {
                    t = [cs, sn, -sn, cs, 0, 0];
                }
            } else if (g[1] === 'skewX') {
                t = [1, 0, Math.tan((a[0] || 0) * Math.PI / 180), 1, 0, 0];
            } else if (g[1] === 'skewY') {
                t = [1, Math.tan((a[0] || 0) * Math.PI / 180), 0, 1, 0, 0];
            }
            if (t) m = mul(m, t);
        }
        return m;
    }

    let probeCtx = null;

    function colorOf(value) {
        if (!value) return null;
        let v = String(value).trim();
        if (!v || v === 'none' || v === 'transparent') return null;
        if (v === 'currentColor') return null;
        if (!probeCtx) {
            const c = document.createElement('canvas');
            c.width = 1;
            c.height = 1;
            probeCtx = c.getContext('2d');
        }
        probeCtx.fillStyle = '#000000';
        probeCtx.fillStyle = v;
        const s = probeCtx.fillStyle;
        if (s.charAt(0) === '#') {
            return {
                r: parseInt(s.substr(1, 2), 16) / 255,
                g: parseInt(s.substr(3, 2), 16) / 255,
                b: parseInt(s.substr(5, 2), 16) / 255,
                a: 1
            };
        }
        const m = s.match(/rgba?\(([^)]+)\)/);
        if (m) {
            const p = m[1].split(',').map(Number);
            return {
                r: (p[0] || 0) / 255,
                g: (p[1] || 0) / 255,
                b: (p[2] || 0) / 255,
                a: p.length > 3 ? p[3] : 1
            };
        }
        return { r: 0, g: 0, b: 0, a: 1 };
    }

    function rgbOp(c) {
        return f(c.r) + ' ' + f(c.g) + ' ' + f(c.b);
    }

    function arcSegments(x1, y1, rx, ry, phi, fa, fs, x2, y2) {
        if (rx === 0 || ry === 0) return [[x2, y2, x2, y2, x2, y2]];
        const rad = Math.PI / 180 * phi;
        const cos = Math.cos(rad);
        const sin = Math.sin(rad);
        const dx = (x1 - x2) / 2;
        const dy = (y1 - y2) / 2;
        const x1p = cos * dx + sin * dy;
        const y1p = -sin * dx + cos * dy;
        rx = Math.abs(rx);
        ry = Math.abs(ry);
        const lambda = (x1p * x1p) / (rx * rx) + (y1p * y1p) / (ry * ry);
        if (lambda > 1) {
            const s = Math.sqrt(lambda);
            rx *= s;
            ry *= s;
        }
        const sign = (fa === fs) ? -1 : 1;
        let n = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p;
        if (n < 0) n = 0;
        const den = rx * rx * y1p * y1p + ry * ry * x1p * x1p;
        const coef = sign * Math.sqrt(den === 0 ? 0 : n / den);
        const cxp = coef * (rx * y1p / ry);
        const cyp = coef * (-ry * x1p / rx);
        const cx = cos * cxp - sin * cyp + (x1 + x2) / 2;
        const cy = sin * cxp + cos * cyp + (y1 + y2) / 2;
        const angle = (ux, uy, vx, vy) => {
            const d = Math.sqrt((ux * ux + uy * uy) * (vx * vx + vy * vy));
            if (d === 0) return 0;
            let a = Math.acos(Math.max(-1, Math.min(1, (ux * vx + uy * vy) / d)));
            if (ux * vy - uy * vx < 0) a = -a;
            return a;
        };
        const th1 = angle(1, 0, (x1p - cxp) / rx, (y1p - cyp) / ry);
        let dth = angle((x1p - cxp) / rx, (y1p - cyp) / ry, (-x1p - cxp) / rx, (-y1p - cyp) / ry);
        if (!fs && dth > 0) dth -= 2 * Math.PI;
        if (fs && dth < 0) dth += 2 * Math.PI;
        const segs = Math.max(1, Math.ceil(Math.abs(dth) / (Math.PI / 2)));
        const delta = dth / segs;
        const t = 4 / 3 * Math.tan(delta / 4);
        const out = [];
        let th = th1;
        for (let i = 0; i < segs; i++) {
            const th2 = th + delta;
            const c1 = Math.cos(th);
            const s1 = Math.sin(th);
            const c2 = Math.cos(th2);
            const s2 = Math.sin(th2);
            const e1x = c1 - t * s1;
            const e1y = s1 + t * c1;
            const e2x = c2 + t * s2;
            const e2y = s2 - t * c2;
            const px = cx + rx * cos * c2 - ry * sin * s2;
            const py = cy + rx * sin * c2 + ry * cos * s2;
            const q1x = cx + rx * cos * e1x - ry * sin * e1y;
            const q1y = cy + rx * sin * e1x + ry * cos * e1y;
            const q2x = cx + rx * cos * e2x - ry * sin * e2y;
            const q2y = cy + rx * sin * e2x + ry * cos * e2y;
            out.push([q1x, q1y, q2x, q2y, px, py]);
            th = th2;
        }
        return out;
    }

    function pathToPdf(d) {
        if (!d) return '';
        const tokens = d.match(/[MmLlHhVvCcSsQqTtAaZz]|-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g);
        if (!tokens) return '';
        const out = [];
        let i = 0;
        let cmd = '';
        let x = 0, y = 0;
        let sx = 0, sy = 0;
        let px = 0, py = 0;
        let qx = 0, qy = 0;
        const read = () => parseFloat(tokens[i++]);
        while (i < tokens.length) {
            if (/[A-Za-z]/.test(tokens[i])) cmd = tokens[i++];
            if (!cmd) break;
            const rel = cmd === cmd.toLowerCase();
            const c = cmd.toUpperCase();
            const ox = rel ? x : 0;
            const oy = rel ? y : 0;
            if (c === 'M') {
                x = read() + ox;
                y = read() + oy;
                sx = x;
                sy = y;
                out.push(f(x) + ' ' + f(y) + ' m');
                cmd = rel ? 'l' : 'L';
            } else if (c === 'L') {
                x = read() + ox;
                y = read() + oy;
                out.push(f(x) + ' ' + f(y) + ' l');
            } else if (c === 'H') {
                x = read() + ox;
                out.push(f(x) + ' ' + f(y) + ' l');
            } else if (c === 'V') {
                y = read() + oy;
                out.push(f(x) + ' ' + f(y) + ' l');
            } else if (c === 'C') {
                const x1 = read() + ox;
                const y1 = read() + oy;
                const x2 = read() + ox;
                const y2 = read() + oy;
                const x3 = read() + ox;
                const y3 = read() + oy;
                out.push([x1, y1, x2, y2, x3, y3].map(f).join(' ') + ' c');
                px = x2;
                py = y2;
                x = x3;
                y = y3;
            } else if (c === 'S') {
                const x1 = 2 * x - px;
                const y1 = 2 * y - py;
                const x2 = read() + ox;
                const y2 = read() + oy;
                const x3 = read() + ox;
                const y3 = read() + oy;
                out.push([x1, y1, x2, y2, x3, y3].map(f).join(' ') + ' c');
                px = x2;
                py = y2;
                x = x3;
                y = y3;
            } else if (c === 'Q') {
                const q1x = read() + ox;
                const q1y = read() + oy;
                const q2x = read() + ox;
                const q2y = read() + oy;
                const c1x = x + 2 / 3 * (q1x - x);
                const c1y = y + 2 / 3 * (q1y - y);
                const c2x = q2x + 2 / 3 * (q1x - q2x);
                const c2y = q2y + 2 / 3 * (q1y - q2y);
                out.push([c1x, c1y, c2x, c2y, q2x, q2y].map(f).join(' ') + ' c');
                qx = q1x;
                qy = q1y;
                x = q2x;
                y = q2y;
            } else if (c === 'T') {
                const q1x = 2 * x - qx;
                const q1y = 2 * y - qy;
                const q2x = read() + ox;
                const q2y = read() + oy;
                const c1x = x + 2 / 3 * (q1x - x);
                const c1y = y + 2 / 3 * (q1y - y);
                const c2x = q2x + 2 / 3 * (q1x - q2x);
                const c2y = q2y + 2 / 3 * (q1y - q2y);
                out.push([c1x, c1y, c2x, c2y, q2x, q2y].map(f).join(' ') + ' c');
                qx = q1x;
                qy = q1y;
                x = q2x;
                y = q2y;
            } else if (c === 'A') {
                const rx = read();
                const ry = read();
                const rot = read();
                const fa = read() ? 1 : 0;
                const fs = read() ? 1 : 0;
                const nx = read() + ox;
                const ny = read() + oy;
                const segs = arcSegments(x, y, rx, ry, rot, fa, fs, nx, ny);
                for (const s of segs) out.push(s.map(f).join(' ') + ' c');
                x = nx;
                y = ny;
            } else if (c === 'Z') {
                out.push('h');
                x = sx;
                y = sy;
            } else {
                break;
            }
        }
        return out.join('\n');
    }

    function roundRectPath(x, y, w, h, rx, ry) {
        const out = [];
        const kx = rx * K;
        const ky = ry * K;
        out.push(f(x + rx) + ' ' + f(y) + ' m');
        out.push(f(x + w - rx) + ' ' + f(y) + ' l');
        out.push([x + w - rx + kx, y, x + w, y + ry - ky, x + w, y + ry].map(f).join(' ') + ' c');
        out.push(f(x + w) + ' ' + f(y + h - ry) + ' l');
        out.push([x + w, y + h - ry + ky, x + w - rx + kx, y + h, x + w - rx, y + h].map(f).join(' ') + ' c');
        out.push(f(x + rx) + ' ' + f(y + h) + ' l');
        out.push([x + rx - kx, y + h, x, y + h - ry + ky, x, y + h - ry].map(f).join(' ') + ' c');
        out.push(f(x) + ' ' + f(y + ry) + ' l');
        out.push([x, y + ry - ky, x + rx - kx, y, x + rx, y].map(f).join(' ') + ' c');
        out.push('h');
        return out.join('\n');
    }

    function ellipsePath(cx, cy, rx, ry) {
        const kx = rx * K;
        const ky = ry * K;
        const out = [];
        out.push(f(cx + rx) + ' ' + f(cy) + ' m');
        out.push([cx + rx, cy + ky, cx + kx, cy + ry, cx, cy + ry].map(f).join(' ') + ' c');
        out.push([cx - kx, cy + ry, cx - rx, cy + ky, cx - rx, cy].map(f).join(' ') + ' c');
        out.push([cx - rx, cy - ky, cx - kx, cy - ry, cx, cy - ry].map(f).join(' ') + ' c');
        out.push([cx + kx, cy - ry, cx + rx, cy - ky, cx + rx, cy].map(f).join(' ') + ' c');
        out.push('h');
        return out.join('\n');
    }

    function buildPath(el) {
        const tag = el.localName;
        if (tag === 'path') return pathToPdf(el.getAttribute('d'));
        if (tag === 'rect') {
            const x = num(el.getAttribute('x'), 0);
            const y = num(el.getAttribute('y'), 0);
            const w = num(el.getAttribute('width'), 0);
            const h = num(el.getAttribute('height'), 0);
            if (w <= 0 || h <= 0) return '';
            let rx = num(el.getAttribute('rx'), 0);
            let ry = num(el.getAttribute('ry'), 0);
            if (rx > 0 && ry <= 0) ry = rx;
            if (ry > 0 && rx <= 0) rx = ry;
            rx = Math.min(rx, w / 2);
            ry = Math.min(ry, h / 2);
            if (rx > 0 && ry > 0) return roundRectPath(x, y, w, h, rx, ry);
            return [f(x) + ' ' + f(y) + ' m', f(x + w) + ' ' + f(y) + ' l', f(x + w) + ' ' + f(y + h) + ' l', f(x) + ' ' + f(y + h) + ' l', 'h'].join('\n');
        }
        if (tag === 'circle') {
            const r = num(el.getAttribute('r'), 0);
            if (r <= 0) return '';
            return ellipsePath(num(el.getAttribute('cx'), 0), num(el.getAttribute('cy'), 0), r, r);
        }
        if (tag === 'ellipse') {
            const rx = num(el.getAttribute('rx'), 0);
            const ry = num(el.getAttribute('ry'), 0);
            if (rx <= 0 || ry <= 0) return '';
            return ellipsePath(num(el.getAttribute('cx'), 0), num(el.getAttribute('cy'), 0), rx, ry);
        }
        if (tag === 'line') {
            return f(num(el.getAttribute('x1'), 0)) + ' ' + f(num(el.getAttribute('y1'), 0)) + ' m\n' +
                f(num(el.getAttribute('x2'), 0)) + ' ' + f(num(el.getAttribute('y2'), 0)) + ' l';
        }
        if (tag === 'polyline' || tag === 'polygon') {
            const pts = (el.getAttribute('points') || '').trim().split(/[\s,]+/).map(Number).filter(n => isFinite(n));
            if (pts.length < 4) return '';
            const out = [f(pts[0]) + ' ' + f(pts[1]) + ' m'];
            for (let i = 2; i + 1 < pts.length; i += 2) out.push(f(pts[i]) + ' ' + f(pts[i + 1]) + ' l');
            if (tag === 'polygon') out.push('h');
            return out.join('\n');
        }
        return '';
    }

    function readStyle(el) {
        const o = {};
        for (const k of INHERIT) {
            const v = el.getAttribute(k);
            if (v !== null && v !== '') o[k] = v;
        }
        const st = el.getAttribute('style');
        if (st) {
            st.split(';').forEach(part => {
                const i = part.indexOf(':');
                if (i < 0) return;
                const k = part.slice(0, i).trim().toLowerCase();
                const v = part.slice(i + 1).trim();
                if (k && v) o[k] = v;
            });
        }
        return o;
    }

    function findRef(root, id) {
        if (!id) return null;
        try {
            return root.querySelector('[id="' + id.replace(/["\\]/g, '\\$&') + '"]');
        } catch (e) {
            return null;
        }
    }

    function urlId(v) {
        if (!v) return '';
        const m = /url\(\s*['"]?#([^)'"\s]+)['"]?\s*\)/.exec(v);
        return m ? m[1] : '';
    }

    function collectStops(grad, root) {
        const stops = [];
        const push = g => {
            for (const s of g.children) {
                if (s.localName !== 'stop') continue;
                const st = readStyle(s);
                const offRaw = s.getAttribute('offset') || '0';
                let off = parseFloat(offRaw);
                if (!isFinite(off)) off = 0;
                if (/%\s*$/.test(offRaw)) off = off / 100;
                const cRaw = st['stop-color'] || s.getAttribute('stop-color') || '#000000';
                const c = colorOf(cRaw === 'currentColor' ? '#000000' : cRaw) || { r: 0, g: 0, b: 0, a: 1 };
                stops.push({ o: Math.max(0, Math.min(1, off)), c: c });
            }
        };
        push(grad);
        let href = grad.getAttribute('href') || grad.getAttribute('xlink:href');
        let guard = 0;
        while (stops.length === 0 && href && href.charAt(0) === '#' && guard++ < 8) {
            const parent = findRef(root, href.slice(1));
            if (!parent) break;
            push(parent);
            href = parent.getAttribute('href') || parent.getAttribute('xlink:href');
        }
        stops.sort((a, b) => a.o - b.o);
        if (!stops.length) stops.push({ o: 0, c: { r: 0, g: 0, b: 0, a: 1 } }, { o: 1, c: { r: 0, g: 0, b: 0, a: 1 } });
        if (stops.length === 1) stops.push({ o: 1, c: stops[0].c });
        for (let i = 1; i < stops.length; i++) {
            if (stops[i].o <= stops[i - 1].o) stops[i].o = Math.min(1, stops[i - 1].o + 0.0001);
        }
        return stops;
    }

    function shadingFunction(stops) {
        const funcs = [];
        const encode = [];
        const bounds = [];
        for (let i = 0; i < stops.length - 1; i++) {
            funcs.push('<< /FunctionType 2 /Domain [0 1] /C0 [' + rgbOp(stops[i].c) + '] /C1 [' +
                rgbOp(stops[i + 1].c) + '] /N 1 >>');
            encode.push('0 1');
        }
        for (let i = 1; i < stops.length - 1; i++) bounds.push(f(stops[i].o));
        return '<< /FunctionType 3 /Domain [0 1] /Functions [' + funcs.join(' ') +
            '] /Bounds [' + bounds.join(' ') + '] /Encode [' + encode.join(' ') + '] >>';
    }

    function makeGradient(grad, bbox, root, ctm) {
        const isRadial = grad.localName === 'radialGradient';
        const units = grad.getAttribute('gradientUnits') || 'objectBoundingBox';
        const gt = parseTransform(grad.getAttribute('gradientTransform'));
        let T;
        if (units === 'userSpaceOnUse') {
            T = gt;
        } else {
            const w = bbox.width > 0 ? bbox.width : 1;
            const h = bbox.height > 0 ? bbox.height : 1;
            T = mul([w, 0, 0, h, bbox.x, bbox.y], gt);
        }
        const matrix = mul(ctm, T);
        const stops = collectStops(grad, root);
        const fn = shadingFunction(stops);
        let shading;
        if (isRadial) {
            const cx = num(grad.getAttribute('cx'), units === 'userSpaceOnUse' ? 0 : 0.5);
            const cy = num(grad.getAttribute('cy'), units === 'userSpaceOnUse' ? 0 : 0.5);
            const r = num(grad.getAttribute('r'), units === 'userSpaceOnUse' ? 0 : 0.5);
            const fx = num(grad.getAttribute('fx'), cx);
            const fy = num(grad.getAttribute('fy'), cy);
            shading = '<< /ShadingType 3 /ColorSpace /DeviceRGB /Coords [' + [fx, fy, 0, cx, cy, Math.max(r, 0.0001)].map(f).join(' ') +
                '] /Function ' + fn + ' /Extend [true true] >>';
        } else {
            const x1 = num(grad.getAttribute('x1'), units === 'userSpaceOnUse' ? 0 : 0);
            const y1 = num(grad.getAttribute('y1'), units === 'userSpaceOnUse' ? 0 : 0);
            const x2 = num(grad.getAttribute('x2'), units === 'userSpaceOnUse' ? 1 : 1);
            const y2 = num(grad.getAttribute('y2'), units === 'userSpaceOnUse' ? 0 : 0);
            shading = '<< /ShadingType 2 /ColorSpace /DeviceRGB /Coords [' + [x1, y1, x2, y2].map(f).join(' ') +
                '] /Function ' + fn + ' /Extend [true true] >>';
        }
        return '<< /Type /Pattern /PatternType 2 /Matrix [' + matrix.map(f).join(' ') + '] /Shading ' + shading + ' >>';
    }

    function utf16Hex(s) {
        let out = '';
        for (let i = 0; i < s.length; i++) {
            let code = s.charCodeAt(i);
            if (code >= 0xD800 && code <= 0xDBFF && i + 1 < s.length) {
                const next = s.charCodeAt(i + 1);
                if (next >= 0xDC00 && next <= 0xDFFF) {
                    code = 0x10000 + ((code - 0xD800) << 10) + (next - 0xDC00);
                    i++;
                }
            }
            if (code > 0xFFFF) {
                code -= 0x10000;
                const hi = 0xD800 + (code >> 10);
                const lo = 0xDC00 + (code & 0x3FF);
                out += hi.toString(16).toUpperCase().padStart(4, '0');
                out += lo.toString(16).toUpperCase().padStart(4, '0');
            } else {
                out += code.toString(16).toUpperCase().padStart(4, '0');
            }
        }
        return out;
    }

    function latinWidth(ch) {
        if ('iljI.,:;\'!|'.indexOf(ch) >= 0) return 0.28;
        if ('mM'.indexOf(ch) >= 0) return 0.86;
        if ('wW'.indexOf(ch) >= 0) return 0.78;
        if ('ABDEFHKLNOPQRSTUVXYZ&@'.indexOf(ch) >= 0) return 0.68;
        if ('a'.indexOf(ch) >= 0) return 0.55;
        if ('bcdeghnopqu'.indexOf(ch) >= 0) return 0.55;
        if ('fktrvxyz'.indexOf(ch) >= 0) return 0.42;
        if ('s'.indexOf(ch) >= 0) return 0.47;
        if ('C'.indexOf(ch) >= 0) return 0.7;
        if ('G'.indexOf(ch) >= 0) return 0.74;
        if ('J'.indexOf(ch) >= 0) return 0.48;
        if (' '.indexOf(ch) >= 0) return 0.28;
        if ('²³¹'.indexOf(ch) >= 0) return 0.37;
        if ('°±×÷'.indexOf(ch) >= 0) return 0.5;
        if (ch >= '0' && ch <= '9') return 0.556;
        return 0.55;
    }

    const WIN_EXTRA = {
        0x20AC: 0x80, 0x201A: 0x82, 0x0192: 0x83, 0x201E: 0x84, 0x2026: 0x85, 0x2020: 0x86,
        0x2021: 0x87, 0x02C6: 0x88, 0x2030: 0x89, 0x0160: 0x8A, 0x2039: 0x8B, 0x0152: 0x8C,
        0x017D: 0x8E, 0x2018: 0x91, 0x2019: 0x92, 0x201C: 0x93, 0x201D: 0x94, 0x2022: 0x95,
        0x2013: 0x96, 0x2014: 0x97, 0x02DC: 0x98, 0x2122: 0x99, 0x0161: 0x9A, 0x203A: 0x9B,
        0x0153: 0x9C, 0x017E: 0x9E, 0x0178: 0x9F, 0x2212: 0x2D, 0x00A0: 0x20, 0x2009: 0x20,
        0x200A: 0x20, 0x2215: 0x2F, 0x2032: 0xA2, 0x2033: 0xA3, 0x2035: 0xA2
    };

    function winByte(code) {
        if (code >= 0x20 && code <= 0x7E) return code;
        if (code >= 0xA0 && code <= 0xFF) return code;
        if (Object.prototype.hasOwnProperty.call(WIN_EXTRA, code)) return WIN_EXTRA[code];
        return -1;
    }

    function isLatinCode(code) {
        return winByte(code) >= 0;
    }

    function latinString(s) {
        const bytes = [];
        let printable = true;
        for (let i = 0; i < s.length; i++) {
            const b = winByte(s.charCodeAt(i));
            const v = b < 0 ? 0x3F : b;
            bytes.push(v);
            if (v < 0x20 || v > 0x7E) printable = false;
        }
        if (printable) {
            let out = '';
            bytes.forEach(b => { out += String.fromCharCode(b); });
            return '(' + out.replace(/[\\()]/g, m => '\\' + m) + ')';
        }
        return '<' + bytes.map(b => b.toString(16).toUpperCase().padStart(2, '0')).join('') + '>';
    }

    function pickFont(family, weight, style) {
        const fam = String(family || '').toLowerCase();
        const bold = /bold|bolder|[6-9]00/.test(String(weight || ''));
        const italic = /italic|oblique/.test(String(style || ''));
        if (/mono|courier|consolas|menlo/.test(fam)) return bold ? 'F10' : 'F9';
        const serif = /times|serif|song|stsong|simsun|宋|georgia|garamond|minion/.test(fam) && !/sans/.test(fam);
        if (serif) {
            if (bold && italic) return 'F8';
            if (bold) return 'F6';
            if (italic) return 'F7';
            return 'F5';
        }
        if (bold && italic) return 'F4';
        if (bold) return 'F2';
        if (italic) return 'F3';
        return 'F1';
    }

    function buildDocument(content, meta) {
        const objs = [];
        const add = s => {
            objs.push(s);
            return objs.length;
        };

        const gsIds = {};
        meta.extgstates.forEach(g => {
            gsIds[g.name] = add('<< /Type /ExtGState /ca ' + f(g.ca) + ' /CA ' + f(g.CA) + ' >>');
        });

        const patIds = {};
        meta.patterns.forEach(p => {
            patIds[p.name] = add(p.dict);
        });

        const fontIds = {};
        Object.keys(meta.fonts).forEach(name => {
            fontIds[name] = add('<< /Type /Font /Subtype /Type1 /BaseFont /' + meta.fonts[name] +
                ' /Encoding /WinAnsiEncoding >>');
        });

        let cjkId = 0;
        if (meta.cjk) {
            const descId = add('<< /Type /FontDescriptor /FontName /STSong-Light /Flags 6 ' +
                '/FontBBox [-25 -254 1000 880] /ItalicAngle 0 /Ascent 880 /Descent -120 ' +
                '/CapHeight 880 /StemV 80 >>');
            const cidId = add('<< /Type /Font /Subtype /CIDFontType0 /BaseFont /STSong-Light /CIDSystemInfo ' +
                '<< /Registry (Adobe) /Ordering (GB1) /Supplement 2 >> /FontDescriptor ' + descId +
                ' 0 R /DW 1000 >>');
            const cmap = meta.cmap || '';
            const toUni = add('<< /Length ' + ENC.encode(cmap).length + ' >>\nstream\n' + cmap + '\nendstream');
            cjkId = add('<< /Type /Font /Subtype /Type0 /BaseFont /STSong-Light /Encoding /UniGB-UCS2-H ' +
                '/DescendantFonts [' + cidId + ' 0 R] /ToUnicode ' + toUni + ' 0 R >>');
        }

        const contentId = add('<< /Length ' + ENC.encode(content).length + ' >>\nstream\n' + content + '\nendstream');

        const fontParts = [];
        if (cjkId) fontParts.push('/F0 ' + cjkId + ' 0 R');
        Object.keys(fontIds).forEach(n => fontParts.push('/' + n + ' ' + fontIds[n] + ' 0 R'));

        const gsParts = Object.keys(gsIds).map(n => '/' + n + ' ' + gsIds[n] + ' 0 R');
        const patParts = Object.keys(patIds).map(n => '/' + n + ' ' + patIds[n] + ' 0 R');

        let res = '<< /ProcSet [/PDF /Text]';
        if (fontParts.length) res += ' /Font << ' + fontParts.join(' ') + ' >>';
        if (gsParts.length) res += ' /ExtGState << ' + gsParts.join(' ') + ' >>';
        if (patParts.length) res += ' /Pattern << ' + patParts.join(' ') + ' >>';
        res += ' >>';

        const pagesId = objs.length + 2;
        const pageId = objs.length + 1;
        add('<< /Type /Page /Parent PAGES 0 R /MediaBox [0 0 ' + f(meta.width) + ' ' + f(meta.height) +
            '] /Resources ' + res + ' /Contents ' + contentId + ' 0 R >>');
        add('<< /Type /Pages /Kids [PAGE 0 R] /Count 1 >>');

        const pages = objs[pagesId - 1].replace('PAGE', String(pageId));
        objs[pagesId - 1] = pages;
        const page = objs[pageId - 1].replace('PAGES', String(pagesId));
        objs[pageId - 1] = page;

        let infoId = 0;
        if (meta.title) {
            infoId = add('<< /Title <FEFF' + utf16Hex(meta.title) + '> /Producer (BioDataTools) >>');
        }

        const catalogId = add('<< /Type /Catalog /Pages ' + pagesId + ' 0 R >>');

        const chunks = [];
        let len = 0;
        const push = b => {
            chunks.push(b);
            len += b.length;
        };
        push(ENC.encode('%PDF-1.7\n'));
        push(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));

        const offsets = [];
        objs.forEach((o, i) => {
            offsets.push(len);
            push(ENC.encode((i + 1) + ' 0 obj\n' + o + '\nendobj\n'));
        });

        const xrefPos = len;
        let xref = 'xref\n0 ' + (objs.length + 1) + '\n0000000000 65535 f \n';
        offsets.forEach(off => {
            xref += String(off).padStart(10, '0') + ' 00000 n \n';
        });
        push(ENC.encode(xref));
        push(ENC.encode('trailer\n<< /Size ' + (objs.length + 1) + ' /Root ' + catalogId + ' 0 R' +
            (infoId ? ' /Info ' + infoId + ' 0 R' : '') + ' >>\nstartxref\n' + xrefPos + '\n%%EOF\n'));

        const out = new Uint8Array(len);
        let p = 0;
        chunks.forEach(c => {
            out.set(c, p);
            p += c.length;
        });
        return out;
    }

    function Emitter(root) {
        this.root = root;
        this.out = [];
        this.fonts = {};
        this.cjk = false;
        this.charSet = new Set();
        this.extgstates = [];
        this.gsKeys = {};
        this.patterns = [];
        this.patternSeq = 0;
        this.patternCache = {};
        this.ctm = [1, 0, 0, 1, 0, 0];
    }

    Emitter.prototype.emit = function (s) {
        if (s) this.out.push(s);
    };

    Emitter.prototype.gs = function (ca, CA) {
        ca = Math.max(0, Math.min(1, ca));
        CA = Math.max(0, Math.min(1, CA));
        if (ca > 0.999 && CA > 0.999) return '';
        const key = Math.round(ca * 1000) + '_' + Math.round(CA * 1000);
        if (!this.gsKeys[key]) {
            const name = 'GS' + (this.extgstates.length + 1);
            this.extgstates.push({ name: name, ca: ca, CA: CA });
            this.gsKeys[key] = name;
        }
        return this.gsKeys[key];
    };

    Emitter.prototype.useFont = function (name) {
        if (name === 'F0') {
            this.cjk = true;
            return;
        }
        this.fonts[name] = FONTS[name];
    };

    Emitter.prototype.pattern = function (grad, bbox) {
        const key = (grad.getAttribute('id') || 'g') + '|' + [bbox.x, bbox.y, bbox.width, bbox.height].map(f).join(',') +
            '|' + this.ctm.map(f).join(',');
        if (this.patternCache[key]) return this.patternCache[key];
        const dict = makeGradient(grad, bbox, this.root, this.ctm);
        const name = 'P' + (++this.patternSeq);
        this.patterns.push({ name: name, dict: dict });
        this.patternCache[key] = name;
        return name;
    };

    function paintColor(E, color, gsName) {
        if (gsName) E.emit('/' + gsName + ' gs');
        E.emit(rgbOp(color) + ' rg');
    }

    function paintStrokeColor(E, color, gsName) {
        if (gsName) E.emit('/' + gsName + ' gs');
        E.emit(rgbOp(color) + ' RG');
    }

    function strokeSettings(E, p) {
        const w = num(p['stroke-width'], 1);
        E.emit(f(w) + ' w');
        const cap = p['stroke-linecap'] || 'butt';
        E.emit((cap === 'round' ? 1 : cap === 'square' ? 2 : 0) + ' J');
        const join = p['stroke-linejoin'] || 'miter';
        E.emit((join === 'round' ? 1 : join === 'bevel' ? 2 : 0) + ' j');
        E.emit(f(num(p['stroke-miterlimit'], 4)) + ' M');
        const dash = p['stroke-dasharray'];
        if (dash && dash !== 'none') {
            const arr = dash.split(/[\s,]+/).map(Number).filter(n => isFinite(n) && n >= 0);
            if (arr.length) E.emit('[' + arr.map(f).join(' ') + '] 0 d');
        }
    }

    function resolvePaint(value, p) {
        if (!value || value === 'none') return null;
        if (value === 'currentColor') {
            const c = colorOf(p['color'] || '#000000');
            return c ? { type: 'color', color: c } : null;
        }
        const id = urlId(value);
        if (id) return { type: 'url', id: id };
        const c = colorOf(value);
        return c ? { type: 'color', color: c } : null;
    }

    function elementBBox(el) {
        try {
            const b = el.getBBox();
            if (b && isFinite(b.width) && isFinite(b.height)) {
                return { x: b.x, y: b.y, width: b.width, height: b.height };
            }
        } catch (e) {
        }
        return { x: 0, y: 0, width: 1, height: 1 };
    }

    function drawPath(el, path, p, alpha, E) {
        if (!path) return;
        const fill = resolvePaint(p['fill'] === undefined ? '#000000' : p['fill'], p);
        const stroke = resolvePaint(p['stroke'], p);
        let fillAlpha = num(p['fill-opacity'], 1) * alpha;
        const strokeAlpha = num(p['stroke-opacity'], 1) * alpha;
        const rule = (p['fill-rule'] === 'evenodd') ? 'f*' : 'f';
        const hasStroke = stroke && num(p['stroke-width'], 1) > 0;

        if (fill) {
            E.emit('q');
            let gsName = '';
            if (fill.type === 'color') {
                fillAlpha *= fill.color.a;
                gsName = E.gs(fillAlpha, fillAlpha);
            } else {
                gsName = E.gs(fillAlpha, fillAlpha);
            }
            if (gsName) E.emit('/' + gsName + ' gs');
            if (fill.type === 'color') {
                E.emit(rgbOp(fill.color) + ' rg');
            } else {
                const grad = findRef(E.root, fill.id);
                if (!grad || (grad.localName !== 'linearGradient' && grad.localName !== 'radialGradient')) {
                    E.emit('0 0 0 rg');
                } else {
                    const name = E.pattern(grad, elementBBox(el));
                    E.emit('/Pattern cs');
                    E.emit('/' + name + ' scn');
                }
            }
            E.emit(path);
            E.emit(rule);
            E.emit('Q');
        }
        if (hasStroke) {
            E.emit('q');
            let sAlpha = strokeAlpha * (stroke.type === 'color' ? stroke.color.a : 1);
            const gsName = E.gs(sAlpha, sAlpha);
            if (gsName) E.emit('/' + gsName + ' gs');
            if (stroke.type === 'color') {
                E.emit(rgbOp(stroke.color) + ' RG');
            } else {
                const grad = findRef(E.root, stroke.id);
                if (!grad || grad.localName !== 'linearGradient') {
                    E.emit('0 0 0 RG');
                } else {
                    const stops = collectStops(grad, E.root);
                    E.emit(rgbOp(stops[0].c) + ' RG');
                }
            }
            strokeSettings(E, p);
            E.emit(path);
            E.emit('S');
            E.emit('Q');
        }
    }

    function splitRuns(text) {
        const runs = [];
        let buf = '';
        let mode = null;
        for (let i = 0; i < text.length; i++) {
            const code = text.charCodeAt(i);
            const cur = isLatinCode(code) ? 'latin' : 'cjk';
            if (mode === null) mode = cur;
            if (cur !== mode) {
                runs.push({ text: buf, cjk: mode === 'cjk' });
                buf = '';
                mode = cur;
            }
            buf += text.charAt(i);
        }
        if (buf) runs.push({ text: buf, cjk: mode === 'cjk' });
        return runs;
    }

    function measure(text, cjk, fs) {
        let w = 0;
        for (let i = 0; i < text.length; i++) {
            const code = text.charCodeAt(i);
            w += (cjk && !isLatinCode(code) ? 1 : cjk ? 0.5 : latinWidth(text.charAt(i))) * fs;
        }
        return w;
    }

    function renderText(el, parentProps, alpha, E) {
        const p = Object.assign({}, parentProps, readStyle(el));
        if (p['display'] === 'none' || p['visibility'] === 'hidden') return;
        const fs = numLen(p['font-size'], 16, 16);
        const x0 = numLen(el.getAttribute('x'), fs, 0) + numLen(el.getAttribute('dx'), fs, 0);
        const y0 = numLen(el.getAttribute('y'), fs, 0) + numLen(el.getAttribute('dy'), fs, 0);
        const lines = [];
        let cur = { x: x0, y: y0, text: '' };
        lines.push(cur);

        let preserve = false;
        for (let node = el; node && node.getAttribute; node = node.parentNode) {
            const v = node.getAttribute('xml:space');
            if (v === 'preserve') { preserve = true; break; }
            if (v === 'default') break;
        }

        const walk = node => {
            for (const n of node.childNodes) {
                if (n.nodeType === 3) {
                    cur.text += preserve ? n.nodeValue.replace(/[\n\r\t]/g, ' ') : n.nodeValue.replace(/\s+/g, ' ');
                } else if (n.nodeType === 1 && n.localName === 'tspan') {
                    const ax = n.hasAttribute('x') ? numLen(n.getAttribute('x'), fs, cur.x) : null;
                    const dx = numLen(n.getAttribute('dx'), fs, 0);
                    const dy = numLen(n.getAttribute('dy'), fs, 0);
                    if (ax !== null) {
                        cur = { x: ax + dx, y: cur.y + dy, text: '' };
                        lines.push(cur);
                    } else if (dy !== 0) {
                        cur = { x: cur.x, y: cur.y + dy, text: '' };
                        lines.push(cur);
                    } else if (dx !== 0) {
                        cur.x += dx;
                    }
                    walk(n);
                }
            }
        };
        walk(el);

        const anchor = p['text-anchor'] || 'start';
        const baseline = p['dominant-baseline'] || '';
        const fontName = pickFont(p['font-family'], p['font-weight'], p['font-style']);
        E.useFont(fontName);

        for (const line of lines) {
            const text = line.text;
            if (!text.trim()) continue;
            let dy = 0;
            if (/middle|central/.test(baseline)) dy = 0.35 * fs;
            else if (/hanging|before-edge/.test(baseline)) dy = 0.8 * fs;
            const y = line.y + dy;
            const runs = splitRuns(text);
            let total = 0;
            runs.forEach(r => {
                total += measure(r.text, r.cjk, fs);
            });
            let x = line.x;
            if (anchor === 'middle') x -= total / 2;
            else if (anchor === 'end') x -= total;

            const fill = resolvePaint(p['fill'] === undefined ? '#000000' : p['fill'], p);
            let color = { r: 0, g: 0, b: 0, a: 1 };
            if (fill && fill.type === 'color') color = fill.color;
            else if (fill && fill.type === 'url') {
                const grad = findRef(E.root, fill.id);
                if (grad) {
                    const stops = collectStops(grad, E.root);
                    color = stops[0].c;
                }
            }
            const a = num(p['fill-opacity'], 1) * alpha * (color.a === undefined ? 1 : color.a);
            const gsName = E.gs(a, a);

            for (const r of runs) {
                const w = measure(r.text, r.cjk, fs);
                if (!r.text) continue;
                if (r.cjk) {
                    E.cjk = true;
                    for (const ch of r.text) {
                        if (!isLatinCode(ch.charCodeAt(0))) E.charSet.add(ch);
                    }
                }
                E.emit('BT');
                E.emit('/' + (r.cjk ? 'F0' : fontName) + ' ' + f(fs) + ' Tf');
                if (gsName) E.emit('/' + gsName + ' gs');
                E.emit(rgbOp(color) + ' rg');
                E.emit('1 0 0 -1 ' + f(x) + ' ' + f(y) + ' Tm');
                E.emit((r.cjk ? '<' + utf16Hex(r.text) + '>' : latinString(r.text)) + ' Tj');
                E.emit('ET');
                x += w;
            }
        }
    }

    function renderNode(el, parentProps, alpha, E) {
        if (el.nodeType !== 1) return;
        const tag = el.localName;
        if (tag === 'defs' || tag === 'title' || tag === 'desc' || tag === 'metadata' || tag === 'style' ||
            tag === 'clipPath' || tag === 'linearGradient' || tag === 'radialGradient' || tag === 'stop' ||
            tag === 'marker' || tag === 'symbol' || tag === 'pattern' || tag === 'mask') {
            return;
        }
        if (tag === 'image' || tag === 'use' || tag === 'foreignObject' || tag === 'filter') {
            throw new Error('unsupported: <' + tag + '>');
        }
        const rawStyle = el.getAttribute('style') || '';
        if (el.getAttribute('filter') || el.getAttribute('mask') ||
            el.getAttribute('marker-start') || el.getAttribute('marker-mid') || el.getAttribute('marker-end') ||
            /(^|;)\s*(filter|mask)\s*:/.test(rawStyle)) {
            throw new Error('unsupported: effects');
        }
        const p = Object.assign({}, parentProps, readStyle(el));
        if (p['display'] === 'none' || p['visibility'] === 'hidden') return;
        const op = num(el.getAttribute('opacity'), 1);
        const a = alpha * (isFinite(op) ? op : 1);

        const tf = el.getAttribute('transform');
        const clipAttr = el.getAttribute('clip-path') || p['clip-path'] || '';
        const clipNode = (() => {
            const id = urlId(clipAttr);
            const node = id ? findRef(E.root, id) : null;
            return node && node.localName === 'clipPath' ? node : null;
        })();

        const wrap = (tf && !isIdentity(parseTransform(tf))) || clipNode;
        const savedCtm = E.ctm;
        if (wrap) {
            E.emit('q');
            if (tf) {
                const m = parseTransform(tf);
                if (!isIdentity(m)) {
                    E.emit(m.map(f).join(' ') + ' cm');
                    E.ctm = mul(E.ctm, m);
                }
            }
            if (clipNode) {
                for (const ch of clipNode.children) {
                    const mm = parseTransform(ch.getAttribute('transform'));
                    E.emit('q');
                    if (!isIdentity(mm)) E.emit(mm.map(f).join(' ') + ' cm');
                    const cp = buildPath(ch);
                    if (cp) E.emit(cp);
                    E.emit('Q');
                }
                E.emit('W n');
            }
        }

        if (tag === 'g' || tag === 'svg' || tag === 'a' || tag === 'switch') {
            for (const ch of el.children) renderNode(ch, p, a, E);
        } else if (tag === 'text') {
            renderText(el, p, a, E);
        } else {
            const path = buildPath(el);
            if (path) drawPath(el, path, p, a, E);
        }

        if (wrap) E.emit('Q');
        E.ctm = savedCtm;
    }

    function toUnicodeCMap(chars) {
        const list = Array.from(chars);
        let s = '/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n' +
            '/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def\n' +
            '/CMapName /Adobe-Identity-UCS def\n/CMapType 2 def\n' +
            '1 begincodespacerange\n<0000> <FFFF>\nendcodespacerange\n';
        for (let i = 0; i < list.length; i += 100) {
            const part = list.slice(i, i + 100);
            s += part.length + ' beginbfchar\n';
            part.forEach(ch => {
                const hex = utf16Hex(ch);
                s += '<' + hex + '> <' + hex + '>\n';
            });
            s += 'endbfchar\n';
        }
        s += 'endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend\n';
        return s;
    }

    function convertInPlace(svg, opts) {
        const vbAttr = svg.getAttribute('viewBox');
        let vx = 0, vy = 0, vw = 0, vh = 0;
        if (vbAttr) {
            const parts = vbAttr.replace(/,/g, ' ').trim().split(/\s+/).map(Number);
            if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
                vx = parts[0];
                vy = parts[1];
                vw = parts[2];
                vh = parts[3];
            }
        }
        if (!vw || !vh) {
            vw = num(svg.getAttribute('width'), 0);
            vh = num(svg.getAttribute('height'), 0);
        }
        if (!vw || !vh) throw new Error('missing size');

        const pageW = opts.widthPt > 0 ? opts.widthPt : vw * 0.75;
        const pageH = opts.heightPt > 0 ? opts.heightPt : vh * 0.75;
        const sx = pageW / vw;
        const sy = pageH / vh;

        const E = new Emitter(svg);
        const base = Object.assign({
            fill: '#000000',
            stroke: 'none',
            'stroke-width': '1',
            'fill-opacity': '1',
            'stroke-opacity': '1',
            'fill-rule': 'nonzero',
            'font-size': '16',
            'text-anchor': 'start',
            'stroke-linecap': 'butt',
            'stroke-linejoin': 'miter'
        }, readStyle(svg));

        if (opts.background && colorOf(opts.background)) {
            const c = colorOf(opts.background);
            E.emit('q');
            E.emit(rgbOp(c) + ' rg');
            E.emit('0 0 ' + f(pageW) + ' ' + f(pageH) + ' re');
            E.emit('f');
            E.emit('Q');
        }

        E.emit('q');
        const baseCtm = [sx, 0, 0, -sy, -sx * vx, pageH + sy * vy];
        E.emit(baseCtm.map(f).join(' ') + ' cm');
        E.ctm = baseCtm;
        E.emit('1 J');
        E.emit('1 j');
        for (const ch of svg.children) renderNode(ch, base, 1, E);
        E.emit('Q');

        const content = E.out.join('\n');
        return buildDocument(content, {
            width: pageW,
            height: pageH,
            fonts: E.fonts,
            extgstates: E.extgstates,
            patterns: E.patterns,
            cjk: E.cjk,
            cmap: E.cjk ? toUnicodeCMap(E.charSet) : '',
            title: opts.title || ''
        });
    }

    function convert(svgText, opts) {
        opts = opts || {};
        const doc = new DOMParser().parseFromString(svgText, 'image/svg+xml');
        if (doc.querySelector('parsererror')) throw new Error('parse error');
        const svg = doc.documentElement;
        if (!svg || svg.localName !== 'svg') throw new Error('no svg root');

        const host = document.createElement('div');
        host.setAttribute('style', 'position:fixed;left:-100000px;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;');
        const clone = document.importNode(svg, true);
        if (!clone.getAttribute('width')) clone.setAttribute('width', String(num(clone.getAttribute('viewBox') ? clone.getAttribute('viewBox').split(/\s+/)[2] : 0, 800)));
        if (!clone.getAttribute('height')) clone.setAttribute('height', String(num(clone.getAttribute('viewBox') ? clone.getAttribute('viewBox').split(/\s+/)[3] : 0, 600)));
        clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        host.appendChild(clone);
        document.body.appendChild(host);
        try {
            return convertInPlace(clone, opts);
        } finally {
            document.body.removeChild(host);
        }
    }

    global.SvgToPdf = { convert: convert };
})(window);