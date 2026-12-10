/* 040 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["040"] = { zh: {"s1":"XML解析失败，请检查文件完整性","s2":"不是有效的MEME XML文件","s3":"XML解析失败","s4":"不是有效的MAST XML文件","s5":"使用","s6":"无法识别的内容格式（仅支持MEME/MAST的XML）","s7":"✅ 已导出表格","s8":"<span class=\"error\">❌ 暂无可复制内容</span>","s9":"❌ 暂无可复制内容","s10":"<span class=\"error\">❌ 复制失败</span>","s11":"<p style=\"color:#999; text-align:center; padding:30px 0;\">暂无motif数据</p>","s12":"<p style=\"color:#999; text-align:center; padding:30px 0;\">解析后，按所选输出样式展示预览表格</p>","s13":"❌ 内容为空，请先选择文件或粘贴文本","s14":"❌ 解析失败：","s15":"⚠️ 未解析到任何motif或序列","s16":"✅ 解析成功：","s17":" 个 motif，","s18":" 条序列","s19":"✅ 已解析 ","s20":" 个 motif","s21":"✅ 已加载：","s22":"，请点击“导入并解析”","s23":"✅ 已加载 ","s24":"❌ 文件读取失败","s25":"加载中...","s26":"正在加载示例 ","s27":"✅ 已加载示例：","s28":"，请点击“导入并解析”","s29":"✅ 已加载 ","s30":"❌ 示例加载失败：","s31":"❌ 请先在文件输入框中选择文件","s32":"❌ 请先粘贴内容","s33":"结果已复制","s34":"结果已复制"}, en: {"s1":"XML parsing failed. Please check file integrity.","s2":"Not a valid MEME XML file.","s3":"XML parsing failed.","s4":"Not a valid MAST XML file.","s5":"uses","s6":"Unrecognized content format (only MEME/MAST XML is supported).","s7":"✅ Table exported.","s8":"<span class=\"error\">❌ No content to copy.</span>","s9":"❌ No content to copy.","s10":"<span class=\"error\">❌ Copy failed.</span>","s11":"<p style=\"color:#999; text-align:center; padding:30px 0;\">No motif data available.</p>","s12":"<p style=\"color:#999; text-align:center; padding:30px 0;\">After parsing, the preview table will be displayed according to the selected output style.</p>","s13":"❌ Content is empty. Please select a file or paste text first.","s14":"❌ Parse failed: ","s15":"⚠️ No motifs or sequences parsed.","s16":"✅ Parsed successfully: ","s17":" motifs, ","s18":" sequences","s19":"✅ Parsed ","s20":" motifs","s21":"✅ Loaded: ","s22":", please click \"Import & Parse\".","s23":"✅ Loaded ","s24":"❌ File read failed.","s25":"Loading...","s26":"Loading example ","s27":"✅ Example loaded: ","s28":", please click \"Import & Parse\".","s29":"✅ Loaded ","s30":"❌ Example loading failed: ","s31":"❌ Please select a file first.","s32":"❌ Please paste content first.","s33":"Result copied.","s34":"Result copied."} };
/* 040.Motif_parser.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "040");
let parsedSequences = [];
        let parsedMotifs = [];
        let tsvOutput = '';
        let proportionTsv = '';
        let pendingContent = '';

const PROB_PRECISION = 4; 
const PROB_MIN = 0.001;   
        const msgTip = document.getElementById('msgTip');
        const motifBox = document.getElementById('motifBox');
        const outputBox = document.getElementById('outputBox');
        const outputStyle = document.getElementById('outputStyle');
        const copyBtn = document.getElementById('copyBtn');
        const downloadBtn = document.getElementById('downloadBtn');
        const toolbarTip = document.getElementById('toolbarTip');
        const copyProportionBtn = document.getElementById('copyProportionBtn');
        const downloadProportionBtn = document.getElementById('downloadProportionBtn');
        const proportionTip = document.getElementById('proportionTip');
        const resultFile = document.getElementById('resultFile');
        const resultText = document.getElementById('resultText');

        function escapeHtml(s) {
            return String(s).replace(/[&<>"']/g, function (m) {
                return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
            });
        }

        function showMsg(msg, type) {
            msgTip.innerHTML = '<span class="' + (type || '') + '">' + msg + '</span>';
        }

        function switchInput() {
            const mode = document.querySelector('input[name="inputMode"]:checked').value;
            pendingContent = '';
            if (mode === 'file') {
                resultFile.disabled = false;
                resultText.disabled = true;
                resultText.value = '';
            } else {
                resultFile.disabled = true;
                resultFile.value = '';
                resultText.disabled = false;
            }
            showMsg('');
        }


        function normalizeStrand(v) {
            if (v === null || v === undefined) return 'none';
            const s = String(v).trim().toLowerCase();
            if (s === '+' || s === 'plus' || s === 'forward' || s === 'f' || s === 'n' || s === '1') return 'plus';
            if (s === '-' || s === 'minus' || s === 'reverse' || s === 'r' || s === 'y' || s === '-1') return 'minus';
            return 'none';
        }

        function normalizeMotifId(raw, fallbackIdx) {
            const m = String(raw || '').match(/(\d+)/);
            if (m) return 'motif_' + m[1];
            return 'motif_' + (fallbackIdx + 1);
        }

        function normalizeMemeMotifId(rawId, idx) {
            const s = String(rawId || '');
            if (/^motif_\d+$/i.test(s)) return s;
            const m = s.match(/(\d+)/);
            if (m) return 'motif_' + m[1];
            return 'motif_' + (idx + 1);
        }


        function parseProbMatrix(motifEl) {
            const probs = [];
            const probEl = motifEl.querySelector('probabilities');
            if (!probEl) return probs;
            probEl.querySelectorAll('alphabet_matrix > alphabet_array').forEach(function (arrEl) {
                const row = {};
                arrEl.querySelectorAll('value').forEach(function (vEl) {
                    const letter = vEl.getAttribute('letter_id');
                    const val = parseFloat(vEl.textContent);
                    if (letter && !isNaN(val)) row[letter] = val;
                });
                probs.push(row);
            });
            return probs;
        }

        function parseMemeXmlContent(content) {
            const parser = new DOMParser();
            const doc = parser.parseFromString(content, 'text/xml');
            if (doc.querySelector('parsererror')) throw new Error(__i18nT('s1'));
            if (!doc.querySelector('MEME, meme')) throw new Error(__i18nT('s2'));

            const sequences = {};
            doc.querySelectorAll('training_set > sequence').forEach(function (el) {
                const id = el.getAttribute('id');
                sequences[id] = {
                    id: id,
                    name: el.getAttribute('name') || id,
                    length: parseInt(el.getAttribute('length'), 10),
                    sites: []
                };
            });

            const motifInfo = {};
            const motifs = [];
            doc.querySelectorAll('motifs > motif').forEach(function (el, idx) {
                const rawId = el.getAttribute('id');
                const displayId = normalizeMemeMotifId(rawId, idx);

                let consensus = el.getAttribute('name') || '';
                const regexEl = el.querySelector('regular_expression');
                if (regexEl) {
                    const rx = (regexEl.textContent || '').replace(/\s+/g, '');
                    if (rx) consensus = rx;
                }

                const probs = parseProbMatrix(el);

                const info = {
                    id: displayId,
                    rawId: rawId,
                    alt: el.getAttribute('alt') || '',
                    consensus: consensus,
                    probs: probs,
                    width: parseInt(el.getAttribute('width'), 10),
                    sites: parseInt(el.getAttribute('sites'), 10),
                    eValue: el.getAttribute('e_value'),
                    pValue: el.getAttribute('p_value'),
                    llr: el.getAttribute('llr'),
                    ic: el.getAttribute('ic')
                };
                motifInfo[rawId] = info;
                motifs.push(info);
            });

            doc.querySelectorAll('scanned_sites_summary > scanned_sites').forEach(function (seqEl) {
                const seqId = seqEl.getAttribute('sequence_id');
                if (!sequences[seqId]) return;
                seqEl.querySelectorAll('scanned_site').forEach(function (siteEl) {
                    const motifId = siteEl.getAttribute('motif_id');
                    const mi = motifInfo[motifId];
                    if (!mi) return;
                    const pos = parseInt(siteEl.getAttribute('position'), 10);
                    sequences[seqId].sites.push({
                        motifId: mi.id,
                        motifName: mi.consensus,
                        motifAlt: mi.alt,
                        width: mi.width,
                        start: pos + 1,
                        end: pos + mi.width,
                        pvalue: siteEl.getAttribute('pvalue'),
                        strand: normalizeStrand(siteEl.getAttribute('strand'))
                    });
                });
            });

            Object.keys(sequences).forEach(function (k) {
                sequences[k].sites.sort(function (a, b) { return a.start - b.start; });
            });

            motifs.sort(function (a, b) {
                const na = parseInt(String(a.id).replace(/\D/g, ''), 10) || 0;
                const nb = parseInt(String(b.id).replace(/\D/g, ''), 10) || 0;
                return na - nb;
            });

            return {
                sequences: Object.keys(sequences).map(function (k) { return sequences[k]; }),
                motifs: motifs
            };
        }


        function parseBackground(bgEl) {
            const bg = {};
            if (!bgEl) return bg;
            for (let i = 0; i < bgEl.attributes.length; i++) {
                const attr = bgEl.attributes[i];
                const v = parseFloat(attr.value);
                if (!isNaN(v)) bg[attr.name] = v;
            }
            return bg;
        }

function posToProbs(posEl, bg, nsites) {
    const letters = Object.keys(bg || {});
    if (!letters.length) return {};
    const weights = {};
    let sum = 0;
    letters.forEach(function (l) {
        const raw = parseFloat(posEl.getAttribute(l));
        const lo = isNaN(raw) ? 0 : raw / 100;      
        const w = bg[l] * Math.pow(2, lo);          
        weights[l] = w;
        sum += w;
    });
    const probs = {};
    if (!(sum > 0)) return probs;
    letters.forEach(function (l) { probs[l] = weights[l] / sum; });

  
    if (!(nsites > 1)) return probs;

    const MIN_COUNT = 0.5 / nsites;
    const items = letters.map(function (l) { return [l, probs[l]]; })
        .filter(function (it) { return it[1] >= MIN_COUNT; })
        .sort(function (a, b) { return b[1] - a[1]; });

    const out = {};
    letters.forEach(function (l) { out[l] = 0; });
    if (!items.length) return out;

    const raws = items.map(function (it) { return it[1] * nsites; });
    const counts = raws.map(function (x) { return Math.floor(x); });
    let assigned = counts.reduce(function (a, b) { return a + b; }, 0);
    let remainder = nsites - assigned;

    const order = raws.map(function (x, i) { return [i, x - Math.floor(x)]; })
        .sort(function (a, b) { return b[1] - a[1]; });
    for (let j = 0; j < order.length && remainder > 0; j++, remainder--) {
        counts[order[j][0]]++;
    }
    if (remainder > 0 && items.length) counts[0] += remainder;

    items.forEach(function (it, i) { out[it[0]] = counts[i] / nsites; });
    return out;
}
        function parseMastXmlContent(content) {
            const parser = new DOMParser();
            const doc = parser.parseFromString(content, 'text/xml');
            if (doc.querySelector('parsererror')) throw new Error(__i18nT('s3'));
            if (!doc.querySelector('mast')) throw new Error(__i18nT('s4'));
    
            const rootBgEls = [];
            const dbBgEls = [];
            const allBgEls = doc.getElementsByTagName('background');
            for (let i = 0; i < allBgEls.length; i++) {
                const el = allBgEls[i];
                let p = el.parentNode, inDb = false;
                while (p && p.nodeType === 1) {
                    const name = (p.nodeName || '').toLowerCase();
                    if (name === 'motif_db') { inDb = true; break; }
                    p = p.parentNode;
                }
                if (inDb) dbBgEls.push(el); else rootBgEls.push(el);
            }

            const backgrounds = {};
            dbBgEls.forEach(function (bgEl, i) { backgrounds[i] = parseBackground(bgEl); });

            const rootBgEl = rootBgEls[0] || null;
            const rootBg = parseBackground(rootBgEl);

            const motifs = [];
            const motifByIdx = {};
            doc.querySelectorAll('motifs > motif').forEach(function (el, idx) {
                const alt = el.getAttribute('alt') || '';
                const seqStr = el.getAttribute('id') || '';
                const dbIdx = parseInt(el.getAttribute('db'), 10);
                const dbBg = backgrounds[isNaN(dbIdx) ? 0 : dbIdx] || backgrounds[0] || {};
                const bg = Object.keys(dbBg).length ? dbBg : rootBg;
                const nsites = parseInt(el.getAttribute('nsites'), 10);

                console.log('[bg] motif', alt, __i18nT('s5'),
                    Object.keys(dbBg).length ? 'motif_db' : 'root', JSON.stringify(bg));

                const probs = [];
                el.querySelectorAll('pos').forEach(function (posEl) {
                    probs.push(posToProbs(posEl, bg, nsites));
                });

                const info = {
                    id: normalizeMotifId(alt, idx),   
                    alt: alt,
                    consensus: seqStr,               
                    probs: probs,
                    width: parseInt(el.getAttribute('length'), 10),
                    sites: parseInt(el.getAttribute('nsites'), 10),
                    eValue: el.getAttribute('evalue'),
                    llr: '',
                    pValue: '',
                    idx: idx
                };
                motifByIdx[idx] = info;
                motifs.push(info);
            });

            const sequences = [];
            doc.querySelectorAll('sequences > sequence').forEach(function (seqEl) {
                const name = seqEl.getAttribute('name');
                const length = parseInt(seqEl.getAttribute('length'), 10);
                const scoreEl = seqEl.querySelector('score');
                const eValue = scoreEl ? scoreEl.getAttribute('evalue') : '';

                const sites = [];
                seqEl.querySelectorAll('hit').forEach(function (hitEl) {
                    const idx = parseInt(hitEl.getAttribute('idx'), 10);
                    const mi = motifByIdx[idx];
                    if (!mi) return;
                    const pos = parseInt(hitEl.getAttribute('pos'), 10);
                    const rc = hitEl.getAttribute('rc');
                    sites.push({
                        motifId: mi.id,
                        motifName: mi.consensus,
                        motifAlt: mi.alt,
                        width: mi.width,
                        start: pos,
                        end: pos + mi.width - 1,
                        pvalue: hitEl.getAttribute('pvalue'),
                        strand: (rc === '1' || String(rc).toLowerCase() === 'true') ? 'minus' : 'plus'
                    });
                });
                sites.sort(function (a, b) { return a.start - b.start; });

                sequences.push({
                    id: name,
                    name: name,
                    length: length,
                    eValue: eValue,
                    sites: sites
                });
            });

            motifs.sort(function (a, b) { return a.idx - b.idx; });
            return { sequences: sequences, motifs: motifs };
        }

        function detectFormat(content) {
            const t = (content || '').trim();
            if (!t) return 'unknown';
            if (/^<\?xml/i.test(t) || /^</.test(t)) {
                if (/<MEME\b/i.test(t) || /^<meme\b/i.test(t)) return 'meme-xml';
                if (/<mast\b/i.test(t) || /^<mast\b/i.test(t)) return 'mast-xml';
                return 'unknown';
            }
            return 'unknown';
        }

        function parseContent(content) {
            const fmt = detectFormat(content);
            if (fmt === 'meme-xml') return parseMemeXmlContent(content);
            if (fmt === 'mast-xml') return parseMastXmlContent(content);
            throw new Error(__i18nT('s6'));
        }


        function formatProbability(p) {
            if (!(p > 0)) return '0';
            let s = p.toFixed(PROB_PRECISION);
            s = s.replace(/0+$/, '').replace(/\.$/, '');
            return s || '0';
        }

        function formatPositionProbs(probs) {
            if (!probs) return '';
            const entries = [];
            Object.keys(probs).forEach(function (letter) {
                const p = probs[letter];
                if (!(p > 0)) return;
                if (p < PROB_MIN) return;             
                const rounded = parseFloat(p.toFixed(PROB_PRECISION));
                if (!(rounded > 0)) return;
                entries.push([letter, rounded]);
            });
            if (!entries.length) return 'N';
            entries.sort(function (a, b) {
                if (b[1] !== a[1]) return b[1] - a[1];
                return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0;
            });
            if (entries.length === 1) return entries[0][0];
            return '[' + entries.map(function (e) {
                return e[0] + ':' + formatProbability(e[1]);
            }).join(';') + ']';
        }

        function buildConsensusString(m) {
            if (m.probs && m.probs.length) {
                return m.probs.map(formatPositionProbs).join('');
            }
            return m.consensus || '';
        }

        function buildSitesString(seq, useId) {
            if (!seq.sites || seq.sites.length === 0) return '-';
            return seq.sites.map(function (s) {
                const label = useId ? s.motifId : s.motifName;
                const lo = Math.min(s.start, s.end);
                const hi = Math.max(s.start, s.end);
                const coords = (s.strand === 'minus') ? (hi + '-' + lo) : (lo + '-' + hi);
                return label + '=' + coords;
            }).join('|');
        }


        function rowsToTableHtml(rows) {
            if (!rows || rows.length === 0) return '';
            const headers = rows[0];
            const longCols = {};
            headers.forEach(function (h, i) {
                if (h === 'Consensus' || h === 'Domains' || h === 'Sequence') longCols[i] = true;
            });
            let html = '<div class="result-item"><div class="table-scroll"><table><thead><tr>';
            headers.forEach(function (h) {
                html += '<th>' + escapeHtml(h) + '</th>';
            });
            html += '</tr></thead><tbody>';
            for (let i = 1; i < rows.length; i++) {
                html += '<tr>';
                rows[i].forEach(function (v, idx) {
                    let cellStyle = '';
                    if (idx === 0) cellStyle = 'text-align:left; white-space:nowrap;';
                    else if (longCols[idx]) cellStyle = 'text-align:left; word-break:break-all;';
                    html += '<td' + (cellStyle ? ' style="' + cellStyle + '"' : '') + '>' + escapeHtml(v) + '</td>';
                });
                html += '</tr>';
            }
            html += '</tbody></table></div></div>';
            return html;
        }

        function rowsToTsv(rows) {
            return rows.map(function (r) {
                return r.map(function (v) { return String(v == null ? '' : v); }).join('\t');
            }).join('\n') + '\n';
        }

        function csvValue(v) {
            const s = String(v == null ? '' : v);
            if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
            return s;
        }

        function rowsToCsv(rows) {
            return rows.map(function (r) {
                return r.map(csvValue).join(',');
            }).join('\n') + '\n';
        }

        function downloadRowsCsv(rows, filename) {
            const csv = '\ufeff' + rowsToCsv(rows);
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            window.showToast && window.showToast(__i18nT('s7'));
        }

        function copyTextToClipboard(text, tipEl, successText) {
            if (!text) {
                if (tipEl) tipEl.innerHTML = __i18nT('s8');
                window.showToast && window.showToast(__i18nT('s9'));
                return;
            }
            function done() {
                if (tipEl) tipEl.innerHTML = '<span class="success">✅ ' + successText + '</span>';
                window.showToast && window.showToast('✅ ' + successText);
            }
            function fail() {
                if (tipEl) tipEl.innerHTML = __i18nT('s10');
            }
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(text).then(done).catch(fail);
            } else {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                try { document.execCommand('copy'); done(); } catch (e) { fail(); }
                document.body.removeChild(ta);
            }
        }


        function getProportionRows() {
            const rows = [['Motif_ID', 'Consensus', 'Sites']];
            parsedMotifs.forEach(function (m) {
                rows.push([m.id, buildConsensusString(m), m.sites != null ? m.sites : '']);
            });
            return rows;
        }

        function renderProportion() {
            if (!parsedMotifs.length) {
                proportionTsv = '';
                motifBox.innerHTML = __i18nT('s11');
                return;
            }
            const rows = getProportionRows();
            proportionTsv = rowsToTsv(rows);
            motifBox.innerHTML = rowsToTableHtml(rows);
        }

        function updateProportionToolbar() {
            const has = parsedMotifs.length > 0;
            copyProportionBtn.disabled = !has;
            downloadProportionBtn.disabled = !has;
        }


        function getOutputRows() {
            const style = outputStyle.value;

            if (style === 'motif') {
                const rows = [['Motif_ID', 'Consensus', 'Width', 'Sites', 'E_value', 'LLR']];
                parsedMotifs.forEach(function (m) {
                    rows.push([m.id, m.consensus || '', m.width != null ? m.width : '', m.sites != null ? m.sites : '', m.eValue || '', m.llr || '']);
                });
                return rows;
            }

            if (style === 'sites') {
                const rows = [['Gene', 'Motif', 'Start', 'End', 'Strand']];
                parsedSequences.forEach(function (s) {
                    (s.sites || []).forEach(function (site) {
                        const lo = Math.min(site.start, site.end);
                        const hi = Math.max(site.start, site.end);
                        rows.push([s.name, site.motifId, lo, hi, site.strand || 'none']);
                    });
                });
                return rows;
            }

            const useId = style === 'seq-id';
            const rows = [['ID', 'Length', 'Domains']];
            parsedSequences.forEach(function (s) {
                rows.push([s.name, s.length, buildSitesString(s, useId)]);
            });
            return rows;
        }

        function renderOutput() {
            if (!parsedSequences.length && !parsedMotifs.length) {
                tsvOutput = '';
                outputBox.innerHTML = __i18nT('s12');
                return;
            }
            const rows = getOutputRows();
            tsvOutput = rowsToTsv(rows);
            outputBox.innerHTML = rowsToTableHtml(rows);
        }

        function updateToolbarState() {
            const hasData = parsedSequences.length > 0 || parsedMotifs.length > 0;
            copyBtn.disabled = !hasData;
            downloadBtn.disabled = !hasData;
        }


        function processContent(content) {
            if (!content || !content.trim()) {
                showMsg(__i18nT('s13'), 'error');
                return;
            }
            let result;
            try {
                result = parseContent(content);
            } catch (err) {
                showMsg(__i18nT('s14') + err.message, 'error');
                return;
            }
            parsedSequences = result.sequences || [];
            parsedMotifs = result.motifs || [];

            if (!parsedSequences.length && !parsedMotifs.length) {
                showMsg(__i18nT('s15'), 'warn');
                return;
            }

            renderProportion();
            renderOutput();
            updateToolbarState();
            updateProportionToolbar();
            showMsg(__i18nT('s16') + parsedMotifs.length + __i18nT('s17') + parsedSequences.length + __i18nT('s18'), 'success');
            window.showToast && window.showToast(__i18nT('s19') + parsedMotifs.length + __i18nT('s20'));
        }

        function handleFileLoad(file) {
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function (e) {
                pendingContent = e.target.result;
                showMsg(__i18nT('s21') + file.name + __i18nT('s22'), 'success');
                window.showToast && window.showToast(__i18nT('s23') + file.name);
            };
            reader.onerror = function () {
                pendingContent = '';
                showMsg(__i18nT('s24'), 'error');
            };
            reader.readAsText(file);
        }

        function loadExampleIntoPage(filename, btn) {
            const textRadio = document.querySelector('input[name="inputMode"][value="text"]');
            if (!textRadio.checked) {
                textRadio.checked = true;
                switchInput();
            }
            const oldText = btn.textContent;
            btn.textContent = __i18nT('s25');
            btn.disabled = true;
            showMsg(__i18nT('s26') + filename + ' ...', 'warn');

            window.loadExampleFile(filename).then(function (text) {
                resultText.value = text;
                pendingContent = text;
                showMsg(__i18nT('s27') + filename + __i18nT('s28'), 'success');
                window.showToast && window.showToast(__i18nT('s29') + filename);
            }).catch(function (err) {
                showMsg(__i18nT('s30') + (err && err.message ? err.message : filename), 'error');
            }).finally(function () {
                btn.textContent = oldText;
                btn.disabled = false;
            });
        }


        document.getElementById('importFileBtn').addEventListener('click', function () {
            const mode = document.querySelector('input[name="inputMode"]:checked').value;
            let content = '';
            if (mode === 'file') {
                content = pendingContent;
                if (!content) {
                    showMsg(__i18nT('s31'), 'error');
                    return;
                }
            } else {
                content = resultText.value;
                if (!content || !content.trim()) {
                    showMsg(__i18nT('s32'), 'error');
                    return;
                }
            }
            processContent(content);
        });

        resultFile.addEventListener('change', function () {
            handleFileLoad(resultFile.files[0]);
        });

        document.getElementById('loadMemeXmlBtn').addEventListener('click', function () {
            loadExampleIntoPage('meme.xml', this);
        });
        document.getElementById('loadMastXmlBtn').addEventListener('click', function () {
            loadExampleIntoPage('mast.xml', this);
        });

        outputStyle.addEventListener('change', function () {
            renderOutput();
            updateToolbarState();
        });

        copyProportionBtn.addEventListener('click', function () {
            copyTextToClipboard(proportionTsv, proportionTip, __i18nT('s33'));
        });

        downloadProportionBtn.addEventListener('click', function () {
            if (!parsedMotifs.length) return;
            downloadRowsCsv(getProportionRows(), 'motif_consensus_proportions.csv');
        });

        copyBtn.addEventListener('click', function () {
            copyTextToClipboard(tsvOutput, toolbarTip, __i18nT('s34'));
        });

        downloadBtn.addEventListener('click', function () {
            if (!parsedSequences.length && !parsedMotifs.length) return;
            const rows = getOutputRows();
            const style = outputStyle.value;
            let filename = 'sequence_domains_by_id.csv';
            if (style === 'motif') filename = 'motif_info.csv';
            else if (style === 'seq-seq') filename = 'sequence_domains_by_seq.csv';
            else if (style === 'sites') filename = 'motif_sites.csv';
            downloadRowsCsv(rows, filename);
        });

        switchInput();
