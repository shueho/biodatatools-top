/* 036 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["036"] = { zh: {"s1":"<option value=\"\">请先导入表格</option>","s2":"<option value=\"\">请先导入表格</option>","s3":"列","s4":"列","s5":"✅ 表格已加载","s6":"未加载","s7":"✅ SVG已加载（","s8":" 个节点）","s9":"未加载","s10":"分类: ","s11":" 个","s12":"<span class=\"success\">当前分类列：","s13":"<span class=\"empty-hint\">暂无分类-颜色映射，请检查数据</span>","s14":"0 个","s15":"<span class=\"empty-hint\">请完成前三步后点击“生成结果”</span>","s16":"❌ 表格解析失败，请检查格式","s17":"✅ 表格加载成功","s18":"表格加载成功","s19":"⚠️ 未提取到节点颜色，请检查SVG是否包含 <circle class=\"id_X\"> 和fill属性","s20":"✅ SVG解析成功，提取 ","s21":" 个节点颜色","s22":"SVG解析成功","s23":"没有可加载的分类，请先导入数据","s24":"✅ 已加载 ","s25":" 个分类","s26":"0 个","s27":"已清空","s28":"请先输入要展示的分类","s29":"以下分类未找到颜色: ","s30":"没有有效的分类可显示","s31":"请先导入原始SVG","s32":"原始SVG格式无效","s33":"图例","s34":"大小: ","s35":" 字符","s36":"（已合并）","s37":"✅ 图例已注入","s38":"✅ 图例预览生成","s39":"图例已注入","s40":"图例预览生成","s41":"请先导入表格和SVG数据","s42":"请先生成图例","s43":"请允许弹出窗口","s44":"✅ 完整结果已在新窗口打开","s45":"请先生成图例","s46":"✅ SVG已导出","s47":"SVG已导出","s48":"请先生成图例","s49":"✅ SVG已复制到剪贴板","s50":"SVG已复制","s51":"✅ SVG已复制到剪贴板","s52":"SVG已复制","s53":"❌ 复制失败，请手动复制","s54":"未加载","s55":"未加载","s56":"<span class=\"empty-hint\">请完成前三步后点击“生成结果”</span>"}, en: {"s1":"<option value=\"\">Please import table first</option>","s2":"<option value=\"\">Please import table first</option>","s3":"Col ","s4":"Col ","s5":"✅ Table loaded","s6":"Not loaded","s7":"✅ SVG loaded (","s8":" nodes)","s9":"Not loaded","s10":"Categories: ","s11":"","s12":"<span class=\"success\">Current classification column: ","s13":"<span class=\"empty-hint\">No category-color mapping yet</span>","s14":"0","s15":"<span class=\"empty-hint\">Complete steps 1-3 and click \"Generate Result\"</span>","s16":"❌ Failed to parse table, check format","s17":"✅ Table loaded successfully","s18":"Table loaded","s19":"⚠️ No node colors found, check if SVG contains <circle class=\"id_X\"> and fill","s20":"✅ SVG parsed, extracted ","s21":" node colors","s22":"SVG parsed","s23":"No categories to load, import data first","s24":"✅ Loaded ","s25":" categories","s26":"0","s27":"Cleared","s28":"Please enter categories to display","s29":"Categories not found: ","s30":"No valid categories to display","s31":"Please import the original SVG first","s32":"Invalid original SVG format","s33":"Legend","s34":" size: ","s35":" chars","s36":" (merged)","s37":"✅ Legend injected","s38":"✅ Legend preview generated","s39":"Legend injected","s40":"Legend preview generated","s41":"Please import table and SVG data first","s42":"Please generate the result first","s43":"Please allow pop-up windows","s44":"✅ Full result opened in new window","s45":"Please generate the result first","s46":"✅ SVG exported","s47":"SVG exported","s48":"Please generate the result first","s49":"✅ SVG copied to clipboard","s50":"SVG copied","s51":"✅ SVG copied to clipboard","s52":"SVG copied","s53":"❌ Copy failed, please copy manually","s54":"Not loaded","s55":"Not loaded","s56":"<span class=\"empty-hint\">Complete steps 1-3 and click \"Generate Result\"</span>"} };
window.__SITE_I18N_FMT = window.__SITE_I18N_FMT || {};
window.__SITE_I18N_FMT["036"] = {"f1":{"zh":"{{0}} 个","en":"{{0}}"},"f2":{"zh":"{{0}} 个","en":"{{0}}"},"f3":{"zh":"{{0}} 个","en":"{{0}}"}};
/* 036.Gephi_legend_generator.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "036");
(function() {
            'use strict';

            const tableFileInput = document.getElementById('tableFileInput');
            const tableTextInput = document.getElementById('tableTextInput');
            const tableMsg = document.getElementById('tableMsg');
            const tableStat = document.getElementById('tableStat');

            const svgFileInput = document.getElementById('svgFileInput');
            const svgTextInput = document.getElementById('svgTextInput');
            const svgMsg = document.getElementById('svgMsg');
            const svgStat = document.getElementById('svgStat');

            const classColSelect = document.getElementById('classColSelect');
            const classColMsg = document.getElementById('classColMsg');
            const labelColSelect = document.getElementById('labelColSelect');

            const legendTitle = document.getElementById('legendTitle');
            const colsPerRow = document.getElementById('colsPerRow');
            const circleRadius = document.getElementById('circleRadius');
            const circleStroke = document.getElementById('circleStroke');
            const fontFamily = document.getElementById('fontFamily');
            const fontSize = document.getElementById('fontSize');
            const scaleFactor = document.getElementById('scaleFactor');

            const horizGap = document.getElementById('horizGap');
            const vertGap = document.getElementById('vertGap');

            const taxaListText = document.getElementById('taxaListText');
            const loadAllTaxaBtn = document.getElementById('loadAllTaxaBtn');
            const clearTaxaBtn = document.getElementById('clearTaxaBtn');
            const taxaCount = document.getElementById('taxaCount');
            const taxaMsg = document.getElementById('taxaMsg');
            const colorPreviewGrid = document.getElementById('colorPreviewGrid');

            const showCorrelation = document.getElementById('showCorrelation');
            const corrTitle = document.getElementById('corrTitle');
            const corrLayout = document.getElementById('corrLayout');
            const posColor = document.getElementById('posColor');
            const negColor = document.getElementById('negColor');
            const corrLineWidth = document.getElementById('corrLineWidth');
            const posLabel = document.getElementById('posLabel');
            const negLabel = document.getElementById('negLabel');

            const injectSvg = document.getElementById('injectSvg');
            const addLabels = document.getElementById('addLabels');
            const labelIdList = document.getElementById('labelIdList');
            const labelIdWrap = document.getElementById('labelIdWrap');
            const offsetX = document.getElementById('offsetX');
            const offsetY = document.getElementById('offsetY');

            const generateBtn = document.getElementById('generateBtn');
            const previewFullBtn = document.getElementById('previewFullBtn');
            const genMsg = document.getElementById('genMsg');
            const previewWrap = document.getElementById('previewWrap');
            const previewInfo = document.getElementById('previewInfo');
            const exportSvgBtn = document.getElementById('exportSvgBtn');
            const copySvgBtn = document.getElementById('copySvgBtn');
            const exportMsg = document.getElementById('exportMsg');

            addLabels.addEventListener('change', function() {
                labelIdWrap.style.display = this.checked ? 'block' : 'none';
            });

            let headerRow = [];
            let dataRows = [];
            let classColIndex = -1;
            let labelColIndex = -1;
            let nodeColorMap = {};
            let taxonColorMap = {};
            let currentSvgString = '';
            let originalSvgText = '';

            function showMsg(el, msg, type) {
                el.innerHTML = `<span class="${type}">${msg}</span>`;
                setTimeout(() => { if (el.innerHTML === `<span class="${type}">${msg}</span>`) el.innerHTML = ''; }, 5000);
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function escapeHtml(str) {
                if (!str) return '';
                return String(str).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' } [
                    m
                ] || m));
            }

            function getDelimiter(text) {
                const lines = text.split(/\r?\n/).filter(l => l.trim());
                if (lines.length === 0) return '\t';
                const first = lines[0];
                if (first.includes('\t')) return '\t';
                if (first.includes(',')) return ',';
                if (first.includes(';')) return ';';
                return '\t';
            }

            function parseTable(text) {
                const delim = getDelimiter(text);
                const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
                if (lines.length < 2) return null;
                const rows = lines.map(line => line.split(delim).map(cell => cell.trim()));
                const maxLen = Math.max(...rows.map(r => r.length));
                rows.forEach(r => { while (r.length < maxLen) r.push(''); });
                return { header: rows[0], rows: rows.slice(1) };
            }

            function parseSvgColors(svgText) {
                const parser = new DOMParser();
                const doc = parser.parseFromString(svgText, 'image/svg+xml');
                const nodes = doc.querySelectorAll('#nodes circle');
                const map = {};
                nodes.forEach(circle => {
                    const cls = circle.getAttribute('class') || '';
                    const match = cls.match(/id_(\d+)/);
                    if (match) {
                        const id = match[1];
                        const fill = circle.getAttribute('fill') || '';
                        if (fill && fill.startsWith('#')) {
                            map[id] = fill;
                        }
                    }
                });
                return { doc, map };
            }

            function buildTaxonColorMap(tableRows, header, colIdx, nodeColorMap) {
                const taxonMap = {};
                const idIdx = 0;
                for (const row of tableRows) {
                    if (row.length <= Math.max(idIdx, colIdx)) continue;
                    const id = row[idIdx].trim();
                    const taxon = row[colIdx].trim();
                    if (!id || !taxon) continue;
                    const color = nodeColorMap[id];
                    if (color) {
                        if (!taxonMap[taxon]) taxonMap[taxon] = [];
                        taxonMap[taxon].push(color);
                    }
                }
                const result = {};
                for (const [taxon, colors] of Object.entries(taxonMap)) {
                    if (colors.length === 0) continue;
                    const freq = {};
                    let maxCount = 0;
                    let dominant = colors[0];
                    for (const c of colors) {
                        freq[c] = (freq[c] || 0) + 1;
                        if (freq[c] > maxCount) { maxCount = freq[c];
                            dominant = c; }
                    }
                    result[taxon] = dominant;
                }
                return result;
            }

            function updateClassColSelect() {
                classColSelect.innerHTML = '';
                labelColSelect.innerHTML = '';
                if (!headerRow || headerRow.length === 0) {
                    classColSelect.innerHTML = __i18nT('s1');
                    labelColSelect.innerHTML = __i18nT('s2');
                    classColMsg.innerHTML = '';
                    return;
                }
                headerRow.forEach((h, idx) => {
                    const opt = document.createElement('option');
                    opt.value = idx;
                    opt.textContent = `${idx}: ${h || __i18nT('s3') + (idx+1)}`;
                    classColSelect.appendChild(opt);
                    const opt2 = document.createElement('option');
                    opt2.value = idx;
                    opt2.textContent = `${idx}: ${h || __i18nT('s4') + (idx+1)}`;
                    labelColSelect.appendChild(opt2);
                });
                if (headerRow.length > 3) {
                    classColSelect.value = 3;
                } else if (headerRow.length > 1) {
                    classColSelect.value = 1;
                } else {
                    classColSelect.value = 0;
                }
                if (headerRow.length > 1) {
                    labelColSelect.value = 1;
                } else {
                    labelColSelect.value = 0;
                }
                classColMsg.innerHTML = '';
                onClassColChange();
            }

            function onClassColChange() {
                classColIndex = parseInt(classColSelect.value);
                if (!isNaN(classColIndex) && headerRow[classColIndex]) {} else { classColIndex = -1; }
                if (Object.keys(nodeColorMap).length > 0 && dataRows.length > 0 && classColIndex >= 0) {
                    taxonColorMap = buildTaxonColorMap(dataRows, headerRow, classColIndex, nodeColorMap);
                    updateColorPreview();
                    updateTaxaListFromAll();
                } else {
                    taxonColorMap = {};
                    updateColorPreview();
                }
                updateStats();
            }

            function updateStats() {
                const nodeCount = Object.keys(nodeColorMap).length;
                const taxonCount = Object.keys(taxonColorMap).length;
                if (tableStat) tableStat.innerHTML = dataRows.length > 0 ? __i18nT('s5') : __i18nT('s6');
                if (svgStat) svgStat.innerHTML = nodeCount > 0 ? `${__i18nT('s7')}${nodeCount}${__i18nT('s8')}` : __i18nT('s9');
                taxaCount.textContent = `${__i18nT('s10')}${taxonCount}${__i18nT('s11')}`;
                if (classColIndex >= 0 && headerRow[classColIndex]) {
                    classColMsg.innerHTML = `${__i18nT('s12')}${headerRow[classColIndex]}</span>`;
                } else {
                    classColMsg.innerHTML = '';
                }
            }

            function updateColorPreview() {
                colorPreviewGrid.innerHTML = '';
                const entries = Object.entries(taxonColorMap);
                if (entries.length === 0) {
                    colorPreviewGrid.innerHTML = __i18nT('s13');
                    return;
                }
                entries.sort((a, b) => a[0].localeCompare(b[0]));
                for (const [taxon, color] of entries) {
                    const div = document.createElement('span');
                    div.className = 'color-preview-item';
                    div.style.display = 'inline-flex';
                    div.style.alignItems = 'center';
                    div.style.gap = '6px';
                    div.style.marginRight = '12px';
                    div.innerHTML =
                        `<span style="display:inline-block; width:18px; height:18px; border-radius:50%; background:${color}; border:1px solid #ccc;"></span><span>${escapeHtml(taxon)}</span>`;
                    colorPreviewGrid.appendChild(div);
                }
            }

            function updateTaxaListFromAll() {
                const taxa = Object.keys(taxonColorMap).sort();
                if (taxa.length === 0) {
                    taxaListText.value = '';
                    taxaCount.textContent = __i18nT('s14');
                    return;
                }
                taxaListText.value = taxa.join('\n');
                taxaCount.textContent = window.SITE_I18N.f('036','f3',[taxa.length]);
            }

            function getTaxaList() {
                const text = taxaListText.value;
                return text.split(/\r?\n/).map(s => s.trim()).filter(s => s !== '');
            }

            window.switchTableInput = function() {
                const mode = document.querySelector('input[name="tableInputMode"]:checked').value;
                if (mode === 'file') {
                    tableFileInput.disabled = false;
                    tableTextInput.disabled = true;
                    tableTextInput.value = '';
                } else {
                    tableFileInput.disabled = true;
                    tableFileInput.value = '';
                    tableTextInput.disabled = false;
                }
                headerRow = [];
                dataRows = [];
                taxonColorMap = {};
                updateClassColSelect();
                updateStats();
                clearPreviews();
            };

            window.switchSvgInput = function() {
                const mode = document.querySelector('input[name="svgInputMode"]:checked').value;
                if (mode === 'file') {
                    svgFileInput.disabled = false;
                    svgTextInput.disabled = true;
                    svgTextInput.value = '';
                } else {
                    svgFileInput.disabled = true;
                    svgFileInput.value = '';
                    svgTextInput.disabled = false;
                }
                nodeColorMap = {};
                taxonColorMap = {};
                originalSvgText = '';
                updateStats();
                clearPreviews();
            };

            function clearPreviews() {
                previewWrap.innerHTML = __i18nT('s15');
                exportSvgBtn.disabled = true;
                copySvgBtn.disabled = true;
                currentSvgString = '';
                previewInfo.innerHTML = '';
            }

            function loadTableFromText(text) {
                const result = parseTable(text);
                if (!result) {
                    showMsg(tableMsg, __i18nT('s16'), 'error');
                    return;
                }
                headerRow = result.header;
                dataRows = result.rows;
                updateClassColSelect();
                showMsg(tableMsg, __i18nT('s17'), 'success');
                toast(__i18nT('s18'));
                if (Object.keys(nodeColorMap).length > 0 && classColIndex >= 0) {
                    taxonColorMap = buildTaxonColorMap(dataRows, headerRow, classColIndex, nodeColorMap);
                    updateColorPreview();
                    updateTaxaListFromAll();
                }
                updateStats();
            }

            function loadSvgFromText(text) {
                const result = parseSvgColors(text);
                if (Object.keys(result.map).length === 0) {
                    showMsg(svgMsg, __i18nT('s19'), 'warn');
                    return;
                }
                nodeColorMap = result.map;
                originalSvgText = text;
                showMsg(svgMsg, `${__i18nT('s20')}${Object.keys(nodeColorMap).length}${__i18nT('s21')}`, 'success');
                toast(__i18nT('s22'));
                if (dataRows.length > 0 && classColIndex >= 0) {
                    taxonColorMap = buildTaxonColorMap(dataRows, headerRow, classColIndex, nodeColorMap);
                    updateColorPreview();
                    updateTaxaListFromAll();
                }
                updateStats();
            }

            tableFileInput.addEventListener('change', (e) => {
                if (e.target.files.length === 0) return;
                const file = e.target.files[0];
                const reader = new FileReader();
                reader.onload = (ev) => {
                    tableTextInput.value = ev.target.result;
                    loadTableFromText(ev.target.result);
                };
                reader.readAsText(file);
                tableFileInput.value = '';
            });

            tableTextInput.addEventListener('input', () => {
                clearTimeout(window._tableTextTimer);
                window._tableTextTimer = setTimeout(() => {
                    const text = tableTextInput.value;
                    if (text.trim()) loadTableFromText(text);
                }, 300);
            });

            svgFileInput.addEventListener('change', (e) => {
                if (e.target.files.length === 0) return;
                const file = e.target.files[0];
                const reader = new FileReader();
                reader.onload = (ev) => {
                    svgTextInput.value = ev.target.result;
                    loadSvgFromText(ev.target.result);
                };
                reader.readAsText(file);
                svgFileInput.value = '';
            });

            svgTextInput.addEventListener('input', () => {
                clearTimeout(window._svgTextTimer);
                window._svgTextTimer = setTimeout(() => {
                    const text = svgTextInput.value;
                    if (text.trim()) loadSvgFromText(text);
                }, 300);
            });

            classColSelect.addEventListener('change', onClassColChange);

            loadAllTaxaBtn.addEventListener('click', () => {
                const taxa = Object.keys(taxonColorMap).sort();
                if (taxa.length === 0) {
                    showMsg(taxaMsg, __i18nT('s23'), 'warn');
                    return;
                }
                taxaListText.value = taxa.join('\n');
                taxaCount.textContent = window.SITE_I18N.f('036','f2',[taxa.length]);
                showMsg(taxaMsg, `${__i18nT('s24')}${taxa.length}${__i18nT('s25')}`, 'success');
            });

            clearTaxaBtn.addEventListener('click', () => {
                taxaListText.value = '';
                taxaCount.textContent = __i18nT('s26');
                showMsg(taxaMsg, __i18nT('s27'), 'info');
            });

            taxaListText.addEventListener('input', () => {
                const lines = getTaxaList();
                taxaCount.textContent = window.SITE_I18N.f('036','f1',[lines.length]);
            });

            function generateLegendSvg(onlyLegend) {
                const taxa = getTaxaList();
                if (taxa.length === 0) {
                    showMsg(genMsg, __i18nT('s28'), 'error');
                    return null;
                }
                const validTaxa = [];
                const missing = [];
                for (const t of taxa) {
                    if (taxonColorMap[t]) {
                        validTaxa.push(t);
                    } else {
                        missing.push(t);
                    }
                }
                if (missing.length > 0) {
                    showMsg(genMsg, `${__i18nT('s29')}${missing.join(', ')}`, 'warn');
                }
                if (validTaxa.length === 0) {
                    showMsg(genMsg, __i18nT('s30'), 'error');
                    return null;
                }

                const scale = parseFloat(scaleFactor.value) || 1.0;
                const title = legendTitle.value.trim() || 'Legend';
                const cols = parseInt(colsPerRow.value) || 4;
                const radius = (parseInt(circleRadius.value) || 10) * scale;
                const strokeColor = circleStroke.value || '#333333';
                const fontFam = fontFamily.value || 'Times New Roman';
                const fSize = (parseInt(fontSize.value) || 16) * scale;
                const hGap = (parseInt(horizGap.value) || 20) * scale;
                const vGap = (parseInt(vertGap.value) || 8) * scale;
                const showCorr = showCorrelation.checked;
                const corrTitleText = corrTitle.value.trim() || 'Correlation';
                const layout = corrLayout.value;
                const posColorVal = posColor.value || '#EE7993';
                const negColorVal = negColor.value || '#3FB17D';
                const lineWidth = (parseInt(corrLineWidth.value) || 3) * scale;
                const posLabelText = posLabel.value.trim() || 'Positive';
                const negLabelText = negLabel.value.trim() || 'Negative';

                const labelGap = 8 * scale;
                const itemHeight = radius * 2 + 8 * scale;
                const textHeight = fSize * 1.4;
                const baseRowHeight = Math.max(itemHeight, textHeight) + vGap;
                const maxTextWidth = validTaxa.reduce((max, t) => Math.max(max, t.length * fSize * 0.55), 0);
                const itemWidth = radius * 2 + labelGap + maxTextWidth + hGap;

                let totalItems = validTaxa.length;
                let extraRows = 0;
                let corrLineLength = 40 * scale;
                if (showCorr) {
                    const corrTextWidth = Math.max(posLabelText.length, negLabelText.length, corrTitleText.length) * fSize *
                    0.55;
                    corrLineLength = Math.max(30 * scale, corrTextWidth * 0.8);
                    if (layout === 'vertical') {
                        extraRows = 3;
                    } else {
                        extraRows = 2;
                    }
                }
                const totalRows = Math.ceil(totalItems / cols) + extraRows;
                const svgWidth = Math.max(400 * scale, cols * (itemWidth + 10 * scale) + 40 * scale);
                const svgHeight = 40 * scale + totalRows * baseRowHeight + 40 * scale;

                let svg = '';
                if (!onlyLegend) {
                    svg +=
                        `<svg xmlns="http://www.w3.org/2000/svg" width="${svgWidth}" height="${svgHeight}" style="background:#ffffff;font-family:${fontFam},serif;">\n`;
                    svg += `<rect width="100%" height="100%" fill="#ffffff"/>\n`;
                }

                svg +=
                    `<text x="${20*scale}" y="${28*scale}" font-size="${(parseInt(fontSize.value)||16)*scale+4*scale}" font-weight="bold" fill="#1f4068" font-family="${fontFam},serif">${escapeHtml(title)}</text>\n`;

                let yPos = 48 * scale;
                let xPos = 20 * scale;
                let itemIdx = 0;
                for (const taxon of validTaxa) {
                    const color = taxonColorMap[taxon];
                    const cx = xPos + radius;
                    const cy = yPos + radius;
                    svg +=
                        `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="${color}" stroke="${strokeColor}" stroke-width="${1.5*scale}"/>\n`;
                    svg +=
                        `<text x="${cx + radius + labelGap}" y="${cy + fSize * 0.35}" font-size="${fSize}" fill="#222" font-family="${fontFam},serif">${escapeHtml(taxon)}</text>\n`;
                    itemIdx++;
                    if (itemIdx % cols === 0) {
                        xPos = 20 * scale;
                        yPos += baseRowHeight;
                    } else {
                        xPos += itemWidth + 10 * scale;
                    }
                }
                if (showCorr && itemIdx % cols !== 0) {
                    yPos += baseRowHeight;
                    xPos = 20 * scale;
                } else if (showCorr && itemIdx % cols === 0 && itemIdx > 0) {
                    xPos = 20 * scale;
                    yPos += baseRowHeight;
                }

                if (showCorr) {
                    const titleY = yPos + fSize * 0.8;
                    svg +=
                        `<text x="${20*scale}" y="${titleY}" font-size="${(parseInt(fontSize.value)||16)*scale+4*scale}" font-weight="bold" fill="#1f4068" font-family="${fontFam},serif">${escapeHtml(corrTitleText)}</text>\n`;
                    yPos += baseRowHeight;

                    if (layout === 'vertical') {
                        const posY = yPos + radius;
                        svg +=
                            `<line x1="${20*scale}" y1="${posY}" x2="${20*scale + corrLineLength}" y2="${posY}" stroke="${posColorVal}" stroke-width="${lineWidth}" stroke-linecap="round"/>\n`;
                        svg +=
                            `<text x="${20*scale + corrLineLength + labelGap}" y="${posY + fSize * 0.35}" font-size="${fSize}" fill="#222" font-family="${fontFam},serif">${escapeHtml(posLabelText)}</text>\n`;
                        yPos += baseRowHeight;
                        const negY = yPos + radius;
                        svg +=
                            `<line x1="${20*scale}" y1="${negY}" x2="${20*scale + corrLineLength}" y2="${negY}" stroke="${negColorVal}" stroke-width="${lineWidth}" stroke-linecap="round"/>\n`;
                        svg +=
                            `<text x="${20*scale + corrLineLength + labelGap}" y="${negY + fSize * 0.35}" font-size="${fSize}" fill="#222" font-family="${fontFam},serif">${escapeHtml(negLabelText)}</text>\n`;
                    } else {
                        const posY = yPos + radius;
                        svg +=
                            `<line x1="${20*scale}" y1="${posY}" x2="${20*scale + corrLineLength}" y2="${posY}" stroke="${posColorVal}" stroke-width="${lineWidth}" stroke-linecap="round"/>\n`;
                        svg +=
                            `<text x="${20*scale + corrLineLength + labelGap}" y="${posY + fSize * 0.35}" font-size="${fSize}" fill="#222" font-family="${fontFam},serif">${escapeHtml(posLabelText)}</text>\n`;
                        const negX = 20 * scale + corrLineLength + labelGap + posLabelText.length * fSize * 0.55 + hGap;
                        const negY = yPos + radius;
                        svg +=
                            `<line x1="${negX}" y1="${negY}" x2="${negX + corrLineLength}" y2="${negY}" stroke="${negColorVal}" stroke-width="${lineWidth}" stroke-linecap="round"/>\n`;
                        svg +=
                            `<text x="${negX + corrLineLength + labelGap}" y="${negY + fSize * 0.35}" font-size="${fSize}" fill="#222" font-family="${fontFam},serif">${escapeHtml(negLabelText)}</text>\n`;
                    }
                }

                if (!onlyLegend) {
                    svg += '</svg>';
                }
                return svg;
            }

            function generateFinalSvg(doInject) {
                const inject = doInject !== undefined ? doInject : injectSvg.checked;
                const offsetXVal = parseInt(offsetX.value) || 10;
                const offsetYVal = parseInt(offsetY.value) || 10;
                const addLabelsFlag = addLabels.checked;
                const labelColIdx = parseInt(labelColSelect.value);

                if (inject) {
                    if (!originalSvgText) {
                        showMsg(genMsg, __i18nT('s31'), 'error');
                        return null;
                    }
                    const legendContent = generateLegendSvg(true);
                    if (!legendContent) return null;

                    const parser = new DOMParser();
                    const doc = parser.parseFromString(originalSvgText, 'image/svg+xml');
                    const svgRoot = doc.querySelector('svg');
                    if (!svgRoot) {
                        showMsg(genMsg, __i18nT('s32'), 'error');
                        return null;
                    }

                    let viewBoxMinX = 0,
                        viewBoxMinY = 0,
                        viewBoxWidth = 0,
                        viewBoxHeight = 0;
                    const viewBoxAttr = svgRoot.getAttribute('viewBox');
                    if (viewBoxAttr) {
                        const parts = viewBoxAttr.split(/\s+/).map(Number);
                        if (parts.length === 4) {
                            viewBoxMinX = parts[0];
                            viewBoxMinY = parts[1];
                            viewBoxWidth = parts[2];
                            viewBoxHeight = parts[3];
                        }
                    }
                    if (!viewBoxWidth || !viewBoxHeight) {
                        viewBoxWidth = parseFloat(svgRoot.getAttribute('width')) || 800;
                        viewBoxHeight = parseFloat(svgRoot.getAttribute('height')) || 600;
                    }

                    const tempSvg = generateLegendSvg(false);
                    if (!tempSvg) return null;
                    const tempDoc = parser.parseFromString(tempSvg, 'image/svg+xml');
                    const tempRoot = tempDoc.querySelector('svg');
                    const legendWidth = parseFloat(tempRoot.getAttribute('width')) || 400;
                    const legendHeight = parseFloat(tempRoot.getAttribute('height')) || 200;

                    const posX = viewBoxMinX + offsetXVal;
                    const posY = viewBoxMinY + viewBoxHeight + offsetYVal;

                    const g = doc.createElementNS('http://www.w3.org/2000/svg', 'g');
                    g.setAttribute('transform', `translate(${posX}, ${posY})`);

                    const children = tempRoot.children;
                    for (let i = 0; i < children.length; i++) {
                        const child = children[i];
                        if (child.tagName === 'rect' && child.getAttribute('fill') === '#ffffff') {
                            continue;
                        }
                        g.appendChild(child.cloneNode(true));
                    }
                    svgRoot.appendChild(g);

                    if (addLabelsFlag && dataRows.length > 0 && labelColIdx >= 0 && labelColIdx < headerRow.length) {
                        const idLabelMap = {};
                        const idIdx = 0;
                        for (const row of dataRows) {
                            if (row.length > Math.max(idIdx, labelColIdx)) {
                                const id = row[idIdx].trim();
                                const label = row[labelColIdx].trim();
                                if (id && label) {
                                    idLabelMap[id] = label;
                                }
                            }
                        }

                        const idListText = labelIdList.value.trim();
                        let specifiedIds = null;
                        if (idListText) {
                            specifiedIds = new Set();
                            idListText.split(/\r?\n/).forEach(s => {
                                s = s.trim();
                                if (!s) return;
                                if (/^\d+$/.test(s)) {
                                    specifiedIds.add(s);
                                } else if (/^id_\d+$/i.test(s)) {
                                    specifiedIds.add(s.replace(/^id_/i, ''));
                                } else {
                                    specifiedIds.add(s);
                                }
                            });
                        }

                        const scale = parseFloat(scaleFactor.value) || 1.0;
                        const labelFontSize = (12 * scale) + 'px';
                        const circles = doc.querySelectorAll('#nodes circle');
                        circles.forEach(circle => {
                            const cls = circle.getAttribute('class') || '';
                            const match = cls.match(/id_(\d+)/);
                            if (match) {
                                const id = match[1];
                                if (specifiedIds && !specifiedIds.has(id)) {
                                    return;
                                }
                                if (idLabelMap[id]) {
                                    const cx = circle.getAttribute('cx');
                                    const cy = circle.getAttribute('cy');
                                    if (cx && cy) {
                                        const text = doc.createElementNS('http://www.w3.org/2000/svg',
                                        'text');
                                        text.setAttribute('x', cx);
                                        text.setAttribute('y', cy);
                                        text.setAttribute('text-anchor', 'middle');
                                        text.setAttribute('dy', '0.35em');
                                        text.setAttribute('font-size', labelFontSize);
                                        text.setAttribute('font-family', fontFamily.value || 'Times New Roman');
                                        text.setAttribute('fill', '#000000');
                                        text.textContent = idLabelMap[id];
                                        circle.parentNode.insertBefore(text, circle.nextSibling);
                                    }
                                }
                            }
                        });
                    }

                    const newWidth = Math.max(viewBoxWidth, legendWidth + posX - viewBoxMinX);
                    const newHeight = Math.max(viewBoxHeight, legendHeight + posY - viewBoxMinY);
                    if (viewBoxAttr) {
                        svgRoot.setAttribute('viewBox', `${viewBoxMinX} ${viewBoxMinY} ${newWidth} ${newHeight}`);
                    } else {
                        svgRoot.setAttribute('width', newWidth);
                        svgRoot.setAttribute('height', newHeight);
                    }

                    const serializer = new XMLSerializer();
                    let mergedSvg = serializer.serializeToString(doc);
                    mergedSvg = mergedSvg.replace(/<\?xml[^>]*\?>\s*/, '');
                    return mergedSvg;
                } else {
                    return generateLegendSvg(false);
                }
            }

            function renderPreview(svgString, isInjected) {
                previewWrap.innerHTML = svgString;
                currentSvgString = svgString;
                exportSvgBtn.disabled = false;
                copySvgBtn.disabled = false;
                previewInfo.innerHTML = `${__i18nT('s33')}${isInjected ? __i18nT('s36') : ''}${__i18nT('s34')}${svgString.length}${__i18nT('s35')}`;
                showMsg(genMsg, isInjected ? __i18nT('s37') : __i18nT('s38'), 'success');
                toast(isInjected ? __i18nT('s39') : __i18nT('s40'));
            }

            generateBtn.addEventListener('click', () => {
                if (Object.keys(taxonColorMap).length === 0) {
                    showMsg(genMsg, __i18nT('s41'), 'error');
                    return;
                }
                const svg = generateFinalSvg(injectSvg.checked);
                if (svg) renderPreview(svg, injectSvg.checked);
            });

            previewFullBtn.addEventListener('click', () => {
                if (!currentSvgString) {
                    showMsg(exportMsg, __i18nT('s42'), 'error');
                    return;
                }
                const win = window.open('', '_blank');
                if (!win) {
                    showMsg(exportMsg, __i18nT('s43'), 'warn');
                    return;
                }
                win.document.write(currentSvgString);
                win.document.close();
                win.focus();
                showMsg(exportMsg, __i18nT('s44'), 'success');
            });

            exportSvgBtn.addEventListener('click', () => {
                if (!currentSvgString) {
                    showMsg(exportMsg, __i18nT('s45'), 'error');
                    return;
                }
                const blob = new Blob([currentSvgString], { type: 'image/svg+xml;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'legend.svg';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(exportMsg, __i18nT('s46'), 'success');
                toast(__i18nT('s47'));
            });

            copySvgBtn.addEventListener('click', () => {
                if (!currentSvgString) {
                    showMsg(exportMsg, __i18nT('s48'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(currentSvgString).then(() => {
                        showMsg(exportMsg, __i18nT('s49'), 'success');
                        toast(__i18nT('s50'));
                    }).catch(() => {
                        fallbackCopy(currentSvgString);
                    });
                } else {
                    fallbackCopy(currentSvgString);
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
                    showMsg(exportMsg, __i18nT('s51'), 'success');
                    toast(__i18nT('s52'));
                } catch (e) {
                    showMsg(exportMsg, __i18nT('s53'), 'error');
                }
                document.body.removeChild(ta);
            }

            tableFileInput.disabled = false;
            tableTextInput.disabled = true;
            svgFileInput.disabled = false;
            svgTextInput.disabled = true;
            if (tableStat) tableStat.innerHTML = __i18nT('s54');
            if (svgStat) svgStat.innerHTML = __i18nT('s55');
            previewWrap.innerHTML = __i18nT('s56');
            exportSvgBtn.disabled = true;
            copySvgBtn.disabled = true;
            labelIdWrap.style.display = 'none';
            updateClassColSelect();
        })();
