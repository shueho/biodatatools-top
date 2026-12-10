/* 012 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["012"] = { zh: {"s1":"<span class=\"success\">已切换：","s2":"❌ 请先上传文件或粘贴FASTA内容","s3":"❌ 未解析到有效FASTA序列","s4":"✅ 成功加载 ","s5":" 条序列","s6":"✅ 已加载 ","s7":" 条序列","s8":"序列长度不足3，无完整密码子","s9":"中间终止密码子 \"","s10":"\" 位于第 ","s11":" 个密码子，后面还有 ","s12":" 个碱基","s13":"无有效密码子（可能全部为终止）","s14":"❌ 请先加载序列","s15":"❌ 请至少输入一个有效的终止密码子（三个字母）","s16":"⚠️ 计算完成，","s17":" 个基因存在终止密码子错误","s18":"✅ 计算完成，","s19":" 个基因全部处理","s20":"✅ 计算完成","s21":"基因名称","s22":" <span class=\"error-badge\">[错误]</span></td>","s23":"共 ","s24":" 个基因，成功 ","s25":" 个","s26":"❌ 错误 ","s27":" 个","s28":"基因名称","s29":"错误","s30":"错误","s31":"错误","s32":"错误","s33":"错误","s34":"错误","s35":"错误","s36":"❌ 无数据","s37":"✅ 已复制","s38":"✅ 已复制","s39":"✅ 已复制","s40":"✅ 已复制","s41":"❌ 复制失败","s42":"❌ 无数据","s43":"✅ CSV已导出","s44":"✅ CSV已导出","s45":"<span class=\"success\">✅ 已读取：","s46":"✅ 文件 ","s47":" 加载成功"}, en: {"s1":"<span class=\"success\">Switched to: ","s2":"❌ Please upload a file or paste FASTA content first.","s3":"❌ No valid FASTA sequences found.","s4":"✅ Successfully loaded ","s5":" sequence(s).","s6":"✅ Loaded ","s7":" sequence(s).","s8":"Sequence length is less than 3, no complete codon found.","s9":"Internal stop codon \"","s10":"\" at position ","s11":", with ","s12":" remaining bases.","s13":"No valid codons (all are stop codons?).","s14":"❌ Please load sequences first.","s15":"❌ Please enter at least one valid stop codon (three letters).","s16":"⚠️ Calculation completed, ","s17":" gene(s) have stop codon errors.","s18":"✅ Calculation completed, all ","s19":" gene(s) processed.","s20":"✅ Calculation completed.","s21":"Gene Name","s22":" <span class=\"error-badge\">[Error]</span></td>","s23":"Total ","s24":" gene(s), ","s25":" successful.","s26":"❌ ","s27":" error(s)","s28":"Gene Name","s29":"Error","s30":"Error","s31":"Error","s32":"Error","s33":"Error","s34":"Error","s35":"Error","s36":"❌ No data.","s37":"✅ Copied.","s38":"✅ Copied.","s39":"✅ Copied.","s40":"✅ Copied.","s41":"❌ Copy failed.","s42":"❌ No data.","s43":"✅ CSV exported.","s44":"✅ CSV exported.","s45":"<span class=\"success\">✅ Loaded: ","s46":"✅ File ","s47":" loaded successfully."} };
/* 012.CodonW_indices.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "012");
(function() {
            'use strict';

            const fastaFile = document.getElementById('fastaFile');
            const fastaText = document.getElementById('fastaText');
            const msgTip = document.getElementById('msgTip');
            const loadBtn = document.getElementById('loadBtn');
            const seqPreviewWrap = document.getElementById('seqPreviewWrap');
            const seqCount = document.getElementById('seqCount');

            const codonTableSel = document.getElementById('codonTableSel');
            const stopCodonInput = document.getElementById('stopCodonInput');
            const keepStop = document.getElementById('keepStop');
            const runBtn = document.getElementById('runBtn');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultHead = document.getElementById('resultHead');
            const resultBody = document.getElementById('resultBody');
            const rowCount = document.getElementById('rowCount');
            const errorSummary = document.getElementById('errorSummary');
            const copyResultBtn = document.getElementById('copyResultBtn');
            const exportCsvBtn = document.getElementById('exportCsvBtn');
            const toolbarTip = document.getElementById('toolbarTip');

            let sequences = [];
            let results = [];
            let currentCodonTable = {};
            let currentStopCodons = [];

            function getAADegeneracy(codonTable) {
                const deg = {};
                const bases = ['U', 'C', 'A', 'G'];
                for (let b1 of bases) {
                    for (let b2 of bases) {
                        for (let b3 of bases) {
                            const codon = b1 + b2 + b3;
                            const aa = codonTable[codon] || 'X';
                            if (aa === 'TER' || aa === '*') continue;
                            if (!deg[aa]) deg[aa] = 0;
                            deg[aa]++;
                        }
                    }
                }
                return deg;
            }

            function showMsg(el, msg, type) {
                el.innerHTML = `<span class="${type}">${msg}</span>`;
                if (el === msgTip || el === toolbarTip) {
                    setTimeout(() => { if (el === msgTip) el.innerHTML = ''; }, 5000);
                }
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function escapeHtml(str) {
                if (!str) return '';
                return str.replace(/[&<>"]/g, function(m) {
                    if (m === '&') return '&amp;';
                    if (m === '<') return '&lt;';
                    if (m === '>') return '&gt;';
                    if (m === '"') return '&quot;';
                    return m;
                });
            }

            function initCodonSelect() {
                codonTableSel.innerHTML = '';
                for (const id in TABLE_ID_NAME_MAP) {
                    const opt = document.createElement('option');
                    opt.value = id;
                    opt.textContent = TABLE_ID_NAME_MAP[id];
                    codonTableSel.appendChild(opt);
                }
                const initId = Number(codonTableSel.value);
                updateStopFromTable(initId);
                currentCodonTable = getCodonTable(initId);
            }

            function updateStopFromTable(tableId) {
                const table = getCodonTable(tableId);
                const stops = [];
                for (const [codon, aa] of Object.entries(table)) {
                    if (aa === 'TER' || aa === '*') stops.push(codon);
                }
                currentStopCodons = stops;
                stopCodonInput.value = stops.join(',');
                currentCodonTable = table;
            }

            codonTableSel.addEventListener('change', function() {
                const id = Number(this.value);
                updateStopFromTable(id);
                document.getElementById('tableViewTip').innerHTML = `${__i18nT('s1')}${getTableName(id)}</span>`;
            });

            function parseFasta(text) {
                const lines = text.split(/\r?\n/);
                const seqs = [];
                let name = '',
                    seq = '';
                for (const line of lines) {
                    const trimmed = line.trim();
                    if (!trimmed) continue;
                    if (trimmed.startsWith('>')) {
                        if (name && seq) seqs.push({ name, seq });
                        name = trimmed.slice(1).trim().split(/\s+/)[0] || 'Unnamed';
                        seq = '';
                    } else {
                        seq += trimmed;
                    }
                }
                if (name && seq) seqs.push({ name, seq });
                return seqs;
            }

            function loadSequences() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                let text = (mode === 'file') ? fastaText.value : fastaText.value;
                if (!text.trim()) {
                    showMsg(msgTip, __i18nT('s2'), 'error');
                    return;
                }
                const parsed = parseFasta(text);
                if (parsed.length === 0) {
                    showMsg(msgTip, __i18nT('s3'), 'error');
                    return;
                }
                sequences = parsed;
                seqCount.textContent = sequences.length;
                seqPreviewWrap.style.display = 'block';
                showMsg(msgTip, `${__i18nT('s4')}${sequences.length}${__i18nT('s5')}`, 'success');
                toast(`${__i18nT('s6')}${sequences.length}${__i18nT('s7')}`);
                runBtn.disabled = false;
                clearResults();
            }

            function computeIndices(seq, stopCodons, keepStopFlag, codonTable) {
                let rna = seq.toUpperCase().replace(/T/g, 'U');
                const len = rna.length;
                const codons = [];
                for (let i = 0; i + 3 <= len; i += 3) {
                    codons.push(rna.substring(i, i + 3));
                }
                const totalCodons = codons.length;
                if (totalCodons === 0) {
                    return { error: __i18nT('s8') };
                }

                const stopSet = new Set(stopCodons);
                let stopPositions = [];
                for (let i = 0; i < codons.length; i++) {
                    if (stopSet.has(codons[i])) {
                        stopPositions.push(i);
                    }
                }
                let error = null;
                let validCodons = [];
                if (stopPositions.length > 0) {
                    const firstStop = stopPositions[0];
                    if (firstStop * 3 + 3 < len) {
                        error = `${__i18nT('s9')}${codons[firstStop]}${__i18nT('s10')}${firstStop+1}${__i18nT('s11')}${len - (firstStop*3 + 3)}${__i18nT('s12')}`;
                        return { error };
                    }
                    if (keepStopFlag) {
                        validCodons = codons.slice();
                    } else {
                        validCodons = codons.slice(0, firstStop);
                    }
                } else {
                    validCodons = codons.slice();
                }
                if (validCodons.length === 0) {
                    return { error: __i18nT('s13') };
                }

                const nnaa = {};
                const codonCounts = {};
                for (const codon of validCodons) {
                    let aa = codonTable[codon];
                    if (aa === undefined) aa = 'X';
                    if (!nnaa[aa]) nnaa[aa] = 0;
                    nnaa[aa]++;
                    if (!codonCounts[codon]) codonCounts[codon] = 0;
                    codonCounts[codon]++;
                }

                const aaDegeneracy = getAADegeneracy(codonTable);

                const bases_s = { U: 0, C: 0, A: 0, G: 0 };
                for (const codon of validCodons) {
                    let aa = codonTable[codon];
                    if (aa === undefined || aa === 'TER' || aa === '*') continue;
                    if (aaDegeneracy[aa] && aaDegeneracy[aa] > 1) {
                        const third = codon[2];
                        bases_s[third] = (bases_s[third] || 0) + 1;
                    }
                }

                const cb = { U: 0, C: 0, A: 0, G: 0 };
                for (const [aa, total] of Object.entries(nnaa)) {
                    if (aa === 'TER' || aa === '*' || aa === 'X') continue;
                    if (!aaDegeneracy[aa] || aaDegeneracy[aa] <= 1) continue;
                    const availableBases = new Set();
                    const bases = ['U', 'C', 'A', 'G'];
                    for (let b1 of bases) {
                        for (let b2 of bases) {
                            for (let b3 of bases) {
                                const codon = b1 + b2 + b3;
                                if (codonTable[codon] === aa) {
                                    availableBases.add(b3);
                                }
                            }
                        }
                    }
                    for (const b of availableBases) {
                        cb[b] += total;
                    }
                }

                const T3s = cb.U > 0 ? bases_s.U / cb.U : 0;
                const C3s = cb.C > 0 ? bases_s.C / cb.C : 0;
                const A3s = cb.A > 0 ? bases_s.A / cb.A : 0;
                const G3s = cb.G > 0 ? bases_s.G / cb.G : 0;

                let synonTotal = 0;
                let synonGC = 0;
                for (const codon of validCodons) {
                    let aa = codonTable[codon];
                    if (aa === undefined || aa === 'TER' || aa === '*') continue;
                    if (aaDegeneracy[aa] && aaDegeneracy[aa] > 1) {
                        synonTotal++;
                        if (codon[2] === 'G' || codon[2] === 'C') synonGC++;
                    }
                }
                const GC3s = synonTotal > 0 ? synonGC / synonTotal : 0;

                let totalBasesGC = 0,
                    totalBasesAll = 0;
                let codonsForGC = validCodons;
                if (!keepStopFlag) {
                    codonsForGC = validCodons.filter(c => !stopSet.has(c));
                }
                for (const codon of codonsForGC) {
                    for (const base of codon) {
                        if (base === 'G' || base === 'C') totalBasesGC++;
                        totalBasesAll++;
                    }
                }
                const GC = totalBasesAll > 0 ? totalBasesGC / totalBasesAll : 0;

                const fold = new Array(9).fill(0);
                const totb = new Array(9).fill(0);
                const numaa = new Array(9).fill(0);

                const aaSet = new Set();
                for (const [codon, aa] of Object.entries(codonTable)) {
                    if (aa !== 'TER' && aa !== '*') {
                        aaSet.add(aa);
                    }
                }
                for (const aa of aaSet) {
                    const total = nnaa[aa] || 0; 
                    const deg = aaDegeneracy[aa] || 0;
                    if (deg === 0) continue; 
                    fold[deg]++; 

                    if (total <= 1) continue;

                    let s2 = 0;
                    for (const codon of Object.keys(codonCounts)) {
                        if (codonTable[codon] === aa) {
                            const count = codonCounts[codon] || 0;
                            if (count > 0) {
                                const p = count / total;
                                s2 += p * p;
                            }
                        }
                    }
                    const bb = (total * s2 - 1) / (total - 1);
                    if (bb > 0.0000001) {
                        totb[deg] += bb;
                        numaa[deg]++;
                    }
                }

                let enc_tot = fold[1]; 
                let error_t = false;

                for (let z = 2; z <= 8; z++) {
                    if (fold[z] > 0) {
                        let aver = 0;
                        if (numaa[z] > 0 && totb[z] > 0) {
                            aver = totb[z] / numaa[z];
                        } else if (z === 3 && numaa[2] > 0 && numaa[4] > 0 && fold[z] === 1) {
                            const avg2 = totb[2] / numaa[2];
                            const avg4 = totb[4] / numaa[4];
                            aver = (avg2 + avg4) * 0.5;
                        } else {
                            error_t = true;
                            break;
                        }
                        if (aver > 0) {
                            enc_tot += fold[z] / aver;
                        } else {
                            error_t = true;
                            break;
                        }
                    }
                }

                if (error_t) {
                    return {
                        T3s,
                        C3s,
                        A3s,
                        G3s,
                        GC3s,
                        GC,
                        Nc: null,
                        ncError: true,
                        error: null
                    };
                }

                if (enc_tot > 61) enc_tot = 61;

                return {
                    T3s,
                    C3s,
                    A3s,
                    G3s,
                    GC3s,
                    GC,
                    Nc: enc_tot,
                    ncError: false,
                    error: null
                };
            }

            function runAnalysis() {
                if (sequences.length === 0) {
                    showMsg(msgTip, __i18nT('s14'), 'error');
                    return;
                }

                const stopStr = stopCodonInput.value.trim().toUpperCase();
                const stopCodons = stopStr.split(/[,，\s]+/)
                    .filter(s => s.length === 3)
                    .map(c => c.replace(/T/g, 'U'));

                if (stopCodons.length === 0) {
                    showMsg(msgTip, __i18nT('s15'), 'error');
                    return;
                }

                const keepStopFlag = keepStop.checked;
                const codonTable = currentCodonTable;

                results = [];
                let errorCount = 0;
                for (const seqItem of sequences) {
                    const result = computeIndices(seqItem.seq, stopCodons, keepStopFlag, codonTable);
                    if (result.error) {
                        errorCount++;
                        results.push({
                            name: seqItem.name,
                            error: result.error,
                            ncError: false,
                            T3s: null,
                            C3s: null,
                            A3s: null,
                            G3s: null,
                            GC3s: null,
                            GC: null,
                            Nc: null
                        });
                    } else {
                        results.push({
                            name: seqItem.name,
                            error: null,
                            ncError: result.ncError || false,
                            T3s: result.T3s,
                            C3s: result.C3s,
                            A3s: result.A3s,
                            G3s: result.G3s,
                            GC3s: result.GC3s,
                            GC: result.GC,
                            Nc: result.Nc  
                        });
                    }
                }

                renderResults();
                runBtn.disabled = false;
                if (errorCount > 0) {
                    showMsg(msgTip, `${__i18nT('s16')}${errorCount}${__i18nT('s17')}`, 'warn');
                } else {
                    showMsg(msgTip, `${__i18nT('s18')}${results.length}${__i18nT('s19')}`, 'success');
                    toast(__i18nT('s20'));
                }
                copyResultBtn.disabled = false;
                exportCsvBtn.disabled = false;
            }

            function renderResults() {
                if (results.length === 0) {
                    resultArea.style.display = 'none';
                    emptyResult.style.display = 'block';
                    return;
                }

                emptyResult.style.display = 'none';
                resultArea.style.display = 'block';

                const headers = [__i18nT('s21'), 'T3s', 'C3s', 'A3s', 'G3s', 'Nc', 'GC3s', 'GC'];
                let thead = '<tr>';
                for (const h of headers) thead += `<th>${h}</th>`;
                thead += '</tr>';
                resultHead.innerHTML = thead;

                let tbody = '';
                let errorCount = 0;
                for (const r of results) {
                    if (r.error) {
                        errorCount++;
                        tbody += `<tr class="error-row">`;
                        tbody += `<td class="gene-name">${escapeHtml(r.name)}${__i18nT('s22')}`;
                        tbody += `<td colspan="${headers.length - 1}" class="error-msg">❌ ${escapeHtml(r.error)}</td>`;
                        tbody += '</tr>';
                        continue;
                    }
                    tbody += `<tr>`;
                    tbody += `<td class="gene-name">${escapeHtml(r.name)}</td>`;
                    tbody += `<td class="num">${r.T3s.toFixed(4)}</td>`;
                    tbody += `<td class="num">${r.C3s.toFixed(4)}</td>`;
                    tbody += `<td class="num">${r.A3s.toFixed(4)}</td>`;
                    tbody += `<td class="num">${r.G3s.toFixed(4)}</td>`;
                    tbody += `<td class="num">${r.Nc !== null ? r.Nc.toFixed(2) : '-'}</td>`;
                    tbody += `<td class="num">${r.GC3s.toFixed(4)}</td>`;
                    tbody += `<td class="num">${(r.GC * 100).toFixed(2)}%</td>`;
                    tbody += '</tr>';
                }

                resultBody.innerHTML = tbody;
                const totalOk = results.filter(r => !r.error).length;
                rowCount.textContent = `${__i18nT('s23')}${results.length}${__i18nT('s24')}${totalOk}${__i18nT('s25')}`;
                if (errorCount > 0) {
                    errorSummary.textContent = `${__i18nT('s26')}${errorCount}${__i18nT('s27')}`;
                } else {
                    errorSummary.textContent = '';
                }
            }

            function clearResults() {
                results = [];
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                copyResultBtn.disabled = true;
                exportCsvBtn.disabled = true;
                toolbarTip.innerHTML = '';
                errorSummary.textContent = '';
            }

            function getDataRows() {
                const rows = [];
                const header = [__i18nT('s28'), 'T3s', 'C3s', 'A3s', 'G3s', 'Nc', 'GC3s', 'GC(%)'];
                rows.push(header);

                for (const r of results) {
                    const row = [];
                    row.push(r.name);
                    if (r.error) {
                        row.push(__i18nT('s29'), __i18nT('s30'), __i18nT('s31'), __i18nT('s32'), __i18nT('s33'), __i18nT('s34'), __i18nT('s35'));
                    } else {
                        row.push(r.T3s.toFixed(4), r.C3s.toFixed(4), r.A3s.toFixed(4), r.G3s.toFixed(4));
                        row.push(r.Nc !== null ? r.Nc.toFixed(2) : 'NA');
                        row.push(r.GC3s.toFixed(4), (r.GC * 100).toFixed(2) + '%');
                    }
                    rows.push(row);
                }
                return rows;
            }

            function copyResult() {
                if (results.length === 0) {
                    showMsg(toolbarTip, __i18nT('s36'), 'error');
                    return;
                }
                const rows = getDataRows();
                const content = rows.map(row => row.join('\t')).join('\n');
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(content).then(() => {
                        showMsg(toolbarTip, __i18nT('s37'), 'success');
                        toast(__i18nT('s38'));
                    }).catch(() => fallbackCopy(content));
                } else {
                    fallbackCopy(content);
                }
            }

            function fallbackCopy(text) {
                const ta = document.createElement('textarea');
                ta.value = text;
                document.body.appendChild(ta);
                ta.select();
                try {
                    document.execCommand('copy');
                    showMsg(toolbarTip, __i18nT('s39'), 'success');
                    toast(__i18nT('s40'));
                } catch (e) {
                    showMsg(toolbarTip, __i18nT('s41'), 'error');
                }
                document.body.removeChild(ta);
            }

            function exportCSV() {
                if (results.length === 0) {
                    showMsg(toolbarTip, __i18nT('s42'), 'error');
                    return;
                }
                const rows = getDataRows();
                const content = bdtToCSV(rows);
                const blob = new Blob(['\uFEFF' + content], { type: 'text/csv;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'codonw_indices.csv';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(toolbarTip, __i18nT('s43'), 'success');
                toast(__i18nT('s44'));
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
                seqCount.textContent = '0';
                seqPreviewWrap.style.display = 'none';
                runBtn.disabled = true;
                clearResults();
                msgTip.innerHTML = '';
            };

            fastaFile.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    fastaText.value = ev.target.result;
                    msgTip.innerHTML = `${__i18nT('s45')}${file.name}</span>`;
                    toast(`${__i18nT('s46')}${file.name}${__i18nT('s47')}`);
                    const parsed = parseFasta(ev.target.result);
                    if (parsed.length > 0) {
                        sequences = parsed;
                        seqCount.textContent = sequences.length;
                        seqPreviewWrap.style.display = 'block';
                        runBtn.disabled = false;
                        clearResults();
                    }
                };
                reader.readAsText(file);
            });

            fastaText.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    loadSequences();
                }
            });

            const EXAMPLE_FASTA = `>gene1 COX1
ATGAGAGCTTCGTCGCTTTGCCGAGATCCCGGATGCTCGTGCGGCCAGTACAAATTTGAGAAATCC
ATGGACCATAGCGGGTGCTGGGCGGGCAATGGCTGGGAGTTCAACCCTCGATTTATCGATCAGTGG
CACATCCCGACTTTAGCCATGCATACTCGTGGCCCACGATGCTTTGCACTCGAGAACTGGACTCAG
AACGTGGCTGATGGCTACCATCATACTCTACCTTGTGCTTCGGTCATCTGGAAAAACACAACTCAG
CGCAGGTTTGAGATACGATTGAAGTATTTTCTCAACACCATCTCGCATGTCCTCATTGATAAAGCT
TACCAGGATGTTGTCAAAGAGCTCTCTCCTACGAGTCAACGACTCTCAGTATACGCTTACATGATC
CTGATGCCTCGGGGTGTCCCTATGGAAGTCTAA`;

            document.getElementById('exampleBtn').addEventListener('click', function(){
                document.querySelector('input[name="inputMode"][value="text"]').checked = true;
                switchInput();
                fastaText.value = EXAMPLE_FASTA;
                loadBtn.click();
            });

            loadBtn.addEventListener('click', loadSequences);
            runBtn.addEventListener('click', runAnalysis);
            copyResultBtn.addEventListener('click', copyResult);
            exportCsvBtn.addEventListener('click', exportCSV);

            initCodonSelect();
            clearResults();
            runBtn.disabled = true;
            seqPreviewWrap.style.display = 'none';
        })();
