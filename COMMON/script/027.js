/* 027 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["027"] = { zh: {"s1":"未解析到有效FASTA序列","s2":"已加载 ","s3":" 条序列","s4":"成功加载 ","s5":" 条序列，已生成默认分组","s6":"已加载 ","s7":" 条序列","s8":"请选择文件","s9":"请粘贴FASTA内容","s10":"请先导入序列","s11":"已重置为默认分组（全部归入default）","s12":"共 ","s13":" 行规则","s14":"请先导入FASTA序列","s15":"请输入分组规则","s16":"规则为空","s17":"未解析到有效分组，请检查格式","s18":"⚠️ 没有序列匹配分组规则，请检查ID是否一致","s19":"✅ 分组完成，","s20":" 个分组，共提取 ","s21":" 条序列","s22":"分组完成，","s23":" 个分组","s24":"<div style=\"display:flex; flex-wrap:wrap; gap:12px 24px;\">\n                        <span><strong>总序列：</strong>","s25":"</span>\n                        <span><strong>已提取：</strong>","s26":"</span>\n                        <span><strong>分组数：</strong>","s27":"</span>\n                        <span style=\"color:#6c757d;\">（未列出的序列已忽略）</span>\n                    </div>\n                    <div style=\"margin-top:6px; display:flex; flex-wrap:wrap; gap:8px;\">","s28":" 条)</span>\n                            </label>\n                            <div>\n                                <button class=\"btn-sm\" data-cat=\"","s29":"')\">下载</button>\n                                <button class=\"btn-sm\" data-cat=\"","s30":"')\">预览</button>\n                            </div>\n                        </div>\n                    ","s31":"点击“预览”查看内容","s32":"无数据","s33":"已下载 ","s34":"分组 \"","s35":"\" 无数据","s36":"\n... (截断)","s37":"请至少选择一个分组","s38":"已下载 ","s39":" 个文件","s40":"已下载 ","s41":" 个文件","s42":"已下载总集合 (","s43":" 条序列)","s44":"已下载总集合 (","s45":" 条序列)","s46":"无匹配序列"}, en: {"s1":"No valid FASTA sequences found","s2":"Loaded ","s3":" sequences","s4":"Successfully loaded ","s5":" sequences, default grouping generated","s6":"Loaded ","s7":" sequences","s8":"Please select a file","s9":"Please paste FASTA content","s10":"Please import sequences first","s11":"Reset to default grouping (all in \"default\")","s12":"","s13":" rules","s14":"Please import FASTA sequences first","s15":"Please enter grouping rules","s16":"Rules are empty","s17":"No valid mappings found, check format","s18":"⚠️ No sequences matched the rules, check IDs","s19":"✅ Grouping complete, ","s20":" groups, ","s21":" sequences extracted","s22":"Grouping complete, ","s23":" groups","s24":"<div style=\"display:flex; flex-wrap:wrap; gap:12px 24px;\">\n                        <span><strong>Total sequences:</strong> ","s25":"</span>\n                        <span><strong>Extracted:</strong> ","s26":"</span>\n                        <span><strong>Groups:</strong> ","s27":"</span>\n                        <span style=\"color:#6c757d;\">(Unlisted sequences ignored)</span>\n                    </div>\n                    <div style=\"margin-top:6px; display:flex; flex-wrap:wrap; gap:8px;\">","s28":" seqs)</span>\n                            </label>\n                            <div>\n                                <button class=\"btn-sm\" data-cat=\"","s29":"')\">Download</button>\n                                <button class=\"btn-sm\" data-cat=\"","s30":"')\">Preview</button>\n                            </div>\n                        </div>\n                    ","s31":"Click \"Preview\" to view content","s32":"No data","s33":"Downloaded ","s34":"Group \"","s35":"\" has no data","s36":"\n... (truncated)","s37":"Please select at least one group","s38":"Downloaded ","s39":" files","s40":"Downloaded ","s41":" files","s42":"Downloaded merged file (","s43":" sequences)","s44":"Downloaded merged file (","s45":" sequences)","s46":"No sequences to merge"} };
/* 027.Fasta_group_extract.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "027");
(function() {
            'use strict';

            const fastaFile = document.getElementById('fastaFile');
            const fastaText = document.getElementById('fastaText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');
            const seqStats = document.getElementById('seqStats');

            const ruleText = document.getElementById('ruleText');
            const resetDefaultBtn = document.getElementById('resetDefaultBtn');
            const classifyBtn = document.getElementById('classifyBtn');
            const classifyTip = document.getElementById('classifyTip');
            const ruleStats = document.getElementById('ruleStats');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultSummary = document.getElementById('resultSummary');
            const fileList = document.getElementById('fileList');
            const previewArea = document.getElementById('previewArea');
            const checkAll = document.getElementById('checkAll');
            const downloadSelectedBtn = document.getElementById('downloadSelectedBtn');
            const downloadMergedBtn = document.getElementById('downloadMergedBtn');
            const resultTip = document.getElementById('resultTip');

            let sequences = [];
            let categoryFileMap = {};
            let categorySeqCount = {};

            function showMsg(el, msg, type) {
                el.innerHTML = `<span class="${type}">${msg}</span>`;
                if ([msgTip, classifyTip, resultTip].includes(el)) {
                    setTimeout(() => { if (el.innerHTML === `<span class="${type}">${msg}</span>`) el.innerHTML = ''; }, 5000);
                }
            }

            function toast(msg) { if (window.showToast) window.showToast(msg); }

            function parseFasta(text) {
                const lines = text.split(/\r?\n/);
                const seqs = [];
                let name = '',
                    seq = '';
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

            function escapeHtml(str) {
                if (!str) return '';
                return str.replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' } [m] || m));
            }

            function loadSequences(text) {
                const parsed = parseFasta(text);
                if (parsed.length === 0) {
                    showMsg(msgTip, __i18nT('s1'), 'error');
                    return false;
                }
                sequences = parsed;
                seqStats.textContent = `${__i18nT('s2')}${sequences.length}${__i18nT('s3')}`;
                const defaultMapping = sequences.map(s => s.id + '\tdefault').join('\n');
                ruleText.value = defaultMapping;
                updateRuleStats();
                classifyBtn.disabled = false;
                clearResults();
                showMsg(msgTip, `${__i18nT('s4')}${sequences.length}${__i18nT('s5')}`, 'success');
                toast(`${__i18nT('s6')}${sequences.length}${__i18nT('s7')}`);
                return true;
            }

            function loadFromFile() {
                const file = fastaFile.files[0];
                if (!file) { showMsg(msgTip, __i18nT('s8'), 'error'); return; }
                const reader = new FileReader();
                reader.onload = e => {
                    fastaText.value = e.target.result;
                    loadSequences(e.target.result);
                };
                reader.readAsText(file);
            }

            function loadFromText() {
                const text = fastaText.value.trim();
                if (!text) { showMsg(msgTip, __i18nT('s9'), 'error'); return; }
                loadSequences(text);
            }

            function loadExample() {
                const exampleFasta = `>seq1_geneA
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAG
>seq2_geneB
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAG
>seq3_rRNA
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAG
>seq4_tRNA
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAG
>seq5_geneA
ATGGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAG`;
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                radio.checked = true;
                fastaFile.disabled = true;
                fastaText.disabled = false;
                fastaText.value = exampleFasta;
                loadSequences(exampleFasta);
            }

            function resetDefaultMapping() {
                if (sequences.length === 0) {
                    showMsg(classifyTip, __i18nT('s10'), 'error');
                    return;
                }
                const defaultMapping = sequences.map(s => s.id + '\tdefault').join('\n');
                ruleText.value = defaultMapping;
                updateRuleStats();
                clearResults();
                showMsg(classifyTip, __i18nT('s11'), 'success');
            }

            function updateRuleStats() {
                const lines = ruleText.value.split(/\r?\n/).filter(l => l.trim() !== '');
                ruleStats.textContent = lines.length ? `${__i18nT('s12')}${lines.length}${__i18nT('s13')}` : '';
            }

            function doClassify() {
                if (sequences.length === 0) {
                    showMsg(classifyTip, __i18nT('s14'), 'error');
                    return;
                }
                const text = ruleText.value.trim();
                if (!text) {
                    showMsg(classifyTip, __i18nT('s15'), 'error');
                    return;
                }
                const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
                if (lines.length === 0) {
                    showMsg(classifyTip, __i18nT('s16'), 'error');
                    return;
                }

                const map = {};
                for (const line of lines) {
                    const parts = line.split(/\t/);
                    if (parts.length < 2) continue;
                    const id = parts[0].trim();
                    const cat = parts.slice(1).join('\t').trim();
                    if (id && cat) map[id] = cat;
                }
                if (Object.keys(map).length === 0) {
                    showMsg(classifyTip, __i18nT('s17'), 'error');
                    return;
                }

                const result = {};
                for (const seq of sequences) {
                    if (map[seq.id] !== undefined) {
                        const cat = map[seq.id];
                        if (!result[cat]) result[cat] = [];
                        result[cat].push(seq);
                    }
                }

                if (Object.keys(result).length === 0) {
                    showMsg(classifyTip, __i18nT('s18'), 'warn');
                    clearResults();
                    return;
                }

                categoryFileMap = {};
                categorySeqCount = {};
                let totalMatched = 0;
                for (const [cat, seqs] of Object.entries(result)) {
                    let fasta = '';
                    for (const s of seqs) {
                        fasta += '>' + s.id + '\n' + s.seq + '\n';
                    }
                    categoryFileMap[cat] = fasta;
                    categorySeqCount[cat] = seqs.length;
                    totalMatched += seqs.length;
                }

                renderResults(result, totalMatched);
                showMsg(classifyTip, `${__i18nT('s19')}${Object.keys(result).length}${__i18nT('s20')}${totalMatched}${__i18nT('s21')}`, 'success');
                toast(`${__i18nT('s22')}${Object.keys(result).length}${__i18nT('s23')}`);
            }

            function renderResults(result, totalMatched) {
                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';

                let summaryHtml =
                    `${__i18nT('s24')}${sequences.length}${__i18nT('s25')}${totalMatched}${__i18nT('s26')}${Object.keys(result).length}${__i18nT('s27')}`;
                for (const [cat, seqs] of Object.entries(result)) {
                    summaryHtml +=
                        `<span style="background:#e8edf2; padding:2px 12px; border-radius:12px;">${escapeHtml(cat)}: ${seqs.length}</span>`;
                }
                summaryHtml += `</div>`;
                resultSummary.innerHTML = summaryHtml;

                let listHtml = '';
                const categories = Object.keys(result).sort();
                for (const cat of categories) {
                    listHtml += `
                        <div class="file-item" style="display:flex; justify-content:space-between; align-items:center; padding:8px 12px; border-bottom:1px solid #f0f4f8;">
                            <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
                                <input type="checkbox" class="file-check" data-cat="${escapeHtml(cat)}">
                                <span style="font-weight:500;">${escapeHtml(cat)}</span>
                                <span style="color:#6c757d; font-size:0.85rem;">(${categorySeqCount[cat]}${__i18nT('s28')}${escapeHtml(cat)}" onclick="downloadSingle('${escapeHtml(cat)}${__i18nT('s29')}${escapeHtml(cat)}" onclick="previewSingle('${escapeHtml(cat)}${__i18nT('s30')}`;
                }
                fileList.innerHTML = listHtml;

                downloadSelectedBtn.disabled = false;
                downloadMergedBtn.disabled = false;
                updateCheckAllState();
                previewArea.textContent = __i18nT('s31');
            }

            function clearResults() {
                categoryFileMap = {};
                categorySeqCount = {};
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                fileList.innerHTML = '';
                resultSummary.innerHTML = '';
                previewArea.textContent = '';
                downloadSelectedBtn.disabled = true;
                downloadMergedBtn.disabled = true;
                checkAll.checked = false;
                resultTip.innerHTML = '';
            }

            function updateCheckAllState() {
                const checks = document.querySelectorAll('.file-check');
                const checked = document.querySelectorAll('.file-check:checked');
                if (checks.length === 0) { checkAll.checked = false;
                    checkAll.indeterminate = false; return; }
                if (checked.length === checks.length) { checkAll.checked = true;
                    checkAll.indeterminate = false; } else if (checked.length === 0) { checkAll.checked = false;
                    checkAll.indeterminate = false; } else { checkAll.checked = false;
                    checkAll.indeterminate = true; }
            }

            function toggleAll() {
                const checked = checkAll.checked;
                document.querySelectorAll('.file-check').forEach(cb => cb.checked = checked);
                updateCheckAllState();
            }

            function downloadFile(content, filename) {
                const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = filename;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            }

            window.downloadSingle = function(cat) {
                const content = categoryFileMap[cat];
                if (!content) { showMsg(resultTip, __i18nT('s32'), 'error'); return; }
                downloadFile(content, cat + '.fasta');
                showMsg(resultTip, `${__i18nT('s33')}${cat}.fasta`, 'success');
            };

            window.previewSingle = function(cat) {
                const content = categoryFileMap[cat];
                if (!content) { previewArea.textContent = `${__i18nT('s34')}${cat}${__i18nT('s35')}`; return; }
                let preview = content;
                if (preview.length > 800) preview = preview.slice(0, 800) + __i18nT('s36');
                previewArea.textContent = `>>> ${cat} <<<\n${preview}`;
            };

            function downloadSelected() {
                const checks = document.querySelectorAll('.file-check:checked');
                if (checks.length === 0) { showMsg(resultTip, __i18nT('s37'), 'error'); return; }
                let count = 0;
                for (const cb of checks) {
                    const cat = cb.dataset.cat;
                    const content = categoryFileMap[cat];
                    if (content) { downloadFile(content, cat + '.fasta');
                        count++; }
                }
                showMsg(resultTip, `${__i18nT('s38')}${count}${__i18nT('s39')}`, 'success');
                toast(`${__i18nT('s40')}${count}${__i18nT('s41')}`);
            }

            function downloadMerged() {
                let merged = '',
                    count = 0;
                for (const [cat, content] of Object.entries(categoryFileMap)) {
                    merged += content;
                    count += categorySeqCount[cat] || 0;
                }
                if (merged) {
                    downloadFile(merged, 'all_matched_sequences.fasta');
                    showMsg(resultTip, `${__i18nT('s42')}${count}${__i18nT('s43')}`, 'success');
                    toast(`${__i18nT('s44')}${count}${__i18nT('s45')}`);
                } else {
                    showMsg(resultTip, __i18nT('s46'), 'error');
                }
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
                classifyBtn.disabled = true;
                seqStats.textContent = '';
                clearResults();
                msgTip.innerHTML = '';
                classifyTip.innerHTML = '';
                ruleText.value = '';
                updateRuleStats();
            };

            fastaFile.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    fastaText.value = ev.target.result;
                    loadSequences(ev.target.result);
                };
                reader.readAsText(file);
            });

            fastaText.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault();
                    loadFromText(); }
            });

            loadBtn.addEventListener('click', function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') loadFromFile();
                else loadFromText();
            });

            exampleBtn.addEventListener('click', loadExample);
            resetDefaultBtn.addEventListener('click', resetDefaultMapping);
            classifyBtn.addEventListener('click', doClassify);
            ruleText.addEventListener('input', updateRuleStats);
            downloadSelectedBtn.addEventListener('click', downloadSelected);
            downloadMergedBtn.addEventListener('click', downloadMerged);

            document.addEventListener('change', function(e) {
                if (e.target.classList.contains('file-check')) updateCheckAllState();
            });
            window.toggleAll = toggleAll;

            sequences = [];
            classifyBtn.disabled = true;
            clearResults();
            document.querySelector('input[name="inputMode"][value="file"]').checked = true;
            switchInput();
            ruleText.value = '';
            updateRuleStats();
        })();
