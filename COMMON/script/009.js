/* 009 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["009"] = { zh: {"s1":"<span class=\"success\">✅ 已读取：","s2":"✅ 文件 ","s3":" 加载成功","s4":"❌ 请先上传或粘贴序列","s5":"❌ 未解析到有效序列","s6":"✅ 加载 ","s7":" 条序列，统计完成","s8":"✅ 统计完成，共 ","s9":" 条序列","s10":"序列名称","s11":"长度(bp)","s12":"其他","s13":"共 ","s14":" 条序列","s15":"序列名称","s16":"长度(bp)","s17":"其他","s18":"❌ 无数据","s19":"✅ 已复制","s20":"✅ 已复制","s21":"✅ 已复制","s22":"✅ 已复制","s23":"❌ 复制失败","s24":"❌ 无数据","s25":"✅ CSV已导出","s26":"✅ CSV已导出"}, en: {"s1":"<span class=\"success\">✅ Loaded: ","s2":"✅ File ","s3":" loaded successfully","s4":"❌ Please upload or paste sequences first.","s5":"❌ No valid sequences parsed.","s6":"✅ Loaded ","s7":" sequences, calculation complete.","s8":"✅ Calculation complete: ","s9":" sequences","s10":"Sequence Name","s11":"Length (bp)","s12":"Other","s13":"Total: ","s14":" sequences","s15":"Sequence Name","s16":"Length (bp)","s17":"Other","s18":"❌ No data","s19":"✅ Copied","s20":"✅ Copied","s21":"✅ Copied","s22":"✅ Copied","s23":"❌ Copy failed","s24":"❌ No data","s25":"✅ CSV exported","s26":"✅ CSV exported"} };
/* 009.Base_composition.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "009");
(function() {
            'use strict';

            const fastaFile = document.getElementById('fastaFile');
            const fastaText = document.getElementById('fastaText');
            const msgTip = document.getElementById('msgTip');
            const loadBtn = document.getElementById('loadBtn');
            const exportMode = document.getElementById('exportMode');
            const toolbarTip = document.getElementById('toolbarTip');
            const copyBtn = document.getElementById('copyBtn');
            const exportBtn = document.getElementById('exportBtn');
            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultHead = document.getElementById('resultHead');
            const resultBody = document.getElementById('resultBody');
            const rowCount = document.getElementById('rowCount');

            let sequences = [];
            let results = [];

            function showMsg(el, msg, type) {
                el.innerHTML = `<span class="${type}">${msg}</span>`;
                if (el === msgTip) setTimeout(() => el.innerHTML = '', 4000);
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            window.switchInput = function() {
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
                clearResults();
                msgTip.innerHTML = '';
                toolbarTip.innerHTML = '';
            };

            fastaFile.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    fastaText.value = ev.target.result;
                    msgTip.innerHTML = `${__i18nT('s1')}${file.name}</span>`;
                    toast(`${__i18nT('s2')}${file.name}${__i18nT('s3')}`);
                    clearResults();
                };
                reader.readAsText(file);
            });

            function parseFasta(text) {
                const lines = text.split(/\r?\n/);
                const seqs = [];
                let name = '';
                let seq = '';
                for (const line of lines) {
                    const trimmed = line.trim();
                    if (!trimmed) continue;
                    if (trimmed.startsWith('>')) {
                        if (name && seq) {
                            seqs.push({ name: name, seq: seq });
                        }
                        name = trimmed.slice(1).trim();
                        seq = '';
                    } else {
                        seq += trimmed;
                    }
                }
                if (name && seq) {
                    seqs.push({ name: name, seq: seq });
                }
                return seqs;
            }

            function calcStats(seq) {
                const upper = seq.toUpperCase();
                let A = 0,
                    T = 0,
                    G = 0,
                    C = 0,
                    other = 0;
                for (const ch of upper) {
                    if (ch === 'A') A++;
                    else if (ch === 'T') T++;
                    else if (ch === 'G') G++;
                    else if (ch === 'C') C++;
                    else other++;
                }
                const length = A + T + G + C + other;
                const totalACGT = A + T + G + C;
                const gcPct = totalACGT > 0 ? ((G + C) / totalACGT) * 100 : 0;
                const atPct = totalACGT > 0 ? ((A + T) / totalACGT) * 100 : 0;
                const atSkew = (A + T) > 0 ? (A - T) / (A + T) : 0;
                const gcSkew = (G + C) > 0 ? (G - C) / (G + C) : 0;
                return { A, T, G, C, other, length, totalACGT, gcPct, atPct, atSkew, gcSkew };
            }

            function doStat() {
                const text = fastaText.value.trim();
                if (!text) {
                    showMsg(msgTip, __i18nT('s4'), 'error');
                    return;
                }
                sequences = parseFasta(text);
                if (sequences.length === 0) {
                    showMsg(msgTip, __i18nT('s5'), 'error');
                    return;
                }
                results = sequences.map(function(item) {
                    const stat = calcStats(item.seq);
                    return { name: item.name || 'Unnamed', A: stat.A, T: stat.T, G: stat.G, C: stat.C, other: stat.other, length: stat.length, gcPct: stat.gcPct, atPct: stat.atPct, atSkew: stat.atSkew, gcSkew: stat.gcSkew };
                });
                renderResults(exportMode.value);
                copyBtn.disabled = false;
                exportBtn.disabled = false;
                showMsg(msgTip, __i18nT('s6') + sequences.length + __i18nT('s7'), 'success');
                toast(__i18nT('s8') + sequences.length + __i18nT('s9'));
            }

            function renderResults(mode) {
                if (results.length === 0) {
                    resultArea.style.display = 'none';
                    emptyResult.style.display = 'block';
                    return;
                }
                emptyResult.style.display = 'none';
                resultArea.style.display = 'block';

                var isFreq = (mode === 'freq');
                var headers = [__i18nT('s10'), __i18nT('s11'), 'A', 'T', 'G', 'C', __i18nT('s12'), 'GC%', 'AT%', 'AT skew', 'GC skew'];
                var thead = '<tr>';
                headers.forEach(function(h) {
                    thead += '<th>' + h + '</th>';
                });
                thead += '</tr>';
                resultHead.innerHTML = thead;

                var tbody = '';
                results.forEach(function(r) {
                    var len = r.length;
                    var aVal = isFreq ? (r.A / len * 100) : r.A;
                    var tVal = isFreq ? (r.T / len * 100) : r.T;
                    var gVal = isFreq ? (r.G / len * 100) : r.G;
                    var cVal = isFreq ? (r.C / len * 100) : r.C;
                    var oVal = isFreq ? (r.other / len * 100) : r.other;
                    var fmt = function(v) { return isFreq ? v.toFixed(2) : v; };
                    tbody += '<tr>';
                    tbody += '<td class="text-ellipsis seq-name-col" title="' + escapeHtml(r.name) + '">' + escapeHtml(r.name) + '</td>';
                    tbody += '<td class="mono-num">' + r.length + '</td>';
                    tbody += '<td class="mono-num">' + fmt(aVal) + '</td>';
                    tbody += '<td class="mono-num">' + fmt(tVal) + '</td>';
                    tbody += '<td class="mono-num">' + fmt(gVal) + '</td>';
                    tbody += '<td class="mono-num">' + fmt(cVal) + '</td>';
                    tbody += '<td class="mono-num">' + fmt(oVal) + '</td>';
                    tbody += '<td class="mono-num">' + r.gcPct.toFixed(2) + '</td>';
                    tbody += '<td class="mono-num">' + r.atPct.toFixed(2) + '</td>';
                    var atCls = r.atSkew > 0.05 ? 'skew-positive' : (r.atSkew < -0.05 ? 'skew-negative' : 'skew-neutral');
                    var gcCls = r.gcSkew > 0.05 ? 'skew-positive' : (r.gcSkew < -0.05 ? 'skew-negative' : 'skew-neutral');
                    tbody += '<td class="mono-num ' + atCls + '">' + r.atSkew.toFixed(4) + '</td>';
                    tbody += '<td class="mono-num ' + gcCls + '">' + r.gcSkew.toFixed(4) + '</td>';
                    tbody += '</tr>';
                });
                resultBody.innerHTML = tbody;
                rowCount.textContent = __i18nT('s13') + results.length + __i18nT('s14');
            }

            function escapeHtml(s) {
                if (!s) return '';
                return s.replace(/[&<>"]/g, function(m) {
                    if (m === '&') return '&amp;';
                    if (m === '<') return '&lt;';
                    if (m === '>') return '&gt;';
                    if (m === '"') return '&quot;';
                    return m;
                });
            }

            function clearResults() {
                results = [];
                sequences = [];
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                copyBtn.disabled = true;
                exportBtn.disabled = true;
                resultHead.innerHTML = '';
                resultBody.innerHTML = '';
                rowCount.textContent = '';
                toolbarTip.innerHTML = '';
            }

            function getDataRows(mode) {
                var rows = [];
                var isFreq = (mode === 'freq');
                var headers = [__i18nT('s15'), __i18nT('s16'), 'A', 'T', 'G', 'C', __i18nT('s17'), 'GC%', 'AT%', 'AT skew', 'GC skew'];
                rows.push(headers);

                results.forEach(function(r) {
                    var len = r.length;
                    var aVal = isFreq ? (r.A / len * 100) : r.A;
                    var tVal = isFreq ? (r.T / len * 100) : r.T;
                    var gVal = isFreq ? (r.G / len * 100) : r.G;
                    var cVal = isFreq ? (r.C / len * 100) : r.C;
                    var oVal = isFreq ? (r.other / len * 100) : r.other;
                    var fmt = function(v) { return isFreq ? v.toFixed(2) : String(v); };
                    rows.push([
                        r.name,
                        String(r.length),
                        fmt(aVal),
                        fmt(tVal),
                        fmt(gVal),
                        fmt(cVal),
                        fmt(oVal),
                        r.gcPct.toFixed(2),
                        r.atPct.toFixed(2),
                        r.atSkew.toFixed(4),
                        r.gcSkew.toFixed(4)
                    ]);
                });
                return rows;
            }

            function copyResult() {
                if (results.length === 0) {
                    showMsg(toolbarTip, __i18nT('s18'), 'error');
                    return;
                }
                var rows = getDataRows(exportMode.value);
                var content = rows.map(function(row) { return row.join('\t'); }).join('\n');
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(content).then(function() {
                        showMsg(toolbarTip, __i18nT('s19'), 'success');
                        toast(__i18nT('s20'));
                    }).catch(function() {
                        fallbackCopy(content);
                    });
                } else {
                    fallbackCopy(content);
                }
            }

            function fallbackCopy(text) {
                var ta = document.createElement('textarea');
                ta.value = text;
                document.body.appendChild(ta);
                ta.select();
                try {
                    document.execCommand('copy');
                    showMsg(toolbarTip, __i18nT('s21'), 'success');
                    toast(__i18nT('s22'));
                } catch (e) {
                    showMsg(toolbarTip, __i18nT('s23'), 'error');
                }
                document.body.removeChild(ta);
            }

            function exportCsv() {
                if (results.length === 0) {
                    showMsg(toolbarTip, __i18nT('s24'), 'error');
                    return;
                }
                var rows = getDataRows(exportMode.value);
                var content = bdtToCSV(rows);
                var blob = new Blob(['\uFEFF' + content], { type: 'text/csv;charset=utf-8' });
                var url = URL.createObjectURL(blob);
                var a = document.createElement('a');
                a.href = url;
                a.download = 'base_stat.csv';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(toolbarTip, __i18nT('s25'), 'success');
                toast(__i18nT('s26'));
            }

            const EXAMPLE_FASTA = `>gene1 COX1
ATGGCGTGTCCAACAGAATGCACTGTGGTTCGTCAATCAGGGGGCTATGCCATGAACGCGTTTTAT
AAGTTCCTTCAACCCACGAATCTATTCCTTCTGCGCCGCAGAAAAACGCCGCACGGTCCGCAGGAA
TGTATTTCGCGAGTCGGTTTGGTAATCACCATTTCCGACTCTAGGTGGATGGACAGCCGGAAGTAA
>gene2 COX2
ATGTGTATAAATACATGGGGTACTTGCACGAGGTTCCTTTTGGCCGGCCAAATAAGCGTA
CTCGAAGCGTATCCGCGTATTGTGCAATCAAAGATGGACCTGCCACTAGGAAACTGTTAA`;

        document.getElementById('exampleBtn').addEventListener('click', function(){
            document.querySelector('input[name="inputMode"][value="text"]').checked = true;
            switchInput();
                        fastaText.value = EXAMPLE_FASTA;
            loadBtn.click();
        });

        loadBtn.addEventListener('click', doStat);

            fastaText.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    doStat();
                }
            });

            copyBtn.addEventListener('click', copyResult);
            exportBtn.addEventListener('click', exportCsv);

            exportMode.addEventListener('change', function() {
                if (results.length > 0) {
                    renderResults(exportMode.value);
                }
            });

            window.switchInput();
            clearResults();
        })();
