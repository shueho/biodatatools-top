/* 020 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["020"] = { zh: {"s1":"坐标超出范围","s2":"未解析到标记点","s3":"未找到标记点","s4":"<b>位置</b><br>纬度: ","s5":"<br>经度: ","s6":"<br>分组: <strong>","s7":"警告: ","s8":"转换成功！共 ","s9":" 个标记点（","s10":"纬度在前","s11":"经度在前","s12":"）","s13":"<span style=\"font-weight:500; color:#1f4068; margin-right:8px;\">图例</span>","s14":"<span style=\"color:#999;\">无分组</span>","s15":"上传文件后，内容将自动显示在此","s16":"将 SAMOVA2 结果的 HTML 源码完整粘贴到这里（包含 google.maps.Marker 定义）","s17":"<span class=\"success\">已读取：","s18":"（","s19":" 字符）</span>","s20":"请先导入数据（上传文件或粘贴文本）","s21":"没有可导出的数据，请先转换","s22":"\", color: \"#fff\", weight: 2, fillOpacity: 0.85}).addTo(map).bindPopup(\"<b>位置</b><br>纬度: ","s23":"<br>经度: ","s24":"<br>分组: <strong>","s25":"<!DOCTYPE html><html><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>SAMOVA2 地图</title><link rel=\"stylesheet\" href=\"https://unpkg.com/leaflet@1.9.4/dist/leaflet.css\" /><style>body{margin:0;padding:0;}#map{width:100vw;height:100vh;}</style></head><body><div id=\"map\"></div><script src=\"https://unpkg.com/leaflet@1.9.4/dist/leaflet.js\"><\/script><script>var map=L.map(\"map\").setView([","s26":"导出成功！已下载 SAMOVA2_map.html","s27":"示例已加载，自动转换中...","s28":"请先上传 SAMOVA 导出的 HTML 文件","s29":"已导入 ","s30":" 个字符","s31":"，检测到 ","s32":" 个标记点","s33":"，点击“转换并导出”开始转换"}, en: {"s1":"Coordinates out of range","s2":"No markers parsed","s3":"No markers found","s4":"<b>Location</b><br>Lat: ","s5":"<br>Lng: ","s6":"<br>Group: <strong>","s7":"Warning: ","s8":"Conversion successful! ","s9":" markers loaded (","s10":"latitude first","s11":"longitude first","s12":")","s13":"<span style=\"font-weight:500; color:#1f4068; margin-right:8px;\">Legend</span>","s14":"<span style=\"color:#999;\">No groups</span>","s15":"File content will appear here (read-only)","s16":"Paste the full SAMOVA2 result HTML source code here (containing google.maps.Marker definitions)","s17":"<span class=\"success\">Loaded: ","s18":" (","s19":" chars)</span>","s20":"Please import data first (upload file or paste text)","s21":"No data to export, please convert first","s22":"\", color: \"#fff\", weight: 2, fillOpacity: 0.85}).addTo(map).bindPopup(\"<b>Location</b><br>Lat: ","s23":"<br>Lng: ","s24":"<br>Group: <strong>","s25":"<!DOCTYPE html><html><head><meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><title>SAMOVA2 Map</title><link rel=\"stylesheet\" href=\"https://unpkg.com/leaflet@1.9.4/dist/leaflet.css\" /><style>body{margin:0;padding:0;}#map{width:100vw;height:100vh;}</style></head><body><div id=\"map\"></div><script src=\"https://unpkg.com/leaflet@1.9.4/dist/leaflet.js\"><\/script><script>var map=L.map(\"map\").setView([","s26":"Export successful! Downloaded SAMOVA2_map.html","s27":"Example loaded, converting automatically...","s28":"Please upload the HTML file exported by SAMOVA first","s29":"","s30":" character(s) imported","s31":", ","s32":" marker(s) detected","s33":". Click \"Convert & Export\" to start"} };
/* 020.Samova_geo_map.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "020");
document.addEventListener('DOMContentLoaded', function() {
            var fileInput = document.getElementById('fileInput');
            var textInput = document.getElementById('textInput');
            var fileInputWrap = document.getElementById('fileInputWrap');
            var parseBtn = document.getElementById('parseBtn');
            var exampleBtn = document.getElementById('exampleBtn');
            var msgTip = document.getElementById('msgTip');
            var mapCanvas = document.getElementById('map_canvas');
            var mapInfo = document.getElementById('mapInfo');
            var markerCount = document.getElementById('markerCount');
            var groupCount = document.getElementById('groupCount');
            var legendContainer = document.getElementById('legendContainer');
            var legendArea = document.getElementById('legendArea');
            var emptyHint = document.getElementById('emptyHint');
            var exportBtn = document.getElementById('exportBtn');
            var exportTip = document.getElementById('exportTip');
            var coordOrder = document.getElementById('coordOrder');

            var mapInstance = null;
            var currentData = null;

            var COLORS = {
                'image1': '#e74c3c', 'image2': '#2ecc71', 'image3': '#3498db',
                'image4': '#f39c12', 'image5': '#9b59b6', 'image6': '#1abc9c',
                'image7': '#e67e22', 'image8': '#2c3e50', 'image9': '#16a085',
                'image10': '#c0392b', 'image11': '#d35400', 'image12': '#8e44ad',
                'image13': '#27ae60', 'image14': '#2980b9', 'image15': '#f1c40f',
                'default': '#95a5a6'
            };
            function getColor(g) { return COLORS[g] || COLORS['default']; }

            function parseContent(html) {
                var result = { centerLng: null, centerLat: null, zoom: 3, markers: [], groups: new Set(), errors: [], coordOrder: 'lnglat' };
                var num = '([-+]?\\d+(?:\\.\\d+)?)';
                var pairRe = new RegExp('new\\s+google\\.maps\\.LatLng\\s*\\(\\s*' + num + '\\s*,\\s*' + num + '\\s*\\)', 'g');
                var pairs = [], pm;
                while ((pm = pairRe.exec(html)) !== null) pairs.push([parseFloat(pm[1]), parseFloat(pm[2])]);
                var order = coordOrder.value;
                if (order === 'auto') {
                    var firstOver = pairs.filter(function(p) { return Math.abs(p[0]) > 90; }).length;
                    var secondOver = pairs.filter(function(p) { return Math.abs(p[1]) > 90; }).length;
                    order = secondOver > firstOver ? 'latlng' : 'lnglat';
                }
                result.coordOrder = order;
                var centerMatch = html.match(new RegExp('center:\\s*new\\s+google\\.maps\\.LatLng\\s*\\(\\s*' + num + '\\s*,\\s*' + num + '\\s*\\)'));
                if (centerMatch) {
                    var c = resolveCoord(centerMatch[1], centerMatch[2], order);
                    if (c) { result.centerLat = c.lat; result.centerLng = c.lng; }
                }
                var zoomMatch = html.match(/zoom:\s*(\d+)/);
                if (zoomMatch) result.zoom = parseInt(zoomMatch[1]);
                var markerRegex = /new\s+google\.maps\.Marker\s*\(\s*\{([^}]*)\}\s*\)/g;
                var match;
                while ((match = markerRegex.exec(html)) !== null) {
                    var block = match[1];
                    var posMatch = block.match(new RegExp('position:\\s*new\\s+google\\.maps\\.LatLng\\s*\\(\\s*' + num + '\\s*,\\s*' + num + '\\s*\\)'));
                    if (!posMatch) continue;
                    var p = resolveCoord(posMatch[1], posMatch[2], order);
                    if (!p) { result.errors.push(__i18nT('s1')); continue; }
                    var iconMatch = block.match(/icon:\s*(\w+)/);
                    var group = iconMatch ? iconMatch[1] : 'default';
                    result.markers.push({ lat: p.lat, lng: p.lng, group: group });
                    result.groups.add(group);
                }
                if (result.markers.length === 0) result.errors.push(__i18nT('s2'));
                return result;
            }

            function resolveCoord(a, b, order) {
                var v1 = parseFloat(a), v2 = parseFloat(b);
                if (isNaN(v1) || isNaN(v2)) return null;
                var lat = order === 'latlng' ? v1 : v2;
                var lng = order === 'latlng' ? v2 : v1;
                if (Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
                return { lat: lat, lng: lng };
            }

            function renderMap(data) {
                clearMap();
                if (data.markers.length === 0) {
                    emptyHint.style.display = 'block'; mapInfo.style.display = 'none'; legendArea.style.display = 'none'; exportBtn.style.display = 'none';
                    showMsg(msgTip, __i18nT('s3'), 'error');
                    return false;
                }
                var clat = data.centerLat, clng = data.centerLng;
                if (clat === null || isNaN(clat) || clng === null || isNaN(clng)) {
                    var sLat = 0, sLng = 0;
                    data.markers.forEach(function(m) { sLat += m.lat; sLng += m.lng; });
                    clat = sLat / data.markers.length; clng = sLng / data.markers.length;
                }
                mapInstance = L.map('map_canvas').setView([clat, clng], data.zoom || 3);
                L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
                    attribution: 'Tiles &copy; Esri'
                }).addTo(mapInstance);
                var groupMap = new Map();
                data.markers.forEach(function(m) {
                    var color = getColor(m.group);
                    L.circleMarker([m.lat, m.lng], { radius: 7, fillColor: color, color: '#fff', weight: 2, fillOpacity: 0.85 })
                        .addTo(mapInstance)
                        .bindPopup(__i18nT('s4') + m.lat + __i18nT('s5') + m.lng + __i18nT('s6') + m.group + '</strong>');
                    if (!groupMap.has(m.group)) groupMap.set(m.group, []);
                    groupMap.get(m.group).push(m);
                });
                mapInfo.style.display = 'block';
                markerCount.textContent = data.markers.length;
                groupCount.textContent = data.groups.size;
                renderLegend(groupMap);
                legendArea.style.display = 'block';
                emptyHint.style.display = 'none';
                exportBtn.style.display = 'inline-block';
                currentData = data;
                if (data.errors.length > 0) showMsg(msgTip, __i18nT('s7') + data.errors.join('; '), 'warn');
                else showMsg(msgTip, __i18nT('s8') + data.markers.length + __i18nT('s9') + (data.coordOrder === 'latlng' ? __i18nT('s10') : __i18nT('s11')) + __i18nT('s12'), 'success');
                setTimeout(function() { if (mapInstance) mapInstance.invalidateSize(); }, 200);
                return true;
            }

            function renderLegend(groupMap) {
                legendContainer.innerHTML = __i18nT('s13');
                if (groupMap.size === 0) { legendContainer.innerHTML += __i18nT('s14'); return; }
                Array.from(groupMap.keys()).sort().forEach(function(g) {
                    var color = getColor(g);
                    var count = groupMap.get(g).length;
                    var item = document.createElement('span');
                    item.className = 'legend-item';
                    item.innerHTML = '<span class="legend-color" style="background:' + color + ';"></span> ' + g + ' (' + count + ')';
                    legendContainer.appendChild(item);
                });
            }

            function clearMap() {
                if (mapInstance) { mapInstance.remove(); mapInstance = null; }
                mapInfo.style.display = 'none'; legendArea.style.display = 'none'; emptyHint.style.display = 'block';
                exportBtn.style.display = 'none'; mapCanvas.innerHTML = ''; currentData = null;
            }

            function showMsg(el, msg, type) {
                el.innerHTML = '<span class="' + type + '">' + msg + '</span>';
                setTimeout(function() { if (el.innerHTML === '<span class="' + type + '">' + msg + '</span>') el.innerHTML = ''; }, 5000);
            }

            window.switchInputMode = function() {
                var mode = document.querySelector('input[name="inputMode"]:checked').value;
                if (mode === 'file') {
                    fileInputWrap.style.display = 'block';
                    fileInput.disabled = false;
                    textInput.readOnly = true;
                    textInput.style.backgroundColor = '#f5f7fa';
                    textInput.style.cursor = 'default';
                    if (!textInput.value.trim()) {
                        textInput.placeholder = __i18nT('s15');
                    } else {
                        textInput.placeholder = '';
                    }
                } else {
                    fileInputWrap.style.display = 'none';
                    fileInput.disabled = true;
                    fileInput.value = '';
                    textInput.readOnly = false;
                    textInput.style.backgroundColor = '';
                    textInput.style.cursor = '';
                    if (!textInput.value.trim()) {
                        textInput.placeholder = __i18nT('s16');
                    } else {
                        textInput.placeholder = '';
                    }
                }
                clearMap();
                msgTip.innerHTML = '';
                exportTip.innerHTML = '';
            };

            fileInput.addEventListener('change', function(e) {
                var file = e.target.files[0];
                if (!file) return;
                var reader = new FileReader();
                reader.onload = function(ev) {
                    textInput.value = ev.target.result;
                    textInput.placeholder = '';
                    msgTip.innerHTML = __i18nT('s17') + file.name + __i18nT('s18') + textInput.value.length + __i18nT('s19');
                };
                reader.readAsText(file);
                this.value = '';
            });

            function doConvert() {
                var content = textInput.value;
                if (!content.trim()) {
                    showMsg(msgTip, __i18nT('s20'), 'error');
                    return;
                }
                var data = parseContent(content);
                renderMap(data);
            }

            function exportMap() {
                if (!currentData || currentData.markers.length === 0) {
                    showMsg(exportTip, __i18nT('s21'), 'error');
                    return;
                }
                var d = currentData;
                var markers = d.markers;
                var clat = d.centerLat, clng = d.centerLng;
                if (clat === null || isNaN(clat) || clng === null || isNaN(clng)) {
                    var sLat = 0, sLng = 0;
                    markers.forEach(function(m) { sLat += m.lat; sLng += m.lng; });
                    clat = sLat / markers.length; clng = sLng / markers.length;
                }
                var zoom = d.zoom || 3;
                var markerJs = markers.map(function(m) {
                    var color = getColor(m.group);
                    return 'L.circleMarker([' + m.lat + ', ' + m.lng + '], {radius: 7, fillColor: "' + color + __i18nT('s22') + m.lat + __i18nT('s23') + m.lng + __i18nT('s24') + m.group + '</strong>");';
                }).join('\n');
                var html = __i18nT('s25') + clat + ',' + clng + '],' + zoom + ');L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",{attribution:"Tiles &copy; Esri"}).addTo(map);' + markerJs + '<\/script></body></html>';
                var blob = new Blob([html], { type: 'text/html;charset=utf-8' });
                var url = URL.createObjectURL(blob);
                var a = document.createElement('a');
                a.href = url; a.download = 'SAMOVA2_map.html';
                document.body.appendChild(a); a.click(); document.body.removeChild(a);
                URL.revokeObjectURL(url);
                showMsg(exportTip, __i18nT('s26'), 'success');
            }

            var EXAMPLE_HTML = '<!DOCTYPE html>\n<html>\n    <head>\n        <meta name="viewport" content="initial-scale=1.0, user-scalable=no" />\n        <style type="text/css">\n            html { height: 100% }\n            body { height: 100%; margin: 0; padding: 0 }\n        </style>\n        <script type="text/javascript"\n            src="https://maps.googleapis.com/maps/api/js?key=AIzaSyD7-WIwhNGlOyJrqO3_SRMyUxtpiJVEKB0&sensor=true">\n        <\/script>\n        <script type="text/javascript">\n            function initialize() {\n                var mapOptions = {\n                    center: new google.maps.LatLng(125.937, 35.0888),\n                    zoom: 3,\n                    mapTypeId: google.maps.MapTypeId.SATELLITE\n                };\n                var map = new google.maps.Map(document.getElementById("map_canvas"),mapOptions);\n                var image1 = "images/blue.png";\n                var image2 = "images/green.png";\n                var marker = new google.maps.Marker({ position: new google.maps.LatLng(119.483, 34.75), icon: image1, map: map });\n                var marker = new google.maps.Marker({ position: new google.maps.LatLng(129.75, 32.5833), icon: image1, map: map });\n                var marker = new google.maps.Marker({ position: new google.maps.LatLng(120.364, 36.0432), icon: image1, map: map });\n                var marker = new google.maps.Marker({ position: new google.maps.LatLng(122.16, 37.5318), icon: image1, map: map });\n                var marker = new google.maps.Marker({ position: new google.maps.LatLng(126.539, 37.2022), icon: image2, map: map });\n                var marker = new google.maps.Marker({ position: new google.maps.LatLng(126.461, 35.6152), icon: image2, map: map });\n                var marker = new google.maps.Marker({ position: new google.maps.LatLng(129.85, 33.3667), icon: image2, map: map });\n                var marker = new google.maps.Marker({ position: new google.maps.LatLng(129.783, 33.4), icon: image2, map: map });\n                var marker = new google.maps.Marker({ position: new google.maps.LatLng(126.417, 36.3833), icon: image2, map: map });\n                var marker = new google.maps.Marker({ position: new google.maps.LatLng(126.746, 34.3173), icon: image2, map: map });\n                var marker = new google.maps.Marker({ position: new google.maps.LatLng(127.75, 34.7833), icon: image2, map: map });\n            }\n        <\/script>\n    <\/head>\n    <body onload="initialize()">\n        <div id="map_canvas" style="width:100%; height:100%"><\/div>\n    <\/body>\n<\/html>';

            exampleBtn.addEventListener('click', function() {
                var radio = document.querySelector('input[name="inputMode"][value="text"]');
                if (radio) radio.checked = true;
                switchInputMode();
                textInput.value = EXAMPLE_HTML;
                showMsg(msgTip, __i18nT('s27'), 'success');
                doConvert();
            });

            coordOrder.addEventListener('change', function() {
                if (textInput.value.trim()) doConvert();
            });
            document.getElementById('importBtn').addEventListener('click', function(){
            const raw = (textInput.value || '').trim();
            if(!raw){ showMsg(msgTip, __i18nT('s28'), 'error'); return; }
            const n = (raw.match(/google\.maps\.Marker\s*\(/g) || []).length;
            showMsg(msgTip, `${__i18nT('s29')}${raw.length}${__i18nT('s30')}` + (n ? `${__i18nT('s31')}${n}${__i18nT('s32')}` : '') + __i18nT('s33'), 'success');
        });

        parseBtn.addEventListener('click', doConvert);
            exportBtn.addEventListener('click', exportMap);

            textInput.addEventListener('keydown', function(e) {
                if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    doConvert();
                }
            });

            switchInputMode();
            clearMap();
            window.addEventListener('resize', function() {
                if (mapInstance) setTimeout(function() { mapInstance.invalidateSize(); }, 100);
            });
        });
