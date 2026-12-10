/* 010 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["010"] = { zh: {"s1":"共 ","s2":" 个 FASTA 文件","s3":"⚠️ 未检测到FASTA格式（缺少>开头行）","s4":"<span class=\"success\">✅ 已导入 ","s5":" 条序列，可在第二步开始转换</span>","s6":"<span class=\"error\">❌ 未解析到有效FASTA序列</span>","s7":"<span class=\"success\">✅ 已选择 ","s8":" 个文件，可在第二步开始转换</span>","s9":"<span class=\"error\">❌ 请先选择要转换的文件</span>","s10":"<span class=\"success\">✅ 示例已载入 3 条序列，可在第二步直接开始转换</span>","s11":"❌ 文件夹中未找到有效的FASTA文件（支持：","s12":"❌ 未找到有效的FASTA文件（支持：","s13":"）","s14":"✅ 读取成功，共 ","s15":" 个FASTA文件","s16":"✅ 已添加 ","s17":" 个文件","s18":"读取失败: ","s19":"❌ 请粘贴至少包含2条序列的FASTA内容","s20":"❌ 请先导入FASTA文件","s21":"转换中…","s22":"⏳ 正在处理，请稍候…","s23":"❌ 所有文件/内容序列数均不足2条，无法生成AXT","s24":"开始转换","s25":"✅ 转换完成，共 ","s26":" 个文件/内容，","s27":" 条记录","s28":"✅ 转换完成","s29":"❌ 转换出错：","s30":"开始转换","s31":" 条)</span>\n                            <button class=\"btn btn-sm\" data-index=\"","s32":"\">下载</button>\n                        </div>\n                    ","s33":"✅ 已下载 ","s34":"✅ 已下载merge.axt","s35":"✅ 已下载merge.axt"}, en: {"s1":"Total ","s2":" FASTA files","s3":"⚠️ No FASTA format detected (missing lines starting with >)","s4":"<span class=\"success\">✅ ","s5":" sequence(s) imported. Start conversion in Step 2</span>","s6":"<span class=\"error\">❌ No valid FASTA sequences parsed</span>","s7":"<span class=\"success\">✅ ","s8":" file(s) selected. Start conversion in Step 2</span>","s9":"<span class=\"error\">❌ Please select the file(s) to convert first</span>","s10":"<span class=\"success\">✅ Example loaded (3 sequences). Start conversion in Step 2</span>","s11":"❌ No valid FASTA files found in folder (supported: ","s12":"❌ No valid FASTA files found (supported: ","s13":")","s14":"✅ Loaded ","s15":" FASTA files from folder","s16":"✅ Added ","s17":" file(s)","s18":"Failed to read: ","s19":"❌ Please paste FASTA content containing at least 2 sequences","s20":"❌ Please import FASTA files first","s21":"Converting…","s22":"⏳ Processing, please wait…","s23":"❌ All files/content have fewer than 2 sequences, cannot generate AXT","s24":"Start Conversion","s25":"✅ Conversion complete: ","s26":" file(s)/content processed, ","s27":" records","s28":"✅ Conversion complete","s29":"❌ Conversion error: ","s30":"Start Conversion","s31":" records)</span>\n                            <button class=\"btn btn-sm\" data-index=\"","s32":"\">Download</button>\n                        </div>\n                    ","s33":"✅ Downloaded ","s34":"✅ Downloaded merge.axt","s35":"✅ Downloaded merge.axt"} };
/* 010.Fasta_to_AXT.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "010");
(function() {
            'use strict';

            const fileInput = document.getElementById('fileInput');
            const textInput = document.getElementById('textInput');
            const msgTip = document.getElementById('msgTip');
            const paramTip = document.getElementById('paramTip');
            const toolbarTip = document.getElementById('toolbarTip');
            const fileListWrap = document.getElementById('fileListWrap');
            const fileList = document.getElementById('fileList');
            const fileCount = document.getElementById('fileCount');
            const clearFilesBtn = document.getElementById('clearFilesBtn');
            const convertBtn = document.getElementById('convertBtn');
            const includeName = document.getElementById('includeName');
            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const totalRecords = document.getElementById('totalRecords');
            const downloadMergeBtn = document.getElementById('downloadMergeBtn');
            const singleDownloadList = document.getElementById('singleDownloadList');

            let fastaFiles = [];
            let parsedData = [];
            let mergeContent = '';
            let textModeContent = '';

            var VALID_EXTS = ['.fasta', '.fa', '.fna', '.ffn', '.faa', '.frn', '.mpfa', '.txt', '.fas'];

            let activeSource = 'files';

            function getMode() {
                var el = document.querySelector('input[name="importMode"]:checked');
                return el ? el.value : 'files';
            }

            window.switchMode = function() {
                var mode = getMode();


                if (mode === 'folder') {
                    fileInput.multiple = true;
                    fileInput.setAttribute('webkitdirectory', '');
                } else {
                    fileInput.multiple = true;
                    fileInput.removeAttribute('webkitdirectory');
                }

                if (mode === 'text') {
                    fileInput.disabled = true;
                    fileInput.value = '';
                    textInput.disabled = false;
                    textInput.focus();
                } else {
                    fileInput.disabled = false;
                    textInput.disabled = true;
                    textInput.value = '';
                }

                activeSource = mode;
                fastaFiles = [];
                fileListWrap.style.display = 'none';
                parsedData = [];
                mergeContent = '';
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                convertBtn.disabled = true;
                msgTip.innerHTML = '';
                paramTip.innerHTML = '';
                toolbarTip.innerHTML = '';
            };

            function isFastaFile(filename) {
                var lower = filename.toLowerCase();
                for (var i = 0; i < VALID_EXTS.length; i++) {
                    if (lower.endsWith(VALID_EXTS[i])) return true;
                }
                return false;
            }

            function processFiles(files) {
                var list = [];
                for (var i = 0; i < files.length; i++) {
                    if (isFastaFile(files[i].name)) {
                        list.push(files[i]);
                    }
                }
                return list;
            }

            function updateFileList() {
                if (fastaFiles.length === 0) {
                    fileListWrap.style.display = 'none';
                    convertBtn.disabled = true;
                    return;
                }
                fileListWrap.style.display = 'block';
                var html = '';
                fastaFiles.forEach(function(file) {
                    var size = (file.size / 1024).toFixed(1);
                    html += `
                        <div class="file-item">
                            <span class="name">${escapeHtml(file.name)}</span>
                            <span class="size">${size} KB</span>
                        </div>
                    `;
                });
                fileList.innerHTML = html;
                fileCount.textContent = __i18nT('s1') + fastaFiles.length + __i18nT('s2');
                convertBtn.disabled = false;
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                parsedData = [];
                mergeContent = '';
                toolbarTip.innerHTML = '';
                paramTip.innerHTML = '';
            }

            function checkTextInput() {
                var text = textInput.value.trim();
                if (!text) {
                    convertBtn.disabled = true;
                    return;
                }
                if (!text.includes('>')) {
                    showMsg(msgTip, __i18nT('s3'), 'warn');
                    convertBtn.disabled = true;
                    return;
                }
                convertBtn.disabled = false;
                msgTip.innerHTML = '';
            }

            const EXAMPLE_FASTA = `>gene1 COX1
ATGGCGTGTCCAACAGAATGCACTGTGGTTCGTCAATCAGGGGGCTATGCCATGAACGCGTTTTAT
AAGTTCCTTCAACCCACGAATCTATTCCTTCTGCGCCGCAGAAAAACGCCGCACGGTCCGCAGGAA
TGTATTTCGCGAGTCGGTTTGGTAATCACCATTTCCGACTCTAGGTGGATGGACAGCCGGAAGTAA
>gene2 COX2
ATGTGTATAAATACATGGGGTACTTGCACGAGGTTCCTTTTGGCCGGCCAAATAAGCGTA
CTCGAAGCGTATCCGCGTATTGTGCAATCAAAGATGGACCTGCCACTAGGAAACTGTTAA
>gene3 COX3
ATGCCGTACTTCGCAGACATGGTAGCGCTTAATACGCGAGAACTTTTCCAGAAAGTTCAC
TTATTTAGCTATATTGGGGCGCCGGGCCACTATATGCGCACTCAACTTAAGCTCACATAA`;

            document.getElementById('importBtn').addEventListener('click', function(){
                if (activeSource === 'text') {
                    const seqs = parseFasta(textInput.value);
                    msgTip.innerHTML = seqs.length
                        ? `${__i18nT('s4')}${seqs.length}${__i18nT('s5')}`
                        : __i18nT('s6');
                } else {
                    const n = fastaFiles.length;
                    msgTip.innerHTML = n
                        ? `${__i18nT('s7')}${n}${__i18nT('s8')}`
                        : __i18nT('s9');
                }
            });

            document.getElementById('exampleBtn').addEventListener('click', function(){
                document.querySelector('input[name="importMode"][value="text"]').checked = true;
                switchMode();
                textInput.value = EXAMPLE_FASTA;
                textInput.dispatchEvent(new Event('input'));
                msgTip.innerHTML = __i18nT('s10');
            });

            textInput.addEventListener('input', function() {
                activeSource = 'text';
                fastaFiles = [];
                fileListWrap.style.display = 'none';
                checkTextInput();
                parsedData = [];
                mergeContent = '';
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                toolbarTip.innerHTML = '';
                paramTip.innerHTML = '';
            });

            function escapeHtml(s) {
                if (!s) return '';
                return s.replace(/[&<>"]/g, function(m) {
                    if (m === '&') return '&amp;';
                    if (m === '<') return '&lt;';
                    if (m === '>') return '&gt;';
                    if (m === '"') return '&quot;';
                    return m;
                });
            }

            function showMsg(el, msg, type) {
                el.innerHTML = `<span class="${type}">${msg}</span>`;
                if (el === msgTip || el === paramTip) setTimeout(() => el.innerHTML = '', 5000);
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            fileInput.addEventListener('change', function(e) {
                var files = e.target.files;
                if (files.length === 0) return;

                var mode = (getMode() === 'folder') ? 'folder' : 'files';

                var valid = processFiles(files);
                if (valid.length === 0) {
                    var emptyMsg = (mode === 'folder')
                        ? __i18nT('s11')
                        : __i18nT('s12');
                    showMsg(msgTip, emptyMsg + VALID_EXTS.join(', ') + __i18nT('s13'), 'error');
                    return;
                }

                var okMsg = (mode === 'folder')
                    ? __i18nT('s14') + valid.length + __i18nT('s15')
                    : __i18nT('s16') + valid.length + __i18nT('s17');

                activeSource = mode;
                fastaFiles = valid;
                showMsg(msgTip, okMsg, 'success');
                toast(okMsg);
                updateFileList();
                fileInput.value = '';
            });

            clearFilesBtn.addEventListener('click', function() {
                fastaFiles = [];
                parsedData = [];
                mergeContent = '';
                fileListWrap.style.display = 'none';
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                convertBtn.disabled = true;
                msgTip.innerHTML = '';
                paramTip.innerHTML = '';
                toolbarTip.innerHTML = '';
                fileInput.value = '';
            });

            function parseFasta(text) {
                var lines = text.split(/\r?\n/);
                var seqs = [];
                var name = '';
                var seq = '';
                for (var i = 0; i < lines.length; i++) {
                    var trimmed = lines[i].trim();
                    if (!trimmed) continue;
                    if (trimmed.startsWith('>')) {
                        if (name && seq) { seqs.push({ id: name, seq: seq }); }
                        name = trimmed.slice(1).trim();
                        seq = '';
                    } else {
                        seq += trimmed;
                    }
                }
                if (name && seq) { seqs.push({ id: name, seq: seq }); }
                return seqs;
            }

            function convertToAxt(sequences, baseName, includeNameFlag) {
                var content = '';
                var recordCount = 0;
                for (var i = 0; i < sequences.length; i++) {
                    for (var j = i + 1; j < sequences.length; j++) {
                        var header = sequences[i].id + '&' + sequences[j].id;
                        if (includeNameFlag) {
                            header += '|' + baseName;
                        }
                        content += header + '\n';
                        content += sequences[i].seq + '\n';
                        content += sequences[j].seq + '\n';
                        content += '\n';
                        recordCount++;
                    }
                }
                return { content: content, recordCount: recordCount };
            }

            function readFileAsync(file) {
                return new Promise(function(resolve, reject) {
                    var reader = new FileReader();
                    reader.onload = function(e) { resolve(e.target.result); };
                    reader.onerror = function() { reject(new Error(__i18nT('s18') + file.name)); };
                    reader.readAsText(file);
                });
            }

            function getTextModeData() {
                var text = textInput.value.trim();
                if (!text) return null;
                var seqs = parseFasta(text);
                if (seqs.length < 2) return null;
                return seqs;
            }

            async function doConvert() {
                var sourceFiles = [];
                var isTextMode = (activeSource === 'text');

                if (isTextMode) {
                    var seqs = getTextModeData();
                    if (!seqs) {
                        showMsg(paramTip, __i18nT('s19'), 'error');
                        return;
                    }
                    sourceFiles = [{
                        name: 'paste_input.fasta',
                        seqs: seqs,
                        isText: true
                    }];
                } else {
                    if (fastaFiles.length === 0) {
                        showMsg(paramTip, __i18nT('s20'), 'error');
                        return;
                    }
                    sourceFiles = fastaFiles.map(function(f) {
                        return { file: f, isText: false };
                    });
                }

                convertBtn.disabled = true;
                convertBtn.textContent = __i18nT('s21');
                showMsg(paramTip, __i18nT('s22'), 'warn');

                parsedData = [];
                var totalRecordsCount = 0;
                var includeNameFlag = includeName.checked;

                try {
                    for (var idx = 0; idx < sourceFiles.length; idx++) {
                        var item = sourceFiles[idx];
                        var seqs;
                        var baseName;

                        if (item.isText) {
                            seqs = item.seqs;
                            baseName = 'paste_input';
                        } else {
                            var text = await readFileAsync(item.file);
                            seqs = parseFasta(text);
                            if (seqs.length < 2) continue;
                            baseName = item.file.name.replace(/\.[^.]+$/, '');
                        }

                        var result = convertToAxt(seqs, baseName, includeNameFlag);
                        parsedData.push({
                            baseName: baseName,
                            axtContent: result.content,
                            recordCount: result.recordCount
                        });
                        totalRecordsCount += result.recordCount;
                    }

                    if (parsedData.length === 0) {
                        showMsg(paramTip, __i18nT('s23'), 'error');
                        convertBtn.disabled = false;
                        convertBtn.textContent = __i18nT('s24');
                        return;
                    }

                    mergeContent = '';
                    parsedData.forEach(function(item) {
                        mergeContent += item.axtContent;
                    });

                    renderResults(totalRecordsCount);
                    var sourceCount = sourceFiles.length;
                    showMsg(paramTip, __i18nT('s25') + parsedData.length + __i18nT('s26') + totalRecordsCount + __i18nT('s27'), 'success');
                    toast(__i18nT('s28'));

                } catch (err) {
                    showMsg(paramTip, __i18nT('s29') + err.message, 'error');
                    console.error(err);
                }

                convertBtn.disabled = false;
                convertBtn.textContent = __i18nT('s30');
            }

            function renderResults(totalRecordsCount) {
                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';
                totalRecords.textContent = totalRecordsCount;

                var html = '';
                parsedData.forEach(function(item, idx) {
                    var filename = item.baseName + '.axt';
                    html += `
                        <div class="download-item">
                            <span>${escapeHtml(filename)} (${item.recordCount}${__i18nT('s31')}${idx}${__i18nT('s32')}`;
                });
                singleDownloadList.innerHTML = html;

                document.querySelectorAll('#singleDownloadList .btn-sm').forEach(function(btn) {
                    btn.addEventListener('click', function() {
                        var idx = parseInt(this.dataset.index);
                        var item = parsedData[idx];
                        downloadFile(item.axtContent, item.baseName + '.axt');
                        showMsg(toolbarTip, __i18nT('s33') + item.baseName + '.axt', 'success');
                    });
                });
            }

            function downloadFile(content, filename) {
                var blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
                var url = URL.createObjectURL(blob);
                var a = document.createElement('a');
                a.href = url;
                a.download = filename;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            }

            downloadMergeBtn.addEventListener('click', function() {
                if (!mergeContent) return;
                downloadFile(mergeContent, 'merge.axt');
                showMsg(toolbarTip, __i18nT('s34'), 'success');
                toast(__i18nT('s35'));
            });

            includeName.addEventListener('change', function() {
                if (parsedData.length > 0) {
                    doConvert();
                }
            });

            convertBtn.addEventListener('click', doConvert);

            textInput.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    if (!convertBtn.disabled) {
                        doConvert();
                    }
                }
            });

            resultArea.style.display = 'none';
            emptyResult.style.display = 'block';
            convertBtn.disabled = true;
        })();
