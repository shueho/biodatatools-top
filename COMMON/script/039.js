/* 039 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["039"] = { zh: {"s1":"（至少","s2":"个样本）","s3":"当前设置：将保留在至少 <strong>","s4":"</strong> 的样本","s5":"中相对丰度 &gt; <strong>","s6":"</strong> 的 ASV/OTU/物种/基因。","s7":"当前设置：将保留检出流行度 ≥ <strong>","s8":" <strong>且</strong>平均相对丰度 &gt; <strong>","s9":"</strong> 的 ASV/OTU/物种/基因。","s10":"当前设置：将保留检出流行度 ≥ <strong>","s11":" <strong>或</strong>平均相对丰度 &gt; <strong>","s12":"</strong> 的 ASV/OTU/物种/基因。","s13":"当前设置：<strong>不进行行筛选</strong>；将相对丰度 &lt; <strong>","s14":"</strong> 的丰度值定义为0。","s15":"（共 ","s16":" 个项目）","s17":"\" style=\"color:#999;text-align:center;\">... 仅预览前 ","s18":" 行，完整数据仍会参与计算</td></tr>","s19":"❌ 表格解析失败，请检查数据格式（至少需要表头 + 1 行数据）","s20":"✅ 已加载 ","s21":" 行 × ","s22":" 列","s23":"已加载 ","s24":" 行数据","s25":"❌ 请选择文件","s26":"❌ 请粘贴表格数据","s27":"❌ 请先导入数据","s28":"❌ 没有可用的样本丰度列，请检查起始列号","s29":"⚠️ 按当前阈值筛选后没有保留任何行，请调整阈值后重试","s30":"筛选结果为空","s31":"模式一","s32":"模式二","s33":"模式三","s34":"模式四","s35":"（不筛选，相对丰度 < ","s36":" 置零）","s37":"（流行度 ≥ ","s38":"，相对丰度阈值 ","s39":"）","s40":"✅ 计算完成：","s41":"，输出 ","s42":"，保留 ","s43":" 行","s44":"相对丰度","s45":"原始计数","s46":"计算完成，保留 ","s47":" 行","s48":"\" style=\"color:#999;text-align:center;\">... 仅预览前 ","s49":" 行，完整数据请复制或导出</td></tr>","s50":"（筛选前项目 ","s51":" 项，筛选后 ","s52":" 项）","s53":"❌ 无结果可复制","s54":"✅ 已复制结果（TSV格式）","s55":"已复制","s56":"✅ 已复制结果","s57":"已复制","s58":"❌ 复制失败，请手动复制","s59":"❌ 无结果可导出","s60":"✅ 表格已导出","s61":"已导出","s62":"❌ 请选择文件或粘贴数据","s63":"❌ 起始列号无效，请填写 2 ~ ","sResidual1":" 之间的整数"}, en: {"s1":" (at least ","s2":" samples)","s3":"Current settings: Keep ASV/OTU/species/genes with relative abundance &gt; <strong>","s4":"</strong> in at least <strong>","s5":"</strong>","s6":" of samples.","s7":"Current settings: Keep ASV/OTU/species/genes with prevalence ≥ <strong>","s8":" <strong>AND</strong> mean relative abundance &gt; <strong>","s9":"</strong>.","s10":"Current settings: Keep ASV/OTU/species/genes with prevalence ≥ <strong>","s11":" <strong>OR</strong> mean relative abundance &gt; <strong>","s12":"</strong>.","s13":"Current settings: <strong>No row filtering</strong>; relative abundance values &lt; <strong>","s14":"</strong> are set to 0.","s15":"(Total ","s16":" items)","s17":"\" style=\"color:#999;text-align:center;\">... Only first ","s18":" rows shown, full data will be used in calculation</td></tr>","s19":"❌ Table parsing failed, please check data format (at least header + 1 data row required)","s20":"✅ Loaded ","s21":" rows × ","s22":" columns","s23":"Loaded ","s24":" rows","s25":"❌ Please select a file","s26":"❌ Please paste table data","s27":"❌ Please load data first","s28":"❌ No available sample abundance columns, please check start column","s29":"⚠️ No rows retained after filtering with current thresholds, please adjust and retry","s30":"Filtering result is empty","s31":"Mode 1","s32":"Mode 2","s33":"Mode 3","s34":"Mode 4","s35":" (No filtering, relative abundance < ","s36":" set to 0)","s37":" (Prevalence ≥ ","s38":", relative abundance threshold ","s39":")","s40":"✅ Calculation complete: ","s41":", output ","s42":", retained ","s43":" rows","s44":"relative abundance","s45":"raw counts","s46":"Calculation complete, retained ","s47":" rows","s48":"\" style=\"color:#999;text-align:center;\">... Only first ","s49":" rows shown, full data please copy or export</td></tr>","s50":"(Before filtering: ","s51":" items, After filtering: ","s52":" items)","s53":"❌ No results to copy","s54":"✅ Copied results (TSV format)","s55":"Copied","s56":"✅ Copied results","s57":"Copied","s58":"❌ Copy failed, please copy manually","s59":"❌ No results to export","s60":"✅ Table exported","s61":"Exported","s62":"❌ Please select a file or paste data","s63":"❌ Invalid start column, please enter an integer between 2 and ","sResidual1":""} };
/* 039.Abundance_table_filter.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "039");
(function() {
            'use strict';

            const dataFile = document.getElementById('dataFile');
            const dataText = document.getElementById('dataText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');

            const previewArea = document.getElementById('previewArea');
            const previewHead = document.getElementById('previewHead');
            const previewBody = document.getElementById('previewBody');
            const previewDim = document.getElementById('previewDim');

            const startCol = document.getElementById('startCol');
            const outType = document.getElementById('outType');
            const filterMode = document.getElementById('filterMode');
            const prevCutoff = document.getElementById('prevCutoff');
            const abundCutoff = document.getElementById('abundCutoff');
            const runBtn = document.getElementById('runBtn');
            const paramMsg = document.getElementById('paramMsg');
            const modeHintBox = document.getElementById('modeHintBox');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultHead = document.getElementById('resultHead');
            const resultBody = document.getElementById('resultBody');
            const resultStats = document.getElementById('resultStats');
            const copyResultBtn = document.getElementById('copyResultBtn');
            const exportResultBtn = document.getElementById('exportResultBtn');
            const resultMsg = document.getElementById('resultMsg');

            const EXAMPLE =
                'ASV_ID\tTaxon\tS1\tS2\tS3\tS4\tS5\tS6\n' +
                'ASV_1\td__Bacteria;p__Proteobacteria\t120\t135\t98\t110\t150\t142\n' +
                'ASV_2\td__Bacteria;p__Firmicutes\t15\t18\t22\t0\t3\t25\n' +
                'ASV_3\td__Bacteria;p__Actinobacteriota\t0\t2\t1\t0\t0\t3\n' +
                'ASV_4\td__Bacteria;p__Bacteroidota\t88\t76\t91\t102\t69\t95\n' +
                'ASV_5\td__Bacteria;p__Firmicutes\t0\t0\t0\t1\t0\t0\n' +
                'ASV_6\td__Archaea;p__Halobacterota\t2\t0\t4\t0\t1\t0\n' +
                'ASV_7\td__Bacteria;p__Proteobacteria\t64\t58\t72\t66\t80\t61\n' +
                'ASV_8\td__Bacteria;p__Cyanobacteria\t0\t0\t1\t0\t0\t0';

            let header = [];
            let rows = [];
            let resultHeader = [];
            let resultRows = [];
            let resultText = '';

            function showMsg(el, msg, type) {
                el.innerHTML = `<span class="${type}">${msg}</span>`;
                if (el === msgTip || el === paramMsg || el === resultMsg) {
                    setTimeout(() => {
                        if (el.innerHTML === `<span class="${type}">${msg}</span>`) el.innerHTML = '';
                    }, 6000);
                }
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

            function detectDelim(text) {
                const first = text.split(/\r?\n/).find(l => l.trim() !== '');
                if (!first) return '\t';
                if (first.includes('\t')) return '\t';
                if (first.includes(',')) return ',';
                return '\t';
            }

            function parseTable(text) {
                const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
                if (lines.length < 2) return null;
                const delim = detectDelim(text);
                const raw = lines.map(l => l.split(delim).map(c => c.trim()));
                let maxLen = 0;
                raw.forEach(r => { if (r.length > maxLen) maxLen = r.length; });
                raw.forEach(r => { while (r.length < maxLen) r.push(''); });
                return { header: raw[0], rows: raw.slice(1) };
            }

            function fmtRel(v) {
                if (!isFinite(v) || v === 0) return '0';
                if (v < 1e-12) return v.toExponential(4);
                let s = v.toFixed(12);
                s = s.replace(/0+$/, '');
                if (s.endsWith('.')) s = s.slice(0, -1);
                return s;
            }

            function fmtCount(v) {
                if (!isFinite(v)) return '0';
                return String(v);
            }

            function toPercentStr(v) {
                if (!isFinite(v) || v === 0) return '0%';
                const p = v * 100;
                if (p >= 100) return p.toFixed(0) + '%';
                let s;
                if (p >= 10) s = p.toFixed(2);
                else if (p >= 1) s = p.toFixed(2);
                else if (p >= 0.01) s = p.toFixed(4);
                else s = p.toExponential(2);
                s = s.replace(/\.?0+$/, '');
                if (s === '') s = '0';
                return s + '%';
            }

            function toPlainNumberStr(v) {
                if (!isFinite(v)) return '0';
                return String(v);
            }

            function calcNeedSamples(prevTh) {
                if (rows.length === 0 || header.length === 0) return null;
                if (isNaN(prevTh)) return null;
                const sc = parseInt(startCol.value, 10);
                if (isNaN(sc) || sc < 2 || sc > header.length) return null;
                const nSample = header.length - (sc - 1);
                if (nSample <= 0) return null;
                return Math.ceil(prevTh * nSample);
            }

            function updateModeHint() {
                const mode = filterMode.value;
                const prevTh = parseFloat(prevCutoff.value);
                const abundTh = parseFloat(abundCutoff.value);

                const prevPct = isNaN(prevTh) ? '0%' : toPercentStr(prevTh);
                const abundStr = isNaN(abundTh) ? '0' : toPlainNumberStr(abundTh);

                const needCount = calcNeedSamples(prevTh);
                let sampleText = '';
                if (needCount !== null) {
                    sampleText = `${__i18nT('s1')}${needCount}${__i18nT('s2')}`;
                }

                let text = '';
                if (mode === 'in') {
                    text = `${__i18nT('s3')}${prevPct}${__i18nT('s4')}${sampleText}${__i18nT('s5')}${abundStr}${__i18nT('s6')}`;
                } else if (mode === 'and') {
                    text = `${__i18nT('s7')}${prevPct}</strong>${sampleText}${__i18nT('s8')}${abundStr}${__i18nT('s9')}`;
                } else if (mode === 'or') {
                    text = `${__i18nT('s10')}${prevPct}</strong>${sampleText}${__i18nT('s11')}${abundStr}${__i18nT('s12')}`;
                } else if (mode === 'zero') {
                    text = `${__i18nT('s13')}${abundStr}${__i18nT('s14')}`;
                }
                modeHintBox.innerHTML = text;
            }

            function updateModeUI() {
                const isZero = filterMode.value === 'zero';
                prevCutoff.disabled = isZero;
                updateModeHint();
            }

            function renderPreview() {
                if (header.length === 0 || rows.length === 0) return;
                previewArea.style.display = 'block';
                previewDim.textContent = `${__i18nT('s15')}${rows.length}${__i18nT('s16')}`;

                let thead = '<tr>';
                header.forEach(h => thead += `<th>${escapeHtml(h)}</th>`);
                thead += '</tr>';
                previewHead.innerHTML = thead;

                const maxShow = Math.min(rows.length, 50);
                let tbody = '';
                for (let i = 0; i < maxShow; i++) {
                    tbody += '<tr>';
                    for (let j = 0; j < header.length; j++) {
                        tbody += `<td>${escapeHtml(rows[i][j] !== undefined ? rows[i][j] : '')}</td>`;
                    }
                    tbody += '</tr>';
                }
                if (rows.length > maxShow) {
                    tbody += `<tr><td colspan="${header.length}${__i18nT('s17')}${maxShow}${__i18nT('s18')}`;
                }
                previewBody.innerHTML = tbody;
            }

            function loadData(text) {
                const parsed = parseTable(text);
                if (!parsed) {
                    showMsg(msgTip, __i18nT('s19'), 'error');
                    return false;
                }
                header = parsed.header;
                rows = parsed.rows;

                const maxCol = header.length;
                let sc = parseInt(startCol.value, 10);
                if (isNaN(sc) || sc < 2) sc = 2;
                if (sc > maxCol) sc = maxCol;
                startCol.value = sc;

                renderPreview();
                clearResults();
                runBtn.disabled = false;
                updateModeHint();
                showMsg(msgTip, `${__i18nT('s20')}${rows.length}${__i18nT('s21')}${header.length}${__i18nT('s22')}`, 'success');
                toast(`${__i18nT('s23')}${rows.length}${__i18nT('s24')}`);
                return true;
            }

            function loadFromFile() {
                const file = dataFile.files[0];
                if (!file) { showMsg(msgTip, __i18nT('s25'), 'error'); return; }
                const reader = new FileReader();
                reader.onload = function(e) {
                    dataText.value = e.target.result;
                    loadData(e.target.result);
                };
                reader.readAsText(file);
            }

            function loadFromText() {
                const text = dataText.value.trim();
                if (!text) { showMsg(msgTip, __i18nT('s26'), 'error'); return; }
                loadData(text);
            }

            function loadExample() {
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                window.switchInput();
                dataText.value = EXAMPLE;
                loadData(EXAMPLE);
            }

            function clearResults() {
                resultHeader = [];
                resultRows = [];
                resultText = '';
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                resultHead.innerHTML = '';
                resultBody.innerHTML = '';
                resultStats.textContent = '';
                copyResultBtn.disabled = true;
                exportResultBtn.disabled = true;
                resultMsg.innerHTML = '';
            }

            function doRun() {
                clearResults();
                paramMsg.innerHTML = '';

                if (header.length === 0 || rows.length === 0) {
                    showMsg(paramMsg, __i18nT('s27'), 'error');
                    return;
                }

                const sc = parseInt(startCol.value, 10);
                if (isNaN(sc) || sc < 2 || sc > header.length) {
                    showMsg(paramMsg, __i18nT('s63') + header.length + __i18nT('sResidual1'), 'error');
                    return;
                }

                const nSample = header.length - (sc - 1);
                if (nSample < 1) {
                    showMsg(paramMsg, __i18nT('s28'), 'error');
                    return;
                }

                const mode = filterMode.value;
                const outMode = outType.value;

                let prevTh = parseFloat(prevCutoff.value);
                if (isNaN(prevTh) || prevTh < 0) prevTh = 0;
                if (prevTh > 1) prevTh = 1;

                let abundTh = parseFloat(abundCutoff.value);
                if (isNaN(abundTh) || abundTh < 0) abundTh = 0;

                const countMat = rows.map(r => {
                    const arr = new Array(nSample);
                    for (let j = 0; j < nSample; j++) {
                        const v = parseFloat(r[sc - 1 + j]);
                        arr[j] = isNaN(v) ? 0 : v;
                    }
                    return arr;
                });

                const colSums = new Array(nSample).fill(0);
                for (let i = 0; i < countMat.length; i++) {
                    for (let j = 0; j < nSample; j++) colSums[j] += countMat[i][j];
                }

                const relMat = countMat.map(row => {
                    const arr = new Array(nSample);
                    for (let j = 0; j < nSample; j++) {
                        arr[j] = colSums[j] > 0 ? row[j] / colSums[j] : 0;
                    }
                    return arr;
                });

                const prevalenceArr = new Array(countMat.length);
                const meanRelArr = new Array(countMat.length);
                for (let i = 0; i < countMat.length; i++) {
                    let detected = 0;
                    let sumRel = 0;
                    for (let j = 0; j < nSample; j++) {
                        if (countMat[i][j] > 0) detected++;
                        sumRel += relMat[i][j];
                    }
                    prevalenceArr[i] = detected / nSample;
                    meanRelArr[i] = sumRel / nSample;
                }

                const keepIdx = [];
                for (let i = 0; i < countMat.length; i++) {
                    if (mode === 'zero') {
                        keepIdx.push(i);
                        continue;
                    }
                    if (mode === 'in') {
                        let cnt = 0;
                        for (let j = 0; j < nSample; j++) {
                            if (relMat[i][j] > abundTh) cnt++;
                        }
                        if (cnt / nSample >= prevTh) keepIdx.push(i);
                    } else if (mode === 'and') {
                        if (prevalenceArr[i] >= prevTh && meanRelArr[i] > abundTh) keepIdx.push(i);
                    } else if (mode === 'or') {
                        if (prevalenceArr[i] >= prevTh || meanRelArr[i] > abundTh) keepIdx.push(i);
                    }
                }

                if (keepIdx.length === 0) {
                    showMsg(paramMsg, __i18nT('s29'), 'warn');
                    toast(__i18nT('s30'));
                    return;
                }

                const taxCols = header.slice(0, sc - 1);
                const sampleCols = header.slice(sc - 1);
                resultHeader = taxCols.concat(sampleCols);

                resultRows = keepIdx.map(function(i) {
                    const taxVals = [];
                    for (let j = 0; j < sc - 1; j++) {
                        taxVals.push(rows[i][j] !== undefined ? rows[i][j] : '');
                    }
                    const valCols = [];
                    for (let j = 0; j < nSample; j++) {
                        if (outMode === 'rel') {
                            let v = relMat[i][j];
                            if (mode === 'zero' && v < abundTh) v = 0;
                            valCols.push(fmtRel(v));
                        } else {
                            let v = countMat[i][j];
                            if (mode === 'zero' && relMat[i][j] < abundTh) v = 0;
                            valCols.push(fmtCount(v));
                        }
                    }
                    return taxVals.concat(valCols);
                });

                renderResult();

                const modeNames = {
                    'in': __i18nT('s31'),
                    'and': __i18nT('s32'),
                    'or': __i18nT('s33'),
                    'zero': __i18nT('s34')
                };

                const prevPct = toPercentStr(prevTh);
                const abundPct = toPercentStr(abundTh);

                let detail = '';
                if (mode === 'zero') {
                    detail = `${modeNames[mode]}${__i18nT('s35')}${abundPct}${__i18nT('s36')}`;
                } else {
                    detail = `${modeNames[mode]}${__i18nT('s37')}${prevPct}${__i18nT('s38')}${abundPct}${__i18nT('s39')}`;
                }

                showMsg(paramMsg,
                    `${__i18nT('s40')}${detail}${__i18nT('s41')}${outMode === 'rel' ? __i18nT('s44') : __i18nT('s45')}${__i18nT('s42')}${resultRows.length} / ${rows.length}${__i18nT('s43')}`,
                    'success');
                toast(`${__i18nT('s46')}${resultRows.length}${__i18nT('s47')}`);
            }

            function renderResult() {
                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';

                let thead = '<tr>';
                resultHeader.forEach(h => thead += `<th>${escapeHtml(h)}</th>`);
                thead += '</tr>';
                resultHead.innerHTML = thead;

                const maxShow = Math.min(resultRows.length, 500);
                let tbody = '';
                for (let i = 0; i < maxShow; i++) {
                    tbody += '<tr>';
                    for (let j = 0; j < resultHeader.length; j++) {
                        const v = resultRows[i][j];
                        tbody += `<td>${escapeHtml(v !== undefined && v !== null ? v : '')}</td>`;
                    }
                    tbody += '</tr>';
                }
                if (resultRows.length > maxShow) {
                    tbody += `<tr><td colspan="${resultHeader.length}${__i18nT('s48')}${maxShow}${__i18nT('s49')}`;
                }
                resultBody.innerHTML = tbody;

                resultStats.textContent = `${__i18nT('s50')}${rows.length}${__i18nT('s51')}${resultRows.length}${__i18nT('s52')}`;

                const lines = [resultHeader.join('\t')];
                for (let i = 0; i < resultRows.length; i++) {
                    const line = [];
                    for (let j = 0; j < resultHeader.length; j++) {
                        const v = resultRows[i][j];
                        line.push(v !== undefined && v !== null ? String(v) : '');
                    }
                    lines.push(line.join('\t'));
                }
                resultText = lines.join('\n');

                copyResultBtn.disabled = false;
                exportResultBtn.disabled = false;
            }

            function copyResult() {
                if (!resultText) {
                    showMsg(resultMsg, __i18nT('s53'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(resultText).then(() => {
                        showMsg(resultMsg, __i18nT('s54'), 'success');
                        toast(__i18nT('s55'));
                    }).catch(() => fallbackCopy(resultText));
                } else {
                    fallbackCopy(resultText);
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
                    showMsg(resultMsg, __i18nT('s56'), 'success');
                    toast(__i18nT('s57'));
                } catch (e) {
                    showMsg(resultMsg, __i18nT('s58'), 'error');
                }
                document.body.removeChild(ta);
            }

            function exportResult() {
                if (!resultText) {
                    showMsg(resultMsg, __i18nT('s59'), 'error');
                    return;
                }
                const csv = bdtTsvToCsv(resultText);
                const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'abundance_filtered.csv';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(resultMsg, __i18nT('s60'), 'success');
                toast(__i18nT('s61'));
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
                header = [];
                rows = [];
                previewArea.style.display = 'none';
                previewHead.innerHTML = '';
                previewBody.innerHTML = '';
                previewDim.textContent = '';
                runBtn.disabled = true;
                msgTip.innerHTML = '';
                paramMsg.innerHTML = '';
                clearResults();
                updateModeHint();
            };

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
                        if (dataText.value.trim()) { loadFromText(); return; }
                        showMsg(msgTip, __i18nT('s62'), 'error');
                        return;
                    }
                    loadFromFile();
                } else {
                    loadFromText();
                }
            });

            exampleBtn.addEventListener('click', loadExample);
            runBtn.addEventListener('click', doRun);
            copyResultBtn.addEventListener('click', copyResult);
            exportResultBtn.addEventListener('click', exportResult);

            filterMode.addEventListener('change', updateModeUI);
            prevCutoff.addEventListener('input', updateModeHint);
            abundCutoff.addEventListener('input', updateModeHint);
            startCol.addEventListener('input', updateModeHint);

            window.switchInput();
            updateModeUI();
            clearResults();
        })();
