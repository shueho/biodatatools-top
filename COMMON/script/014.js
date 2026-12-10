/* 014 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["014"] = { zh: {"s1":"命名示例：","s2":"条","s3":"新ID数量（","s4":"）与旧ID数量（","s5":"）不一致","s6":"未解析到有效序列（请检查FASTA格式）","s7":"成功加载 ","s8":" 条序列","s9":"加载 ","s10":" 条序列","s11":"解析失败：","s12":"已锁定，如需修改请点击\"清空所有\"重新导入","s13":"对照表为空，请先导入序列或粘贴新数据","s14":"未检测到有效数据","s15":"某行无效，请确保每行至少有一个ID","s16":"条","s17":"应用成功！共 ","s18":" 条序列","s19":"新ID已应用","s20":"没有可复制的内容","s21":"已复制对照表","s22":"已复制","s23":"已复制对照表","s24":"已复制","s25":"复制失败，请手动复制","s26":"条","s27":"0条","s28":"已清空表格","s29":"0条","s30":"已清空所有数据","s31":"请先应用修改","s32":"已复制FASTA内容","s33":"已复制","s34":"请先应用修改","s35":"已下载renamed_sequences.fasta","s36":"已下载","s37":"请选择文件","s38":"请粘贴FASTA内容","s39":"请先导入序列","s40":"已按当前前缀与位数重新生成对照表"}, en: {"s1":"Naming example: ","s2":" items","s3":"Number of new IDs (","s4":") does not match number of sequences (","s5":").","s6":"No valid FASTA sequences parsed. Please check the format.","s7":"Successfully loaded ","s8":" sequences.","s9":"Loaded ","s10":" sequences.","s11":"Parse failed: ","s12":"Locked. Click \"Clear All\" and re-import to modify.","s13":"Mapping table is empty. Import sequences first.","s14":"No valid data detected.","s15":"Some lines are invalid. Each line must contain at least one ID.","s16":" items","s17":"Applied successfully! ","s18":" sequences.","s19":"New IDs applied.","s20":"Nothing to copy.","s21":"Mapping table copied.","s22":"Copied","s23":"Mapping table copied.","s24":"Copied","s25":"Copy failed. Please copy manually.","s26":" items","s27":"0 items","s28":"Mapping cleared.","s29":"0 items","s30":"All data cleared.","s31":"Please apply changes first.","s32":"FASTA content copied.","s33":"Copied","s34":"Please apply changes first.","s35":"Downloaded renamed_sequences.fasta","s36":"Downloaded","s37":"Please select a file.","s38":"Please paste FASTA content.","s39":"Please import sequences first.","s40":"Mapping regenerated with current prefix and digit width."} };
/* 014.Fasta_rename_by_order.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "014");
(function() {
            'use strict';

            const fastaFile = document.getElementById('fastaFile');
            const fastaText = document.getElementById('fastaText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');

            const prefixInput = document.getElementById('prefixInput');
            const digitsInput = document.getElementById('digitsInput');
            const regenBtn = document.getElementById('regenBtn');
            const ruleHint = document.getElementById('ruleHint');

            const idListText = document.getElementById('idListText');
            const copyIdBtn = document.getElementById('copyIdBtn');
            const applyBtn = document.getElementById('applyBtn');
            const resetBtn = document.getElementById('resetBtn');
            const applyTip = document.getElementById('applyTip');
            const idCount = document.getElementById('idCount');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultFastaPreview = document.getElementById('resultFastaPreview');
            const downloadBtn = document.getElementById('downloadBtn');
            const copyResultBtn = document.getElementById('copyResultBtn');
            const resultTip = document.getElementById('resultTip');

            let rawSequences = [];
            let newFastaContent = '';
            let isLocked = false;
            let userEdited = false;

            function showMsg(el, msg, type) {
                const prefix = type === 'success' ? '✅ ' : (type === 'error' ? '❌ ' : '');
                el.innerHTML = `<span class="${type}">${prefix}${msg}</span>`;
                if (el === msgTip || el === applyTip || el === resultTip) {
                    setTimeout(() => { if (el.innerHTML === `<span class="${type}">${prefix}${msg}</span>`) el.innerHTML = ''; }, 5000);
                }
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function parseFasta(text) {
                const lines = text.split(/\r?\n/);
                const seqs = [];
                let header = '', seq = '';
                for (const line of lines) {
                    const trimmed = line.trim();
                    if (!trimmed) continue;
                    if (trimmed.startsWith('>')) {
                        if (header && seq) seqs.push({ id: header, seq: seq });
                        header = trimmed.slice(1).trim();
                        seq = '';
                    } else {
                        seq += trimmed;
                    }
                }
                if (header && seq) seqs.push({ id: header, seq: seq });
                return seqs;
            }

            function getDigits() {
                const d = parseInt(digitsInput.value, 10);
                return (isNaN(d) || d < 1) ? 1 : d;
            }

            function makeNewId(index) {
                const prefix = prefixInput.value;
                const d = getDigits();
                return prefix + String(index + 1).padStart(d, '0');
            }

            function updateRuleHint() {
                const d = getDigits();
                const p = prefixInput.value;
                const s1 = p + String(1).padStart(d, '0');
                const s2 = p + String(2).padStart(d, '0');
                ruleHint.textContent = __i18nT('s1') + s1 + ', ' + s2 + ', ...';
            }

            function buildMappingList() {
                if (rawSequences.length === 0) return;
                const lines = rawSequences.map((s, i) => s.id + '\t' + makeNewId(i));
                idListText.value = lines.join('\n');
                userEdited = false;
                idCount.textContent = rawSequences.length + __i18nT('s2');
            }

            function extractNewIdFromLine(line) {
                const trimmed = line.trim();
                if (!trimmed) return null;
                const tabParts = trimmed.split('\t');
                if (tabParts.length >= 2) {
                    const v = tabParts.slice(1).join('\t').trim();
                    return v || null;
                }
                const tokens = trimmed.split(/\s+/);
                return tokens[tokens.length - 1];
            }

            function rebuildFasta(newIds) {
                if (rawSequences.length === 0) return null;
                if (newIds.length !== rawSequences.length) {
                    showMsg(applyTip, __i18nT('s3') + newIds.length + __i18nT('s4') + rawSequences.length + __i18nT('s5'), 'error');
                    return null;
                }
                const lines = [];
                for (let i = 0; i < rawSequences.length; i++) {
                    const seq = rawSequences[i];
                    const newId = newIds[i] || seq.id;
                    lines.push('>' + newId);
                    lines.push(seq.seq);
                }
                return lines.join('\n');
            }

            function loadSequences(text) {
                try {
                    const seqs = parseFasta(text);
                    if (seqs.length === 0) {
                        showMsg(msgTip, __i18nT('s6'), 'error');
                        return false;
                    }
                    rawSequences = seqs;

                    isLocked = false;
                    userEdited = false;
                    idListText.disabled = false;
                    applyBtn.disabled = false;

                    buildMappingList();

                    resultArea.style.display = 'none';
                    emptyResult.style.display = 'block';
                    newFastaContent = '';
                    applyTip.innerHTML = '';
                    resultTip.innerHTML = '';

                    showMsg(msgTip, __i18nT('s7') + seqs.length + __i18nT('s8'), 'success');
                    toast(__i18nT('s9') + seqs.length + __i18nT('s10'));
                    return true;
                } catch (e) {
                    showMsg(msgTip, __i18nT('s11') + e.message, 'error');
                    return false;
                }
            }

            function applyNewIds() {
                if (isLocked) {
                    showMsg(applyTip, __i18nT('s12'), 'warn');
                    return;
                }
                const text = idListText.value.trim();
                if (!text) {
                    showMsg(applyTip, __i18nT('s13'), 'error');
                    return;
                }
                const lines = text.split(/\r?\n/).filter(s => s.trim() !== '');
                if (lines.length === 0) {
                    showMsg(applyTip, __i18nT('s14'), 'error');
                    return;
                }

                const newIds = lines.map(line => extractNewIdFromLine(line));
                if (newIds.some(id => id === null)) {
                    showMsg(applyTip, __i18nT('s15'), 'error');
                    return;
                }

                const rebuilt = rebuildFasta(newIds);
                if (rebuilt === null) return;
                newFastaContent = rebuilt;

                isLocked = true;
                idListText.disabled = true;
                applyBtn.disabled = true;
                idCount.textContent = newIds.length + __i18nT('s16');

                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';
                resultFastaPreview.value = newFastaContent;

                showMsg(applyTip, __i18nT('s17') + rawSequences.length + __i18nT('s18'), 'success');
                toast(__i18nT('s19'));
            }

            function copyIds() {
                const text = idListText.value;
                if (!text) {
                    showMsg(applyTip, __i18nT('s20'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).then(() => {
                        showMsg(applyTip, __i18nT('s21'), 'success');
                        toast(__i18nT('s22'));
                    }).catch(() => fallbackCopy(text, applyTip));
                } else {
                    fallbackCopy(text, applyTip);
                }
            }

            function fallbackCopy(text, tipEl) {
                const ta = document.createElement('textarea');
                ta.value = text;
                document.body.appendChild(ta);
                ta.select();
                try {
                    document.execCommand('copy');
                    showMsg(tipEl, __i18nT('s23'), 'success');
                    toast(__i18nT('s24'));
                } catch (e) {
                    showMsg(tipEl, __i18nT('s25'), 'error');
                }
                document.body.removeChild(ta);
            }

            function clearMapping() {
                idListText.value = '';
                idCount.textContent = (rawSequences.length ? rawSequences.length + __i18nT('s26') : __i18nT('s27'));
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                newFastaContent = '';
                isLocked = false;
                userEdited = false;
                idListText.disabled = false;
                applyBtn.disabled = false;
                applyTip.innerHTML = '';
                resultTip.innerHTML = '';
                toast(__i18nT('s28'));
            }

            function resetAll(silent = false) {
                rawSequences = [];
                newFastaContent = '';
                fastaFile.value = '';
                fastaText.value = '';
                idListText.value = '';
                idCount.textContent = __i18nT('s29');
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                isLocked = false;
                userEdited = false;
                idListText.disabled = false;
                applyBtn.disabled = true;
                msgTip.innerHTML = '';
                applyTip.innerHTML = '';
                resultTip.innerHTML = '';
                const radio = document.querySelector('input[name="inputMode"][value="file"]');
                if (radio) radio.checked = true;
                switchInputMode();
                if (!silent) toast(__i18nT('s30'));
            }

            function copyResultFasta() {
                if (!newFastaContent) {
                    showMsg(resultTip, __i18nT('s31'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(newFastaContent).then(() => {
                        showMsg(resultTip, __i18nT('s32'), 'success');
                        toast(__i18nT('s33'));
                    }).catch(() => fallbackCopy(newFastaContent, resultTip));
                } else {
                    fallbackCopy(newFastaContent, resultTip);
                }
            }

            function downloadFasta() {
                if (!newFastaContent) {
                    showMsg(resultTip, __i18nT('s34'), 'error');
                    return;
                }
                const blob = new Blob([newFastaContent], { type: 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'renamed_sequences.fasta';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(resultTip, __i18nT('s35'), 'success');
                toast(__i18nT('s36'));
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

            loadBtn.addEventListener('click', function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    const file = fastaFile.files[0];
                    if (!file) {
                        showMsg(msgTip, __i18nT('s37'), 'error');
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
                        showMsg(msgTip, __i18nT('s38'), 'error');
                        return;
                    }
                    loadSequences(text);
                }
            });

            exampleBtn.addEventListener('click', function() {
                const example = `>gene1_alpha  alpha subunit
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAG
>gene2_beta  beta subunit
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAG
>gene3_gamma  gamma subunit
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAG
>gene4_delta  delta subunit
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAG`;
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                switchInputMode();
                fastaText.value = example;
                loadSequences(example);
            });

            prefixInput.addEventListener('input', function() {
                updateRuleHint();
                if (rawSequences.length > 0 && !userEdited && !isLocked) {
                    buildMappingList();
                }
            });

            digitsInput.addEventListener('input', function() {
                updateRuleHint();
                if (rawSequences.length > 0 && !userEdited && !isLocked) {
                    buildMappingList();
                }
            });

            regenBtn.addEventListener('click', function() {
                if (rawSequences.length === 0) {
                    showMsg(applyTip, __i18nT('s39'), 'error');
                    return;
                }
                isLocked = false;
                idListText.disabled = false;
                applyBtn.disabled = false;
                buildMappingList();
                showMsg(applyTip, __i18nT('s40'), 'success');
            });

            copyIdBtn.addEventListener('click', copyIds);
            applyBtn.addEventListener('click', applyNewIds);
            resetBtn.addEventListener('click', clearMapping);
            downloadBtn.addEventListener('click', downloadFasta);
            copyResultBtn.addEventListener('click', copyResultFasta);

            idListText.addEventListener('input', function() {
                userEdited = true;
            });

            idListText.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    if (!applyBtn.disabled) applyBtn.click();
                }
                if (e.key === 'C' && (e.ctrlKey || e.metaKey) && e.shiftKey) {
                    e.preventDefault();
                    copyIds();
                }
            });

            updateRuleHint();
            resetAll(true);
            switchInputMode();
        })();
