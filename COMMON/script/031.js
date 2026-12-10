/* 031 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["031"] = { zh: {"s1":"<option value=\"\">请先导入数据</option>","s2":"请先导入表格","s3":"请选择要展开的列","s4":"列不存在","s5":"共 ","s6":" 行 × ","s7":" 列","s8":"展开完成，共 ","s9":" 行","s10":"展开完成","s11":"无结果可复制","s12":"已复制结果","s13":"已复制","s14":"已复制结果","s15":"已复制","s16":"复制失败，请手动复制","s17":"无结果可导出","s18":"CSV已导出","s19":"已导出","s20":"表格解析失败，请检查格式","s21":"表格加载成功：","s22":"行 × ","s23":"列","s24":"表格加载成功","s25":"请选择文件或粘贴数据","s26":"请粘贴数据"}, en: {"s1":"<option value=\"\">Import Data First</option>","s2":"Please import table first","s3":"Please select a column to explode","s4":"Column not found","s5":"Total ","s6":" rows × ","s7":" columns","s8":"Explode complete, ","s9":" rows generated","s10":"Explode complete","s11":"No result to copy","s12":"Result copied","s13":"Copied","s14":"Result copied","s15":"Copied","s16":"Copy failed, please copy manually","s17":"No result to export","s18":"CSV exported","s19":"Exported","s20":"Failed to parse table, please check format","s21":"Table loaded: ","s22":" rows × ","s23":" columns","s24":"Table loaded","s25":"Please select a file or paste data","s26":"Please paste data"} };
/* 031.Table_column_explode.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "031");
(function() {
            'use strict';

            const tableFile = document.getElementById('tableFile');
            const tableText = document.getElementById('tableText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');

            const explodeColSelect = document.getElementById('explodeColSelect');
            const separatorInput = document.getElementById('separatorInput');
            const trimSpaces = document.getElementById('trimSpaces');
            const explodeBtn = document.getElementById('explodeBtn');
            const explodeMsg = document.getElementById('explodeMsg');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultHead = document.getElementById('resultHead');
            const resultBody = document.getElementById('resultBody');
            const rowCount = document.getElementById('rowCount');
            const copyResultBtn = document.getElementById('copyResultBtn');
            const exportBtn = document.getElementById('exportBtn');
            const resultMsg = document.getElementById('resultMsg');

            let tableData = null;
            let currentResultText = '';

            const EXAMPLE = 'GeneID\tKO\tScore\tPathway\nGene1\tK00001;K00002;K00003\t10\tpath1 path2\nGene2\tK00004\t5\tpath3\nGene3\tK00005;K00006\t8\tpath4 path5 path6';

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

            function updateExplodeSelect() {
                if (!tableData) {
                    explodeColSelect.innerHTML = __i18nT('s1');
                    return;
                }
                explodeColSelect.innerHTML = '';
                tableData.header.forEach((col, idx) => {
                    const opt = document.createElement('option');
                    opt.value = col;
                    opt.textContent = col;
                    explodeColSelect.appendChild(opt);
                });
                if (tableData.header.length > 0) {
                    // 默认选择第二列（KO列，分号分隔）
                    if (tableData.header.length > 1) {
                        explodeColSelect.value = tableData.header[1];
                    } else {
                        explodeColSelect.value = tableData.header[0];
                    }
                }
                checkExplodeReady();
            }

            function checkExplodeReady() {
                explodeBtn.disabled = !(tableData && explodeColSelect.value && separatorInput.value !== '');
            }

            function explodeData() {
                if (!tableData) {
                    showMsg(explodeMsg, __i18nT('s2'), 'error');
                    return;
                }
                const colName = explodeColSelect.value;
                const separator = separatorInput.value; // 不再 trim
                const trimFlag = trimSpaces.checked;
                if (!colName) {
                    showMsg(explodeMsg, __i18nT('s3'), 'error');
                    return;
                }
                const colIndex = tableData.header.indexOf(colName);
                if (colIndex === -1) {
                    showMsg(explodeMsg, __i18nT('s4'), 'error');
                    return;
                }

                const newHeader = tableData.header.slice();
                const newData = [];
                tableData.dataRows.forEach(row => {
                    const value = row[colIndex] || '';
                    let parts = [];
                    if (separator === ' ' || separator === '\\s' || separator === '\\s+') {
                        parts = value.split(/\s+/);
                    } else {
                        parts = value.split(separator);
                    }
                    parts.forEach(part => {
                        let cellVal = part;
                        if (trimFlag) cellVal = cellVal.trim();
                        // 构建新行，其他列不变
                        const newRow = row.slice();
                        newRow[colIndex] = cellVal;
                        newData.push(newRow);
                    });
                });

                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';
                renderTable(resultHead, resultBody, newHeader, newData);
                rowCount.textContent = __i18nT('s5') + newData.length + __i18nT('s6') + newHeader.length + __i18nT('s7');
                currentResultText = newHeader.join('\t') + '\n' + newData.map(row => row.join('\t')).join('\n');
                copyResultBtn.disabled = false;
                exportBtn.disabled = false;
                showMsg(explodeMsg, __i18nT('s8') + newData.length + __i18nT('s9'), 'success');
                toast(__i18nT('s10'));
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

            function copyResult() {
                if (!currentResultText) {
                    showMsg(resultMsg, __i18nT('s11'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(currentResultText).then(() => {
                        showMsg(resultMsg, __i18nT('s12'), 'success');
                        toast(__i18nT('s13'));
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
                    showMsg(resultMsg, __i18nT('s14'), 'success');
                    toast(__i18nT('s15'));
                } catch (e) {
                    showMsg(resultMsg, __i18nT('s16'), 'error');
                }
                document.body.removeChild(ta);
            }

            function exportResult() {
                if (!currentResultText) {
                    showMsg(resultMsg, __i18nT('s17'), 'error');
                    return;
                }
                const csv = '\uFEFF' + bdtTsvToCsv(currentResultText);
                const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'exploded_table.csv';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(resultMsg, __i18nT('s18'), 'success');
                toast(__i18nT('s19'));
            }

            window.switchInput = function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    tableFile.disabled = false;
                    tableText.disabled = true;
                    tableText.value = '';
                } else {
                    tableFile.disabled = true;
                    tableFile.value = '';
                    tableText.disabled = false;
                }
                tableData = null;
                msgTip.innerHTML = '';
                updateExplodeSelect();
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

            tableFile.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    tableText.value = ev.target.result;
                    loadData(ev.target.result);
                };
                reader.readAsText(file);
            });

            function loadData(text) {
                const parsed = parseTable(text);
                if (!parsed) {
                    showMsg(msgTip, __i18nT('s20'), 'error');
                    return;
                }
                tableData = parsed;
                showMsg(msgTip, __i18nT('s21') + tableData.dataRows.length + __i18nT('s22') + tableData.header.length + __i18nT('s23'), 'success');
                toast(__i18nT('s24'));
                updateExplodeSelect();
                clearResults();
            }

            loadBtn.addEventListener('click', function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    if (tableFile.files.length === 0) {
                        if (tableText.value.trim()) {
                            loadData(tableText.value);
                        } else {
                            showMsg(msgTip, __i18nT('s25'), 'error');
                        }
                    }
                } else {
                    const content = tableText.value.trim();
                    if (!content) { showMsg(msgTip, __i18nT('s26'), 'error'); return; }
                    loadData(content);
                }
            });

            exampleBtn.addEventListener('click', function() {
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                switchInput();
                tableText.value = EXAMPLE;
                loadData(EXAMPLE);
            });

            separatorInput.addEventListener('input', checkExplodeReady);
            explodeBtn.addEventListener('click', explodeData);
            explodeColSelect.addEventListener('change', checkExplodeReady);

            copyResultBtn.addEventListener('click', copyResult);
            exportBtn.addEventListener('click', exportResult);

            switchInput();
            emptyResult.style.display = 'block';
            resultArea.style.display = 'none';
        })();
