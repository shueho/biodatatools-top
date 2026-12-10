/* 054 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["054"] = { zh: {"s1":"<span class=\"empty-hint\">未解析到任何特征类型</span>","s2":"<span class=\"empty-hint\">请先导入GFF文件</span>","s3":"<span class=\"empty-hint\">请至少勾选一个特征类型</span>","s4":"<span class=\"empty-hint\">所选特征类型没有属性字段</span>","s5":" / 共 ","s6":" 种","s7":" / 共 ","s8":" 个","s9":"✅ 已解析 ","s10":" 行数据，","s11":" 种特征类型","s12":"（跳过 ","s13":" 行注释）","s14":"（跳过 ","s15":" 行异常）","s16":"已解析 ","s17":" 行数据","s18":"解析完成","s19":"❌ 内容为空，请选择文件或粘贴GFF内容","s20":"解析数据...","s21":"解析数据: ","s22":"❌ 未解析到有效的GFF数据行","s23":"❌ 请选择文件","s24":"读取文件...","s25":"读取文件: ","s26":"❌ 文件读取失败","s27":"❌ 请粘贴GFF内容","s28":"<span class=\"empty-hint\">请先导入GFF文件</span>","s29":"<span class=\"empty-hint\">请先导入GFF文件</span>","s30":"0种","s31":"0个","s32":"❌ 请先导入GFF文件","s33":"❌ 请至少勾选一个特征类型","s34":"⚠️ 按当前条件筛选后没有数据行","s35":"✅ 生成完成：","s36":" 行 × ","s37":" 列","s38":"（仅输出前8列）","s39":"生成完成","s40":"共 ","s41":" 行 × ","s42":" 列（预览前 ","s43":" 行）","s44":"❌ 无结果可复制","s45":"✅ 已复制结果","s46":"已复制","s47":"✅ 已复制结果","s48":"已复制","s49":"❌ 复制失败，请手动复制","s50":"❌ 无结果可导出","s51":"✅ 已导出 ","s52":"已导出","s53":"❌ 请选择文件或粘贴数据"}, en: {"s1":"<span class=\"empty-hint\">No feature types parsed</span>","s2":"<span class=\"empty-hint\">Please import a GFF file first</span>","s3":"<span class=\"empty-hint\">Please select at least one feature type</span>","s4":"<span class=\"empty-hint\">Selected feature types have no attribute fields</span>","s5":" / ","s6":" selected","s7":" / ","s8":" selected","s9":"✅ Parsed ","s10":" data rows, ","s11":" feature types","s12":" (skipped ","s13":" comment lines)","s14":" (skipped ","s15":" malformed lines)","s16":"Parsed ","s17":" rows","s18":"Parsing complete","s19":"❌ Content is empty. Please select a file or paste GFF content.","s20":"Parsing data...","s21":"Parsing data: ","s22":"❌ No valid GFF data rows parsed","s23":"❌ Please select a file","s24":"Reading file...","s25":"Reading file: ","s26":"❌ File read failed","s27":"❌ Please paste GFF content","s28":"<span class=\"empty-hint\">Please import a GFF file first</span>","s29":"<span class=\"empty-hint\">Please import a GFF file first</span>","s30":"0 types","s31":"0 fields","s32":"❌ Please import a GFF file first","s33":"❌ Please select at least one feature type","s34":"⚠️ No data rows after filtering with the current conditions","s35":"✅ Done: ","s36":" rows × ","s37":" columns","s38":" (only the first 8 columns)","s39":"Table generated","s40":"Total ","s41":" rows × ","s42":" columns (showing first ","s43":" rows)","s44":"❌ No result to copy","s45":"✅ Result copied","s46":"Copied","s47":"✅ Result copied","s48":"Copied","s49":"❌ Copy failed, please copy manually","s50":"❌ No result to export","s51":"✅ Exported ","s52":"Exported","s53":"❌ Please select a file or paste data"} };
window.__SITE_I18N_FMT = window.__SITE_I18N_FMT || {};
window.__SITE_I18N_FMT["054"] = {"f1":{"zh":"已选 {{0}} / 共 {{1}} 个","en":"{{0}} / {{1}} selected"},"f2":{"zh":"已选 {{0}} / 共 {{1}} 种","en":"{{0}} / {{1}} selected"}};
/* 054.GFF_attribute_expand.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "054");
(function () {
            'use strict';

            const GFF_COLS = ['seqid', 'source', 'type', 'start', 'end', 'score', 'strand', 'phase'];
            const DEFAULT_ATTRS = ['ID', 'Parent', 'Name', 'gene'];
            const PREVIEW_LIMIT = 500;

            const gffFile = document.getElementById('gffFile');
            const gffText = document.getElementById('gffText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');

            const progressWrap = document.getElementById('progressWrap');
            const progressBar = document.getElementById('progressBar');
            const progressStage = document.getElementById('progressStage');
            const progressPct = document.getElementById('progressPct');

            const typeGrid = document.getElementById('typeGrid');
            const typeCount = document.getElementById('typeCount');
            const typeAllBtn = document.getElementById('typeAllBtn');
            const typeNoneBtn = document.getElementById('typeNoneBtn');
            const typeInvertBtn = document.getElementById('typeInvertBtn');

            const attrGrid = document.getElementById('attrGrid');
            const attrCount = document.getElementById('attrCount');
            const attrAllBtn = document.getElementById('attrAllBtn');
            const attrNoneBtn = document.getElementById('attrNoneBtn');
            const attrInvertBtn = document.getElementById('attrInvertBtn');

            const fillValueInput = document.getElementById('fillValue');
            const outputFormat = document.getElementById('outputFormat');
            const runBtn = document.getElementById('runBtn');
            const runMsg = document.getElementById('runMsg');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultStats = document.getElementById('resultStats');
            const previewHead = document.getElementById('previewHead');
            const previewBody = document.getElementById('previewBody');
            const copyBtn = document.getElementById('copyBtn');
            const downloadBtn = document.getElementById('downloadBtn');
            const resultMsg = document.getElementById('resultMsg');

            const EXAMPLE = [
                '##gff-version 3',
                '#!gff-spec-version 1.21',
                '#!processor NCBI annotwriter',
                '##sequence-region NC_024459.2 1 307041717',
                'NC_024459.2\tRefSeq\tregion\t1\t307041717\t.\t+\t.\tID=NC_024459.2:1..307041717;Dbxref=taxon:4577;Name=1;chromosome=1;gbkey=Src;genome=chromosome',
                'NC_024459.2\tGnomon\tgene\t44256\t49832\t.\t+\t.\tID=gene-LOC103644366;Dbxref=GeneID:103644366;Name=LOC103644366;gbkey=Gene;gene=LOC103644366;gene_biotype=protein_coding',
                'NC_024459.2\tGnomon\tmRNA\t44256\t49832\t.\t+\t.\tID=rna-XM_020544715.2;Parent=gene-LOC103644366;Dbxref=GeneID:103644366,Genbank:XM_020544715.2;Name=XM_020544715.2;gbkey=mRNA;gene=LOC103644366;transcript_id=XM_020544715.2',
                'NC_024459.2\tGnomon\texon\t44256\t44947\t.\t+\t.\tID=exon-XM_020544715.2-1;Parent=rna-XM_020544715.2;Dbxref=GeneID:103644366,Genbank:XM_020544715.2;gbkey=mRNA;gene=LOC103644366;transcript_id=XM_020544715.2',
                'NC_024459.2\tGnomon\texon\t45666\t45803\t.\t+\t.\tID=exon-XM_020544715.2-2;Parent=rna-XM_020544715.2;Dbxref=GeneID:103644366,Genbank:XM_020544715.2;gbkey=mRNA;gene=LOC103644366;transcript_id=XM_020544715.2',
                'NC_024459.2\tGnomon\tCDS\t44258\t44947\t.\t+\t0\tID=cds-XP_020400304.1;Parent=rna-XM_020544715.2;Dbxref=GeneID:103644366,Genbank:XM_020544715.2;Name=XP_020400304.1;gbkey=CDS;gene=LOC103644366;protein_id=XP_020400304.1'
            ].join('\n');

            let parsedData = null;
            let isProcessing = false;
            let loadToken = 0;
            let selectedAttrSet = null;
            let resultHeaders = [];
            let resultRows = [];
            let resultFileName = '';

            function showMsg(el, msg, type) {
                el.innerHTML = '<span class="' + type + '">' + msg + '</span>';
                setTimeout(function () {
                    if (el.innerHTML === '<span class="' + type + '">' + msg + '</span>') el.innerHTML = '';
                }, 8000);
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function escapeHtml(s) {
                if (s === null || s === undefined) return '';
                return String(s).replace(/[&<>"]/g, function (m) {
                    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m] || m;
                });
            }

            function setProgress(pct, stage) {
                pct = Math.max(0, Math.min(100, Math.round(pct)));
                progressBar.style.width = pct + '%';
                progressPct.textContent = pct + '%';
                if (stage) progressStage.textContent = stage;
                progressWrap.style.display = 'block';
            }

            function hideProgress() {
                setTimeout(function () { progressWrap.style.display = 'none'; }, 500);
            }

            function parseAttrs(str) {
                const attrs = {};
                if (!str) return attrs;
                const parts = str.split(';');
                for (let i = 0; i < parts.length; i++) {
                    const t = parts[i].trim();
                    if (!t) continue;
                    const eq = t.indexOf('=');
                    if (eq > 0) {
                        const k = t.slice(0, eq).trim();
                        const v = t.slice(eq + 1).trim();
                        if (k && !(k in attrs)) attrs[k] = v;
                    } else {
                        const m = t.match(/^(\S+)\s+(.*)$/);
                        if (m) {
                            let v = m[2].trim();
                            if (v.length >= 2 && v.charAt(0) === '"' && v.charAt(v.length - 1) === '"') {
                                v = v.slice(1, -1);
                            }
                            if (!(m[1] in attrs)) attrs[m[1]] = v;
                        }
                    }
                }
                return attrs;
            }

            function parseGffAsync(text, token, onProgress, onDone) {
                const lines = text.split(/\r?\n/);
                const total = lines.length;
                const items = [];
                const typeOrder = [];
                const typeSet = new Set();
                const typeAttrs = new Map();
                let i = 0;
                let commentLines = 0;
                let badLines = 0;
                let recordCount = 0;

                function step() {
                    if (token !== loadToken) return;
                    const t0 = performance.now();
                    let n = 0;
                    while (i < total) {
                        const line = lines[i++];
                        n++;
                        if (!line || !line.trim()) continue;
                        if (line.charAt(0) === '#') { commentLines++; continue; }
                        const cols = line.split('\t');
                        if (cols.length < 9) { badLines++; continue; }
                        const type = cols[2].trim();
                        if (!type) { badLines++; continue; }
                        const attrs = parseAttrs(cols[8]);
                        const keys = Object.keys(attrs);

                        let tas = typeAttrs.get(type);
                        if (!tas) { tas = new Set(); typeAttrs.set(type, tas); }
                        for (let k = 0; k < keys.length; k++) tas.add(keys[k]);

                        if (!typeSet.has(type)) {
                            typeSet.add(type);
                            typeOrder.push(type);
                        }
                        items.push({ cols: cols.slice(0, 8), type: type, attrs: attrs });
                        recordCount++;
                        if (n % 3000 === 0 && performance.now() - t0 > 16) break;
                    }
                    onProgress(total === 0 ? 100 : i / total * 100);
                    if (i < total) {
                        setTimeout(step, 0);
                    } else {
                        onDone({
                            items: items,
                            typeOrder: typeOrder,
                            typeAttrs: typeAttrs,
                            commentLines: commentLines,
                            badLines: badLines,
                            recordCount: recordCount
                        });
                    }
                }
                step();
            }

            function getSelectedTypes() {
                const set = new Set();
                typeGrid.querySelectorAll('input.type-cb:checked').forEach(function (b) {
                    set.add(b.value);
                });
                return set;
            }

            function getVisibleAttrs() {
                if (!parsedData) return [];
                const types = getSelectedTypes();
                if (types.size === 0) return [];
                const set = new Set();
                types.forEach(function (t) {
                    const s = parsedData.typeAttrs.get(t);
                    if (s) s.forEach(function (k) { set.add(k); });
                });
                return Array.from(set).sort(function (a, b) { return a < b ? -1 : (a > b ? 1 : 0); });
            }

            function renderTypeGrid(data) {
                typeGrid.innerHTML = '';
                if (!data || data.typeOrder.length === 0) {
                    typeGrid.innerHTML = __i18nT('s1');
                    updateTypeCount();
                    return;
                }
                const list = data.typeOrder.slice().sort();
                list.forEach(function (t) {
                    const label = document.createElement('label');
                    label.style.display = 'inline-flex';
                    label.style.alignItems = 'center';
                    label.style.gap = '6px';
                    label.style.fontWeight = '400';
                    const cb = document.createElement('input');
                    cb.type = 'checkbox';
                    cb.value = t;
                    cb.className = 'type-cb';
                    cb.checked = true;
                    cb.addEventListener('change', function () {
                        updateTypeCount();
                        renderAttrGrid();
                    });
                    const span = document.createElement('span');
                    span.textContent = t;
                    label.appendChild(cb);
                    label.appendChild(span);
                    typeGrid.appendChild(label);
                });
                updateTypeCount();
            }

            function renderAttrGrid() {
                attrGrid.innerHTML = '';
                if (!parsedData) {
                    attrGrid.innerHTML = __i18nT('s2');
                    updateAttrCount();
                    return;
                }
                const types = getSelectedTypes();
                if (types.size === 0) {
                    attrGrid.innerHTML = __i18nT('s3');
                    updateAttrCount();
                    return;
                }
                const visible = getVisibleAttrs();
                if (visible.length === 0) {
                    attrGrid.innerHTML = __i18nT('s4');
                    updateAttrCount();
                    return;
                }
                if (selectedAttrSet === null) {
                    selectedAttrSet = new Set();
                    visible.forEach(function (k) {
                        if (DEFAULT_ATTRS.indexOf(k) >= 0) selectedAttrSet.add(k);
                    });
                }
                visible.forEach(function (k) {
                    const label = document.createElement('label');
                    label.style.display = 'inline-flex';
                    label.style.alignItems = 'center';
                    label.style.gap = '6px';
                    label.style.fontWeight = '400';
                    const cb = document.createElement('input');
                    cb.type = 'checkbox';
                    cb.value = k;
                    cb.className = 'attr-cb';
                    cb.checked = selectedAttrSet.has(k);
                    cb.addEventListener('change', function () {
                        if (cb.checked) selectedAttrSet.add(k);
                        else selectedAttrSet.delete(k);
                        updateAttrCount();
                    });
                    const span = document.createElement('span');
                    span.textContent = k;
                    if (DEFAULT_ATTRS.indexOf(k) >= 0) span.style.fontWeight = '600';
                    label.appendChild(cb);
                    label.appendChild(span);
                    attrGrid.appendChild(label);
                });
                updateAttrCount();
            }

            function updateTypeCount() {
                const boxes = typeGrid.querySelectorAll('input.type-cb');
                let sel = 0;
                boxes.forEach(function (b) { if (b.checked) sel++; });
                typeCount.textContent = window.SITE_I18N.f('054','f2',[sel, boxes.length]);
                updateRunBtn();
            }

            function updateAttrCount() {
                const visible = getVisibleAttrs();
                let sel = 0;
                if (selectedAttrSet) {
                    visible.forEach(function (k) { if (selectedAttrSet.has(k)) sel++; });
                }
                attrCount.textContent = window.SITE_I18N.f('054','f1',[sel, visible.length]);
                updateRunBtn();
            }

            function updateRunBtn() {
                const types = typeGrid.querySelectorAll('input.type-cb:checked').length;
                runBtn.disabled = isProcessing || !parsedData || types === 0;
            }

            function finishLoading(data, filename) {
                parsedData = data;
                resultFileName = filename || '';
                selectedAttrSet = null;
                renderTypeGrid(data);
                renderAttrGrid();
                clearResults();

                let info = __i18nT('s9') + data.recordCount + __i18nT('s10') +
                    data.typeOrder.length + __i18nT('s11');
                if (data.commentLines > 0) info += __i18nT('s12') + data.commentLines + __i18nT('s13');
                if (data.badLines > 0) info += __i18nT('s14') + data.badLines + __i18nT('s15');
                showMsg(msgTip, info, 'success');
                toast(__i18nT('s16') + data.recordCount + __i18nT('s17'));

                setProgress(100, __i18nT('s18'));
                hideProgress();
                updateRunBtn();
            }

            function loadDataFromText(text, filename) {
                if (!text || !text.trim()) {
                    hideProgress();
                    showMsg(msgTip, __i18nT('s19'), 'error');
                    return;
                }
                isProcessing = true;
                runBtn.disabled = true;
                setProgress(0, __i18nT('s20'));
                const token = ++loadToken;

                parseGffAsync(text, token, function (pct) {
                    setProgress(pct, __i18nT('s21') + Math.round(pct) + '%');
                }, function (data) {
                    isProcessing = false;
                    if (token !== loadToken) return;
                    if (!data || data.recordCount === 0) {
                        hideProgress();
                        showMsg(msgTip, __i18nT('s22'), 'error');
                        return;
                    }
                    finishLoading(data, filename);
                });
            }

            function loadFromFile() {
                const file = gffFile.files && gffFile.files[0];
                if (!file) {
                    showMsg(msgTip, __i18nT('s23'), 'error');
                    return;
                }
                if (isProcessing) return;
                isProcessing = true;
                runBtn.disabled = true;
                setProgress(0, __i18nT('s24'));

                const reader = new FileReader();
                reader.onprogress = function (e) {
                    if (e.lengthComputable) {
                        const pct = Math.round(e.loaded / e.total * 100);
                        setProgress(pct, __i18nT('s25') + pct + '%');
                    }
                };
                reader.onload = function (e) {
                    isProcessing = false;
                    setTimeout(function () {
                        loadDataFromText(e.target.result, file.name);
                    }, 60);
                };
                reader.onerror = function () {
                    isProcessing = false;
                    hideProgress();
                    showMsg(msgTip, __i18nT('s26'), 'error');
                };
                reader.readAsText(file);
            }

            function loadFromText() {
                if (isProcessing) return;
                const text = gffText.value;
                if (!text.trim()) {
                    showMsg(msgTip, __i18nT('s27'), 'error');
                    return;
                }
                loadDataFromText(text, '');
            }

            function loadExample() {
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                window.switchInput();
                gffText.value = EXAMPLE;
                loadDataFromText(EXAMPLE, '');
            }

            window.switchInput = function () {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    gffFile.disabled = false;
                    gffText.disabled = true;
                    gffText.value = '';
                } else {
                    gffFile.disabled = true;
                    gffFile.value = '';
                    gffText.disabled = false;
                }
                parsedData = null;
                selectedAttrSet = null;
                typeGrid.innerHTML = __i18nT('s28');
                attrGrid.innerHTML = __i18nT('s29');
                typeCount.textContent = __i18nT('s30');
                attrCount.textContent = __i18nT('s31');
                msgTip.innerHTML = '';
                runMsg.innerHTML = '';
                hideProgress();
                clearResults();
                updateRunBtn();
            };

            function clearResults() {
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                resultHeaders = [];
                resultRows = [];
                previewHead.innerHTML = '';
                previewBody.innerHTML = '';
                resultStats.textContent = '';
                resultMsg.innerHTML = '';
                copyBtn.disabled = true;
                downloadBtn.disabled = true;
            }

            function getSelectedAttrs() {
                const visible = getVisibleAttrs();
                if (!selectedAttrSet) return [];
                return visible.filter(function (k) { return selectedAttrSet.has(k); });
            }

            function doGenerate() {
                if (!parsedData) {
                    showMsg(runMsg, __i18nT('s32'), 'error');
                    return;
                }
                const selectedTypes = getSelectedTypes();
                if (selectedTypes.size === 0) {
                    showMsg(runMsg, __i18nT('s33'), 'error');
                    return;
                }
                const selectedAttrs = getSelectedAttrs();
                const fillValue = fillValueInput.value;

                const headers = GFF_COLS.concat(selectedAttrs);
                const rows = [];
                const items = parsedData.items;
                for (let i = 0; i < items.length; i++) {
                    const it = items[i];
                    if (!selectedTypes.has(it.type)) continue;
                    const row = it.cols.slice();
                    for (let k = 0; k < selectedAttrs.length; k++) {
                        const key = selectedAttrs[k];
                        const v = it.attrs[key];
                        row.push((v === undefined || v === null || v === '') ? fillValue : v);
                    }
                    rows.push(row);
                }

                if (rows.length === 0) {
                    showMsg(runMsg, __i18nT('s34'), 'warn');
                    clearResults();
                    return;
                }

                resultHeaders = headers;
                resultRows = rows;
                renderPreview(headers, rows);

                let detail = __i18nT('s35') + rows.length + __i18nT('s36') + headers.length + __i18nT('s37');
                if (selectedAttrs.length === 0) detail += __i18nT('s38');
                showMsg(runMsg, detail, 'success');
                toast(__i18nT('s39'));
            }

            function renderPreview(headers, rows) {
                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';

                const maxShow = Math.min(rows.length, PREVIEW_LIMIT);
                resultStats.textContent = __i18nT('s40') + rows.length + __i18nT('s41') + headers.length +
                    __i18nT('s42') + maxShow + __i18nT('s43');

                let thead = '<tr>';
                for (let i = 0; i < headers.length; i++) {
                    thead += '<th>' + escapeHtml(headers[i]) + '</th>';
                }
                thead += '</tr>';
                previewHead.innerHTML = thead;

                let tbody = '';
                for (let r = 0; r < maxShow; r++) {
                    tbody += '<tr>';
                    for (let c = 0; c < rows[r].length; c++) {
                        tbody += '<td>' + escapeHtml(rows[r][c]) + '</td>';
                    }
                    tbody += '</tr>';
                }
                previewBody.innerHTML = tbody;

                copyBtn.disabled = false;
                downloadBtn.disabled = false;
                resultMsg.innerHTML = '';
            }

            function formatCell(v, delim) {
                const s = String(v);
                if (delim === ',') {
                    if (s.indexOf(',') >= 0 || s.indexOf('"') >= 0 ||
                        s.indexOf('\n') >= 0 || s.indexOf('\r') >= 0) {
                        return '"' + s.replace(/"/g, '""') + '"';
                    }
                    return s;
                }
                return s.replace(/[\t\r\n]/g, ' ');
            }

            function buildText(delim) {
                if (!resultHeaders.length) return '';
                const lines = [];
                lines.push(resultHeaders.map(function (h) { return formatCell(h, delim); }).join(delim));
                for (let i = 0; i < resultRows.length; i++) {
                    lines.push(resultRows[i].map(function (c) { return formatCell(c, delim); }).join(delim));
                }
                return lines.join('\n');
            }

            function copyResult() {
                if (!resultHeaders.length) {
                    showMsg(resultMsg, __i18nT('s44'), 'error');
                    return;
                }
                const text = buildText('\t');
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).then(function () {
                        showMsg(resultMsg, __i18nT('s45'), 'success');
                        toast(__i18nT('s46'));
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
                    showMsg(resultMsg, __i18nT('s47'), 'success');
                    toast(__i18nT('s48'));
                } catch (e) {
                    showMsg(resultMsg, __i18nT('s49'), 'error');
                }
                document.body.removeChild(ta);
            }

            function downloadResult() {
                if (!resultHeaders.length) {
                    showMsg(resultMsg, __i18nT('s50'), 'error');
                    return;
                }
                const isCsv = outputFormat.value === 'csv';
                const delim = isCsv ? ',' : '\t';
                const text = buildText(delim);
                const ext = isCsv ? 'csv' : 'tsv';
                let baseName = 'gff_expanded';
                if (resultFileName) {
                    baseName = resultFileName.replace(/\.(gff3?|gtf|txt)$/i, '') + '_expanded';
                }
                const filename = baseName + '.' + ext;
                const blob = new Blob(['\uFEFF' + text + '\n'], { type: 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = filename;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(resultMsg, __i18nT('s51') + filename, 'success');
                toast(__i18nT('s52'));
            }

            function setChecked(className, value) {
                const boxes = document.querySelectorAll('input.' + className);
                boxes.forEach(function (b) { b.checked = value; });
            }

            function invertChecked(className) {
                const boxes = document.querySelectorAll('input.' + className);
                boxes.forEach(function (b) { b.checked = !b.checked; });
            }

            gffFile.addEventListener('change', function (e) {
                if (!e.target.files || e.target.files.length === 0) return;
                loadFromFile();
            });

            gffText.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    loadFromText();
                }
            });

            loadBtn.addEventListener('click', function () {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    if (!gffFile.files || gffFile.files.length === 0) {
                        if (gffText.value.trim()) { loadDataFromText(gffText.value, ''); return; }
                        showMsg(msgTip, __i18nT('s53'), 'error');
                        return;
                    }
                    loadFromFile();
                } else {
                    loadFromText();
                }
            });

            exampleBtn.addEventListener('click', loadExample);

            typeAllBtn.addEventListener('click', function () {
                setChecked('type-cb', true);
                updateTypeCount();
                renderAttrGrid();
            });
            typeNoneBtn.addEventListener('click', function () {
                setChecked('type-cb', false);
                updateTypeCount();
                renderAttrGrid();
            });
            typeInvertBtn.addEventListener('click', function () {
                invertChecked('type-cb');
                updateTypeCount();
                renderAttrGrid();
            });

            attrAllBtn.addEventListener('click', function () {
                if (!selectedAttrSet) selectedAttrSet = new Set();
                getVisibleAttrs().forEach(function (k) { selectedAttrSet.add(k); });
                renderAttrGrid();
            });
            attrNoneBtn.addEventListener('click', function () {
                if (!selectedAttrSet) selectedAttrSet = new Set();
                getVisibleAttrs().forEach(function (k) { selectedAttrSet.delete(k); });
                renderAttrGrid();
            });
            attrInvertBtn.addEventListener('click', function () {
                if (!selectedAttrSet) selectedAttrSet = new Set();
                getVisibleAttrs().forEach(function (k) {
                    if (selectedAttrSet.has(k)) selectedAttrSet.delete(k);
                    else selectedAttrSet.add(k);
                });
                renderAttrGrid();
            });

            runBtn.addEventListener('click', doGenerate);
            copyBtn.addEventListener('click', copyResult);
            downloadBtn.addEventListener('click', downloadResult);

            outputFormat.addEventListener('change', function () {
                if (resultHeaders.length) {
                    resultMsg.innerHTML = '';
                }
            });

            window.switchInput();
            updateTypeCount();
            updateAttrCount();
            updateRunBtn();
            clearResults();
        })();
