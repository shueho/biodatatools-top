/* 043 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["043"] = { zh: {"s1":"<span class=\"empty-hint\">未从属性列中解析到任何字段</span>","s2":"已选 ","s3":" / 共 ","s4":" 个属性","s5":"❌ 未解析到有效的GFF数据行（第9列属性缺失或格式不符）","s6":"✅ 已解析 ","s7":" 条数据行、","s8":" 条注释行，共发现 ","s9":" 个属性","s10":"（跳过 ","s11":" 行格式异常）","s12":"已解析 ","s13":" 条数据行","s14":"解析完成","s15":"❌ 内容为空，请选择文件或粘贴GFF内容","s16":"解析数据...","s17":"解析数据: ","s18":"❌ 请选择文件","s19":"读取文件...","s20":"读取文件: ","s21":"文件读取完成","s22":"❌ 文件读取失败","s23":"❌ 请粘贴GFF内容","s24":"❌ 请先导入GFF文件","s25":"❌ 请至少勾选一个要保留的属性","s26":"简化数据...","s27":"简化数据: ","s28":"简化完成","s29":"⚠️ 没有可输出的数据行","s30":"结果为空","s31":"✅ 简化完成：保留 ","s32":" 个属性，输出 ","s33":" 条数据行","s34":"、","s35":" 条注释行","s36":"（补充默认值 ","s37":" 处）","s38":"简化完成","s39":"\n...（预览已截断，复制或导出可获取完整内容）","s40":"（","s41":" 条数据行","s42":" 条注释行","s43":"，保留属性：","s44":"、","s45":"）","s46":"❌ 无结果可复制","s47":"✅ 已复制结果","s48":"已复制","s49":"✅ 已复制结果","s50":"已复制","s51":"❌ 复制失败，请手动复制","s52":"❌ 无结果可导出","s53":"✅ 已导出 ","s54":"已导出","s55":"<span class=\"empty-hint\">请先导入GFF文件</span>","s56":"0个属性","s57":"❌ 请选择文件或粘贴数据"}, en: {"s1":"<span class=\"empty-hint\">No attribute fields were parsed from column 9.</span>","s2":"Selected ","s3":" / ","s4":" attributes","s5":"❌ No valid GFF data rows were parsed (column 9 missing or malformed).","s6":"✅ Parsed ","s7":" data rows and ","s8":" comment lines, with ","s9":" distinct attributes.","s10":" (Skipped ","s11":" malformed rows.)","s12":"Parsed ","s13":" data rows","s14":"Parsing complete","s15":"❌ The content is empty. Please choose a file or paste GFF/GTF content.","s16":"Parsing data...","s17":"Parsing data: ","s18":"❌ Please select a file.","s19":"Reading file...","s20":"Reading file: ","s21":"File read complete","s22":"❌ Failed to read the file.","s23":"❌ Please paste GFF/GTF content.","s24":"❌ Please import a GFF/GTF file first.","s25":"❌ Please select at least one attribute to keep.","s26":"Simplifying data...","s27":"Simplifying data: ","s28":"Simplification complete","s29":"⚠️ No data rows to output.","s30":"Empty result","s31":"✅ Simplification complete: kept ","s32":" attributes and output ","s33":" data rows","s34":" and ","s35":" comment lines","s36":" (filled ","s37":" missing values)","s38":"Simplification complete","s39":"\n... (Preview truncated. Copy or download to get the full content.)","s40":"(","s41":" data rows","s42":" comment lines","s43":"; retained attributes: ","s44":", ","s45":")","s46":"❌ No result to copy.","s47":"✅ Result copied.","s48":"Copied","s49":"✅ Result copied.","s50":"Copied","s51":"❌ Copy failed. Please copy manually.","s52":"❌ No result to download.","s53":"✅ Downloaded ","s54":"Downloaded","s55":"<span class=\"empty-hint\">Please import a GFF/GTF file first</span>","s56":"0 attributes","s57":"❌ Please choose a file or paste data."} };
/* 043.GFF_simplify.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "043");
(function () {
            'use strict';

            const gffFile = document.getElementById('gffFile');
            const gffText = document.getElementById('gffText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');

            const attrGrid = document.getElementById('attrGrid');
            const attrCount = document.getElementById('attrCount');
            const selectAllBtn = document.getElementById('selectAllBtn');
            const selectNoneBtn = document.getElementById('selectNoneBtn');
            const selectDefaultBtn = document.getElementById('selectDefaultBtn');
            const defaultValInput = document.getElementById('defaultVal');
            const keepHeader = document.getElementById('keepHeader');
            const runBtn = document.getElementById('runBtn');
            const runMsg = document.getElementById('runMsg');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultBox = document.getElementById('resultBox');
            const resultStats = document.getElementById('resultStats');
            const copyBtn = document.getElementById('copyBtn');
            const downloadBtn = document.getElementById('downloadBtn');
            const resultMsg = document.getElementById('resultMsg');

            const DEFAULT_KEYS = ['ID', 'Parent', 'gene'];

            const EXAMPLE = [
                '##gff-version 3',
                '#!gff-spec-version 1.21',
                '#!processor NCBI annotwriter',
                '#!genome-build B73 RefGen_v4',
                '##sequence-region NC_024459.2 1 307041717',
                '##species https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=4577',
                'NC_024459.2\tRefSeq\tregion\t1\t307041717\t.\t+\t.\tID=NC_024459.2:1..307041717;Dbxref=taxon:4577;Name=1;chromosome=1;country=USA;cultivar=B73;gbkey=Src;genome=chromosome;mol_type=genomic DNA;tissue-type=seedling',
                'NC_024459.2\tGnomon\tgene\t44256\t49832\t.\t+\t.\tID=gene-LOC103644366;Dbxref=GeneID:103644366;Name=LOC103644366;gbkey=Gene;gene=LOC103644366;gene_biotype=protein_coding',
                'NC_024459.2\tGnomon\tmRNA\t44256\t49832\t.\t+\t.\tID=rna-XM_020544715.2;Parent=gene-LOC103644366;Dbxref=GeneID:103644366,Genbank:XM_020544715.2;Name=XM_020544715.2;gbkey=mRNA;gene=LOC103644366;model_evidence=Supporting evidence includes similarity to: 2 mRNAs%2C 6 ESTs%2C 1 Protein%2C 11 long SRA reads%2C and 100%25 coverage of the annotated genomic feature by RNAseq alignments%2C including 204 samples with support for all annotated introns;product=uncharacterized LOC103644366%2C transcript variant X1;transcript_id=XM_020544715.2',
                'NC_024459.2\tGnomon\texon\t44256\t44947\t.\t+\t.\tID=exon-XM_020544715.2-1;Parent=rna-XM_020544715.2;Dbxref=GeneID:103644366,Genbank:XM_020544715.2;gbkey=mRNA;gene=LOC103644366;product=uncharacterized LOC103644366%2C transcript variant X1;transcript_id=XM_020544715.2',
                'NC_024459.2\tGnomon\texon\t45666\t45803\t.\t+\t.\tID=exon-XM_020544715.2-2;Parent=rna-XM_020544715.2;Dbxref=GeneID:103644366,Genbank:XM_020544715.2;gbkey=mRNA;gene=LOC103644366;product=uncharacterized LOC103644366%2C transcript variant X1;transcript_id=XM_020544715.2',
                'NC_024459.2\tGnomon\tCDS\t44258\t44947\t.\t+\t0\tID=cds-XP_020400304.1;Parent=rna-XM_020544715.2;Dbxref=GeneID:103644366,Genbank:XM_020544715.2;Name=XP_020400304.1;gbkey=CDS;gene=LOC103644366;protein_id=XP_020400304.1'
            ].join('\n');

            let parsedData = null;
            let currentFileName = '';
            let currentResultText = '';
            let isProcessing = false;

            function makeProgressController(wrapId, barId, stageId, pctId) {
                const wrap = document.getElementById(wrapId);
                const bar = document.getElementById(barId);
                const stageEl = document.getElementById(stageId);
                const pctEl = document.getElementById(pctId);
                const ctl = {
                    show: function (stage) {
                        wrap.style.display = 'block';
                        ctl.set(0, stage);
                    },
                    set: function (pct, stage) {
                        pct = Math.max(0, Math.min(100, Math.round(pct)));
                        bar.style.width = pct + '%';
                        pctEl.textContent = pct + '%';
                        if (stage) stageEl.textContent = stage;
                    },
                    hide: function () {
                        wrap.style.display = 'none';
                    }
                };
                return ctl;
            }

            const importProgress = makeProgressController(
                'progressWrap', 'progressBar', 'progressStage', 'progressPct');
            const simplifyProgress = makeProgressController(
                'simplifyProgressWrap', 'simplifyProgressBar',
                'simplifyProgressStage', 'simplifyProgressPct');

            function showMsg(el, msg, type) {
                el.innerHTML = '<span class="' + type + '">' + msg + '</span>';
                setTimeout(function () {
                    if (el.innerHTML === '<span class="' + type + '">' + msg + '</span>') el.innerHTML = '';
                }, 6000);
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function parseAttributes(str) {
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
                            const k = m[1];
                            let v = m[2].trim();
                            if (v.length >= 2 && v.charAt(0) === '"' && v.charAt(v.length - 1) === '"') {
                                v = v.slice(1, -1);
                            }
                            if (k && !(k in attrs)) attrs[k] = v;
                        }
                    }
                }
                return attrs;
            }

            function parseGFFAsync(text, onProgress, onDone) {
                const items = [];
                const attrOrder = [];
                const attrSet = new Set();
                let headerCount = 0;
                let recordCount = 0;
                let badCount = 0;

                const totalLen = text.length;
                let pos = 0;

                function step() {
                    const start = performance.now();
                    let linesInChunk = 0;

                    while (pos < totalLen) {
                        let next = text.indexOf('\n', pos);
                        if (next === -1) next = totalLen;
                        let line = text.slice(pos, next);
                        if (line.charCodeAt(line.length - 1) === 13) line = line.slice(0, -1);
                        pos = next + 1;
                        linesInChunk++;

                        if (!line.trim()) continue;

                        if (line.charAt(0) === '#') {
                            items.push({ kind: 'header', text: line });
                            headerCount++;
                            continue;
                        }

                        const cols = line.split('\t');
                        if (cols.length < 9) { badCount++; continue; }

                        const attrs = parseAttributes(cols.slice(8).join('\t'));
                        for (const k in attrs) {
                            if (!attrSet.has(k)) { attrSet.add(k); attrOrder.push(k); }
                        }
                        items.push({ kind: 'record', cols: cols.slice(0, 8), attrs: attrs });
                        recordCount++;

                        if (linesInChunk % 2000 === 0 && performance.now() - start > 16) {
                            break;
                        }
                    }

                    const pct = totalLen === 0 ? 100 : Math.round(pos / totalLen * 100);
                    onProgress(pct);

                    if (pos < totalLen) {
                        setTimeout(step, 0);
                    } else {
                        onDone({
                            items: items,
                            attrOrder: attrOrder,
                            attrSet: attrSet,
                            headerCount: headerCount,
                            recordCount: recordCount,
                            badCount: badCount
                        });
                    }
                }

                step();
            }

            function renderAttrGrid(parsed) {
                attrGrid.innerHTML = '';

                const allKeys = [];
                function addKey(k) {
                    if (allKeys.indexOf(k) === -1) allKeys.push(k);
                }
                DEFAULT_KEYS.forEach(addKey);
                parsed.attrOrder.forEach(addKey);

                if (allKeys.length === 0) {
                    attrGrid.innerHTML = __i18nT('s1');
                    updateAttrCount();
                    return;
                }

                allKeys.forEach(function (k) {
                    const label = document.createElement('label');
                    label.style.display = 'inline-flex';
                    label.style.alignItems = 'center';
                    label.style.gap = '6px';
                    label.style.fontWeight = '400';

                    const cb = document.createElement('input');
                    cb.type = 'checkbox';
                    cb.value = k;
                    cb.className = 'attr-cb';
                    cb.checked = DEFAULT_KEYS.indexOf(k) >= 0;
                    cb.addEventListener('change', updateAttrCount);

                    const span = document.createElement('span');
                    span.textContent = k;
                    if (DEFAULT_KEYS.indexOf(k) >= 0) span.style.fontWeight = '600';

                    label.appendChild(cb);
                    label.appendChild(span);
                    attrGrid.appendChild(label);
                });

                updateAttrCount();
            }

            function updateAttrCount() {
                const boxes = attrGrid.querySelectorAll('input.attr-cb');
                const total = boxes.length;
                let sel = 0;
                boxes.forEach(function (b) { if (b.checked) sel++; });
                attrCount.textContent = __i18nT('s2') + sel + __i18nT('s3') + total + __i18nT('s4');
                runBtn.disabled = isProcessing || !(parsedData && sel > 0);
            }

            function setCheckedByKeys(keys) {
                const boxes = attrGrid.querySelectorAll('input.attr-cb');
                boxes.forEach(function (b) {
                    b.checked = keys.indexOf(b.value) >= 0;
                });
                updateAttrCount();
            }

            function finishLoading(parsed, filename) {
                if (parsed.recordCount === 0) {
                    importProgress.hide();
                    showMsg(msgTip, __i18nT('s5'), 'error');
                    return;
                }

                parsedData = parsed;
                currentFileName = filename || '';

                renderAttrGrid(parsed);
                clearResults();

                let info = __i18nT('s6') + parsed.recordCount + __i18nT('s7') +
                    parsed.headerCount + __i18nT('s8') + parsed.attrSet.size + __i18nT('s9');
                if (parsed.badCount > 0) {
                    info += __i18nT('s10') + parsed.badCount + __i18nT('s11');
                }
                showMsg(msgTip, info, 'success');
                toast(__i18nT('s12') + parsed.recordCount + __i18nT('s13'));

                importProgress.set(100, __i18nT('s14'));
                setTimeout(function () { importProgress.hide(); }, 600);
            }

            function loadDataFromText(text, filename) {
                if (!text || !text.trim()) {
                    importProgress.hide();
                    showMsg(msgTip, __i18nT('s15'), 'error');
                    return;
                }
                isProcessing = true;
                runBtn.disabled = true;
                importProgress.show(__i18nT('s16'));

                parseGFFAsync(
                    text,
                    function (pct) {
                        importProgress.set(pct, __i18nT('s17') + pct + '%');
                    },
                    function (parsed) {
                        isProcessing = false;
                        finishLoading(parsed, filename);
                        updateAttrCount();
                    }
                );
            }

            function loadFromFile() {
                const file = gffFile.files && gffFile.files[0];
                if (!file) {
                    showMsg(msgTip, __i18nT('s18'), 'error');
                    return;
                }
                if (isProcessing) return;
                isProcessing = true;
                runBtn.disabled = true;
                importProgress.show(__i18nT('s19'));

                const reader = new FileReader();

                reader.onprogress = function (e) {
                    if (e.lengthComputable) {
                        const pct = Math.round(e.loaded / e.total * 100);
                        importProgress.set(pct, __i18nT('s20') + pct + '%');
                    }
                };

                reader.onload = function (e) {
                    importProgress.set(100, __i18nT('s21'));
                    isProcessing = false;
                    setTimeout(function () {
                        loadDataFromText(e.target.result, file.name);
                    }, 80);
                };

                reader.onerror = function () {
                    isProcessing = false;
                    importProgress.hide();
                    showMsg(msgTip, __i18nT('s22'), 'error');
                };

                reader.readAsText(file);
            }

            function loadFromText() {
                if (isProcessing) return;
                const text = gffText.value;
                if (!text.trim()) {
                    showMsg(msgTip, __i18nT('s23'), 'error');
                    return;
                }
                loadDataFromText(text, '');
            }

            function loadExample() {
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                switchInput();
                gffText.value = EXAMPLE;
                loadDataFromText(EXAMPLE, '');
            }

            function getSelectedKeys() {
                const boxes = attrGrid.querySelectorAll('input.attr-cb:checked');
                const keys = [];
                boxes.forEach(function (b) { keys.push(b.value); });
                return keys;
            }

            function getMissingMode() {
                return document.querySelector('input[name="missingMode"]:checked').value;
            }

            function doSimplify() {
                if (isProcessing) return;
                if (!parsedData) {
                    showMsg(runMsg, __i18nT('s24'), 'error');
                    return;
                }

                const keys = getSelectedKeys();
                if (keys.length === 0) {
                    showMsg(runMsg, __i18nT('s25'), 'error');
                    return;
                }

                const mode = getMissingMode();
                const defVal = defaultValInput.value || 'None';
                const withHeader = keepHeader.checked;

                const items = parsedData.items;
                const total = items.length;

                const outLines = [];
                let filledCount = 0;
                let recordOutCount = 0;
                let idx = 0;

                isProcessing = true;
                runBtn.disabled = true;
                runMsg.innerHTML = '';
                simplifyProgress.show(__i18nT('s26'));

                function step() {
                    const start = performance.now();
                    let n = 0;

                    while (idx < total) {
                        const item = items[idx++];
                        n++;

                        if (item.kind === 'header') {
                            if (withHeader) outLines.push(item.text);
                            continue;
                        }

                        const rec = item;
                        const parts = [];

                        if (mode === 'skip') {
                            for (let j = 0; j < keys.length; j++) {
                                const k = keys[j];
                                const v = rec.attrs[k];
                                if (v === undefined || v === null || v === '') continue;
                                parts.push(k + '=' + v);
                            }
                        } else {
                            for (let j = 0; j < keys.length; j++) {
                                const k = keys[j];
                                let v = rec.attrs[k];
                                if (v === undefined || v === null || v === '') {
                                    v = defVal;
                                    filledCount++;
                                }
                                parts.push(k + '=' + v);
                            }
                        }

                        outLines.push(rec.cols.join('\t') + '\t' + parts.join(';'));
                        recordOutCount++;

                        if (n % 2000 === 0 && performance.now() - start > 16) break;
                    }

                    const pct = total === 0 ? 100 : Math.round(idx / total * 100);
                    simplifyProgress.set(pct, __i18nT('s27') + pct + '%');

                    if (idx < total) {
                        setTimeout(step, 0);
                    } else {
                        simplifyProgress.set(100, __i18nT('s28'));
                        setTimeout(function () { simplifyProgress.hide(); }, 600);
                        isProcessing = false;
                        finishSimplify(outLines, keys,
                            withHeader ? parsedData.headerCount : 0,
                            recordOutCount, filledCount, mode);
                    }
                }

                step();
            }

            function finishSimplify(outLines, keys, headerCount, recordOutCount,
                                   filledCount, mode) {
                if (recordOutCount === 0) {
                    showMsg(runMsg, __i18nT('s29'), 'warn');
                    toast(__i18nT('s30'));
                    updateAttrCount();
                    return;
                }

                currentResultText = outLines.join('\n') + '\n';
                renderResult(outLines, keys, headerCount, recordOutCount);

                let detail = __i18nT('s31') + keys.length + __i18nT('s32') +
                    recordOutCount + __i18nT('s33');
                if (headerCount > 0) detail += __i18nT('s34') + headerCount + __i18nT('s35');
                if (mode === 'fill') {
                    detail += __i18nT('s36') + filledCount + __i18nT('s37');
                }
                showMsg(runMsg, detail, 'success');
                toast(__i18nT('s38'));
                updateAttrCount();
            }

            function renderResult(outLines, keys, headerCount, dataCount) {
                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';

                const maxShow = 1000;
                let preview = outLines.slice(0, maxShow).join('\n');
                if (outLines.length > maxShow) {
                    preview += __i18nT('s39');
                }
                resultBox.textContent = preview;

                resultStats.textContent = __i18nT('s40') + dataCount + __i18nT('s41') +
                    (headerCount > 0 ? ' + ' + headerCount + __i18nT('s42') : '') +
                    __i18nT('s43') + keys.join(__i18nT('s44')) + __i18nT('s45');

                copyBtn.disabled = false;
                downloadBtn.disabled = false;
                resultMsg.innerHTML = '';
            }

            function clearResults() {
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                resultBox.textContent = '';
                resultStats.textContent = '';
                copyBtn.disabled = true;
                downloadBtn.disabled = true;
                resultMsg.innerHTML = '';
                currentResultText = '';
            }

            function copyResult() {
                if (!currentResultText) {
                    showMsg(resultMsg, __i18nT('s46'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(currentResultText).then(function () {
                        showMsg(resultMsg, __i18nT('s47'), 'success');
                        toast(__i18nT('s48'));
                    }).catch(function () {
                        fallbackCopy(currentResultText);
                    });
                } else {
                    fallbackCopy(currentResultText);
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
                    showMsg(resultMsg, __i18nT('s49'), 'success');
                    toast(__i18nT('s50'));
                } catch (e) {
                    showMsg(resultMsg, __i18nT('s51'), 'error');
                }
                document.body.removeChild(ta);
            }

            function downloadResult() {
                if (!currentResultText) {
                    showMsg(resultMsg, __i18nT('s52'), 'error');
                    return;
                }
                let filename = 'simplified.gff';
                if (currentFileName) {
                    filename = 'simp_' + currentFileName.replace(/\.(gff3?|gtf|txt)$/i, '') + '.gff';
                }
                const blob = new Blob([currentResultText], { type: 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = filename;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(resultMsg, __i18nT('s53') + filename, 'success');
                toast(__i18nT('s54'));
            }

            function onMissingModeChange() {
                defaultValInput.disabled = (getMissingMode() !== 'fill');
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
                currentFileName = '';
                attrGrid.innerHTML = __i18nT('s55');
                attrCount.textContent = __i18nT('s56');
                runBtn.disabled = true;
                msgTip.innerHTML = '';
                runMsg.innerHTML = '';
                importProgress.hide();
                simplifyProgress.hide();
                clearResults();
            };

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
                        if (gffText.value.trim()) { loadFromText(); return; }
                        showMsg(msgTip, __i18nT('s57'), 'error');
                        return;
                    }
                    loadFromFile();
                } else {
                    loadFromText();
                }
            });

            exampleBtn.addEventListener('click', loadExample);

            selectAllBtn.addEventListener('click', function () {
                const boxes = attrGrid.querySelectorAll('input.attr-cb');
                if (boxes.length === 0) return;
                boxes.forEach(function (b) { b.checked = true; });
                updateAttrCount();
            });

            selectNoneBtn.addEventListener('click', function () {
                const boxes = attrGrid.querySelectorAll('input.attr-cb');
                if (boxes.length === 0) return;
                boxes.forEach(function (b) { b.checked = false; });
                updateAttrCount();
            });

            selectDefaultBtn.addEventListener('click', function () {
                const boxes = attrGrid.querySelectorAll('input.attr-cb');
                if (boxes.length === 0) return;
                setCheckedByKeys(DEFAULT_KEYS);
            });

            document.querySelectorAll('input[name="missingMode"]').forEach(function (r) {
                r.addEventListener('change', onMissingModeChange);
            });

            runBtn.addEventListener('click', doSimplify);
            copyBtn.addEventListener('click', copyResult);
            downloadBtn.addEventListener('click', downloadResult);

            switchInput();
            onMissingModeChange();
            emptyResult.style.display = 'block';
            resultArea.style.display = 'none';
            runBtn.disabled = true;
            copyBtn.disabled = true;
            downloadBtn.disabled = true;
        })();
