/* 024 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["024"] = { zh: {"s1":"解析失败，请检查数据格式（方阵，制表符/逗号分隔）","s2":"✅ 已加载 ","s3":" 矩阵","s4":"数据加载成功","s5":"列表中存在重复","s6":"项目 \"","s7":"\" 不在原始矩阵中","s8":"✅ 顺序已应用","s9":"顺序已应用","s10":"<thead><tr><th>行名</th><th>列名</th><th>值</th></tr></thead><tbody>","s11":"没有数据","s12":"已重置为原始顺序","s13":"没有矩阵可复制","s14":"已复制新矩阵","s15":"没有长格式数据","s16":"行名\t列名\t值","s17":"已复制长格式","s18":"已复制","s19":"已复制","s20":"复制失败","s21":"没有数据可导出","s22":"行名\t列名\t值","s23":"=== 新矩阵 ===\n","s24":"\n\n=== 长格式 ===\n","s25":"已导出文件","s26":"已导出","s27":"请选择文件或粘贴数据","s28":"请粘贴数据"}, en: {"s1":"Parse failed. Please check format (square matrix, tab/comma separated).","s2":"✅ Loaded ","s3":" matrix","s4":"Data loaded successfully","s5":"Duplicate items in list","s6":"Item \"","s7":"\" not in original matrix","s8":"✅ Order applied","s9":"Order applied","s10":"<thead><tr><th>Row</th><th>Column</th><th>Value</th></tr></thead><tbody>","s11":"No data","s12":"Reset to original order","s13":"No matrix to copy","s14":"New matrix copied","s15":"No long-format data","s16":"Row\tColumn\tValue","s17":"Long-format copied","s18":"Copied","s19":"Copied","s20":"Copy failed","s21":"No data to export","s22":"Row\tColumn\tValue","s23":"=== New Matrix ===\n","s24":"\n\n=== Long Format ===\n","s25":"File exported","s26":"Exported","s27":"Please select a file or paste data","s28":"Please paste data"} };
/* 024.Triangular_matrix_reorder.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "024");
(function() {
            'use strict';

            const fileInput = document.getElementById('fileInput');
            const textInput = document.getElementById('textInput');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');
            const previewArea = document.getElementById('previewArea');
            const emptyPreview = document.getElementById('emptyPreview');
            const previewTable = document.getElementById('previewTable');
            const previewDim = document.getElementById('previewDim');
            const orderText = document.getElementById('orderText');
            const applyOrderBtn = document.getElementById('applyOrderBtn');
            const resetOrderBtn = document.getElementById('resetOrderBtn');
            const orderMsg = document.getElementById('orderMsg');
            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const newMatrixTable = document.getElementById('newMatrixTable');
            const longTable = document.getElementById('longTable');
            const copyMatrixBtn = document.getElementById('copyMatrixBtn');
            const copyLongBtn = document.getElementById('copyLongBtn');
            const exportBtn = document.getElementById('exportBtn');
            const resultMsg = document.getElementById('resultMsg');

            let originalHeaders = []; 
            let originalRowNames = []; 
            let originalData = []; 
            let currentOrder = []; 
            let currentMatrixData = null; 

            function showMsg(el, msg, type) {
                el.innerHTML = `<span class="${type}">${msg}</span>`;
                setTimeout(() => { if (el.innerHTML === `<span class="${type}">${msg}</span>`) el.innerHTML = ''; }, 5000);
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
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
                rows.forEach(row => { if (row.length > maxCol) maxCol = row.length; });
                rows.forEach(row => { while (row.length < maxCol) row.push(''); });

                const headers = rows[0].slice(1); 
                const rowNames = [];
                const data = [];
                for (let i = 1; i < rows.length; i++) {
                    const row = rows[i];
                    rowNames.push(row[0] || '');
                    const values = row.slice(1);
                    while (values.length < headers.length) values.push('');
                    data.push(values);
                }

                if (data.length !== headers.length) {
                    return null;
                }

                
                return { headers, rowNames, data };
            }

            function renderPreview(data) {
                if (!data) {
                    previewArea.style.display = 'none';
                    emptyPreview.style.display = 'block';
                    return;
                }
                previewArea.style.display = 'block';
                emptyPreview.style.display = 'none';
                const { headers, rowNames, data: matrix } = data;
                previewDim.textContent = `（${matrix.length}×${matrix.length}）`;

                let html = '<thead><tr><th></th>';
                headers.forEach(h => html += `<th>${escapeHtml(h)}</th>`);
                html += '</tr></thead><tbody>';
                for (let i = 0; i < matrix.length; i++) {
                    html += `<tr><td><strong>${escapeHtml(rowNames[i])}</strong></td>`;
                    for (let j = 0; j < matrix[i].length; j++) {
                        const val = matrix[i][j];
                        const isLower = i >= j;
                        const bgColor = isLower ? (val ? '#e3f2fd' : '#f0f4f8') : '#f5f5f5';
                        const display = val || '';
                        html += `<td style="background-color:${bgColor};">${escapeHtml(display)}</td>`;
                    }
                    html += '</tr>';
                }
                html += '</tbody>';
                previewTable.innerHTML = html;
            }

            function escapeHtml(str) {
                if (!str) return '';
                return String(str).replace(/[&<>"]/g, m => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[m] || m));
            }

            function loadData(text) {
                const parsed = parseMatrix(text);
                if (!parsed) {
                    showMsg(msgTip, __i18nT('s1'), 'error');
                    return false;
                }
                originalHeaders = parsed.headers;
                originalRowNames = parsed.rowNames;
                originalData = parsed.data;

                currentOrder = originalRowNames.slice();
                orderText.value = currentOrder.join('\n');
                applyOrderBtn.disabled = false;
                resetOrderBtn.disabled = false;

                renderPreview(parsed);
                showMsg(msgTip, `${__i18nT('s2')}${originalRowNames.length}×${originalRowNames.length}${__i18nT('s3')}`, 'success');
                toast(__i18nT('s4'));

                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                currentMatrixData = null;
                return true;
            }

function applyOrder() {
    const lines = orderText.value.split(/\r?\n/).filter(s => s.trim() !== '');
    const newOrder = lines.map(s => s.trim());
    const originalSet = new Set(originalRowNames);
    const newSet = new Set(newOrder);

    if (newSet.size !== newOrder.length) {
        showMsg(orderMsg, __i18nT('s5'), 'error');
        return;
    }
    for (let name of newOrder) {
        if (!originalSet.has(name)) {
            showMsg(orderMsg, `${__i18nT('s6')}${name}${__i18nT('s7')}`, 'error');
            return;
        }
    }

    const pairMap = {};
    const n = originalRowNames.length;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j <= i; j++) { 
            const val = originalData[i][j];
            if (val !== undefined && val !== null && val !== '') {
                const key = [originalRowNames[i], originalRowNames[j]].sort().join('|');
                pairMap[key] = val;
            }
        }
    }

    const newData = [];
    for (let i = 0; i < newOrder.length; i++) {
        newData[i] = [];
        const row = newOrder[i];
        for (let j = 0; j < newOrder.length; j++) {
            const col = newOrder[j];
            if (i >= j) { 
                const key = [row, col].sort().join('|');
                newData[i][j] = pairMap[key] || '';
            } else {
                newData[i][j] = ''; 
            }
        }
    }

    currentMatrixData = {
        headers: newOrder.slice(),
        rowNames: newOrder.slice(),
        data: newData
    };

    renderResults(currentMatrixData);
    showMsg(orderMsg, __i18nT('s8'), 'success');
    toast(__i18nT('s9'));
}

            function renderResults(matrixData) {
                const { headers, rowNames, data } = matrixData;
                let html = '<thead><tr><th></th>';
                headers.forEach(h => html += `<th>${escapeHtml(h)}</th>`);
                html += '</tr></thead><tbody>';
                for (let i = 0; i < data.length; i++) {
                    html += `<tr><td><strong>${escapeHtml(rowNames[i])}</strong></td>`;
                    for (let j = 0; j < data[i].length; j++) {
                        const val = data[i][j];
                        const isLower = i >= j;
                        const bgColor = isLower ? (val ? '#e3f2fd' : '#f0f4f8') : '#f5f5f5';
                        const display = val || '';
                        html += `<td style="background-color:${bgColor};">${escapeHtml(display)}</td>`;
                    }
                    html += '</tr>';
                }
                html += '</tbody>';
                newMatrixTable.innerHTML = html;

                const longRows = [];
                for (let i = 0; i < data.length; i++) {
                    for (let j = 0; j < data[i].length; j++) {
                        if (i >= j && data[i][j] && data[i][j] !== '') {
                            longRows.push({ row: rowNames[i], col: headers[j], value: data[i][j] });
                        }
                    }
                }
                let longHtml = __i18nT('s10');
                longRows.forEach(item => {
                    longHtml += `<tr><td>${escapeHtml(item.row)}</td><td>${escapeHtml(item.col)}</td><td>${escapeHtml(item.value)}</td></tr>`;
                });
                longHtml += '</tbody>';
                longTable.innerHTML = longHtml;

                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';
                window._longRows = longRows;
                window._matrixData = matrixData;
            }

            function resetOrder() {
                if (originalRowNames.length === 0) {
                    showMsg(orderMsg, __i18nT('s11'), 'error');
                    return;
                }
                currentOrder = originalRowNames.slice();
                orderText.value = currentOrder.join('\n');
                showMsg(orderMsg, __i18nT('s12'), 'success');

                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                currentMatrixData = null;
            }

            function copyMatrix() {
                if (!currentMatrixData) {
                    showMsg(resultMsg, __i18nT('s13'), 'error');
                    return;
                }
                const text = matrixToText(currentMatrixData);
                copyText(text);
                showMsg(resultMsg, __i18nT('s14'), 'success');
            }

            function copyLong() {
                if (!window._longRows || window._longRows.length === 0) {
                    showMsg(resultMsg, __i18nT('s15'), 'error');
                    return;
                }
                let lines = [__i18nT('s16')];
                window._longRows.forEach(item => {
                    lines.push(`${item.row}\t${item.col}\t${item.value}`);
                });
                copyText(lines.join('\n'));
                showMsg(resultMsg, __i18nT('s17'), 'success');
            }

            function matrixToText(matrixData) {
                const { headers, rowNames, data } = matrixData;
                const delim = '\t';
                let lines = [];
                lines.push(['', ...headers].join(delim));
                for (let i = 0; i < data.length; i++) {
                    const row = [rowNames[i], ...data[i].map(v => v || '')];
                    lines.push(row.join(delim));
                }
                return lines.join('\n');
            }

            function copyText(text) {
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).then(() => toast(__i18nT('s18'))).catch(() => fallbackCopy(text));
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
                try { document.execCommand('copy'); toast(__i18nT('s19')); } catch (e) { toast(__i18nT('s20')); }
                document.body.removeChild(ta);
            }

            function exportAll() {
                if (!currentMatrixData) {
                    showMsg(resultMsg, __i18nT('s21'), 'error');
                    return;
                }
                const matrixText = matrixToText(currentMatrixData);
                let longLines = [__i18nT('s22')];
                (window._longRows || []).forEach(item => {
                    longLines.push(`${item.row}\t${item.col}\t${item.value}`);
                });
                const longText = longLines.join('\n');
                const content = `${__i18nT('s23')}${matrixText}${__i18nT('s24')}${longText}`;
                const blob = new Blob(['\uFEFF' + bdtTsvToCsv(content)], { type: 'text/csv;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'reordered_matrix.csv';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(resultMsg, __i18nT('s25'), 'success');
                toast(__i18nT('s26'));
            }

            window.switchInputMode = function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    fileInput.disabled = false;
                    textInput.disabled = true;
                    textInput.readOnly = true;
                    textInput.style.backgroundColor = '#f5f7fa';
                } else {
                    fileInput.disabled = true;
                    fileInput.value = '';
                    textInput.disabled = false;
                    textInput.readOnly = false;
                    textInput.style.backgroundColor = '';
                }
                originalHeaders = [];
                originalRowNames = [];
                originalData = [];
                currentOrder = [];
                currentMatrixData = null;
                previewArea.style.display = 'none';
                emptyPreview.style.display = 'block';
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                msgTip.innerHTML = '';
                orderMsg.innerHTML = '';
                resultMsg.innerHTML = '';
                orderText.value = '';
                applyOrderBtn.disabled = true;
                resetOrderBtn.disabled = true;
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

            loadBtn.addEventListener('click', function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    if (!fileInput.files || fileInput.files.length === 0) {
                        if (textInput.value.trim()) {
                            loadData(textInput.value);
                            return;
                        }
                        showMsg(msgTip, __i18nT('s27'), 'error');
                        return;
                    }
                } else {
                    const text = textInput.value.trim();
                    if (!text) {
                        showMsg(msgTip, __i18nT('s28'), 'error');
                        return;
                    }
                    loadData(text);
                }
            });

            exampleBtn.addEventListener('click', function() {
                const example =
`#\tA\tB\tC\tD\tE
A\t1\t\t\t\t
B\t5\t6\t\t\t
C\t9\t10\t11\t\t
D\t13\t14\t15\t16\t
E\t17\t18\t19\t20\t21`;
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                switchInputMode();
                textInput.value = example;
                loadData(example);
            });

            applyOrderBtn.addEventListener('click', applyOrder);
            resetOrderBtn.addEventListener('click', resetOrder);
            copyMatrixBtn.addEventListener('click', copyMatrix);
            copyLongBtn.addEventListener('click', copyLong);
            exportBtn.addEventListener('click', exportAll);

            switchInputMode();
            emptyPreview.style.display = 'block';
            previewArea.style.display = 'none';
            emptyResult.style.display = 'block';
            resultArea.style.display = 'none';
        })();
