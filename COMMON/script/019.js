/* 019 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["019"] = { zh: {"s1":"未找到 \"Haplotype list\" 部分","s2":"未找到 \"Haplotype id\" 行","s3":"未找到频率表起始标记（<absHapFreq> 或 \"Haplotype frequencies\"）","s4":"未解析到任何单倍型序列。请确保序列行格式为 \"ID  序列\"（ID不含空格，序列为字母）。","s5":"未找到表头行 \"Haplotype:\"","s6":"未找到样本量行（如 \"(20)  (20)\"）","s7":"未解析到群体名称","s8":"未解析到样本量数字","s9":"未解析到任何频率数据","s10":"序列和频率表没有共同的单倍型ID。<br>序列ID示例: ","s11":"<br>频率ID示例: ","s12":"<br>请检查ID是否一致（如大小写、空格等）。","s13":"以下单倍型在频率表中存在但无序列定义，将被忽略：","s14":"以下单倍型有序列但无频率数据，将被忽略：","s15":"没有匹配的单倍型","s16":"单倍型序列长度不一致","s17":"⚠️ 警告: ","s18":"✅ 解析成功！共 ","s19":" 个单倍型，","s20":" 个群体","s21":"解析成功","s22":"生成NEXUS失败: ","s23":"没有数据可生成NEXUS","s24":"<tr><td colspan=\"3\">... 还有 ","s25":" 个单倍型</td></tr>","s26":"没有内容可复制","s27":"已复制NEXUS内容","s28":"已复制","s29":"已复制NEXUS内容","s30":"已复制","s31":"复制失败，请手动复制","s32":"没有内容可下载","s33":"已下载arlequin_nexus.nex","s34":"已下载","s35":"请选择文件","s36":"请粘贴Arlequin输出内容"}, en: {"s1":"Could not find \"Haplotype list\" section.","s2":"Could not find \"Haplotype id\" line.","s3":"Could not find frequency table start marker (<absHapFreq> or \"Haplotype frequencies\").","s4":"No haplotype sequences could be parsed. Please ensure each sequence line follows the format \"ID   sequence\" (ID without spaces, sequence consisting of letters).","s5":"Could not find header line \"Haplotype:\".","s6":"Could not find sample size line (e.g., \"(20)  (20)\").","s7":"Could not parse population names.","s8":"Could not parse sample size numbers.","s9":"Could not parse any frequency data.","s10":"The sequences and frequency table share no common haplotype IDs.<br>Sequence ID examples: ","s11":"<br>Frequency ID examples: ","s12":"<br>Please check if the IDs are consistent (case, spaces, etc.).","s13":"The following haplotypes exist in the frequency table but lack sequence definitions and will be ignored: ","s14":"The following haplotypes have sequences but lack frequency data and will be ignored: ","s15":"No matching haplotypes found.","s16":"Haplotype sequence lengths are inconsistent.","s17":"⚠️ Warnings: ","s18":"✅ Parsing successful! ","s19":" haplotypes, ","s20":" populations.","s21":"Parsing successful","s22":"Failed to generate NEXUS: ","s23":"No data available to generate NEXUS.","s24":"<tr><td colspan=\"3\">... ","s25":" more haplotypes</td></tr>","s26":"No content to copy.","s27":"NEXUS content copied.","s28":"Copied","s29":"NEXUS content copied.","s30":"Copied","s31":"Copy failed. Please copy manually.","s32":"No content to download.","s33":"Downloaded arlequin_nexus.nex","s34":"Downloaded","s35":"Please select a file.","s36":"Please paste Arlequin output content."} };
/* 019.PopART_nexus_generator.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "019");
(function() {
            'use strict';

            const fileInput = document.getElementById('arlequinFile');
            const textInput = document.getElementById('arlequinText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');

            const previewArea = document.getElementById('previewArea');
            const emptyPreview = document.getElementById('emptyPreview');
            const hapCount = document.getElementById('hapCount');
            const seqLen = document.getElementById('seqLen');
            const popCount = document.getElementById('popCount');
            const previewBody = document.getElementById('previewBody');

            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const nexusBox = document.getElementById('nexusBox');
            const copyResultBtn = document.getElementById('copyResultBtn');
            const downloadResultBtn = document.getElementById('downloadResultBtn');

            let haplotypes = [];
            let populations = [];
            let sampleSizes = [];
            let freqMatrix = [];
            let warnings = [];

            function showMsg(el, msg, type) {
                el.innerHTML = `<span class="${type}">${msg}</span>`;
                if (el === msgTip) {
                    setTimeout(() => { if (el.innerHTML === `<span class="${type}">${msg}</span>`) el.innerHTML = ''; }, 8000);
                }
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function clearAll() {
                haplotypes = [];
                populations = [];
                sampleSizes = [];
                freqMatrix = [];
                warnings = [];
                previewArea.style.display = 'none';
                emptyPreview.style.display = 'block';
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                nexusBox.textContent = '';
                msgTip.innerHTML = '';
            }

            function parseContent(content) {
                clearAll();

                const hapListIdx = content.search(/Haplotype list\s*={2,}/i);
                if (hapListIdx === -1) {
                    showMsg(msgTip, __i18nT('s1'), 'error');
                    return false;
                }
                const idLineIdx = content.indexOf('Haplotype id', hapListIdx);
                if (idLineIdx === -1) {
                    showMsg(msgTip, __i18nT('s2'), 'error');
                    return false;
                }
                const absStart = content.indexOf('<absHapFreq', idLineIdx);
                let freqStart;
                let useXml = false;
                if (absStart !== -1) {
                    freqStart = absStart;
                    useXml = true;
                } else {
                    const altStart = content.search(/Haplotype frequencies in populations|Haplotype frequencies/i);
                    if (altStart !== -1) {
                        freqStart = altStart;
                    } else {
                        showMsg(msgTip, __i18nT('s3'), 'error');
                        return false;
                    }
                }

                let seqRaw = content.substring(idLineIdx + 50, freqStart).trim();
                const seqLines = seqRaw.split(/\r?\n/);
                let hapSeqMap = {};
                for (let line of seqLines) {
                    line = line.trim();
                    if (!line) continue;
                    // 跳过包含 "Haplotype" 或 "definition" 的行（标题行）
                    if (/Haplotype|definition/i.test(line)) continue;
                    // 跳过纯分隔线
                    if (/^[-=_]{3,}$/.test(line)) continue;
                    // 分割
                    const parts = line.split(/\s+/);
                    if (parts.length < 2) continue;
                    const id = parts[0];
                    // 跳过纯分隔符ID
                    if (/^[-=_]+$/.test(id)) continue;
                    // 检查ID是否包含 "Haplotype" 或 "definition"（防止误判）
                    if (/Haplotype|definition/i.test(id)) continue;
                    const seq = parts.slice(1).join('');
                    // 序列必须全是字母且长度≥5
                    if (seq.length >= 5 && /^[A-Za-z]+$/.test(seq)) {
                        hapSeqMap[id] = seq;
                    }
                }

                if (Object.keys(hapSeqMap).length === 0) {
                    const allLines = content.split(/\r?\n/);
                    let collecting = false;
                    for (let line of allLines) {
                        const trimmed = line.trim();
                        if (!trimmed) continue;
                        // 触发收集条件
                        if (trimmed.includes('Haplotype id') && trimmed.includes('Haplotype definition')) {
                            collecting = true;
                            continue;
                        }
                        // 遇到频率表标记停止
                        if (/<absHapFreq|Haplotype frequencies/i.test(trimmed)) break;
                        if (!collecting) continue;
                        // 跳过纯分隔线、标题行
                        if (/^[-=_]{3,}$/.test(trimmed)) continue;
                        if (/Haplotype|definition/i.test(trimmed)) continue;
                        const parts = trimmed.split(/\s+/);
                        if (parts.length >= 2) {
                            const id = parts[0];
                            if (/^[-=_]+$/.test(id)) continue;
                            if (/Haplotype|definition/i.test(id)) continue;
                            const seq = parts.slice(1).join('');
                            if (seq.length >= 5 && /^[A-Za-z]+$/.test(seq)) {
                                hapSeqMap[id] = seq;
                            }
                        }
                    }
                }

                if (Object.keys(hapSeqMap).length === 0) {
                    showMsg(msgTip, __i18nT('s4'), 'error');
                    return false;
                }

                let freqBlock = '';
                if (useXml) {
                    const absEnd = content.indexOf('</absHapFreq>', absStart);
                    if (absEnd !== -1) {
                        freqBlock = content.substring(absStart, absEnd + 13);
                    } else {
                        freqBlock = content.substring(absStart);
                    }
                } else {
                    const nextTag = content.indexOf('<', freqStart + 1);
                    if (nextTag !== -1) {
                        freqBlock = content.substring(freqStart, nextTag);
                    } else {
                        freqBlock = content.substring(freqStart);
                    }
                }
                freqBlock = freqBlock.replace(/<[^>]+>/g, '');
                const freqLines = freqBlock.split(/\r?\n/);

                let headerLine = null;
                let sampleLine = null;
                let dataLines = [];
                let inHeader = false;
                for (let line of freqLines) {
                    const trimmed = line.trim();
                    if (!trimmed) continue;
                    if (/^Haplotype:/i.test(trimmed) || /^Haplotype\s/.test(trimmed)) {
                        headerLine = trimmed;
                        inHeader = true;
                        continue;
                    }
                    if (inHeader && /^\(\d+\)/.test(trimmed)) {
                        sampleLine = trimmed;
                        continue;
                    }
                    if (inHeader && !/^[-=]+$/.test(trimmed) && !/^\(\d+\)/.test(trimmed)) {
                        const parts = trimmed.split(/\s+/);
                        if (parts.length >= 2) {
                            const id = parts[0];
                            const numbers = parts.slice(1).map(v => parseInt(v));
                            if (numbers.some(n => !isNaN(n))) {
                                dataLines.push(trimmed);
                            }
                        }
                    }
                }

                if (!headerLine) {
                    showMsg(msgTip, __i18nT('s5'), 'error');
                    return false;
                }
                if (!sampleLine) {
                    showMsg(msgTip, __i18nT('s6'), 'error');
                    return false;
                }

                const headerParts = headerLine.split(/\s+/);
                let popNames = [];
                let start = false;
                for (let p of headerParts) {
                    if (/^Haplotype:/i.test(p) || /^Haplotype$/i.test(p)) { start = true; continue; }
                    if (start && p !== '') popNames.push(p);
                }
                if (popNames.length === 0) {
                    showMsg(msgTip, __i18nT('s7'), 'error');
                    return false;
                }

                const sampleParts = sampleLine.trim().split(/\s+/);
                let sizes = [];
                for (let s of sampleParts) {
                    const match = s.match(/\((\d+)\)/);
                    if (match) sizes.push(parseInt(match[1]));
                }
                if (sizes.length === 0) {
                    showMsg(msgTip, __i18nT('s8'), 'error');
                    return false;
                }
                while (sizes.length < popNames.length) sizes.push(0);
                if (sizes.length > popNames.length) sizes.length = popNames.length;
                populations = popNames;
                sampleSizes = sizes;

                let freqRows = [];
                for (let line of dataLines) {
                    const parts = line.split(/\s+/);
                    const id = parts[0];
                    if (/^[-=_]+$/.test(id)) continue;
                    const freqs = parts.slice(1).map(v => parseInt(v) || 0);
                    while (freqs.length < populations.length) freqs.push(0);
                    if (freqs.length > populations.length) freqs.length = populations.length;
                    freqRows.push({ id, freqs });
                }

                if (freqRows.length === 0) {
                    showMsg(msgTip, __i18nT('s9'), 'error');
                    return false;
                }

                const seqIds = Object.keys(hapSeqMap);
                const freqIds = freqRows.map(r => r.id);
                const common = seqIds.filter(id => freqIds.includes(id));

                if (common.length === 0) {
                    const seqSample = seqIds.slice(0, 5).join(', ');
                    const freqSample = freqIds.slice(0, 5).join(', ');
                    showMsg(msgTip,
                        `${__i18nT('s10')}${seqSample}${__i18nT('s11')}${freqSample}${__i18nT('s12')}`,
                        'error'
                    );
                    return false;
                }

                const missingSeq = freqRows.filter(r => !hapSeqMap[r.id]).map(r => r.id);
                const missingFreq = seqIds.filter(id => !freqIds.includes(id));
                if (missingSeq.length > 0) {
                    warnings.push(`${__i18nT('s13')}${missingSeq.join(', ')}`);
                }
                if (missingFreq.length > 0) {
                    warnings.push(`${__i18nT('s14')}${missingFreq.join(', ')}`);
                }

                haplotypes = [];
                freqMatrix = [];
                for (let id of common) {
                    const seq = hapSeqMap[id];
                    const row = freqRows.find(r => r.id === id);
                    if (seq && row) {
                        haplotypes.push({ id, seq });
                        freqMatrix.push(row.freqs);
                    }
                }

                if (haplotypes.length === 0) {
                    showMsg(msgTip, __i18nT('s15'), 'error');
                    return false;
                }

                const lens = haplotypes.map(h => h.seq.length);
                if (lens.some(l => l !== lens[0])) {
                    showMsg(msgTip, __i18nT('s16'), 'error');
                    return false;
                }

                if (warnings.length > 0) {
                    showMsg(msgTip, __i18nT('s17') + warnings.join('; '), 'warn');
                } else {
                    showMsg(msgTip, `${__i18nT('s18')}${haplotypes.length}${__i18nT('s19')}${populations.length}${__i18nT('s20')}`, 'success');
                }

                showPreview();
                try {
                    const nexus = generateNexus();
                    resultArea.style.display = 'block';
                    emptyResult.style.display = 'none';
                    nexusBox.textContent = nexus;
                    toast(__i18nT('s21'));
                    return true;
                } catch (e) {
                    showMsg(msgTip, __i18nT('s22') + e.message, 'error');
                    return false;
                }
            }

            function generateNexus() {
                if (haplotypes.length === 0 || populations.length === 0) {
                    throw new Error(__i18nT('s23'));
                }
                const ntax = haplotypes.length;
                const nchar = haplotypes[0].seq.length;
                const npops = populations.length;

                let dataBlock = `#NEXUS\nBegin Data;\n`;
                dataBlock += `    Dimensions ntax=${ntax} nchar=${nchar};\n`;
                dataBlock += `    Format datatype=DNA missing=N gap=-;\n`;
                dataBlock += `    Matrix\n`;
                haplotypes.forEach(h => {
                    const id = h.id.replace(/\s/g, '_');
                    dataBlock += `${id}\t${h.seq}\n`;
                });
                dataBlock += `    ;\nEnd;\n\n`;

                let traitsBlock = `Begin Traits;\n`;
                traitsBlock += `    Dimensions NTraits=${npops};\n`;
                traitsBlock += `    Format labels=yes missing=? separator=Comma;\n`;
                traitsBlock += `    TraitLabels ${populations.join(' ')};\n`;
                traitsBlock += `    Matrix\n`;
                haplotypes.forEach((h, idx) => {
                    const id = h.id.replace(/\s/g, '_');
                    const freqs = freqMatrix[idx];
                    const freqStr = freqs.join(',');
                    traitsBlock += `${id} ${freqStr}\n`;
                });
                traitsBlock += `    ;\nEnd;\n`;

                return dataBlock + traitsBlock;
            }

            function showPreview() {
                previewArea.style.display = 'block';
                emptyPreview.style.display = 'none';
                hapCount.textContent = haplotypes.length;
                seqLen.textContent = haplotypes.length > 0 ? haplotypes[0].seq.length : 0;
                popCount.textContent = populations.length;

                let html = '';
                const maxShow = Math.min(haplotypes.length, 10);
                for (let i = 0; i < maxShow; i++) {
                    const h = haplotypes[i];
                    const seqPreview = h.seq.length > 50 ? h.seq.substring(0, 50) + '...' : h.seq;
                    const freqs = freqMatrix[i] ? freqMatrix[i].slice(0, 3).join(',') + (populations.length > 3 ? ',...' : '') : '';
                    html += `<tr><td>${h.id}</td><td>${seqPreview}</td><td>${freqs}</td></tr>`;
                }
                if (haplotypes.length > 10) {
                    html += `${__i18nT('s24')}${haplotypes.length - 10}${__i18nT('s25')}`;
                }
                previewBody.innerHTML = html;
            }

            function copyResult() {
                const text = nexusBox.textContent;
                if (!text) {
                    showMsg(msgTip, __i18nT('s26'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).then(() => {
                        showMsg(msgTip, __i18nT('s27'), 'success');
                        toast(__i18nT('s28'));
                    }).catch(() => fallbackCopy(text));
                } else {
                    fallbackCopy(text);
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
                    showMsg(msgTip, __i18nT('s29'), 'success');
                    toast(__i18nT('s30'));
                } catch (e) {
                    showMsg(msgTip, __i18nT('s31'), 'error');
                }
                document.body.removeChild(ta);
            }

            function downloadResult() {
                const text = nexusBox.textContent;
                if (!text) {
                    showMsg(msgTip, __i18nT('s32'), 'error');
                    return;
                }
                const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'arlequin_nexus.nex';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(msgTip, __i18nT('s33'), 'success');
                toast(__i18nT('s34'));
            }

            function loadExample() {
                const example = `<?xml version="1.0" encoding="ISO-8859-1"?>
<Arlequin>
<data>
Haplotype list
==============
Haplotype id                  Haplotype definition
------------                  --------------------
   Hap_1                      AGAAACGATTTGCGCAGTTTTGGATTGTGTTTAACGGGGTTTGGCGTGTTAGTCGGTATTTGAAACTCATACAGTTGCTTCATGTTTACCATACCCAACATCTTGGTTCGGAG
   Hap_2                      AGAAATGATTTGCGCGGTTTTGGATTGTGTTTAACGGGGTTTGGTGTGTTAGTCGGTATTTGAAACTCATACAGTTGCTTCATGTTTACCAAACCCGACATCTTGGTTCGGAG
   Hap_3                      AGAAATGATTTGCGCAGTTTTGGATTGTGTTTAACGGGGTTTGGCGTGTTAGTCGGTATTTGAAACTCATACAGTTGCTTCATGTTTACCAAACCCAACATCTTGGTTCGGAG
</data>
<absHapFreq samp="whatever" time="...">
---------------------------------------------------------------------------------------------
      Haplotype:     AN     BU     KI
                   (20)   (20)    (7)
---------------------------------------------------------------------------------------------
 Hap_1             1      0      0   
 Hap_2             9      2      0   
 Hap_3             1      0      0   
</absHapFreq>
</Arlequin>`;
                textInput.value = example;
                document.querySelector('input[name="inputMode"][value="text"]').checked = true;
                switchInput();
                parseContent(example);
            }

            function loadFromFile() {
                const file = fileInput.files[0];
                if (!file) {
                    showMsg(msgTip, __i18nT('s35'), 'error');
                    return;
                }
                const reader = new FileReader();
                reader.onload = function(e) {
                    textInput.value = e.target.result;
                    parseContent(e.target.result);
                };
                reader.readAsText(file);
            }

            function loadFromText() {
                const text = textInput.value.trim();
                if (!text) {
                    showMsg(msgTip, __i18nT('s36'), 'error');
                    return;
                }
                parseContent(text);
            }

            window.switchInput = function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    fileInput.disabled = false;
                    textInput.disabled = true;
                    textInput.value = '';
                } else {
                    fileInput.disabled = true;
                    fileInput.value = '';
                    textInput.disabled = false;
                }
                clearAll();
            };

            loadBtn.addEventListener('click', function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') loadFromFile();
                else loadFromText();
            });

            exampleBtn.addEventListener('click', loadExample);

            copyResultBtn.addEventListener('click', copyResult);
            downloadResultBtn.addEventListener('click', downloadResult);

            fileInput.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    textInput.value = ev.target.result;
                    parseContent(ev.target.result);
                };
                reader.readAsText(file);
            });

            textInput.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    loadFromText();
                }
            });

            switchInput();
            clearAll();
        })();
