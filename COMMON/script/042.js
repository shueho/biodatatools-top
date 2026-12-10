/* 042 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["042"] = { zh: {"s1":"<span class=\"tip-text\">请先导入表格数据</span>","s2":"第","s3":"列：","s4":"（不使用）","s5":"（不使用）","s6":"分组ID列","s7":"名称/类型列","s8":"起始列","s9":"终止列","s10":"长度列（可选）","s11":"链方向列（可选）","s12":"❌ 请选择文件或粘贴数据","s13":"❌ 表格解析失败","s14":"列","s15":"✅ 已导入 ","s16":" 行 × ","s17":" 列","s18":"（含表头）","s19":"（无表头）","s20":"已导入 ","s21":" 行","s22":"（","s23":" 行 × ","s24":" 列）","s25":"⚠️ 请先导入表格","s26":"⚠️ 起始列和终止列不能相同","s27":"⚠️ 未生成有效结果，请检查列映射","s28":" ⚠️ 以下ID的长度不一致：","s29":" 等共 ","s30":" 个","s31":"（跳过 ","s32":" 行无效坐标）","s33":"✅ 已生成结果：","s34":" 行","s35":"✅ 已复制结果","s36":"已复制","s37":"❌ 复制失败，请手动复制","s38":"❌ 无内容可复制","s39":"✅ 已复制结果","s40":"已复制","s41":"❌ 无内容可下载","s42":"✅ 已下载 domain_annotations.csv","s43":"已下载","s44":"<span class=\"tip-text\">请先导入表格数据</span>","s45":"第","sResidual1":"列"}, en: {"s1":"<span class=\"tip-text\">Please import table data first</span>","s2":"Col ","s3":": ","s4":"(not used)","s5":"(not used)","s6":"Group ID column","s7":"Name/Type column","s8":"Start column","s9":"End column","s10":"Length column (optional)","s11":"Strand column (optional)","s12":"❌ Please select a file or paste data","s13":"❌ Failed to parse table","s14":"Col","s15":"✅ Imported ","s16":" rows × ","s17":" columns","s18":" (with header)","s19":" (no header)","s20":"Imported ","s21":" rows","s22":"(","s23":" rows × ","s24":" columns)","s25":"⚠️ Please import a table first","s26":"⚠️ Start column and End column must be different","s27":"⚠️ No valid result generated, please check the column mapping","s28":" ⚠️ Inconsistent lengths detected for: ","s29":" (+","s30":" more)","s31":" (skipped ","s32":" invalid rows)","s33":"✅ Generated ","s34":" rows","s35":"✅ Result copied","s36":"Copied","s37":"❌ Copy failed, please copy manually","s38":"❌ Nothing to copy","s39":"✅ Result copied","s40":"Copied","s41":"❌ Nothing to download","s42":"✅ Downloaded domain_annotations.csv","s43":"Downloaded","s44":"<span class=\"tip-text\">Please import table data first</span>","s45":"Col ","sResidual1":""} };
/* 042.Domain_annotation_merger.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "042");
(function () {
            'use strict';

            const dataFile = document.getElementById('dataFile');
            const dataText = document.getElementById('dataText');
            const importBtn = document.getElementById('importBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');

            const previewArea = document.getElementById('previewArea');
            const previewHead = document.getElementById('previewHead');
            const previewBody = document.getElementById('previewBody');

            const colMapWrap = document.getElementById('colMapWrap');
            const strandSettings = document.getElementById('strandSettings');
            const posCharsInput = document.getElementById('posCharsInput');
            const negCharsInput = document.getElementById('negCharsInput');
            const unkCharsInput = document.getElementById('unkCharsInput');

            const genBtn = document.getElementById('genBtn');
            const paramMsg = document.getElementById('paramMsg');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultHead = document.getElementById('resultHead');
            const resultBody = document.getElementById('resultBody');
            const resultStats = document.getElementById('resultStats');
            const copyResultBtn = document.getElementById('copyResultBtn');
            const downloadResultBtn = document.getElementById('downloadResultBtn');
            const resultMsg = document.getElementById('resultMsg');

            let tableHeader = [];
            let tableRows = [];
            let hasHeaderValue = false;
            let currentResultText = '';

            let idColSelect, nameColSelect, startColSelect, endColSelect, lenColSelect, strandColSelect;

            const EXAMPLE_DATA =
                'ID\tType\tStart\tEnd\tStrand\tLength\n' +
                'Protein_1\tSP\t1\t25\t+\t520\n' +
                'Protein_1\tTM\t120\t155\t+\t520\n' +
                'Protein_1\tKinase\t200\t420\t+\t520\n' +
                'Protein_2\tSP\t1\t22\t+\t480\n' +
                'Protein_2\tTM\t90\t120\t+\t480\n' +
                'Protein_2\tSH2\t180\t260\t-\t480\n' +
                'Protein_2\tKinase\t280\t450\t-\t480\n' +
                'AT1G01010\tfive_prime_UTR\t1\t90\t+\t1450\n' +
                'AT1G01010\tCDS\t120\t360\t+\t1450\n' +
                'AT1G01010\tCDS\t500\t760\t+\t1450\n' +
                'AT1G01010\tCDS\t900\t1150\t+\t1450\n' +
                'AT1G01010\tthree_prime_UTR\t1180\t1270\t+\t1450\n' +
                'AT1G01020\tfive_prime_UTR\t1\t85\t-\t1580\n' +
                'AT1G01020\tCDS\t110\t350\t-\t1580\n' +
                'AT1G01020\tCDS\t490\t745\t-\t1580\n' +
                'AT1G01020\tCDS\t880\t1240\t-\t1580\n' +
                'AT1G01020\tthree_prime_UTR\t1270\t1360\t-\t1580\n' +
                'AT1G01030\tfive_prime_UTR\t1\t90\t+\t1620\n' +
                'AT1G01030\tCDS\t120\t360\t+\t1620\n' +
                'AT1G01030\tCDS\t500\t760\t+\t1620\n' +
                'AT1G01030\tCDS\t900\t1330\t+\t1620\n' +
                'AT1G01030\tthree_prime_UTR\t1360\t1450\t+\t1620';

            function showMsg(el, msg, type) {
                el.innerHTML = '<span class="' + type + '">' + msg + '</span>';
                setTimeout(function () {
                    if (el.innerHTML === '<span class="' + type + '">' + msg + '</span>') el.innerHTML = '';
                }, 6000);
            }
            function toast(msg) { if (window.showToast) window.showToast(msg); }
            function escapeHtml(s) {
                if (s === null || s === undefined) return '';
                return String(s).replace(/[&<>"]/g, function (m) {
                    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m] || m;
                });
            }
            function normalize(s) {
                return String(s || '').toLowerCase().replace(/[\s_\-\.]+/g, '');
            }

            function detectDelimiter(text) {
                const lines = text.split(/\r?\n/).filter(function (l) { return l.trim(); });
                if (lines.length === 0) return '\t';
                const f = lines[0];
                if (f.indexOf('\t') >= 0) return '\t';
                if (f.indexOf(',') >= 0) return ',';
                if (f.indexOf(';') >= 0) return ';';
                if (f.indexOf(' ') >= 0) return ' ';
                return '\t';
            }

            function parseTable(text) {
                const delim = detectDelimiter(text);
                const lines = text.split(/\r?\n/).filter(function (l) { return l.trim() !== ''; });
                if (lines.length === 0) return null;
                const rows = lines.map(function (line) {
                    if (delim === ' ') return line.trim().split(/\s+/);
                    return line.split(delim).map(function (c) { return c.trim(); });
                });
                let maxCols = 0;
                rows.forEach(function (r) { if (r.length > maxCols) maxCols = r.length; });
                rows.forEach(function (r) { while (r.length < maxCols) r.push(''); });
                return { delim: delim, rows: rows, maxCols: maxCols };
            }

            function looksLikeHeader(rows) {
                if (!rows || rows.length === 0) return false;
                const first = rows[0];
                const kw = ['id', 'protein', 'gene', 'name', 'type', 'start', 'end',
                    'strand', 'length', 'len', 'seqid', 'sequence', 'domain', 'feature'];
                let hit = 0;
                first.forEach(function (c) {
                    const n = normalize(c);
                    if (kw.indexOf(n) >= 0) hit++;
                });
                return hit >= 2;
            }

            function autoMatch(headerRow, keywords) {
                if (!headerRow || headerRow.length === 0) return -1;
                const norm = headerRow.map(function (h) { return normalize(h); });
                for (let k = 0; k < keywords.length; k++) {
                    for (let i = 0; i < norm.length; i++) {
                        if (norm[i] === keywords[k]) return i;
                    }
                }
                for (let k = 0; k < keywords.length; k++) {
                    for (let i = 0; i < norm.length; i++) {
                        if (norm[i] && norm[i].indexOf(keywords[k]) >= 0) return i;
                    }
                }
                return -1;
            }

            function makeSelect(options, value, onChange) {
                const sel = document.createElement('select');
                sel.style.padding = '4px 8px';
                options.forEach(function (o) {
                    const op = document.createElement('option');
                    op.value = o[0];
                    op.textContent = o[1];
                    sel.appendChild(op);
                });
                sel.value = value;
                if (onChange) sel.addEventListener('change', onChange);
                return sel;
            }

            function wrapLabel(txt, el) {
                const item = document.createElement('div');
                item.className = 'param-item';
                const lb = document.createElement('label');
                lb.textContent = txt;
                item.appendChild(lb);
                item.appendChild(el);
                return item;
            }

            function renderPreview() {
                if (!tableHeader.length) { previewArea.style.display = 'none'; return; }
                previewArea.style.display = 'block';
                let thead = '<tr>';
                tableHeader.forEach(function (h) { thead += '<th>' + escapeHtml(h) + '</th>'; });
                thead += '</tr>';
                previewHead.innerHTML = thead;
                const maxShow = Math.min(tableRows.length, 100);
                let tbody = '';
                for (let i = 0; i < maxShow; i++) {
                    tbody += '<tr>';
                    for (let j = 0; j < tableHeader.length; j++) {
                        tbody += '<td>' + escapeHtml(tableRows[i][j]) + '</td>';
                    }
                    tbody += '</tr>';
                }
                previewBody.innerHTML = tbody;
            }

            function rebuildColumnSelects() {
                colMapWrap.innerHTML = '';
                idColSelect = nameColSelect = startColSelect = endColSelect = lenColSelect = strandColSelect = null;

                if (!tableHeader.length) {
                    colMapWrap.innerHTML = __i18nT('s1');
                    strandSettings.style.display = 'none';
                    return;
                }

                const headers = hasHeaderValue
                    ? tableHeader
                    : tableHeader.map(function (_, i) { return __i18nT('s45') + (i + 1) + __i18nT('sResidual1'); });

                const hr = hasHeaderValue ? tableHeader : [];
                let idIdx = autoMatch(hr, ['protein', 'gene', 'seqid', 'sequenceid', 'id', 'accession', 'acc', 'name']);
                let nameIdx = autoMatch(hr, ['name', 'type', 'domain', 'feature', 'annotation', 'region', 'motif', 'element']);
                let startIdx = autoMatch(hr, ['start', 'begin', 'from', 'position', 'pos']);
                let endIdx = autoMatch(hr, ['end', 'stop', 'to', 'finish']);
                let lenIdx = autoMatch(hr, ['length', 'len', 'size', 'totallength']);
                let strandIdx = autoMatch(hr, ['strand', 'direction', 'orientation']);

                if (idIdx >= 0 && nameIdx === idIdx) nameIdx = -1;
                if (startIdx >= 0 && endIdx === startIdx) endIdx = -1;
                if (lenIdx >= 0 && (lenIdx === idIdx || lenIdx === nameIdx || lenIdx === startIdx || lenIdx === endIdx)) lenIdx = -1;
                if (strandIdx >= 0 && (strandIdx === idIdx || strandIdx === nameIdx || strandIdx === startIdx || strandIdx === endIdx || strandIdx === lenIdx)) strandIdx = -1;

                if (idIdx < 0) idIdx = 0;
                if (nameIdx < 0) nameIdx = (headers.length > 1) ? 1 : 0;
                if (startIdx < 0) startIdx = (headers.length > 2) ? 2 : 0;
                if (endIdx < 0) endIdx = (headers.length > 3) ? 3 : 0;

                const colOptions = headers.map(function (h, i) {
                    return [i, __i18nT('s2') + (i + 1) + __i18nT('s3') + h];
                });

                idColSelect = makeSelect(colOptions, idIdx, onColChange);
                nameColSelect = makeSelect(colOptions, nameIdx, onColChange);
                startColSelect = makeSelect(colOptions, startIdx, onColChange);
                endColSelect = makeSelect(colOptions, endIdx, onColChange);
                lenColSelect = makeSelect([[-1, __i18nT('s4')]].concat(colOptions), lenIdx, onColChange);
                strandColSelect = makeSelect([[-1, __i18nT('s5')]].concat(colOptions), strandIdx, onColChange);

                colMapWrap.appendChild(wrapLabel(__i18nT('s6'), idColSelect));
                colMapWrap.appendChild(wrapLabel(__i18nT('s7'), nameColSelect));
                colMapWrap.appendChild(wrapLabel(__i18nT('s8'), startColSelect));
                colMapWrap.appendChild(wrapLabel(__i18nT('s9'), endColSelect));
                colMapWrap.appendChild(wrapLabel(__i18nT('s10'), lenColSelect));
                colMapWrap.appendChild(wrapLabel(__i18nT('s11'), strandColSelect));

                onColChange();
            }

            function onColChange() {
                if (!strandColSelect) return;
                const v = parseInt(strandColSelect.value, 10);
                strandSettings.style.display = (v >= 0) ? 'block' : 'none';
            }

            function onImport() {
                const text = dataText.value.trim();
                if (!text) { showMsg(msgTip, __i18nT('s12'), 'error'); return; }

                const parsed = parseTable(text);
                if (!parsed || parsed.rows.length === 0) {
                    showMsg(msgTip, __i18nT('s13'), 'error');
                    return;
                }

                hasHeaderValue = looksLikeHeader(parsed.rows);
                let headers, rows;
                if (hasHeaderValue) {
                    headers = parsed.rows[0].slice();
                    rows = parsed.rows.slice(1);
                } else {
                    headers = [];
                    for (let i = 0; i < parsed.maxCols; i++) headers.push(__i18nT('s14') + (i + 1));
                    rows = parsed.rows.slice();
                }

                tableHeader = headers;
                tableRows = rows;

                renderPreview();
                rebuildColumnSelects();
                clearResults();
                genBtn.disabled = false;

                showMsg(msgTip, __i18nT('s15') + rows.length + __i18nT('s16') + headers.length + __i18nT('s17') +
                    (hasHeaderValue ? __i18nT('s18') : __i18nT('s19')), 'success');
                toast(__i18nT('s20') + rows.length + __i18nT('s21'));
            }

            function buildResult() {
                if (!tableHeader.length) return null;

                const idIdx = parseInt(idColSelect.value, 10);
                const nameIdx = parseInt(nameColSelect.value, 10);
                const startIdx = parseInt(startColSelect.value, 10);
                const endIdx = parseInt(endColSelect.value, 10);
                const lenIdx = parseInt(lenColSelect.value, 10);
                const strandIdx = parseInt(strandColSelect.value, 10);

                if (idIdx < 0 || nameIdx < 0 || startIdx < 0 || endIdx < 0) return null;
                if (startIdx === endIdx) return null;

                const useLen = lenIdx >= 0;
                const useStrand = strandIdx >= 0;

                const negSet = new Set((negCharsInput.value || '').split(',')
                    .map(function (s) { return s.trim().toLowerCase(); })
                    .filter(function (s) { return s; }));

                const order = [];
                const groups = new Map();
                const conflicts = new Set();
                let badCount = 0;

                for (let r = 0; r < tableRows.length; r++) {
                    const row = tableRows[r];
                    const id = String(row[idIdx] || '').trim();
                    if (!id) continue;

                    const name = String(row[nameIdx] || '').trim();
                    const sVal = parseFloat(row[startIdx]);
                    const eVal = parseFloat(row[endIdx]);
                    if (isNaN(sVal) || isNaN(eVal)) { badCount++; continue; }

                    let isNeg = false;
                    if (useStrand) {
                        const sv = String(row[strandIdx] || '').trim().toLowerCase();
                        if (negSet.has(sv)) isNeg = true;
                    }

                    let len = null;
                    if (useLen) {
                        const lv = parseFloat(row[lenIdx]);
                        if (!isNaN(lv)) len = lv;
                    }

                    const lo = Math.min(sVal, eVal);
                    const hi = Math.max(sVal, eVal);
                    const expr = isNeg
                        ? (name + '=' + hi + '-' + lo)
                        : (name + '=' + lo + '-' + hi);

                    if (!groups.has(id)) {
                        groups.set(id, { id: id, length: len, domains: [expr] });
                        order.push(id);
                    } else {
                        const g = groups.get(id);
                        if (useLen && len !== null && g.length !== null && g.length !== len) {
                            conflicts.add(id);
                        }
                        if (g.length === null && len !== null) g.length = len;
                        g.domains.push(expr);
                    }
                }

                const idHeader = hasHeaderValue ? (tableHeader[idIdx] || 'ID') : 'ID';
                const outHeader = [idHeader];
                if (useLen) outHeader.push('Length');
                outHeader.push('Domains');

                const outRows = order.map(function (id) {
                    const g = groups.get(id);
                    const row = [g.id];
                    if (useLen) row.push(g.length !== null ? String(g.length) : '');
                    row.push(g.domains.join('|'));
                    return row;
                });

                return {
                    header: outHeader,
                    rows: outRows,
                    conflicts: Array.from(conflicts),
                    useLen: useLen,
                    badCount: badCount
                };
            }

            function renderResult(res) {
                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';

                let thead = '<tr>';
                res.header.forEach(function (h) { thead += '<th>' + escapeHtml(h) + '</th>'; });
                thead += '</tr>';
                resultHead.innerHTML = thead;

                const maxShow = Math.min(res.rows.length, 1000);
                let tbody = '';
                for (let i = 0; i < maxShow; i++) {
                    tbody += '<tr>';
                    for (let j = 0; j < res.rows[i].length; j++) {
                        const s = String(res.rows[i][j] || '');
                        const disp = s.length > 150 ? s.slice(0, 150) + '…' : s;
                        tbody += '<td title="' + escapeHtml(s) + '">' + escapeHtml(disp) + '</td>';
                    }
                    tbody += '</tr>';
                }
                resultBody.innerHTML = tbody;

                resultStats.textContent = __i18nT('s22') + res.rows.length + __i18nT('s23') + res.header.length + __i18nT('s24');

                const lines = [res.header.join('\t')];
                res.rows.forEach(function (row) { lines.push(row.join('\t')); });
                currentResultText = lines.join('\n');

                copyResultBtn.disabled = false;
                downloadResultBtn.disabled = false;
            }

            function clearResults() {
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                resultHead.innerHTML = '';
                resultBody.innerHTML = '';
                resultStats.textContent = '';
                currentResultText = '';
                copyResultBtn.disabled = true;
                downloadResultBtn.disabled = true;
                resultMsg.innerHTML = '';
            }

            function doGenerate() {
                if (!tableHeader.length) {
                    showMsg(paramMsg, __i18nT('s25'), 'warn');
                    return;
                }
                const sIdx = parseInt(startColSelect.value, 10);
                const eIdx = parseInt(endColSelect.value, 10);
                if (sIdx >= 0 && sIdx === eIdx) {
                    showMsg(paramMsg, __i18nT('s26'), 'error');
                    return;
                }
                const res = buildResult();
                if (!res || res.rows.length === 0) {
                    showMsg(paramMsg, __i18nT('s27'), 'warn');
                    return;
                }
                renderResult(res);

                let extra = '';
                if (res.conflicts.length > 0) {
                    extra = __i18nT('s28') + res.conflicts.slice(0, 5).join(', ') +
                        (res.conflicts.length > 5 ? __i18nT('s29') + res.conflicts.length + __i18nT('s30') : '');
                }
                if (res.badCount > 0) {
                    extra += __i18nT('s31') + res.badCount + __i18nT('s32');
                }
                showMsg(paramMsg, __i18nT('s33') + res.rows.length + __i18nT('s34') + extra,
                    res.conflicts.length > 0 ? 'warn' : 'success');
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
                    showMsg(resultMsg, __i18nT('s35'), 'success');
                    toast(__i18nT('s36'));
                } catch (e) {
                    showMsg(resultMsg, __i18nT('s37'), 'error');
                }
                document.body.removeChild(ta);
            }
            function copyResult() {
                if (!currentResultText) { showMsg(resultMsg, __i18nT('s38'), 'error'); return; }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(currentResultText).then(function () {
                        showMsg(resultMsg, __i18nT('s39'), 'success'); toast(__i18nT('s40'));
                    }).catch(function () { fallbackCopy(currentResultText); });
                } else {
                    fallbackCopy(currentResultText);
                }
            }
            function downloadResult() {
                if (!currentResultText) { showMsg(resultMsg, __i18nT('s41'), 'error'); return; }
                const blob = new Blob(['\uFEFF' + bdtTsvToCsv(currentResultText)], { type: 'text/csv;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'domain_annotations.csv';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(resultMsg, __i18nT('s42'), 'success');
                toast(__i18nT('s43'));
            }

            window.switchInput = function () {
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
                hasHeaderValue = false;
                colMapWrap.innerHTML = __i18nT('s44');
                strandSettings.style.display = 'none';
                previewArea.style.display = 'none';
                genBtn.disabled = true;
                clearResults();
                msgTip.innerHTML = '';
                paramMsg.innerHTML = '';
            };

            dataFile.addEventListener('change', function (e) {
                const f = e.target.files && e.target.files[0];
                if (!f) return;
                const r = new FileReader();
                r.onload = function (ev) {
                    dataText.value = ev.target.result;
                    onImport();
                };
                r.readAsText(f);
                this.value = '';
            });

            dataText.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    onImport();
                }
            });

            importBtn.addEventListener('click', onImport);

            exampleBtn.addEventListener('click', function () {
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                window.switchInput();
                dataText.value = EXAMPLE_DATA;
                onImport();
            });

            genBtn.addEventListener('click', doGenerate);
            copyResultBtn.addEventListener('click', copyResult);
            downloadResultBtn.addEventListener('click', downloadResult);

            window.switchInput();
            genBtn.disabled = true;
            copyResultBtn.disabled = true;
            downloadResultBtn.disabled = true;

        })();
