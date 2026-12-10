(function () {
    "use strict";

    const __i18nT = (window.SITE_I18N && window.SITE_I18N.t)
        ? window.SITE_I18N.t.bind(null, "059")
        : function (k) { return k; };

    window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
    window.__SITE_I18N_DICT["059"] = {
        zh: {
            s1: "请先选择文件夹（或文件）",
            s2: "正在读取文件……",
            s3: "已导入 {n} 个文件",
            s4: "已导入 {n} 个文件，其中 {m} 个不是 .html 已跳过",
            s5: "文件夹里没有 .html 文件",
            s6: "请先在第一步导入结果页",
            s7: "没有解析到结构图，请确认所选文件是 tRNAscan-SE 结果页",
            s8: "完成：成功解析 {n} 条 tRNA，另有 {m} 个页面未找到结构图",
            s9: "完成：成功解析 {n} 条 tRNA",
            s10: "结构图",
            s11: "组合图",
            s12: "条tRNA",
            s13: "已开始下载",
            s14: "下载单图",
            s15: "读取失败：",
            s16: "A (Adenine)",
            s17: "C (Cytosine)",
            s18: "G (Guanine)",
            s19: "U (Uracil)",
            s20: "碱基颜色",
            s21: "氢键",
            s22: "其他",
            s23: "反密码子",
            s24: "内含子",
            s25: "每行数量需为不小于 1 的整数",
            s26: "组合图中",
            s27: "共 {n} 条tRNA，每行 {m} 张"
        },
        en: {
            s1: "Please choose a folder (or files) first",
            s2: "Reading files…",
            s3: "Imported {n} file(s)",
            s4: "Imported {n} file(s); skipped {m} non-.html file(s)",
            s5: "No .html file found in the folder",
            s6: "Please import result pages in step 1 first",
            s7: "No structure diagram found; make sure the files are tRNAscan-SE result pages",
            s8: "Done: {n} tRNA parsed, {m} page(s) had no structure diagram",
            s9: "Done: {n} tRNA parsed",
            s10: "Figure",
            s11: "Mosaic",
            s12: "tRNA",
            s13: "Download started",
            s14: "Download",
            s15: "Read error: ",
            s16: "A (Adenine)",
            s17: "C (Cytosine)",
            s18: "G (Guanine)",
            s19: "U (Uracil)",
            s20: "Base colors",
            s21: "H-bonds",
            s22: "Other",
            s23: "Anticodon",
            s24: "Intron",
            s25: "Figures per row must be an integer >= 1",
            s26: "in mosaic",
            s27: "{n} tRNA in total, {m} per row"
        }
    };

    const AA1 = {
        ala: "A", arg: "R", asn: "N", asp: "D", cys: "C", gln: "Q", glu: "E",
        gly: "G", his: "H", ile: "I", leu: "L", lys: "K", met: "M", phe: "F",
        pro: "P", ser: "S", thr: "T", trp: "W", tyr: "Y", val: "V",
        sec: "U", selenocysteine: "U", pyl: "O", pyrrolysine: "O",
        sup: "X", suppressor: "X", undet: "X", undetermined: "X", undeterminate: "X",
        other: "X", xaa: "X", imet: "M", fmet: "M", initiator: "M"
    };

    function aa1Of(type3) {
        const t = String(type3 || "").trim();
        if (!t) return "";
        const key = t.toLowerCase().replace(/[^a-z]/g, "");
        if (AA1[key]) return AA1[key];
        if (t.length === 1) return t.toUpperCase();
        return t.charAt(0).toUpperCase();
    }

    const BASE_COLORS = { A: "#ccaa00", C: "#22aa22", G: "#cc2222", U: "#2255cc" };

    const LABEL_PAD = 14;
    const LABEL_SIZE = 24;
    const LABEL_FILL = "#000000";

    let pageList = [];
    let itemList = [];
    let compositeSvg = "";

    function byId(id) { return document.getElementById(id); }

    function fmt(key, n, m) {
        let s = __i18nT(key);
        if (n !== undefined) s = s.replace("{n}", n);
        if (m !== undefined) s = s.replace("{m}", m);
        return s;
    }

    function esc(s) {
        return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    function setTip(el, text, ok) {
        if (!el) return;
        el.innerHTML = text ? '<span class="' + (ok ? "success" : "error") + '">' + esc(text) + "</span>" : "";
    }

    function toast(text) {
        if (window.showToast) window.showToast(text);
    }

    window.switchInputMode = function () {
        const mode = document.querySelector('input[name="inputMode"]:checked');
        const input = byId("htmlInput");
        if (!input) return;
        if (mode && mode.value === "folder") {
            input.setAttribute("webkitdirectory", "");
            input.setAttribute("multiple", "");
        } else {
            input.removeAttribute("webkitdirectory");
            input.setAttribute("multiple", "");
        }
    };

    function isHtmlName(name) { return /\.(html?|xhtml)$/i.test(name); }

    function readText(file) {
        return new Promise(function (resolve, reject) {
            const reader = new FileReader();
            reader.onload = function () { resolve(String(reader.result || "")); };
            reader.onerror = function () { reject(reader.error || new Error("read")); };
            reader.readAsText(file, "utf-8");
        });
    }

    function handleFiles(files) {
        const tip = byId("msgTip");
        const all = Array.prototype.slice.call(files || []);
        if (!all.length) { setTip(tip, __i18nT("s1"), false); return; }
        const html = all.filter(function (f) { return isHtmlName(f.name); });
        const skipped = all.length - html.length;
        if (!html.length) { setTip(tip, __i18nT("s5"), false); return; }
        setTip(tip, __i18nT("s2"), true);
        pageList = html.map(function (f) {
            return {
                name: f.name,
                path: f.webkitRelativePath || f.name,
                text: null,
                file: f
            };
        });
        renderFileList();
        if (skipped > 0) setTip(tip, fmt("s4", html.length, skipped), true);
        else setTip(tip, fmt("s3", html.length), true);
    }

    function renderFileList() {
        const box = byId("fileListBox");
        if (!box) return;
        if (!pageList.length) {
            box.innerHTML = "<p>" + (document.documentElement.lang === "en"
                ? "File list will appear here after folder or file selection"
                : "选择文件夹或文件后，文件列表将展示在此处") + "</p>";
            return;
        }
        const html = ['<div class="file-list">'];
        pageList.forEach(function (p) {
            html.push('<div class="file-item"><span class="file-name">' + esc(p.name) + '</span><span class="file-path">' + esc(p.path) + "</span></div>");
        });
        html.push("</div>");
        box.innerHTML = html.join("");
    }

    function parseDoc(text) {
        return new DOMParser().parseFromString(text, "text/html");
    }

    function svgArea(svg) {
        const vb = (svg.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number);
        if (vb.length === 4 && isFinite(vb[2]) && isFinite(vb[3])) return Math.abs(vb[2] * vb[3]);
        const w = parseFloat(svg.getAttribute("width")) || 0;
        const h = parseFloat(svg.getAttribute("height")) || 0;
        return w * h;
    }

    function pickSvg(doc) {
        const list = Array.prototype.slice.call(doc.querySelectorAll("svg"));
        let best = null, bestArea = 0;
        list.forEach(function (svg) {
            if (svg.getAttribute("data-icon") !== null) return;
            if ((svg.getAttribute("aria-hidden") || "") === "true") return;
            if (svg.closest("button")) return;
            const area = svgArea(svg);
            if (area > bestArea) { bestArea = area; best = svg; }
        });
        return best;
    }

    function cellText(tr) {
        const cells = tr.querySelectorAll("th, td");
        if (cells.length < 2) return null;
        return { key: cells[0].textContent.trim(), val: cells[1].textContent.trim() };
    }

    function readMeta(doc) {
        const meta = { name: "", type: "", anticodon: "", score: "" };
        const rows = doc.querySelectorAll(".info-table tr");
        for (let i = 0; i < rows.length; i++) {
            const pair = cellText(rows[i]);
            if (!pair) continue;
            const k = pair.key.toLowerCase();
            if (k.indexOf("name") >= 0) meta.name = pair.val;
            else if (k.indexOf("type") >= 0) meta.type = pair.val;
            else if (k.indexOf("anticodon") >= 0) meta.anticodon = pair.val;
            else if (k.indexOf("score") >= 0) meta.score = pair.val;
        }
        const title = (doc.title || "").trim();
        const m = title.match(/tRNA\s*Structure:\s*(\S+)\s+(\S+)\s*(?:\(([^)]+)\))?\s*([\d.]+)?\s*bits/i);
        if (m) {
            if (!meta.name) meta.name = m[1];
            if (!meta.type) meta.type = m[2];
            if (!meta.anticodon) meta.anticodon = (m[3] || "").trim();
            if (!meta.score) meta.score = m[4] || "";
        }
        meta.type = (meta.type || "").replace(/^tRNA[-_ ]?/i, "").trim();
        meta.anticodon = (meta.anticodon || "").replace(/[^A-Za-z]/g, "").toUpperCase();
        return meta;
    }

    function svgBox(svgStr) {
        const box = { w: 0, h: 0, minx: 0, miny: 0 };
        const vbMatch = svgStr.match(/viewBox\s*=\s*"([^"]+)"/i);
        if (vbMatch) {
            const p = vbMatch[1].trim().split(/[\s,]+/).map(Number);
            if (p.length === 4 && isFinite(p[2]) && isFinite(p[3]) && p[2] !== 0 && p[3] !== 0) {
                box.w = Math.abs(p[2]); box.h = Math.abs(p[3]);
                box.minx = isFinite(p[0]) ? p[0] : 0;
                box.miny = isFinite(p[1]) ? p[1] : 0;
                return box;
            }
        }
        box.w = parseFloat(svgStr.match(/\swidth\s*=\s*"([\d.]+)"/i)?.[1]) || 452;
        box.h = parseFloat(svgStr.match(/\sheight\s*=\s*"([\d.]+)"/i)?.[1]) || 452;
        return box;
    }

    function cleanSvg(svgEl) {
        const copy = svgEl.cloneNode(true);
        if (!copy.getAttribute("xmlns")) copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
        copy.removeAttribute("style");
        copy.removeAttribute("class");
        copy.removeAttribute("id");
        const rm = copy.querySelectorAll("script, foreignObject");
        for (let i = 0; i < rm.length; i++) rm[i].parentNode.removeChild(rm[i]);
        return copy.outerHTML.replace(/<\?xml[^>]*\?>/i, "").trim();
    }

    function withLabel(svgStr, label, opts) {
        const o = opts || {};
        const size = Math.max(4, Number(o.size) || LABEL_SIZE);
        const scale = Math.max(0.1, Number(o.scale) || 1);
        const band = Math.round(size * 1.65);
        const box = svgBox(svgStr);
        const W = Math.round(box.w * scale);
        const H = Math.round(box.h * scale) + band;
        const inner = svgStr.replace(/^[\s\S]*?<svg[^>]*>/i, "").replace(/<\/svg>\s*$/i, "");
        const style = (o.bold ? ' font-weight="bold"' : "") + (o.italic ? ' font-style="italic"' : "");
        const out = [];
        out.push('<?xml version="1.0" encoding="UTF-8" standalone="no"?>');
        out.push('<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '">');
        out.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#ffffff"/>');
        out.push('<text x="' + LABEL_PAD + '" y="' + Math.round(size * 1.3) + '" font-family="Arial, Helvetica, sans-serif" font-size="' + size + '"' + style + ' fill="' + LABEL_FILL + '">' + esc(label) + "</text>");
        out.push('<g transform="translate(0,' + band + ") scale(" + scale + ") translate(" + (-box.minx) + "," + (-box.miny) + ')">' + inner + "</g>");
        out.push("</svg>");
        return out.join("\n");
    }

    function removeXmlDecl(s) {
        return String(s).replace(/<\?xml[^>]*\?>\s*/i, "").trim();
    }

    function getSvgSize(svg) {
        const w = svg.match(/\swidth\s*=\s*"([\d.]+)"/i)?.[1];
        const h = svg.match(/\sheight\s*=\s*"([\d.]+)"/i)?.[1];
        const vb = svg.match(/viewBox\s*=\s*"([^"]+)"/i)?.[1];
        let vw = 0, vh = 0;
        if (vb) {
            const p = vb.trim().split(/[\s,]+/).map(Number);
            if (p.length === 4) { vw = Math.abs(p[2]); vh = Math.abs(p[3]); }
        }
        return { w: parseFloat(w) || vw || 452, h: parseFloat(h) || vh || 452 };
    }

    function mergeHorizontal(svgArr, gap) {
        let totalW = 0, maxH = 0;
        const list = [];
        svgArr.forEach(function (s) {
            const noXml = removeXmlDecl(s);
            const size = getSvgSize(noXml);
            list.push({ content: noXml, w: size.w, h: size.h });
            totalW += size.w;
            if (maxH < size.h) maxH = size.h;
        });
        if (!list.length) return "";
        totalW += gap * (list.length - 1);
        const out = [];
        out.push('<?xml version="1.0" encoding="UTF-8" standalone="no"?>');
        out.push('<svg xmlns="http://www.w3.org/2000/svg" width="' + totalW + '" height="' + maxH + '" viewBox="0 0 ' + totalW + " " + maxH + '">');
        let x = 0;
        list.forEach(function (item) {
            const inner = item.content.replace(/<svg[^>]*>/i, "").replace(/<\/svg>\s*$/i, "");
            out.push('<g transform="translate(' + x + ',0)">' + inner + "</g>");
            x += item.w + gap;
        });
        out.push("</svg>");
        return out.join("\n");
    }

    function mergeVertical(groupArr, gap) {
        let maxW = 0, totalH = 0;
        const list = [];
        groupArr.forEach(function (s) {
            const noXml = removeXmlDecl(s);
            const size = getSvgSize(noXml);
            list.push({ content: noXml, w: size.w, h: size.h });
            if (maxW < size.w) maxW = size.w;
            totalH += size.h;
        });
        if (!list.length) return "";
        totalH += gap * (list.length - 1);
        const out = [];
        out.push('<?xml version="1.0" encoding="UTF-8" standalone="no"?>');
        out.push('<svg xmlns="http://www.w3.org/2000/svg" width="' + maxW + '" height="' + totalH + '" viewBox="0 0 ' + maxW + " " + totalH + '">');
        let y = 0;
        list.forEach(function (item) {
            const inner = item.content.replace(/<svg[^>]*>/i, "").replace(/<\/svg>\s*$/i, "");
            out.push('<g transform="translate(0,' + y + ')">' + inner + "</g>");
            y += item.h + gap;
        });
        out.push("</svg>");
        return out.join("\n");
    }

    function colorOf(v) {
        return v && v !== "transparent" && v !== "rgba(0, 0, 0, 0)" ? v : "";
    }

    function toHex(v) {
        const s = String(v || "").trim();
        const m = s.match(/^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i);
        if (!m) return s;
        return "#" + [m[1], m[2], m[3]].map(function (n) {
            const h = Math.max(0, Math.min(255, Math.round(Number(n)))).toString(16);
            return h.length === 1 ? "0" + h : h;
        }).join("");
    }

    function angleOf(v) {
        if (!v || v === "none") return 0;
        const m = v.match(/matrix\(([^)]+)\)/);
        if (!m) return 0;
        const p = m[1].split(",").map(Number);
        if (p.length < 4) return 0;
        return Math.round(Math.atan2(p[1], p[0]) * 180 / Math.PI * 100) / 100;
    }

    function measureLegend(pageText) {
        return new Promise(function (resolve) {
            let armed = true;
            const iframe = document.createElement("iframe");
            iframe.setAttribute("sandbox", "allow-same-origin");
            iframe.setAttribute("aria-hidden", "true");
            iframe.style.cssText = "position:fixed;left:-99999px;top:0;width:1600px;height:900px;border:0;visibility:hidden;";
            const timer = setTimeout(function () { finish(null); }, 4000);

            function finish(value) {
                if (!armed) return;
                armed = false;
                clearTimeout(timer);
                if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
                resolve(value);
            }

            iframe.onload = function () {
                try {
                    const doc = iframe.contentDocument;
                    if (!doc) { finish(null); return; }
                    const legend = doc.querySelector(".legend") || doc.querySelector('[class*="legend"]');
                    if (!legend) { finish(null); return; }
                    try {
                        const fix = doc.createElement("style");
                        fix.textContent = ".legend{flex-wrap:nowrap !important;max-width:none !important;white-space:nowrap !important;}";
                        (doc.head || doc.documentElement).appendChild(fix);
                    } catch (e) { }
                    const win = iframe.contentWindow;
                    const base = legend.getBoundingClientRect();
                    const shapes = [];
                    const texts = [];
                    let right = base.right;
                    let bottom = base.bottom;
                    const nodes = [legend].concat(Array.prototype.slice.call(legend.querySelectorAll("*")));

                    nodes.forEach(function (el) {
                        const cs = win.getComputedStyle(el);
                        const r = el.getBoundingClientRect();
                        if (r.width < 0.5 || r.height < 0.5) return;
                        if (r.right > right) right = r.right;
                        if (r.bottom > bottom) bottom = r.bottom;

                        if (el !== legend) {
                            const bg = colorOf(cs.backgroundColor);
                            const bw = parseFloat(cs.borderTopWidth) || 0;
                            const bc = bw > 0 ? colorOf(cs.borderTopColor) : "";
                            if (bg || bc) {
                                const angle = angleOf(cs.transform);
                                const radiusRaw = cs.borderTopLeftRadius || "0px";
                                const w = angle ? el.offsetWidth : r.width;
                                const h = angle ? el.offsetHeight : r.height;
                                let rx = 0;
                                if (radiusRaw.indexOf("%") >= 0) {
                                    const pct = parseFloat(radiusRaw) || 0;
                                    rx = Math.min(w, h) * Math.min(50, pct) / 100;
                                } else {
                                    rx = Math.min(parseFloat(radiusRaw) || 0, Math.min(w, h) / 2);
                                }
                                const shape = {
                                    x: r.left - base.left,
                                    y: r.top - base.top,
                                    w: w,
                                    h: h,
                                    rx: rx,
                                    fill: bg,
                                    stroke: bc,
                                    sw: bw,
                                    angle: angle,
                                    cx: r.left - base.left + r.width / 2,
                                    cy: r.top - base.top + r.height / 2
                                };
                                shapes.push(shape);
                            }
                        }

                        Array.prototype.slice.call(el.childNodes).forEach(function (node) {
                            if (node.nodeType !== 3) return;
                            const txt = node.textContent.replace(/\s+/g, " ").trim();
                            if (!txt) return;
                            const range = doc.createRange();
                            range.selectNodeContents(node);
                            const rects = Array.prototype.slice.call(range.getClientRects()).filter(function (rr) { return rr.width > 1 && rr.height > 1; });
                            if (!rects.length) return;
                            const rr = rects[0];
                            const fs = parseFloat(cs.fontSize) || 13;
                            const center = (cs.textAlign || "") === "center";
                            texts.push({
                                text: txt,
                                x: center ? (rr.left - base.left + rr.width / 2) : (rr.left - base.left),
                                y: rr.top - base.top + rr.height / 2 + fs * 0.36,
                                size: fs,
                                weight: cs.fontWeight,
                                family: cs.fontFamily,
                                fill: cs.color,
                                anchor: center ? "middle" : "start",
                                italic: (cs.fontStyle || "") === "italic"
                            });
                        });
                    });

                    finish({
                        w: Math.ceil(right - base.left),
                        h: Math.ceil(bottom - base.top),
                        shapes: shapes,
                        texts: texts
                    });
                } catch (err) {
                    finish(null);
                }
            };

            iframe.srcdoc = pageText;
            document.body.appendChild(iframe);
        });
    }

    function legendSvgFromSpec(spec, scale, targetW) {
        if (!spec || !spec.w || !spec.h) return "";
        const s = scale || 1;
        let W = Math.round(spec.w * s);
        const H = Math.round(spec.h * s);
        if (targetW && targetW > W) W = Math.round(targetW);
        const offset = Math.max(0, (W - spec.w * s) / 2);
        const out = [];
        out.push('<?xml version="1.0" encoding="UTF-8" standalone="no"?>');
        out.push('<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '">');
        out.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#ffffff"/>');
        out.push('<g transform="translate(' + offset + ",0) scale(" + s + ')">');
        spec.shapes.forEach(function (sp) {
            const attrs = 'width="' + sp.w + '" height="' + sp.h + '"';
            const fill = sp.fill ? ' fill="' + toHex(sp.fill) + '"' : ' fill="none"';
            const stroke = sp.stroke ? ' stroke="' + toHex(sp.stroke) + '" stroke-width="' + sp.sw + '"' : "";
            const rx = sp.rx > 0 ? ' rx="' + sp.rx + '" ry="' + sp.rx + '"' : "";
            if (sp.angle) {
                out.push('<g transform="translate(' + sp.cx + "," + sp.cy + ") rotate(" + sp.angle + ')"><rect x="' + (-sp.w / 2) + '" y="' + (-sp.h / 2) + '" ' + attrs + rx + fill + stroke + "/></g>");
            } else {
                out.push('<rect x="' + sp.x + '" y="' + sp.y + '" ' + attrs + rx + fill + stroke + "/>");
            }
        });
        spec.texts.forEach(function (t) {
            const style = 'font-family="' + t.family.replace(/"/g, "'") + '" font-size="' + t.size + '"';
            const weight = t.weight && t.weight !== "400" ? ' font-weight="' + t.weight + '"' : "";
            const italic = t.italic ? ' font-style="italic"' : "";
            const anchor = t.anchor === "middle" ? ' text-anchor="middle"' : "";
            out.push('<text x="' + t.x + '" y="' + t.y + '" ' + style + weight + italic + anchor + ' fill="' + toHex(t.fill) + '">' + esc(t.text) + "</text>");
        });
        out.push("</g>");
        out.push("</svg>");
        return out.join("\n");
    }

    function buildLegend(width) {
        const items = [
            { c: BASE_COLORS.A, t: __i18nT("s16") },
            { c: BASE_COLORS.C, t: __i18nT("s17") },
            { c: BASE_COLORS.G, t: __i18nT("s18") },
            { c: BASE_COLORS.U, t: __i18nT("s19") }
        ];
        const H = 58;
        const out = [];
        out.push('<?xml version="1.0" encoding="UTF-8" standalone="no"?>');
        out.push('<svg xmlns="http://www.w3.org/2000/svg" width="' + width + '" height="' + H + '" viewBox="0 0 ' + width + " " + H + '">');
        out.push('<rect x="0" y="0" width="' + width + '" height="' + H + '" fill="#ffffff"/>');
        out.push('<g font-family="Arial, Helvetica, sans-serif" font-size="12" fill="#333333">');
        let x = 8;
        const y1 = 20, y2 = 42;
        out.push('<text x="' + x + '" y="' + y1 + '" font-weight="bold" fill="#555555">' + esc(__i18nT("s20")) + ":</text>");
        x += 82;
        items.forEach(function (it) {
            out.push('<rect x="' + x + '" y="' + (y1 - 9) + '" width="11" height="11" rx="2" fill="' + it.c + '"/>');
            out.push('<text x="' + (x + 15) + '" y="' + y1 + '">' + esc(it.t) + "</text>");
            x += 16 + it.t.length * 6.6 + 14;
        });
        x = 8;
        out.push('<text x="' + x + '" y="' + y2 + '" font-weight="bold" fill="#555555">' + esc(__i18nT("s21")) + ":</text>");
        x += 66;
        const hb = [{ r: 5, t: "G–C" }, { r: 3.6, t: "A–U" }, { r: 3.6, t: "G–U" }];
        hb.forEach(function (it) {
            out.push('<circle cx="' + (x + 6) + '" cy="' + (y2 - 4) + '" r="' + it.r + '" fill="#222222"/>');
            out.push('<text x="' + (x + 17) + '" y="' + y2 + '">' + esc(it.t) + "</text>");
            x += 17 + it.t.length * 7 + 12;
        });
        out.push('<text x="' + x + '" y="' + y2 + '" font-weight="bold" fill="#555555">' + esc(__i18nT("s22")) + ":</text>");
        out.push('<text x="' + (x + 46) + '" y="' + y2 + '">N</text>');
        x += 76;
        out.push('<rect x="' + x + '" y="' + (y2 - 11) + '" width="20" height="14" rx="3" fill="none" stroke="#222222" stroke-width="1"/>');
        out.push('<text x="' + (x + 26) + '" y="' + y2 + '">' + esc(__i18nT("s23")) + "</text>");
        x += 26 + __i18nT("s23").length * 7 + 14;
        out.push('<line x1="' + x + '" y1="' + (y2 - 4) + '" x2="' + (x + 22) + '" y2="' + (y2 - 4) + '" stroke="#222222" stroke-width="1.4" stroke-dasharray="4 3"/>');
        out.push('<text x="' + (x + 28) + '" y="' + y2 + '">' + esc(__i18nT("s24")) + "</text>");
        out.push("</g>");
        out.push("</svg>");
        return out.join("\n");
    }

    function baseLabel(type3, fmtName) {
        const t3 = (type3 || "").trim();
        const t1 = aa1Of(t3);
        if (fmtName === "id") return "trn" + (t1 || t3);
        if (fmtName === "aa1") return "tRNA-" + (t1 || t3);
        return "tRNA-" + (t3 || t1);
    }

    function numKey(it) {
        const src = ((it.name || "") + " " + (it.file || "")).toLowerCase();
        const nums = src.match(/\d+/g);
        return nums ? nums.map(Number) : [];
    }

    function cmpNum(a, b) {
        const len = Math.max(a.length, b.length);
        for (let i = 0; i < len; i++) {
            const x = a[i] === undefined ? -1 : a[i];
            const y = b[i] === undefined ? -1 : b[i];
            if (x !== y) return x - y;
        }
        return 0;
    }

    function sortItems(list, mode) {
        const arr = list.slice();
        if (mode === "alpha") {
            return arr.sort(function (a, b) {
                return a.base.localeCompare(b.base, undefined, { numeric: true, sensitivity: "base" });
            });
        }
        if (mode === "id") {
            return arr.sort(function (a, b) {
                const d = cmpNum(numKey(a), numKey(b));
                if (d !== 0) return d;
                return a.base.localeCompare(b.base, undefined, { numeric: true, sensitivity: "base" });
            });
        }
        return arr;
    }

    function applyNumbering(list) {
        const groups = {};
        list.forEach(function (it) { (groups[it.base] = groups[it.base] || []).push(it); });
        Object.keys(groups).forEach(function (k) {
            const arr = groups[k];
            if (arr.length === 1) { arr[0].label = k; return; }
            arr.forEach(function (it, i) { it.label = k + (i + 1); });
        });
    }

    function safeName(s) {
        return String(s).replace(/[\\/:*?"<>|\s]+/g, "_").replace(/[()]/g, "").replace(/_+/g, "_").replace(/^_|_$/g, "");
    }

    function svgToImgSrc(svg) {
        return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    }

    window.runAll = function () {
        const tip = byId("parseTip");
        if (!pageList.length) { setTip(tip, __i18nT("s6"), false); toast(__i18nT("s6")); return; }
        const perRow = Math.max(1, Math.floor(Number(byId("perRow").value) || 4));
        if (!isFinite(perRow) || perRow < 1) { setTip(tip, __i18nT("s25"), false); return; }
        const horGap = Math.max(0, Number(byId("horGap").value) || 0);
        const verGap = Math.max(0, Number(byId("verGap").value) || 0);
        const fmtName = byId("nameFmt").value;
        const showAc = byId("showAc").checked;
        const showLegend = byId("showLegend").checked;
        const legendScale = Math.min(4, Math.max(0.5, Number(byId("legendScale") ? byId("legendScale").value : 1.5) || 1.5));

        setTip(tip, __i18nT("s2"), true);

        const jobs = pageList.map(function (p) {
            if (p.text) return Promise.resolve({ page: p, text: p.text });
            return readText(p.file).then(function (t) {
                p.text = t;
                return { page: p, text: t };
            }).catch(function (err) {
                return { page: p, text: "", error: err };
            });
        });

        Promise.all(jobs).then(function (loaded) {
            const items = [];
            const failed = [];
            loaded.forEach(function (rec) {
                const page = rec.page;
                if (rec.error || !rec.text) { failed.push(page.name); return; }
                const doc = parseDoc(rec.text);
                const svgEl = pickSvg(doc);
                if (!svgEl) { failed.push(page.name); return; }
                const meta = readMeta(doc);
                const raw = cleanSvg(svgEl);
                items.push({
                    file: page.name,
                    path: page.path,
                    name: meta.name,
                    type3: meta.type,
                    anticodon: meta.anticodon,
                    score: meta.score,
                    raw: raw,
                    base: baseLabel(meta.type, fmtName)
                });
            });

            if (!items.length) {
                setTip(tip, __i18nT("s7"), false);
                toast(__i18nT("s7"));
                return;
            }

            const sizeWeight = Math.min(6, Math.max(0.1, Number(byId("sizeWeight") ? byId("sizeWeight").value : 1) || 1));
            const nameSize = Math.min(120, Math.max(1, Number(byId("nameSize") ? byId("nameSize").value : 20) || 20));
            const nameBold = byId("nameBold") ? byId("nameBold").checked : false;
            const nameItalic = byId("nameItalic") ? byId("nameItalic").checked : false;
            const labelOpt = { size: nameSize, bold: nameBold, italic: nameItalic, scale: sizeWeight };
            const sortMode = byId("sortMode") ? byId("sortMode").value : "file";
            const ordered = sortItems(items, sortMode);
            applyNumbering(ordered);
            ordered.forEach(function (it) {
                it.label = it.label + (showAc && it.anticodon ? "(" + it.anticodon + ")" : "");
                it.svg = withLabel(it.raw, it.label, labelOpt);
                it.outName = safeName(it.label) + ".svg";
            });
            items.length = 0;
            ordered.forEach(function (it) { items.push(it); });

            itemList = items;

            const rowsSvg = [];
            for (let i = 0; i < items.length; i += perRow) {
                const group = items.slice(i, i + perRow).map(function (it) { return it.svg; });
                rowsSvg.push(mergeHorizontal(group, horGap));
            }
            let comp = mergeVertical(rowsSvg, verGap);
            if (!showLegend) {
                compositeSvg = comp;
                renderResults(comp, items, failed, perRow, horGap, verGap);
                return;
            }
            const legendSrc = loaded.filter(function (r) { return r.text && r.text.indexOf("legend") >= 0; })[0];
            const job = legendSrc ? measureLegend(legendSrc.text) : Promise.resolve(null);
            job.then(function (spec) {
                const size = getSvgSize(removeXmlDecl(comp));
                const band = spec ? legendSvgFromSpec(spec, legendScale, size.w) : buildLegend(size.w);
                comp = mergeVertical([comp, band], verGap);
                compositeSvg = comp;
                renderResults(comp, items, failed, perRow, horGap, verGap);
            });
        });
    };

    function renderResults(comp, items, failed, perRow, horGap, verGap) {
        const tip = byId("parseTip");
        if (failed.length) setTip(tip, fmt("s8", items.length, failed.length), true);
        else setTip(tip, fmt("s9", items.length), true);

        byId("emptyTip").style.display = "none";
        byId("resWrap").style.display = "";

        const img = byId("compImg");
        img.src = svgToImgSrc(comp);
        const size = getSvgSize(removeXmlDecl(comp));
        byId("compSummary").textContent = fmt("s27", items.length, perRow) + " · " +
            Math.round(size.w) + " × " + Math.round(size.h) + " px";

        byId("compBtn").disabled = false;
        byId("singleAllBtn").disabled = false;

        const wrap = byId("singleWrap");
        const html = items.map(function (it, i) {
            const meta = [it.type3 || "-", it.anticodon || "-"].join(" · ");
            return '<div class="single-item">' +
                '<div class="single-name">' + esc(it.label) + "</div>" +
                '<img alt="' + esc(it.label) + '" src="' + svgToImgSrc(it.svg) + '">' +
                '<p class="svg-meta" style="margin:6px 0;">' + esc(meta) + "</p>" +
                '<button class="btn btn-sm" onclick="downloadOne(' + i + ')">' + esc(__i18nT("s14")) + "</button>" +
                "</div>";
        }).join("");
        wrap.innerHTML = html;

        const outTip = byId("outTip");
        setTip(outTip, items.length + " " + __i18nT("s12") + " · " + __i18nT("s11"), true);
        outTip.className = "tip-text";
    }

    function downloadFile(content, fileName) {
        const blob = new Blob([content], { type: "image/svg+xml;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(a.href);
    }

    window.downloadOne = function (idx) {
        const it = itemList[idx];
        if (!it) return;
        downloadFile(it.svg, it.outName);
        toast(__i18nT("s13"));
    };

    window.downloadAllSingle = function () {
        if (!itemList.length) return;
        itemList.forEach(function (it) { downloadFile(it.svg, it.outName); });
        toast(__i18nT("s13"));
    };

    window.downloadComposite = function () {
        if (!compositeSvg) return;
        downloadFile(compositeSvg, "tRNA_mosaic_" + itemList.length + ".svg");
        toast(__i18nT("s13"));
    };

    document.addEventListener("DOMContentLoaded", function () {
        const input = byId("htmlInput");
        if (input) {
            input.addEventListener("change", function (e) {
                handleFiles(e.target.files);
            });
        }
        switchInputMode();
    });
})();
