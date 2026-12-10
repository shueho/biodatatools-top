/* 029 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["029"] = { zh: {"s1":"共提取 ","s2":" 条tRNA记录","s3":"序列ID","s4":"预测结果","s5":"原始序列","s6":"原始结构","s7":"标准结构","s8":"❌ 无数据可复制","s9":"✅ 已复制结果到剪贴板","s10":"✅ 已复制","s11":"✅ 已复制结果到剪贴板","s12":"✅ 已复制","s13":"❌ 复制失败，请手动复制","s14":"❌ 无数据可下载","s15":"✅ 表格已导出","s16":"✅ 表格已导出","s17":"❌ 请先选择ARWEN输出文件","s18":"❌ 请粘贴ARWEN输出文本","s19":"✅ 成功解析 ","s20":" 条tRNA记录","s21":"✅ 解析完成，共 ","s22":" 条","s23":"⚠️ 未提取到有效记录，请检查文本是否包含 \"Primary sequence for\" 行","s24":"✅ 已读取：","s25":"✅ 文件 ","s26":" 加载成功"}, en: {"s1":"Extracted ","s2":" tRNA records","s3":"Sequence ID","s4":"Prediction","s5":"Raw Sequence","s6":"Raw Structure","s7":"Standard Structure","s8":"❌ No data to copy","s9":"✅ Results copied to clipboard","s10":"✅ Copied","s11":"✅ Results copied to clipboard","s12":"✅ Copied","s13":"❌ Copy failed, please manually copy","s14":"❌ No data to download","s15":"✅ Table exported","s16":"✅ Table exported","s17":"❌ Please select an ARWEN output file first","s18":"❌ Please paste the ARWEN output text","s19":"✅ Successfully parsed ","s20":" tRNA records","s21":"✅ Parsing complete, ","s22":" records found","s23":"⚠️ No valid records extracted. Please check if the text contains \"Primary sequence for\" lines.","s24":"✅ Loaded: ","s25":"✅ File ","s26":" loaded successfully"} };
/* 029.ARWEN_trna_extract.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "029");
(function() {
            'use strict';

            const fileInput = document.getElementById('arwenFile');
            const textInput = document.getElementById('arwenText');
            const msgTip = document.getElementById('msgTip');
            const parseBtn = document.getElementById('parseBtn');
            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultBody = document.getElementById('resultBody');
            const rowCount = document.getElementById('rowCount');
            const copyTableBtn = document.getElementById('copyTableBtn');
            const downloadCsvBtn = document.getElementById('downloadCsvBtn');
            const toolbarTip = document.getElementById('toolbarTip');

            let parsedData = [];

            function showMsg(el, msg, type) {
                el.innerHTML = `<span class="${type}">${msg}</span>`;
                if (el === msgTip || el === toolbarTip) {
                    setTimeout(() => { if (el.innerHTML === `<span class="${type}">${msg}</span>`) el.innerHTML = ''; }, 5000);
                }
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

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

            function parseArwenOutput(text) {
                const lines = text.split(/\r?\n/);
                const rawItems = [];
                let i = 0;
                const n = lines.length;

                while (i < n) {
                    const line = lines[i].trim();
                    if (line.startsWith('Primary sequence for')) {
                        let displayName = line.replace('Primary sequence for', '');
                        displayName = displayName.replace(/^\s+/, '');

                        let blockTitle = '';
                        for (let j = i - 1; j >= 0; j--) {
                            let raw = lines[j].trim();
                            if (raw === '') continue;
                            if (/^trn[A-Za-z0-9]+$/.test(raw)) {
                                blockTitle = lines[j].replace(/^\s+/, ''); 
                                break;
                            }
                        }
                        if (!blockTitle) {
                            blockTitle = displayName;
                        }

                        let seqLine = '';
                        let k = i + 1;
                        while (k < n && lines[k].trim() === '') k++;
                        if (k < n) seqLine = lines[k].trim();

                        let structLine = '';
                        let m = k + 1;
                        while (m < n && lines[m].trim() === '') m++;
                        if (m < n) structLine = lines[m].trim();

                        if (seqLine && structLine) {
                            seqLine = seqLine.toUpperCase().replace(/T/g, 'U');

                            const maxLen = Math.max(seqLine.length, structLine.length);
                            seqLine = seqLine.padEnd(maxLen, '.');
                            structLine = structLine.padEnd(maxLen, '.');

                            rawItems.push({
                                blockTitle: blockTitle,
                                displayName: displayName,
                                rawSeq: seqLine,
                                rawStruct: structLine
                            });
                        }
                        i = m + 1;
                    } else {
                        i++;
                    }
                }

                const countMap = {};
                const results = [];
                for (const item of rawItems) {
                    const base = item.blockTitle;
                    if (!countMap[base]) countMap[base] = 0;
                    countMap[base]++;
                    const suffix = countMap[base] > 1 ? `_${countMap[base]}` : '';
                    const uniqueName = base + suffix;
                    const cleanStruct = item.rawStruct.replace(/[^()]/g, '.');
                    results.push({
                        name: uniqueName,
                        displayName: item.displayName,
                        rawSeq: item.rawSeq,
                        rawStruct: item.rawStruct,
                        cleanStruct: cleanStruct
                    });
                }
                return results;
            }

            function renderResults(data) {
                if (!data || data.length === 0) {
                    resultArea.style.display = 'none';
                    emptyResult.style.display = 'block';
                    return;
                }
                emptyResult.style.display = 'none';
                resultArea.style.display = 'block';

                let tbody = '';
                data.forEach((item, idx) => {
                    tbody += `<tr>
                        <td>${idx + 1}</td>
                        <td class="tRNA-id">${escapeHtml(item.name)}</td>
                        <td>${escapeHtml(item.displayName)}</td>
                        <td><span class="seq-area-small">${escapeHtml(item.rawSeq)}</span></td>
                        <td><span class="seq-area-small">${escapeHtml(item.rawStruct)}</span></td>
                        <td><span class="seq-area-small struct-cleaned">${escapeHtml(item.cleanStruct)}</span></td>
                    </tr>`;
                });
                resultBody.innerHTML = tbody;
                rowCount.textContent = `${__i18nT('s1')}${data.length}${__i18nT('s2')}`;
                copyTableBtn.disabled = false;
                downloadCsvBtn.disabled = false;
            }

            function getTsvRows(data) {
                const header = [__i18nT('s3'), __i18nT('s4'), __i18nT('s5'), __i18nT('s6'), __i18nT('s7')];
                const rows = [header];
                data.forEach(item => {
                    rows.push([item.name, item.displayName, item.rawSeq, item.rawStruct, item.cleanStruct]);
                });
                return rows;
            }

            function getCsvContent(rows) {
                return rows.map(row => row.map(cell => {
                    if (typeof cell === 'string' && (cell.includes(',') || cell.includes('"'))) {
                        return '"' + cell.replace(/"/g, '""') + '"';
                    }
                    return cell;
                }).join(',')).join('\n');
            }

            function copyTable() {
                if (parsedData.length === 0) {
                    showMsg(toolbarTip, __i18nT('s8'), 'error');
                    return;
                }
                const rows = getTsvRows(parsedData);
                const tsv = rows.map(row => row.join('\t')).join('\n');
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(tsv).then(() => {
                        showMsg(toolbarTip, __i18nT('s9'), 'success');
                        toast(__i18nT('s10'));
                    }).catch(() => fallbackCopy(tsv));
                } else {
                    fallbackCopy(tsv);
                }
            }

            function fallbackCopy(text) {
                const ta = document.createElement('textarea');
                ta.value = text;
                document.body.appendChild(ta);
                ta.select();
                try {
                    document.execCommand('copy');
                    showMsg(toolbarTip, __i18nT('s11'), 'success');
                    toast(__i18nT('s12'));
                } catch (e) {
                    showMsg(toolbarTip, __i18nT('s13'), 'error');
                }
                document.body.removeChild(ta);
            }

            function downloadCsv() {
                if (parsedData.length === 0) {
                    showMsg(toolbarTip, __i18nT('s14'), 'error');
                    return;
                }
                const rows = getTsvRows(parsedData);
                const csv = '\uFEFF' + getCsvContent(rows);
                const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'arwen_trna_extract.csv';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(toolbarTip, __i18nT('s15'), 'success');
                toast(__i18nT('s16'));
            }

            function doParse() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                let content = '';
                if (mode === 'file') {
                    const file = fileInput.files[0];
                    if (!file) {
                        showMsg(msgTip, __i18nT('s17'), 'error');
                        return;
                    }
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        content = e.target.result;
                        processContent(content);
                    };
                    reader.readAsText(file);
                } else {
                    content = textInput.value.trim();
                    if (!content) {
                        showMsg(msgTip, __i18nT('s18'), 'error');
                        return;
                    }
                    processContent(content);
                }
            }

            function processContent(content) {
                parsedData = parseArwenOutput(content);
                renderResults(parsedData);
                if (parsedData.length > 0) {
                    showMsg(msgTip, `${__i18nT('s19')}${parsedData.length}${__i18nT('s20')}`, 'success');
                    toast(`${__i18nT('s21')}${parsedData.length}${__i18nT('s22')}`);
                } else {
                    showMsg(msgTip, __i18nT('s23'), 'warn');
                }
            }

            window.switchInput = function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    fileInput.disabled = false;
                    textInput.disabled = true;
                    textInput.value = '';
                } else {
                    fileInput.disabled = true;
                    fileInput.value = '';
                    textInput.disabled = false;
                }
                parsedData = [];
                renderResults([]);
                copyTableBtn.disabled = true;
                downloadCsvBtn.disabled = true;
                msgTip.innerHTML = '';
                toolbarTip.innerHTML = '';
            };

            fileInput.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    textInput.value = ev.target.result;
                    showMsg(msgTip, `${__i18nT('s24')}${file.name}`, 'success');
                    toast(`${__i18nT('s25')}${file.name}${__i18nT('s26')}`);
                };
                reader.readAsText(file);
            });

            parseBtn.addEventListener('click', doParse);
            copyTableBtn.addEventListener('click', copyTable);
            downloadCsvBtn.addEventListener('click', downloadCsv);

            textInput.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    doParse();
                }
            });

            switchInput();
            renderResults([]);
        })();
