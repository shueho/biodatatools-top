/* 028 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["028"] = { zh: {"s1":"未解析到有效坐标数据，请检查格式（坐标名\\t经度\\t纬度）","s2":"共 ","s3":" 个坐标点","s4":"成功加载 ","s5":" 个坐标点","s6":"已加载 ","s7":" 个坐标点","s8":"请选择文件","s9":"请粘贴坐标数据","s10":"已恢复全部 ","s11":" 个坐标","s12":"存在重复的坐标名，已自动去重","s13":"以下坐标名不存在，已忽略：","s14":"没有有效的坐标名，请检查","s15":"请先导入数据","s16":"至少需要2个坐标才能计算距离矩阵","s17":"已计算 ","s18":" 个坐标的距离矩阵","s19":"坐标数：","s20":"，矩阵大小：","s21":"，单位：km","s22":"计算完成，共 ","s23":" 个坐标","s24":"矩阵计算完成，","s25":" 个坐标","s26":"请先计算矩阵","s27":"矩阵已复制","s28":"已复制","s29":"矩阵已复制","s30":"已复制","s31":"复制失败，请手动复制","s32":"请先计算矩阵","s33":"矩阵已导出","s34":"矩阵已导出"}, en: {"s1":"No valid coordinate data found. Check format: name\\tlongitude\\tlatitude","s2":"","s3":" coordinate(s) loaded","s4":"Successfully loaded ","s5":" coordinate(s)","s6":"Loaded ","s7":" coordinate(s)","s8":"Please select a file","s9":"Please paste coordinate data","s10":"Reset to all ","s11":" coordinates","s12":"Duplicate names detected and removed","s13":"Ignored invalid names: ","s14":"No valid names found","s15":"Please import data first","s16":"At least 2 coordinates are required","s17":"Computed distance matrix for ","s18":" coordinates","s19":"Coordinates: ","s20":", Matrix size: ","s21":", Unit: km","s22":"Computation complete (","s23":" coordinates)","s24":"Matrix computed (","s25":" coordinates)","s26":"Please compute the matrix first","s27":"Matrix copied","s28":"Copied","s29":"Matrix copied","s30":"Copied","s31":"Copy failed, please copy manually","s32":"Please compute the matrix first","s33":"Matrix exported","s34":"Matrix exported"} };
/* 028.Haversine_distance_matrix.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "028");
(function() {
            'use strict';

            const coordFile = document.getElementById('coordFile');
            const coordText = document.getElementById('coordText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');
            const dataPreview = document.getElementById('dataPreview');
            const previewBody = document.getElementById('previewBody');
            const dataStats = document.getElementById('dataStats');

            const matrixType = document.getElementById('matrixType');
            const orderText = document.getElementById('orderText');
            const resetOrderBtn = document.getElementById('resetOrderBtn');
            const orderTip = document.getElementById('orderTip');
            const calcBtn = document.getElementById('calcBtn');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const matrixHead = document.getElementById('matrixHead');
            const matrixBody = document.getElementById('matrixBody');
            const matrixStats = document.getElementById('matrixStats');
            const copyMatrixBtn = document.getElementById('copyMatrixBtn');
            const exportMatrixBtn = document.getElementById('exportMatrixBtn');
            const resultTip = document.getElementById('resultTip');

            let samples = [];
            let currentOrder = [];
            let distanceMatrix = [];

            function escapeHtml(str) {
                if (!str) return '';
                return str.replace(/[&<>"]/g, function(m) {
                    if (m === '&') return '&amp;';
                    if (m === '<') return '&lt;';
                    if (m === '>') return '&gt;';
                    if (m === '"') return '&quot;';
                    return m;
                });
            }

            function showMsg(el, msg, type) {
                el.innerHTML = `<span class="${type}">${msg}</span>`;
                if ([msgTip, orderTip, resultTip].includes(el)) {
                    setTimeout(() => { if (el.innerHTML === `<span class="${type}">${msg}</span>`) el.innerHTML = ''; }, 5000);
                }
            }

            function toast(msg) { if (window.showToast) window.showToast(msg); }

            function parseCoordinates(text) {
                const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
                const result = [];
                for (const line of lines) {
                    let parts = line.split(/\t/);
                    if (parts.length < 3) parts = line.split(/,/);
                    if (parts.length < 3) continue;
                    const name = parts[0].trim();
                    const lng = parseFloat(parts[1].trim());
                    const lat = parseFloat(parts[2].trim());
                    if (isNaN(lng) || isNaN(lat) || !name) continue;
                    result.push({ name, lng, lat });
                }
                return result;
            }

            function haversineDistance(lat1, lon1, lat2, lon2) {
                const R = 6371.0088; 
                const toRad = deg => deg * Math.PI / 180;
                const dLat = toRad(lat2 - lat1);
                const dLon = toRad(lon2 - lon1);
                const a = Math.sin(dLat/2) ** 2 +
                          Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
                          Math.sin(dLon/2) ** 2;
                const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
                return R * c;
            }

            function loadData(text) {
                const parsed = parseCoordinates(text);
                if (parsed.length === 0) {
                    showMsg(msgTip, __i18nT('s1'), 'error');
                    return false;
                }
                samples = parsed;
                previewBody.innerHTML = '';
                for (const s of samples) {
                    const tr = document.createElement('tr');
                    tr.innerHTML = `<td>${escapeHtml(s.name)}</td><td>${s.lng}</td><td>${s.lat}</td>`;
                    previewBody.appendChild(tr);
                }
                dataPreview.style.display = 'block';
                dataStats.textContent = `${__i18nT('s2')}${samples.length}${__i18nT('s3')}`;

                currentOrder = samples.map(s => s.name);
                updateOrderText();
                clearResults();
                showMsg(msgTip, `${__i18nT('s4')}${samples.length}${__i18nT('s5')}`, 'success');
                toast(`${__i18nT('s6')}${samples.length}${__i18nT('s7')}`);
                return true;
            }

            function loadFromFile() {
                const file = coordFile.files[0];
                if (!file) { showMsg(msgTip, __i18nT('s8'), 'error'); return; }
                const reader = new FileReader();
                reader.onload = e => {
                    coordText.value = e.target.result;
                    loadData(e.target.result);
                };
                reader.readAsText(file);
            }

            function loadFromText() {
                const text = coordText.value.trim();
                if (!text) { showMsg(msgTip, __i18nT('s9'), 'error'); return; }
                loadData(text);
            }

            function loadExample() {
                const example = `SampleA\t120.5\t30.2
SampleB\t121.3\t31.5
SampleC\t-119.8\t29.6
SampleD\t122.1\t-32.0
SampleE\t118.9\t28.5`;
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                radio.checked = true;
                coordFile.disabled = true;
                coordText.disabled = false;
                coordText.value = example;
                loadData(example);
            }

            function updateOrderText() {
                orderText.value = currentOrder.join('\n');
            }

            function resetOrder() {
                currentOrder = samples.map(s => s.name);
                updateOrderText();
                clearResults();
                showMsg(orderTip, `${__i18nT('s10')}${samples.length}${__i18nT('s11')}`, 'success');
            }

            function getSelectedSamples() {
                const lines = orderText.value.split(/\r?\n/).filter(l => l.trim() !== '');
                const orderList = lines.map(l => l.trim());
                const unique = [...new Set(orderList)];
                if (unique.length !== orderList.length) {
                    showMsg(orderTip, __i18nT('s12'), 'warn');
                }
                const nameSet = new Set(samples.map(s => s.name));
                const valid = [];
                const invalid = [];
                for (const name of unique) {
                    if (nameSet.has(name)) {
                        valid.push(name);
                    } else {
                        invalid.push(name);
                    }
                }
                if (invalid.length > 0) {
                    showMsg(orderTip, `${__i18nT('s13')}${invalid.join(', ')}`, 'warn');
                }
                if (valid.length === 0) {
                    showMsg(orderTip, __i18nT('s14'), 'error');
                    return null;
                }
                return valid;
            }

            function computeMatrix() {
                if (samples.length === 0) {
                    showMsg(orderTip, __i18nT('s15'), 'error');
                    return;
                }

                const selectedNames = getSelectedSamples();
                if (selectedNames === null) return;

                currentOrder = selectedNames;

                const orderedSamples = currentOrder.map(name => {
                    return samples.find(s => s.name === name);
                }).filter(s => s !== undefined);

                const n = orderedSamples.length;
                if (n < 2) {
                    showMsg(orderTip, __i18nT('s16'), 'warn');
                    return;
                }

                const mat = [];
                for (let i = 0; i < n; i++) {
                    mat[i] = [];
                    for (let j = 0; j < n; j++) {
                        if (i === j) {
                            mat[i][j] = 0;
                        } else {
                            const d = haversineDistance(
                                orderedSamples[i].lat, orderedSamples[i].lng,
                                orderedSamples[j].lat, orderedSamples[j].lng
                            );
                            mat[i][j] = d;
                        }
                    }
                }
                distanceMatrix = mat;
                renderMatrix(orderedSamples);
                showMsg(orderTip, `${__i18nT('s17')}${n}${__i18nT('s18')}`, 'success');
            }

            function renderMatrix(orderedSamples) {
                const type = matrixType.value;
                const n = orderedSamples.length;
                const names = orderedSamples.map(s => s.name);

                let thead = '<tr><th></th>';
                for (const name of names) {
                    thead += `<th>${escapeHtml(name)}</th>`;
                }
                thead += '</tr>';
                matrixHead.innerHTML = thead;

                let tbody = '';
                for (let i = 0; i < n; i++) {
                    let row = `<tr><th>${escapeHtml(names[i])}</th>`;
                    for (let j = 0; j < n; j++) {
                        let value = distanceMatrix[i][j];
                        let display = '';
                        if (type === 'full') {
                            display = value.toFixed(5);   // 5位小数
                        } else {
                            if (j <= i) {
                                display = value.toFixed(5);
                            } else {
                                display = '';
                            }
                        }
                        row += `<td>${display}</td>`;
                    }
                    row += '</tr>';
                    tbody += row;
                }
                matrixBody.innerHTML = tbody;

                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';
                matrixStats.textContent = `${__i18nT('s19')}${n}${__i18nT('s20')}${n} × ${n}${__i18nT('s21')}`;
                showMsg(resultTip, `${__i18nT('s22')}${n}${__i18nT('s23')}`, 'success');
                toast(`${__i18nT('s24')}${n}${__i18nT('s25')}`);
            }

            function clearResults() {
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                matrixHead.innerHTML = '';
                matrixBody.innerHTML = '';
                matrixStats.textContent = '';
                resultTip.innerHTML = '';
            }

            function getMatrixTSV() {
                const type = matrixType.value;
                const n = distanceMatrix.length;
                const names = currentOrder;
                let lines = [];
                let header = '\t' + names.join('\t');
                lines.push(header);
                for (let i = 0; i < n; i++) {
                    let row = [names[i]];
                    for (let j = 0; j < n; j++) {
                        if (type === 'full' || j <= i) {
                            row.push(distanceMatrix[i][j].toFixed(5));  // 5位小数
                        } else {
                            row.push('');
                        }
                    }
                    lines.push(row.join('\t'));
                }
                return lines.join('\n');
            }

            function copyMatrix() {
                if (distanceMatrix.length === 0) {
                    showMsg(resultTip, __i18nT('s26'), 'error');
                    return;
                }
                const tsv = getMatrixTSV();
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(tsv).then(() => {
                        showMsg(resultTip, __i18nT('s27'), 'success');
                        toast(__i18nT('s28'));
                    }).catch(() => fallbackCopy(tsv));
                } else {
                    fallbackCopy(tsv);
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
                    showMsg(resultTip, __i18nT('s29'), 'success');
                    toast(__i18nT('s30'));
                } catch (e) {
                    showMsg(resultTip, __i18nT('s31'), 'error');
                }
                document.body.removeChild(ta);
            }

            function exportMatrix() {
                if (distanceMatrix.length === 0) {
                    showMsg(resultTip, __i18nT('s32'), 'error');
                    return;
                }
                const tsv = getMatrixTSV();
                const blob = new Blob(['\uFEFF' + bdtTsvToCsv(tsv)], { type: 'text/csv;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'distance_matrix.csv';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(resultTip, __i18nT('s33'), 'success');
                toast(__i18nT('s34'));
            }

            window.switchInput = function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    coordFile.disabled = false;
                    coordText.disabled = true;
                    coordText.value = '';
                } else {
                    coordFile.disabled = true;
                    coordFile.value = '';
                    coordText.disabled = false;
                }
                samples = [];
                currentOrder = [];
                dataPreview.style.display = 'none';
                previewBody.innerHTML = '';
                dataStats.textContent = '';
                clearResults();
                msgTip.innerHTML = '';
                orderTip.innerHTML = '';
                resultTip.innerHTML = '';
                orderText.value = '';
            };

            coordFile.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    coordText.value = ev.target.result;
                    loadData(ev.target.result);
                };
                reader.readAsText(file);
            });

            coordText.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    loadFromText();
                }
            });

            loadBtn.addEventListener('click', function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') loadFromFile();
                else loadFromText();
            });

            exampleBtn.addEventListener('click', loadExample);

            resetOrderBtn.addEventListener('click', resetOrder);

            calcBtn.addEventListener('click', computeMatrix);

            copyMatrixBtn.addEventListener('click', copyMatrix);
            exportMatrixBtn.addEventListener('click', exportMatrix);

            samples = [];
            currentOrder = [];
            clearResults();
            dataPreview.style.display = 'none';
            document.querySelector('input[name="inputMode"][value="file"]').checked = true;
            coordFile.disabled = false;
            coordText.disabled = true;
            orderText.value = '';
            msgTip.innerHTML = '';
            orderTip.innerHTML = '';
            resultTip.innerHTML = '';
        })();
