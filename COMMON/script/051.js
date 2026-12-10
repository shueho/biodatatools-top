/* 051 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["051"] = { zh: {"s1":"❌ 至少需要2条序列","s2":"❌ 序列长度不一致（长度范围 ","s3":" bp），请先进行比对后再导入。","s4":"✅ 成功加载 ","s5":" 条序列，长度 ","s6":"已加载 ","s7":" 条序列","s8":"请选择文件","s9":"请粘贴FASTA内容","s10":"（","s11":"含gap","s12":"不含gap","s13":"，频率）","s14":"（频数）","s15":"<strong>整体汇总","s16":"：</strong> ","s17":"转换(Ts) = <strong>","s18":"</strong>　|　","s19":"颠换(Tv) = <strong>","s20":"</strong>　|　","s21":"总计(d) = <strong>","s22":"</strong>　|　","s23":"请先加载至少2条序列","s24":"转换 (Ts)","s25":"颠换 (Tv)","s26":"转换+颠换 (Ts+Tv)","s27":"R值 (Ts/Tv)","s28":"输出：","s29":"缺失处理：","s30":"完全删除","s31":"成对删除","s32":"数值：","s33":"频率","s34":"频数","s35":"总长：","s36":"含gap","s37":"不含gap","s38":"✅ 计算完成","s39":"计算完成","s40":"无结果可复制","s41":"已复制矩阵","s42":"已复制","s43":"已复制矩阵","s44":"已复制","s45":"复制失败，请手动复制","s46":"无结果可导出","s47":"矩阵已导出","s48":"已导出","s49":"❌ 请选择文件或粘贴FASTA内容","s50":"ATGCGTACGTAGCTAGCTAGCATCGATCGTAGCTAGCTAGC-TAGCGATCGATCGATCGT\n","s51":"ATGCGTACGTGGCTAGCTAGCATCGATCGTGGCTAGCTAGCTTAG-GATCGATCGATCGT\n","s52":"ATGCGTACGTAGCTAGCTAGAATCGATCGTAGCTAGCTAGTTTAG-GATCGATCGATCGT\n","s53":"ATGCGTACGTGGCTAGCTAGAATCGATCGTAGCTAGCTAGCTTAGCGA--GATCGATCGT\n","s54":"共 "}, en: {"s1":"❌ At least 2 sequences are required","s2":"❌ Sequence lengths are not equal (range ","s3":" bp). Please align the sequences before importing.","s4":"✅ Successfully loaded ","s5":" sequences, length ","s6":"Loaded ","s7":" sequences","s8":"Please select a file","s9":"Please paste FASTA content","s10":" (","s11":"including gaps","s12":"excluding gaps","s13":", frequency)","s14":" (count)","s15":"<strong>Overall summary","s16":":</strong> ","s17":"Transitions (Ts) = <strong>","s18":"</strong> &nbsp;|&nbsp; ","s19":"Transversions (Tv) = <strong>","s20":"</strong> &nbsp;|&nbsp; ","s21":"Total (d) = <strong>","s22":"</strong> &nbsp;|&nbsp; ","s23":"Please load at least 2 sequences first","s24":"Transitions (Ts)","s25":"Transversions (Tv)","s26":"Transitions + Transversions (Ts+Tv)","s27":"R value (Ts/Tv)","s28":"Output: ","s29":"Missing data handling: ","s30":"Complete deletion","s31":"Pairwise deletion","s32":"Values: ","s33":"Frequency","s34":"Count","s35":"Total length: ","s36":"including gaps","s37":"excluding gaps","s38":"✅ Calculation complete","s39":"Calculation complete","s40":"No results to copy","s41":"Matrix copied","s42":"Copied","s43":"Matrix copied","s44":"Copied","s45":"Copy failed, please copy manually","s46":"No results to export","s47":"Matrix exported","s48":"Exported","s49":"❌ Please select a file or paste FASTA content","s50":"ATGCGTACGTAGCTAGCTAGCATCGATCGTAGCTAGCTAGCTTAGCGATCGATCGATCGT\n","s51":"ATGCGTACGTGGCTAGCTAGCATCGATCGTGGCTAGCTAGCTTAGCGATCGATCGATCGT\n","s52":"ATGCGTACGTAGCTAGCTAGAATCGATCGTAGCTAGCTAGTTTAGCGATCGATCGATCGT\n","s53":"ATGCGTACGTGGCTAGCTAGAATCGATCGTAGCTAGCTAGCTTAGCG-TCGATCGATCGT\n","s54":"Total sequences: "} };
window.__SITE_I18N_FMT = window.__SITE_I18N_FMT || {};
window.__SITE_I18N_FMT["051"] = {"f1":{"zh":"共 {{0}} 条序列","en":"Total sequences: {{0}}"}};
/* 051.Transition_transversion_matrix.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "051");
(function () {
            'use strict';

            const fastaFile = document.getElementById('fastaFile');
            const fastaText = document.getElementById('fastaText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');

            const outputType = document.getElementById('outputType');
            const gapMode = document.getElementById('gapMode');
            const freqMode = document.getElementById('freqMode');
            const includeGap = document.getElementById('includeGap');
            const calcBtn = document.getElementById('calcBtn');
            const paramTip = document.getElementById('paramTip');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const matrixHead = document.getElementById('matrixHead');
            const matrixBody = document.getElementById('matrixBody');
            const statInfo = document.getElementById('statInfo');
            const overallInfo = document.getElementById('overallInfo');
            const copyResultBtn = document.getElementById('copyResultBtn');
            const exportBtn = document.getElementById('exportBtn');
            const resultTip = document.getElementById('resultTip');

            let sequences = [];
            let currentResult = null;

            function showMsg(el, msg, type) {
                el.innerHTML = '<span class="' + type + '">' + msg + '</span>';
                if (el === msgTip || el === paramTip || el === resultTip) {
                    setTimeout(function () {
                        if (el.innerHTML === '<span class="' + type + '">' + msg + '</span>') el.innerHTML = '';
                    }, 5000);
                }
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function escapeHtml(s) {
                if (s === null || s === undefined) return '';
                return String(s).replace(/[&<>"]/g, function (m) {
                    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m] || m;
                });
            }

            function parseFasta(text) {
                const lines = text.split(/\r?\n/);
                const seqs = [];
                let name = '', seq = '';
                for (let i = 0; i < lines.length; i++) {
                    const t = lines[i].trim();
                    if (!t) continue;
                    if (t.charAt(0) === '>') {
                        if (name && seq) seqs.push({ id: name, seq: seq });
                        name = t.slice(1).trim().split(/\s+/)[0] || 'Unnamed';
                        seq = '';
                    } else {
                        seq += t;
                    }
                }
                if (name && seq) seqs.push({ id: name, seq: seq });
                return seqs;
            }

            function isBase(c) {
                if (!c) return false;
                const u = c.toUpperCase();
                return u === 'A' || u === 'T' || u === 'C' || u === 'G' || u === 'U';
            }

            function normBase(c) {
                const u = c.toUpperCase();
                return u === 'U' ? 'T' : u;
            }

            function isTransition(a, b) {
                return (a === 'A' && b === 'G') || (a === 'G' && b === 'A') ||
                       (a === 'C' && b === 'T') || (a === 'T' && b === 'C');
            }

            function loadData(text) {
                const parsed = parseFasta(text);
                if (parsed.length < 2) {
                    showMsg(msgTip, __i18nT('s1'), 'error');
                    return false;
                }

const lens = {};
parsed.forEach(function (s) { lens[s.seq.length] = true; });
const lenList = Object.keys(lens).map(Number);

if (lenList.length > 1) {
    lenList.sort(function (a, b) { return a - b; });
    showMsg(msgTip, __i18nT('s2') + lenList[0] + '–' + lenList[lenList.length - 1] +
        __i18nT('s3'), 'error');
    return false;
}

const maxLen = lenList[0];
sequences = parsed;
calcBtn.disabled = false;
clearResults();
showMsg(msgTip, __i18nT('s4') + parsed.length + __i18nT('s5') + maxLen + ' bp', 'success');
toast(__i18nT('s6') + parsed.length + __i18nT('s7'));
return true;
            }

            function loadFromFile() {
                const file = fastaFile.files[0];
                if (!file) { showMsg(msgTip, __i18nT('s8'), 'error'); return; }
                const reader = new FileReader();
                reader.onload = function (e) {
                    fastaText.value = e.target.result;
                    loadData(e.target.result);
                };
                reader.readAsText(file);
            }

            function loadFromText() {
                const text = fastaText.value.trim();
                if (!text) { showMsg(msgTip, __i18nT('s9'), 'error'); return; }
                loadData(text);
            }

            function computeStats(seqs, mode) {
                const n = seqs.length;
                const fullLen = seqs[0].seq.length;
                const ts = [], tv = [], validSites = [];
                for (let i = 0; i < n; i++) {
                    ts.push(new Array(n).fill(0));
                    tv.push(new Array(n).fill(0));
                    validSites.push(new Array(n).fill(0));
                }

                if (mode === 'complete') {
                    const globalValid = [];
                    let globalValidCount = 0;
                    for (let k = 0; k < fullLen; k++) {
                        let ok = true;
                        for (let s = 0; s < n; s++) {
                            if (!isBase(seqs[s].seq.charAt(k))) { ok = false; break; }
                        }
                        globalValid.push(ok);
                        if (ok) globalValidCount++;
                    }
                    for (let i = 0; i < n; i++) {
                        const s1 = seqs[i].seq.toUpperCase();
                        for (let j = 0; j < i; j++) {
                            const s2 = seqs[j].seq.toUpperCase();
                            let cts = 0, ctv = 0;
                            for (let k = 0; k < fullLen; k++) {
                                if (!globalValid[k]) continue;
                                const an = normBase(s1.charAt(k));
                                const bn = normBase(s2.charAt(k));
                                if (an === bn) continue;
                                if (isTransition(an, bn)) cts++;
                                else ctv++;
                            }
                            ts[i][j] = cts;
                            tv[i][j] = ctv;
                            validSites[i][j] = globalValidCount;
                        }
                    }
                } else {
                    for (let i = 0; i < n; i++) {
                        const s1 = seqs[i].seq.toUpperCase();
                        for (let j = 0; j < i; j++) {
                            const s2 = seqs[j].seq.toUpperCase();
                            const len = Math.min(s1.length, s2.length);
                            let cts = 0, ctv = 0, cValid = 0;
                            for (let k = 0; k < len; k++) {
                                const a = s1.charAt(k), b = s2.charAt(k);
                                if (!isBase(a) || !isBase(b)) continue;
                                cValid++;
                                const an = normBase(a), bn = normBase(b);
                                if (an === bn) continue;
                                if (isTransition(an, bn)) cts++;
                                else ctv++;
                            }
                            ts[i][j] = cts;
                            tv[i][j] = ctv;
                            validSites[i][j] = cValid;
                        }
                    }
                }
                return { ts: ts, tv: tv, validSites: validSites, fullLen: fullLen };
            }

            function buildMatrix(stats, type, fMode, incGap) {
                const n = stats.ts.length;
                const names = sequences.map(function (s) { return s.id; });
                const matrix = [];

                for (let i = 0; i < n; i++) {
                    matrix.push([]);
                    for (let j = 0; j < n; j++) {
                        if (j >= i) { matrix[i][j] = ''; continue; }

                        let v;
                        if (type === 'r') {
                            const cts = stats.ts[i][j];
                            const ctv = stats.tv[i][j];
                            if (ctv === 0) {
                                v = (cts === 0) ? 'Nan' : '+Inf';
                            } else {
                                v = (cts / ctv).toFixed(4);
                            }
                        } else {
                            let count;
                            if (type === 'ts') count = stats.ts[i][j];
                            else if (type === 'tv') count = stats.tv[i][j];
                            else count = stats.ts[i][j] + stats.tv[i][j];

                            if (fMode === 'freq') {
                                const denom = incGap ? stats.fullLen : stats.validSites[i][j];
                                v = denom === 0 ? 'Nan' : (count / denom).toFixed(6);
                            } else {
                                v = count;
                            }
                        }
                        matrix[i][j] = v;
                    }
                }
                return { names: names, matrix: matrix };
            }

            function renderMatrix(names, matrix) {
                let thead = '<tr><th></th>';
                for (let j = 0; j < names.length; j++) {
                    thead += '<th>' + escapeHtml(names[j]) + '</th>';
                }
                thead += '</tr>';
                matrixHead.innerHTML = thead;

                let tbody = '';
                for (let i = 0; i < names.length; i++) {
                    tbody += '<tr>';
                    tbody += '<td style="font-weight:500;background:#f7f9fc;">' + escapeHtml(names[i]) + '</td>';
                    for (let j = 0; j < names.length; j++) {
                        const v = matrix[i][j];
                        tbody += '<td>' + escapeHtml(v === '' ? '' : v) + '</td>';
                    }
                    tbody += '</tr>';
                }
                matrixBody.innerHTML = tbody;
            }

            function renderOverall(stats, type, fMode, incGap) {
                const n = stats.ts.length;
                let totalTs = 0, totalTv = 0, totalDenom = 0;
                for (let i = 1; i < n; i++) {
                    for (let j = 0; j < i; j++) {
                        totalTs += stats.ts[i][j];
                        totalTv += stats.tv[i][j];
                        totalDenom += incGap ? stats.fullLen : stats.validSites[i][j];
                    }
                }
                const totalD = totalTs + totalTv;

                function fmt(count) {
                    if (fMode === 'freq') {
                        return totalDenom === 0 ? 'Nan' : (count / totalDenom).toFixed(6);
                    }
                    return String(count);
                }

                let rStr;
                if (totalTv === 0) {
                    rStr = (totalTs === 0) ? 'Nan' : '+Inf';
                } else {
                    rStr = (totalTs / totalTv).toFixed(4);
                }

                let unitLabel = '';
                if (type !== 'r') {
                    unitLabel = fMode === 'freq'
                        ? __i18nT('s10') + (incGap ? __i18nT('s11') : __i18nT('s12')) + __i18nT('s13')
                        : __i18nT('s14');
                }

                overallInfo.innerHTML =
                    __i18nT('s15') + unitLabel + __i18nT('s16') +
                    __i18nT('s17') + fmt(totalTs) + __i18nT('s18') +
                    __i18nT('s19') + fmt(totalTv) + __i18nT('s20') +
                    __i18nT('s21') + fmt(totalD) + __i18nT('s22') +
                    'R = <strong>' + rStr + '</strong>';
            }

            function clearResults() {
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                currentResult = null;
                copyResultBtn.disabled = true;
                exportBtn.disabled = true;
                matrixHead.innerHTML = '';
                matrixBody.innerHTML = '';
                statInfo.textContent = '';
                overallInfo.innerHTML = '';
                resultTip.innerHTML = '';
            }

            function updateFreqControls() {
                const isFreq = freqMode.value === 'freq';
                const isRatio = outputType.value === 'r';
                includeGap.disabled = !isFreq || isRatio;
                if (includeGap.disabled) includeGap.checked = false;
            }

            freqMode.addEventListener('change', updateFreqControls);
            outputType.addEventListener('change', updateFreqControls);

            calcBtn.addEventListener('click', function () {
                if (sequences.length < 2) {
                    showMsg(paramTip, __i18nT('s23'), 'error');
                    return;
                }

                const type = outputType.value;
                const mode = gapMode.value;
                const fMode = freqMode.value;
                const incGap = includeGap.checked;
                const stats = computeStats(sequences, mode);
                const built = buildMatrix(stats, type, fMode, incGap);

                currentResult = built;

                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';
                renderMatrix(built.names, built.matrix);
                renderOverall(stats, type, fMode, incGap);
                copyResultBtn.disabled = false;
                exportBtn.disabled = false;

                const labelMap = {
                    ts: __i18nT('s24'),
                    tv: __i18nT('s25'),
                    total: __i18nT('s26'),
                    r: __i18nT('s27')
                };
                const parts = [];
                parts.push(window.SITE_I18N.f('051','f1',[built.names.length]));
                parts.push(__i18nT('s28') + labelMap[type]);
                parts.push(__i18nT('s29') + (mode === 'complete' ? __i18nT('s30') : __i18nT('s31')));
                if (type !== 'r') {
                    parts.push(__i18nT('s32') + (fMode === 'freq' ? __i18nT('s33') : __i18nT('s34')));
                    if (fMode === 'freq') {
                        parts.push(__i18nT('s35') + (incGap ? __i18nT('s36') : __i18nT('s37')));
                    }
                }
                statInfo.textContent = parts.join(' · ');

                showMsg(paramTip, __i18nT('s38'), 'success');
                toast(__i18nT('s39'));
            });

            function getMatrixText() {
                if (!currentResult) return '';
                const names = currentResult.names;
                const matrix = currentResult.matrix;
                const lines = [];
                lines.push(['', ...names].join('\t'));
                for (let i = 0; i < names.length; i++) {
                    const row = [names[i]];
                    for (let j = 0; j < names.length; j++) {
                        row.push(matrix[i][j] === '' ? '' : matrix[i][j]);
                    }
                    lines.push(row.join('\t'));
                }
                return lines.join('\n');
            }

            copyResultBtn.addEventListener('click', function () {
                const text = getMatrixText();
                if (!text) { showMsg(resultTip, __i18nT('s40'), 'error'); return; }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).then(function () {
                        showMsg(resultTip, __i18nT('s41'), 'success');
                        toast(__i18nT('s42'));
                    }).catch(function () { fallbackCopy(text); });
                } else {
                    fallbackCopy(text);
                }
            });

            function fallbackCopy(text) {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.left = '-9999px';
                document.body.appendChild(ta);
                ta.select();
                try {
                    document.execCommand('copy');
                    showMsg(resultTip, __i18nT('s43'), 'success');
                    toast(__i18nT('s44'));
                } catch (e) {
                    showMsg(resultTip, __i18nT('s45'), 'error');
                }
                document.body.removeChild(ta);
            }

            exportBtn.addEventListener('click', function () {
                const text = getMatrixText();
                if (!text) { showMsg(resultTip, __i18nT('s46'), 'error'); return; }
                const csv = bdtTsvToCsv(text);
                const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'TsTv_matrix.csv';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(resultTip, __i18nT('s47'), 'success');
                toast(__i18nT('s48'));
            });

            window.switchInput = function () {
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
                sequences = [];
                calcBtn.disabled = true;
                clearResults();
                msgTip.innerHTML = '';
                paramTip.innerHTML = '';
            };

            fastaFile.addEventListener('change', function (e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function (ev) {
                    fastaText.value = ev.target.result;
                    loadData(ev.target.result);
                };
                reader.readAsText(file);
                this.value = '';
            });

            fastaText.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    loadFromText();
                }
            });

            loadBtn.addEventListener('click', function () {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    if (!fastaFile.files || fastaFile.files.length === 0) {
                        if (fastaText.value.trim()) { loadData(fastaText.value); return; }
                        showMsg(msgTip, __i18nT('s49'), 'error');
                        return;
                    }
                    loadFromFile();
                } else {
                    loadFromText();
                }
            });

            exampleBtn.addEventListener('click', function () {
                const example =
                    '>Seq1\n' +
                    __i18nT('s50') +
                    '>Seq2\n' +
                    __i18nT('s51') +
                    '>Seq3\n' +
                    __i18nT('s52') +
                    '>Seq4\n' +
                    __i18nT('s53') +
                    '>Seq5\n' +
                    'ATGCGTACGTAGCTAGCTAGCATCGATCGTAGCTAGCTAGCTTAGCGATC-ATCGATCGT\n';
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                window.switchInput();
                fastaText.value = example;
                loadData(example);
            });

            window.switchInput();
            calcBtn.disabled = true;
            updateFreqControls();
            clearResults();
        })();
