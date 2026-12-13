
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["015"] = { zh: {"s1":"❌ 请先加载序列","s2":"❌ 请指定允许的字符集","s3":"❌ 请指定替换字符","s4":"删除","s5":"替换","s6":"✅ 清洗完成！共处理 ","s7":" 条序列，","s8":" 个字符被","s9":"","s10":"删除","s11":"替换","s12":"✅ 清洗完成","s13":"删除","s14":"总计：","s15":" 条序列，原始总长 ","s16":" bp，清洗后 ","s17":" bp，","s18":" 个字符被处理","s19":"共 ","s20":" 字符","s21":"❌ 未解析到有效FASTA序列","s22":"✅ 成功加载 ","s23":" 条序列","s24":"✅ 已加载 ","s25":" 条序列","s26":"<span class=\"success\">✅ 已读取：","s27":"✅ 文件 ","s28":" 加载成功","s29":"❌ 请选择FASTA文件","s30":"❌ 请粘贴FASTA内容","s31":"❌ 无内容可复制","s32":"✅ 已复制FASTA内容","s33":"✅ 已复制","s34":"✅ 已复制FASTA内容","s35":"✅ 已复制","s36":"❌ 复制失败，请手动复制","s37":"❌ 无内容可下载","s38":"✅ 已下载cleaned_sequences.fasta","s39":"✅ 已下载","s40":"❌ 最短长度不能大于最长长度","s41":"；已按长度范围过滤掉 ","s42":" 条序列","s43":"❌ 所有序列的长度都不在设定范围内"}, en: {"s1":"❌ Please load sequences first.","s2":"❌ Please specify allowed characters.","s3":"❌ Please specify a replacement character.","s4":"Delete","s5":"Replace","s6":"✅ Cleaning complete! Processed ","s7":" sequence(s), ","s8":" character(s) ","s9":".","s10":"deleted","s11":"replaced","s12":"✅ Cleaning complete.","s13":"Delete","s14":"Total: ","s15":" sequence(s), original length ","s16":" bp, cleaned ","s17":" bp, ","s18":" character(s) processed.","s19":"Total ","s20":" characters.","s21":"❌ Failed to parse valid FASTA sequences.","s22":"✅ Successfully loaded ","s23":" sequence(s).","s24":"✅ Loaded ","s25":" sequence(s).","s26":"<span class=\"success\">✅ Loaded: ","s27":"✅ File ","s28":" loaded successfully.","s29":"❌ Please select a FASTA file.","s30":"❌ Please paste FASTA content.","s31":"❌ No content to copy.","s32":"✅ FASTA content copied.","s33":"✅ Copied.","s34":"✅ FASTA content copied.","s35":"✅ Copied.","s36":"❌ Copy failed. Please copy manually.","s37":"❌ No content to download.","s38":"✅ Downloaded cleaned_sequences.fasta.","s39":"✅ Downloaded.","s40":"❌ Minimum length cannot be greater than maximum length.","s41":"; filtered out ","s42":" sequence(s) outside the length range","s43":"❌ All sequences fall outside the specified length range."} };

const __i18nT = window.SITE_I18N.t.bind(null, "015");
(function() {
            'use strict';

            const fastaFile = document.getElementById('fastaFile');
            const fastaText = document.getElementById('fastaText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');

            const presetSelect = document.getElementById('presetSelect');
            const allowedChars = document.getElementById('allowedChars');
            const actionMode = document.getElementById('actionMode');
            const replaceChar = document.getElementById('replaceChar');
            const replaceCharGroup = document.getElementById('replaceCharGroup');
            const minLenInput = document.getElementById('minLen');
            const maxLenInput = document.getElementById('maxLen');
            const stripSpaces = document.getElementById('stripSpaces');
            const stripDigits = document.getElementById('stripDigits');
            const keepStar = document.getElementById('keepStar');
            const keepDash = document.getElementById('keepDash');
            const keepQuestion = document.getElementById('keepQuestion');
            const cleanBtn = document.getElementById('cleanBtn');
            const paramTip = document.getElementById('paramTip');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const statBody = document.getElementById('statBody');
            const statSummary = document.getElementById('statSummary');
            const resultFastaBox = document.getElementById('resultFastaBox');
            const fastaSizeInfo = document.getElementById('fastaSizeInfo');
            const copyResultBtn = document.getElementById('copyResultBtn');
            const downloadResultBtn = document.getElementById('downloadResultBtn');
            const toolbarTip = document.getElementById('toolbarTip');

            let sequences = [];
            let cleanedResult = [];
            let cleanedFasta = '';

            const PRESETS = {
                dna: 'ATCGN',
                dna_degen: 'ATCGNRYSWKMBDHVN',
                rna: 'AUCGN',
                rna_degen: 'AUCGNRYSWKMBDHVN',
                protein: 'ACDEFGHIKLMNPQRSTVWY',
                protein_rare: 'ACDEFGHIKLMNPQRSTVWYUO',
                protein_mix: 'ACDEFGHIKLMNPQRSTVWYBZUO',
                protein_all: 'ACDEFGHIKLMNPQRSTVWYBZXUO',
            };

            function updateAllowedChars() {
                const val = presetSelect.value;
                if (val === 'custom') {
                    allowedChars.disabled = false;
                } else {
                    allowedChars.value = PRESETS[val] || 'ATCGN';
                    allowedChars.disabled = true;
                }
            }

            presetSelect.addEventListener('change', updateAllowedChars);

            actionMode.addEventListener('change', function() {
                replaceCharGroup.style.display = this.value === 'replace' ? 'inline' : 'none';
            });

            replaceCharGroup.style.display = 'inline';
            updateAllowedChars();

            function showMsg(el, msg, type) {
                el.innerHTML = `<span class="${type}">${msg}</span>`;
                if (el === msgTip || el === paramTip || el === toolbarTip) {
                    setTimeout(() => { if (el.innerHTML === `<span class="${type}">${msg}</span>`) el.innerHTML = ''; }, 5000);
                }
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function escapeHtml(str) {
                if (!str) return '';
                return str.replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m] || m));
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

                        name = trimmed.slice(1).trim() || 'Unnamed';
                        seq = '';
                    } else {
                        seq += trimmed;
                    }
                }
                if (name && seq) seqs.push({ name, seq });
                return seqs;
            }

            function wrapSequence(seq, width) {
                width = width || 60;
                const chunks = [];
                for (let i = 0; i < seq.length; i += width) {
                    chunks.push(seq.substring(i, i + width));
                }
                return chunks.join('\n');
            }

            function cleanSequence(seq, allowedStr, action, replChar, stripSpacesFlag, stripDigitsFlag, keepStarFlag, keepDashFlag, keepQuestionFlag) {
                let working = seq;
                if (stripSpacesFlag) {
                    working = working.replace(/\s/g, '');
                }
                if (stripDigitsFlag) {
                    working = working.replace(/[0-9]/g, '');
                }

                const allowedSet = new Set(allowedStr.toUpperCase().split(''));
                if (keepStarFlag) {
                    allowedSet.add('*');
                }
                if (keepDashFlag) {
                    allowedSet.add('-');
                }
                if (keepQuestionFlag) {
                    allowedSet.add('?');
                }

                let clean = '';
                let processed = 0;
                for (let i = 0; i < working.length; i++) {
                    const ch = working[i];
                    const upper = ch.toUpperCase();
                    if (allowedSet.has(upper) || (keepStarFlag && ch === '*') || (keepDashFlag && ch === '-') || (keepQuestionFlag && ch === '?')){
                        clean += ch;
                    } else {
                        processed++;
                        if (action === 'replace') clean += replChar;
                    }
                }
                return { cleanSeq: clean, processed };
            }

            function runClean() {
                if (sequences.length === 0) {
                    showMsg(paramTip, __i18nT('s1'), 'error');
                    return;
                }

                const allowed = allowedChars.value.trim().toUpperCase().replace(/\s/g, '');
                if (!allowed) {
                    showMsg(paramTip, __i18nT('s2'), 'error');
                    return;
                }

                const action = actionMode.value;
                let replChar = replaceChar.value.trim();
                if (action === 'replace') {
                    if (!replChar) { showMsg(paramTip, __i18nT('s3'), 'error'); return; }
                    replChar = replChar[0];
                } else {
                    replChar = '';
                }

                const minRaw = minLenInput.value.trim();
                const maxRaw = maxLenInput.value.trim();
                const minLenVal = minRaw === '' ? null : Math.max(0, parseInt(minRaw, 10));
                const maxLenVal = maxRaw === '' ? null : Math.max(0, parseInt(maxRaw, 10));
                if (minLenVal !== null && maxLenVal !== null && minLenVal > maxLenVal) {
                    showMsg(paramTip, __i18nT('s40'), 'error');
                    return;
                }

                const stripSpacesFlag = stripSpaces.checked;
                const stripDigitsFlag = stripDigits.checked;
                const keepStarFlag = keepStar.checked;
                const keepDashFlag = keepDash.checked;
                const keepQuestionFlag = keepQuestion.checked;

                cleanedResult = [];
                let totalOrig = 0, totalClean = 0, totalProcessed = 0, filteredCount = 0;
                for (const seqItem of sequences) {
                    const origLen = seqItem.seq.length;
                    const { cleanSeq, processed } = cleanSequence(seqItem.seq, allowed, action, replChar,
                        stripSpacesFlag, stripDigitsFlag, keepStarFlag, keepDashFlag, keepQuestionFlag);
                    const cleanLen = cleanSeq.length;
                    if ((minLenVal !== null && cleanLen < minLenVal) ||
                        (maxLenVal !== null && cleanLen > maxLenVal)) {
                        filteredCount++;
                        continue;
                    }
                    totalOrig += origLen;
                    totalClean += cleanLen;
                    totalProcessed += processed;
                    cleanedResult.push({
                        name: seqItem.name,
                        origLen,
                        cleanLen,
                        processed,
                        action: action === 'delete' ? __i18nT('s4') : __i18nT('s5'),
                        cleanSeq
                    });
                }

                let fastaLines = [];
                for (const r of cleanedResult) {
                    fastaLines.push('>' + r.name);
                    fastaLines.push(r.cleanSeq);
                }
                cleanedFasta = fastaLines.join('\n');

                renderResults();
                if (cleanedResult.length === 0) {
                    showMsg(paramTip, __i18nT('s43'), 'error');
                    return;
                }
                const filterNote = filteredCount > 0 ? `${__i18nT('s41')}${filteredCount}${__i18nT('s42')}` : '';
                showMsg(paramTip, `${__i18nT('s6')}${cleanedResult.length}${__i18nT('s7')}${totalProcessed}${__i18nT('s8')}${action === 'delete' ? __i18nT('s10') : __i18nT('s11')}${__i18nT('s9')}${filterNote}`, 'success');
                toast(__i18nT('s12'));
            }

            function renderResults() {
                if (cleanedResult.length === 0) {
                    resultArea.style.display = 'none';
                    emptyResult.style.display = 'block';
                    return;
                }
                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';
                copyResultBtn.disabled = false;
                downloadResultBtn.disabled = false;

                let tbody = '';
                let totalOrig = 0, totalClean = 0, totalProcessed = 0;
                for (const r of cleanedResult) {
                    totalOrig += r.origLen;
                    totalClean += r.cleanLen;
                    totalProcessed += r.processed;
                    const badgeClass = r.action === __i18nT('s13') ? 'badge-delete' : 'badge-replace';
                    tbody += `<tr>
                        <td style="text-align:left; max-width:200px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;" title="${escapeHtml(r.name)}">${escapeHtml(r.name)}</td>
                        <td>${r.origLen}</td>
                        <td>${r.cleanLen}</td>
                        <td>${r.processed}</td>
                        <td><span class="badge-process ${badgeClass}">${r.action}</span></td>
                    </tr>`;
                }
                statBody.innerHTML = tbody;
                statSummary.textContent =
                    `${__i18nT('s14')}${cleanedResult.length}${__i18nT('s15')}${totalOrig}${__i18nT('s16')}${totalClean}${__i18nT('s17')}${totalProcessed}${__i18nT('s18')}`;


                resultFastaBox.textContent = cleanedFasta;
                fastaSizeInfo.textContent = `${__i18nT('s19')}${cleanedFasta.length}${__i18nT('s20')}`;
            }

            function loadSequences(text) {
                const parsed = parseFasta(text);
                if (parsed.length === 0) {
                    showMsg(msgTip, __i18nT('s21'), 'error');
                    return;
                }
                sequences = parsed;
                cleanBtn.disabled = false;
                showMsg(msgTip, `${__i18nT('s22')}${sequences.length}${__i18nT('s23')}`, 'success');
                toast(`${__i18nT('s24')}${sequences.length}${__i18nT('s25')}`);
                cleanedResult = [];
                cleanedFasta = '';
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                copyResultBtn.disabled = true;
                downloadResultBtn.disabled = true;
                toolbarTip.innerHTML = '';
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
                cleanedResult = [];
                cleanedFasta = '';
                cleanBtn.disabled = true;
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                copyResultBtn.disabled = true;
                downloadResultBtn.disabled = true;
                msgTip.innerHTML = '';
                paramTip.innerHTML = '';
                toolbarTip.innerHTML = '';
            };

            fastaFile.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    fastaText.value = ev.target.result;
                    msgTip.innerHTML = `${__i18nT('s26')}${file.name}</span>`;
                    toast(`${__i18nT('s27')}${file.name}${__i18nT('s28')}`);
                    loadSequences(ev.target.result);
                };
                reader.readAsText(file);
            });

            fastaText.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    const text = fastaText.value.trim();
                    if (text) loadSequences(text);
                }
            });

            loadBtn.addEventListener('click', function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    if (!fastaFile.files || fastaFile.files.length === 0) {
                        showMsg(msgTip, __i18nT('s29'), 'error');
                        return;
                    }
                } else {
                    const text = fastaText.value.trim();
                    if (!text) { showMsg(msgTip, __i18nT('s30'), 'error'); return; }
                    loadSequences(text);
                }
            });

            exampleBtn.addEventListener('click', function() {
                const example =
                    `>seq1_alpha  alpha subunit
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAG
>seq2_beta  with Ns and spaces
ATGGCT AGC N TAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAG
>seq3_gamma  with digits 123
atggctagctagctagctag123ctagctagctagctagctagctagctagctagctag
>seq4_delta  with invalid * and rare U
ATGGCTAGCTAGCTAGCTAG*CTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGUAG
>seq5_epsilon  with gaps and tabs
ATGGCTAGCTAGCTAGCTAGCTAGCTAG	CTAGCTAGCTAGCTAGCTAGCTAGCTAG---`;
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                window.switchInput();
                fastaText.value = example;
                loadSequences(example);
            });

            cleanBtn.addEventListener('click', runClean);

            copyResultBtn.addEventListener('click', function() {
                if (!cleanedFasta) { showMsg(toolbarTip, __i18nT('s31'), 'error'); return; }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(cleanedFasta)
                        .then(() => { showMsg(toolbarTip, __i18nT('s32'), 'success');
                            toast(__i18nT('s33')); })
                        .catch(() => fallbackCopy(cleanedFasta));
                } else {
                    fallbackCopy(cleanedFasta);
                }
            });

            function fallbackCopy(text) {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.left = '-9999px';
                document.body.appendChild(ta);
                ta.select();
                try {
                    document.execCommand('copy');
                    showMsg(toolbarTip, __i18nT('s34'), 'success');
                    toast(__i18nT('s35'));
                } catch (e) {
                    showMsg(toolbarTip, __i18nT('s36'), 'error');
                }
                document.body.removeChild(ta);
            }

            downloadResultBtn.addEventListener('click', function() {
                if (!cleanedFasta) { showMsg(toolbarTip, __i18nT('s37'), 'error'); return; }
                const blob = new Blob([cleanedFasta], { type: 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'cleaned_sequences.fasta';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(toolbarTip, __i18nT('s38'), 'success');
                toast(__i18nT('s39'));
            });

            window.switchInput();
            cleanBtn.disabled = true;
            resultArea.style.display = 'none';
            emptyResult.style.display = 'block';
            copyResultBtn.disabled = true;
            downloadResultBtn.disabled = true;
            updateAllowedChars();
            actionMode.dispatchEvent(new Event('change'));
        })();
