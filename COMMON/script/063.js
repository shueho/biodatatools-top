(function () {
    "use strict";

    const __i18nT = (window.SITE_I18N && window.SITE_I18N.t)
        ? window.SITE_I18N.t.bind(null, "063")
        : function (k) { return k; };

    window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
    window.__SITE_I18N_DICT["063"] = {
        zh: {
            s1: "请先选择图片文件",
            s2: "正在读取图片……",
            s3: "已载入{name}（{w} × {h}）",
            s4: "读取失败：{msg}",
            s5: "请输入图片网址",
            s6: "已读取网址图片（{w} × {h}）",
            s7: "跨域限制：该图片服务器未开放跨域访问，图片可以预览但无法取色，请下载到本地后改用“本地图片”导入",
            s8: "鼠标移到图片上可查看像素颜色，滚轮可缩放",
            s9: "已加入{hex}",
            s10: "配色中已有该颜色：{hex}",
            s11: "图片尺寸过小，无法取色",
            s12: "有效采样像素太少，无法提取配色",
            s13: "已提取{n}色",
            s14: "相近色合并后只剩{n}色",
            s15: "未提取到颜色",
            s16: "请先导入图片",
            s17: "取色失败：{msg}",
            s18: "已复制配色文本",
            s19: "复制失败，请手动选择文本",
            s20: "配色为空，请先取色",
            s21: "已导出{name}",
            s22: "已清空配色",
            s23: "手动",
            s24: "点击复制色值",
            s25: "移除该颜色",
            s26: "已复制{hex}",
            s27: "颜色数量需在1–100之间",
            s28: "正在提取配色……",
            s29: "当前浏览器无法读取图片像素，请改用Chrome/Edge/Firefox",
            s30: "该文件不是图片",
            s31: "尚未取色，可点击图片取色，或点“自动提取配色”",
            s32: "{n}色",
            s33: "正在载入图片……",
            s34: "支持PNG、JPG、WEBP、GIF、BMP、SVG",
            s35: "图片信息：{w} × {h} 像素",
            s36: "占比 {p}",
            s37: "已在图片上取色",
            s38: "已生成{n}色配色",
            s39: "点击图片上任意位置即可取色",
            s40: "已提取{n}色，参数改动会自动刷新",
            s41: "请先在图片上取色"
        },
        en: {
            s1: "Please choose an image file first",
            s2: "Reading image...",
            s3: "Loaded {name} ({w} × {h})",
            s4: "Failed to load: {msg}",
            s5: "Please enter an image URL",
            s6: "Image loaded from URL ({w} × {h})",
            s7: "CORS blocked: this image server does not allow cross-origin access, so the image can be previewed but not sampled. Please download the image and import it as a local file",
            s8: "Hover the image to read the pixel color; scroll to zoom",
            s9: "Added {hex}",
            s10: "Color already in the palette: {hex}",
            s11: "Image is too small to sample",
            s12: "Too few valid pixels were sampled to extract a palette",
            s13: "{n} colors extracted",
            s14: "Only {n} colors remain after merging similar colors",
            s15: "No color was extracted",
            s16: "Please import an image first",
            s17: "Extraction failed: {msg}",
            s18: "Palette text copied",
            s19: "Copy failed. Please select the text manually",
            s20: "Palette is empty. Pick some colors first",
            s21: "Exported {name}",
            s22: "Palette cleared",
            s23: "Manual",
            s24: "Click to copy the color code",
            s25: "Remove this color",
            s26: "Copied {hex}",
            s27: "Color count must be between 1 and 100",
            s28: "Extracting palette...",
            s29: "This browser cannot read image pixels. Please use Chrome / Edge / Firefox",
            s30: "This file is not an image",
            s31: "No colors yet. Click the image to pick, or click \"Extract palette\"",
            s32: "{n} colors",
            s33: "Loading image...",
            s34: "Supports PNG, JPG, WEBP, GIF, BMP, SVG",
            s35: "Image: {w} × {h} px",
            s36: "{p} of image",
            s37: "Picked on the image",
            s38: "Palette of {n} colors generated",
            s39: "Click anywhere on the image to pick a color",
            s40: "{n} colors extracted; results refresh when settings change",
            s41: "Pick some colors on the image first"
        }
    };

    const MAX_SIDE = 3000;
    const SAMPLE_TARGET = 50000;
    const MAX_COLORS = 100;

    const state = {
        img: null,
        canvas: null,
        ctx: null,
        pixels: null,
        width: 0,
        height: 0,
        colors: [],
        tainted: false,
        name: "",
        mode: "auto",
        pick: false,
        zoom: 1,
        fitScale: 1,
        ready: false
    };

    let loupeCtx = null;

    function byId(id) { return document.getElementById(id); }
    function t(k) { return __i18nT(k); }
    function fill(text, map) {
        return String(text).replace(/\{(\w+)\}/g, function (m, k) {
            return map && map[k] !== undefined ? map[k] : m;
        });
    }
    function toast(text) { if (window.showToast) window.showToast(text, 2600); }

    function clampInt(v, min, max) {
        var n = parseInt(v, 10);
        if (!isFinite(n)) n = min;
        return Math.min(max, Math.max(min, n));
    }
    function clampNum(v, min, max) {
        var n = Number(v);
        if (!isFinite(n)) n = min;
        return Math.min(max, Math.max(min, n));
    }
    function toHex(r, g, b) {
        var v = (1 << 24) + (Math.round(r) << 16) + (Math.round(g) << 8) + Math.round(b);
        return v.toString(16).slice(1);
    }
    function hexLabel(hex, upper) {
        return "#" + (upper ? hex.toUpperCase() : hex.toLowerCase());
    }
    function baseNameOf(name) {
        var s = String(name || "");
        if (/^data:/i.test(s)) return "";
        s = s.split("#")[0].split("?")[0];
        var slash = Math.max(s.lastIndexOf("/"), s.lastIndexOf("\\"));
        s = s.slice(slash + 1);
        var dot = s.lastIndexOf(".");
        return dot > 0 ? s.slice(0, dot) : s;
    }
    function displayName(name) {
        var s = String(name || "");
        if (/^data:/i.test(s)) return "data URI";
        if (!/^https?:/i.test(s)) {
            return s.length > 60 ? s.slice(0, 57) + "..." : s;
        }
        var seg = s;
        try {
            var u = new URL(s);
            var part = u.pathname.split("/").filter(function (x) { return x; }).pop() || u.hostname;
            seg = part + (u.hostname ? "" : "");
        } catch (e) { }
        return seg.length > 60 ? seg.slice(0, 57) + "..." : seg;
    }

    function lin(v) {
        v /= 255;
        return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    }
    function toLab(r, g, b) {
        var R = lin(r), G = lin(g), B = lin(b);
        var X = (0.4124564 * R + 0.3575761 * G + 0.1804375 * B) / 0.95047;
        var Y = (0.2126729 * R + 0.7151522 * G + 0.0721750 * B) / 1.0;
        var Z = (0.0193339 * R + 0.1191920 * G + 0.9503041 * B) / 1.08883;
        function fx(v) { return v > 0.008856 ? Math.cbrt(v) : (7.787 * v + 16 / 116); }
        var x = fx(X), y = fx(Y), z = fx(Z);
        return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
    }
    function deltaE(a, b) {
        var la = labOf(a), lb = labOf(b);
        var dl = la[0] - lb[0], da = la[1] - lb[1], db = la[2] - lb[2];
        return Math.sqrt(dl * dl + da * da + db * db);
    }
    function labOf(c) {
        if (!c.lab3) c.lab3 = toLab(c.r, c.g, c.b);
        return c.lab3;
    }
    function labToRgb(L, A, B) {
        var fy = (L + 16) / 116;
        var fx = fy + A / 500;
        var fz = fy - B / 200;
        function inv(t) {
            var t3 = t * t * t;
            return t3 > 0.008856 ? t3 : (t - 16 / 116) / 7.787;
        }
        var X = 0.95047 * inv(fx);
        var Y = 1.0 * inv(fy);
        var Z = 1.08883 * inv(fz);
        var rl = 3.2404542 * X - 1.5371385 * Y - 0.4985314 * Z;
        var gl = -0.9692660 * X + 1.8760108 * Y + 0.0415560 * Z;
        var bl = 0.0556434 * X - 0.2040259 * Y + 1.0572252 * Z;
        function enc(v) {
            v = v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
            return Math.max(0, Math.min(255, v * 255));
        }
        return [enc(rl), enc(gl), enc(bl)];
    }
    function rngFactory(seed) {
        var s = seed >>> 0;
        return function () {
            s = (s + 0x6D2B79F5) >>> 0;
            var x = s;
            x = Math.imul(x ^ (x >>> 15), 1 | x);
            x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
            return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
        };
    }

    function showCanvas(on) {
        var cv = byId("imgCanvas");
        var empty = byId("canvasEmpty");
        if (!cv) return;
        if (on) {
            cv.style.display = "block";
            if (empty) empty.style.display = "none";
        } else {
            cv.style.display = "none";
            if (empty) empty.style.display = "";
        }
    }

    function previewWidth() {
        var cv = state.canvas;
        var card = cv && cv.parentNode ? cv.parentNode.parentNode : null;
        var w = card && card.clientWidth ? card.clientWidth - 96 : 700;
        return Math.max(180, w);
    }

    function fitPreview() {
        var cv = state.canvas;
        if (!cv || !cv.width || !cv.height) return;
        var maxW = previewWidth();
        var maxH = 460;
        var base = Math.min(1, maxW / cv.width, maxH / cv.height);
        if (!isFinite(base) || base <= 0) base = 1;
        state.fitScale = base;
        var zoom = state.zoom || 1;
        var t = base * zoom;
        cv.style.width = Math.round(cv.width * t) + "px";
        cv.style.height = Math.round(cv.height * t) + "px";
        var box = byId("canvasBox");
        if (box) {
            if (zoom > 1) {
                box.style.height = (maxH + 24) + "px";
                box.style.justifyContent = "flex-start";
                box.style.alignItems = "flex-start";
            } else {
                box.style.height = "";
                box.style.justifyContent = "";
                box.style.alignItems = "";
            }
        }
    }

    function zoomTo(z, clientX, clientY) {
        var box = byId("canvasBox");
        if (!box || !state.ready) return;
        var rect = box.getBoundingClientRect();
        var oldW = box.scrollWidth || 1;
        var oldH = box.scrollHeight || 1;
        var ax = (box.scrollLeft + (clientX - rect.left)) / oldW;
        var ay = (box.scrollTop + (clientY - rect.top)) / oldH;
        var next = Math.max(1, Math.min(8, z));
        if (Math.abs(next - (state.zoom || 1)) < 0.001) return;
        state.zoom = next;
        fitPreview();
        var nW = box.scrollWidth || 1;
        var nH = box.scrollHeight || 1;
        box.scrollLeft = ax * nW - (clientX - rect.left);
        box.scrollTop = ay * nH - (clientY - rect.top);
    }

    function renderCanvas() {
        var cv = state.canvas, ctx = state.ctx;
        if (!cv || !ctx || !state.img) return;
        ctx.clearRect(0, 0, cv.width, cv.height);
        ctx.drawImage(state.img, 0, 0, cv.width, cv.height);
        state.colors.forEach(function (c) {
            if (c.x === null || c.x === undefined) return;
            ctx.beginPath();
            ctx.arc(c.x, c.y, 6, 0, Math.PI * 2);
            ctx.fillStyle = hexLabel(c.hex, true);
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = "#ffffff";
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(c.x, c.y, 6.8, 0, Math.PI * 2);
            ctx.lineWidth = 1;
            ctx.strokeStyle = "rgba(0,0,0,.45)";
            ctx.stroke();
        });
    }

    function setImage(img, name) {
        var iw = img.naturalWidth || img.width;
        var ih = img.naturalHeight || img.height;
        if (!iw || !ih) {
            toast(fill(t("s4"), { msg: "empty image" }));
            return false;
        }
        var scale = Math.min(1, MAX_SIDE / Math.max(iw, ih));
        var w = Math.max(1, Math.round(iw * scale));
        var h = Math.max(1, Math.round(ih * scale));

        var cv = state.canvas;
        cv.width = w;
        cv.height = h;
        state.img = img;
        state.width = w;
        state.height = h;
        state.name = name || "";
        state.ready = true;
        state.colors = [];
        state.zoom = 1;

        var ctx = cv.getContext("2d");
        state.ctx = ctx;
        ctx.imageSmoothingEnabled = true;
        if ("imageSmoothingQuality" in ctx) ctx.imageSmoothingQuality = "high";
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);

        state.pixels = null;
        state.tainted = false;
        try {
            state.pixels = ctx.getImageData(0, 0, w, h);
        } catch (err) {
            state.pixels = null;
            state.tainted = true;
        }

        showCanvas(true);
        fitPreview();
        renderCanvas();
        resetPalette();
        var meta = byId("imgMeta");
        if (meta) {
            meta.textContent = (name ? displayName(name) + " · " : "") + fill(t("s35"), { w: iw, h: ih });
        }
        var cur = byId("cursorInfo");
        if (cur) cur.textContent = hintText();
        if (state.tainted) toast(t("s7"));
        if (state.mode === "auto" && state.pixels) scheduleAuto(0);
        return true;
    }

    function resetPalette() {
        state.colors = [];
        renderPalette();
        renderCanvas();
        invalidateExport();
    }

    function num2(v) {
        var n = Math.round(v * 100) / 100;
        return String(n);
    }

    function fixSvgSize(text) {
        var doc;
        try {
            doc = new DOMParser().parseFromString(text, "image/svg+xml");
        } catch (e) {
            return "";
        }
        var root = doc && doc.documentElement;
        if (!root || String(root.nodeName).toLowerCase() !== "svg") return "";
        if (root.getElementsByTagName("parsererror").length) return "";
        var vb = root.getAttribute("viewBox");
        var wAttr = root.getAttribute("width") || "";
        var hAttr = root.getAttribute("height") || "";
        var pct = /%/.test(wAttr) || /%/.test(hAttr) || (!wAttr && !hAttr);
        if (vb && !pct) return "";

        var wrap = document.createElement("div");
        wrap.setAttribute("aria-hidden", "true");
        wrap.style.cssText = "position:absolute;left:-99999px;top:0;width:2000px;height:2000px;overflow:hidden;visibility:hidden;";
        document.body.appendChild(wrap);
        var el;
        try {
            el = document.importNode(root, true);
            wrap.appendChild(el);
            el.setAttribute("width", "2000");
            el.setAttribute("height", "2000");
        } catch (e2) {
            document.body.removeChild(wrap);
            return "";
        }
        var box = null;
        try {
            box = el.getBBox();
        } catch (e3) {
            box = null;
        }
        document.body.removeChild(wrap);
        if (!box || !isFinite(box.width) || !isFinite(box.height) || box.width <= 0 || box.height <= 0) return "";

        var pad = 1;
        var x = box.x - pad;
        var y = box.y - pad;
        var w = box.width + pad * 2;
        var h = box.height + pad * 2;
        var side = Math.max(w, h);
        var scale = side < 500 ? Math.min(3, 1000 / side) : 1;
        root.setAttribute("viewBox", num2(x) + " " + num2(y) + " " + num2(w) + " " + num2(h));
        root.setAttribute("width", num2(w * scale));
        root.setAttribute("height", num2(h * scale));
        root.removeAttribute("preserveAspectRatio");
        return new XMLSerializer().serializeToString(doc);
    }

    function loadSvgText(text, name) {
        var fixed = "";
        try { fixed = fixSvgSize(text); } catch (e) { fixed = ""; }
        var blob = new Blob([fixed || text], { type: "image/svg+xml" });
        var url = URL.createObjectURL(blob);
        var img = new Image();
        img.onload = function () {
            URL.revokeObjectURL(url);
            if (setImage(img, name)) {
                toast(fill(t("s3"), {
                    name: name,
                    w: (img.naturalWidth || img.width),
                    h: (img.naturalHeight || img.height)
                }));
            }
        };
        img.onerror = function () {
            URL.revokeObjectURL(url);
            toast(fill(t("s4"), { msg: name }));
        };
        img.src = url;
    }

    function loadFile(file) {
        if (!file) { toast(t("s1")); return; }
        var isSvg = /svg/i.test(file.type || "") || /\.svg$/i.test(file.name || "");
        var isImage = /^image\//.test(file.type || "") || /\.(png|jpe?g|webp|gif|bmp|svg)$/i.test(file.name || "");
        if (!isImage) { toast(t("s30")); return; }
        if (isSvg) {
            var reader = new FileReader();
            reader.onload = function () { loadSvgText(String(reader.result || ""), file.name); };
            reader.onerror = function () { toast(fill(t("s4"), { msg: file.name })); };
            reader.readAsText(file);
            return;
        }
        var url = URL.createObjectURL(file);
        var img = new Image();
        img.onload = function () {
            URL.revokeObjectURL(url);
            if (setImage(img, file.name)) {
                toast(fill(t("s3"), {
                    name: file.name,
                    w: (img.naturalWidth || img.width),
                    h: (img.naturalHeight || img.height)
                }));
            }
        };
        img.onerror = function () {
            URL.revokeObjectURL(url);
            toast(fill(t("s4"), { msg: file.name }));
        };
        img.src = url;
    }

    function loadUrl(url, retried) {
        url = String(url || "").trim();
        if (!url) { toast(t("s5")); return; }
        var img = new Image();
        var isData = /^data:/i.test(url);
        if (!isData) img.crossOrigin = "anonymous";
        img.onload = function () {
            if (setImage(img, url)) {
                toast(fill(t("s6"), { w: (img.naturalWidth || img.width), h: (img.naturalHeight || img.height) }));
            }
        };
        img.onerror = function () {
            if (!retried && !isData) {
                loadUrl(url, true);
                return;
            }
            toast(fill(t("s4"), { msg: url }));
        };
        img.src = url;
    }

    function sampleColors(ignoreBW, exact) {
        var px = state.pixels;
        if (!px) return { colors: [], total: 0 };
        var d = px.data, w = px.width, h = px.height;
        var step = Math.max(1, Math.round(Math.sqrt((w * h) / SAMPLE_TARGET)));
        var map = new Map();
        var total = 0;
        for (var y = 0; y < h; y += step) {
            for (var x = 0; x < w; x += step) {
                var i = (y * w + x) * 4;
                if (d[i + 3] < 16) continue;
                var r = d[i], g = d[i + 1], b = d[i + 2];
                var sum = r + g + b;
                if (ignoreBW && (sum < 24 || sum > 750)) continue;
                var key = exact
                    ? ((r << 16) | (g << 8) | b)
                    : (((r >> 3) << 10) | ((g >> 3) << 5) | (b >> 3));
                var e = map.get(key);
                if (!e) { e = { r: 0, g: 0, b: 0, n: 0 }; map.set(key, e); }
                e.r += r; e.g += g; e.b += b; e.n++;
                total++;
            }
        }
        var colors = [];
        map.forEach(function (e) {
            colors.push({ r: e.r / e.n, g: e.g / e.n, b: e.b / e.n, n: e.n });
        });
        return { colors: colors, total: total };
    }

    function kmeansWeighted(colors, k) {
        if (!colors.length) return [];
        if (colors.length <= k) {
            return colors.map(function (c) { return { r: c.r, g: c.g, b: c.b, n: c.n }; });
        }
        var rng = rngFactory(20240613);
        var pts = [];
        var totalW = 0;
        colors.forEach(function (c) {
            var lab = labOf(c);
            pts.push({ L: lab[0], A: lab[1], B: lab[2], n: c.n, r: c.r, g: c.g, b: c.b });
            totalW += c.n;
        });

        var centroids = [];
        var target = rng() * totalW;
        var acc = 0;
        var first = pts[pts.length - 1];
        for (var i0 = 0; i0 < pts.length; i0++) {
            acc += pts[i0].n;
            if (acc >= target) { first = pts[i0]; break; }
        }
        centroids.push({ L: first.L, A: first.A, B: first.B, n: 0 });

        var dists = new Array(pts.length);
        for (var c1 = 1; c1 < k; c1++) {
            var sumD = 0;
            for (var i1 = 0; i1 < pts.length; i1++) {
                var p1 = pts[i1];
                var best = Infinity;
                for (var j1 = 0; j1 < centroids.length; j1++) {
                    var cen1 = centroids[j1];
                    var dL1 = p1.L - cen1.L, dA1 = p1.A - cen1.A, dB1 = p1.B - cen1.B;
                    var dist1 = dL1 * dL1 + dA1 * dA1 + dB1 * dB1;
                    if (dist1 < best) best = dist1;
                }
                dists[i1] = best;
                sumD += best * p1.n;
            }
            var chosen = pts.length - 1;
            if (sumD > 0) {
                var pick = rng() * sumD;
                var acc2 = 0;
                for (var i2 = 0; i2 < pts.length; i2++) {
                    acc2 += dists[i2] * pts[i2].n;
                    if (acc2 >= pick) { chosen = i2; break; }
                }
            }
            centroids.push({ L: pts[chosen].L, A: pts[chosen].A, B: pts[chosen].B, n: 0 });
        }

        var assign = new Array(pts.length).fill(0);
        for (var iter = 0; iter < 14; iter++) {
            var changed = false;
            for (var i3 = 0; i3 < pts.length; i3++) {
                var p3 = pts[i3];
                var best3 = Infinity, bi = 0;
                for (var j3 = 0; j3 < centroids.length; j3++) {
                    var cen3 = centroids[j3];
                    var dL3 = p3.L - cen3.L, dA3 = p3.A - cen3.A, dB3 = p3.B - cen3.B;
                    var dist3 = dL3 * dL3 + dA3 * dA3 + dB3 * dB3;
                    if (dist3 < best3) { best3 = dist3; bi = j3; }
                }
                if (assign[i3] !== bi) { assign[i3] = bi; changed = true; }
            }
            var sums = [];
            for (var s0 = 0; s0 < centroids.length; s0++) sums.push({ L: 0, A: 0, B: 0, n: 0 });
            for (var i4 = 0; i4 < pts.length; i4++) {
                var s1 = sums[assign[i4]];
                var p4 = pts[i4];
                s1.L += p4.L * p4.n;
                s1.A += p4.A * p4.n;
                s1.B += p4.B * p4.n;
                s1.n += p4.n;
            }
            for (var j4 = 0; j4 < centroids.length; j4++) {
                var s2 = sums[j4];
                if (s2.n > 0) {
                    centroids[j4] = { L: s2.L / s2.n, A: s2.A / s2.n, B: s2.B / s2.n, n: s2.n };
                } else {
                    centroids[j4].n = 0;
                }
            }
            if (!changed) break;
        }
        var out = [];
        centroids.forEach(function (c, j) {
            if (c.n <= 0) return;
            var rep = null;
            for (var i5 = 0; i5 < pts.length; i5++) {
                if (assign[i5] !== j) continue;
                if (!rep || pts[i5].n > rep.n) rep = pts[i5];
            }
            if (!rep) {
                var rgb = labToRgb(c.L, c.A, c.B);
                out.push({ r: rgb[0], g: rgb[1], b: rgb[2], n: c.n });
                return;
            }
            out.push({ r: rep.r, g: rep.g, b: rep.b, n: c.n });
        });
        return out;
    }

    function mergeSimilar(list, dE) {
        var sorted = list.slice().sort(function (a, b) {
            return b.n - a.n || a.r - b.r;
        });
        var out = [];
        sorted.forEach(function (c) {
            for (var i = 0; i < out.length; i++) {
                var same = dE > 0
                    ? deltaE(c, out[i]) < dE
                    : (Math.round(c.r) === Math.round(out[i].r) &&
                       Math.round(c.g) === Math.round(out[i].g) &&
                       Math.round(c.b) === Math.round(out[i].b));
                if (same) {
                    out[i].n += c.n;
                    return;
                }
            }
            var lc = labOf(c);
            out.push({ r: c.r, g: c.g, b: c.b, n: c.n, lab3: [lc[0], lc[1], lc[2]] });
        });
        return out;
    }

    function pickExact(colors, k, dE) {
        var sorted = colors.slice().sort(function (a, b) { return b.n - a.n; });
        var out = [];
        for (var i = 0; i < sorted.length && out.length < k; i++) {
            var c = sorted[i];
            var dup = false;
            if (dE > 0) {
                for (var j = 0; j < out.length; j++) {
                    if (deltaE(c, out[j]) < dE) { dup = true; break; }
                }
            } else {
                for (var j2 = 0; j2 < out.length; j2++) {
                    if (Math.round(c.r) === Math.round(out[j2].r) &&
                        Math.round(c.g) === Math.round(out[j2].g) &&
                        Math.round(c.b) === Math.round(out[j2].b)) { dup = true; break; }
                }
            }
            if (!dup) out.push({ r: c.r, g: c.g, b: c.b, n: c.n });
        }
        return out;
    }

    function clusterPalette(samp, k, dE) {
        var kTry = k;
        var dETry = dE;
        var best = [];
        var kCap = Math.min(140, Math.max(40, k * 2));
        for (var attempt = 0; attempt < 4; attempt++) {
            var merged = mergeSimilar(kmeansWeighted(samp.colors, kTry), dETry);
            var top = merged.slice().sort(function (a, b) { return b.n - a.n; }).slice(0, k);
            if (top.length > best.length) best = top;
            if (top.length >= k) return top;
            if (kTry < kCap) {
                kTry = Math.min(kCap, kTry + Math.max(2, (k - top.length) * 2));
            } else if (dETry > 0) {
                dETry = Math.round(dETry / 2);
            } else {
                break;
            }
        }
        return best;
    }

    function extract() {
        if (!state.img) { toast(t("s16")); return; }
        if (!state.pixels) {
            toast(state.tainted ? t("s7") : t("s29"));
            return;
        }
        var k = clampInt(byId("colorCount").value, 1, MAX_COLORS);
        byId("colorCount").value = k;
        var algo = byId("algoMode").value;
        var dE = clampNum(byId("mergeDelta").value, 0, 60);
        var ignoreBW = byId("ignoreBW").checked;

        setTimeout(function () {
            try {
                var samp = sampleColors(ignoreBW, algo === "exact");
                if (samp.total < 50) { toast(t("s12")); return; }

                var finalList = algo === "exact"
                    ? pickExact(samp.colors, k, dE)
                    : clusterPalette(samp, k, dE);

                finalList = finalList.slice().sort(function (a, b) { return b.n - a.n; }).slice(0, k);
                if (!finalList.length) { toast(t("s15")); return; }

                state.colors = finalList.map(function (c) {
                    return {
                        hex: toHex(c.r, c.g, c.b),
                        r: Math.round(c.r), g: Math.round(c.g), b: Math.round(c.b),
                        share: c.n / samp.total,
                        x: null, y: null,
                        manual: false
                    };
                });
                renderPalette();
                renderCanvas();
                invalidateExport();
            } catch (err) {
                toast(fill(t("s17"), { msg: (err && err.message) || "unknown error" }));
            }
        }, 20);
    }

    function colorExists(r, g, b) {
        for (var i = 0; i < state.colors.length; i++) {
            if (deltaE({ r: r, g: g, b: b }, state.colors[i]) < 3) return state.colors[i];
        }
        return null;
    }

    function addPickedColor(r, g, b, x, y) {
        var dup = colorExists(r, g, b);
        var hex = toHex(r, g, b);
        if (dup) { toast(fill(t("s10"), { hex: hexLabel(hex, true) })); return; }
        state.colors.push({
            hex: hex,
            r: r, g: g, b: b,
            share: null,
            x: x, y: y,
            manual: true
        });
        renderPalette();
        renderCanvas();
        invalidateExport();
        toast(fill(t("s9"), { hex: hexLabel(hex, true) }));
    }

    function removeColor(index) {
        if (index < 0 || index >= state.colors.length) return;
        state.colors.splice(index, 1);
        renderPalette();
        renderCanvas();
        invalidateExport();
        toast(t("s22"));
    }

    function renderPalette() {
        var box = byId("paletteItems");
        var empty = byId("paletteEmpty");
        var cnt = byId("paletteCount");
        var list = byId("paletteList");
        if (!box) return;
        if (cnt) cnt.textContent = state.colors.length ? fill(t("s32"), { n: state.colors.length }) : "";
        if (list) list.classList.toggle("is-empty", !state.colors.length);
        box.style.display = state.colors.length ? "contents" : "none";
        box.innerHTML = "";
        if (empty) empty.style.display = state.colors.length ? "none" : "";

        state.colors.forEach(function (c, i) {
            var item = document.createElement("div");
            item.className = "color-item";
            item.title = t("s24");

            var chip = document.createElement("span");
            chip.className = "color-chip";
            chip.style.background = hexLabel(c.hex, true);

            var hex = document.createElement("span");
            hex.className = "color-hex";
            hex.textContent = hexLabel(c.hex, true);

            var sub = document.createElement("span");
            sub.className = "color-share";
            if (c.manual) {
                sub.classList.add("is-manual");
                sub.textContent = t("s23");
            } else {
                var pct = c.share * 100;
                sub.textContent = pct < 0.1 ? "<0.1%" : pct.toFixed(1) + "%";
            }

            var del = document.createElement("button");
            del.type = "button";
            del.className = "color-del";
            del.title = t("s25");
            del.textContent = "×";

            item.appendChild(chip);
            item.appendChild(hex);
            item.appendChild(sub);
            item.appendChild(del);

            item.addEventListener("click", function (e) {
                if (e.target && e.target.className && String(e.target.className).indexOf("color-del") >= 0) return;
                copyColor(hexLabel(c.hex, true));
            });
            del.addEventListener("click", function (e) {
                e.stopPropagation();
                removeColor(i);
            });
            box.appendChild(item);
        });
    }

    function copyText(text) {
        if (!text) return false;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(function () {
                toast(t("s18"));
            }).catch(function () {
                fallbackCopy(text);
            });
        } else {
            fallbackCopy(text);
        }
        return true;
    }
    function fallbackCopy(text) {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.className = "copy-temp";
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
        document.body.removeChild(ta);
        toast(ok ? t("s18") : t("s19"));
    }
    function copyColor(hex) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(hex).then(function () {
                toast(fill(t("s26"), { hex: hex }));
            }).catch(function () { fallbackCopy(hex); });
        } else {
            fallbackCopy(hex);
        }
    }

    function currentFormat() {
        var sel = byId("expFormat");
        return sel ? sel.value : "r";
    }

    function colorItems() {
        var hashed = byId("withHash") ? byId("withHash").checked : true;
        var upper = byId("upperHex") ? byId("upperHex").checked : true;
        return state.colors.map(function (c) {
            var hex = upper ? c.hex.toUpperCase() : c.hex.toLowerCase();
            return (hashed ? "#" : "") + hex;
        });
    }

    function buildExportText() {
        var items = colorItems();
        if (!items.length) return "";
        var fmt = currentFormat();
        if (fmt === "r") return "c(" + items.map(function (x) { return '"' + x + '"'; }).join(", ") + ")";
        if (fmt === "py") return "[" + items.map(function (x) { return '"' + x + '"'; }).join(", ") + "]";
        if (fmt === "space") return items.join(" ");
        if (fmt === "lines") return items.join("\n");
        return items.join(", ");
    }

    function invalidateExport() {
        var box = byId("exportText");
        if (box) box.value = "";
    }

    function generate() {
        if (!state.colors.length) {
            toast(t("s41"));
            return;
        }
        var text = buildExportText();
        var box = byId("exportText");
        if (box) {
            box.value = text;
            if (box.scrollIntoView) box.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        toast(fill(t("s38"), { n: state.colors.length }));
    }

    function download() {
        var box = byId("exportText");
        var text = box ? box.value : "";
        if (!text) { toast(t("s20")); return; }
        var base = baseNameOf(state.name) || "palette";
        var name = base + "_palette.txt";
        var blob = new Blob([text + "\n"], { type: "text/plain;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = name;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        toast(fill(t("s21"), { name: name }));
    }

    function canvasPoint(e) {
        var cv = state.canvas;
        if (!cv) return null;
        var rect = cv.getBoundingClientRect();
        if (!rect.width || !rect.height) return null;
        var x = Math.floor((e.clientX - rect.left) * (cv.width / rect.width));
        var y = Math.floor((e.clientY - rect.top) * (cv.height / rect.height));
        if (x < 0 || y < 0 || x >= cv.width || y >= cv.height) return null;
        return { x: x, y: y };
    }

    function pixelAt(x, y) {
        var px = state.pixels;
        if (!px) return null;
        var i = (y * px.width + x) * 4;
        return { r: px.data[i], g: px.data[i + 1], b: px.data[i + 2], a: px.data[i + 3] };
    }

    function showLoupe(x, y) {
        var loupe = byId("loupe");
        var cv = state.canvas;
        if (!loupe || !cv || !state.pixels) return;
        if (!loupeCtx) {
            var lc = byId("loupeCanvas");
            if (!lc) return;
            loupeCtx = lc.getContext("2d");
            loupeCtx.imageSmoothingEnabled = false;
        }
        var patch = 18;
        var half = patch / 2;
        var sx = Math.max(0, Math.min(cv.width - patch, x - half));
        var sy = Math.max(0, Math.min(cv.height - patch, y - half));
        loupeCtx.clearRect(0, 0, 96, 96);
        loupeCtx.drawImage(cv, sx, sy, patch, patch, 0, 0, 96, 96);
        loupe.style.display = "block";
    }

    function moveLoupe(e) {
        var loupe = byId("loupe");
        if (!loupe) return;
        var size = 96, off = 20;
        var left = e.clientX + off;
        var top = e.clientY + off;
        if (left + size + 8 > window.innerWidth) left = e.clientX - off - size;
        if (top + size + 8 > window.innerHeight) top = e.clientY - off - size;
        loupe.style.left = Math.max(6, left) + "px";
        loupe.style.top = Math.max(6, top) + "px";
    }

    function hideLoupe() {
        var loupe = byId("loupe");
        if (loupe) loupe.style.display = "none";
    }

    function onCanvasMove(e) {
        if (!state.ready || !state.pixels) return;
        var p = canvasPoint(e);
        var cur = byId("cursorInfo");
        if (!p) return;
        var px = pixelAt(p.x, p.y);
        if (!px) return;
        showLoupe(p.x, p.y);
        moveLoupe(e);
        if (cur) {
            cur.innerHTML = '<span class="cursor-hex" style="background:' + hexLabel(toHex(px.r, px.g, px.b), true) + '"></span>' +
                '<code>' + hexLabel(toHex(px.r, px.g, px.b), true) + '</code>' +
                '<span class="cursor-rgb">RGB(' + px.r + ', ' + px.g + ', ' + px.b + ')</span>' +
                '<span class="cursor-pos">' + p.x + ', ' + p.y + '</span>';
        }
    }

    function onCanvasClick(e) {
        if (!state.ready) return;
        if (!state.pixels) {
            toast(state.tainted ? t("s7") : t("s29"));
            return;
        }
        if (!state.pick) return;
        var p = canvasPoint(e);
        if (!p) return;
        var px = pixelAt(p.x, p.y);
        if (!px || px.a < 16) return;
        addPickedColor(px.r, px.g, px.b, p.x, p.y);
    }

    function switchInputMode() {
        var mode = document.querySelector('input[name="inputMode"]:checked');
        var isUrl = !!mode && mode.value === "url";
        var fileInput = byId("imgFile");
        var urlInput = byId("imgUrl");
        if (fileInput) fileInput.disabled = isUrl;
        if (urlInput) urlInput.disabled = !isUrl;
    }

    function hintText() {
        return state.mode === "manual" ? t("s39") : t("s8");
    }

    var autoTimer = null;
    function scheduleAuto(delay) {
        if (autoTimer) clearTimeout(autoTimer);
        if (!state.pixels) return;
        autoTimer = setTimeout(function () {
            autoTimer = null;
            if (state.mode === "auto" && state.pixels) extract();
        }, typeof delay === "number" ? delay : 80);
    }

    function switchPickMode() {
        var mode = document.querySelector('input[name="pickMode"]:checked');
        state.mode = (mode && mode.value === "manual") ? "manual" : "auto";
        state.pick = state.mode === "manual";
        var autoArea = byId("autoArea");
        if (autoArea) autoArea.style.display = state.mode === "auto" ? "" : "none";
        var clearBtn = byId("clearBtn");
        if (clearBtn) clearBtn.style.display = state.mode === "manual" ? "" : "none";
        var cur = byId("cursorInfo");
        if (cur) cur.textContent = hintText();
        if (state.mode === "auto") scheduleAuto();
    }

    function init() {
        state.canvas = byId("imgCanvas");
        if (!state.canvas) return;

        window.switchInputMode = switchInputMode;
        window.switchPickMode = switchPickMode;
        switchInputMode();
        switchPickMode();

        var fileInput = byId("imgFile");
        if (fileInput) {
            fileInput.addEventListener("change", function () {
                var f = fileInput.files && fileInput.files[0];
                if (f) loadFile(f);
            });
        }

        var urlInput = byId("imgUrl");
        var loadBtn = byId("loadBtn");
        if (loadBtn) {
            loadBtn.addEventListener("click", function () {
                var mode = document.querySelector('input[name="inputMode"]:checked');
                if (mode && mode.value === "url") {
                    loadUrl(urlInput ? urlInput.value : "");
                    return;
                }
                var f = fileInput && fileInput.files && fileInput.files[0];
                if (f) loadFile(f);
                else if (fileInput) fileInput.click();
            });
        }
        if (urlInput) {
            urlInput.addEventListener("keydown", function (e) {
                if (e.key === "Enter") { e.preventDefault(); loadUrl(urlInput.value); }
            });
        }

        ["colorCount", "mergeDelta", "ignoreBW", "algoMode"].forEach(function (id) {
            var el = byId(id);
            if (!el) return;
            var ev = (el.tagName === "SELECT" || el.type === "checkbox") ? "change" : "input";
            el.addEventListener(ev, function () { scheduleAuto(); });
        });

        var clearBtn = byId("clearBtn");
        if (clearBtn) {
            clearBtn.addEventListener("click", function () {
                if (!state.colors.length) { toast(t("s20")); return; }
                resetPalette();
                toast(t("s22"));
            });
        }

        var genBtn = byId("genBtn");
        if (genBtn) genBtn.addEventListener("click", generate);

        var copyBtn = byId("copyBtn");
        if (copyBtn) {
            copyBtn.addEventListener("click", function () {
                var text = byId("exportText") ? byId("exportText").value : "";
                if (!text) { toast(t("s20")); return; }
                copyText(text);
            });
        }
        var dlBtn = byId("downloadBtn");
        if (dlBtn) dlBtn.addEventListener("click", download);

        state.canvas.addEventListener("mousemove", onCanvasMove);
        state.canvas.addEventListener("mouseleave", function () {
            hideLoupe();
            var cur = byId("cursorInfo");
            if (cur) cur.textContent = hintText();
        });
        state.canvas.addEventListener("click", onCanvasClick);
        window.addEventListener("resize", function () {
            if (state.ready) fitPreview();
        });

        var box = byId("canvasBox");
        if (box) {
            box.addEventListener("dragover", function (e) {
                e.preventDefault();
                box.classList.add("is-drag");
            });
            box.addEventListener("dragleave", function () {
                box.classList.remove("is-drag");
            });
            box.addEventListener("drop", function (e) {
                e.preventDefault();
                box.classList.remove("is-drag");
                var files = e.dataTransfer && e.dataTransfer.files;
                if (files && files.length) {
                    var modeFile = document.querySelector('input[name="inputMode"][value="file"]');
                    if (modeFile) { modeFile.checked = true; switchInputMode(); }
                    loadFile(files[0]);
                }
            });

            box.addEventListener("wheel", function (e) {
                if (!state.ready) return;
                e.preventDefault();
                var f = e.deltaY < 0 ? 1.2 : 1 / 1.2;
                zoomTo((state.zoom || 1) * f, e.clientX, e.clientY);
            }, { passive: false });
        }

        showCanvas(false);
        renderPalette();
        invalidateExport();
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
})();
