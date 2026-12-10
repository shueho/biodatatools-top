/* 056 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["056"] = { zh: {"s1":"Newick括号不匹配","s2":"NEXUS中未找到tree语句","s3":"未解析到叶标签","s4":" 条","s5":"（tree: ","s6":"）","s7":"导入成功：","s8":" 个叶标签","s9":"导入成功","s10":"0条","s11":"解析失败：","s12":"请先导入树","s13":"已应用：","s14":" 个叶标签","s15":" 行未在树中找到","s16":" 个叶标签未在对照表中（保持原名）","s17":"新标签有重复：","s18":"、","s19":"；","s20":"已应用，但有重复标签","s21":"已应用修改","s22":"已恢复原标签","s23":"没有可复制的内容","s24":"已复制","s25":"已复制","s26":"复制失败，请手动复制","s27":"请先应用修改","s28":"已下载 ","s29":"已下载","s30":"请选择文件","s31":"请粘贴树文本","s32":"已复制对照表","s33":"已复制结果","s34":"识别格式：","s35":"；叶标签 ","sResidual1":" 个"}, en: {"s1":"Unmatched parentheses in Newick","s2":"No tree statement found in NEXUS","s3":"No leaf labels parsed","s4":" rows","s5":" (tree: ","s6":")","s7":"Imported successfully: ","s8":" leaf labels","s9":"Imported successfully","s10":"0 rows","s11":"Parsing failed: ","s12":"Please import a tree first","s13":"Applied to ","s14":" leaf labels","s15":" row(s) in the mapping table not found in the tree","s16":" leaf label(s) not in the mapping table (kept original name)","s17":"Duplicate new labels: ","s18":", ","s19":"; ","s20":"Applied, but duplicate labels exist","s21":"Changes applied","s22":"Original labels restored","s23":"Nothing to copy","s24":"Copied","s25":"Copied","s26":"Copy failed, please copy manually","s27":"Please apply changes first","s28":"Downloaded ","s29":"Downloaded","s30":"Please select a file","s31":"Please paste tree text","s32":"Mapping table copied","s33":"Result copied","s34":"Detected format: ","s35":"; leaf labels: ","sResidual1":""} };
window.__SITE_I18N_FMT = window.__SITE_I18N_FMT || {};
window.__SITE_I18N_FMT["056"] = {"f1":{"zh":"对照表中有 {{0}} 行未在树中找到","en":"{{0}} row(s) in the mapping table not found in the tree"}};
/* 056.Tree_tip_rename.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "056");
(function () {
            'use strict';

            const treeFile = document.getElementById('treeFile');
            const treeText = document.getElementById('treeText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');
            const treeInfo = document.getElementById('treeInfo');

            const mapText = document.getElementById('mapText');
            const leafCount = document.getElementById('leafCount');
            const copyMapBtn = document.getElementById('copyMapBtn');
            const applyBtn = document.getElementById('applyBtn');
            const resetMapBtn = document.getElementById('resetMapBtn');
            const applyTip = document.getElementById('applyTip');

            const outFormat = document.getElementById('outFormat');
            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultText = document.getElementById('resultText');
            const downloadBtn = document.getElementById('downloadBtn');
            const copyResultBtn = document.getElementById('copyResultBtn');
            const resultTip = document.getElementById('resultTip');

            let treeRoot = null;
            let leafNodes = [];
            let treeFormat = 'newick';
            let treeName = 'tree1';
            let applied = false;

            function escapeHtml(s) {
                return String(s == null ? '' : s).replace(/[&<>"]/g, function (m) {
                    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m];
                });
            }

            function showMsg(el, msg, type) {
                const prefix = type === 'success' ? '✅ ' : (type === 'error' ? '❌ ' : (type === 'warn' ? '⚠️ ' : ''));
                const html = '<span class="' + (type || '') + '">' + prefix + escapeHtml(msg) + '</span>';
                el.innerHTML = html;
                setTimeout(function () { if (el.innerHTML === html) el.innerHTML = ''; }, 6000);
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function stripComments(s) {
                let out = '';
                let i = 0;
                while (i < s.length) {
                    const ch = s[i];
                    if (ch === "'") {
                        out += ch; i++;
                        while (i < s.length) {
                            out += s[i];
                            if (s[i] === "'") {
                                if (s[i + 1] === "'") { out += s[i + 1]; i += 2; continue; }
                                i++; break;
                            }
                            i++;
                        }
                    } else if (ch === '[') {
                        let depth = 0;
                        while (i < s.length) {
                            if (s[i] === '[') depth++;
                            else if (s[i] === ']') { depth--; if (depth === 0) { i++; break; } }
                            i++;
                        }
                    } else {
                        out += ch; i++;
                    }
                }
                return out;
            }

            function splitOutsideQuotes(s, sep) {
                const out = [];
                let cur = '';
                let q = false;
                for (let i = 0; i < s.length; i++) {
                    const ch = s[i];
                    if (ch === "'") {
                        if (q && s[i + 1] === "'") { cur += "''"; i++; continue; }
                        q = !q; cur += ch;
                    } else if (ch === sep && !q) {
                        out.push(cur); cur = '';
                    } else {
                        cur += ch;
                    }
                }
                out.push(cur);
                return out;
            }

            function parseNewick(raw, translate) {
                const s = stripComments(String(raw || ''));
                let i = 0;

                function skipWs() { while (i < s.length && /\s/.test(s[i])) i++; }

                function readLabel() {
                    skipWs();
                    if (s[i] === "'") {
                        i++;
                        let out = '';
                        while (i < s.length) {
                            if (s[i] === "'") {
                                if (s[i + 1] === "'") { out += "'"; i += 2; }
                                else { i++; break; }
                            } else { out += s[i]; i++; }
                        }
                        return out;
                    }
                    let out = '';
                    while (i < s.length && !/[(),:;\[\]\s]/.test(s[i])) out += s[i++];
                    return out;
                }

                function readLen() {
                    skipWs();
                    let out = '';
                    while (i < s.length && !/[(),;\[\]\s]/.test(s[i])) out += s[i++];
                    return out;
                }

                function parseNode() {
                    skipWs();
                    const node = { children: [], name: '', length: null, support: '' };
                    if (s[i] === '(') {
                        i++;
                        while (true) {
                            node.children.push(parseNode());
                            skipWs();
                            if (s[i] === ',') { i++; continue; }
                            if (s[i] === ')') { i++; break; }
                            throw new Error(__i18nT('s1'));
                        }
                        skipWs();
                        const tok = readLabel();
                        if (tok) {
                            if (/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(tok)) node.support = tok;
                            else node.name = tok;
                        }
                    } else {
                        node.name = readLabel();
                    }
                    skipWs();
                    if (s[i] === ':') { i++; node.length = readLen(); }
                    return node;
                }

                const root = parseNode();
                skipWs();
                if (s[i] === ';') i++;

                (function applyTranslate(n) {
                    if (!n.children.length) {
                        if (translate && Object.prototype.hasOwnProperty.call(translate, n.name)) {
                            n.name = translate[n.name];
                        }
                    } else {
                        n.children.forEach(applyTranslate);
                    }
                })(root);

                return root;
            }

            function parseNexus(raw) {
                const translate = {};
                const tr = raw.match(/translate\s+([\s\S]*?);/i);
                if (tr) {
                    splitOutsideQuotes(tr[1], ',').forEach(function (part) {
                        const m = part.trim().match(/^(\S+)\s+([\s\S]+)$/);
                        if (!m) return;
                        let name = m[2].trim();
                        if (name.length >= 2 && name.charAt(0) === "'" && name.charAt(name.length - 1) === "'") {
                            name = name.slice(1, -1).replace(/''/g, "'");
                        }
                        translate[m[1]] = name;
                    });
                }

                const tm = raw.match(/\btree\s+([\s\S]*?)\s*=\s*([\s\S]*?);/i);
                if (!tm) throw new Error(__i18nT('s2'));
                const nameParts = tm[1].trim().split(/\s+/).filter(Boolean);
                const name = nameParts.length ? nameParts[nameParts.length - 1] : 'tree1';
                const nwk = tm[2].trim();
                return { root: parseNewick(nwk, translate), treeName: name };
            }

            function detectFormat(text) {
                const t = String(text || '').trim();
                if (/^#nexus/i.test(t) || /\bbegin\s+trees\b/i.test(t)) return 'nexus';
                return 'newick';
            }

            function collectLeaves(root) {
                const out = [];
                (function walk(n) {
                    if (!n.children.length) {
                        out.push({ node: n, originalName: n.name });
                        return;
                    }
                    n.children.forEach(walk);
                })(root);
                return out;
            }

            function quoteLabel(name) {
                name = String(name == null ? '' : name);
                if (!name) return '';
                if (/[\s,;:()\[\]'"]/.test(name)) return "'" + name.replace(/'/g, "''") + "'";
                return name;
            }

            function toNewick(n) {
                let out = '';
                if (n.children.length) {
                    out = '(' + n.children.map(toNewick).join(',') + ')';
                    if (n.support) out += n.support;
                    else if (n.name) out += quoteLabel(n.name);
                } else {
                    out += quoteLabel(n.name);
                }
                if (n.length != null && String(n.length) !== '') out += ':' + n.length;
                return out;
            }

            function buildNexus(nwk) {
                return '#NEXUS\nBegin trees;\n  Tree ' + (treeName || 'tree1') + ' = [&R] ' + nwk + ';\nEnd;\n';
            }

            function parseMapping(text) {
                const map = new Map();
                const dupOld = [];
                String(text || '').split(/\r?\n/).forEach(function (line) {
                    if (!line.trim()) return;
                    const parts = line.split('\t');
                    const oldName = parts[0].trim();
                    if (!oldName) return;
                    if (map.has(oldName)) dupOld.push(oldName);
                    let newName = parts.length > 1 ? parts.slice(1).join('\t').trim() : '';
                    if (!newName) newName = oldName;
                    map.set(oldName, newName);
                });
                return { map: map, dupOld: dupOld };
            }

            function setTree(root, fmt, name, text) {
                leafNodes = collectLeaves(root);
                if (!leafNodes.length) throw new Error(__i18nT('s3'));
                treeRoot = root;
                treeFormat = fmt;
                treeName = name || 'tree1';
                applied = false;
                mapText.value = leafNodes.map(function (l) { return l.originalName; }).join('\n');
                leafCount.textContent = leafNodes.length + __i18nT('s4');
                applyBtn.disabled = false;
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                resultText.value = '';
                applyTip.innerHTML = '';
                resultTip.innerHTML = '';
                treeInfo.textContent = __i18nT('s34') + (fmt === 'nexus' ? 'NEXUS' : 'Newick') +
                    __i18nT('s35') + leafNodes.length + __i18nT('sResidual1') +
                    (fmt === 'nexus' && name ? __i18nT('s5') + name + __i18nT('s6') : '');
                showMsg(msgTip, __i18nT('s7') + leafNodes.length + __i18nT('s8'), 'success');
                toast(__i18nT('s9'));
            }

            function loadTree(text) {
                try {
                    const fmt = detectFormat(text);
                    if (fmt === 'nexus') {
                        const r = parseNexus(text);
                        setTree(r.root, 'nexus', r.treeName, text);
                    } else {
                        const root = parseNewick(text, null);
                        setTree(root, 'newick', 'tree1', text);
                    }
                } catch (e) {
                    treeRoot = null;
                    leafNodes = [];
                    applied = false;
                    mapText.value = '';
                    leafCount.textContent = __i18nT('s10');
                    applyBtn.disabled = true;
                    treeInfo.textContent = '';
                    resultArea.style.display = 'none';
                    emptyResult.style.display = 'block';
                    showMsg(msgTip, __i18nT('s11') + e.message, 'error');
                }
            }

            function applyMapping() {
                if (!treeRoot) {
                    showMsg(applyTip, __i18nT('s12'), 'error');
                    return;
                }
                const parsed = parseMapping(mapText.value);
                const map = parsed.map;
                const originals = new Set(leafNodes.map(function (l) { return l.originalName; }));
                const unmatchedRows = [];
                map.forEach(function (v, k) { if (!originals.has(k)) unmatchedRows.push(k); });

                leafNodes.forEach(function (l) {
                    const v = map.has(l.originalName) ? map.get(l.originalName) : l.originalName;
                    l.node.name = v;
                });

                const unmappedLeaves = leafNodes.filter(function (l) { return !map.has(l.originalName); });
                const seen = new Set();
                const dupNew = [];
                leafNodes.forEach(function (l) {
                    if (seen.has(l.node.name)) dupNew.push(l.node.name);
                    else seen.add(l.node.name);
                });

                applied = true;
                renderOutput();

                const parts = [__i18nT('s13') + leafNodes.length + __i18nT('s14')];
                if (unmatchedRows.length) parts.push(window.SITE_I18N.f('056','f1',[unmatchedRows.length]));
                if (unmappedLeaves.length) parts.push(unmappedLeaves.length + __i18nT('s16'));
                if (dupNew.length) parts.push(__i18nT('s17') + Array.from(new Set(dupNew)).slice(0, 5).join(__i18nT('s18')));
                showMsg(applyTip, parts.join(__i18nT('s19')), dupNew.length ? 'warn' : 'success');
                if (dupNew.length) toast(__i18nT('s20'));
                else toast(__i18nT('s21'));
            }

            function renderOutput() {
                if (!treeRoot) return;
                const fmt = outFormat.value;
                let out = '';
                if (fmt === 'tsv') {
                    out = 'Old_label\tNew_label\n' + leafNodes.map(function (l) {
                        return l.originalName + '\t' + l.node.name;
                    }).join('\n') + '\n';
                } else {
                    const nwk = toNewick(treeRoot) + ';';
                    out = fmt === 'nexus' ? buildNexus(nwk) : (nwk + '\n');
                }
                resultText.value = out;
                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';
            }

            function resetMapping() {
                if (!leafNodes.length) return;
                leafNodes.forEach(function (l) { l.node.name = l.originalName; });
                mapText.value = leafNodes.map(function (l) { return l.originalName; }).join('\n');
                applied = false;
                resultArea.style.display = 'none';
                emptyResult.style.display = 'block';
                resultText.value = '';
                applyTip.innerHTML = '';
                resultTip.innerHTML = '';
                showMsg(applyTip, __i18nT('s22'), 'success');
            }

            function copyText(text, tipEl, okMsg) {
                if (!text) {
                    showMsg(tipEl, __i18nT('s23'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).then(function () {
                        showMsg(tipEl, okMsg, 'success');
                        toast(__i18nT('s24'));
                    }).catch(function () { fallbackCopy(text, tipEl, okMsg); });
                } else {
                    fallbackCopy(text, tipEl, okMsg);
                }
            }

            function fallbackCopy(text, tipEl, okMsg) {
                const ta = document.createElement('textarea');
                ta.value = text;
                document.body.appendChild(ta);
                ta.select();
                try {
                    document.execCommand('copy');
                    showMsg(tipEl, okMsg, 'success');
                    toast(__i18nT('s25'));
                } catch (e) {
                    showMsg(tipEl, __i18nT('s26'), 'error');
                }
                document.body.removeChild(ta);
            }

            function downloadResult() {
                const text = resultText.value;
                if (!text) {
                    showMsg(resultTip, __i18nT('s27'), 'error');
                    return;
                }
                const fmt = outFormat.value;
                const filename = fmt === 'nexus' ? 'renamed_tree.nex'
                    : (fmt === 'tsv' ? 'label_mapping.csv' : 'renamed_tree.nwk');
                const isTable = (fmt === 'tsv');
                const blob = new Blob([isTable ? '\uFEFF' + bdtTsvToCsv(text) : text], { type: isTable ? 'text/csv;charset=utf-8' : 'text/plain;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = filename;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(resultTip, __i18nT('s28') + filename, 'success');
                toast(__i18nT('s29'));
            }

            window.switchInputMode = function () {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    treeFile.disabled = false;
                    treeText.disabled = true;
                    treeText.value = '';
                } else {
                    treeFile.disabled = true;
                    treeFile.value = '';
                    treeText.disabled = false;
                }
            };

            loadBtn.addEventListener('click', function () {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    const file = treeFile.files[0];
                    if (!file) {
                        showMsg(msgTip, __i18nT('s30'), 'error');
                        return;
                    }
                    const reader = new FileReader();
                    reader.onload = function (e) {
                        treeText.value = e.target.result;
                        loadTree(e.target.result);
                    };
                    reader.readAsText(file);
                } else {
                    const text = treeText.value.trim();
                    if (!text) {
                        showMsg(msgTip, __i18nT('s31'), 'error');
                        return;
                    }
                    loadTree(text);
                }
            });

            exampleBtn.addEventListener('click', function () {
                const example = "((Homo_sapiens:0.05,Pan_troglodytes:0.07)95:0.12,(Mus_musculus:0.08,Rattus_norvegicus:0.09)88:0.15,(Gallus_gallus:0.2,'Danio rerio':0.21)76:0.25);";
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                window.switchInputMode();
                treeText.value = example;
                loadTree(example);
            });

            copyMapBtn.addEventListener('click', function () {
                copyText(mapText.value, applyTip, __i18nT('s32'));
            });
            applyBtn.addEventListener('click', applyMapping);
            resetMapBtn.addEventListener('click', resetMapping);
            downloadBtn.addEventListener('click', downloadResult);
            copyResultBtn.addEventListener('click', function () {
                copyText(resultText.value, resultTip, __i18nT('s33'));
            });

            outFormat.addEventListener('change', function () {
                if (applied) renderOutput();
            });

            mapText.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    applyBtn.click();
                }
            });

            window.switchInputMode();
        })();
