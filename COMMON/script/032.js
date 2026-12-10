/* 032 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["032"] = { zh: {"s1":"请先导入矩阵","s2":"共 ","s3":" 行 × ","s4":" 列","s5":"标准化完成","s6":"标准化完成","s7":"无结果可复制","s8":"已复制结果","s9":"已复制","s10":"已复制结果","s11":"已复制","s12":"复制失败，请手动复制","s13":"无结果可导出","s14":"CSV已导出","s15":"已导出","s16":"矩阵解析失败，请检查格式","s17":"矩阵加载成功：","s18":"行 × ","s19":"列","s20":"矩阵加载成功","s21":"请选择文件或粘贴数据","s22":"请粘贴数据"}, en: {"s1":"Please import a matrix first","s2":"Total: ","s3":" rows × ","s4":" columns","s5":"Standardization completed","s6":"Standardization completed","s7":"No result to copy","s8":"Result copied","s9":"Copied","s10":"Result copied","s11":"Copied","s12":"Copy failed, please copy manually","s13":"No result to export","s14":"CSV exported","s15":"Exported","s16":"Failed to parse matrix. Please check format.","s17":"Matrix loaded: ","s18":" rows × ","s19":" columns","s20":"Matrix loaded","s21":"Please select a file or paste data","s22":"Please paste data"} };
/* 032.Matrix_standardization.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "032");
(function() {
            'use strict';

            const matrixFile = document.getElementById('matrixFile');
            const matrixText = document.getElementById('matrixText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');

            const transformMethod = document.getElementById('transformMethod');
            const direction = document.getElementById('direction');
            const stdType = document.getElementById('stdType');
            const decimalPlaces = document.getElementById('decimalPlaces');
            const useRawPrecision = document.getElementById('useRawPrecision');
            const transformBtn = document.getElementById('transformBtn');
            const transformMsg = document.getElementById('transformMsg');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultHead = document.getElementById('resultHead');
            const resultBody = document.getElementById('resultBody');
            const rowCount = document.getElementById('rowCount');
            const copyResultBtn = document.getElementById('copyResultBtn');
            const exportBtn = document.getElementById('exportBtn');
            const resultMsg = document.getElementById('resultMsg');

            let matrixData = null;
            let currentResultText = '';

            const EXAMPLE = 'OTUID\tSampleA\tSampleB\tSampleC\nOTU1\t10\t40\t30\nOTU2\t5\t10\t15\nOTU3\t1\t2\t3';

            function showMsg(el, msg, type) {
                el.innerHTML = '<span class="' + type + '">' + msg + '</span>';
                setTimeout(() => { if (el.innerHTML === '<span class="' + type + '">' + msg + '</span>') el.innerHTML = ''; }, 5000);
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

            function parseMatrix(text) {
                const lines = text.split(/\r?\n/).filter(line => line.trim() !== '');
                if (lines.length < 2) return null;
                let delim = '\t';
                if (lines[0].includes('\t')) delim = '\t';
                else if (lines[0].includes(',')) delim = ',';
                else if (lines[0].includes(' ')) delim = ' ';
                const rows = lines.map(line => line.split(delim).map(cell => cell.trim()));
                const headers = rows[0].slice(1);
                const rowNames = [];
                const data = [];
                for (let i = 1; i < rows.length; i++) {
                    const row = rows[i];
                    if (row.length < 2) continue;
                    rowNames.push(row[0]);
                    const values = [];
                    for (let j = 1; j < headers.length + 1; j++) {
                        const val = parseFloat(row[j]);
                        values.push(isNaN(val) ? 0 : val);
                    }
                    data.push(values);
                }
                if (headers.length === 0) return null;
                return { headers, rowNames, data };
            }

            function calcStd(arr, type) {
                const n = arr.length;
                if (n === 0) return 0;
                const mean = arr.reduce((a, b) => a + b, 0) / n;
                const sumSq = arr.reduce((a, b) => a + Math.pow(b - mean, 2), 0);
                let variance;
                if (type === 'sample' && n > 1) variance = sumSq / (n - 1);
                else variance = sumSq / n;
                return Math.sqrt(variance);
            }

            function computeMean(arr) {
                return arr.reduce((a, b) => a + b, 0) / arr.length;
            }

            function getLine(data, direction, index) {
                if (direction === 'row') return data[index];
                return data.map(row => row[index]);
            }

            function transformData(data, method, direction, stdType) {
                const nRows = data.length;
                const nCols = data[0].length;
                const newData = data.map(row => row.slice());

                if (method === 'relative') {
                    if (direction === 'col') {
                        for (let c = 0; c < nCols; c++) {
                            const colSum = data.reduce((sum, row) => sum + row[c], 0);
                            for (let r = 0; r < nRows; r++) newData[r][c] = colSum === 0 ? 0 : data[r][c] / colSum;
                        }
                    } else {
                        for (let r = 0; r < nRows; r++) {
                            const rowSum = data[r].reduce((a, b) => a + b, 0);
                            for (let c = 0; c < nCols; c++) newData[r][c] = rowSum === 0 ? 0 : data[r][c] / rowSum;
                        }
                    }
                } else if (method === 'minmax') {
                    if (direction === 'row') {
                        for (let r = 0; r < nRows; r++) {
                            const line = data[r];
                            const min = Math.min(...line);
                            const max = Math.max(...line);
                            for (let c = 0; c < nCols; c++) newData[r][c] = (max - min) === 0 ? 0 : (line[c] - min) / (max - min);
                        }
                    } else {
                        for (let c = 0; c < nCols; c++) {
                            const line = data.map(row => row[c]);
                            const min = Math.min(...line);
                            const max = Math.max(...line);
                            for (let r = 0; r < nRows; r++) newData[r][c] = (max - min) === 0 ? 0 : (data[r][c] - min) / (max - min);
                        }
                    }
                } else if (method === 'zscore' || method === 'mean' || method === 'center' || method === 'pareto') {
                    const len = (direction === 'row') ? nRows : nCols;
                    for (let idx = 0; idx < len; idx++) {
                        const line = getLine(data, direction, idx);
                        const mean = computeMean(line);
                        const max = Math.max(...line);
                        const min = Math.min(...line);
                        const range = max - min;
                        let std = 0;
                        if (method === 'zscore' || method === 'pareto') {
                            std = calcStd(line, stdType);
                        }
                        for (let k = 0; k < line.length; k++) {
                            let val;
                            if (method === 'zscore') {
                                val = std === 0 ? 0 : (line[k] - mean) / std;
                            } else if (method === 'mean') {
                                val = range === 0 ? 0 : (line[k] - mean) / range;
                            } else if (method === 'center') {
                                val = line[k] - mean;
                            } else if (method === 'pareto') {
                                const sqrtStd = Math.sqrt(std);
                                val = sqrtStd === 0 ? 0 : (line[k] - mean) / sqrtStd;
                            }
                            if (direction === 'row') newData[idx][k] = val;
                            else newData[k][idx] = val;
                        }
                    }
                }
                return newData;
            }

            function formatVal(val) {
                if (!Number.isFinite(val)) return val === -Infinity ? '-Inf' : 'NaN';
                if (useRawPrecision.checked) {
                    return val.toPrecision(15).replace(/\.?0+$/, '');
                } else {
                    let dec = parseInt(decimalPlaces.value);
                    if (isNaN(dec) || dec < 0) dec = 6;
                    return val.toFixed(dec);
                }
            }

            function updateTransformBtn() {
                transformBtn.disabled = !matrixData;
            }

            function doTransform() {
                if (!matrixData) {
                    showMsg(transformMsg, __i18nT('s1'), 'error');
                    return;
                }
                const method = transformMethod.value;
                const dir = direction.value;
                const stdT = stdType.value;
                const resultData = transformData(matrixData.data, method, dir, stdT);

                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';

                let thead = '<tr><th></th>';
                for (const h of matrixData.headers) thead += '<th>' + escapeHtml(h) + '</th>';
                thead += '</tr>';
                resultHead.innerHTML = thead;

                let tbody = '';
                for (let i = 0; i < resultData.length; i++) {
                    tbody += '<tr><th>' + escapeHtml(matrixData.rowNames[i]) + '</th>';
                    for (let j = 0; j < resultData[i].length; j++) {
                        tbody += '<td>' + formatVal(resultData[i][j]) + '</td>';
                    }
                    tbody += '</tr>';
                }
                resultBody.innerHTML = tbody;

                rowCount.textContent = __i18nT('s2') + resultData.length + __i18nT('s3') + matrixData.headers.length + __i18nT('s4');
                currentResultText = ['', ...matrixData.headers].join('\t') + '\n' +
                    resultData.map((row, i) => [matrixData.rowNames[i], ...row.map(v => formatVal(v))].join('\t')).join('\n');

                copyResultBtn.disabled = false;
                exportBtn.disabled = false;
                showMsg(transformMsg, __i18nT('s5'), 'success');
                toast(__i18nT('s6'));
            }

            function copyResult() {
                if (!currentResultText) {
                    showMsg(resultMsg, __i18nT('s7'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(currentResultText).then(() => {
                        showMsg(resultMsg, __i18nT('s8'), 'success');
                        toast(__i18nT('s9'));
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
                    showMsg(resultMsg, __i18nT('s10'), 'success');
                    toast(__i18nT('s11'));
                } catch (e) {
                    showMsg(resultMsg, __i18nT('s12'), 'error');
                }
                document.body.removeChild(ta);
            }

            function exportResult() {
                if (!currentResultText) {
                    showMsg(resultMsg, __i18nT('s13'), 'error');
                    return;
                }
                const csv = '\uFEFF' + bdtTsvToCsv(currentResultText);
                const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'standardized_matrix.csv';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(resultMsg, __i18nT('s14'), 'success');
                toast(__i18nT('s15'));
            }

            window.switchInput = function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    matrixFile.disabled = false;
                    matrixText.disabled = true;
                    matrixText.value = '';
                } else {
                    matrixFile.disabled = true;
                    matrixFile.value = '';
                    matrixText.disabled = false;
                }
                matrixData = null;
                msgTip.innerHTML = '';
                updateTransformBtn();
                clearResults();
            };

            function clearResults() {
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                currentResultText = '';
                copyResultBtn.disabled = true;
                exportBtn.disabled = true;
                rowCount.textContent = '';
            }

            matrixFile.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    matrixText.value = ev.target.result;
                    loadData(ev.target.result);
                };
                reader.readAsText(file);
            });

            function loadData(text) {
                const parsed = parseMatrix(text);
                if (!parsed) {
                    showMsg(msgTip, __i18nT('s16'), 'error');
                    return;
                }
                matrixData = parsed;
                showMsg(msgTip, __i18nT('s17') + matrixData.data.length + __i18nT('s18') + matrixData.headers.length + __i18nT('s19'), 'success');
                toast(__i18nT('s20'));
                updateTransformBtn();
                clearResults();
            }

            loadBtn.addEventListener('click', function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    if (matrixFile.files.length === 0) {
                        if (matrixText.value.trim()) loadData(matrixText.value);
                        else showMsg(msgTip, __i18nT('s21'), 'error');
                    }
                } else {
                    const content = matrixText.value.trim();
                    if (!content) { showMsg(msgTip, __i18nT('s22'), 'error'); return; }
                    loadData(content);
                }
            });

            exampleBtn.addEventListener('click', function() {
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                switchInput();
                matrixText.value = EXAMPLE;
                loadData(EXAMPLE);
            });

            transformBtn.addEventListener('click', doTransform);
            copyResultBtn.addEventListener('click', copyResult);
            exportBtn.addEventListener('click', exportResult);
            

            switchInput();
            emptyResult.style.display = 'block';
            resultArea.style.display = 'none';
        })();
