/* 030 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["030"] = { zh: {"s1":"<option value=\"\">请先导入表格</option>","s2":"键列不存在，请重新选择","s3":"请先导入两个表格","s4":"请选择匹配键列","s5":"共 ","s6":" 行 × ","s7":" 列","s8":"合并完成：","s9":"行 × ","s10":"列","s11":"合并完成","s12":"合并失败","s13":"无结果可复制","s14":"已复制结果","s15":"已复制","s16":"已复制结果","s17":"已复制","s18":"复制失败，请手动复制","s19":"无结果可导出","s20":"已导出CSV","s21":"已导出","s22":"左表加载成功：","s23":"行 × ","s24":"列","s25":"左表加载成功","s26":"左表解析失败","s27":"右表加载成功：","s28":"行 × ","s29":"列","s30":"右表加载成功","s31":"右表解析失败","s32":"左表加载成功：","s33":"行","s34":"左表解析失败","s35":"请选择文件或粘贴数据","s36":"请输入左表数据","s37":"左表加载成功：","s38":"行 × ","s39":"列","s40":"左表解析失败","s41":"右表加载成功：","s42":"行","s43":"右表解析失败","s44":"请选择文件或粘贴数据","s45":"请输入右表数据","s46":"右表加载成功：","s47":"行 × ","s48":"列","s49":"右表解析失败","s50":"左表示例已加载：","s51":"行 × ","s52":"列","s53":"左表示例已加载","s54":"右表示例已加载：","s55":"行 × ","s56":"列","s57":"右表示例已加载"}, en: {"s1":"<option value=\"\">Import Table First</option>","s2":"Key column not found, please re-select","s3":"Please import both tables first","s4":"Please select key columns","s5":"Total ","s6":" rows × ","s7":" columns","s8":"Merge complete: ","s9":" rows × ","s10":" columns","s11":"Merge complete","s12":"Merge failed","s13":"No result to copy","s14":"Result copied","s15":"Copied","s16":"Result copied","s17":"Copied","s18":"Copy failed, please copy manually","s19":"No result to export","s20":"CSV exported","s21":"Exported","s22":"Left table loaded: ","s23":" rows × ","s24":" columns","s25":"Left table loaded","s26":"Failed to parse left table","s27":"Right table loaded: ","s28":" rows × ","s29":" columns","s30":"Right table loaded","s31":"Failed to parse right table","s32":"Left table loaded: ","s33":" rows","s34":"Failed to parse left table","s35":"Please select a file or paste data","s36":"Please enter left table data","s37":"Left table loaded: ","s38":" rows × ","s39":" columns","s40":"Failed to parse left table","s41":"Right table loaded: ","s42":" rows","s43":"Failed to parse right table","s44":"Please select a file or paste data","s45":"Please enter right table data","s46":"Right table loaded: ","s47":" rows × ","s48":" columns","s49":"Failed to parse right table","s50":"Left example loaded: ","s51":" rows × ","s52":" columns","s53":"Left example loaded","s54":"Right example loaded: ","s55":" rows × ","s56":" columns","s57":"Right example loaded"} };
/* 030.Table_merge_tool.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "030");
(function() {
            'use strict';

            const leftFile = document.getElementById('leftFile');
            const leftText = document.getElementById('leftText');
            const leftLoadBtn = document.getElementById('leftLoadBtn');
            const leftExampleBtn = document.getElementById('leftExampleBtn');
            const leftMsg = document.getElementById('leftMsg');

            const rightFile = document.getElementById('rightFile');
            const rightText = document.getElementById('rightText');
            const rightLoadBtn = document.getElementById('rightLoadBtn');
            const rightExampleBtn = document.getElementById('rightExampleBtn');
            const rightMsg = document.getElementById('rightMsg');

            const mergeMode = document.getElementById('mergeMode');
            const naValue = document.getElementById('naValue');
            const leftKeySelect = document.getElementById('leftKeySelect');
            const rightKeySelect = document.getElementById('rightKeySelect');
            const mergeBtn = document.getElementById('mergeBtn');
            const mergeMsg = document.getElementById('mergeMsg');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultHead = document.getElementById('resultHead');
            const resultBody = document.getElementById('resultBody');
            const rowCount = document.getElementById('rowCount');
            const copyResultBtn = document.getElementById('copyResultBtn');
            const exportBtn = document.getElementById('exportBtn');
            const resultMsg = document.getElementById('resultMsg');

            let leftData = null;
            let rightData = null;
            let currentResultText = '';

            const LEFT_EXAMPLE = 'ID\tGeneX\tGeneY\nSample1\t1.5\t2.6\nSample2\t3.7\t4.8\nSample3\t5.9\t6.0';
            const RIGHT_EXAMPLE = 'sampleID\tGeneZ\tGeneW\nSample1\t7.1\t8.2\nSample3\t9.3\t0.4\nSample4\t1.2\t2.3';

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

            function parseTable(text) {
                const lines = text.split(/\r?\n/).filter(line => line.trim() !== '');
                if (lines.length < 2) return null;
                let delim = '\t';
                if (lines[0].includes('\t')) delim = '\t';
                else if (lines[0].includes(',')) delim = ',';
                else if (lines[0].includes(' ')) delim = ' ';
                const rows = lines.map(line => line.split(delim).map(cell => cell.trim()));
                const header = rows[0];
                const dataRows = rows.slice(1).filter(row => row.length >= 1 && row[0] !== '');
                if (header.length < 1) return null;
                return { header, dataRows };
            }

            function updateKeySelect(selectEl, tableData, defaultIndex) {
                if (!tableData) {
                    selectEl.innerHTML = __i18nT('s1');
                    return;
                }
                selectEl.innerHTML = '';
                tableData.header.forEach((col, idx) => {
                    const opt = document.createElement('option');
                    opt.value = col;
                    opt.textContent = col;
                    selectEl.appendChild(opt);
                });
                if (tableData.header.length > 0 && defaultIndex !== undefined) {
                    selectEl.value = tableData.header[defaultIndex] || tableData.header[0];
                }
            }

            function refreshKeySelects() {
                updateKeySelect(leftKeySelect, leftData, 0);
                updateKeySelect(rightKeySelect, rightData, 0);
                checkMergeReady();
            }

            function mergeTables(left, right, mode, fillValue, leftKeyCol, rightKeyCol) {
                if (!left || !right) return null;
                if (mode === 'hstack') {
                    const newHeader = [...left.header, ...right.header];
                    const maxLen = Math.max(left.dataRows.length, right.dataRows.length);
                    const newData = [];
                    for (let i = 0; i < maxLen; i++) {
                        const lr = left.dataRows[i] || Array(left.header.length).fill(fillValue);
                        const rr = right.dataRows[i] || Array(right.header.length).fill(fillValue);
                        newData.push([...lr, ...rr]);
                    }
                    return { header: newHeader, dataRows: newData };
                }

                const leftKeyIndex = left.header.indexOf(leftKeyCol);
                const rightKeyIndex = right.header.indexOf(rightKeyCol);
                if (leftKeyIndex === -1 || rightKeyIndex === -1) {
                    alert(__i18nT('s2'));
                    return null;
                }

                const leftMap = new Map();
                left.dataRows.forEach(row => {
                    const key = row[leftKeyIndex];
                    if (!leftMap.has(key)) leftMap.set(key, row);
                });
                const rightMap = new Map();
                right.dataRows.forEach(row => {
                    const key = row[rightKeyIndex];
                    if (!rightMap.has(key)) rightMap.set(key, row);
                });

                let ids = [];
                if (mode === 'left') {
                    ids = Array.from(leftMap.keys());
                } else if (mode === 'right') {
                    ids = Array.from(rightMap.keys());
                } else if (mode === 'inner') {
                    const leftIds = new Set(leftMap.keys());
                    ids = Array.from(rightMap.keys()).filter(id => leftIds.has(id));
                } else if (mode === 'outer') {
                    const allIds = new Set([...leftMap.keys(), ...rightMap.keys()]);
                    ids = Array.from(allIds);
                }

                const rightHeaderRenamed = right.header.map(col => {
                    return left.header.includes(col) ? col + '_R' : col;
                });
                const newHeader = [...left.header, ...rightHeaderRenamed];

                const newData = ids.map(id => {
                    const lr = leftMap.get(id) || [];
                    const rr = rightMap.get(id) || [];
                    const row = [];
                    for (let i = 0; i < left.header.length; i++) {
                        row.push(lr[i] !== undefined ? lr[i] : fillValue);
                    }
                    for (let i = 0; i < right.header.length; i++) {
                        row.push(rr[i] !== undefined ? rr[i] : fillValue);
                    }
                    return row;
                });

                return { header: newHeader, dataRows: newData };
            }

            function renderTable(headEl, bodyEl, header, dataRows) {
                let thead = '<tr>';
                for (const h of header) {
                    thead += '<th>' + escapeHtml(h) + '</th>';
                }
                thead += '</tr>';
                headEl.innerHTML = thead;

                let tbody = '';
                for (const row of dataRows) {
                    tbody += '<tr>';
                    for (const cell of row) {
                        tbody += '<td>' + escapeHtml(cell) + '</td>';
                    }
                    tbody += '</tr>';
                }
                bodyEl.innerHTML = tbody;
            }

            function checkMergeReady() {
                mergeBtn.disabled = !(leftData && rightData && leftKeySelect.value && rightKeySelect.value);
            }

            function doMerge() {
                if (!leftData || !rightData) {
                    showMsg(mergeMsg, __i18nT('s3'), 'error');
                    return;
                }
                const mode = mergeMode.value;
                const fill = naValue.value.trim() || 'NA';
                const leftKey = leftKeySelect.value;
                const rightKey = rightKeySelect.value;
                if (!leftKey || !rightKey) {
                    showMsg(mergeMsg, __i18nT('s4'), 'error');
                    return;
                }
                const result = mergeTables(leftData, rightData, mode, fill, leftKey, rightKey);
                if (result) {
                    resultArea.style.display = 'block';
                    emptyResult.style.display = 'none';
                    renderTable(resultHead, resultBody, result.header, result.dataRows);
                    rowCount.textContent = __i18nT('s5') + result.dataRows.length + __i18nT('s6') + result.header.length + __i18nT('s7');
                    copyResultBtn.disabled = false;
                    exportBtn.disabled = false;
                    currentResultText = result.header.join('\t') + '\n' + result.dataRows.map(row => row.join('\t')).join('\n');
                    showMsg(mergeMsg, __i18nT('s8') + result.dataRows.length + __i18nT('s9') + result.header.length + __i18nT('s10'), 'success');
                    toast(__i18nT('s11'));
                } else {
                    showMsg(mergeMsg, __i18nT('s12'), 'error');
                }
            }

            function copyResult() {
                if (!currentResultText) {
                    showMsg(resultMsg, __i18nT('s13'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(currentResultText).then(() => {
                        showMsg(resultMsg, __i18nT('s14'), 'success');
                        toast(__i18nT('s15'));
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
                    showMsg(resultMsg, __i18nT('s16'), 'success');
                    toast(__i18nT('s17'));
                } catch (e) {
                    showMsg(resultMsg, __i18nT('s18'), 'error');
                }
                document.body.removeChild(ta);
            }

            function exportResult() {
                if (!currentResultText) {
                    showMsg(resultMsg, __i18nT('s19'), 'error');
                    return;
                }
                const csv = '\uFEFF' + bdtTsvToCsv(currentResultText);
                const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'merged_table.csv';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(resultMsg, __i18nT('s20'), 'success');
                toast(__i18nT('s21'));
            }

            window.switchLeftInput = function() {
                const mode = document.querySelector('input[name="leftMode"]:checked').value;
                if (mode === 'file') {
                    leftFile.disabled = false;
                    leftText.disabled = true;
                    leftText.value = '';
                } else {
                    leftFile.disabled = true;
                    leftFile.value = '';
                    leftText.disabled = false;
                }
                leftData = null;
                leftMsg.innerHTML = '';
                refreshKeySelects();
            };

            window.switchRightInput = function() {
                const mode = document.querySelector('input[name="rightMode"]:checked').value;
                if (mode === 'file') {
                    rightFile.disabled = false;
                    rightText.disabled = true;
                    rightText.value = '';
                } else {
                    rightFile.disabled = true;
                    rightFile.value = '';
                    rightText.disabled = false;
                }
                rightData = null;
                rightMsg.innerHTML = '';
                refreshKeySelects();
            };

            leftFile.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    leftText.value = ev.target.result;
                    leftData = parseTable(ev.target.result);
                    if (leftData) {
                        showMsg(leftMsg, __i18nT('s22') + leftData.dataRows.length + __i18nT('s23') + leftData.header.length + __i18nT('s24'), 'success');
                        toast(__i18nT('s25'));
                    } else {
                        showMsg(leftMsg, __i18nT('s26'), 'error');
                    }
                    refreshKeySelects();
                };
                reader.readAsText(file);
            });

            rightFile.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    rightText.value = ev.target.result;
                    rightData = parseTable(ev.target.result);
                    if (rightData) {
                        showMsg(rightMsg, __i18nT('s27') + rightData.dataRows.length + __i18nT('s28') + rightData.header.length + __i18nT('s29'), 'success');
                        toast(__i18nT('s30'));
                    } else {
                        showMsg(rightMsg, __i18nT('s31'), 'error');
                    }
                    refreshKeySelects();
                };
                reader.readAsText(file);
            });

            leftLoadBtn.addEventListener('click', function() {
                const mode = document.querySelector('input[name="leftMode"]:checked').value;
                if (mode === 'file') {
                    if (leftFile.files.length === 0) {
                        if (leftText.value.trim()) {
                            leftData = parseTable(leftText.value);
                            if (leftData) showMsg(leftMsg, __i18nT('s32') + leftData.dataRows.length + __i18nT('s33'), 'success');
                            else showMsg(leftMsg, __i18nT('s34'), 'error');
                        } else {
                            showMsg(leftMsg, __i18nT('s35'), 'error');
                        }
                    }
                } else {
                    const content = leftText.value.trim();
                    if (!content) { showMsg(leftMsg, __i18nT('s36'), 'error'); return; }
                    leftData = parseTable(content);
                    if (leftData) showMsg(leftMsg, __i18nT('s37') + leftData.dataRows.length + __i18nT('s38') + leftData.header.length + __i18nT('s39'), 'success');
                    else showMsg(leftMsg, __i18nT('s40'), 'error');
                }
                refreshKeySelects();
            });

            rightLoadBtn.addEventListener('click', function() {
                const mode = document.querySelector('input[name="rightMode"]:checked').value;
                if (mode === 'file') {
                    if (rightFile.files.length === 0) {
                        if (rightText.value.trim()) {
                            rightData = parseTable(rightText.value);
                            if (rightData) showMsg(rightMsg, __i18nT('s41') + rightData.dataRows.length + __i18nT('s42'), 'success');
                            else showMsg(rightMsg, __i18nT('s43'), 'error');
                        } else {
                            showMsg(rightMsg, __i18nT('s44'), 'error');
                        }
                    }
                } else {
                    const content = rightText.value.trim();
                    if (!content) { showMsg(rightMsg, __i18nT('s45'), 'error'); return; }
                    rightData = parseTable(content);
                    if (rightData) showMsg(rightMsg, __i18nT('s46') + rightData.dataRows.length + __i18nT('s47') + rightData.header.length + __i18nT('s48'), 'success');
                    else showMsg(rightMsg, __i18nT('s49'), 'error');
                }
                refreshKeySelects();
            });

            leftExampleBtn.addEventListener('click', function() {
                const radio = document.querySelector('input[name="leftMode"][value="text"]');
                if (radio) radio.checked = true;
                switchLeftInput();
                leftText.value = LEFT_EXAMPLE;
                leftData = parseTable(LEFT_EXAMPLE);
                if (leftData) {
                    showMsg(leftMsg, __i18nT('s50') + leftData.dataRows.length + __i18nT('s51') + leftData.header.length + __i18nT('s52'), 'success');
                    toast(__i18nT('s53'));
                }
                refreshKeySelects();
            });

            rightExampleBtn.addEventListener('click', function() {
                const radio = document.querySelector('input[name="rightMode"][value="text"]');
                if (radio) radio.checked = true;
                switchRightInput();
                rightText.value = RIGHT_EXAMPLE;
                rightData = parseTable(RIGHT_EXAMPLE);
                if (rightData) {
                    showMsg(rightMsg, __i18nT('s54') + rightData.dataRows.length + __i18nT('s55') + rightData.header.length + __i18nT('s56'), 'success');
                    toast(__i18nT('s57'));
                }
                refreshKeySelects();
            });

            mergeBtn.addEventListener('click', doMerge);
            copyResultBtn.addEventListener('click', copyResult);
            exportBtn.addEventListener('click', exportResult);

            mergeMode.addEventListener('change', function() {
                if (leftData && rightData) doMerge();
            });
            leftKeySelect.addEventListener('change', function() {
                if (leftData && rightData) doMerge();
            });
            rightKeySelect.addEventListener('change', function() {
                if (leftData && rightData) doMerge();
            });

            switchLeftInput();
            switchRightInput();
            emptyResult.style.display = 'block';
            resultArea.style.display = 'none';
            copyResultBtn.disabled = true;
            exportBtn.disabled = true;
            mergeBtn.disabled = true;
            refreshKeySelects();
        })();
