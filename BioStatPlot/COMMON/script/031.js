(function () {
    'use strict';

    const PC = window.PlotCommon;
    const EN = PlotI18N.lang() === 'en';

    const T = {
        noData: EN ? '❌ Please import data first' : '❌ 请先导入数据',
        selectSeq: EN ? '❌ Please select the sequence column' : '❌ 请选择序列列',
        noValid: EN ? '❌ No valid sequences found' : '❌ 未找到有效的序列',
        unequalLen: EN ? '❌ Error: aligned sequences have different lengths. Please pad them to equal length first.' : '❌ 错误：比对序列长度不一致，请先用序列操作工具补齐为等长后再绘图。',
        colorEmpty: EN ? 'Color groups will appear here after importing data' : '导入数据后将在此处显示每个分组的颜色',
        refNameNotFound: EN ? '❌ Reference sequence name not found: ' : '❌ 未找到参考序列名称：',
        refManualEmpty: EN ? '❌ Please enter a manual reference sequence' : '❌ 请输入手动指定的参考序列',
        refLengthMismatch: EN ? '❌ Manual reference sequence length must equal the alignment length' : '❌ 手动参考序列长度必须与比对序列长度一致',
        importInfo: EN
            ? 'A header row is required. Optionally one column as <strong>Sequence ID</strong> (text) and one column as <strong>aligned sequence</strong>. All sequences must have <strong>equal length</strong>; use <code>-</code> or <code>.</code> for gaps. Unequal lengths will raise an error.'
                + '<br>Have a FASTA file? Convert it to a table first with the <a href="../../en/041.FASTA_Table_converter.html" target="_blank" rel="noopener">FASTA / Table Converter</a>.'
            : '需包含表头。可选一列作为 <strong>序列ID</strong>（文本），一列为<strong>比对序列</strong>。所有序列必须<strong>等长</strong>，空缺用 <code>-</code> 或 <code>.</code> 表示；长度不一致会直接报错。'
                + '<br>如果是 FASTA 格式，可先用 <a href="../../ch/041.FASTA_Table_converter.html" target="_blank" rel="noopener">FASTA / 表格转换工具</a> 转成表格后再导入。'
    };

    const EX_DATA = 'Sequence_ID\tSequence\n' +
        'Seq_1\tACGTACGTAGTCAAGTTCGGATATGTACGGTTACCGATAGCTAGCTAGGATCCGTAAGCTTACGT\n' +
        'Seq_2\tACGTACGTAGTCAAGTTCGGATATGTACGGTTACCGATAGCTAGCTAGGATCCGTAAGCTTACGT\n' +
        'Seq_3\tACGTACGTAGTCAAGTTCGGCTATGTACGGTTACCGATAGATAGCTAGGATCCGTAAGCTTACGT\n' +
        'Seq_4\tACGTACGTAGCCAAGTTCGGATATGTACGGTTACCGATAGCTAGCTAGGAGCCGTAAGCTTACGT\n' +
        'Seq_5\tACGTACGTAGTCAAGTTCGGATAT-TACGGTTACCGATAGCTAGCTAGGATCCGTAAGCTTACGT\n' +
        'Seq_6\tACGTAAGTAGTCAAGTTCGGATATGTACGGTTACCTATAGCTAGCTAGGATCCGTCAGCTTACGT\n' +
        'Seq_7\tTCGTACGTAGTCAAGTTCGGATATGTACGGTTACCGATAGCTAGGTAGGATCCGTAAGCTTACGT\n' +
        'Seq_8\tACGTACGTAGTCAAGTTCGGATATGTACGGTTACCGATAGCTAGCTAGGATCCGTAAGCTGACCT';

    /* Same built-in schemes and color set as the Sequence Logo tool (026). */
    const BUILTIN_SCHEMES = {
        dna: [
            {
                key: 'base',
                name: 'Nucleotide Base',
                groups: [
                    { name: 'A', letters: ['A'], defaultColor: '#109648' },
                    { name: 'C', letters: ['C'], defaultColor: '#255C99' },
                    { name: 'G', letters: ['G'], defaultColor: '#F7B32B' },
                    { name: 'T/U', letters: ['T', 'U'], defaultColor: '#D62839' }
                ]
            },
            {
                key: 'purine',
                name: 'Purine / Pyrimidine',
                groups: [
                    { name: 'Purine', letters: ['A', 'G'], defaultColor: '#D62839' },
                    { name: 'Pyrimidine', letters: ['C', 'T', 'U'], defaultColor: '#255C99' }
                ]
            },
            {
                key: 'hbond',
                name: 'Hydrogen Bonds',
                groups: [
                    { name: 'Strong', letters: ['G', 'C'], defaultColor: '#D62839' },
                    { name: 'Weak', letters: ['A', 'T', 'U'], defaultColor: '#109648' }
                ]
            },
            {
                key: 'aminoketo',
                name: 'Amino / Keto',
                groups: [
                    { name: 'Amino', letters: ['A', 'C'], defaultColor: '#255C99' },
                    { name: 'Keto', letters: ['G', 'T', 'U'], defaultColor: '#F7B32B' }
                ]
            }
        ],
        protein: [
            {
                key: 'meme8',
                name: 'MEME 8 Groups',
                groups: [
                    { name: 'Hydrophobic', letters: ['A', 'C', 'F', 'I', 'L', 'M', 'V', 'W'], defaultColor: '#0000CC' },
                    { name: 'Acidic',      letters: ['D', 'E'],                              defaultColor: '#FF00FF' },
                    { name: 'Basic',       letters: ['K', 'R'],                              defaultColor: '#CC0000' },
                    { name: 'Histidine',   letters: ['H'],                                   defaultColor: '#FFCCCC' },
                    { name: 'Polar',       letters: ['N', 'Q', 'S', 'T'],                    defaultColor: '#008000' },
                    { name: 'Tyrosine',    letters: ['Y'],                                   defaultColor: '#33E6CC' },
                    { name: 'Glycine',     letters: ['G'],                                   defaultColor: '#FFB300' },
                    { name: 'Proline',     letters: ['P'],                                   defaultColor: '#FFFF00' }
                ]
            },
            {
                key: 'murphy5',
                name: 'Murphy 5 Groups',
                groups: [
                    { name: 'Hydrophobic', letters: ['A', 'C', 'F', 'I', 'L', 'M', 'V', 'W'], defaultColor: '#1F2937' },
                    { name: 'Acidic',      letters: ['D', 'E'],                              defaultColor: '#DC2626' },
                    { name: 'Basic',       letters: ['H', 'K', 'R'],                         defaultColor: '#2563EB' },
                    { name: 'Polar',       letters: ['N', 'Q', 'S', 'T', 'Y'],               defaultColor: '#2E8B57' },
                    { name: 'Special',     letters: ['G', 'P'],                              defaultColor: '#6B7280' }
                ]
            },
            {
                key: 'gavli7',
                name: 'GAVLI 7 Groups',
                groups: [
                    { name: 'GAVLI',           letters: ['G', 'A', 'V', 'L', 'I'], defaultColor: '#1F2937' },
                    { name: 'Aromatic',        letters: ['F', 'Y', 'W'],           defaultColor: '#92400E' },
                    { name: 'Sulfur',          letters: ['C', 'M'],                defaultColor: '#B45309' },
                    { name: 'Small Polar',     letters: ['S', 'T'],                defaultColor: '#2E8B57' },
                    { name: 'Basic',           letters: ['K', 'R', 'H'],           defaultColor: '#DC2626' },
                    { name: 'Acidic / Amide',  letters: ['D', 'E', 'N', 'Q'],      defaultColor: '#7C3AED' },
                    { name: 'Proline',         letters: ['P'],                     defaultColor: '#6B7280' }
                ]
            },
            {
                key: 'dayhoff6',
                name: 'Dayhoff 6 Groups',
                groups: [
                    { name: 'C',     letters: ['C'],                     defaultColor: '#EAB308' },
                    { name: 'STPAG', letters: ['S', 'T', 'P', 'A', 'G'], defaultColor: '#2E8B57' },
                    { name: 'NDEQ',  letters: ['N', 'D', 'E', 'Q'],      defaultColor: '#7C3AED' },
                    { name: 'HRK',   letters: ['H', 'R', 'K'],           defaultColor: '#2563EB' },
                    { name: 'MILV',  letters: ['M', 'I', 'L', 'V'],      defaultColor: '#1F2937' },
                    { name: 'FYW',   letters: ['F', 'Y', 'W'],           defaultColor: '#92400E' }
                ]
            },
            {
                key: 'tri3',
                name: '3 Groups (Hydro/Polar/Charged)',
                groups: [
                    { name: 'Hydrophobic', letters: ['A', 'C', 'F', 'I', 'L', 'M', 'V', 'W', 'P', 'G'], defaultColor: '#1F2937' },
                    { name: 'Polar',       letters: ['N', 'Q', 'S', 'T', 'Y'],                       defaultColor: '#2E8B57' },
                    { name: 'Charged',     letters: ['D', 'E', 'K', 'R', 'H'],                       defaultColor: '#DC2626' }
                ]
            },
            {
                key: 'chemistry',
                name: 'WebLogo Chemistry',
                groups: [
                    { name: 'Polar',       letters: ['G', 'S', 'T', 'Y', 'C'], defaultColor: '#2E8B57' },
                    { name: 'Neutral',     letters: ['Q', 'N'], defaultColor: '#8B5CF6' },
                    { name: 'Basic',       letters: ['K', 'R', 'H'], defaultColor: '#2563EB' },
                    { name: 'Acidic',      letters: ['D', 'E'], defaultColor: '#DC2626' },
                    { name: 'Hydrophobic', letters: ['A', 'V', 'L', 'I', 'P', 'W', 'F', 'M'], defaultColor: '#1F2937' }
                ]
            },
            {
                key: 'clustal',
                name: 'Clustal X',
                groups: [
                    { name: 'Acidic',      letters: ['D', 'E'],           defaultColor: '#DC2626' },
                    { name: 'Basic',       letters: ['K', 'R'],           defaultColor: '#2563EB' },
                    { name: 'Polar',       letters: ['S', 'T', 'N', 'Q'], defaultColor: '#2E8B57' },
                    { name: 'Hydrophobic', letters: ['A', 'V', 'L', 'I', 'M'], defaultColor: '#1F2937' },
                    { name: 'Aromatic',    letters: ['F', 'W', 'Y'],      defaultColor: '#92400E' },
                    { name: 'Special',     letters: ['G', 'P', 'C'],      defaultColor: '#6B7280' },
                    { name: 'Histidine',   letters: ['H'],                defaultColor: '#0EA5E9' }
                ]
            },
            {
                key: 'charges',
                name: 'Charges / Polarity',
                groups: [
                    { name: 'Positive',    letters: ['K', 'R', 'H'], defaultColor: '#2563EB' },
                    { name: 'Negative',    letters: ['D', 'E'], defaultColor: '#DC2626' },
                    { name: 'Polar',       letters: ['S', 'T', 'N', 'Q', 'C', 'Y'], defaultColor: '#2E8B57' },
                    { name: 'Hydrophobic', letters: ['A', 'V', 'L', 'I', 'M', 'F', 'W', 'P'], defaultColor: '#1F2937' },
                    { name: 'Special',     letters: ['G'], defaultColor: '#6B7280' }
                ]
            }
        ]
    };

    function esc(s) { return PC.escapeHtml(String(s == null ? '' : s)); }

    function isGap(ch) { return ch === '-' || ch === '*' || ch === '.'; }

    function getSeqType(app) {
        const el = app.$('seqType');
        return (el && el.value) || 'dna';
    }

    function getAlphabet(seqType) {
        if (seqType === 'protein') return 'ACDEFGHIKLMNPQRSTVWY'.split('');
        return 'ACGTU'.split('');
    }

    function parseCustomGroups(text) {
        if (!text || !String(text).trim()) return [];
        const raw = String(text);
        const parts = (raw.indexOf('\n') >= 0) ? raw.split(/\r?\n/) : raw.split(/[;；]/);
        const groups = [];
        parts.forEach(function (part, idx) {
            const line = part.trim();
            if (!line) return;
            let name = 'Group ' + (idx + 1);
            let lettersPart = line;
            const m = line.match(/^([^:：]+)[:：](.+)$/);
            if (m) {
                name = m[1].trim();
                lettersPart = m[2];
            }
            const letters = lettersPart.replace(/[^A-Za-z]/g, '').toUpperCase().split('');
            if (!letters.length) return;
            groups.push({ name: name, letters: letters, defaultColor: null });
        });
        return groups;
    }

    function normalizeSeq(raw) {
        return String(raw == null ? '' : raw).trim().toUpperCase().replace(/[.\s_*]/g, '-');
    }

    function buildSequences(app) {
        const s = app.state;
        const seqCol = s.roles.seq;
        if (!seqCol) return [];
        const idCol = s.roles.id && s.roles.id !== seqCol ? s.roles.id : null;
        const out = [];
        s.data.forEach(function (row, idx) {
            const raw = row[seqCol];
            if (!raw || !String(raw).trim()) return;
            const seq = normalizeSeq(raw);
            if (!seq) return;
            const id = idCol
                ? (String(row[idCol] || '').trim() || ('Sequence ' + (idx + 1)))
                : ('Sequence ' + (idx + 1));
            out.push({ id: id, seq: seq, prefix: null });
        });
        return out;
    }

    function buildPrefixes(seqs) {
        seqs.forEach(function (o) {
            const arr = [0];
            let n = 0;
            for (let i = 0; i < o.seq.length; i++) {
                if (!isGap(o.seq[i])) n++;
                arr.push(n);
            }
            o.prefix = arr;
        });
    }

    function buildReference(app, seqs, seqType) {
        const $ = app.$;
        const checked = document.querySelector('input[name="consensusMode"]:checked');
        const mode = (checked && checked.value) || 'auto';
        const L = seqs[0].seq.length;
        const unknown = seqType === 'protein' ? 'X' : 'N';
        const out = [];

        if (mode === 'name') {
            const name = (($('consensusNameInput') && $('consensusNameInput').value) || '').trim();
            const found = seqs.find(function (s) { return s.id === name; });
            if (!found) return { error: T.refNameNotFound + name, seq: null };
            return { error: null, seq: found.seq };
        }

        if (mode === 'manual') {
            const raw = (($('consensusManualText') && $('consensusManualText').value) || '').trim();
            if (!raw) return { error: T.refManualEmpty, seq: null };
            const seq = normalizeSeq(raw);
            if (seq.length !== L) return { error: T.refLengthMismatch, seq: null };
            return { error: null, seq: seq };
        }

        const ignoreGaps = $('consensusIgnoreGaps') ? $('consensusIgnoreGaps').checked : true;
        const threshold = Math.max(0, Math.min(1, PC.num(app, 'consensusThreshold', 0)));
        for (let j = 0; j < L; j++) {
            const counts = {};
            let total = 0;
            seqs.forEach(function (s) {
                const ch = s.seq[j] || '-';
                if (ignoreGaps && isGap(ch)) return;
                counts[ch] = (counts[ch] || 0) + 1;
                total++;
            });
            let best = '-';
            let bestCount = 0;
            Object.keys(counts).forEach(function (ch) {
                if (counts[ch] > bestCount || (counts[ch] === bestCount && ch < best)) {
                    best = ch;
                    bestCount = counts[ch];
                }
            });
            if (bestCount === 0 || (total > 0 && bestCount / total < threshold)) best = unknown;
            out.push(best);
        }
        return { error: null, seq: out.join('') };
    }

    function resolveGroups(app) {
        const s = app.state;
        const seqType = getSeqType(app);
        let groups = [];
        if (s.colorMode === 'custom') {
            groups = parseCustomGroups(s.customGroupsText);
        } else if (s.colorMode === 'none') {
            groups = getAlphabet(seqType).map(function (L) {
                return { name: L, letters: [L], defaultColor: null };
            });
        } else {
            const schemes = BUILTIN_SCHEMES[seqType] || [];
            let scheme = schemes.find(function (sc) { return sc.key === s.builtinScheme; });
            if (!scheme) scheme = schemes[0];
            if (scheme) {
                groups = scheme.groups.map(function (g) {
                    return { name: g.name, letters: g.letters.slice(), defaultColor: g.defaultColor };
                });
            }
        }

        const actualLetters = new Set();
        const seqs = buildSequences(app);
        seqs.forEach(function (o) {
            const matches = o.seq.match(/[A-Za-z]/g);
            if (matches) matches.forEach(function (L) { actualLetters.add(L.toUpperCase()); });
        });
        if (actualLetters.size > 0) {
            const defined = new Set();
            groups.forEach(function (g) { g.letters.forEach(function (L) { defined.add(L); }); });
            const other = [];
            actualLetters.forEach(function (L) { if (!defined.has(L)) other.push(L); });
            if (other.length > 0) {
                other.sort();
                const og = groups.find(function (g) { return g.name.toLowerCase() === 'other'; });
                if (og) other.forEach(function (L) { if (og.letters.indexOf(L) === -1) og.letters.push(L); });
                else groups.push({ name: 'Other', letters: other, defaultColor: '#9CA3AF' });
            }
        }
        return groups;
    }

    function resolveGroupColors(app, groups) {
        const palette = app.resolvePaletteColors(groups.length);
        const map = {};
        groups.forEach(function (g, i) {
            map[g.name] = app.state.customColors[g.name] || palette[i] || g.defaultColor || '#cccccc';
        });
        return map;
    }

    function fillSeqIdSelect(app) {
        const sel = app.$('seqIdColSel');
        if (!sel) return;
        const s = app.state;
        if (!s.headers.length) {
            sel.innerHTML = '<option value="">' + (EN ? 'None (Auto)' : '无（自动编号）') + '</option>';
            sel.disabled = true;
            return;
        }
        sel.disabled = false;
        let html = '<option value="">' + (EN ? 'None (Auto)' : '无（自动编号）') + '</option>';
        html += s.headers.map(function (h) {
            return '<option value="' + esc(h) + '"' + (h === s.roles.id ? ' selected' : '') + '>' + esc(h) + '</option>';
        }).join('');
        sel.innerHTML = html;
    }

    function fillSeqColSelect(app) {
        const sel = app.$('seqColSel');
        if (!sel) return;
        const s = app.state;
        if (!s.headers.length) {
            sel.innerHTML = '<option value="">' + (EN ? '— Please import data —' : '— 请先导入数据 —') + '</option>';
            sel.disabled = true;
            return;
        }
        sel.disabled = false;
        sel.innerHTML = s.headers.map(function (h) {
            return '<option value="' + esc(h) + '"' + (h === s.roles.seq ? ' selected' : '') + '>' + esc(h) + '</option>';
        }).join('');
    }

    function fillReferenceNameList(app) {
        const dl = app.$('consensusNameList');
        if (!dl) return;
        const seqs = buildSequences(app);
        dl.innerHTML = seqs.map(function (o) { return '<option value="' + esc(o.id) + '"></option>'; }).join('');
    }

    function refreshBuiltinSchemeSelect(app) {
        const sel = app.$('builtinSchemeSel');
        if (!sel) return;
        const schemes = BUILTIN_SCHEMES[getSeqType(app)] || [];
        sel.innerHTML = schemes.map(function (sc) {
            return '<option value="' + sc.key + '">' + esc(sc.name) + '</option>';
        }).join('');
        const cur = app.state.builtinScheme;
        if (cur && schemes.some(function (sc) { return sc.key === cur; })) sel.value = cur;
        else if (schemes.length) {
            sel.value = schemes[0].key;
            app.state.builtinScheme = schemes[0].key;
        }
        updateBuiltinHint(app);
    }

    function updateBuiltinHint(app) {
        const el = app.$('builtinGroupHint');
        if (!el) return;
        const schemes = BUILTIN_SCHEMES[getSeqType(app)] || [];
        const scheme = schemes.find(function (sc) { return sc.key === app.state.builtinScheme; });
        if (!scheme) { el.innerHTML = ''; return; }
        el.innerHTML = scheme.groups.map(function (g) {
            return '<strong>' + esc(g.name) + '</strong>: ' + g.letters.join(' ');
        }).join(' | ');
    }

    function applyBuiltinScheme(app, key) {
        app.state.builtinScheme = key;
        app.state.customColors = {};
        const schemes = BUILTIN_SCHEMES[getSeqType(app)] || [];
        const scheme = schemes.find(function (sc) { return sc.key === key; });
        if (scheme) {
            scheme.groups.forEach(function (g) {
                if (g.defaultColor) app.state.customColors[g.name] = g.defaultColor;
            });
        }
        updateBuiltinHint(app);
    }

    function updateColorModeUI(app) {
        const mode = app.state.colorMode || 'builtin';
        const builtinWrap = app.$('builtinSchemeWrap');
        const customWrap = app.$('customGroupWrap');
        if (builtinWrap) builtinWrap.style.display = mode === 'builtin' ? '' : 'none';
        if (customWrap) customWrap.style.display = mode === 'custom' ? '' : 'none';
    }

    function updateReferenceUI() {
        const checked = document.querySelector('input[name="consensusMode"]:checked');
        const mode = (checked && checked.value) || 'auto';
        const auto = document.getElementById('consensusAutoWrap');
        const name = document.getElementById('consensusNameWrap');
        const manual = document.getElementById('consensusManualWrap');
        if (auto) auto.style.display = mode === 'auto' ? '' : 'none';
        if (name) name.style.display = mode === 'name' ? '' : 'none';
        if (manual) manual.style.display = mode === 'manual' ? '' : 'none';
    }

    function refreshColorAssign(app) {
        const container = app.$('colorAssignContainer');
        if (!container) return;
        const groups = resolveGroups(app);
        if (!groups.length) {
            container.innerHTML = '<div class="color-assign-empty">' + T.colorEmpty + '</div>';
            return;
        }
        const colors = resolveGroupColors(app, groups);
        const items = groups.map(function (g) {
            return { name: g.name + ' (' + g.letters.join(',') + ')', color: colors[g.name] };
        });
        PC.renderColorAssignment(container, {
            items: items,
            onChange: function (idx, newColor) {
                const g = groups[idx];
                if (!g) return;
                app.state.customColors[g.name] = newColor;
                if (app.state.currentSvg) app.drawChart();
            },
            onResetAll: function () {
                app.state.customColors = {};
                if (app.state.colorMode === 'builtin') {
                    const schemes = BUILTIN_SCHEMES[getSeqType(app)] || [];
                    const scheme = schemes.find(function (sc) { return sc.key === app.state.builtinScheme; });
                    if (scheme) {
                        scheme.groups.forEach(function (g) {
                            if (g.defaultColor) app.state.customColors[g.name] = g.defaultColor;
                        });
                    }
                }
                refreshColorAssign(app);
                if (app.state.currentSvg) app.drawChart();
            }
        });
    }

    function fillLetterFontSelect(app) {
        const sel = app.$('msaLetterFont');
        if (!sel) return;
        const cur = app.state.msaLetterFont || 'Arial';
        sel.innerHTML = PC.fontOptionsHTML(cur);
        app.state.msaLetterFont = sel.value || cur;
    }

    function val(app, id, fallback) {
        const el = app.$(id);
        return el && el.value != null ? el.value : fallback;
    }

    function checked(app, id, fallback) {
        const el = app.$(id);
        return el ? el.checked : fallback;
    }

    function customChar(app, id) {
        const v = String(val(app, id, '') || '');
        const arr = Array.from(v);
        return arr.length ? arr[0] : '';
    }

    function applyCase(ch, mode) {
        if (!ch) return '';
        if (mode === 'upper') return ch.toUpperCase();
        if (mode === 'lower') return ch.toLowerCase();
        return ch;
    }

    function displayLetter(rawCh, refCh, p, isReference) {
        if (isReference) return applyCase(rawCh, p.letterCase);
        if (isGap(rawCh)) return p.gapChar;
        let mode = 'origin';
        let custom = '';
        if (refCh != null && rawCh === refCh) {
            mode = p.sameMode;
            custom = p.sameChar;
        } else {
            mode = p.diffMode;
            custom = p.diffChar;
        }
        return mode === 'custom' ? custom : applyCase(rawCh, p.letterCase);
    }

    function readParams(app) {
        const p = PC.readCommonParams(app, { width: 900, height: 600 });
        p.minBand = Math.max(4, PC.num(app, 'msaMinBand', 6));
        p.colGap = Math.max(0, PC.num(app, 'msaColGap', 0));
        p.minRowH = Math.max(10, PC.num(app, 'msaMinRowH', 20));
        p.rowGap = Math.max(0, PC.num(app, 'msaRowGap', 2));
        p.blockGap = Math.max(0, PC.num(app, 'msaBlockGap', 10));

        p.letterFont = app.state.msaLetterFont || val(app, 'msaLetterFont', 'Arial');
        p.letterFontSize = PC.num(app, 'msaLetterFontSize', 12);
        p.showLetters = checked(app, 'msaShowLetters', true);
        p.letterBold = checked(app, 'msaLetterBold', true);
        p.letterItalic = checked(app, 'msaLetterItalic', false);
        p.letterColor = val(app, 'msaLetterColor', '#182320');
        p.blockBorder = checked(app, 'msaBlockBorder', false);
        p.blockBorderColor = val(app, 'msaBlockBorderColor', '#ffffff');

        p.showNames = checked(app, 'msaShowNames', true);
        p.nameFontSize = PC.num(app, 'msaNameFontSize', 12);
        p.nameColor = val(app, 'msaNameColor', '#333333');
        p.nameBold = checked(app, 'msaNameBold', false);
        p.nameWidth = Math.max(0, PC.num(app, 'msaNameWidth', 0));

        p.consPos = val(app, 'msaConsPos', 'bottom');
        p.consGap = Math.max(0, PC.num(app, 'msaConsGap', 10));
        p.consLabelFontSize = PC.num(app, 'msaConsLabelFontSize', 12);
        p.consLabelColor = val(app, 'msaConsLabelColor', '#1f4068');
        p.consDivider = checked(app, 'msaConsDivider', true);
        p.showConsensus = checked(app, 'showConsensus', true);
        p.consLabel = (String(val(app, 'consensusLabel', '') || '')).trim() || (EN ? 'Reference' : '参考序列');

        p.showXAxis = checked(app, 'msaShowXAxis', true);
        p.showXTickLabels = checked(app, 'msaShowXTickLabels', true);
        p.xTickInterval = Math.max(0, Math.round(PC.num(app, 'msaXTickInterval', 1)));
        p.tickFontSize = PC.num(app, 'msaTickFontSize', 11);
        p.tickBold = checked(app, 'msaTickBold', false);
        p.tickItalic = checked(app, 'msaTickItalic', false);
        p.axisColor = val(app, 'msaAxisColor', '#333333');
        p.axisWidth = Math.max(0, PC.num(app, 'msaAxisWidth', 1));
        p.tickLength = Math.max(0, PC.num(app, 'msaTickLength', 4));

        const target = document.querySelector('input[name="colorTarget"]:checked');
        p.colorTarget = target ? target.value : 'background';
        p.colorThreshold = Math.max(0, Math.min(100, PC.num(app, 'colorThreshold', 0))) / 100;
        p.colorSame = checked(app, 'colorSame', true);
        p.colorDiff = checked(app, 'colorDiff', true);
        p.colorGap = checked(app, 'colorGap', false);
        p.gapColor = val(app, 'gapColor', '#d9d9d9');
        p.uniformBgColor = val(app, 'uniformBgColor', '#ffffff');
        p.uncoloredBgColor = val(app, 'uncoloredBgColor', '#f2f2f2');
        p.uncoloredTextColor = val(app, 'uncoloredTextColor', '#888888');
        p.fillOpacity = Math.max(0, Math.min(100, PC.num(app, 'msaFillOpacity', 100))) / 100;

        p.charsPerLine = Math.max(5, Math.min(1000, Math.round(PC.num(app, 'msaCharsPerLine', 80))));
        p.posDisplay = val(app, 'msaPosDisplay', 'end');
        p.wrapGap = checked(app, 'msaWrapGap', true);

        p.letterCase = val(app, 'msaLetterCase', 'origin');
        p.sameMode = val(app, 'msaSameMode', 'origin');
        p.sameChar = customChar(app, 'msaSameChar');
        p.diffMode = val(app, 'msaDiffMode', 'origin');
        p.diffChar = customChar(app, 'msaDiffChar');
        p.gapChar = customChar(app, 'msaGapChar');
        return p;
    }

    // 逐列统计每个字符在该列中的占比：上色判定按"字符"而非整列，
    // 例如一列 AAT、阈值 60%：A 占 2/3 达标上色，T 占 1/3 不达标不上色
    function computeColumnRatios(seqs, L) {
        const total = seqs.length || 1;
        const ratios = new Array(L);
        for (let j = 0; j < L; j++) {
            const counts = {};
            seqs.forEach(function (o) {
                const ch = o.seq[j] || '-';
                if (isGap(ch)) return;
                counts[ch] = (counts[ch] || 0) + 1;
            });
            const map = {};
            Object.keys(counts).forEach(function (ch) { map[ch] = counts[ch] / total; });
            ratios[j] = map;
        }
        return ratios;
    }

    function drawChart(app) {
        const s = app.state;
        if (!s.data || !s.data.length) { app.showTip('msgTip3', T.noData, 'error'); return; }
        if (!s.roles.seq) { app.showTip('msgTip3', T.selectSeq, 'error'); return; }

        const seqs = buildSequences(app);
        if (!seqs.length) { app.showTip('msgTip3', T.noValid, 'error'); return; }

        const L = seqs[0].seq.length;
        if (seqs.some(function (o) { return o.seq.length !== L; })) {
            app.showTip('msgTip3', T.unequalLen, 'error');
            return;
        }
        buildPrefixes(seqs);

        const seqType = getSeqType(app);
        const ref = buildReference(app, seqs, seqType);
        if (ref.error) { app.showTip('msgTip3', ref.error, 'error'); return; }

        const groups = resolveGroups(app);
        if (!groups.length) { app.showTip('msgTip3', T.noValid, 'error'); return; }
        const groupColors = resolveGroupColors(app, groups);
        const letterColor = {};
        groups.forEach(function (g) {
            g.letters.forEach(function (ch) { letterColor[ch] = groupColors[g.name]; });
        });
        const colorOfLetter = function (ch) { return letterColor[ch] || letterColor[String(ch).toUpperCase()] || '#888888'; };

        const p = readParams(app);
        const ratios = computeColumnRatios(seqs, L);

        const per = Math.min(L, p.charsPerLine);
        const blockCount = Math.max(1, Math.ceil(L / per));
        const rowH = p.minRowH;
        const blockH = rowH;
        const outer = 18;
        const nameW = p.showNames
            ? (p.nameWidth > 0 ? p.nameWidth : Math.min(220, Math.max(70, PC.estTextWidth(seqs[0].id, p.nameFontSize) + 16)))
            : 8;
        const posW = p.posDisplay === 'none' ? 0 : (p.posDisplay === 'align' ? 48 : 42);
        const colGapTotal = Math.max(0, per - 1) * p.colGap;

        const consH = p.showConsensus ? blockH + 6 : 0;
        const consGapTotal = p.showConsensus ? p.consGap : 0;
        const topPad = 16;
        const axisH = p.showXAxis ? (p.tickLength + p.tickFontSize + 14) : 8;

        // 垂直方向只取面板值，画布尺寸变化不改动行/块间距
        const rowGap = p.rowGap;
        const blockGapPx = p.wrapGap && blockCount > 1 ? p.blockGap : 0;
        const rowsH = seqs.length * rowH + Math.max(0, seqs.length - 1) * rowGap;
        const blockInnerH = rowsH + consGapTotal + consH + axisH;
        const naturalH = topPad + outer * 2 + blockCount * blockInnerH + (blockCount - 1) * blockGapPx;
        const height = Math.max(120, p.height, naturalH);

        let width = Math.max(120, p.width);
        let canvas = PlotCanvas.create(app.chartPreview, {
            width: width,
            height: height,
            canvasWidth: Math.max(width, PC.num(app, 'chartWidth', 0)),
            canvasHeight: Math.max(height, PC.num(app, 'chartHeight', 0)),
            plotX: p.plotX,
            plotY: p.plotY,
            fontFamily: p.fontFamily,
            border: p.showCanvasBorder
        });
        let svg = canvas.root;
        s.currentSvg = canvas.node;
        let contentG = svg.append('g').attr('class', 'msa-content');

        // 先画图例取真实宽度，序列区再按剩余宽度排布
        let legendGroup = null;
        let legendBoxW = 0;
        let legendBoxH = 0;
        const drawLegendInto = function (svgNode, w, h) {
            legendGroup = null;
            legendBoxW = 0;
            legendBoxH = 0;
            if (!p.showLegend || !groups.length) return;
            const items = groups.map(function (g) {
                return { name: g.name, letters: g.letters, percent: null };
            });
            const colors = groups.map(function (g) { return groupColors[g.name]; });
            legendGroup = PC.drawLegendOverlay(svgNode, {
                p: Object.assign({}, p, { width: w, height: h }),
                items: items,
                colors: colors,
                shape: 'rect',
                anchor: 'right-middle',
                margin: 12,
                labelFormatter: function (it) {
                    return it.name + (it.letters && it.letters.length ? ' (' + it.letters.join('') + ')' : '');
                }
            });
            if (legendGroup) {
                const hit = legendGroup.select('.legend-hit');
                legendBoxW = parseFloat(hit.attr('width')) || 0;
                legendBoxH = parseFloat(hit.attr('height')) || 0;
            }
        };
        drawLegendInto(svg, width, height);

        // 水平排布：列宽按可用宽度均分，且不小于"每列最小宽度"
        let legendReserve = legendBoxW ? legendBoxW + 12 : 0;
        let availW = width - outer * 2 - nameW - posW - legendReserve - colGapTotal;
        let bandW = availW / per;
        if (!isFinite(bandW) || bandW <= 0) bandW = 8;
        bandW = Math.max(p.minBand, Math.min(60, bandW));

        let plotW = bandW * per + colGapTotal;
        let contentW = nameW + plotW + posW;
        const needW = outer * 2 + contentW + legendReserve;

        // 最小列宽导致画布放不下时，自动加宽（与高度按内容取大值一致）
        if (needW > width + 0.5) {
            width = needW;
            canvas = PlotCanvas.create(app.chartPreview, {
                width: width,
                height: height,
                fontFamily: p.fontFamily,
                border: p.showCanvasBorder
            });
            svg = canvas.root;
            s.currentSvg = canvas.node;
            contentG = svg.append('g').attr('class', 'msa-content');
            drawLegendInto(svg, width, height);
            legendReserve = legendBoxW ? legendBoxW + 12 : 0;
            availW = width - outer * 2 - nameW - posW - legendReserve - colGapTotal;
            bandW = Math.max(p.minBand, Math.min(60, availW / per));
            plotW = bandW * per + colGapTotal;
            contentW = nameW + plotW + posW;
        }

        const plotX = outer + nameW;
        const blockX = function (k) { return plotX + k * (bandW + p.colGap); };

        function drawRow(seqText, y, label, isReference, start, end, posLabel) {
            const g = contentG.append('g').attr('class', 'msa-row');
            for (let j = start; j < end; j++) {
                const k = j - start;
                const raw = seqText[j] || '-';
                const gap = isGap(raw);
                const sameAsRef = raw === ref.seq[j];
                const groupColor = colorOfLetter(raw);
                let isColored = false;
                let useGapColor = false;
                if (gap) {
                    isColored = p.colorGap;
                    useGapColor = true;
                } else if (sameAsRef ? p.colorSame : p.colorDiff) {
                    // 按该字符在本列的占比与阈值比较，未达阈值的字符保持不上色
                    const share = ratios[j] ? (ratios[j][raw] || 0) : 0;
                    isColored = share >= p.colorThreshold;
                }
                const fillColor = useGapColor ? p.gapColor : groupColor;
                let rectFill;
                let textFill;
                if (p.colorTarget === 'text') {
                    rectFill = p.uniformBgColor;
                    textFill = isColored ? fillColor : p.uncoloredTextColor;
                } else {
                    rectFill = isColored ? fillColor : p.uncoloredBgColor;
                    textFill = p.letterColor;
                }
                // 透明度只作用于真正上色的部分；未上色的底色/字色保持不透明
                const rectOpacity = (p.colorTarget !== 'text' && isColored) ? p.fillOpacity : 1;
                const textOpacity = (p.colorTarget === 'text' && isColored) ? p.fillOpacity : 1;
                g.append('rect')
                    .attr('class', 'msa-block')
                    .attr('x', blockX(k)).attr('y', y)
                    .attr('width', bandW).attr('height', blockH)
                    .attr('fill', rectFill)
                    .attr('fill-opacity', rectOpacity)
                    .attr('stroke', p.blockBorder ? p.blockBorderColor : 'none')
                    .attr('stroke-width', p.blockBorder ? 0.6 : 0);
                const disp = displayLetter(raw, ref.seq[j], p, isReference);
                if (p.showLetters && disp) {
                    g.append('text')
                        .attr('class', 'msa-letter')
                        .attr('x', blockX(k) + bandW / 2)
                        .attr('y', y + blockH / 2)
                        .attr('text-anchor', 'middle')
                        .attr('dominant-baseline', 'central')
                        .attr('font-size', Math.min(p.letterFontSize, bandW * 1.05, blockH * 0.95))
                        .attr('font-weight', p.letterBold ? 'bold' : 'normal')
                        .attr('font-style', p.letterItalic ? 'italic' : 'normal')
                        .attr('fill', textFill)
                        .attr('fill-opacity', textOpacity)
                        .text(disp);
                }
            }
            if (label != null) {
                g.append('text')
                    .attr('class', 'msa-name')
                    .attr('x', plotX - 8)
                    .attr('y', y + blockH / 2)
                    .attr('text-anchor', 'end')
                    .attr('dominant-baseline', 'central')
                    .attr('font-size', p.nameFontSize)
                    .attr('font-weight', p.nameBold ? 'bold' : 'normal')
                    .attr('fill', isReference ? p.consLabelColor : p.nameColor)
                    .text(label);
            }
            if (posLabel != null && p.posDisplay !== 'none') {
                const posX = p.posDisplay === 'align'
                    ? (plotX + plotW + 6)
                    : blockX(end - start - 1) + bandW + 6;
                g.append('text')
                    .attr('class', 'msa-pos')
                    .attr('x', posX)
                    .attr('y', y + blockH / 2)
                    .attr('text-anchor', 'start')
                    .attr('dominant-baseline', 'central')
                    .attr('font-size', Math.min(p.tickFontSize, p.nameFontSize))
                    .attr('fill', p.axisColor)
                    .text(String(posLabel));
            }
            return g;
        }

        let contentBottom = topPad;
        for (let b = 0; b < blockCount; b++) {
            const start = b * per;
            const end = Math.min(L, start + per);
            let y = topPad + b * (blockInnerH + blockGapPx);
            const drawRefTop = p.consPos === 'top' && p.showConsensus;
            if (drawRefTop) {
                drawRow(ref.seq, y, p.consLabel, true, start, end, null);
                y += consH + consGapTotal;
                if (p.consDivider) {
                    contentG.append('line')
                        .attr('x1', plotX).attr('x2', plotX + plotW)
                        .attr('y1', y - consGapTotal / 2).attr('y2', y - consGapTotal / 2)
                        .attr('stroke', '#cccccc').attr('stroke-width', 1)
                        .attr('stroke-dasharray', '4 3');
                }
            }
            const alignBottom = y + rowsH;
            seqs.forEach(function (o) {
                drawRow(o.seq, y, p.showNames ? o.id : (p.showConsensus ? '' : null), false,
                    start, end, o.prefix[end]);
                y += rowH + rowGap;
            });
            contentBottom = alignBottom;
            if (p.consPos === 'bottom' && p.showConsensus) {
                y = alignBottom + consGapTotal;
                if (p.consDivider) {
                    contentG.append('line')
                        .attr('x1', plotX).attr('x2', plotX + plotW)
                        .attr('y1', alignBottom + consGapTotal / 2).attr('y2', alignBottom + consGapTotal / 2)
                        .attr('stroke', '#cccccc').attr('stroke-width', 1)
                        .attr('stroke-dasharray', '4 3');
                }
                drawRow(ref.seq, y, p.consLabel, true, start, end, null);
                contentBottom = y + consH;
            }

            if (p.showXAxis) {
                const lineY = contentBottom + 10;
                if (p.axisWidth > 0) {
                    contentG.append('line')
                        .attr('x1', plotX).attr('x2', plotX + plotW)
                        .attr('y1', lineY).attr('y2', lineY)
                        .attr('stroke', p.axisColor).attr('stroke-width', p.axisWidth);
                }
                let step = p.xTickInterval;
                if (step === 0) step = Math.max(1, Math.ceil((end - start) / 20));
                for (let j = start; j < end; j++) {
                    if ((j - start) % step !== 0 && j !== end - 1) continue;
                    const tx = blockX(j - start) + bandW / 2;
                    if (p.tickLength > 0) {
                        contentG.append('line')
                            .attr('x1', tx).attr('x2', tx)
                            .attr('y1', lineY).attr('y2', lineY + p.tickLength)
                            .attr('stroke', p.axisColor).attr('stroke-width', p.axisWidth);
                    }
                    if (p.showXTickLabels) {
                        contentG.append('text')
                            .attr('class', 'msa-tick')
                            .attr('x', tx).attr('y', lineY + p.tickLength + 4 + p.tickFontSize)
                            .attr('text-anchor', 'middle')
                            .attr('font-size', p.tickFontSize)
                            .attr('font-weight', p.tickBold ? 'bold' : 'normal')
                            .attr('font-style', p.tickItalic ? 'italic' : 'normal')
                            .attr('fill', p.axisColor)
                            .text(String(j + 1));
                    }
                }
            }
        }

        // 图形实际范围（序列块 + 参考序列 + 坐标轴）
        const figBottom = p.showXAxis
            ? (contentBottom + 10 + p.tickLength + 4 + p.tickFontSize)
            : contentBottom;
        const figH = Math.max(1, figBottom - topPad);

        // 水平：列宽铺满时不平移；被最小/最大列宽卡住时整体居中
        const totalW = contentW + (legendBoxW ? 12 + legendBoxW : 0);
        const dx = Math.max(0, (width - totalW) / 2 - outer);
        // 垂直：画布高于图形时，多出的空白上下均分（不改动行/块间距）
        const dy = Math.max(0, (height - figH - outer * 2) / 2);
        if (dx > 0.5 || dy > 0.5) {
            contentG.attr('transform', 'translate(' + dx + ',' + dy + ')');
        }

        if (legendGroup) {
            const d = legendGroup.datum() || {};
            const baseX = outer + dx + contentW + 12;
            // 图例默认落在图形正右方，垂直与图形居中对齐
            const baseY = dy + topPad + Math.max(0, (figH - legendBoxH) / 2);
            const off = (app.state && app.state.legendOffset) || { dx: 0, dy: 0 };
            legendGroup.datum(Object.assign({}, d, { baseX: baseX, baseY: baseY }));
            legendGroup.attr('transform',
                'translate(' + (baseX + off.dx) + ',' + (baseY + off.dy) + ')');
        }

        if (p.fontFamily) svg.selectAll('text').style('font-family', p.fontFamily);
        svg.selectAll('.msa-letter').style('font-family', p.letterFont);

        app.exportSvgBtn.disabled = false;
        app.exportPngBtn.disabled = false;
        app.showTip('msgTip3', PlotI18N.t('drawDone'), 'success');
    }

    PlotApp.create({
        exportName: 'msa_plot',
        exampleData: EX_DATA,
        importInfo: T.importInfo,

        stateExtra: {
            roles: { id: '', seq: '' },
            colorMode: 'builtin',
            builtinScheme: '',
            customGroupsText: '',
            customColors: {},
            msaLetterFont: 'Arial'
        },

        syncLegendTitle: function (app) {
            const input = app.$('legendTitle');
            if (!app.state.legendTitleEdited && input) {
                input.value = 'Groups';
            }
        },

        refreshColors: function (app) {
            refreshColorAssign(app);
        },

        setup: function (app) {
            const s = app.state;

            app.syncLegendTitle();
            fillLetterFontSelect(app);

            updateReferenceUI();
            document.querySelectorAll('input[name="consensusMode"]').forEach(function (r) {
                r.addEventListener('change', updateReferenceUI);
            });
            document.querySelectorAll('input[name="colorTarget"]').forEach(function (r) {
                r.addEventListener('change', function () {
                    if (s.currentSvg) app.drawChart();
                });
            });

            const idSel = app.$('seqIdColSel');
            if (idSel) {
                idSel.addEventListener('change', function () {
                    s.roles.id = idSel.value;
                    fillReferenceNameList(app);
                    if (s.currentSvg) app.drawChart();
                });
            }
            const seqSel = app.$('seqColSel');
            if (seqSel) {
                seqSel.addEventListener('change', function () {
                    s.roles.seq = seqSel.value;
                    fillReferenceNameList(app);
                    refreshColorAssign(app);
                    if (s.currentSvg) app.drawChart();
                });
            }

            const seqTypeSel = app.$('seqType');
            if (seqTypeSel) {
                seqTypeSel.addEventListener('change', function () {
                    refreshBuiltinSchemeSelect(app);
                    const schemes = BUILTIN_SCHEMES[getSeqType(app)] || [];
                    if (schemes.length) applyBuiltinScheme(app, schemes[0].key);
                    refreshColorAssign(app);
                    if (s.currentSvg) app.drawChart();
                });
            }

            document.querySelectorAll('input[name="colorMode"]').forEach(function (r) {
                r.addEventListener('change', function () {
                    const target = document.querySelector('input[name="colorMode"]:checked');
                    if (!target) return;
                    s.colorMode = target.value;
                    updateColorModeUI(app);
                    refreshColorAssign(app);
                    if (s.currentSvg) app.drawChart();
                });
            });

            const schemeSel = app.$('builtinSchemeSel');
            if (schemeSel) {
                schemeSel.addEventListener('change', function () {
                    applyBuiltinScheme(app, schemeSel.value);
                    refreshColorAssign(app);
                    if (s.currentSvg) app.drawChart();
                });
            }

            const customText = app.$('customGroupText');
            if (customText) {
                customText.addEventListener('input', function () {
                    s.customGroupsText = customText.value;
                    refreshColorAssign(app);
                    if (s.currentSvg) app.drawChart();
                });
            }

            const customFile = app.$('customGroupFile');
            if (customFile) {
                customFile.addEventListener('change', function () {
                    const f = customFile.files && customFile.files[0];
                    if (!f) return;
                    const reader = new FileReader();
                    reader.onload = function (ev) {
                        const text = String(ev.target.result || '');
                        s.customGroupsText = text;
                        if (customText) customText.value = text;
                        const radio = document.querySelector('input[name="colorMode"][value="custom"]');
                        if (radio) radio.checked = true;
                        s.colorMode = 'custom';
                        updateColorModeUI(app);
                        refreshColorAssign(app);
                        if (s.currentSvg) app.drawChart();
                    };
                    reader.readAsText(f);
                    customFile.value = '';
                });
            }

            const fontSel = app.$('msaLetterFont');
            if (fontSel) {
                fontSel.addEventListener('change', function () {
                    s.msaLetterFont = fontSel.value;
                    if (s.currentSvg) app.drawChart();
                });
            }
        },

        onDataImported: function (app, res) {
            const s = app.state;
            const headers = s.headers || [];
            const idCol = headers.find(function (h) {
                return /^(sequence_?id|id|name|序列(名称|id)|名称|编号)$/i.test(String(h).trim());
            }) || '';
            const seqCol = headers.find(function (h) { return h !== idCol && /^(sequence|seq|序列)$/i.test(String(h).trim()); }) ||
                headers.find(function (h) { return h !== idCol && /seq|sequence|序列/i.test(h); }) ||
                headers.find(function (h) { return h !== idCol && (s.columnTypes && s.columnTypes[h]) === 'categorical'; }) ||
                headers.find(function (h) { return h !== idCol; }) || headers[0] || '';
            s.roles.seq = seqCol || '';
            s.roles.id = idCol;

            fillSeqIdSelect(app);
            fillSeqColSelect(app);
            fillReferenceNameList(app);

            let hasNonDNA = false;
            s.data.forEach(function (row) {
                const raw = row[s.roles.seq];
                if (!raw) return;
                const letters = String(raw).replace(/[^A-Za-z]/g, '').toUpperCase();
                for (let i = 0; i < letters.length; i++) {
                    if ('ACGTU'.indexOf(letters[i]) < 0) { hasNonDNA = true; break; }
                }
            });
            const seqTypeSel = app.$('seqType');
            if (seqTypeSel) seqTypeSel.value = hasNonDNA ? 'protein' : 'dna';
            refreshBuiltinSchemeSelect(app);
            const schemes = BUILTIN_SCHEMES[getSeqType(app)] || [];
            if (schemes.length) applyBuiltinScheme(app, schemes[0].key);
            refreshColorAssign(app);
        },

        onRoleChanged: function (app) {
            fillReferenceNameList(app);
        },

        onReset: function (app) {
            const s = app.state;
            s.columnTypes = {};
            s.roles = { id: '', seq: '' };
            s.customColors = {};
            s.colorMode = 'builtin';
            s.builtinScheme = '';
            s.customGroupsText = '';
            s.msaLetterFont = 'Arial';

            const ct = app.$('customGroupText');
            if (ct) ct.value = '';
            const radio = document.querySelector('input[name="colorMode"][value="builtin"]');
            if (radio) radio.checked = true;
            const bgRadio = document.getElementById('colorTargetBg');
            if (bgRadio) bgRadio.checked = true;
            const autoRadio = document.getElementById('consensusModeAuto');
            if (autoRadio) autoRadio.checked = true;
            updateReferenceUI();

            const setV = function (id, v) { const el = app.$(id); if (el) el.value = v; };
            const setC = function (id, v) { const el = app.$(id); if (el) el.checked = v; };
            setV('consensusThreshold', 0);
            setV('consensusNameInput', '');
            setV('consensusManualText', '');
            setV('consensusLabel', 'Reference');
            setC('consensusIgnoreGaps', true);
            setC('showConsensus', true);

            setV('colorThreshold', 0);
            setC('colorSame', true);
            setC('colorDiff', true);
            setC('colorGap', false);
            setV('gapColor', '#d9d9d9');
            setV('uniformBgColor', '#ffffff');
            setV('uncoloredBgColor', '#f2f2f2');
            setV('uncoloredTextColor', '#888888');
            setV('msaCharsPerLine', 80);
            setV('msaPosDisplay', 'end');
            setC('msaWrapGap', true);
            setV('msaLetterCase', 'origin');
            setV('msaSameMode', 'origin');
            setV('msaSameChar', '.');
            setV('msaDiffMode', 'origin');
            setV('msaDiffChar', '');
            setV('msaGapChar', '-');

            setV('msaMinBand', 6);
            setV('msaColGap', 0);
            setV('msaMinRowH', 20);
            setV('msaRowGap', 2);
            setV('msaBlockGap', 10);
            setV('msaLetterFontSize', 12);
            setC('msaShowLetters', true);
            setC('msaLetterBold', true);
            setC('msaLetterItalic', false);
            setV('msaLetterColor', '#182320');
            setV('msaFillOpacity', 100);
            setC('msaBlockBorder', false);
            setV('msaBlockBorderColor', '#ffffff');
            setC('msaShowNames', true);
            setV('msaNameFontSize', 12);
            setV('msaNameColor', '#333333');
            setC('msaNameBold', false);
            setV('msaNameWidth', 0);
            setV('msaConsPos', 'bottom');
            setV('msaConsGap', 10);
            setV('msaConsLabelFontSize', 12);
            setV('msaConsLabelColor', '#1f4068');
            setC('msaConsDivider', true);
            setC('msaShowXAxis', true);
            setC('msaShowXTickLabels', true);
            setV('msaXTickInterval', 1);
            setV('msaTickFontSize', 11);
            setC('msaTickBold', false);
            setC('msaTickItalic', false);
            setV('msaAxisColor', '#333333');
            setV('msaAxisWidth', 1);
            setV('msaTickLength', 4);

            fillLetterFontSelect(app);
            fillSeqIdSelect(app);
            fillSeqColSelect(app);
            fillReferenceNameList(app);
            refreshBuiltinSchemeSelect(app);
            updateColorModeUI(app);
            refreshColorAssign(app);
        },

        onStateRestored: function (app) {
            const s = app.state;
            const radio = document.querySelector('input[name="colorMode"][value="' + (s.colorMode || 'builtin') + '"]');
            if (radio) radio.checked = true;
            const ct = app.$('customGroupText');
            if (ct) ct.value = s.customGroupsText || '';
            updateReferenceUI();
            fillLetterFontSelect(app);
            fillSeqIdSelect(app);
            fillSeqColSelect(app);
            fillReferenceNameList(app);
            refreshBuiltinSchemeSelect(app);
            updateColorModeUI(app);
            refreshColorAssign(app);
        },

        drawChart: function (app) {
            drawChart(app);
        }
    });
})();
