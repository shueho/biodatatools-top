/* 004 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["004"] = { zh: {"s1":"<p>执行处理后，所有结果将展示在此处</p>","s2":"<span class=\"error\">❌ 未找到有效SVG文件</span>","s3":"<p>无可用文件</p>","s4":"<span class=\"success\">✅ 读取成功，共 ","s5":" 个SVG文件</span>","s6":"</div>\n                    <div class=\"file-path\">路径：","s7":"<p>选择文件夹或文件后，文件列表将展示在此处</p>","s8":"<p>执行处理后，所有结果将展示在此处</p>","s9":"请先勾选需要下载的文件","s10":"\n                <div class=\"res-card\">\n                    <div class=\"res-title\">一、上色组图：final_color.svg</div>\n                    <img class=\"comp-preview\" src=\"","s11":"\">\n                    <div class=\"res-btn-group\">\n                        <button class=\"btn\" onclick=\"downloadFile(finalColorSvg, 'final_color.svg')\">下载上色组图</button>\n                    </div>\n                </div>\n                ","s12":"\n                <div class=\"res-card\">\n                    <div class=\"res-title\">二、未上色组图：final.svg</div>\n                    <img class=\"comp-preview\" src=\"","s13":"\">\n                    <div class=\"res-btn-group\">\n                        <button class=\"btn\" onclick=\"downloadFile(finalNoColorSvg, 'final.svg')\">下载未上色组图</button>\n                    </div>\n                </div>\n                ","s14":"\n            <div class=\"res-card\">\n                <div class=\"res-title\">三、单tRNA美化结果（可以勾选批量下载）</div>\n                <div class=\"batch-container\">\n                    <div class=\"batch-head\">\n                        <label style=\"display:inline-flex; align-items:center; gap:8px;\"><input type=\"checkbox\" id=\"checkAll\" onchange=\"toggleAll(this)\">全选</label>\n                        <button class=\"btn btn-sm\" onclick=\"downloadBatch()\">批量下载选中项</button>\n                    </div>\n                    <div class=\"batch-scroll\">\n            ","s15":"')\">单独下载</button>\n                </div>\n                ","s16":"')\">单独下载</button>\n                </div>\n                ","s17":"<span class=\"warn\">⏳ 正在处理，请稍候...</span>","s18":"<span class=\"success\">✅ 处理完成</span>"}, en: {"s1":"<p>All results will appear here after processing</p>","s2":"<span class=\"error\">❌ No valid SVG files found</span>","s3":"<p>No files available</p>","s4":"<span class=\"success\">✅ Successfully loaded ","s5":" SVG file(s)</span>","s6":"</div>\n                    <div class=\"file-path\">Path: ","s7":"<p>File list will appear here after folder or file selection</p>","s8":"<p>Results will appear here after processing</p>","s9":"Please select at least one file to download","s10":"\n                <div class=\"res-card\">\n                    <div class=\"res-title\">I. Colored Mosaic: final_color.svg</div>\n                    <img class=\"comp-preview\" src=\"","s11":"\">\n                    <div class=\"res-btn-group\">\n                        <button class=\"btn\" onclick=\"downloadFile(finalColorSvg, 'final_color.svg')\">Download Colored Mosaic</button>\n                    </div>\n                </div>\n                ","s12":"\n                <div class=\"res-card\">\n                    <div class=\"res-title\">II. Uncolored Mosaic: final.svg</div>\n                    <img class=\"comp-preview\" src=\"","s13":"\">\n                    <div class=\"res-btn-group\">\n                        <button class=\"btn\" onclick=\"downloadFile(finalNoColorSvg, 'final.svg')\">Download Uncolored Mosaic</button>\n                    </div>\n                </div>\n                ","s14":"\n            <div class=\"res-card\">\n                <div class=\"res-title\">III. Individual tRNA Beautified Results (check to batch download)</div>\n                <div class=\"batch-container\">\n                    <div class=\"batch-head\">\n                        <label style=\"display:inline-flex; align-items:center; gap:8px;\"><input type=\"checkbox\" id=\"checkAll\" onchange=\"toggleAll(this)\">Select All</label>\n                        <button class=\"btn btn-sm\" onclick=\"downloadBatch()\">Download Selected</button>\n                    </div>\n                    <div class=\"batch-scroll\">\n            ","s15":"')\">Download</button>\n                </div>\n                ","s16":"')\">Download</button>\n                </div>\n                ","s17":"<span class=\"warn\">⏳ Processing, please wait...</span>","s18":"<span class=\"success\">✅ Processing complete</span>"} };
/* 004.Trna_structure_beautifier.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "004");
const folderInput = document.getElementById('folderInput');
        const msgTip = document.getElementById('msgTip');
        const fileListBox = document.getElementById('fileListBox');
        const resTip = document.getElementById('resTip');
        const resultContainer = document.getElementById('resultContainer');
        const runBtn = document.getElementById('runBtn');

        let allSvgFiles = [];
        let singleModifiedList = [];
        let groupSvgList = [];
        let finalNoColorSvg = "";
        let finalColorSvg = "";
        let batchData = [];

        folderInput.addEventListener('change', function(e) {
            const files = Array.from(e.target.files);
            allSvgFiles = [];
            singleModifiedList = [];
            groupSvgList = [];
            finalNoColorSvg = "";
            finalColorSvg = "";
            batchData = [];

            files.forEach(file => {
                const name = file.name.toLowerCase();
                if (name.endsWith('.svg') && !name.startsWith('modified_')) {
                    allSvgFiles.push(file);
                }
            });

            resultContainer.innerHTML = `${__i18nT('s1')}`;
            resTip.innerHTML = "";
            runBtn.disabled = true;

            if (allSvgFiles.length === 0) {
                msgTip.innerHTML = `${__i18nT('s2')}`;
                fileListBox.innerHTML = `${__i18nT('s3')}`;
                return;
            }

            msgTip.innerHTML = `${__i18nT('s4')}${allSvgFiles.length}${__i18nT('s5')}`;
            runBtn.disabled = false;
            renderFileList();
        });

        function renderFileList() {
            let html = `<div class="file-list">`;
            allSvgFiles.forEach(file => {
                html += `
                <div class="file-item">
                    <div class="file-name">${file.name}${__i18nT('s6')}${file.webkitRelativePath || file.name}</div>
                </div>
                `;
            });
            html += `</div>`;
            fileListBox.innerHTML = html;
        }

        function switchInputMode() {
            const mode = document.querySelector('input[name="inputMode"]:checked').value;
            if (mode === 'folder') {
                folderInput.setAttribute('webkitdirectory', '');
            } else {
                folderInput.removeAttribute('webkitdirectory');
            }
            folderInput.multiple = true;
            folderInput.value = '';
            allSvgFiles = [];
            singleModifiedList = [];
            groupSvgList = [];
            finalNoColorSvg = "";
            finalColorSvg = "";
            batchData = [];
            runBtn.disabled = true;
            msgTip.innerHTML = "";
            fileListBox.innerHTML = `${__i18nT('s7')}`;
            resultContainer.innerHTML = `${__i18nT('s8')}`;
            resTip.innerHTML = "";
        }

        function readFileAsync(file) {
            return new Promise(resolve => {
                const r = new FileReader();
                r.onload = e => resolve(e.target.result);
                r.readAsText(file);
            });
        }

        function extractTextInfo(svgStr) {
            const regText = /<text\b[^>]*x="([^"]+)"[^>]*y="([^"]+)"[^>]*>(.*?)<\/text>/g;
            const textList = [];
            let m;
            while ((m = regText.exec(svgStr)) !== null) {
                const x = parseFloat(m[1]);
                const y = parseFloat(m[2]);
                const char = m[3].toUpperCase().replace(/T/g, 'U');
                textList.push([x, y, char]);
            }
            return textList;
        }

        function getPairLines(svgStr, pairColor) {
            const regLine = /<line\b[^>]*x1="([^"]+)"[^>]*y1="([^"]+)"[^>]*x2="([^"]+)"[^>]*y2="([^"]+)"[^>]*>/g;
            let res = "";
            let m;
            while ((m = regLine.exec(svgStr)) !== null) {
                res += `<line x1="${m[1]}" y1="${m[2]}" x2="${m[3]}" y2="${m[4]}" stroke="${pairColor}" stroke-width="1"/>`;
            }
            return res;
        }

        function buildSingleSvgContent(svgStr, baseFill, baseStroke, adjColor, pairColor) {
            const textList = extractTextInfo(svgStr);
            const pairLines = getPairLines(svgStr, pairColor);
            let inner = `<g style="font-family: Times New Roman" transform="translate(-4.6, 4)" id="seq">`;

            for (let i = 0; i < textList.length - 1; i++) {
                const [x1, y1] = textList[i];
                const [x2, y2] = textList[i+1];
                inner += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${adjColor}" stroke-width="1"/>`;
            }
            inner += pairLines;

            for (let i = 0; i < textList.length; i++) {
                const [cx, cy, c] = textList[i];
                inner += `<circle cx="${cx}" cy="${cy}" r="5" fill="${baseFill}" stroke="${baseStroke}" />
<text x="${cx}" y="${cy}" text-anchor="middle" dy="3.33333" font-size="10" fill="black">${c}</text>`;
            }
            inner += `</g>`;
            return inner;
        }

        function modiOneSvg(rawSvg, fileName, scale, baseFill, baseStroke, adjColor, pairColor, nameSize, nameBold, nameItalic) {
            let pureName = fileName.includes('-') ? fileName.split('-')[0] : fileName.split('.')[0];
            const innerContent = buildSingleSvgContent(rawSvg, baseFill, baseStroke, adjColor, pairColor);
            const nameStyle = (nameBold ? ' font-weight="bold"' : '') + (nameItalic ? ' font-style="italic"' : '');
            const head = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<svg xmlns="http://www.w3.org/2000/svg" height="452" width="452">
  <rect style="stroke: none; fill: none" height="452" x="0" y="0" width="452" onclick="click(evt)" />
  <g transform="scale(${scale},${scale}) translate(45,45)">
  <g style="font-family: Times New Roman" id="name">
      <text font-size="${nameSize}"${nameStyle} x="1" y="10">${pureName}</text>
  </g>
  ${innerContent}
  </g>
</svg>`;
            return { name: `modified_${pureName}.svg`, content: head };
        }

        function removeXmlDecl(svg) {
            return svg.replace(/<\?xml[^>]*\?>\s*/gi, '');
        }

        function getSvgSize(svg) {
            const w = svg.match(/width="([^"]+)"/)?.[1] || "452";
            const h = svg.match(/height="([^"]+)"/)?.[1] || "452";
            return { w: parseFloat(w), h: parseFloat(h) };
        }

        function mergeHorizontal(svgArr, gap) {
            let totalW = 0, maxH = 0;
            const list = [];
            svgArr.forEach(s => {
                const noXml = removeXmlDecl(s);
                const size = getSvgSize(noXml);
                list.push({ content: noXml, w: size.w, h: size.h });
                totalW += size.w;
                if (maxH < size.h) maxH = size.h;
            });
            totalW += gap * (list.length - 1);
            let out = `<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${totalW}" height="${maxH}">`;
            let x = 0;
            list.forEach(item => {
                const inner = item.content.replace(/<svg[^>]*>/i, '').replace(/<\/svg>/i, '');
                out += `<g transform="translate(${x},0)">${inner}</g>`;
                x += item.w + gap;
            });
            out += `</svg>`;
            return out;
        }

        function mergeVertical(groupArr, gap) {
            let maxW = 0, totalH = 0;
            const list = [];
            groupArr.forEach(s => {
                const noXml = removeXmlDecl(s);
                const size = getSvgSize(noXml);
                list.push({ content: noXml, w: size.w, h: size.h });
                if (maxW < size.w) maxW = size.w;
                totalH += size.h;
            });
            totalH += gap * (list.length - 1);
            let out = `<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${maxW}" height="${totalH}">`;
            let y = 0;
            list.forEach(item => {
                const inner = item.content.replace(/<svg[^>]*>/i, '').replace(/<\/svg>/i, '');
                out += `<g transform="translate(0,${y})">${inner}</g>`;
                y += item.h + gap;
            });
            out += `</svg>`;
            return out;
        }

        function colorCircle(svg, colorMap) {
            const lines = svg.split('\n');
            let res = "";
            for (let i = 0; i < lines.length; i++) {
                if (lines[i].includes('<circle cx')) {
                    let char = "";
                    for(let j = i+1; j < lines.length; j++){
                        const m = lines[j].match(/([A-Z])<\/text>/);
                        if(m){
                            char = m[1];
                            break;
                        }
                    }
                    if (char && colorMap[char]) {
                        lines[i] = lines[i].replace(/#ffffff|white/gi, colorMap[char]);
                    }
                }
                res += lines[i] + "\n";
            }
            return res;
        }

        function downloadFile(content, fileName) {
            const blob = new Blob([content], { type: "image/svg+xml" });
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(a.href);
        }

        function downloadBatch() {
            const checkList = document.querySelectorAll('.batch-check:checked');
            if(checkList.length === 0) {
                alert(__i18nT('s9'));
                return;
            }
            checkList.forEach(cb => {
                const idx = Number(cb.dataset.idx);
                const item = batchData[idx];
                downloadFile(item.content, item.name);
            });
        }

        function toggleAll(checkAll) {
            const checks = document.querySelectorAll('.batch-check');
            checks.forEach(cb => cb.checked = checkAll.checked);
        }

        function svgToImgSrc(svg) {
            return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
        }

        function renderResultCards() {
            batchData = [];
            let html = `<div class="res-card-list">`;

            if(finalColorSvg){
                html += `${__i18nT('s10')}${svgToImgSrc(finalColorSvg)}${__i18nT('s11')}`;
            }

            if(finalNoColorSvg){
                html += `${__i18nT('s12')}${svgToImgSrc(finalNoColorSvg)}${__i18nT('s13')}`;
            }

            html += `${__i18nT('s14')}`;

            singleModifiedList.forEach((item, idx) => {
                batchData.push(item);
                const dataIdx = batchData.length - 1;
                html += `
                <div class="batch-item">
                    <label style="display:inline-flex; align-items:center; gap:8px;">
                        <input type="checkbox" class="batch-check" data-idx="${dataIdx}">
                        ${item.name}
                    </label>
                    <button class="btn btn-sm" onclick="downloadFile(singleModifiedList[${idx}].content, '${item.name}${__i18nT('s15')}`;
            });

            groupSvgList.forEach((content, idx) => {
                const name = `group_${idx}.svg`;
                batchData.push({name, content});
                const dataIdx = batchData.length - 1;
                html += `
                <div class="batch-item">
                    <label style="display:inline-flex; align-items:center; gap:8px;">
                        <input type="checkbox" class="batch-check" data-idx="${dataIdx}">
                        ${name}
                    </label>
                    <button class="btn btn-sm" onclick="downloadFile(groupSvgList[${idx}], '${name}${__i18nT('s16')}`;
            });

            html += `</div></div></div></div>`;
            resultContainer.innerHTML = html;
        }

        async function runAll() {
            resTip.innerHTML = `${__i18nT('s17')}`;
            singleModifiedList = [];
            groupSvgList = [];
            finalNoColorSvg = "";
            finalColorSvg = "";

            const sizeWeight = parseFloat(document.getElementById('sizeWeight').value);
            const nameSize = parseFloat(document.getElementById('nameSize').value) || 20;
            const nameBold = document.getElementById('nameBold').checked;
            const nameItalic = document.getElementById('nameItalic').checked;
            const perRow = parseInt(document.getElementById('perRow').value);
            const horGap = parseInt(document.getElementById('horGap').value);
            const verGap = parseInt(document.getElementById('verGap').value);
            const pairColor = document.getElementById('pairColor').value;
            const adjColor = document.getElementById('adjColor').value;
            const baseFill = document.getElementById('baseFill').value;
            const baseStroke = document.getElementById('baseStroke').value;
            const cA = document.getElementById('colorA').value;
            const cU = document.getElementById('colorU').value;
            const cG = document.getElementById('colorG').value;
            const cC = document.getElementById('colorC').value;
            const baseColorMap = { A: cA, U: cU, G: cG, C: cC };

            for (const file of allSvgFiles) {
                const raw = await readFileAsync(file);
                const mod = modiOneSvg(raw, file.name, sizeWeight, baseFill, baseStroke, adjColor, pairColor, nameSize, nameBold, nameItalic);
                singleModifiedList.push(mod);
            }

            const pureSvgArr = singleModifiedList.map(item => item.content);
            for (let i = 0; i < pureSvgArr.length; i += perRow) {
                groupSvgList.push(mergeHorizontal(pureSvgArr.slice(i, i + perRow), horGap));
            }

            finalNoColorSvg = mergeVertical(groupSvgList, verGap);
            finalColorSvg = colorCircle(finalNoColorSvg, baseColorMap);

            renderResultCards();
            resTip.innerHTML = `${__i18nT('s18')}`;
        }
