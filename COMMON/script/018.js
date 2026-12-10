/* 018 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["018"] = { zh: {"s1":"当前模式：<strong>仅提取</strong> — 每行一个序列名，从FASTA中提取匹配的序列（保留原ID）。","s2":"每行一个序列名（仅提取模式）","s3":"当前模式：<strong>提取并改名</strong> — 每行两列（制表符分隔）：<strong>原序列ID</strong> （第一列）和 <strong>新序列ID</strong> （第二列）。可直接从Excel复制两列数据粘贴。","s4":"原ID\t新ID\nseq1\tnew_name1\nseq2\tnew_name2","s5":"共 ","s6":" 行","s7":"请先导入FASTA序列","s8":"请输入序列名列表","s9":"列表为空","s10":"⚠️ 没有匹配到任何序列，请检查列表","s11":"✅ 提取完成，共 ","s12":" 条序列","s13":"提取完成，","s14":" 条序列","s15":"无内容可复制","s16":"已复制FASTA内容","s17":"已复制","s18":"已复制FASTA内容","s19":"已复制","s20":"复制失败，请手动复制","s21":"无内容可下载","s22":"已下载 extracted_sequences.fasta","s23":"已下载","s24":"✅ 示例加载成功，共 ","s25":" 条序列","s26":"示例已加载","s27":"请选择FASTA文件","s28":"未解析到有效FASTA序列","s29":"成功加载 ","s30":" 条序列","s31":"已加载 ","s32":" 条序列","s33":"请粘贴FASTA内容","s34":"未解析到有效FASTA序列","s35":"成功加载 ","s36":" 条序列","s37":"已加载 ","s38":" 条序列","s39":"未解析到有效FASTA序列","s40":"✅ 已读取：","s41":"，","s42":" 条序列","s43":"✅ 文件 ","s44":" 加载成功"}, en: {"s1":"Current mode: <strong>Extract Only</strong> — one sequence ID per line, extracts matching sequences from FASTA (keeps original IDs).","s2":"One sequence ID per line (Extract Only mode)","s3":"Current mode: <strong>Extract and Rename</strong> — two columns per line (tab-separated): <strong>original sequence ID</strong> (first column) and <strong>new sequence ID</strong> (second column). You can paste two columns directly from Excel.","s4":"original ID\tnew ID\nseq1\tnew_name1\nseq2\tnew_name2","s5":"Total ","s6":" lines","s7":"Please import FASTA sequences first.","s8":"Please enter a list of sequence IDs.","s9":"The list is empty.","s10":"⚠️ No matching sequences found. Please check your list.","s11":"✅ Extraction completed, ","s12":" sequences extracted.","s13":"Extraction completed, ","s14":" sequences extracted.","s15":"No content to copy.","s16":"FASTA content copied.","s17":"Copied","s18":"FASTA content copied.","s19":"Copied","s20":"Copy failed. Please copy manually.","s21":"No content to download.","s22":"Downloaded extracted_sequences.fasta","s23":"Downloaded","s24":"✅ Example loaded successfully, ","s25":" sequences.","s26":"Example loaded","s27":"Please select a FASTA file.","s28":"No valid FASTA sequences parsed.","s29":"Successfully loaded ","s30":" sequences.","s31":"Loaded ","s32":" sequences.","s33":"Please paste FASTA content.","s34":"No valid FASTA sequences parsed.","s35":"Successfully loaded ","s36":" sequences.","s37":"Loaded ","s38":" sequences.","s39":"No valid FASTA sequences parsed.","s40":"✅ Read: ","s41":", ","s42":" sequences.","s43":"✅ File ","s44":" loaded successfully."} };
/* 018.Fasta_extract_rename.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "018");
(function() {
            'use strict';

            const fastaFile = document.getElementById('fastaFile');
            const fastaText = document.getElementById('fastaText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');

            const idListText = document.getElementById('idListText');
            const extractBtn = document.getElementById('extractBtn');
            const extractTip = document.getElementById('extractTip');
            const listStats = document.getElementById('listStats');
            const modeHint = document.getElementById('modeHint');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultFastaBox = document.getElementById('resultFastaBox');
            const copyResultBtn = document.getElementById('copyResultBtn');
            const downloadResultBtn = document.getElementById('downloadResultBtn');

            let sequences = [];
            let currentResult = '';
            let userEditedList = false;

            function showMsg(el, msg, type) {
                el.innerHTML = `<span class="${type}">${msg}</span>`;
                if (el === msgTip || el === extractTip) {
                    setTimeout(() => { if (el.innerHTML === `<span class="${type}">${msg}</span>`) el.innerHTML = ''; }, 5000);
                }
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function parseFasta(text) {
                const lines = text.split(/\r?\n/);
                const seqs = [];
                let name = '', seq = '';
                for (const line of lines) {
                    const trimmed = line.trim();
                    if (!trimmed) continue;
                    if (trimmed.startsWith('>')) {
                        if (name && seq) seqs.push({ id: name, seq: seq });
                        name = trimmed.slice(1).trim().split(/\s+/)[0] || 'Unnamed';
                        seq = '';
                    } else {
                        seq += trimmed;
                    }
                }
                if (name && seq) seqs.push({ id: name, seq: seq });
                return seqs;
            }

            function getMode() {
                return document.querySelector('input[name="mode"]:checked').value;
            }

            function isSingleColumn(text) {
                const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
                if (lines.length === 0) return true;
                for (const line of lines) {
                    if (line.includes('\t')) return false;
                }
                return true;
            }

            function convertToTwoColumn(text) {
                const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
                return lines.map(line => line.trim() + '\t' + line.trim()).join('\n');
            }

            function convertToSingleColumn(text) {
                const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
                return lines.map(line => line.split(/\t/)[0].trim()).join('\n');
            }

            function autoFillIdList() {
                if (sequences.length === 0) return;
                const mode = getMode();
                if (mode === 'extract') {
                    idListText.value = sequences.map(s => s.id).join('\n');
                } else {
                    idListText.value = sequences.map(s => s.id + '\t' + s.id).join('\n');
                }
                userEditedList = false;
            }

            function onModeChange() {
                const mode = getMode();
                const currentText = idListText.value;

                if (mode === 'extract') {
                    if (sequences.length > 0 && !userEditedList) {
                        autoFillIdList();
                    } else if (!isSingleColumn(currentText) && currentText.trim() !== '') {
                        idListText.value = convertToSingleColumn(currentText);
                    }
                    modeHint.innerHTML = __i18nT('s1');
                    idListText.placeholder = __i18nT('s2');
                } else {
                    if (sequences.length > 0 && !userEditedList) {
                        autoFillIdList();
                    } else if (isSingleColumn(currentText) && currentText.trim() !== '') {
                        idListText.value = convertToTwoColumn(currentText);
                    }
                    modeHint.innerHTML = __i18nT('s3');
                    idListText.placeholder = __i18nT('s4');
                }
                updateListStats();
                clearResults();
            }

            function updateListStats() {
                const text = idListText.value.trim();
                if (!text) {
                    listStats.textContent = '';
                    return;
                }
                const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
                listStats.textContent = `${__i18nT('s5')}${lines.length}${__i18nT('s6')}`;
            }

            function clearResults() {
                currentResult = '';
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                resultFastaBox.textContent = '';
            }

            function doExtract() {
                if (sequences.length === 0) {
                    showMsg(extractTip, __i18nT('s7'), 'error');
                    return;
                }

                const text = idListText.value;
                if (!text.trim()) {
                    showMsg(extractTip, __i18nT('s8'), 'error');
                    return;
                }

                const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
                if (lines.length === 0) {
                    showMsg(extractTip, __i18nT('s9'), 'error');
                    return;
                }

                const mode = getMode();
                const seqMap = {};
                sequences.forEach(s => { seqMap[s.id] = s.seq; });

                let matched = [];

                if (mode === 'extract') {
                    for (const line of lines) {
                        const id = line.trim();
                        if (!id) continue;
                        if (seqMap[id] !== undefined) {
                            matched.push({ id: id, seq: seqMap[id] });
                        }
                    }
                } else {
                    for (const line of lines) {
                        const parts = line.split(/\t/);
                        if (parts.length < 2) continue;
                        const oldId = parts[0].trim();
                        const newId = parts.slice(1).join('\t').trim();
                        if (!oldId || !newId) continue;
                        if (seqMap[oldId] !== undefined) {
                            matched.push({ id: newId, seq: seqMap[oldId] });
                        }
                    }
                }

                if (matched.length === 0) {
                    showMsg(extractTip, __i18nT('s10'), 'warn');
                    resultArea.style.display = 'none';
                    emptyResult.style.display = 'block';
                    return;
                }

                let fasta = '';
                matched.forEach(item => {
                    fasta += '>' + item.id + '\n';
                    fasta += item.seq + '\n';
                });
                currentResult = fasta;

                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';
                resultFastaBox.textContent = fasta;

                showMsg(extractTip, `${__i18nT('s11')}${matched.length}${__i18nT('s12')}`, 'success');
                toast(`${__i18nT('s13')}${matched.length}${__i18nT('s14')}`);
            }

            function copyResult() {
                if (!currentResult) {
                    showMsg(extractTip, __i18nT('s15'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(currentResult)
                        .then(() => { showMsg(extractTip, __i18nT('s16'), 'success'); toast(__i18nT('s17')); })
                        .catch(() => fallbackCopy(currentResult));
                } else {
                    fallbackCopy(currentResult);
                }
            }

            function fallbackCopy(text) {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.left = '-9999px';
                document.body.appendChild(ta);
                ta.select();
                try {
                    document.execCommand('copy');
                    showMsg(extractTip, __i18nT('s18'), 'success');
                    toast(__i18nT('s19'));
                } catch (e) {
                    showMsg(extractTip, __i18nT('s20'), 'error');
                }
                document.body.removeChild(ta);
            }

            function downloadResult() {
                if (!currentResult) {
                    showMsg(extractTip, __i18nT('s21'), 'error');
                    return;
                }
                const blob = new Blob([currentResult], { type: 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'extracted_sequences.fasta';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(extractTip, __i18nT('s22'), 'success');
                toast(__i18nT('s23'));
            }

            function loadExample() {
                const exampleFasta = `>seq1
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAG
>seq2
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAG
>seq3
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAG
>seq4
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAG
>seq5
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAG`;

                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                fastaFile.disabled = true;
                fastaFile.value = '';
                fastaText.disabled = false;
                fastaText.value = exampleFasta;

                const parsed = parseFasta(exampleFasta);
                if (parsed.length > 0) {
                    sequences = parsed;
                    showMsg(msgTip, `${__i18nT('s24')}${sequences.length}${__i18nT('s25')}`, 'success');
                    toast(__i18nT('s26'));
                    extractBtn.disabled = false;
                    clearResults();
                    autoFillIdList();
                    updateListStats();
                }
            }

            function loadFromFile() {
                const file = fastaFile.files[0];
                if (!file) { showMsg(msgTip, __i18nT('s27'), 'error'); return; }
                const reader = new FileReader();
                reader.onload = function(e) {
                    fastaText.value = e.target.result;
                    const parsed = parseFasta(e.target.result);
                    if (parsed.length === 0) { showMsg(msgTip, __i18nT('s28'), 'error'); return; }
                    sequences = parsed;
                    showMsg(msgTip, `${__i18nT('s29')}${sequences.length}${__i18nT('s30')}`, 'success');
                    toast(`${__i18nT('s31')}${sequences.length}${__i18nT('s32')}`);
                    extractBtn.disabled = false;
                    clearResults();
                    autoFillIdList();
                    updateListStats();
                };
                reader.readAsText(file);
            }

            function loadFromText() {
                const text = fastaText.value.trim();
                if (!text) { showMsg(msgTip, __i18nT('s33'), 'error'); return; }
                const parsed = parseFasta(text);
                if (parsed.length === 0) { showMsg(msgTip, __i18nT('s34'), 'error'); return; }
                sequences = parsed;
                showMsg(msgTip, `${__i18nT('s35')}${sequences.length}${__i18nT('s36')}`, 'success');
                toast(`${__i18nT('s37')}${sequences.length}${__i18nT('s38')}`);
                extractBtn.disabled = false;
                clearResults();
                autoFillIdList();
                updateListStats();
            }

            window.switchInput = function() {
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
                sequences = [];
                extractBtn.disabled = true;
                clearResults();
                msgTip.innerHTML = '';
                extractTip.innerHTML = '';
                idListText.value = '';
                userEditedList = false;
                updateListStats();
            };

            loadBtn.addEventListener('click', function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') loadFromFile();
                else loadFromText();
            });

            exampleBtn.addEventListener('click', loadExample);

            extractBtn.addEventListener('click', doExtract);
            copyResultBtn.addEventListener('click', copyResult);
            downloadResultBtn.addEventListener('click', downloadResult);

            fastaFile.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    fastaText.value = ev.target.result;
                    const parsed = parseFasta(ev.target.result);
                    if (parsed.length === 0) { showMsg(msgTip, __i18nT('s39'), 'error'); return; }
                    sequences = parsed;
                    showMsg(msgTip, `${__i18nT('s40')}${file.name}${__i18nT('s41')}${sequences.length}${__i18nT('s42')}`, 'success');
                    toast(`${__i18nT('s43')}${file.name}${__i18nT('s44')}`);
                    extractBtn.disabled = false;
                    clearResults();
                    autoFillIdList();
                    updateListStats();
                };
                reader.readAsText(file);
            });

            fastaText.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    loadFromText();
                }
            });

            idListText.addEventListener('input', function() {
                userEditedList = true;
                updateListStats();
            });

            sequences = [];
            extractBtn.disabled = true;
            clearResults();
            msgTip.innerHTML = '';
            extractTip.innerHTML = '';
            idListText.value = '';
            userEditedList = false;
            listStats.textContent = '';
            document.querySelector('input[name="mode"][value="extract"]').checked = true;
            onModeChange();

            window.onModeChange = onModeChange;
        })();
