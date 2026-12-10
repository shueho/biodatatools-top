/* 033 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["033"] = { zh: {"s1":"未解析到有效FASTA序列","s2":"序列标识重名：","s3":"。请修改FASTA标题后重试（第一个空格前的内容作为序列名称）","s4":"、","s5":"成功加载 ","s6":" 条序列","s7":"已加载 ","s8":" 条序列","s9":"请选择文件","s10":"请粘贴FASTA内容","s11":"请先导入序列","s12":"拆分失败，请检查序列","s13":"\n... (截断)","s14":"（共 ","s15":" 条序列，总长度 ","s16":" 字符）","s17":"拆分完成，生成 ","s18":" 条序列","s19":"拆分完成","s20":"无内容可复制","s21":"已复制FASTA内容","s22":"已复制","s23":"已复制FASTA内容","s24":"已复制","s25":"复制失败，请手动复制","s26":"无内容可下载","s27":"已下载codon_split.fasta","s28":"已下载","s29":"请选择文件或粘贴数据"}, en: {"s1":"No valid FASTA sequences found.","s2":"Duplicate sequence identifiers: ","s3":". Please rename them in the FASTA headers (the text before the first space is used as the sequence name).","s4":", ","s5":"Successfully loaded ","s6":" sequences.","s7":"Loaded ","s8":" sequences.","s9":"Please select a file.","s10":"Please paste FASTA content.","s11":"Please load sequences first.","s12":"Split failed. Please check your sequences.","s13":"\n... (truncated)","s14":"(","s15":" sequences, total length ","s16":" chars)","s17":"Split complete. Generated ","s18":" sequences.","s19":"Split complete.","s20":"No content to copy.","s21":"FASTA content copied.","s22":"Copied.","s23":"FASTA content copied.","s24":"Copied.","s25":"Copy failed. Please copy manually.","s26":"No content to download.","s27":"Downloaded codon_split.fasta","s28":"Downloaded.","s29":"Please select a file or paste data."} };
/* 033.Codon_position_split.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "033");
(function() {
            'use strict';

            const fastaFile = document.getElementById('fastaFile');
            const fastaText = document.getElementById('fastaText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');

            const sepInput = document.getElementById('sepInput');
            const padMode = document.getElementById('padMode');
            const splitBtn = document.getElementById('splitBtn');
            const splitMsg = document.getElementById('splitMsg');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultBox = document.getElementById('resultBox');
            const resultStats = document.getElementById('resultStats');
            const copyResultBtn = document.getElementById('copyResultBtn');
            const downloadResultBtn = document.getElementById('downloadResultBtn');
            const resultMsg = document.getElementById('resultMsg');

            let sequences = [];
            let currentResult = '';

            function showMsg(el, msg, type) {
                el.innerHTML = `<span class="${type}">${msg}</span>`;
                if ([msgTip, splitMsg, resultMsg].includes(el)) {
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

            function processSeq(seq, mode) {
                if (mode === 'pad') {
                    const remainder = seq.length % 3;
                    if (remainder !== 0) {
                        const padLen = 3 - remainder;
                        return seq + '-'.repeat(padLen);
                    }
                    return seq;
                } else { // truncate
                    const trimLen = seq.length - (seq.length % 3);
                    return seq.slice(0, trimLen);
                }
            }

            function splitByCodon(seqs, separator, mode) {
                if (seqs.length === 0) return null;
                const codonPositions = [0, 1, 2];
                const resultSeqs = [];

                for (const seqObj of seqs) {
                    const processed = processSeq(seqObj.seq, mode);
                    if (processed.length === 0) continue; 
                    for (const pos of codonPositions) {
                        let newSeq = '';
                        for (let i = pos; i < processed.length; i += 3) {
                            newSeq += processed[i];
                        }
                        const newId = seqObj.id + separator + (pos + 1);
                        resultSeqs.push({ id: newId, seq: newSeq });
                    }
                }
                return resultSeqs;
            }

            function loadData(text) {
                const parsed = parseFasta(text);
                if (parsed.length === 0) {
                    showMsg(msgTip, __i18nT('s1'), 'error');
                    return false;
                }
                const dupIds = [];
                const seenIds = new Set();
                parsed.forEach(s => {
                    if (seenIds.has(s.id)) { if (dupIds.indexOf(s.id) < 0) dupIds.push(s.id); }
                    else { seenIds.add(s.id); }
                });
                if (dupIds.length) {
                    sequences = [];
                    splitBtn.disabled = true;
                    clearResults();
                    showMsg(msgTip, `${__i18nT('s2')}${dupIds.join(__i18nT('s4'))}${__i18nT('s3')}`, 'error');
                    return false;
                }
                sequences = parsed;
                showMsg(msgTip, `${__i18nT('s5')}${sequences.length}${__i18nT('s6')}`, 'success');
                toast(`${__i18nT('s7')}${sequences.length}${__i18nT('s8')}`);
                splitBtn.disabled = false;
                clearResults();
                return true;
            }

            function loadFromFile() {
                const file = fastaFile.files[0];
                if (!file) { showMsg(msgTip, __i18nT('s9'), 'error'); return; }
                const reader = new FileReader();
                reader.onload = function(e) {
                    fastaText.value = e.target.result;
                    loadData(e.target.result);
                };
                reader.readAsText(file);
            }

            function loadFromText() {
                const text = fastaText.value.trim();
                if (!text) { showMsg(msgTip, __i18nT('s10'), 'error'); return; }
                loadData(text);
            }

            function loadExample() {
                const example = `>seq1
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAG
>seq2
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAG---CTAGCTAGCTAGCTAGCTAGCTA
>seq3
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGC--
>seq4
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTA`;
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                switchInput();
                fastaText.value = example;
                loadData(example);
            }

            function doSplit() {
                if (sequences.length === 0) {
                    showMsg(splitMsg, __i18nT('s11'), 'error');
                    return;
                }
                const sep = sepInput.value || '_';
                const mode = padMode.value;
                const resultSeqs = splitByCodon(sequences, sep, mode);
                if (!resultSeqs || resultSeqs.length === 0) {
                    showMsg(splitMsg, __i18nT('s12'), 'error');
                    return;
                }

                let fasta = '';
                for (const s of resultSeqs) {
                    fasta += '>' + s.id + '\n' + s.seq + '\n';
                }
                currentResult = fasta;

                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';
                const preview = fasta.length > 1000 ? fasta.slice(0, 1000) + __i18nT('s13') : fasta;
                resultBox.textContent = preview;
                resultStats.textContent = `${__i18nT('s14')}${resultSeqs.length}${__i18nT('s15')}${fasta.length}${__i18nT('s16')}`;
                copyResultBtn.disabled = false;
                downloadResultBtn.disabled = false;
                showMsg(splitMsg, `${__i18nT('s17')}${resultSeqs.length}${__i18nT('s18')}`, 'success');
                toast(__i18nT('s19'));
            }

            function copyResult() {
                if (!currentResult) {
                    showMsg(resultMsg, __i18nT('s20'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(currentResult).then(() => {
                        showMsg(resultMsg, __i18nT('s21'), 'success');
                        toast(__i18nT('s22'));
                    }).catch(() => fallbackCopy(currentResult));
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
                    showMsg(resultMsg, __i18nT('s23'), 'success');
                    toast(__i18nT('s24'));
                } catch (e) {
                    showMsg(resultMsg, __i18nT('s25'), 'error');
                }
                document.body.removeChild(ta);
            }

            function downloadResult() {
                if (!currentResult) {
                    showMsg(resultMsg, __i18nT('s26'), 'error');
                    return;
                }
                const blob = new Blob([currentResult], { type: 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'codon_split.fasta';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(resultMsg, __i18nT('s27'), 'success');
                toast(__i18nT('s28'));
            }

            function clearResults() {
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                currentResult = '';
                copyResultBtn.disabled = true;
                downloadResultBtn.disabled = true;
                resultBox.textContent = '';
                resultStats.textContent = '';
                resultMsg.innerHTML = '';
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
                splitBtn.disabled = true;
                clearResults();
                msgTip.innerHTML = '';
                splitMsg.innerHTML = '';
            };

            fastaFile.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    fastaText.value = ev.target.result;
                    loadData(ev.target.result);
                };
                reader.readAsText(file);
                this.value = '';
            });

            fastaText.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    loadFromText();
                }
            });

            loadBtn.addEventListener('click', function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    if (!fastaFile.files || fastaFile.files.length === 0) {
                        if (fastaText.value.trim()) loadFromText();
                        else showMsg(msgTip, __i18nT('s29'), 'error');
                    } else {
                        loadFromFile();
                    }
                } else {
                    loadFromText();
                }
            });

            exampleBtn.addEventListener('click', loadExample);
            splitBtn.addEventListener('click', doSplit);
            copyResultBtn.addEventListener('click', copyResult);
            downloadResultBtn.addEventListener('click', downloadResult);

            sepInput.addEventListener('input', function() {
                if (sequences.length > 0 && !splitBtn.disabled) doSplit();
            });
            padMode.addEventListener('change', function() {
                if (sequences.length > 0 && !splitBtn.disabled) doSplit();
            });

            switchInput();
            emptyResult.style.display = 'block';
            resultArea.style.display = 'none';
            splitBtn.disabled = true;
            copyResultBtn.disabled = true;
            downloadResultBtn.disabled = true;
        })();
