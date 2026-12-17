(function () {
    "use strict";

    const __i18nT = (window.SITE_I18N && window.SITE_I18N.t)
        ? window.SITE_I18N.t.bind(null, "064")
        : function (k) { return k; };

    window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
    window.__SITE_I18N_DICT["064"] = {
        zh: {
            s1: "请先导入FASTA文件",
            s2: "未检测到有效的FASTA序列（序列标题需以>开头）",
            s3: "已读取文件：",
            s4: "正在加载ARWEN引擎...",
            s5: "正在运行ARWEN，请稍候...",
            s6: "ARWEN运行完成",
            s7: "ARWEN运行结束，但没有输出结果",
            s8: "运行失败：",
            s9: "自定义密码子修饰格式应为,aga=Trp,agg=Trp",
            s10: "遗传密码编号需为0–23之间的整数",
            s11: "评分阈值百分比需在1–100之间",
            s12: "输出文件名不能与输入文件同名",
            s13: "已复制结果",
            s14: "已下载结果",
            s15: "复制失败，请手动选择文本复制",
            s16: "尚未运行ARWEN，无法复制",
            s17: "示例已载入",
            s18: "ARWEN引擎加载失败：",
            s19: "文件读取失败：",
            s20: "请先输入FASTA序列",
            s21: "ARWEN引擎初始化失败：",
            s22: "已生成输出文件：",
            s23: "0 - 复合后生动物线粒体密码子表（ARWEN默认）",
            s24: "自定义密码子格式错误，应为每行：密码子 氨基酸（例如UUU F）",
            s25: "密码子",
            s26: "氨基酸",
            s27: "首位: U",
            s28: "首位: C",
            s29: "首位: A",
            s30: "首位: G",
            s31: "暂无密码子数据",
            s32: "自定义密码子最多支持16条",
            s33: "自定义密码子加载成功",
            s34: "自定义密码子已清空",
            s35: "已导入",
            s36: "条序列"
        },
        en: {
            s1: "Please import a FASTA file first",
            s2: "No valid FASTA sequences found (headers must start with >)",
            s3: "File loaded: ",
            s4: "Loading ARWEN engine...",
            s5: "Running ARWEN, please wait...",
            s6: "ARWEN finished",
            s7: "ARWEN finished but produced no output",
            s8: "Run failed: ",
            s9: "Use genetic code modifications in the form ,aga=Trp,agg=Trp",
            s10: "Genetic code number must be an integer between 0 and 23",
            s11: "Threshold percent must be between 1 and 100",
            s12: "Output filename cannot be the same as the input file",
            s13: "Result copied",
            s14: "Result downloaded",
            s15: "Copy failed. Please select and copy the text manually.",
            s16: "No ARWEN result to copy yet",
            s17: "Example loaded",
            s18: "Failed to load the ARWEN engine: ",
            s19: "Failed to read file: ",
            s20: "Please enter a FASTA sequence first",
            s21: "Failed to initialize the ARWEN engine: ",
            s22: "Output file generated: ",
            s23: "0 - Composite metazoan mitochondrial codon table (ARWEN default)",
            s24: "Invalid custom codon format. Use one pair per line: codon amino acid (e.g. UUU F)",
            s25: "Codon",
            s26: "Amino acid",
            s27: "First: U",
            s28: "First: C",
            s29: "First: A",
            s30: "First: G",
            s31: "No codon data available",
            s32: "Custom codons support at most 16 entries",
            s33: "Custom codons loaded",
            s34: "Custom codons cleared",
            s35: "Imported ",
            s36: " sequence(s)"
        }
    };

    const SAMPLE_FASTA = ">mtRNA-Val(tac)\ncaaggcgtagctataaaccaaagcactcagcttacacctgaaagatgccttcaaagataaggtcgccttga\n\n>Alectoris_magna_excerpt [organism=Alectoris magna] 3400-4100\nCCTCAACCCCAGCTTCCTAAACCTCCCCCCAGAACTATTCCCCATCACACTTGCCACAAAGGCCTTACTCCTCTCGTCCACCTTCCTGTGAATCCGAGCTTCATACCCACGATTCCGCTACGACCAATTAATGCACCTCCTATGAAAAAACTTCTTACCTCTCACCCTAGCCCTATGCCTTTGACACACCAGCATACCTATTAGCTACGCTGGCCTCCCCCCAGCCTAAGGAAGCGTGCCTGAATAAAAGGACCACTATGATAAAGTGGACATAGAGGTAAAACAATCCTCTCGCCTCCTTAATCCTAGAAAAGTAGGAATCGAACCTACACAAAAGAGATCAAAACTCTTCATACTCCCTCTATATTATTTTCTAGTAGGGTCAGCTAATCAAGCTATTGGGCCCATACCCCGAAAATGATGGTTTAACCCCTTCCCCTACTAATGAACCCCCATGCAAAACTAATCTCAACCGTTAGCCTAATCATAGGCACCAGCATCACAATCTCTAGCAATCATTGAATCTTAGCCTGAACAGGCCTAGAAATCAACACCCTAGCTATCATCCCGCTCATCTCCAAATCACACCACCCCCGAGCAATTGAAGCTGCTATCAAATACTTCCTCACCCAATCAACTGCATCCGCCCTAATCCTATTCTCCAGCATAAACAATGCCTGAGCCACCGGCCAATGAGACAT";

    function toast(msg) {
        if (window.showToast) window.showToast(String(msg));
    }

    let arwenEnginePromise = null;
    const arwenScriptBase = (function () {
        const s = document.currentScript;
        if (s && s.src) return s.src.replace(/[^\/]*$/, "");
        return "../COMMON/script/";
    })();

    function loadArwenEngine() {
        if (window.ARWEN_ENGINE) return Promise.resolve(window.ARWEN_ENGINE);
        if (!arwenEnginePromise) {
            arwenEnginePromise = new Promise(function (resolve, reject) {
                const script = document.createElement("script");
                script.src = arwenScriptBase + "064_arwen.js";
                script.async = true;
                script.onload = function () {
                    if (window.ARWEN_ENGINE) resolve(window.ARWEN_ENGINE);
                    else {
                        arwenEnginePromise = null;
                        reject(new Error(__i18nT("s18")));
                    }
                };
                script.onerror = function () {
                    arwenEnginePromise = null;
                    reject(new Error(__i18nT("s18")));
                };
                document.head.appendChild(script);
            });
        }
        return arwenEnginePromise;
    }

    function buildArgs() {
        const args = [];
        const get = function (id) { return document.getElementById(id); };

        if (get("optMtmam").checked) args.push("-mtmam");

        let gcBase = get("optGC").value;

        let mods = get("optGcMod").value.trim().replace(/\s+/g, "");
        if (mods) {
            if (mods.charAt(0) !== ",") mods = "," + mods;
            if (!/^(,[ACGTUacgtu]{3}=[A-Za-z]{3,4})+$/.test(mods)) {
                throw new Error(__i18nT("s9"));
            }
            if (!gcBase) gcBase = "-gc0";
            gcBase += mods;
        }
        if (gcBase) args.push(gcBase);

        if (get("optMtx").checked) args.push("-mtx");
        if (get("optTv").checked) args.push("-tv");
        if (get("optC7").checked) args.push("-c7");
        args.push(get("optTopo").value);
        args.push(get("optStrand").value);

        const psText = get("optPs").value.trim();
        if (psText !== "") {
            const ps = Number(psText);
            if (!Number.isFinite(ps) || ps < 1 || ps > 100) {
                throw new Error(__i18nT("s11"));
            }
            if (ps !== 100) args.push(ps === 95 ? "-ps" : "-ps" + (ps / 100));
        }

        if (get("optRp").checked) args.push("-rp");
        args.push("-br");
        if (get("optA7").checked) args.push("-a7");
        if (get("optAa").checked) args.push("-aa");
        if (get("optJ").checked) args.push("-j");
        if (get("optJr").checked) args.push("-jr");
        if (get("optJr4").checked) args.push("-jr4");
        if (get("optRn").checked) args.push("-rn");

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
        const emptyTip = document.getElementById("emptyTip");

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
                previewBox.innerHTML = '<div class="empty-tip">' + __i18nT("s31") + '</div>';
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
                let html = '<div class="codon-col"><table class="preview-table"><tr><th colspan="2">' + title + '</th></tr><tr><th>' + __i18nT("s25") + '</th><th>' + __i18nT("s26") + '</th></tr>';
                list.forEach(function (item) {
                    html += '<tr><td>' + item.codon + '</td><td>' + item.aa + '</td></tr>';
                });
                html += '</table></div>';
                return html;
            }
            let totalHtml = '<div class="codon-preview-row">';
            totalHtml += buildColHtml(groupU, __i18nT("s27"));
            totalHtml += buildColHtml(groupC, __i18nT("s28"));
            totalHtml += buildColHtml(groupA, __i18nT("s29"));
            totalHtml += buildColHtml(groupG, __i18nT("s30"));
            totalHtml += '</div>';
            previewBox.innerHTML = totalHtml;
        }

        function initCodonSelect() {
            const sel = document.getElementById("optGC");
            if (!sel) return;
            sel.innerHTML = "";
            if (typeof TABLE_ID_NAME_MAP !== "undefined") {
                const defOpt = document.createElement("option");
                defOpt.value = "-gc0";
                defOpt.textContent = __i18nT("s23");
                sel.appendChild(defOpt);
                Object.keys(TABLE_ID_NAME_MAP).forEach(function (id) {
                    const opt = document.createElement("option");
                    opt.value = "-gc" + id;
                    opt.textContent = TABLE_ID_NAME_MAP[id];
                    sel.appendChild(opt);
                });
            }
            sel.value = "-gc0";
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
                emptyTip.style.display = "none";
                copyBtn.disabled = false;
                downloadBtn.disabled = false;
            } else {
                resultText.value = "";
                emptyTip.style.display = "";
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
                toast(__i18nT("s19") + file.name);
            };
            reader.readAsText(file);
        });

        exampleBtn.addEventListener("click", function () {
            const radio = document.querySelector('input[name="inputMode"][value="text"]');
            if (radio) radio.checked = true;
            window.switchInput();
            textInput.value = SAMPLE_FASTA;
            toast(__i18nT("s17"));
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
                toast(__i18nT("s35") + count + __i18nT("s36"));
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
                const engine = await loadArwenEngine();
                const res = await engine.run(["arwen"].concat(built.args), text, built.outputName, __i18nT("s21"));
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
                    if (built.outputName && res.output) {
                        toast(__i18nT("s22") + built.outputName);
                    } else {
                        toast(__i18nT("s6"));
                    }
                }
            } catch (err) {
                const message = err && err.message ? err.message : String(err);
                const prefix = message.indexOf(__i18nT("s21")) === 0 ? "" : __i18nT("s8");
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
                toast(__i18nT("s16"));
                return;
            }
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(text).then(function () {
                    toast(__i18nT("s13"));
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
                toast(__i18nT("s13"));
            } catch (e) {
                toast(__i18nT("s15"));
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
            a.download = "arwen_result.txt";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
            toast(__i18nT("s14"));
        });

        const toggleCustomBtn = document.getElementById("toggleCustomBtn");
        const customInner = document.getElementById("customInner");
        if (toggleCustomBtn && customInner) {
            toggleCustomBtn.addEventListener("click", function () {
                customInner.classList.toggle("hide");
            });
        }

        const AA1_TO_ARWEN = {
            A: "Ala", R: "Arg", N: "Asn", D: "Asp", C: "Cys",
            Q: "Gln", E: "Glu", G: "Gly", H: "His", I: "Ile",
            L: "Leu", K: "Lys", M: "Met", F: "Phe", P: "Pro",
            S: "Ser", T: "Thr", W: "Trp", Y: "Tyr", V: "Val"
        };

        function parseAaToken(token) {
            const u = token.toUpperCase();
            if (u === "TER" || u === "*" || u === "STOP") return { aa3: "Stop", display: "TER" };
            if (u.length === 1 && AA1_TO_ARWEN[u]) return { aa3: AA1_TO_ARWEN[u], display: u };
            for (const one in AA1_TO_ARWEN) {
                if (AA1_TO_ARWEN[one].toUpperCase() === u) return { aa3: AA1_TO_ARWEN[one], display: one };
            }
            return null;
        }

        function loadCustomCodons() {
            const textarea = document.getElementById("customCodonText");
            const txt = textarea ? textarea.value.trim() : "";
            if (!txt) {
                toast(__i18nT("s24"));
                return;
            }
            const lines = txt.split(/\r?\n/).filter(function (line) { return line.trim(); });
            if (lines.length > 16) {
                toast(__i18nT("s32"));
                return;
            }
            const mods = [];
            const nextMap = {};
            for (let i = 0; i < lines.length; i++) {
                const parts = lines[i].trim().split(/\s+/);
                if (parts.length < 2) {
                    toast(__i18nT("s24"));
                    return;
                }
                const codon = parts[0].toUpperCase();
                if (!/^[ACGTU]{3}$/.test(codon)) {
                    toast(__i18nT("s24"));
                    return;
                }
                const aa = parseAaToken(parts[1]);
                if (!aa) {
                    toast(__i18nT("s24"));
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
            toast(__i18nT("s33"));
        }

        function clearCustomCodons() {
            const textarea = document.getElementById("customCodonText");
            if (textarea) textarea.value = "";
            customCodonMap = {};
            const hidden = document.getElementById("optGcMod");
            if (hidden) hidden.value = "";
            renderCodonPreview();
            toast(__i18nT("s34"));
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

        initCodonSelect();
        window.switchInput();
    });
})();

