/* 007 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["007"] = { zh: {"s1":"无效字符: \"","s2":"无法确定","s3":"无法确定","s4":" (存在稀有/模糊氨基酸，结果不可靠)","s5":"<span class=\"success\">✅ 已读取：","s6":"✅ 文件 ","s7":" 加载成功","s8":"<tr><td colspan=\"19\" style=\"color:red;\">计算错误</td></tr>","s9":"稳定 (stable)","s10":"不稳定 (unstable)","s11":"<td>无信号</td><td>无信号</td><td>无信号</td><td>无信号</td>","s12":"无法确定","s13":"<tr><th>序列名称</th>","s14":"请先上传文件或粘贴FASTA序列","s15":"未检测到有效FASTA序列","s16":"已加载 ","s17":" 条序列，计算完成","s18":"✅ 已加载 ","s19":" 条序列","s20":"无信号","s21":"无信号","s22":"无信号","s23":"无信号","s24":"无法确定","s25":"汇总表已复制","s26":"频数矩阵已复制"}, en: {"s1":"Invalid character: \"","s2":"Undetermined","s3":"Undetermined","s4":" (rare/ambiguous amino acids present, result may be unreliable)","s5":"<span class=\"success\">✅ Loaded: ","s6":"✅ File ","s7":" loaded successfully","s8":"<tr><td colspan=\"19\" style=\"color:red;\">Calculation error</td></tr>","s9":"stable","s10":"unstable","s11":"<td>No signal</td><td>No signal</td><td>No signal</td><td>No signal</td>","s12":"Undetermined","s13":"<tr><th>Sequence name</th>","s14":"Please upload a file or paste FASTA sequences first.","s15":"No valid FASTA sequences detected.","s16":"Loaded ","s17":" sequence(s), calculation complete.","s18":"✅ Loaded ","s19":" sequence(s)","s20":"No signal","s21":"No signal","s22":"No signal","s23":"No signal","s24":"Undetermined","s25":"Summary table copied","s26":"Frequency matrix copied"} };
/* 007.Protparam.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "007");
const ATOM_AVG_MASS = { C:12.011, H:1.0079, N:14.0067, O:15.9994, S:32.065, Se:78.96 };
        const ATOM_COUNTS = {
            A:{C:3,H:5,N:1,O:1,S:0}, R:{C:6,H:12,N:4,O:1,S:0}, N:{C:4,H:6,N:2,O:2,S:0},
            D:{C:4,H:5,N:1,O:3,S:0}, C:{C:3,H:5,N:1,O:1,S:1}, Q:{C:5,H:8,N:2,O:2,S:0},
            E:{C:5,H:7,N:1,O:3,S:0}, G:{C:2,H:3,N:1,O:1,S:0}, H:{C:6,H:7,N:3,O:1,S:0},
            I:{C:6,H:11,N:1,O:1,S:0}, L:{C:6,H:11,N:1,O:1,S:0}, K:{C:6,H:12,N:2,O:1,S:0},
            M:{C:5,H:9,N:1,O:1,S:1}, F:{C:9,H:9,N:1,O:1,S:0}, P:{C:5,H:7,N:1,O:1,S:0},
            S:{C:3,H:5,N:1,O:2,S:0}, T:{C:4,H:7,N:1,O:2,S:0}, W:{C:11,H:10,N:2,O:1,S:0},
            Y:{C:9,H:9,N:1,O:2,S:0}, V:{C:5,H:9,N:1,O:1,S:0},
            O:{C:12,H:19,N:3,O:2,S:0}, U:{C:3,H:5,N:1,O:1,S:0,Se:1}
        };
        
        const RESIDUE_MASS_AUTO = {};
        for (const [aa, atoms] of Object.entries(ATOM_COUNTS)) {
            let m = 0;
            m += (atoms.C||0)*ATOM_AVG_MASS.C + (atoms.H||0)*ATOM_AVG_MASS.H + (atoms.N||0)*ATOM_AVG_MASS.N;
            m += (atoms.O||0)*ATOM_AVG_MASS.O + (atoms.S||0)*ATOM_AVG_MASS.S + (atoms.Se||0)*ATOM_AVG_MASS.Se;
            RESIDUE_MASS_AUTO[aa] = m;
        }
        
        const MY_RESIDUE_MASS = {
            A: 71.0788, R: 156.1875, N: 114.1038, D: 115.0886, C: 103.1388,
            Q: 128.1307, E: 129.1155, G: 57.0519, H: 137.1411, I: 113.15943,
            L: 113.1594, K: 128.1741, M: 131.1926, F: 147.1766, P: 97.1167,
            S: 87.0781, T: 101.1051, W: 186.2132, Y: 163.1760, V: 99.1326,
            O: 237.3018, U: 150.0388
        };
        const AMBIGUOUS_MASS = { B: 114.6532, Z: 128.7473, X: 111.3306 };
        const RESIDUE_MASS_ALL = { ...MY_RESIDUE_MASS, ...AMBIGUOUS_MASS };
        
        const STANDARD_AAS_LIST = ['A','R','N','D','C','Q','E','G','H','I','L','K','M','F','P','S','T','W','Y','V'];
        let sumStd = 0;
        for (const aa of STANDARD_AAS_LIST) sumStd += MY_RESIDUE_MASS[aa];
        const AVG_STD_RESIDUE_MASS = sumStd / STANDARD_AAS_LIST.length;
        const WATER_MW = 18.01528;

        const NTERM_PKA_SPECIFIC = { A:7.59, M:7.0, S:6.93, P:8.36, T:6.82, V:7.44, E:7.7 };
        const NTERM_PKA_DEFAULT = 7.5;
        const CTERM_PKA_DEFAULT = 3.55;

        const HYDROPATHY = {
            A:1.8, R:-4.5, N:-3.5, D:-3.5, C:2.5, Q:-3.5, E:-3.5, G:-0.4,
            H:-3.2, I:4.5, L:3.8, K:-3.9, M:1.9, F:2.8, P:-1.6, S:-0.8,
            T:-0.7, W:-0.9, Y:-1.3, V:4.2, O:0, U:0, B:-3.5, Z:-3.5, X:0.0
        };

        const HALF_LIFE = {
            mammalian: { 'Ala':'4.4 hour','Arg':'1 hour','Asn':'1.4 hour','Asp':'1.1 hour','Cys':'1.2 hour','Gln':'0.8 hour','Glu':'1 hour','Gly':'30 hour','His':'3.5 hour','Ile':'20 hour','Leu':'5.5 hour','Lys':'1.3 hour','Met':'30 hour','Phe':'1.1 hour','Pro':'>20 hour','Ser':'1.9 hour','Thr':'7.2 hour','Trp':'2.8 hour','Tyr':'2.8 hour','Val':'100 hour','Sec':'1.2 hour','Pyl':'1.3 hour' },
            yeast: { 'Ala':'>20 hour','Arg':'2 min','Asn':'3 min','Asp':'3 min','Cys':'>20 hour','Gln':'10 min','Glu':'30 min','Gly':'>20 hour','His':'10 min','Ile':'30 min','Leu':'3 min','Lys':'3 min','Met':'>20 hour','Phe':'3 min','Pro':'>20 hour','Ser':'>20 hour','Thr':'>20 hour','Trp':'3 min','Tyr':'10 min','Val':'>20 hour','Sec':'>20 hour','Pyl':'3 min' },
            ecoli: { 'Ala':'>10 hour','Arg':'2 min','Asn':'>10 hour','Asp':'>10 hour','Cys':'>10 hour','Gln':'>10 hour','Glu':'>10 hour','Gly':'>10 hour','His':'>10 hour','Ile':'>10 hour','Leu':'2 min','Lys':'2 min','Met':'>10 hour','Phe':'2 min','Pro':'?','Ser':'>10 hour','Thr':'>10 hour','Trp':'2 min','Tyr':'2 min','Val':'>10 hour','Sec':'>10 hour','Pyl':'2 min' }
        };
        const THREE_LETTER_CODE = { A:'Ala',R:'Arg',N:'Asn',D:'Asp',C:'Cys',Q:'Gln',E:'Glu',G:'Gly',H:'His',I:'Ile',L:'Leu',K:'Lys',M:'Met',F:'Phe',P:'Pro',S:'Ser',T:'Thr',W:'Trp',Y:'Tyr',V:'Val',O:'Pyl',U:'Sec',B:'Asx',Z:'Glx',X:'Xaa' };

        const DIWV_VALUES = [
            [1.0,1.0,24.68,24.68,1.0,1.0,1.0,13.34,1.0,1.0,1.0,1.0,-14.03,1.0,1.0,-7.49,1.0,-9.37,-14.03,13.34],
            [24.68,1.0,33.6,33.6,1.0,1.0,-6.54,1.0,1.0,1.0,20.26,20.26,33.6,1.0,1.0,-6.54,1.0,1.0,1.0,20.26],
            [1.0,1.0,-1.88,58.28,24.68,1.0,-6.54,1.0,1.0,-6.54,1.0,44.94,-1.88,1.0,1.0,1.0,44.94,1.0,13.34,1.0],
            [-1.88,1.0,1.0,1.0,44.94,-9.37,1.0,24.68,44.94,1.0,1.0,-1.88,-6.54,24.68,1.0,1.0,1.0,-9.37,1.0,1.0],
            [-9.37,1.0,44.94,13.34,13.34,1.0,1.0,1.0,1.0,-15.91,24.68,13.34,-7.49,1.0,-6.54,1.0,1.0,-7.49,24.68,1.0],
            [1.0,1.0,1.0,1.0,33.6,1.0,1.0,1.0,1.0,1.0,13.34,20.26,1.0,-14.03,1.0,1.0,1.0,1.0,1.0,1.0],
            [1.0,-6.54,1.0,1.0,-6.54,-6.54,20.26,1.0,1.0,1.0,20.26,20.26,1.0,1.0,20.26,-6.54,44.94,1.0,1.0,1.0],
            [-9.37,-1.88,1.0,1.0,1.0,-14.03,-6.54,1.0,44.94,1.0,1.0,-1.88,-7.49,24.68,1.0,1.0,1.0,-14.03,1.0,1.0],
            [1.0,1.0,1.0,13.34,1.0,1.0,1.0,1.0,1.0,1.0,1.0,-1.88,1.0,-7.49,44.94,-7.49,1.0,1.0,1.0,20.26],
            [58.28,1.0,1.0,20.26,-6.54,1.0,20.26,13.34,1.0,58.28,1.0,20.26,1.0,1.0,1.0,1.0,44.94,-7.49,1.0,1.0],
            [1.0,1.0,1.0,1.0,1.0,-6.54,1.0,1.0,1.0,-6.54,1.0,1.0,-14.03,-7.49,1.0,1.0,20.26,1.0,1.0,1.0],
            [-1.88,-6.54,-6.54,1.0,1.0,20.26,20.26,1.0,1.0,-6.54,-6.54,20.26,1.0,1.0,18.38,20.26,20.26,1.0,20.26,1.0],
            [-14.03,1.0,1.0,1.0,1.0,13.34,-6.54,-14.03,1.0,1.0,1.0,1.0,1.0,1.0,20.26,1.0,1.0,-7.49,1.0,1.0],
            [1.0,1.0,33.6,1.0,1.0,1.0,24.68,1.0,-7.49,33.6,1.0,-6.54,1.0,1.0,1.0,-7.49,1.0,-7.49,1.0,-7.49],
            [-14.03,44.94,1.0,-6.54,1.0,1.0,20.26,1.0,20.26,1.0,20.26,20.26,1.0,1.0,33.6,1.0,20.26,1.0,1.0,1.0],
            [1.0,1.0,1.0,1.0,-6.54,1.0,1.0,1.0,1.0,1.0,-14.03,20.26,-7.49,-1.88,1.0,1.0,1.0,-7.49,1.0,1.0],
            [1.0,33.6,1.0,1.0,1.0,1.0,20.26,1.0,1.0,20.26,1.0,44.94,1.0,1.0,20.26,1.0,20.26,1.0,1.0,1.0],
            [13.34,1.0,1.0,1.0,-7.49,1.0,1.0,-7.49,-7.49,1.0,1.0,1.0,-7.49,-7.49,-6.54,1.0,1.0,13.34,-7.49,1.0],
            [1.0,44.94,1.0,-7.49,1.0,1.0,1.0,1.0,1.0,1.0,-7.49,20.26,1.0,1.0,1.0,1.0,1.0,1.0,1.0,1.0],
            [24.68,1.0,1.0,1.0,1.0,1.0,33.6,1.0,1.0,20.26,1.0,20.26,1.0,-7.49,1.0,1.0,1.0,1.0,1.0,1.0]
        ];
        const DIWV_AA_ORDER = ['W','C','M','H','Y','F','Q','N','I','R','D','P','T','K','E','V','S','G','A','L'];
        const BASE_AA_TO_IDX = {};
        for (let i = 0; i < DIWV_AA_ORDER.length; i++) BASE_AA_TO_IDX[DIWV_AA_ORDER[i]] = i;
        const AA_TO_IDX = { ...BASE_AA_TO_IDX, 'U': BASE_AA_TO_IDX['C'], 'O': BASE_AA_TO_IDX['K'] };
        const STANDARD_AAS = ['A','R','N','D','C','Q','E','G','H','I','L','K','M','F','P','S','T','W','Y','V'];
        const RARE_AAS = ['O','U'];
        const AMBIGUOUS_AAS = ['B','Z','X'];
        const VALID_AAS = new Set([...STANDARD_AAS, ...RARE_AAS, ...AMBIGUOUS_AAS]);

        function cleanSequence(raw) {
            let cleaned = raw.replace(/[\s\d*>]/g, '').toUpperCase();
            for (let ch of cleaned) if (!VALID_AAS.has(ch)) throw new Error(`${__i18nT('s1')}${ch}"`);
            return cleaned;
        }
        function countAminoAcids(seq) {
            let counts = {};
            for (let aa of VALID_AAS) counts[aa] = 0;
            for (let ch of seq) if (VALID_AAS.has(ch)) counts[ch]++;
            return counts;
        }
        function computeMWFromResidues(counts) {
            let mass = 0;
            for (let aa of VALID_AAS) mass += counts[aa] * (RESIDUE_MASS_ALL[aa] || 110.0);
            return mass + WATER_MW;
        }
        function computeMWFromAtoms(atoms) {
            return atoms.C*ATOM_AVG_MASS.C + atoms.H*ATOM_AVG_MASS.H + atoms.N*ATOM_AVG_MASS.N + atoms.O*ATOM_AVG_MASS.O + atoms.S*ATOM_AVG_MASS.S + (atoms.Se||0)*ATOM_AVG_MASS.Se;
        }
        function computeAtomsFromCounts(counts) {
            let atoms = {C:0, H:0, N:0, O:0, S:0, Se:0};
            for (let aa of [...STANDARD_AAS, ...RARE_AAS]) {
                let c = counts[aa];
                if (c===0) continue;
                let comp = ATOM_COUNTS[aa];
                if (!comp) continue;
                atoms.C += c*(comp.C||0); atoms.H += c*(comp.H||0); atoms.N += c*(comp.N||0);
                atoms.O += c*(comp.O||0); atoms.S += c*(comp.S||0); atoms.Se += c*(comp.Se||0);
            }
            atoms.H += 2; atoms.O += 1;
            return atoms;
        }
        function computePI(seq, counts) {
            const firstAA = seq[0];
            const ntermPK = NTERM_PKA_SPECIFIC[firstAA] !== undefined ? NTERM_PKA_SPECIFIC[firstAA] : NTERM_PKA_DEFAULT;
            const ctermPK = CTERM_PKA_DEFAULT;
            let {K=0, R=0, H=0, D=0, E=0, C=0, Y=0} = counts;
            function netCharge(pH) {
                let q = 0;
                q += 1 / (1 + Math.pow(10, pH - ntermPK));
                q += K / (1 + Math.pow(10, pH - 10.0));
                q += R / (1 + Math.pow(10, pH - 12.0));
                q += H / (1 + Math.pow(10, pH - 5.98));
                q -= 1 / (1 + Math.pow(10, ctermPK - pH));
                q -= D / (1 + Math.pow(10, 4.05 - pH));
                q -= E / (1 + Math.pow(10, 4.45 - pH));
                q -= C / (1 + Math.pow(10, 9.0 - pH));
                q -= Y / (1 + Math.pow(10, 10.0 - pH));
                return q;
            }
            let pHmin = 0, pHmax = 14;
            for (let i = 0; i < 300; i++) {
                let mid = (pHmin + pHmax) / 2;
                let c = netCharge(mid);
                if (Math.abs(c) < 1e-6) return mid;
                if (c > 0) pHmin = mid;
                else pHmax = mid;
            }
            return (pHmin + pHmax) / 2;
        }
        function computeExtinction(counts) {
            let W=counts.W||0, Y=counts.Y||0, Cys=counts.C||0;
            let Ecystine = W*5500 + Y*1490 + Math.floor(Cys/2)*125;
            let Ereduced = W*5500 + Y*1490;
            return { Ecystine, Ereduced };
        }
        function computeHalfLife(firstAA) {
            if (AMBIGUOUS_AAS.includes(firstAA) || !firstAA) return null;
            let threeLetter = THREE_LETTER_CODE[firstAA];
            if (firstAA==='O') threeLetter='Pyl';
            if (firstAA==='U') threeLetter='Sec';
            let res = {};
            for (let org of ['mammalian','yeast','ecoli']) res[org] = HALF_LIFE[org][threeLetter] || 'N/A';
            return res;
        }
        function computeInstabilityIndex(seq) {
            const L = seq.length;
            if (L<2) return 0;
            let sum = 0;
            for (let i=0; i<L-1; i++) {
                const a1 = seq[i], a2 = seq[i+1];
                const idx1 = AA_TO_IDX[a1], idx2 = AA_TO_IDX[a2];
                if (idx1!==undefined && idx2!==undefined) sum += DIWV_VALUES[idx1][idx2];
            }
            return (10.0/L)*sum;
        }
        function computeAliphaticIndex(counts, total) {
            let xA = (counts.A/total)*100, xV = (counts.V/total)*100, xI = (counts.I/total)*100, xL = (counts.L/total)*100;
            return xA + 2.9*xV + 3.9*(xI+xL);
        }
        function computeGRAVY(counts, total) {
            let sum = 0;
            for (let aa of VALID_AAS) sum += counts[aa] * HYDROPATHY[aa];
            return sum/total;
        }
        function computeFormula(atoms) {
            if (!atoms) return __i18nT('s2');
            let f = `C${atoms.C}H${atoms.H}N${atoms.N}O${atoms.O}`;
            if (atoms.S > 0) f += `S${atoms.S}`;
            if (atoms.Se > 0) f += `Se${atoms.Se}`;
            return f;
        }
        function analyzeSequence(seq, name) {
            let cleaned = cleanSequence(seq);
            let counts = countAminoAcids(cleaned);
            let hasAmbiguous = [...'BZX'].some(ch => cleaned.includes(ch));
            let MW_residue = computeMWFromResidues(counts);
            let atoms = null;
            let MW_atom = null;
            let formula = __i18nT('s3');
            if (!hasAmbiguous) {
                atoms = computeAtomsFromCounts(counts);
                MW_atom = computeMWFromAtoms(atoms);
                formula = computeFormula(atoms);
            }
            let pI = computePI(cleaned, counts);
            let ext = computeExtinction(counts);
            const hasForbidden = [...'OUBZX'].some(ch => cleaned.includes(ch));
            let halfLife = hasForbidden ? null : computeHalfLife(cleaned[0]);
            let instability = computeInstabilityIndex(cleaned);
            let instabilityNote = (hasAmbiguous || [...'OU'].some(ch=>cleaned.includes(ch))) ? __i18nT('s4') : "";
            let aliphatic = computeAliphaticIndex(counts, cleaned.length);
            let gravy = computeGRAVY(counts, cleaned.length);
            let neg = (counts.D||0)+(counts.E||0);
            let pos = (counts.R||0)+(counts.K||0);
            return { name, length: cleaned.length, 
                     MW_residue, MW_atom, formula,
                     pI, pos, neg,
                     Ecystine: ext.Ecystine, Ereduced: ext.Ereduced,
                     A01_cystine: ext.Ecystine/MW_residue, A01_reduced: ext.Ereduced/MW_residue,
                     halfLife, instability, instabilityNote, aliphatic, gravy, counts };
        }

        function parseFasta(text) {
            let lines = text.split(/\r?\n/);
            let seqs = [];
            let current = { name: '', seq: '' };
            for (let line of lines) {
                line = line.trim();
                if (!line) continue;
                if (line.startsWith('>')) {
                    if (current.name && current.seq) seqs.push({ name: current.name, seq: current.seq });
                    current.name = line.slice(1).trim(); // 整行作为名称
                    current.seq = '';
                } else {
                    current.seq += line;
                }
            }
            if (current.name && current.seq) seqs.push({ name: current.name, seq: current.seq });
            return seqs;
        }

        let allResults = [];
        const fastaFileInput = document.getElementById('fastaFile');
        const fastaTextarea = document.getElementById('fastaText');
        const msgTip = document.getElementById('msgTip');
        const loadBtn = document.getElementById('loadAndComputeBtn');
        const summaryHeader = document.getElementById('summaryHeader');
        const summaryBody = document.getElementById('summaryBody');
        const matrixHeader = document.getElementById('matrixHeader');
        const matrixBody = document.getElementById('matrixBody');
        const copySummary = document.getElementById('copySummaryBtn');
        const downloadSummary = document.getElementById('downloadSummaryBtn');
        const copyMatrix = document.getElementById('copyMatrixBtn');
        const downloadMatrix = document.getElementById('downloadMatrixBtn');

        function switchInput() {
            const mode = document.querySelector('input[name="inputMode"]:checked').value;
            if (mode === 'file') {
                fastaFileInput.disabled = false;
                fastaTextarea.disabled = true;
                fastaTextarea.value = '';
                msgTip.innerHTML = '';
            } else {
                fastaFileInput.disabled = true;
                fastaFileInput.value = '';
                fastaTextarea.disabled = false;
            }
            allResults = [];
            renderTables(true);
        }

        fastaFileInput.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(ev) {
                fastaTextarea.value = ev.target.result;
                msgTip.innerHTML = `${__i18nT('s5')}${file.name}</span>`;
                window.showToast(`${__i18nT('s6')}${file.name}${__i18nT('s7')}`);
            };
            reader.readAsText(file);
        });

        function setButtonsEnabled(enabled) {
            copySummary.disabled = !enabled;
            downloadSummary.disabled = !enabled;
            copyMatrix.disabled = !enabled;
            downloadMatrix.disabled = !enabled;
        }

        function showMessage(el, msg, type) {
            el.className = `tip-text ${type}`;
            el.textContent = msg;
            el.classList.remove('hide');
            setTimeout(() => el.classList.add('hide'), 5000);
        }

        function renderTables(reset = false) {
            if (reset) {
                summaryHeader.innerHTML = '';
                summaryBody.innerHTML = '';
                matrixHeader.innerHTML = '';
                matrixBody.innerHTML = '';
                setButtonsEnabled(false);
                return;
            }
            const headers = [
                { cn:"序列名称", en:"Sequence Name" },
                { cn:"氨基酸数量", en:"Length" },
                { cn:"分子量 (Da)", en:"Molecular Weight (Residue-based)" },
                { cn:"化学式", en:"Molecular Formula" },
                { cn:"理论等电点", en:"Theoretical pI" },
                { cn:"正电残基 (Arg+Lys)", en:"Positively Charged Residues" },
                { cn:"负电残基 (Asp+Glu)", en:"Negatively Charged Residues" },
                { cn:"消光系数(二硫键) M⁻¹cm⁻¹", en:"Extinction Coefficient (Cystine)" },
                { cn:"A<sub>0.1%</sub>(二硫键)", en:"A0.1% (Cystine)" },
                { cn:"消光系数(还原态) M⁻¹cm⁻¹", en:"Extinction Coefficient (Reduced)" },
                { cn:"A<sub>0.1%</sub>(还原态)", en:"A0.1% (Reduced)" },
                { cn:"半衰期(哺乳动物)", en:"Half-life (Mammalian)" },
                { cn:"半衰期(酵母)", en:"Half-life (Yeast)" },
                { cn:"半衰期(大肠杆菌)", en:"Half-life (E. coli)" },
                { cn:"不稳定指数", en:"Instability Index" },
                { cn:"稳定性", en:"Stability" },
                { cn:"脂肪族指数", en:"Aliphatic Index" },
                { cn:"GRAVY", en:"Grand Average of Hydropathicity" },
                { cn:"分子量(原子组成) (Da)", en:"Molecular Weight (Atom-based)" }
            ];
            summaryHeader.innerHTML = '<tr>' + headers.map(h => `<th>${h.cn}<span class="en">${h.en}</span></th>`).join('') + '</tr>';
            summaryBody.innerHTML = '';
            for (let r of allResults) {
                if (r.error) { summaryBody.innerHTML += __i18nT('s8'); continue; }
                let stability = r.instability < 40 ? __i18nT('s9') : __i18nT('s10');
                let instDisplay = r.instability.toFixed(2) + r.instabilityNote;
                const hasNoAbsorb = (r.counts.W || 0) + (r.counts.Y || 0) + (r.counts.C || 0) === 0;
                let absorbCols = '';
                if (hasNoAbsorb) {
                    absorbCols = `${__i18nT('s11')}`;
                } else {
                    absorbCols = `<td>${Math.round(r.Ecystine)}</td><td>${r.A01_cystine.toFixed(4)}</td><td>${Math.round(r.Ereduced)}</td><td>${r.A01_reduced.toFixed(4)}</td>`;
                }
                let mwAtomDisplay = (r.MW_atom !== null) ? r.MW_atom.toFixed(3) : __i18nT('s12');
                let row = `
                    <tr>
                        <td class="seq-name-col">${escapeHtml(r.name)}</td>
                        <td>${r.length}</td>
                        <td>${r.MW_residue.toFixed(3)}</td>
                        <td>${escapeHtml(r.formula)}</td>
                        <td>${r.pI.toFixed(2)}</td>
                        <td>${r.pos}</td>
                        <td>${r.neg}</td>
                        ${absorbCols}
                        <td>${r.halfLife ? r.halfLife.mammalian : 'N/A'}</td>
                        <td>${r.halfLife ? r.halfLife.yeast : 'N/A'}</td>
                        <td>${r.halfLife ? r.halfLife.ecoli : 'N/A'}</td>
                        <td>${instDisplay}</td>
                        <td>${stability}</td>
                        <td>${r.aliphatic.toFixed(2)}</td>
                        <td>${r.gravy.toFixed(4)}</td>
                        <td>${mwAtomDisplay}</td>
                    </tr>
                `;
                summaryBody.insertAdjacentHTML('beforeend', row);
            }

            matrixHeader.innerHTML = __i18nT('s13') + STANDARD_AAS.map(a => `<th>${a}</th>`).join('') + '</tr>';
            matrixBody.innerHTML = '';
            for (let r of allResults) {
                if (r.error) continue;
                let row = `<tr><th scope="row" style="text-align:left; font-weight:normal;">${escapeHtml(r.name)}</th>`;
                for (let aa of STANDARD_AAS) row += `<td>${r.counts[aa]||0}</td>`;
                row += `</tr>`;
                matrixBody.insertAdjacentHTML('beforeend', row);
            }
            setButtonsEnabled(true);
        }
        function escapeHtml(s) { return s.replace(/[&<>]/g, m => m==='&'?'&amp;':m==='<'?'&lt;':'&gt;'); }

        loadBtn.addEventListener('click', () => {
            let text = fastaTextarea.value.trim();
            if (!text) {
                showMessage(msgTip, __i18nT('s14'), 'error');
                return;
            }
            let parsed = parseFasta(text);
            if (parsed.length === 0) {
                showMessage(msgTip, __i18nT('s15'), 'error');
                return;
            }
            allResults = [];
            for (let s of parsed) {
                try { allResults.push(analyzeSequence(s.seq, s.name)); }
                catch(e) { allResults.push({ name: s.name, error: true }); }
            }
            renderTables();
            showMessage(msgTip, `${__i18nT('s16')}${parsed.length}${__i18nT('s17')}`, 'success');
            window.showToast(`${__i18nT('s18')}${parsed.length}${__i18nT('s19')}`);
        });

        function getSummaryCSV() {
            let rows = [['Sequence Name','Length','Molecular Weight (Residue)','Molecular Formula','Theoretical pI',
                         'Positively Charged (Arg+Lys)','Negatively Charged (Asp+Glu)',
                         'Extinction Coefficient (Cystine)','A0.1% (Cystine)',
                         'Extinction Coefficient (Reduced)','A0.1% (Reduced)',
                         'Half-life (Mammalian)','Half-life (Yeast)','Half-life (E. coli)',
                         'Instability Index','Stability','Aliphatic Index','GRAVY',
                         'Molecular Weight (Atom-based)']];
            for (let r of allResults) {
                if (r.error) continue;
                let stability = r.instability < 40 ? 'stable' : 'unstable';
                let instabilityValue = r.instability.toFixed(2) + (r.instabilityNote || '');
                const hasNoAbsorb = (r.counts.W || 0) + (r.counts.Y || 0) + (r.counts.C || 0) === 0;
                let extCystine, a01Cystine, extReduced, a01Reduced;
                if (hasNoAbsorb) {
                    extCystine = __i18nT('s20'); a01Cystine = __i18nT('s21'); extReduced = __i18nT('s22'); a01Reduced = __i18nT('s23');
                } else {
                    extCystine = Math.round(r.Ecystine);
                    a01Cystine = r.A01_cystine.toFixed(4);
                    extReduced = Math.round(r.Ereduced);
                    a01Reduced = r.A01_reduced.toFixed(4);
                }
                let mwAtomDisplay = (r.MW_atom !== null) ? r.MW_atom.toFixed(3) : __i18nT('s24');
                rows.push([
                    r.name, r.length, r.MW_residue.toFixed(3), r.formula, r.pI.toFixed(2),
                    r.pos, r.neg, extCystine, a01Cystine, extReduced, a01Reduced,
                    r.halfLife ? r.halfLife.mammalian : 'N/A', r.halfLife ? r.halfLife.yeast : 'N/A', r.halfLife ? r.halfLife.ecoli : 'N/A',
                    instabilityValue, stability, r.aliphatic.toFixed(2), r.gravy.toFixed(4),
                    mwAtomDisplay
                ]);
            }
            return rows.map(row => row.join('\t')).join('\n');
        }
        function getMatrixCSV() {
            let rows = [['Sequence Name', ...STANDARD_AAS]];
            for (let r of allResults) {
                if (r.error) continue;
                rows.push([r.name, ...STANDARD_AAS.map(aa => r.counts[aa]||0)]);
            }
            return rows.map(row => row.join('\t')).join('\n');
        }

        copySummary.addEventListener('click', () => { navigator.clipboard.writeText(getSummaryCSV()); window.showToast(__i18nT('s25')); });
        downloadSummary.addEventListener('click', () => {
            let csv = '\uFEFF' + bdtTsvToCsv(getSummaryCSV());
            let a = document.createElement('a');
            a.href = URL.createObjectURL(new Blob([csv], {type: 'text/csv;charset=utf-8;'}));
            a.download = 'protparam_summary.csv';
            a.click();
            URL.revokeObjectURL(a.href);
        });
        copyMatrix.addEventListener('click', () => { navigator.clipboard.writeText(getMatrixCSV()); window.showToast(__i18nT('s26')); });
        downloadMatrix.addEventListener('click', () => {
            let csv = '\uFEFF' + bdtTsvToCsv(getMatrixCSV());
            let a = document.createElement('a');
            a.href = URL.createObjectURL(new Blob([csv], {type: 'text/csv;charset=utf-8;'}));
            a.download = 'aa_matrix.csv';
            a.click();
            URL.revokeObjectURL(a.href);
        });

        const EXAMPLE_FASTA = `>COX1_Anas_plateyrhynchos
MACPTECTVVRQSGGYAMNAFYKFLQPTNLFLLRRRKTPHGPQECISRVGLVITISDSRWMDSRK
>COX2_Anas_plateyrhynchos
MACPTECTVVRQSGGYAMNAFYKFLQPTNLFLLRRRKTPHGPQECISRV`;

        document.getElementById('exampleBtn').addEventListener('click', function(){
            document.querySelector('input[name="inputMode"][value="text"]').checked = true;
            switchInput();
            fastaTextarea.value = EXAMPLE_FASTA;
            loadBtn.click();
        });

        switchInput();
