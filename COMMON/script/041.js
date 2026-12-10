/* 041 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["041"] = { zh: {"s1":"<span class=\"tip-text\" style=\"margin:0;\">请先导入表格数据</span>","s2":"列","s3":"列","s4":"第","s5":"列 ","s6":"（自动生成）","s7":"序列名称列","s8":"序列列","s9":"⚠️ 序列中含有非标准字符：","s10":"逗号","s11":"（","s12":" 行 × ","s13":" 列，","s14":" 分隔）","s15":"\n...（预览已截断，复制或下载可获取完整内容）","s16":"（","s17":" 条序列，共 ","s18":" 字符）","s19":"⚠️ 当前没有FASTA数据","s20":"✅ 已生成表格：","s21":" 行 × ","s22":" 列","s23":"⚠️ 当前没有表格数据","s24":"⚠️ 未生成有效序列，请检查列映射","s25":"✅ 已生成FASTA：","s26":" 条序列","s27":"❌ 请先选择文件或粘贴数据","s28":"<span class=\"tip-text\" style=\"margin:0;\">请先导入表格数据</span>","s29":"❌ 未解析到有效FASTA序列","s30":"✅ 识别为FASTA格式，共 ","s31":" 条序列","s32":"识别为FASTA，共 ","s33":" 条序列","s34":"❌ 表格解析失败，请检查分隔符","s35":"✅ 识别为表格格式，共 ","s36":" 行 × ","s37":" 列","s38":"识别为表格，共 ","s39":" 行","s40":"✅ 已复制结果","s41":"已复制","s42":"❌ 复制失败，请手动复制","s43":"❌ 无内容可复制","s44":"✅ 已复制结果","s45":"已复制","s46":"❌ 无内容可下载","s47":"✅ 已下载 ","s48":"已下载","s49":"<span class=\"tip-text\" style=\"margin:0;\">请先导入表格数据</span>"}, en: {"s1":"<span class=\"tip-text\" style=\"margin:0;\">Please import table data first</span>","s2":"Col","s3":"Col","s4":"Col ","s5":" ","s6":"(auto-generated)","s7":"Sequence name column","s8":"Sequence column","s9":"⚠️ Sequences contain non-standard characters: ","s10":"Comma","s11":"(","s12":" rows × ","s13":" columns, ","s14":"-separated)","s15":"\n... (preview truncated, copy or download for the full content)","s16":"(","s17":" sequences, ","s18":" characters)","s19":"⚠️ No FASTA data available","s20":"✅ Table generated: ","s21":" rows × ","s22":" columns","s23":"⚠️ No table data available","s24":"⚠️ No valid sequences generated, please check the column mapping","s25":"✅ FASTA generated: ","s26":" sequences","s27":"❌ Please select a file or paste data","s28":"<span class=\"tip-text\" style=\"margin:0;\">Please import table data first</span>","s29":"❌ No valid FASTA sequences found","s30":"✅ Detected FASTA format, ","s31":" sequences","s32":"Detected FASTA, ","s33":" sequences","s34":"❌ Failed to parse table, please check the delimiter","s35":"✅ Detected table format, ","s36":" rows × ","s37":" columns","s38":"Detected table, ","s39":" rows","s40":"✅ Result copied","s41":"Copied","s42":"❌ Copy failed, please copy manually","s43":"❌ Nothing to copy","s44":"✅ Result copied","s45":"Copied","s46":"❌ Nothing to download","s47":"✅ Downloaded ","s48":"Downloaded","s49":"<span class=\"tip-text\" style=\"margin:0;\">Please import table data first</span>"} };
/* 041.FASTA_Table_converter.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "041");
(function () {
            'use strict';

            const dataFile = document.getElementById('dataFile');
            const dataText = document.getElementById('dataText');
            const convertBtn = document.getElementById('convertBtn');
            const exampleFastaBtn = document.getElementById('exampleFastaBtn');
            const exampleTableBtn = document.getElementById('exampleTableBtn');
            const msgTip = document.getElementById('msgTip');

            const directionRadios = document.querySelectorAll('input[name="direction"]');
            const f2tPanel = document.getElementById('f2tPanel');
            const t2fPanel = document.getElementById('t2fPanel');

            const outTableDelim = document.getElementById('outTableDelim');

            const inDelim = document.getElementById('inDelim');
            const hasHeader = document.getElementById('hasHeader');
            const wrapWidth = document.getElementById('wrapWidth');
            const upperSeq = document.getElementById('upperSeq');
            const colMapWrap = document.getElementById('colMapWrap');

            const runBtn = document.getElementById('runBtn');
            const paramMsg = document.getElementById('paramMsg');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const tableResultWrap = document.getElementById('tableResultWrap');
            const fastaResultWrap = document.getElementById('fastaResultWrap');
            const resultHead = document.getElementById('resultHead');
            const resultBody = document.getElementById('resultBody');
            const resultStats = document.getElementById('resultStats');
            const copyResultBtn = document.getElementById('copyResultBtn');
            const downloadResultBtn = document.getElementById('downloadResultBtn');
            const resultMsg = document.getElementById('resultMsg');

            let parsedFasta = null;      // [{name, seq}]
            let parsedTable = null;      // {delim, rows, maxCols}
            let currentResultText = '';
            let currentResultType = '';  // 'table' | 'fasta'
            let idColSelect = null, seqColSelect = null;
            let currentResultRows = null;

            const EXAMPLE_FASTA =
                '>seq1 Example sequence one\n' +
                'ATGCGTACGTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGC\n' +
                '>seq2 Example sequence two\n' +
                'ATGAAACCCGGGTTTAAACCCGGGTTTAAACCCGGGTTTAAACCCGGGTTTAAACCC\n' +
                '>seq3 Example sequence three\n' +
                'ATGCCCGGGAAATTTCCCGGGAAATTTCCCGGGAAATTTCCCGGGAAATTTCCCGGG';

            const EXAMPLE_TABLE =
                'ID\tSequence\tLength\n' +
                'seq1 Example sequence one\tATGCGTACGTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGCTAGC\t60\n' +
                'seq2 Example sequence two\tATGAAACCCGGGTTTAAACCCGGGTTTAAACCCGGGTTTAAACCCGGGTTTAAACCC\t60\n' +
                'seq3 Example sequence three\tATGCCCGGGAAATTTCCCGGGAAATTTCCCGGGAAATTTCCCGGGAAATTTCCCGGG\t60';

            function showMsg(el, msg, type) {
                el.innerHTML = '<span class="' + type + '">' + msg + '</span>';
                setTimeout(function () {
                    if (el.innerHTML === '<span class="' + type + '">' + msg + '</span>') {
                        el.innerHTML = '';
                    }
                }, 6000);
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function escapeHtml(str) {
                if (str === null || str === undefined) return '';
                return String(str).replace(/[&<>"]/g, function (m) {
                    if (m === '&') return '&amp;';
                    if (m === '<') return '&lt;';
                    if (m === '>') return '&gt;';
                    if (m === '"') return '&quot;';
                    return m;
                });
            }

            function detectFormat(text) {
                const lines = text.split(/\r?\n/).filter(function (l) { return l.trim() !== ''; });
                if (lines.length === 0) return 'empty';
                return lines[0].trim().charAt(0) === '>' ? 'fasta' : 'table';
            }

            function detectDelimiter(text) {
                const lines = text.split(/\r?\n/).filter(function (l) { return l.trim() !== ''; });
                if (lines.length === 0) return '\t';
                const first = lines[0];
                if (first.indexOf('\t') >= 0) return '\t';
                if (first.indexOf(',') >= 0) return ',';
                if (first.indexOf(';') >= 0) return ';';
                if (first.indexOf(' ') >= 0) return ' ';
                return '\t';
            }

            function getForcedDelim() {
                const v = inDelim.value;
                if (v === 'tab') return '\t';
                if (v === 'comma') return ',';
                if (v === 'semicolon') return ';';
                if (v === 'space') return ' ';
                return null;
            }

            function parseFastaText(text) {
                const lines = text.split(/\r?\n/);
                const records = [];
                let cur = null;
                for (let i = 0; i < lines.length; i++) {
                    const t = lines[i].trim();
                    if (!t) continue;
                    if (t.charAt(0) === '>') {
                        if (cur) records.push(cur);
                        cur = { name: t.slice(1).trim(), seq: '' };
                    } else if (cur) {
                        cur.seq += t.replace(/\s+/g, '');
                    }
                }
                if (cur) records.push(cur);
                return records;
            }

            function parseTableText(text, forcedDelim) {
                const delim = forcedDelim || detectDelimiter(text);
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
                const keyWords = ['id', 'name', 'seq', 'sequence', 'desc', 'description',
                    'length', 'len', 'accession', 'acc', 'taxon', 'species', 'strain',
                    'seqid', 'sequenceid', 'identifier', 'bases', 'nucleotides'];
                let hit = 0;
                first.forEach(function (c) {
                    const n = String(c || '').toLowerCase().replace(/[\s_\-\.]+/g, '');
                    if (keyWords.indexOf(n) >= 0) hit++;
                });
                return hit > 0;
            }

            function autoMatchColumn(row, keywords) {
                if (!row || row.length === 0) return -1;
                const norm = row.map(function (h) {
                    return String(h || '').toLowerCase().replace(/[\s_\-\.]+/g, '');
                });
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

            function getDirection() {
                for (let i = 0; i < directionRadios.length; i++) {
                    if (directionRadios[i].checked) return directionRadios[i].value;
                }
                return 'f2t';
            }

            function setDirection(val) {
                directionRadios.forEach(function (r) { r.checked = (r.value === val); });
            }

            function onDirectionChange() {
                const dir = getDirection();
                f2tPanel.style.display = (dir === 'f2t') ? 'block' : 'none';
                t2fPanel.style.display = (dir === 't2f') ? 'block' : 'none';
            }

            function makeColSelect(options, value) {
                const sel = document.createElement('select');
                sel.style.padding = '4px 8px';
                options.forEach(function (opt) {
                    const o = document.createElement('option');
                    o.value = opt[0];
                    o.textContent = opt[1];
                    sel.appendChild(o);
                });
                sel.value = value;
                sel.addEventListener('change', function () { doConvert(); });
                return sel;
            }

            function wrapLabel(labelText, el) {
                const item = document.createElement('div');
                item.className = 'param-item';
                const label = document.createElement('label');
                label.textContent = labelText;
                item.appendChild(label);
                item.appendChild(el);
                return item;
            }

            function rebuildColumnSelects() {
                colMapWrap.innerHTML = '';
                idColSelect = seqColSelect = null;

                if (!parsedTable) {
                    colMapWrap.innerHTML = __i18nT('s1');
                    return;
                }

                const withHeader = hasHeader.checked;
                const nCols = parsedTable.maxCols;
                const rows = parsedTable.rows;
                const headers = [];
                for (let i = 0; i < nCols; i++) {
                    headers.push(withHeader ? (rows[0][i] || (__i18nT('s2') + (i + 1))) : (__i18nT('s3') + (i + 1)));
                }

                let idIdx = -1, seqIdx = -1;
                if (withHeader) {
                    const nameRow = rows[0];
                    idIdx = autoMatchColumn(nameRow, ['id', 'seqid', 'sequenceid', 'identifier', 'accession', 'acc', 'name']);
                    seqIdx = autoMatchColumn(nameRow, ['sequence', 'seq', 'bases', 'dna', 'nucleotides', 'sequences']);
                }
                if (idIdx < 0) idIdx = (nCols >= 2) ? 0 : -1;
                if (seqIdx < 0) seqIdx = (nCols >= 2) ? 1 : 0;

                /* 保证名称列与序列列不相同 */
                if (idIdx >= 0 && seqIdx === idIdx) {
                    seqIdx = -1;
                    for (let i = 0; i < nCols; i++) {
                        if (i !== idIdx) { seqIdx = i; break; }
                    }
                    if (seqIdx < 0) seqIdx = idIdx;
                }

                const colOptions = headers.map(function (h, i) {
                    return [i, __i18nT('s4') + (i + 1) + __i18nT('s5') + h];
                });

                idColSelect = makeColSelect([[-1, __i18nT('s6')]].concat(colOptions), idIdx);
                seqColSelect = makeColSelect(colOptions, seqIdx);

                colMapWrap.appendChild(wrapLabel(__i18nT('s7'), idColSelect));
                colMapWrap.appendChild(wrapLabel(__i18nT('s8'), seqColSelect));
            }

            function getCopyPayload() {
                if (currentResultType === 'table' && currentResultRows) return bdtToTSV(currentResultRows);
                return currentResultText;
            }

            function buildTableResult() {
                const delim = (outTableDelim.value === 'comma') ? ',' : '\t';
                const header = ['ID', 'Sequence', 'Length'];

                const rows = parsedFasta.map(function (r) {
                    return [r.name, r.seq, String(r.seq.length)];
                });

                return { type: 'table', header: header, rows: rows, delim: delim };
            }

            function buildFastaResult() {
                if (!parsedTable || !seqColSelect || !idColSelect) return null;

                const withHeader = hasHeader.checked;
                const idIdx = parseInt(idColSelect.value, 10);
                const seqIdx = parseInt(seqColSelect.value, 10);

                if (isNaN(seqIdx) || seqIdx < 0) return null;

                const rows = withHeader ? parsedTable.rows.slice(1) : parsedTable.rows.slice();
                const wrap = Math.max(0, parseInt(wrapWidth.value, 10) || 0);
                const upper = upperSeq.checked;

                let out = '';
                let count = 0;
                let autoIdx = 0;
                const badChars = {};

                for (let r = 0; r < rows.length; r++) {
                    const row = rows[r];
                    const rawSeq = (row[seqIdx] !== undefined) ? String(row[seqIdx]) : '';
                    const seq = rawSeq.replace(/\s+/g, '');
                    if (!seq) continue;

                    let name = '';
                    if (idIdx >= 0 && row[idIdx] !== undefined) name = String(row[idIdx]).trim();
                    if (!name) { autoIdx++; name = 'seq' + autoIdx; }

                    for (let c = 0; c < seq.length; c++) {
                        const ch = seq.charAt(c);
                        if (!/[A-Za-z\-\.\*\?]/.test(ch)) badChars[ch] = true;
                    }

                    const outSeq = upper ? seq.toUpperCase() : seq;

                    out += '>' + name + '\n';
                    if (wrap > 0) {
                        for (let i = 0; i < outSeq.length; i += wrap) {
                            out += outSeq.slice(i, i + wrap) + '\n';
                        }
                    } else {
                        out += outSeq + '\n';
                    }
                    count++;
                }

                const badList = Object.keys(badChars);
                if (badList.length > 0) {
                    showMsg(paramMsg, __i18nT('s9') + badList.slice(0, 10).join(' '), 'warn');
                }

                return { type: 'fasta', text: out, count: count };
            }

            function renderResult(res) {
                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';

                if (res.type === 'table') {
                    tableResultWrap.style.display = 'block';
                    fastaResultWrap.style.display = 'none';

                    let thead = '<tr>';
                    res.header.forEach(function (h) { thead += '<th>' + escapeHtml(h) + '</th>'; });
                    thead += '</tr>';
                    resultHead.innerHTML = thead;

                    const maxShow = Math.min(res.rows.length, 500);
                    let tbody = '';
                    for (let i = 0; i < maxShow; i++) {
                        tbody += '<tr>';
                        for (let j = 0; j < res.rows[i].length; j++) {
                            const s = (res.rows[i][j] === undefined || res.rows[i][j] === null)
                                ? '' : String(res.rows[i][j]);
                            const disp = s.length > 80 ? s.slice(0, 80) + '…' : s;
                            tbody += '<td title="' + escapeHtml(s) + '">' + escapeHtml(disp) + '</td>';
                        }
                        tbody += '</tr>';
                    }
                    resultBody.innerHTML = tbody;

                    const delimName = (res.delim === '\t') ? 'Tab' : __i18nT('s10');
                    resultStats.textContent = __i18nT('s11') + res.rows.length + __i18nT('s12') +
                        res.header.length + __i18nT('s13') + delimName + __i18nT('s14');

                    const lines = [res.header.join(res.delim)];
                    res.rows.forEach(function (row) { lines.push(row.join(res.delim)); });
                    currentResultText = lines.join('\n');
                    currentResultType = 'table';
                    currentResultRows = [res.header].concat(res.rows);

                } else {
                    tableResultWrap.style.display = 'none';
                    fastaResultWrap.style.display = 'block';

                    const text = res.text || '';
                    const preview = text.length > 5000
                        ? text.slice(0, 5000) + __i18nT('s15')
                        : text;
                    fastaResultWrap.textContent = preview;

                    resultStats.textContent = __i18nT('s16') + res.count + __i18nT('s17') + text.length + __i18nT('s18');
                    currentResultText = text;
                    currentResultType = 'fasta';
                }

                copyResultBtn.disabled = false;
                downloadResultBtn.disabled = false;
            }

            function clearResults() {
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                tableResultWrap.style.display = 'none';
                fastaResultWrap.style.display = 'none';
                resultHead.innerHTML = '';
                resultBody.innerHTML = '';
                fastaResultWrap.textContent = '';
                resultStats.textContent = '';
                currentResultText = '';
                currentResultType = '';
                copyResultBtn.disabled = true;
                downloadResultBtn.disabled = true;
                resultMsg.innerHTML = '';
            }

            function doConvert() {
                const dir = getDirection();

                if (dir === 'f2t') {
                    if (!parsedFasta || parsedFasta.length === 0) {
                        showMsg(paramMsg, __i18nT('s19'), 'warn');
                        return;
                    }
                    const res = buildTableResult();
                    renderResult(res);
                    showMsg(paramMsg, __i18nT('s20') + res.rows.length + __i18nT('s21') +
                        res.header.length + __i18nT('s22'), 'success');
                } else {
                    if (!parsedTable) {
                        showMsg(paramMsg, __i18nT('s23'), 'warn');
                        return;
                    }
                    const res = buildFastaResult();
                    if (!res || res.count === 0) {
                        showMsg(paramMsg, __i18nT('s24'), 'warn');
                        return;
                    }
                    renderResult(res);
                    showMsg(paramMsg, __i18nT('s25') + res.count + __i18nT('s26'), 'success');
                }
            }

            function reConvertIfPossible() {
                if (getDirection() === 'f2t' && parsedFasta) {
                    doConvert();
                } else if (getDirection() === 't2f' && parsedTable) {
                    doConvert();
                }
            }

            function onImport() {
                const text = dataText.value.trim();
                if (!text) {
                    showMsg(msgTip, __i18nT('s27'), 'error');
                    return;
                }

                const fmt = detectFormat(text);

                if (fmt === 'fasta') {
                    parsedFasta = parseFastaText(text);
                    parsedTable = null;
                    idColSelect = seqColSelect = null;
                    colMapWrap.innerHTML = __i18nT('s28');

                    if (parsedFasta.length === 0) {
                        showMsg(msgTip, __i18nT('s29'), 'error');
                        return;
                    }
                    setDirection('f2t');
                    onDirectionChange();
                    showMsg(msgTip, __i18nT('s30') + parsedFasta.length + __i18nT('s31'), 'success');
                    toast(__i18nT('s32') + parsedFasta.length + __i18nT('s33'));

                } else {
                    parsedFasta = null;
                    parsedTable = parseTableText(text, getForcedDelim());
                    if (!parsedTable || parsedTable.rows.length === 0) {
                        showMsg(msgTip, __i18nT('s34'), 'error');
                        return;
                    }
                    hasHeader.checked = looksLikeHeader(parsedTable.rows);
                    setDirection('t2f');
                    onDirectionChange();
                    rebuildColumnSelects();
                    showMsg(msgTip, __i18nT('s35') + parsedTable.rows.length +
                        __i18nT('s36') + parsedTable.maxCols + __i18nT('s37'), 'success');
                    toast(__i18nT('s38') + parsedTable.rows.length + __i18nT('s39'));
                }

                runBtn.disabled = false;
                doConvert();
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
                    showMsg(resultMsg, __i18nT('s40'), 'success');
                    toast(__i18nT('s41'));
                } catch (e) {
                    showMsg(resultMsg, __i18nT('s42'), 'error');
                }
                document.body.removeChild(ta);
            }

            function copyResult() {
                if (!currentResultText) {
                    showMsg(resultMsg, __i18nT('s43'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(getCopyPayload()).then(function () {
                        showMsg(resultMsg, __i18nT('s44'), 'success');
                        toast(__i18nT('s45'));
                    }).catch(function () {
                        fallbackCopy(getCopyPayload());
                    });
                } else {
                    fallbackCopy(getCopyPayload());
                }
            }

            function downloadResult() {
                if (!currentResultText) {
                    showMsg(resultMsg, __i18nT('s46'), 'error');
                    return;
                }

                let content, filename, mime;
                if (currentResultType === 'table') {
                    const isComma = (outTableDelim.value === 'comma');
                    content = '\uFEFF' + currentResultText;
                    filename = isComma ? 'converted_table.csv' : 'converted_table.tsv';
                    mime = isComma
                        ? 'text/csv;charset=utf-8'
                        : 'text/tab-separated-values;charset=utf-8';
                } else {
                    content = currentResultText;
                    filename = 'converted_sequences.fasta';
                    mime = 'text/plain;charset=utf-8';
                }

                const blob = new Blob([content], { type: mime });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = filename;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);

                showMsg(resultMsg, __i18nT('s47') + filename, 'success');
                toast(__i18nT('s48'));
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
                parsedFasta = null;
                parsedTable = null;
                idColSelect = seqColSelect = null;
                colMapWrap.innerHTML = __i18nT('s49');
                runBtn.disabled = true;
                clearResults();
                msgTip.innerHTML = '';
                paramMsg.innerHTML = '';
            };

            dataFile.addEventListener('change', function (e) {
                const file = e.target.files && e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function (ev) {
                    dataText.value = ev.target.result;
                    onImport();
                };
                reader.readAsText(file);
                this.value = '';
            });

            dataText.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    onImport();
                }
            });

            convertBtn.addEventListener('click', function () {
                onImport();
            });

            exampleFastaBtn.addEventListener('click', function () {
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                window.switchInput();
                dataText.value = EXAMPLE_FASTA;
                onImport();
            });

            exampleTableBtn.addEventListener('click', function () {
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                window.switchInput();
                dataText.value = EXAMPLE_TABLE;
                onImport();
            });

            directionRadios.forEach(function (r) {
                r.addEventListener('change', function () {
                    onDirectionChange();
                    reConvertIfPossible();
                });
            });

            hasHeader.addEventListener('change', function () {
                if (!parsedTable) return;
                rebuildColumnSelects();
                doConvert();
            });

            inDelim.addEventListener('change', function () {
                const text = dataText.value.trim();
                if (!text) return;
                if (detectFormat(text) !== 'table') return;
                parsedTable = parseTableText(text, getForcedDelim());
                if (!parsedTable) return;
                hasHeader.checked = looksLikeHeader(parsedTable.rows);
                rebuildColumnSelects();
                doConvert();
            });

            [outTableDelim, upperSeq, wrapWidth].forEach(function (el) {
                el.addEventListener('change', reConvertIfPossible);
            });

            runBtn.addEventListener('click', function () {
                doConvert();
            });

            copyResultBtn.addEventListener('click', copyResult);
            downloadResultBtn.addEventListener('click', downloadResult);

            window.switchInput();
            onDirectionChange();
            runBtn.disabled = true;
            copyResultBtn.disabled = true;
            downloadResultBtn.disabled = true;

        })();
