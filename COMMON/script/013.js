/* 013 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["013"] = { zh: {"s1":"共 ","s2":" 个FASTA文件","s3":"❌ 未找到有效的FASTA文件（支持：","s4":"）","s5":"✅ 已添加 ","s6":" 个文件","s7":"✅ 已添加 ","s8":" 个文件","s9":"❌ 文件夹中未找到有效的FASTA文件（支持：","s10":"）","s11":"✅ 读取成功，共 ","s12":" 个FASTA文件","s13":"✅ 读取成功，共 ","s14":" 个FASTA文件","s15":"读取失败: ","s16":"❌ 请先导入FASTA文件","s17":"合并中…","s18":"⏳ 正在处理，请稍候…","s19":"❌ 所有文件均无有效序列，无法合并","s20":"开始合并","s21":"✅ 合并完成，共 ","s22":" 条序列","s23":"✅ 合并完成","s24":"❌ 合并出错：","s25":"开始合并","s26":"\n... (略)","s27":"(空)","s28":"❌ 无内容可复制","s29":"✅ 已复制合并内容到剪贴板","s30":"✅ 已复制","s31":"✅ 已复制合并内容到剪贴板","s32":"✅ 已复制","s33":"❌ 复制失败，请手动复制","s34":"❌ 无内容可下载","s35":"✅ 已下载merged.fasta","s36":"✅ 已下载merged.fasta"}, en: {"s1":"Total ","s2":" FASTA files","s3":"❌ No valid FASTA files found (supported: ","s4":")","s5":"✅ Added ","s6":" file(s)","s7":"✅ Added ","s8":" file(s)","s9":"❌ No valid FASTA files found in folder (supported: ","s10":")","s11":"✅ Loaded ","s12":" FASTA files from folder","s13":"✅ Loaded ","s14":" FASTA files from folder","s15":"Failed to read: ","s16":"❌ Please import FASTA files first","s17":"Merging…","s18":"⏳ Processing, please wait…","s19":"❌ All files have no valid sequences, cannot merge","s20":"Start Merge","s21":"✅ Merge complete: ","s22":" sequences","s23":"✅ Merge complete","s24":"❌ Merge error: ","s25":"Start Merge","s26":"\n... (truncated)","s27":"(empty)","s28":"❌ No content to copy","s29":"✅ Merged content copied to clipboard","s30":"✅ Copied","s31":"✅ Merged content copied to clipboard","s32":"✅ Copied","s33":"❌ Copy failed, please copy manually","s34":"❌ No content to download","s35":"✅ Downloaded merged.fasta","s36":"✅ Downloaded merged.fasta"} };
/* 013.Fasta_append_merge.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "013");
(function() {
            'use strict';

            const fileInput = document.getElementById('fileInput');
            const folderInput = document.getElementById('folderInput');
            const msgTip = document.getElementById('msgTip');
            const paramTip = document.getElementById('paramTip');
            const toolbarTip = document.getElementById('toolbarTip');
            const fileListWrap = document.getElementById('fileListWrap');
            const fileList = document.getElementById('fileList');
            const fileCount = document.getElementById('fileCount');
            const clearFilesBtn = document.getElementById('clearFilesBtn');
            const mergeBtn = document.getElementById('mergeBtn');
            const addPrefix = document.getElementById('addPrefix');
            const sepChar = document.getElementById('sepChar');
            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const totalSeqs = document.getElementById('totalSeqs');
            const totalFiles = document.getElementById('totalFiles');
            const previewBox = document.getElementById('previewBox');
            const downloadMergeBtn = document.getElementById('downloadMergeBtn');
            const copyMergeBtn = document.getElementById('copyMergeBtn');

            let fastaFiles = []; 
            let mergedContent = ''; 

            const VALID_EXTS = ['.fasta', '.fa', '.fna', '.ffn', '.faa', '.frn', '.mpfa', '.txt', '.fas'];

            window.switchMode = function() {
                const mode = document.querySelector('input[name="importMode"]:checked').value;
                document.getElementById('fileInputWrap').style.display = (mode === 'files') ? 'block' : 'none';
                document.getElementById('folderInputWrap').style.display = (mode === 'folder') ? 'block' : 'none';

                fastaFiles = [];
                fileListWrap.style.display = 'none';
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                mergeBtn.disabled = true;
                copyMergeBtn.disabled = true;
                downloadMergeBtn.disabled = true;
                msgTip.innerHTML = '';
                paramTip.innerHTML = '';
                toolbarTip.innerHTML = '';
                fileInput.value = '';
                folderInput.value = '';
                mergedContent = '';
            };

            function isFastaFile(filename) {
                const lower = filename.toLowerCase();
                for (let ext of VALID_EXTS) {
                    if (lower.endsWith(ext)) return true;
                }
                return false;
            }

            function processFiles(files) {
                const list = [];
                for (let i = 0; i < files.length; i++) {
                    if (isFastaFile(files[i].name)) {
                        list.push(files[i]);
                    }
                }
                return list;
            }

            function updateFileList() {
                if (fastaFiles.length === 0) {
                    fileListWrap.style.display = 'none';
                    mergeBtn.disabled = true;
                    return;
                }
                fileListWrap.style.display = 'block';
                let html = '';
                fastaFiles.forEach(file => {
                    const size = (file.size / 1024).toFixed(1);
                    html += `
                        <div class="file-item">
                            <span class="name">${escapeHtml(file.name)}</span>
                            <span class="size">${size} KB</span>
                        </div>
                    `;
                });
                fileList.innerHTML = html;
                fileCount.textContent = __i18nT('s1') + fastaFiles.length + __i18nT('s2');
                mergeBtn.disabled = false;
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                mergedContent = '';
                toolbarTip.innerHTML = '';
                paramTip.innerHTML = '';
                copyMergeBtn.disabled = true;
                downloadMergeBtn.disabled = true;
            }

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
                const files = e.target.files;
                if (files.length === 0) return;
                const valid = processFiles(files);
                if (valid.length === 0) {
                    showMsg(msgTip, __i18nT('s3') + VALID_EXTS.join(', ') + __i18nT('s4'), 'error');
                    return;
                }
                fastaFiles = valid;
                showMsg(msgTip, __i18nT('s5') + valid.length + __i18nT('s6'), 'success');
                toast(__i18nT('s7') + valid.length + __i18nT('s8'));
                updateFileList();
                fileInput.value = '';
            });

            folderInput.addEventListener('change', function(e) {
                const files = e.target.files;
                if (files.length === 0) return;
                const valid = processFiles(files);
                if (valid.length === 0) {
                    showMsg(msgTip, __i18nT('s9') + VALID_EXTS.join(', ') + __i18nT('s10'), 'error');
                    return;
                }
                fastaFiles = valid;
                showMsg(msgTip, __i18nT('s11') + valid.length + __i18nT('s12'), 'success');
                toast(__i18nT('s13') + valid.length + __i18nT('s14'));
                updateFileList();
                folderInput.value = '';
            });

            clearFilesBtn.addEventListener('click', function() {
                fastaFiles = [];
                fileListWrap.style.display = 'none';
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                mergeBtn.disabled = true;
                copyMergeBtn.disabled = true;
                downloadMergeBtn.disabled = true;
                msgTip.innerHTML = '';
                paramTip.innerHTML = '';
                toolbarTip.innerHTML = '';
                fileInput.value = '';
                folderInput.value = '';
                mergedContent = '';
            });

            function parseFasta(text) {
                const lines = text.split(/\r?\n/);
                const seqs = [];
                let name = '';
                let seq = '';
                for (let line of lines) {
                    const trimmed = line.trim();
                    if (!trimmed) continue;
                    if (trimmed.startsWith('>')) {
                        if (name && seq) {
                            seqs.push({ id: name, seq: seq });
                        }
                        name = trimmed.slice(1).trim(); 
                        seq = '';
                    } else {
                        seq += trimmed;
                    }
                }
                if (name && seq) {
                    seqs.push({ id: name, seq: seq });
                }
                return seqs;
            }

            function readFileAsync(file) {
                return new Promise((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onload = (e) => resolve(e.target.result);
                    reader.onerror = () => reject(new Error(__i18nT('s15') + file.name));
                    reader.readAsText(file);
                });
            }

            async function doMerge() {
                if (fastaFiles.length === 0) {
                    showMsg(paramTip, __i18nT('s16'), 'error');
                    return;
                }

                mergeBtn.disabled = true;
                mergeBtn.textContent = __i18nT('s17');
                showMsg(paramTip, __i18nT('s18'), 'warn');

                const prefixFlag = addPrefix.checked;
                const sep = sepChar.value || '-';
                let allSeqs = [];
                let fileNames = [];

                try {
                    for (let file of fastaFiles) {
                        const content = await readFileAsync(file);
                        const seqs = parseFasta(content);
                        if (seqs.length === 0) continue;
                        let baseName = file.name.replace(/\.[^.]+$/, '');
                        baseName = baseName.replace(/[^a-zA-Z0-9_-]/g, '_');
                        fileNames.push(baseName);

                        for (let seq of seqs) {
                            let newId = seq.id;
                            if (prefixFlag) {
                                newId = baseName + sep + seq.id;
                            }
                            allSeqs.push({ id: newId, seq: seq.seq });
                        }
                    }

                    if (allSeqs.length === 0) {
                        showMsg(paramTip, __i18nT('s19'), 'error');
                        mergeBtn.disabled = false;
                        mergeBtn.textContent = __i18nT('s20');
                        return;
                    }

                    let merged = '';
                    for (let s of allSeqs) {
                        merged += '>' + s.id + '\n' + s.seq + '\n';
                    }
                    mergedContent = merged;

                    // 显示结果
                    renderResults(allSeqs.length, fileNames.length);
                    showMsg(paramTip, __i18nT('s21') + allSeqs.length + __i18nT('s22'), 'success');
                    toast(__i18nT('s23'));

                } catch (err) {
                    showMsg(paramTip, __i18nT('s24') + err.message, 'error');
                    console.error(err);
                }

                mergeBtn.disabled = false;
                mergeBtn.textContent = __i18nT('s25');
            }

            function renderResults(seqCount, fileCount) {
                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';
                totalSeqs.textContent = seqCount;
                totalFiles.textContent = fileCount;
                copyMergeBtn.disabled = false;
                downloadMergeBtn.disabled = false;

                let preview = mergedContent.slice(0, 10000);
                if (mergedContent.length > 10000) preview += __i18nT('s26');
                previewBox.textContent = preview || __i18nT('s27');
            }

            function copyMerged() {
                if (!mergedContent) {
                    showMsg(toolbarTip, __i18nT('s28'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(mergedContent)
                        .then(() => {
                            showMsg(toolbarTip, __i18nT('s29'), 'success');
                            toast(__i18nT('s30'));
                        })
                        .catch(() => {
                            fallbackCopy(mergedContent);
                        });
                } else {
                    fallbackCopy(mergedContent);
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
                    showMsg(toolbarTip, __i18nT('s31'), 'success');
                    toast(__i18nT('s32'));
                } catch (e) {
                    showMsg(toolbarTip, __i18nT('s33'), 'error');
                }
                document.body.removeChild(ta);
            }

            function downloadMerged() {
                if (!mergedContent) {
                    showMsg(toolbarTip, __i18nT('s34'), 'error');
                    return;
                }
                const blob = new Blob([mergedContent], { type: 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'merged.fasta';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(toolbarTip, __i18nT('s35'), 'success');
                toast(__i18nT('s36'));
            }

            mergeBtn.addEventListener('click', doMerge);
            downloadMergeBtn.addEventListener('click', downloadMerged);
            copyMergeBtn.addEventListener('click', copyMerged);

            addPrefix.addEventListener('change', function() {
                if (fastaFiles.length > 0) {
                    doMerge();
                }
            });
            sepChar.addEventListener('input', function() {
                if (fastaFiles.length > 0) {
                    doMerge();
                }
            });

            document.getElementById('fileInputWrap').style.display = 'block';
            document.getElementById('folderInputWrap').style.display = 'none';
            resultArea.style.display = 'none';
            emptyResult.style.display = 'block';
            mergeBtn.disabled = true;
            copyMergeBtn.disabled = true;
            downloadMergeBtn.disabled = true;
        })();
