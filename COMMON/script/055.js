/* 055 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["055"] = { zh: {"s1":" &nbsp;|&nbsp; <strong>比对长度：</strong>","s2":" &nbsp;|&nbsp; <strong>字母表：</strong><code>","s3":"<p style=\"color:#999; text-align:center; padding:30px 0;\">导入比对后的FASTA序列后，将在此展示转换后的单行序列</p>","s4":"已导出表格","s5":"<span class=\"error\">❌ 暂无可复制内容</span>","s6":"暂无可复制内容","s7":"<span class=\"error\">❌ 复制失败</span>","s8":"未解析到有效序列（请检查FASTA格式）","s9":"第 ","s10":" 条序列长度 ","s11":" 与第1条 ","s12":" 不一致，请确认已比对","s13":"成功加载 ","s14":" 条序列，比对长度 ","s15":"，字母表 ","s16":"加载成功","s17":"请选择文件","s18":"文件读取失败","s19":"请粘贴FASTA内容","s20":"结果已复制","s21":"<strong>序列数：</strong>"}, en: {"s1":" &nbsp;|&nbsp; <strong>Alignment length:</strong> ","s2":" &nbsp;|&nbsp; <strong>Alphabet:</strong> <code>","s3":"<p style=\"color:#999; text-align:center; padding:30px 0;\">After importing an aligned FASTA file, the converted single-line sequence will be displayed here.</p>","s4":"Table exported.","s5":"<span class=\"error\">❌ No content to copy.</span>","s6":"No content to copy.","s7":"<span class=\"error\">❌ Copy failed.</span>","s8":"No valid sequences found. Please check the FASTA format.","s9":"Sequence ","s10":" has length ","s11":", which differs from sequence 1 (length ","s12":"). Please make sure the sequences are aligned.","s13":"Loaded ","s14":" sequences, alignment length ","s15":", alphabet ","s16":"Loaded successfully.","s17":"Please select a file.","s18":"File read failed.","s19":"Please paste FASTA content first.","s20":"Result copied.","s21":"<strong>Sequences:</strong> "} };
window.__SITE_I18N_FMT = window.__SITE_I18N_FMT || {};
window.__SITE_I18N_FMT["055"] = {"f1":{"zh":"<strong>序列数：</strong>{{0}} 条 &nbsp;|&nbsp; <strong>比对长度：</strong>{{1}} &nbsp;|&nbsp; <strong>字母表：</strong><code>{{2}}</code>","en":"<strong>Sequences:</strong> {{0}} &nbsp;|&nbsp; <strong>Alignment length:</strong> {{1}} &nbsp;|&nbsp; <strong>Alphabet:</strong> <code>{{2}}</code>"}};
/* 055.Fasta_alignment_consensus.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "055");
(function () {
            'use strict';

            const PROB_PRECISION = 4;

            const fastaFile = document.getElementById('fastaFile');
            const fastaText = document.getElementById('fastaText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');

            const displayMode = document.getElementById('displayMode');
            const thresholdInput = document.getElementById('thresholdInput');
            const normalizeInput = document.getElementById('normalizeInput');
            const copyBtn = document.getElementById('copyBtn');
            const downloadBtn = document.getElementById('downloadBtn');
            const toolbarTip = document.getElementById('toolbarTip');

            const summaryEl = document.getElementById('summary');
            const motifBox = document.getElementById('motifBox');

            const state = {
                seqs: [],
                length: 0,
                letters: [],
                stats: []
            };

            let outputTsv = '';

            function escapeHtml(s) {
                return String(s).replace(/[&<>"']/g, function (m) {
                    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
                });
            }

            function showMsg(msg, type) {
                const prefix = type === 'success' ? '✅ ' : (type === 'error' ? '❌ ' : '');
                msgTip.innerHTML = '<span class="' + (type || '') + '">' + prefix + escapeHtml(msg) + '</span>';
                setTimeout(function () {
                    if (msgTip.innerHTML === '<span class="' + (type || '') + '">' + prefix + escapeHtml(msg) + '</span>') msgTip.innerHTML = '';
                }, 6000);
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function formatProbability(p) {
                if (!(p > 0)) return '0';
                let s = p.toFixed(PROB_PRECISION);
                s = s.replace(/0+$/, '').replace(/\.$/, '');
                return s || '0';
            }

            function getDisplayOptions() {
                const mode = displayMode.value;
                let threshold = parseFloat(thresholdInput.value);
                if (isNaN(threshold) || threshold < 0) threshold = 0;
                if (threshold > 1) threshold = 1;
                const normalize = mode === 'freq' && normalizeInput.checked;
                return { mode: mode, threshold: threshold, normalize: normalize };
            }

            function formatPosition(stat, opts) {
                const entries = Object.keys(stat.probs)
                    .filter(function (l) { return stat.probs[l] > opts.threshold; })
                    .map(function (l) { return [l, stat.counts[l], stat.probs[l]]; });

                entries.sort(function (a, b) {
                    if (b[2] !== a[2]) return b[2] - a[2];
                    return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0;
                });

                if (!entries.length) return '?';
                if (entries.length === 1) return entries[0][0];

                if (opts.mode === 'letters') {
                    return '[' + entries.map(function (e) { return e[0]; }).join('') + ']';
                }
                if (opts.mode === 'count') {
                    return '[' + entries.map(function (e) { return e[0] + ':' + e[1]; }).join(';') + ']';
                }

                let probs = entries.map(function (e) { return e[2]; });
                if (opts.normalize) {
                    const sum = probs.reduce(function (a, b) { return a + b; }, 0);
                    if (sum > 0) probs = probs.map(function (p) { return p / sum; });
                }
                return '[' + entries.map(function (e, i) {
                    return e[0] + ':' + formatProbability(probs[i]);
                }).join(';') + ']';
            }

            function parseFasta(text) {
                const lines = text.split(/\r?\n/);
                const seqs = [];
                let header = null;
                let seq = '';
                for (const line of lines) {
                    const trimmed = line.trim();
                    if (!trimmed) continue;
                    if (trimmed.charAt(0) === '>') {
                        if (header !== null && seq) seqs.push({ id: header, seq: seq });
                        header = trimmed.slice(1).trim();
                        seq = '';
                    } else {
                        seq += trimmed.replace(/\s+/g, '');
                    }
                }
                if (header !== null && seq) seqs.push({ id: header, seq: seq });
                return seqs;
            }

            function computeStats(seqs) {
                const length = seqs[0].seq.length;
                const letterSet = new Set();
                seqs.forEach(function (s) {
                    const up = s.seq.toUpperCase();
                    for (let i = 0; i < up.length; i++) letterSet.add(up.charAt(i));
                });
                const letters = Array.from(letterSet).sort(function (a, b) {
                    return a < b ? -1 : a > b ? 1 : 0;
                });

                const counts = [];
                for (let i = 0; i < length; i++) {
                    const o = {};
                    letters.forEach(function (l) { o[l] = 0; });
                    counts.push(o);
                }

                const total = seqs.length;
                seqs.forEach(function (s) {
                    const up = s.seq.toUpperCase();
                    for (let i = 0; i < length; i++) {
                        const ch = up.charAt(i);
                        if (counts[i][ch] !== undefined) counts[i][ch]++;
                    }
                });

                const stats = counts.map(function (c) {
                    const probs = {};
                    letters.forEach(function (l) {
                        if (c[l] > 0) probs[l] = c[l] / total;
                    });
                    return { counts: c, probs: probs };
                });

                return { length: length, letters: letters, stats: stats };
            }

            function buildConsensus() {
                const opts = getDisplayOptions();
                return state.stats.map(function (st) {
                    return formatPosition(st, opts);
                }).join('');
            }

            function renderSummary() {
                if (!state.seqs.length) {
                    summaryEl.innerHTML = '';
                    return;
                }
                summaryEl.innerHTML =
                    window.SITE_I18N.f('055','f1',[state.seqs.length, state.length, state.letters.map(escapeHtml).join(' ')]);
            }
            function renderTable() {
                if (!state.seqs.length) {
                    motifBox.innerHTML = __i18nT('s3');
                    return;
                }
                const consensus = buildConsensus();
                let html = '<div class="result-item"><div class="table-scroll"><table><thead><tr>';
                html += '<th>Motif_ID</th><th>Consensus</th><th>Sample_Size</th>';
                html += '</tr></thead><tbody>';
                html += '<tr>';
                html += '<td style="text-align:left; white-space:nowrap;">Consensus</td>';
                html += '<td style="text-align:left; word-break:break-all; font-family:Consolas,monospace;">' + escapeHtml(consensus) + '</td>';
                html += '<td style="text-align:left; font-family:Consolas,monospace;">' + state.seqs.length + '</td>';
                html += '</tr>';
                html += '</tbody></table></div></div>';
                motifBox.innerHTML = html;
            }

            function getOutputRows() {
                return [
                    ['Motif_ID', 'Consensus', 'Sample_Size'],
                    ['Consensus', buildConsensus(), String(state.seqs.length)]
                ];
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
                toast(__i18nT('s4'));
            }

            function copyTextToClipboard(text, tipEl, successText) {
                if (!text) {
                    if (tipEl) tipEl.innerHTML = __i18nT('s5');
                    toast(__i18nT('s6'));
                    return;
                }
                function done() {
                    if (tipEl) tipEl.innerHTML = '<span class="success">✅ ' + successText + '</span>';
                    toast(successText);
                }
                function fail() {
                    if (tipEl) tipEl.innerHTML = __i18nT('s7');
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

            function updateToolbar() {
                const has = state.seqs.length > 0;
                copyBtn.disabled = !has;
                downloadBtn.disabled = !has;
                outputTsv = has ? rowsToTsv(getOutputRows()) : '';
            }

            function loadSequences(text) {
                try {
                    const seqs = parseFasta(text);
                    if (seqs.length === 0) throw new Error(__i18nT('s8'));

                    const len = seqs[0].seq.length;
                    for (let i = 1; i < seqs.length; i++) {
                        if (seqs[i].seq.length !== len) {
                            throw new Error(__i18nT('s9') + (i + 1) + __i18nT('s10') + seqs[i].seq.length +
                                __i18nT('s11') + len + __i18nT('s12'));
                        }
                    }

                    const computed = computeStats(seqs);
                    state.seqs = seqs;
                    state.length = computed.length;
                    state.letters = computed.letters;
                    state.stats = computed.stats;

                    renderSummary();
                    renderTable();
                    updateToolbar();

                    showMsg(__i18nT('s13') + seqs.length + __i18nT('s14') + len +
                        __i18nT('s15') + computed.letters.join(','), 'success');
                    toast(__i18nT('s16'));
                } catch (e) {
                    state.seqs = [];
                    state.length = 0;
                    state.letters = [];
                    state.stats = [];
                    renderSummary();
                    renderTable();
                    updateToolbar();
                    showMsg(e.message, 'error');
                }
            }

            function syncNormalizeState() {
                normalizeInput.disabled = displayMode.value !== 'freq';
            }

            window.switchInputMode = function () {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    fastaFile.disabled = false;
                    fastaText.disabled = true;
                    fastaText.value = '';
                } else {
                    fastaFile.disabled = true;
                    fastaFile.value = '';
                    fastaText.disabled = false;
                }
            };

            loadBtn.addEventListener('click', function () {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    const file = fastaFile.files[0];
                    if (!file) {
                        showMsg(__i18nT('s17'), 'error');
                        return;
                    }
                    const reader = new FileReader();
                    reader.onload = function (e) {
                        fastaText.value = e.target.result;
                        loadSequences(e.target.result);
                    };
                    reader.onerror = function () {
                        showMsg(__i18nT('s18'), 'error');
                    };
                    reader.readAsText(file);
                } else {
                    const text = fastaText.value.trim();
                    if (!text) {
                        showMsg(__i18nT('s19'), 'error');
                        return;
                    }
                    loadSequences(text);
                }
            });

            exampleBtn.addEventListener('click', function () {
                const example = [
                    '>seq1',  'ATGCTAGCTTGCTAT',
                    '>seq2',  'ATGCTAGCTTGCTAT',
                    '>seq3',  'ATGCTAGCTTGCTAT',
                    '>seq4',  'ATGCTAGCTAGCTAT',
                    '>seq5',  'ATGCCAGG-AGCCAA',
                    '>seq6',  'ATGCCAGCNAGCTAG',
                    '>seq7',  'ATGCCAGCTAGCTAG',
                    '>seq8',  'GTGCCAGCTAGCTAG',
                    '>seq9',  'GTGCCAGCTAGCTAG',
                    '>seq10', 'GTGCCAGCTAGCTAG'
                ].join('\n');
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                switchInputMode();
                fastaText.value = example;
                loadSequences(example);
            });

            displayMode.addEventListener('change', function () {
                syncNormalizeState();
                renderTable();
                updateToolbar();
            });

            thresholdInput.addEventListener('input', function () {
                renderTable();
                updateToolbar();
            });

            normalizeInput.addEventListener('change', function () {
                renderTable();
                updateToolbar();
            });

            copyBtn.addEventListener('click', function () {
                if (!outputTsv) outputTsv = rowsToTsv(getOutputRows());
                copyTextToClipboard(outputTsv, toolbarTip, __i18nT('s20'));
            });

            downloadBtn.addEventListener('click', function () {
                if (!state.seqs.length) return;
                downloadRowsCsv(getOutputRows(), 'consensus_sequence.csv');
            });

            switchInputMode();
            syncNormalizeState();
            renderTable();
            updateToolbar();
        })();
