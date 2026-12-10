/* 011 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["011"] = { zh: {"s1":"<div class=\"codon-viz-group-label\">第一位: ","s2":"<span class=\"success\">已切换：","s3":"❌ 请先上传文件或粘贴FASTA内容","s4":"❌ 未解析到有效FASTA序列","s5":"✅ 成功加载 ","s6":" 条序列","s7":"✅ 已加载 ","s8":" 条序列","s9":"中间终止密码子 \"","s10":"\" 位于第 ","s11":" 个密码子，后面还有 ","s12":" 个碱基","s13":"序列中无有效密码子","s14":"过滤后无有效密码子","s15":"❌ 请先加载序列","s16":"❌ 请至少输入一个有效的终止密码子（三个字母）","s17":"⚠️ 统计完成，","s18":" 个基因存在终止密码子错误或过滤后无有效密码子","s19":"✅ 统计完成，","s20":" 个基因全部正常","s21":"✅ 统计完成","s22":"基因名称","s23":"密码子数","s24":"总碱基数","s25":"总GC","s26":" <span class=\"error-badge\">[错误]</span></td>","s27":"共 ","s28":" 个基因，成功 ","s29":" 个","s30":"❌ 错误 ","s31":" 个","s32":"基因名称","s33":"密码子数","s34":"总碱基数","s35":"总GC","s36":"错误","s37":"错误","s38":"❌ 无数据","s39":"✅ 已复制","s40":"✅ 已复制","s41":"✅ 已复制","s42":"✅ 已复制","s43":"❌ 复制失败","s44":"❌ 无数据","s45":"✅ CSV已导出","s46":"✅ CSV已导出","s47":"<span class=\"success\">✅ 已读取：","s48":"✅ 文件 ","s49":" 加载成功"}, en: {"s1":"<div class=\"codon-viz-group-label\">1st base: ","s2":"<span class=\"success\">Switched to: ","s3":"❌ Please upload a file or paste FASTA content first.","s4":"❌ No valid FASTA sequences parsed.","s5":"✅ Successfully loaded ","s6":" sequence(s).","s7":"✅ Loaded ","s8":" sequence(s)","s9":"Internal stop codon \"","s10":"\" at codon position ","s11":", with ","s12":" remaining bases","s13":"No valid codons in sequence","s14":"No valid codons after filtering","s15":"❌ Please load sequences first.","s16":"❌ Please enter at least one valid stop codon (3 letters).","s17":"⚠️ Statistics complete, ","s18":" gene(s) with stop codon errors or no valid codons after filtering.","s19":"✅ Statistics complete, ","s20":" gene(s) all normal.","s21":"✅ Statistics complete","s22":"Gene Name","s23":"Codon Count","s24":"Total Bases","s25":"Total GC","s26":" <span class=\"error-badge\">[Error]</span></td>","s27":"Total ","s28":" gene(s), ","s29":" successful","s30":"❌ ","s31":" error(s)","s32":"Gene Name","s33":"Codon Count","s34":"Total Bases","s35":"Total GC","s36":"Error","s37":"Error","s38":"❌ No data","s39":"✅ Copied","s40":"✅ Copied","s41":"✅ Copied","s42":"✅ Copied","s43":"❌ Copy failed","s44":"❌ No data","s45":"✅ CSV exported","s46":"✅ CSV exported","s47":"<span class=\"success\">✅ Loaded: ","s48":"✅ File ","s49":" loaded successfully"} };
/* 011.Codon_position_base_stats.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "011");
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
            const outputMode = document.getElementById('outputMode');
            const filterMode = document.getElementById('filterMode');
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

            const codonViz = document.getElementById('codonTableViz');

            let sequences = [];
            let results = [];
            let currentCodonTable = {};
            let currentStopCodons = [];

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

            function buildExcludedSet(codonTable, filterMode, keepStopFlag) {
                const excluded = new Set();
                const stopSet = new Set(currentStopCodons); // RNA格式

                const bases = ['U', 'C', 'A', 'G'];
                const allCodons = [];
                for (let b1 of bases) {
                    for (let b2 of bases) {
                        for (let b3 of bases) {
                            const codon = b1 + b2 + b3;
                            const aa = codonTable[codon] || 'X';
                            allCodons.push({ codon, aa });
                        }
                    }
                }

                if (!keepStopFlag) {
                    for (const c of allCodons) {
                        if (c.aa === 'TER' || c.aa === '*') {
                            excluded.add(c.codon);
                        }
                    }
                }

                if (filterMode === 'nondegenerate') {
                    const aaCount = {};
                    for (const c of allCodons) {
                        let aa = c.aa;
                        if (aa === 'TER' || aa === '*') {
                            if (keepStopFlag) aa = 'TER';
                            else continue;
                        }
                        if (!aaCount[aa]) aaCount[aa] = 0;
                        aaCount[aa]++;
                    }
                    for (const c of allCodons) {
                        let aa = c.aa;
                        if (aa === 'TER' || aa === '*') {
                            if (keepStopFlag) aa = 'TER';
                            else continue;
                        }
                        if (aaCount[aa] === 1) {
                            excluded.add(c.codon);
                        }
                    }
                }

                if (filterMode === 'fourfold') {
                    const groups = {};
                    for (const c of allCodons) {
                        const prefix = c.codon.substring(0, 2);
                        if (!groups[prefix]) groups[prefix] = [];
                        groups[prefix].push(c);
                    }
                    const fourfoldPrefixes = new Set();
                    for (const [prefix, codons] of Object.entries(groups)) {
                        if (codons.length === 4) {
                            const aaSet = new Set();
                            let valid = true;
                            for (const c of codons) {
                                let aa = c.aa;
                                if (aa === 'TER' || aa === '*') {
                                    if (keepStopFlag) aa = 'TER';
                                    else { valid = false; break; }
                                }
                                aaSet.add(aa);
                            }
                            if (valid && aaSet.size === 1) {
                                fourfoldPrefixes.add(prefix);
                            }
                        }
                    }
                    for (const c of allCodons) {
                        const prefix = c.codon.substring(0, 2);
                        if (!fourfoldPrefixes.has(prefix)) {
                            excluded.add(c.codon);
                        }
                    }
                }

                return excluded;
            }

            function renderCodonTableVisualization() {
                const excluded = buildExcludedSet(currentCodonTable, filterMode.value, keepStop.checked);
                const table = currentCodonTable;

                const bases = ['U', 'C', 'A', 'G'];
                let html = '';
                for (let b1 of bases) {
                    html += `${__i18nT('s1')}${b1}</div>`;
                    for (let b2 of bases) {
                        for (let b3 of bases) {
                            const codon = b1 + b2 + b3;
                            const aa = table[codon] || 'X';
                            const isTerminal = (aa === 'TER' || aa === '*');
                            const excludedFlag = excluded.has(codon);
                            const cellClass = 'codon-viz-cell' + (excludedFlag ? (isTerminal ? ' terminal-excluded' : ' excluded') : '');
                            const aaDisplay = isTerminal ? '•' : aa;
                            html += `<div class="${cellClass}" title="${codon} → ${aa}">
                                <span class="codon">${codon}</span>
                                <span class="amino">${aaDisplay}</span>
                            </div>`;
                        }
                    }
                }
                codonViz.innerHTML = html;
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
                renderCodonTableVisualization();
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
                document.getElementById('tableViewTip').innerHTML = `${__i18nT('s2')}${getTableName(id)}</span>`;
                renderCodonTableVisualization();
            });

            filterMode.addEventListener('change', renderCodonTableVisualization);
            keepStop.addEventListener('change', renderCodonTableVisualization);

            function parseFasta(text) {
                const lines = text.split(/\r?\n/);
                const seqs = [];
                let name = '', seq = '';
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
                    showMsg(msgTip, __i18nT('s3'), 'error');
                    return;
                }
                const parsed = parseFasta(text);
                if (parsed.length === 0) {
                    showMsg(msgTip, __i18nT('s4'), 'error');
                    return;
                }
                sequences = parsed;
                seqCount.textContent = sequences.length;
                seqPreviewWrap.style.display = 'block';
                showMsg(msgTip, `${__i18nT('s5')}${sequences.length}${__i18nT('s6')}`, 'success');
                toast(`${__i18nT('s7')}${sequences.length}${__i18nT('s8')}`);
                runBtn.disabled = false;
                clearResults();
            }

            function analyzeSequence(seq, stopCodons, keepStopFlag, filterMode, codonTable) {
                let rna = seq.toUpperCase().replace(/T/g, 'U');
                const len = rna.length;
                const stopSet = new Set(stopCodons);

                let allCodons = [];
                for (let i = 0; i + 3 <= len; i += 3) {
                    allCodons.push(rna.substring(i, i + 3));
                }

                let stopPositions = [];
                for (let i = 0; i < allCodons.length; i++) {
                    if (stopSet.has(allCodons[i])) {
                        stopPositions.push(i);
                    }
                }

                let error = null;
                let validCodons = [];

                if (stopPositions.length > 0) {
                    const firstStop = stopPositions[0];
                    if (firstStop * 3 + 3 < len) {
                        error = `${__i18nT('s9')}${allCodons[firstStop]}${__i18nT('s10')}${firstStop+1}${__i18nT('s11')}${len - (firstStop*3 + 3)}${__i18nT('s12')}`;
                        return { error };
                    }
                    if (keepStopFlag) {
                        validCodons = allCodons.slice();
                    } else {
                        validCodons = allCodons.slice(0, firstStop);
                    }
                } else {
                    validCodons = allCodons.slice();
                }

                if (validCodons.length === 0) {
                    return { error: __i18nT('s13') };
                }

                const excluded = buildExcludedSet(codonTable, filterMode, keepStopFlag);
                validCodons = validCodons.filter(codon => !excluded.has(codon));

                if (validCodons.length === 0) {
                    return { error: __i18nT('s14') };
                }

                const stats = {
                    A1: 0, U1: 0, G1: 0, C1: 0,
                    A2: 0, U2: 0, G2: 0, C2: 0,
                    A3: 0, U3: 0, G3: 0, C3: 0,
                    other: 0
                };
                const validSet = new Set(['A', 'U', 'G', 'C']);
                for (const codon of validCodons) {
                    const bases = codon.split('');
                    for (let pos = 0; pos < 3; pos++) {
                        const b = bases[pos];
                        const key = b + (pos + 1);
                        if (validSet.has(b)) stats[key] = (stats[key] || 0) + 1;
                        else stats.other = (stats.other || 0) + 1;
                    }
                }
                const posStats = {
                    pos1: { A: stats.A1, T: stats.U1, G: stats.G1, C: stats.C1 },
                    pos2: { A: stats.A2, T: stats.U2, G: stats.G2, C: stats.C2 },
                    pos3: { A: stats.A3, T: stats.U3, G: stats.G3, C: stats.C3 }
                };
                const codonCount = validCodons.length;
                const gc1_count = stats.G1 + stats.C1;
                const gc2_count = stats.G2 + stats.C2;
                const gc3_count = stats.G3 + stats.C3;
                const totalG = stats.G1 + stats.G2 + stats.G3;
                const totalC = stats.C1 + stats.C2 + stats.C3;
                const totalGC_count = totalG + totalC;
                const totalBases = codonCount * 3;
                const gc1_pct = codonCount > 0 ? (gc1_count / codonCount * 100) : 0;
                const gc2_pct = codonCount > 0 ? (gc2_count / codonCount * 100) : 0;
                const gc3_pct = codonCount > 0 ? (gc3_count / codonCount * 100) : 0;
                const totalGC_pct = totalBases > 0 ? (totalGC_count / totalBases * 100) : 0;

                return {
                    codonCount,
                    totalBases,
                    posStats,
                    gc1_count, gc2_count, gc3_count, totalGC_count,
                    gc1_pct, gc2_pct, gc3_pct, totalGC_pct,
                    error: null
                };
            }

            function runAnalysis() {
                if (sequences.length === 0) {
                    showMsg(msgTip, __i18nT('s15'), 'error');
                    return;
                }

                const stopStr = stopCodonInput.value.trim().toUpperCase();
                const stopCodons = stopStr.split(/[,，\s]+/)
                    .filter(s => s.length === 3)
                    .map(c => c.replace(/T/g, 'U'));

                if (stopCodons.length === 0) {
                    showMsg(msgTip, __i18nT('s16'), 'error');
                    return;
                }

                const keepStopFlag = keepStop.checked;
                const filter = filterMode.value;
                const codonTable = currentCodonTable;

                results = [];
                let errorCount = 0;
                for (const seqItem of sequences) {
                    const result = analyzeSequence(seqItem.seq, stopCodons, keepStopFlag, filter, codonTable);
                    if (result.error) {
                        errorCount++;
                        results.push({
                            name: seqItem.name,
                            error: result.error,
                            codonCount: null,
                            totalBases: null,
                            posStats: null,
                            gc1_count: null, gc2_count: null, gc3_count: null, totalGC_count: null,
                            gc1_pct: null, gc2_pct: null, gc3_pct: null, totalGC_pct: null
                        });
                    } else {
                        results.push({
                            name: seqItem.name,
                            error: null,
                            codonCount: result.codonCount,
                            totalBases: result.totalBases,
                            posStats: result.posStats,
                            gc1_count: result.gc1_count,
                            gc2_count: result.gc2_count,
                            gc3_count: result.gc3_count,
                            totalGC_count: result.totalGC_count,
                            gc1_pct: result.gc1_pct,
                            gc2_pct: result.gc2_pct,
                            gc3_pct: result.gc3_pct,
                            totalGC_pct: result.totalGC_pct
                        });
                    }
                }

                renderResults(outputMode.value);
                runBtn.disabled = false;
                if (errorCount > 0) {
                    showMsg(msgTip, `${__i18nT('s17')}${errorCount}${__i18nT('s18')}`, 'warn');
                } else {
                    showMsg(msgTip, `${__i18nT('s19')}${results.length}${__i18nT('s20')}`, 'success');
                    toast(__i18nT('s21'));
                }
                copyResultBtn.disabled = false;
                exportCsvBtn.disabled = false;
            }

            function renderResults(mode) {
                if (results.length === 0) {
                    resultArea.style.display = 'none';
                    emptyResult.style.display = 'block';
                    return;
                }

                emptyResult.style.display = 'none';
                resultArea.style.display = 'block';

                const isFreq = (mode === 'freq');
                let headers = [__i18nT('s22'), __i18nT('s23'), __i18nT('s24')];
                for (let pos = 1; pos <= 3; pos++) {
                    for (const base of ['A', 'T', 'G', 'C']) {
                        headers.push(base + pos);
                    }
                }
                const gcSuffix = isFreq ? '(%)' : '';
                headers.push(`GC1${gcSuffix}`, `GC2${gcSuffix}`, `GC3${gcSuffix}`, `${__i18nT('s25')}${gcSuffix}`);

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
                        tbody += `<td class="gene-name">${escapeHtml(r.name)}${__i18nT('s26')}`;
                        tbody += `<td colspan="${headers.length - 1}" class="error-msg">❌ ${escapeHtml(r.error)}</td>`;
                        tbody += '</tr>';
                        continue;
                    }
                    const codonCount = r.codonCount;
                    tbody += `<tr>`;
                    tbody += `<td class="gene-name">${escapeHtml(r.name)}</td>`;
                    tbody += `<td class="num">${codonCount}</td>`;
                    tbody += `<td class="num">${r.totalBases}</td>`;

                    const stats = r.posStats;
                    for (let pos = 1; pos <= 3; pos++) {
                        const posData = stats['pos' + pos];
                        if (posData) {
                            for (const base of ['A', 'T', 'G', 'C']) {
                                const val = posData[base] || 0;
                                if (isFreq) {
                                    const pct = codonCount > 0 ? (val / codonCount * 100) : 0;
                                    tbody += `<td class="num">${pct.toFixed(2)}</td>`;
                                } else {
                                    tbody += `<td class="num">${val}</td>`;
                                }
                            }
                        } else {
                            for (const base of ['A', 'T', 'G', 'C']) tbody += `<td class="num">0</td>`;
                        }
                    }
                    if (isFreq) {
                        tbody += `<td class="num">${r.gc1_pct.toFixed(2)}</td>`;
                        tbody += `<td class="num">${r.gc2_pct.toFixed(2)}</td>`;
                        tbody += `<td class="num">${r.gc3_pct.toFixed(2)}</td>`;
                        tbody += `<td class="num">${r.totalGC_pct.toFixed(2)}</td>`;
                    } else {
                        tbody += `<td class="num">${r.gc1_count}</td>`;
                        tbody += `<td class="num">${r.gc2_count}</td>`;
                        tbody += `<td class="num">${r.gc3_count}</td>`;
                        tbody += `<td class="num">${r.totalGC_count}</td>`;
                    }
                    tbody += '</tr>';
                }

                resultBody.innerHTML = tbody;
                const totalOk = results.filter(r => !r.error).length;
                rowCount.textContent = `${__i18nT('s27')}${results.length}${__i18nT('s28')}${totalOk}${__i18nT('s29')}`;
                if (errorCount > 0) {
                    errorSummary.textContent = `${__i18nT('s30')}${errorCount}${__i18nT('s31')}`;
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

            function getDataRows(mode) {
                const isFreq = (mode === 'freq');
                const rows = [];
                const header = [__i18nT('s32'), __i18nT('s33'), __i18nT('s34')];
                for (let pos = 1; pos <= 3; pos++) {
                    for (const base of ['A', 'T', 'G', 'C']) {
                        header.push(base + pos);
                    }
                }
                const gcSuffix = isFreq ? '(%)' : '';
                header.push(`GC1${gcSuffix}`, `GC2${gcSuffix}`, `GC3${gcSuffix}`, `${__i18nT('s35')}${gcSuffix}`);
                rows.push(header);

                for (const r of results) {
                    const row = [];
                    row.push(r.name);
                    if (r.error) {
                        row.push(__i18nT('s36'), __i18nT('s37'));
                        for (let pos = 1; pos <= 3; pos++) {
                            for (const base of ['A', 'T', 'G', 'C']) row.push('-');
                        }
                        for (let i = 0; i < 4; i++) row.push('-');
                        row.push(r.error);
                    } else {
                        row.push(String(r.codonCount), String(r.totalBases));
                        const stats = r.posStats;
                        for (let pos = 1; pos <= 3; pos++) {
                            const posData = stats['pos' + pos];
                            if (posData) {
                                for (const base of ['A', 'T', 'G', 'C']) {
                                    const val = posData[base] || 0;
                                    if (isFreq) {
                                        const pct = r.codonCount > 0 ? (val / r.codonCount * 100) : 0;
                                        row.push(pct.toFixed(2) + '%');
                                    } else {
                                        row.push(String(val));
                                    }
                                }
                            } else {
                                for (const base of ['A', 'T', 'G', 'C']) row.push('0');
                            }
                        }
                        if (isFreq) {
                            row.push(r.gc1_pct.toFixed(2) + '%');
                            row.push(r.gc2_pct.toFixed(2) + '%');
                            row.push(r.gc3_pct.toFixed(2) + '%');
                            row.push(r.totalGC_pct.toFixed(2) + '%');
                        } else {
                            row.push(String(r.gc1_count));
                            row.push(String(r.gc2_count));
                            row.push(String(r.gc3_count));
                            row.push(String(r.totalGC_count));
                        }
                    }
                    rows.push(row);
                }
                return rows;
            }

            function copyResult() {
                if (results.length === 0) {
                    showMsg(toolbarTip, __i18nT('s38'), 'error');
                    return;
                }
                const rows = getDataRows(outputMode.value);
                const content = rows.map(row => row.join('\t')).join('\n');
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(content).then(() => {
                        showMsg(toolbarTip, __i18nT('s39'), 'success');
                        toast(__i18nT('s40'));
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
                    showMsg(toolbarTip, __i18nT('s41'), 'success');
                    toast(__i18nT('s42'));
                } catch (e) {
                    showMsg(toolbarTip, __i18nT('s43'), 'error');
                }
                document.body.removeChild(ta);
            }

            function exportCSV() {
                if (results.length === 0) {
                    showMsg(toolbarTip, __i18nT('s44'), 'error');
                    return;
                }
                const rows = getDataRows(outputMode.value);
                const content = bdtToCSV(rows);
                const blob = new Blob(['\uFEFF' + content], { type: 'text/csv;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'codon_position_base_stats.csv';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(toolbarTip, __i18nT('s45'), 'success');
                toast(__i18nT('s46'));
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
                    msgTip.innerHTML = `${__i18nT('s47')}${file.name}</span>`;
                    toast(`${__i18nT('s48')}${file.name}${__i18nT('s49')}`);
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
ATGGCGTGTCCAACAGAATGCACTGTGGTTCGTCAATCAGGGGGCTATGCCATGAACGCGTTTTAT
AAGTTCCTTCAACCCACGAATCTATTCCTTCTGCGCCGCAGAAAAACGCCGCACGGTCCGCAGGAA
TGTATTTCGCGAGTCGGTTTGGTAATCACCATTTCCGACTCTAGGTGGATGGACAGCCGGAAGTAA
>gene2 COX2
ATGTGTATAAATACATGGGGTACTTGCACGAGGTTCCTTTTGGCCGGCCAAATAAGCGTA
CTCGAAGCGTATCCGCGTATTGTGCAATCAAAGATGGACCTGCCACTAGGAAACTGTTAA`;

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

            outputMode.addEventListener('change', function() {
                if (results.length > 0) renderResults(this.value);
            });

            initCodonSelect();
            clearResults();
            runBtn.disabled = true;
            seqPreviewWrap.style.display = 'none';
        })();
