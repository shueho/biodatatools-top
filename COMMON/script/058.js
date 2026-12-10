/* 058 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["058"] = { zh: {"s1":"请先选择一个.ss文件。","s2":"请先粘贴.ss文件内容。","s3":"<span class=\"error\">⚠️ 未识别到tRNA记录，请确认文件为tRNAscan-SE输出的.ss文件。</span>","s4":"<span class=\"success\">✅ 导入成功：识别到","s5":"条tRNA记录，请在第二步设置解析选项后点击“解析文件”</span>","s6":"共解析","s7":"条tRNA，输出","s8":"行，序列总长","s9":" bp。","s10":"其中","s11":"条序列与结构串长度不一致（已标红），建议核对原始文件。","s12":"请先在第一步选择一个.ss文件。","s13":"请先在第一步粘贴.ss文件内容。","s14":"<span class=\"error\">⚠️ 未识别到tRNA记录，请确认文件为tRNAscan-SE输出的.ss文件。</span>","s15":"<span class=\"success\">✅ 解析完成：","s16":"条记录，输出","s17":"行</span>","s18":"<span class=\"error\">⚠️ 复制失败，请手动选中表格复制</span>","s19":"<span class=\"success\">✅ 已复制表格（","s20":"行），可粘贴到Excel或RNAplot工具</span>","s21":"✅ 已复制表格","s22":"<span class=\"success\">✅ 已导出trna_table.tsv</span>","s23":"✅ 表格已导出","s24":"<span class=\"success\">✅ 示例已载入，请在第二步点击“解析文件”生成表格</span>","s25":"<span class=\"success\">✅ 文件读取成功：","s26":"，点击“导入文件”完成导入</span>"}, en: {"s1":"Please choose a .ss file first.","s2":"Please paste the content of a .ss file first.","s3":"<span class=\"error\">⚠️ No tRNA record found; please check that the file is a tRNAscan-SE .ss output.</span>","s4":"<span class=\"success\">✅ Imported: ","s5":" tRNA records found. Set the options in step 2, then click \"Parse file\"</span>","s6":"Parsed ","s7":" tRNA records, ","s8":" rows, ","s9":" bp in total.","s10":" ","s11":" record(s) have a sequence and structure of different length (shown in red); check the original file.","s12":"Please choose a .ss file in step 1 first.","s13":"Please paste the content of a .ss file in step 1 first.","s14":"<span class=\"error\">⚠️ No tRNA record found; please check that the file is a tRNAscan-SE .ss output.</span>","s15":"<span class=\"success\">✅ Parsed: ","s16":" records, ","s17":" rows</span>","s18":"<span class=\"error\">⚠️ Copy failed; please select the table manually.</span>","s19":"<span class=\"success\">✅ Table copied (","s20":" rows); paste it into Excel or the RNAplot tool</span>","s21":"✅ Table copied","s22":"<span class=\"success\">✅ trna_table.tsv exported</span>","s23":"✅ Table exported","s24":"<span class=\"success\">✅ Example loaded; click \"Parse file\" in step 2 to build the table</span>","s25":"<span class=\"success\">✅ File loaded: ","s26":"; click \"Import file\" to finish importing</span>"} };
/* 058.tRNAscan_ss_parser.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "058");
var AA1 = {
  Ala: 'A', Arg: 'R', Asn: 'N', Asp: 'D', Cys: 'C', Gln: 'Q', Glu: 'E', Gly: 'G',
  His: 'H', Ile: 'I', Leu: 'L', Lys: 'K', Met: 'M', Phe: 'F', Pro: 'P', Ser: 'S',
  Thr: 'T', Trp: 'W', Tyr: 'Y', Val: 'V', Sec: 'U', SeC: 'U', Pyl: 'O', Xaa: 'X', Undet: 'X'
};

var HEAD = ['name', 'sequence', 'structure', 'anticodon_start'];
var fileText = '';
var records = [];
var tableRows = [];
var tableBad = [];

function el(id) { return document.getElementById(id); }

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function switchInput() {
  var mode = document.querySelector('input[name="inputMode"]:checked').value;
  var fi = el('fileInput');
  var ta = el('dataInput');
  if (mode === 'file') {
    fi.disabled = false;
    ta.disabled = true;
  } else {
    fi.disabled = true;
    ta.disabled = false;
  }
  el('msgTip').innerHTML = '';
  el('parseTip').innerHTML = '';
}

function parseSS(text) {
  var lines = String(text).split(/\r?\n/);
  var out = [];
  var cur = null;
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i].replace(/\s+$/, '');
    if (!line.replace(/\s/g, '')) continue;
    var mh = line.match(/^(\S+)\s*\(\s*(\d+)\s*-\s*(\d+)\s*\)/);
    if (mh && !/^(Seq|Str|Type)\b/i.test(line)) {
      cur = { id: mh[1], start: parseInt(mh[2], 10), end: parseInt(mh[3], 10), length: 0, type: '', anticodon: '', acStart: 0, seq: '', str: '' };
      var ml = line.match(/Length:\s*(\d+)\s*bp/i);
      if (ml) cur.length = parseInt(ml[1], 10);
      out.push(cur);
      continue;
    }
    if (!cur) continue;
    var mt = line.match(/Type:\s*([A-Za-z]+)/);
    if (mt) cur.type = mt[1];
    var ma = line.match(/Anticodon:\s*([A-Za-z]+)\s*at\s*(\d+)\s*-\s*(\d+)/);
    if (ma) { cur.anticodon = ma[1]; cur.acStart = parseInt(ma[2], 10); }
    if (/^\s*Note:/i.test(line)) continue;
    var ms = line.match(/^\s*Seq:\s*([A-Za-z]+)/);
    if (ms) { cur.seq = ms[1]; continue; }
    var mst = line.match(/^\s*Str:\s*(\S+)/);
    if (mst) { cur.str = mst[1]; continue; }
  }
  if (!out.length) {
    var pend = '';
    for (var j = 0; j < lines.length; j++) {
      var l2 = lines[j];
      var s1 = l2.match(/^\s*Seq:\s*([A-Za-z]+)/);
      if (s1) { pend = s1[1]; continue; }
      var s2 = l2.match(/^\s*Str:\s*(\S+)/);
      if (s2 && pend) {
        out.push({ id: 'tRNA_' + (out.length + 1), start: 0, end: 0, length: 0, type: '', anticodon: '', acStart: 0, seq: pend, str: s2[1] });
        pend = '';
      }
    }
  }
  return out;
}

function sourceText() {
  var mode = document.querySelector('input[name="inputMode"]:checked').value;
  return mode === 'file' ? fileText : el('dataInput').value;
}

function importFile() {
  var mode = document.querySelector('input[name="inputMode"]:checked').value;
  var text = String(sourceText() || '');
  el('parseTip').innerHTML = '';
  if (!text.trim()) {
    el('msgTip').innerHTML = '<span class="error">⚠️ ' + (mode === 'file' ? __i18nT('s1') : __i18nT('s2')) + '</span>';
    return;
  }
  var tmp = parseSS(text);
  if (!tmp.length) {
    el('msgTip').innerHTML = __i18nT('s3');
    return;
  }
  el('msgTip').innerHTML = __i18nT('s4') + tmp.length + __i18nT('s5');
}

function buildRows() {
  var nameMode = el('optName').value;
  var caseMode = el('optCase').value;
  var baseMode = el('optBase').value;
  var parenMode = el('optParen').value;
  var withAc = el('optAnticodon').checked;
  var items = [];
  records.forEach(function (r, idx) {
    var seq = String(r.seq || '').replace(/[^A-Za-z]/g, '');
    if (!seq) { return; }
    if (caseMode === 'upper') seq = seq.toUpperCase();
    if (caseMode === 'lower') seq = seq.toLowerCase();
    if (baseMode === 'rna') seq = seq.replace(/t/g, 'u').replace(/T/g, 'U');
    var db = String(r.str || '').trim();
    if (parenMode === 'paren') db = db.replace(/>/g, '(').replace(/</g, ')');
    var type = String(r.type || '').trim();
    var key = type.charAt(0).toUpperCase() + type.slice(1).toLowerCase();
    var one = AA1[key] || '';
    var fallback = r.id || ('tRNA_' + (idx + 1));
    var baseName;
    if (nameMode === 'id') baseName = String(r.id || '').split('.')[0] || fallback;
    else if (nameMode === 'full') baseName = type ? ('tRNA-' + type) : fallback;
    else baseName = one ? ('tRNA-' + one) : fallback;
    var ac = String(r.anticodon || '');
    if (baseMode === 'rna') ac = ac.replace(/t/g, 'u').replace(/T/g, 'U');
    items.push({ base: baseName, seq: seq, db: db, ac: ac, acStart: r.acStart || 0 });
  });
  var groups = {};
  items.forEach(function (it) {
    var m = String(it.base).match(/^(.*?)(\d+)$/);
    it.stem = m ? m[1] : it.base;
    it.num = m ? parseInt(m[2], 10) : 0;
    if (!groups[it.stem]) groups[it.stem] = [];
    groups[it.stem].push(it);
  });
  Object.keys(groups).forEach(function (stem) {
    var arr = groups[stem];
    var taken = [];
    arr.forEach(function (x) { if (x.num) taken.push(x.num); });
    if (arr.length === 1 && !taken.length) { arr[0].name = stem; return; }
    var next = 1;
    arr.forEach(function (x) {
      if (x.num) { x.name = stem + x.num; return; }
      while (taken.indexOf(next) >= 0) next++;
      x.name = stem + next;
      taken.push(next);
      next++;
    });
  });
  var rows = [];
  var bad = [];
  var seenName = {};
  items.forEach(function (it) {
    var name = it.name || it.base;
    if (seenName[name]) { seenName[name] += 1; name = name + '-' + seenName[name]; } else { seenName[name] = 1; }
    if (withAc && it.ac) name = name + '(' + it.ac + ')';
    if (it.db.length !== it.seq.length) bad.push(name);
    rows.push([name, it.seq, it.db, String(it.acStart)]);
  });
  return { rows: rows, bad: bad };
}

function renderTable() {
  var tbl = el('resTable');
  var html = '<thead><tr>';
  HEAD.forEach(function (h) { html += '<th>' + h + '</th>'; });
  html += '</tr></thead><tbody>';
  tableRows.forEach(function (r) {
    var cls = tableBad.indexOf(r[0]) >= 0 ? ' class="ss-bad"' : '';
    html += '<tr' + cls + '><td>' + esc(r[0]) + '</td><td class="ss-mono">' + esc(r[1]) + '</td><td class="ss-mono">' + esc(r[2]) + '</td><td>' + esc(r[3]) + '</td></tr>';
  });
  html += '</tbody>';
  tbl.innerHTML = html;
}

function renderSummary() {
  var bp = 0;
  tableRows.forEach(function (r) { bp += r[1].length; });
  var s = __i18nT('s6') + records.length + __i18nT('s7') + tableRows.length + __i18nT('s8') + bp + __i18nT('s9');
  if (tableBad.length) s += __i18nT('s10') + tableBad.length + __i18nT('s11');
  el('resSummary').innerHTML = s;
}

function setButtons(on) {
  el('copyBtn').disabled = !on;
  el('dlBtn').disabled = !on;
}

function parseInput() {
  var mode = document.querySelector('input[name="inputMode"]:checked').value;
  var text = String(sourceText() || '');
  if (!text.trim()) {
    el('parseTip').innerHTML = '<span class="error">⚠️ ' + (mode === 'file' ? __i18nT('s12') : __i18nT('s13')) + '</span>';
    setButtons(false);
    return;
  }
  records = parseSS(text);
  if (!records.length) {
    el('parseTip').innerHTML = __i18nT('s14');
    el('resWrap').style.display = 'none';
    el('emptyTip').style.display = 'block';
    setButtons(false);
    return;
  }
  var res = buildRows();
  tableRows = res.rows;
  tableBad = res.bad;
  renderTable();
  renderSummary();
  el('resWrap').style.display = 'block';
  el('emptyTip').style.display = 'none';
  setButtons(tableRows.length > 0);
  el('parseTip').innerHTML = __i18nT('s15') + records.length + __i18nT('s16') + tableRows.length + __i18nT('s17');
  el('outTip').innerHTML = '';
}

function toTsv() {
  var out = [HEAD.join('\t')];
  tableRows.forEach(function (r) { out.push(r.join('\t')); });
  return out.join('\n');
}

function copyText(txt, tip, ok) {
  var done = function () { tip.innerHTML = ok; };
  var fallback = function () {
    var ta = document.createElement('textarea');
    ta.value = txt;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { tip.innerHTML = __i18nT('s18'); }
    document.body.removeChild(ta);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(txt).then(done, fallback);
  } else {
    fallback();
  }
}

function copyTable() {
  if (!tableRows.length) return;
  copyText(toTsv(), el('outTip'), __i18nT('s19') + tableRows.length + __i18nT('s20'));
  if (window.showToast) window.showToast(__i18nT('s21'));
}

function downloadTsv() {
  if (!tableRows.length) return;
  var blob = new Blob([toTsv()], { type: 'text/tab-separated-values;charset=utf-8' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'trna_table.tsv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  el('outTip').innerHTML = __i18nT('s22');
  if (window.showToast) window.showToast(__i18nT('s23'));
}

var SAMPLE = [
  'trnV.trna1 (1-71)	Length: 71 bp',
  'Type: Val	Anticodon: TAC at 33-35 (33-35)	Score: 81.3',
  '         *    |    *    |    *    |    *    |    *    |    *    |    *    |',
  'Seq: CAAGGCGTAGCTATAAACCAAAGCACTCAGCTTACACCTGAAAGATGCCTTCAAAgaTAAGGTCGCCTTGA',
  'Str: >>>>>>>..>>>.........<<<..>>>>.......<<<<.....>>>>.........<<<<<<<<<<<.',
  '',
  'trnL.trna1 (1-74)	Length: 74 bp',
  'Type: Leu	Anticodon: TAA at 36-38 (36-38)	Score: 111.8',
  '         *    |    *    |    *    |    *    |    *    |    *    |    *    |   ',
  'Seq: GCTAGCGTGGCAGAGCTcGGTaAATGCAAAAGGCTTAAGCCCTTTCCCCAGAGGTTCAAATCCTCTCCCTAGCT',
  'Str: >>>>>.>..>>>............<<<.>>>>>.......<<<<<....>>>>>.......<<<<<<.<<<<<.',
  '',
  'trnI.trna1 (1-71)	Length: 71 bp',
  'Type: Ile	Anticodon: GAT at 31-33 (31-33)	Score: 83.9',
  '         *    |    *    |    *    |    *    |    *    |    *    |    *    |',
  'Seq: GGAAGCGTGCCTGAATAAAAGGACCACTATGATAAAGTGGACATAGAGGTAAAacAATCCTCTCGCCTCCT',
  'Str: >>>.>>>..>>>.......<<<.>>>>>.......<<<<<....>>>>>.........<<<<<<<<.<<<.',
  '',
  'trnQ.trna1 (1-71)	Length: 71 bp',
  'Type: Gln	Anticodon: TTG at 33-35 (33-35)	Score: 101.4',
  '         *    |    *    |    *    |    *    |    *    |    *    |    *    |',
  'Seq: TAGAAAATAATATAGAGGGAGTATGAAGAGTTTTGATCTCTTTTGTGTAGGTTCGATTCCTACTTTTCTAG',
  'Str: >>>>>>>..>>>>.......<<<<.>>>>>.......<<<<<....>>>>>.......<<<<<<<<<<<<.',
  '',
  'trnM.trna1 (1-69)	Length: 69 bp',
  'Type: Met	Anticodon: CAT at 31-33 (31-33)	Score: 106.8',
  '         *    |    *    |    *    |    *    |    *    |    *    |    *   ',
  'Seq: AGTAGGGTCAGCTAATCAAGCTATTGGGCCCATACCCCGAAAATGATGGTTTAACCCCTTCCCCTACTA',
  'Str: >>>>>>>..>>>>.....<<<<.>>>>>.......<<<<<....>>.>>.......<<.<<<<<<<<<.',
  '',
  'trnW.trna1 (1-76)	Length: 76 bp',
  'Type: Trp	Anticodon: TCA at 38-40 (38-40)	Score: 101.0',
  '         *    |    *    |    *    |    *    |    *    |    *    |    *    |    *',
  'Seq: AGAAACTTAGGATTAACCgcctcaAAACCAAAGGCCTTCAAAGCCTTAAATAAGAGTTAAACTCTCTTAGTTTCTG',
  'Str: >>>>>>>..>>.>............<.<<.>>>>>.......<<<<<....>>>>>.......<<<<<<<<<<<<.',
  '',
  'trnA.trna1 (1-69)	Length: 69 bp',
  'Type: Ala	Anticodon: TGC at 31-33 (31-33)	Score: 81.7',
  '         *    |    *    |    *    |    *    |    *    |    *    |    *   ',
  'Seq: AAGGTTGTAGCTTAGTTAAAGCGTTTGGTTTGCACTCAGAAGATACAGGGTAATGTCCTGTCAGCCTTA',
  'Str: >>>>>>>..>>>>.....<<<<.>>>>>.......<<<<<....>>>>>.......<<<<<<<<<<<<.',
  '',
  'trnN.trna1 (1-73)	Length: 73 bp',
  'Type: Asn	Anticodon: GTT at 34-36 (34-36)	Score: 83.0',
  '         *    |    *    |    *    |    *    |    *    |    *    |    *    |  ',
  'Seq: TAGGCAGGAGCTAATAGGTgCTGGCGTCTAGCTGTTAACTAGAATAaTGTGGGATCGAAGCCCATCTGCCTAG',
  'Str: >>>>>>>..>>>>........<<<<.>>>>>.......<<<<<.....>>>>>.......<<<<<<<<<<<<.',
  '',
  'trnC.trna1 (1-66)	Length: 66 bp',
  'Type: Cys	Anticodon: GCA at 29-31 (29-31)	Score: 72.6',
  '         *    |    *    |    *    |    *    |    *    |    *    |    *',
  'Seq: GACCCTGTAGTGAAGTTCATGATGAGTTGCAAGCTCATTGATGTACACTAAGGTGTGCCGGGGTCT',
  'Str: >>>>>>>..>>>>...<<<<.>>>>>.......<<<<<....>>>>>......<<<<<<<<<<<<.',
  '',
  'trnY.trna1 (1-70)	Length: 70 bp',
  'Type: Tyr	Anticodon: GTA at 33-35 (33-35)	Score: 91.0',
  '         *    |    *    |    *    |    *    |    *    |    *    |    *    ',
  'Seq: GGTAAGATGGCCGAGTGTAAAGGCGTTAGGCTGTAGTCCTTTTTACAGGGGTTAAATTCCTCTTCTTATC',
  'Str: >>>>>>>..>>>.........<<<...>>>.......<<<......>>>>>.......<<<<<<<<<<<<',
  '',
  'trnS.trna1 (1-75)	Length: 75 bp',
  'Type: Ser	Anticodon: TGA at 37-39 (37-39)	Score: 95.2',
  '         *    |    *    |    *    |    *    |    *    |    *    |    *    |    ',
  'Seq: AAGAAAGAAGCATTAAGtGGTttGATGCGGTTGGCTTGAAACCAGCATGTGAGGGTTCGATTCCTTCCTTTCTTG',
  'Str: >>>>>>>..>>>>...........<<<<.>>>>>.......<<<<<....>>>>>.......<<<<<<<<<<<<.',
  '',
  'trnD.trna1 (1-69)	Length: 69 bp',
  'Type: Asp	Anticodon: GTC at 31-33 (31-33)	Score: 93.3',
  '         *    |    *    |    *    |    *    |    *    |    *    |    *   ',
  'Seq: GAGACGTTAGTAAACCAATTACATAGACTTGTCAAGACTAAATCACAGGTGCAAACCCTGTACATCTCA',
  'Str: >>>>.>>..>>>>.....<<<<.>>>.>.......<.<<<....>>>>>.......<<<<<<<.<<<<.',
  '',
  'trnK.trna1 (1-67)	Length: 67 bp',
  'Type: Lys	Anticodon: TTT at 31-33 (31-33)	Score: 83.6',
  '         *    |    *    |    *    |    *    |    *    |    *    |    * ',
  'Seq: CATTAAGAAGCTATGAaCCAGCACTAGCCTTTTAAGCTAGAGAaAGGGGATATTTCCCCCTTAATGA',
  'Str: >>>>>>>..>>>.......<<<.>>>>>.......<<<<<.....>>>>>....<<<<<<<<<<<<.',
  '',
  'trnG.trna1 (1-69)	Length: 69 bp',
  'Type: Gly	Anticodon: TCC at 31-33 (31-33)	Score: 78.8',
  '         *    |    *    |    *    |    *    |    *    |    *    |    *   ',
  'Seq: GCTCTTCTAGTATACTAATTACGACTGACTTCCAATCTTTAGAATCTGGTACTAACCCAGAGAAGAGCA',
  'Str: >>>>>>>..>>>.......<<<.>..>>.......<<..<....>>>>>.......<<<<<<<<<<<<.',
  '',
  'trnR.trna1 (1-69)	Length: 69 bp',
  'Type: Arg	Anticodon: TCG at 31-33 (31-33)	Score: 88.4',
  '         *    |    *    |    *    |    *    |    *    |    *    |    *   ',
  'Seq: AGAAAGTTAGTCTAACCAAGACAGCTGGTTTCGGCCCAGCAGATTATAGTCAACCCCTATAACTTTCTC',
  'Str: >>>>>>>..>>>>.....<<<<.>>>>>.......<<<<<....>>>>>.......<<<<<<<<<<<<.',
  '',
  'trnH.trna1 (1-69)	Length: 69 bp',
  'Type: His	Anticodon: GTG at 31-33 (31-33)	Score: 94.3',
  '         *    |    *    |    *    |    *    |    *    |    *    |    *   ',
  'Seq: GCTAGTATAGTTTAACCCAAACATTAGATTGTGATTCTAAAAATAGGAGTTCAAATCTCCTTACTCGCC',
  'Str: >>.>>>>..>>>>.....<<<<.>>>>>.......<<<<<....>>>>>.......<<<<<<<<<.<<.',
  '',
  'trnS2.trna1 (1-69)	Length: 69 bp',
  'Type: Ser	Anticodon: GCT at 30-32 (30-32)	Score: 58.8',
  'Note: No D-arm',
  '         *    |    *    |    *    |    *    |    *    |    *    |    *   ',
  'Seq: GAGGGGGgtagcccaaatcagcAAGAACTGCTAATTCCTGCATCCGAGCtTTAAACCTCGGCCCCCTCA',
  'Str: >>>>>>>...............>.>>>.......<<<.<....>>>>>........<<<<<<<<<<<<.',
  '',
  'trnL2.trna1 (1-71)	Length: 71 bp',
  'Type: Leu	Anticodon: TAG at 33-35 (33-35)	Score: 104.2',
  '         *    |    *    |    *    |    *    |    *    |    *    |    *    |',
  'Seq: ACTTTTAAAGGATAAAAGCAATCCACTGGTCTTAGGAGCCATTCATCTTGGTGCAACTCCAAGTAAAAGTA',
  'Str: >>>>>>>..>>>>.......<<<<..>>>>.......<<<<.....>>>>>.......<<<<<<<<<<<<.',
  '',
  'trnT.trna1 (1-70)	Length: 70 bp',
  'Type: Thr	Anticodon: TGT at 32-34 (32-34)	Score: 87.5',
  '         *    |    *    |    *    |    *    |    *    |    *    |    *    ',
  'Seq: ACTCTAATAGTTTAATAAAAAACATTGGTCTTGTAAACCAAAAAcTGAAGACTCCACCCTTCTTAGAGTA',
  'Str: >>>>>>>..>>>>......<<<<.>>>>>.......<<<<<.....>>>>........<<<<<<<<<<<.',
  '',
  'trnP.trna1 (1-70)	Length: 70 bp',
  'Type: Pro	Anticodon: TGG at 32-34 (32-34)	Score: 83.1',
  '         *    |    *    |    *    |    *    |    *    |    *    |    *    ',
  'Seq: CAGAAAGTAGTTTATTTTAAAACACCAGCTTTGGGAGCTGGAGAGGGGGGTTAAAGACCTCTTTTTCTGA',
  'Str: >>>>>>>..>>>>......<<<<.>>>>>.......<<<<<....>>>>>.......<<<<<<<<<<<<.',
  '',
  'trnE.trna1 (1-69)	Length: 69 bp',
  'Type: Glu	Anticodon: TTC at 30-32 (30-32)	Score: 74.0',
  '         *    |    *    |    *    |    *    |    *    |    *    |    *   ',
  'Seq: GTTCCCGTAGTTGAGAACAACGATGGCTTTTCAAGCCGTAGTCCTTGGAgTTTAGGCCAAGCGGGAATA',
  'Str: >>>>>>>..>>>>....<<<<.>>>>>.......<<<<<....>>>>>........<<<<<<<<<<<<.',
  '',
  'trnF.trna1 (1-68)	Length: 68 bp',
  'Type: Phe	Anticodon: GAA at 32-34 (32-34)	Score: 73.8',
  '         *    |    *    |    *    |    *    |    *    |    *    |    *  ',
  'Seq: GCCCACATAGCTTAACCCAAAGCATGACACTGAAGATGTTAAGATGGTACCCATACTACCTGTGGACA',
  'Str: >.>>>>>..>>>>......<<<<.>>>>>.......<<<<<....>>>>.......<<<<<<<<<.<.'
].join('\n');

function loadSample() {
  var radio = document.querySelector('input[name="inputMode"][value="text"]');
  radio.checked = true;
  switchInput();
  el('dataInput').value = SAMPLE;
  el('msgTip').innerHTML = __i18nT('s24');
}

(function () {
  el('fileInput').addEventListener('change', function () {
    var f = this.files && this.files[0];
    if (!f) { fileText = ''; return; }
    var r = new FileReader();
    r.onload = function (ev) {
      fileText = String(ev.target.result || '');
      el('msgTip').innerHTML = __i18nT('s25') + esc(f.name) + __i18nT('s26');
    };
    r.readAsText(f, 'UTF-8');
  });
  ['optName', 'optCase', 'optBase', 'optParen', 'optAnticodon'].forEach(function (id) {
    el(id).addEventListener('change', function () {
      if (records.length) parseInput();
    });
  });
})();
