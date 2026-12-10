/* 006 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["006"] = { zh: {"s1":"<span class=\"success\">✅ 已读取：","s2":"✅ 文件 ","s3":" 加载成功","s4":"<span class=\"error\">❌ 请先上传文件或粘贴FASTA内容</span>","s5":"<span class=\"error\">❌ 未解析到有效FASTA序列</span>","s6":"<span class=\"success\">✅ 成功加载 ","s7":" 条序列</span>","s8":"✅ 已加载 ","s9":" 条序列","s10":"<input type=\"checkbox\" disabled> 反向互补","s11":")\"> 反向互补","s12":"</strong>\n                        <span style=\"margin-left:10px;\">长度: ","s13":")\">上移</button>\n                        <button class=\"btn-sm\" onclick=\"moveDown(","s14":")\">下移</button>\n                        <button class=\"btn-del btn-sm\" onclick=\"delSeq(","s15":")\">删除</button>\n                    </div>\n                ","s16":"确定删除该序列？","s17":"<option value=\"1\">标准密码子表</option>","s18":"请先加载序列","s19":"拼接后序列为空，请检查序列或参数配置","s20":">Concatenated_sequence\n(空序列)","s21":"<tr><td colspan=\"6\">无有效序列</td></tr>","s22":"序列拼接完成 ✓","s23":"复制成功","s24":"复制成功","s25":"序号\t基因名称\t原始长度\t处理后长度\t起始位置\t结束位置\n","s26":"序号\t基因名称\t原始长度\t处理后长度\t起始位置\t结束位置\n","s27":"change","s28":"input[name=\"seqType\"]"}, en: {"s1":"<span class=\"success\">✅ Loaded: ","s2":"✅ File ","s3":" loaded successfully","s4":"<span class=\"error\">❌ Please upload a file or paste FASTA content first</span>","s5":"<span class=\"error\">❌ No valid FASTA sequences parsed</span>","s6":"<span class=\"success\">✅ Successfully loaded ","s7":" sequence(s)</span>","s8":"✅ Loaded ","s9":" sequence(s)","s10":"<input type=\"checkbox\" disabled> Reverse complement","s11":")\"> Reverse complement","s12":"</strong>\n                        <span style=\"margin-left:10px;\">Length: ","s13":")\">Move Up</button>\n                        <button class=\"btn-sm\" onclick=\"moveDown(","s14":")\">Move Down</button>\n                        <button class=\"btn-del btn-sm\" onclick=\"delSeq(","s15":")\">Delete</button>\n                    </div>\n                ","s16":"Delete this sequence?","s17":"<option value=\"1\">Standard codon table</option>","s18":"Please load sequences first","s19":"Concatenated sequence is empty — please check your sequences or parameters","s20":">Concatenated_sequence\n(empty sequence)","s21":"<tr><td colspan=\"6\">No valid sequences</td></tr>","s22":"Sequence concatenation complete ✓","s23":"Copied successfully","s24":"Copied successfully","s25":"#\tGene Name\tOriginal Length\tProcessed Length\tStart\tEnd\n","s26":"#\tGene Name\tOriginal Length\tProcessed Length\tStart\tEnd\n","s27":"click","s28":"input[name=\"stopMode\"]"} };
/* 006.Seq_concat.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "006");
let sequences = [];          // { name, seq, revComp }
        let positionData = [];
        let currentSeqType = "dna";  // "dna" or "protein"

        const complementMap = {
            'A':'T','T':'A','C':'G','G':'C',
            'a':'t','t':'a','c':'g','g':'c',
            'N':'N','n':'N','-':'-'
        };

        const fastaFile = document.getElementById('fastaFile');
        const fastaText = document.getElementById('fastaText');
        const msgTip = document.getElementById('msgTip');
        const loadBtn = document.getElementById('loadBtn');
        const seqListWrap = document.getElementById('seqListWrap');
        const seqList = document.getElementById('seqList');

        function switchInput() {
            const mode = document.querySelector('input[name="inputMode"]:checked').value;
            sequences = [];
            positionData = [];
            seqListWrap.classList.add('hide');
            disableAllResultBtn();
            document.getElementById('finalSeq').textContent = '';
            document.getElementById('posTableBody').innerHTML = '';
            if (mode === 'file') {
                fastaFile.disabled = false;
                fastaText.disabled = true;
                fastaText.value = '';
                msgTip.innerHTML = '';
            } else {
                fastaFile.disabled = true;
                fastaFile.value = '';
                fastaText.disabled = false;
            }
        }

        fastaFile.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(ev) {
                fastaText.value = ev.target.result;
                msgTip.innerHTML = `${__i18nT('s1')}${file.name}</span>`;
                window.showToast(`${__i18nT('s2')}${file.name}${__i18nT('s3')}`);
            };
            reader.readAsText(file);
        });

        function loadSeq() {
            const mode = document.querySelector('input[name="inputMode"]:checked').value;
            let text = '';
            if (mode === 'file') {
                text = fastaText.value;
            } else {
                text = fastaText.value;
            }
            if (!text.trim()) {
                msgTip.innerHTML = __i18nT('s4');
                return;
            }
            parseFasta(text);
            if (sequences.length === 0) {
                msgTip.innerHTML = __i18nT('s5');
                return;
            }
            renderSeqList();
            seqListWrap.classList.remove('hide');
            disableAllResultBtn();
            msgTip.innerHTML = `${__i18nT('s6')}${sequences.length}${__i18nT('s7')}`;
            window.showToast(`${__i18nT('s8')}${sequences.length}${__i18nT('s9')}`);
        }

        function parseFasta(fastaText) {
            const lines = fastaText.split(/\r?\n/);
            const res = [];
            let name = '';
            let seq = '';
            lines.forEach(line => {
                const t = line.trim();
                if (!t) return;
                if (t.startsWith('>')) {
                    if (name && seq) {
                        res.push({ name, seq, revComp: false });
                    }
                    const rawName = t.slice(1).trim();
                    name = rawName.split(/\s+/)[0];
                    seq = '';
                } else {
                    seq += t;
                }
            });
            if (name && seq) {
                res.push({ name, seq, revComp: false });
            }
            sequences = res;
        }

        function renderSeqList() {
            seqList.innerHTML = '';
            const isProteinMode = (currentSeqType === 'protein');
            sequences.forEach((item, idx) => {
                const div = document.createElement('div');
                div.className = 'sequence-item';
                const revCompCheckbox = isProteinMode 
                    ? `${__i18nT('s10')}` 
                    : `<input type="checkbox" ${item.revComp ? 'checked' : ''} onchange="setRevComp(${idx}${__i18nT('s11')}`;
                div.innerHTML = `
                    <div style="flex:1;">
                        <strong>${escapeHtml(item.name)}${__i18nT('s12')}${item.seq.length} bp</span>
                    </div>
                    <label>
                        ${revCompCheckbox}
                    </label>
                    <div>
                        <button class="btn-sm" onclick="moveUp(${idx}${__i18nT('s13')}${idx}${__i18nT('s14')}${idx}${__i18nT('s15')}`;
                seqList.appendChild(div);
            });
        }

        function escapeHtml(str) {
            return str.replace(/[&<>]/g, function(m) {
                if (m === '&') return '&amp;';
                if (m === '<') return '&lt;';
                if (m === '>') return '&gt;';
                return m;
            });
        }

        window.setRevComp = function(idx) {
            if (currentSeqType === 'protein') return;
            sequences[idx].revComp = !sequences[idx].revComp;
        };
        window.moveUp = function(idx) {
            if (idx <= 0) return;
            [sequences[idx], sequences[idx-1]] = [sequences[idx-1], sequences[idx]];
            renderSeqList();
        };
        window.moveDown = function(idx) {
            if (idx >= sequences.length - 1) return;
            [sequences[idx], sequences[idx+1]] = [sequences[idx+1], sequences[idx]];
            renderSeqList();
        };
        window.delSeq = function(idx) {
            if (!confirm(__i18nT('s16'))) return;
            sequences.splice(idx, 1);
            renderSeqList();
            if (sequences.length === 0) {
                seqListWrap.classList.add('hide');
                disableAllResultBtn();
            }
        };

        const compTime = document.getElementById('compTime');
        const baseFilter = document.getElementById('baseFilter');
        const stopAction = document.getElementById('stopAction');
        const stopCodonInput = document.getElementById('stopCodonInput');
        const codonTableSel = document.getElementById('codonTableSel');
        const concatBtn = document.getElementById('concatBtn');
        const copySeqBtn = document.getElementById('copySeqBtn');
        const exportSeqBtn = document.getElementById('exportSeqBtn');
        const copyTableBtn = document.getElementById('copyTableBtn');
        const exportTableBtn = document.getElementById('exportTableBtn');
        const finalSeqDiv = document.getElementById('finalSeq');
        const posTableBody = document.getElementById('posTableBody');
        const resultTip = document.getElementById('resultTip');
        const tableCopyTip = document.getElementById('tableCopyTip');

        function initCodonTableSelect() {
            if (typeof TABLE_ID_NAME_MAP === 'undefined') {
                codonTableSel.innerHTML = __i18nT('s17');
                return;
            }
            codonTableSel.innerHTML = '';
            for (const id in TABLE_ID_NAME_MAP) {
                const opt = document.createElement('option');
                opt.value = id;
                opt.textContent = TABLE_ID_NAME_MAP[id];
                codonTableSel.appendChild(opt);
            }
            codonTableSel.value = '1';
        }

        function getStopCodonsFromTable(tableId) {
            try {
                if (typeof getCodonTable === 'function') {
                    const codonMap = getCodonTable(tableId);
                    const stopCodons = [];
                    for (let [rnaCodon, aa] of Object.entries(codonMap)) {
                        if (aa === 'TER' || aa === '*') {
                            let dnaCodon = rnaCodon.replace(/U/g, 'T');
                            stopCodons.push(dnaCodon);
                        }
                    }
                    return [...new Set(stopCodons)];
                } else {
                    return ['TAA', 'TAG', 'TGA'];
                }
            } catch(e) {
                return ['TAA', 'TAG', 'TGA'];
            }
        }

        function updateStopCodonByTable() {
            if (stopAction.value !== 'remove_codon') return;
            const mode = document.querySelector('input[name="stopMode"]:checked').value;
            if (mode === 'table') {
                const tableId = codonTableSel.value;
                const stopList = getStopCodonsFromTable(tableId);
                stopCodonInput.value = stopList.join(',');
                stopCodonInput.disabled = true;
            } else {
                stopCodonInput.disabled = false;
                if (!stopCodonInput.value.trim()) {
                    stopCodonInput.value = 'TAA,TAG,TGA';
                }
            }
        }

        function toggleCodonArea() {
            const codonWrap = document.getElementById('codonConfigWrap');
            if (stopAction.value === 'remove_codon') {
                codonWrap.classList.remove('hide');
                updateStopCodonByTable();
            } else {
                codonWrap.classList.add('hide');
            }
        }

        function disableAllResultBtn() {
            copySeqBtn.disabled = true;
            exportSeqBtn.disabled = true;
            copyTableBtn.disabled = true;
            exportTableBtn.disabled = true;
        }
        function enableAllResultBtn() {
            copySeqBtn.disabled = false;
            exportSeqBtn.disabled = false;
            copyTableBtn.disabled = false;
            exportTableBtn.disabled = false;
        }

        function showTip(msg, type) {
            msgTip.innerHTML = `<span class="${type}">${msg}</span>`;
            setTimeout(() => { msgTip.innerHTML = ''; }, 4000);
        }
        function showResultTip(msg, type) {
            resultTip.innerHTML = `<span class="${type}">${msg}</span>`;
            resultTip.classList.remove('hide');
            setTimeout(() => { resultTip.classList.add('hide'); }, 4000);
        }

        function filterBase(seq) {
            const enable = baseFilter.value === '1';
            if (!enable) return seq;
            return seq.replace(/[^ATGCatgc\-]/g, 'N');
        }
        function reverseComp(seq) {
            return seq.split('').reverse().map(b => complementMap[b] || b).join('');
        }
        function trimStopCodons(seq, stopCodons) {
            if (!stopCodons || stopCodons.length === 0) return seq;
            let cur = seq;
            let changed = true;
            while (changed) {
                changed = false;
                for (let cod of stopCodons) {
                    if (cur.toUpperCase().endsWith(cod)) {
                        cur = cur.slice(0, -cod.length);
                        changed = true;
                        break;
                    }
                }
            }
            cur = trimNonTriplet(cur);
            return cur;
        }
        function trimNonTriplet(seq) {
            const remainder = seq.length % 3;
            if (remainder > 0) return seq.slice(0, seq.length - remainder);
            return seq;
        }

        function processNucleotideSequence(originSeq, needRev) {
            const action = stopAction.value;
            let stopCodons = [];
            if (action === 'remove_codon') {
                stopCodons = stopCodonInput.value.split(',').map(c => c.trim().toUpperCase()).filter(c => c);
            }
            const effectiveRev = (compTime.value !== 'none') && needRev;

            if (action === 'keep') {
                if (effectiveRev) return reverseComp(originSeq);
                return originSeq;
            }
            if (action === 'remove_codon') {
                if (compTime.value === 'before') {
                    let seq = originSeq;
                    if (effectiveRev) seq = reverseComp(seq);
                    seq = trimStopCodons(seq, stopCodons);
                    return seq;
                } else if (compTime.value === 'after') {
                    let seq = originSeq;
                    seq = trimStopCodons(seq, stopCodons);
                    if (effectiveRev) seq = reverseComp(seq);
                    return seq;
                } else {
                    let seq = originSeq;
                    seq = trimStopCodons(seq, stopCodons);
                    return seq;
                }
            }
            if (action === 'remove_remain') {
                if (compTime.value === 'before') {
                    let seq = originSeq;
                    if (effectiveRev) seq = reverseComp(seq);
                    seq = trimNonTriplet(seq);
                    return seq;
                } else if (compTime.value === 'after') {
                    let seq = originSeq;
                    seq = trimNonTriplet(seq);
                    if (effectiveRev) seq = reverseComp(seq);
                    return seq;
                } else {
                    let seq = originSeq;
                    seq = trimNonTriplet(seq);
                    return seq;
                }
            }
            return originSeq;
        }

        function doConcat() {
            if (sequences.length === 0) {
                showTip(__i18nT('s18'), 'error');
                return;
            }
            let totalSeq = '';
            positionData = [];
            let currentPos = 1;
            const isProtein = (currentSeqType === 'protein');

            for (let item of sequences) {
                let originSeq = item.seq;
                const originLen = originSeq.length;
                let finalSeq = '';
                if (isProtein) {
                    finalSeq = originSeq;
                } else {
                    let cleaned = filterBase(originSeq);
                    finalSeq = processNucleotideSequence(cleaned, item.revComp);
                }
                const finalLen = finalSeq.length;
                const start = currentPos;
                const end = (finalLen === 0 ? currentPos - 1 : currentPos + finalLen - 1);
                positionData.push({
                    name: item.name,
                    originLen: originLen,
                    finalLen: finalLen,
                    start: start,
                    end: end >= start ? end : start-1
                });
                totalSeq += finalSeq;
                currentPos = end + 1;
            }

            if (totalSeq.length === 0) {
                showTip(__i18nT('s19'), 'warn');
                finalSeqDiv.textContent = __i18nT('s20');
                enableAllResultBtn();
                posTableBody.innerHTML = __i18nT('s21');
                return;
            }

            const formatSeq = totalSeq.match(/.{1,80}/g)?.join('\n') || totalSeq;
            finalSeqDiv.textContent = `>Concatenated_sequence\n${formatSeq}`;
            posTableBody.innerHTML = '';
            positionData.forEach((d, idx) => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${idx+1}</td>
                    <td style="text-align:left;">${escapeHtml(d.name)}</td>
                    <td>${d.originLen}</td>
                    <td>${d.finalLen}</td>
                    <td>${d.start}</td>
                    <td>${d.end}</td>
                `;
                posTableBody.appendChild(tr);
            });
            enableAllResultBtn();
            showTip(__i18nT('s22'), 'success');
        }

        function copyText(text) {
            if (navigator.clipboard) {
                navigator.clipboard.writeText(text).then(() => showResultTip(__i18nT('s23'), 'success'));
            } else {
                fallbackCopy(text);
            }
        }
        function fallbackCopy(text) {
            const ta = document.createElement('textarea');
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            showResultTip(__i18nT('s24'), 'success');
        }
        function downloadFile(content, fileName, type) {
            const blob = new Blob([content], { type });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        }
        function copySeq() {
            const txt = finalSeqDiv.textContent;
            if (txt) copyText(txt);
        }
        function copyTable() {
            let txt = __i18nT('s25');
            positionData.forEach((d, i) => {
                txt += `${i+1}\t${d.name}\t${d.originLen}\t${d.finalLen}\t${d.start}\t${d.end}\n`;
            });
            copyText(txt);
        }
        function exportSeq() {
            const txt = finalSeqDiv.textContent;
            if (txt) downloadFile(txt, 'concatenated_seq.fasta', 'text/plain');
        }
        function exportTable() {
            let txt = __i18nT('s26');
            positionData.forEach((d, i) => {
                txt += `${i+1}\t${d.name}\t${d.originLen}\t${d.finalLen}\t${d.start}\t${d.end}\n`;
            });
            downloadFile(txt, 'gene_position.txt', 'text/plain');
        }

        function onSeqTypeChange() {
            const typeRadio = document.querySelector('input[name="seqType"]:checked');
            if (typeRadio) {
                currentSeqType = typeRadio.value;
            }
            const dnaDiv = document.getElementById('dnaParams');
            const proteinHint = document.getElementById('proteinHint');
            if (currentSeqType === 'protein') {
                dnaDiv.classList.add('disabled-param');
                const inputs = dnaDiv.querySelectorAll('input, select, button');
                inputs.forEach(el => el.disabled = true);
                proteinHint.classList.remove('hide');
            } else {
                dnaDiv.classList.remove('disabled-param');
                const inputs = dnaDiv.querySelectorAll('input, select, button');
                inputs.forEach(el => el.disabled = false);
                proteinHint.classList.add('hide');
            }
            renderSeqList(); 
            disableAllResultBtn();
            finalSeqDiv.textContent = '';
            posTableBody.innerHTML = '';
        }

        function bindEvents() {
            loadBtn.addEventListener('click', loadSeq);
            concatBtn.addEventListener('click', doConcat);
            copySeqBtn.addEventListener('click', copySeq);
            exportSeqBtn.addEventListener('click', exportSeq);
            copyTableBtn.addEventListener('click', copyTable);
            exportTableBtn.addEventListener('click', exportTable);
            stopAction.addEventListener(__i18nT('s27'), toggleCodonArea);
            document.querySelectorAll('input[name="stopMode"]').forEach(r => r.addEventListener('change', updateStopCodonByTable));
            codonTableSel.addEventListener('change', updateStopCodonByTable);
            document.querySelectorAll(__i18nT('s28')).forEach(radio => radio.addEventListener('change', onSeqTypeChange));
        }

        const EXAMPLE_FASTA = `>gene1 COX1
ATGGCGGTAATCGCGACCTCCGGCGAGAAATGTTTCTATCCAAGAGGACACATTGGTAAT
CTGATCAGCTTAGAACCCGGTAAGCAAATGGGGCCGTTGCTACATCAGCTTAATAACTAA
>gene2 COX2
ATGCCGTACTTCGCAGACATGGTAGCGCTTAATACGCGAGAACTTTTCCAGAAAGTTCAC
TTATTTAGCTATATTGGGGCGCCGGGCCACTATATGCGCACTCAACTTAAGCTCACATAA
>gene3 COX3
ATGTGTATAAATACATGGGGTACTTGCACGAGGTTCCTTTTGGCCGGCCAAATAAGCGTA
CTCGAAGCGTATCCGCGTATTGTGCAATCAAAGATGGACCTGCCACTAGGAAACTGTTAA`;

        document.getElementById("exampleBtn").addEventListener("click", function(){
            document.querySelector('input[name="inputMode"][value="text"]').checked = true;
            switchInput();
            fastaText.value = EXAMPLE_FASTA;
            loadBtn.click();
        });

        document.addEventListener('DOMContentLoaded', function() {
            initCodonTableSelect();
            bindEvents();
            switchInput(); 
            toggleCodonArea();
            updateStopCodonByTable();
            disableAllResultBtn();
            onSeqTypeChange();
        });
