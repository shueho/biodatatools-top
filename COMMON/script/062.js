(function () {
    "use strict";

    const __i18nT = (window.SITE_I18N && window.SITE_I18N.t)
        ? window.SITE_I18N.t.bind(null, "062")
        : function (k) { return k; };

    window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
    window.__SITE_I18N_DICT["062"] = {
        zh: {
            s1: "请先上传数据文件或粘贴数据",
            s2: "正在读取文件……",
            s3: "已读入{name}",
            s4: "示例已载入",
            s5: "数据格式不正确：{line}",
            s6: "分析完成",
            s7: "共{n}条记录",
            s8: "暂无可复制内容",
            s9: "结果已复制",
            s10: "复制失败，请手动选择文本",
            s11: "已开始下载结果表格",
            s12: "读取失败：{msg}",
            s13: "分析失败：{msg}",
            s14: "标准曲线至少需要2个有效数据点",
            s15: "稀释倍数至少需要2个不同数值",
            s16: "扩增效率无法计算",
            s17: "稀释倍数",
            s18: "log10(稀释倍数)",
            s19: "Ct值",
            s20: "拟合Ct",
            s21: "残差",
            s22: "曲线方程",
            s23: "斜率",
            s24: "截距",
            s25: "决定系数(R²)",
            s26: "扩增效率",
            s27: "未能解析到有效数据"
        },
        en: {
            s1: "Please upload a data file or paste data first",
            s2: "Reading file...",
            s3: "Loaded {name}",
            s4: "Example loaded",
            s5: "Invalid data format: {line}",
            s6: "Analysis complete",
            s7: "{n} records",
            s8: "Nothing to copy",
            s9: "Result copied",
            s10: "Copy failed. Please select the text manually",
            s11: "Result table download started",
            s12: "Read failed: {msg}",
            s13: "Analysis failed: {msg}",
            s14: "Standard curve requires at least 2 valid data points",
            s15: "Dilution values require at least 2 distinct values",
            s16: "Amplification efficiency cannot be calculated",
            s17: "Dilution",
            s18: "log10(Dilution)",
            s19: "Ct",
            s20: "Fitted Ct",
            s21: "Residual",
            s22: "Curve equation",
            s23: "Slope",
            s24: "Intercept",
            s25: "Coefficient of determination(R²)",
            s26: "Efficiency",
            s27: "No valid data could be parsed"
        }
    };

    function byId(id) { return document.getElementById(id); }
    function fill(text, map) {
        return String(text).replace(/\{(\w+)\}/g, function (m, k) {
            return map && map[k] !== undefined ? map[k] : m;
        });
    }
    function esc(s) {
        return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }
    function setTip(el, text, type) {
        if (!el) return;
        el.innerHTML = text ? '<span class="' + (type || "") + '">' + esc(text) + "</span>" : "";
    }
    function toast(text) { if (window.showToast) window.showToast(text); }
    function baseNameOf(name) {
        const s = String(name || "");
        const dot = s.lastIndexOf(".");
        return dot > 0 ? s.slice(0, dot) : s;
    }
    function fmtNum(v, digits) {
        if (!Number.isFinite(v)) return String(v);
        const d = digits === undefined ? 6 : digits;
        const r = Number(v.toFixed(d));
        return (r === 0 ? 0 : r).toFixed(d);
    }
    function fmtCoef(v) {
        if (!Number.isFinite(v)) return String(v);
        const a = Math.abs(v);
        if (a !== 0 && (a < 1e-4 || a >= 1e6)) return v.toExponential(4);
        return String(Number(v.toFixed(6)));
    }
    function fmtDilution(v) {
        if (!Number.isFinite(v)) return String(v);
        const a = Math.abs(v);
        if (a === 0) return "0";
        if (a >= 1e-4 && a < 1e12) return String(Number(v.toFixed(6)));
        return v.toExponential(4);
    }
    function splitCells(line) {
        return String(line || "").trim().split(/[\s,;]+/).filter(function (x) { return x; });
    }

    const state = { data: [], result: null, baseName: "" };

    function parseCurve(text) {
        const lines = String(text || "").split(/\r?\n/);
        const rows = [];
        let headerSeen = false;
        let error = "";
        lines.forEach(function (line) {
            const t = line.trim();
            if (!t || /^#/.test(t)) return;
            const cells = splitCells(t);
            if (cells.length < 2) {
                if (!error) error = fill(__i18nT("s5"), { line: t });
                return;
            }
            const dilution = Number(cells[0]);
            const ct = Number(cells[1]);
            if (!headerSeen && rows.length === 0 &&
                !Number.isFinite(dilution) && !Number.isFinite(ct)) {
                headerSeen = true;
                return;
            }
            if (!(dilution > 0) || !Number.isFinite(ct)) {
                if (!error) error = fill(__i18nT("s5"), { line: t });
                return;
            }
            rows.push({ dilution: dilution, ct: ct, logDilution: Math.log10(dilution) });
        });
        rows.sort(function (a, b) { return a.logDilution - b.logDilution; });
        return { rows: rows, error: error };
    }

    function linfit(pts) {
        const n = pts.length;
        let sx = 0, sy = 0, sxx = 0, sxy = 0;
        pts.forEach(function (p) {
            sx += p.x; sy += p.y; sxx += p.x * p.x; sxy += p.x * p.y;
        });
        const den = n * sxx - sx * sx;
        if (Math.abs(den) < 1e-15) throw new Error(__i18nT("s15"));
        const b = (n * sxy - sx * sy) / den;
        const a = (sy - b * sx) / n;
        const ybar = sy / n;
        let ssr = 0, sst = 0;
        pts.forEach(function (p) {
            const fitted = a + b * p.x;
            ssr += Math.pow(p.y - fitted, 2);
            sst += Math.pow(p.y - ybar, 2);
        });
        const r2 = sst === 0 ? 1 : 1 - ssr / sst;
        return { a: a, b: b, r2: r2 };
    }

    function analyze() {
        if (state.data.length < 2) throw new Error(__i18nT("s14"));
        const pts = state.data.map(function (r) { return { x: r.logDilution, y: r.ct, dilution: r.dilution }; });
        const fit = linfit(pts);
        if (fit.b === 0) throw new Error(__i18nT("s16"));
        const eff = Math.pow(10, -1 / fit.b) - 1;
        const eq = "Ct = " + fmtCoef(fit.b) + "·log10(Dilution) + " + fmtCoef(fit.a);
        const summary = __i18nT("s22") + "：" + eq + "；" + __i18nT("s23") + "=" + fmtNum(fit.b, 6) +
            "；" + __i18nT("s24") + "=" + fmtNum(fit.a, 6) + "；" + __i18nT("s25") + "=" + fmtNum(fit.r2, 6) +
            "；" + __i18nT("s26") + "=" + fmtNum(eff * 100, 2) + "%";
        return {
            summary: summary,
            headers: [__i18nT("s17"), __i18nT("s18"), __i18nT("s19"), __i18nT("s20"), __i18nT("s21")],
            rows: pts.map(function (p) {
                const fitted = fit.a + fit.b * p.x;
                return [fmtDilution(p.dilution), fmtNum(p.x, 4), fmtNum(p.y, 4), fmtNum(fitted, 4), fmtNum(p.y - fitted, 4)];
            })
        };
    }

    function tableHtml(headers, rows) {
        let h = '<table class="res-table"><thead><tr>';
        headers.forEach(function (x) { h += "<th>" + esc(x) + "</th>"; });
        h += "</tr></thead><tbody>";
        rows.forEach(function (r) {
            h += "<tr>";
            r.forEach(function (c) { h += "<td>" + esc(c) + "</td>"; });
            h += "</tr>";
        });
        h += "</tbody></table>";
        return h;
    }

    function resultText() {
        if (!state.result) return "";
        const lines = [state.result.summary, "", state.result.headers.join("\t")];
        state.result.rows.forEach(function (r) { lines.push(r.join("\t")); });
        return lines.join("\n");
    }

    function csvText() {
        const c = function (v) {
            const s = String(v);
            return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
        };
        const lines = [state.result.headers.map(c).join(",")];
        state.result.rows.forEach(function (r) { lines.push(r.map(c).join(",")); });
        return "\ufeff" + lines.join("\r\n");
    }

    function clearResult() {
        state.result = null;
        byId("resWrap").style.display = "none";
        byId("emptyTip").style.display = "";
        byId("copyBtn").disabled = true;
        byId("downloadBtn").disabled = true;
        byId("summaryLine").textContent = "";
        byId("resultTableWrap").innerHTML = "";
    }

    function renderResult() {
        if (!state.result) return;
        byId("emptyTip").style.display = "none";
        byId("resWrap").style.display = "";
        byId("copyBtn").disabled = false;
        byId("downloadBtn").disabled = false;
        byId("summaryLine").textContent = state.result.summary;
        byId("resultTableWrap").innerHTML = tableHtml(state.result.headers, state.result.rows);
    }

    function runAnalysis(text, name, isExample) {
        const tip = byId("msgTip");
        clearResult();
        const parsed = parseCurve(text);
        if (parsed.error && !parsed.rows.length) {
            state.data = [];
            setTip(tip, parsed.error, "error");
            return;
        }
        if (!parsed.rows.length) {
            state.data = [];
            setTip(tip, __i18nT("s27"), "error");
            return;
        }
        state.data = parsed.rows;
        state.baseName = name ? baseNameOf(name) : "";
        try {
            state.result = analyze();
            renderResult();
            const prefix = isExample ? __i18nT("s4") + "；" : (name ? fill(__i18nT("s3"), { name: name }) + "；" : "");
            setTip(tip, prefix + fill(__i18nT("s7"), { n: state.data.length }) + "；" + __i18nT("s6"), "success");
        } catch (e) {
            state.data = [];
            clearResult();
            setTip(tip, fill(__i18nT("s13"), { msg: e.message }), "error");
        }
    }

    function handleFile(file) {
        if (!file) { setTip(byId("msgTip"), __i18nT("s1"), "error"); return; }
        setTip(byId("msgTip"), __i18nT("s2"), "");
        const reader = new FileReader();
        reader.onload = function () { runAnalysis(String(reader.result || ""), file.name, false); };
        reader.onerror = function () {
            setTip(byId("msgTip"), fill(__i18nT("s12"), { msg: (reader.error && reader.error.message) || "read error" }), "error");
        };
        reader.readAsText(file, "utf-8");
    }

    function downloadFile() {
        if (!state.result) return;
        const blob = new Blob([csvText()], { type: "text/csv;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        const base = state.baseName || "qpcr_standard_curve";
        a.download = base + "_standard_curve.csv";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        toast(__i18nT("s11"));
    }

    function copyResult() {
        const text = resultText();
        if (!text) { toast(__i18nT("s8")); return; }
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(function () {
                toast(__i18nT("s9"));
            }).catch(function () {
                toast(__i18nT("s10"));
            });
        } else {
            toast(__i18nT("s10"));
        }
    }

    function init() {
        const fileInput = byId("dataFile");
        const textArea = byId("dataText");
        const exampleBtn = byId("exampleBtn");
        if (!fileInput || !textArea || !exampleBtn) return;

        window.switchInputMode = function () {
            const mode = document.querySelector('input[name="inputMode"]:checked');
            const isText = !!mode && mode.value === "text";
            fileInput.disabled = isText;
            textArea.disabled = !isText;
            if (isText) fileInput.value = "";
            else textArea.value = "";
        };

        window.switchInputMode();

        fileInput.addEventListener("change", function () {
            const file = fileInput.files && fileInput.files[0];
            handleFile(file);
        });
        byId("loadBtn").addEventListener("click", function () {
            const mode = document.querySelector('input[name="inputMode"]:checked');
            if (mode && mode.value === "text") {
                const text = String(textArea.value || "");
                if (!text.trim()) { setTip(byId("msgTip"), __i18nT("s1"), "error"); return; }
                runAnalysis(text, "", false);
                return;
            }
            const file = fileInput.files && fileInput.files[0];
            if (!file) { setTip(byId("msgTip"), __i18nT("s1"), "error"); return; }
            handleFile(file);
        });
        exampleBtn.addEventListener("click", function () {
            const text = [
                "Dilution\tCt",
                "1000000\t15.2",
                "100000\t18.5",
                "10000\t21.8",
                "1000\t25.1",
                "100\t28.4"
            ].join("\n");
            const textMode = document.querySelector('input[name="inputMode"][value="text"]');
            if (textMode) { textMode.checked = true; window.switchInputMode(); }
            textArea.value = text;
            runAnalysis(text, "", true);
        });
        byId("copyBtn").addEventListener("click", copyResult);
        byId("downloadBtn").addEventListener("click", downloadFile);
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
})();
