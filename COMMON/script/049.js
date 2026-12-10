/* 049 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["049"] = { zh: {"s1":"解压后内容超过 ","s2":" M 字符，超出浏览器内存承受范围，请先使用命令行zcat解压后再用大文件查看工具打开","s3":"总行数 ","s4":"（内存解压）","s5":"，文件：","s6":"<div style=\"padding:30px; text-align:center; color:#999;\">没有可显示的内容</div>","s7":"当前页显示第 ","s8":" 行 到 第 ","s9":" 行（共 ","s10":" 行）","s11":"❌ 请先解压文件","s12":"✅ 已导出 ","s13":"（","s14":" M 字符）","s15":"已导出 ","s16":"❌ 导出失败：","s17":"❌ fflate 库未加载。","s18":"文件不是有效的gzip格式（缺少gzip魔数0x1f 0x8b）","s19":"解压中...","s20":"解压中: ","s21":"解析行边界: 已解压 ","s22":" M 字符","s23":"❌ 解压失败：","s24":"❌ 未解析到任何行。","s25":"解压完成","s26":"✅ 已解压并解析 ","s27":" 行（","s28":" M 字符）","s29":"，文件：","s30":"已解压 ","s31":" 行","s32":"❌ 请选择gz文件。","s33":"请输入搜索内容","s34":"请先导入文件","s35":"搜索中...","s36":"搜索中... ","s37":"<span class=\"warn\">未找到匹配</span>","s38":"未找到匹配","s39":" 处匹配，当前第 1 处","s40":"❌ 当前无内容可复制","s41":"✅ 已复制当前页","s42":"已复制当前页","s43":"✅ 已复制当前页","s44":"已复制当前页","s45":"❌ 复制失败，请手动复制","s46":"❌ 请选择gz文件。","s47":"❌ fflate库未加载。","s48":"共 ","s49":"共 "}, en: {"s1":"Decompressed content exceeds ","s2":" M chars, beyond the browser's memory capacity. Please use zcat on the command line to decompress, then open with the Large File Viewer.","s3":"Total lines ","s4":" (in-memory)","s5":", file: ","s6":"<div style=\"padding:30px; text-align:center; color:#999;\">No content to display</div>","s7":"Showing lines ","s8":" to ","s9":" (of ","s10":" lines)","s11":"❌ Please decompress a file first","s12":"✅ Exported ","s13":" (","s14":" M chars)","s15":"Exported ","s16":"❌ Export failed: ","s17":"❌ fflate library not loaded.","s18":"File is not a valid gzip archive (missing gzip magic 0x1f 0x8b)","s19":"Decompressing...","s20":"Decompressing: ","s21":"Indexing lines: ","s22":" M chars decompressed","s23":"❌ Decompression failed: ","s24":"❌ No lines were parsed.","s25":"Decompression complete","s26":"✅ Decompressed and parsed ","s27":" lines (","s28":" M chars)","s29":", file: ","s30":"Decompressed ","s31":" lines","s32":"❌ Please select a gz file.","s33":"Please enter a search term","s34":"Please import a file first","s35":"Searching...","s36":"Searching... ","s37":"<span class=\"warn\">No matches</span>","s38":"No matches","s39":" matches, currently at #1","s40":"❌ Nothing to copy","s41":"✅ Current page copied","s42":"Current page copied","s43":"✅ Current page copied","s44":"Current page copied","s45":"❌ Copy failed, please copy manually","s46":"❌ Please select a gz file.","s47":"❌ fflate library not loaded.","s48":" matches, currently at #","s49":" matches, currently at #"} };
window.__SITE_I18N_FMT = window.__SITE_I18N_FMT || {};
window.__SITE_I18N_FMT["049"] = {"f1":{"zh":"共 {{0}} 处匹配，当前第 {{1}}{{2}} 处","en":"{{0}} matches, currently at #{{1}}{{2}}"},"f2":{"zh":"共 {{0}} 处匹配，当前第 {{1}}{{2}} 处","en":"{{0}} matches, currently at #{{1}}{{2}}"},"f3":{"zh":"共 {{0}} 处匹配，当前第 1 处","en":"{{0}} matches, currently at #1"},"f4":{"zh":"共 {{0}} 处匹配，当前第 {{1}}{{2}} 处","en":"{{0}} matches, currently at #{{1}}{{2}}"}};
/* 049.Gz_file_viewer.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "049");
(function () {
            'use strict';

            const READ_CHUNK = 2 * 1024 * 1024;
            const CHUNK_SIZE = 1024 * 1024;
            const MAX_DECOMPRESSED_CHARS = 800 * 1024 * 1024;

            const gzFile = document.getElementById('gzFile');
            const loadBtn = document.getElementById('loadBtn');
            const exportBtn = document.getElementById('exportBtn');
            const msgTip = document.getElementById('msgTip');

            const progressWrap = document.getElementById('progressWrap');
            const progressBar = document.getElementById('progressBar');
            const progressStage = document.getElementById('progressStage');
            const progressPct = document.getElementById('progressPct');

            const pagerEmpty = document.getElementById('pagerEmpty');
            const pagerContent = document.getElementById('pagerContent');
            const pageSizeSelect = document.getElementById('pageSizeSelect');
            const metaInfo = document.getElementById('metaInfo');
            const pageNow = document.getElementById('pageNow');
            const pageTotal = document.getElementById('pageTotal');
            const firstBtn = document.getElementById('firstBtn');
            const prevBtn = document.getElementById('prevBtn');
            const nextBtn = document.getElementById('nextBtn');
            const lastBtn = document.getElementById('lastBtn');
            const jumpInput = document.getElementById('jumpInput');
            const jumpBtn = document.getElementById('jumpBtn');
            const copyPageBtn = document.getElementById('copyPageBtn');
            const contentArea = document.getElementById('contentArea');
            const pageTip = document.getElementById('pageTip');

            const searchInput = document.getElementById('searchInput');
            const searchPrevBtn = document.getElementById('searchPrevBtn');
            const searchNextBtn = document.getElementById('searchNextBtn');
            const searchClearBtn = document.getElementById('searchClearBtn');
            const searchInfo = document.getElementById('searchInfo');

            let state = {
                chunks: [],
                chunkStarts: [0],
                lineOffsets: [0],
                totalChars: 0,
                lineCount: 0,
                filename: '',
                pageSize: 50,
                currentPage: 1,
                totalPages: 1
            };

            let searchState = {
                query: '',
                matches: [],
                index: -1
            };

            let loadingToken = 0;
            let isProcessing = false;

            function showMsg(el, msg, type) {
                el.innerHTML = '<span class="' + type + '">' + msg + '</span>';
                setTimeout(function () {
                    if (el.innerHTML === '<span class="' + type + '">' + msg + '</span>') el.innerHTML = '';
                }, 8000);
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function showProgress(stage) {
                progressWrap.style.display = 'block';
                setProgress(0, stage);
            }

            function setProgress(pct, stage) {
                pct = Math.max(0, Math.min(100, Math.round(pct)));
                progressBar.style.width = pct + '%';
                progressPct.textContent = pct + '%';
                if (stage) progressStage.textContent = stage;
            }

            function hideProgress() {
                progressWrap.style.display = 'none';
            }

            function isFflateReady() {
                return typeof fflate !== 'undefined' && typeof fflate.AsyncGunzip === 'function';
            }

            function findChunkIndex(globalPos) {
                let lo = 0;
                let hi = state.chunkStarts.length - 1;
                while (lo < hi) {
                    const mid = (lo + hi + 1) >> 1;
                    if (state.chunkStarts[mid] <= globalPos) lo = mid;
                    else hi = mid - 1;
                }
                return lo;
            }

            function getLineText(i) {
                if (i < 0 || i >= state.lineCount) return '';
                const start = state.lineOffsets[i];
                const end = (i + 1 < state.lineOffsets.length)
                    ? state.lineOffsets[i + 1]
                    : state.totalChars;

                let ci = findChunkIndex(start);
                let text = '';
                let pos = start;

                while (pos < end && ci < state.chunks.length) {
                    const chunkStart = state.chunkStarts[ci];
                    const chunkEnd = chunkStart + state.chunks[ci].length;
                    if (chunkEnd <= pos) { ci++; continue; }
                    const localStart = Math.max(0, pos - chunkStart);
                    const localEnd = Math.min(state.chunks[ci].length, end - chunkStart);
                    text += state.chunks[ci].slice(localStart, localEnd);
                    pos = chunkStart + localEnd;
                    ci++;
                }

                if (text.charCodeAt(text.length - 1) === 10) text = text.slice(0, -1);
                if (text.charCodeAt(text.length - 1) === 13) text = text.slice(0, -1);
                return text;
            }

            async function decompressAndIndex(file, token, onProgress) {
                const chunks = [];
                const chunkStarts = [0];
                const lineOffsets = [0];
                let totalChars = 0;
                let lineCount = 0;
                let currentChunk = '';
                let firstChunk = true;
                let lastYield = performance.now();
                let fatalError = null;
                let done = false;

                const decoder = new TextDecoder('utf-8');

                function handleText(text) {
                    if (!text) return;
                    if (firstChunk) {
                        if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
                        firstChunk = false;
                    }
                    if (totalChars + text.length > MAX_DECOMPRESSED_CHARS) {
                        throw new Error(__i18nT('s1') +
                            Math.round(MAX_DECOMPRESSED_CHARS / 1024 / 1024) +
                            __i18nT('s2'));
                    }

                    let pos = 0;
                    while (true) {
                        const idx = text.indexOf('\n', pos);
                        if (idx === -1) break;
                        lineCount++;
                        lineOffsets.push(totalChars + idx + 1);
                        pos = idx + 1;
                    }

                    totalChars += text.length;
                    currentChunk += text;

                    if (currentChunk.length >= CHUNK_SIZE) {
                        chunks.push(currentChunk);
                        chunkStarts.push(totalChars);
                        currentChunk = '';
                    }
                }

                const gunzip = new fflate.AsyncGunzip(function (err, chunk, final) {
                    if (err) {
                        fatalError = err;
                        return;
                    }
                    try {
                        if (chunk && chunk.length > 0) {
                            const text = decoder.decode(chunk, { stream: !final });
                            handleText(text);
                        }
                        if (final) {
                            const tail = decoder.decode();
                            if (tail) handleText(tail);
                            done = true;
                        }
                    } catch (e) {
                        fatalError = e;
                    }
                });

                let byteOffset = 0;
                while (byteOffset < file.size) {
                    if (token !== loadingToken) throw new Error('cancelled');
                    if (fatalError) throw fatalError;

                    const end = Math.min(byteOffset + READ_CHUNK, file.size);
                    const buf = await file.slice(byteOffset, end).arrayBuffer();
                    const isLast = (end >= file.size);

                    gunzip.push(new Uint8Array(buf), isLast);
                    byteOffset = end;

                    onProgress('decompress', byteOffset / file.size * 100);

                    if (fatalError) throw fatalError;

                    const now = performance.now();
                    if (now - lastYield > 16) {
                        onProgress('index', totalChars);
                        await new Promise(function (r) { setTimeout(r, 0); });
                        lastYield = now;
                    }
                }

                await new Promise(function (resolve, reject) {
                    const check = function () {
                        if (token !== loadingToken) return reject(new Error('cancelled'));
                        if (fatalError) return reject(fatalError);
                        if (done) return resolve();
                        setTimeout(check, 5);
                    };
                    check();
                });

                if (currentChunk.length > 0) {
                    chunks.push(currentChunk);
                    chunkStarts.push(totalChars);
                }

                if (lineOffsets.length > 0 && lineOffsets[lineOffsets.length - 1] === totalChars) {
                    lineOffsets.pop();
                }

                if (totalChars > 0 && lineCount === 0) {
                    lineCount = 1;
                    lineOffsets.push(totalChars);
                }

                return {
                    chunks: chunks,
                    chunkStarts: chunkStarts,
                    lineOffsets: lineOffsets,
                    totalChars: totalChars,
                    lineCount: lineCount
                };
            }

            function recalcPagination() {
                state.pageSize = parseInt(pageSizeSelect.value, 10) || 50;
                state.totalPages = Math.max(1, Math.ceil(state.lineCount / state.pageSize));
                if (state.currentPage > state.totalPages) state.currentPage = state.totalPages;
                if (state.currentPage < 1) state.currentPage = 1;
            }

            function updateMeta() {
                metaInfo.textContent = __i18nT('s3') + state.lineCount +
                    __i18nT('s4') +
                    (state.filename ? __i18nT('s5') + state.filename : '');
                pageTotal.textContent = state.totalPages;
                pageNow.textContent = state.currentPage;
                jumpInput.max = state.totalPages;

                const disabledFirst = (state.currentPage <= 1);
                const disabledLast = (state.currentPage >= state.totalPages);
                firstBtn.disabled = disabledFirst;
                prevBtn.disabled = disabledFirst;
                nextBtn.disabled = disabledLast;
                lastBtn.disabled = disabledLast;
            }

            function renderCurrentPage() {
                if (!state.lineCount) {
                    contentArea.innerHTML = __i18nT('s6');
                    pageTip.textContent = '';
                    updateMeta();
                    return;
                }

                const start = (state.currentPage - 1) * state.pageSize;
                const end = Math.min(state.lineCount, start + state.pageSize);

                const lines = [];
                for (let i = start; i < end; i++) {
                    lines.push(getLineText(i));
                }

                renderTextPage(lines, start);

                pageTip.textContent = __i18nT('s7') + (start + 1) + __i18nT('s8') +
                    Math.min(start + lines.length, state.lineCount) +
                    __i18nT('s9') + state.lineCount + __i18nT('s10');
                updateMeta();
            }

            function highlightInto(container, text, query) {
                if (!query) {
                    container.textContent = text;
                    return;
                }
                const idx = text.indexOf(query);
                if (idx === -1) {
                    container.textContent = text;
                    return;
                }
                container.textContent = '';
                container.appendChild(document.createTextNode(text.slice(0, idx)));
                const mark = document.createElement('mark');
                mark.style.background = '#ffe58f';
                mark.textContent = query;
                container.appendChild(mark);
                container.appendChild(document.createTextNode(text.slice(idx + query.length)));
            }

            function renderTextPage(lines, startLine) {
                const query = searchState.query;
                const matchLine = (searchState.index >= 0 && searchState.matches[searchState.index])
                    ? searchState.matches[searchState.index].line
                    : -1;

                const pre = document.createElement('pre');
                pre.style.cssText = 'margin:0; padding:0; font-family:Consolas,monospace; ' +
                    'font-size:13px; line-height:1.65; white-space:pre; ' +
                    'overflow-x:auto; color:#333;';

                lines.forEach(function (line, i) {
                    const lineNum = startLine + i;
                    const div = document.createElement('div');
                    if (lineNum === matchLine) div.style.background = '#fffbe6';
                    highlightInto(div, line, query);
                    pre.appendChild(div);
                });

                contentArea.innerHTML = '';
                contentArea.appendChild(pre);

                if (matchLine >= startLine && matchLine < startLine + lines.length) {
                    const target = pre.children[matchLine - startLine];
                    if (target) {
                        setTimeout(function () { target.scrollIntoView({ block: 'center' }); }, 30);
                    }
                }
            }

            function goToPage(p) {
                if (!state.lineCount) return;
                p = parseInt(p, 10);
                if (isNaN(p)) return;
                if (p < 1) p = 1;
                if (p > state.totalPages) p = state.totalPages;
                state.currentPage = p;
                renderCurrentPage();
            }

            function jumpToLine(lineNumber) {
                if (lineNumber < 0) lineNumber = 0;
                const page = Math.floor(lineNumber / state.pageSize) + 1;
                goToPage(page);
            }

            function buildExportFilename() {
                if (!state.filename) return 'decompressed.txt';
                const base = state.filename.replace(/\.(gz|bgz|gzip)$/i, '');
                if (base !== state.filename) return base;
                return state.filename + '.decompressed.txt';
            }

            function exportDecompressed() {
                if (!state.lineCount || state.chunks.length === 0) {
                    showMsg(msgTip, __i18nT('s11'), 'error');
                    return;
                }

                const filename = buildExportFilename();
                const outMB = (state.totalChars / 1024 / 1024).toFixed(1);

                try {
                    const blob = new Blob(state.chunks, { type: 'text/plain;charset=utf-8' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = filename;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    setTimeout(function () { URL.revokeObjectURL(url); }, 3000);

                    showMsg(msgTip, __i18nT('s12') + filename + __i18nT('s13') + outMB + __i18nT('s14'), 'success');
                    toast(__i18nT('s15') + filename);
                } catch (e) {
                    showMsg(msgTip, __i18nT('s16') + (e.message || e), 'error');
                }
            }

            async function loadFromBlob(blob, filename) {
                if (isProcessing) return;

                if (!isFflateReady()) {
                    showMsg(msgTip, __i18nT('s17'), 'error');
                    return;
                }

                const token = ++loadingToken;
                isProcessing = true;
                loadBtn.disabled = true;
                exportBtn.disabled = true;

                try {
                    const header = new Uint8Array(await blob.slice(0, 2).arrayBuffer());
                    if (header.length < 2 || header[0] !== 0x1f || header[1] !== 0x8b) {
                        throw new Error(__i18nT('s18'));
                    }
                } catch (e) {
                    isProcessing = false;
                    loadBtn.disabled = false;
                    showMsg(msgTip, '❌ ' + e.message, 'error');
                    return;
                }

                showProgress(__i18nT('s19'));

                let result;
                try {
                    result = await decompressAndIndex(blob, token, function (stage, pctOrChars) {
                        if (stage === 'decompress') {
                            setProgress(pctOrChars, __i18nT('s20') + Math.round(pctOrChars) + '%');
                        } else if (stage === 'index') {
                            const mb = (pctOrChars / 1024 / 1024).toFixed(1);
                            setProgress(100, __i18nT('s21') + mb + __i18nT('s22'));
                        }
                    });
                } catch (e) {
                    if (e.message === 'cancelled' || token !== loadingToken) return;
                    hideProgress();
                    isProcessing = false;
                    loadBtn.disabled = false;
                    showMsg(msgTip, __i18nT('s23') + (e.message || e), 'error');
                    return;
                }

                if (token !== loadingToken) return;

                state.chunks = result.chunks;
                state.chunkStarts = result.chunkStarts;
                state.lineOffsets = result.lineOffsets;
                state.totalChars = result.totalChars;
                state.lineCount = result.lineCount;
                state.filename = filename || '';
                state.currentPage = 1;

                resetSearch();

                if (state.lineCount === 0) {
                    hideProgress();
                    isProcessing = false;
                    loadBtn.disabled = false;
                    exportBtn.disabled = true;
                    showMsg(msgTip, __i18nT('s24'), 'error');
                    pagerEmpty.style.display = 'block';
                    pagerContent.style.display = 'none';
                    return;
                }

                recalcPagination();
                renderCurrentPage();

                pagerEmpty.style.display = 'none';
                pagerContent.style.display = 'block';

                setProgress(100, __i18nT('s25'));
                setTimeout(hideProgress, 500);

                isProcessing = false;
                loadBtn.disabled = false;
                exportBtn.disabled = false;

                const srcMB = (blob.size / 1024 / 1024).toFixed(1);
                const outMB = (state.totalChars / 1024 / 1024).toFixed(1);
                showMsg(msgTip, __i18nT('s26') + state.lineCount + __i18nT('s27') +
                    srcMB + ' MB → ' + outMB + __i18nT('s28') +
                    (filename ? __i18nT('s29') + filename : ''), 'success');
                toast(__i18nT('s30') + state.lineCount + __i18nT('s31'));
            }

            async function loadFromFile() {
                const file = gzFile.files && gzFile.files[0];
                if (!file) {
                    showMsg(msgTip, __i18nT('s32'), 'error');
                    return;
                }
                if (isProcessing) return;
                await loadFromBlob(file, file.name);
            }

            function resetSearch() {
                searchState.query = '';
                searchState.matches = [];
                searchState.index = -1;
                searchInfo.textContent = '';
            }

            function makePreview(line, query) {
                const maxLen = 100;
                const idx = line.indexOf(query);
                let s;
                if (line.length <= maxLen) {
                    s = line;
                } else {
                    const half = Math.floor((maxLen - query.length) / 2);
                    let start = Math.max(0, idx - half);
                    let end = Math.min(line.length, start + maxLen);
                    s = line.slice(start, end);
                    if (start > 0) s = '…' + s;
                    if (end < line.length) s = s + '…';
                }
                return s;
            }

            async function performSearch() {
                const query = searchInput.value;
                if (!query) {
                    showMsg(searchInfo, __i18nT('s33'), 'error');
                    return;
                }
                if (!state.lineCount) {
                    showMsg(searchInfo, __i18nT('s34'), 'error');
                    return;
                }

                if (searchState.query === query && searchState.matches.length > 0) {
                    searchInfo.textContent = window.SITE_I18N.f('049','f4',[searchState.matches.length, searchState.index, 1]);
                    return;
                }

                searchState.query = query;
                searchState.matches = [];
                searchState.index = -1;
                searchInfo.textContent = __i18nT('s35');

                const token = ++loadingToken;
                const matches = [];
                const total = state.lineCount;

                let i = 0;
                let lastYield = performance.now();

                while (i < total) {
                    if (token !== loadingToken) return;
                    const end = Math.min(i + 5000, total);
                    for (; i < end; i++) {
                        const text = getLineText(i);
                        if (text.indexOf(query) >= 0) {
                            matches.push({ line: i, preview: makePreview(text, query) });
                        }
                    }
                    const now = performance.now();
                    if (now - lastYield > 16) {
                        searchInfo.textContent = __i18nT('s36') + Math.round(i / total * 100) + '%';
                        await new Promise(function (r) { setTimeout(r, 0); });
                        lastYield = now;
                    }
                }

                if (token !== loadingToken) return;

                searchState.matches = matches;

                if (matches.length === 0) {
                    searchInfo.innerHTML = __i18nT('s37');
                    toast(__i18nT('s38'));
                    return;
                }

                searchState.index = 0;
                searchInfo.textContent = window.SITE_I18N.f('049','f3',[matches.length]);
                jumpToLine(matches[0].line);
            }

            async function searchNext() {
                if (searchState.matches.length === 0) {
                    await performSearch();
                    return;
                }
                searchState.index = (searchState.index + 1) % searchState.matches.length;
                searchInfo.textContent = window.SITE_I18N.f('049','f2',[searchState.matches.length, searchState.index, 1]);
                jumpToLine(searchState.matches[searchState.index].line);
            }

            async function searchPrev() {
                if (searchState.matches.length === 0) {
                    await performSearch();
                    return;
                }
                searchState.index = (searchState.index - 1 + searchState.matches.length) % searchState.matches.length;
                searchInfo.textContent = window.SITE_I18N.f('049','f1',[searchState.matches.length, searchState.index, 1]);
                jumpToLine(searchState.matches[searchState.index].line);
            }

            function copyPage() {
                if (!state.lineCount) {
                    showMsg(pageTip, __i18nT('s40'), 'error');
                    return;
                }
                const start = (state.currentPage - 1) * state.pageSize;
                const end = Math.min(state.lineCount, start + state.pageSize);

                let text = '';
                for (let i = start; i < end; i++) {
                    text += getLineText(i) + '\n';
                }

                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).then(function () {
                        showMsg(pageTip, __i18nT('s41'), 'success');
                        toast(__i18nT('s42'));
                    }).catch(function () { fallbackCopy(text); });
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
                try {
                    document.execCommand('copy');
                    showMsg(pageTip, __i18nT('s43'), 'success');
                    toast(__i18nT('s44'));
                } catch (e) {
                    showMsg(pageTip, __i18nT('s45'), 'error');
                }
                document.body.removeChild(ta);
            }

            gzFile.addEventListener('change', function () {
                if (!gzFile.files || gzFile.files.length === 0) return;
                loadFromFile();
            });

            loadBtn.addEventListener('click', function () {
                if (!gzFile.files || gzFile.files.length === 0) {
                    showMsg(msgTip, __i18nT('s46'), 'error');
                    return;
                }
                loadFromFile();
            });

            exportBtn.addEventListener('click', exportDecompressed);

            pageSizeSelect.addEventListener('change', function () {
                if (state.lineCount) {
                    state.currentPage = 1;
                    recalcPagination();
                    renderCurrentPage();
                }
            });

            firstBtn.addEventListener('click', function () { goToPage(1); });
            prevBtn.addEventListener('click', function () { goToPage(state.currentPage - 1); });
            nextBtn.addEventListener('click', function () { goToPage(state.currentPage + 1); });
            lastBtn.addEventListener('click', function () { goToPage(state.totalPages); });

            jumpBtn.addEventListener('click', function () { goToPage(jumpInput.value); });
            jumpInput.addEventListener('keydown', function (e) {
                if (e.key === 'Enter') { e.preventDefault(); goToPage(jumpInput.value); }
            });

            copyPageBtn.addEventListener('click', copyPage);

            searchNextBtn.addEventListener('click', searchNext);
            searchPrevBtn.addEventListener('click', searchPrev);
            searchClearBtn.addEventListener('click', function () {
                searchInput.value = '';
                resetSearch();
                if (state.lineCount) renderCurrentPage();
            });

            searchInput.addEventListener('keydown', function (e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    if (e.shiftKey) searchPrev();
                    else searchNext();
                }
            });

            gzFile.disabled = false;

            if (!isFflateReady()) {
                showMsg(msgTip, __i18nT('s47'), 'error');
            }
        })();
