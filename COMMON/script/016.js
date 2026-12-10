/* 016 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["016"] = { zh: {"s1":"未解析到有效序列（请检查FASTA格式）","s2":"条","s3":"成功加载 ","s4":" 条序列","s5":"加载 ","s6":" 条序列","s7":"解析失败：","s8":"分组表为空，请先导入序列","s9":"某行格式错误，请确保每行包含\"序列名\t分组名\"","s10":"序列名不能为空","s11":"未分组","s12":"以下序列未在表中找到：","s13":"未分组","s14":"分组已更新","s15":"分组已应用","s16":"请先导入序列","s17":"分组","s18":"(%)","s19":"其他","s20":"总长度","s21":"汇总","s22":" 个分组 + 汇总","s23":"统计完成","s24":"统计完成","s25":"无结果可复制","s26":"已复制结果(TSV格式)","s27":"已复制","s28":"已复制结果(TSV格式)","s29":"已复制","s30":"复制失败，请手动复制","s31":"无结果可导出","s32":"已导出CSV","s33":"已导出","s34":"条","s35":"已清空分组","s36":"没有可复制的内容","s37":"已复制映射表","s38":"已复制","s39":"请选择文件","s40":"请粘贴FASTA内容"}, en: {"s1":"No valid sequences parsed. Please check FASTA format.","s2":" entries","s3":"Successfully loaded ","s4":" sequence(s).","s5":"Loaded ","s6":" sequence(s).","s7":"Parse error: ","s8":"Group table is empty. Please import sequences first.","s9":"Invalid format in a row. Ensure each line contains \"Sequence Name\tGroup Name\".","s10":"Sequence name cannot be empty.","s11":"Unnamed","s12":"The following sequences were not found in the table: ","s13":"Unnamed","s14":"Groups updated.","s15":"Groups applied.","s16":"Please import sequences first.","s17":"Group","s18":" (%)","s19":"Other","s20":"Total Length","s21":"Summary","s22":" groups + Summary","s23":"Statistics complete.","s24":"Statistics complete.","s25":"No results to copy.","s26":"Results copied (TSV format).","s27":"Copied.","s28":"Results copied (TSV format).","s29":"Copied.","s30":"Copy failed. Please copy manually.","s31":"No results to export.","s32":"CSV exported.","s33":"CSV exported.","s34":" entries","s35":"Group mapping cleared.","s36":"Nothing to copy.","s37":"Mapping table copied.","s38":"Copied.","s39":"Please select a file.","s40":"Please paste FASTA content."} };
window.__SITE_I18N_FMT = window.__SITE_I18N_FMT || {};
window.__SITE_I18N_FMT["016"] = {"f1":{"zh":"共 {{0}} 个分组 + 汇总","en":"{{0}} groups + Summary"}};
/* 016.Group_freq_stat.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "016");
(function() {
            'use strict';

            const fastaFile = document.getElementById('fastaFile');
            const fastaText = document.getElementById('fastaText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');

            const groupTableText = document.getElementById('groupTableText');
            const copyTableBtn = document.getElementById('copyTableBtn');
            const applyGroupBtn = document.getElementById('applyGroupBtn');
            const resetBtn = document.getElementById('resetBtn');
            const applyTip = document.getElementById('applyTip');
            const seqCount = document.getElementById('seqCount');

            const statMode = document.getElementById('statMode');
            const seqType = document.getElementById('seqType');
            const seqTypeLabel = document.getElementById('seqTypeLabel');
            const outputFormat = document.getElementById('outputFormat');
            const runStatBtn = document.getElementById('runStatBtn');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultHead = document.getElementById('resultHead');
            const resultBody = document.getElementById('resultBody');
            const rowCount = document.getElementById('rowCount');
            const copyResultBtn = document.getElementById('copyResultBtn');
            const exportResultBtn = document.getElementById('exportResultBtn');
            const toolbarTip = document.getElementById('toolbarTip');

            let sequences = [];          
            let groupMapping = {};       
            let statResult = [];         
            let resultCsvContent = '';

            function showMsg(el, msg, type) {
                const prefix = type === 'success' ? '✅ ' : (type === 'error' ? '❌ ' : '');
                el.innerHTML = `<span class="${type}">${prefix}${msg}</span>`;
                if (el === msgTip || el === applyTip || el === toolbarTip) {
                    setTimeout(() => { if (el.innerHTML === `<span class="${type}">${prefix}${msg}</span>`) el.innerHTML = ''; }, 5000);
                }
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function escapeHtml(str) {
                if (!str) return '';
                return str.replace(/[&<>]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[m] || m));
            }

            function parseFasta(text) {
                const lines = text.split(/\r?\n/);
                const seqs = [];
                let name = '', seq = '';
                for (const line of lines) {
                    const trimmed = line.trim();
                    if (!trimmed) continue;
                    if (trimmed.startsWith('>')) {
                        if (name && seq) seqs.push({ name, seq });
                        name = trimmed.slice(1).trim(); 
                        seq = '';
                    } else {
                        seq += trimmed;
                    }
                }
                if (name && seq) seqs.push({ name, seq });
                return seqs;
            }

            function loadSequences(text) {
                try {
                    const parsed = parseFasta(text);
                    if (parsed.length === 0) {
                        showMsg(msgTip, __i18nT('s1'), 'error');
                        return false;
                    }
                    sequences = parsed.map(s => ({
                        name: s.name,
                        seq: s.seq,
                        group: s.name   
                    }));
                    updateGroupTable();
                    applyGroupBtn.disabled = false;
                    runStatBtn.disabled = false;
                    seqCount.textContent = sequences.length + __i18nT('s2');
                    resultArea.style.display = 'none';
                    emptyResult.style.display = 'block';
                    copyResultBtn.disabled = true;
                    exportResultBtn.disabled = true;
                    showMsg(msgTip, __i18nT('s3') + sequences.length + __i18nT('s4'), 'success');
                    toast(__i18nT('s5') + sequences.length + __i18nT('s6'));
                    return true;
                } catch (e) {
                    showMsg(msgTip, __i18nT('s7') + e.message, 'error');
                    return false;
                }
            }

            function updateGroupTable() {
                const lines = sequences.map(s => s.name + '\t' + s.group);
                groupTableText.value = lines.join('\n');
                groupMapping = {};
                sequences.forEach(s => { groupMapping[s.name] = s.group; });
            }

            function applyGroup() {
                const text = groupTableText.value.trim();
                if (!text) {
                    showMsg(applyTip, __i18nT('s8'), 'error');
                    return;
                }
                const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
                const newMap = {};
                let ok = true;
                for (const line of lines) {
                    const parts = line.split(/\t/);
                    if (parts.length < 2) {
                        showMsg(applyTip, __i18nT('s9'), 'error');
                        ok = false;
                        break;
                    }
                    const name = parts[0].trim();
                    const group = parts.slice(1).join('\t').trim(); 
                    if (!name) {
                        showMsg(applyTip, __i18nT('s10'), 'error');
                        ok = false;
                        break;
                    }
                    newMap[name] = group || __i18nT('s11');
                }
                if (!ok) return;

                const seqNames = sequences.map(s => s.name);
                const missing = seqNames.filter(n => !(n in newMap));
                if (missing.length > 0) {
                    showMsg(applyTip, __i18nT('s12') + missing.join(', '), 'error');
                    return;
                }
                sequences.forEach(s => { s.group = newMap[s.name] || __i18nT('s13'); });
                groupMapping = newMap;
                updateGroupTable();
                showMsg(applyTip, __i18nT('s14'), 'success');
                toast(__i18nT('s15'));
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                copyResultBtn.disabled = true;
                exportResultBtn.disabled = true;
            }

            function getBaseSet(type) {
                if (type === 'DNA') return ['A', 'T', 'G', 'C'];
                else return ['A', 'U', 'G', 'C'];
            }

            function getAminoSet() {
                return ['A','R','N','D','C','Q','E','G','H','I','L','K','M','F','P','S','T','W','Y','V'];
            }

            function runStatistics() {
                if (sequences.length === 0) {
                    showMsg(toolbarTip, __i18nT('s16'), 'error');
                    return;
                }
                const mode = statMode.value;
                const type = seqType.value;
                const format = outputFormat.value; // 'count' or 'freq'

                const groups = {};
                let allMerged = '';
                sequences.forEach(s => {
                    if (!groups[s.group]) groups[s.group] = [];
                    groups[s.group].push(s.seq);
                    allMerged += s.seq;
                });

                let headers = [__i18nT('s17')];
                let resultRows = [];
                let charSet = [];

                if (mode === 'base') {
                    charSet = getBaseSet(type);
                } else {
                    charSet = getAminoSet();
                }

                const suffix = format === 'count' ? '' : __i18nT('s18');
                headers = headers.concat(charSet.map(c => c + suffix));
headers.push(__i18nT('s19') + suffix);
                headers.push(__i18nT('s20'));

const lettersAll = allMerged.match(/[A-Za-z]/g) || [];
let totalLenAll = lettersAll.length;
const totalCounts = {};
charSet.forEach(c => totalCounts[c] = 0);
let totalOtherCount = 0;
for (const ch of lettersAll) {
    const upper = ch.toUpperCase();
    if (totalCounts.hasOwnProperty(upper)) {
        totalCounts[upper]++;
    } else {
        totalOtherCount++;
    }
} 
               
for (const [group, seqs] of Object.entries(groups)) {
    const merged = seqs.join('');
    const letters = merged.match(/[A-Za-z]/g) || [];
    const totalLen = letters.length;
    const counts = {};
    charSet.forEach(c => counts[c] = 0);
    let otherCount = 0;
    for (const ch of letters) {
        const upper = ch.toUpperCase();
        if (counts.hasOwnProperty(upper)) {
            counts[upper]++;
        } else {
            otherCount++;
        }
    }
    const row = [group];
    if (format === 'count') {
        charSet.forEach(c => row.push(counts[c] || 0));
        row.push(otherCount);
    } else {
        charSet.forEach(c => {
            const pct = totalLen > 0 ? ((counts[c] || 0) / totalLen * 100) : 0;
            row.push(pct.toFixed(2));
        });
        const otherPct = totalLen > 0 ? (otherCount / totalLen * 100) : 0;
        row.push(otherPct.toFixed(2));
    }
    row.push(totalLen);
    resultRows.push(row);
}

const totalRow = [__i18nT('s21')];
if (format === 'count') {
    charSet.forEach(c => totalRow.push(totalCounts[c] || 0));
    totalRow.push(totalOtherCount);
} else {
    charSet.forEach(c => {
        const pct = totalLenAll > 0 ? ((totalCounts[c] || 0) / totalLenAll * 100) : 0;
        totalRow.push(pct.toFixed(2));
    });
    const otherPctAll = totalLenAll > 0 ? (totalOtherCount / totalLenAll * 100) : 0;
    totalRow.push(otherPctAll.toFixed(2));
}
totalRow.push(totalLenAll);
resultRows.push(totalRow);

                resultHead.innerHTML = '<tr>' + headers.map(h => `<th>${h}</th>`).join('') + '</tr>';
                let tbody = '';
                for (const row of resultRows) {
                    tbody += '<tr>' + row.map(cell => `<td>${cell}</td>`).join('') + '</tr>';
                }
                resultBody.innerHTML = tbody;
                rowCount.textContent = window.SITE_I18N.f('016','f1',[resultRows.length - 1]);

                resultCsvContent = headers.join('\t') + '\n' + resultRows.map(row => row.join('\t')).join('\n');

                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';
                copyResultBtn.disabled = false;
                exportResultBtn.disabled = false;
                showMsg(toolbarTip, __i18nT('s23'), 'success');
                toast(__i18nT('s24'));
            }

            function copyResult() {
                if (!resultCsvContent) {
                    showMsg(toolbarTip, __i18nT('s25'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(resultCsvContent).then(() => {
                        showMsg(toolbarTip, __i18nT('s26'), 'success');
                        toast(__i18nT('s27'));
                    }).catch(() => fallbackCopy(resultCsvContent));
                } else {
                    fallbackCopy(resultCsvContent);
                }
            }

            function fallbackCopy(text) {
                const ta = document.createElement('textarea');
                ta.value = text;
                document.body.appendChild(ta);
                ta.select();
                try {
                    document.execCommand('copy');
                    showMsg(toolbarTip, __i18nT('s28'), 'success');
                    toast(__i18nT('s29'));
                } catch (e) {
                    showMsg(toolbarTip, __i18nT('s30'), 'error');
                }
                document.body.removeChild(ta);
            }

            function exportResult() {
                if (!resultCsvContent) {
                    showMsg(toolbarTip, __i18nT('s31'), 'error');
                    return;
                }
                const csvContent = bdtTsvToCsv(resultCsvContent);
                const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'group_stats.csv';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(toolbarTip, __i18nT('s32'), 'success');
                toast(__i18nT('s33'));
            }

            function resetAll(silent = false) {
                if (sequences.length > 0) {
                    sequences.forEach(s => { s.group = s.name; });
                    groupTableText.value = '';          
                    groupMapping = {};
                    sequences.forEach(s => { groupMapping[s.name] = s.group; });
                    applyGroupBtn.disabled = false;
                    runStatBtn.disabled = false;
                } else {
                    groupTableText.value = '';
                    applyGroupBtn.disabled = true;
                    runStatBtn.disabled = true;
                }
                seqCount.textContent = sequences.length + __i18nT('s34');
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                copyResultBtn.disabled = true;
                exportResultBtn.disabled = true;
                msgTip.innerHTML = '';
                applyTip.innerHTML = '';
                toolbarTip.innerHTML = '';
                if (!silent) toast(__i18nT('s35'));
            }

            window.switchInputMode = function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    fastaFile.disabled = false;
                    fastaText.disabled = true;
                    fastaText.value = '';
                } else {
                    fastaFile.disabled = true;
                    fastaFile.value = '';
                    fastaText.disabled = false;
                }
            };

            function copyTable() {
                const text = groupTableText.value;
                if (!text) {
                    showMsg(applyTip, __i18nT('s36'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).then(() => {
                        showMsg(applyTip, __i18nT('s37'), 'success');
                        toast(__i18nT('s38'));
                    }).catch(() => fallbackCopy(text, applyTip));
                } else {
                    fallbackCopy(text, applyTip);
                }
            }

            function loadExample() {
                const example = `>seq1  sequence one
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAG
>seq2  sequence two
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAG
>seq3  sequence three
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAG
>seq4  sequence four
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAG`;
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                switchInputMode();
                fastaText.value = example;
                loadSequences(example);
            }

            loadBtn.addEventListener('click', function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    const file = fastaFile.files[0];
                    if (!file) {
                        showMsg(msgTip, __i18nT('s39'), 'error');
                        return;
                    }
                    const reader = new FileReader();
                    reader.onload = (e) => {
                        fastaText.value = e.target.result;
                        loadSequences(e.target.result);
                    };
                    reader.readAsText(file);
                } else {
                    const text = fastaText.value.trim();
                    if (!text) {
                        showMsg(msgTip, __i18nT('s40'), 'error');
                        return;
                    }
                    loadSequences(text);
                }
            });

            exampleBtn.addEventListener('click', loadExample);

            copyTableBtn.addEventListener('click', copyTable);
            applyGroupBtn.addEventListener('click', applyGroup);
            resetBtn.addEventListener('click', resetAll);

            runStatBtn.addEventListener('click', runStatistics);

            copyResultBtn.addEventListener('click', copyResult);
            exportResultBtn.addEventListener('click', exportResult);

            groupTableText.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    if (!applyGroupBtn.disabled) applyGroupBtn.click();
                }
            });

            statMode.addEventListener('change', function() {
                seqTypeLabel.style.display = (this.value === 'base') ? 'inline' : 'none';
            });
            seqTypeLabel.style.display = 'inline';

            resetAll(true);
            switchInputMode();
        })();
