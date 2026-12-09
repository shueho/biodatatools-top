(function () {
    'use strict';

    const PC = window.PlotCommon;
    const EN = PlotI18N.lang() === 'en';

    const T = {
        importInfo: EN
            ? 'Usage is the same as the <a href="../../en/003.RSCU_plot.html" target="_blank" rel="noopener">RSCU codon plot</a>. If you have no RSCU values, compute them with MEGA or the <a href="../../en/002.RSCU.html" target="_blank" rel="noopener">RSCU calculator</a>, then paste the result table here.'
            : '用法与 <a href="../../ch/003.RSCU_plot.html" target="_blank" rel="noopener">RSCU密码子图</a>相同。如果没有 RSCU 值，可以用 MEGA 或者 <a href="../../ch/002.RSCU.html" target="_blank" rel="noopener">RSCU计算工具</a>算好再整块粘贴。',
        noData: EN ? '❌ Please import data first' : '❌ 请先导入数据',
        selectCols: EN ? '❌ Please select the amino acid, codon and RSCU columns' : '❌ 请在第2步选择氨基酸、密码子和 RSCU 值列',
        noValid: EN ? '❌ No valid plot data. Please check the amino acid / codon / RSCU columns' : '❌ 未能生成有效绘图数据，请检查氨基酸、密码子与 RSCU 值列',
        sameCol: EN ? '❌ The amino acid, codon and RSCU columns must be three different columns' : '❌ 氨基酸列、密码子列与 RSCU 值列不能选成同一列',
        colorEmpty: EN ? 'Colors will be shown here after data is imported' : '导入数据后将在此处显示配色',
        noGroup: EN ? '— none (single sequence) —' : '— 不使用（单序列） —',
        noGene: EN ? 'Import data to pick genes' : '导入数据后可勾选基因',
        pickGene: EN ? '❌ Please tick at least one gene' : '❌ 请至少勾选一个基因',
        axisPanelTitle: EN ? 'Axis settings' : '坐标轴设置',
        codonLabel: function (i) { return EN ? ('Codon ' + i) : ('密码子' + i); }
    };

    const EXAMPLE_RAW = [
        'Gene|Codon|Amino acid (1-letter)|Amino acid (3-letter)|Frequency|RSCU value',
        'nad4|UUU|F|Phe|6|0.8000',
        'nad4|UUC|F|Phe|9|1.2000',
        'nad4|UUA|L|Leu|19|1.1753',
        'nad4|UUG|L|Leu|1|0.0619',
        'nad4|UCU|S|Ser|2|0.3902',
        'nad4|UCC|S|Ser|16|3.1220',
        'nad4|UCA|S|Ser|12|2.3415',
        'nad4|UCG|S|Ser|0|0.0000',
        'nad4|UAU|Y|Tyr|4|0.6154',
        'nad4|UAC|Y|Tyr|9|1.3846',
        'nad4|UAA|TER|TER|0|0.0000',
        'nad4|UAG|TER|TER|0|0.0000',
        'nad4|UGU|C|Cys|0|0.0000',
        'nad4|UGC|C|Cys|3|2.0000',
        'nad4|UGA|W|Trp|12|2.0000',
        'nad4|UGG|W|Trp|0|0.0000',
        'nad4|CUU|L|Leu|5|0.3093',
        'nad4|CUC|L|Leu|22|1.3608',
        'nad4|CUA|L|Leu|43|2.6598',
        'nad4|CUG|L|Leu|7|0.4330',
        'nad4|CCU|P|Pro|7|0.9333',
        'nad4|CCC|P|Pro|10|1.3333',
        'nad4|CCA|P|Pro|12|1.6000',
        'nad4|CCG|P|Pro|1|0.1333',
        'nad4|CAU|H|His|4|0.5000',
        'nad4|CAC|H|His|12|1.5000',
        'nad4|CAA|Q|Gln|10|2.0000',
        'nad4|CAG|Q|Gln|0|0.0000',
        'nad4|CGU|R|Arg|0|0.0000',
        'nad4|CGC|R|Arg|3|1.0909',
        'nad4|CGA|R|Arg|8|2.9091',
        'nad4|CGG|R|Arg|0|0.0000',
        'nad4|AUU|I|Ile|13|0.6842',
        'nad4|AUC|I|Ile|25|1.3158',
        'nad4|AUA|M|Met|24|1.7143',
        'nad4|AUG|M|Met|4|0.2857',
        'nad4|ACU|T|Thr|6|0.4615',
        'nad4|ACC|T|Thr|23|1.7692',
        'nad4|ACA|T|Thr|23|1.7692',
        'nad4|ACG|T|Thr|0|0.0000',
        'nad4|AAU|N|Asn|2|0.3077',
        'nad4|AAC|N|Asn|11|1.6923',
        'nad4|AAA|K|Lys|11|2.0000',
        'nad4|AAG|K|Lys|0|0.0000',
        'nad4|AGU|S|Ser|1|0.1951',
        'nad4|AGC|S|Ser|10|1.9512',
        'nad4|AGA|S|Ser|0|0.0000',
        'nad4|AGG|S|Ser|0|0.0000',
        'nad4|GUU|V|Val|2|0.8889',
        'nad4|GUC|V|Val|2|0.8889',
        'nad4|GUA|V|Val|5|2.2222',
        'nad4|GUG|V|Val|0|0.0000',
        'nad4|GCU|A|Ala|4|0.5333',
        'nad4|GCC|A|Ala|14|1.8667',
        'nad4|GCA|A|Ala|11|1.4667',
        'nad4|GCG|A|Ala|1|0.1333',
        'nad4|GAU|D|Asp|1|1.0000',
        'nad4|GAC|D|Asp|1|1.0000',
        'nad4|GAA|E|Glu|8|1.7778',
        'nad4|GAG|E|Glu|1|0.2222',
        'nad4|GGU|G|Gly|1|0.2105',
        'nad4|GGC|G|Gly|8|1.6842',
        'nad4|GGA|G|Gly|8|1.6842',
        'nad4|GGG|G|Gly|2|0.4211',
        'nad5|UUU|F|Phe|10|0.6452',
        'nad5|UUC|F|Phe|21|1.3548',
        'nad5|UUA|L|Leu|7|0.3925',
        'nad5|UUG|L|Leu|0|0.0000',
        'nad5|UCU|S|Ser|7|1.1915',
        'nad5|UCC|S|Ser|13|2.2128',
        'nad5|UCA|S|Ser|17|2.8936',
        'nad5|UCG|S|Ser|0|0.0000',
        'nad5|UAU|Y|Tyr|6|0.9231',
        'nad5|UAC|Y|Tyr|7|1.0769',
        'nad5|UAA|TER|TER|1|2.0000',
        'nad5|UAG|TER|TER|0|0.0000',
        'nad5|UGU|C|Cys|1|0.4000',
        'nad5|UGC|C|Cys|4|1.6000',
        'nad5|UGA|W|Trp|11|1.8333',
        'nad5|UGG|W|Trp|1|0.1667',
        'nad5|CUU|L|Leu|17|0.9533',
        'nad5|CUC|L|Leu|35|1.9626',
        'nad5|CUA|L|Leu|45|2.5234',
        'nad5|CUG|L|Leu|3|0.1682',
        'nad5|CCU|P|Pro|4|0.4848',
        'nad5|CCC|P|Pro|13|1.5758',
        'nad5|CCA|P|Pro|16|1.9394',
        'nad5|CCG|P|Pro|0|0.0000',
        'nad5|CAU|H|His|4|0.6154',
        'nad5|CAC|H|His|9|1.3846',
        'nad5|CAA|Q|Gln|13|1.7333',
        'nad5|CAG|Q|Gln|2|0.2667',
        'nad5|CGU|R|Arg|1|0.5000',
        'nad5|CGC|R|Arg|2|1.0000',
        'nad5|CGA|R|Arg|5|2.5000',
        'nad5|CGG|R|Arg|0|0.0000',
        'nad5|AUU|I|Ile|24|0.8136',
        'nad5|AUC|I|Ile|35|1.1864',
        'nad5|AUA|M|Met|23|1.6429',
        'nad5|AUG|M|Met|5|0.3571',
        'nad5|ACU|T|Thr|8|0.4324',
        'nad5|ACC|T|Thr|33|1.7838',
        'nad5|ACA|T|Thr|32|1.7297',
        'nad5|ACG|T|Thr|1|0.0541',
        'nad5|AAU|N|Asn|4|0.3200',
        'nad5|AAC|N|Asn|21|1.6800',
        'nad5|AAA|K|Lys|20|1.7391',
        'nad5|AAG|K|Lys|3|0.2609',
        'nad5|AGU|S|Ser|0|0.0000',
        'nad5|AGC|S|Ser|10|1.7021',
        'nad5|AGA|S|Ser|0|0.0000',
        'nad5|AGG|S|Ser|0|0.0000',
        'nad5|GUU|V|Val|3|1.2000',
        'nad5|GUC|V|Val|1|0.4000',
        'nad5|GUA|V|Val|5|2.0000',
        'nad5|GUG|V|Val|1|0.4000',
        'nad5|GCU|A|Ala|10|0.8163',
        'nad5|GCC|A|Ala|21|1.7143',
        'nad5|GCA|A|Ala|18|1.4694',
        'nad5|GCG|A|Ala|0|0.0000',
        'nad5|GAU|D|Asp|2|0.5000',
        'nad5|GAC|D|Asp|6|1.5000',
        'nad5|GAA|E|Glu|12|1.7143',
        'nad5|GAG|E|Glu|2|0.2857',
        'nad5|GGU|G|Gly|4|0.5000',
        'nad5|GGC|G|Gly|11|1.3750',
        'nad5|GGA|G|Gly|15|1.8750',
        'nad5|GGG|G|Gly|2|0.2500',
        'cytb|UUU|F|Phe|4|0.2759',
        'cytb|UUC|F|Phe|25|1.7241',
        'cytb|UUA|L|Leu|5|0.4839',
        'cytb|UUG|L|Leu|0|0.0000',
        'cytb|UCU|S|Ser|0|0.0000',
        'cytb|UCC|S|Ser|12|3.4286',
        'cytb|UCA|S|Ser|12|3.4286',
        'cytb|UCG|S|Ser|1|0.2857',
        'cytb|UAU|Y|Tyr|2|0.2857',
        'cytb|UAC|Y|Tyr|12|1.7143',
        'cytb|UAA|TER|TER|1|2.0000',
        'cytb|UAG|TER|TER|0|0.0000',
        'cytb|UGU|C|Cys|2|1.3333',
        'cytb|UGC|C|Cys|1|0.6667',
        'cytb|UGA|W|Trp|10|1.8182',
        'cytb|UGG|W|Trp|1|0.1818',
        'cytb|CUU|L|Leu|10|0.9677',
        'cytb|CUC|L|Leu|23|2.2258',
        'cytb|CUA|L|Leu|23|2.2258',
        'cytb|CUG|L|Leu|1|0.0968',
        'cytb|CCU|P|Pro|3|0.4800',
        'cytb|CCC|P|Pro|8|1.2800',
        'cytb|CCA|P|Pro|13|2.0800',
        'cytb|CCG|P|Pro|1|0.1600',
        'cytb|CAU|H|His|1|0.1667',
        'cytb|CAC|H|His|11|1.8333',
        'cytb|CAA|Q|Gln|7|1.7500',
        'cytb|CAG|Q|Gln|1|0.2500',
        'cytb|CGU|R|Arg|0|0.0000',
        'cytb|CGC|R|Arg|4|2.0000',
        'cytb|CGA|R|Arg|3|1.5000',
        'cytb|CGG|R|Arg|1|0.5000',
        'cytb|AUU|I|Ile|11|0.6286',
        'cytb|AUC|I|Ile|24|1.3714',
        'cytb|AUA|M|Met|8|1.7778',
        'cytb|AUG|M|Met|1|0.2222',
        'cytb|ACU|T|Thr|1|0.1481',
        'cytb|ACC|T|Thr|16|2.3704',
        'cytb|ACA|T|Thr|10|1.4815',
        'cytb|ACG|T|Thr|0|0.0000',
        'cytb|AAU|N|Asn|5|0.4762',
        'cytb|AAC|N|Asn|16|1.5238',
        'cytb|AAA|K|Lys|10|2.0000',
        'cytb|AAG|K|Lys|0|0.0000',
        'cytb|AGU|S|Ser|0|0.0000',
        'cytb|AGC|S|Ser|3|0.8571',
        'cytb|AGA|S|Ser|0|0.0000',
        'cytb|AGG|S|Ser|0|0.0000',
        'cytb|GUU|V|Val|1|0.2353',
        'cytb|GUC|V|Val|3|0.7059',
        'cytb|GUA|V|Val|12|2.8235',
        'cytb|GUG|V|Val|1|0.2353',
        'cytb|GCU|A|Ala|3|0.4800',
        'cytb|GCC|A|Ala|14|2.2400',
        'cytb|GCA|A|Ala|8|1.2800',
        'cytb|GCG|A|Ala|0|0.0000',
        'cytb|GAU|D|Asp|2|0.6667',
        'cytb|GAC|D|Asp|4|1.3333',
        'cytb|GAA|E|Glu|6|1.7143',
        'cytb|GAG|E|Glu|1|0.2857',
        'cytb|GGU|G|Gly|0|0.0000',
        'cytb|GGC|G|Gly|12|2.0870',
        'cytb|GGA|G|Gly|8|1.3913',
        'cytb|GGG|G|Gly|3|0.5217'
    ];

    const EXAMPLE_TABLE = EXAMPLE_RAW.map(function (line) {
        return line.split('|').join('\t');
    }).join('\n');

    const ROLE_SELECTS = {
        groupColSel: 'group',
        aaColSel: 'aa',
        codonColSel: 'codon',
        rscuColSel: 'value'
    };

    function clamp(v, lo, hi) {
        return Math.min(hi, Math.max(lo, v));
    }

    function splitList(text) {
        return String(text == null ? '' : text)
            .split(/[,，;；\s]+/)
            .map(function (s) { return s.trim(); })
            .filter(Boolean);
    }

    function normColor(v) {
        const s = String(v == null ? '' : v).trim();
        if (!s || /^(none|null|transparent)$/i.test(s)) return null;
        return s;
    }

    function cell(row, key) {
        if (!key) return '';
        const v = row[key];
        return v == null ? '' : String(v).trim();
    }

    function thirdBase(codon) {
        const s = String(codon == null ? '' : codon).trim().toUpperCase();
        const ch = s ? s.charAt(s.length - 1) : '';
        return ch === 'T' ? 'U' : ch;
    }

    function thirdOrderChars(app) {
        const el = app.$('thirdBaseOrder');
        const raw = el ? String(el.value == null ? '' : el.value) : '';
        const chars = raw.replace(/[,，;；:：\s]+/g, '').toUpperCase().split('');
        const out = [];
        chars.forEach(function (c) {
            const v = c === 'T' ? 'U' : c;
            if (v && out.indexOf(v) < 0) out.push(v);
        });
        return out;
    }

    function sortCodonsByThird(codons, order) {
        if (!order.length || codons.length < 2) return codons;
        const rank = function (c) {
            const i = order.indexOf(thirdBase(c));
            return i < 0 ? order.length : i;
        };
        return codons.slice().sort(function (a, b) { return rank(a) - rank(b); });
    }

    function fillRoleSelect(app, id, key) {
        const sel = app.$(id);
        if (!sel) return;
        const headers = app.state.headers || [];
        const current = app.state.roles[key] || '';
        if (!headers.length) {
            sel.innerHTML = '<option value="">' + PlotI18N.t('notSelected') + '</option>';
            sel.disabled = true;
            return;
        }
        sel.disabled = false;
        const opts = [];
        if (key === 'group') {
            opts.push('<option value=""' + (current ? '' : ' selected') + '>' + T.noGroup + '</option>');
        }
        headers.forEach(function (h) {
            opts.push('<option value="' + PC.escapeHtml(h) + '"' +
                (h === current ? ' selected' : '') + '>' + PC.escapeHtml(h) + '</option>');
        });
        sel.innerHTML = opts.join('');
    }

    function fillAllRoleSelects(app) {
        fillRoleSelect(app, 'groupColSel', 'group');
        fillRoleSelect(app, 'aaColSel', 'aa');
        fillRoleSelect(app, 'codonColSel', 'codon');
        fillRoleSelect(app, 'rscuColSel', 'value');
    }

    function pickColumn(headers, patterns) {
        for (let i = 0; i < patterns.length; i++) {
            const hit = headers.filter(function (h) { return patterns[i].test(h); })[0];
            if (hit) return hit;
        }
        return '';
    }

    function guessColumns(headers) {
        const codon = pickColumn(headers, [/密码子/i, /codon/i]);
        const aa = pickColumn(headers, [
            /三字母|3.?letter|three.?letter/i,
            /氨基酸/i,
            /amino.?acid/i,
            /^aa$/i
        ]);
        const rscu = pickColumn(headers, [/rscu/i]);
        const group = pickColumn(headers, [/物种|基因|序列|样品/i, /species|gene|sample|seq/i]);

        const out = {
            group: group || '',
            aa: aa || headers[1] || headers[0] || '',
            codon: codon || headers[2] || headers[headers.length - 1] || '',
            value: rscu || headers[3] || headers[headers.length - 1] || ''
        };
        return out;
    }

    function geneList(app) {
        const key = app.state.roles.group;
        if (!key) return [];
        const seen = [];
        (app.state.data || []).forEach(function (row) {
            const v = cell(row, key);
            if (v && seen.indexOf(v) < 0) seen.push(v);
        });
        return seen;
    }

    function renderGeneChips(app) {
        const box = app.$('genePickBox');
        if (!box) return;
        const list = geneList(app);
        if (!app.state.roles.group || !list.length) {
            box.innerHTML = '<span style="color:#999;">' + (app.state.roles.group ? T.noGene : T.noGroup) + '</span>';
            return;
        }
        const picked = Array.isArray(app.state.selectedGenes) ? app.state.selectedGenes : list;
        box.innerHTML = list.map(function (g) {
            return '<label><input type="checkbox" class="gene-cb" value="' + PC.escapeHtml(g) + '"' +
                (picked.indexOf(g) >= 0 ? ' checked' : '') + '> ' + PC.escapeHtml(g) + '</label>';
        }).join('');
        if (!box._delegated) {
            box._delegated = true;
            box.addEventListener('change', function (e) {
                const t = e.target;
                if (!t || !t.classList || !t.classList.contains('gene-cb')) return;
                const picked = Array.prototype.slice
                    .call(box.querySelectorAll('.gene-cb:checked'))
                    .map(function (el) { return el.value; });
                if (!picked.length) {

                    app.state.selectedGenes = geneList(app).slice();
                    renderGeneChips(app);
                } else {
                    app.state.selectedGenes = picked;
                }
                syncStructure(app);
            });
        }
    }

    function syncGenes(app, reset) {
        const list = geneList(app);
        let picked = Array.isArray(app.state.selectedGenes) ? app.state.selectedGenes : [];
        picked = picked.filter(function (g) { return list.indexOf(g) >= 0; });
        if (reset || !picked.length) picked = list.slice();
        app.state.selectedGenes = picked;
        renderGeneChips(app);
    }

    function geneFilter(app) {
        if (!app.state.roles.group) return null;
        const list = geneList(app);
        const picked = Array.isArray(app.state.selectedGenes) ? app.state.selectedGenes : list;
        const valid = picked.filter(function (g) { return list.indexOf(g) >= 0; });
        return new Set(valid.length ? valid : list);
    }

    function buildModel(app) {
        const s = app.state;
        const groupEl = app.$('enableGroup');
        const useGroup = groupEl ? groupEl.checked : true;
        const stopSet = new Set(
            splitList(app.$('stopAminoInput') ? app.$('stopAminoInput').value : '')
                .map(function (x) { return x.toLowerCase(); })
        );

        const alignEl = app.$('alignThird');
        const thirdOrder = (alignEl && alignEl.checked) ? thirdOrderChars(app) : [];

        const filter = geneFilter(app);

        const rows = [];
        (s.data || []).forEach(function (row) {
            const aa = cell(row, s.roles.aa);
            const codon = cell(row, s.roles.codon);
            const raw = cell(row, s.roles.value);
            const v = Number(raw);
            if (!aa || !codon || raw === '' || !isFinite(v)) return;
            if (stopSet.has(aa.toLowerCase())) return;
            const gname = filter ? cell(row, s.roles.group) : '';
            if (filter && !filter.has(gname)) return;
            rows.push({ amino: aa, codon: codon, value: v, species: gname || 'Sample' });
        });
        if (!rows.length) return null;

        const allSpecies = [];
        rows.forEach(function (r) {
            if (allSpecies.indexOf(r.species) < 0) allSpecies.push(r.species);
        });
        const species = allSpecies;
        const mode = species.length > 1 ? 'group' : 'stack';

        const aaMap = new Map();
        rows.forEach(function (r) {
            if (!aaMap.has(r.amino)) aaMap.set(r.amino, []);
            aaMap.get(r.amino).push(r);
        });

        let aaList = Array.from(aaMap.keys());
        const customAA = splitList(app.$('aminoOrderInput') ? app.$('aminoOrderInput').value : '');
        if (customAA.length) {
            const head = customAA.filter(function (x) { return aaMap.has(x); });
            aaList = head.concat(aaList.filter(function (x) { return head.indexOf(x) < 0; }));
        } else {
            aaList.sort();
        }

        const units = [];
        aaList.forEach(function (aa) {
            const list = aaMap.get(aa);
            let buckets;

            if (useGroup) {
                const prefixMap = new Map();
                list.forEach(function (it) {
                    const p = (it.codon || '').slice(0, 2);
                    if (!prefixMap.has(p)) prefixMap.set(p, []);
                    prefixMap.get(p).push(it);
                });
                const keys = Array.from(prefixMap.keys());
                buckets = keys.map(function (k, i) {
                    return {
                        label: keys.length > 1 ? aa + (i + 1) : aa,
                        items: prefixMap.get(k)
                    };
                });
            } else {
                buckets = [{ label: aa, items: list }];
            }

            buckets.forEach(function (b) {
                const raw = [];
                b.items.forEach(function (it) {
                    if (raw.indexOf(it.codon) < 0) raw.push(it.codon);
                });

                const codons = sortCodonsByThird(raw, thirdOrder);
                units.push({ label: b.label, amino: aa, codons: codons, items: b.items });
            });
        });

        const seenLabel = new Set();
        const finalUnits = [];
        units.forEach(function (u) {
            let label = u.label;
            let k = 2;
            while (seenLabel.has(label)) { label = u.label + '_' + (k++); }
            seenLabel.add(label);
            u.label = label;
            finalUnits.push(u);
        });

        return { mode: mode, units: finalUnits, species: species };
    }

    function unitTotals(unit, species) {
        return species.map(function (sp) {
            const totals = new Array(unit.codons.length).fill(0);
            unit.items.forEach(function (it) {
                if (it.species !== sp) return;
                const idx = unit.codons.indexOf(it.codon);
                if (idx >= 0) totals[idx] += it.value;
            });
            return totals;
        });
    }

    function maxRankCount(app) {
        if (!app.state.roles.aa || !app.state.data || !app.state.data.length) return 0;
        let model = null;
        try { model = buildModel(app); } catch (e) { model = null; }
        if (!model) return 0;
        let n = 0;
        model.units.forEach(function (u) { n = Math.max(n, u.codons.length); });
        return n;
    }

    function isAlignOn(app) {
        const el = app.$('alignThird');
        return !!(el && el.checked);
    }

    function alignBaseList(app) {
        const order = thirdOrderChars(app);
        const bases = order.length ? order.slice() : ['U', 'C', 'A', 'G'];
        let model = null;
        try { model = buildModel(app); } catch (e) { model = null; }
        if (model) {
            model.units.forEach(function (u) {
                u.codons.forEach(function (cd) {
                    const b = thirdBase(cd);
                    if (b && bases.indexOf(b) < 0) bases.push(b);
                });
            });
        }
        return bases;
    }

    function baseRowName(b) {
        return EN ? (b + ' row') : (b + ' 行');
    }

    function rankColors(app, n) {
        const base = app.resolvePaletteColors(Math.max(1, n));
        const out = [];
        for (let i = 0; i < n; i++) {
            out.push(app.state.customColors[String(i + 1)] || base[i % base.length] || '#cccccc');
        }
        return out;
    }

    function refreshRankColors(app) {
        const box = app.$('colorAssignContainer');
        if (!box) return;
        const aligned = isAlignOn(app);
        const bases = aligned ? alignBaseList(app) : null;
        const n = aligned ? bases.length : maxRankCount(app);
        if (!n) {
            box.innerHTML = '<div class="color-assign-empty">' + T.colorEmpty + '</div>';
            return;
        }
        const base = app.resolvePaletteColors(n);
        const items = [];
        for (let i = 0; i < n; i++) {
            items.push({

                name: aligned ? baseRowName(bases[i]) : T.codonLabel(i + 1),
                color: app.state.customColors[String(i + 1)] || base[i % base.length] || '#cccccc'
            });
        }
        PC.renderColorAssignment(box, {
            items: items,
            onChange: function (idx, color) {
                app.state.customColors[String(idx + 1)] = color;
                if (app.state.currentSvg) app.drawChart();
            },
            onResetAll: function () {
                app.state.customColors = {};
                refreshRankColors(app);
                if (app.state.currentSvg) app.drawChart();
            }
        });
    }

    function niceTicks(min, max) {
        if (!(max > min)) return [min];
        const range = max - min;
        const rawStep = range / 5;
        const exp = Math.floor(Math.log10(rawStep));
        const base = Math.pow(10, exp);
        const f = rawStep / base;
        let step;
        if (f <= 1.414) step = base;
        else if (f <= 3.162) step = 2 * base;
        else if (f <= 7.071) step = 5 * base;
        else step = 10 * base;

        const ticks = [];
        const start = Math.ceil(min / step - 1e-9) * step;
        for (let v = start; v <= max + 1e-9; v += step) {
            ticks.push(Math.round(v * 1e6) / 1e6);
        }
        return ticks;
    }

    function pickTicks(cfg, domain) {
        const lo = Math.min(domain[0], domain[1]);
        const hi = Math.max(domain[0], domain[1]);
        if (window.PlotAxis && PlotAxis.resolveTicks) {
            const custom = PlotAxis.resolveTicks(cfg, null);
            if (custom && custom.length) {
                const inRange = custom.filter(function (v) { return v >= lo - 1e-9 && v <= hi + 1e-9; });
                if (inRange.length) return inRange;
            }
        }
        const ticks = niceTicks(lo, hi);
        if (ticks.length > 1) {
            const step = ticks[1] - ticks[0];
            if (step > 0 && step < 1) {
                const ints = [];
                for (let v = Math.ceil(lo - 1e-9); v <= hi + 1e-9; v += 1) ints.push(v);
                if (ints.length >= 2) return ints;
            }
        }
        return ticks.length ? ticks : [lo, hi];
    }

    function maxLabelWidth(values, fontSize) {
        let w = 0;
        (values || []).forEach(function (v) {
            w = Math.max(w, PC.estTextWidth(String(v), fontSize));
        });
        return w;
    }

    function fmtAxisValue(v) {
        if (!isFinite(v)) return '';
        if (Number.isInteger(v)) return String(v);
        return String(Math.round(v * 100) / 100);
    }

    function axisTitle(parent, opts) {
        parent.append('text')
            .attr('x', opts.x)
            .attr('y', opts.y)
            .attr('transform', opts.transform || null)
            .attr('text-anchor', opts.anchor || 'middle')
            .attr('dominant-baseline', opts.baseline || 'auto')
            .attr('font-size', opts.fontSize)
            .attr('font-weight', opts.bold ? 'bold' : 'normal')
            .attr('font-style', opts.italic ? 'italic' : 'normal')
            .attr('fill', opts.color || '#000000')
            .text(opts.text);
    }

    function createAxisState() {
        const st = PlotAxis.defaultState();

        const x = st.x;
        x.titleShow = false;
        x.titleContent = '';
        x.tickShow = true;
        x.tickLength = 4;
        x.tickDir = 'out';
        x.tickValueShow = true;
        x.tickFontSize = 18;
        x.tickBold = false;
        x.tickRotate = 0;
        x.gridShow = false;
        x.lineShow = true;
        x.lineWidth = 1;
        x.lineColor = '#333333';

        const y = st.y;
        y.titleShow = true;
        y.titleContent = 'RSCU';
        y.titleFontSize = 20;
        y.titleBold = true;
        y.titleItalic = false;
        y.tickShow = true;
        y.tickLength = 4;
        y.tickDir = 'out';
        y.tickValueShow = true;
        y.tickFontSize = 18;
        y.tickBold = false;
        y.tickRotate = 0;
        y.gridShow = false;
        y.gridColor = '#e3e9f1';
        y.gridDash = '3 3';
        y.lineShow = true;
        y.lineWidth = 1;
        y.lineColor = '#333333';
        y.domainAuto = true;
        return st;
    }

    function ensureAxisState(app) {
        const s = app.state;
        if (!s.axis || !s.axis.x || !s.axis.y || !s.axis.frame) s.axis = createAxisState();
        return s.axis;
    }

    function renderAxisPanel(app) {
        const host = app.$('axisPanelContainer');
        if (!host || !window.PlotAxis) return;
        const s = app.state;
        const axis = ensureAxisState(app);
        PlotAxis.render(host, {
            state: axis,
            title: T.axisPanelTitle,
            showDirection: false,
            axisTypes: { x: 'category', y: 'numeric' },
            features: { log: false, break: false, cross: false },
            onChange: function () { if (s.currentSvg) app.drawChart(); }
        });
    }

    function sizeIsAuto(el, canvasSize, prevCanvas) {
        if (!el) return true;
        const raw = String(el.value == null ? '' : el.value).trim();
        if (raw === '') return true;
        const v = Number(raw);
        if (!isFinite(v) || v <= 0) return true;
        if (Math.abs(Math.round(v) - Math.round(canvasSize)) < 1) return true;
        if (prevCanvas && Math.abs(Math.round(v) - Math.round(prevCanvas)) < 1) return true;
        return false;
    }

    function readParams(app) {
        const s = app.state;
        const pwEl = app.$('plotWidth');
        const phEl = app.$('plotHeight');
        const p = PC.readCommonParams(app, { width: 780, height: 640 });
        if (sizeIsAuto(pwEl, p.canvasWidth, s.lastCanvasW)) p.width = p.canvasWidth;
        if (sizeIsAuto(phEl, p.canvasHeight, s.lastCanvasH)) p.height = p.canvasHeight;
        const val = function (id, fb) {
            const el = app.$(id);
            return el ? el.value : fb;
        };
        const chk = function (id, fb) {
            const el = app.$(id);
            return el ? !!el.checked : fb;
        };

        p.barPadding = clamp(PC.num(app, 'barPadding', 0.3), 0.05, 0.8);
        p.innerPadding = clamp(PC.num(app, 'innerPadding', 0.08), 0, 0.4);
        p.clusterGap = clamp(PC.num(app, 'clusterGap', 0.06), 0, 0.5);
        p.barStrokeColor = normColor(val('barStrokeColor', '#ffffff'));
        p.barStrokeWidth = Math.max(0, PC.num(app, 'barStrokeWidth', 0.6));

        p.showBoxes = chk('showCodonBoxes', true);
        p.showBoxText = chk('showBoxText', true);
        p.boxWidth = Math.max(16, PC.num(app, 'boxWidth', 46));
        p.boxHeight = Math.max(10, PC.num(app, 'boxHeight', 20));
        p.boxGap = Math.max(0, PC.num(app, 'boxGap', 6));
        p.boxFontSize = Math.max(6, PC.num(app, 'boxFontSize', 15));
        p.alignThird = chk('alignThird', false);
        p.boxTextColor = val('boxTextColor', '#1b1b1b') || '#1b1b1b';
        p.boxStrokeColor = normColor(val('boxStrokeColor', '#333333'));
        p.boxRadius = Math.max(0, PC.num(app, 'boxRadius', 3));
        p.boxLabelGap = Math.max(0, PC.num(app, 'boxLabelGap', 14));
        p.boxReverse = chk('boxReverse', false);

        return p;
    }

    function drawChart(app) {
        const s = app.state;
        if (!s.data || !s.data.length) { app.showTip('msgTip3', T.noData, 'error'); return; }
        if (!s.roles.aa || !s.roles.codon || !s.roles.value) {
            app.showTip('msgTip3', T.selectCols, 'error');
            return;
        }
        if (s.roles.aa === s.roles.codon || s.roles.value === s.roles.codon || s.roles.aa === s.roles.value) {
            app.showTip('msgTip3', T.sameCol, 'error');
            return;
        }

        const model = buildModel(app);
        if (!model || !model.units.length) { app.showTip('msgTip3', T.noValid, 'error'); return; }

        const p = readParams(app);
        const labels = model.units.map(function (u) { return u.label; });

        let maxCodons = 0;
        let dataMax = 0;
        model.units.forEach(function (u) {
            maxCodons = Math.max(maxCodons, u.codons.length);
            unitTotals(u, model.species).forEach(function (totals) {
                let sum = 0;
                totals.forEach(function (v) { sum += v; });
                if (sum > dataMax) dataMax = sum;
            });
        });
        if (!(dataMax > 0)) { app.showTip('msgTip3', T.noValid, 'error'); return; }

        const colors = rankColors(app,
            p.alignThird ? Math.max(1, alignBaseList(app).length) : maxCodons);
        const fontFam = p.fontFamily;

        const axis = ensureAxisState(app);
        const cfgX = axis.x;
        const cfgY = axis.y;
        cfgX.fontFamily = fontFam;
        cfgY.fontFamily = fontFam;

        let yDomain = PlotAxis.resolveDomain(cfgY, [0, dataMax]);
        if (cfgY.domainAuto) {
            const hi = Math.max(yDomain[0], yDomain[1]);
            const probe = niceTicks(0, hi);
            const stp = probe.length > 1 ? probe[1] - probe[0] : (hi || 1);
            yDomain = [0, stp > 0 ? Math.ceil(hi / stp - 1e-9) * stp : hi];
        }
        const yTicks = pickTicks(cfgY, yDomain);

        const yTickTextW = cfgY.tickValueShow
            ? maxLabelWidth(yTicks.map(fmtAxisValue), cfgY.tickFontSize) : 0;
        const yTickLen = cfgY.tickShow ? cfgY.tickLength : 0;
        const yTitleRoom = (cfgY.titleShow && cfgY.titleContent)
            ? cfgY.titleFontSize + 12 : 0;
        const marginLeft = Math.round(
            10 + yTickLen + (yTickTextW ? yTickTextW + 6 : 0) + yTitleRoom
        );

        const longestX = labels.reduce(function (m, l) {
            return Math.max(m, PC.estTextWidth(l, cfgX.tickFontSize));
        }, 0);
        const rot = Math.abs(cfgX.tickRotate || 0) * Math.PI / 180;
        const xLabelDrop = (cfgX.tickShow ? cfgX.tickLength : 0) + 8;
        const xLabelH = cfgX.tickValueShow
            ? (rot > 0.001
                ? Math.min(220, xLabelDrop + Math.sin(rot) * longestX + cfgX.tickFontSize * 1.15)
                : cfgX.tickFontSize * 1.35)
            : 4;
        const xTitleRoom = (cfgX.titleShow && cfgX.titleContent)
            ? cfgX.titleFontSize + 8 : 0;
        const axisH = xLabelH + xTitleRoom;

        let gridBases = [];
        if (p.alignThird) gridBases = alignBaseList(app);

        function colorSlot(unit, ci) {
            if (!p.alignThird) return ci;
            const idx = gridBases.indexOf(thirdBase(unit.codons[ci]));
            return idx < 0 ? ci : idx;
        }

        const boxRows = p.showBoxes ? (p.alignThird ? gridBases.length : maxCodons) : 0;

        const boxArea = boxRows
            ? (boxRows * p.boxHeight + Math.max(0, boxRows - 1) * p.boxGap + p.boxLabelGap)
            : 0;

        const margin = {
            top: 16,
            right: 22,
            bottom: Math.round(axisH + boxArea + 14),
            left: marginLeft
        };

        const boxW = Math.max(220, p.width);
        const boxH = Math.max(160, p.height);
        const innerW = Math.max(60, boxW - margin.left - margin.right);
        const innerH = Math.max(80, boxH - margin.top - margin.bottom);
        const width = margin.left + innerW + margin.right;
        const height = margin.top + innerH + margin.bottom;
        const originX = Number(p.plotX) || 0;
        const originY = Number(p.plotY) || 0;

        const canvas = PlotCanvas.create(app.chartPreview, {
            width: width,
            height: height,
            canvasWidth: p.canvasWidth,
            canvasHeight: p.canvasHeight,
            plotX: originX,
            plotY: originY,
            fontFamily: fontFam,
            border: p.showCanvasBorder
        });
        s.lastCanvasW = p.canvasWidth;
        s.lastCanvasH = p.canvasHeight;
        s.currentSvg = canvas.node;

        const g = canvas.root.append('g')
            .attr('class', 'rscu-plot')
            .attr('transform', 'translate(' + margin.left + ',' + margin.top + ')');

        const y = d3.scaleLinear().domain(yDomain).range([innerH, 0]);

        let x0;
        if (model.mode === 'group') {
            x0 = d3.scaleBand()
                .domain(labels)
                .range([0, innerW])
                .paddingOuter(p.barPadding)
                .paddingInner(p.innerPadding);
        } else {
            x0 = d3.scaleBand()
                .domain(labels)
                .range([0, innerW])
                .padding(p.barPadding);
        }
        const x1 = model.mode === 'group'
            ? d3.scaleBand().domain(model.species).range([0, x0.bandwidth()]).padding(p.clusterGap)
            : null;

        PlotAxis.drawGrid(g, x0, cfgX, { x: 0, y: 0, w: innerW, h: innerH }, 'x', labels);
        PlotAxis.drawGrid(g, y, cfgY, { x: 0, y: 0, w: innerW, h: innerH }, 'y', yTicks);

        const clipId = PC.uid('rscu-clip');
        canvas.root.append('defs').append('clipPath')
            .attr('id', clipId)
            .append('rect')
            .attr('x', 0).attr('y', -0.5)
            .attr('width', innerW)
            .attr('height', innerH + 1);

        const barG = g.append('g')
            .attr('class', 'rscu-bars')
            .attr('clip-path', 'url(#' + clipId + ')');
        model.units.forEach(function (u) {
            const matrix = unitTotals(u, model.species);
            model.species.forEach(function (sp, si) {
                const totals = matrix[si];
                const bx = x0(u.label) + (x1 ? x1(sp) : 0);
                const bw = Math.max(0.5, x1 ? x1.bandwidth() : x0.bandwidth());
                let acc = 0;
                totals.forEach(function (v, ci) {
                    if (!(v > 0)) return;
                    const yTopPx = y(acc + v);
                    const hgt = Math.max(0, y(acc) - yTopPx);
                    barG.append('rect')
                        .attr('x', bx)
                        .attr('y', yTopPx)
                        .attr('width', bw)
                        .attr('height', hgt)
                        .attr('fill', colors[colorSlot(u, ci) % colors.length])
                        .attr('stroke', p.barStrokeColor || 'none')
                        .attr('stroke-width', p.barStrokeColor ? p.barStrokeWidth : 0);
                    acc += v;
                });
            });
        });

        const yAxis = g.append('g')
            .attr('class', 'rscu-y-axis')
            .call(d3.axisLeft(y).tickValues(yTicks).tickFormat(fmtAxisValue));
        PlotAxis.applyAxis(yAxis, cfgY, 'left');

        if (cfgY.titleShow && cfgY.titleContent) {
            const gap = yTickLen + (yTickTextW ? yTickTextW + 6 : 0) + cfgY.titleFontSize * 0.8;
            axisTitle(g, {
                x: 0, y: 0,
                transform: 'translate(' + (-gap) + ',' + (innerH / 2) + ') rotate(-90)',
                text: cfgY.titleContent,
                fontSize: cfgY.titleFontSize,
                bold: cfgY.titleBold,
                italic: cfgY.titleItalic,
                baseline: 'middle'
            });
        }

        const xAxis = g.append('g')
            .attr('class', 'rscu-x-axis')
            .attr('transform', 'translate(0,' + innerH + ')')
            .call(d3.axisBottom(x0));

        const halfBand = x0.bandwidth() / 2;
        xAxis.selectAll('.tick').attr('transform', function (d) {
            return 'translate(' + (x0(d) + halfBand) + ',0)';
        });
        PlotAxis.applyAxis(xAxis, cfgX, 'bottom');

        if (cfgX.tickRotate) {
            xAxis.selectAll('.tick text')
                .attr('x', 0).attr('y', 0)
                .attr('dx', '-0.25em').attr('dy', '0.35em')
                .attr('text-anchor', 'end')
                .attr('transform', 'translate(0,' + xLabelDrop + ') rotate(' + (-cfgX.tickRotate) + ')');
        }

        if (cfgX.titleShow && cfgX.titleContent) {
            axisTitle(g, {
                x: innerW / 2,
                y: innerH + xLabelH + cfgX.titleFontSize * 0.9,
                text: cfgX.titleContent,
                fontSize: cfgX.titleFontSize,
                bold: cfgX.titleBold,
                italic: cfgX.titleItalic,
                baseline: 'middle'
            });
        }

        if (p.showBoxes) {
            const baseY = innerH + axisH + p.boxLabelGap;
            const boxG = g.append('g').attr('class', 'rscu-codon-boxes');

            const pitch = (x0.step ? x0.step() : innerW / Math.max(1, labels.length));
            const boxW = Math.max(8, Math.min(p.boxWidth, x0.bandwidth(), pitch * 0.92));
            const maxTextW = Math.max(4, boxW - 4);

            let maxLabelLen = 1;
            model.units.forEach(function (u) {
                u.codons.forEach(function (cd) {
                    maxLabelLen = Math.max(maxLabelLen, String(cd).length);
                });
            });
            let boxFs = p.boxFontSize;
            if (maxLabelLen * boxFs * 0.62 > maxTextW) boxFs = Math.max(6, maxTextW / (maxLabelLen * 0.62));

            model.units.forEach(function (u) {
                const center = x0(u.label) + x0.bandwidth() / 2;

                const slots = [];
                u.codons.forEach(function (cd, ci) {
                    let slot;
                    if (p.alignThird) {
                        slot = gridBases.indexOf(thirdBase(cd));
                        if (slot < 0) slot = gridBases.length - 1;
                    } else {
                        slot = ci;
                    }
                    if (!slots[slot]) slots[slot] = [];
                    slots[slot].push({ cd: cd, ci: ci });
                });

                const rowCount = p.alignThird ? gridBases.length : maxCodons;
                slots.forEach(function (list, slot) {
                    if (!list || !list.length) return;
                    const row = p.boxReverse ? (rowCount - 1 - slot) : slot;
                    const by = baseY + row * (p.boxHeight + p.boxGap);
                    const cellW = boxW / list.length;
                    list.forEach(function (item, j) {
                        const bx = center - boxW / 2 + j * cellW;
                        boxG.append('rect')
                            .attr('x', bx)
                            .attr('y', by)
                            .attr('width', cellW)
                            .attr('height', p.boxHeight)
                            .attr('rx', p.boxRadius)
                            .attr('fill', colors[colorSlot(u, item.ci) % colors.length])
                            .attr('stroke', p.boxStrokeColor || 'none')
                            .attr('stroke-width', p.boxStrokeColor ? 1 : 0);

                        if (p.showBoxText) {
                            const label = String(item.cd);
                            const fitFs = (cellW - 3) / Math.max(1, label.length * 0.66);
                            const boxFsR = Math.round(Math.max(6, Math.min(boxFs, fitFs)) * 10) / 10;
                            boxG.append('text')
                                .attr('x', bx + cellW / 2)
                                .attr('y', by + p.boxHeight / 2 + boxFsR * 0.35)
                                .attr('text-anchor', 'middle')
                                .attr('font-size', boxFsR)
                                .attr('fill', p.boxTextColor)
                                .style('font-family', fontFam)
                                .text(item.cd);
                        }
                    });
                });
            });
        }

        PlotAxis.drawFrameAndRefLines(canvas.root, {
            plotX: margin.left,
            plotY: margin.top,
            plotW: innerW,
            plotH: innerH,
            xScale: function (v) { return margin.left + x0(v) + (x0.bandwidth ? x0.bandwidth() / 2 : 0); },
            yScale: function (v) { return margin.top + y(v); },
            axisCfg: axis
        });

        PlotAxis.applyFontFamily(canvas.root, fontFam);

        app.exportSvgBtn.disabled = false;
        app.exportPngBtn.disabled = false;
        app.showTip('msgTip3', PlotI18N.t('drawDone'), 'success');
    }

    function syncStructure(app) {
        refreshRankColors(app);
        if (app.state.currentSvg) app.drawChart();
    }

    function syncAlignEnabled(app) {
        const orderEl = app.$('thirdBaseOrder');
        const alignEl = app.$('alignThird');
        if (orderEl) orderEl.disabled = !(alignEl && alignEl.checked);
    }

    function bindInputs(app) {
        Object.keys(ROLE_SELECTS).forEach(function (id) {
            const sel = app.$(id);
            if (!sel) return;
            sel.addEventListener('change', function () {
                const key = ROLE_SELECTS[id];
                app.state.roles[key] = sel.value;
                if (key === 'group') {
                    app.state.selectedGenes = [];
                    syncGenes(app, true);
                }
                if (key === 'aa' || key === 'codon') app.state.customColors = {};
                syncStructure(app);
            });
        });

        const groupEl = app.$('enableGroup');
        if (groupEl) {
            groupEl.addEventListener('change', function () {
                app.state.customColors = {};
                syncStructure(app);
            });
        }

        const alignEl = app.$('alignThird');
        if (alignEl) {
            alignEl.addEventListener('change', function () {
                syncAlignEnabled(app);
                syncStructure(app);
            });
            syncAlignEnabled(app);
        }

        ['stopAminoInput', 'aminoOrderInput', 'thirdBaseOrder'].forEach(function (id) {
            const el = app.$(id);
            if (!el) return;
            el.addEventListener('change', function () { syncStructure(app); });
        });
    }

    PlotApp.create({
        exportName: 'rscu_codon_chart',
        importInfo: T.importInfo,
        exampleData: EXAMPLE_TABLE,

        stateExtra: {
            roles: { category: '', value: '', group: '', aa: '', codon: '' },
            selectedGenes: [],
            axis: createAxisState()
        },

        setup: function (app) {
            fillAllRoleSelects(app);
            bindInputs(app);
            renderAxisPanel(app);
            syncGenes(app, true);

            const cwEl = app.$('chartWidth');
            const chEl = app.$('chartHeight');
            if (cwEl) cwEl.value = 1200;
            if (chEl) chEl.value = 760;

            const preview = app.chartPreview;
            if (preview) {
                preview.addEventListener('pointerup', function () {
                    if (!app.state.currentSvg) return;
                    const wEl = app.$('chartWidth');
                    const hEl = app.$('chartHeight');
                    if (!wEl || !hEl) return;
                    const cw = Number(wEl.value);
                    const ch = Number(hEl.value);
                    if (!isFinite(cw) || !isFinite(ch)) return;
                    const dw = Math.abs(cw - (app.state.lastCanvasW || 0));
                    const dh = Math.abs(ch - (app.state.lastCanvasH || 0));
                    if (dw > 0.5 || dh > 0.5) app.drawChart();
                });
            }

            refreshRankColors(app);
        },

        onDataImported: function (app, res) {
            const s = app.state;
            const headers = res.headers || [];
            const types = res.columnTypes || {};
            const guess = guessColumns(headers);

            if (!/rscu/i.test(guess.value)) {
                const numCol = headers.filter(function (h) { return types[h] === 'numeric'; })[0];
                if (numCol) guess.value = numCol;
            }

            s.roles.group = guess.group;
            s.roles.aa = guess.aa;
            s.roles.codon = guess.codon;
            s.roles.value = guess.value;
            s.selectedGenes = [];
            s.customColors = {};

            const aminoEl = app.$('aminoOrderInput');
            if (aminoEl) aminoEl.value = '';

            fillAllRoleSelects(app);
            syncGenes(app, true);
            refreshRankColors(app);
        },

        onReset: function (app) {
            const s = app.state;
            s.roles = { category: '', value: '', group: '', aa: '', codon: '' };
            s.selectedGenes = [];
            s.customColors = {};
            const aminoEl = app.$('aminoOrderInput');
            if (aminoEl) aminoEl.value = '';
            fillAllRoleSelects(app);
            syncGenes(app, true);
            refreshRankColors(app);
        },

        onStateRestored: function (app) {
            fillAllRoleSelects(app);
            renderAxisPanel(app);
            syncAlignEnabled(app);
            syncGenes(app, false);
            refreshRankColors(app);
        },

        refreshColors: function (app) {
            refreshRankColors(app);
        },

        drawChart: function (app) {
            drawChart(app);
        }
    });
})();
