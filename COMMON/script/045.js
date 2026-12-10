/* 045 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["045"] = { zh: {"s1":"<span class=\"empty-hint\">未解析到任何染色体</span>","s2":"<span class=\"empty-hint\">未解析到任何特征类型</span>","s3":"❌ 未解析到有效GFF数据行（需至少有1条数据行）。","s4":"✅ 已解析 ","s5":" 条染色体、","s6":" 行记录，","s7":" 种特征类型","s8":"，","s9":" 条注释行","s10":"（跳过 ","s11":" 行异常）","s12":"已解析 ","s13":" 行记录","s14":"解析完成","s15":"❌ 内容为空，请选择文件或粘贴GFF内容。","s16":"解析数据...","s17":"解析数据: ","s18":"❌ 请选择文件。","s19":"读取文件...","s20":"读取文件: ","s21":"文件读取完成","s22":"❌ 文件读取失败。","s23":"❌ 请粘贴GFF内容。","s24":"❌ 请先导入GFF文件。","s25":"❌ 请至少选择一条染色体。","s26":"❌ 请至少选择一种特征类型。","s27":"筛选中...","s28":"筛选中: ","s29":"筛选完成","s30":"⚠️ 按当前条件筛选后没有任何记录被保留。","s31":"结果为空","s32":"✅ 筛选完成：保留 ","s33":" 行记录","s34":"，含 ","s35":" 条注释行（保持原位置）","s36":"筛选完成","s37":"\n...（预览已截断，复制或导出可获取完整内容）","s38":"（保留 ","s39":" 行记录","s40":"，含 ","s41":" 条注释行","s42":"）","s43":"❌ 无内容可复制","s44":"✅ 已复制","s45":"已复制","s46":"✅ 已复制","s47":"已复制","s48":"❌ 复制失败，请手动复制","s49":"❌ 无结果可导出","s50":"✅ 已导出 ","s51":"已导出","s52":"<span class=\"empty-hint\">请先导入GFF文件</span>","s53":"<span class=\"empty-hint\">请先导入GFF文件</span>","s54":"0条","s55":"0种","s56":"❌ 请选择文件或粘贴数据。","s57":"已选 ","s58":" / 共 ","s59":" 条","s60":"已选 "}, en: {"s1":"<span class=\"empty-hint\">No chromosomes were parsed</span>","s2":"<span class=\"empty-hint\">No feature types were parsed</span>","s3":"❌ No valid GFF data lines were parsed (at least one data line is required).","s4":"✅ Parsed ","s5":" chromosomes, ","s6":" records, ","s7":" feature types","s8":", ","s9":" comment lines","s10":" (skipped ","s11":" malformed lines)","s12":"Parsed ","s13":" records","s14":"Parse complete","s15":"❌ Content is empty. Please choose a file or paste GFF content.","s16":"Parsing data...","s17":"Parsing data: ","s18":"❌ Please select a file.","s19":"Reading file...","s20":"Reading file: ","s21":"File read complete","s22":"❌ Failed to read file.","s23":"❌ Please paste GFF content.","s24":"❌ Please import a GFF file first.","s25":"❌ Please select at least one chromosome.","s26":"❌ Please select at least one feature type.","s27":"Filtering...","s28":"Filtering: ","s29":"Filter complete","s30":"⚠️ No records were kept with the current selection.","s31":"Empty result","s32":"✅ Filter complete: kept ","s33":" records","s34":", including ","s35":" comment lines (in original position)","s36":"Filter complete","s37":"\n... (preview truncated; copy or export to get the full content)","s38":"(kept ","s39":" records","s40":", including ","s41":" comment lines","s42":")","s43":"❌ Nothing to copy","s44":"✅ Copied","s45":"Copied","s46":"✅ Copied","s47":"Copied","s48":"❌ Copy failed, please copy manually","s49":"❌ Nothing to export","s50":"✅ Exported ","s51":"Exported","s52":"<span class=\"empty-hint\">Please import a GFF file first</span>","s53":"<span class=\"empty-hint\">Please import a GFF file first</span>","s54":"0","s55":"0","s56":"❌ Please choose a file or paste data.","s57":"Selected ","s58":" / ","s59":"Selected ","s60":" / "} };
window.__SITE_I18N_FMT = window.__SITE_I18N_FMT || {};
window.__SITE_I18N_FMT["045"] = {"f1":{"zh":"已选 {{0}} / 共 {{1}} 种","en":"Selected {{0}} / {{1}}"}};
/* 045.GFF_filter.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "045");
(function () {
            'use strict';

            const gffFile = document.getElementById('gffFile');
            const gffText = document.getElementById('gffText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');

            const progressWrap = document.getElementById('progressWrap');
            const progressBar = document.getElementById('progressBar');
            const progressStage = document.getElementById('progressStage');
            const progressPct = document.getElementById('progressPct');

            const keepHeader = document.getElementById('keepHeader');

            const chromGrid = document.getElementById('chromGrid');
            const chromCount = document.getElementById('chromCount');
            const selectAllChromBtn = document.getElementById('selectAllChromBtn');
            const selectNoneChromBtn = document.getElementById('selectNoneChromBtn');

            const featureGrid = document.getElementById('featureGrid');
            const featureCount = document.getElementById('featureCount');
            const selectAllFeatureBtn = document.getElementById('selectAllFeatureBtn');
            const selectNoneFeatureBtn = document.getElementById('selectNoneFeatureBtn');

            const runBtn = document.getElementById('runBtn');
            const runMsg = document.getElementById('runMsg');

            const filterProgressWrap = document.getElementById('filterProgressWrap');
            const filterProgressBar = document.getElementById('filterProgressBar');
            const filterProgressStage = document.getElementById('filterProgressStage');
            const filterProgressPct = document.getElementById('filterProgressPct');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultBox = document.getElementById('resultBox');
            const resultStats = document.getElementById('resultStats');
            const copyBtn = document.getElementById('copyBtn');
            const downloadBtn = document.getElementById('downloadBtn');
            const resultMsg = document.getElementById('resultMsg');

            const EXAMPLE = [
                '##gff-version 3',
                '#!gff-spec-version 1.21',
                '#!processor NCBI annotwriter',
                '##sequence-region NC_024459.2 1 3000000',
                'NC_024459.2\tRefSeq\tregion\t1\t3000000\t.\t+\t.\tID=NC_024459.2:1..3000000',
                'NC_024459.2\tGnomon\tgene\t10000\t50000\t.\t+\t.\tID=gene-A;gene=LOCA',
                'NC_024459.2\tGnomon\tmRNA\t10000\t50000\t.\t+\t.\tID=rna-A1;Parent=gene-A',
                'NC_024459.2\tGnomon\tCDS\t12000\t20000\t.\t+\t0\tID=cds-A1;Parent=rna-A1',
                'NC_024459.2\tGnomon\tCDS\t30000\t48000\t.\t+\t0\tID=cds-A2;Parent=rna-A1',
                'NC_024459.2\tGnomon\texon\t12000\t20000\t.\t+\t.\tID=exon-A1-1;Parent=rna-A1',
                'NC_024459.2\tGnomon\texon\t30000\t48000\t.\t+\t.\tID=exon-A1-2;Parent=rna-A1',
                'NC_024459.2\tGnomon\tgene\t80000\t120000\t.\t+\t.\tID=gene-B;gene=LOCB',
                'NC_024459.2\tGnomon\tmRNA\t80000\t120000\t.\t+\t.\tID=rna-B1;Parent=gene-B',
                'NC_024459.2\tGnomon\tCDS\t80000\t120000\t.\t+\t0\tID=cds-B1;Parent=rna-B1',
                'NC_024459.2\tGnomon\tgene\t150000\t200000\t.\t-\t.\tID=gene-C;gene=LOCC',
                'NC_024459.2\tGnomon\tmRNA\t150000\t200000\t.\t-\t.\tID=rna-C1;Parent=gene-C',
                'NC_024459.2\tGnomon\tCDS\t150000\t200000\t.\t-\t0\tID=cds-C1;Parent=rna-C1',
                'NC_024459.2\tGnomon\tgene\t220000\t260000\t.\t+\t.\tID=gene-D;gene=LOCD',
                'NC_024459.2\tGnomon\tmRNA\t220000\t260000\t.\t+\t.\tID=rna-D1;Parent=gene-D',
                'NC_024459.2\tGnomon\tCDS\t220000\t260000\t.\t+\t0\tID=cds-D1;Parent=rna-D1',
                '###',
                'NC_024541.2\tRefSeq\tregion\t1\t2000000\t.\t+\t.\tID=NC_024541.2:1..2000000',
                'NC_024541.2\tGnomon\tgene\t5000\t40000\t.\t+\t.\tID=gene-X;gene=LOCX',
                'NC_024541.2\tGnomon\tmRNA\t5000\t40000\t.\t+\t.\tID=rna-X1;Parent=gene-X',
                'NC_024541.2\tGnomon\tCDS\t5000\t40000\t.\t+\t0\tID=cds-X1;Parent=rna-X1',
                'NC_024541.2\tGnomon\tgene\t300000\t350000\t.\t-\t.\tID=gene-Y;gene=LOCY',
                'NC_024541.2\tGnomon\tmRNA\t300000\t350000\t.\t-\t.\tID=rna-Y1;Parent=gene-Y',
                'NC_024541.2\tGnomon\tCDS\t300000\t350000\t.\t-\t0\tID=cds-Y1;Parent=rna-Y1'
            ].join('\n');

            let parsedData = null;
            let currentFileName = '';
            let isProcessing = false;
            let currentResultText = '';

            function makeProgressController(wrap, bar, stageEl, pctEl) {
                return {
                    show: function (stage) {
                        wrap.style.display = 'block';
                        this.set(0, stage);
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
            }

            const importProgress = makeProgressController(
                progressWrap, progressBar, progressStage, progressPct);
            const filterProgress = makeProgressController(
                filterProgressWrap, filterProgressBar, filterProgressStage, filterProgressPct);

            function showMsg(el, msg, type) {
                el.innerHTML = '<span class="' + type + '">' + msg + '</span>';
                setTimeout(function () {
                    if (el.innerHTML === '<span class="' + type + '">' + msg + '</span>') el.innerHTML = '';
                }, 8000);
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function parseGFFAsync(text, onProgress, onDone) {
                const items = [];
                const chromSet = new Set();
                const featureSet = new Set();
                let headerCount = 0;
                let recordCount = 0;
                let badLines = 0;

                let pos = 0;
                const totalLen = text.length;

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
                            items.push({ kind: 'header', raw: line });
                            headerCount++;
                            continue;
                        }

                        const cols = line.split('\t');
                        if (cols.length < 9) { badLines++; continue; }

                        const chromId = cols[0].trim();
                        const type = cols[2].trim();

                        if (!chromId || !type) { badLines++; continue; }

                        chromSet.add(chromId);
                        featureSet.add(type);
                        items.push({ kind: 'record', chrom: chromId, type: type, raw: line });
                        recordCount++;

                        if (linesInChunk % 2000 === 0 && performance.now() - start > 16) break;
                    }

                    onProgress(Math.round(pos / totalLen * 100));

                    if (pos < totalLen) {
                        setTimeout(step, 0);
                    } else {
                        onDone({
                            items: items,
                            chromosomes: Array.from(chromSet).sort(),
                            featureTypes: Array.from(featureSet).sort(),
                            headerCount: headerCount,
                            recordCount: recordCount,
                            badLines: badLines
                        });
                    }
                }

                step();
            }

            function renderChromGrid(parsed) {
                chromGrid.innerHTML = '';
                if (!parsed || parsed.chromosomes.length === 0) {
                    chromGrid.innerHTML = __i18nT('s1');
                    updateCounts();
                    return;
                }
                parsed.chromosomes.forEach(function (chrom) {
                    const label = document.createElement('label');
                    label.style.display = 'inline-flex';
                    label.style.alignItems = 'center';
                    label.style.gap = '6px';
                    label.style.fontWeight = '400';

                    const cb = document.createElement('input');
                    cb.type = 'checkbox';
                    cb.value = chrom;
                    cb.className = 'chrom-cb';
                    cb.checked = true;
                    cb.addEventListener('change', updateCounts);

                    const span = document.createElement('span');
                    span.textContent = chrom;

                    label.appendChild(cb);
                    label.appendChild(span);
                    chromGrid.appendChild(label);
                });
                updateCounts();
            }

            function renderFeatureGrid(parsed) {
                featureGrid.innerHTML = '';
                if (!parsed || parsed.featureTypes.length === 0) {
                    featureGrid.innerHTML = __i18nT('s2');
                    updateCounts();
                    return;
                }
                parsed.featureTypes.forEach(function (type) {
                    const label = document.createElement('label');
                    label.style.display = 'inline-flex';
                    label.style.alignItems = 'center';
                    label.style.gap = '6px';
                    label.style.fontWeight = '400';

                    const cb = document.createElement('input');
                    cb.type = 'checkbox';
                    cb.value = type;
                    cb.className = 'feature-cb';
                    cb.checked = true;
                    cb.addEventListener('change', updateCounts);

                    const span = document.createElement('span');
                    span.textContent = type;

                    label.appendChild(cb);
                    label.appendChild(span);
                    featureGrid.appendChild(label);
                });
                updateCounts();
            }

            function updateCounts() {
                const chromBoxes = chromGrid.querySelectorAll('input.chrom-cb');
                const featureBoxes = featureGrid.querySelectorAll('input.feature-cb');

                let chromSel = 0;
                chromBoxes.forEach(function (b) { if (b.checked) chromSel++; });
                let featSel = 0;
                featureBoxes.forEach(function (b) { if (b.checked) featSel++; });

                chromCount.textContent = __i18nT('s57') + chromSel + __i18nT('s58') + chromBoxes.length + __i18nT('s59');
                featureCount.textContent = window.SITE_I18N.f('045','f1',[featSel, featureBoxes.length]);

                runBtn.disabled = isProcessing || !(parsedData && chromSel > 0 && featSel > 0);
            }

            function getSelectedChroms() {
                const boxes = chromGrid.querySelectorAll('input.chrom-cb:checked');
                const arr = [];
                boxes.forEach(function (b) { arr.push(b.value); });
                return arr;
            }

            function getSelectedFeatures() {
                const boxes = featureGrid.querySelectorAll('input.feature-cb:checked');
                const arr = [];
                boxes.forEach(function (b) { arr.push(b.value); });
                return arr;
            }

            function finishLoading(parsed, filename) {
                if (parsed.recordCount === 0) {
                    importProgress.hide();
                    showMsg(msgTip, __i18nT('s3'), 'error');
                    return;
                }

                parsedData = parsed;
                currentFileName = filename || '';

                renderChromGrid(parsed);
                renderFeatureGrid(parsed);
                clearResults();

                let info = __i18nT('s4') + parsed.chromosomes.length + __i18nT('s5') +
                    parsed.recordCount + __i18nT('s6') + parsed.featureTypes.length + __i18nT('s7');
                if (parsed.headerCount > 0) {
                    info += __i18nT('s8') + parsed.headerCount + __i18nT('s9');
                }
                if (parsed.badLines > 0) {
                    info += __i18nT('s10') + parsed.badLines + __i18nT('s11');
                }
                showMsg(msgTip, info, 'success');
                toast(__i18nT('s12') + parsed.recordCount + __i18nT('s13'));

                importProgress.set(100, __i18nT('s14'));
                setTimeout(function () { importProgress.hide(); }, 500);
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
                    function (pct) { importProgress.set(pct, __i18nT('s17') + pct + '%'); },
                    function (parsed) {
                        isProcessing = false;
                        finishLoading(parsed, filename);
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
                    setTimeout(function () { loadDataFromText(e.target.result, file.name); }, 60);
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

            function runFilter() {
                if (isProcessing) return;
                if (!parsedData) {
                    showMsg(runMsg, __i18nT('s24'), 'error');
                    return;
                }

                const selChroms = new Set(getSelectedChroms());
                const selFeatures = new Set(getSelectedFeatures());

                if (selChroms.size === 0) {
                    showMsg(runMsg, __i18nT('s25'), 'error');
                    return;
                }
                if (selFeatures.size === 0) {
                    showMsg(runMsg, __i18nT('s26'), 'error');
                    return;
                }

                const withHeader = keepHeader.checked;
                const items = parsedData.items;
                const total = items.length;

                const outLines = [];
                let keptRecords = 0;
                let keptHeaders = 0;
                let idx = 0;

                isProcessing = true;
                runBtn.disabled = true;
                runMsg.innerHTML = '';
                filterProgress.show(__i18nT('s27'));

                function step() {
                    const start = performance.now();
                    let n = 0;

                    while (idx < total) {
                        const item = items[idx++];
                        n++;

                        if (item.kind === 'header') {
                            if (withHeader) {
                                outLines.push(item.raw);
                                keptHeaders++;
                            }
                            continue;
                        }

                        if (selChroms.has(item.chrom) && selFeatures.has(item.type)) {
                            outLines.push(item.raw);
                            keptRecords++;
                        }

                        if (n % 2000 === 0 && performance.now() - start > 16) break;
                    }

                    const pct = total === 0 ? 100 : Math.round(idx / total * 100);
                    filterProgress.set(pct, __i18nT('s28') + pct + '%');

                    if (idx < total) {
                        setTimeout(step, 0);
                    } else {
                        filterProgress.set(100, __i18nT('s29'));
                        setTimeout(function () { filterProgress.hide(); }, 500);
                        isProcessing = false;
                        updateCounts();
                        finishFilter(outLines, keptRecords, parsedData.recordCount,
                            keptHeaders);
                    }
                }

                step();
            }

            function finishFilter(outLines, keptRecords, totalRecords, keptHeaders) {
                if (keptRecords === 0) {
                    clearResults();
                    showMsg(runMsg, __i18nT('s30'), 'warn');
                    toast(__i18nT('s31'));
                    return;
                }

                currentResultText = outLines.join('\n') + '\n';
                renderResult(outLines, keptRecords, totalRecords, keptHeaders);

                let detail = __i18nT('s32') + keptRecords + ' / ' + totalRecords + __i18nT('s33');
                if (keptHeaders > 0) detail += __i18nT('s34') + keptHeaders + __i18nT('s35');
                showMsg(runMsg, detail, 'success');
                toast(__i18nT('s36'));
            }

            function renderResult(outLines, keptRecords, totalRecords, keptHeaders) {
                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';

                const maxShow = 1000;
                let preview = outLines.slice(0, maxShow).join('\n');
                if (outLines.length > maxShow) {
                    preview += __i18nT('s37');
                }
                resultBox.textContent = preview;

                resultStats.textContent = __i18nT('s38') + keptRecords + ' / ' + totalRecords + __i18nT('s39') +
                    (keptHeaders > 0 ? __i18nT('s40') + keptHeaders + __i18nT('s41') : '') + __i18nT('s42');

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

            function copyText(text, msgEl) {
                if (!text) { showMsg(msgEl, __i18nT('s43'), 'error'); return; }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).then(function () {
                        showMsg(msgEl, __i18nT('s44'), 'success');
                        toast(__i18nT('s45'));
                    }).catch(function () { fallbackCopy(text, msgEl); });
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
                    showMsg(msgEl, __i18nT('s46'), 'success');
                    toast(__i18nT('s47'));
                } catch (e) {
                    showMsg(msgEl, __i18nT('s48'), 'error');
                }
                document.body.removeChild(ta);
            }

            function downloadResult() {
                if (!currentResultText) {
                    showMsg(resultMsg, __i18nT('s49'), 'error');
                    return;
                }
                let filename = 'filtered.gff';
                if (currentFileName) {
                    filename = 'filtered_' + currentFileName.replace(/\.(gff3?|gtf|txt)$/i, '') + '.gff';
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
                showMsg(resultMsg, __i18nT('s50') + filename, 'success');
                toast(__i18nT('s51'));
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
                chromGrid.innerHTML = __i18nT('s52');
                featureGrid.innerHTML = __i18nT('s53');
                chromCount.textContent = __i18nT('s54');
                featureCount.textContent = __i18nT('s55');
                runBtn.disabled = true;
                msgTip.innerHTML = '';
                runMsg.innerHTML = '';
                importProgress.hide();
                filterProgress.hide();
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
                        showMsg(msgTip, __i18nT('s56'), 'error');
                        return;
                    }
                    loadFromFile();
                } else {
                    loadFromText();
                }
            });

            exampleBtn.addEventListener('click', loadExample);

            selectAllChromBtn.addEventListener('click', function () {
                const boxes = chromGrid.querySelectorAll('input.chrom-cb');
                if (boxes.length === 0) return;
                boxes.forEach(function (b) { b.checked = true; });
                updateCounts();
            });

            selectNoneChromBtn.addEventListener('click', function () {
                const boxes = chromGrid.querySelectorAll('input.chrom-cb');
                if (boxes.length === 0) return;
                boxes.forEach(function (b) { b.checked = false; });
                updateCounts();
            });

            selectAllFeatureBtn.addEventListener('click', function () {
                const boxes = featureGrid.querySelectorAll('input.feature-cb');
                if (boxes.length === 0) return;
                boxes.forEach(function (b) { b.checked = true; });
                updateCounts();
            });

            selectNoneFeatureBtn.addEventListener('click', function () {
                const boxes = featureGrid.querySelectorAll('input.feature-cb');
                if (boxes.length === 0) return;
                boxes.forEach(function (b) { b.checked = false; });
                updateCounts();
            });

            runBtn.addEventListener('click', runFilter);
            copyBtn.addEventListener('click', function () { copyText(currentResultText, resultMsg); });
            downloadBtn.addEventListener('click', downloadResult);

            switchInput();
            emptyResult.style.display = 'block';
            resultArea.style.display = 'none';
            runBtn.disabled = true;
            copyBtn.disabled = true;
            downloadBtn.disabled = true;
        })();
