(function () {
    "use strict";

    const __i18nT = (window.SITE_I18N && window.SITE_I18N.t)
        ? window.SITE_I18N.t.bind(null, "065")
        : function (k) { return k; };

    window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
    window.__SITE_I18N_DICT["065"] = {
        zh: {
            s1: "请先导入FASTA文件",
            s2: "未检测到有效的FASTA序列（序列标题需以>开头）",
            s3: "已读取文件：",
            s4: "正在加载ARAGORN引擎...",
            s5: "正在运行ARAGORN，请稍候...",
            s6: "ARAGORN运行完成",
            s7: "ARAGORN运行结束，但没有输出结果",
            s8: "运行失败：",
            s9: "自定义密码子修饰格式应为,aga=Trp,agg=Trp",
            s10: "遗传密码编号需为0–23之间的整数",
            s11: "已复制结果",
            s12: "已下载结果",
            s13: "复制失败，请手动选择文本复制",
            s14: "尚未运行ARAGORN，无法复制",
            s15: "示例已载入",
            s16: "ARAGORN引擎加载失败：",
            s17: "文件读取失败：",
            s18: "请先输入FASTA序列",
            s19: "ARAGORN引擎初始化失败：",
            s20: "自定义密码子格式错误，应为每行：密码子 氨基酸（例如UUU F）",
            s21: "密码子",
            s22: "氨基酸",
            s23: "0 - 复合后生动物线粒体密码子表（-gc0）",
            s24: "首位: U",
            s25: "首位: C",
            s26: "首位: A",
            s27: "首位: G",
            s28: "暂无密码子数据",
            s29: "自定义密码子最多支持16条",
            s30: "自定义密码子加载成功",
            s31: "自定义密码子已清空",
            s32: "已导入",
            s33: "条序列",
            s34: "评分阈值百分比需在1–100之间",
            s35: "内含子最小长度需为不小于0的整数",
            s36: "内含子最大长度需为不小于0的整数",
            s37: "内含子最大长度不能小于最小长度"
        },
        en: {
            s1: "Please import a FASTA file first",
            s2: "No valid FASTA sequences found (headers must start with >)",
            s3: "File loaded: ",
            s4: "Loading ARAGORN engine...",
            s5: "Running ARAGORN, please wait...",
            s6: "ARAGORN finished",
            s7: "ARAGORN finished but produced no output",
            s8: "Run failed: ",
            s9: "Use genetic code modifications in the form ,aga=Trp,agg=Trp",
            s10: "Genetic code number must be an integer between 0 and 23",
            s11: "Result copied",
            s12: "Result downloaded",
            s13: "Copy failed. Please select and copy the text manually.",
            s14: "No ARAGORN result to copy yet",
            s15: "Example loaded",
            s16: "Failed to load the ARAGORN engine: ",
            s17: "Failed to read file: ",
            s18: "Please enter a FASTA sequence first",
            s19: "Failed to initialize the ARAGORN engine: ",
            s20: "Invalid custom codon format. Use one pair per line: codon amino acid (e.g. UUU F)",
            s21: "Codon",
            s22: "Amino acid",
            s23: "0 - Composite metazoan mitochondrial codon table (-gc0)",
            s24: "First: U",
            s25: "First: C",
            s26: "First: A",
            s27: "First: G",
            s28: "No codon data available",
            s29: "Custom codons support at most 16 entries",
            s30: "Custom codons loaded",
            s31: "Custom codons cleared",
            s32: "Imported ",
            s33: " sequence(s)",
            s34: "Threshold percent must be between 1 and 100",
            s35: "Minimum intron length must be an integer of at least 0",
            s36: "Maximum intron length must be an integer of at least 0",
            s37: "Maximum intron length cannot be smaller than minimum intron length"
        }
    };

    const SAMPLE_FASTA = ">Alectoris_magna_excerpt_part1 [organism=Alectoris magna] 3400-3799\nCCTCAACCCCAGCTTCCTAAACCTCCCCCCAGAACTATTCCCCATCACACTTGCCACAAAGGCCTTACTCCTCTCGTCCACCTTCCTGTGAATCCGAGCTTCATACCCACGATTCCGCTACGACCAATTAATGCACCTCCTATGAAAAAACTTCTTACCTCTCACCCTAGCCCTATGCCTTTGACACACCAGCATACCTATTAGCTACGCTGGCCTCCCCCCAGCCTAAGGAAGCGTGCCTGAATAAAAGGACCACTATGATAAAGTGGACATAGAGGTAAAACAATCCTCTCGCCTCCTTAATCCTAGAAAAGTAGGAATCGAACCTACACAAAAGAGATCAAAACTCTTCATACTCCCTCTATATTATTTTCTAGTAGGGTCAGCTAATCAAGCTATT\n\n>Alectoris_magna_excerpt_part2 [organism=Alectoris magna] 3650-4100\nGACCACTATGATAAAGTGGACATAGAGGTAAAACAATCCTCTCGCCTCCTTAATCCTAGAAAAGTAGGAATCGAACCTACACAAAAGAGATCAAAACTCTTCATACTCCCTCTATATTATTTTCTAGTAGGGTCAGCTAATCAAGCTATTGGGCCCATACCCCGAAAATGATGGTTTAACCCCTTCCCCTACTAATGAACCCCCATGCAAAACTAATCTCAACCGTTAGCCTAATCATAGGCACCAGCATCACAATCTCTAGCAATCATTGAATCTTAGCCTGAACAGGCCTAGAAATCAACACCCTAGCTATCATCCCGCTCATCTCCAAATCACACCACCCCCGAGCAATTGAAGCTGCTATCAAATACTTCCTCACCCAATCAACTGCATCCGCCCTAATCCTATTCTCCAGCATAAACAATGCCTGAGCCACCGGCCAATGAGACAT";

    function toast(msg) {
        if (window.showToast) window.showToast(String(msg));
    }

    let aragornEnginePromise = null;
    const aragornScriptBase = (function () {
        const s = document.currentScript;
        if (s && s.src) return s.src.replace(/[^\/]*$/, "");
        return "../COMMON/script/";
    })();

    function loadAragornEngine() {
        if (window.ARAGORN_ENGINE) return Promise.resolve(window.ARAGORN_ENGINE);
        if (!aragornEnginePromise) {
            aragornEnginePromise = new Promise(function (resolve, reject) {
                const script = document.createElement("script");
                script.src = aragornScriptBase + "065_aragorn.js";
                script.async = true;
                script.onload = function () {
                    if (window.ARAGORN_ENGINE) resolve(window.ARAGORN_ENGINE);
                    else {
                        aragornEnginePromise = null;
                        reject(new Error(__i18nT("s16")));
                    }
                };
                script.onerror = function () {
                    aragornEnginePromise = null;
                    reject(new Error(__i18nT("s16")));
                };
                document.head.appendChild(script);
            });
        }
        return aragornEnginePromise;
    }

    function buildArgs() {
        const args = [];
        const get = function (id) { return document.getElementById(id); };

        const mtMode = get("optMtMode").value;
        if (mtMode) args.push(mtMode);

        const search = get("optSearch").value;
        if (search === "t") {
            args.push("-t");
        } else if (search === "m") {
            args.push("-m");
        } else {
            args.push("-t");
            args.push("-m");
        }

        if (get("optIntron").checked) {
            let intronFlag = "-i";
            if (get("optIo").checked) intronFlag += "o";
            if (get("optIf").checked) intronFlag += "f";
            if (get("optIr").checked) intronFlag += "r";
            const minText = get("optIntronMin").value.trim();
            const maxText = get("optIntronMax").value.trim();
            let minVal = null;
            let maxVal = null;
            if (minText !== "") {
                minVal = Number(minText);
                if (!Number.isInteger(minVal) || minVal < 0) throw new Error(__i18nT("s35"));
            }
            if (maxText !== "") {
                maxVal = Number(maxText);
                if (!Number.isInteger(maxVal) || maxVal < 0) throw new Error(__i18nT("s36"));
            }
            if (minVal !== null || maxVal !== null) {
                const useMin = minVal === null ? 0 : minVal;
                const useMax = maxVal === null ? 3000 : maxVal;
                if (useMax < useMin) throw new Error(__i18nT("s37"));
                if (minVal === null) intronFlag += useMax;
                else intronFlag += useMin + "," + useMax;
            }
            args.push(intronFlag);
        }

        if (get("optTv").checked) args.push("-tv");
        if (get("optC7").checked) args.push("-c7");
        if (get("optSs").checked) args.push("-ss");
        args.push(get("optTopo").value);
        args.push(get("optStrand").value);

        const psText = get("optPs").value.trim();
        if (psText !== "") {
            const ps = Number(psText);
            if (!Number.isFinite(ps) || ps < 1 || ps > 100) throw new Error(__i18nT("s34"));
            if (ps !== 100) args.push(ps === 95 ? "-ps" : "-ps" + (ps / 100));
        }

        if (get("optRp").checked) args.push("-rp");

        let gcBase = get("optGC").value;
        let mods = get("optGcMod").value.trim().replace(/\s+/g, "");
        if (mods) {
            if (mods.charAt(0) !== ",") mods = "," + mods;
            if (!/^(,[ACGTUacgtu]{3}=[A-Za-z]{3,4})+$/.test(mods)) {
                throw new Error(__i18nT("s9"));
            }
            if (!gcBase) gcBase = "-gc1";
            gcBase += mods;
        }
        if (gcBase) args.push(gcBase);

        args.push("-br");
        if (get("optSvg").checked) args.push("-svg");
        args.push("-e");
        if (get("optA7").checked) args.push("-a7");
        if (get("optAa").checked) args.push("-aa");
        if (get("optJ").checked) args.push("-j");
        if (get("optJr").checked) args.push("-jr");
        if (get("optJr4").checked) args.push("-jr4");
        if (get("optRn").checked) args.push("-rn");
        args.push("-v");
        if (get("optTmA").checked) args.push("-a");

        const fmt = get("optFormat").value;
        if (fmt) args.push(fmt);

        const fastaFmt = get("optFastaFmt").value;
        if (fastaFmt) args.push(fastaFmt);

        args.push("input.fasta");
        return { args: args, outputName: "" };
    }

    document.addEventListener("DOMContentLoaded", function () {
        const fileInput = document.getElementById("fastaFile");
        const textInput = document.getElementById("fastaText");
        const runBtn = document.getElementById("runBtn");
        const exampleBtn = document.getElementById("exampleBtn");
        const importBtn = document.getElementById("importBtn");
        const copyBtn = document.getElementById("copyBtn");
        const downloadBtn = document.getElementById("downloadBtn");
        const resultText = document.getElementById("resultText");

        let customCodonMap = {};

        function getCompositeCodonMap() {
            const map = getCodonTable(1);
            map.AUA = "I|M";
            map.AAA = "K|N";
            map.AGA = "R|TER|S|G";
            map.AGG = "R|TER|S|G";
            map.UGA = "TER|W";
            return map;
        }

        function renderCodonPreview() {
            const previewBox = document.getElementById("codonPreview");
            const sel = document.getElementById("optGC");
            if (!previewBox || !sel) return;
            const id = sel.value.replace("-gc", "");
            const codonMap = id === "0" ? getCompositeCodonMap() : getCodonTable(Number(id));
            Object.keys(customCodonMap).forEach(function (codon) {
                codonMap[codon] = customCodonMap[codon];
            });
            const codonList = Object.entries(codonMap);
            if (codonList.length === 0) {
                previewBox.innerHTML = '<div class="empty-tip">' + __i18nT("s28") + '</div>';
                return;
            }
            const groupU = [];
            const groupC = [];
            const groupA = [];
            const groupG = [];
            codonList.forEach(function (pair) {
                const item = { codon: pair[0], aa: pair[1] };
                const first = item.codon[0];
                if (first === "U") groupU.push(item);
                else if (first === "C") groupC.push(item);
                else if (first === "A") groupA.push(item);
                else if (first === "G") groupG.push(item);
            });
            function buildColHtml(list, title) {
                let html = '<div class="codon-col"><table class="preview-table"><tr><th colspan="2">' + title + '</th></tr><tr><th>' + __i18nT("s21") + '</th><th>' + __i18nT("s22") + '</th></tr>';
                list.forEach(function (item) {
                    html += '<tr><td>' + item.codon + '</td><td>' + item.aa + '</td></tr>';
                });
                html += '</table></div>';
                return html;
            }
            let totalHtml = '<div class="codon-preview-row">';
            totalHtml += buildColHtml(groupU, __i18nT("s24"));
            totalHtml += buildColHtml(groupC, __i18nT("s25"));
            totalHtml += buildColHtml(groupA, __i18nT("s26"));
            totalHtml += buildColHtml(groupG, __i18nT("s27"));
            totalHtml += '</div>';
            previewBox.innerHTML = totalHtml;
        }

        function initCodonSelect() {
            const sel = document.getElementById("optGC");
            if (!sel) return;
            sel.innerHTML = "";
            const defOpt = document.createElement("option");
            defOpt.value = "-gc0";
            defOpt.textContent = __i18nT("s23");
            sel.appendChild(defOpt);
            if (typeof TABLE_ID_NAME_MAP !== "undefined") {
                Object.keys(TABLE_ID_NAME_MAP).forEach(function (id) {
                    const opt = document.createElement("option");
                    opt.value = "-gc" + id;
                    opt.textContent = TABLE_ID_NAME_MAP[id];
                    sel.appendChild(opt);
                });
            }
            sel.value = "-gc1";
            sel.addEventListener("change", renderCodonPreview);
            renderCodonPreview();
        }

        window.switchInput = function () {
            const mode = document.querySelector('input[name="inputMode"]:checked').value;
            if (mode === "file") {
                fileInput.disabled = false;
                textInput.disabled = true;
                textInput.value = "";
            } else {
                fileInput.disabled = true;
                fileInput.value = "";
                textInput.disabled = false;
            }
        };

        function setResult(text) {
            if (text) {
                resultText.value = text;
                copyBtn.disabled = false;
                downloadBtn.disabled = false;
            } else {
                resultText.value = "";
                copyBtn.disabled = true;
                downloadBtn.disabled = true;
            }
        }

        fileInput.addEventListener("change", function (e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function (ev) {
                textInput.value = ev.target.result;
                toast(__i18nT("s3") + file.name);
            };
            reader.onerror = function () {
                toast(__i18nT("s17") + file.name);
            };
            reader.readAsText(file);
        });

        exampleBtn.addEventListener("click", function () {
            const radio = document.querySelector('input[name="inputMode"][value="text"]');
            if (radio) radio.checked = true;
            window.switchInput();
            textInput.value = SAMPLE_FASTA;
            toast(__i18nT("s15"));
        });

        if (importBtn) {
            importBtn.addEventListener("click", function () {
                const text = textInput.value.trim();
                if (!text) {
                    toast(__i18nT("s1"));
                    return;
                }
                if (!/^>/m.test(text)) {
                    toast(__i18nT("s2"));
                    return;
                }
                let count = 0;
                text.split(/\r?\n/).forEach(function (line) {
                    if (line.trim().charAt(0) === ">") count++;
                });
                toast(__i18nT("s32") + count + __i18nT("s33"));
            });
        }

        runBtn.addEventListener("click", async function () {
            const text = textInput.value.trim();
            if (!text) {
                toast(__i18nT("s1"));
                return;
            }
            if (!/^>/m.test(text)) {
                toast(__i18nT("s2"));
                return;
            }
            let built;
            try {
                built = buildArgs();
            } catch (err) {
                toast(err.message);
                return;
            }

            runBtn.disabled = true;
            copyBtn.disabled = true;
            downloadBtn.disabled = true;
            toast(__i18nT("s5"));
            await new Promise(function (resolve) { setTimeout(resolve, 30); });
            try {
                const engine = await loadAragornEngine();
                const inputText = text.charAt(text.length - 1) === "\n" ? text : text + "\n";
                const res = await engine.run(["aragorn"].concat(built.args), inputText, built.outputName, __i18nT("s19"));
                let out = built.outputName && res.output ? res.output : res.stdout;
                if (res.stderr) {
                    if (!out) out = res.stderr;
                    else if (out !== res.stderr) out += "\n\n[stderr]\n" + res.stderr;
                }
                if (!out.trim()) {
                    setResult("");
                    toast(__i18nT("s7"));
                } else {
                    setResult(out);
                    toast(__i18nT("s6"));
                }
            } catch (err) {
                const message = err && err.message ? err.message : String(err);
                const prefix = message.indexOf(__i18nT("s19")) === 0 ? "" : __i18nT("s8");
                toast(prefix + message);
            } finally {
                runBtn.disabled = false;
                if (resultText.value) {
                    copyBtn.disabled = false;
                    downloadBtn.disabled = false;
                }
            }
        });

        copyBtn.addEventListener("click", function () {
            const text = resultText.value;
            if (!text) {
                toast(__i18nT("s14"));
                return;
            }
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(text).then(function () {
                    toast(__i18nT("s11"));
                }).catch(function () {
                    fallbackCopy(text);
                });
            } else {
                fallbackCopy(text);
            }
        });

        function fallbackCopy(text) {
            const ta = document.createElement("textarea");
            ta.value = text;
            ta.style.position = "fixed";
            ta.style.left = "-9999px";
            document.body.appendChild(ta);
            ta.select();
            try {
                document.execCommand("copy");
                toast(__i18nT("s11"));
            } catch (e) {
                toast(__i18nT("s13"));
            }
            document.body.removeChild(ta);
        }

        downloadBtn.addEventListener("click", function () {
            const text = resultText.value;
            if (!text) return;
            const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "aragorn_result.txt";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
            toast(__i18nT("s12"));
        });

        const toggleCustomBtn = document.getElementById("toggleCustomBtn");
        const customInner = document.getElementById("customInner");
        if (toggleCustomBtn && customInner) {
            toggleCustomBtn.addEventListener("click", function () {
                customInner.classList.toggle("hide");
            });
        }

        const AA1_TO_ARAGORN = {
            A: "Ala", R: "Arg", N: "Asn", D: "Asp", C: "Cys",
            Q: "Gln", E: "Glu", G: "Gly", H: "His", I: "Ile",
            L: "Leu", K: "Lys", M: "Met", F: "Phe", P: "Pro",
            S: "Ser", T: "Thr", W: "Trp", Y: "Tyr", V: "Val"
        };

        function parseAaToken(token) {
            const u = token.toUpperCase();
            if (u === "TER" || u === "*" || u === "STOP") return { aa3: "Stop", display: "TER" };
            if (u.length === 1 && AA1_TO_ARAGORN[u]) return { aa3: AA1_TO_ARAGORN[u], display: u };
            for (const one in AA1_TO_ARAGORN) {
                if (AA1_TO_ARAGORN[one].toUpperCase() === u) return { aa3: AA1_TO_ARAGORN[one], display: one };
            }
            return null;
        }

        function loadCustomCodons() {
            const textarea = document.getElementById("customCodonText");
            const txt = textarea ? textarea.value.trim() : "";
            if (!txt) {
                toast(__i18nT("s20"));
                return;
            }
            const lines = txt.split(/\r?\n/).filter(function (line) { return line.trim(); });
            if (lines.length > 16) {
                toast(__i18nT("s29"));
                return;
            }
            const mods = [];
            const nextMap = {};
            for (let i = 0; i < lines.length; i++) {
                const parts = lines[i].trim().split(/\s+/);
                if (parts.length < 2) {
                    toast(__i18nT("s20"));
                    return;
                }
                const codon = parts[0].toUpperCase();
                if (!/^[ACGTU]{3}$/.test(codon)) {
                    toast(__i18nT("s20"));
                    return;
                }
                const aa = parseAaToken(parts[1]);
                if (!aa) {
                    toast(__i18nT("s20"));
                    return;
                }
                const codonRna = codon.replace(/T/g, "U");
                const codonDna = codon.replace(/U/g, "T");
                nextMap[codonRna] = aa.display;
                mods.push("," + codonDna + "=" + aa.aa3);
            }
            customCodonMap = nextMap;
            const hidden = document.getElementById("optGcMod");
            if (hidden) hidden.value = mods.join("");
            renderCodonPreview();
            toast(__i18nT("s30"));
        }

        function clearCustomCodons() {
            const textarea = document.getElementById("customCodonText");
            if (textarea) textarea.value = "";
            customCodonMap = {};
            const hidden = document.getElementById("optGcMod");
            if (hidden) hidden.value = "";
            renderCodonPreview();
            toast(__i18nT("s31"));
        }

        const loadCustomBtn = document.getElementById("loadCustomBtn");
        if (loadCustomBtn) loadCustomBtn.addEventListener("click", loadCustomCodons);
        const clearCustomBtn = document.getElementById("clearCustomBtn");
        if (clearCustomBtn) clearCustomBtn.addEventListener("click", clearCustomCodons);

        const ncbiBtn = document.getElementById("gotoNcbiCodon");
        if (ncbiBtn) {
            ncbiBtn.addEventListener("click", function () {
                window.open("https://www.ncbi.nlm.nih.gov/Taxonomy/Utils/wprintgc.cgi", "_blank");
            });
        }

        const mtModeSel = document.getElementById("optMtMode");
        if (mtModeSel) {
            mtModeSel.addEventListener("change", function () {
                const gcSel = document.getElementById("optGC");
                if (!gcSel) return;
                if (mtModeSel.value === "-mt" || mtModeSel.value === "-mtx" || mtModeSel.value === "-mtd") {
                    gcSel.value = "-gc0";
                } else if (mtModeSel.value === "-mtmam") {
                    gcSel.value = "-gc2";
                }
                renderCodonPreview();
            });
        }

        const intronChk = document.getElementById("optIntron");
        const intronExtraIds = ["optIntronMin", "optIntronMax", "optIo", "optIf", "optIr"];
        function syncIntronExtras() {
            const disabled = !(intronChk && intronChk.checked);
            intronExtraIds.forEach(function (id) {
                const el = document.getElementById(id);
                if (el) el.disabled = disabled;
            });
        }
        if (intronChk) {
            intronChk.addEventListener("change", syncIntronExtras);
            syncIntronExtras();
        }

        initCodonSelect();
        window.switchInput();
    });
})();