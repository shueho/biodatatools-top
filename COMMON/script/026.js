/* 026 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["026"] = { zh: {"s1":"已复制","s2":"已复制","s3":"已复制","s4":"已复制","s5":"复制失败","s6":"复制失败","s7":"行名","s8":"列名","s9":"值","s10":"未解析到有效三列数据","s11":"共 ","s12":" 对，","s13":" 个唯一项目","s14":"<thead><tr><th>#</th><th>项目1</th><th>项目2</th><th>值</th></tr></thead><tbody>","s15":"<tr><td colspan=\"4\">... 还有 ","s16":" 行</td></tr>","s17":"✅ 成功加载 ","s18":" 对数据","s19":"数据加载成功","s20":"请先导入数据","s21":"列表中存在重复项","s22":"项目 \"","s23":"\" 不在数据中","s24":"顺序列表不能为空","s25":"矩阵大小：","s26":"✅ 矩阵生成完成 (","s27":"矩阵生成完成","s28":"没有数据","s29":"已重置为原始顺序","s30":"没有矩阵可复制","s31":"没有长格式数据可复制","s32":"没有数据可导出","s33":"=== 矩阵 ===\n","s34":"\n\n=== 长格式 ===\n","s35":"导出成功","s36":"导出成功","s37":"请选择文件或粘贴数据","s38":"请粘贴数据"}, en: {"s1":"Copied","s2":"Copied","s3":"Copied","s4":"Copied","s5":"Copy failed","s6":"Copy failed","s7":"Row","s8":"Column","s9":"Value","s10":"No valid three-column data parsed","s11":"","s12":" pairs, ","s13":" unique items","s14":"<thead><tr><th>#</th><th>Item1</th><th>Item2</th><th>Value</th></tr></thead><tbody>","s15":"<tr><td colspan=\"4\">... ","s16":" more rows</td></tr>","s17":"✅ Successfully loaded ","s18":" pairs","s19":"Data loaded","s20":"Please import data first","s21":"Duplicate items in list","s22":"Item \"","s23":"\" not found in data","s24":"Order list cannot be empty","s25":"Matrix size: ","s26":"✅ Matrix generated (","s27":"Matrix generated","s28":"No data","s29":"Reset to original order","s30":"No matrix to copy","s31":"No long-format data to copy","s32":"No data to export","s33":"=== Matrix ===\n","s34":"\n\n=== Long Format ===\n","s35":"Export successful","s36":"Export successful","s37":"Please select a file or paste data","s38":"Please paste data"} };
/* 026.Long_to_triangular.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "026");
(function() {
            'use strict';

            const fileInput = document.getElementById('fileInput');
            const inputText = document.getElementById('inputText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');

            const previewArea = document.getElementById('previewArea');
            const emptyPreview = document.getElementById('emptyPreview');
            const previewTable = document.getElementById('previewTable');
            const previewInfo = document.getElementById('previewInfo');

            const symmetricFill = document.getElementById('symmetricFill');
            const fillMissing = document.getElementById('fillMissing');
            const generateBtn = document.getElementById('generateBtn');
            const statusMsg = document.getElementById('statusMsg');

            const orderEditor = document.getElementById('orderEditor');
            const resetOrderBtn = document.getElementById('resetOrderBtn');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultMatrixTable = document.getElementById('resultMatrixTable');
            const matrixDimInfo = document.getElementById('matrixDimInfo');
            const copyMatrixBtn = document.getElementById('copyMatrixBtn');
            const copyLongBtn = document.getElementById('copyLongBtn');
            const exportBtn = document.getElementById('exportBtn');
            const resultMsg = document.getElementById('resultMsg');

            let rawPairs = [];
            let uniqueItems = [];
            let currentOrder = [];
            let matrixData = null;
            let longData = null;

            function showMsg(el, msg, type) {
                el.innerHTML = `<span class="${type}">${msg}</span>`;
                setTimeout(() => { if (el.innerHTML === `<span class="${type}">${msg}</span>`) el.innerHTML = ''; }, 5000);
            }

            function toast(msg) { if (window.showToast) window.showToast(msg); }

            function escapeHtml(str) {
                if (!str) return '';
                return String(str).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m] || m));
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

            function parsePairs(text) {
                const delim = getDelimiter(text);
                const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
                const pairs = [];
                for (let line of lines) {
                    const parts = line.split(delim).map(s => s.trim());
                    if (parts.length < 3) continue;
                    const item1 = parts[0];
                    const item2 = parts[1];
                    const val = parts[2];
                    if (item1 && item2 && val !== '') {
                        pairs.push({ item1, item2, value: val });
                    }
                }
                return pairs;
            }

            function extractUnique(pairs) {
                const seen = new Set();
                const order = [];
                for (let p of pairs) {
                    if (!seen.has(p.item1)) { seen.add(p.item1); order.push(p.item1); }
                    if (!seen.has(p.item2)) { seen.add(p.item2); order.push(p.item2); }
                }
                return order;
            }

            function buildMatrix(pairs, order, symmetric, fillVal) {
                const n = order.length;
                const pairMap = new Map();
                for (let p of pairs) {
                    const key = [p.item1, p.item2].sort().join('|||');
                    if (!pairMap.has(key)) {
                        pairMap.set(key, p.value);
                    }
                }

                const data = Array.from({ length: n }, (_, i) => 
                    Array.from({ length: n }, (_, j) => i >= j ? fillVal : '')
                );

                for (let i = 0; i < n; i++) {
                    for (let j = 0; j <= i; j++) {
                        const key = [order[i], order[j]].sort().join('|||');
                        if (pairMap.has(key)) {
                            data[i][j] = pairMap.get(key);
                        }
                    }
                }

                if (symmetric) {
                    for (let i = 0; i < n; i++) {
                        for (let j = i + 1; j < n; j++) {
                            data[i][j] = data[j][i];
                        }
                    }
                }

                return { headers: order.slice(), rowNames: order.slice(), data };
            }

            function matrixToLong(matrixData, fillVal) {
                const { headers, rowNames, data } = matrixData;
                const rows = [];
                for (let i = 0; i < data.length; i++) {
                    for (let j = 0; j <= i; j++) {
                        const val = data[i][j];
                        if (val !== fillVal && val !== '') {
                            rows.push({ row: rowNames[i], col: headers[j], value: val });
                        }
                    }
                }
                return rows;
            }

            function renderMatrixTable(tableEl, headers, rowNames, data) {
                let html = '<thead><tr><th>#</th>';
                headers.forEach(h => html += `<th>${escapeHtml(h)}</th>`);
                html += '</tr></thead><tbody>';
                for (let i = 0; i < data.length; i++) {
                    html += `<tr><td><strong>${escapeHtml(rowNames[i])}</strong></td>`;
                    for (let j = 0; j < data[i].length; j++) {
                        const val = data[i][j];
                        const isLower = i >= j;
                        const isDiag = i === j;
                        let bg = isDiag ? '#fff3e0' : (isLower ? '#e3f2fd' : '#f5f5f5');
                        const display = (val !== undefined && val !== null && val !== '') ? val : '';
                        html += `<td style="background-color:${bg};">${escapeHtml(display)}</td>`;
                    }
                    html += '</tr>';
                }
                html += '</tbody>';
                tableEl.innerHTML = html;
            }

            function copyText(text, msgEl) {
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).then(() => {
                        toast(__i18nT('s1'));
                        if (msgEl) showMsg(msgEl, __i18nT('s2'), 'success');
                    }).catch(() => fallbackCopy(text, msgEl));
                } else {
                    fallbackCopy(text, msgEl);
                }
            }

            function fallbackCopy(text, msgEl) {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.left = '-9999px';
                document.body.appendChild(ta);
                ta.select();
                try {
                    document.execCommand('copy');
                    toast(__i18nT('s3'));
                    if (msgEl) showMsg(msgEl, __i18nT('s4'), 'success');
                } catch (e) {
                    toast(__i18nT('s5'));
                    if (msgEl) showMsg(msgEl, __i18nT('s6'), 'error');
                }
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

            function matrixToText(matrixData, delim) {
                delim = delim || '\t';
                const { headers, rowNames, data } = matrixData;
                const lines = [];
                lines.push(['#', ...headers].join(delim));
                for (let i = 0; i < data.length; i++) {
                    const row = [rowNames[i], ...data[i].map(v => v || '')];
                    lines.push(row.join(delim));
                }
                return lines.join('\n');
            }

            function longToText(longRows, delim) {
                delim = delim || '\t';
                const lines = [[__i18nT('s7'), __i18nT('s8'), __i18nT('s9')].join(delim)];
                longRows.forEach(item => {
                    lines.push([item.row, item.col, item.value].join(delim));
                });
                return lines.join('\n');
            }

            function loadData(text) {
                const pairs = parsePairs(text);
                if (pairs.length === 0) {
                    showMsg(msgTip, __i18nT('s10'), 'error');
                    return false;
                }
                rawPairs = pairs;
                uniqueItems = extractUnique(pairs);
                currentOrder = uniqueItems.slice();
                orderEditor.value = currentOrder.join('\n');

                previewArea.style.display = 'block';
                emptyPreview.style.display = 'none';
                previewInfo.textContent = `${__i18nT('s11')}${pairs.length}${__i18nT('s12')}${uniqueItems.length}${__i18nT('s13')}`;
                let html = __i18nT('s14');
                pairs.slice(0, 100).forEach((p, idx) => {
                    html += `<tr><td>${idx+1}</td><td>${escapeHtml(p.item1)}</td><td>${escapeHtml(p.item2)}</td><td>${escapeHtml(p.value)}</td></tr>`;
                });
                if (pairs.length > 100) html += `${__i18nT('s15')}${pairs.length - 100}${__i18nT('s16')}`;
                html += '</tbody>';
                previewTable.innerHTML = html;

                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                matrixData = null;
                longData = null;

                showMsg(msgTip, `${__i18nT('s17')}${pairs.length}${__i18nT('s18')}`, 'success');
                toast(__i18nT('s19'));
                return true;
            }

            function generateMatrix() {
                if (rawPairs.length === 0) {
                    showMsg(statusMsg, __i18nT('s20'), 'error');
                    return;
                }

                const lines = orderEditor.value.split(/\r?\n/).filter(s => s.trim() !== '');
                const order = lines.map(s => s.trim());
                const originalSet = new Set(uniqueItems);
                const orderSet = new Set(order);

                if (orderSet.size !== order.length) {
                    showMsg(statusMsg, __i18nT('s21'), 'error');
                    return;
                }
                for (let name of order) {
                    if (!originalSet.has(name)) {
                        showMsg(statusMsg, `${__i18nT('s22')}${name}${__i18nT('s23')}`, 'error');
                        return;
                    }
                }
                if (order.length === 0) {
                    showMsg(statusMsg, __i18nT('s24'), 'error');
                    return;
                }

                currentOrder = order;

                const sym = symmetricFill.checked;
                const fillVal = fillMissing.value.trim() || 'NA';
                const matrix = buildMatrix(rawPairs, currentOrder, sym, fillVal);
                matrixData = matrix;
                longData = matrixToLong(matrix, fillVal);

                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';
                matrixDimInfo.textContent = `${__i18nT('s25')}${matrix.data.length} × ${matrix.data.length}`;
                renderMatrixTable(resultMatrixTable, matrix.headers, matrix.rowNames, matrix.data);

                showMsg(statusMsg, `${__i18nT('s26')}${matrix.data.length}×${matrix.data.length})`, 'success');
                toast(__i18nT('s27'));
            }

            function resetOrder() {
                if (uniqueItems.length === 0) {
                    showMsg(statusMsg, __i18nT('s28'), 'error');
                    return;
                }
                currentOrder = uniqueItems.slice();
                orderEditor.value = currentOrder.join('\n');
                showMsg(statusMsg, __i18nT('s29'), 'success');
                generateMatrix();
            }

            function copyMatrix() {
                if (!matrixData) { showMsg(resultMsg, __i18nT('s30'), 'error'); return; }
                const text = matrixToText(matrixData, '\t');
                copyText(text, resultMsg);
            }

            function copyLong() {
                if (!longData || longData.length === 0) { showMsg(resultMsg, __i18nT('s31'), 'error'); return; }
                const text = longToText(longData, '\t');
                copyText(text, resultMsg);
            }

            function exportAll() {
                if (!matrixData || !longData) { showMsg(resultMsg, __i18nT('s32'), 'error'); return; }
                const matrixText = bdtTsvToCsv(matrixToText(matrixData, '\t'));
                const longText = bdtTsvToCsv(longToText(longData, '\t'));
                const content = `${__i18nT('s33')}${matrixText}${__i18nT('s34')}${longText}`;
                downloadFile(content, 'matrix_and_long.csv');
                showMsg(resultMsg, __i18nT('s35'), 'success');
                toast(__i18nT('s36'));
            }

            window.switchInputMode = function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    fileInput.disabled = false;
                    inputText.disabled = true;
                    inputText.style.backgroundColor = '#f5f7fa';
                } else {
                    fileInput.disabled = true;
                    fileInput.value = '';
                    inputText.disabled = false;
                    inputText.style.backgroundColor = '';
                }
                rawPairs = [];
                uniqueItems = [];
                currentOrder = [];
                matrixData = null;
                longData = null;
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                previewArea.style.display = 'none';
                emptyPreview.style.display = 'block';
                msgTip.innerHTML = '';
                statusMsg.innerHTML = '';
                resultMsg.innerHTML = '';
            };

            fileInput.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    inputText.value = ev.target.result;
                    loadData(ev.target.result);
                };
                reader.readAsText(file);
                this.value = '';
            });

            loadBtn.addEventListener('click', function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    if (!fileInput.files || fileInput.files.length === 0) {
                        if (inputText.value.trim()) { loadData(inputText.value); return; }
                        showMsg(msgTip, __i18nT('s37'), 'error');
                        return;
                    }
                } else {
                    const text = inputText.value.trim();
                    if (!text) { showMsg(msgTip, __i18nT('s38'), 'error'); return; }
                    loadData(text);
                }
            });

            exampleBtn.addEventListener('click', function() {
                const example = 
    `A	B	1.2
A	C	2.3
B	C	0.8
A	D	4.5
B	D	3.1
C	D	2.7
D	E	1.0
A	E	0.5`;
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                window.switchInputMode();
                inputText.value = example;
                loadData(example);
                setTimeout(generateMatrix, 300);
            });

            generateBtn.addEventListener('click', generateMatrix);
            resetOrderBtn.addEventListener('click', resetOrder);

            copyMatrixBtn.addEventListener('click', copyMatrix);
            copyLongBtn.addEventListener('click', copyLong);
            exportBtn.addEventListener('click', exportAll);

            orderEditor.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    generateBtn.click();
                }
            });

            inputText.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    loadBtn.click();
                }
            });

            window.switchInputMode();
            emptyPreview.style.display = 'block';
            previewArea.style.display = 'none';
            emptyResult.style.display = 'block';
            resultArea.style.display = 'none';
        })();
