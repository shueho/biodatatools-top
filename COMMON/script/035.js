/* 035 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["035"] = { zh: {"s1":"表格格式错误，请检查分隔符或数据","s2":"成功加载 ","s3":" 行 × ","s4":" 列","s5":"数据加载成功","s6":"请选择文件","s7":"请粘贴数据","s8":"请先导入数据","s9":"数据解析失败，请检查格式","s10":"处理结果为空，请检查数据","s11":"处理完成，共 ","s12":" 行","s13":"","s14":"（相对丰度）","s15":"处理完成","s16":"（","s17":" 行 × ","s18":" 列）","s19":"无内容可复制","s20":"已复制结果（TSV格式）","s21":"已复制","s22":"已复制结果","s23":"已复制","s24":"复制失败，请手动复制","s25":"无内容可导出","s26":"表格已导出","s27":"表格已导出","s28":"请选择文件或粘贴数据"}, en: {"s1":"Table format error. Check delimiter or data.","s2":"Loaded ","s3":" rows × ","s4":" columns.","s5":"Data loaded","s6":"Please select a file.","s7":"Please paste data.","s8":"Please load data first.","s9":"Data parse failed. Check format.","s10":"Processing result is empty. Check data.","s11":"Done. ","s12":" rows","s13":".","s14":" (relative abundance)","s15":"Processing complete","s16":"(","s17":" rows × ","s18":" columns)","s19":"Nothing to copy.","s20":"Result copied (TSV format).","s21":"Copied","s22":"Result copied.","s23":"Copied","s24":"Copy failed. Please copy manually.","s25":"Nothing to export.","s26":"Table exported.","s27":"Table exported","s28":"Please select a file or paste data."} };
/* 035.Taxonomy_abundance_parser.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "035");
(function() {
            'use strict';

            const fileInput = document.getElementById('fileInput');
            const textInput = document.getElementById('textInput');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');

            const rankDelimiter = document.getElementById('rankDelimiter');
            const prefixMode = document.getElementById('prefixMode');
            const mergeDomain = document.getElementById('mergeDomain');
            const treatUnculturedAsUnknown = document.getElementById('treatUnculturedAsUnknown');
            const cutRank = document.getElementById('cutRank');
            const relativeAbundance = document.getElementById('relativeAbundance');
            const processBtn = document.getElementById('processBtn');
            const processMsg = document.getElementById('processMsg');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultHead = document.getElementById('resultHead');
            const resultBody = document.getElementById('resultBody');
            const resultStats = document.getElementById('resultStats');
            const copyResultBtn = document.getElementById('copyResultBtn');
            const exportResultBtn = document.getElementById('exportResultBtn');
            const resultMsg = document.getElementById('resultMsg');

            const RANKS = ['Domain', 'Kingdom', 'Phylum', 'Class', 'Order', 'Family', 'Genus', 'Species'];

            function buildRankPatterns(delim) {
                const escDelim = delim.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                return {
                    Domain: new RegExp('d__([^' + escDelim + ']*)'),
                    Kingdom: new RegExp('k__([^' + escDelim + ']*)'),
                    Phylum: new RegExp('p__([^' + escDelim + ']*)'),
                    Class: new RegExp('c__([^' + escDelim + ']*)'),
                    Order: new RegExp('o__([^' + escDelim + ']*)'),
                    Family: new RegExp('f__([^' + escDelim + ']*)'),
                    Genus: new RegExp('g__([^' + escDelim + ']*)'),
                    Species: new RegExp('s__([^' + escDelim + ']*)')
                };
            }

            let rawData = [];
            let headers = [];
            let currentResultText = '';

            function showMsg(el, msg, type) {
                el.innerHTML = `<span class="${type}">${msg}</span>`;
                if (el === msgTip || el === processMsg || el === resultMsg) {
                    setTimeout(() => { if (el.innerHTML === `<span class="${type}">${msg}</span>`) el.innerHTML = ''; }, 5000);
                }
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function escapeHtml(str) {
                if (!str) return '';
                return String(str).replace(/[&<>"]/g, function(m) {
                    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m] || m;
                });
            }

            function getTableDelimiter(text) {
                const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
                if (lines.length === 0) return '\t';
                const first = lines[0];
                if (first.includes('\t')) return '\t';
                if (first.includes(',')) return ',';
                if (first.includes(' ')) return ' ';
                return '\t';
            }

            function parseTable(text) {
                const delim = getTableDelimiter(text);
                const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
                if (lines.length < 2) return null;
                const rows = lines.map(line => line.split(delim).map(cell => cell.trim()));
                const maxCols = Math.max(...rows.map(r => r.length));
                rows.forEach(r => { while (r.length < maxCols) r.push(''); });
                return rows;
            }

            function extractRank(cell, rank, prefixModeVal, mergeDomainFlag, treatUnculturedAsUnknownFlag, patterns) {
                if (mergeDomainFlag && rank === 'Kingdom') {
                    let kMatch = cell.match(patterns['Kingdom']);
                    if (kMatch && kMatch[1] && kMatch[1] !== '') {
                        let val = kMatch[1];
                        let isUncultured = treatUnculturedAsUnknownFlag && val.toLowerCase() === 'uncultured';
                        if (isUncultured) {
                            if (prefixModeVal === 'keep' || prefixModeVal === 'stamp') {
                                return { value: 'k__unclassified', found: false, isEmpty: true };
                            } else {
                                return { value: 'unclassified', found: false, isEmpty: true };
                            }
                        }
                        if (prefixModeVal === 'keep' || prefixModeVal === 'stamp') {
                            return { value: 'k__' + val, found: true, isEmpty: false };
                        } else {
                            return { value: val, found: true, isEmpty: false };
                        }
                    } else {
                        let dMatch = cell.match(patterns['Domain']);
                        if (dMatch && dMatch[1] && dMatch[1] !== '') {
                            let val = dMatch[1];
                            let isUncultured = treatUnculturedAsUnknownFlag && val.toLowerCase() === 'uncultured';
                            if (isUncultured) {
                                if (prefixModeVal === 'keep' || prefixModeVal === 'stamp') {
                                    return { value: 'k__unclassified', found: false, isEmpty: true };
                                } else {
                                    return { value: 'unclassified', found: false, isEmpty: true };
                                }
                            }
                            if (prefixModeVal === 'keep' || prefixModeVal === 'stamp') {
                                return { value: 'k__' + val, found: true, isEmpty: false };
                            } else {
                                return { value: val, found: true, isEmpty: false };
                            }
                        } else {
                            if (prefixModeVal === 'keep' || prefixModeVal === 'stamp') {
                                return { value: 'k__unclassified', found: false, isEmpty: true };
                            } else {
                                return { value: 'unclassified', found: false, isEmpty: true };
                            }
                        }
                    }
                }

                const pattern = patterns[rank];
                if (!pattern) {
                    if (prefixModeVal === 'keep' || prefixModeVal === 'stamp') {
                        return { value: rank[0].toLowerCase() + '__unclassified', found: false, isEmpty: true };
                    } else {
                        return { value: 'unclassified', found: false, isEmpty: true };
                    }
                }
                const match = cell.match(pattern);
                if (!match || !match[1] || match[1] === '') {
                    if (prefixModeVal === 'keep' || prefixModeVal === 'stamp') {
                        return { value: rank[0].toLowerCase() + '__unclassified', found: false, isEmpty: true };
                    } else {
                        return { value: 'unclassified', found: false, isEmpty: true };
                    }
                }
                let val = match[1];
                let isUncultured = treatUnculturedAsUnknownFlag && val.toLowerCase() === 'uncultured';
                if (isUncultured) {
                    if (prefixModeVal === 'keep' || prefixModeVal === 'stamp') {
                        return { value: rank[0].toLowerCase() + '__unclassified', found: false, isEmpty: true };
                    } else {
                        return { value: 'unclassified', found: false, isEmpty: true };
                    }
                }
                if (prefixModeVal === 'keep' || prefixModeVal === 'stamp') {
                    return { value: rank[0].toLowerCase() + '__' + val, found: true, isEmpty: false };
                } else {
                    return { value: val, found: true, isEmpty: false };
                }
            }

            function isPlaceholder(val, rank, prefixModeVal) {
                if (!val) return true;
                if (prefixModeVal === 'remove') {
                    return val === 'unclassified';
                } else {
                    if (val === rank[0].toLowerCase() + '__unclassified') return true;
                    if (prefixModeVal === 'stamp') {
                        if (val.endsWith('_') || val.endsWith('_s') || val.endsWith('_g')) return true;
                    }
                    return false;
                }
            }

            function processData(dataRows, headerRow, prefixModeVal, mergeDomainFlag, treatUnculturedAsUnknownFlag, cutRankValue, patterns) {
                const taxCol = 0;
                const valueCols = headerRow.slice(1);
                const valueIndices = valueCols.map((_, idx) => idx + 1);

                const parsedRows = [];
                for (let row of dataRows) {
                    const taxStr = row[taxCol] || '';
                    const rankInfo = {};
                    RANKS.forEach(r => {
                        rankInfo[r] = extractRank(taxStr, r, prefixModeVal, mergeDomainFlag, treatUnculturedAsUnknownFlag, patterns);
                    });
                    const values = valueIndices.map(idx => {
                        const v = parseFloat(row[idx]);
                        return isNaN(v) ? 0 : v;
                    });
                    parsedRows.push({ rankInfo, values });
                }

                let keepRanks = [];
                if (cutRankValue === 'none') {
                    keepRanks = RANKS.slice();
                } else {
                    const cutIndex = RANKS.indexOf(cutRankValue);
                    if (cutIndex === -1) keepRanks = RANKS.slice();
                    else keepRanks = RANKS.slice(0, cutIndex + 1);
                }

                if (mergeDomainFlag) {
                    keepRanks = keepRanks.filter(r => r !== 'Domain');
                }

                let groupKeyRank = null;
                if (cutRankValue !== 'none') groupKeyRank = cutRankValue;
                if (mergeDomainFlag && groupKeyRank === 'Domain') {
                    groupKeyRank = 'Kingdom';
                    if (!keepRanks.includes('Kingdom')) {
                        keepRanks.unshift('Kingdom');
                    }
                }

                let resultRows = [];
                if (groupKeyRank) {
                    const groupMap = new Map();
                    for (let row of parsedRows) {
                        const keyParts = keepRanks.map(r => {
                            const info = row.rankInfo[r];
                            return info.value;
                        });
                        const key = keyParts.join('|||');
                        if (!groupMap.has(key)) {
                            groupMap.set(key, {
                                rankInfo: row.rankInfo,
                                values: new Array(valueIndices.length).fill(0)
                            });
                        }
                        const entry = groupMap.get(key);
                        for (let i = 0; i < valueIndices.length; i++) {
                            entry.values[i] += row.values[i];
                        }
                    }

                    for (let [key, entry] of groupMap.entries()) {
                        const rowObj = {};
                        let prefix = '';
                        let hasRealValue = false;

                        for (let r of keepRanks) {
                            let info = entry.rankInfo[r];
                            let val = info.value;

                            if (prefixModeVal === 'stamp') {
                                if (isPlaceholder(val, r, prefixModeVal)) {
                                    if (prefix === '') {
                                        val = r[0].toLowerCase() + '__unclassified';
                                    } else {
                                        val = prefix + '_' + r[0].toLowerCase();
                                    }
                                    prefix = val;
                                } else {
                                    prefix = val;
                                    hasRealValue = true;
                                }
                            } else {
                                if (!isPlaceholder(val, r, prefixModeVal)) {
                                    hasRealValue = true;
                                }
                            }
                            rowObj[r] = val;
                        }

                        if (!hasRealValue) continue;

                        valueCols.forEach((colName, idx) => {
                            rowObj[colName] = entry.values[idx];
                        });
                        resultRows.push(rowObj);
                    }
                } else {
                    for (let row of parsedRows) {
                        const rowObj = {};
                        let prefix = '';
                        let hasRealValue = false;

                        for (let r of keepRanks) {
                            let info = row.rankInfo[r];
                            let val = info.value;

                            if (prefixModeVal === 'stamp') {
                                if (isPlaceholder(val, r, prefixModeVal)) {
                                    if (prefix === '') {
                                        val = r[0].toLowerCase() + '__unclassified';
                                    } else {
                                        val = prefix + '_' + r[0].toLowerCase();
                                    }
                                    prefix = val;
                                } else {
                                    prefix = val;
                                    hasRealValue = true;
                                }
                            } else {
                                if (!isPlaceholder(val, r, prefixModeVal)) {
                                    hasRealValue = true;
                                }
                            }
                            rowObj[r] = val;
                        }

                        if (!hasRealValue) continue;

                        valueCols.forEach((colName, idx) => {
                            rowObj[colName] = row.values[idx];
                        });
                        resultRows.push(rowObj);
                    }
                }

                let resultHeaders = keepRanks.slice();
                resultHeaders = resultHeaders.concat(valueCols);
                return { headers: resultHeaders, rows: resultRows };
            }

            function normalizeToRelative(rows, sampleCols) {
                if (rows.length === 0 || sampleCols.length === 0) return;
                const sums = {};
                sampleCols.forEach(col => {
                    sums[col] = rows.reduce((acc, row) => acc + (row[col] || 0), 0);
                });
                rows.forEach(row => {
                    sampleCols.forEach(col => {
                        const total = sums[col];
                        row[col] = total > 0 ? row[col] / total : 0;
                    });
                });
            }

            function loadData(text) {
                const rows = parseTable(text);
                if (!rows || rows.length < 2) {
                    showMsg(msgTip, __i18nT('s1'), 'error');
                    return false;
                }
                headers = rows[0];
                rawData = rows.slice(1);
                showMsg(msgTip, `${__i18nT('s2')}${rawData.length}${__i18nT('s3')}${headers.length}${__i18nT('s4')}`, 'success');
                toast(__i18nT('s5'));
                processBtn.disabled = false;
                clearResults();
                return true;
            }

            function loadFromFile() {
                const file = fileInput.files[0];
                if (!file) { showMsg(msgTip, __i18nT('s6'), 'error'); return; }
                const reader = new FileReader();
                reader.onload = function(e) {
                    textInput.value = e.target.result;
                    loadData(e.target.result);
                };
                reader.readAsText(file);
            }

            function loadFromText() {
                const text = textInput.value.trim();
                if (!text) { showMsg(msgTip, __i18nT('s7'), 'error'); return; }
                loadData(text);
            }

            function loadExample() {
                const example = `taxonomy	Sample1	Sample2	Sample3
d__Bacteria;k__unclassified;p__Firmicutes;c__Bacilli;o__Lactobacillales;f__Enterococcaceae;g__uncultured	10	20	30
d__Bacteria;k__unclassified;p__Firmicutes;c__Bacilli;o__Lactobacillales;f__Enterococcaceae;g__;s__	5	15	25
d__Bacteria;k__unclassified;p__Firmicutes;c__Bacilli;o__Turicibacterales;f__Turicibacteraceae;g__Turicibacter;s__	8	12	18
d__Archaea;k__Archaea;p__Halobacterota;c__Halobacteria;o__Halobacterales;f__Haloferacaceae;g__Halorubrum;s__sp.	12	8	6
d__Bacteria;k__Bacteria;p__Actinobacteriota;c__Actinobacteria;o__Actinomycetales;f__Streptomycetaceae;g__uncultured;s__sp.	3	7	11`;
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                switchInput();
                textInput.value = example;
                loadData(example);
            }

            function doProcess() {
                if (rawData.length === 0) {
                    showMsg(processMsg, __i18nT('s8'), 'error');
                    return;
                }
                const prefixModeVal = prefixMode.value;
                const mergeDomainFlag = mergeDomain.checked;
                const treatUnculturedAsUnknownFlag = treatUnculturedAsUnknown.checked;
                const cutRankValue = cutRank.value;
                const relAbundance = relativeAbundance.checked;
                const delim = rankDelimiter.value.trim() || ';';

                const patterns = buildRankPatterns(delim);

                const text = textInput.value;
                const rows = parseTable(text);
                if (!rows || rows.length < 2) {
                    showMsg(processMsg, __i18nT('s9'), 'error');
                    return;
                }
                const header = rows[0];
                const dataRows = rows.slice(1);

                let result = processData(dataRows, header, prefixModeVal, mergeDomainFlag, treatUnculturedAsUnknownFlag, cutRankValue, patterns);
                if (!result || result.rows.length === 0) {
                    showMsg(processMsg, __i18nT('s10'), 'warn');
                    return;
                }

                if (relAbundance) {
                    const sampleCols = header.slice(1);
                    normalizeToRelative(result.rows, sampleCols);
                }

                renderResult(result.headers, result.rows);
                showMsg(processMsg, `${__i18nT('s11')}${result.rows.length}${__i18nT('s12')}${relAbundance ? __i18nT('s14') : ''}${__i18nT('s13')}`, 'success');
                toast(__i18nT('s15'));
            }

            function renderResult(headers, rows) {
                let thead = '<tr>';
                headers.forEach(h => thead += `<th>${escapeHtml(h)}</th>`);
                thead += '</tr>';
                resultHead.innerHTML = thead;

                let tbody = '';
                rows.forEach(row => {
                    tbody += '<tr>';
                    headers.forEach(h => {
                        const val = row[h] !== undefined ? row[h] : '';
                        let displayVal = val;
                        if (typeof val === 'number' && !Number.isInteger(val)) {
                            displayVal = val.toFixed(8);
                        }
                        tbody += `<td>${escapeHtml(String(displayVal))}</td>`;
                    });
                    tbody += '</tr>';
                });
                resultBody.innerHTML = tbody;

                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';
                resultStats.textContent = `${__i18nT('s16')}${rows.length}${__i18nT('s17')}${headers.length}${__i18nT('s18')}`;
                copyResultBtn.disabled = false;
                exportResultBtn.disabled = false;

                const tsvRows = [headers.join('\t')];
                rows.forEach(row => {
                    const line = headers.map(h => {
                        const val = row[h] !== undefined ? row[h] : '';
                        return String(val);
                    }).join('\t');
                    tsvRows.push(line);
                });
                currentResultText = tsvRows.join('\n');
            }

            function clearResults() {
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                copyResultBtn.disabled = true;
                exportResultBtn.disabled = true;
                resultHead.innerHTML = '';
                resultBody.innerHTML = '';
                resultStats.textContent = '';
                currentResultText = '';
                resultMsg.innerHTML = '';
            }

            function copyResult() {
                if (!currentResultText) {
                    showMsg(resultMsg, __i18nT('s19'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(currentResultText).then(() => {
                        showMsg(resultMsg, __i18nT('s20'), 'success');
                        toast(__i18nT('s21'));
                    }).catch(() => fallbackCopy(currentResultText));
                } else {
                    fallbackCopy(currentResultText);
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
                    showMsg(resultMsg, __i18nT('s22'), 'success');
                    toast(__i18nT('s23'));
                } catch (e) {
                    showMsg(resultMsg, __i18nT('s24'), 'error');
                }
                document.body.removeChild(ta);
            }

            function exportResult() {
                if (!currentResultText) {
                    showMsg(resultMsg, __i18nT('s25'), 'error');
                    return;
                }
                const csv = bdtTsvToCsv(currentResultText);
                const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'taxonomy_aggregated.csv';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(resultMsg, __i18nT('s26'), 'success');
                toast(__i18nT('s27'));
            }

            window.switchInput = function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    fileInput.disabled = false;
                    textInput.disabled = true;
                    textInput.value = '';
                } else {
                    fileInput.disabled = true;
                    fileInput.value = '';
                    textInput.disabled = false;
                }
                rawData = [];
                headers = [];
                processBtn.disabled = true;
                clearResults();
                msgTip.innerHTML = '';
                processMsg.innerHTML = '';
                resultMsg.innerHTML = '';
            };

            fileInput.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    textInput.value = ev.target.result;
                    loadData(ev.target.result);
                };
                reader.readAsText(file);
                this.value = '';
            });

            textInput.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    loadFromText();
                }
            });

            loadBtn.addEventListener('click', function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    if (!fileInput.files || fileInput.files.length === 0) {
                        if (textInput.value.trim()) loadFromText();
                        else showMsg(msgTip, __i18nT('s28'), 'error');
                    } else {
                        loadFromFile();
                    }
                } else {
                    loadFromText();
                }
            });

            exampleBtn.addEventListener('click', loadExample);
            processBtn.addEventListener('click', doProcess);
            copyResultBtn.addEventListener('click', copyResult);
            exportResultBtn.addEventListener('click', exportResult);

            const paramInputs = [rankDelimiter, prefixMode, mergeDomain, treatUnculturedAsUnknown, cutRank, relativeAbundance];
            paramInputs.forEach(el => {
                el.addEventListener('change', function() {
                    if (rawData.length > 0 && !processBtn.disabled) {
                        doProcess();
                    }
                });
                if (el.tagName === 'INPUT' && el.type !== 'checkbox') {
                    el.addEventListener('input', function() {
                        if (rawData.length > 0 && !processBtn.disabled) {
                            doProcess();
                        }
                    });
                }
            });

            switchInput();
            emptyResult.style.display = 'block';
            resultArea.style.display = 'none';
            processBtn.disabled = true;
            copyResultBtn.disabled = true;
            exportResultBtn.disabled = true;

        })();
