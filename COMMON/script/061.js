(function () {
    "use strict";

    const __i18nT = (window.SITE_I18N && window.SITE_I18N.t)
        ? window.SITE_I18N.t.bind(null, "061")
        : function (k) { return k; };
    const LANG = (window.SITE_I18N && window.SITE_I18N.lang) || "zh";
    const SEP_ITEM = LANG === "en" ? ", " : "，";
    const SEP_CLAUSE = LANG === "en" ? "; " : "；";
    const SEP_KV = LANG === "en" ? ": " : "：";

    window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
    window.__SITE_I18N_DICT["061"] = {
        zh: {
            s1: "请先上传数据文件或粘贴数据",
            s2: "正在读取文件……",
            s3: "已读入{name}",
            s4: "示例已载入，点击开始分析即可",
            s5: "请先导入数据",
            s6: "数据格式不正确：{line}",
            s7: "分析完成",
            s8: "共{n}条记录",
            s9: "暂无可复制内容",
            s10: "结果已复制",
            s11: "复制失败，请手动选择文本",
            s12: "已开始下载结果表格",
            s13: "读取失败：{msg}",
            s14: "分析失败：{msg}",
            s15: "未找到参考基因“{gene}”",
            s16: "请选择基因列、Ct值列和分组列",
            s17: "样本列、基因列、Ct值列和分组列不能重复选择",
            s18: "没有可用的数据行，请检查列选择与Ct值",
            s19: "缺少非参考基因的数据",
            s20: "样本",
            s21: "基因",
            s22: "分组",
            s23: "重复孔数(目标/内参)",
            s24: "ΔCt",
            s25: "ΔΔCt",
            s26: "倍数变化",
            s27: "对照组ΔCt均值",
            s28: "已跳过{n}条无法计算的数据",
            s29: "Ct值列未找到有效数值",
            s30: "不指定",
            s31: "第{n}列",
            s38: "— 请先导入数据 —",
            s39: "未找到对照组“{group}”"
        },
        en: {
            s1: "Please upload a data file or paste data first",
            s2: "Reading file...",
            s3: "Loaded {name}",
            s4: "Example loaded. Click Analyze in step 2",
            s5: "Please import data first",
            s6: "Invalid data format: {line}",
            s7: "Analysis complete",
            s8: "{n} records",
            s9: "Nothing to copy",
            s10: "Result copied",
            s11: "Copy failed. Please select the text manually",
            s12: "Result table download started",
            s13: "Read failed: {msg}",
            s14: "Analysis failed: {msg}",
            s15: "Reference gene \"{gene}\" was not found",
            s16: "Please select the gene, Ct and group columns",
            s17: "Sample, gene, Ct and group must be different columns",
            s18: "No usable data rows. Please check the column selection and Ct values",
            s19: "No data for genes other than the reference gene",
            s20: "Sample",
            s21: "Gene",
            s22: "Group",
            s23: "Replicates(target/reference)",
            s24: "ΔCt",
            s25: "ΔΔCt",
            s26: "Fold change",
            s27: "Control mean ΔCt",
            s28: "Skipped {n} rows that cannot be calculated",
            s29: "No valid numeric values found in the Ct column",
            s30: "None",
            s31: "Column {n}",
            s38: "— Please import data first —",
            s39: "Control group \"{group}\" was not found"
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
    function mean(arr) {
        return arr.reduce(function (p, c) { return p + c; }, 0) / arr.length;
    }
    function norm(s) {
        return String(s === null || s === undefined ? "" : s).trim().toLowerCase();
    }
    function isNum(v) {
        const t = String(v === null || v === undefined ? "" : v).trim();
        return t !== "" && Number.isFinite(Number(t));
    }

    const state = { headers: [], rows: [], result: null, baseName: "" };

    function detectSep(line) {
        if (line.indexOf("\t") >= 0) return "\t";
        if (line.indexOf(",") >= 0) return ",";
        if (line.indexOf(";") >= 0) return ";";
        return null;
    }

    function splitLine(line, sep) {
        if (sep === null) return line.trim().split(/\s+/);
        const out = [];
        let cur = "", quoted = false;
        for (let i = 0; i < line.length; i += 1) {
            const ch = line.charAt(i);
            if (ch === '"') {
                if (quoted && line.charAt(i + 1) === '"') { cur += '"'; i += 1; }
                else quoted = !quoted;
            } else if (ch === sep && !quoted) {
                out.push(cur);
                cur = "";
            } else {
                cur += ch;
            }
        }
        out.push(cur);
        return out.map(function (s) { return s.trim(); });
    }

    function parseTable(text) {
        const lines = String(text || "").split(/\r?\n/).filter(function (l) {
            const t = l.trim();
            return t && !/^#/.test(t);
        });
        if (!lines.length) return { headers: [], rows: [], error: "" };
        const sep = detectSep(lines[0]);
        const first = splitLine(lines[0], sep);
        let headers = null;
        let start = 0;
        if (first.length > 1 && first.every(function (c) { return !isNum(c); })) {
            headers = first;
            start = 1;
        }
        const rows = [];
        let error = "";
        for (let i = start; i < lines.length; i += 1) {
            const cells = splitLine(lines[i], sep);
            if (cells.length < 2) {
                if (!error) error = fill(__i18nT("s6"), { line: lines[i].trim() });
                continue;
            }
            rows.push(cells);
        }
        const all = headers ? [headers].concat(rows) : rows;
        const ncols = all.reduce(function (m, r) { return Math.max(m, r.length); }, 0);
        const labels = [];
        for (let i = 0; i < ncols; i += 1) {
            labels.push(headers && headers[i] ? headers[i] : fill(__i18nT("s31"), { n: i + 1 }));
        }
        return { headers: labels, rows: rows, error: error };
    }

    function makeOptions(sel, items, selected, allowEmpty) {
        let html = "";
        if (allowEmpty) html += '<option value="">' + esc(__i18nT("s30")) + "</option>";
        items.forEach(function (item) {
            html += '<option value="' + esc(item.value) + '">' + esc(item.label) + "</option>";
        });
        sel.innerHTML = html;
        sel.disabled = items.length === 0;
        if (selected !== undefined && selected !== null && selected !== "") sel.value = selected;
        if (!sel.value && sel.options.length) sel.selectedIndex = 0;
    }

    function columnItems() {
        return state.headers.map(function (h, i) {
            return { value: String(i), label: h };
        });
    }

    function columnType(idx) {
        let total = 0, numeric = 0;
        state.rows.forEach(function (r) {
            const v = r[idx];
            if (v === undefined || String(v).trim() === "") return;
            total += 1;
            if (isNum(v)) numeric += 1;
        });
        if (!total) return "empty";
        const ratio = numeric / total;
        if (ratio >= 0.8) return "numeric";
        if (ratio > 0) return "mixed";
        return "text";
    }

    function resetColumnSelects() {
        ["sampleCol", "geneCol", "ctCol", "groupCol", "referenceGene", "controlGroup"].forEach(function (id) {
            const sel = byId(id);
            if (!sel) return;
            sel.innerHTML = '<option value="">' + esc(__i18nT("s38")) + "</option>";
            sel.disabled = true;
        });
    }

    function populateColumnSelects() {
        const items = columnItems();
        const nums = [];
        const cats = [];
        state.headers.forEach(function (h, i) {
            const t = columnType(i);
            if (t === "numeric") nums.push(i);
            else if (t === "text") cats.push(i);
        });
        let ctIdx;
        nums.forEach(function (i) {
            if (ctIdx === undefined) ctIdx = i;
            if (/ct|cq|cp/i.test(state.headers[i])) ctIdx = i;
        });
        if (ctIdx === undefined) {
            state.headers.forEach(function (h, i) {
                if (columnType(i) === "mixed" && /ct|cq|cp/i.test(h)) ctIdx = i;
            });
        }
        let sampleIdx = "";
        let geneIdx = cats[0];
        let groupIdx = cats[1] !== undefined ? cats[1] : cats[0];
        if (cats.length >= 3) {
            sampleIdx = String(cats[0]);
            geneIdx = cats[1];
            groupIdx = cats[cats.length - 1];
        }
        makeOptions(byId("sampleCol"), items, sampleIdx, true);
        makeOptions(byId("geneCol"), items, geneIdx === undefined ? "" : String(geneIdx), false);
        makeOptions(byId("ctCol"), items, ctIdx === undefined ? "" : String(ctIdx), false);
        makeOptions(byId("groupCol"), items, groupIdx === undefined ? "" : String(groupIdx), false);
        fillValueSelects();
    }

    function uniqueColumnValues(idx) {
        if (idx === "" || idx === null || idx === undefined) return [];
        const i = Number(idx);
        const seen = new Map();
        state.rows.forEach(function (r) {
            const v = r[i];
            if (v === undefined) return;
            const t = String(v).trim();
            if (!t) return;
            const k = norm(t);
            if (!seen.has(k)) seen.set(k, t);
        });
        return Array.from(seen.values());
    }

    function pickDefault(values, pattern) {
        if (!values.length) return "";
        for (let i = 0; i < values.length; i += 1) {
            if (pattern.test(values[i])) return values[i];
        }
        return values[0];
    }

    function fillValueSelects() {
        const geneSel = byId("referenceGene");
        const groupSel = byId("controlGroup");
        const genes = uniqueColumnValues(byId("geneCol").value);
        const groups = uniqueColumnValues(byId("groupCol").value);
        const prevGene = geneSel.value;
        const prevGroup = groupSel.value;
        const genePick = prevGene && genes.indexOf(prevGene) >= 0
            ? prevGene : pickDefault(genes, /gapdh|actin|tubulin|18s|rna|reference|内参/i);
        const groupPick = prevGroup && groups.indexOf(prevGroup) >= 0
            ? prevGroup : pickDefault(groups, /control|ctrl|mock|对照|nc/i);
        makeOptions(geneSel, genes.map(function (g) { return { value: g, label: g }; }), genePick, false);
        makeOptions(groupSel, groups.map(function (g) { return { value: g, label: g }; }), groupPick, false);
    }

    function analyze() {
        const sampleIdx = byId("sampleCol").value;
        const geneIdx = byId("geneCol").value;
        const ctIdx = byId("ctCol").value;
        const groupIdx = byId("groupCol").value;
        if (geneIdx === "" || ctIdx === "" || groupIdx === "") throw new Error(__i18nT("s16"));
        const picked = [geneIdx, ctIdx, groupIdx];
        if (sampleIdx !== "") picked.push(sampleIdx);
        if (new Set(picked).size !== picked.length) throw new Error(__i18nT("s17"));

        const gI = Number(geneIdx), cI = Number(ctIdx), grI = Number(groupIdx);
        const ctValid = state.rows.filter(function (r) { return isNum(r[cI]); });
        if (!ctValid.length) throw new Error(__i18nT("s29"));
        const sI = sampleIdx === "" ? -1 : Number(sampleIdx);
        const rows = [];
        let invalid = 0;
        state.rows.forEach(function (r) {
            const gene = String(r[gI] === undefined ? "" : r[gI]).trim();
            const group = String(r[grI] === undefined ? "" : r[grI]).trim();
            const sample = sI >= 0 ? String(r[sI] === undefined ? "" : r[sI]).trim() : "";
            const ct = isNum(r[cI]) ? Number(r[cI]) : NaN;
            if (!gene || !group || !Number.isFinite(ct) || (sI >= 0 && !sample)) { invalid += 1; return; }
            rows.push({ gene: gene, group: group, sample: sample, ct: ct });
        });
        if (!rows.length) throw new Error(__i18nT("s18"));

        const refName = byId("referenceGene").value;
        const ctlName = byId("controlGroup").value;
        const refKey = norm(refName);
        const ctlKey = norm(ctlName);
        if (!rows.some(function (r) { return norm(r.gene) === refKey; })) {
            throw new Error(fill(__i18nT("s15"), { gene: refName }));
        }
        if (!rows.some(function (r) { return norm(r.group) === ctlKey; })) {
            throw new Error(fill(__i18nT("s39"), { group: ctlName }));
        }

        const map = new Map();
        const targets = [];
        const combos = [];
        const comboSeen = new Set();
        rows.forEach(function (r) {
            const gk = norm(r.group), sk = norm(r.sample), tk = norm(r.gene);
            const key = gk + "\u0000" + sk + "\u0000" + tk;
            const item = map.get(key) || { gene: r.gene, group: r.group, sample: r.sample, values: [] };
            item.values.push(r.ct);
            map.set(key, item);
            if (tk !== refKey && !targets.some(function (t) { return norm(t) === tk; })) targets.push(r.gene);
            const ck = gk + "\u0000" + sk;
            if (!comboSeen.has(ck)) {
                comboSeen.add(ck);
                combos.push({ group: r.group, sample: r.sample, key: ck });
            }
        });
        if (!targets.length) throw new Error(__i18nT("s19"));

        const ctlMeans = {};
        const rowsOut = [];
        let lost = 0;
        targets.forEach(function (target) {
            const tk = norm(target);
            const calc = [];
            combos.forEach(function (c) {
                const tItem = map.get(c.key + "\u0000" + tk);
                const rItem = map.get(c.key + "\u0000" + refKey);
                if (!tItem) return;
                if (!rItem) { lost += 1; return; }
                calc.push({
                    sample: c.sample,
                    gene: target,
                    group: c.group,
                    targetRep: tItem.values.length,
                    refRep: rItem.values.length,
                    deltaCt: mean(tItem.values) - mean(rItem.values)
                });
            });
            const ctlRows = calc.filter(function (r) { return norm(r.group) === ctlKey; });
            if (!ctlRows.length) { lost += calc.length; return; }
            const ctlMean = mean(ctlRows.map(function (r) { return r.deltaCt; }));
            ctlMeans[tk] = ctlMean;
            calc.forEach(function (r) {
                r.ddCt = r.deltaCt - ctlMean;
                r.fold = Math.pow(2, -r.ddCt);
                rowsOut.push(r);
            });
        });
        if (!rowsOut.length) throw new Error(__i18nT("s18"));

        const skipped = invalid + lost;
        const ctlParts = targets.map(function (t) {
            const v = ctlMeans[norm(t)];
            return v === undefined ? "" : t + "=" + fmtNum(v, 4);
        }).filter(function (x) { return x; });
        let summary = fill(__i18nT("s8"), { n: rowsOut.length }) + SEP_CLAUSE + __i18nT("s27") + SEP_KV + ctlParts.join(SEP_ITEM);
        if (skipped > 0) summary += SEP_CLAUSE + fill(__i18nT("s28"), { n: skipped });

        const headers = [];
        if (sI >= 0) headers.push(__i18nT("s20"));
        headers.push(__i18nT("s21"), __i18nT("s22"), __i18nT("s23"),
            __i18nT("s24"), __i18nT("s25"), __i18nT("s26"));

        return {
            summary: summary,
            headers: headers,
            rows: rowsOut.map(function (r) {
                const line = [];
                if (sI >= 0) line.push(r.sample);
                line.push(r.gene, r.group, r.targetRep + " / " + r.refRep,
                    fmtNum(r.deltaCt, 4), fmtNum(r.ddCt, 4), fmtNum(r.fold, 4));
                return line;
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

    function runAnalysis(silent) {
        const tip = byId("parseTip");
        setTip(tip, "", "");
        if (!state.rows.length) {
            if (!silent) setTip(tip, __i18nT("s5"), "error");
            return;
        }
        try {
            state.result = analyze();
            renderResult();
            if (!silent) setTip(tip, __i18nT("s7"), "success");
        } catch (e) {
            clearResult();
            setTip(tip, fill(__i18nT("s14"), { msg: e.message }), "error");
        }
    }

    function applyLoaded(text, name) {
        const parsed = parseTable(text);
        clearResult();
        if (!parsed.rows.length || parsed.headers.length < 2) {
            state.headers = [];
            state.rows = [];
            resetColumnSelects();
            const firstLine = String(text || "").split(/\r?\n/).filter(function (l) {
                return l.trim();
            })[0] || "";
            setTip(byId("msgTip"), fill(__i18nT("s6"), { line: firstLine }), "error");
            return;
        }
        state.headers = parsed.headers;
        state.rows = parsed.rows;
        state.baseName = name ? baseNameOf(name) : "";
        populateColumnSelects();
        if (parsed.error) {
            setTip(byId("msgTip"), parsed.error, "error");
        } else {
            const prefix = name ? fill(__i18nT("s3"), { name: name }) + "；" : "";
            setTip(byId("msgTip"), prefix + fill(__i18nT("s8"), { n: state.rows.length }), "success");
        }
        runAnalysis(true);
    }

    function handleFile(file) {
        if (!file) { setTip(byId("msgTip"), __i18nT("s1"), "error"); return; }
        setTip(byId("msgTip"), __i18nT("s2"), "");
        const reader = new FileReader();
        reader.onload = function () { applyLoaded(String(reader.result || ""), file.name); };
        reader.onerror = function () {
            setTip(byId("msgTip"), fill(__i18nT("s13"), { msg: (reader.error && reader.error.message) || "read error" }), "error");
        };
        reader.readAsText(file, "utf-8");
    }

    function downloadFile() {
        if (!state.result) return;
        const blob = new Blob([csvText()], { type: "text/csv;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        const base = state.baseName || "qpcr_ddct";
        a.download = base + "_ddct_result.csv";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        toast(__i18nT("s12"));
    }

    function copyResult() {
        const text = resultText();
        if (!text) { toast(__i18nT("s9")); return; }
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(function () {
                toast(__i18nT("s10"));
            }).catch(function () {
                toast(__i18nT("s11"));
            });
        } else {
            toast(__i18nT("s11"));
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
        resetColumnSelects();

        fileInput.addEventListener("change", function () {
            const file = fileInput.files && fileInput.files[0];
            handleFile(file);
        });
        byId("loadBtn").addEventListener("click", function () {
            const mode = document.querySelector('input[name="inputMode"]:checked');
            if (mode && mode.value === "text") {
                const text = String(textArea.value || "");
                if (!text.trim()) { setTip(byId("msgTip"), __i18nT("s1"), "error"); return; }
                applyLoaded(text, "");
                return;
            }
            const file = fileInput.files && fileInput.files[0];
            if (!file) { setTip(byId("msgTip"), __i18nT("s1"), "error"); return; }
            handleFile(file);
        });
        exampleBtn.addEventListener("click", function () {
            const text = [
                "Sample\tGene\tCt\tGroup",
                "Ctrl_1\tGAPDH\t20.2\tcontrol",
                "Ctrl_1\tGAPDH\t20.3\tcontrol",
                "Ctrl_1\tGeneX\t26.1\tcontrol",
                "Ctrl_1\tGeneX\t26.0\tcontrol",
                "Ctrl_1\tGeneY\t30.2\tcontrol",
                "Ctrl_1\tGeneY\t30.1\tcontrol",
                "Ctrl_2\tGAPDH\t20.5\tcontrol",
                "Ctrl_2\tGAPDH\t20.4\tcontrol",
                "Ctrl_2\tGeneX\t26.3\tcontrol",
                "Ctrl_2\tGeneX\t26.4\tcontrol",
                "Ctrl_2\tGeneY\t30.4\tcontrol",
                "Ctrl_2\tGeneY\t30.5\tcontrol",
                "T24_1\tGAPDH\t20.3\ttreated_24h",
                "T24_1\tGAPDH\t20.4\ttreated_24h",
                "T24_1\tGeneX\t24.7\ttreated_24h",
                "T24_1\tGeneX\t24.6\ttreated_24h",
                "T24_1\tGeneY\t28.4\ttreated_24h",
                "T24_1\tGeneY\t28.3\ttreated_24h",
                "T24_2\tGAPDH\t20.6\ttreated_24h",
                "T24_2\tGAPDH\t20.5\ttreated_24h",
                "T24_2\tGeneX\t24.9\ttreated_24h",
                "T24_2\tGeneX\t24.8\ttreated_24h",
                "T24_2\tGeneY\t28.6\ttreated_24h",
                "T24_2\tGeneY\t28.5\ttreated_24h",
                "T48_1\tGAPDH\t20.4\ttreated_48h",
                "T48_1\tGAPDH\t20.5\ttreated_48h",
                "T48_1\tGeneX\t23.1\ttreated_48h",
                "T48_1\tGeneX\t23.2\ttreated_48h",
                "T48_1\tGeneY\t29.3\ttreated_48h",
                "T48_1\tGeneY\t29.2\ttreated_48h",
                "T48_2\tGAPDH\t20.2\ttreated_48h",
                "T48_2\tGAPDH\t20.3\ttreated_48h",
                "T48_2\tGeneX\t23.3\ttreated_48h",
                "T48_2\tGeneX\t23.4\ttreated_48h",
                "T48_2\tGeneY\t29.1\ttreated_48h",
                "T48_2\tGeneY\t29.0\ttreated_48h"
            ].join("\n");
            const textMode = document.querySelector('input[name="inputMode"][value="text"]');
            if (textMode) { textMode.checked = true; window.switchInputMode(); }
            textArea.value = text;
            applyLoaded(text, "");
            setTip(byId("msgTip"), __i18nT("s4"), "success");
        });

        byId("geneCol").addEventListener("change", function () { fillValueSelects(); runAnalysis(true); });
        byId("groupCol").addEventListener("change", function () { fillValueSelects(); runAnalysis(true); });
        byId("sampleCol").addEventListener("change", function () { runAnalysis(true); });
        byId("ctCol").addEventListener("change", function () { runAnalysis(true); });
        byId("referenceGene").addEventListener("change", function () { runAnalysis(true); });
        byId("controlGroup").addEventListener("change", function () { runAnalysis(true); });
        byId("fitBtn").addEventListener("click", function () { runAnalysis(false); });
        byId("copyBtn").addEventListener("click", copyResult);
        byId("downloadBtn").addEventListener("click", downloadFile);
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
})();
