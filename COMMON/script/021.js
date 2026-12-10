/* 021 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["021"] = { zh: {"s1":"请粘贴ARP文件内容...","s2":"请粘贴HAP文件内容...","s3":"✅ 已读取：","s4":"ARP文件加载成功","s5":"✅ 已读取：","s6":"HAP文件加载成功","s7":"<span class=\"success\">✅ 两个文件均已加载，点击“导入数据”合并</span>","s8":"<span class=\"warn\">⏳ 请加载ARP和HAP文件</span>","s9":"共0个群体，已选0个","s10":"❌ 未解析到单倍型序列，请检查HAP文件格式","s11":"❌ 未解析到样本数据，请检查ARP文件格式","s12":"⚠️ 以下单倍型在HAP文件中未找到序列: ","s13":"✅ 合并完成！共 ","s14":" 个群体，","s15":" 个单倍型","s16":"合并完成","s17":"<span class=\"item\"><strong>群体数：</strong>","s18":"<span class=\"item\"><strong>总个体数：</strong>","s19":"<span class=\"item\"><strong>单倍型数：</strong>","s20":"<span class=\"item\"><strong>记录行数：</strong>","s21":"⚠️ 请至少选择一个群体","s22":"⚠️ 当前已是全部群体，无需重新合并","s23":"✅ 已合并选中的 ","s24":" 个群体","s25":"合并选中群体成功","s26":"⚠️ 当前已是全部群体，无需重置","s27":"确定要重置为全部群体吗？","s28":"✅ 已重置为全部 ","s29":" 个群体","s30":"重置成功","s31":"(空)","s32":"❌ 没有数据可下载","s33":"✅ 下载成功！","s34":"下载成功","s35":"❌ 没有内容可复制","s36":"✅ 已复制ARP内容","s37":"已复制","s38":"❌ 没有内容可复制","s39":"✅ 已复制 ","s40":" 个群体名","s41":"已复制","s42":"✅ 已复制到剪贴板","s43":"已复制","s44":"❌ 复制失败，请手动复制","s45":"共 ","s46":" 个群体，已选 "}, en: {"s1":"Paste ARP file content here...","s2":"Paste HAP file content here...","s3":"✅ Loaded: ","s4":"ARP file loaded successfully","s5":"✅ Loaded: ","s6":"HAP file loaded successfully","s7":"<span class=\"success\">✅ Both files loaded, click \"Import Data\" to merge</span>","s8":"<span class=\"warn\">⏳ Please load ARP and HAP files</span>","s9":"Total: 0 populations, selected: 0","s10":"❌ No haplotype sequences parsed. Please check HAP file format.","s11":"❌ No population data parsed. Please check ARP file format.","s12":"⚠️ Haplotypes not found in HAP file: ","s13":"✅ Merge complete! ","s14":" populations, ","s15":" haplotypes","s16":"Merge complete","s17":"<span class=\"item\"><strong>Populations:</strong> ","s18":"<span class=\"item\"><strong>Total individuals:</strong> ","s19":"<span class=\"item\"><strong>Haplotypes:</strong> ","s20":"<span class=\"item\"><strong>Records:</strong> ","s21":"⚠️ Please select at least one population","s22":"⚠️ All populations already selected, no need to re-merge","s23":"✅ Merged ","s24":" selected populations","s25":"Merge selected populations successful","s26":"⚠️ All populations already present, no need to reset","s27":"Reset to all populations?","s28":"✅ Reset to all ","s29":" populations","s30":"Reset successful","s31":"(empty)","s32":"❌ No data to download","s33":"✅ Download successful!","s34":"Download successful","s35":"❌ No content to copy","s36":"✅ ARP content copied to clipboard","s37":"Copied","s38":"❌ No content to copy","s39":"✅ Copied ","s40":" population names","s41":"Copied","s42":"✅ Copied to clipboard","s43":"Copied","s44":"❌ Copy failed, please copy manually","s45":"Total: ","s46":" populations, selected: "} };
window.__SITE_I18N_FMT = window.__SITE_I18N_FMT || {};
window.__SITE_I18N_FMT["021"] = {"f1":{"zh":"共 {{0}} 个群体，已选 {{1}} 个","en":"Total: {{0}} populations, selected: {{1}}"}};
/* 021.Arp_hap_merger.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "021");
document.addEventListener('DOMContentLoaded', function() {
            var arpFileInput = document.getElementById('arpFileInput');
            var arpTextInput = document.getElementById('arpTextInput');
            var arpFileWrap = document.getElementById('arpFileWrap');
            var arpTextWrap = document.getElementById('arpTextWrap');
            var arpMsg = document.getElementById('arpMsg');

            var hapFileInput = document.getElementById('hapFileInput');
            var hapTextInput = document.getElementById('hapTextInput');
            var hapFileWrap = document.getElementById('hapFileWrap');
            var hapTextWrap = document.getElementById('hapTextWrap');
            var hapMsg = document.getElementById('hapMsg');

            var mergeBtn = document.getElementById('mergeBtn');
            var mergeStatus = document.getElementById('mergeStatus');

            var resultPanel = document.getElementById('resultPanel');
            var resultEmpty = document.getElementById('resultEmpty');
            var resultBody = document.getElementById('resultBody');
            var resultSummary = document.getElementById('resultSummary');

            var previewPanel = document.getElementById('previewPanel');
            var previewEmpty = document.getElementById('previewEmpty');
            var previewArpContent = document.getElementById('previewArpContent');
            var orderTextArea = document.getElementById('orderTextArea');

            var downloadBtn = document.getElementById('downloadBtn');
            var downloadMsg = document.getElementById('downloadMsg');
            var copyArpBtn = document.getElementById('copyArpBtn');
            var copyOrderBtn = document.getElementById('copyOrderBtn');
            var copyOrderMsg = document.getElementById('copyOrderMsg');

            var selectAllSamples = document.getElementById('selectAllSamples');
            var invertSelectSamples = document.getElementById('invertSelectSamples');
            var mergeSelectedBtn = document.getElementById('mergeSelectedBtn');
            var resetSamplesBtn = document.getElementById('resetSamplesBtn');
            var sampleCheckList = document.getElementById('sampleCheckList');
            var sampleStat = document.getElementById('sampleStat');
            var filterMsg = document.getElementById('filterMsg');

            var arpContent = '';
            var hapContent = '';
            var hapMap = {};
            var mergedLines = [];
            var allSampleNames = [];
            var sampleData = {};
            var mergedArpContent = '';
            var currentSampleNames = [];

            var CUSTOM_HEADER = '#ARP file generated by BioDataTools (https://www.biodatatools.top)\n\n';

            function showMsg(el, msg, type) {
                el.innerHTML = '<span class="' + type + '">' + msg + '</span>';
                setTimeout(function() {
                    if (el.innerHTML === '<span class="' + type + '">' + msg + '</span>') el.innerHTML = '';
                }, 6000);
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

            window.switchArpInput = function() {
                var mode = document.querySelector('input[name="arpMode"]:checked').value;
                if (mode === 'file') {
                    arpFileWrap.style.display = 'block';
                    arpFileInput.disabled = false;
                    arpTextInput.disabled = true;
                    arpTextInput.readOnly = true;
                    arpTextInput.style.backgroundColor = '#f5f7fa';
                    arpTextInput.style.cursor = 'default';
                    arpTextInput.value = '';
                } else {
                    arpFileWrap.style.display = 'none';
                    arpFileInput.disabled = true;
                    arpFileInput.value = '';
                    arpTextInput.disabled = false;
                    arpTextInput.readOnly = false;
                    arpTextInput.style.backgroundColor = '';
                    arpTextInput.style.cursor = '';
                    if (!arpTextInput.value.trim()) {
                        arpTextInput.placeholder = __i18nT('s1');
                    }
                }
                arpContent = '';
                resetAll();
            };

            window.switchHapInput = function() {
                var mode = document.querySelector('input[name="hapMode"]:checked').value;
                if (mode === 'file') {
                    hapFileWrap.style.display = 'block';
                    hapFileInput.disabled = false;
                    hapTextInput.disabled = true;
                    hapTextInput.readOnly = true;
                    hapTextInput.style.backgroundColor = '#f5f7fa';
                    hapTextInput.style.cursor = 'default';
                    hapTextInput.value = '';
                } else {
                    hapFileWrap.style.display = 'none';
                    hapFileInput.disabled = true;
                    hapFileInput.value = '';
                    hapTextInput.disabled = false;
                    hapTextInput.readOnly = false;
                    hapTextInput.style.backgroundColor = '';
                    hapTextInput.style.cursor = '';
                    if (!hapTextInput.value.trim()) {
                        hapTextInput.placeholder = __i18nT('s2');
                    }
                }
                hapContent = '';
                resetAll();
            };

            arpFileInput.addEventListener('change', function(e) {
                var file = e.target.files[0];
                if (!file) return;
                var reader = new FileReader();
                reader.onload = function(ev) {
                    arpContent = ev.target.result;
                    arpTextInput.value = arpContent;
                    arpTextInput.placeholder = '';
                    showMsg(arpMsg, __i18nT('s3') + file.name, 'success');
                    toast(__i18nT('s4'));
                    checkMergeReady();
                };
                reader.readAsText(file);
                this.value = '';
            });

            arpTextInput.addEventListener('input', function() {
                arpContent = this.value;
                checkMergeReady();
            });

            hapFileInput.addEventListener('change', function(e) {
                var file = e.target.files[0];
                if (!file) return;
                var reader = new FileReader();
                reader.onload = function(ev) {
                    hapContent = ev.target.result;
                    hapTextInput.value = hapContent;
                    hapTextInput.placeholder = '';
                    showMsg(hapMsg, __i18nT('s5') + file.name, 'success');
                    toast(__i18nT('s6'));
                    checkMergeReady();
                };
                reader.readAsText(file);
                this.value = '';
            });

            hapTextInput.addEventListener('input', function() {
                hapContent = this.value;
                checkMergeReady();
            });

            function checkMergeReady() {
                var arpReady = arpContent.trim().length > 0;
                var hapReady = hapContent.trim().length > 0;
                mergeBtn.disabled = !(arpReady && hapReady);
                if (arpReady && hapReady) {
                    mergeStatus.innerHTML = __i18nT('s7');
                } else {
                    mergeStatus.innerHTML = __i18nT('s8');
                }
            }

            function resetAll() {
                hapMap = {};
                mergedLines = [];
                allSampleNames = [];
                sampleData = {};
                currentSampleNames = [];
                mergedArpContent = '';
                resultPanel.style.display = 'none';
                resultEmpty.style.display = 'block';
                previewPanel.style.display = 'none';
                previewEmpty.style.display = 'block';
                mergeBtn.disabled = true;
                mergeStatus.innerHTML = '';
                resultBody.innerHTML = '';
                resultSummary.innerHTML = '';
                previewArpContent.textContent = '';
                orderTextArea.value = '';
                downloadMsg.innerHTML = '';
                copyOrderMsg.innerHTML = '';
                filterMsg.innerHTML = '';
                sampleCheckList.innerHTML = '';
                sampleStat.textContent = __i18nT('s9');
                selectAllSamples.checked = false;
            }

            function parseHap(content) {
                var map = {};
                var lines = content.split(/\r?\n/);
                for (var i = 0; i < lines.length; i++) {
                    var line = lines[i].trim();
                    if (!line) continue;
                    var parts = line.split(/\s+/);
                    if (parts.length < 2) continue;
                    var id = parts[0];
                    var seq = parts.slice(1).join('');
                    if (id && seq) map[id] = seq;
                }
                return map;
            }

            function parseArp(content) {
                var lines = content.split(/\r?\n/);
                var samples = [];
                var sampleDataMap = {};
                var currentSample = null;
                var sampleLines = [];
                var currentSize = 0;

                for (var i = 0; i < lines.length; i++) {
                    var line = lines[i];
                    var trimmed = line.trim();

                    var nameMatch = trimmed.match(/SampleName\s*=\s*"([^"]+)"/);
                    if (nameMatch) {
                        if (currentSample && sampleLines.length > 0) {
                            sampleDataMap[currentSample] = {
                                size: currentSize,
                                lines: sampleLines.slice()
                            };
                        }
                        currentSample = nameMatch[1];
                        samples.push(currentSample);
                        sampleLines = [];
                        currentSize = 0;
                        continue;
                    }

                    var sizeMatch = trimmed.match(/SampleSize\s*=\s*(\d+)/);
                    if (sizeMatch && currentSample) {
                        currentSize = parseInt(sizeMatch[1]);
                        continue;
                    }

                    if (trimmed.indexOf('SampleData=') !== -1 || trimmed.indexOf('SampleData =') !== -1) continue;
                    if (currentSample && trimmed === '}') continue;
                    if (currentSample && trimmed === '{') continue;
                    if (currentSample && /^\S+\s+\d+$/.test(trimmed)) {
                        sampleLines.push(trimmed);
                    }
                }
                if (currentSample && sampleLines.length > 0) {
                    sampleDataMap[currentSample] = {
                        size: currentSize,
                        lines: sampleLines.slice()
                    };
                }

                var result = {};
                for (var s in sampleDataMap) {
                    var info = sampleDataMap[s];
                    var haps = {};
                    for (var j = 0; j < info.lines.length; j++) {
                        var parts2 = info.lines[j].split(/\s+/);
                        if (parts2.length >= 2) {
                            var hid = parts2[0];
                            var freq = parseInt(parts2[1]);
                            if (!isNaN(freq)) haps[hid] = freq;
                        }
                    }
                    result[s] = { size: info.size, haps: haps };
                }
                return { samples: samples, data: result };
            }

            function doMerge() {
                hapMap = parseHap(hapContent);
                if (Object.keys(hapMap).length === 0) {
                    showMsg(hapMsg, __i18nT('s10'), 'error');
                    return;
                }
                var parsed = parseArp(arpContent);
                if (parsed.samples.length === 0 || Object.keys(parsed.data).length === 0) {
                    showMsg(arpMsg, __i18nT('s11'), 'error');
                    return;
                }
                allSampleNames = parsed.samples;
                sampleData = parsed.data;
                currentSampleNames = allSampleNames.slice();

                var missingHaps = [];
                for (var s in sampleData) {
                    var haps = sampleData[s].haps;
                    for (var hid in haps) {
                        if (!hapMap[hid] && missingHaps.indexOf(hid) === -1) missingHaps.push(hid);
                    }
                }
                if (missingHaps.length > 0) {
                    showMsg(mergeStatus, __i18nT('s12') + missingHaps.join(', '), 'warn');
                }

                buildAndRender();
                showMsg(mergeStatus, __i18nT('s13') + currentSampleNames.length + __i18nT('s14') + Object.keys(hapMap).length +
                    __i18nT('s15'), 'success');
                toast(__i18nT('s16'));
            }

            function buildAndRender() {
                buildMergedArp();
                renderResult();
                renderSampleCheckList();
                renderPreviews();
                resultPanel.style.display = 'block';
                resultEmpty.style.display = 'none';
                previewPanel.style.display = 'block';
                previewEmpty.style.display = 'none';
            }

            function buildMergedArp() {
                var output = [];

                output.push('#ARP file generated by BioDataTools (https://www.biodatatools.top)');
                output.push('');
                output.push('');

                var lines = arpContent.split(/\r?\n/);
                var inProfile = false;
                var inData = false;
                var profileLines = [];
                var dataLines = [];

                for (var i = 0; i < lines.length; i++) {
                    var line = lines[i];
                    var trimmed = line.trim();

                    if (trimmed === '[Profile]') {
                        inProfile = true;
                        continue;
                    }
                    if (trimmed === '[Data]') {
                        inProfile = false;
                        inData = true;
                        continue;
                    }
                    if (inProfile) {
                        profileLines.push(line);
                    }
                    if (inData) {
                        dataLines.push(line);
                    }
                }

                var updatedProfile = [];
                for (var p = 0; p < profileLines.length; p++) {
                    var pl = profileLines[p];
                    if (pl.trim().indexOf('NbSamples') !== -1) {
                        updatedProfile.push('   NbSamples = ' + currentSampleNames.length);
                    } else {
                        updatedProfile.push(pl);
                    }
                }

                output.push('[Profile]');
                for (var p2 = 0; p2 < updatedProfile.length; p2++) {
                    if (updatedProfile[p2].trim()) output.push(updatedProfile[p2]);
                }
                output.push('');
                output.push('[Data]');
                output.push('');

                for (var si = 0; si < currentSampleNames.length; si++) {
                    var sName = currentSampleNames[si];
                    var sData = sampleData[sName];
                    if (!sData) continue;
                    output.push('[[Samples]]');
                    output.push('   SampleName = "' + sName + '"');
                    output.push('   SampleSize = ' + sData.size);
                    output.push('   SampleData= {');
                    var hapIds = Object.keys(sData.haps);
                    //hapIds.sort();
                    for (var hi = 0; hi < hapIds.length; hi++) {
                        var hid = hapIds[hi];
                        var freq = sData.haps[hid];
                        var seq = hapMap[hid] || '';
                        output.push(hid + '\t' + freq + '\t' + seq);
                    }
                    output.push('}');
                    output.push('');
                }

                mergedLines = output;
                mergedArpContent = output.join('\n');
            }

            function renderResult() {
                resultBody.innerHTML = '';
                var totalRows = 0;
                var totalSize = 0;

                for (var si = 0; si < currentSampleNames.length; si++) {
                    var sName = currentSampleNames[si];
                    var sData = sampleData[sName];
                    if (!sData) continue;
                    totalSize += sData.size;
                    var hapIds = Object.keys(sData.haps);
                    //hapIds.sort();
                    for (var hi = 0; hi < hapIds.length; hi++) {
                        var hid = hapIds[hi];
                        var freq = sData.haps[hid];
                        var seq = hapMap[hid] || '';
                        var seqPreview = seq.length > 50 ? seq.substring(0, 50) + '...' : seq;
                        var tr = document.createElement('tr');
                        if (hi === 0) {
                            tr.innerHTML =
                                '<td rowspan="' + hapIds.length + '">' + escapeHtml(sName) + '</td>' +
                                '<td rowspan="' + hapIds.length + '">' + sData.size + '</td>' +
                                '<td>' + escapeHtml(hid) + '</td>' +
                                '<td>' + freq + '</td>' +
                                '<td><span class="seq-preview" title="' + escapeHtml(seq) + '">' + escapeHtml(
                                    seqPreview) + '</span></td>';
                        } else {
                            tr.innerHTML =
                                '<td>' + escapeHtml(hid) + '</td>' +
                                '<td>' + freq + '</td>' +
                                '<td><span class="seq-preview" title="' + escapeHtml(seq) + '">' + escapeHtml(
                                    seqPreview) + '</span></td>';
                        }
                        resultBody.appendChild(tr);
                        totalRows++;
                    }
                }

                var summaryHtml =
                    __i18nT('s17') + currentSampleNames.length + '</span>' +
                    __i18nT('s18') + totalSize + '</span>' +
                    __i18nT('s19') + Object.keys(hapMap).length + '</span>' +
                    __i18nT('s20') + totalRows + '</span>';
                resultSummary.innerHTML = summaryHtml;
            }

            function renderSampleCheckList() {
                sampleCheckList.innerHTML = '';
                for (var i = 0; i < currentSampleNames.length; i++) {
                    var name = currentSampleNames[i];
                    var data = sampleData[name];
                    var div = document.createElement('label');
                    div.innerHTML =
                        '<input type="checkbox" class="sample-checkbox" value="' + escapeHtml(name) + '" checked> ' +
                        escapeHtml(name) +
                        ' <span class="size-badge">(n=' + (data ? data.size : 0) + ')</span>';
                    sampleCheckList.appendChild(div);
                }
                selectAllSamples.checked = currentSampleNames.length > 0;
                updateSampleStat();

                var checkboxes = sampleCheckList.querySelectorAll('.sample-checkbox');
                for (var c = 0; c < checkboxes.length; c++) {
                    checkboxes[c].addEventListener('change', function() {
                        updateSampleStat();
                        updateSelectAllState();
                    });
                }
            }

            function updateSampleStat() {
                var checkboxes = sampleCheckList.querySelectorAll('.sample-checkbox');
                var checked = sampleCheckList.querySelectorAll('.sample-checkbox:checked');
                sampleStat.textContent = window.SITE_I18N.f('021','f1',[checkboxes.length, checked.length]);
            }

            function updateSelectAllState() {
                var checkboxes = sampleCheckList.querySelectorAll('.sample-checkbox');
                var checked = sampleCheckList.querySelectorAll('.sample-checkbox:checked');
                selectAllSamples.checked = checked.length === checkboxes.length && checkboxes.length > 0;
            }

            selectAllSamples.addEventListener('change', function() {
                var checkboxes = sampleCheckList.querySelectorAll('.sample-checkbox');
                for (var i = 0; i < checkboxes.length; i++) {
                    checkboxes[i].checked = this.checked;
                }
                updateSampleStat();
            });

            invertSelectSamples.addEventListener('change', function() {
                var checkboxes = sampleCheckList.querySelectorAll('.sample-checkbox');
                for (var i = 0; i < checkboxes.length; i++) {
                    checkboxes[i].checked = !checkboxes[i].checked;
                }
                updateSampleStat();
                updateSelectAllState();
                this.checked = false;
            });

            mergeSelectedBtn.addEventListener('click', function() {
                var checkboxes = sampleCheckList.querySelectorAll('.sample-checkbox');
                var selected = [];
                for (var i = 0; i < checkboxes.length; i++) {
                    if (checkboxes[i].checked) {
                        selected.push(checkboxes[i].value);
                    }
                }
                if (selected.length === 0) {
                    showMsg(filterMsg, __i18nT('s21'), 'warn');
                    return;
                }
                if (selected.length === currentSampleNames.length) {
                    showMsg(filterMsg, __i18nT('s22'), 'warn');
                    return;
                }

                currentSampleNames = selected;
                buildAndRender();
                showMsg(filterMsg, __i18nT('s23') + currentSampleNames.length + __i18nT('s24'), 'success');
                toast(__i18nT('s25'));
            });

            resetSamplesBtn.addEventListener('click', function() {
                if (allSampleNames.length === currentSampleNames.length) {
                    showMsg(filterMsg, __i18nT('s26'), 'warn');
                    return;
                }
                if (!confirm(__i18nT('s27'))) return;
                currentSampleNames = allSampleNames.slice();
                buildAndRender();
                showMsg(filterMsg, __i18nT('s28') + currentSampleNames.length + __i18nT('s29'), 'success');
                toast(__i18nT('s30'));
            });

            function renderPreviews() {
                previewArpContent.textContent = mergedArpContent || __i18nT('s31');
                orderTextArea.value = currentSampleNames.join('\n');
            }

            function doDownload() {
                if (!mergedArpContent) {
                    showMsg(downloadMsg, __i18nT('s32'), 'error');
                    return;
                }
                var blob = new Blob([mergedArpContent], { type: 'text/plain;charset=utf-8' });
                var url = URL.createObjectURL(blob);
                var a = document.createElement('a');
                a.href = url;
                a.download = 'merged.arp';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(downloadMsg, __i18nT('s33'), 'success');
                toast(__i18nT('s34'));
            }

            function copyArp() {
                if (!mergedArpContent) {
                    showMsg(downloadMsg, __i18nT('s35'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(mergedArpContent).then(function() {
                        showMsg(downloadMsg, __i18nT('s36'), 'success');
                        toast(__i18nT('s37'));
                    }).catch(function() {
                        fallbackCopy(mergedArpContent, downloadMsg);
                    });
                } else {
                    fallbackCopy(mergedArpContent, downloadMsg);
                }
            }

            function copyOrder() {
                var text = currentSampleNames.join('\n');
                if (!text) {
                    showMsg(copyOrderMsg, __i18nT('s38'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).then(function() {
                        showMsg(copyOrderMsg, __i18nT('s39') + currentSampleNames.length + __i18nT('s40'), 'success');
                        toast(__i18nT('s41'));
                    }).catch(function() {
                        fallbackCopy(text, copyOrderMsg);
                    });
                } else {
                    fallbackCopy(text, copyOrderMsg);
                }
            }

            function fallbackCopy(text, msgEl) {
                var ta = document.createElement('textarea');
                ta.value = text;
                document.body.appendChild(ta);
                ta.select();
                try {
                    document.execCommand('copy');
                    if (msgEl) showMsg(msgEl, __i18nT('s42'), 'success');
                    toast(__i18nT('s43'));
                } catch (e) {
                    if (msgEl) showMsg(msgEl, __i18nT('s44'), 'error');
                }
                document.body.removeChild(ta);
            }

            mergeBtn.addEventListener('click', doMerge);
            downloadBtn.addEventListener('click', doDownload);
            copyArpBtn.addEventListener('click', copyArp);
            copyOrderBtn.addEventListener('click', copyOrder);

            arpTextInput.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    if (!mergeBtn.disabled) mergeBtn.click();
                }
            });
            hapTextInput.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    if (!mergeBtn.disabled) mergeBtn.click();
                }
            });

            switchArpInput();
            switchHapInput();
            resetAll();
            checkMergeReady();
        });
