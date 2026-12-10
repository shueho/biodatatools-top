/* 052 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["052"] = { zh: {"s1":"（已选 ","s2":" / 共 ","s3":" 条）","s4":"（文件 ","s5":" MB）","s6":"<option value=\"\">无可用特征类型</option>","s7":"<option value=\"\">请先选择特征类型</option>","s8":"（","s9":" 行）","s10":"<option value=\"\">请先选择特征类型</option>","s11":"<option value=\"\">该类型无属性字段</option>","s12":"<span class=\"empty-hint\">未解析到染色体</span>","s13":"（文件 ","s14":" MB）","s15":"读取预览...","s16":"扫描序列索引...","s17":"扫描序列索引: ","s18":"索引完成","s19":"✅ FASTA索引完成，共 ","s20":" 条序列","s21":"FASTA索引完成","s22":"❌ 索引失败：","s23":"<option value=\"\">请先导入GFF</option>","s24":"<option value=\"\">请先选择特征类型</option>","s25":"<span class=\"empty-hint\">请先导入GFF文件</span>","s26":"读取预览...","s27":"读取文件...","s28":"❌ 文件读取失败","s29":"解析GFF...","s30":"解析GFF: ","s31":"解析完成","s32":"✅ 已解析 ","s33":" 行记录，","s34":" 条染色体，","s35":" 种特征类型","s36":"（跳过 ","s37":" 行异常）","s38":"GFF解析完成","s39":"❌ 请先完成FASTA索引","s40":"❌ 请先导入GFF","s41":"❌ 请选择特征类型与ID属性字段","s42":"❌ 请至少选择一条染色体","s43":"⚠️ 没有可提取的记录（可能所选属性字段在该特征类型中全部缺失）","s44":"读取染色体序列: ","s45":"提取序列...","s46":"提取序列: ","s47":"提取完成","s48":"⚠️ 没有提取到任何序列","s49":"结果为空","s50":"共提取 ","s51":" 条序列（特征 ","s52":"，ID字段 ","s53":"，上游 ","s54":" bp，下游 ","s55":" bp，每行 ","s56":" 字符","s57":"不换行","s58":"）","s59":"；跳过 ","s60":" 行（缺少该属性值）","s61":"；跳过 ","s62":" 行（染色体未选中）","s63":"；缺失染色体：","s64":"✅ 提取完成：","s65":" 条序列","s66":"，跳过 ","s67":" 行","s68":"，","s69":" 条染色体未找到","s70":"提取完成","s71":"\n<span class=\"tip-text\">...（已截断，完整长度 ","s72":" bp）</span>","s73":"<div class=\"tip-text\">... 还有 ","s74":" 条序列未预览，复制或下载可获取完整内容</div>","s75":"❌ 无内容可复制","s76":"✅ 已复制全部序列","s77":"已复制","s78":"✅ 已复制全部序列","s79":"已复制","s80":"❌ 复制失败，请手动复制","s81":"❌ 无内容可下载","s82":"✅ 已下载extracted_features.fasta","s83":"已下载"}, en: {"s1":" (","s2":" / ","s3":" selected)","s4":" (File ","s5":" MB)","s6":"<option value=\"\">No available feature types</option>","s7":"<option value=\"\">Please select a feature type first</option>","s8":" (","s9":" rows)","s10":"<option value=\"\">Please select a feature type first</option>","s11":"<option value=\"\">No attribute fields for this type</option>","s12":"<span class=\"empty-hint\">No chromosomes parsed</span>","s13":" (File ","s14":" MB)","s15":"Reading preview...","s16":"Scanning sequence index...","s17":"Scanning sequence index: ","s18":"Index complete","s19":"✅ FASTA index complete, ","s20":" sequences","s21":"FASTA index complete","s22":"❌ Index failed: ","s23":"<option value=\"\">Please import GFF first</option>","s24":"<option value=\"\">Please select a feature type first</option>","s25":"<span class=\"empty-hint\">Please import a GFF file first</span>","s26":"Reading preview...","s27":"Reading file...","s28":"❌ File read failed","s29":"Parsing GFF...","s30":"Parsing GFF: ","s31":"Parsing complete","s32":"✅ Parsed ","s33":" records, ","s34":" chromosomes, ","s35":" feature types","s36":" (skipped ","s37":" malformed rows)","s38":"GFF parsing complete","s39":"❌ Please complete FASTA indexing first","s40":"❌ Please import GFF first","s41":"❌ Please select a feature type and ID attribute field","s42":"❌ Please select at least one chromosome","s43":"⚠️ No extractable records (the selected attribute field may be missing for all rows of this feature type)","s44":"Reading chromosome sequence: ","s45":"Extracting sequences...","s46":"Extracting sequences: ","s47":"Extraction complete","s48":"⚠️ No sequences extracted","s49":"Result is empty","s50":"Extracted ","s51":" sequences (feature: ","s52":", ID field: ","s53":", upstream: ","s54":" bp, downstream: ","s55":" bp, ","s56":" chars per line","s57":"no line wrapping","s58":")","s59":"; skipped ","s60":" rows (missing attribute)","s61":"; skipped ","s62":" rows (chromosome not selected)","s63":"; missing chromosomes: ","s64":"✅ Extraction complete: ","s65":" sequences","s66":", skipped ","s67":" rows","s68":", ","s69":" chromosomes not found","s70":"Extraction complete","s71":"\n<span class=\"tip-text\">... (truncated, full length ","s72":" bp)</span>","s73":"<div class=\"tip-text\">... ","s74":" more sequences not previewed; copy or download to get the full content</div>","s75":"❌ No content to copy","s76":"✅ All sequences copied","s77":"Copied","s78":"✅ All sequences copied","s79":"Copied","s80":"❌ Copy failed, please copy manually","s81":"❌ No content to download","s82":"✅ Downloaded extracted_features.fasta","s83":"Downloaded"} };
/* 052.GFF_feature_extract.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "052");
(function () {
            'use strict';

            const FA_CHUNK = 8 * 1024 * 1024;
            const PREVIEW_BYTES = 2 * 1024 * 1024;
            const MAX_SEQ_PREVIEW = 400;
            const COMP = {
                A: 'T', T: 'A', C: 'G', G: 'C', U: 'A',
                R: 'Y', Y: 'R', M: 'K', K: 'M', S: 'S', W: 'W',
                H: 'D', D: 'H', V: 'B', B: 'V', N: 'N'
            };

            const genomeFileInput = document.getElementById('genomeFile');
            const genomeMsg = document.getElementById('genomeMsg');
            const faProgressWrap = document.getElementById('faProgressWrap');
            const faProgressBar = document.getElementById('faProgressBar');
            const faProgressStage = document.getElementById('faProgressStage');
            const faProgressPct = document.getElementById('faProgressPct');
            const genomePreviewWrap = document.getElementById('genomePreviewWrap');
            const genomePreview = document.getElementById('genomePreview');
            const genomeStats = document.getElementById('genomeStats');

            const gffFileInput = document.getElementById('gffFile');
            const gffMsg = document.getElementById('gffMsg');
            const gffProgressWrap = document.getElementById('gffProgressWrap');
            const gffProgressBar = document.getElementById('gffProgressBar');
            const gffProgressStage = document.getElementById('gffProgressStage');
            const gffProgressPct = document.getElementById('gffProgressPct');
            const gffPreviewWrap = document.getElementById('gffPreviewWrap');
            const gffPreview = document.getElementById('gffPreview');
            const gffStats = document.getElementById('gffStats');

            const chromSelectCount = document.getElementById('chromSelectCount');
            const chromGrid = document.getElementById('chromGrid');
            const chromAllBtn = document.getElementById('chromAllBtn');
            const chromNoneBtn = document.getElementById('chromNoneBtn');

            const featTypeSelect = document.getElementById('featTypeSelect');
            const idKeySelect = document.getElementById('idKeySelect');
            const addLocCb = document.getElementById('addLocCb');
            const upBp = document.getElementById('upBp');
            const downBp = document.getElementById('downBp');
            const lineWidthInput = document.getElementById('lineWidth');
            const previewCountInput = document.getElementById('previewCount');
            const runBtn = document.getElementById('runBtn');
            const runMsg = document.getElementById('runMsg');
            const runProgressWrap = document.getElementById('runProgressWrap');
            const runProgressBar = document.getElementById('runProgressBar');
            const runProgressStage = document.getElementById('runProgressStage');
            const runProgressPct = document.getElementById('runProgressPct');

            const outArea = document.getElementById('outArea');
            const outEmpty = document.getElementById('outEmpty');
            const outStats = document.getElementById('outStats');
            const outPreview = document.getElementById('outPreview');
            const copyOutBtn = document.getElementById('copyOutBtn');
            const dlOutBtn = document.getElementById('dlOutBtn');
            const outMsg = document.getElementById('outMsg');

            let genomeFile = null;
            let genomeMap = null;
            let genomeIndexReady = false;
            let faLoadToken = 0;
            let seqCache = new Map();

            let gffData = null;
            let gffReady = false;
            let gffLoadToken = 0;

            let outFasta = '';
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

            function esc(s) {
                if (s === null || s === undefined) return '';
                return String(s).replace(/[&<>"]/g, function (m) {
                    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m] || m;
                });
            }

            function setProgress(bar, pctEl, stageEl, wrap, pct, stage) {
                pct = Math.max(0, Math.min(100, Math.round(pct)));
                bar.style.width = pct + '%';
                pctEl.textContent = pct + '%';
                if (stage) stageEl.textContent = stage;
                if (wrap) wrap.style.display = 'block';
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

            function wrapSeq(seq, width) {
                if (!width || width <= 0 || seq.length <= width) return seq;
                const parts = [];
                for (let i = 0; i < seq.length; i += width) {
                    parts.push(seq.slice(i, i + width));
                }
                return parts.join('\n');
            }

            function getSelectedChroms() {
                const boxes = chromGrid.querySelectorAll('input.chrom-cb:checked');
                const arr = [];
                boxes.forEach(function (b) { arr.push(b.value); });
                return arr;
            }

            function updateChromCount() {
                const boxes = chromGrid.querySelectorAll('input.chrom-cb');
                if (boxes.length === 0) {
                    chromSelectCount.textContent = '';
                    updateRunBtn();
                    return;
                }
                let sel = 0;
                boxes.forEach(function (b) { if (b.checked) sel++; });
                chromSelectCount.textContent = __i18nT('s1') + sel + __i18nT('s2') + boxes.length + __i18nT('s3');
                updateRunBtn();
            }

            function updateRunBtn() {
                const typeOk = featTypeSelect.value !== '';
                const keyOk = idKeySelect.value !== '';
                const chromOk = chromGrid.querySelectorAll('input.chrom-cb:checked').length > 0;
                runBtn.disabled = isProcessing || !genomeIndexReady || !gffReady || !typeOk || !keyOk || !chromOk;
            }

            async function previewFastaFile(file) {
                const blob = file.slice(0, Math.min(PREVIEW_BYTES, file.size));
                const text = await readBlobText(blob);
                const lines = text.split(/\r?\n/).slice(0, 1000);
                genomePreview.textContent = lines.join('\n');
                genomePreviewWrap.style.display = 'block';
                genomeStats.textContent = __i18nT('s4') + (file.size / 1024 / 1024).toFixed(1) + __i18nT('s5');
            }

            function buildFastaIndex(file, token, onProgress) {
                return new Promise(async function (resolve, reject) {
                    try {
                        const records = [];
                        let cur = null;
                        let buf = '';
                        let bufStartByte = 0;
                        let byteRead = 0;

                        function handleLine(line, lineStart, nextLineStart) {
                            if (line.charCodeAt(0) === 62) {
                                if (cur) {
                                    cur.seqEndByte = lineStart;
                                    records.push(cur);
                                }
                                const name = line.slice(1).trim().split(/\s+/)[0] ||
                                    ('seq' + (records.length + 1));
                                cur = { name: name, seqStartByte: nextLineStart, seqEndByte: 0 };
                            }
                        }

                        while (byteRead < file.size) {
                            if (token !== faLoadToken) throw new Error('cancelled');
                            const end = Math.min(byteRead + FA_CHUNK, file.size);
                            buf += await readBlobText(file.slice(byteRead, end));
                            byteRead = end;
                            let pos = 0;
                            while (true) {
                                const nl = buf.indexOf('\n', pos);
                                if (nl === -1) break;
                                let line = buf.slice(pos, nl);
                                if (line.endsWith('\r')) line = line.slice(0, -1);
                                handleLine(line, bufStartByte + pos, bufStartByte + nl + 1);
                                pos = nl + 1;
                            }
                            buf = buf.slice(pos);
                            bufStartByte += pos;
                            onProgress(byteRead / file.size * 100);
                        }
                        if (buf.length) {
                            handleLine(buf.replace(/\r$/, ''), bufStartByte, file.size);
                        }
                        if (cur) {
                            cur.seqEndByte = file.size;
                            records.push(cur);
                        }

                        const map = new Map();
                        records.forEach(function (r) {
                            if (!map.has(r.name)) map.set(r.name, r);
                        });
                        resolve(map);
                    } catch (e) {
                        reject(e);
                    }
                });
            }

            async function getChromSeq(name) {
                if (seqCache.has(name)) return seqCache.get(name);
                const rec = genomeMap.get(name);
                if (!rec) return null;
                const blob = genomeFile.slice(rec.seqStartByte, rec.seqEndByte);
                const txt = await readBlobText(blob);
                const seq = txt.replace(/[\s\r\n]/g, '').toUpperCase();
                seqCache.set(name, seq);
                return seq;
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
                const items = [];
                const typeMap = new Map();
                const chroms = new Set();
                const lines = text.split(/\r?\n/);
                const total = lines.length;
                let i = 0;
                let headers = 0;
                let bad = 0;
                let records = 0;

                function step() {
                    if (token !== gffLoadToken) return;
                    const t0 = performance.now();
                    let n = 0;
                    while (i < total) {
                        const line = lines[i++];
                        n++;
                        if (!line || !line.trim()) continue;
                        if (line.charAt(0) === '#') { headers++; continue; }
                        const cols = line.split('\t');
                        if (cols.length < 9) { bad++; continue; }
                        const chrom = cols[0].trim();
                        const type = cols[2].trim();
                        const start = parseInt(cols[3], 10);
                        const end = parseInt(cols[4], 10);
                        let strand = cols[6].trim();
                        if (!chrom || !type || !isFinite(start) || !isFinite(end)) { bad++; continue; }
                        if (strand !== '+' && strand !== '-') strand = '+';
                        const attrs = parseAttrs(cols[8]);
                        items.push({
                            chrom: chrom,
                            type: type,
                            start: start,
                            end: end,
                            strand: strand,
                            attrs: attrs
                        });
                        chroms.add(chrom);
                        records++;
                        let info = typeMap.get(type);
                        if (!info) { info = { count: 0, keys: new Set() }; typeMap.set(type, info); }
                        info.count++;
                        for (const k in attrs) info.keys.add(k);
                        if (n % 5000 === 0 && performance.now() - t0 > 16) break;
                    }
                    onProgress(total === 0 ? 100 : i / total * 100);
                    if (i < total) {
                        setTimeout(step, 0);
                    } else {
                        onDone({
                            items: items,
                            typeMap: typeMap,
                            chroms: chroms,
                            headers: headers,
                            bad: bad,
                            records: records
                        });
                    }
                }
                step();
            }

            function populateTypeSelect() {
                featTypeSelect.innerHTML = '';
                if (!gffData || gffData.typeMap.size === 0) {
                    featTypeSelect.innerHTML = __i18nT('s6');
                    idKeySelect.innerHTML = __i18nT('s7');
                    return;
                }
                const types = Array.from(gffData.typeMap.keys()).sort();
                types.forEach(function (t) {
                    const opt = document.createElement('option');
                    opt.value = t;
                    opt.textContent = t + __i18nT('s8') + gffData.typeMap.get(t).count + __i18nT('s9');
                    featTypeSelect.appendChild(opt);
                });
                if (types.indexOf('CDS') >= 0) featTypeSelect.value = 'CDS';
                else featTypeSelect.value = types[0];
                populateIdKeySelect();
            }

            function populateIdKeySelect() {
                idKeySelect.innerHTML = '';
                const t = featTypeSelect.value;
                if (!gffData || !t || !gffData.typeMap.has(t)) {
                    idKeySelect.innerHTML = __i18nT('s10');
                    updateRunBtn();
                    return;
                }
                const keys = Array.from(gffData.typeMap.get(t).keys).sort();
                if (keys.length === 0) {
                    idKeySelect.innerHTML = __i18nT('s11');
                    updateRunBtn();
                    return;
                }
                keys.forEach(function (k) {
                    const opt = document.createElement('option');
                    opt.value = k;
                    opt.textContent = k;
                    idKeySelect.appendChild(opt);
                });
                if (keys.indexOf('ID') >= 0) idKeySelect.value = 'ID';
                else idKeySelect.value = keys[0];
                updateRunBtn();
            }

            function populateChromGrid() {
                chromGrid.innerHTML = '';
                if (!gffData || !gffData.chroms || gffData.chroms.size === 0) {
                    chromGrid.innerHTML = __i18nT('s12');
                    updateRunBtn();
                    return;
                }
                const list = Array.from(gffData.chroms);
                list.forEach(function (c) {
                    const label = document.createElement('label');
                    label.style.display = 'inline-flex';
                    label.style.alignItems = 'center';
                    label.style.gap = '6px';
                    label.style.fontWeight = '400';
                    const cb = document.createElement('input');
                    cb.type = 'checkbox';
                    cb.value = c;
                    cb.className = 'chrom-cb';
                    cb.checked = true;
                    cb.addEventListener('change', updateChromCount);
                    const span = document.createElement('span');
                    span.textContent = c;
                    label.appendChild(cb);
                    label.appendChild(span);
                    chromGrid.appendChild(label);
                });
                updateChromCount();
            }

            function revcomp(s) {
                let out = '';
                for (let i = s.length - 1; i >= 0; i--) {
                    out += COMP[s.charAt(i)] || s.charAt(i);
                }
                return out;
            }

            function sanitizeId(s) {
                return String(s).replace(/\s+/g, '_');
            }

            async function previewGffFile(file) {
                const blob = file.slice(0, Math.min(PREVIEW_BYTES, file.size));
                const text = await readBlobText(blob);
                const lines = text.split(/\r?\n/).slice(0, 1000);
                gffPreview.textContent = lines.join('\n');
                gffPreviewWrap.style.display = 'block';
                gffStats.textContent = __i18nT('s13') + (file.size / 1024 / 1024).toFixed(1) + __i18nT('s14');
            }

            genomeFileInput.addEventListener('change', async function () {
                const file = this.files && this.files[0];
                if (!file) return;
                genomeFile = file;
                genomeMap = null;
                genomeIndexReady = false;
                seqCache.clear();
                updateRunBtn();
                genomeMsg.innerHTML = '';
                faProgressWrap.style.display = 'block';
                setProgress(faProgressBar, faProgressPct, faProgressStage, faProgressWrap, 0, __i18nT('s15'));

                try {
                    await previewFastaFile(file);
                } catch (e) {}

                const token = ++faLoadToken;
                setProgress(faProgressBar, faProgressPct, faProgressStage, faProgressWrap, 0, __i18nT('s16'));

                try {
                    const map = await buildFastaIndex(file, token, function (pct) {
                        setProgress(faProgressBar, faProgressPct, faProgressStage, faProgressWrap,
                            pct, __i18nT('s17') + Math.round(pct) + '%');
                    });
                    if (token !== faLoadToken) return;
                    genomeMap = map;
                    genomeIndexReady = true;
                    setProgress(faProgressBar, faProgressPct, faProgressStage, faProgressWrap, 100, __i18nT('s18'));
                    setTimeout(function () { faProgressWrap.style.display = 'none'; }, 500);
                    showMsg(genomeMsg, __i18nT('s19') + map.size + __i18nT('s20'), 'success');
                    toast(__i18nT('s21'));
                } catch (e) {
                    if (e.message === 'cancelled' || token !== faLoadToken) return;
                    faProgressWrap.style.display = 'none';
                    showMsg(genomeMsg, __i18nT('s22') + e.message, 'error');
                }
                updateRunBtn();
            });

            gffFileInput.addEventListener('change', async function () {
                const file = this.files && this.files[0];
                if (!file) return;
                gffData = null;
                gffReady = false;
                updateRunBtn();
                gffMsg.innerHTML = '';
                featTypeSelect.innerHTML = __i18nT('s23');
                idKeySelect.innerHTML = __i18nT('s24');
                chromGrid.innerHTML = __i18nT('s25');
                chromSelectCount.textContent = '';
                gffProgressWrap.style.display = 'block';
                setProgress(gffProgressBar, gffProgressPct, gffProgressStage, gffProgressWrap, 0, __i18nT('s26'));

                try {
                    await previewGffFile(file);
                } catch (e) {}

                const token = ++gffLoadToken;
                setProgress(gffProgressBar, gffProgressPct, gffProgressStage, gffProgressWrap, 0, __i18nT('s27'));

                let text;
                try {
                    text = await readBlobText(file);
                } catch (e) {
                    gffProgressWrap.style.display = 'none';
                    showMsg(gffMsg, __i18nT('s28'), 'error');
                    return;
                }
                if (token !== gffLoadToken) return;

                setProgress(gffProgressBar, gffProgressPct, gffProgressStage, gffProgressWrap, 0, __i18nT('s29'));

                parseGffAsync(text, token, function (pct) {
                    setProgress(gffProgressBar, gffProgressPct, gffProgressStage, gffProgressWrap,
                        pct, __i18nT('s30') + Math.round(pct) + '%');
                }, function (data) {
                    if (token !== gffLoadToken) return;
                    gffData = data;
                    gffReady = data.records > 0;
                    setProgress(gffProgressBar, gffProgressPct, gffProgressStage, gffProgressWrap, 100, __i18nT('s31'));
                    setTimeout(function () { gffProgressWrap.style.display = 'none'; }, 500);

                    populateTypeSelect();
                    populateChromGrid();

                    let info = __i18nT('s32') + data.records + __i18nT('s33') + data.chroms.size + __i18nT('s34') +
                        data.typeMap.size + __i18nT('s35');
                    if (data.bad > 0) info += __i18nT('s36') + data.bad + __i18nT('s37');
                    showMsg(gffMsg, info, 'success');
                    toast(__i18nT('s38'));
                    updateRunBtn();
                });
            });

            chromAllBtn.addEventListener('click', function () {
                chromGrid.querySelectorAll('input.chrom-cb').forEach(function (b) { b.checked = true; });
                updateChromCount();
            });

            chromNoneBtn.addEventListener('click', function () {
                chromGrid.querySelectorAll('input.chrom-cb').forEach(function (b) { b.checked = false; });
                updateChromCount();
            });

            featTypeSelect.addEventListener('change', populateIdKeySelect);
            idKeySelect.addEventListener('change', updateRunBtn);

            async function doExtract() {
                if (isProcessing) return;
                if (!genomeIndexReady || !genomeMap) {
                    showMsg(runMsg, __i18nT('s39'), 'error');
                    return;
                }
                if (!gffReady || !gffData) {
                    showMsg(runMsg, __i18nT('s40'), 'error');
                    return;
                }
                const type = featTypeSelect.value;
                const idKey = idKeySelect.value;
                if (!type || !idKey) {
                    showMsg(runMsg, __i18nT('s41'), 'error');
                    return;
                }
                const selectedChroms = new Set(getSelectedChroms());
                if (selectedChroms.size === 0) {
                    showMsg(runMsg, __i18nT('s42'), 'error');
                    return;
                }
                const addLoc = addLocCb.checked;
                const up = Math.max(0, parseInt(upBp.value, 10) || 0);
                const down = Math.max(0, parseInt(downBp.value, 10) || 0);
                const width = Math.max(0, parseInt(lineWidthInput.value, 10) || 0);
                const previewCount = Math.max(1, parseInt(previewCountInput.value, 10) || 20);

                const groups = new Map();
                let skippedNoId = 0;
                let skippedChrom = 0;
                for (let i = 0; i < gffData.items.length; i++) {
                    const it = gffData.items[i];
                    if (it.type !== type) continue;
                    if (!selectedChroms.has(it.chrom)) { skippedChrom++; continue; }
                    const idVal = it.attrs[idKey];
                    if (idVal === undefined || idVal === null || idVal === '') { skippedNoId++; continue; }
                    let g = groups.get(idVal);
                    if (!g) {
                        g = { chrom: it.chrom, strand: it.strand, segs: [], id: idVal };
                        groups.set(idVal, g);
                    }
                    g.segs.push({ start: it.start, end: it.end });
                }

                if (groups.size === 0) {
                    showMsg(runMsg, __i18nT('s43'), 'warn');
                    return;
                }

                isProcessing = true;
                updateRunBtn();
                runMsg.innerHTML = '';
                outMsg.innerHTML = '';
                outArea.style.display = 'none';
                outEmpty.style.display = 'block';
                outFasta = '';
                copyOutBtn.disabled = true;
                dlOutBtn.disabled = true;
                runProgressWrap.style.display = 'block';

                seqCache.clear();

                const chromSet = new Set();
                groups.forEach(function (g) { chromSet.add(g.chrom); });
                const chromList = Array.from(chromSet);
                const missingChroms = [];
                for (let c = 0; c < chromList.length; c++) {
                    const name = chromList[c];
                    setProgress(runProgressBar, runProgressPct, runProgressStage, runProgressWrap,
                        (c / chromList.length) * 30, __i18nT('s44') + name);
                    try {
                        const seq = await getChromSeq(name);
                        if (!seq) missingChroms.push(name);
                    } catch (e) {
                        missingChroms.push(name);
                    }
                }

                const ids = Array.from(groups.keys());
                const out = [];
                let idx = 0;

                setProgress(runProgressBar, runProgressPct, runProgressStage, runProgressWrap, 30, __i18nT('s45'));

                function step() {
                    const t0 = performance.now();
                    let n = 0;
                    while (idx < ids.length) {
                        const id = ids[idx++];
                        n++;
                        const g = groups.get(id);
                        const seq = seqCache.get(g.chrom);
                        if (!seq) continue;

                        const segs = g.segs.slice().sort(function (a, b) { return a.start - b.start; });
                        const minStart = segs[0].start;
                        const maxEnd = segs[segs.length - 1].end;
                        const L = seq.length;
                        const neg = (g.strand === '-');
                        const parts = [];

                        if (!neg) {
                            if (up > 0) {
                                const s = Math.max(0, minStart - 1 - up);
                                const e = minStart - 1;
                                if (e > s) parts.push(seq.slice(s, e));
                            }
                            for (let k = 0; k < segs.length; k++) {
                                parts.push(seq.slice(segs[k].start - 1, segs[k].end));
                            }
                            if (down > 0) {
                                const s = maxEnd;
                                const e = Math.min(L, maxEnd + down);
                                if (e > s) parts.push(seq.slice(s, e));
                            }
                        } else {
                            if (down > 0) {
                                const s = Math.max(0, minStart - 1 - down);
                                const e = minStart - 1;
                                if (e > s) parts.push(seq.slice(s, e));
                            }
                            for (let k = 0; k < segs.length; k++) {
                                parts.push(seq.slice(segs[k].start - 1, segs[k].end));
                            }
                            if (up > 0) {
                                const s = maxEnd;
                                const e = Math.min(L, maxEnd + up);
                                if (e > s) parts.push(seq.slice(s, e));
                            }
                        }

                        let s = parts.join('');
                        if (neg) s = revcomp(s);

                        let header = sanitizeId(id);
                        if (addLoc) {
                            const strandMark = neg ? '(-)' : '(+)';
                            header += ' ' + sanitizeId(g.chrom) + ':' + minStart + '..' + maxEnd + strandMark;
                        }

                        out.push({ header: header, seq: s });

                        if (n % 500 === 0 && performance.now() - t0 > 16) break;
                    }

                    const pct = 30 + (ids.length === 0 ? 70 : (idx / ids.length) * 70);
                    setProgress(runProgressBar, runProgressPct, runProgressStage, runProgressWrap,
                        pct, __i18nT('s46') + Math.round(idx / ids.length * 100) + '%');

                    if (idx < ids.length) {
                        setTimeout(step, 0);
                    } else {
                        finishExtract(out, type, idKey, up, down, width, previewCount,
                            skippedNoId, skippedChrom, missingChroms);
                    }
                }

                step();
            }

            function finishExtract(out, type, idKey, up, down, width, previewCount,
                                   skippedNoId, skippedChrom, missingChroms) {
                isProcessing = false;
                seqCache.clear();
                updateRunBtn();
                setProgress(runProgressBar, runProgressPct, runProgressStage, runProgressWrap, 100, __i18nT('s47'));
                setTimeout(function () { runProgressWrap.style.display = 'none'; }, 500);

                if (out.length === 0) {
                    showMsg(runMsg, __i18nT('s48'), 'warn');
                    outEmpty.style.display = 'block';
                    outArea.style.display = 'none';
                    toast(__i18nT('s49'));
                    return;
                }

                outFasta = out.map(function (o) {
                    return '>' + o.header + '\n' + wrapSeq(o.seq, width);
                }).join('\n') + '\n';

                outArea.style.display = 'block';
                outEmpty.style.display = 'none';
                copyOutBtn.disabled = false;
                dlOutBtn.disabled = false;

                let stats = __i18nT('s50') + out.length + __i18nT('s51') + type + __i18nT('s52') + idKey +
                    __i18nT('s53') + up + __i18nT('s54') + down + __i18nT('s55') +
                    (width > 0 ? width + __i18nT('s56') : __i18nT('s57')) + __i18nT('s58');
                if (skippedNoId > 0) stats += __i18nT('s59') + skippedNoId + __i18nT('s60');
                if (skippedChrom > 0) stats += __i18nT('s61') + skippedChrom + __i18nT('s62');
                if (missingChroms.length > 0) stats += __i18nT('s63') + missingChroms.join(', ');
                outStats.textContent = stats;

                renderOutPreview(out, width, previewCount);

                let detail = __i18nT('s64') + out.length + __i18nT('s65');
                if (skippedNoId > 0) detail += __i18nT('s66') + skippedNoId + __i18nT('s67');
                if (missingChroms.length > 0) detail += __i18nT('s68') + missingChroms.length + __i18nT('s69');
                showMsg(runMsg, detail, 'success');
                toast(__i18nT('s70'));
            }

function renderOutPreview(out, width, previewCount) {
    const n = Math.min(out.length, previewCount);
    let html = '';
    for (let i = 0; i < n; i++) {
        const seq = out[i].seq;
        let seqHtml;
        if (seq.length > MAX_SEQ_PREVIEW) {
            const shown = seq.slice(0, MAX_SEQ_PREVIEW);
            seqHtml = esc(wrapSeq(shown, width)) +
                __i18nT('s71') + seq.length + __i18nT('s72');
        } else {
            seqHtml = esc(wrapSeq(seq, width));
        }
        html += '<div style="margin-bottom:14px;">' +
            '<div style="font-weight:500;color:#1f4068;word-break:break-all;">&gt;' +
            esc(out[i].header) + '</div>' +
            '<div style="white-space:pre-wrap;word-break:break-all;color:#333;">' +
            seqHtml + '</div>' +
            '</div>';
    }
    if (out.length > n) {
        html += __i18nT('s73') + (out.length - n) +
            __i18nT('s74');
    }
    outPreview.innerHTML = html;
}
            function copyOut() {
                if (!outFasta) {
                    showMsg(outMsg, __i18nT('s75'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(outFasta).then(function () {
                        showMsg(outMsg, __i18nT('s76'), 'success');
                        toast(__i18nT('s77'));
                    }).catch(function () { fallbackCopy(outFasta); });
                } else {
                    fallbackCopy(outFasta);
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
                    showMsg(outMsg, __i18nT('s78'), 'success');
                    toast(__i18nT('s79'));
                } catch (e) {
                    showMsg(outMsg, __i18nT('s80'), 'error');
                }
                document.body.removeChild(ta);
            }

            function downloadOut() {
                if (!outFasta) {
                    showMsg(outMsg, __i18nT('s81'), 'error');
                    return;
                }
                const blob = new Blob([outFasta], { type: 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'extracted_features.fasta';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(outMsg, __i18nT('s82'), 'success');
                toast(__i18nT('s83'));
            }

            runBtn.addEventListener('click', doExtract);
            copyOutBtn.addEventListener('click', copyOut);
            dlOutBtn.addEventListener('click', downloadOut);

            updateRunBtn();
            outEmpty.style.display = 'block';
            outArea.style.display = 'none';
        })();
