(function () {
    "use strict";

    const __i18nT = (window.SITE_I18N && window.SITE_I18N.t)
        ? window.SITE_I18N.t.bind(null, "060")
        : function (k) { return k; };

    window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
    window.__SITE_I18N_DICT["060"] = {
        zh: {
            s1: "请先上传序列文件或粘贴序列内容",
            s2: "正在读取文件……",
            s3: "已读入 {name}",
            s4: "示例已载入，点击转换格式即可",
            s5: "请先导入序列",
            s6: "转换中……",
            s7: "已完成：{n} 条序列",
            s8: "未解析到序列，请检查内容或手动指定输入格式",
            s9: "解析得到的序列为空",
            s10: "比对列数不一致（{a} 为 {n} 列，{b} 为 {m} 列），非比对格式请先把gap处理改为移除全部gap",
            s11: "序列长度不一致；只有比对类格式（Clustal/PHYLIP/Stockholm/NEXUS）支持不等长序列输出",
            s12: "暂无可复制内容",
            s13: "结果已复制",
            s14: "复制失败，请手动选择文本",
            s15: "已开始下载",
            s16: "读取失败：{msg}",
            s17: "行宽需为不小于 0 的整数，已回退到 60",
            s18: "序列数",
            s19: "序列类型",
            s20: "格式",
            s21: "警告",
            s22: "尚未转换，请先在第一步导入序列，再在第二步点击转换格式",
            s23: "输入序列不含碱基质量信息，无法输出FASTQ/QUAL/PHD，请改用其他格式",
            s47: "有 {n} 个碱基质量低于 {q}，已记为N",
            s24: "输入格式",
            s25: "输出格式",
            s26: "字母大小写",
            s27: "行宽",
            s28: "低质量阈值（低于记为N）",
            s29: "Clustal行尾显示残基数",
            s30: "保留原样",
            s31: "全部大写",
            s32: "全部小写",
            s33: "gap处理",
            s34: "保留原始gap（-.~）",
            s35: "统一为 -",
            s36: "移除全部gap",
            s37: "FASTA使用完整标题行",
            s38: "PHYLIP strict（10 字符名）",
            s39: "PHYLIP排列",
            s40: "下载文件",
            s41: "复制结果",
            s42: "输出结果",
            s43: "自动识别",
            s44: "FASTA示例",
            s45: "序列处理",
            s46: "输入与输出格式",
            colon: "：",
            fl_auto: "自动识别",
            fl_fasta: "FASTA",
            fl_fasta2: "FASTA两行版",
            fl_fastq: "FASTQ (Sanger)",
            fl_fastq_sanger: "FASTQ Sanger",
            fl_fastq_solexa: "FASTQ Solexa",
            fl_fastq_illumina: "FASTQ Illumina",
            fl_qual: "QUAL",
            fl_tab: "TAB",
            fl_pir: "PIR / NBRF",
            fl_clustal: "Clustal W",
            fl_phylip: "PHYLIP",
            fl_nexus: "NEXUS",
            fl_stockholm: "Stockholm 1.0",
            fl_genbank: "GenBank",
            fl_gb: "GenBank (gb)",
            fl_embl: "EMBL",
            fl_swiss: "Swiss-Prot",
            fl_igmt: "IMGT/EMBL",
            fl_ig: "IG / MASE",
            fl_seqxml: "seqXML",
            fl_uniprot_xml: "UniProt XML",
            fl_phd: "PHD / PHRED",
            fl_ace: "ACE",
            fl_pdb_seqres: "PDB SEQRES",
            fl_pdb_atom: "PDB ATOM",
            fl_cif_seqres: "mmCIF seqres",
            fl_cif_atom: "mmCIF atom"
        },
        en: {
            s1: "Please upload a sequence file or paste sequence content first",
            s2: "Reading file…",
            s3: "Loaded {name}",
            s4: "Example loaded, click Convert format to run",
            s5: "Please import a sequence first",
            s6: "Converting…",
            s7: "Done: {n} sequences",
            s8: "No sequences could be parsed; check the content or set the input format explicitly",
            s9: "Parsed sequences are empty",
            s10: "Alignment columns differ ({a} has {n} columns, {b} has {m}); for non-alignment formats set gap handling to remove all gaps",
            s11: "Sequences have different lengths; only alignment formats (Clustal/PHYLIP/Stockholm/NEXUS) support unequal lengths",
            s12: "No content to copy",
            s13: "Result copied",
            s14: "Copy failed, please select the text manually",
            s15: "Download started",
            s16: "Read error: {msg}",
            s17: "Line width must be an integer >= 0; fell back to 60",
            s18: "Sequences",
            s19: "Sequence type",
            s20: "Format",
            s21: "Warnings",
            s22: "Nothing converted yet. Import a sequence in step 1, then click Convert format in step 2",
            s23: "Input sequences have no base quality information; cannot output FASTQ/QUAL/PHD. Please choose another format",
            s47: "{n} bases scored below {q} and were set to N",
            s24: "Input format",
            s25: "Output format",
            s26: "Residue case",
            s27: "Line width",
            s28: "Min quality (below → N)",
            s29: "Residue counts in Clustal lines",
            s30: "Preserve",
            s31: "Upper case",
            s32: "Lower case",
            s33: "Gap handling",
            s34: "Keep original gaps (-.~)",
            s35: "Normalize all to -",
            s36: "Remove all gaps",
            s37: "Use full header line in FASTA",
            s38: "PHYLIP strict (10-char names)",
            s39: "PHYLIP layout",
            s40: "Download file",
            s41: "Copy result",
            s42: "Output",
            s43: "Auto-detect",
            s44: "FASTA example",
            s45: "Sequence handling",
            s46: "Input and output format",
            colon: ": ",
            fl_auto: "Auto-detect",
            fl_fasta: "FASTA",
            fl_fasta2: "FASTA 2-line",
            fl_fastq: "FASTQ (Sanger)",
            fl_fastq_sanger: "FASTQ Sanger",
            fl_fastq_solexa: "FASTQ Solexa",
            fl_fastq_illumina: "FASTQ Illumina",
            fl_qual: "QUAL",
            fl_tab: "TAB",
            fl_pir: "PIR / NBRF",
            fl_clustal: "Clustal W",
            fl_phylip: "PHYLIP",
            fl_nexus: "NEXUS",
            fl_stockholm: "Stockholm 1.0",
            fl_genbank: "GenBank",
            fl_gb: "GenBank (gb)",
            fl_embl: "EMBL",
            fl_swiss: "Swiss-Prot",
            fl_igmt: "IMGT/EMBL",
            fl_ig: "IG / MASE",
            fl_seqxml: "seqXML",
            fl_uniprot_xml: "UniProt XML",
            fl_phd: "PHD / PHRED",
            fl_ace: "ACE",
            fl_pdb_seqres: "PDB SEQRES",
            fl_pdb_atom: "PDB ATOM",
            fl_cif_seqres: "mmCIF seqres",
            fl_cif_atom: "mmCIF atom"
        }
    };

    const ALIGN_FORMATS = new Set(["clustal", "phylip", "nexus", "stockholm"]);
    const QUAL_FORMATS = new Set(["fastq", "fastq-sanger", "fastq-solexa", "fastq-illumina", "qual", "phd"]);

    const EXT_MAP = {
        fasta: "fasta", "fasta-2line": "fasta",
        fastq: "fastq", "fastq-sanger": "fastq", "fastq-solexa": "fastq", "fastq-illumina": "fastq",
        qual: "qual", tab: "tab", pir: "pir",
        clustal: "aln", phylip: "phy", nexus: "nex", stockholm: "sto",
        genbank: "gb", gb: "gb", embl: "embl", swiss: "embl", igmt: "embl", ig: "ig",
        seqxml: "xml", "uniprot-xml": "xml", phd: "phd", ace: "ace",
        "pdb-seqres": "pdb", "pdb-atom": "pdb", "cif-seqres": "cif", "cif-atom": "cif"
    };

    const EXAMPLES = {
        fasta: [
            ">HBB_HUMAN Beta-globin, Homo sapiens",
            "MVHLTPEEKSAVTALWGKVNVDEVGGEALGRLLVVYPWTQRFFESFGDLSTPDAVMGNPK",
            "VKKYGVLGAFSDGLAHLDNLKGTFATLSELHCDKLHVDPENFRLLGNVLVCVLAHHFGKE",
            ">HBB_MOUSE Beta-globin, Mus musculus",
            "MVHLTDAEKAAVSCLWGKVNSDEVGGEALGRLLVVYPWTQRYFDSFGDLSSASAIMGNAK",
            "VKAYGVLGVGFSDGLAHLDNLKGTFAVLSELHCDKLHVDPENFRLLGNVLVIVLGHNFGK",
            ""
        ].join("\n")
    };

    const ONE_TO_THREE = {
        A:"ALA", R:"ARG", N:"ASN", D:"ASP", C:"CYS", Q:"GLN", E:"GLU", G:"GLY",
        H:"HIS", I:"ILE", L:"LEU", K:"LYS", M:"MET", F:"PHE", P:"PRO", S:"SER",
        T:"THR", W:"TRP", Y:"TYR", V:"VAL"
    };
    function chunks(seq, n) {
        const out = [];
        for (let i = 0; i < seq.length; i += n) out.push(seq.slice(i, i + n));
        return out;
    }
    function sampleRecords() { return parseFasta(EXAMPLES.fasta); }
    function threeCodes(seq) {
        return seq.split("").map(function (c) { return ONE_TO_THREE[c] || "UNK"; });
    }
    function sampleChain(ri) { return ri === 0 ? "A" : "B"; }

    const EXAMPLE_INPUT_ONLY = {
        ig: (function () {
            return sampleRecords().map(function (r) {
                return r.id + "  0 " + r.sequence.length + " 1 01-JAN-2020\n" +
                    chunks(r.sequence, 60).join("\n") + "\n//";
            }).join("\n") + "\n";
        })(),
        "pdb-seqres": (function () {
            const lines = ["HEADER    HEMOGLOBIN SAMPLE                           01-JAN-20   EX01"];
            sampleRecords().forEach(function (r, ri) {
                const aa = threeCodes(r.sequence);
                chunks(aa, 13).forEach(function (group, gi) {
                    lines.push("SEQRES " + String(gi + 1).padStart(3, " ") + " " + sampleChain(ri) + " " +
                        String(aa.length).padStart(4, " ") + "  " + group.join(" "));
                });
            });
            lines.push("END");
            return lines.join("\n") + "\n";
        })(),
        "pdb-atom": (function () {
            const lines = [];
            let serial = 1;
            sampleRecords().forEach(function (r, ri) {
                const chain = sampleChain(ri);
                threeCodes(r.sequence).slice(0, 8).forEach(function (res, i) {
                    lines.push("ATOM  " + String(serial).padStart(5, " ") + "  CA  " + res + " " + chain +
                        String(i + 1).padStart(4, " ") + "    " + (i * 3.8).toFixed(3).padStart(6, " ") +
                        "   0.000   0.000  1.00 10.00           C");
                    serial += 1;
                });
            });
            lines.push("TER", "END");
            return lines.join("\n") + "\n";
        })(),
        "cif-seqres": (function () {
            return "data_EXAMPLE\n#\n" + sampleRecords().map(function (r) {
                return "_entity_poly.pdbx_seq_one_letter_code  " + r.sequence;
            }).join("\n") + "\n#\n";
        })(),
        "cif-atom": (function () {
            const lines = ["data_EXAMPLE", "#", "loop_",
                "_atom_site.label_comp_id", "_atom_site.auth_asym_id",
                "_atom_site.auth_seq_id", "_atom_site.pdbx_PDB_ins_code"];
            sampleRecords().forEach(function (r, ri) {
                threeCodes(r.sequence).slice(0, 8).forEach(function (res, i) {
                    lines.push(res + " " + sampleChain(ri) + " " + (i + 1) + " ?");
                });
            });
            lines.push("#");
            return lines.join("\n") + "\n";
        })()
    };

    const REAL_READ_SEQ = "GATTTGGGGTTCAAAGCAGTATCGATCAAATAGTAAATCCATTTGTTCAACTCACAGTTT";
    const REAL_READ_QUAL = "!''*((((***+))%%%++)(%%%%).1***-+*''))**55CCF>>>>>>CCCCCCC65";

    function realReadRecord() {
        const r = newRec("SEQ_ID", REAL_READ_SEQ);
        r.description = "SEQ_ID";
        r.qual = REAL_READ_QUAL.split("").map(function (c) { return c.charCodeAt(0) - 33; });
        return r;
    }

    const EXAMPLE_ORDER = [
        "fasta", "fasta-2line", "fastq", "fastq-solexa", "fastq-illumina",
        "qual", "tab", "pir", "clustal", "phylip", "nexus", "stockholm",
        "genbank", "embl", "swiss", "igmt", "ig", "seqxml", "uniprot-xml",
        "phd", "ace", "pdb-seqres", "pdb-atom", "cif-seqres", "cif-atom"
    ];

    function formatLabel(fmt) { return fmtLabel(fmt); }

    function buildExample(fmt) {
        if (EXAMPLE_INPUT_ONLY[fmt]) return EXAMPLE_INPUT_ONLY[fmt];
        if (fmt === "fasta") return EXAMPLES.fasta;
        if (fmt === "fastq" || fmt === "fastq-solexa" || fmt === "fastq-illumina") {
            return writeFastq([realReadRecord()], fmt, 0);
        }
        if (fmt === "qual") return writeQual([realReadRecord()], 0, 60);
        if (fmt === "phd") return writePhd([realReadRecord()], 0);
        const opts = {
            inputFormat: "fasta", outputFormat: fmt, gapHandling: "keep", caseMode: "preserve",
            lineWidth: 60, minQuality: 0, phylipStrict: false, phylipLayout: "interleaved",
            clustalShowNumbers: true, fastaFullHeader: true
        };
        try { return convertSequence(EXAMPLES.fasta, opts).text; }
        catch (e) { return EXAMPLES.fasta; }
    }

    const STRONG_GROUPS = ["STA", "NEQK", "NHQK", "NDEQ", "QHRK", "MILV", "MILF", "HY", "FYW"];
    const WEAK_GROUPS = ["CSA", "ATV", "SAG", "STNK", "STPA", "SGND", "SNDEQK", "NDEQHK", "NEQHRK", "FVLIM", "HFY"];
    const PROTEIN_HINT = /[EFILPQ]/;
    const DNA_CHARS = /^[ACGTURYSWKMBDHVN]+$/;
    const SEQ_CHARS = /^[A-Za-z.*~-]+$/;

    const THREE_TO_ONE = {
        ALA: "A", ARG: "R", ASN: "N", ASP: "D", CYS: "C", GLN: "Q", GLU: "E", GLY: "G",
        HIS: "H", ILE: "I", LEU: "L", LYS: "K", MET: "M", PHE: "F", PRO: "P", SER: "S",
        THR: "T", TRP: "W", TYR: "Y", VAL: "V", SEC: "U", PYL: "O", ASX: "B", GLX: "Z",
        UNK: "X", DA: "A", DC: "C", DG: "G", DT: "T", DI: "I", DU: "U", ADE: "A", CYT: "C",
        GUA: "G", THY: "T", URI: "U"
    };

    const state = { sourceText: "", baseName: "", result: null };

    function byId(id) { return document.getElementById(id); }
    function fill(text, map) {
        return String(text).replace(/\{(\w+)\}/g, function (m, k) {
            return map && map[k] !== undefined ? map[k] : m;
        });
    }
    function esc(s) {
        return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }
    function setTip(el, text, type) {
        if (!el) return;
        el.innerHTML = text ? '<span class="' + (type || "") + '">' + esc(text) + "</span>" : "";
    }
    function toast(text) { if (window.showToast) window.showToast(text); }
    function fmtLabel(key) {
        const k = String(key);
        if (k === "auto") return __i18nT("fl_auto");
        const base = k === "fasta-2line" ? __i18nT("fl_fasta2") : __i18nT("fl_" + k.replace(/-/g, "_"));
        const ext = EXT_MAP[k] || "txt";
        const zh = __i18nT("colon").indexOf("：") >= 0;
        return base + (zh ? "（." : " (.") + ext + (zh ? "）" : ")");
    }
    function normalizeText(text) { return String(text || "").replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n"); }

    function newRec(id, sequence) {
        return {
            id: String(id || "sequence").trim(),
            name: "",
            description: "",
            sequence: String(sequence || "").replace(/\s+/g, ""),
            qual: null,
            molType: "",
            features: [],
            annotations: {},
            circular: false,
            start: 1
        };
    }

    function detectMolType(records) {
        const joined = records.map(function (r) { return r.sequence.toUpperCase(); }).join("").replace(/[.~-]/g, "");
        if (!joined) return "DNA";
        if (PROTEIN_HINT.test(joined) || joined.indexOf("*") >= 0) return "protein";
        if (DNA_CHARS.test(joined)) return (joined.indexOf("U") >= 0 && joined.indexOf("T") < 0) ? "RNA" : "DNA";
        return "protein";
    }

    function uniqueIds(records) {
        const used = new Set();
        records.forEach(function (r) {
            if (!r.id) r.id = "sequence";
            const base = r.id.replace(/\s+/g, "_");
            let id = base;
            let n = 2;
            while (used.has(id)) { id = base + "_" + n; n += 1; }
            r.id = id;
            used.add(id);
        });
        return records;
    }


    function parseFasta(text) {
        const records = [];
        let header = null;
        let seq = "";
        text.split("\n").forEach(function (line) {
            const s = line.trim();
            if (!s) return;
            if (s.charAt(0) === ">") {
                if (header !== null) {
                    const r = newRec(header.split(/\s+/)[0] || "sequence", seq);
                    r.description = header;
                    records.push(r);
                }
                header = s.slice(1).trim();
                seq = "";
                return;
            }
            if (header === null) return;
            seq += s.replace(/\s+/g, "");
        });
        if (header !== null) {
            const r = newRec(header.split(/\s+/)[0] || "sequence", seq);
            r.description = header;
            records.push(r);
        }
        return records;
    }

    function solexaToPhred(q) { return 10 * Math.log10(1 + Math.pow(10, q / 10)); }
    function phredToSolexa(q) { return 10 * Math.log10(Math.max(1e-9, Math.pow(10, q / 10) - 1)); }

    function parseFastq(text, variant) {
        const lines = normalizeText(text).split("\n");
        const records = [];
        let i = 0;
        while (i < lines.length) {
            while (i < lines.length && !lines[i].trim()) i += 1;
            if (i >= lines.length) break;
            const head = lines[i].trim();
            if (head.charAt(0) !== "@") { i += 1; continue; }
            const seq = (lines[i + 1] || "").trim();
            const plus = (lines[i + 2] || "").trim();
            const qualStr = lines[i + 3] || "";
            if (!plus || plus.charAt(0) !== "+" || qualStr.length < seq.length) { i += 4; continue; }
            const desc = head.slice(1).trim();
            const r = newRec(desc.split(/\s+/)[0] || "sequence", seq);
            r.description = desc;
            const offset = (variant === "fastq-solexa" || variant === "fastq-illumina") ? 64 : 33;
            r.qual = [];
            for (let k = 0; k < seq.length; k += 1) {
                let q = qualStr.charCodeAt(k) - offset;
                if (variant === "fastq-solexa") q = solexaToPhred(q);
                r.qual.push(Math.max(0, Math.round(q)));
            }
            records.push(r);
            i += 4;
        }
        return records;
    }

    function parseQual(text) {
        const records = [];
        let header = null;
        let nums = [];
        text.split("\n").forEach(function (line) {
            const s = line.trim();
            if (!s) return;
            if (s.charAt(0) === ">") {
                if (header !== null) {
                    const r = newRec(header.split(/\s+/)[0] || "sequence", "N".repeat(nums.length));
                    r.description = header;
                    r.qual = nums.slice();
                    records.push(r);
                }
                header = s.slice(1).trim();
                nums = [];
                return;
            }
            if (header === null) return;
            s.split(/\s+/).forEach(function (x) {
                if (/^\d+$/.test(x)) nums.push(Math.min(93, Math.max(0, Number(x))));
            });
        });
        if (header !== null) {
            const r = newRec(header.split(/\s+/)[0] || "sequence", "N".repeat(nums.length));
            r.description = header;
            r.qual = nums.slice();
            records.push(r);
        }
        return records;
    }

    function parseTab(text) {
        const records = [];
        text.split("\n").forEach(function (line) {
            const s = line.trim();
            if (!s || s.charAt(0) === "#") return;
            const parts = s.split(/\t+/);
            if (parts.length < 2) return;
            const r = newRec(parts[0].trim(), parts[parts.length - 1].trim());
            if (parts.length > 2) r.description = parts.slice(1, -1).join(" ");
            records.push(r);
        });
        return records;
    }

    function parsePir(text) {
        const records = [];
        const blocks = text.split(/^>/m).filter(Boolean);
        blocks.forEach(function (block) {
            const lines = block.replace(/^\s+/, "").split("\n");
            const head = (lines.shift() || "").trim();
            if (!head) return;
            const semi = head.indexOf(";");
            const code = semi > 0 ? head.slice(0, semi) : "P1";
            const id = (semi > 0 ? head.slice(semi + 1) : head).trim().split(/\s+/)[0] || "sequence";
            const title = (lines.shift() || "").trim();
            const seq = lines.join("").replace(/\*+$/, "").replace(/\s+/g, "");
            const r = newRec(id, seq);
            r.description = title;
            r.annotations.pirCode = code;
            records.push(r);
        });
        return records;
    }

    function parseGenbank(text) {
        const records = [];
        const blocks = text.split(/\/\/\s*(?:\n|$)/).filter(function (b) { return b.trim(); });
        blocks.forEach(function (block) {
            const lines = block.split("\n");
            let id = "sequence";
            let seq = "";
            let description = "";
            let inOrigin = false;
            let inFeatures = false;
            let currentFeature = null;
            const annotations = {};
            const features = [];
            lines.forEach(function (line) {
                const key = (line.match(/^([A-Z]+)\b/) || [])[1];
                if (key === "LOCUS") {
                    const parts = line.trim().split(/\s+/);
                    id = parts[1] || "sequence";
                    annotations.locus = line.trim();
                    annotations.length = Number(parts[2]) || 0;
                    annotations.topology = /circular/i.test(line) ? "circular" : "linear";
                    return;
                }
                if (key === "DEFINITION") { description += line.replace(/^DEFINITION\s+/, "").trim() + " "; return; }
                if (key === "ACCESSION") { annotations.accession = line.replace(/^ACCESSION\s+/, "").trim(); return; }
                if (key === "VERSION") { annotations.version = line.replace(/^VERSION\s+/, "").trim(); return; }
                if (key === "KEYWORDS") { annotations.keywords = line.replace(/^KEYWORDS\s+/, "").trim(); return; }
                if (key === "SOURCE") { annotations.source = line.replace(/^SOURCE\s+/, "").trim(); return; }
                if (key === "ORGANISM") { annotations.organism = line.replace(/^ORGANISM\s+/, "").trim(); return; }
                if (key === "FEATURES") { inFeatures = true; inOrigin = false; return; }
                if (key === "ORIGIN") { inOrigin = true; inFeatures = false; return; }
                if (inFeatures) {
                    const fm = line.match(/^\s{5}(\S+)\s+(\S+)/);
                    if (fm) {
                        currentFeature = { type: fm[1], location: fm[2], qualifiers: {} };
                        features.push(currentFeature);
                        return;
                    }
                    const qm = line.match(/^\s{21}\/([^=]+)(?:=(.*))?$/);
                    if (qm && currentFeature) {
                        currentFeature.qualifiers[qm[1].trim()] = (qm[2] || "true").trim().replace(/^"|"$/g, "");
                        return;
                    }
                    if (currentFeature && /^\s{21}\S/.test(line)) {
                        const k = Object.keys(currentFeature.qualifiers).pop();
                        if (k) currentFeature.qualifiers[k] += line.trim().replace(/^"|"$/g, "");
                    }
                    return;
                }
                if (inOrigin) seq += line.replace(/^[\s\d]+/, "").replace(/[^A-Za-z*~-]/g, "");
            });
            if (!seq && !description && !annotations.accession) return;
            const r = newRec(id, seq);
            r.description = description.trim();
            r.annotations = annotations;
            r.features = features;
            r.circular = annotations.topology === "circular";
            records.push(r);
        });
        return records;
    }

    function parseEmbl(text) {
        const records = [];
        const blocks = text.split(/\/\/\s*(?:\n|$)/).filter(function (b) { return b.trim(); });
        blocks.forEach(function (block) {
            const lines = block.split("\n");
            let id = "sequence";
            let seq = "";
            let description = "";
            let inFeatures = false;
            let inSeq = false;
            let currentFeature = null;
            const annotations = {};
            const features = [];
            lines.forEach(function (line) {
                const key = (line.match(/^([A-Z]{2})\s{3}/) || [])[1];
                if (key === "ID") {
                    const m = line.match(/^ID\s+(\S+)/);
                    id = m ? m[1].replace(/;$/, "").split(";")[0] : "sequence";
                    annotations.idLine = line.trim();
                    const mt = line.match(/;\s*(DNA|RNA|protein|PRT|ss-DNA|ds-DNA)\s*;/i);
                    if (mt) annotations.molType = /protein|prt/i.test(mt[1]) ? "protein" : (/rna/i.test(mt[1]) ? "RNA" : "DNA");
                    return;
                }
                if (key === "AC") { annotations.accession = line.replace(/^AC\s+/, "").replace(/;$/, "").trim(); return; }
                if (key === "DE") { description += line.replace(/^DE\s+/, "").trim() + " "; return; }
                if (key === "OS") { annotations.organism = line.replace(/^OS\s+/, "").trim(); return; }
                if (key === "OC") { annotations.taxonomy = ((annotations.taxonomy || "") + " " + line.replace(/^OC\s+/, "").replace(/;$/, "").trim()).trim(); return; }
                if (key === "OX") { annotations.taxonomyId = line.replace(/^OX\s+/, "").trim(); return; }
                if (key === "FT") {
                    inFeatures = true; inSeq = false;
                    const fm = line.match(/^FT\s{3}(\S+)\s+(\S+)/);
                    if (fm) {
                        currentFeature = { type: fm[1], location: fm[2], qualifiers: {} };
                        features.push(currentFeature);
                    } else {
                        const qm = line.match(/^FT\s{21}\/([^=]+)(?:=(.*))?$/);
                        if (qm && currentFeature) currentFeature.qualifiers[qm[1].trim()] = (qm[2] || "true").trim().replace(/^"|"$/g, "");
                    }
                    return;
                }
                if (key === "SQ") { inSeq = true; inFeatures = false; return; }
                if (inSeq) seq += line.replace(/^SQ\s+/, "").replace(/[^A-Za-z*~-]/g, "");
            });
            if (!seq) return;
            const r = newRec(id, seq);
            r.description = description.trim();
            r.annotations = annotations;
            r.features = features;
            if (annotations.molType) r.molType = annotations.molType;
            records.push(r);
        });
        return records;
    }

    function parseClustal(text) {
        const order = [];
        const ids = new Map();
        const seqs = new Map();
        const blocks = new Map();
        let seenHeader = false;
        text.split("\n").forEach(function (line) {
            const s = line.trim();
            if (!s) { blocks.clear(); return; }
            if (/^(CLUSTAL|MUSCLE|MAFFT|PROBCONS|KALIGN)/i.test(s)) { seenHeader = true; return; }
            if (!seenHeader || /^[*:. ]+$/.test(s)) return;
            const parts = s.split(/\s+/);
            if (parts.length < 2) return;
            const id = parts[0];
            const seq = parts[1];
            if (!SEQ_CHARS.test(seq)) return;
            const idx = blocks.get(id) || 0;
            blocks.set(id, idx + 1);
            const key = id + "\u0000" + idx;
            if (!seqs.has(key)) { order.push(key); ids.set(key, id); seqs.set(key, ""); }
            seqs.set(key, seqs.get(key) + seq);
        });
        return order.map(function (key) { return newRec(ids.get(key), seqs.get(key)); });
    }

    function parseBlockwise(text) {
        const order = [];
        const ids = new Map();
        const seqs = new Map();
        const blocks = new Map();
        text.split("\n").forEach(function (line) {
            const s = line.trim();
            if (!s) { blocks.clear(); return; }
            if (s === "//" || s.charAt(0) === "#") return;
            const parts = s.split(/\s+/);
            if (parts.length < 2) return;
            const seq = parts.slice(1).filter(function (p) { return SEQ_CHARS.test(p); }).join("");
            if (!seq) return;
            const id = parts[0];
            const idx = blocks.get(id) || 0;
            blocks.set(id, idx + 1);
            const key = id + "\u0000" + idx;
            if (!seqs.has(key)) { order.push(key); ids.set(key, id); seqs.set(key, ""); }
            seqs.set(key, seqs.get(key) + seq);
        });
        return order.map(function (key) { return newRec(ids.get(key), seqs.get(key)); });
    }

    function splitPhylipLine(line) {
        const s = String(line || "").trim();
        if (!s) return null;
        const parts = s.split(/\s+/);
        if (parts.length >= 2) {
            const seq = parts.slice(1).join("");
            if (SEQ_CHARS.test(seq)) return { id: parts[0], sequence: seq };
        }
        if (s.length > 10) {
            const id = s.slice(0, 10).trim().replace(/\s+/g, "_");
            const seq = s.slice(10).replace(/\s+/g, "");
            if (id && SEQ_CHARS.test(seq)) return { id: id, sequence: seq };
        }
        return null;
    }

    function parsePhylip(text) {
        const lines = text.split("\n").filter(function (l) { return l.trim(); });
        const head = (lines[0] || "").trim().match(/^(\d+)\s+(\d+)/);
        if (!head) return [];
        const count = Number(head[1]);
        const width = Number(head[2]);
        const body = lines.slice(1);
        if (count <= 0 || body.length < count) return [];
        const sequential = [];
        let cursor = 0;
        for (let i = 0; i < count; i += 1) {
            const rec = splitPhylipLine(body[cursor] || "");
            cursor += 1;
            if (!rec) break;
            while (rec.sequence.length < width && cursor < body.length) {
                const chunk = body[cursor].replace(/\s+/g, "");
                if (!SEQ_CHARS.test(chunk)) break;
                rec.sequence += chunk;
                cursor += 1;
            }
            if (rec.sequence.length !== width) break;
            sequential.push(rec);
        }
        if (sequential.length === count && cursor === body.length) return sequential.map(function (r) { return newRec(r.id, r.sequence); });
        const interleaved = [];
        for (let i = 0; i < count; i += 1) {
            const rec = splitPhylipLine(body[i] || "");
            if (!rec) return [];
            interleaved.push(rec);
        }
        let slot = 0;
        body.slice(count).forEach(function (line) {
            const chunk = line.replace(/\s+/g, "");
            if (chunk && SEQ_CHARS.test(chunk)) {
                interleaved[slot].sequence += chunk;
                slot = (slot + 1) % count;
            }
        });
        return interleaved.map(function (r) { return newRec(r.id, r.sequence); });
    }

    function parseNexus(text) {
        const records = [];
        let inMatrix = false;
        text.split("\n").forEach(function (line) {
            const s = line.trim();
            if (!s) return;
            if (!inMatrix) { if (/^MATRIX/i.test(s)) inMatrix = true; return; }
            if (s.charAt(0) === ";") { inMatrix = false; return; }
            let id; let rest;
            if (s.charAt(0) === "'" || s.charAt(0) === '"') {
                const quote = s.charAt(0);
                const end = s.indexOf(quote, 1);
                if (end < 0) return;
                id = s.slice(1, end).replace(new RegExp(quote + quote, "g"), quote);
                rest = s.slice(end + 1).trim();
            } else {
                const parts = s.split(/\s+/);
                if (parts.length < 2) return;
                id = parts[0];
                rest = parts.slice(1).join("");
            }
            rest = rest.replace(/\s+/g, "");
            if (!SEQ_CHARS.test(rest)) return;
            records.push(newRec(id, rest));
        });
        return records;
    }

    function parseIg(text) {
        const records = [];
        let current = null;
        text.split("\n").forEach(function (line) {
            const s = line.trim();
            if (!s || /^\/\//.test(s) || /^END$/i.test(s)) { current = null; return; }
            const m = s.match(/^(\S+)\s+-?\d+\s+\d+\s+\d+/);
            if (m) {
                current = newRec(m[1], "");
                records.push(current);
                return;
            }
            if (current) current.sequence += s.replace(/\s+/g, "");
        });
        return records;
    }

    function parsePhd(text) {
        const lines = normalizeText(text).split("\n");
        const records = [];
        let i = 0;
        while (i < lines.length) {
            if (!/^SEQ\s*$/i.test(lines[i].trim())) { i += 1; continue; }
            i += 1;
            const name = (lines[i] || "").trim(); i += 1;
            let seq = "";
            while (i < lines.length && !/^(BASE|SEQ)\s*$/i.test(lines[i].trim())) {
                seq += lines[i].replace(/[^A-Za-z*~-]/g, ""); i += 1;
            }
            const r = newRec(name.replace(/\s+/g, "_") || "sequence", seq);
            let qual = null;
            if (/^BASE\s*$/i.test((lines[i] || "").trim())) {
                i += 1;
                const n = Number.parseInt((lines[i] || "").trim(), 10) || 0; i += 1;
                qual = [];
                for (let k = 0; k < n && i < lines.length; k += 1) {
                    const parts = lines[i].trim().split(/\s+/); i += 1;
                    if (parts.length >= 3) qual.push(Number.parseInt(parts[2], 10) || 0);
                }
            }
            if (qual && qual.length === seq.length) r.qual = qual;
            records.push(r);
            while (i < lines.length && !/^SEQ\s*$/i.test(lines[i].trim())) i += 1;
        }
        return records;
    }

    function parseAce(text) {
        const lines = normalizeText(text).split("\n");
        const records = [];
        let name = null;
        let inConsensus = false;
        let qStart = 1;
        let reads = [];
        lines.forEach(function (line) {
            const m = line.match(/^CO\s+(\S+)\s+(\d+)\s+(\d+)/);
            if (m) {
                name = m[1]; reads = []; inConsensus = false; qStart = 1;
                const r = newRec(name, "");
                r.annotations.reads = reads;
                records.push(r);
                return;
            }
            const rm = line.match(/^SQ\s+(\S+)\s+(\d+)\s+(\d+)\s+(\d+)/);
            if (rm && name) { reads.push({ id: rm[1], start: Number(rm[3]), end: Number(rm[4]) }); return; }
            if (/^CONSENSUS\s*$/i.test(line.trim())) { inConsensus = true; return; }
            if (/^CS\s/.test(line)) {
                const parts = line.trim().split(/\s+/);
                if (parts.length > 3) qStart = Number(parts[3]) || 1;
                inConsensus = false;
                return;
            }
            if (/^\/\//.test(line.trim())) { inConsensus = false; return; }
            if (inConsensus && name) {
                const seq = line.trim().replace(/[^A-Za-z*~-]/g, "");
                if (seq) {
                    const r = records[records.length - 1];
                    r.sequence += seq;
                    r.start = qStart;
                }
            }
        });
        return records.filter(function (r) { return r.sequence; });
    }

    function parseXml(text, kind) {
        const doc = new DOMParser().parseFromString(text, "text/xml");
        const err = doc.getElementsByTagName("parsererror")[0];
        if (err) throw new Error(err.textContent.replace(/\s+/g, " ").slice(0, 200));
        const records = [];
        const nodes = kind === "seqxml"
            ? doc.getElementsByTagName("seq")
            : doc.getElementsByTagName("entry");
        Array.prototype.forEach.call(nodes, function (node) {
            let id = "sequence";
            let description = "";
            let seq = "";
            let molType = "";
            const annotations = {};
            if (kind === "seqxml") {
                id = node.getAttribute("id") || id;
                const species = node.getElementsByTagName("species")[0];
                if (species) annotations.organism = species.getAttribute("name") || "";
                const desc = node.getElementsByTagName("description")[0];
                if (desc) description = (desc.textContent || "").trim();
                Array.prototype.forEach.call(node.getElementsByTagName("sequence"), function (sn) {
                    if ((sn.textContent || "").trim()) seq += (sn.textContent || "").replace(/\s+/g, "");
                });
                molType = node.getAttribute("type") || "";
            } else {
                const acc = node.getElementsByTagName("accession")[0];
                if (acc) annotations.accession = (acc.textContent || "").trim();
                const upId = node.getElementsByTagName("id")[0];
                id = (upId && upId.textContent.trim()) || annotations.accession || id;
                const fullName = node.getElementsByTagName("fullName")[0];
                if (fullName) description = (fullName.textContent || "").trim();
                const organism = node.getElementsByTagName("organism")[0];
                if (organism) {
                    const nm = organism.getElementsByTagName("name")[0];
                    annotations.organism = nm ? (nm.textContent || "").trim() : "";
                }
                const seqNode = node.getElementsByTagName("sequence")[0];
                if (seqNode) {
                    seq = (seqNode.textContent || "").replace(/\s+/g, "");
                    if (seqNode.getAttribute("length")) annotations.length = Number(seqNode.getAttribute("length"));
                }
            }
            if (!seq) return;
            const r = newRec(id, seq);
            r.description = description;
            r.annotations = annotations;
            if (molType) r.molType = molType;
            records.push(r);
        });
        return records;
    }

    function parsePdb(text, mode) {
        const records = [];
        const byChain = new Map();
        const order = [];
        const seen = new Set();
        text.split("\n").forEach(function (line) {
            if (mode === "pdb-seqres") {
                if (!/^SEQRES/.test(line)) return;
                const chain = line.charAt(11) || "_";
                if (!byChain.has(chain)) { byChain.set(chain, []); order.push(chain); }
                const rest = line.slice(17).trim().split(/\s+/);
                rest.forEach(function (c) {
                    const aa = THREE_TO_ONE[c.toUpperCase()];
                    if (aa) byChain.get(chain).push(aa);
                });
                return;
            }
            if (!/^(ATOM|HETATM)/.test(line)) return;
            const chain = line.charAt(21) === " " ? "_" : line.charAt(21);
            const resSeq = line.slice(22, 27).trim();
            const icode = line.charAt(27) || " ";
            const res = line.substr(17, 3).trim().toUpperCase();
            const key = chain + ":" + resSeq + ":" + icode;
            if (seen.has(key)) return;
            seen.add(key);
            if (!byChain.has(chain)) { byChain.set(chain, []); order.push(chain); }
            byChain.get(chain).push(THREE_TO_ONE[res] || "X");
        });
        order.forEach(function (c) {
            records.push(newRec(c === "_" || c === " " ? "sequence" : "chain_" + c, byChain.get(c).join("")));
        });
        return records;
    }

    function parseCif(text, mode) {
        const lines = normalizeText(text).split("\n");
        const records = [];
        if (mode === "cif-seqres") {
            const candidates = [];
            lines.forEach(function (line, i) {
                if (/^_entity_poly\.pdbx_seq_one_letter_code\s/.test(line)) {
                    const parts = line.trim().split(/\s+/);
                    if (parts.length > 1) candidates.push(parts.slice(1).join(""));
                    else if (lines[i + 1] && /^;/.test(lines[i + 1])) {
                        let j = i + 2;
                        let buf = "";
                        while (j < lines.length && !/^;/.test(lines[j])) { buf += lines[j].trim(); j += 1; }
                        if (buf) candidates.push(buf);
                    }
                }
            });
            candidates.forEach(function (seq, i) {
                if (seq.length >= 4 && /^[A-Za-z]+$/.test(seq)) records.push(newRec("entity_" + (i + 1), seq));
            });
            return records;
        }
        const idx = lines.findIndex(function (l) { return /^_atom_site\.label_comp_id/.test(l); });
        if (idx < 0) return records;
        const headers = [];
        let k = idx;
        while (k < lines.length && /^_atom_site\./.test(lines[k])) { headers.push(lines[k].trim()); k += 1; }
        const compIdx = headers.findIndex(function (h) { return /label_comp_id/.test(h); });
        const chainIdx = headers.findIndex(function (h) { return /auth_asym_id|label_asym_id/.test(h); });
        const seqIdx = headers.findIndex(function (h) { return /auth_seq_id|label_seq_id/.test(h); });
        const icodeIdx = headers.findIndex(function (h) { return /pdbx_PDB_ins_code/.test(h); });
        const byChain = new Map();
        const order = [];
        const seen = new Set();
        for (; k < lines.length; k += 1) {
            const line = lines[k];
            if (!line.trim()) continue;
            if (/^#/.test(line) || /^loop_/.test(line) || /^_/.test(line)) break;
            const parts = line.trim().split(/\s+/);
            if (compIdx < 0 || parts.length <= compIdx) continue;
            const chain = (chainIdx >= 0 && parts[chainIdx] && parts[chainIdx] !== "?") ? parts[chainIdx] : "_";
            const seqNum = seqIdx >= 0 ? parts[seqIdx] : "";
            const icode = icodeIdx >= 0 ? parts[icodeIdx] : "";
            const key = chain + ":" + seqNum + icode;
            if (seen.has(key)) continue;
            seen.add(key);
            if (!byChain.has(chain)) { byChain.set(chain, []); order.push(chain); }
            byChain.get(chain).push(THREE_TO_ONE[parts[compIdx].toUpperCase()] || "X");
        }
        order.forEach(function (c) {
            records.push(newRec(c === "_" || c === "?" ? "sequence" : "chain_" + c, byChain.get(c).join("")));
        });
        return records;
    }

    const parsers = {
        fasta: function (t) { return parseFasta(t); },
        "fasta-2line": function (t) { return parseFasta(t); },
        fastq: function (t) { return parseFastq(t, "fastq"); },
        "fastq-sanger": function (t) { return parseFastq(t, "fastq-sanger"); },
        "fastq-solexa": function (t) { return parseFastq(t, "fastq-solexa"); },
        "fastq-illumina": function (t) { return parseFastq(t, "fastq-illumina"); },
        qual: function (t) { return parseQual(t); },
        tab: function (t) { return parseTab(t); },
        pir: function (t) { return parsePir(t); },
        clustal: function (t) { return parseClustal(t); },
        phylip: function (t) { return parsePhylip(t); },
        nexus: function (t) { return parseNexus(t); },
        stockholm: function (t) { return parseBlockwise(t); },
        genbank: function (t) { return parseGenbank(t); },
        gb: function (t) { return parseGenbank(t); },
        embl: function (t) { return parseEmbl(t); },
        swiss: function (t) { return parseEmbl(t); },
        igmt: function (t) { return parseEmbl(t); },
        ig: function (t) { return parseIg(t); },
        seqxml: function (t) { return parseXml(t, "seqxml"); },
        "uniprot-xml": function (t) { return parseXml(t, "uniprot"); },
        phd: function (t) { return parsePhd(t); },
        ace: function (t) { return parseAce(t); },
        "pdb-seqres": function (t) { return parsePdb(t, "pdb-seqres"); },
        "pdb-atom": function (t) { return parsePdb(t, "pdb-atom"); },
        "cif-seqres": function (t) { return parseCif(t, "cif-seqres"); },
        "cif-atom": function (t) { return parseCif(t, "cif-atom"); }
    };

    function detectFormat(raw) {
        const head = String(raw || "").trim();
        if (!head) return "fasta";
        if (/^<\?xml|^<seqXML|^<uniprot/i.test(head)) {
            return /uniprot/i.test(head.slice(0, 800)) ? "uniprot-xml" : "seqxml";
        }
        if (/^#\s*NEXUS\b/i.test(head)) return "nexus";
        if (/^#\s*STOCKHOLM/i.test(head)) return "stockholm";
        if (/^(CLUSTAL|MUSCLE|MAFFT|PROBCONS|KALIGN)/i.test(head)) return "clustal";
        if (/^LOCUS\s+\S+/m.test(head)) return "genbank";
        if (/^ID\s+\S+;.*;\s*\d+\s+BP\./im.test(head)) return "embl";
        if (/^USER\s+ANY\s+\d+/i.test(head) || /^SEQ\s*\n/i.test(head)) return "phd";
        if (/^CO\s+\S+\s+\d+\s+\d+/m.test(head)) return "ace";
        if (/^SEQRES\s/m.test(head)) return "pdb-seqres";
        if (/^(ATOM|HETATM)\s+\d/m.test(head)) return "pdb-atom";
        if (/^HEADER\s/m.test(head)) return "pdb-seqres";
        if (/^_atom_site\./m.test(head)) return "cif-atom";
        if (/^data_\S+/m.test(head)) return "cif-seqres";
        if (/^@\S+/.test(head)) return "fastq";
        if (/^\d+\s+\d+\s*(?:\n|$)/.test(head)) return "phylip";
        if (/^\S+\s+-?\d+\s+\d+\s+\d+\s+\d{1,2}-[A-Z]{3}-\d{4}/m.test(head)) return "ig";
        if (/^>P[1-9DRWX];/i.test(head)) return "pir";
        if (head.charAt(0) === ">") {
            const second = head.split("\n").find(function (l) { return l.trim() && l.charAt(0) !== ">"; });
            return (second && /^[\d\s]+$/.test(second.trim())) ? "qual" : "fasta";
        }
        if (/^\S+\t\S+/.test(head)) return "tab";
        return "fasta";
    }


    function wrapSeq(seq, width) {
        const w = typeof width === "number" ? width : Number.parseInt(width, 10);
        if (!Number.isFinite(w) || w <= 0) return seq;
        const out = [];
        for (let i = 0; i < seq.length; i += w) out.push(seq.slice(i, i + w));
        return out.join("\n");
    }

    function writeFasta(records, lineWidth, fullHeader) {
        return records.map(function (r) {
            const title = fullHeader && r.description ? r.description : r.id;
            return ">" + title + "\n" + wrapSeq(r.sequence, lineWidth);
        }).join("\n");
    }

    function qualityFor(r, def) {
        if (r.qual && r.qual.length === r.sequence.length) return r.qual;
        return r.sequence.split("").map(function () { return def; });
    }

    function qToChar(q, variant) {
        let val = Math.max(0, Math.min(93, Math.round(q)));
        if (variant === "fastq-solexa") val = Math.round(phredToSolexa(val));
        const offset = (variant === "fastq-solexa" || variant === "fastq-illumina") ? 64 : 33;
        return String.fromCharCode(Math.max(33, Math.min(126, val + offset)));
    }

    function writeFastq(records, variant, defQ) {
        return records.map(function (r) {
            const qual = qualityFor(r, defQ).map(function (q) { return qToChar(q, variant); }).join("");
            return "@" + (r.description || r.id) + "\n" + r.sequence + "\n+\n" + qual;
        }).join("\n");
    }

    function writeQual(records, defQ, lineWidth) {
        return records.map(function (r) {
            const nums = qualityFor(r, defQ).map(function (q) { return Math.max(0, Math.round(q)); });
            return ">" + (r.description || r.id) + "\n" + wrapSeq(nums.join(" "), lineWidth);
        }).join("\n");
    }

    function writeTab(records) {
        return records.map(function (r) {
            return (r.description ? r.id + "\t" + r.description + "\t" : r.id + "\t") + r.sequence;
        }).join("\n");
    }

    function writePir(records, molType) {
        const code = molType === "protein" ? "P1" : (molType === "RNA" ? "R1" : "D1");
        return records.map(function (r) {
            return ">" + code + ";" + r.id + "\n" + (r.description || r.id) + "\n" + wrapSeq(r.sequence, 60) + "\n*";
        }).join("\n");
    }

    function consensusAt(records, col, isProtein) {
        const set = new Set();
        for (let i = 0; i < records.length; i += 1) {
            const ch = (records[i].sequence.charAt(col) || "-").toUpperCase();
            if (ch === "-" || ch === "." || ch === "~") return " ";
            set.add(ch);
        }
        if (set.size === 1) return "*";
        if (!isProtein) return " ";
        const chars = Array.from(set);
        for (let i = 0; i < STRONG_GROUPS.length; i += 1) {
            const g = STRONG_GROUPS[i];
            if (chars.every(function (c) { return g.indexOf(c) >= 0; })) return ":";
        }
        for (let i = 0; i < WEAK_GROUPS.length; i += 1) {
            const g = WEAK_GROUPS[i];
            if (chars.every(function (c) { return g.indexOf(c) >= 0; })) return ".";
        }
        return " ";
    }

    function seqName(id) { return String(id).replace(/\s+/g, "_") || "seq"; }

    function writeClustal(records, showNumbers) {
        const cols = records[0].sequence.length;
        const isProtein = detectMolType(records) === "protein";
        const names = records.map(function (r) { return seqName(r.id); });
        const width = Math.max(14, Math.max.apply(null, names.map(function (n) { return n.length; }))) + 2;
        const counts = new Array(records.length).fill(0);
        const lines = ["CLUSTAL W (1.83) multiple sequence alignment", ""];
        for (let start = 0; start < cols; start += 60) {
            const end = Math.min(cols, start + 60);
            for (let i = 0; i < records.length; i += 1) {
                const chunk = records[i].sequence.slice(start, end);
                counts[i] += chunk.replace(/[.~-]/g, "").length;
                const tail = showNumbers ? " " + counts[i] : "";
                lines.push(names[i].padEnd(width) + chunk + tail);
            }
            let bar = "";
            for (let c = start; c < end; c += 1) bar += consensusAt(records, c, isProtein);
            lines.push("".padEnd(width) + bar);
            lines.push("");
        }
        while (lines.length && lines[lines.length - 1] === "") lines.pop();
        return lines.join("\n");
    }

    function strictIds(records) {
        const used = new Set();
        const ids = [];
        let renamed = 0;
        records.forEach(function (r) {
            const base = String(r.id).replace(/[^A-Za-z0-9._-]/g, "_") || "seq";
            let id = base.slice(0, 10);
            if (used.has(id)) {
                let n = 2;
                for (;;) {
                    const d = String(n);
                    id = base.slice(0, Math.max(1, 10 - d.length)) + d;
                    if (!used.has(id)) break;
                    n += 1;
                }
                renamed += 1;
            } else if (base.length > 10) renamed += 1;
            used.add(id);
            ids.push(id.padEnd(10, " "));
        });
        return { ids: ids, renamed: renamed };
    }

    function writePhylip(records, strict, layout) {
        const cols = records[0].sequence.length;
        let ids;
        if (strict) ids = strictIds(records).ids;
        else {
            const names = records.map(function (r) { return seqName(r.id); });
            const width = Math.max(10, Math.max.apply(null, names.map(function (n) { return n.length; })));
            ids = names.map(function (n) { return n.padEnd(width) + "  "; });
        }
        const lines = [" " + records.length + " " + cols];
        if (layout === "sequential") {
            for (let i = 0; i < records.length; i += 1) lines.push(ids[i] + records[i].sequence);
            return lines.join("\n");
        }
        const blank = "".padEnd(ids[0].length);
        for (let start = 0; start < cols; start += 60) {
            const end = Math.min(cols, start + 60);
            for (let i = 0; i < records.length; i += 1) {
                const prefix = start === 0 ? ids[i] : blank;
                lines.push(prefix + records[i].sequence.slice(start, end));
            }
            if (end < cols) lines.push("");
        }
        return lines.join("\n");
    }

    function writeStockholm(records, lineWidth) {
        const names = records.map(function (r) { return seqName(r.id); });
        const width = Math.max(12, Math.max.apply(null, names.map(function (n) { return n.length; }))) + 2;
        const cols = records[0].sequence.length;
        const step = lineWidth > 0 ? lineWidth : cols;
        const lines = ["# STOCKHOLM 1.0", ""];
        records.forEach(function (r, i) {
            if (r.description) lines.push("#=GS " + names[i] + " DE " + r.description);
            if (r.annotations.organism) lines.push("#=GS " + names[i] + " OS " + r.annotations.organism);
        });
        for (let start = 0; start < cols; start += step) {
            const end = Math.min(cols, start + step);
            for (let i = 0; i < records.length; i += 1) {
                lines.push(names[i].padEnd(width) + records[i].sequence.slice(start, end));
            }
            if (end < cols) lines.push("");
        }
        lines.push("//");
        return lines.join("\n");
    }

    function nexusName(id) {
        const s = String(id);
        if (/^[A-Za-z0-9_.-]+$/.test(s)) return s;
        return "'" + s.replace(/'/g, "''") + "'";
    }

    function writeNexus(records, molType) {
        const names = records.map(function (r) { return nexusName(r.id); });
        const width = Math.max(10, Math.max.apply(null, names.map(function (n) { return n.length; }))) + 2;
        const datatype = molType === "protein" ? "PROTEIN" : (molType === "RNA" ? "RNA" : "DNA");
        const maxLen = Math.max.apply(null, records.map(function (r) { return r.sequence.length; }));
        const lines = [
            "#NEXUS", "BEGIN DATA;",
            "  DIMENSIONS NTAX=" + records.length + " NCHAR=" + maxLen + ";",
            "  FORMAT DATATYPE=" + datatype + " GAP=- MISSING=?;",
            "  MATRIX"
        ];
        records.forEach(function (r, i) {
            lines.push("    " + names[i].padEnd(width) + r.sequence.padEnd(maxLen, "-"));
        });
        lines.push("  ;", "END;");
        return lines.join("\n");
    }

    function dateStamp() {
        const d = new Date();
        const mon = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
        return String(d.getDate()).padStart(2, "0") + "-" + mon[d.getMonth()] + "-" + String(d.getFullYear());
    }

    function wrapOrigin(seq) {
        const lines = [];
        for (let i = 0; i < seq.length; i += 60) {
            const chunk = seq.slice(i, i + 60).toLowerCase();
            const groups = [];
            for (let k = 0; k < chunk.length; k += 10) groups.push(chunk.slice(k, k + 10));
            lines.push(String(i + 1).padStart(9) + " " + groups.join(" "));
        }
        return lines.join("\n");
    }

    function writeGenbank(records, molType) {
        return records.map(function (r) {
            const ann = r.annotations || {};
            const mol = r.molType || molType;
            const isProtein = mol === "protein";
            const unit = isProtein ? "aa" : "bp";
            const lines = [];
            lines.push("LOCUS       " + r.id.slice(0, 16).padEnd(16) + " " + String(r.sequence.length).padStart(11) + " " + unit + "    " +
                (isProtein ? "PRT" : mol.toUpperCase()).padEnd(6) + (r.circular ? "circular" : "linear").padEnd(8) +
                " " + (ann.division || "UNK").slice(0, 3).padEnd(3) + " " + (ann.date || dateStamp()));
            lines.push("DEFINITION  " + (r.description || r.id));
            if (ann.accession) lines.push("ACCESSION   " + ann.accession);
            if (ann.version) lines.push("VERSION     " + ann.version);
            lines.push("KEYWORDS    " + (ann.keywords || "."));
            lines.push("SOURCE      " + (ann.source || ann.organism || r.id));
            if (ann.organism) lines.push("  ORGANISM  " + ann.organism + (ann.taxonomy ? "\n            " + ann.taxonomy : ""));
            if (r.features && r.features.length) {
                lines.push("FEATURES             Location/Qualifiers");
                r.features.forEach(function (f) {
                    lines.push("     " + (f.type || "misc_feature").padEnd(16) + " " + (f.location || "1.." + r.sequence.length));
                    Object.keys(f.qualifiers || {}).forEach(function (k) {
                        lines.push("                     /" + k + "=\"" + f.qualifiers[k] + "\"");
                    });
                });
            }
            lines.push("ORIGIN");
            lines.push(wrapOrigin(r.sequence));
            lines.push("//");
            return lines.join("\n");
        }).join("\n");
    }

    function writeEmbl(records, molType, style) {
        return records.map(function (r) {
            const ann = r.annotations || {};
            const mol = r.molType || molType;
            const molWord = mol === "protein" ? "PRT" : mol.toUpperCase();
            const lines = [];
            lines.push("ID   " + r.id.replace(/[^\w.-]/g, "_") + "; SV 1; " + (r.circular ? "circular" : "linear") + "; " + molWord +
                "; STD; UNC; " + r.sequence.length + " BP.");
            lines.push("AC   " + (ann.accession || r.id) + ";");
            lines.push("DE   " + (r.description || r.id));
            if (ann.organism) lines.push("OS   " + ann.organism);
            if (ann.taxonomy) lines.push("OC   " + ann.taxonomy + ".");
            if (ann.taxonomyId) lines.push("OX   " + ann.taxonomyId);
            if (r.features && r.features.length) {
                r.features.forEach(function (f) {
                    lines.push("FT   " + (f.type || "source").padEnd(16) + " " + (f.location || "1.." + r.sequence.length));
                    Object.keys(f.qualifiers || {}).forEach(function (k) {
                        lines.push("FT                   /" + k + "=\"" + f.qualifiers[k] + "\"");
                    });
                });
            }
            const seq = r.sequence.toUpperCase();
            const counts = {};
            for (const c of seq) counts[c] = (counts[c] || 0) + 1;
            const other = Object.keys(counts).reduce(function (a, c) { return a + ("ACGT".indexOf(c) < 0 ? counts[c] : 0); }, 0);
            lines.push("SQ   Sequence " + seq.length + " BP; " +
                ["A", "C", "G", "T"].map(function (c) { return (counts[c] || 0) + " " + c + ";"; }).join(" ") + " " + other + " other;");
            const groups = [];
            for (let i = 0; i < seq.length; i += 60) {
                const chunk = seq.slice(i, i + 60).toLowerCase();
                const parts = [];
                for (let k = 0; k < chunk.length; k += 10) parts.push(chunk.slice(k, k + 10));
                groups.push("     " + parts.join(" ") + " " + String(i + chunk.length).padStart(9));
            }
            lines.push(groups.join("\n"));
            lines.push("//");
            return lines.join("\n");
        }).join("\n");
    }

    function xmlText(s) {
        return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
    }

    function writeSeqXml(records, molType) {
        const body = records.map(function (r) {
            const type = (r.molType || molType).toLowerCase();
            const species = r.annotations.organism ? ' source="' + xmlText(r.annotations.organism) + '"' : "";
            const desc = r.description ? "\n      <description>" + xmlText(r.description) + "</description>" : "";
            return "  <seq id=\"" + xmlText(r.id) + "\" type=\"" + xmlText(type) + "\"" + species + ">" + desc +
                "\n    <sequence>" + xmlText(r.sequence) + "</sequence>\n  </seq>";
        }).join("\n");
        return "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<seqXML xmlns=\"http://seqxml.org/seqxml\" seqXMLversion=\"0.3\">\n" + body + "\n</seqXML>";
    }

    function writeUniProtXml(records) {
        const entries = records.map(function (r) {
            const ann = r.annotations || {};
            const len = r.sequence.length;
            const name = r.description || r.id;
            const org = ann.organism ? "\n    <organism><name>" + xmlText(ann.organism) + "</name></organism>" : "";
            const feats = (r.features || []).map(function (f) {
                const loc = f.location.match(/(\d+)\.\.(\d+)/);
                const a = loc ? loc[1] : "1";
                const b = loc ? loc[2] : String(len);
                return "      <feature type=\"" + xmlText(f.type) + "\"><location><begin position=\"" + a + "\"/><end position=\"" + b + "\"/></location></feature>";
            }).join("\n");
            return "  <entry dataset=\"Swiss-Prot\" created=\"" + dateStamp() + "\" modified=\"" + dateStamp() + "\">\n" +
                "    <accession>" + xmlText(ann.accession || r.id) + "</accession>\n" +
                "    <id>" + xmlText(r.id.replace(/[^\w-]/g, "_")) + "</id>\n" +
                "    <protein><recommendedName><fullName>" + xmlText(name) + "</fullName></recommendedName></protein>" + org + "\n" +
                (feats ? "    <featureList>\n" + feats + "\n    </featureList>\n" : "") +
                "    <sequence length=\"" + len + "\">" + xmlText(r.sequence) + "</sequence>\n  </entry>";
        }).join("\n");
        return "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<uniprot xmlns=\"http://www.uniprot.org/uniprot\">\n" + entries + "\n</uniprot>";
    }

    function writePhd(records, defQ) {
        return records.map(function (r) {
            const qual = qualityFor(r, defQ);
            const lines = ["USER ANY 2", "SEQ", r.id.replace(/\s+/g, "_")];
            wrapSeq(r.sequence, 60).split("\n").forEach(function (l) { lines.push(l); });
            lines.push("BASE", String(r.sequence.length));
            for (let i = 0; i < r.sequence.length; i += 1) {
                lines.push(i + " " + r.sequence.charAt(i) + " " + Math.max(0, Math.round(qual[i])));
            }
            lines.push("RANGE", "1 " + r.sequence.length, "COMMENT", r.description || "", "END");
            return lines.join("\n");
        }).join("\n");
    }

    function writeAce(records) {
        return records.map(function (r) {
            const name = seqName(r.id);
            const reads = r.annotations.reads || [];
            const lines = ["CO " + name + " " + reads.length + " " + r.sequence.length + " U"];
            reads.forEach(function (rd) { lines.push("SQ " + rd.id + " 0 " + rd.start + " " + rd.end); });
            lines.push("CONSENSUS");
            wrapSeq(r.sequence, 60).split("\n").forEach(function (l) { lines.push(l); });
            lines.push("CS " + name + " 1 " + r.start + " " + r.start);
            lines.push("//");
            return lines.join("\n");
        }).join("\n");
    }

    function serialize(records, options, molType) {
        const defQ = 0;
        switch (options.outputFormat) {
            case "fasta": return { text: writeFasta(records, options.lineWidth, options.fastaFullHeader) };
            case "fasta-2line": return { text: writeFasta(records, 0, options.fastaFullHeader) };
            case "fastq": case "fastq-sanger": case "fastq-solexa": case "fastq-illumina":
                return { text: writeFastq(records, options.outputFormat, defQ) };
            case "qual": return { text: writeQual(records, defQ, options.lineWidth) };
            case "tab": return { text: writeTab(records) };
            case "pir": return { text: writePir(records, molType) };
            case "clustal": return { text: writeClustal(records, options.clustalShowNumbers) };
            case "phylip": return { text: writePhylip(records, options.phylipStrict, options.phylipLayout) };
            case "stockholm": return { text: writeStockholm(records, options.lineWidth) };
            case "nexus": return { text: writeNexus(records, molType) };
            case "genbank": case "gb": return { text: writeGenbank(records, molType) };
            case "embl": case "swiss": case "igmt": return { text: writeEmbl(records, molType, options.outputFormat) };
            case "seqxml": return { text: writeSeqXml(records, molType) };
            case "uniprot-xml": return { text: writeUniProtXml(records) };
            case "phd": return { text: writePhd(records, defQ) };
            case "ace": return { text: writeAce(records) };
            default: return { text: writeFasta(records, options.lineWidth, options.fastaFullHeader) };
        }
    }


    function applyQualityMask(records, minQuality) {
        if (!(minQuality > 0)) return { records: records, masked: 0 };
        let masked = 0;
        const out = records.map(function (r) {
            if (!r.qual || r.qual.length !== r.sequence.length) return r;
            const chars = r.sequence.split("");
            let changed = false;
            for (let i = 0; i < chars.length; i += 1) {
                if (r.qual[i] < minQuality && chars[i] !== "N") {
                    chars[i] = "N";
                    masked += 1;
                    changed = true;
                }
            }
            return changed ? Object.assign({}, r, { sequence: chars.join("") }) : r;
        });
        return { records: out, masked: masked };
    }

    function applyOptions(records, options) {
        return records.map(function (r) {
            let s = r.sequence;
            if (options.gapHandling === "hyphen") s = s.replace(/[.~]/g, "-");
            else if (options.gapHandling === "strip") s = s.replace(/[.~-]/g, "");
            if (options.caseMode === "upper") s = s.toUpperCase();
            else if (options.caseMode === "lower") s = s.toLowerCase();
            return {
                id: r.id, name: r.name, description: r.description, sequence: s,
                qual: r.qual, features: r.features, annotations: r.annotations,
                circular: r.circular, start: r.start
            };
        });
    }

    function convertSequence(rawText, options) {
        const text = normalizeText(rawText);
        if (!text) throw new Error(__i18nT("s5"));
        const format = options.inputFormat === "auto" ? detectFormat(text) : options.inputFormat;
        const parser = parsers[format];
        if (!parser) throw new Error(__i18nT("s8"));
        let records = parser(text);
        records = uniqueIds(records.filter(function (r) { return r && r.sequence; }));
        if (!records.length) throw new Error(__i18nT("s8"));
        const warnings = [];
        const maskedInfo = applyQualityMask(records, options.minQuality);
        records = maskedInfo.records;
        if (maskedInfo.masked > 0) {
            warnings.push(fill(__i18nT("s47"), { n: maskedInfo.masked, q: options.minQuality }));
        }
        records = applyOptions(records, options);
        if (records.some(function (r) { return !r.sequence; })) throw new Error(__i18nT("s9"));
        const lens = records.map(function (r) { return r.sequence.length; });
        const cols = lens[0];
        const uniform = lens.every(function (l) { return l === cols; });
        if (ALIGN_FORMATS.has(options.outputFormat) && !uniform) {
            if (options.gapHandling === "strip") throw new Error(__i18nT("s11"));
            const bad = records.filter(function (r) { return r.sequence.length !== cols; })[0];
            throw new Error(fill(__i18nT("s10"), { a: records[0].id, n: cols, b: bad.id, m: bad.sequence.length }));
        }
        if (QUAL_FORMATS.has(options.outputFormat) && records.some(function (r) { return !r.qual || r.qual.length !== r.sequence.length; })) {
            throw new Error(__i18nT("s23"));
        }
        const molType = detectMolType(records);
        const out = serialize(records, options, molType);
        return {
            text: out.text,
            sourceFormat: format,
            outputFormat: options.outputFormat,
            sequenceType: molType,
            sequenceCount: records.length,
            columnCount: cols,
            warnings: warnings,
            extension: EXT_MAP[options.outputFormat] || "txt"
        };
    }


    function readOptions() {
        let lineWidth = Number.parseInt(byId("lineWidth").value, 10);
        if (!Number.isFinite(lineWidth) || lineWidth < 0) {
            setTip(byId("parseTip"), __i18nT("s17"), "warn");
            lineWidth = 60;
        }
        let minQuality = Number.parseInt(byId("minQuality").value, 10);
        if (!Number.isFinite(minQuality)) minQuality = 0;
        minQuality = Math.max(0, Math.min(93, minQuality));
        return {
            inputFormat: byId("inputFormat").value,
            outputFormat: byId("outputFormat").value,
            gapHandling: byId("gapHandling").value,
            caseMode: byId("caseMode").value,
            lineWidth: lineWidth,
            minQuality: minQuality,
            phylipStrict: byId("phylipStrict").checked,
            phylipLayout: byId("phylipLayout").value,
            clustalShowNumbers: byId("clustalShowNumbers").checked,
            fastaFullHeader: byId("fastaFullHeader").checked
        };
    }

    function renderResult(result) {
        byId("outText").value = result.text;
        const sep = __i18nT("colon");
        const html = [
            "<strong>" + __i18nT("s18") + sep + "</strong>" + result.sequenceCount,
            "<strong>" + __i18nT("s19") + sep + "</strong>" + result.sequenceType,
            "<strong>" + __i18nT("s20") + sep + "</strong>" + esc(fmtLabel(result.sourceFormat)) + " → " + esc(fmtLabel(result.outputFormat))
        ].join(" &nbsp;|&nbsp; ");
        let extra = "";
        if (result.warnings.length) {
            extra = result.warnings.map(function (w) { return '<div class="warn">' + esc(w) + "</div>"; }).join("");
        }
        byId("summary").innerHTML = html + extra;
        byId("emptyTip").style.display = "none";
        byId("resWrap").style.display = "";
        byId("copyBtn").disabled = false;
        byId("downloadBtn").disabled = false;
    }

    function runConvert(silent) {
        const tip = byId("parseTip");
        if (!state.sourceText) {
            setTip(tip, __i18nT("s5"), "error");
            return;
        }
        try {
            const result = convertSequence(state.sourceText, readOptions());
            state.result = result;
            renderResult(result);
            if (!silent) setTip(tip, fill(__i18nT("s7"), { n: result.sequenceCount }), "success");
        } catch (err) {
            state.result = null;
            byId("outText").value = "";
            byId("summary").innerHTML = "";
            byId("emptyTip").style.display = "";
            byId("resWrap").style.display = "none";
            byId("copyBtn").disabled = true;
            byId("downloadBtn").disabled = true;
            setTip(tip, err && err.message ? err.message : String(err), "error");
        }
    }

    window.switchInputMode = function () {
        const mode = document.querySelector('input[name="inputMode"]:checked');
        const fileInput = byId("alnFile");
        const textArea = byId("alnText");
        if (!fileInput || !textArea) return;
        if (mode && mode.value === "text") {
            textArea.disabled = false;
            fileInput.disabled = true;
        } else {
            textArea.disabled = true;
            fileInput.disabled = false;
        }
    };

    function baseNameOf(name) {
        const s = String(name || "");
        const dot = s.lastIndexOf(".");
        return dot > 0 ? s.slice(0, dot) : s;
    }

    function applyLoaded(text, name) {
        state.sourceText = text;
        state.baseName = name ? baseNameOf(name) : "";
        const tip = byId("msgTip");
        if (name) setTip(tip, fill(__i18nT("s3"), { name: name }), "success");
        else setTip(tip, __i18nT("s4"), "success");
        runConvert(true);
    }

    function handleFile(file) {
        if (!file) { setTip(byId("msgTip"), __i18nT("s1"), "error"); return; }
        setTip(byId("msgTip"), __i18nT("s2"), "");
        const reader = new FileReader();
        reader.onload = function () { applyLoaded(String(reader.result || ""), file.name); };
        reader.onerror = function () {
            setTip(byId("msgTip"), fill(__i18nT("s16"), { msg: (reader.error && reader.error.message) || "read error" }), "error");
        };
        reader.readAsText(file, "utf-8");
    }

    function downloadFile() {
        if (!state.result) return;
        const base = state.baseName || "converted_sequence";
        const blob = new Blob([state.result.text], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = base + "." + state.result.extension;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        toast(__i18nT("s15"));
    }

    function copyResult() {
        const text = byId("outText").value;
        if (!text) { toast(__i18nT("s12")); return; }
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(function () {
                toast(__i18nT("s13"));
            }).catch(function () {
                selectOut(); toast(__i18nT("s13"));
            });
        } else { selectOut(); toast(__i18nT("s13")); }
    }

    function selectOut() { const el = byId("outText"); el.focus(); el.select(); }

    function init() {
        const fileInput = byId("alnFile");
        const textArea = byId("alnText");
        if (!fileInput || !textArea) return;
        window.switchInputMode();
        fileInput.addEventListener("change", function () {
            const file = fileInput.files && fileInput.files[0];
            handleFile(file);
        });
        byId("loadBtn").addEventListener("click", function () {
            const mode = document.querySelector('input[name="inputMode"]:checked');
            if (mode && mode.value === "text") {
                const text = textArea.value;
                if (!String(text || "").trim()) { setTip(byId("msgTip"), __i18nT("s1"), "error"); return; }
                applyLoaded(text, "");
                return;
            }
            const file = fileInput.files && fileInput.files[0];
            if (!file) { setTip(byId("msgTip"), __i18nT("s1"), "error"); return; }
            handleFile(file);
        });
        const exampleSelect = byId("exampleSelect");
        if (exampleSelect) {
            EXAMPLE_ORDER.forEach(function (fmt) {
                const opt = document.createElement("option");
                opt.value = fmt;
                opt.textContent = formatLabel(fmt);
                exampleSelect.appendChild(opt);
            });
            exampleSelect.addEventListener("change", function () {
                const fmt = exampleSelect.value;
                if (!fmt) return;
                const text = buildExample(fmt);
                const textMode = document.querySelector('input[name="inputMode"][value="text"]');
                if (textMode) { textMode.checked = true; window.switchInputMode(); }
                textArea.value = text;
                const inputSel = byId("inputFormat");
                if (inputSel) inputSel.value = fmt;
                applyLoaded(text, "");
            });
        }
        byId("convertBtn").addEventListener("click", function () { runConvert(false); });
        byId("copyBtn").addEventListener("click", copyResult);
        byId("downloadBtn").addEventListener("click", downloadFile);
        ["inputFormat", "outputFormat", "gapHandling", "caseMode", "lineWidth", "minQuality", "phylipStrict", "phylipLayout", "clustalShowNumbers", "fastaFullHeader"].forEach(function (id) {
            const el = byId(id);
            if (!el) return;
            el.addEventListener("change", function () {
                if (state.sourceText) runConvert(true);
            });
        });
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
})();
