/* 002 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["002"] = { zh: {"s1":"<span class=\"error\">暂无密码子数据</span>","s2":"</th></tr>\n                    <tr><th>密码子</th><th>氨基酸</th></tr>","s3":"首位: U","s4":"首位: C","s5":"首位: A","s6":"首位: G","s7":"<span class=\"success\">已切换：","s8":"<span class=\"error\">请输入内容</span>","s9":"<span class=\"error\">格式错误：","s10":" 行不是「三碱基密码子 + 氨基酸」，例如「","s11":"」</span>","s12":"<span class=\"error\">密码子重复：","s13":"、","s14":"<span class=\"success\">加载成功：","s15":" 个密码子</span>","s16":"<span class=\"success\">当前：自定义密码子表</span>","s17":"<span class=\"success\">已读取：","s18":"✅ 文件 ","s19":" 加载成功","s20":"序列标识重名：","s21":"、","s22":"有 ","s23":" 条序列标题为空（“>”后没有名称）","s24":"有 ","s25":" 条序列没有碱基内容：","s26":"、","s27":"；","s28":"。请修改 FASTA 后重试（第一个空格前的内容作为基因名称）","s29":"合并所有基因","s30":"基因：","s31":"<table>\n                <tr>\n                    <th>密码子</th>\n                    <th>氨基酸(单字母)</th>\n                    <th>氨基酸(三字母)</th>\n                    <th>使用频数</th>\n                    <th>RSCU值</th>\n                </tr>","s32":"没有可统计的完整密码子（长度不足 3 nt，或全部由简并/未知碱基组成），下表频数与 RSCU 全为 0，不代表真实使用偏好</div>","s33":"所有序列","s34":"该序列","s35":"空格","s36":"、","s37":"<div class=\"tip-text warn\">⚠ 已剔除 ","s38":" 个非核酸字符（","s39":"），读框按清洗后的序列计算</div>","s40":" 等","s41":"<div class=\"tip-text warn\">⚠ 含简并/未知/稀有碱基（非ATGCU）的密码子 ","s42":" 个已整码跳过，其他字符跳过，读框未受影响</div>","s43":"部分序列长度不是 3 的倍数，各序列末尾共 ","s44":" 个碱基未参与计算","s45":"序列长度 ","s46":" 不是 3 的倍数，末尾 ","s47":" 个碱基未参与计算","s48":"<span class=\"error\">❌ 请先上传FASTA文件或粘贴FASTA内容</span>","s49":"<span class=\"error\">❌ 未解析到有效基因</span>","s50":"<span class=\"success\">✅ 已导入 ","s51":" 条序列</span>","s52":"✅ 计算完成","s53":"基因名称","s54":"密码子","s55":"氨基酸(单字母)","s56":"氨基酸(三字母)","s57":"使用频数","s58":"RSCU值","s59":"✅ 导出成功","s60":"❌ 暂无可复制的结果","s61":"基因名称","s62":"密码子","s63":"氨基酸(单字母)","s64":"氨基酸(三字母)","s65":"使用频数","s66":"RSCU值","s67":"✅ 结果已复制到剪贴板","s68":"❌ 复制失败，请手动复制"}, en: {"s1":"<span class=\"error\">No codon data available</span>","s2":"</th></tr>\n                    <tr><th>Codon</th><th>Amino acid</th></tr>","s3":"First: U","s4":"First: C","s5":"First: A","s6":"First: G","s7":"<span class=\"success\">Switched to: ","s8":"<span class=\"error\">Please enter content</span>","s9":"<span class=\"error\">Format error: ","s10":" line(s) are not \"3-base codon + amino acid\", e.g. \"","s11":"\"</span>","s12":"<span class=\"error\">Duplicate codons: ","s13":", ","s14":"<span class=\"success\">Loaded successfully: ","s15":" codons</span>","s16":"<span class=\"success\">Current: Custom codon table</span>","s17":"<span class=\"success\">Loaded: ","s18":"✅ File ","s19":" loaded successfully","s20":"Duplicate sequence identifiers: ","s21":", ","s22":"","s23":" sequence header(s) have no name (nothing after \">\")","s24":"","s25":" sequence(s) contain no bases: ","s26":", ","s27":"; ","s28":". Please fix the FASTA and try again (the text before the first space is used as the gene name)","s29":"All genes merged","s30":"Gene: ","s31":"<table>\n                <tr>\n                    <th>Codon</th>\n                    <th>Amino acid (1-letter)</th>\n                    <th>Amino acid (3-letter)</th>\n                    <th>Frequency</th>\n                    <th>RSCU value</th>\n                </tr>","s32":" (shorter than 3 nt, or made up entirely of degenerate/unknown bases); every count and RSCU below is 0 and does not reflect real usage bias</div>","s33":"None of the sequences contains a complete codon","s34":"This sequence contains no complete codon","s35":"space","s36":", ","s37":"<div class=\"tip-text warn\">⚠ ","s38":" non-nucleotide character(s) were removed (","s39":"); the reading frame is computed on the cleaned sequence</div>","s40":", ...","s41":"<div class=\"tip-text warn\">⚠ ","s42":" codon(s) containing degenerate/unknown/rare bases (non-ATGCU) were skipped as whole codons; other characters were skipped; the reading frame is unaffected</div>","s43":"Some sequences are not a multiple of 3 in length; ","s44":" trailing base(s) across sequences were excluded","s45":"Sequence length ","s46":" is not a multiple of 3; the last ","s47":" base(s) were excluded","s48":"<span class=\"error\">❌ Please upload a FASTA file or paste FASTA content first</span>","s49":"<span class=\"error\">❌ No valid genes parsed</span>","s50":"<span class=\"success\">✅ ","s51":" sequence(s) loaded</span>","s52":"✅ Calculation complete","s53":"Gene","s54":"Codon","s55":"Amino acid (1-letter)","s56":"Amino acid (3-letter)","s57":"Frequency","s58":"RSCU value","s59":"✅ Export successful","s60":"❌ No results to copy","s61":"Gene","s62":"Codon","s63":"Amino acid (1-letter)","s64":"Amino acid (3-letter)","s65":"Frequency","s66":"RSCU value","s67":"✅ Results copied to clipboard","s68":"❌ Copy failed, please copy manually"} };
/* 002.RSCU.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "002");
function renderCodonPreview(codonMap){
            const previewBox = document.getElementById("codonPreview");
            const codonList = Object.entries(codonMap);
            if(codonList.length === 0){
                previewBox.innerHTML = __i18nT('s1');
                return;
            }

            const groupU = [], groupC = [], groupA = [], groupG = [];
            codonList.forEach(([codon, aa]) => {
                const first = codon[0];
                const item = {codon, aa};
                switch(first){
                    case "U": groupU.push(item); break;
                    case "C": groupC.push(item); break;
                    case "A": groupA.push(item); break;
                    case "G": groupG.push(item); break;
                }
            });

            function buildColHtml(list, title){
                let html = `<div class="codon-col"><table class="preview-table">
                    <tr><th colspan="2">${title}${__i18nT('s2')}`;
                list.forEach(item => {
                    html += `<tr><td>${item.codon}</td><td>${item.aa}</td></tr>`;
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
        let parseError = "";
        let geneList = [];
        let geneSeqMap = new Map();
        // 每条序列的清洗记录：剔除了多少非核酸字符、剔掉的是哪些（用于结果区提示）
        let geneCleanStat = new Map();
        let currentCodonTable = {};
        let exportData = [];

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

        const calcMode = document.getElementById("calcMode");
        const resultBox = document.getElementById("resultBox");
        const exportCsvBtn = document.getElementById("exportCsvBtn");
        const copyResultBtn = document.getElementById("copyResultBtn");
        gotoNcbiCodon.onclick = function(){
            window.open("https://www.ncbi.nlm.nih.gov/Taxonomy/Utils/wprintgc.cgi", "_blank");
        };

        function switchInput(){
            const mode = document.querySelector('input[name="inputMode"]:checked').value;
            resetAll();
            if(mode === "file"){
                fastaFile.disabled = false;
                fastaText.disabled = true;
            }else{
                fastaFile.disabled = true;
                fastaText.disabled = false;
            }
        }

        function initCodonSelect(){
            codonTableSel.innerHTML = "";
            for(const id in TABLE_ID_NAME_MAP){
                const opt = document.createElement("option");
                opt.value = id;
                opt.textContent = TABLE_ID_NAME_MAP[id];
                codonTableSel.appendChild(opt);
            }
            const initId = Number(codonTableSel.value);
            currentCodonTable = getCodonTable(initId);
            renderCodonPreview(currentCodonTable);
        }

        codonTableSel.addEventListener("change",function(){
            const id = Number(this.value);
            currentCodonTable = getCodonTable(id);
            tableViewTip.innerHTML = `${__i18nT('s7')}${getTableName(id)}</span>`;
            renderCodonPreview(currentCodonTable);
        });

        toggleCustomBtn.onclick = function(){
            customInner.classList.toggle("hide");
        };

        loadCustomBtn.onclick = function(){
            const txt = customCodonText.value.trim();
            if(!txt){
                customTip.innerHTML = __i18nT('s8');
                return;
            }
            const lines = txt.split(/\r?\n/).filter(line => line.trim());
            const temp = {};
            const badLines = [];
            const dupCodons = [];
            for(const line of lines){
                const p = line.trim().split(/\s+/);
                const codon = (p[0] || "").toUpperCase().replace(/T/g,"U");
                const aa = (p[1] || "").trim();
                if(p.length < 2 || !/^[ACGU]{3}$/.test(codon) || !aa){
                    badLines.push(line.trim());
                    continue;
                }
                if(temp.hasOwnProperty(codon) && !dupCodons.includes(codon)) dupCodons.push(codon);
                temp[codon] = aa;
            }
            if(badLines.length){
                customTip.innerHTML = `${__i18nT('s9')}${badLines.length}${__i18nT('s10')}${badLines[0]}${__i18nT('s11')}`;
                return;
            }
            if(dupCodons.length){
                customTip.innerHTML = `${__i18nT('s12')}${dupCodons.join(__i18nT('s13'))}</span>`;
                return;
            }
            currentCodonTable = temp;
            customTip.innerHTML = `${__i18nT('s14')}${Object.keys(temp).length}${__i18nT('s15')}`;
            tableViewTip.innerHTML = __i18nT('s16');
            renderCodonPreview(currentCodonTable);
        };

        clearCustomBtn.onclick = function(){
            customCodonText.value = "";
            customTip.innerHTML = "";
        };

        fastaFile.addEventListener("change",function(e){
            const file = e.target.files[0];
            if(!file) return;
            const reader = new FileReader();
            reader.onload = function(ev){
                rawFasta = ev.target.result;
                msgTip.innerHTML = `${__i18nT('s17')}${file.name}</span>`;
                window.showToast(`${__i18nT('s18')}${file.name}${__i18nT('s19')}`);
                parseFasta(rawFasta);
                if(parseError){
                    msgTip.innerHTML = `<span class="error">❌ ${parseError}</span>`;
                    resultBox.innerHTML = `<span class="error">❌ ${parseError}</span>`;
                }
            };
            reader.readAsText(file);
        });

        // 序列标准化：统一大小写与 T/U；数字、间隙、标点、空白等非核酸字符按原逻辑跳过，简并/未知碱基（含 X）保留用于整码判定
        function normalizeSeq(raw){
            return raw.toUpperCase()
                      .replace(/T/g, "U")
                      .replace(/[^ACGURYSWKMBDHVNX]/g, "");
        }

        function parseFasta(str){
            geneList = [];
            geneSeqMap.clear();
            geneCleanStat.clear();
            parseError = "";
            const lines = str.split(/\r?\n/).filter(line=>line.trim());
            let name = "", seq = "", seenHeader = false;
            const dupNames = [];
            const emptySeqNames = [];
            let emptyNameCount = 0;
            const addGene = (n, s) => {
                if(geneSeqMap.has(n)){
                    if(!dupNames.includes(n)) dupNames.push(n);
                    return;
                }
                const cleaned = normalizeSeq(s);
                geneList.push(n);
                geneSeqMap.set(n, cleaned);
                // 剔除明细：统一大写后去掉 IUPAC 核酸字符，剩下的就是被丢弃的字符（去重）
                const droppedChars = [...new Set(s.toUpperCase().replace(/[ACGURYSWKMBDHVNXT]/g, "").split(""))];
                geneCleanStat.set(n, {removed: s.length - cleaned.length, chars: droppedChars});
            };
            // 每条记录的收尾处理：空标题、空序列都要报出来，不能静默丢弃
            const flush = () => {
                if(!seenHeader) return;
                if(!name){ emptyNameCount++; return; }
                if(!seq){ emptySeqNames.push(name); return; }
                addGene(name, seq);
            };
            for(const line of lines){
                if(line.startsWith(">")){
                    flush();
                    name = line.replace(/^>\s*/,"").trim().split(/\s+/)[0];
                    seq = "";
                    seenHeader = true;
                }else{
                    seq += line;
                }
            }
            flush();
            const problems = [];
            if(dupNames.length) problems.push(`${__i18nT('s20')}${dupNames.join(__i18nT('s21'))}`);
            if(emptyNameCount) problems.push(`${__i18nT('s22')}${emptyNameCount}${__i18nT('s23')}`);
            if(emptySeqNames.length) problems.push(`${__i18nT('s24')}${emptySeqNames.length}${__i18nT('s25')}${emptySeqNames.join(__i18nT('s26'))}`);
            if(problems.length){
                parseError = problems.join(__i18nT('s27')) + __i18nT('s28');
                geneList = [];
                geneSeqMap.clear();
                geneCleanStat.clear();
            }
            resetResult();
        }

        function getCodonCount(rnaSeq){
            const count = {};
            const allCodonList = Object.keys(currentCodonTable);
            allCodonList.forEach(c => count[c] = 0);

            let skipped = 0;
            const fullLen = Math.floor(rnaSeq.length / 3) * 3;
            for(let i=0; i<fullLen; i+=3){
                const codon = rnaSeq.substr(i,3);
                if(!/^[ACGU]{3}$/.test(codon)){ skipped++; continue; }  // 含简并/未知/稀有碱基：整码跳过，读框不移动
                if(count.hasOwnProperty(codon)){
                    count[codon]++;
                }
            }
            return {count, skipped, tail: rnaSeq.length - fullLen, len: rnaSeq.length};
        }

        function calcRSCU(targetGene){
            let totalCount = {};
            const allCodon = Object.keys(currentCodonTable);
            allCodon.forEach(c=>totalCount[c] = 0);

            let skippedTotal = 0, tailTotal = 0, lenTotal = 0;
            let removedTotal = 0;
            const removedCharSet = new Set();
            const collectClean = (g) => {
                const st = geneCleanStat.get(g);
                if(!st) return;
                removedTotal += st.removed;
                st.chars.forEach(c => removedCharSet.add(c));
            };
            if(targetGene === "Total"){
                for(const g of geneList){
                    const r = getCodonCount(geneSeqMap.get(g));
                    skippedTotal += r.skipped;
                    tailTotal += r.tail;
                    lenTotal += r.len;
                    collectClean(g);
                    allCodon.forEach(c=> totalCount[c] += r.count[c]||0);
                }
            }else{
                const r = getCodonCount(geneSeqMap.get(targetGene));
                skippedTotal = r.skipped;
                tailTotal = r.tail;
                lenTotal = r.len;
                collectClean(targetGene);
                allCodon.forEach(c=> totalCount[c] = r.count[c]||0);
            }
            const usedTotal = allCodon.reduce((s,c)=> s + (totalCount[c]||0), 0);

            const aaGroup = {};
            for(const c of allCodon){
                const aa = currentCodonTable[c];
                if(!aaGroup[aa]) aaGroup[aa] = [];
                aaGroup[aa].push(c);
            }

            let html = `<div class="result-item">`;
            html += `<div class="gene-title">${targetGene === "Total" ? __i18nT('s29') : __i18nT('s30') + targetGene}</div>`;
            html += `${__i18nT('s31')}`;

            const data = [];
            for(const c of allCodon){
                const aaOne = currentCodonTable[c];
                const aaThree = AA_ONE_TO_THREE[aaOne] || "";
                const group = aaGroup[aaOne] || [];
                const sum = group.reduce((s,item)=> s + (totalCount[item]||0), 0);
                const num = group.length;
                let rscu = 0;
                if(sum > 0 && num > 0){
                    rscu = totalCount[c] / (sum / num);
                }
                const freq = totalCount[c] || 0;

                html += `<tr>
                    <td>${c}</td>
                    <td>${aaOne}</td>
                    <td>${aaThree}</td>
                    <td>${freq}</td>
                    <td>${rscu.toFixed(4)}</td>
                </tr>`;

                data.push({
                    gene: targetGene === "Total" ? "Total" : targetGene,
                    codon: c,
                    aaOne: aaOne,
                    aaThree: aaThree,
                    frequency: freq,
                    rscu: rscu.toFixed(4)
                });
            }
            html += `</table>`;
            // 一个完整密码子都没有时，下表全 0 只是"看起来有结果"，必须说清楚
            if(usedTotal === 0){
                html += `<div class="tip-text warn">⚠ ${targetGene === "Total" ? __i18nT('s33') : __i18nT('s34')}${__i18nT('s32')}`;
            }
            if(removedTotal > 0){
                const shownChars = [...removedCharSet].slice(0, 8).map(c => c === " " ? __i18nT('s35') : c).join(__i18nT('s36'));
                html += `${__i18nT('s37')}${removedTotal}${__i18nT('s38')}${shownChars}${removedCharSet.size > 8 ? __i18nT('s40') : ""}${__i18nT('s39')}`;
            }
            if(skippedTotal > 0){
                html += `${__i18nT('s41')}${skippedTotal}${__i18nT('s42')}`;
            }
            if(tailTotal > 0){
                const tailMsg = (targetGene === "Total")
                    ? `${__i18nT('s43')}${tailTotal}${__i18nT('s44')}`
                    : `${__i18nT('s45')}${lenTotal}${__i18nT('s46')}${tailTotal}${__i18nT('s47')}`;
                html += `<div class="tip-text warn">⚠ ${tailMsg}</div>`;
            }
            html += `</div>`;
            return {html, data};
        }

        function resetResult(){
            resultBox.innerHTML = "";
            exportData = [];
            exportCsvBtn.disabled = true;
            copyResultBtn.disabled = true;
        }

        function resetAll(){
            rawFasta = "";
            fastaFile.value = "";
            fastaText.value = "";
            msgTip.innerHTML = "";
            tableViewTip.innerHTML = "";
            customTip.innerHTML = "";
            resetResult();
        }

        // 第一步：导入序列（解析结果与错误直接在该步骤回显）
        function loadSequences(){
            if(document.querySelector('input[name="inputMode"][value="text"]:checked')){
                rawFasta = fastaText.value;
            }
            if(!rawFasta || !rawFasta.trim()){
                geneList = [];
                geneSeqMap.clear();
                resetResult();
                msgTip.innerHTML = __i18nT('s48');
                return false;
            }
            parseFasta(rawFasta);
            if(parseError){
                msgTip.innerHTML = `<span class="error">❌ ${parseError}</span>`;
                return false;
            }
            if(geneList.length === 0){
                msgTip.innerHTML = __i18nT('s49');
                return false;
            }
            msgTip.innerHTML = `${__i18nT('s50')}${geneList.length}${__i18nT('s51')}`;
            return true;
        }

        const EXAMPLE_FASTA = `>gene1 COX1
ATGGCGTGTCCAACAGAATGCACTGTGGTTCGTCAATCAGGGGGCTATGCCATGAACGCGTTTTAT
AAGTTCCTTCAACCCACGAATCTATTCCTTCTGCGCCGCAGAAAAACGCCGCACGGTCCGCAGGAA
TGTATTTCGCGAGTCGGTTTGGTAATCACCATTTCCGACTCTAGGTGGATGGACAGCCGGAAGTAA
>gene2 COX2
ATGGCGTGTCCAACAGAATGCACTGTGGTTCGTCAATCAGGGGGCTATGCCATGAACGCGTTTTAT
AAGTTCCTTCAACCCACGAATCTATTCCTTCTGCGCCGCAGAAAAACGCCGCACGGTCCGCAGGAA
TGTATTTCGCGAGTCTAA`;

        document.getElementById("loadSeqBtn").addEventListener("click", loadSequences);
        document.getElementById("exampleBtn").addEventListener("click", function(){
            document.querySelector('input[name="inputMode"][value="text"]').checked = true;
            switchInput();
            fastaText.value = EXAMPLE_FASTA;
            loadSequences();
        });

        function runAnalysis(){
            if(!loadSequences()){
                resultBox.innerHTML = msgTip.innerHTML;
                return;
            }

            const mode = calcMode.value;
            let outHtml = "";
            exportData = [];

            if(mode === "total"){
                const res = calcRSCU("Total");
                outHtml = res.html;
                exportData = exportData.concat(res.data);
            }else{
                for(const g of geneList){
                    const res = calcRSCU(g);
                    outHtml += res.html;
                    exportData = exportData.concat(res.data);
                }
            }

            resultBox.innerHTML = outHtml;
            exportCsvBtn.disabled = false;
            copyResultBtn.disabled = false; 
            window.showToast(__i18nT('s52'));
        }

        function exportToCSV(){
            if(exportData.length === 0) return;
            const rows = [[__i18nT('s53'),__i18nT('s54'),__i18nT('s55'),__i18nT('s56'),__i18nT('s57'),__i18nT('s58')]];
            exportData.forEach(item => {
                rows.push([item.gene, item.codon, item.aaOne, item.aaThree, item.frequency, item.rscu]);
            });
            const csv = "\ufeff" + bdtToCSV(rows);
            const blob = new Blob([csv], {type:"text/csv;charset=utf-8"});
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "RSCU_results.csv";
            document.body.appendChild(a);
            a.click();
            URL.revokeObjectURL(url);
            window.showToast(__i18nT('s59'));
        }
function copyResultToClipboard() {
    if (exportData.length === 0) {
        window.showToast(__i18nT('s60'));
        return;
    }
    const rows = [[__i18nT('s61'),__i18nT('s62'),__i18nT('s63'),__i18nT('s64'),__i18nT('s65'),__i18nT('s66')]];
    exportData.forEach(item => {
        rows.push([item.gene, item.codon, item.aaOne, item.aaThree, item.frequency, item.rscu]);
    });
    const tsv = bdtToTSV(rows);
    navigator.clipboard.writeText(tsv).then(() => {
        window.showToast(__i18nT('s67'));
    }).catch(() => {
        window.showToast(__i18nT('s68'));
    });
}
document.getElementById('copyResultBtn').addEventListener('click', copyResultToClipboard);


        exportCsvBtn.addEventListener("click", exportToCSV);
        window.onload = initCodonSelect;
