/* 025 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["025"] = { zh: {"s1":"<strong>当前模式：</strong>十进制转度分秒。转换后自动添加方向标记（经度 E/W，纬度 N/S）。<br><span style=\"color:#c0392b;\">⚠️ 若十进制数值符号与方向标记矛盾（如 -116.4074E），将显示\"符号/方向矛盾\"错误。</span>","s2":"<strong>当前模式：</strong>度分秒转十进制。输出带符号的十进制数（负数表示南/西）。<br><span style=\"color:#c0392b;\">⚠️ 度分秒格式不应包含负号（如 -116°24'26.64\"E 是错误的），请使用方向标记。</span>","s3":"已加载十进制格式示例（含矛盾测试数据 -116.4074E）。","s4":"已加载度分秒格式示例。","s5":"示例已加载","s6":"度分秒格式不应包含负号","s7":"符号/方向矛盾","s8":"请输入或粘贴数据","s9":"没有有效数据行","s10":"列数不足","s11":"列数不足","s12":"不匹配方向","s13":"不匹配方向","s14":"不匹配方向","s15":"符号/方向矛盾","s16":"度分秒格式不应包含负号","s17":"不匹配方向","s18":"符号/方向矛盾","s19":"度分秒格式不应包含负号","s20":"转换完成，共 ","s21":" 条，成功 ","s22":" 条","s23":"转换完成","s24":"列数不足","s25":"不匹配方向","s26":"符号/方向矛盾","s27":"度分秒格式不应包含负号","s28":"列数不足","s29":"不匹配方向","s30":"符号/方向矛盾","s31":"度分秒格式不应包含负号","s32":"没有结果可复制","s33":"原始经度","s34":"原始纬度","s35":"转换后经度","s36":"转换后纬度","s37":"已复制","s38":"已复制","s39":"已复制","s40":"复制失败","s41":"没有结果可导出","s42":"序号","s43":"原始经度","s44":"原始纬度","s45":"转换后经度","s46":"转换后纬度","s47":"已导出表格","s48":"已导出表格","s49":"已读取文件：","s50":"文件读取成功"}, en: {"s1":"<strong>Current mode:</strong> Decimal → DMS. Direction markers (E/W for longitude, N/S for latitude) are automatically added.<br><span style=\"color:#c0392b;\">⚠️ If the numeric sign conflicts with the direction marker (e.g., -116.4074E), a \"Sign/direction conflict\" error will be shown.</span>","s2":"<strong>Current mode:</strong> DMS → Decimal. Output is signed decimal (negative = South/West).<br><span style=\"color:#c0392b;\">⚠️ DMS format should not contain a negative sign (e.g., -116°24'26.64\"E is invalid). Please use direction markers.</span>","s3":"Loaded decimal example (includes conflict test: -116.4074E).","s4":"Loaded DMS example.","s5":"Example loaded","s6":"DMS format should not contain a negative sign","s7":"Sign/direction conflict","s8":"Please enter or paste data","s9":"No valid data rows","s10":"Insufficient columns","s11":"Insufficient columns","s12":"Direction mismatch","s13":"Direction mismatch","s14":"Direction mismatch","s15":"Sign/direction conflict","s16":"DMS format should not contain a negative sign","s17":"Direction mismatch","s18":"Sign/direction conflict","s19":"DMS format should not contain a negative sign","s20":"Conversion completed: ","s21":" rows, ","s22":" successful","s23":"Conversion completed","s24":"Insufficient columns","s25":"Direction mismatch","s26":"Sign/direction conflict","s27":"DMS format should not contain a negative sign","s28":"Insufficient columns","s29":"Direction mismatch","s30":"Sign/direction conflict","s31":"DMS format should not contain a negative sign","s32":"No results to copy","s33":"Original Lon","s34":"Original Lat","s35":"Converted Lon","s36":"Converted Lat","s37":"Copied","s38":"Copied","s39":"Copied","s40":"Copy failed","s41":"No results to export","s42":"Index","s43":"Original Lon","s44":"Original Lat","s45":"Converted Lon","s46":"Converted Lat","s47":"CSV exported","s48":"CSV exported","s49":"File loaded: ","s50":"File loaded"} };
/* 025.Geo_coordinate_converter.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "025");
(function() {
            'use strict';

            const inputText = document.getElementById('inputText');
            const fileInput = document.getElementById('fileInput');
            const fileInputWrap = document.getElementById('fileInputWrap');
            const loadExampleBtn = document.getElementById('loadExampleBtn');
            const convertBtn = document.getElementById('convertBtn');
            const msgTip = document.getElementById('msgTip');
            const directionMsg = document.getElementById('directionMsg');
            const resultArea = document.getElementById('resultArea');
            const emptyResult = document.getElementById('emptyResult');
            const resultBody = document.getElementById('resultBody');
            const rowCount = document.getElementById('rowCount');
            const copyResultBtn = document.getElementById('copyResultBtn');
            const exportCsvBtn = document.getElementById('exportCsvBtn');
            const resultMsg = document.getElementById('resultMsg');
            const directionRadios = document.querySelectorAll('input[name="direction"]');
            const modeHint = document.getElementById('modeHint');

            function showMsg(el, msg, type) {
                el.innerHTML = `<span class="${type}">${msg}</span>`;
                setTimeout(() => {
                    if (el.innerHTML === `<span class="${type}">${msg}</span>`) el.innerHTML = '';
                }, 8000);
            }

            function toast(msg) {
                if (window.showToast) window.showToast(msg);
            }

            function escapeHtml(str) {
                if (!str) return '';
                return String(str).replace(/[&<>"]/g, m => {
                    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m] || m;
                });
            }

            const DECIMAL_EXAMPLE =
`116.4074	39.9042
-74.0060	40.7128
139.6917	35.6895
151.2093	-33.8688
0.0	0.0
-90.5678	-45.1234
-116.4074E	39.9042N`;

            const DMS_EXAMPLE =
`116°24'26.64"E	39°54'15.12"N
74°0'21.6"W	40°42'46.08"N
139°41'30.0"E	35°41'22.2"N
151°12'33.5"E	33°52'07.7"S
0°0'0"E	0°0'0"N
90°0'0"W	45°30'00"N`;

            function getSelectedDirection() {
                for (let radio of directionRadios) {
                    if (radio.checked) return radio.value;
                }
                return 'dms2dec';
            }

            function updateExampleHint() {
                let dir = getSelectedDirection();
                if (dir === 'dec2dms') {
                    modeHint.innerHTML = __i18nT('s1');
                } else {
                    modeHint.innerHTML = __i18nT('s2');
                }
            }

            function loadExample() {
                const textRadio = document.querySelector('input[name="inputMode"][value="text"]');
                if (textRadio) {
                    textRadio.checked = true;
                    switchInputMode();
                }
                let dir = getSelectedDirection();
                if (dir === 'dec2dms') {
                    inputText.value = DECIMAL_EXAMPLE;
                    showMsg(msgTip, __i18nT('s3'), 'info');
                } else {
                    inputText.value = DMS_EXAMPLE;
                    showMsg(msgTip, __i18nT('s4'), 'info');
                }
                toast(__i18nT('s5'));
            }

            window.switchInputMode = function() {
                const mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    fileInput.removeAttribute('disabled');
                    fileInputWrap.classList.remove('disabled');
                    inputText.setAttribute('disabled', 'disabled');
                    inputText.style.backgroundColor = '#f5f7fa';
                } else {
                    fileInput.setAttribute('disabled', 'disabled');
                    fileInputWrap.classList.add('disabled');
                    fileInput.value = '';
                    inputText.removeAttribute('disabled');
                    inputText.style.backgroundColor = '';
                }
            };

            function parseDMS(str) {
                let s = str.trim();
                let dir = null;

                const hasMinus = s.includes('-');
                const hasDmsMark = /[°′"']/.test(s);
                if (hasMinus && hasDmsMark) {
                    return { error: __i18nT('s6') };
                }

                const dirMatch = s.match(/^([NSEWnsew])\s*|([NSEWnsew])\s*$/);
                if (dirMatch) {
                    dir = (dirMatch[1] || dirMatch[2]).toUpperCase();
                    s = s.replace(/[NSEWnsew]/g, '').trim();
                }
                let patterns = [
                    /^\s*([-+]?\d+(?:\.\d+)?)\s*[°度d]\s*([-+]?\d+(?:\.\d+)?)\s*['′]\s*([-+]?\d+(?:\.\d+)?)\s*["″]\s*$/,
                    /^\s*([-+]?\d+(?:\.\d+)?)\s*[°度d]\s*([-+]?\d+(?:\.\d+)?)\s*['′]?\s*$/,
                    /^\s*([-+]?\d+(?:\.\d+)?)\s+([-+]?\d+(?:\.\d+)?)\s+([-+]?\d+(?:\.\d+)?)\s*$/,
                    /^\s*([-+]?\d+(?:\.\d+)?)\s+([-+]?\d+(?:\.\d+)?)\s*$/,
                    /^\s*([-+]?\d+(?:\.\d+)?)\s*[-:]\s*([-+]?\d+(?:\.\d+)?)\s*[-:]\s*([-+]?\d+(?:\.\d+)?)\s*$/,
                    /^\s*([-+]?\d+(?:\.\d+)?)\s*[-:]\s*([-+]?\d+(?:\.\d+)?)\s*$/
                ];
                let parts = null;
                for (let regex of patterns) {
                    const match = s.match(regex);
                    if (match) {
                        const nums = match.slice(1).map(Number);
                        if (nums.length === 3) parts = { deg: nums[0], min: nums[1], sec: nums[2] };
                        else if (nums.length === 2) parts = { deg: nums[0], min: nums[1], sec: 0 };
                        break;
                    }
                }
                if (parts) {
                    let deg = parts.deg;
                    let min = Math.abs(parts.min);
                    let sec = Math.abs(parts.sec);
                    if (deg < 0) { min = Math.abs(min); sec = Math.abs(sec); }
                    else { if (parts.min < 0 || parts.sec < 0) { deg = -Math.abs(deg); min = Math.abs(parts.min); sec = Math.abs(parts.sec); } }
                    return { degrees: deg, minutes: min, seconds: sec, direction: dir };
                } else {
                    const dec = parseFloat(s);
                    if (!isNaN(dec)) return { decimal: dec, direction: dir };
                    return null;
                }
            }

            function dmsToDecimal(dmsObj) {
                let deg = dmsObj.degrees;
                let min = dmsObj.minutes;
                let sec = dmsObj.seconds;
                let val = Math.abs(deg) + min/60 + sec/3600;
                if (deg < 0) val = -val;
                return val;
            }

            function decimalToDMS(dec, coordType) {
                let sign = dec < 0 ? -1 : 1;
                let abs = Math.abs(dec);
                let deg = Math.floor(abs);
                let min = Math.floor((abs - deg) * 60);
                let sec = ((abs - deg - min/60) * 3600);
                sec = Math.round(sec * 1000) / 1000;
                if (sec >= 60) { sec -= 60; min += 1; }
                if (min >= 60) { min -= 60; deg += 1; }
                let dmsStr = `${deg}°${String(min).padStart(2,'0')}′${sec.toFixed(2)}″`;
                let dir = (coordType === 'lon') ? (sign > 0 ? 'E' : 'W') : (sign > 0 ? 'N' : 'S');
                return dmsStr + dir;
            }

            function convertValue(val, direction, coordType) {
                if (!val) return null;
                let dmsObj = parseDMS(val);
                if (!dmsObj) return null;

                if (dmsObj.error) {
                    return dmsObj.error;
                }

                if (dmsObj.decimal !== undefined) {
                    if (direction === 'dms2dec') return null;

                    let sign = dmsObj.decimal > 0 ? 1 : (dmsObj.decimal < 0 ? -1 : 0);
                    let dirSign = 0;
                    if (dmsObj.direction) {
                        dirSign = (dmsObj.direction === 'N' || dmsObj.direction === 'E') ? 1 :
                                  (dmsObj.direction === 'S' || dmsObj.direction === 'W') ? -1 : 0;
                    }

                    if (sign !== 0 && dirSign !== 0 && sign !== dirSign) {
                        return __i18nT('s7');
                    }

                    let finalDir = dmsObj.direction || null;
                    let dmsStr = decimalToDMS(dmsObj.decimal, coordType);
                    if (finalDir) {
                        dmsStr = dmsStr.slice(0, -1) + finalDir;
                    }
                    return dmsStr;
                }

                if (direction === 'dec2dms') return null;

                let dec = dmsToDecimal(dmsObj);
                if (dmsObj.direction) {
                    if (dmsObj.direction === 'S' || dmsObj.direction === 'W') {
                        dec = -Math.abs(dec);
                    } else {
                        dec = Math.abs(dec);
                    }
                }
                return dec.toFixed(6);
            }

            function performConversion() {
                const text = inputText.value;
                if (!text.trim()) { showMsg(msgTip, __i18nT('s8'), 'error'); return; }
                const lines = text.split(/\r?\n/).filter(l => l.trim() !== '');
                if (lines.length === 0) { showMsg(msgTip, __i18nT('s9'), 'error'); return; }

                let direction = getSelectedDirection();
                let results = [];
                let validCount = 0;

                for (let i = 0; i < lines.length; i++) {
                    const line = lines[i];
                    let parts = line.split(/[\t,;]+/).map(s => s.trim()).filter(s => s);
                    if (parts.length < 2) {
                        if (!/[°′"']/.test(line)) {
                            parts = line.split(/\s+/).filter(s => s);
                        }
                    }
                    if (parts.length < 2) {
                        results.push({ index: i+1, lon: parts[0]||'', lat: parts[1]||'', lonOut: __i18nT('s10'), latOut: __i18nT('s11') });
                        continue;
                    }
                    const lon = parts[0];
                    const lat = parts[1];
                    let lonOut = convertValue(lon, direction, 'lon');
                    let latOut = convertValue(lat, direction, 'lat');
                    if (lonOut === null) lonOut = __i18nT('s12');
                    if (latOut === null) latOut = __i18nT('s13');
                    if (lonOut !== __i18nT('s14') && lonOut !== __i18nT('s15') && lonOut !== __i18nT('s16') &&
                        latOut !== __i18nT('s17') && latOut !== __i18nT('s18') && latOut !== __i18nT('s19')) validCount++;
                    results.push({ index: i+1, lon, lat, lonOut, latOut });
                }

                renderResults(results);
                showMsg(msgTip, `${__i18nT('s20')}${results.length}${__i18nT('s21')}${validCount}${__i18nT('s22')}`, 'success');
                toast(__i18nT('s23'));
            }

            function renderResults(results) {
                if (results.length === 0) {
                    resultArea.style.display = 'none';
                    emptyResult.style.display = 'block';
                    return;
                }
                resultArea.style.display = 'block';
                emptyResult.style.display = 'none';

                let html = '';
                results.forEach(r => {
                    const isError = (r.lonOut === __i18nT('s24') || r.lonOut === __i18nT('s25') || 
                                     r.lonOut === __i18nT('s26') || r.lonOut === __i18nT('s27') ||
                                     r.latOut === __i18nT('s28') || r.latOut === __i18nT('s29') ||
                                     r.latOut === __i18nT('s30') || r.latOut === __i18nT('s31'));
                    html += `<tr${isError ? ' style="background-color:#ffe6e6;"' : ''}>
                        <td>${r.index}</td>
                        <td>${escapeHtml(r.lon)}</td>
                        <td>${escapeHtml(r.lat)}</td>
                        <td>→</td>
                        <td>${escapeHtml(r.lonOut)}</td>
                        <td>${escapeHtml(r.latOut)}</td>
                    </tr>`;
                });
                resultBody.innerHTML = html;
                rowCount.textContent = results.length;
                window._resultData = results;
            }

            function copyResult() {
                if (!window._resultData || window._resultData.length === 0) {
                    showMsg(resultMsg, __i18nT('s32'), 'error');
                    return;
                }
                const rows = [['#',__i18nT('s33'),__i18nT('s34'),__i18nT('s35'),__i18nT('s36')]];
                window._resultData.forEach(r => {
                    rows.push([r.index, r.lon, r.lat, r.lonOut, r.latOut]);
                });
                const text = bdtToTSV(rows);
                if (navigator.clipboard && window.isSecureContext) {
                    navigator.clipboard.writeText(text).then(() => {
                        showMsg(resultMsg, __i18nT('s37'), 'success');
                        toast(__i18nT('s38'));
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
                try { document.execCommand('copy'); toast(__i18nT('s39')); } catch (e) { toast(__i18nT('s40')); }
                document.body.removeChild(ta);
            }

            function exportCsv() {
                if (!window._resultData || window._resultData.length === 0) {
                    showMsg(resultMsg, __i18nT('s41'), 'error');
                    return;
                }
                const rows = [[__i18nT('s42'),__i18nT('s43'),__i18nT('s44'),__i18nT('s45'),__i18nT('s46')]];
                window._resultData.forEach(r => {
                    rows.push([r.index, r.lon, r.lat, r.lonOut, r.latOut]);
                });
                const content = '\uFEFF' + bdtToCSV(rows);
                const blob = new Blob([content], { type: 'text/csv;charset=utf-8' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'coordinate_conversion.csv';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(resultMsg, __i18nT('s47'), 'success');
                toast(__i18nT('s48'));
            }

            fileInput.addEventListener('change', function(e) {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function(ev) {
                    inputText.value = ev.target.result;
                    showMsg(msgTip, `${__i18nT('s49')}${file.name}`, 'success');
                    toast(__i18nT('s50'));
                };
                reader.readAsText(file);
                this.value = '';
            });


        convertBtn.addEventListener('click', performConversion);
            loadExampleBtn.addEventListener('click', loadExample);
            copyResultBtn.addEventListener('click', copyResult);
            exportCsvBtn.addEventListener('click', exportCsv);
            directionRadios.forEach(r => r.addEventListener('change', updateExampleHint));

            window.switchInputMode();
            updateExampleHint();
            emptyResult.style.display = 'block';
            resultArea.style.display = 'none';
        })();
