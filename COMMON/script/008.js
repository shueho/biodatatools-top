/* 008 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["008"] = { zh: {"s1":"单字母tRNA","s2":"窄正体","s3":"带编号tRNA","s4":"窄正体旋转","s5":"长蛋白/rRNA","s6":"宽斜体","s7":"短蛋白","s8":"窄斜体旋转","s9":"宽矩形(W1)","s10":"窄矩形(W2)","s11":"旋转-90°","s12":"预设类型 ","s13":" 颜色已更新","s14":">窄矩形</option>\n                    <option value=\"wide\" ","s15":">宽矩形</option>\n                </select>\n                <select class=\"custom-font\" data-id=\"","s16":">正体</option>\n                    <option value=\"italic\" ","s17":">斜体</option>\n                </select>\n                <select class=\"custom-rotate\" data-id=\"","s18":">不旋转</option>\n                    <option value=\"true\" ","s19":">旋转-90°</option>\n                </select>\n                <input type=\"color\" class=\"custom-color\" data-id=\"","s20":"\">删除</button>\n            ","s21":"自定义类型已删除","s22":"新类型","s23":"新类型已添加，请在第三步为基因分配","s24":"<div class=\"empty-tip\">暂无基因，请先导入文件</div>","s25":" (预设)","s26":" (自定义)","s27":"预设","s28":"自定义","s29":" 类型已更新","s30":"请先导入基因文件","s31":"已按规则自动分配（cox1, cox2, nad1 等为类型3宽斜体）","s32":"请先加载基因文件","s33":"SVG 生成成功","s34":"绘图出错：","s35":"✅ SVG已导出","s36":"✅ SVG已导出","s37":"内容为空","s38":"无有效数据","s39":"加载完成：基因排布 ","s40":" 个，基因 ","s41":" 个","s42":"请选择文件","s43":"请粘贴内容","s44":"等待生成..."}, en: {"s1":"Single‑letter tRNA","s2":"narrow upright","s3":"Numbered tRNA","s4":"narrow rotated","s5":"Long protein / rRNA","s6":"wide italic","s7":"Short protein","s8":"narrow italic rotated","s9":"wide (W1)","s10":"narrow (W2)","s11":"rotated -90°","s12":"Preset type \"","s13":"\" color updated","s14":">Narrow</option>\n                    <option value=\"wide\" ","s15":">Wide</option>\n                </select>\n                <select class=\"custom-font\" data-id=\"","s16":">Upright</option>\n                    <option value=\"italic\" ","s17":">Italic</option>\n                </select>\n                <select class=\"custom-rotate\" data-id=\"","s18":">Not rotated</option>\n                    <option value=\"true\" ","s19":">Rotated -90°</option>\n                </select>\n                <input type=\"color\" class=\"custom-color\" data-id=\"","s20":"\">Delete</button>\n            ","s21":"Custom type deleted","s22":"New Type ","s23":"New type added. Assign it to genes in Step 3.","s24":"<div class=\"empty-tip\">No genes found. Please import a file first.</div>","s25":" (preset)","s26":" (custom)","s27":"preset","s28":"custom","s29":" type updated","s30":"Please import a gene file first","s31":"Auto‑assignment complete (cox1, cox2, nad1 → Type 3 wide italic)","s32":"Please load a gene file first","s33":"SVG generated successfully","s34":"Error drawing: ","s35":"✅ SVG exported","s36":"✅ SVG exported","s37":"Content is empty","s38":"No valid data found","s39":"Loaded: ","s40":" strain(s), ","s41":" gene(s)","s42":"Please select a file","s43":"Please paste content","s44":"Waiting for generation..."} };
/* 008.Visualize_gene_arrangement.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "008");
let parsedRows = [];
    let uniqueGeneNames = new Set();   
    let geneTypeMap = new Map();       
    
    const presetStyles = {
        "1": { name: __i18nT('s1'), widthMode: "narrow", fontStyle: "normal", rotate: false, defaultColor: "#C3D899", desc: __i18nT('s2') },
        "2": { name: __i18nT('s3'), widthMode: "narrow", fontStyle: "normal", rotate: true, defaultColor: "#C3D899", desc: __i18nT('s4') },
        "3": { name: __i18nT('s5'), widthMode: "wide", fontStyle: "italic", rotate: false, defaultColor: "#8FB5E4", desc: __i18nT('s6') },
        "4": { name: __i18nT('s7'), widthMode: "narrow", fontStyle: "italic", rotate: true, defaultColor: "#8064A0", desc: __i18nT('s8') }
    };
    let userColors = { "1": "#C3D899", "2": "#C3D899", "3": "#8FB5E4", "4": "#8064A0" };
    let customTypes = [];
    let nextCustomId = 1;
    
    function showMessage(msg, type) {
        const div = document.getElementById("msgTip");
        div.innerHTML = `<span class="${type}">${msg}</span>`;
        setTimeout(() => div.innerHTML = "", 4000);
        if (window.showToast) window.showToast(msg);
    }
    function escapeHtml(str) { return str.replace(/[&<>]/g, m => m==='&'?'&amp;':m==='<'?'&lt;':'&gt;'); }
    
    function parseGeneToken(token) {
        let hasMinus = false, hasColon = false, hasExclam = false;
        let geneName = token;
        for (let i=0; i<token.length; i++) {
            const ch = token[i];
            if (ch === '-') hasMinus = true;
            else if (ch === ':') hasColon = true;
            else if (ch === '!') hasExclam = true;
            else if (ch === ' ') continue;
            else { geneName = token.substring(i).trim().replace(/\s/g, ''); break; }
        }
        if (geneName === token && (hasMinus||hasColon||hasExclam)) geneName = "";
        return { name: geneName, hasMinus, hasColon, hasExclam };
    }
    
    function parseGeneFile(content) {
        const lines = content.split(/\r?\n/);
        const rows = [];
        const genesSet = new Set();   
        for (let line of lines) {
            line = line.trim();
            if (!line) continue;
            const parts = line.split(/\t/);
            if (parts.length === 0) continue;
            const firstCol = parts[0];
            if (firstCol.startsWith('#')) {
                rows.push({ type: 'header', label: firstCol.substring(1).trim() });
                continue;
            }
            const strainName = firstCol;
            const geneTokens = parts.slice(1);
            const genes = [];
            for (let token of geneTokens) {
                token = token.trim();
                if (!token) continue;
                const parsed = parseGeneToken(token);
                if (parsed.name === "" && (parsed.hasMinus||parsed.hasColon||parsed.hasExclam)) continue;
                if (parsed.name) {
                    if (!parsed.hasExclam) genesSet.add(parsed.name);
                }
                genes.push(parsed);
            }
            rows.push({ type: 'strain', name: strainName, genes: genes });
        }
        return { rows, uniqueGenes: genesSet };
    }
    
    function getPresetTypeByGeneName(geneName) {
        const up = geneName.toUpperCase();
        if (/^[A-Z]$/.test(geneName) && !/^[BZX]$/i.test(geneName)) return "1";
        if (/(nad|cox|atp|cytb|cob|rrn)/i.test(up)) return "3";
        if (/\d/.test(geneName)) return "2";
        if (/^(rrnS|rrnL)$/i.test(up)) return "2";
        if (/^atp8$/i.test(up)) return "4";
        if (geneName.length >= 4) return "3";
        return "1";
    }
    
    function getAllTypes() {
        let types = [];
        for (let [id, style] of Object.entries(presetStyles)) types.push({ id, name: style.name, style });
        for (let ct of customTypes) types.push({ id: ct.id, name: ct.name, style: ct });
        return types;
    }
    
    function getTypeStyle(typeId) {
        if (presetStyles[typeId]) return { ...presetStyles[typeId], color: userColors[typeId] || presetStyles[typeId].defaultColor };
        const cust = customTypes.find(c => c.id === typeId);
        if (cust) return { ...cust, color: cust.color };
        return { ...presetStyles["3"], color: userColors["3"] };
    }
    
    function renderPresetTypes() {
        const container = document.getElementById("presetTypesContainer");
        container.innerHTML = "";
        for (let [tid, style] of Object.entries(presetStyles)) {
            const card = document.createElement('div');
            card.className = "type-card";
            card.style.borderTop = `4px solid ${userColors[tid]}`;
            card.innerHTML = `
                <h4>${style.name}</h4>
                <div><input type="color" data-type="${tid}" class="preset-color" value="${userColors[tid]}" style="width:50px; height:35px;"></div>
                <div class="desc">${style.desc} | ${style.widthMode==='wide'?__i18nT('s9'):__i18nT('s10')} ${style.rotate?__i18nT('s11'):''}</div>
            `;
            container.appendChild(card);
        }
        document.querySelectorAll('.preset-color').forEach(inp => {
            inp.addEventListener('change', (e) => {
                const tid = inp.dataset.type;
                userColors[tid] = inp.value;
                showMessage(`${__i18nT('s12')}${presetStyles[tid].name}${__i18nT('s13')}`, "success");
            });
        });
    }
    
    function renderCustomTypes() {
        const container = document.getElementById("customTypesList");
        container.innerHTML = "";
        for (let ct of customTypes) {
            const div = document.createElement('div');
            div.className = "custom-item";
            div.innerHTML = `
                <input type="text" class="custom-name" data-id="${ct.id}" value="${escapeHtml(ct.name)}" style="width:100px;">
                <select class="custom-width" data-id="${ct.id}">
                    <option value="narrow" ${ct.widthMode==='narrow'?'selected':''}${__i18nT('s14')}${ct.widthMode==='wide'?'selected':''}${__i18nT('s15')}${ct.id}">
                    <option value="normal" ${ct.fontStyle==='normal'?'selected':''}${__i18nT('s16')}${ct.fontStyle==='italic'?'selected':''}${__i18nT('s17')}${ct.id}">
                    <option value="false" ${!ct.rotate?'selected':''}${__i18nT('s18')}${ct.rotate?'selected':''}${__i18nT('s19')}${ct.id}" value="${ct.color}" style="width:45px;">
                <button class="btn btn-sm delete-custom" data-id="${ct.id}${__i18nT('s20')}`;
            container.appendChild(div);
        }
        document.querySelectorAll('.custom-name').forEach(inp => inp.addEventListener('change', (e) => {
            const id = inp.dataset.id;
            const c = customTypes.find(c=>c.id===id);
            if(c) c.name = inp.value;
            renderGeneAssignList();
        }));
        document.querySelectorAll('.custom-width').forEach(sel => sel.addEventListener('change', (e) => {
            const id = sel.dataset.id;
            const c = customTypes.find(c=>c.id===id);
            if(c) c.widthMode = sel.value;
            renderGeneAssignList();
        }));
        document.querySelectorAll('.custom-font').forEach(sel => sel.addEventListener('change', (e) => {
            const id = sel.dataset.id;
            const c = customTypes.find(c=>c.id===id);
            if(c) c.fontStyle = sel.value;
            renderGeneAssignList();
        }));
        document.querySelectorAll('.custom-rotate').forEach(sel => sel.addEventListener('change', (e) => {
            const id = sel.dataset.id;
            const c = customTypes.find(c=>c.id===id);
            if(c) c.rotate = sel.value === 'true';
            renderGeneAssignList();
        }));
        document.querySelectorAll('.custom-color').forEach(inp => inp.addEventListener('change', (e) => {
            const id = inp.dataset.id;
            const c = customTypes.find(c=>c.id===id);
            if(c) c.color = inp.value;
            renderGeneAssignList();
        }));
        document.querySelectorAll('.delete-custom').forEach(btn => btn.addEventListener('click', (e) => {
            const id = btn.dataset.id;
            customTypes = customTypes.filter(c=>c.id !== id);
            for(let [gene, tid] of geneTypeMap.entries()) if(tid === id) geneTypeMap.set(gene, "3");
            renderCustomTypes();
            renderGeneAssignList();
            showMessage(__i18nT('s21'), "success");
        }));
    }
    
    function addCustomType() {
        const newId = `cust_${Date.now()}_${nextCustomId++}`;
        customTypes.push({ id: newId, name: `${__i18nT('s22')}${customTypes.length+1}`, widthMode: "narrow", fontStyle: "normal", rotate: false, color: "#AAAAAA" });
        renderCustomTypes();
        renderGeneAssignList();
        showMessage(__i18nT('s23'), "success");
    }
    
    function renderGeneAssignList() {
        const container = document.getElementById("geneAssignList");
        if (uniqueGeneNames.size === 0) {
            container.innerHTML = __i18nT('s24');
            return;
        }
        const sorted = Array.from(uniqueGeneNames).sort();
        container.innerHTML = "";
        const allTypes = getAllTypes();
        for (let gene of sorted) {
            const curType = geneTypeMap.get(gene) || "3";
            const row = document.createElement('div');
            row.className = "gene-assign-row";
            let opts = "";
            for (let t of allTypes) {
                let label = t.name + (presetStyles[t.id] ? __i18nT('s25') : __i18nT('s26'));
                opts += `<option value="${t.id}" ${curType===t.id?'selected':''}>${escapeHtml(label)}</option>`;
            }
            row.innerHTML = `<div><strong>${escapeHtml(gene)}</strong></div><div><select class="gene-type-select" data-gene="${gene}">${opts}</select></div><div class="badge">${presetStyles[curType] ? __i18nT('s27') : __i18nT('s28')}</div>`;
            container.appendChild(row);
        }
        document.querySelectorAll('.gene-type-select').forEach(sel => {
            sel.addEventListener('change', (e) => {
                const gene = sel.dataset.gene;
                geneTypeMap.set(gene, sel.value);
                renderGeneAssignList();
                showMessage(`${gene}${__i18nT('s29')}`, "success");
            });
        });
    }
    
    function autoAssignByRule() {
        if (uniqueGeneNames.size === 0) { showMessage(__i18nT('s30'), "error"); return; }
        for (let g of uniqueGeneNames) geneTypeMap.set(g, getPresetTypeByGeneName(g));
        renderGeneAssignList();
        showMessage(__i18nT('s31'), "success");
    }
    function resetToDefault() { autoAssignByRule(); }
    
    function generateMissingGeneSVG(geneObj, x, y, params) {
        const { H, gap_g } = params;
        const geneName = geneObj.name;
        const nameLen = geneName.length;
        // 横线位于 y+H 处（矩形下边缘），宽度按字符数*13
        const lineX1 = x;
        const lineX2 = x + nameLen * 13;
        const lineElem = `<line x1="${lineX1}" y1="${y+H}" x2="${lineX2}" y2="${y+H}" stroke="black" stroke-width="1" />`;
        // 文本位置：根据正负链偏移
        const offsetY = (geneObj.hasMinus ? 0.5 : -0.5) * 20;
        const textY = y + H + offsetY;
        const textX = x + (nameLen * 13) / 2;
        const textElem = `<text x="${textX}" y="${textY}" font-size="20" font-family="Times New Roman" font-weight="bold" dy="0.35em" fill="blue" text-anchor="middle" font-style="normal" >${escapeHtml(geneName)}</text>`;
        const usedWidth = nameLen * 13 + gap_g;
        return { svg: lineElem + "\n" + textElem, width: usedWidth };
    }
    
    function generateNormalGeneSVG(geneObj, x, y, params) {
        const { H, W1, W2 } = params;
        const geneName = geneObj.name;
        const typeId = geneTypeMap.get(geneName) || "3";
        const style = getTypeStyle(typeId);
        const isColonSpecial = geneObj.hasColon;
        const fillColor = isColonSpecial ? "#FFFFFF" : style.color;
        const dash = isColonSpecial ? "5,1" : "none";
        const width = (style.widthMode === 'wide') ? W1 : W2;
        const fontSize = (typeId === '2' || typeId === '4') ? 15 : 20;
        const fontStyle = style.fontStyle;
        const textX = x + width/2;
        const textY = y + H/2;
        let transformAttr = "";
        if (style.rotate) transformAttr = ` transform="rotate(-90, ${textX}, ${textY})"`;
        const rect = `<rect x="${x}" y="${y}" width="${width}" height="${H}" fill="${fillColor}" stroke="black" stroke-width="1" stroke-dasharray="${dash}" rx="2" ry="2"/>`;
        const text = `<text x="${textX}" y="${textY}" font-size="${fontSize}" font-family="Times New Roman" dy="0.35em" text-anchor="middle" font-weight="bold" font-style="${fontStyle}" fill="#000000"${transformAttr}>${escapeHtml(geneName)}</text>`;
        return { svg: rect + "\n" + text, width: width };
    }
    
    function generateGeneListSVG(genes, startY, params) {
        let curX = params.startX;
        let parts = [];
        for (let g of genes) {
            const yOff = g.hasMinus ? params.H : 0;   
            const rectY = startY + yOff;
            if (g.hasExclam) {
                const { svg, width } = generateMissingGeneSVG(g, curX, startY, params);
                parts.push(svg);
                curX += width;
            } else {
                const { svg, width } = generateNormalGeneSVG(g, curX, rectY, params);
                parts.push(svg);
                curX += width + params.gap_g;
            }
        }
        return { svg: parts.join('\n'), finalX: curX };
    }
    
    function renderFullSVG(rows, params) {
        const BASE_X = params.startX, BASE_Y = params.startY;
        let svg = [], curY = BASE_Y, maxX = BASE_X;
        for (let row of rows) {
            if (row.type === 'header') {
                svg.push(`<text x="${BASE_X}" y="${curY+8}" font-size="30" font-family="Times New Roman" dy="0.35em" text-anchor="start" font-weight="bold" font-style="normal">${escapeHtml(row.label)}</text>`);
                curY += params.H * 6 / 5;
                continue;
            }
            svg.push(`<text x="${BASE_X}" y="${curY+8}" font-size="25" font-family="Times New Roman" dy="0.35em" text-anchor="start" font-style="italic">${escapeHtml(row.name)}</text>`);
            curY += params.H * 6 / 5;
            if (row.genes.length) {
                const { svg: gsvg, finalX } = generateGeneListSVG(row.genes, curY, params);
                svg.push(gsvg);
                if (finalX > maxX) maxX = finalX;
            }
            curY += params.H * 2 + params.gap_y;
        }
        const viewW = Math.max(maxX + 150, 1000), viewH = Math.max(curY + params.H + 50, 600);
        return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 ${viewW} ${viewH}" style="background:white; font-family:'Times New Roman',serif;">${svg.join('\n')}</svg>`;
    }
    
    function drawGeneMap() {
        if (!parsedRows.length) { showMessage(__i18nT('s32'), "error"); return; }
        const params = {
            H: parseInt(document.getElementById("paramH").value) || 30,
            W1: parseInt(document.getElementById("paramW1").value) || 60,
            W2: parseInt(document.getElementById("paramW2").value) || 20,
            gap_g: parseInt(document.getElementById("paramGapG").value) || 2,
            gap_y: parseInt(document.getElementById("paramGapY").value) || 20,
            startX: parseInt(document.getElementById("paramStartX").value) || 80,
            startY: parseInt(document.getElementById("paramStartY").value) || 80
        };
        try {
            const svgStr = renderFullSVG(parsedRows, params);
            document.getElementById("svgPreview").innerHTML = svgStr;
            window.currentSvgString = svgStr;
            document.getElementById("downloadSvgBtn").disabled = false;
            showMessage(__i18nT('s33'), "success");
        } catch(e) { showMessage(__i18nT('s34')+e.message, "error"); }
    }
    
    function downloadSvg() {
        if (!window.currentSvgString) return;
        const blob = new Blob([window.currentSvgString], {type:"image/svg+xml"});
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = "gene_arrangement.svg";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        if (window.showToast) window.showToast(__i18nT('s35'));
        else alert(__i18nT('s36'));
    }
    
    function loadFromContent(content) {
        if (!content.trim()) { showMessage(__i18nT('s37'),"error"); return; }
        const { rows, uniqueGenes } = parseGeneFile(content);
        if (rows.length === 0) { showMessage(__i18nT('s38'),"error"); return; }
        parsedRows = rows;
        uniqueGeneNames = uniqueGenes;
        geneTypeMap.clear();
        for (let g of uniqueGeneNames) geneTypeMap.set(g, getPresetTypeByGeneName(g));
        renderGeneAssignList();
        showMessage(`${__i18nT('s39')}${rows.filter(r=>r.type==='strain').length}${__i18nT('s40')}${uniqueGeneNames.size}${__i18nT('s41')}`, "success");
    }
    
    function loadGeneFile() {
        const mode = document.querySelector('input[name="inputMode"]:checked').value;
        if (mode === "file") {
            const file = document.getElementById("geneFileInput").files[0];
            if (!file) { showMessage(__i18nT('s42'),"error"); return; }
            const reader = new FileReader();
            reader.onload = e => loadFromContent(e.target.result);
            reader.readAsText(file);
        } else {
            const txt = document.getElementById("geneTextArea").value;
            if (!txt.trim()) { showMessage(__i18nT('s43'),"error"); return; }
            loadFromContent(txt);
        }
    }
    
    function loadExample() {
        const ex = `#Epicaridea
Gyge ovalis	cox1	L2	cox2	K	D	atp8	atp6	cox3	G	R	nad3	A	-nad1	-L1	N	rrnS	-W	:I	:E	:S1	!-CR	-cob	-T	nad5	F	-H	-nad4	-nad4L	-P	nad6	S2	rrnL	-V	-Q	M	nad2	-C	-Y
Bopyroides hippolytes	cox1	L2	cox2	:K	D	atp8	atp6	cox3	G	R	nad3	A	-nad1	-L1	N	rrnS	:-W	:I	-S1	-E	!CR	-cob	-T	nad5	F	-H	-nad4	-nad4L	-P	nad6	S2	-rrnL	-V	-Q	M	nad2	-C	-Y`;
        const radio = document.querySelector('input[name="inputMode"][value="text"]');
        radio.checked = true;
        switchInputMode();
        document.getElementById("geneTextArea").value = ex;
        loadFromContent(ex);
    }
    
    function switchInputMode() {
        const mode = document.querySelector('input[name="inputMode"]:checked').value;
        if (mode === "file") {
            document.getElementById("geneFileInput").disabled = false;
            document.getElementById("geneTextArea").disabled = true;
        } else {
            document.getElementById("geneFileInput").disabled = true;
            document.getElementById("geneFileInput").value = "";
            document.getElementById("geneTextArea").disabled = false;
        }
        parsedRows = [];
        uniqueGeneNames.clear();
        geneTypeMap.clear();
        renderGeneAssignList();
        document.getElementById("svgPreview").innerHTML = __i18nT('s44');
        document.getElementById("downloadSvgBtn").disabled = true;
        window.currentSvgString = "";
    }
    
    document.getElementById("loadGeneBtn").addEventListener("click", loadGeneFile);
    document.getElementById("loadExampleBtn").addEventListener("click", loadExample);
    document.getElementById("autoByRuleBtn").addEventListener("click", autoAssignByRule);
    document.getElementById("resetToDefaultBtn").addEventListener("click", resetToDefault);
    document.getElementById("addCustomTypeBtn").addEventListener("click", addCustomType);
    document.getElementById("drawSvgBtn").addEventListener("click", drawGeneMap);
    document.getElementById("downloadSvgBtn").addEventListener("click", downloadSvg);
    
    renderPresetTypes();
    renderCustomTypes();
    renderGeneAssignList();
