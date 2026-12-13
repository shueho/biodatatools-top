
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["001"] = { zh: {"s1":"<span class=\"success\">✅ 文件读取成功：","s2":"✅ 文件 ","s3":" 加载成功","s4":"<p class=\"error\">❌ 未检测到有效核酸序列</p>","s6":"<span class=\"error\">❌ 请先上传GenBank文件或粘贴GenBank文本</span>","s7":"<span class=\"success\">✅ 已导入GenBank记录 ","s8":" 条，请在第二步勾选特征后点击“开始解析提取”</span>","s9":"<span class=\"success\">✅ 示例已载入（gene + CDS），请在第二步勾选特征后点击“开始解析提取”</span>","s10":"<span class=\"error\">❌ 请先上传文件或粘贴GenBank文本</span>","s11":"<span class=\"error\">❌ 请至少选择一种特征</span>","s12":"❌ 暂无可复制序列","s13":"✅ 已复制全部序列","s14":"✅ 已复制全部序列","s15":"❌ 复制失败，请手动复制","s16":"❌ 复制异常","s17":"⚠️ 含简并碱基的序列：","s18":" 条"}, en: {"s1":"<span class=\"success\">✅ File read successfully: ","s2":"✅ File ","s3":" loaded","s4":"<p class=\"error\">❌ No valid nucleotide sequence detected</p>","s6":"<span class=\"error\">❌ Please upload a GenBank file or paste GenBank content first</span>","s7":"<span class=\"success\">✅ ","s8":" GenBank record(s) imported. Select features in Step 2 and click \"Start Extraction\"</span>","s9":"<span class=\"success\">✅ Example loaded (gene + CDS). Select features in Step 2 and click \"Start Extraction\"</span>","s10":"<span class=\"error\">❌ Please upload a file or paste GenBank text first</span>","s11":"<span class=\"error\">❌ Please select at least one feature</span>","s12":"❌ No sequences to copy","s13":"✅ All sequences copied","s14":"✅ All sequences copied","s15":"❌ Copy failed, please copy manually","s16":"❌ Copy error","s17":"⚠️ Sequences with ambiguous bases: ","s18":""} };

const __i18nT = window.SITE_I18N.t.bind(null, "001");
let rawGBContent = "";
        let fastaAll = "";
        const msgTip = document.getElementById("msgTip");
        const resultBox = document.getElementById("resultBox");
        const gbFile = document.getElementById("gbFile");
        const gbText = document.getElementById("gbText");
        const copyAllBtn = document.getElementById("copyAllBtn");
        const downloadBtn = document.getElementById("downloadBtn");
        const toolbarTip = document.getElementById("toolbarTip");
        const tempCopyArea = document.getElementById("tempCopyArea");

        function switchInput() {
            const mode = document.querySelector('input[name="inputMode"]:checked').value;
            rawGBContent = "";
            fastaAll = "";
            resultBox.innerHTML = "";
            msgTip.innerHTML = "";
            toolbarTip.innerHTML = "";
            copyAllBtn.disabled = true;
            downloadBtn.disabled = true;
            if (mode === "file") {
                gbFile.disabled = false;
                gbText.disabled = true;
                gbText.value = "";
            } else {
                gbFile.disabled = true;
                gbFile.value = "";
                gbText.disabled = false;
            }
        }

        gbFile.addEventListener("change", function (e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function (ev) {
                rawGBContent = ev.target.result;
                msgTip.innerHTML = `${__i18nT('s1')}${file.name}</span>`;
                window.showToast(`${__i18nT('s2')}${file.name}${__i18nT('s3')}`);
                resultBox.innerHTML = "";
                fastaAll = "";
                copyAllBtn.disabled = true;
                downloadBtn.disabled = true;
            };
            reader.readAsText(file);
        });

        function getFeatureName(featureText) {
            const patterns = [
                /\/gene\s*=\s*["']?([^"'\n\r]+)["']?/i,
                /\/product\s*=\s*["']?([^"'\n\r]+)["']?/i,
                /\/locus_tag\s*=\s*["']?([^"'\n\r]+)["']?/i,
                /\/note\s*=\s*["']?([^"'\n\r]+)["']?/i
            ];
            for (let pattern of patterns) {
                const match = featureText.match(pattern);
                if (match && match[1]) {
                    return match[1].trim();
                }
            }
            return "NA";
        }

        function removeNonDna(str) {
            if (!str) return "";
            return str.replace(/[^A-Za-z]/g, '').toUpperCase();
        }

        function reverse(str) {
            return str.split("").reverse().join("");
        }

        function complement(str) {
            const map = {
                A:"T",T:"A",C:"G",G:"C",
                R:"Y",Y:"R",M:"K",K:"M",
                S:"S",W:"W",H:"D",D:"H",
                V:"B",B:"V",N:"N"
            };
            let res = "";
            for(let c of str) res += map[c] || c;
            return res;
        }

        function hasAmbiguousBase(seq) {
            return /[RYMKSWHBVDNrymkshbvd]/.test(seq);
        }

        function Feature(strand) {
            this.strand = strand;
            this.fragments = [];
        }
        Feature.prototype.addFragment = function(sequence) {
            this.fragments.push(sequence);
        };
        Feature.prototype.writeFeature = function() {
            let seq = this.fragments.join("");
            if (this.strand === "complement") {
                seq = reverse(complement(seq));
            }
            return seq;
        };

        function printFeature(featurePos, dnaSequence, outputType) {
            featurePos = featurePos.replace(/<|>/g,"");
            if (featurePos.search(/complement/) != -1) {
                var feature = new Feature("complement");
            } else {
                var feature = new Feature("direct");
            }
            var posArray = featurePos.replace(/\)/g,"").split(/\(/);
            var pairArray = posArray[posArray.length-1].split(/\,/);
            for (var j = 0; j < pairArray.length; j++) {
                var range = pairArray[j].split(/\.\./);
                var start = parseInt(range[0])-1;
                var end = parseInt(range[1]);
                feature.addFragment(dnaSequence.substring(start,end));
            }
            return feature.writeFeature();
        }

        function genBankFeatExtract (genBankFile,outputType,targetKeys) {
            let errorHtml = "";
            let fasta = "";
            let warnCount = 0;
            genBankFile = "_" + genBankFile + "_";
            var recordArray = genBankFile.split(/LOCUS\s\s\s[^\f\n\r]*/m);
            for (var i=1; i < recordArray.length; i++) {
                var mainArray = recordArray[i].split(/DEFINITION|ACCESSION|FEATURES|ORIGIN[^\f\n\r]*/);
                var dnaSequenceArray = mainArray[4].split (/\/{2}/);
                var dnaSequence = removeNonDna(dnaSequenceArray[0]);
                if(!dnaSequence){
                    errorHtml += __i18nT('s4');
                    continue;
                }
                var featureArray = mainArray[3].split(/[\f\n\r] {5,12}\b/);
                let feat = prepareFeatures(featureArray,dnaSequence,outputType,targetKeys);
                fasta += feat.fasta;
                warnCount += feat.warnCount;
            }
            return { html:errorHtml, fasta:fasta, warnCount:warnCount };
        }

        function prepareFeatures (arrayOfFeatures,dnaSequence,outputType,targetKeys) {
            let outFasta = "";
            let warnCount = 0;
            for (var i=1; i < arrayOfFeatures.length; i++) {
                arrayOfFeatures[i] = arrayOfFeatures[i].replace(/[\[\]\*]/g,"");
                let featureTitle = (arrayOfFeatures[i].match(/[^ \f\n\r\t\v]+ /) || [""])[0].trim();
                if (!targetKeys.includes(featureTitle.toUpperCase())) continue;

                let geneName = getFeatureName(arrayOfFeatures[i]);

                let firstQualifier = "";
                let qMatch = arrayOfFeatures[i].match(/\/[^\f\n\r]+/);
                if (qMatch) firstQualifier = qMatch[0];
                let qualifierName = firstQualifier ? firstQualifier.split('=')[0].replace(/^\//, '') : "";

                let posPart = arrayOfFeatures[i].replace(new RegExp("^\\s*"+featureTitle),"").split(/\//)[0];

                let seq = printFeature(posPart, dnaSequence, outputType);
                let seqLen = seq.length;
                let namePart = (geneName && geneName !== "NA") ? `${geneName} ` : "";
                let qualPart = (qualifierName && qualifierName !== "") ? `${qualifierName} ` : "";
                let cleanName = namePart.trim().replace(/ /g, '_');
                let header = `>${cleanName} ${featureTitle} Lable=${qualPart} Len=${seqLen}`;

                if (hasAmbiguousBase(seq)) warnCount++;
                outFasta += header + "\n" + seq + "\n";
            }
            return { fasta:outFasta, warnCount:warnCount };
        }

        const EXAMPLE_GB = `LOCUS       EXAMPLE001                108 bp    DNA     linear   INV 03-DEC-2026
DEFINITION  Example record for BioDataTools GenBank feature extraction.
ACCESSION   EXAMPLE001
FEATURES             Location/Qualifiers
     gene            1..108
                     /gene="cox1"
     CDS             1..108
                     /gene="cox1"
                     /product="cytochrome c oxidase subunit I"
ORIGIN
        1 atggcgtgtc caacagaatg cactgtggtt cgtcaatcag ggggctatgc catgaacgcg
       61 ttttataagt tccttcaacc cacgaatcta ttccttctgc gccgctaa
//`;

        document.getElementById('importBtn').addEventListener('click', function(){
            const isText = document.querySelector('input[name="inputMode"][value="text"]:checked');
            const content = isText ? gbText.value : rawGBContent;
            if(!content || !content.trim()){
                msgTip.innerHTML = __i18nT('s6');
                return;
            }
            const recCount = (content.match(/LOCUS\s/g) || []).length || 1;
            msgTip.innerHTML = `${__i18nT('s7')}${recCount}${__i18nT('s8')}`;
        });

        document.getElementById('exampleBtn').addEventListener('click', function(){
            document.querySelector('input[name="inputMode"][value="text"]').checked = true;
            switchInput();
            gbText.value = EXAMPLE_GB;
            msgTip.innerHTML = __i18nT('s9');
        });

        function parseGB() {
            resultBox.innerHTML = "";
            msgTip.innerHTML = "";
            toolbarTip.innerHTML = "";
            fastaAll = "";
            copyAllBtn.disabled = true;
            downloadBtn.disabled = true;

            const mode = document.querySelector('input[name="inputMode"]:checked').value;
            if (mode === "text") {
                rawGBContent = gbText.value;
            }
            const content = rawGBContent;
            if (!content.trim()) {
                msgTip.innerHTML = `${__i18nT('s10')}`;
                return;
            }
            const checks = document.querySelectorAll('.filter-box input:checked');
            if (checks.length === 0) {
                msgTip.innerHTML = `${__i18nT('s11')}`;
                return;
            }
            const targetKeys = Array.from(checks).map(cb => cb.value.toUpperCase());
            const res = genBankFeatExtract(content, "separated", targetKeys);
            let html = res.html;
            html += `<div class="result-box" id="resultFasta"></div>`;
            if (res.warnCount) {
                html += `<div class="result-warn">${__i18nT('s17')}${res.warnCount}${__i18nT('s18')}</div>`;
            }
            resultBox.innerHTML = html;
            document.getElementById("resultFasta").textContent = res.fasta;
            fastaAll = res.fasta;

            if (fastaAll) {
                copyAllBtn.disabled = false;
                downloadBtn.disabled = false;
            }
        }

        function copyAllFasta() {
            if (!fastaAll || fastaAll.trim() === "") {
                window.showToast(__i18nT('s12'));
                return;
            }
            copyAllBtn.disabled = true;
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(fastaAll)
                    .then(() => {
                        window.showToast(__i18nT('s13'));
                    })
                    .catch(() => {
                        copyByTempArea();
                    })
                    .finally(() => {
                        copyAllBtn.disabled = false;
                    });
            } else {
                copyByTempArea();
                copyAllBtn.disabled = false;
            }
        }

        function copyByTempArea() {
            tempCopyArea.value = fastaAll;
            tempCopyArea.select();
            tempCopyArea.setSelectionRange(0, tempCopyArea.value.length);
            try {
                const success = document.execCommand("copy");
                if (success) {
                    window.showToast(__i18nT('s14'));
                } else {
                    window.showToast(__i18nT('s15'));
                }
            } catch (e) {
                window.showToast(__i18nT('s16'));
            }
            tempCopyArea.value = "";
        }

        function downloadFasta() {
            if (!fastaAll) return;
            const blob = new Blob([fastaAll], {type:"text/plain"});
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = "features.fasta";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        }
