/* 047 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["047"] = { zh: {"s1":"SVG解析失败：","s2":"未找到 <svg> 根元素","s3":"❌ 内容为空，请选择文件或粘贴SVG源码。","s4":" 种颜色","s5":"原始尺寸 ","s6":"（文件：","s7":"）","s8":"✅ 已解析SVG：","s9":" px，共 ","s10":" 种颜色","s11":"已解析 SVG","s12":"<div style=\"padding:30px; text-align:center; color:#999;\">SVG中未发现可替换的颜色</div>","s13":"点击把本行新色重置为原始色","s14":"已重置为原始色","s15":"❌ 请选择文件。","s16":"❌ 文件读取失败。","s17":"❌ 无内容可复制","s18":"✅ 已复制SVG源码","s19":"已复制","s20":"✅ 已复制SVG源码","s21":"已复制","s22":"❌ 复制失败，请手动复制","s23":"❌ 无内容可导出","s24":"✅ 已导出 ","s25":"已导出","s26":"<div style=\"padding:30px; text-align:center; color:#999;\">请先导入SVG文件</div>","s27":"0种颜色","s28":"<span class=\"empty-hint\">导入SVG后，此处显示实时预览</span>","s29":"❌ 请选择文件或粘贴SVG源码。"}, en: {"s1":"SVG parsing failed: ","s2":"<svg> root element not found","s3":"❌ Content is empty. Please choose a file or paste SVG source.","s4":" colors","s5":"Original size ","s6":" (File: ","s7":")","s8":"✅ SVG parsed: ","s9":" px, ","s10":" colors","s11":"SVG parsed","s12":"<div style=\"padding:30px; text-align:center; color:#999;\">No replaceable colors found in SVG</div>","s13":"Click to reset this row's new color to the original","s14":"Reset to original colors","s15":"❌ Please choose a file.","s16":"❌ File read failed.","s17":"❌ No content to copy","s18":"✅ SVG source copied","s19":"Copied","s20":"✅ SVG source copied","s21":"Copied","s22":"❌ Copy failed. Please copy manually.","s23":"❌ No content to export","s24":"✅ Exported ","s25":"Exported","s26":"<div style=\"padding:30px; text-align:center; color:#999;\">Please import an SVG file first</div>","s27":"0 colors","s28":"<span class=\"empty-hint\">Preview will appear here after importing an SVG</span>","s29":"❌ Please choose a file or paste SVG source."} };
/* 047.SVG_recolor.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "047");
(function () {
            'use strict';

            const svgFile = document.getElementById('svgFile');
            const svgText = document.getElementById('svgText');
            const loadBtn = document.getElementById('loadBtn');
            const exampleBtn = document.getElementById('exampleBtn');
            const msgTip = document.getElementById('msgTip');

            const colorList = document.getElementById('colorList');
            const colorCount = document.getElementById('colorCount');
            const resetAllBtn = document.getElementById('resetAllBtn');

            const copyBtn = document.getElementById('copyBtn');
            const downloadBtn = document.getElementById('downloadBtn');
            const resultMsg = document.getElementById('resultMsg');
            const previewBox = document.getElementById('previewBox');
            const previewInfo = document.getElementById('previewInfo');

            const COLOR_ATTRS = ['fill', 'stroke', 'stop-color', 'color', 'flood-color', 'lighting-color'];

            const EXAMPLE = [
                '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360" viewBox="0 0 480 360">',
                '  <rect x="0" y="0" width="480" height="360" fill="#ffffff"/>',
                '  <circle cx="100" cy="100" r="60" fill="#e63946"/>',
                '  <circle cx="240" cy="100" r="60" fill="#e63946"/>',
                '  <circle cx="380" cy="100" r="60" fill="#f4a261"/>',
                '  <rect x="60" y="220" width="120" height="100" fill="#2a9d8f" stroke="#264653" stroke-width="4"/>',
                '  <rect x="220" y="220" width="120" height="100" fill="#e9c46a" stroke="#264653" stroke-width="4"/>',
                '  <rect x="380" y="220" width="60" height="100" fill="#264653"/>',
                '  <text x="240" y="40" font-family="Arial" font-size="20" fill="#1d3557" text-anchor="middle">SVG Recolor Demo</text>',
                '</svg>'
            ].join('\n');

            let state = {
                svgText: '',
                origW: 0,
                origH: 0,
                filename: '',
                colorRows: [],
                lastPreviewSvg: ''
            };

            let ctxNormalizer = null;
            const normalizeCache = new Map();

            function getNormalizerCtx() {
                if (!ctxNormalizer) {
                    const c = document.createElement('canvas');
                    c.width = 1; c.height = 1;
                    ctxNormalizer = c.getContext('2d');
                }
                return ctxNormalizer;
            }

            function rgbToHex(r, g, b) {
                return '#' + [r, g, b].map(function (v) {
                    const h = Math.max(0, Math.min(255, Math.round(v))).toString(16);
                    return h.length === 1 ? '0' + h : h;
                }).join('');
            }

            function hexToRgb(hex) {
                let h = hex.replace('#', '');
                if (h.length === 3) {
                    h = h.charAt(0) + h.charAt(0) + h.charAt(1) + h.charAt(1) + h.charAt(2) + h.charAt(2);
                }
                return {
                    r: parseInt(h.slice(0, 2), 16),
                    g: parseInt(h.slice(2, 4), 16),
                    b: parseInt(h.slice(4, 6), 16)
                };
            }

            function normalizeColor(colorStr) {
                if (colorStr === null || colorStr === undefined) return null;
                const raw = String(colorStr).trim();
                if (!raw) return null;

                if (normalizeCache.has(raw)) return normalizeCache.get(raw);

                const lower = raw.toLowerCase();
                if (lower === 'none' || lower === 'transparent' ||
                    lower === 'currentcolor' || lower.indexOf('url(') === 0) {
                    normalizeCache.set(raw, null);
                    return null;
                }

                const ctx = getNormalizerCtx();
                ctx.fillStyle = '#000001';
                ctx.fillStyle = raw;
                const r1 = ctx.fillStyle;
                ctx.fillStyle = '#000002';
                ctx.fillStyle = raw;
                const r2 = ctx.fillStyle;

                if (r1 !== r2) {
                    normalizeCache.set(raw, null);
                    return null;
                }

                let result = null;
                const norm = ctx.fillStyle;
                if (norm.charAt(0) === '#') {
                    result = { hex: norm.toLowerCase(), alpha: 1 };
                } else {
                    const m = norm.match(/^rgba?\(([^)]+)\)$/);
                    if (m) {
                        const parts = m[1].split(',').map(function (s) { return s.trim(); });
                        const r = parseInt(parts[0], 10);
                        const g = parseInt(parts[1], 10);
                        const b = parseInt(parts[2], 10);
                        const a = parts.length > 3 ? parseFloat(parts[3]) : 1;
                        result = { hex: rgbToHex(r, g, b), alpha: a };
                    }
                }
                normalizeCache.set(raw, result);
                return result;
            }

            function buildColorReplacement(norm, newHex) {
                if (norm.alpha >= 1) return newHex;
                const rgb = hexToRgb(newHex);
                return 'rgba(' + rgb.r + ',' + rgb.g + ',' + rgb.b + ',' + norm.alpha + ')';
            }

            function scanColors(svgDoc) {
                const colorUse = new Map();

                function record(colorStr) {
                    const n = normalizeColor(colorStr);
                    if (!n) return;
                    if (!colorUse.has(n.hex)) {
                        colorUse.set(n.hex, { hex: n.hex, count: 0 });
                    }
                    colorUse.get(n.hex).count++;
                }

                const allEls = svgDoc.querySelectorAll('*');
                allEls.forEach(function (el) {
                    COLOR_ATTRS.forEach(function (attr) {
                        if (el.hasAttribute(attr)) {
                            record(el.getAttribute(attr));
                        }
                    });
                    if (el.hasAttribute('style')) {
                        const styleStr = el.getAttribute('style');
                        styleStr.split(';').forEach(function (d) {
                            const idx = d.indexOf(':');
                            if (idx < 0) return;
                            const prop = d.slice(0, idx).trim().toLowerCase();
                            if (COLOR_ATTRS.indexOf(prop) >= 0) {
                                record(d.slice(idx + 1).trim());
                            }
                        });
                    }
                });

                svgDoc.querySelectorAll('style').forEach(function (sb) {
                    const css = sb.textContent || '';
                    const re = /(fill|stroke|stop-color|color|flood-color|lighting-color)\s*:\s*([^;}]+)/gi;
                    let m;
                    while ((m = re.exec(css)) !== null) {
                        record(m[2].trim());
                    }
                });

                const arr = Array.from(colorUse.values());
                arr.sort(function (a, b) { return b.count - a.count; });
                return arr;
            }

            function parseSvgText(text) {
                const parser = new DOMParser();
                const doc = parser.parseFromString(text, 'image/svg+xml');
                const err = doc.querySelector('parsererror');
                if (err) throw new Error(__i18nT('s1') + err.textContent.split('\n')[0]);

                const svgEl = doc.querySelector('svg');
                if (!svgEl) throw new Error(__i18nT('s2'));
                if (!svgEl.getAttribute('xmlns')) {
                    svgEl.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
                }

                let w = 0, h = 0;
                const vb = svgEl.getAttribute('viewBox');
                if (vb) {
                    const parts = vb.replace(/,/g, ' ').trim().split(/\s+/).map(Number);
                    if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
                        w = parts[2]; h = parts[3];
                    }
                }
                if (!w || !h) {
                    w = parseFloat(svgEl.getAttribute('width')) || 0;
                    h = parseFloat(svgEl.getAttribute('height')) || 0;
                }
                if (!w || !h) { w = 800; h = 600; }
                if (!svgEl.getAttribute('width')) svgEl.setAttribute('width', String(w));
                if (!svgEl.getAttribute('height')) svgEl.setAttribute('height', String(h));

                const normalized = new XMLSerializer().serializeToString(svgEl);
                return { svgText: normalized, origW: w, origH: h, doc: doc };
            }

            function loadFromText(text, filename) {
                if (!text || !text.trim()) {
                    showMsg(msgTip, __i18nT('s3'), 'error');
                    return;
                }

                let parsed;
                try {
                    parsed = parseSvgText(text);
                } catch (e) {
                    showMsg(msgTip, '❌ ' + e.message, 'error');
                    return;
                }

                const colorUsage = scanColors(parsed.doc);

                state.svgText = parsed.svgText;
                state.origW = parsed.origW;
                state.origH = parsed.origH;
                state.filename = filename || '';
                state.colorRows = colorUsage.map(function (c) {
                    return { origHex: c.hex, newHex: c.hex, count: c.count };
                });

                renderColorList();
                updatePreview();

                colorCount.textContent = colorUsage.length + __i18nT('s4');
                copyBtn.disabled = false;
                downloadBtn.disabled = false;
                resultMsg.innerHTML = '';
                previewInfo.textContent = __i18nT('s5') + Math.round(parsed.origW) + ' × ' +
                    Math.round(parsed.origH) + ' px' +
                    (filename ? __i18nT('s6') + filename + __i18nT('s7') : '');

                showMsg(msgTip, __i18nT('s8') + Math.round(parsed.origW) + ' × ' +
                    Math.round(parsed.origH) + __i18nT('s9') + colorUsage.length + __i18nT('s10'), 'success');
                toast(__i18nT('s11'));
            }

            function renderColorList() {
                colorList.innerHTML = '';

                if (state.colorRows.length === 0) {
                    colorList.innerHTML = __i18nT('s12');
                    return;
                }

                state.colorRows.forEach(function (row, idx) {
                    const div = document.createElement('div');
                    div.className = 'color-row';
                    div.dataset.idx = String(idx);

                    const origSwatch = document.createElement('div');
                    origSwatch.className = 'swatch';
                    origSwatch.style.background = row.origHex;
                    origSwatch.title = __i18nT('s13');
                    origSwatch.addEventListener('click', function () {
                        row.newHex = row.origHex;
                        refreshRow(idx);
                        updatePreview();
                    });

                    const origInfo = document.createElement('div');
                    origInfo.className = 'orig-info';
                    origInfo.innerHTML =
                        '<span class="orig-hex">' + row.origHex + '</span>' +
                        '<span class="count">× ' + row.count + '</span>';

                    const arrow = document.createElement('span');
                    arrow.className = 'arrow';
                    arrow.textContent = '→';

                    const newColor = document.createElement('input');
                    newColor.type = 'color';
                    newColor.value = row.newHex;
                    newColor.addEventListener('input', function () {
                        row.newHex = newColor.value.toLowerCase();
                        const hexInput = div.querySelector('.hex-input');
                        if (hexInput) hexInput.value = row.newHex;
                        updatePreview();
                    });

                    const hexInput = document.createElement('input');
                    hexInput.type = 'text';
                    hexInput.className = 'hex-input';
                    hexInput.value = row.newHex;
                    hexInput.maxLength = 7;
                    hexInput.addEventListener('change', function () {
                        const v = hexInput.value.trim();
                        if (/^#[0-9a-fA-F]{6}$/.test(v) || /^#[0-9a-fA-F]{3}$/.test(v)) {
                            const n = normalizeColor(v);
                            if (n) {
                                row.newHex = n.hex;
                                newColor.value = row.newHex;
                                hexInput.value = row.newHex;
                                updatePreview();
                                return;
                            }
                        }
                        hexInput.value = row.newHex;
                    });

                    div.appendChild(origSwatch);
                    div.appendChild(origInfo);
                    div.appendChild(arrow);
                    div.appendChild(newColor);
                    div.appendChild(hexInput);
                    colorList.appendChild(div);
                });
            }

            function refreshRow(idx) {
                const row = state.colorRows[idx];
                const el = colorList.querySelector('.color-row[data-idx="' + idx + '"]');
                if (!el) return;
                const newColor = el.querySelector('input[type="color"]');
                const hexInput = el.querySelector('.hex-input');
                if (newColor) newColor.value = row.newHex;
                if (hexInput) hexInput.value = row.newHex;
            }

            function buildColorMap() {
                const map = new Map();
                state.colorRows.forEach(function (row) {
                    if (row.newHex !== row.origHex) {
                        map.set(row.origHex, row.newHex);
                    }
                });
                return map;
            }

            function replaceColorsInStyle(styleStr, colorMap) {
                if (!styleStr) return styleStr;
                const decls = styleStr.split(';');
                const out = decls.map(function (d) {
                    const idx = d.indexOf(':');
                    if (idx < 0) return d;
                    const prop = d.slice(0, idx).trim().toLowerCase();
                    if (COLOR_ATTRS.indexOf(prop) < 0) return d;
                    const val = d.slice(idx + 1).trim();
                    const n = normalizeColor(val);
                    if (!n || !colorMap.has(n.hex)) return d;
                    const repl = buildColorReplacement(n, colorMap.get(n.hex));
                    return prop + ':' + repl;
                });
                return out.join(';');
            }

            function replaceColorsInCss(cssText, colorMap) {
                if (!cssText) return cssText;
                const re = /(fill|stroke|stop-color|color|flood-color|lighting-color)(\s*:\s*)([^;}]+)/gi;
                return cssText.replace(re, function (full, prop, colon, val) {
                    const trimmed = val.trim();
                    const n = normalizeColor(trimmed);
                    if (!n || !colorMap.has(n.hex)) return full;
                    return prop + colon + buildColorReplacement(n, colorMap.get(n.hex));
                });
            }

            function applyColorChanges(origSvgText, colorMap) {
                const parser = new DOMParser();
                const doc = parser.parseFromString(origSvgText, 'image/svg+xml');
                if (doc.querySelector('parsererror')) return origSvgText;

                doc.querySelectorAll('*').forEach(function (el) {
                    COLOR_ATTRS.forEach(function (attr) {
                        if (el.hasAttribute(attr)) {
                            const val = el.getAttribute(attr);
                            const n = normalizeColor(val);
                            if (n && colorMap.has(n.hex)) {
                                el.setAttribute(attr, buildColorReplacement(n, colorMap.get(n.hex)));
                            }
                        }
                    });
                    if (el.hasAttribute('style')) {
                        const old = el.getAttribute('style');
                        const neu = replaceColorsInStyle(old, colorMap);
                        if (neu !== old) el.setAttribute('style', neu);
                    }
                });

                doc.querySelectorAll('style').forEach(function (sb) {
                    const old = sb.textContent || '';
                    const neu = replaceColorsInCss(old, colorMap);
                    if (neu !== old) sb.textContent = neu;
                });

                return new XMLSerializer().serializeToString(doc);
            }

            let previewFrame = null;
            function updatePreview() {
                if (!state.svgText) return;
                if (previewFrame) cancelAnimationFrame(previewFrame);
                previewFrame = requestAnimationFrame(function () {
                    const colorMap = buildColorMap();
                    const newSvg = colorMap.size === 0
                        ? state.svgText
                        : applyColorChanges(state.svgText, colorMap);
                    state.lastPreviewSvg = newSvg;

                    previewBox.innerHTML = '';
                    const wrap = document.createElement('div');
                    wrap.style.display = 'flex';
                    wrap.style.justifyContent = 'center';
                    wrap.style.width = '100%';
                    wrap.innerHTML = newSvg;
                    const svgEl = wrap.querySelector('svg');
                    if (svgEl) {
                        svgEl.style.maxWidth = '100%';
                        svgEl.style.height = 'auto';
                    }
                    previewBox.appendChild(wrap);
                });
            }

            function doResetAll() {
                state.colorRows.forEach(function (row) {
                    row.newHex = row.origHex;
                });
                renderColorList();
                updatePreview();
                toast(__i18nT('s14'));
            }

            function showMsg(el, msg, type) {
                el.innerHTML = '<span class="' + type + '">' + msg + '</span>';
                setTimeout(function () {
                    if (el.innerHTML === '<span class="' + type + '">' + msg + '</span>') el.innerHTML = '';
                }, 8000);
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function loadFromFile() {
                const file = svgFile.files && svgFile.files[0];
                if (!file) {
                    showMsg(msgTip, __i18nT('s15'), 'error');
                    return;
                }
                const reader = new FileReader();
                reader.onload = function (e) {
                    loadFromText(e.target.result, file.name);
                };
                reader.onerror = function () {
                    showMsg(msgTip, __i18nT('s16'), 'error');
                };
                reader.readAsText(file);
            }

            function loadExample() {
                const radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                switchInput();
                svgText.value = EXAMPLE;
                loadFromText(EXAMPLE, '');
            }

            function copyResult() {
                const text = state.lastPreviewSvg || state.svgText;
                if (!text) {
                    showMsg(resultMsg, __i18nT('s17'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).then(function () {
                        showMsg(resultMsg, __i18nT('s18'), 'success');
                        toast(__i18nT('s19'));
                    }).catch(function () { fallbackCopy(text); });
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
                    showMsg(resultMsg, __i18nT('s20'), 'success');
                    toast(__i18nT('s21'));
                } catch (e) {
                    showMsg(resultMsg, __i18nT('s22'), 'error');
                }
                document.body.removeChild(ta);
            }

            function downloadResult() {
                const text = state.lastPreviewSvg || state.svgText;
                if (!text) {
                    showMsg(resultMsg, __i18nT('s23'), 'error');
                    return;
                }
                let filename = 'recolored.svg';
                if (state.filename) {
                    filename = state.filename.replace(/\.(svg|xml|txt)$/i, '') + '_recolored.svg';
                }
                const blob = new Blob([text], { type: 'image/svg+xml;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = filename;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(resultMsg, __i18nT('s24') + filename, 'success');
                toast(__i18nT('s25'));
            }

            window.switchInput = function () {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    svgFile.disabled = false;
                    svgText.disabled = true;
                    svgText.value = '';
                } else {
                    svgFile.disabled = true;
                    svgFile.value = '';
                    svgText.disabled = false;
                }

                state = {
                    svgText: '', origW: 0, origH: 0,
                    filename: '', colorRows: [], lastPreviewSvg: ''
                };
                colorList.innerHTML = __i18nT('s26');
                colorCount.textContent = __i18nT('s27');
                previewBox.innerHTML = __i18nT('s28');
                previewInfo.textContent = '';
                copyBtn.disabled = true;
                downloadBtn.disabled = true;
                msgTip.innerHTML = '';
                resultMsg.innerHTML = '';
            };

            svgFile.addEventListener('change', function (e) {
                if (!e.target.files || e.target.files.length === 0) return;
                loadFromFile();
            });

            svgText.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    loadFromText(svgText.value, '');
                }
            });

            loadBtn.addEventListener('click', function () {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    if (!svgFile.files || svgFile.files.length === 0) {
                        if (svgText.value.trim()) { loadFromText(svgText.value, ''); return; }
                        showMsg(msgTip, __i18nT('s29'), 'error');
                        return;
                    }
                    loadFromFile();
                } else {
                    loadFromText(svgText.value, '');
                }
            });

            exampleBtn.addEventListener('click', loadExample);
            resetAllBtn.addEventListener('click', doResetAll);
            copyBtn.addEventListener('click', copyResult);
            downloadBtn.addEventListener('click', downloadResult);

            switchInput();
        })();
