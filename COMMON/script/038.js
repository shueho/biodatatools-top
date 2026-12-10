/* 038 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["038"] = { zh: {"s1":"❌ 映射表为空或格式有误","s2":"⚠️ 已应用 ","s3":" 个等级，","s4":" 行格式有误已跳过","s5":"✅ 已应用 ","s6":" 个等级","s7":"已应用 ","s8":" 个等级","s9":"NewRank\t请改前缀","s10":"已添加一行，改好后点“确认应用”","s11":"<option value=\"-1\">请先导入数据</option>","s12":"请选择分类列","s13":"<span class=\"tip-text\" style=\"display:inline;\">请先导入数据</span>","s14":"<span class=\"tip-text\" style=\"display:inline;\">请先在第二步设置等级映射并“确认应用”</span>","s15":"（不参与）","s16":"❌ 数据解析失败，请检查格式","s17":"✅ 已加载 ","s18":" 行 × ","s19":" 列","s20":"已加载 ","s21":" 行","s22":"❌ 请选择文件","s23":"❌ 请粘贴数据","s24":"❌ 请先导入数据","s25":"❌ 请先在第二步设置等级映射并“确认应用”","s26":"❌ 转换失败，请检查参数设置","s27":"✅ 转换完成，共 ","s28":" 行","s29":"转换完成","s30":"❌ 无结果可复制","s31":"✅ 已复制结果","s32":"已复制","s33":"✅ 已复制结果","s34":"已复制","s35":"❌ 复制失败，请手动复制","s36":"❌ 无结果可导出","s37":"✅ 表格已导出","s38":"表格已导出","s39":"<option value=\"-1\">请先导入数据</option>","s40":"<span class=\"tip-text\" style=\"display:inline;\">请先导入数据</span>","s41":"❌ 请选择文件或粘贴数据","s42":"✏️ 已修改，点击“确认应用”生效"}, en: {"s1":"❌ Mapping is empty or invalid format","s2":"⚠️ Applied ","s3":" ranks, ","s4":" invalid lines skipped","s5":"✅ Applied ","s6":" ranks","s7":"Applied ","s8":" ranks","s9":"NewRank\tSetPrefix","s10":"Row added. Edit it and click \"Apply\"","s11":"<option value=\"-1\">Import data first</option>","s12":"Select taxonomy column","s13":"<span class=\"tip-text\" style=\"display:inline;\">Import data first</span>","s14":"<span class=\"tip-text\" style=\"display:inline;\">Please configure the mapping in Step 2 and click \"Apply\"</span>","s15":"(exclude)","s16":"❌ Failed to parse data, please check format","s17":"✅ Loaded ","s18":" rows × ","s19":" columns","s20":"Loaded ","s21":" rows","s22":"❌ Please select a file","s23":"❌ Please paste data","s24":"❌ Please import data first","s25":"❌ Please configure the mapping in Step 2 and click \"Apply\"","s26":"❌ Conversion failed, please check parameters","s27":"✅ Conversion complete, ","s28":" rows","s29":"Conversion complete","s30":"❌ No result to copy","s31":"✅ Result copied","s32":"Copied","s33":"✅ Result copied","s34":"Copied","s35":"❌ Copy failed, please copy manually","s36":"❌ No result to export","s37":"✅ Table exported","s38":"Exported","s39":"<option value=\"-1\">Import data first</option>","s40":"<span class=\"tip-text\" style=\"display:inline;\">Import data first</span>","s41":"❌ Please select a file or paste data","s42":"✏️ Modified, click \"Apply\" to take effect"} };
/* 038.Taxonomy_format_converter.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "038");
(function() {
            'use strict';

            const dataFile = document.getElementById('dataFile');
            const dataText = document.getElementById('dataText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleSplitBtn = document.getElementById('exampleSplitBtn');
            const exampleMergeBtn = document.getElementById('exampleMergeBtn');
            const msgTip = document.getElementById('msgTip');

            const previewArea = document.getElementById('previewArea');
            const emptyPreview = document.getElementById('emptyPreview');
            const previewHead = document.getElementById('previewHead');
            const previewBody = document.getElementById('previewBody');

            const directionRadios = document.querySelectorAll('input[name="direction"]');
            const delimiter = document.getElementById('delimiter');
            const naValue = document.getElementById('naValue');

            const splitPanel = document.getElementById('splitPanel');
            const mergePanel = document.getElementById('mergePanel');
            const taxColSelect = document.getElementById('taxColSelect');
            const rankColGrid = document.getElementById('rankColGrid');
            const outColName = document.getElementById('outColName');

            const mapText = document.getElementById('mapText');
            const mapMsg = document.getElementById('mapMsg');
            const addRankBtn = document.getElementById('addRankBtn');
            const applyMapBtn = document.getElementById('applyMapBtn');
            const resetMapBtn = document.getElementById('resetMapBtn');
            const runBtn = document.getElementById('runBtn');
            const paramMsg = document.getElementById('paramMsg');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultHead = document.getElementById('resultHead');
            const resultBody = document.getElementById('resultBody');
            const copyResultBtn = document.getElementById('copyResultBtn');
            const exportResultBtn = document.getElementById('exportResultBtn');
            const resultMsg = document.getElementById('resultMsg');

            const DEFAULT_MAP = [
                { rank: 'Domain',  prefix: 'd__' },
                { rank: 'Kingdom', prefix: 'k__' },
                { rank: 'Phylum',  prefix: 'p__' },
                { rank: 'Class',   prefix: 'c__' },
                { rank: 'Order',   prefix: 'o__' },
                { rank: 'Family',  prefix: 'f__' },
                { rank: 'Genus',   prefix: 'g__' },
                { rank: 'Species', prefix: 's__' }
            ];

            const EXAMPLE_SPLIT =
                'ID\tTaxonomy\tCount\n' +
                'S1\td__Bacteria;p__Proteobacteria;c__Gammaproteobacteria;o__Legionellales;f__Legionellaceae;g__Legionella;s__\t12\n' +
                'S2\td__Bacteria;p__Firmicutes;c__Bacilli;o__Lactobacillales;f__Enterococcaceae;g__;s__\t8\n' +
                'S3\td__Archaea;p__Halobacterota;c__Halobacteria;o__Halobacteriales;f__Haloferacaceae;g__Halorubrum;s__sp.\t5\n' +
                'S4\td__Bacteria;p__Actinobacteriota;c__Actinobacteria;o__Actinomycetales;f__Streptomycetaceae;g__uncultured;s__\t3';

            const EXAMPLE_MERGE =
                'ID\td\tk\tp\tc\to\tf\tg\ts\tSample1\n' +
                'S1\tBacteria\tNA\tProteobacteria\tGammaproteobacteria\tLegionellales\tLegionellaceae\tLegionella\tNA\t10\n' +
                'S2\tBacteria\tNA\tFirmicutes\tBacilli\tLactobacillales\tEnterococcaceae\tNA\tNA\t20\n' +
                'S3\tArchaea\tNA\tHalobacterota\tHalobacteria\tHalobacteriales\tHaloferacaceae\tHalorubrum\tsp.\t30\n' +
                'S4\tBacteria\tNA\tActinobacteriota\tActinobacteria\tActinomycetales\tStreptomycetaceae\tuncultured\tNA\t40';

            let tableHeader = [];
            let tableRows = [];
            let resultHeader = [];
            let resultRows = [];
            let autoRunTimer = null;
            let appliedRankMap = DEFAULT_MAP.map(x => ({ rank: x.rank, prefix: x.prefix }));

            function showMsg(el, msg, type) {
                el.innerHTML = `<span class="${type}">${msg}</span>`;
                setTimeout(() => {
                    if (el.innerHTML === `<span class="${type}">${msg}</span>`) el.innerHTML = '';
                }, 6000);
            }
            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function escapeHtml(str) {
                if (str === null || str === undefined) return '';
                return String(str).replace(/[&<>"]/g, function(m) {
                    if (m === '&') return '&amp;';
                    if (m === '<') return '&lt;';
                    if (m === '>') return '&gt;';
                    if (m === '"') return '&quot;';
                    return m;
                });
            }
            function cellText(v) {
                return (v === null || v === undefined) ? '' : String(v);
            }

            function normalizeLabel(s) {
                return String(s || '').toLowerCase().replace(/[\s_\-\.]+/g, '');
            }

            function getDirection() {
                for (const r of directionRadios) {
                    if (r.checked) return r.value;
                }
                return 'split';
            }

            function getTableDelimiter(text) {
                const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
                if (lines.length === 0) return '\t';
                const first = lines[0];
                if (first.includes('\t')) return '\t';
                if (first.includes(',')) return ',';
                return '\t';
            }

            function parseTable(text) {
                const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
                if (lines.length === 0) return null;

                const delim = getTableDelimiter(text);
                let rows = lines.map(line => line.split(delim).map(c => c.trim()));

                let maxCols = 0;
                rows.forEach(r => { if (r.length > maxCols) maxCols = r.length; });
                rows.forEach(r => { while (r.length < maxCols) r.push(''); });

                let header = rows[0].slice();
                let dataRows = rows.slice(1);

                const looksLikeData = header.some(h => /[A-Za-z]__/.test(h)) || rows.length === 1;
                if (looksLikeData) {
                    dataRows = rows;
                    header = maxCols === 1
                        ? ['Taxonomy']
                        : rows[0].map((_, i) => 'Col' + (i + 1));
                }

                return { header: header, rows: dataRows };
            }

            function parseMapText() {
                const text = mapText.value;
                const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
                const list = [];
                for (const line of lines) {
                    const parts = line.trim().split(/\s+/);
                    if (parts.length < 2) continue;
                    const rank = parts[0].trim();
                    const prefix = parts[1].trim();
                    if (!rank) continue;
                    list.push({ rank: rank, prefix: prefix });
                }
                return list;
            }

            function defaultMapText() {
                return DEFAULT_MAP.map(x => x.rank + '\t' + x.prefix).join('\n');
            }

            function applyMap() {
                const rawLines = mapText.value.split(/\r?\n/).filter(l => l.trim() !== '');
                const list = parseMapText();
                if (list.length === 0) {
                    showMsg(mapMsg, __i18nT('s1'), 'error');
                    return;
                }
                appliedRankMap = list;
                if (list.length < rawLines.length) {
                    showMsg(mapMsg, `${__i18nT('s2')}${list.length}${__i18nT('s3')}${rawLines.length - list.length}${__i18nT('s4')}`, 'warn');
                } else {
                    showMsg(mapMsg, `${__i18nT('s5')}${list.length}${__i18nT('s6')}`, 'success');
                }
                toast(`${__i18nT('s7')}${list.length}${__i18nT('s8')}`);
                renderRankColGrid();
                scheduleAutoRun();
            }

            function addRankRow() {
                const cur = mapText.value.replace(/\s+$/, '');
                const newLine = __i18nT('s9');
                mapText.value = cur ? (cur + '\n' + newLine) : newLine;

                const start = mapText.value.length - newLine.length;
                mapText.focus();
                try {
                    mapText.setSelectionRange(start, start + 'NewRank'.length);
                } catch (e) {}

                showMsg(mapMsg, __i18nT('s10'), 'success');
            }

            function autoMatchColumn(normHeaders, rank, prefix, usedIdx) {
                const normRank = normalizeLabel(rank);
                const normPrefix = normalizeLabel(prefix);
                const firstLetter = normPrefix.charAt(0);

                for (let i = 0; i < normHeaders.length; i++) {
                    if (usedIdx.has(i)) continue;
                    if (normHeaders[i] === normRank) return i;
                }
                for (let i = 0; i < normHeaders.length; i++) {
                    if (usedIdx.has(i)) continue;
                    if (normHeaders[i] === normPrefix) return i;
                }
                for (let i = 0; i < normHeaders.length; i++) {
                    if (usedIdx.has(i)) continue;
                    if (normHeaders[i] === firstLetter) return i;
                }
                for (let i = 0; i < normHeaders.length; i++) {
                    if (usedIdx.has(i)) continue;
                    const h = normHeaders[i];
                    if (h.length >= 1 && h.length <= 3 && h.charAt(0) === firstLetter) return i;
                }
                if (normRank.length >= 3) {
                    for (let i = 0; i < normHeaders.length; i++) {
                        if (usedIdx.has(i)) continue;
                        if (normHeaders[i].indexOf(normRank) >= 0) return i;
                    }
                }
                return -1;
            }

            function renderPreview() {
                if (!tableHeader.length) {
                    previewArea.style.display = 'none';
                    emptyPreview.style.display = 'block';
                    return;
                }
                previewArea.style.display = 'block';
                emptyPreview.style.display = 'none';

                let thead = '<tr>';
                tableHeader.forEach(h => thead += `<th>${escapeHtml(h)}</th>`);
                thead += '</tr>';
                previewHead.innerHTML = thead;

                const maxShow = Math.min(tableRows.length, 1000);
                let tbody = '';
                for (let i = 0; i < maxShow; i++) {
                    tbody += '<tr>';
                    for (let j = 0; j < tableHeader.length; j++) {
                        tbody += `<td>${escapeHtml(cellText(tableRows[i][j]))}</td>`;
                    }
                    tbody += '</tr>';
                }
                previewBody.innerHTML = tbody;
            }

            function autoPickTaxCol() {
                let idx = -1;
                tableHeader.forEach((h, i) => {
                    if (/tax|lineage|classification|分类|注释/i.test(h)) idx = i;
                });
                if (idx === -1 && tableRows.length > 0) {
                    for (let i = 0; i < tableHeader.length; i++) {
                        if (/[A-Za-z]__/.test(tableRows[0][i] || '')) { idx = i; break; }
                    }
                }
                return idx;
            }

            function updateTaxColSelect() {
                taxColSelect.innerHTML = '';
                if (tableHeader.length === 0) {
                    taxColSelect.innerHTML = __i18nT('s11');
                    return;
                }
                tableHeader.forEach((h, i) => {
                    const opt = document.createElement('option');
                    opt.value = i;
                    opt.textContent = h;
                    taxColSelect.appendChild(opt);
                });
                const auto = autoPickTaxCol();
                if (auto >= 0) {
                    taxColSelect.value = auto;
                } else {
                    const opt = document.createElement('option');
                    opt.value = '-1';
                    opt.textContent = __i18nT('s12');
                    taxColSelect.insertBefore(opt, taxColSelect.firstChild);
                    taxColSelect.value = '-1';
                }
            }

            function findRankSelect(rank) {
                const list = rankColGrid.querySelectorAll('select');
                for (let i = 0; i < list.length; i++) {
                    if (list[i].dataset.rank === rank) return list[i];
                }
                return null;
            }

            function renderRankColGrid() {
                const prev = {};
                rankColGrid.querySelectorAll('select').forEach(s => {
                    if (s.dataset.rank) prev[s.dataset.rank] = s.value;
                });

                rankColGrid.innerHTML = '';
                if (tableHeader.length === 0) {
                    rankColGrid.innerHTML = __i18nT('s13');
                    return;
                }
                if (appliedRankMap.length === 0) {
                    rankColGrid.innerHTML = __i18nT('s14');
                    return;
                }

                const normHeaders = tableHeader.map(h => normalizeLabel(h));
                const usedIdx = new Set();
                const assigned = {};

                appliedRankMap.forEach(r => {
                    const p = prev[r.rank];
                    if (p !== undefined && p !== '' && p !== '-1') {
                        const pi = parseInt(p, 10);
                        if (!isNaN(pi) && pi >= 0 && pi < tableHeader.length && !usedIdx.has(pi)) {
                            assigned[r.rank] = pi;
                            usedIdx.add(pi);
                        }
                    }
                });

                appliedRankMap.forEach(r => {
                    if (assigned[r.rank] !== undefined) return;
                    const idx = autoMatchColumn(normHeaders, r.rank, r.prefix, usedIdx);
                    if (idx >= 0) {
                        assigned[r.rank] = idx;
                        usedIdx.add(idx);
                    }
                });

                appliedRankMap.forEach((r) => {
                    const wrap = document.createElement('label');
                    wrap.style.display = 'inline-flex';
                    wrap.style.alignItems = 'center';
                    wrap.style.gap = '5px';
                    wrap.style.fontWeight = '400';
                    wrap.style.flex = '0 0 calc(25% - 14px)';

                    const nameSpan = document.createElement('span');
                    nameSpan.textContent = r.rank;

                    const sel = document.createElement('select');
                    sel.dataset.rank = r.rank;
                    sel.style.padding = '4px 8px';

                    const noneOpt = document.createElement('option');
                    noneOpt.value = '-1';
                    noneOpt.textContent = __i18nT('s15');
                    sel.appendChild(noneOpt);

                    tableHeader.forEach((h, ci) => {
                        const o = document.createElement('option');
                        o.value = ci;
                        o.textContent = h;
                        sel.appendChild(o);
                    });

                    sel.value = (assigned[r.rank] !== undefined) ? assigned[r.rank] : -1;

                    wrap.appendChild(nameSpan);
                    wrap.appendChild(sel);
                    rankColGrid.appendChild(wrap);
                });
            }

            function loadData(text) {
                const parsed = parseTable(text);
                if (!parsed) {
                    showMsg(msgTip, __i18nT('s16'), 'error');
                    return false;
                }
                tableHeader = parsed.header;
                tableRows = parsed.rows;

                rankColGrid.innerHTML = '';
                renderPreview();
                updateTaxColSelect();
                renderRankColGrid();
                clearResults();

                runBtn.disabled = false;
                showMsg(msgTip, `${__i18nT('s17')}${tableRows.length}${__i18nT('s18')}${tableHeader.length}${__i18nT('s19')}`, 'success');
                toast(`${__i18nT('s20')}${tableRows.length}${__i18nT('s21')}`);

                scheduleAutoRun();
                return true;
            }

            function loadFromFile() {
                const file = dataFile.files[0];
                if (!file) { showMsg(msgTip, __i18nT('s22'), 'error'); return; }
                const reader = new FileReader();
                reader.onload = function(e) {
                    dataText.value = e.target.result;
                    loadData(e.target.result);
                };
                reader.readAsText(file);
            }

            function loadFromText() {
                const text = dataText.value.trim();
                if (!text) { showMsg(msgTip, __i18nT('s23'), 'error'); return; }
                loadData(text);
            }

            function loadExample(which) {
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                switchInput();

                if (which === 'split') {
                    dataText.value = EXAMPLE_SPLIT;
                    setDirection('split');
                    delimiter.value = ';';
                } else {
                    dataText.value = EXAMPLE_MERGE;
                    setDirection('merge');
                    delimiter.value = ';';
                }
                onDirectionChange();
                loadData(dataText.value);
            }

            function setDirection(val) {
                directionRadios.forEach(r => { r.checked = (r.value === val); });
            }

            function runSplit() {
                const delim = delimiter.value || ';';
                const na = (naValue.value.trim() || 'Unclassified');
                const rankMap = appliedRankMap;
                const taxIdx = parseInt(taxColSelect.value, 10);

                if (isNaN(taxIdx) || taxIdx < 0) return false;
                if (rankMap.length === 0) return false;

                const sortedMap = rankMap.slice().sort((a, b) => b.prefix.length - a.prefix.length);

                const outHeader = [];
                tableHeader.forEach((_, i) => {
                    if (i === taxIdx) {
                        rankMap.forEach(r => outHeader.push(r.rank));
                    } else {
                        outHeader.push(tableHeader[i]);
                    }
                });

                const outRows = tableRows.map(row => {
                    const taxStr = (row[taxIdx] || '').trim();
                    const parsed = {};

                    if (taxStr) {
                        taxStr.split(delim).forEach(part => {
                            part = part.trim();
                            if (!part) return;
                            const lower = part.toLowerCase();
                            for (const r of sortedMap) {
                                if (r.prefix && lower.indexOf(r.prefix.toLowerCase()) === 0) {
                                    parsed[r.rank] = part.slice(r.prefix.length).trim();
                                    break;
                                }
                            }
                        });
                    }

                    const out = [];
                    tableHeader.forEach((_, i) => {
                        if (i === taxIdx) {
                            rankMap.forEach(r => {
                                const v = parsed[r.rank];
                                out.push((v === undefined || v === '') ? na : v);
                            });
                        } else {
                            out.push(cellText(row[i]));
                        }
                    });
                    return out;
                });

                resultHeader = outHeader;
                resultRows = outRows;
                return true;
            }

            function runMerge() {
                const delim = delimiter.value || ';';
                const na = (naValue.value.trim() || 'Unclassified');
                const rankMap = appliedRankMap;
                const outName = outColName.value.trim() || 'Taxonomy';

                if (rankMap.length === 0) return false;

                const colOf = {};
                rankMap.forEach(r => {
                    const sel = findRankSelect(r.rank);
                    if (sel) {
                        const v = parseInt(sel.value, 10);
                        if (!isNaN(v) && v >= 0) colOf[r.rank] = v;
                    }
                });

                if (Object.keys(colOf).length === 0) return false;

                const usedIdx = new Set(Object.keys(colOf).map(k => colOf[k]));
                const keepIdx = [];
                tableHeader.forEach((_, i) => { if (!usedIdx.has(i)) keepIdx.push(i); });

                const outHeader = [outName].concat(keepIdx.map(i => tableHeader[i]));

                const outRows = tableRows.map(row => {
                    const tokens = [];
                    rankMap.forEach(r => {
                        const ci = colOf[r.rank];
                        if (ci === undefined) return;
                        const val = (row[ci] || '').trim();
                        if (val === '' || val.toLowerCase() === na.toLowerCase()) return;
                        tokens.push(r.prefix + val);
                    });
                    return [tokens.join(delim)].concat(keepIdx.map(i => cellText(row[i])));
                });

                resultHeader = outHeader;
                resultRows = outRows;
                return true;
            }

            function doConvert(silent) {
                if (tableHeader.length === 0) {
                    if (!silent) showMsg(paramMsg, __i18nT('s24'), 'error');
                    return;
                }
                if (appliedRankMap.length === 0) {
                    if (!silent) showMsg(paramMsg, __i18nT('s25'), 'error');
                    return;
                }
                const dir = getDirection();
                const ok = (dir === 'split') ? runSplit() : runMerge();
                if (!ok) {
                    if (!silent) showMsg(paramMsg, __i18nT('s26'), 'error');
                    return;
                }

                renderResult();
                if (!silent) {
                    showMsg(paramMsg, `${__i18nT('s27')}${resultRows.length}${__i18nT('s28')}`, 'success');
                    toast(__i18nT('s29'));
                }
            }

            function scheduleAutoRun() {
                clearTimeout(autoRunTimer);
                autoRunTimer = setTimeout(function() {
                    if (tableHeader.length === 0) return;
                    if (appliedRankMap.length === 0) return;
                    doConvert(true);
                }, 200);
            }

            function renderResult() {
                if (resultRows.length === 0) {
                    resultArea.style.display = 'none';
                    emptyResult.style.display = 'block';
                    copyResultBtn.disabled = true;
                    exportResultBtn.disabled = true;
                    return;
                }

                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';

                let thead = '<tr>';
                resultHeader.forEach(h => thead += `<th>${escapeHtml(h)}</th>`);
                thead += '</tr>';
                resultHead.innerHTML = thead;

                const maxShow = Math.min(resultRows.length, 1000);
                let tbody = '';
                for (let i = 0; i < maxShow; i++) {
                    tbody += '<tr>';
                    for (let j = 0; j < resultHeader.length; j++) {
                        tbody += `<td>${escapeHtml(cellText(resultRows[i][j]))}</td>`;
                    }
                    tbody += '</tr>';
                }
                resultBody.innerHTML = tbody;

                copyResultBtn.disabled = false;
                exportResultBtn.disabled = false;
            }

            function clearResults() {
                resultHeader = [];
                resultRows = [];
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                resultHead.innerHTML = '';
                resultBody.innerHTML = '';
                copyResultBtn.disabled = true;
                exportResultBtn.disabled = true;
                resultMsg.innerHTML = '';
                paramMsg.innerHTML = '';
            }

            function getResultTSV() {
                if (resultRows.length === 0) return '';
                const lines = [resultHeader.join('\t')];
                resultRows.forEach(row => {
                    lines.push(resultHeader.map((_, j) => cellText(row[j])).join('\t'));
                });
                return lines.join('\n');
            }

            function copyResult() {
                const text = getResultTSV();
                if (!text) { showMsg(resultMsg, __i18nT('s30'), 'error'); return; }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).then(() => {
                        showMsg(resultMsg, __i18nT('s31'), 'success');
                        toast(__i18nT('s32'));
                    }).catch(() => fallbackCopy(text));
                } else {
                    fallbackCopy(text);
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
                    showMsg(resultMsg, __i18nT('s33'), 'success');
                    toast(__i18nT('s34'));
                } catch (e) {
                    showMsg(resultMsg, __i18nT('s35'), 'error');
                }
                document.body.removeChild(ta);
            }

            function exportResult() {
                const text = getResultTSV();
                if (!text) { showMsg(resultMsg, __i18nT('s36'), 'error'); return; }
                const csv = bdtTsvToCsv(text);
                const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'taxonomy_converted.csv';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(resultMsg, __i18nT('s37'), 'success');
                toast(__i18nT('s38'));
            }

            window.switchInput = function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    dataFile.disabled = false;
                    dataText.disabled = true;
                    dataText.value = '';
                } else {
                    dataFile.disabled = true;
                    dataFile.value = '';
                    dataText.disabled = false;
                }
                tableHeader = [];
                tableRows = [];
                previewArea.style.display = 'none';
                emptyPreview.style.display = 'block';
                previewHead.innerHTML = '';
                previewBody.innerHTML = '';
                taxColSelect.innerHTML = __i18nT('s39');
                rankColGrid.innerHTML = __i18nT('s40');
                runBtn.disabled = true;
                clearResults();
                msgTip.innerHTML = '';
            };

            function onDirectionChange() {
                const isSplit = (getDirection() === 'split');
                splitPanel.style.display = isSplit ? 'block' : 'none';
                mergePanel.style.display = isSplit ? 'none' : 'block';
                clearResults();
                if (tableHeader.length > 0) scheduleAutoRun();
            }

            dataFile.addEventListener('change', function(e) {
                if (!e.target.files || e.target.files.length === 0) return;
                loadFromFile();
            });

            dataText.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    loadFromText();
                }
            });

            loadBtn.addEventListener('click', function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    if (!dataFile.files || dataFile.files.length === 0) {
                        if (dataText.value.trim()) loadFromText();
                        else showMsg(msgTip, __i18nT('s41'), 'error');
                        return;
                    }
                    loadFromFile();
                } else {
                    loadFromText();
                }
            });

            exampleSplitBtn.addEventListener('click', function() { loadExample('split'); });
            exampleMergeBtn.addEventListener('click', function() { loadExample('merge'); });

            directionRadios.forEach(r => r.addEventListener('change', onDirectionChange));

            taxColSelect.addEventListener('change', scheduleAutoRun);
            delimiter.addEventListener('input', scheduleAutoRun);
            naValue.addEventListener('input', scheduleAutoRun);
            outColName.addEventListener('input', scheduleAutoRun);

            rankColGrid.addEventListener('change', function(e) {
                if (e.target.tagName === 'SELECT') scheduleAutoRun();
            });

            addRankBtn.addEventListener('click', addRankRow);
            applyMapBtn.addEventListener('click', applyMap);
            resetMapBtn.addEventListener('click', function() {
                mapText.value = defaultMapText();
                applyMap();
            });

            mapText.addEventListener('input', function() {
                showMsg(mapMsg, __i18nT('s42'), 'warn');
            });

            mapText.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    applyMap();
                }
            });

            runBtn.addEventListener('click', function() { doConvert(false); });
            copyResultBtn.addEventListener('click', copyResult);
            exportResultBtn.addEventListener('click', exportResult);
            mapText.value = defaultMapText();
            onDirectionChange();
            switchInput();
            clearResults();

        })();
