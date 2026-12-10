/* 017 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["017"] = { zh: {"s1":"0个样本","s2":" 个样本","s3":"未检测到有效样本名","s4":"成功加载 ","s5":" 个样本","s6":"已加载 ","s7":" 个样本","s8":"请点击 \"生成TaxSet语句块\" 生成结果。","s9":"请先加载样本","s10":"映射表为空","s11":"某行格式错误，请确保每行包含\"样本名\t分组名\"","s12":"样本名不能为空","s13":"以下样本未在表中找到：","s14":"请至少为一些样本指定非空分组名。","s15":"没有有效的分组","s16":"共 ","s17":" 个分组，","s18":" 个样本","s19":"分组已应用，TaxSet语句已生成","s20":"分组已应用","s21":"没有数据可清空","s22":" 个样本","s23":"请点击 \"生成TaxSet语句块\" 生成结果。","s24":"已清空分组和结果","s25":"没有可复制的内容","s26":"已复制映射表","s27":"已复制","s28":"没有内容可复制","s29":"已复制结果","s30":"已复制","s31":"已复制到剪贴板","s32":"已复制","s33":"复制失败，请手动复制","s34":"请输入样本列表","s35":"暂无数据，请先加载样本并生成TaxSet语句块。"}, en: {"s1":"0 samples","s2":" samples","s3":"No valid sample names detected","s4":"Successfully loaded ","s5":" samples","s6":"Loaded ","s7":" samples","s8":"Click \"Generate TaxSet Block\" to generate results.","s9":"Please load samples first","s10":"Mapping table is empty","s11":"Format error in a line. Please ensure each line contains \"Sample Name\tGroup Name\"","s12":"Sample name cannot be empty","s13":"The following samples were not found in the table: ","s14":"Please assign non-empty group names to at least some samples.","s15":"No valid groups","s16":"","s17":" groups, ","s18":" samples","s19":"Groups applied, TaxSet statements generated","s20":"Groups applied","s21":"No data to clear","s22":" samples","s23":"Click \"Generate TaxSet Block\" to generate results.","s24":"Groups and results cleared","s25":"No content to copy","s26":"Mapping table copied","s27":"Copied","s28":"No content to copy","s29":"Result copied","s30":"Copied","s31":"Copied to clipboard","s32":"Copied","s33":"Copy failed, please copy manually","s34":"Please enter sample list","s35":"No data yet. Please load samples and generate TaxSet block."} };
/* 017.TaxSet_generator.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "017");
(function() {
            'use strict';

            const sampleListInput = document.getElementById('sampleListInput');
            const msgTip = document.getElementById('msgTip');
            const loadSampleBtn = document.getElementById('loadSampleBtn');
            const loadExampleBtn = document.getElementById('loadExampleBtn');
            const mappingText = document.getElementById('mappingText');
            const sampleCount = document.getElementById('sampleCount');
            const copyMappingBtn = document.getElementById('copyMappingBtn');
            const applyMappingBtn = document.getElementById('applyMappingBtn');
            const clearAllBtn = document.getElementById('clearAllBtn');
            const applyTip = document.getElementById('applyTip');
            const resultBox = document.querySelector('.result-item');
            const resultStats = document.getElementById('resultStats');
            const copyResultBtn = document.getElementById('copyResultBtn');
            const resultTip = document.getElementById('resultTip');

            let samples = [];
            let groupMap = {};
            let currentResult = '';

            function showMsg(el, msg, type) {
                el.innerHTML = `<span class="${type}">${msg}</span>`;
                if (el === msgTip || el === applyTip || el === resultTip) {
                    setTimeout(() => { if (el.innerHTML === `<span class="${type}">${msg}</span>`) el.innerHTML = ''; }, 5000);
                }
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function parseSampleList(text) {
                return text.split(/\r?\n/).map(s => s.trim()).filter(s => s.length > 0);
            }

            function updateMappingText() {
                if (samples.length === 0) {
                    mappingText.value = '';
                    sampleCount.textContent = __i18nT('s1');
                    return;
                }
                const lines = samples.map(name => {
                    const group = groupMap[name] || name;
                    return name + '\t' + group;
                });
                mappingText.value = lines.join('\n');
                sampleCount.textContent = samples.length + __i18nT('s2');
            }

            function loadSamplesFromText(text) {
                const list = parseSampleList(text);
                if (list.length === 0) {
                    showMsg(msgTip, __i18nT('s3'), 'error');
                    return;
                }
                samples = list;
                groupMap = {};
                samples.forEach(name => { groupMap[name] = name; });
                updateMappingText();
                showMsg(msgTip, `${__i18nT('s4')}${samples.length}${__i18nT('s5')}`, 'success');
                toast(`${__i18nT('s6')}${samples.length}${__i18nT('s7')}`);
                resultBox.textContent = __i18nT('s8');
                resultStats.textContent = '';
                currentResult = '';
            }

            function applyMapping() {
                if (samples.length === 0) {
                    showMsg(applyTip, __i18nT('s9'), 'error');
                    return;
                }

                const text = mappingText.value.trim();
                if (!text) {
                    showMsg(applyTip, __i18nT('s10'), 'error');
                    return;
                }
                const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
                const newMap = {};
                let ok = true;
                for (const line of lines) {
                    const parts = line.split(/\t/);
                    if (parts.length < 2) {
                        showMsg(applyTip, __i18nT('s11'), 'error');
                        ok = false;
                        break;
                    }
                    const name = parts[0].trim();
                    const group = parts.slice(1).join('\t').trim() || name;
                    if (!name) {
                        showMsg(applyTip, __i18nT('s12'), 'error');
                        ok = false;
                        break;
                    }
                    newMap[name] = group;
                }
                if (!ok) return;

                const missing = samples.filter(n => !(n in newMap));
                if (missing.length > 0) {
                    showMsg(applyTip, __i18nT('s13') + missing.join(', '), 'error');
                    return;
                }
                groupMap = newMap;
                updateMappingText();

                const groups = {};
                for (let i = 0; i < samples.length; i++) {
                    const name = samples[i];
                    const g = groupMap[name] ? groupMap[name].trim() : '';
                    if (g === '') continue;
                    if (!groups[g]) groups[g] = [];
                    groups[g].push(i + 1);
                }

                const groupNames = Object.keys(groups);
                if (groupNames.length === 0) {
                    resultBox.textContent = __i18nT('s14');
                    resultStats.textContent = '';
                    currentResult = '';
                    showMsg(applyTip, __i18nT('s15'), 'error');
                    return;
                }

                let linesOut = ['BEGIN SETS;'];
                groupNames.sort();
                for (const g of groupNames) {
                    const indices = groups[g].sort((a, b) => a - b);
                    const ranges = [];
                    let start = indices[0],
                        end = indices[0];
                    for (let i = 1; i < indices.length; i++) {
                        if (indices[i] === end + 1) {
                            end = indices[i];
                        } else {
                            ranges.push(start === end ? `${start}` : `${start}-${end}`);
                            start = indices[i];
                            end = indices[i];
                        }
                    }
                    ranges.push(start === end ? `${start}` : `${start}-${end}`);
                    linesOut.push(`   TaxSet ${g} = ${ranges.join(' ')};`);
                }
                linesOut.push('END;');
                currentResult = linesOut.join('\n');

                resultBox.textContent = currentResult;
                resultStats.textContent = `${__i18nT('s16')}${groupNames.length}${__i18nT('s17')}${samples.length}${__i18nT('s18')}`;
                showMsg(applyTip, __i18nT('s19'), 'success');
                toast(__i18nT('s20'));
            }

            function clearAll() {
                if (samples.length === 0) {
                    showMsg(applyTip, __i18nT('s21'), 'error');
                    return;
                }
                groupMap = {};
                samples.forEach(name => { groupMap[name] = name; });
                mappingText.value = '';
                sampleCount.textContent = samples.length + __i18nT('s22');
                resultBox.textContent = __i18nT('s23');
                resultStats.textContent = '';
                currentResult = '';
                applyTip.innerHTML = '';
                resultTip.innerHTML = '';
                toast(__i18nT('s24'));
            }

            function copyMapping() {
                const text = mappingText.value;
                if (!text) {
                    showMsg(applyTip, __i18nT('s25'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).then(() => {
                        showMsg(applyTip, __i18nT('s26'), 'success');
                        toast(__i18nT('s27'));
                    }).catch(() => fallbackCopy(text, applyTip));
                } else {
                    fallbackCopy(text, applyTip);
                }
            }

            function copyResult() {
                if (!currentResult) {
                    showMsg(resultTip, __i18nT('s28'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(currentResult).then(() => {
                        showMsg(resultTip, __i18nT('s29'), 'success');
                        toast(__i18nT('s30'));
                    }).catch(() => fallbackCopy(currentResult));
                } else {
                    fallbackCopy(currentResult);
                }
            }

            function fallbackCopy(text, tipEl) {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.left = '-9999px';
                document.body.appendChild(ta);
                ta.select();
                try {
                    document.execCommand('copy');
                    const el = tipEl || resultTip;
                    showMsg(el, __i18nT('s31'), 'success');
                    toast(__i18nT('s32'));
                } catch (e) {
                    const el = tipEl || resultTip;
                    showMsg(el, __i18nT('s33'), 'error');
                }
                document.body.removeChild(ta);
            }

            
            const SHORT_EXAMPLE = 'S1\nS2\nS3\nS4\nS5\nS6\nS7\nS8\nS9\nS10';

            loadSampleBtn.addEventListener('click', function() {
    const text = sampleListInput.value;
    if (!text.trim()) {
        showMsg(msgTip, __i18nT('s34'), 'error');
        return;
    }
    loadSamplesFromText(text);
});

loadExampleBtn.addEventListener('click', function() {
    sampleListInput.value = SHORT_EXAMPLE;
    loadSamplesFromText(SHORT_EXAMPLE);
});

            applyMappingBtn.addEventListener('click', applyMapping);
            copyMappingBtn.addEventListener('click', copyMapping);
            clearAllBtn.addEventListener('click', clearAll);
            copyResultBtn.addEventListener('click', copyResult);

            mappingText.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    applyMappingBtn.click();
                }
            });


            resultBox.textContent = __i18nT('s35');
        })();
