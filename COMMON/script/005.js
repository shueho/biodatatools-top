/* 005 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["005"] = { zh: {"s1":"<span class=\"error\">暂无密码子数据</span>","s2":"</th></tr>\n                    <tr><th>密码子</th><th>氨基酸</th></tr>","s3":"首位: U","s4":"首位: C","s5":"首位: A","s6":"首位: G","s7":"<span class=\"success\">已切换：","s8":"<span class=\"error\">请输入内容</span>","s9":"<span class=\"error\">格式错误</span>","s10":"<span class=\"success\">加载成功</span>","s11":"<span class=\"success\">当前：自定义密码子表</span>","s12":"<span class=\"success\">已读取：","s13":"✅ 文件 ","s14":" 加载成功","s15":"<span class=\"error\">❌ 无有效CDS序列</span>","s16":"<span class=\"error\">❌ 未解析到有效基因序列</span>","s17":"\n                <div class=\"result-item\">\n                    <div class=\"gene-title\">基因名称：","s18":"</div>\n                    <p>RNA总长度：","s19":" bp</p>\n                    <p><strong>蛋白序列：</strong></p>\n                    <div class=\"align-seq\">","s20":"✅ 翻译完成","s21":"❌ 暂无可复制的蛋白序列","s22":"✅ 已复制全部蛋白序列","s23":"✅ 已复制全部蛋白序列","s24":"❌ 复制失败，请手动复制","s25":"✅ FASTA已导出","s26":"基因名称","s27":"RNA长度(bp)","s28":"终止密码子处理方式","s29":"蛋白序列","s30":"translate_log.csv","s31":"✅ 表格已导出","s32":"<span class=\"error\">❌ 请先上传FASTA文件或粘贴FASTA内容</span>","s33":"<span class=\"success\">✅ 已导入 ","s34":" 条序列，请点击第二步的“开始翻译”</span>","s35":"<span class=\"error\">❌ 未解析到有效序列</span>"}, en: {"s1":"<span class=\"error\">No codon data available</span>","s2":"</th></tr>\n                    <tr><th>Codon</th><th>Amino acid</th></tr>","s3":"First: U","s4":"First: C","s5":"First: A","s6":"First: G","s7":"<span class=\"success\">Switched to: ","s8":"<span class=\"error\">Please enter content</span>","s9":"<span class=\"error\">Format error</span>","s10":"<span class=\"success\">Loaded successfully</span>","s11":"<span class=\"success\">Current: Custom codon table</span>","s12":"<span class=\"success\">Loaded: ","s13":"✅ File ","s14":" loaded successfully","s15":"<span class=\"error\">❌ No valid CDS sequences</span>","s16":"<span class=\"error\">❌ No valid gene sequences parsed</span>","s17":"\n                <div class=\"result-item\">\n                    <div class=\"gene-title\">Gene name: ","s18":"</div>\n                    <p>RNA length: ","s19":" bp</p>\n                    <p><strong>Protein sequence:</strong></p>\n                    <div class=\"align-seq\">","s20":"✅ Translation complete","s21":"❌ No protein sequences to copy","s22":"✅ All protein sequences copied","s23":"✅ All protein sequences copied","s24":"❌ Copy failed, please copy manually","s25":"✅ FASTA exported","s26":"Gene name","s27":"RNA length (bp)","s28":"Stop codon handling","s29":"Protein sequence","s30":"translation_details.csv","s31":"✅ Table exported","s32":"<span class=\"error\">❌ Please upload a FASTA file or paste FASTA content first</span>","s33":"<span class=\"success\">✅ ","s34":" sequence(s) imported. Click \"Start Translation\" in Step 2</span>","s35":"<span class=\"error\">❌ No valid sequences parsed</span>"} };
/* 005.CDS_translate.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "005");
const degenerateMap = {
            'A': ['A'], 'U': ['U'], 'C': ['C'], 'G': ['G'],
            'R': ['A', 'G'], 'Y': ['C', 'U'], 'K': ['G', 'U'], 'M': ['A', 'C'],
            'S': ['G', 'C'], 'W': ['A', 'U'], 'H': ['A', 'C', 'U'],
            'B': ['C', 'G', 'U'], 'V': ['A', 'C', 'G'], 'D': ['A', 'G', 'U'],
            'N': ['A', 'C', 'G', 'U']
        };

        function expandCodon(codon) {
            if (!codon || codon.length !== 3) return [];
            const basesList = [
                degenerateMap[codon[0]],
                degenerateMap[codon[1]],
                degenerateMap[codon[2]]
            ];
            if (basesList.some(b => !b)) return [];
            const results = [];
            for (const b1 of basesList[0]) {
                for (const b2 of basesList[1]) {
                    for (const b3 of basesList[2]) {
                        results.push(b1 + b2 + b3);
                    }
                }
            }
            return [...new Set(results)];
        }

        function translateCodon(codon, codonTable) {
            const expanded = expandCodon(codon);
            if (expanded.length === 0) return 'X';
            const translations = new Set();
            for (const exact of expanded) {
                let aa = codonTable[exact];
                if (aa === undefined) aa = 'X';
                translations.add(aa);
            }
            if (translations.size === 1) {
                const val = [...translations][0];
                return val === 'TER' ? '*' : val;
            } else {
                return 'X';
            }
        }

        function translateCDS(rnaSeq, stopMode, codonTable) {
            let protein = "";
            const len = rnaSeq.length;
            const totalCodonNum = Math.floor(len / 3);
            for (let i = 0; i < totalCodonNum; i++) {
                const start = i * 3;
                const codon = rnaSeq.substring(start, start + 3);
                const aa = translateCodon(codon, codonTable);
                if (aa === '*') {
                    protein += '*';
                    if (stopMode === "stop") break;
                } else {
                    protein += aa;
                }
            }
            return { protSeq: protein, isStopped: false };
        }

        function renderCodonPreview(codonMap) {
            const previewBox = document.getElementById("codonPreview");
            const codonList = Object.entries(codonMap);
            if (codonList.length === 0) {
                previewBox.innerHTML = __i18nT('s1');
                return;
            }
            const groupU = [], groupC = [], groupA = [], groupG = [];
            codonList.forEach(([codon, aa]) => {
                const first = codon[0];
                const item = {codon, aa};
                if (first === 'U') groupU.push(item);
                else if (first === 'C') groupC.push(item);
                else if (first === 'A') groupA.push(item);
                else if (first === 'G') groupG.push(item);
            });
            function buildColHtml(list, title) {
                let html = `<div class="codon-col"><table class="preview-table">
                    <tr><th colspan="2">${title}${__i18nT('s2')}`;
                list.forEach(item => {
                    html += `<td>${item.codon}</td><td>${item.aa}</td></tr>`;
                });
                html += `</table></div>`;
                return html;
            }
            let totalHtml = `<div class="codon-preview-row">`;
            totalHtml += buildColHtml(groupU, __i18nT('s3'));
            totalHtml += buildColHtml(groupC, __i18nT('s4'));
            totalHtml += buildColHtml(groupA, __i18nT('s5'));
            totalHtml += buildColHtml(groupG, __i18nT('s6'));
            totalHtml += `</div>`;
            previewBox.innerHTML = totalHtml;
        }

        let rawFasta = "";
        let geneList = [];
        let geneSeqMap = new Map();
        let currentCodonTable = {};
        let translateResult = [];

        const codonTableSel = document.getElementById("codonTableSel");
        const gotoNcbiCodon = document.getElementById("gotoNcbiCodon");
        const toggleCustomBtn = document.getElementById("toggleCustomBtn");
        const customInner = document.getElementById("customInner");
        const customCodonText = document.getElementById("customCodonText");
        const loadCustomBtn = document.getElementById("loadCustomBtn");
        const clearCustomBtn = document.getElementById("clearCustomBtn");
        const customTip = document.getElementById("customTip");
        const tableViewTip = document.getElementById("tableViewTip");

        const fastaFile = document.getElementById("fastaFile");
        const fastaText = document.getElementById("fastaText");
        const msgTip = document.getElementById("msgTip");
        const stopCodonMode = document.getElementById("stopCodonMode");

        const resultBox = document.getElementById("resultBox");
        const copyProteinBtn = document.getElementById("copyProteinBtn");
        const exportFastaBtn = document.getElementById("exportFastaBtn");
        const exportCsvBtn = document.getElementById("exportCsvBtn");
        const toolbarTip = document.getElementById("toolbarTip");

        gotoNcbiCodon.onclick = () => window.open("https://www.ncbi.nlm.nih.gov/Taxonomy/Utils/wprintgc.cgi", "_blank");

        function switchInput() {
            const mode = document.querySelector('input[name="inputMode"]:checked').value;
            resetAll();
            if (mode === "file") {
                fastaFile.disabled = false;
                fastaText.disabled = true;
            } else {
                fastaFile.disabled = true;
                fastaText.disabled = false;
            }
        }

        function initCodonSelect() {
            codonTableSel.innerHTML = "";
            for (const id in TABLE_ID_NAME_MAP) {
                const opt = document.createElement("option");
                opt.value = id;
                opt.textContent = TABLE_ID_NAME_MAP[id];
                codonTableSel.appendChild(opt);
            }
            const initId = Number(codonTableSel.value);
            currentCodonTable = getCodonTable(initId);
            renderCodonPreview(currentCodonTable);
        }

        codonTableSel.addEventListener("change", function() {
            const id = Number(this.value);
            currentCodonTable = getCodonTable(id);
            tableViewTip.innerHTML = `${__i18nT('s7')}${getTableName(id)}</span>`;
            renderCodonPreview(currentCodonTable);
        });

        toggleCustomBtn.onclick = () => customInner.classList.toggle("hide");

        loadCustomBtn.onclick = function() {
            const txt = customCodonText.value.trim();
            if (!txt) {
                customTip.innerHTML = __i18nT('s8');
                return;
            }
            const lines = txt.split(/\r?\n/).filter(line => line.trim());
            const temp = {};
            let ok = true;
            for (const line of lines) {
                const p = line.trim().split(/\s+/);
                if (p.length < 2) { ok = false; break; }
                temp[p[0].toUpperCase()] = p[1];
            }
            if (!ok) {
                customTip.innerHTML = __i18nT('s9');
                return;
            }
            currentCodonTable = temp;
            customTip.innerHTML = __i18nT('s10');
            tableViewTip.innerHTML = __i18nT('s11');
            renderCodonPreview(currentCodonTable);
        };

        clearCustomBtn.onclick = function() {
            customCodonText.value = "";
            customTip.innerHTML = "";
        };

        fastaFile.addEventListener("change", function(e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(ev) {
                rawFasta = ev.target.result;
                msgTip.innerHTML = `${__i18nT('s12')}${file.name}</span>`;
                window.showToast(`${__i18nT('s13')}${file.name}${__i18nT('s14')}`);
                parseFasta(rawFasta);
            };
            reader.readAsText(file);
        });

        function parseFasta(str) {
            geneList = [];
            geneSeqMap.clear();
            const lines = str.split(/\r?\n/).filter(line => line.trim());
            let name = "", seq = "";
            for (const line of lines) {
                if (line.startsWith(">")) {
                    if (name && seq) {
                        let cleanSeq = seq.toUpperCase().replace(/T/g, 'U');
                        cleanSeq = cleanSeq.replace(/[^AUCGRYKMSWHBVDNX]/g, '');
                        geneList.push(name);
                        geneSeqMap.set(name, cleanSeq);
                    }
                    name = line.replace(/^>\s*/, "").trim();
                    //name = line.replace(/^>\s*/, "").trim().split(/\s+/)[0];

                    seq = "";
                } else {
                    seq += line;
                }
            }
            if (name && seq) {
                let cleanSeq = seq.toUpperCase().replace(/T/g, 'U');
                cleanSeq = cleanSeq.replace(/[^AUCGRYKMSWHBVDNX]/g, '');
                geneList.push(name);
                geneSeqMap.set(name, cleanSeq);
            }
            resetResult();
        }

        function resetResult() {
            resultBox.innerHTML = "";
            translateResult = [];
            copyProteinBtn.disabled = true;
            exportFastaBtn.disabled = true;
            exportCsvBtn.disabled = true;
            toolbarTip.innerHTML = "";
        }

        function resetAll() {
            rawFasta = "";
            fastaFile.value = "";
            fastaText.value = "";
            msgTip.innerHTML = "";
            tableViewTip.innerHTML = "";
            customTip.innerHTML = "";
            resetResult();
        }

        function runTranslate() {
            if (document.querySelector('input[name="inputMode"][value="text"]:checked')) {
                rawFasta = fastaText.value;
            }
            if (!rawFasta) {
                resultBox.innerHTML = __i18nT('s15');
                return;
            }
            parseFasta(rawFasta);
            if (geneList.length === 0) {
                resultBox.innerHTML = __i18nT('s16');
                return;
            }

            const stopMode = stopCodonMode.value;
            let outHtml = "";
            translateResult = [];

            for (const gene of geneList) {
                const rnaSeq = geneSeqMap.get(gene);
                const transRes = translateCDS(rnaSeq, stopMode, currentCodonTable);
                const rawProt = transRes.protSeq;

                translateResult.push({
                    geneName: gene,
                    rnaLength: rnaSeq.length,
                    stopMode: stopMode,
                    protein: rawProt
                });

                outHtml += `${__i18nT('s17')}${gene}${__i18nT('s18')}${rnaSeq.length}${__i18nT('s19')}${rawProt}</div>
                </div>`;
            }

            resultBox.innerHTML = outHtml;
            copyProteinBtn.disabled = false;
            exportFastaBtn.disabled = false;
            exportCsvBtn.disabled = false;
            window.showToast(__i18nT('s20'));
        }

        function copyAllProtein() {
            if (translateResult.length === 0) {
                window.showToast(__i18nT('s21'));
                return;
            }
            let fastaStr = "";
            translateResult.forEach(item => {
                fastaStr += `>${item.geneName}\n${item.protein}\n`;
            });
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(fastaStr).then(() => {
                    window.showToast(__i18nT('s22'));
                }).catch(() => {
                    fallbackCopy(fastaStr);
                });
            } else {
                fallbackCopy(fastaStr);
            }
        }

        function fallbackCopy(text) {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            try {
                document.execCommand('copy');
                window.showToast(__i18nT('s23'));
            } catch (e) {
                window.showToast(__i18nT('s24'));
            }
            document.body.removeChild(textarea);
        }

        function exportToFasta() {
            if (translateResult.length === 0) return;
            let fasta = "";
            translateResult.forEach(item => {
                fasta += `>${item.geneName}\n${item.protein}\n`;
            });
            const blob = new Blob([fasta], { type: "text/plain;charset=utf-8" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "protein.fasta";
            document.body.appendChild(a);
            a.click();
            URL.revokeObjectURL(url);
            window.showToast(__i18nT('s25'));
        }

        function exportToCSV() {
            if (translateResult.length === 0) return;
            const rows = [[__i18nT('s26'),__i18nT('s27'),__i18nT('s28'),__i18nT('s29')]];
            translateResult.forEach(item => {
                rows.push([item.geneName, item.rnaLength, item.stopMode, item.protein]);
            });
            const csv = "\ufeff" + bdtToCSV(rows);
            const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = __i18nT('s30');
            document.body.appendChild(a);
            a.click();
            URL.revokeObjectURL(url);
            document.body.removeChild(a);
            window.showToast(__i18nT('s31'));
        }

        copyProteinBtn.addEventListener("click", copyAllProtein);
        exportFastaBtn.addEventListener("click", exportToFasta);
        exportCsvBtn.addEventListener("click", exportToCSV);

        const EXAMPLE_FASTA = `>gene1 COX1
ATGGCGTGTCCAACAGAATGCACTGTGGTTCGTCAATCAGGGGGCTATGCCATGAACGCGTTTTAT
AAGTTCCTTCAACCCACGAATCTATTCCTTCTGCGCCGCAGAAAAACGCCGCACGGTCCGCAGGAA
TGTATTTCGCGAGTCGGTTTGGTAATCACCATTTCCGACTCTAGGTGGATGGACAGCCGGAAGTAA
>gene2 COX2
ATGGCGTGTCCAACAGAATGCACTGTGGTTCGTCAATCAGGGGGCTATGCCATGAACGCGTTTTAT
AAGTTCCTTCAACCCACGAATCTATTCCTTCTGCGCCGCAGAAAAACGCCGCACGGTCCGCAGGAA
TGTATTTCGCGAGTCTAA`;

        document.getElementById("importBtn").addEventListener("click", function(){
            if(document.querySelector('input[name="inputMode"][value="text"]:checked')){
                rawFasta = fastaText.value;
            }
            if(!rawFasta || !rawFasta.trim()){
                msgTip.innerHTML = __i18nT('s32');
                return;
            }
            parseFasta(rawFasta);
            msgTip.innerHTML = geneList.length
                ? `${__i18nT('s33')}${geneList.length}${__i18nT('s34')}`
                : __i18nT('s35');
        });

        document.getElementById("exampleBtn").addEventListener("click", function(){
            document.querySelector('input[name="inputMode"][value="text"]').checked = true;
            switchInput();
            fastaText.value = EXAMPLE_FASTA;
            rawFasta = EXAMPLE_FASTA;
            document.getElementById("importBtn").click();
        });

        window.onload = initCodonSelect;
