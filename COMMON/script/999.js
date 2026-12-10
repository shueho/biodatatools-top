/* 999 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["999"] = { zh: {"s1":"下载请求失败","s2":"fetch 下载失败，回退到打开链接:","s3":"<div class=\"no-result\">😕 没有匹配的脚本</div>","s4":"无描述","s5":"\">⬇ 下载</button>\n                        </div>\n                    ","s6":"网络请求失败","s7":"<div class=\"no-result\">暂无脚本数据</div>","s8":"加载脚本数据失败:","s9":"<div class=\"no-result\">❌ 加载失败，请检查数据文件。<br>"}, en: {"s1":"Download request failed","s2":"Fetch download failed, fallback to opening link:","s3":"<div class=\"no-result\">😕 No matching scripts found</div>","s4":"No description","s5":"\">⬇ Download</button>\n                        </div>\n                    ","s6":"Network request failed","s7":"<div class=\"no-result\">No script data available</div>","s8":"Failed to load script data:","s9":"<div class=\"no-result\">❌ Failed to load data. Please check the data file.<br>"} };
/* 999.Script_download.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "999");
(function() {
            const DATA_URL = '../COMMON/scripts.json';
            const container = document.getElementById('scriptContainer');
            const searchInput = document.getElementById('searchInput');
            let scripts = [];

            function getFileNameFromUrl(url) {
                try {
                    const u = new URL(url);
                    const path = u.pathname;
                    const parts = path.split('/');
                    let filename = parts.pop() || 'download';
                    if (!filename.includes('.')) filename += '.bin';
                    return filename;
                } catch (e) {
                    return 'download.bin';
                }
            }

            function downloadFile(url) {
                const filename = getFileNameFromUrl(url);
                fetch(url)
                    .then(response => {
                        if (!response.ok) throw new Error(__i18nT('s1'));
                        return response.blob();
                    })
                    .then(blob => {
                        const a = document.createElement('a');
                        const objectURL = URL.createObjectURL(blob);
                        a.href = objectURL;
                        a.download = filename;
                        document.body.appendChild(a);
                        a.click();
                        document.body.removeChild(a);
                        URL.revokeObjectURL(objectURL);
                    })
                    .catch(err => {
                        console.warn(__i18nT('s2'), err);
                        window.open(url, '_blank');
                    });
            }

            function renderRows(filter = '') {
                const keyword = filter.trim().toLowerCase();
                let filtered = scripts;
                if (keyword) {
                    filtered = scripts.filter(item => {
                        const name = getFileNameFromUrl(item.url).toLowerCase();
                        const desc = (item.desc || '').toLowerCase();
                        return name.includes(keyword) || desc.includes(keyword);
                    });
                }

                if (filtered.length === 0) {
                    container.innerHTML = `${__i18nT('s3')}`;
                    return;
                }

                let html = '';
                filtered.forEach(item => {
                    const filename = getFileNameFromUrl(item.url);
                    const desc = (item.desc || __i18nT('s4')).replace(/</g, '&lt;').replace(/>/g, '&gt;');
                    html += `
                        <div class="script-row">
                            <div class="script-info">
                                <div class="script-name" data-url="${item.url}">📄 ${filename}</div>
                                <div class="script-desc">${desc}</div>
                            </div>
                            <button class="script-download-btn" data-url="${item.url}${__i18nT('s5')}`;
                });
                container.innerHTML = html;

                container.querySelectorAll('.script-name, .script-download-btn').forEach(el => {
                    el.addEventListener('click', function(e) {
                        e.stopPropagation();
                        const url = this.dataset.url;
                        downloadFile(url);
                    });
                });
            }

            function loadData() {
                fetch(DATA_URL)
                    .then(res => {
                        if (!res.ok) throw new Error(__i18nT('s6'));
                        return res.json();
                    })
                    .then(data => {
                        // 固定加载中文数据
                        const list = data.zh || [];
                        if (!Array.isArray(list) || list.length === 0) {
                            container.innerHTML = __i18nT('s7');
                            return;
                        }
                        scripts = list;
                        renderRows();
                    })
                    .catch(err => {
                        console.error(__i18nT('s8'), err);
                        container.innerHTML = `${__i18nT('s9')}${err.message}</div>`;
                    });
            }

            searchInput.addEventListener('input', function() {
                renderRows(this.value);
            });

            loadData();
        })();
