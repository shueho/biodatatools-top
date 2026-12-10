/* 048 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["048"] = { zh: {"s1":"文本模式","s2":"表格模式","s3":"（流式读取）","s4":"（内存读取）","s5":"总行数 ","s6":"，数据行 ","s7":"（","s8":"）","s9":"，文件：","s10":"<div style=\"padding:30px; text-align:center; color:#999;\">没有可显示的内容</div>","s11":"<div style=\"padding:30px; text-align:center; color:#999;\">加载中...</div>","s12":"<div style=\"padding:30px; text-align:center; color:#c00;\">读取失败：","s13":"当前页显示第 ","s14":" 行 到 第 ","s15":" 行（共 ","s16":" 条数据行）","s17":"扫描行边界...","s18":"扫描行边界: ","s19":"❌ 未解析到任何行。","s20":"解析完成","s21":"✅ 已解析 ","s22":" 行","s23":"（文件：","s24":"）","s25":"，内存模式","s26":"已解析 ","s27":" 行","s28":"扫描行索引...","s29":"扫描行索引: ","s30":"❌ 扫描失败：","s31":"❌ 未解析到任何行。","s32":"解析完成","s33":"✅ 已解析 ","s34":" 行（文件 ","s35":" MB），流式读取模式","s36":"已解析 ","s37":" 行","s38":"❌ 请选择文件。","s39":"读取文件...","s40":"读取文件...","s41":"❌ 加载失败：","s42":"❌ 请粘贴文本内容。","s43":"❌ 加载失败：","s44":"请输入搜索内容","s45":"请先导入文件","s46":"搜索中...","s47":"搜索中... ","s48":"搜索中... ","s49":"<span class=\"warn\">未找到匹配</span>","s50":"未找到匹配","s51":" 处匹配，当前第 1 处","s52":"<span class=\"error\">搜索失败：","s53":"❌ 当前无内容可复制","s54":"✅ 已复制当前页","s55":"已复制当前页","s56":"✅ 已复制当前页","s57":"已复制当前页","s58":"❌ 复制失败，请手动复制","s59":"❌ 请选择文件或粘贴文本。","s60":"共 ","s61":"共 ","s62":" 处匹配，当前第 "}, en: {"s1":"Text mode","s2":"Table mode","s3":" (streaming)","s4":" (in-memory)","s5":"Total lines ","s6":", data lines ","s7":" (","s8":")","s9":", file: ","s10":"<div style=\"padding:30px; text-align:center; color:#999;\">No content to display</div>","s11":"<div style=\"padding:30px; text-align:center; color:#999;\">Loading...</div>","s12":"<div style=\"padding:30px; text-align:center; color:#c00;\">Load failed: ","s13":"Showing lines ","s14":" to ","s15":" (of ","s16":" data lines)","s17":"Scanning line offsets...","s18":"Scanning line offsets: ","s19":"❌ No lines were parsed.","s20":"Parse complete","s21":"✅ Parsed ","s22":" lines","s23":" (file: ","s24":")","s25":", in-memory mode","s26":"Parsed ","s27":" lines","s28":"Indexing file...","s29":"Indexing file: ","s30":"❌ Scan failed: ","s31":"❌ No lines were parsed.","s32":"Parse complete","s33":"✅ Parsed ","s34":" lines (file ","s35":" MB), streaming mode","s36":"Parsed ","s37":" lines","s38":"❌ Please select a file.","s39":"Reading file...","s40":"Reading file...","s41":"❌ Load failed: ","s42":"❌ Please paste some text.","s43":"❌ Load failed: ","s44":"Please enter a search term","s45":"Please import a file first","s46":"Searching...","s47":"Searching... ","s48":"Searching... ","s49":"<span class=\"warn\">No matches</span>","s50":"No matches","s51":" matches, currently at #1","s52":"<span class=\"error\">Search failed: ","s53":"❌ Nothing to copy","s54":"✅ Current page copied","s55":"Current page copied","s56":"✅ Current page copied","s57":"Current page copied","s58":"❌ Copy failed, please copy manually","s59":"❌ Please choose a file or paste text.","s60":" matches, currently at #","s61":" matches, currently at #","s62":" matches, currently at #"} };
window.__SITE_I18N_FMT = window.__SITE_I18N_FMT || {};
window.__SITE_I18N_FMT["048"] = {"f1":{"zh":"共 {{0}} 处匹配，当前第 {{1}}{{2}} 处","en":"{{0}} matches, currently at #{{1}}{{2}}"},"f2":{"zh":"共 {{0}} 处匹配，当前第 {{1}}{{2}} 处","en":"{{0}} matches, currently at #{{1}}{{2}}"},"f3":{"zh":"共 {{0}} 处匹配，当前第 1 处","en":"{{0}} matches, currently at #1"},"f4":{"zh":"共 {{0}} 处匹配，当前第 {{1}}{{2}} 处","en":"{{0}} matches, currently at #{{1}}{{2}}"}};
/* 048.Large_file_viewer.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "048");
(function () {
            'use strict';

            const LARGE_FILE_THRESHOLD = 100 * 1024 * 1024;
            const SPARSE_INTERVAL = 500;
            const READ_CHUNK = 2 * 1024 * 1024;

            const dataFile = document.getElementById('dataFile');
            const dataText = document.getElementById('dataText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');

            const viewModeSelect = document.getElementById('viewModeSelect');
            const tableOptions = document.getElementById('tableOptions');
            const delimSelect = document.getElementById('delimSelect');
            const customDelimWrap = document.getElementById('customDelimWrap');
            const customDelim = document.getElementById('customDelim');
            const hasHeader = document.getElementById('hasHeader');

            const skipComments = document.getElementById('skipComments');
            const commentPrefixWrap = document.getElementById('commentPrefixWrap');
            const commentPrefix = document.getElementById('commentPrefix');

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

            const EXAMPLE = [
                'ID\tName\tCategory\tScore\tNote',
                'S001\tAlpha\tGroup A\t95\tExcellent',
                'S002\tBeta\tGroup A\t87\tGood',
                'S003\tGamma\tGroup B\t76\tPass',
                'S004\tDelta\tGroup B\t92\tExcellent',
                'S005\tEpsilon\tGroup C\t68\tPass',
                'S006\tZeta\tGroup C\t81\tGood',
                'S007\tEta\tGroup A\t73\tPass',
                'S008\tTheta\tGroup B\t88\tGood',
                'S009\tIota\tGroup C\t97\tExcellent',
                'S010\tKappa\tGroup A\t62\tPass'
            ].join('\n');

            let state = {
                sourceType: 'memory',
                file: null,
                text: '',
                offsets: [],
                checkpoints: [],
                lineCount: 0,
                filename: '',
                mode: 'text',
                pageSize: 50,
                currentPage: 1,
                totalPages: 1,
                dataStartLine: 0,
                dataLineCount: 0,
                commentPrefix: ''
            };

            let searchState = {
                query: '',
                matches: [],
                index: -1,
                matchLineSet: null,
                matchTexts: null
            };

            let loadingToken = 0;
            let renderToken = 0;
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

            function getCommentPrefix() {
                if (!skipComments.checked) return '';
                return commentPrefix.value || '';
            }

            function updateCommentUI() {
                commentPrefixWrap.style.display = skipComments.checked ? 'inline-flex' : 'none';
            }

            function readBlobText(blob) {
                if (blob.text) return blob.text();
                return new Promise(function (resolve, reject) {
                    const r = new FileReader();
                    r.onload = function (e) { resolve(e.target.result); };
                    r.onerror = reject;
                    r.readAsText(blob);
                });
            }

            function scanMemoryOffsets(text, prefix, onProgress, onDone) {
                const len = text.length;
                const offsets = [];
                let pos = 0;

                function step() {
                    const t0 = performance.now();
                    let linesInChunk = 0;

                    while (pos < len) {
                        const idx = text.indexOf('\n', pos);
                        const nextPos = (idx === -1) ? len : idx + 1;
                        if (!(prefix && text.startsWith(prefix, pos))) {
                            offsets.push(pos);
                        }
                        pos = nextPos;
                        linesInChunk++;
                        if (linesInChunk % 5000 === 0 && performance.now() - t0 > 16) break;
                    }

                    onProgress(len === 0 ? 100 : Math.round(pos / len * 100));

                    if (pos < len) {
                        setTimeout(step, 0);
                    } else {
                        onDone({ offsets: offsets, lineCount: offsets.length });
                    }
                }

                step();
            }

            async function scanFileCheckpoints(file, prefix, token, onProgress) {
                const checkpoints = [{ line: 0, byteOffset: 0 }];
                let lineCount = 0;
                let byteOffset = 0;
                let leftover = '';

                while (byteOffset < file.size) {
                    if (token !== loadingToken) throw new Error('cancelled');

                    const end = Math.min(byteOffset + READ_CHUNK, file.size);
                    const chunk = await readBlobText(file.slice(byteOffset, end));
                    const data = leftover + chunk;
                    const baseOffset = byteOffset - leftover.length;

                    let pos = 0;
                    while (true) {
                        const idx = data.indexOf('\n', pos);
                        if (idx === -1) break;
                        if (!(prefix && data.startsWith(prefix, pos))) {
                            lineCount++;
                            if (lineCount % SPARSE_INTERVAL === 0) {
                                checkpoints.push({
                                    line: lineCount,
                                    byteOffset: baseOffset + idx + 1
                                });
                            }
                        }
                        pos = idx + 1;
                    }
                    leftover = data.slice(pos);
                    byteOffset = end;
                    onProgress(byteOffset / file.size * 100);
                }

                if (leftover.length > 0 && !(prefix && leftover.startsWith(prefix))) lineCount++;

                return { checkpoints: checkpoints, lineCount: lineCount };
            }

            async function readPageFromFile(file, startLine, pageSize, checkpoints) {
                const prefix = state.commentPrefix;
                let cp = checkpoints[0];
                for (let i = checkpoints.length - 1; i >= 0; i--) {
                    if (checkpoints[i].line <= startLine) {
                        cp = checkpoints[i];
                        break;
                    }
                }

                const skipRemaining = startLine - cp.line;
                let byteOffset = cp.byteOffset;
                let buffer = '';
                const lines = [];
                let skipped = 0;

                while (lines.length < pageSize) {
                    if (buffer.length < READ_CHUNK && byteOffset < file.size) {
                        const end = Math.min(byteOffset + READ_CHUNK, file.size);
                        buffer += await readBlobText(file.slice(byteOffset, end));
                        byteOffset = end;
                    }

                    let pos = 0;
                    let progressed = false;

                    while (pos < buffer.length) {
                        const idx = buffer.indexOf('\n', pos);
                        if (idx === -1) {
                            if (byteOffset < file.size) break;
                            if (pos < buffer.length) {
                                const lastLine = buffer.slice(pos);
                                if (!(prefix && lastLine.startsWith(prefix))) {
                                    if (skipped < skipRemaining) {
                                        skipped++;
                                    } else if (lines.length < pageSize) {
                                        lines.push(lastLine);
                                    }
                                }
                                pos = buffer.length;
                                progressed = true;
                            }
                            break;
                        }

                        const lineText = buffer.slice(pos, idx);
                        const isComment = prefix && lineText.startsWith(prefix);
                        pos = idx + 1;
                        progressed = true;

                        if (isComment) continue;

                        if (skipped < skipRemaining) {
                            skipped++;
                        } else if (lines.length < pageSize) {
                            lines.push(lineText);
                        }
                        if (lines.length >= pageSize) break;
                    }

                    buffer = buffer.slice(pos);

                    if (lines.length >= pageSize) break;
                    if (!progressed && byteOffset >= file.size) break;
                    if (!progressed && buffer.length > 0 && byteOffset >= file.size) {
                        if (!(prefix && buffer.startsWith(prefix))) {
                            if (skipped < skipRemaining) skipped++;
                            else if (lines.length < pageSize) lines.push(buffer);
                        }
                        break;
                    }
                }

                return lines;
            }

            async function scanFileForQuery(file, query, token, onProgress) {
                const prefix = state.commentPrefix;
                const matches = [];
                let byteOffset = 0;
                let leftover = '';
                let lineNumber = 0;

                while (byteOffset < file.size) {
                    if (token !== loadingToken) throw new Error('cancelled');

                    const end = Math.min(byteOffset + READ_CHUNK, file.size);
                    const chunk = await readBlobText(file.slice(byteOffset, end));
                    const data = leftover + chunk;

                    let pos = 0;
                    while (true) {
                        const idx = data.indexOf('\n', pos);
                        if (idx === -1) break;
                        const lineText = data.slice(pos, idx);
                        pos = idx + 1;
                        if (prefix && lineText.startsWith(prefix)) continue;
                        if (lineText.indexOf(query) >= 0) {
                            matches.push({
                                line: lineNumber,
                                preview: makePreview(lineText, query)
                            });
                        }
                        lineNumber++;
                    }
                    leftover = data.slice(pos);
                    byteOffset = end;
                    onProgress(byteOffset / file.size * 100);
                }
                if (leftover.length > 0 && !(prefix && leftover.startsWith(prefix))) {
                    if (leftover.indexOf(query) >= 0) {
                        matches.push({
                            line: lineNumber,
                            preview: makePreview(leftover, query)
                        });
                    }
                }
                return matches;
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

            function getMemoryLine(i) {
                const s = state.offsets[i];
                const e = (i + 1 < state.offsets.length) ? state.offsets[i + 1] : state.text.length;
                let line = state.text.slice(s, e);
                if (line.charCodeAt(line.length - 1) === 10) line = line.slice(0, -1);
                if (line.charCodeAt(line.length - 1) === 13) line = line.slice(0, -1);
                return line;
            }

            function getDelimiter() {
                const v = delimSelect.value;
                if (v === 'tab') return '\t';
                if (v === 'comma') return ',';
                if (v === 'semicolon') return ';';
                if (v === 'pipe') return '|';
                if (v === 'space') return null;
                const c = customDelim.value;
                return c === '' ? null : c;
            }

            function splitLine(line) {
                const d = getDelimiter();
                if (d === null) {
                    return line.trim() === '' ? [''] : line.trim().split(/\s+/);
                }
                return line.split(d);
            }

            function recalcPagination() {
                const withHeader = (state.mode === 'table' && hasHeader.checked &&
                    state.lineCount > 0);
                state.dataStartLine = withHeader ? 1 : 0;
                state.dataLineCount = Math.max(0, state.lineCount - state.dataStartLine);
                state.pageSize = parseInt(pageSizeSelect.value, 10) || 50;
                state.totalPages = Math.max(1, Math.ceil(state.dataLineCount / state.pageSize));
                if (state.currentPage > state.totalPages) state.currentPage = state.totalPages;
                if (state.currentPage < 1) state.currentPage = 1;
            }

            function updateMeta() {
                const modeText = state.mode === 'text' ? __i18nT('s1') : __i18nT('s2');
                const sizeText = state.sourceType === 'file'
                    ? __i18nT('s3')
                    : __i18nT('s4');
                metaInfo.textContent = __i18nT('s5') + state.lineCount +
                    __i18nT('s6') + state.dataLineCount +
                    __i18nT('s7') + modeText + sizeText + __i18nT('s8') +
                    (state.filename ? __i18nT('s9') + state.filename : '');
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

            async function fetchPageLines(startLine, pageSize) {
                if (state.sourceType === 'memory') {
                    const lines = [];
                    for (let i = startLine; i < Math.min(startLine + pageSize, state.lineCount); i++) {
                        lines.push(getMemoryLine(i));
                    }
                    return lines;
                }
                return await readPageFromFile(state.file, startLine, pageSize, state.checkpoints);
            }

            async function renderCurrentPage() {
                if (!state.lineCount || state.dataLineCount === 0) {
                    contentArea.innerHTML = __i18nT('s10');
                    pageTip.textContent = '';
                    updateMeta();
                    return;
                }

                const myToken = ++renderToken;
                contentArea.innerHTML = __i18nT('s11');

                const start = state.dataStartLine + (state.currentPage - 1) * state.pageSize;
                const end = Math.min(state.dataStartLine + state.dataLineCount, start + state.pageSize);

                let headerLine = null;
                if (state.mode === 'table' && hasHeader.checked && state.dataStartLine === 1 && state.lineCount > 0) {
                    if (state.sourceType === 'memory') {
                        headerLine = getMemoryLine(0);
                    } else {
                        const h = await readPageFromFile(state.file, 0, 1, state.checkpoints);
                        headerLine = h[0] || '';
                    }
                    if (myToken !== renderToken) return;
                }

                let lines;
                try {
                    lines = await fetchPageLines(start, state.pageSize);
                } catch (e) {
                    if (myToken !== renderToken) return;
                    contentArea.innerHTML = __i18nT('s12') + e.message + '</div>';
                    return;
                }
                if (myToken !== renderToken) return;

                if (state.mode === 'text') {
                    renderTextPage(lines, start);
                } else {
                    renderTablePage(lines, headerLine, start);
                }

                pageTip.textContent = __i18nT('s13') + (start + 1) + __i18nT('s14') +
                    Math.min(start + lines.length, state.dataStartLine + state.dataLineCount) +
                    __i18nT('s15') + state.dataLineCount + __i18nT('s16');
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
                    if (lineNum === matchLine) {
                        div.style.background = '#fffbe6';
                    }
                    highlightInto(div, line, query);
                    pre.appendChild(div);
                });

                contentArea.innerHTML = '';
                contentArea.appendChild(pre);

                if (matchLine >= startLine && matchLine < startLine + lines.length) {
                    const target = pre.children[matchLine - startLine];
                    if (target) {
                        setTimeout(function () {
                            target.scrollIntoView({ block: 'center' });
                        }, 30);
                    }
                }
            }

            function renderTablePage(lines, headerLine, startLine) {
                const query = searchState.query;
                const matchLine = (searchState.index >= 0 && searchState.matches[searchState.index])
                    ? searchState.matches[searchState.index].line
                    : -1;

                let maxCols = 0;
                const rows = lines.map(function (line) {
                    const cols = splitLine(line);
                    if (cols.length > maxCols) maxCols = cols.length;
                    return cols;
                });

                let headerCells = null;
                if (headerLine !== null) {
                    headerCells = splitLine(headerLine);
                    if (headerCells.length > maxCols) maxCols = headerCells.length;
                }
                if (maxCols === 0) maxCols = 1;

                const wrap = document.createElement('div');
                wrap.className = 'table-container';
                wrap.style.cssText = 'max-height:none; margin:0; border:none;';

                const table = document.createElement('table');
                table.style.cssText = 'margin:0;';

                if (headerCells) {
                    const thead = document.createElement('thead');
                    const tr = document.createElement('tr');
                    for (let c = 0; c < maxCols; c++) {
                        const th = document.createElement('th');
                        th.textContent = c < headerCells.length ? headerCells[c] : '';
                        tr.appendChild(th);
                    }
                    thead.appendChild(tr);
                    table.appendChild(thead);
                }

                const tbody = document.createElement('tbody');
                rows.forEach(function (cols, i) {
                    const lineNum = startLine + i;
                    const tr = document.createElement('tr');
                    if (lineNum === matchLine) tr.style.background = '#fffbe6';
                    for (let c = 0; c < maxCols; c++) {
                        const td = document.createElement('td');
                        td.style.textAlign = 'left';
                        highlightInto(td, c < cols.length ? cols[c] : '', query);
                        tr.appendChild(td);
                    }
                    tbody.appendChild(tr);
                });
                table.appendChild(tbody);
                wrap.appendChild(table);

                contentArea.innerHTML = '';
                contentArea.appendChild(wrap);

                if (matchLine >= startLine && matchLine < startLine + rows.length) {
                    const target = tbody.children[matchLine - startLine];
                    if (target) {
                        setTimeout(function () {
                            target.scrollIntoView({ block: 'center' });
                        }, 30);
                    }
                }
            }

            async function goToPage(p) {
                if (!state.lineCount) return;
                p = parseInt(p, 10);
                if (isNaN(p)) return;
                if (p < 1) p = 1;
                if (p > state.totalPages) p = state.totalPages;
                state.currentPage = p;
                await renderCurrentPage();
            }

            async function jumpToLine(lineNumber) {
                if (lineNumber < state.dataStartLine) lineNumber = state.dataStartLine;
                const page = Math.floor((lineNumber - state.dataStartLine) / state.pageSize) + 1;
                await goToPage(page);
            }

            async function applyAndRender() {
                recalcPagination();
                await renderCurrentPage();
            }

            async function finishLoadingMemory(text, filename, token) {
                state.sourceType = 'memory';
                state.file = null;
                state.text = text;
                state.checkpoints = [];
                state.filename = filename || '';

                const prefix = getCommentPrefix();
                state.commentPrefix = prefix;

                showProgress(__i18nT('s17'));

                await new Promise(function (resolve) {
                    scanMemoryOffsets(
                        text,
                        prefix,
                        function (pct) { setProgress(pct, __i18nT('s18') + pct + '%'); },
                        function (result) {
                            if (token !== loadingToken) return resolve();
                            state.offsets = result.offsets;
                            state.lineCount = result.lineCount;
                            resolve();
                        }
                    );
                });

                if (token !== loadingToken) return;

                if (state.lineCount === 0) {
                    hideProgress();
                    showMsg(msgTip, __i18nT('s19'), 'error');
                    pagerEmpty.style.display = 'block';
                    pagerContent.style.display = 'none';
                    return;
                }

                state.currentPage = 1;
                resetSearch();
                recalcPagination();
                await renderCurrentPage();

                pagerEmpty.style.display = 'none';
                pagerContent.style.display = 'block';

                setProgress(100, __i18nT('s20'));
                setTimeout(hideProgress, 500);

                showMsg(msgTip, __i18nT('s21') + state.lineCount + __i18nT('s22') +
                    (filename ? __i18nT('s23') + filename + __i18nT('s24') : '') +
                    __i18nT('s25'), 'success');
                toast(__i18nT('s26') + state.lineCount + __i18nT('s27'));
            }

            async function finishLoadingFile(file, token) {
                state.sourceType = 'file';
                state.file = file;
                state.text = '';
                state.offsets = [];
                state.filename = file.name;

                const prefix = getCommentPrefix();
                state.commentPrefix = prefix;

                showProgress(__i18nT('s28'));

                let result;
                try {
                    result = await scanFileCheckpoints(file, prefix, token, function (pct) {
                        setProgress(pct, __i18nT('s29') + pct + '%');
                    });
                } catch (e) {
                    if (e.message === 'cancelled' || token !== loadingToken) return;
                    hideProgress();
                    showMsg(msgTip, __i18nT('s30') + e.message, 'error');
                    return;
                }

                if (token !== loadingToken) return;

                state.checkpoints = result.checkpoints;
                state.lineCount = result.lineCount;

                if (state.lineCount === 0) {
                    hideProgress();
                    showMsg(msgTip, __i18nT('s31'), 'error');
                    pagerEmpty.style.display = 'block';
                    pagerContent.style.display = 'none';
                    return;
                }

                state.currentPage = 1;
                resetSearch();
                recalcPagination();
                await renderCurrentPage();

                pagerEmpty.style.display = 'none';
                pagerContent.style.display = 'block';

                setProgress(100, __i18nT('s32'));
                setTimeout(hideProgress, 500);

                const sizeMB = (file.size / 1024 / 1024).toFixed(1);
                showMsg(msgTip, __i18nT('s33') + state.lineCount + __i18nT('s34') + sizeMB +
                    __i18nT('s35'), 'success');
                toast(__i18nT('s36') + state.lineCount + __i18nT('s37'));
            }

            async function loadFromFile() {
                const file = dataFile.files && dataFile.files[0];
                if (!file) {
                    showMsg(msgTip, __i18nT('s38'), 'error');
                    return;
                }
                if (isProcessing) return;

                const token = ++loadingToken;
                isProcessing = true;
                loadBtn.disabled = true;
                showProgress(__i18nT('s39'));

                try {
                    if (file.size >= LARGE_FILE_THRESHOLD) {
                        await finishLoadingFile(file, token);
                    } else {
                        setProgress(0, __i18nT('s40'));
                        const text = await readBlobText(file);
                        if (token !== loadingToken) return;
                        await finishLoadingMemory(text, file.name, token);
                    }
                } catch (e) {
                    if (token !== loadingToken) return;
                    hideProgress();
                    showMsg(msgTip, __i18nT('s41') + (e.message || e), 'error');
                } finally {
                    if (token === loadingToken) {
                        isProcessing = false;
                        loadBtn.disabled = false;
                    }
                }
            }

            async function loadFromText() {
                if (isProcessing) return;
                const text = dataText.value;
                if (!text || !text.trim()) {
                    showMsg(msgTip, __i18nT('s42'), 'error');
                    return;
                }
                const token = ++loadingToken;
                isProcessing = true;
                loadBtn.disabled = true;
                try {
                    await finishLoadingMemory(text, '', token);
                } catch (e) {
                    hideProgress();
                    showMsg(msgTip, __i18nT('s43') + (e.message || e), 'error');
                } finally {
                    if (token === loadingToken) {
                        isProcessing = false;
                        loadBtn.disabled = false;
                    }
                }
            }

            async function reparseWithCurrentOptions() {
                if (isProcessing || !state.lineCount) return;
                const token = ++loadingToken;
                isProcessing = true;
                loadBtn.disabled = true;
                try {
                    if (state.sourceType === 'file' && state.file) {
                        await finishLoadingFile(state.file, token);
                    } else {
                        await finishLoadingMemory(state.text, state.filename, token);
                    }
                } catch (e) {
                    if (token === loadingToken) hideProgress();
                } finally {
                    if (token === loadingToken) {
                        isProcessing = false;
                        loadBtn.disabled = false;
                    }
                }
            }

            function onCommentOptionChange() {
                updateCommentUI();
                if (state.lineCount) reparseWithCurrentOptions();
            }

            async function loadExample() {
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                switchInput();

                viewModeSelect.value = 'table';
                switchViewMode();
                delimSelect.value = 'tab';
                onDelimChange();

                dataText.value = EXAMPLE;
                await loadFromText();
            }

            function resetSearch() {
                searchState.query = '';
                searchState.matches = [];
                searchState.index = -1;
                searchState.matchLineSet = null;
                searchInfo.textContent = '';
            }

            async function performSearch() {
                const query = searchInput.value;
                if (!query) {
                    showMsg(searchInfo, __i18nT('s44'), 'error');
                    return;
                }
                if (!state.lineCount) {
                    showMsg(searchInfo, __i18nT('s45'), 'error');
                    return;
                }

                if (searchState.query === query && searchState.matches.length > 0) {
                    searchInfo.textContent = window.SITE_I18N.f('048','f4',[searchState.matches.length, searchState.index, 1]);
                    return;
                }

                searchState.query = query;
                searchState.matches = [];
                searchState.index = -1;
                searchInfo.textContent = __i18nT('s46');

                const token = ++loadingToken;
                try {
                    let matches = [];
                    if (state.sourceType === 'memory') {
                        const total = state.lineCount;
                        let i = 0;
                        while (i < total) {
                            if (token !== loadingToken) return;
                            const end = Math.min(i + 5000, total);
                            for (; i < end; i++) {
                                const lineText = getMemoryLine(i);
                                if (lineText.indexOf(query) >= 0) {
                                    matches.push({ line: i, preview: makePreview(lineText, query) });
                                }
                            }
                            searchInfo.textContent = __i18nT('s47') + Math.round(i / total * 100) + '%';
                            await new Promise(function (r) { setTimeout(r, 0); });
                        }
                    } else {
                        matches = await scanFileForQuery(state.file, query, token, function (pct) {
                            searchInfo.textContent = __i18nT('s48') + Math.round(pct) + '%';
                        });
                    }

                    if (token !== loadingToken) return;

                    searchState.matches = matches;

                    if (matches.length === 0) {
                        searchInfo.innerHTML = __i18nT('s49');
                        toast(__i18nT('s50'));
                        return;
                    }

                    searchState.index = 0;
                    searchInfo.textContent = window.SITE_I18N.f('048','f3',[matches.length]);
                    await jumpToLine(matches[0].line);
                } catch (e) {
                    if (e.message === 'cancelled') return;
                    searchInfo.innerHTML = __i18nT('s52') + e.message + '</span>';
                }
            }

            async function searchNext() {
                if (searchState.matches.length === 0 || searchInput.value !== searchState.query) {
                    await performSearch();
                    return;
                }
                searchState.index = (searchState.index + 1) % searchState.matches.length;
                searchInfo.textContent = window.SITE_I18N.f('048','f2',[searchState.matches.length, searchState.index, 1]);
                await jumpToLine(searchState.matches[searchState.index].line);
            }

            async function searchPrev() {
                if (searchState.matches.length === 0 || searchInput.value !== searchState.query) {
                    await performSearch();
                    return;
                }
                searchState.index = (searchState.index - 1 + searchState.matches.length) % searchState.matches.length;
                searchInfo.textContent = window.SITE_I18N.f('048','f1',[searchState.matches.length, searchState.index, 1]);
                await jumpToLine(searchState.matches[searchState.index].line);
            }

            async function copyPage() {
                if (!state.lineCount || state.dataLineCount === 0) {
                    showMsg(pageTip, __i18nT('s53'), 'error');
                    return;
                }
                const start = state.dataStartLine + (state.currentPage - 1) * state.pageSize;
                const end = Math.min(state.dataStartLine + state.dataLineCount, start + state.pageSize);

                let text = '';
                if (state.mode === 'table' && hasHeader.checked && state.dataStartLine === 1) {
                    if (state.sourceType === 'memory') {
                        text += getMemoryLine(0) + '\n';
                    } else {
                        const h = await readPageFromFile(state.file, 0, 1, state.checkpoints);
                        text += (h[0] || '') + '\n';
                    }
                }
                const lines = await fetchPageLines(start, end - start);
                lines.forEach(function (line) { text += line + '\n'; });

                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).then(function () {
                        showMsg(pageTip, __i18nT('s54'), 'success');
                        toast(__i18nT('s55'));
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
                    showMsg(pageTip, __i18nT('s56'), 'success');
                    toast(__i18nT('s57'));
                } catch (e) {
                    showMsg(pageTip, __i18nT('s58'), 'error');
                }
                document.body.removeChild(ta);
            }

            function onDelimChange() {
                customDelimWrap.style.display = (delimSelect.value === 'custom') ? 'inline-flex' : 'none';
                if (state.lineCount) applyAndRender();
            }

            window.switchViewMode = function () {
                const mode = viewModeSelect.value;
                state.mode = mode;
                tableOptions.style.display = (mode === 'table') ? 'flex' : 'none';
                if (state.lineCount) {
                    state.currentPage = 1;
                    resetSearch();
                    applyAndRender();
                }
            };

            window.switchInput = function () {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    dataFile.disabled = false;
                    dataText.disabled = true;
                    dataText.value = '';
                } else {
                    dataFile.disabled = true;
                    dataFile.value = '';
                    dataText.disabled = false;
                }
            };

            dataFile.addEventListener('change', function () {
                if (!dataFile.files || dataFile.files.length === 0) return;
                loadFromFile();
            });

            dataText.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    loadFromText();
                }
            });

            loadBtn.addEventListener('click', function () {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    if (!dataFile.files || dataFile.files.length === 0) {
                        if (dataText.value.trim()) { loadFromText(); return; }
                        showMsg(msgTip, __i18nT('s59'), 'error');
                        return;
                    }
                    loadFromFile();
                } else {
                    loadFromText();
                }
            });

            exampleBtn.addEventListener('click', loadExample);

            viewModeSelect.addEventListener('change', switchViewMode);

            pageSizeSelect.addEventListener('change', function () {
                if (state.lineCount) {
                    state.currentPage = 1;
                    applyAndRender();
                }
            });

            hasHeader.addEventListener('change', function () {
                if (state.lineCount && state.mode === 'table') {
                    state.currentPage = 1;
                    applyAndRender();
                }
            });

            skipComments.addEventListener('change', onCommentOptionChange);
            commentPrefix.addEventListener('change', onCommentOptionChange);

            delimSelect.addEventListener('change', onDelimChange);
            customDelim.addEventListener('input', function () {
                if (state.lineCount && state.mode === 'table') applyAndRender();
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

            switchInput();
            switchViewMode();
            onDelimChange();
            updateCommentUI();
        })();
