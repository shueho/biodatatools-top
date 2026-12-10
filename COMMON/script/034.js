/* 034 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["034"] = { zh: {"s1":"未解析到有效FASTA序列","s2":"所有序列长度不一致，请确保已比对。","s3":"成功加载 ","s4":" 条序列，长度 ","s5":" bp","s6":"已加载 ","s7":" 条序列","s8":"请选择文件","s9":"请粘贴FASTA内容","s10":"请先导入序列","s11":"未检测到任何变异位点（所有位点均一致）。","s12":"\n... (截断)","s13":"（共 ","s14":" 条序列，变异位点数 ","s15":"，原始长度 ","s16":" bp）","s17":"提取完成，共保留 ","s18":" 个变异位点","s19":"提取完成","s20":"无内容可复制","s21":"已复制FASTA内容","s22":"已复制","s23":"已复制FASTA内容","s24":"已复制","s25":"复制失败，请手动复制","s26":"无内容可下载","s27":"已下载variant_sites.fasta","s28":"已下载","s29":"请选择文件或粘贴数据"}, en: {"s1":"No valid FASTA sequences found.","s2":"Sequences have different lengths. Please align them first.","s3":"Successfully loaded ","s4":" sequences, length ","s5":" bp.","s6":"Loaded ","s7":" sequences.","s8":"Please select a file.","s9":"Please paste FASTA content.","s10":"Please load sequences first.","s11":"No variant sites found (all sites are identical).","s12":"\n... (truncated)","s13":"(","s14":" sequences, ","s15":" variant sites, original length ","s16":" bp)","s17":"Extraction complete. ","s18":" variant sites retained.","s19":"Extraction complete.","s20":"No content to copy.","s21":"FASTA content copied.","s22":"Copied.","s23":"FASTA content copied.","s24":"Copied.","s25":"Copy failed. Please copy manually.","s26":"No content to download.","s27":"Downloaded variant_sites.fasta","s28":"Downloaded.","s29":"Please select a file or paste data."} };
/* 034.Variant_site_extractor.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "034");
(function() {
            'use strict';

            const fastaFile = document.getElementById('fastaFile');
            const fastaText = document.getElementById('fastaText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');

            const removeGapSites = document.getElementById('removeGapSites');
            const extractBtn = document.getElementById('extractBtn');
            const extractMsg = document.getElementById('extractMsg');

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
                if ([msgTip, extractMsg, resultMsg].includes(el)) {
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

            function checkLengths(seqs) {
                if (seqs.length === 0) return true;
                const len = seqs[0].seq.length;
                for (let i = 1; i < seqs.length; i++) {
                    if (seqs[i].seq.length !== len) return false;
                }
                return true;
            }

            function extractVariants(seqs, removeGap) {
                if (seqs.length === 0) return null;
                const seqLen = seqs[0].seq.length;
                const variantPositions = [];

                for (let i = 0; i < seqLen; i++) {
                    const chars = seqs.map(s => s.seq[i]);
                    const unique = new Set(chars);
                    if (unique.size === 1) continue;
                    if (removeGap && chars.includes('-')) continue;
                    variantPositions.push(i);
                }

                if (variantPositions.length === 0) return null;

                const newSeqs = seqs.map(s => {
                    let newSeq = '';
                    for (const pos of variantPositions) {
                        newSeq += s.seq[pos];
                    }
                    return { id: s.id, seq: newSeq };
                });

                return newSeqs;
            }

            function loadData(text) {
                const parsed = parseFasta(text);
                if (parsed.length === 0) {
                    showMsg(msgTip, __i18nT('s1'), 'error');
                    return false;
                }
                if (!checkLengths(parsed)) {
                    showMsg(msgTip, __i18nT('s2'), 'error');
                    return false;
                }
                sequences = parsed;
                showMsg(msgTip, `${__i18nT('s3')}${sequences.length}${__i18nT('s4')}${sequences[0].seq.length}${__i18nT('s5')}`, 'success');
                toast(`${__i18nT('s6')}${sequences.length}${__i18nT('s7')}`);
                extractBtn.disabled = false;
                clearResults();
                return true;
            }

            function loadFromFile() {
                const file = fastaFile.files[0];
                if (!file) { showMsg(msgTip, __i18nT('s8'), 'error'); return; }
                const reader = new FileReader();
                reader.onload = function(e) {
                    fastaText.value = e.target.result;
                    loadData(e.target.result);
                };
                reader.readAsText(file);
            }

            function loadFromText() {
                const text = fastaText.value.trim();
                if (!text) { showMsg(msgTip, __i18nT('s9'), 'error'); return; }
                loadData(text);
            }

            function loadExample() {
                const example = `>seq1
ATGC-AGCTAGCAAGCTAGCTAGATAGCTAGCTAGCTAGGTAGCTAGC-AGCTAGCTAG
>seq2
ATGC-AGCTAGCTAGCTAGCTAGCTAGCTA-CTAGCTGGGTAGCTAGC-AGCTAGCTAG
>seq3
ATGCTAGCTAGCCAGCTAGCTAGATAGCTA-CTAGCTAGATAGCTAGC-AGCTAGCTAG
>seq4
ATGCAAGCTAGCTAGCTAGCTAGATAGCTAGCTAGCTAGATAGCTAGCTAGCTAGCTAG`;
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                switchInput();
                fastaText.value = example;
                loadData(example);
            }

            function doExtract() {
                if (sequences.length === 0) {
                    showMsg(extractMsg, __i18nT('s10'), 'error');
                    return;
                }
                const removeGap = removeGapSites.checked;
                const newSeqs = extractVariants(sequences, removeGap);
                if (!newSeqs) {
                    showMsg(extractMsg, __i18nT('s11'), 'warn');
                    return;
                }

                let fasta = '';
                for (const s of newSeqs) {
                    fasta += '>' + s.id + '\n' + s.seq + '\n';
                }
                currentResult = fasta;

                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';
                const preview = fasta.length > 1000 ? fasta.slice(0, 1000) + __i18nT('s12') : fasta;
                resultBox.textContent = preview;
                resultStats.textContent = `${__i18nT('s13')}${newSeqs.length}${__i18nT('s14')}${newSeqs[0].seq.length}${__i18nT('s15')}${sequences[0].seq.length}${__i18nT('s16')}`;
                copyResultBtn.disabled = false;
                downloadResultBtn.disabled = false;
                showMsg(extractMsg, `${__i18nT('s17')}${newSeqs[0].seq.length}${__i18nT('s18')}`, 'success');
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
                a.download = 'variant_sites.fasta';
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
                extractBtn.disabled = true;
                clearResults();
                msgTip.innerHTML = '';
                extractMsg.innerHTML = '';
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
            extractBtn.addEventListener('click', doExtract);
            copyResultBtn.addEventListener('click', copyResult);
            downloadResultBtn.addEventListener('click', downloadResult);

            removeGapSites.addEventListener('change', function() {
                if (sequences.length > 0 && !extractBtn.disabled) doExtract();
            });

            switchInput();
            emptyResult.style.display = 'block';
            resultArea.style.display = 'none';
            extractBtn.disabled = true;
            copyResultBtn.disabled = true;
            downloadResultBtn.disabled = true;
        })();
