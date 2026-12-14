
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["037"] = { zh: {"s1":"未找到有效的SVG文件","s2":"文件 ","s3":" 解析失败，已跳过","s4":"成功加载 ","s5":" 个SVG文件","s6":"加载 ","s7":" 个SVG文件","s8":"解析SVG失败:","s9":">上移</button>\n                                <button class=\"btn-sm\" onclick=\"moveFile(","s10":">下移</button>\n                                <button class=\"btn-sm btn-del\" onclick=\"removeFile(","s11":")\">删除</button>\n                            </div>\n                        </div>\n                    ","s14":"请先添加SVG文件","s15":"总尺寸：","s16":"，共 ","s17":" 个SVG","s18":"✅ 合并完成","s19":"合并完成","s20":"请先生成合并结果","s21":"✅ 下载成功","s22":"已下载 merged_svg.svg","s23":"请先生成合并结果","s24":"✅ 已复制SVG源码到剪贴板","s25":"已复制","s26":"✅ 已复制SVG源码","s27":"已复制","s28":"❌ 复制失败，请手动复制"}, en: {"s1":"No valid SVG files found","s2":"File ","s3":" parsing failed, skipped","s4":"Successfully loaded ","s5":" SVG files","s6":"Loaded ","s7":" SVG files","s8":"SVG parsing failed:","s9":">Move Up</button>\n                                <button class=\"btn-sm\" onclick=\"moveFile(","s10":">Move Down</button>\n                                <button class=\"btn-sm btn-del\" onclick=\"removeFile(","s11":")\">Delete</button>\n                            </div>\n                        </div>\n                    ","s14":"Please add SVG files first","s15":"Total size: ","s16":", ","s17":" SVGs merged","s18":"✅ Merge completed","s19":"Merge completed","s20":"Please generate the merged result first","s21":"✅ Download successful","s22":"Downloaded merged_svg.svg","s23":"Please generate the merged result first","s24":"✅ SVG source copied to clipboard","s25":"Copied","s26":"✅ SVG source copied","s27":"Copied","s28":"❌ Copy failed, please copy manually"} };

const __i18nT = window.SITE_I18N.t.bind(null, "037");
(function() {
            'use strict';

            const fileInput = document.getElementById('fileInput');
            const folderInput = document.getElementById('folderInput');
            const fileInputWrap = document.getElementById('fileInputWrap');
            const folderInputWrap = document.getElementById('folderInputWrap');
            const msgTip = document.getElementById('msgTip');
            const fileListWrap = document.getElementById('fileListWrap');
            const fileList = document.getElementById('fileList');
            const clearFilesBtn = document.getElementById('clearFilesBtn');
            const mergeBtn = document.getElementById('mergeBtn');
            const mergeMsg = document.getElementById('mergeMsg');
            const colsPerRow = document.getElementById('colsPerRow');
            const horizGap = document.getElementById('horizGap');
            const vertGap = document.getElementById('vertGap');
            const scaleFactor = document.getElementById('scaleFactor');
            const stripExt = document.getElementById('stripExt');
            const previewArea = document.getElementById('previewArea');
            const emptyPreview = document.getElementById('emptyPreview');
            const previewContainer = document.getElementById('previewContainer');
            const previewInfo = document.getElementById('previewInfo');
            const downloadBtn = document.getElementById('downloadBtn');
            const copySvgBtn = document.getElementById('copySvgBtn');
            const resultMsg = document.getElementById('resultMsg');

            let svgFiles = [];           
            let mergedSvgString = '';

            window.switchInputMode = function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'files') {
                    fileInputWrap.style.display = 'block';
                    folderInputWrap.style.display = 'none';
                    fileInput.disabled = false;
                    folderInput.disabled = true;
                } else {
                    fileInputWrap.style.display = 'none';
                    folderInputWrap.style.display = 'block';
                    fileInput.disabled = true;
                    folderInput.disabled = false;
                }
                svgFiles = [];
                updateFileListUI();
                clearResults();
                msgTip.innerHTML = '';
                mergeMsg.innerHTML = '';
            };

            function processFiles(files) {
                const validFiles = Array.from(files).filter(f => f.name.toLowerCase().endsWith('.svg'));
                if (validFiles.length === 0) {
                    showMsg(msgTip, __i18nT('s1'), 'error');
                    return;
                }
                let loaded = 0;
                const total = validFiles.length;
                for (const file of validFiles) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        const content = e.target.result;
                        const svgInfo = parseSvg(content, file.name);
                        if (svgInfo) {
                            svgFiles.push({
                                name: file.name,
                                content: content,
                                doc: svgInfo.doc,
                                viewBox: svgInfo.viewBox,
                                width: svgInfo.width,
                                height: svgInfo.height,
                            });
                        } else {
                            showMsg(msgTip, `${__i18nT('s2')}${file.name}${__i18nT('s3')}`, 'warn');
                        }
                        loaded++;
                        if (loaded === total) {
                            updateFileListUI();
                            autoScale();
                            showMsg(msgTip, `${__i18nT('s4')}${svgFiles.length}${__i18nT('s5')}`, 'success');
                            window.showToast(`${__i18nT('s6')}${svgFiles.length}${__i18nT('s7')}`);
                            mergeBtn.disabled = false;
                        }
                    };
                    reader.readAsText(file);
                }
            }

            function autoScale() {
                let maxW = 0;
                let maxH = 0;
                for (const f of svgFiles) {
                    if (f.width > maxW) maxW = f.width;
                    if (f.height > maxH) maxH = f.height;
                }
                if (maxW <= 0 || maxH <= 0) return;
                const target = 400;
                const s = Math.min(target / maxW, target / maxH, 3);
                scaleFactor.value = Math.max(0.1, Math.round(s * 100) / 100);
            }

            function measureBBox(svg) {
                try {
                    const tmp = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
                    tmp.setAttribute('style', 'position:absolute;left:-99999px;top:0;width:1000px;height:1000px;visibility:hidden;overflow:visible');
                    const vb = svg.getAttribute('viewBox');
                    if (vb) tmp.setAttribute('viewBox', vb);
                    const wAttr = svg.getAttribute('width');
                    const hAttr = svg.getAttribute('height');
                    if (wAttr) tmp.setAttribute('width', wAttr);
                    if (hAttr) tmp.setAttribute('height', hAttr);
                    for (const child of svg.childNodes) {
                        if (child.nodeType === 1) tmp.appendChild(child.cloneNode(true));
                    }
                    document.body.appendChild(tmp);
                    let box = null;
                    try { box = tmp.getBBox(); } catch (e) { box = null; }
                    document.body.removeChild(tmp);
                    return box;
                } catch (e) {
                    return null;
                }
            }

            function parseSvg(content, filename) {
                try {
                    const parser = new DOMParser();
                    const doc = parser.parseFromString(content, 'image/svg+xml');
                    const svg = doc.querySelector('svg');
                    if (!svg) return null;

                    let x0 = 0;
                    let y0 = 0;
                    let width = parseFloat(svg.getAttribute('width'));
                    let height = parseFloat(svg.getAttribute('height'));

                    const viewBoxAttr = svg.getAttribute('viewBox');
                    if (viewBoxAttr) {
                        const parts = viewBoxAttr.trim().split(/[\s,]+/).map(Number);
                        if (parts.length === 4 && parts.every(n => !isNaN(n)) && parts[2] > 0 && parts[3] > 0) {
                            x0 = parts[0];
                            y0 = parts[1];
                            width = parts[2];
                            height = parts[3];
                        }
                    }
                    if (!(width > 0) || !(height > 0)) {
                        width = 400;
                        height = 400;
                    }

                    const box = measureBBox(svg);
                    if (box && box.width > 0 && box.height > 0) {
                        const nx0 = Math.min(x0, box.x);
                        const ny0 = Math.min(y0, box.y);
                        const nx1 = Math.max(x0 + width, box.x + box.width);
                        const ny1 = Math.max(y0 + height, box.y + box.height);
                        x0 = nx0;
                        y0 = ny0;
                        width = nx1 - nx0;
                        height = ny1 - ny0;
                    }

                    return {
                        doc: doc,
                        viewBox: `${x0} ${y0} ${width} ${height}`,
                        width: width,
                        height: height
                    };
                } catch (e) {
                    console.warn(__i18nT('s8'), filename, e);
                    return null;
                }
            }

            function updateFileListUI() {
                if (svgFiles.length === 0) {
                    fileListWrap.style.display = 'none';
                    mergeBtn.disabled = true;
                    return;
                }
                fileListWrap.style.display = 'block';
                let html = '';
                svgFiles.forEach((file, idx) => {
                    html += `
                        <div class="file-item" data-index="${idx}">
                            <span class="index">${idx+1}</span>
                            <span class="file-name">${escapeHtml(file.name)}</span>
                            <span style="font-size:0.85rem; color:#6c757d;">(${file.width}×${file.height})</span>
                            <div class="controls">
                                <button class="btn-sm" onclick="moveFile(${idx}, -1)" ${idx===0?'disabled':''}${__i18nT('s9')}${idx}, 1)" ${idx===svgFiles.length-1?'disabled':''}${__i18nT('s10')}${idx}${__i18nT('s11')}`;
                });
                fileList.innerHTML = html;
                mergeBtn.disabled = false;
            }

            window.moveFile = function(idx, delta) {
                const newIdx = idx + delta;
                if (newIdx < 0 || newIdx >= svgFiles.length) return;
                [svgFiles[idx], svgFiles[newIdx]] = [svgFiles[newIdx], svgFiles[idx]];
                updateFileListUI();
                clearResults();
            };

            window.removeFile = function(idx) {
                svgFiles.splice(idx, 1);
                updateFileListUI();
                clearResults();
                if (svgFiles.length === 0) {
                    mergeBtn.disabled = true;
                }
            };

            clearFilesBtn.addEventListener('click', function() {
                svgFiles = [];
                updateFileListUI();
                clearResults();
                mergeBtn.disabled = true;
                fileInput.value = '';
                folderInput.value = '';
                msgTip.innerHTML = '';
                mergeMsg.innerHTML = '';
            });

            fileInput.addEventListener('change', function(e) {
                const files = e.target.files;
                if (files.length === 0) return;
                processFiles(files);
                this.value = '';
            });

            folderInput.addEventListener('change', function(e) {
                const files = e.target.files;
                if (files.length === 0) return;
                processFiles(files);
                this.value = '';
            });

            mergeBtn.addEventListener('click', function() {
                if (svgFiles.length === 0) {
                    showMsg(mergeMsg, __i18nT('s14'), 'error');
                    return;
                }
                const cols = parseInt(colsPerRow.value) || 4;
                const hGap = parseInt(horizGap.value) || 20;
                const vGap = parseInt(vertGap.value) || 20;
                const scale = parseFloat(scaleFactor.value) || 1.0;

                const items = svgFiles.map(f => ({
                    name: f.name,
                    width: f.width * scale,
                    height: f.height * scale,
                    doc: f.doc,
                    viewBox: f.viewBox,
                    origWidth: f.width,
                    origHeight: f.height,
                }));

                const total = items.length;
                const rows = Math.ceil(total / cols);
                const rowItems = [];
                for (let r = 0; r < rows; r++) {
                    const start = r * cols;
                    const end = Math.min(start + cols, total);
                    rowItems.push(items.slice(start, end));
                }

                let totalWidth = 0;
                let totalHeight = 0;
                const rowHeights = [];
                const rowWidths = [];
                for (const row of rowItems) {
                    let rowW = 0;
                    let rowH = 0;
                    for (const item of row) {
                        rowW += item.width;
                        if (item.height > rowH) rowH = item.height;
                    }
                    rowW += (row.length - 1) * hGap;
                    rowWidths.push(rowW);
                    rowHeights.push(rowH);
                    if (rowW > totalWidth) totalWidth = rowW;
                }
                totalHeight = rowHeights.reduce((a, b) => a + b, 0) + (rows - 1) * vGap;

                const pad = 20;
                const canvasWidth = totalWidth + pad * 2;
                const canvasHeight = totalHeight + pad * 2;
                const svgNS = 'http://www.w3.org/2000/svg';
                const svgRoot = document.createElementNS(svgNS, 'svg');
                svgRoot.setAttribute('xmlns', svgNS);
                svgRoot.setAttribute('width', canvasWidth);
                svgRoot.setAttribute('height', canvasHeight);
                svgRoot.setAttribute('viewBox', `0 0 ${canvasWidth} ${canvasHeight}`);
                const bg = document.createElementNS(svgNS, 'rect');
                bg.setAttribute('width', '100%');
                bg.setAttribute('height', '100%');
                bg.setAttribute('fill', '#ffffff');
                svgRoot.appendChild(bg);

                let yPos = pad;
                for (let r = 0; r < rowItems.length; r++) {
                    const row = rowItems[r];
                    const rowH = rowHeights[r];
                    let xPos = pad;
                    for (const item of row) {
                        const g = document.createElementNS(svgNS, 'g');
                        g.setAttribute('transform', `translate(${xPos}, ${yPos})`);

                        const label = document.createElementNS(svgNS, 'text');
                        label.setAttribute('x', (4 * scale).toFixed(2));
                        label.setAttribute('y', (18 * scale).toFixed(2));
                        label.setAttribute('font-family', 'Times New Roman');
                        label.setAttribute('font-weight', 'bold');
                        label.setAttribute('fill', '#000000');
                        label.setAttribute('font-size', (16 * scale).toFixed(2));
                        label.textContent = stripExt.checked ? item.name.replace(/\.svg$/i, '') : item.name;
                        g.appendChild(label);

                        const contentG = document.createElementNS(svgNS, 'g');
                        contentG.setAttribute('transform', `scale(${scale})`);

                        const innerSvg = document.createElementNS(svgNS, 'svg');
                        innerSvg.setAttribute('viewBox', item.viewBox);
                        innerSvg.setAttribute('width', item.origWidth);
                        innerSvg.setAttribute('height', item.origHeight);
                        innerSvg.setAttribute('overflow', 'visible');

                        const originalSvg = item.doc.querySelector('svg');
                        if (originalSvg) {
                            const children = originalSvg.childNodes;
                            for (const child of children) {
                                if (child.nodeType === 1) {
                                    innerSvg.appendChild(child.cloneNode(true));
                                }
                            }
                        }

                        contentG.appendChild(innerSvg);
                        g.appendChild(contentG);
                        svgRoot.appendChild(g);

                        xPos += item.width + hGap;
                    }
                    yPos += rowH + vGap;
                }

                const serializer = new XMLSerializer();
                let svgString = serializer.serializeToString(svgRoot);
                svgString = '<?xml version="1.0" encoding="UTF-8" standalone="no"?>\n' + svgString;
                mergedSvgString = svgString;

                previewContainer.innerHTML = svgString;
                previewArea.style.display = 'block';
                emptyPreview.style.display = 'none';
                previewInfo.textContent = `${__i18nT('s15')}${canvasWidth.toFixed(0)} × ${canvasHeight.toFixed(0)}${__i18nT('s16')}${total}${__i18nT('s17')}`;
                downloadBtn.disabled = false;
                copySvgBtn.disabled = false;
                showMsg(mergeMsg, __i18nT('s18'), 'success');
                window.showToast(__i18nT('s19'));
            });

            downloadBtn.addEventListener('click', function() {
                if (!mergedSvgString) {
                    showMsg(resultMsg, __i18nT('s20'), 'error');
                    return;
                }
                const blob = new Blob([mergedSvgString], { type: 'image/svg+xml;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'merged_svg.svg';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(resultMsg, __i18nT('s21'), 'success');
                window.showToast(__i18nT('s22'));
            });

            copySvgBtn.addEventListener('click', function() {
                if (!mergedSvgString) {
                    showMsg(resultMsg, __i18nT('s23'), 'error');
                    return;
                }
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(mergedSvgString).then(() => {
                        showMsg(resultMsg, __i18nT('s24'), 'success');
                        window.showToast(__i18nT('s25'));
                    }).catch(() => {
                        fallbackCopy(mergedSvgString);
                    });
                } else {
                    fallbackCopy(mergedSvgString);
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
                    showMsg(resultMsg, __i18nT('s26'), 'success');
                    window.showToast(__i18nT('s27'));
                } catch (e) {
                    showMsg(resultMsg, __i18nT('s28'), 'error');
                }
                document.body.removeChild(ta);
            }

            function showMsg(el, msg, type) {
                el.innerHTML = `<span class="${type}">${msg}</span>`;
                setTimeout(() => { if (el.innerHTML === `<span class="${type}">${msg}</span>`) el.innerHTML = ''; }, 5000);
            }

            function escapeHtml(str) {
                if (!str) return '';
                return str.replace(/[&<>"]/g, function(m) {
                    if (m === '&') return '&amp;';
                    if (m === '<') return '&lt;';
                    if (m === '>') return '&gt;';
                    if (m === '"') return '&quot;';
                    return m;
                });
            }

            function clearResults() {
                previewArea.style.display = 'none';
                emptyPreview.style.display = 'block';
                previewContainer.innerHTML = '';
                previewInfo.textContent = '';
                downloadBtn.disabled = true;
                copySvgBtn.disabled = true;
                mergedSvgString = '';
                resultMsg.innerHTML = '';
                mergeMsg.innerHTML = '';
            }

            window.switchInputMode();
            mergeBtn.disabled = true;
            clearResults();

        })();
