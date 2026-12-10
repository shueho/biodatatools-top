/* 003 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["003"] = { zh: {"s1":"<tbody><tr><td colspan='100%' style='text-align:center;color:#999;'>暂无数据</td></tr></tbody>","s2":"<span class=\"error\">❌ 请先导入原始数据</span>","s3":"物种/基因","s4":"氨基酸","s5":"分组名","s6":"密码子","s7":"RSCU值","s8":"物种/基因","s9":"氨基酸","s10":"分组名","s11":"密码子","s12":"RSCU值","s13":"<span class=\"success\">✅ 绘图表格生成完成</span>","s14":"<span class=\"error\">❌ 请先生成绘图表格</span>","s15":"<span class=\"success\">✅ 图表绘制完成，预览与导出的 SVG 完全一致</span>","s16":"<span class=\"success\">✅ SVG文件导出成功</span>","s17":"✅ SVG文件已导出","s18":"<span class=\"error\">❌ 解析失败，请检查表格内容</span>","s19":"<span class=\"success\">✅ 原始数据导入成功</span>","s20":"✅ 数据导入成功"}, en: {"s1":"<tbody><tr><td colspan='100%' style='text-align:center;color:#999;'>No data available</td></tr></tbody>","s2":"<span class=\"error\">❌ Please import raw data first</span>","s3":"Species/Gene","s4":"Amino Acid","s5":"Group Name","s6":"Codon","s7":"RSCU","s8":"Species/Gene","s9":"Amino Acid","s10":"Group Name","s11":"Codon","s12":"RSCU","s13":"<span class=\"success\">✅ Plot table generated successfully</span>","s14":"<span class=\"error\">❌ Please generate the plot table first</span>","s15":"<span class=\"success\">✅ Chart drawn. The preview matches the exported SVG.</span>","s16":"<span class=\"success\">✅ SVG file exported successfully</span>","s17":"✅ SVG file exported","s18":"<span class=\"error\">❌ Parse failed. Please check the table content.</span>","s19":"<span class=\"success\">✅ Raw data imported successfully</span>","s20":"✅ Data imported successfully"} };
/* 003.RSCU_plot.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "003");
const tableInput = document.getElementById("tableInput");
        const stopAminoInput = document.getElementById("stopAminoInput");
        const importBtn = document.getElementById("importBtn");
        const makePlotTableBtn = document.getElementById("makePlotTableBtn");
        const drawChartBtn = document.getElementById("drawChartBtn");
        const exportSvgBtn = document.getElementById("exportSvgBtn");
        const speciesOrder = document.getElementById("speciesOrder");
        const yMaxValue = document.getElementById("yMaxValue");
        const toolbarTip = document.getElementById("toolbarTip");

        const chartMode = document.getElementById("chartMode");
        const groupCol = document.getElementById("groupCol");
        const colAA = document.getElementById("colAA");
        const colCodon = document.getElementById("colCodon");
        const colRscu = document.getElementById("colRscu");
        const enableGroup = document.getElementById("enableGroup");
        const modeTip = document.getElementById("modeTip");

        const fontFamily = document.getElementById("fontFamily");
        const xAxisFontSize = document.getElementById("xAxisFontSize");
        const yAxisFontSize = document.getElementById("yAxisFontSize");
        const boxFontSize = document.getElementById("boxFontSize");
        const chartWidth = document.getElementById("chartWidth");
        const chartHeight = document.getElementById("chartHeight");
        const bottomPadding = document.getElementById("bottomPadding");
        const barPadding = document.getElementById("barPadding");
        const innerPadding = document.getElementById("innerPadding");
        const boxWidth = document.getElementById("boxWidth");
        const boxHeight = document.getElementById("boxHeight");
        const codonGap = document.getElementById("codonGap");
        const yAxisLabel = document.getElementById("yAxisLabel");
        const codonTextColor = document.getElementById("codonTextColor");
        const barStrokeColor = document.getElementById("barStrokeColor");
        const boxStrokeColor = document.getElementById("boxStrokeColor");
        const axisLineColor = document.getElementById("axisLineColor");
        const colorList = document.getElementById("colorList");

        const msgTip1 = document.getElementById("msgTip1");
        const msgTip2 = document.getElementById("msgTip2");
        const msgTip3 = document.getElementById("msgTip3");

        const originTableWrap = document.getElementById("originTableWrap");
        const originTable = document.getElementById("originTable");
        const plotTableWrap = document.getElementById("plotTableWrap");
        const plotTable = document.getElementById("plotTable");
        const chartBox = document.getElementById("chartBox");

        let rawData = [];
        let tableHeaders = [];
        let plotReadyData = [];
        let currentSvg = null;

        // 列自动识别：先按表头关键词匹配（中英双语），没命中的再退回按位置推断
        function pickColumn(headers, patterns) {
            for (const p of patterns) {
                const hit = headers.find(h => p.test(h));
                if (hit) return hit;
            }
            return "";
        }

        function autoSelectColumns(headers) {
            const len = headers.length;
            const apply = (sel, val) => {
                if (!val) return false;
                if (![...sel.options].some(opt => opt.value === val)) return false;
                sel.value = val;
                return true;
            };
            const byKeyword = {
                codon: apply(colCodon, pickColumn(headers, [/密码子/i, /codon/i])),
                aa: apply(colAA, pickColumn(headers, [/三字母|three.?letter|3.?letter/i, /氨基酸|amino/i])),
                rscu: apply(colRscu, pickColumn(headers, [/rscu/i])),
                group: apply(groupCol, pickColumn(headers, [/物种|基因|species|gene/i]))
            };
            if (!byKeyword.codon && len >= 5) apply(colCodon, headers[len-5]);
            if (!byKeyword.aa && len >= 3) apply(colAA, headers[len-3]);
            if (!byKeyword.rscu && len >= 2) apply(colRscu, headers[len-1]);
            if (!byKeyword.group && len >= 1) apply(groupCol, headers[0]);
        }

        function updateGroupColDisabled() {
            const isStack = chartMode.value === "stack";
            groupCol.disabled = isStack;
            modeTip.textContent = isStack ? "" : "";
        }
        chartMode.addEventListener("change", updateGroupColDisabled);
        updateGroupColDisabled();

        function clearSelect() {
            groupCol.innerHTML = "";
            colAA.innerHTML = "";
            colCodon.innerHTML = "";
            colRscu.innerHTML = "";
        }

        function fillSelect(headers) {
            clearSelect();
            headers.forEach(h => {
                groupCol.add(new Option(h, h));
                colAA.add(new Option(h, h));
                colCodon.add(new Option(h, h));
                colRscu.add(new Option(h, h));
            });
            autoSelectColumns(headers);
        }

        function renderTable(tableEl, headers, data) {
            tableEl.innerHTML = "";
            if (!headers || headers.length === 0 || !data || data.length === 0) {
                tableEl.innerHTML = __i18nT('s1');
                return;
            }
            const thead = document.createElement("thead");
            const trHead = document.createElement("tr");
            headers.forEach(h => {
                const th = document.createElement("th");
                th.style.border = "1px solid #ccc";
                th.style.padding = "6px";
                th.innerText = h;
                trHead.appendChild(th);
            });
            thead.appendChild(trHead);
            tableEl.appendChild(thead);
            const tbody = document.createElement("tbody");
            data.forEach(row => {
                const tr = document.createElement("tr");
                headers.forEach(h => {
                    const td = document.createElement("td");
                    td.style.border = "1px solid #ccc";
                    td.style.padding = "6px";
                    td.innerText = row[h] ?? "";
                    tr.appendChild(td);
                });
                tbody.appendChild(tr);
            });
            tableEl.appendChild(tbody);
        }

        function parseTable(text) {
            const content = text.trim();
            if (!content) return null;
            const lines = content.split(/\r?\n/).filter(line => line.trim());
            if (lines.length < 2) return null;
            // 分隔符：含制表符时只按制表符切分，否则"氨基酸 (Amino acid)"这类带空格的表头会被拆成两列
            let separator = /\t|\s+/;
            if (lines.some(line => line.includes("\t"))) separator = "\t";
            else if (lines[0].includes(",")) separator = ",";
            const rows = lines.map(line => line.trim().split(separator));
            const headers = rows[0].map(h => h.trim());
            tableHeaders = headers;
            const data = [];
            for (let i = 1; i < rows.length; i++) {
                const obj = {};
                rows[i].forEach((val, idx) => {
                    if (headers[idx]) obj[headers[idx]] = val.trim();
                });
                data.push(obj);
            }
            return { headers, data };
        }

        function groupAndRename(list, aaKey) {
            const aaMap = new Map();
            list.forEach(item => {
                const aa = item[aaKey];
                if (!aaMap.has(aa)) aaMap.set(aa, new Map());
                const cd = item.codon || "";
                const prefix = cd.slice(0, 2);
                const pm = aaMap.get(aa);
                if (!pm.has(prefix)) pm.set(prefix, []);
                pm.get(prefix).push(item);
            });
            const res = [];
            aaMap.forEach((pm, aaName) => {
                const listP = Array.from(pm.keys());
                const cnt = listP.length;
                listP.forEach((p, idx) => {
                    const items = pm.get(p);
                    const label = cnt > 1 ? `${aaName}${idx + 1}` : aaName;
                    items.forEach(it => {
                        it.groupName = label;
                        res.push(it);
                    });
                });
            });
            return res;
        }

        function getStopAminoSet() {
            return new Set(stopAminoInput.value.trim().split(/\s+/).filter(s => s));
        }

        function getSpeciesOrder(allSpecies) {
            const input = speciesOrder.value.trim();
            if (!input) {
                const order = [];
                const seen = new Set();
                plotReadyData.forEach(d => {
                    if (!seen.has(d.species)) {
                        seen.add(d.species);
                        order.push(d.species);
                    }
                });
                return order;
            }
            const arr = input.split(/[,，\s]+/).filter(s => s);
            return arr.filter(name => allSpecies.includes(name));
        }

        function autoFillSpeciesOrder() {
		if (chartMode.value === "stack") {
        		speciesOrder.value = "Sample";
        		return;
   		 }
            const order = [];
            const seen = new Set();
            plotReadyData.forEach(d => {
                if (!seen.has(d.species)) {
                    seen.add(d.species);
                    order.push(d.species);
                }
            });
            speciesOrder.value = order.join(",");
        }

        function makePlotTable() {
            if (rawData.length === 0) {
                msgTip2.innerHTML = __i18nT('s2');
                plotTableWrap.style.display = "none";
                plotReadyData = [];
                return;
            }
            msgTip2.innerHTML = "";
            const gKey = groupCol.value;
            const aaKey = colAA.value;
            const cdKey = colCodon.value;
            const valKey = colRscu.value;
            const useGroup = enableGroup.checked;
            const stopSet = getStopAminoSet();
            const isStackMode = chartMode.value === "stack";
            let tempData = rawData
                .filter(d => !stopSet.has(d[aaKey]?.trim()))
                .map(d => ({
                    species: isStackMode ? "Sample" : (d[gKey] ?? "Sample"),
                    amino: d[aaKey] ?? "",
                    codon: d[cdKey] ?? "",
                    value: Number(d[valKey]) || 0,
                    groupName: d[aaKey] ?? ""
                }));

            if (useGroup) {
                tempData = groupAndRename(tempData, "amino");
            }
            plotReadyData = tempData;
            autoFillSpeciesOrder();

            const showHeaders = [__i18nT('s3'), __i18nT('s4'), __i18nT('s5'), __i18nT('s6'), __i18nT('s7')];
            const showData = tempData.map(d => ({
                [__i18nT('s8')]: d.species,
                [__i18nT('s9')]: d.amino,
                [__i18nT('s10')]: d.groupName,
                [__i18nT('s11')]: d.codon,
                [__i18nT('s12')]: d.value
            }));
            renderTable(plotTable, showHeaders, showData);
            plotTableWrap.style.display = "block";
            msgTip2.innerHTML = __i18nT('s13');
            chartBox.innerHTML = "";
            msgTip3.innerHTML = "";
            toolbarTip.innerHTML = "";
            exportSvgBtn.disabled = true;
            currentSvg = null;
        }

        function drawChart() {
            if (plotReadyData.length === 0) {
                msgTip3.innerHTML = __i18nT('s14');
                chartBox.innerHTML = "";
                exportSvgBtn.disabled = true;
                return;
            }
            msgTip3.innerHTML = __i18nT('s15');
            toolbarTip.innerHTML = "";
            chartBox.innerHTML = "";

            const mode = chartMode.value;
            const fontFam = fontFamily.value || "Times New Roman";
            const xFS = parseFloat(xAxisFontSize.value) || 18;
            const yFS = parseFloat(yAxisFontSize.value) || 18;
            const boxFS = parseFloat(boxFontSize.value) || 15;
            const svgW = parseInt(chartWidth.value) || 1500;
            const svgH = parseInt(chartHeight.value) || 700;
            const bottomPad = parseInt(bottomPadding.value) || 280;
            const outerPad = parseFloat(barPadding.value) || 0.35;
            const innerPad = parseFloat(innerPadding.value) || 0.1;
            const boxW = parseInt(boxWidth.value) || 50;
            const boxH = parseInt(boxHeight.value) || 22;
            const codonGapVal = parseInt(codonGap.value) || 8;
            const yLabel = yAxisLabel.value || "RSCU";
            const codonTextCol = codonTextColor.value.trim() || "#000000";
            const barStrokeCol = barStrokeColor.value.trim() || "#ffffff";
            const boxStrokeCol = boxStrokeColor.value.trim() || "#333333";
            const axisLineCol = axisLineColor.value.trim() || "#333333";
            const userColors = colorList.value.split(",").map(c => c.trim()).filter(c => c);

            const margin = { top: 50, right: 30, bottom: bottomPad, left: 80 };
            const innerW = svgW - margin.left - margin.right;
            const innerH = svgH - margin.top - margin.bottom;

            const aminoList = Array.from(new Set(plotReadyData.map(d => d.groupName))).sort();
            const allSpecies = Array.from(new Set(plotReadyData.map(d => d.species)));
            const speciesList = getSpeciesOrder(allSpecies);

            const svgRoot = d3.select("#chartBox")
                .append("svg")
                .attr("width", svgW)
                .attr("height", svgH);
            currentSvg = svgRoot.node();
            const svg = svgRoot.append("g")
                .attr("transform", `translate(${margin.left},${margin.top})`);

            let x0, x1, y;
            let dataMaxVal = d3.max(plotReadyData, d => d.value) || 1;
            let maxVal = yMaxValue.value.trim() !== "" ? Number(yMaxValue.value) : dataMaxVal;

            y = d3.scaleLinear()
                .domain([0, maxVal])
                .range([innerH, 0]);

            if (mode === "group") {
                x0 = d3.scaleBand()
                    .domain(aminoList)
                    .range([0, innerW])
                    .paddingOuter(outerPad)
                    .paddingInner(innerPad);

                x1 = d3.scaleBand()
                    .domain(speciesList)
                    .range([0, x0.bandwidth()])
                    .padding(0);

                aminoList.forEach(amino => {
                    speciesList.forEach((sp) => {
                        const items = plotReadyData.filter(d => d.groupName === amino && d.species === sp);
                        let y0 = 0;
                        items.forEach((it, cdIdx) => {
                            const fill = userColors[cdIdx % userColors.length];
                            svg.append("rect")
                                .attr("x", x0(amino) + x1(sp))
                                .attr("y", y(y0 + it.value))
                                .attr("width", x1.bandwidth())
                                .attr("height", y(0) - y(it.value))
                                .attr("fill", fill)
                                .attr("stroke", barStrokeCol);
                            y0 += it.value;
                        });
                    });
                });
                const xAxis = svg.append("g")
                    .attr("transform", `translate(0,${innerH})`)
                    .call(d3.axisBottom(x0));
                xAxis.selectAll("text")
                    .attr("font-family", fontFam)
                    .attr("font-size", xFS)
                    .attr("text-anchor", "middle");
                xAxis.selectAll("path,line").attr("stroke", axisLineCol);
            } else {
                x0 = d3.scaleBand()
                    .domain(aminoList)
                    .range([0, innerW])
                    .padding(outerPad);

                aminoList.forEach(amino => {
                    const items = plotReadyData.filter(d => d.groupName === amino);
                    let y0 = 0;
                    items.forEach((it, cdIdx) => {
                        const fill = userColors[cdIdx % userColors.length];
                        svg.append("rect")
                            .attr("x", x0(amino))
                            .attr("y", y(y0 + it.value))
                            .attr("width", x0.bandwidth())
                            .attr("height", y(0) - y(it.value))
                            .attr("fill", fill)
                            .attr("stroke", barStrokeCol);
                        y0 += it.value;
                    });
                });
                const xAxis = svg.append("g")
                    .attr("transform", `translate(0,${innerH})`)
                    .call(d3.axisBottom(x0));
                xAxis.selectAll("text")
                    .attr("font-family", fontFam)
                    .attr("font-size", xFS)
                    .attr("text-anchor", "middle");
                xAxis.selectAll("path,line").attr("stroke", axisLineCol);
            }

            const yAxis = svg.append("g").call(d3.axisLeft(y));
            yAxis.selectAll("text")
                .attr("font-family", fontFam)
                .attr("font-size", yFS);
            yAxis.selectAll("path,line").attr("stroke", axisLineCol);

            svg.append("text")
                .attr("x", -innerH / 2)
                .attr("y", -50)
                .attr("transform", "rotate(-90)")
                .attr("text-anchor", "middle")
                .attr("font-family", fontFam)
                .attr("font-size", yFS + 2)
                .attr("font-weight", "bold")
                .text(yLabel);

            aminoList.forEach(amino => {
                const uniqueItems = [];
                const cdSet = new Set();
                plotReadyData.filter(d => d.groupName === amino).forEach(d => {
                    if (!cdSet.has(d.codon)) {
                        cdSet.add(d.codon);
                        uniqueItems.push(d);
                    }
                });
                const xCenter = x0(amino) + x0.bandwidth() / 2;
                const baseY = innerH + 70;
                uniqueItems.forEach((it, cdIdx) => {
                    const boxX = xCenter - boxW / 2;
                    const boxY = baseY + cdIdx * (boxH + codonGapVal);
                    const boxColor = userColors[cdIdx % userColors.length];
                    svg.append("rect")
                        .attr("x", boxX)
                        .attr("y", boxY)
                        .attr("width", boxW)
                        .attr("height", boxH)
                        .attr("fill", boxColor)
                        .attr("stroke", boxStrokeCol)
                        .attr("rx", 3);
                    const boxTextBaseline = boxY + boxH / 2 + boxFS * 0.35;
                    svg.append("text")
                        .attr("x", xCenter)
                        .attr("y", boxTextBaseline)
                        .attr("text-anchor", "middle")
                        .attr("font-family", fontFam)
                        .attr("font-size", boxFS)
                        .attr("fill", codonTextCol)
                        .text(it.codon);
                });
            });
            exportSvgBtn.disabled = false;
        }

        function exportSvg() {
            if (!currentSvg) return;
            const serializer = new XMLSerializer();
            let source = serializer.serializeToString(currentSvg);
            source = '<?xml version="1.0" standalone="no"?>\r\n' + source;
            const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(source);
            const a = document.createElement("a");
            a.href = url;
            a.download = "RSCU_Codon_Chart.svg";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            toolbarTip.innerHTML = __i18nT('s16');
            window.showToast(__i18nT('s17'));
        }

        const EXAMPLE_TABLE = `
Gene	Codon	Amino acid (1-letter)	Amino acid (3-letter)	Frequency	RSCU value
nad4	UUU	F	Phe	6	0.8000
nad4	UUC	F	Phe	9	1.2000
nad4	UUA	L	Leu	19	1.1753
nad4	UUG	L	Leu	1	0.0619
nad4	UCU	S	Ser	2	0.3902
nad4	UCC	S	Ser	16	3.1220
nad4	UCA	S	Ser	12	2.3415
nad4	UCG	S	Ser	0	0.0000
nad4	UAU	Y	Tyr	4	0.6154
nad4	UAC	Y	Tyr	9	1.3846
nad4	UAA	TER	TER	0	0.0000
nad4	UAG	TER	TER	0	0.0000
nad4	UGU	C	Cys	0	0.0000
nad4	UGC	C	Cys	3	2.0000
nad4	UGA	W	Trp	12	2.0000
nad4	UGG	W	Trp	0	0.0000
nad4	CUU	L	Leu	5	0.3093
nad4	CUC	L	Leu	22	1.3608
nad4	CUA	L	Leu	43	2.6598
nad4	CUG	L	Leu	7	0.4330
nad4	CCU	P	Pro	7	0.9333
nad4	CCC	P	Pro	10	1.3333
nad4	CCA	P	Pro	12	1.6000
nad4	CCG	P	Pro	1	0.1333
nad4	CAU	H	His	4	0.5000
nad4	CAC	H	His	12	1.5000
nad4	CAA	Q	Gln	10	2.0000
nad4	CAG	Q	Gln	0	0.0000
nad4	CGU	R	Arg	0	0.0000
nad4	CGC	R	Arg	3	1.0909
nad4	CGA	R	Arg	8	2.9091
nad4	CGG	R	Arg	0	0.0000
nad4	AUU	I	Ile	13	0.6842
nad4	AUC	I	Ile	25	1.3158
nad4	AUA	M	Met	24	1.7143
nad4	AUG	M	Met	4	0.2857
nad4	ACU	T	Thr	6	0.4615
nad4	ACC	T	Thr	23	1.7692
nad4	ACA	T	Thr	23	1.7692
nad4	ACG	T	Thr	0	0.0000
nad4	AAU	N	Asn	2	0.3077
nad4	AAC	N	Asn	11	1.6923
nad4	AAA	K	Lys	11	2.0000
nad4	AAG	K	Lys	0	0.0000
nad4	AGU	S	Ser	1	0.1951
nad4	AGC	S	Ser	10	1.9512
nad4	AGA	S	Ser	0	0.0000
nad4	AGG	S	Ser	0	0.0000
nad4	GUU	V	Val	2	0.8889
nad4	GUC	V	Val	2	0.8889
nad4	GUA	V	Val	5	2.2222
nad4	GUG	V	Val	0	0.0000
nad4	GCU	A	Ala	4	0.5333
nad4	GCC	A	Ala	14	1.8667
nad4	GCA	A	Ala	11	1.4667
nad4	GCG	A	Ala	1	0.1333
nad4	GAU	D	Asp	1	1.0000
nad4	GAC	D	Asp	1	1.0000
nad4	GAA	E	Glu	8	1.7778
nad4	GAG	E	Glu	1	0.2222
nad4	GGU	G	Gly	1	0.2105
nad4	GGC	G	Gly	8	1.6842
nad4	GGA	G	Gly	8	1.6842
nad4	GGG	G	Gly	2	0.4211
`.trim();

        const tableFile = document.getElementById("tableFile");

        window.switchInput = function () {
            const mode = document.querySelector('input[name="inputMode"]:checked').value;
            if (mode === "file") {
                tableFile.disabled = false;
                tableInput.disabled = true;
            } else {
                tableFile.disabled = true;
                tableInput.disabled = false;
            }
        };

        tableFile.addEventListener("change", function (e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function (ev) {
                tableInput.value = ev.target.result;
                importBtn.click();
            };
            reader.readAsText(file);
            this.value = "";
        });

        switchInput();

        document.getElementById("exampleBtn").addEventListener("click", function () {
            const radio = document.querySelector('input[name="inputMode"][value="text"]');
            if (radio) radio.checked = true;
            switchInput();
            tableInput.value = EXAMPLE_TABLE;
            importBtn.click();
        });

        importBtn.addEventListener("click", function () {
            const res = parseTable(tableInput.value);
            if (!res) {
                msgTip1.innerHTML = __i18nT('s18');
                originTableWrap.style.display = "none";
                rawData = [];
                return;
            }
            rawData = res.data;
            tableHeaders = res.headers;
            renderTable(originTable, res.headers, res.data);
            originTableWrap.style.display = "block";
            fillSelect(res.headers);
            msgTip1.innerHTML = __i18nT('s19');
            window.showToast(__i18nT('s20'));
            plotTableWrap.style.display = "none";
            chartBox.innerHTML = "";
            msgTip2.innerHTML = "";
            msgTip3.innerHTML = "";
            toolbarTip.innerHTML = "";
            exportSvgBtn.disabled = true;
            currentSvg = null;
            plotReadyData = [];
        });

        makePlotTableBtn.addEventListener("click", makePlotTable);
        drawChartBtn.addEventListener("click", drawChart);
        exportSvgBtn.addEventListener("click", exportSvg);
