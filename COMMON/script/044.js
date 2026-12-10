/* 044 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["044"] = { zh: {"s1":"<option value=\"\">无带ID的类型</option>","s2":"<span class=\"empty-hint\">请先导入GFF文件</span>","s3":"<span class=\"empty-hint\">无可追溯的特征类型（需含Parent属性）</span>","s4":"已选 ","s5":" / 共 ","s6":" 个类型","s7":"<option value=\"\">无（自动推断最大终点）</option>","s8":"❌ 未解析到有效GFF数据行（需第9列属性且至少有1条数据行）。","s9":"✅ 已解析 ","s10":" 条染色体、","s11":" 行记录，","s12":" 种类型","s13":"，带ID类型 ","s14":" 种","s15":"（跳过 ","s16":" 行异常）","s17":"已解析 ","s18":" 行记录","s19":"解析完成","s20":"❌ 内容为空，请选择文件或粘贴GFF内容。","s21":"解析数据...","s22":"解析数据: ","s23":"❌ 请选择文件。","s24":"读取文件...","s25":"读取文件: ","s26":"文件读取完成","s27":"❌ 文件读取失败。","s28":"❌ 请粘贴GFF内容。","s29":"(无ID)","s30":"❌ 请先导入GFF文件。","s31":"❌ 请先选择追溯终点（TopLevel）。","s32":"❌ 滑动窗口大小无效。","s33":"❌ 请至少勾选一个特征类型。","s34":"预检查追溯...","s35":"预检查追溯: ","s36":"❌ 所选特征类型在文件中没有任何锚点记录。","s37":"预检查失败","s38":"预检查失败","s39":"计算中...","s40":"❌ <strong>预检查失败：以下勾选的特征类型无法追溯到顶层特征（<code>","s41":"</code>）</strong>","s42":" 共 ","s43":" 个锚点无法追溯","s44":"（示例ID：<code>","s45":"</code>）","s46":"<br>请检查GFF文件中是否包含完整的 <code>","s47":"</code> 记录且 <code>Parent</code> 链连续，","s48":"或切换到其他顶层特征 / 其他特征类型。","s49":"计算完成","s50":"计算中 (","s51":"<span class=\"success\">共 ","s52":" 条染色体</span>","s53":"<tr><td colspan=\"4\" style=\"color:#999;text-align:center;\">... 仅预览前 ","s54":" 行，完整数据请复制或导出</td></tr>","s55":"按中点位置","s56":"按选择特征中点位置","s57":"按起点位置","s58":"按终点位置","s59":"完全在区间内","s60":" 个窗口（窗口=","s61":" bp，步长=","s62":" bp，TopLevel=","s63":"，计数方式：","s64":"，窗口区间左开右闭）","s65":"<span class=\"success\">共 ","s66":" 个窗口</span>","s67":"✅ 基因密度计算完成","s68":"基因密度计算完成","s69":"❌ 无内容可复制","s70":"✅ 已复制","s71":"已复制","s72":"✅ 已复制","s73":"已复制","s74":"❌ 复制失败，请手动复制","s75":"❌ 无内容可导出","s76":"已导出","s77":"<span class=\"empty-hint\">请先导入GFF文件</span>","s78":"0个","s79":"<option value=\"\">无（自动推断）</option>","s80":"❌ 请选择文件或粘贴数据。"}, en: {"s1":"<option value=\"\">No types with ID</option>","s2":"<span class=\"empty-hint\">Please import a GFF file first</span>","s3":"<span class=\"empty-hint\">No traceable feature types (must contain a Parent attribute)</span>","s4":"Selected ","s5":" / ","s6":" types","s7":"<option value=\"\">None (infer max end)</option>","s8":"❌ No valid GFF data lines were parsed (column 9 must contain attributes and at least one data line is required).","s9":"✅ Parsed ","s10":" chromosomes, ","s11":" records, ","s12":" feature types","s13":"; ","s14":" types with ID","s15":" (skipped ","s16":" malformed lines)","s17":"Parsed ","s18":" records","s19":"Parse complete","s20":"❌ Content is empty. Please choose a file or paste GFF content.","s21":"Parsing data...","s22":"Parsing data: ","s23":"❌ Please select a file.","s24":"Reading file...","s25":"Reading file: ","s26":"File read complete","s27":"❌ Failed to read file.","s28":"❌ Please paste GFF content.","s29":"(no ID)","s30":"❌ Please import a GFF file first.","s31":"❌ Please select a top-level feature first.","s32":"❌ Invalid window size.","s33":"❌ Please select at least one feature type.","s34":"Pre-checking trace...","s35":"Pre-checking trace: ","s36":"❌ The selected feature types have no anchors in the file.","s37":"Pre-check failed","s38":"Pre-check failed","s39":"Computing...","s40":"❌ <strong>Pre-check failed: the following selected feature types cannot be traced to the top-level feature (<code>","s41":"</code>)</strong>","s42":" — ","s43":" anchor(s) could not be traced","s44":" (example ID: <code>","s45":"</code>)","s46":"<br>Please check that the GFF file contains complete <code>","s47":"</code> records with a continuous <code>Parent</code> chain, ","s48":"or switch to another top-level feature / feature type.","s49":"Computation complete","s50":"Computing (","s51":"<span class=\"success\">","s52":" chromosome(s)</span>","s53":"<tr><td colspan=\"4\" style=\"color:#999;text-align:center;\">... showing first ","s54":" rows only; copy or export for the full data</td></tr>","s55":"by midpoint","s56":"by mean anchor midpoint","s57":"by start position","s58":"by end position","s59":"fully inside window","s60":" windows (window=","s61":" bp, step=","s62":" bp, top-level=","s63":", counting rule: ","s64":", half-open (start, end])","s65":"<span class=\"success\">","s66":" window(s)</span>","s67":"✅ Gene density computation complete","s68":"Gene density computation complete","s69":"❌ Nothing to copy","s70":"✅ Copied","s71":"Copied","s72":"✅ Copied","s73":"Copied","s74":"❌ Copy failed, please copy manually","s75":"❌ Nothing to export","s76":"Exported","s77":"<span class=\"empty-hint\">Please import a GFF file first</span>","s78":"0","s79":"<option value=\"\">None (infer max end)</option>","s80":"❌ Please choose a file or paste data."} };
window.__SITE_I18N_FMT = window.__SITE_I18N_FMT || {};
window.__SITE_I18N_FMT["044"] = {"f1":{"zh":"共 {{0}} 个窗口（窗口={{1}} bp，步长={{2}} bp，TopLevel={{3}}，计数方式：{{4}}，窗口区间左开右闭）","en":"{{0}} windows (window={{1}} bp, step={{2}} bp, top-level={{3}}, counting rule: {{4}}, half-open (start, end])"}};
/* 044.GFF_gene_density.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "044");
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

            const topLevelSelect = document.getElementById('topLevelSelect');
            const winSizeInput = document.getElementById('winSize');
            const stepSizeInput = document.getElementById('stepSize');
            const strandModeSelect = document.getElementById('strandMode');
            const countModeSelect = document.getElementById('countMode');
            const chromFeatureSelect = document.getElementById('chromFeatureSelect');
            const outputZero = document.getElementById('outputZero');

            const featureGrid = document.getElementById('featureGrid');
            const featureCount = document.getElementById('featureCount');
            const selectAllFeatureBtn = document.getElementById('selectAllFeatureBtn');
            const selectNoneFeatureBtn = document.getElementById('selectNoneFeatureBtn');
            const selectDefaultFeatureBtn = document.getElementById('selectDefaultFeatureBtn');
            const runBtn = document.getElementById('runBtn');
            const runMsg = document.getElementById('runMsg');

            const calcProgressWrap = document.getElementById('calcProgressWrap');
            const calcProgressBar = document.getElementById('calcProgressBar');
            const calcProgressStage = document.getElementById('calcProgressStage');
            const calcProgressPct = document.getElementById('calcProgressPct');

            const chromArea = document.getElementById('chromArea');
            const emptyChrom = document.getElementById('emptyChrom');
            const chromHeadEl = document.getElementById('chromHead');
            const chromBodyEl = document.getElementById('chromBody');
            const copyChromBtn = document.getElementById('copyChromBtn');
            const exportChromBtn = document.getElementById('exportChromBtn');
            const chromMsg = document.getElementById('chromMsg');

            const densityArea = document.getElementById('densityArea');
            const emptyDensity = document.getElementById('emptyDensity');
            const densityHeadEl = document.getElementById('densityHead');
            const densityBodyEl = document.getElementById('densityBody');
            const copyDensityBtn = document.getElementById('copyDensityBtn');
            const exportDensityBtn = document.getElementById('exportDensityBtn');
            const densityMsg = document.getElementById('densityMsg');
            const densityStats = document.getElementById('densityStats');

            const DEFAULT_TOP_LEVEL = 'gene';
            const DEFAULT_ANCHOR = 'CDS';

            const EXAMPLE = [
                '##gff-version 3',
                '#!gff-spec-version 1.21',
                '#!processor NCBI annotwriter',
                '##sequence-region NC_024459.2 1 3000000',
                'NC_024459.2\tRefSeq\tregion\t1\t3000000\t.\t+\t.\tID=NC_024459.2:1..3000000',
                'NC_024459.2\tGnomon\tgene\t10000\t50000\t.\t+\t.\tID=gene-A;gene=LOCA',
                'NC_024459.2\tGnomon\tmRNA\t10000\t50000\t.\t+\t.\tID=rna-A1;Parent=gene-A',
                'NC_024459.2\tGnomon\tmRNA\t10000\t50000\t.\t+\t.\tID=rna-A2;Parent=gene-A',
                'NC_024459.2\tGnomon\tCDS\t12000\t20000\t.\t+\t0\tID=cds-A1;Parent=rna-A1',
                'NC_024459.2\tGnomon\tCDS\t30000\t48000\t.\t+\t0\tID=cds-A2;Parent=rna-A2',
                'NC_024459.2\tGnomon\tgene\t80000\t120000\t.\t+\t.\tID=gene-B;gene=LOCB',
                'NC_024459.2\tGnomon\tmRNA\t80000\t120000\t.\t+\t.\tID=rna-B1;Parent=gene-B',
                'NC_024459.2\tGnomon\tCDS\t80000\t120000\t.\t+\t0\tID=cds-B1;Parent=rna-B1',
                'NC_024459.2\tGnomon\tgene\t150000\t200000\t.\t-\t.\tID=gene-C;gene=LOCC',
                'NC_024459.2\tGnomon\tmRNA\t150000\t200000\t.\t-\t.\tID=rna-C1;Parent=gene-C',
                'NC_024459.2\tGnomon\tCDS\t150000\t200000\t.\t-\t0\tID=cds-C1;Parent=rna-C1',
                'NC_024459.2\tGnomon\tgene\t220000\t260000\t.\t+\t.\tID=gene-D;gene=LOCD',
                'NC_024459.2\tGnomon\tmRNA\t220000\t260000\t.\t+\t.\tID=rna-D1;Parent=gene-D',
                'NC_024459.2\tGnomon\tCDS\t220000\t260000\t.\t+\t0\tID=cds-D1;Parent=rna-D1',
                'NC_024459.2\tGnomon\tgene\t450000\t500000\t.\t+\t.\tID=gene-E;gene=LOCE',
                'NC_024459.2\tGnomon\tmRNA\t450000\t500000\t.\t+\t.\tID=rna-E1;Parent=gene-E',
                'NC_024459.2\tGnomon\tCDS\t450000\t500000\t.\t+\t0\tID=cds-E1;Parent=rna-E1',
                'NC_024459.2\tGnomon\tgene\t550000\t600000\t.\t+\t.\tID=gene-F;gene=LOCF',
                'NC_024459.2\tGnomon\tmRNA\t550000\t600000\t.\t+\t.\tID=rna-F1;Parent=gene-F',
                'NC_024459.2\tGnomon\tCDS\t550000\t600000\t.\t+\t0\tID=cds-F1;Parent=rna-F1',
                'NC_024459.2\tGnomon\tgene\t700000\t750000\t.\t-\t.\tID=gene-G;gene=LOCG',
                'NC_024459.2\tGnomon\tmRNA\t700000\t750000\t.\t-\t.\tID=rna-G1;Parent=gene-G',
                'NC_024459.2\tGnomon\tCDS\t700000\t750000\t.\t-\t0\tID=cds-G1;Parent=rna-G1',
                'NC_024459.2\tGnomon\tgene\t1000000\t1100000\t.\t+\t.\tID=gene-H;gene=LOCH',
                'NC_024459.2\tGnomon\tmRNA\t1000000\t1060000\t.\t+\t.\tID=rna-H1;Parent=gene-H',
                'NC_024459.2\tGnomon\tmRNA\t1000000\t1080000\t.\t+\t.\tID=rna-H2;Parent=gene-H',
                'NC_024459.2\tGnomon\tmRNA\t1040000\t1100000\t.\t+\t.\tID=rna-H3;Parent=gene-H',
                'NC_024459.2\tGnomon\tCDS\t1000000\t1060000\t.\t+\t0\tID=cds-H1;Parent=rna-H1',
                'NC_024459.2\tGnomon\tCDS\t1000000\t1080000\t.\t+\t0\tID=cds-H2;Parent=rna-H2',
                'NC_024459.2\tGnomon\tCDS\t1040000\t1100000\t.\t+\t0\tID=cds-H3;Parent=rna-H3',
                'NC_024459.2\tGnomon\tgene\t1500000\t1580000\t.\t-\t.\tID=gene-K;gene=LOCK',
                'NC_024459.2\tGnomon\tmRNA\t1500000\t1560000\t.\t-\t.\tID=rna-K1;Parent=gene-K',
                'NC_024459.2\tGnomon\tmRNA\t1520000\t1580000\t.\t-\t.\tID=rna-K2;Parent=gene-K',
                'NC_024459.2\tGnomon\tCDS\t1500000\t1560000\t.\t-\t0\tID=cds-K1;Parent=rna-K1',
                'NC_024459.2\tGnomon\tCDS\t1520000\t1580000\t.\t-\t0\tID=cds-K2;Parent=rna-K2',
                'NC_024459.2\tGnomon\tgene\t2200000\t2250000\t.\t+\t.\tID=gene-M;gene=LOCM',
                'NC_024459.2\tGnomon\tmRNA\t2200000\t2250000\t.\t+\t.\tID=rna-M1;Parent=gene-M',
                'NC_024459.2\tGnomon\tCDS\t2200000\t2250000\t.\t+\t0\tID=cds-M1;Parent=rna-M1'
            ].join('\n');

            let parsedData = null;
            let currentFileName = '';
            let isProcessing = false;
            let currentChromText = '';
            let currentDensityText = '';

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
            const calcProgress = makeProgressController(
                calcProgressWrap, calcProgressBar, calcProgressStage, calcProgressPct);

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
                    if (m === '&') return '&amp;';
                    if (m === '<') return '&lt;';
                    if (m === '>') return '&gt;';
                    if (m === '"') return '&quot;';
                    return m;
                });
            }

            function extractKeyAttrs(str) {
                const result = { ID: '', Parent: '' };
                if (!str) return result;
                const parts = str.split(';');
                for (let i = 0; i < parts.length; i++) {
                    const t = parts[i];
                    const eq = t.indexOf('=');
                    if (eq <= 0) continue;
                    const k = t.slice(0, eq).trim();
                    if (k === 'ID') {
                        result.ID = t.slice(eq + 1).trim();
                    } else if (k === 'Parent') {
                        result.Parent = t.slice(eq + 1).trim();
                    }
                    if (result.ID && result.Parent) break;
                }
                return result;
            }

            function parseGFFAsync(text, onProgress, onDone) {
                const chromosomes = new Map();
                const featureSet = new Set();
                const typesWithId = new Set();
                const typesWithParent = new Set();
                const idIndex = new Map();
                let dataLines = 0;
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
                        if (line.charAt(0) === '#') continue;

                        const cols = line.split('\t');
                        if (cols.length < 9) { badLines++; continue; }

                        const chromId = cols[0].trim();
                        const type = cols[2].trim();
                        const startPos = parseInt(cols[3], 10);
                        const endPos = parseInt(cols[4], 10);
                        const strand = cols[6].trim();

                        if (!chromId || !type || isNaN(startPos) || isNaN(endPos)) {
                            badLines++;
                            continue;
                        }

                        const attrs = extractKeyAttrs(cols.slice(8).join('\t'));

                        let chrom = chromosomes.get(chromId);
                        if (!chrom) {
                            chrom = { features: [], maxEnd: 0 };
                            chromosomes.set(chromId, chrom);
                        }

                        const feature = {
                            chrom: chromId,
                            type: type,
                            start: startPos,
                            end: endPos,
                            strand: strand,
                            id: attrs.ID,
                            parent: attrs.Parent
                        };

                        chrom.features.push(feature);
                        if (endPos > chrom.maxEnd) chrom.maxEnd = endPos;
                        featureSet.add(type);

                        if (attrs.ID) typesWithId.add(type);
                        if (attrs.Parent) typesWithParent.add(type);

                        if (attrs.ID && !idIndex.has(attrs.ID)) {
                            idIndex.set(attrs.ID, feature);
                        }

                        dataLines++;

                        if (linesInChunk % 2000 === 0 && performance.now() - start > 16) break;
                    }

                    onProgress(Math.round(pos / totalLen * 100));

                    if (pos < totalLen) {
                        setTimeout(step, 0);
                    } else {
                        onDone({
                            chromosomes: chromosomes,
                            featureTypes: Array.from(featureSet).sort(),
                            typesWithId: Array.from(typesWithId).sort(),
                            typesWithParent: Array.from(typesWithParent).sort(),
                            idIndex: idIndex,
                            dataLines: dataLines,
                            badLines: badLines
                        });
                    }
                }

                step();
            }

            function traceToTopLevel(feature, idIndex, topLevelType) {
                if (!topLevelType) return null;
                let cur = feature;
                const visited = new Set();
                let depth = 0;
                while (depth++ < 200) {
                    if (cur.type === topLevelType) return cur;
                    const p = cur.parent;
                    if (!p) return null;
                    const pFirst = p.split(',')[0].trim();
                    if (!pFirst || visited.has(pFirst)) return null;
                    visited.add(pFirst);
                    const next = idIndex.get(pFirst);
                    if (!next) return null;
                    cur = next;
                }
                return null;
            }

            function renderTopLevelSelect(parsed) {
                topLevelSelect.innerHTML = '';
                if (!parsed || !parsed.typesWithId || parsed.typesWithId.length === 0) {
                    topLevelSelect.innerHTML = __i18nT('s1');
                    return;
                }
                parsed.typesWithId.forEach(function (type) {
                    const opt = document.createElement('option');
                    opt.value = type;
                    opt.textContent = type;
                    topLevelSelect.appendChild(opt);
                });
                if (parsed.typesWithId.indexOf(DEFAULT_TOP_LEVEL) >= 0) {
                    topLevelSelect.value = DEFAULT_TOP_LEVEL;
                } else {
                    topLevelSelect.value = parsed.typesWithId[0];
                }
            }

            function renderFeatureGrid(parsed) {
                featureGrid.innerHTML = '';
                if (!parsed) {
                    featureGrid.innerHTML = __i18nT('s2');
                    updateFeatureCount();
                    return;
                }
                const topLevel = topLevelSelect.value;
                const candidates = (parsed.typesWithParent || []).filter(function (t) {
                    return t !== topLevel;
                });

                if (candidates.length === 0) {
                    featureGrid.innerHTML = __i18nT('s3');
                    updateFeatureCount();
                    return;
                }

                const defaultChecked = candidates.indexOf(DEFAULT_ANCHOR) >= 0
                    ? [DEFAULT_ANCHOR]
                    : [candidates[0]];

                candidates.forEach(function (type) {
                    const label = document.createElement('label');
                    label.style.display = 'inline-flex';
                    label.style.alignItems = 'center';
                    label.style.gap = '6px';
                    label.style.fontWeight = '400';

                    const cb = document.createElement('input');
                    cb.type = 'checkbox';
                    cb.value = type;
                    cb.className = 'feature-cb';
                    cb.checked = defaultChecked.indexOf(type) >= 0;
                    cb.addEventListener('change', updateFeatureCount);

                    const span = document.createElement('span');
                    span.textContent = type;

                    label.appendChild(cb);
                    label.appendChild(span);
                    featureGrid.appendChild(label);
                });

                updateFeatureCount();
            }

            function updateFeatureCount() {
                const boxes = featureGrid.querySelectorAll('input.feature-cb');
                let sel = 0;
                boxes.forEach(function (b) { if (b.checked) sel++; });
                featureCount.textContent = __i18nT('s4') + sel + __i18nT('s5') + boxes.length + __i18nT('s6');
                runBtn.disabled = isProcessing || !(parsedData && sel > 0 && topLevelSelect.value);
            }

            function getSelectedTypes() {
                const boxes = featureGrid.querySelectorAll('input.feature-cb:checked');
                const arr = [];
                boxes.forEach(function (b) { arr.push(b.value); });
                return arr;
            }

            function setCheckedTypes(keys) {
                const boxes = featureGrid.querySelectorAll('input.feature-cb');
                boxes.forEach(function (b) { b.checked = keys.indexOf(b.value) >= 0; });
                updateFeatureCount();
            }

            function renderChromFeatureSelect(parsed) {
                chromFeatureSelect.innerHTML = __i18nT('s7');
                if (!parsed || !parsed.featureTypes) return;
                parsed.featureTypes.forEach(function (type) {
                    const opt = document.createElement('option');
                    opt.value = type;
                    opt.textContent = type;
                    chromFeatureSelect.appendChild(opt);
                });
                chromFeatureSelect.value = '';
            }

            function finishLoading(parsed, filename) {
                if (parsed.dataLines === 0) {
                    importProgress.hide();
                    showMsg(msgTip, __i18nT('s8'), 'error');
                    return;
                }

                parsedData = parsed;
                currentFileName = filename || '';

                renderTopLevelSelect(parsed);
                renderFeatureGrid(parsed);
                renderChromFeatureSelect(parsed);
                clearResults();

                let info = __i18nT('s9') + parsed.chromosomes.size + __i18nT('s10') +
                    parsed.dataLines + __i18nT('s11') + parsed.featureTypes.length + __i18nT('s12');
                if (parsed.typesWithId.length > 0) {
                    info += __i18nT('s13') + parsed.typesWithId.length + __i18nT('s14');
                }
                if (parsed.badLines > 0) {
                    info += __i18nT('s15') + parsed.badLines + __i18nT('s16');
                }
                showMsg(msgTip, info, 'success');
                toast(__i18nT('s17') + parsed.dataLines + __i18nT('s18'));

                importProgress.set(100, __i18nT('s19'));
                setTimeout(function () { importProgress.hide(); }, 500);
            }

            function loadDataFromText(text, filename) {
                if (!text || !text.trim()) {
                    importProgress.hide();
                    showMsg(msgTip, __i18nT('s20'), 'error');
                    return;
                }
                isProcessing = true;
                runBtn.disabled = true;
                importProgress.show(__i18nT('s21'));

                parseGFFAsync(
                    text,
                    function (pct) { importProgress.set(pct, __i18nT('s22') + pct + '%'); },
                    function (parsed) {
                        isProcessing = false;
                        finishLoading(parsed, filename);
                    }
                );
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
                importProgress.show(__i18nT('s24'));

                const reader = new FileReader();
                reader.onprogress = function (e) {
                    if (e.lengthComputable) {
                        const pct = Math.round(e.loaded / e.total * 100);
                        importProgress.set(pct, __i18nT('s25') + pct + '%');
                    }
                };
                reader.onload = function (e) {
                    importProgress.set(100, __i18nT('s26'));
                    isProcessing = false;
                    setTimeout(function () { loadDataFromText(e.target.result, file.name); }, 60);
                };
                reader.onerror = function () {
                    isProcessing = false;
                    importProgress.hide();
                    showMsg(msgTip, __i18nT('s27'), 'error');
                };
                reader.readAsText(file);
            }

            function loadFromText() {
                if (isProcessing) return;
                const text = gffText.value;
                if (!text.trim()) {
                    showMsg(msgTip, __i18nT('s28'), 'error');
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

            function precheckTrace(selectedTypes, topLevelType, onProgress, onDone) {
                const selSet = new Set(selectedTypes);
                const anchorToRoot = new Map();
                const failures = new Map();
                let totalAnchors = 0;
                let scanned = 0;

                parsedData.chromosomes.forEach(function (chromData) {
                    for (let k = 0; k < chromData.features.length; k++) {
                        if (selSet.has(chromData.features[k].type)) totalAnchors++;
                    }
                });

                const chromList = Array.from(parsedData.chromosomes.keys());
                let chromIdx = 0;

                function processNextChrom() {
                    if (chromIdx >= chromList.length) {
                        onDone({
                            totalAnchors: totalAnchors,
                            failures: Array.from(failures.values()),
                            anchorToRoot: anchorToRoot
                        });
                        return;
                    }

                    const chromData = parsedData.chromosomes.get(chromList[chromIdx++]);

                    for (let k = 0; k < chromData.features.length; k++) {
                        const f = chromData.features[k];
                        if (!selSet.has(f.type)) continue;

                        scanned++;
                        const root = traceToTopLevel(f, parsedData.idIndex, topLevelType);
                        if (root) {
                            anchorToRoot.set(f, root);
                        } else {
                            if (!failures.has(f.type)) {
                                failures.set(f.type, {
                                    anchorType: f.type,
                                    count: 0,
                                    sampleAnchorId: f.id || __i18nT('s29')
                                });
                            }
                            failures.get(f.type).count++;
                        }
                    }

                    const pct = totalAnchors === 0 ? 100 : Math.round(scanned / totalAnchors * 100);
                    onProgress(pct);
                    setTimeout(processNextChrom, 0);
                }

                processNextChrom();
            }

            function collectTopLevelsForChrom(chromId, chromData, selectedTypes,
                                              strandMode, chromFeatureType, anchorToRoot) {
                const selSet = new Set(selectedTypes);
                const topMap = new Map();

                for (let k = 0; k < chromData.features.length; k++) {
                    const f = chromData.features[k];
                    if (!selSet.has(f.type)) continue;
                    if (chromFeatureType && f.type === chromFeatureType) continue;
                    if (strandMode === 'plus' && f.strand !== '+') continue;
                    if (strandMode === 'minus' && f.strand !== '-') continue;

                    const root = anchorToRoot.get(f);
                    if (!root) continue;
                    if (root.chrom !== chromId) continue;

                    const key = root.id
                        ? ('ID:' + root.id)
                        : ('POS:' + root.start + '-' + root.end + ':' + root.strand);

                    if (!topMap.has(key)) {
                        topMap.set(key, {
                            start1: root.start,
                            end1: root.end,
                            strand: root.strand,
                            anchorMidSum: 0,
                            anchorMidCount: 0
                        });
                    }

                    const entry = topMap.get(key);
                    const anchorMid = Math.floor((f.start + f.end) / 2);
                    entry.anchorMidSum += anchorMid;
                    entry.anchorMidCount++;
                }

                const arr = [];
                topMap.forEach(function (v) {
                    v.avgAnchorMid = v.anchorMidCount > 0
                        ? (v.anchorMidSum / v.anchorMidCount)
                        : Math.floor((v.start1 + v.end1) / 2);
                    arr.push(v);
                });
                arr.sort(function (a, b) { return a.start1 - b.start1; });
                return arr;
            }

            function isCountedInWindow(g, ws, we, countMode) {
                if (countMode === 'complete') {
                    return g.start1 > ws && g.end1 <= we;
                }
                const isMinus = (g.strand === '-');
                let pos;
                if (countMode === 'anchorMid') {
                    pos = g.avgAnchorMid;
                } else if (countMode === 'mid') {
                    pos = Math.floor((g.start1 + g.end1) / 2);
                } else if (countMode === 'start') {
                    pos = isMinus ? g.end1 : g.start1;
                } else {
                    pos = isMinus ? g.start1 : g.end1;
                }
                return pos > ws && pos <= we;
            }

            function computeGeneDensity() {
                if (isProcessing) return;
                if (!parsedData) {
                    showMsg(runMsg, __i18nT('s30'), 'error');
                    return;
                }

                const topLevelType = topLevelSelect.value;
                if (!topLevelType) {
                    showMsg(runMsg, __i18nT('s31'), 'error');
                    return;
                }

                const winSize = parseInt(winSizeInput.value, 10);
                if (isNaN(winSize) || winSize < 1) {
                    showMsg(runMsg, __i18nT('s32'), 'error');
                    return;
                }
                let stepSize = parseInt(stepSizeInput.value, 10);
                if (isNaN(stepSize) || stepSize < 1) stepSize = winSize;

                const strandMode = strandModeSelect.value;
                const countMode = countModeSelect.value;
                const chromFeatureType = chromFeatureSelect.value;
                const keepZero = outputZero.checked;

                const selectedTypes = getSelectedTypes();
                if (selectedTypes.length === 0) {
                    showMsg(runMsg, __i18nT('s33'), 'error');
                    return;
                }

                isProcessing = true;
                runBtn.disabled = true;
                runMsg.innerHTML = '';
                calcProgress.show(__i18nT('s34'));

                precheckTrace(
                    selectedTypes, topLevelType,
                    function (pct) {
                        calcProgress.set(pct, __i18nT('s35') + pct + '%');
                    },
                    function (result) {
                        if (result.totalAnchors === 0) {
                            calcProgress.hide();
                            isProcessing = false;
                            updateFeatureCount();
                            showMsg(runMsg, __i18nT('s36'), 'error');
                            toast(__i18nT('s37'));
                            return;
                        }
                        if (result.failures.length > 0) {
                            calcProgress.hide();
                            isProcessing = false;
                            updateFeatureCount();
                            buildFailureMessage(result.failures, topLevelType);
                            toast(__i18nT('s38'));
                            return;
                        }
                        calcProgress.set(0, __i18nT('s39'));
                        runCompute(selectedTypes, topLevelType, result.anchorToRoot,
                            winSize, stepSize, strandMode, countMode, chromFeatureType, keepZero);
                    }
                );
            }

            function buildFailureMessage(failures, topLevelType) {
                const lines = [];
                lines.push(__i18nT('s40') +
                    escapeHtml(topLevelType) + __i18nT('s41'));
                failures.forEach(function (f) {
                    lines.push(
                        '&nbsp;&nbsp;· <code>' + escapeHtml(f.anchorType) + '</code>' +
                        __i18nT('s42') + f.count + __i18nT('s43') +
                        __i18nT('s44') + escapeHtml(f.sampleAnchorId) + __i18nT('s45')
                    );
                });
                lines.push(__i18nT('s46') +
                    escapeHtml(topLevelType) + __i18nT('s47') +
                    __i18nT('s48'));
                runMsg.innerHTML = '<span class="error">' + lines.join('<br>') + '</span>';
            }

            function runCompute(selectedTypes, topLevelType, anchorToRoot,
                                winSize, stepSize, strandMode, countMode,
                                chromFeatureType, keepZero) {
                const chromList = Array.from(parsedData.chromosomes.keys()).sort();
                const chromRows = [];
                const densityRows = [];
                let doneChrom = 0;
                const totalChrom = chromList.length;

                function processNextChrom() {
                    if (doneChrom >= totalChrom) {
                        calcProgress.set(100, __i18nT('s49'));
                        setTimeout(function () { calcProgress.hide(); }, 500);
                        isProcessing = false;
                        runBtn.disabled = false;
                        renderResults(chromRows, densityRows, winSize, stepSize,
                            countMode, topLevelType);
                        return;
                    }

                    const chromId = chromList[doneChrom];
                    const chromData = parsedData.chromosomes.get(chromId);

                    let chromLen;
                    if (chromFeatureType) {
                        let maxRegion = 0;
                        for (let k = 0; k < chromData.features.length; k++) {
                            const f = chromData.features[k];
                            if (f.type === chromFeatureType && f.end > maxRegion) maxRegion = f.end;
                        }
                        chromLen = maxRegion > 0 ? maxRegion : chromData.maxEnd;
                    } else {
                        chromLen = chromData.maxEnd;
                    }

                    if (chromLen <= 0) {
                        doneChrom++;
                        setTimeout(processNextChrom, 0);
                        return;
                    }

                    chromRows.push({ chromId: chromId, length: chromLen });

                    const tops = collectTopLevelsForChrom(
                        chromId, chromData, selectedTypes, strandMode,
                        chromFeatureType, anchorToRoot
                    );

                    for (let ws = 0; ws < chromLen; ws += stepSize) {
                        let we = ws + winSize;
                        if (we >= chromLen) we = chromLen;

                        let count = 0;
                        for (let k = 0; k < tops.length; k++) {
                            const g = tops[k];
                            if (g.start1 > we) break;
                            if (isCountedInWindow(g, ws, we, countMode)) count++;
                        }

                        if (count > 0 || keepZero) {
                            densityRows.push({
                                chromId: chromId, start: ws, end: we, count: count
                            });
                        }

                        if (we >= chromLen) break;
                    }

                    doneChrom++;
                    calcProgress.set(Math.round(doneChrom / totalChrom * 100),
                        __i18nT('s50') + doneChrom + '/' + totalChrom + ')');
                    setTimeout(processNextChrom, 0);
                }

                processNextChrom();
            }

            function renderResults(chromRows, densityRows, winSize, stepSize, countMode, topLevelType) {
                chromHeadEl.innerHTML = '<tr><th>Chromosome</th><th>Length</th></tr>';
                let tbody = '';
                chromRows.forEach(function (r) {
                    tbody += '<tr><td style="text-align:left;">' + escapeHtml(r.chromId) +
                        '</td><td>' + r.length + '</td></tr>';
                });
                chromBodyEl.innerHTML = tbody;
                chromArea.style.display = 'block';
                emptyChrom.style.display = 'none';
                copyChromBtn.disabled = false;
                exportChromBtn.disabled = false;
                chromMsg.innerHTML = __i18nT('s51') + chromRows.length + __i18nT('s52');

                const chromLines = ['Chromosome\tLength'];
                chromRows.forEach(function (r) { chromLines.push(r.chromId + '\t' + r.length); });
                currentChromText = chromLines.join('\n') + '\n';

                densityHeadEl.innerHTML = '<tr><th>Chromosome</th><th>Start</th><th>End</th><th>Count</th></tr>';
                const maxShow = 2000;
                let dTbody = '';
                const showCount = Math.min(densityRows.length, maxShow);
                for (let i = 0; i < showCount; i++) {
                    const r = densityRows[i];
                    dTbody += '<tr><td style="text-align:left;">' + escapeHtml(r.chromId) +
                        '</td><td>' + r.start + '</td><td>' + r.end +
                        '</td><td>' + r.count + '</td></tr>';
                }
                if (densityRows.length > maxShow) {
                    dTbody += __i18nT('s53') +
                        maxShow + __i18nT('s54');
                }
                densityBodyEl.innerHTML = dTbody;
                densityArea.style.display = 'block';
                emptyDensity.style.display = 'none';
                copyDensityBtn.disabled = densityRows.length === 0;
                exportDensityBtn.disabled = densityRows.length === 0;

                const modeLabels = {
                    mid: __i18nT('s55'),
                    anchorMid: __i18nT('s56'),
                    start: __i18nT('s57'),
                    end: __i18nT('s58'),
                    complete: __i18nT('s59')
                };
                densityStats.textContent = window.SITE_I18N.f('044','f1',[densityRows.length, winSize, stepSize, topLevelType, modeLabels[countMode] || countMode]);

                const dLines = ['Chromosome\tStart\tEnd\tCount'];
                densityRows.forEach(function (r) {
                    dLines.push(r.chromId + '\t' + r.start + '\t' + r.end + '\t' + r.count);
                });
                currentDensityText = dLines.join('\n') + '\n';

                densityMsg.innerHTML = __i18nT('s65') + densityRows.length + __i18nT('s66');
                showMsg(runMsg, __i18nT('s67'), 'success');
                toast(__i18nT('s68'));
            }

            function clearResults() {
                chromArea.style.display = 'none';
                emptyChrom.style.display = 'block';
                chromHeadEl.innerHTML = '';
                chromBodyEl.innerHTML = '';
                copyChromBtn.disabled = true;
                exportChromBtn.disabled = true;
                chromMsg.innerHTML = '';

                densityArea.style.display = 'none';
                emptyDensity.style.display = 'block';
                densityHeadEl.innerHTML = '';
                densityBodyEl.innerHTML = '';
                copyDensityBtn.disabled = true;
                exportDensityBtn.disabled = true;
                densityMsg.innerHTML = '';
                densityStats.textContent = '';

                currentChromText = '';
                currentDensityText = '';
            }

            function copyText(text, msgEl) {
                if (!text) { showMsg(msgEl, __i18nT('s69'), 'error'); return; }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).then(function () {
                        showMsg(msgEl, __i18nT('s70'), 'success');
                        toast(__i18nT('s71'));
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
                    showMsg(msgEl, __i18nT('s72'), 'success');
                    toast(__i18nT('s73'));
                } catch (e) {
                    showMsg(msgEl, __i18nT('s74'), 'error');
                }
                document.body.removeChild(ta);
            }

            function downloadText(text, defaultName) {
                if (!text) { showMsg(runMsg, __i18nT('s75'), 'error'); return; }
                let prefix = '';
                if (currentFileName) {
                    prefix = currentFileName.replace(/\.(gff3?|gtf|txt)$/i, '') + '_';
                }
                const blob = new Blob(['\uFEFF' + bdtTsvToCsv(text)], { type: 'text/csv;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = prefix + defaultName;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                toast(__i18nT('s76'));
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
                topLevelSelect.innerHTML = '<option value="gene" selected>gene</option>';
                featureGrid.innerHTML = __i18nT('s77');
                featureCount.textContent = __i18nT('s78');
                chromFeatureSelect.innerHTML = __i18nT('s79');
                runBtn.disabled = true;
                msgTip.innerHTML = '';
                runMsg.innerHTML = '';
                importProgress.hide();
                calcProgress.hide();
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
                        showMsg(msgTip, __i18nT('s80'), 'error');
                        return;
                    }
                    loadFromFile();
                } else {
                    loadFromText();
                }
            });

            exampleBtn.addEventListener('click', loadExample);

            topLevelSelect.addEventListener('change', function () {
                if (!parsedData) return;
                renderFeatureGrid(parsedData);
                clearResults();
                runMsg.innerHTML = '';
            });

            selectAllFeatureBtn.addEventListener('click', function () {
                const boxes = featureGrid.querySelectorAll('input.feature-cb');
                if (boxes.length === 0) return;
                boxes.forEach(function (b) { b.checked = true; });
                updateFeatureCount();
            });

            selectNoneFeatureBtn.addEventListener('click', function () {
                const boxes = featureGrid.querySelectorAll('input.feature-cb');
                if (boxes.length === 0) return;
                boxes.forEach(function (b) { b.checked = false; });
                updateFeatureCount();
            });

            selectDefaultFeatureBtn.addEventListener('click', function () {
                if (!parsedData) return;
                const topLevel = topLevelSelect.value;
                const candidates = parsedData.typesWithParent.filter(function (t) {
                    return t !== topLevel;
                });
                if (candidates.length === 0) return;
                const keys = candidates.indexOf(DEFAULT_ANCHOR) >= 0
                    ? [DEFAULT_ANCHOR]
                    : [candidates[0]];
                setCheckedTypes(keys);
            });

            runBtn.addEventListener('click', computeGeneDensity);

            copyChromBtn.addEventListener('click', function () {
                copyText(currentChromText, chromMsg);
            });
            exportChromBtn.addEventListener('click', function () {
                downloadText(currentChromText, 'chrom_lengths.csv');
            });
            copyDensityBtn.addEventListener('click', function () {
                copyText(currentDensityText, densityMsg);
            });
            exportDensityBtn.addEventListener('click', function () {
                downloadText(currentDensityText, 'window_gene_counts.csv');
            });

            switchInput();
            emptyChrom.style.display = 'block';
            emptyDensity.style.display = 'block';
            chromArea.style.display = 'none';
            densityArea.style.display = 'none';
            runBtn.disabled = true;
            copyChromBtn.disabled = true;
            exportChromBtn.disabled = true;
            copyDensityBtn.disabled = true;
            exportDensityBtn.disabled = true;
        })();
