/* 023 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["023"] = { zh: {"s1":"已复制","s2":"已复制","s3":"复制失败","s4":"✅ 示例加载完成，点击“执行合并”查看结果","s5":"示例加载完成","s6":"解析失败，请检查数据格式（确保为制表符/逗号分隔的方阵）","s7":"数据为空","s8":"（","s9":"）","s10":"行名: ","s11":"✅ 已加载完整矩阵 ","s12":"","s13":"完整矩阵加载成功","s14":"请选择文件或粘贴数据","s15":"请粘贴数据","s16":"请先导入完整矩阵","s17":"✅ 拆分完成，三角矩阵A + 三角矩阵B (","s18":"拆分完成","s19":"解析失败，请检查数据格式","s20":"数据为空","s21":"✅ 三角矩阵A加载成功 ","s22":"","s23":"请选择文件或粘贴数据","s24":"请粘贴数据","s25":"解析失败，请检查数据格式","s26":"数据为空","s27":"✅ 三角矩阵B加载成功 ","s28":"","s29":"请选择文件或粘贴数据","s30":"请粘贴数据","s31":"✅ 三角矩阵A和三角矩阵B均已加载，可以执行合并","s32":"请先导入三角矩阵A和三角矩阵B","s33":"三角矩阵A和三角矩阵B行数不一致","s34":"三角矩阵A和三角矩阵B列数不一致","s35":"行名不一致: ","s36":"列名不一致: ","s37":"✅ 合并完成 ","s38":"","s39":"合并完成","s40":"无结果","s41":"已复制三角矩阵A","s42":"无结果","s43":"已复制三角矩阵B","s44":"无结果","s45":"=== 三角矩阵A（左下）===\n","s46":"\n\n=== 三角矩阵B（右上）===\n","s47":"已复制全部","s48":"无结果","s49":"三角矩阵A(左下)\n","s50":"\n\n三角矩阵B(右上)\n","s51":"已导出","s52":"已导出","s53":"无结果","s54":"已复制","s55":"无结果","s56":"已导出","s57":"已导出"}, en: {"s1":"Copied","s2":"Copied","s3":"Copy failed","s4":"✅ Example loaded. Click \"Execute Merge\" to see the result.","s5":"Example loaded","s6":"Parse error. Please check the format (tab/comma‑separated square matrix).","s7":"Data is empty.","s8":"(","s9":")","s10":"Row names: ","s11":"✅ Full matrix ","s12":" loaded.","s13":"Full matrix loaded","s14":"Please select a file or paste data.","s15":"Please paste data.","s16":"Please import a full matrix first.","s17":"✅ Split complete. Matrix A + Matrix B (","s18":"Split complete","s19":"Parse error. Please check the format.","s20":"Data is empty.","s21":"✅ Matrix A loaded (","s22":")","s23":"Please select a file or paste data.","s24":"Please paste data.","s25":"Parse error. Please check the format.","s26":"Data is empty.","s27":"✅ Matrix B loaded (","s28":")","s29":"Please select a file or paste data.","s30":"Please paste data.","s31":"✅ Matrix A and Matrix B are loaded. You can now execute the merge.","s32":"Please import both Matrix A and Matrix B.","s33":"Matrix A and B have different row counts.","s34":"Matrix A and B have different column counts.","s35":"Row name mismatch: ","s36":"Column name mismatch: ","s37":"✅ Merge complete (","s38":")","s39":"Merge complete","s40":"No result.","s41":"Copied Matrix A","s42":"No result.","s43":"Copied Matrix B","s44":"No result.","s45":"=== Matrix A (Lower‑Left) ===\n","s46":"\n\n=== Matrix B (Upper‑Right) ===\n","s47":"Copied all","s48":"No result.","s49":"Matrix A (Lower‑Left)\n","s50":"\n\nMatrix B (Upper‑Right)\n","s51":"Exported","s52":"Exported","s53":"No result.","s54":"Copied","s55":"No result.","s56":"Exported","s57":"Exported"} };
/* 023.Triangular_matrix_tool.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "023");
(function() {
            'use strict';

            const splitFileInput = document.getElementById('splitFileInput');
            const splitTextInput = document.getElementById('splitTextInput');
            const splitLoadBtn = document.getElementById('splitLoadBtn');
            const splitMsg = document.getElementById('splitMsg');
            const splitPreviewArea = document.getElementById('splitPreviewArea');
            const splitEmptyPreview = document.getElementById('splitEmptyPreview');
            const splitPreviewTable = document.getElementById('splitPreviewTable');
            const splitPreviewDim = document.getElementById('splitPreviewDim');
            const splitPreviewInfo = document.getElementById('splitPreviewInfo');
            const diagFillValue = document.getElementById('diagFillValue');
            const execSplitBtn = document.getElementById('execSplitBtn');
            const splitParamTip = document.getElementById('splitParamTip');
            const splitResultArea = document.getElementById('splitResultArea');
            const splitLeftResultTable = document.getElementById('splitLeftResultTable');
            const splitRightResultTable = document.getElementById('splitRightResultTable');
            const splitCopyLeftBtn = document.getElementById('splitCopyLeftBtn');
            const splitCopyRightBtn = document.getElementById('splitCopyRightBtn');
            const splitCopyBothBtn = document.getElementById('splitCopyBothBtn');
            const splitExportBtn = document.getElementById('splitExportBtn');
            const splitResultTip = document.getElementById('splitResultTip');

            const mergeLeftFileInput = document.getElementById('mergeLeftFileInput');
            const mergeLeftTextInput = document.getElementById('mergeLeftTextInput');
            const mergeLeftLoadBtn = document.getElementById('mergeLeftLoadBtn');
            const mergeLeftMsg = document.getElementById('mergeLeftMsg');
            const mergeLeftPreviewArea = document.getElementById('mergeLeftPreviewArea');
            const mergeLeftEmptyPreview = document.getElementById('mergeLeftEmptyPreview');
            const mergeLeftPreviewTable = document.getElementById('mergeLeftPreviewTable');

            const mergeRightFileInput = document.getElementById('mergeRightFileInput');
            const mergeRightTextInput = document.getElementById('mergeRightTextInput');
            const mergeRightLoadBtn = document.getElementById('mergeRightLoadBtn');
            const mergeRightMsg = document.getElementById('mergeRightMsg');
            const mergeRightPreviewArea = document.getElementById('mergeRightPreviewArea');
            const mergeRightEmptyPreview = document.getElementById('mergeRightEmptyPreview');
            const mergeRightPreviewTable = document.getElementById('mergeRightPreviewTable');

            const mergeMsg = document.getElementById('mergeMsg');
            const mergeDiagFillValue = document.getElementById('mergeDiagFillValue');
            const execMergeBtn = document.getElementById('execMergeBtn');
            const mergeParamTip = document.getElementById('mergeParamTip');
            const mergeResultArea = document.getElementById('mergeResultArea');
            const mergeResultTable = document.getElementById('mergeResultTable');
            const mergeCopyBtn = document.getElementById('mergeCopyBtn');
            const mergeExportBtn = document.getElementById('mergeExportBtn');
            const mergeResultTip = document.getElementById('mergeResultTip');

            const emptyResult = document.getElementById('emptyResult');
            const splitParams = document.getElementById('splitParams');
            const mergeParams = document.getElementById('mergeParams');
            const splitPanel = document.getElementById('splitPanel');
            const mergePanel = document.getElementById('mergePanel');
            const exampleBtn = document.getElementById('exampleBtn');

            let splitMatrixData = null;
            let mergeLeftData = null;
            let mergeRightData = null;
            let splitResultLeft = null;
            let splitResultRight = null;
            let mergeResultData = null;

            function showMsg(el, msg, type) {
                el.innerHTML = `<span class="${type}">${msg}</span>`;
                setTimeout(() => { if (el.innerHTML === `<span class="${type}">${msg}</span>`) el.innerHTML = ''; }, 5000);
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function escapeHtml(str) {
                if (str === null || str === undefined) return '';
                return String(str).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' } [
                    m
                ] || m));
            }

            function getDelimiter(text) {
                const lines = text.split(/\r?\n/).filter(l => l.trim());
                if (lines.length === 0) return '\t';
                const first = lines[0];
                if (first.includes('\t')) return '\t';
                if (first.includes(',')) return ',';
                if (first.includes(' ')) return ' ';
                return '\t';
            }

            function parseMatrix(text) {
                const delim = getDelimiter(text);
                const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
                if (lines.length < 2) return null;

                const rows = lines.map(line => line.split(delim).map(cell => cell.trim()));

                let maxCol = 0;
                for (let row of rows) {
                    if (row.length > maxCol) maxCol = row.length;
                }
                for (let row of rows) {
                    while (row.length < maxCol) row.push('');
                }

                const headers = rows[0].slice(1);
                if (headers.length === 0) return null;

                const rowNames = [];
                const data = [];
                for (let i = 1; i < rows.length; i++) {
                    const row = rows[i];
                    rowNames.push(row[0] || '');
                    const values = row.slice(1);
                    while (values.length < headers.length) values.push('');
                    data.push(values.map(v => (v === '' || v === 'NA' || v === 'N/A') ? null : v));
                }

                const nrow = data.length;
                const ncol = headers.length;
                if (nrow !== ncol) {
                    return null;
                }

                return { headers, rowNames, data };
            }

            function isSquareMatrix(data) {
                if (!data || data.length === 0) return false;
                const n = data.length;
                for (let i = 0; i < n; i++) {
                    if (data[i].length !== n) return false;
                }
                return true;
            }

            function renderMatrixTable(tableEl, headers, rowNames, data, options) {
                options = options || {};
                const highlightDiag = options.highlightDiag !== false;

                const nrow = data ? data.length : 0;
                const ncol = headers ? headers.length : 0;
                let html = '<thead><tr><th class="corner-cell"></th>';
                for (let j = 0; j < ncol; j++) {
                    html += `<th>${escapeHtml(headers[j] || '')}</th>`;
                }
                html += '</tr></thead><tbody>';
                for (let i = 0; i < nrow; i++) {
                    const rn = rowNames && rowNames[i] ? rowNames[i] : '';
                    html += `<tr><td class="row-header-col">${escapeHtml(rn)}</td>`;
                    const row = data[i] || [];
                    for (let j = 0; j < ncol; j++) {
                        let val = j < row.length ? row[j] : null;
                        let cls = '';
                        let display = '';
                        if (val === null || val === undefined || val === '') {
                            display = '';
                            cls = 'empty-cell';
                        } else {
                            display = String(val);
                        }
                        if (highlightDiag && i === j && val !== null) cls += ' diag-cell';
                        if (i > j) cls += ' tri-left';
                        if (i < j) cls += ' tri-right';
                        html += `<td class="${cls}">${escapeHtml(display)}</td>`;
                    }
                    html += '</tr>';
                }
                html += '</tbody>';
                tableEl.innerHTML = html;
            }

            function matrixToText(headers, rowNames, data, delim) {
                delim = delim || '\t';
                let lines = [];
                lines.push(['', ...headers].join(delim));
                for (let i = 0; i < data.length; i++) {
                    const row = [rowNames[i] || ''];
                    for (let j = 0; j < headers.length; j++) {
                        const v = (j < data[i].length && data[i][j] !== null && data[i][j] !== undefined) ? data[i][j] : '';
                        row.push(String(v));
                    }
                    lines.push(row.join(delim));
                }
                return lines.join('\n');
            }

            function copyText(text) {
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).then(() => { toast(__i18nT('s1')); }).catch(() => fallbackCopy(text));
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
                try { document.execCommand('copy');
                    toast(__i18nT('s2')); } catch (e) { toast(__i18nT('s3')); }
                document.body.removeChild(ta);
            }

            function downloadFile(content, filename) {
                const blob = new Blob(['\uFEFF' + content], { type: 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = filename;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            }

            window.onModeChange = function() {
                const mode = document.querySelector('input[name="mode"]:checked').value;
                if (mode === 'split') {
                    splitPanel.style.display = 'block';
                    mergePanel.style.display = 'none';
                    splitParams.style.display = 'block';
                    mergeParams.style.display = 'none';
                    emptyResult.style.display = 'block';
                    splitResultArea.style.display = 'none';
                    mergeResultArea.style.display = 'none';
                } else {
                    splitPanel.style.display = 'none';
                    mergePanel.style.display = 'block';
                    splitParams.style.display = 'none';
                    mergeParams.style.display = 'block';
                    emptyResult.style.display = 'block';
                    splitResultArea.style.display = 'none';
                    mergeResultArea.style.display = 'none';
                }
                clearResults();
            };

            const exampleBtnMerge = document.getElementById('exampleBtnMerge');
            if (exampleBtnMerge) exampleBtnMerge.addEventListener('click', function () { exampleBtn.click(); });

            exampleBtn.addEventListener('click', function() {
                const mode = document.querySelector('input[name="mode"]:checked').value;
                if (mode === 'split') {
                    const example =
                        'tem\tcolA\tcolB\tcolC\tcolD\nrowA\t1\t2\t3\t4\nrowB\t5\t6\t7\t8\nrowC\t9\t10\t11\t12\nrowD\t13\t14\t15\t16';
                    const radio = document.querySelector('input[name="splitInputMode"][value="text"]');
                    if (radio) radio.checked = true;
                    switchSplitInput();
                    splitTextInput.value = example;
                    loadSplitData(example);
                } else {
                    const leftExample =
                        'tem\tcolA\tcolB\tcolC\tcolD\nrowA\t1\t\t\t\nrowB\t5\t6\t\t\nrowC\t9\t10\t11\t\nrowD\t13\t14\t15\t16';
                    const rightExample =
                        'tem\tcolA\tcolB\tcolC\tcolD\nrowA\t1\t\t\t\nrowB\t2\t3\t\t\nrowC\t4\t5\t6\t\nrowD\t7\t8\t9\t10';
                    const leftRadio = document.querySelector('input[name="mergeLeftInputMode"][value="text"]');
                    if (leftRadio) leftRadio.checked = true;
                    switchMergeLeftInput();
                    mergeLeftTextInput.value = leftExample;
                    loadMergeLeftData(leftExample);
                    const rightRadio = document.querySelector('input[name="mergeRightInputMode"][value="text"]');
                    if (rightRadio) rightRadio.checked = true;
                    switchMergeRightInput();
                    mergeRightTextInput.value = rightExample;
                    loadMergeRightData(rightExample);
                    showMsg(mergeMsg, __i18nT('s4'), 'success');
                    toast(__i18nT('s5'));
                }
            });

            window.switchSplitInput = function() {
                const mode = document.querySelector('input[name="splitInputMode"]:checked').value;
                if (mode === 'file') {
                    splitFileInput.disabled = false;
                    splitTextInput.disabled = true;
                    splitTextInput.readOnly = true;
                    splitTextInput.style.backgroundColor = '#f5f7fa';
                } else {
                    splitFileInput.disabled = true;
                    splitFileInput.value = '';
                    splitTextInput.disabled = false;
                    splitTextInput.readOnly = false;
                    splitTextInput.style.backgroundColor = '';
                }
                splitMatrixData = null;
                splitPreviewArea.style.display = 'none';
                splitEmptyPreview.style.display = 'block';
                splitResultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                splitMsg.innerHTML = '';
            };

            window.switchMergeLeftInput = function() {
                const mode = document.querySelector('input[name="mergeLeftInputMode"]:checked').value;
                if (mode === 'file') {
                    mergeLeftFileInput.disabled = false;
                    mergeLeftTextInput.disabled = true;
                    mergeLeftTextInput.readOnly = true;
                    mergeLeftTextInput.style.backgroundColor = '#f5f7fa';
                } else {
                    mergeLeftFileInput.disabled = true;
                    mergeLeftFileInput.value = '';
                    mergeLeftTextInput.disabled = false;
                    mergeLeftTextInput.readOnly = false;
                    mergeLeftTextInput.style.backgroundColor = '';
                }
                mergeLeftData = null;
                mergeLeftPreviewArea.style.display = 'none';
                mergeLeftEmptyPreview.style.display = 'block';
                mergeLeftMsg.innerHTML = '';
                clearResults();
            };

            window.switchMergeRightInput = function() {
                const mode = document.querySelector('input[name="mergeRightInputMode"]:checked').value;
                if (mode === 'file') {
                    mergeRightFileInput.disabled = false;
                    mergeRightTextInput.disabled = true;
                    mergeRightTextInput.readOnly = true;
                    mergeRightTextInput.style.backgroundColor = '#f5f7fa';
                } else {
                    mergeRightFileInput.disabled = true;
                    mergeRightFileInput.value = '';
                    mergeRightTextInput.disabled = false;
                    mergeRightTextInput.readOnly = false;
                    mergeRightTextInput.style.backgroundColor = '';
                }
                mergeRightData = null;
                mergeRightPreviewArea.style.display = 'none';
                mergeRightEmptyPreview.style.display = 'block';
                mergeRightMsg.innerHTML = '';
                clearResults();
            };

            function loadSplitData(text) {
                const parsed = parseMatrix(text);
                if (!parsed) {
                    showMsg(splitMsg, __i18nT('s6'), 'error');
                    return;
                }
                if (parsed.data.length === 0 || parsed.headers.length === 0) {
                    showMsg(splitMsg, __i18nT('s7'), 'error');
                    return;
                }
                splitMatrixData = parsed;
                splitPreviewArea.style.display = 'block';
                splitEmptyPreview.style.display = 'none';
                const dim = parsed.data.length;
                splitPreviewDim.textContent = `${__i18nT('s8')}${dim}×${dim}${__i18nT('s9')}`;
                splitPreviewInfo.textContent = `${__i18nT('s10')}${parsed.rowNames.join(', ')}`;
                renderMatrixTable(splitPreviewTable, parsed.headers, parsed.rowNames, parsed.data, { highlightDiag: true });
                showMsg(splitMsg, `${__i18nT('s11')}${dim}×${dim}${__i18nT('s12')}`, 'success');
                toast(__i18nT('s13'));
                splitResultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                splitParamTip.innerHTML = '';
            }

            splitFileInput.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    splitTextInput.value = ev.target.result;
                    loadSplitData(ev.target.result);
                };
                reader.readAsText(file);
                this.value = '';
            });

            splitLoadBtn.addEventListener('click', function() {
                const mode = document.querySelector('input[name="splitInputMode"]:checked').value;
                if (mode === 'file') {
                    if (!splitFileInput.files || splitFileInput.files.length === 0) {
                        if (splitTextInput.value.trim()) { loadSplitData(splitTextInput.value); return; }
                        showMsg(splitMsg, __i18nT('s14'), 'error');
                        return;
                    }
                } else {
                    const text = splitTextInput.value.trim();
                    if (!text) { showMsg(splitMsg, __i18nT('s15'), 'error'); return; }
                    loadSplitData(text);
                }
            });

            execSplitBtn.addEventListener('click', function() {
                if (!splitMatrixData) { showMsg(splitParamTip, __i18nT('s16'), 'error'); return; }
                const diagFill = diagFillValue.value.trim() !== '' ? diagFillValue.value.trim() : '';
                const headers = splitMatrixData.headers;
                const rowNames = splitMatrixData.rowNames;
                const data = splitMatrixData.data;
                const n = data.length;

                const leftData = [];
                const rightData = [];
                for (let i = 0; i < n; i++) {
                    leftData.push([]);
                    rightData.push([]);
                    for (let j = 0; j < n; j++) {
                        const val = data[i][j];
                        if (i > j) {
                            leftData[i].push(val);
                            rightData[i].push(null);
                        } else if (i < j) {
                            leftData[i].push(null);
                            rightData[i].push(val);
                        } else {
                            leftData[i].push(diagFill);
                            rightData[i].push(diagFill);
                        }
                    }
                }

                splitResultLeft = { headers: headers.slice(), rowNames: rowNames.slice(), data: leftData };
                splitResultRight = { headers: headers.slice(), rowNames: rowNames.slice(), data: rightData };

                renderMatrixTable(splitLeftResultTable, headers, rowNames, leftData, { highlightDiag: true });
                renderMatrixTable(splitRightResultTable, headers, rowNames, rightData, { highlightDiag: true });
                splitResultArea.style.display = 'block';
                emptyResult.style.display = 'none';
                showMsg(splitParamTip, `${__i18nT('s17')}${n}×${n})`, 'success');
                toast(__i18nT('s18'));
            });

            function loadMergeLeftData(text) {
                const parsed = parseMatrix(text);
                if (!parsed) { showMsg(mergeLeftMsg, __i18nT('s19'), 'error'); return; }
                if (parsed.data.length === 0 || parsed.headers.length === 0) { showMsg(mergeLeftMsg, __i18nT('s20'), 'error');
                    return; }
                mergeLeftData = parsed;
                mergeLeftPreviewArea.style.display = 'block';
                mergeLeftEmptyPreview.style.display = 'none';
                renderMatrixTable(mergeLeftPreviewTable, parsed.headers, parsed.rowNames, parsed.data, { highlightDiag: true });
                showMsg(mergeLeftMsg, `${__i18nT('s21')}${parsed.data.length}×${parsed.data.length}${__i18nT('s22')}`, 'success');
                clearResults();
                checkMergeReady();
            }

            mergeLeftFileInput.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    mergeLeftTextInput.value = ev.target.result;
                    loadMergeLeftData(ev.target.result);
                };
                reader.readAsText(file);
                this.value = '';
            });

            mergeLeftLoadBtn.addEventListener('click', function() {
                const mode = document.querySelector('input[name="mergeLeftInputMode"]:checked').value;
                if (mode === 'file') {
                    if (!mergeLeftFileInput.files || mergeLeftFileInput.files.length === 0) {
                        if (mergeLeftTextInput.value.trim()) { loadMergeLeftData(mergeLeftTextInput.value); return; }
                        showMsg(mergeLeftMsg, __i18nT('s23'), 'error');
                        return;
                    }
                } else {
                    const text = mergeLeftTextInput.value.trim();
                    if (!text) { showMsg(mergeLeftMsg, __i18nT('s24'), 'error'); return; }
                    loadMergeLeftData(text);
                }
            });

            function loadMergeRightData(text) {
                const parsed = parseMatrix(text);
                if (!parsed) { showMsg(mergeRightMsg, __i18nT('s25'), 'error'); return; }
                if (parsed.data.length === 0 || parsed.headers.length === 0) { showMsg(mergeRightMsg, __i18nT('s26'), 'error');
                    return; }
                mergeRightData = parsed;
                mergeRightPreviewArea.style.display = 'block';
                mergeRightEmptyPreview.style.display = 'none';
                renderMatrixTable(mergeRightPreviewTable, parsed.headers, parsed.rowNames, parsed.data, { highlightDiag: true });
                showMsg(mergeRightMsg, `${__i18nT('s27')}${parsed.data.length}×${parsed.data.length}${__i18nT('s28')}`, 'success');
                clearResults();
                checkMergeReady();
            }

            mergeRightFileInput.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    mergeRightTextInput.value = ev.target.result;
                    loadMergeRightData(ev.target.result);
                };
                reader.readAsText(file);
                this.value = '';
            });

            mergeRightLoadBtn.addEventListener('click', function() {
                const mode = document.querySelector('input[name="mergeRightInputMode"]:checked').value;
                if (mode === 'file') {
                    if (!mergeRightFileInput.files || mergeRightFileInput.files.length === 0) {
                        if (mergeRightTextInput.value.trim()) { loadMergeRightData(mergeRightTextInput.value); return; }
                        showMsg(mergeRightMsg, __i18nT('s29'), 'error');
                        return;
                    }
                } else {
                    const text = mergeRightTextInput.value.trim();
                    if (!text) { showMsg(mergeRightMsg, __i18nT('s30'), 'error'); return; }
                    loadMergeRightData(text);
                }
            });

            function checkMergeReady() {
                if (mergeLeftData && mergeRightData) {
                    showMsg(mergeMsg, __i18nT('s31'), 'success');
                }
            }

            execMergeBtn.addEventListener('click', function() {
                if (!mergeLeftData || !mergeRightData) { showMsg(mergeParamTip, __i18nT('s32'), 'error'); return; }
                const diagFill = mergeDiagFillValue.value.trim() !== '' ? mergeDiagFillValue.value.trim() : '';
                const left = mergeLeftData;
                const right = mergeRightData;
                const n = left.data.length;

                if (left.data.length !== right.data.length) { showMsg(mergeParamTip, __i18nT('s33'), 'error'); return; }
                for (let i = 0; i < n; i++) {
                    if (left.data[i].length !== n || right.data[i].length !== n) { showMsg(mergeParamTip, __i18nT('s34'),
                            'error'); return; }
                }
                for (let i = 0; i < n; i++) {
                    if (left.rowNames[i] !== right.rowNames[i]) { showMsg(mergeParamTip, `${__i18nT('s35')}${left.rowNames[i]} vs ${right.rowNames[i]}`,
                            'error'); return; }
                }
                for (let j = 0; j < n; j++) {
                    if (left.headers[j] !== right.headers[j]) { showMsg(mergeParamTip, `${__i18nT('s36')}${left.headers[j]} vs ${right.headers[j]}`,
                            'error'); return; }
                }

                const resultData = [];
                for (let i = 0; i < n; i++) {
                    resultData.push([]);
                    for (let j = 0; j < n; j++) {
                        let val = null;
                        if (i > j) {
                            val = left.data[i][j];
                        } else if (i < j) {
                            val = right.data[j][i];
                        } else {
                            val = diagFill;
                        }
                        if (val === null || val === undefined || val === '') val = '';
                        resultData[i].push(val);
                    }
                }

                mergeResultData = { headers: left.headers.slice(), rowNames: left.rowNames.slice(), data: resultData };
                renderMatrixTable(mergeResultTable, mergeResultData.headers, mergeResultData.rowNames, mergeResultData.data, { highlightDiag: true });
                mergeResultArea.style.display = 'block';
                emptyResult.style.display = 'none';
                showMsg(mergeParamTip, `${__i18nT('s37')}${n}×${n}${__i18nT('s38')}`, 'success');
                toast(__i18nT('s39'));
            });

            splitCopyLeftBtn.addEventListener('click', function() {
                if (!splitResultLeft) { showMsg(splitResultTip, __i18nT('s40'), 'error'); return; }
                const text = matrixToText(splitResultLeft.headers, splitResultLeft.rowNames, splitResultLeft.data, '\t');
                copyText(text);
                showMsg(splitResultTip, __i18nT('s41'), 'success');
            });

            splitCopyRightBtn.addEventListener('click', function() {
                if (!splitResultRight) { showMsg(splitResultTip, __i18nT('s42'), 'error'); return; }
                const text = matrixToText(splitResultRight.headers, splitResultRight.rowNames, splitResultRight.data, '\t');
                copyText(text);
                showMsg(splitResultTip, __i18nT('s43'), 'success');
            });

            splitCopyBothBtn.addEventListener('click', function() {
                if (!splitResultLeft || !splitResultRight) { showMsg(splitResultTip, __i18nT('s44'), 'error'); return; }
                const leftText = matrixToText(splitResultLeft.headers, splitResultLeft.rowNames, splitResultLeft.data, '\t');
                const rightText = matrixToText(splitResultRight.headers, splitResultRight.rowNames, splitResultRight.data,
                    '\t');
                const full = __i18nT('s45') + leftText + __i18nT('s46') + rightText;
                copyText(full);
                showMsg(splitResultTip, __i18nT('s47'), 'success');
            });

            splitExportBtn.addEventListener('click', function() {
                if (!splitResultLeft || !splitResultRight) { showMsg(splitResultTip, __i18nT('s48'), 'error'); return; }
                const leftText = bdtTsvToCsv(matrixToText(splitResultLeft.headers, splitResultLeft.rowNames, splitResultLeft.data, '\t'));
                const rightText = bdtTsvToCsv(matrixToText(splitResultRight.headers, splitResultRight.rowNames, splitResultRight.data, '\t'));
                const full = __i18nT('s49') + leftText + __i18nT('s50') + rightText;
                downloadFile(full, 'split_tri_matrices.csv');
                showMsg(splitResultTip, __i18nT('s51'), 'success');
                toast(__i18nT('s52'));
            });

            mergeCopyBtn.addEventListener('click', function() {
                if (!mergeResultData) { showMsg(mergeResultTip, __i18nT('s53'), 'error'); return; }
                const text = matrixToText(mergeResultData.headers, mergeResultData.rowNames, mergeResultData.data, '\t');
                copyText(text);
                showMsg(mergeResultTip, __i18nT('s54'), 'success');
            });

            mergeExportBtn.addEventListener('click', function() {
                if (!mergeResultData) { showMsg(mergeResultTip, __i18nT('s55'), 'error'); return; }
                const text = bdtTsvToCsv(matrixToText(mergeResultData.headers, mergeResultData.rowNames, mergeResultData.data, '\t'));
                downloadFile(text, 'merged_matrix.csv');
                showMsg(mergeResultTip, __i18nT('s56'), 'success');
                toast(__i18nT('s57'));
            });

            function clearResults() {
                splitResultLeft = null;
                splitResultRight = null;
                mergeResultData = null;
                splitResultArea.style.display = 'none';
                mergeResultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                splitResultTip.innerHTML = '';
                mergeResultTip.innerHTML = '';
                splitParamTip.innerHTML = '';
                mergeParamTip.innerHTML = '';
            }

            function init() {
                window.switchSplitInput();
                window.switchMergeLeftInput();
                window.switchMergeRightInput();
                window.onModeChange();
                emptyResult.style.display = 'block';
                splitResultArea.style.display = 'none';
                mergeResultArea.style.display = 'none';
            }

            splitTextInput.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault();
                    splitLoadBtn.click(); }
            });
            mergeLeftTextInput.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault();
                    mergeLeftLoadBtn.click(); }
            });
            mergeRightTextInput.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault();
                    mergeRightLoadBtn.click(); }
            });

            init();
        })();
