/* 997 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["997"] = { zh: {"s1":"下载请求失败","s2":"fetch 下载失败，回退到打开链接:","s3":"<div class=\"no-result\">😕 没有匹配的软件</div>","s4":"未命名","s5":"\">⬇ 下载</button>","s6":"\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"link-open-btn\">🔗 打开</a>","s7":"网络请求失败","s8":"<div class=\"no-result\">暂无软件数据</div>","s9":"加载软件数据失败:","s10":"<div class=\"no-result\">❌ 加载失败，请检查数据文件。<br>"}, en: {"s1":"Download request failed","s2":"Fetch download failed, fallback to opening link:","s3":"<div class=\"no-result\">😕 No matching software found</div>","s4":"Unnamed","s5":"\">⬇ Download</button>","s6":"\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"link-open-btn\">🔗 Open</a>","s7":"Network request failed","s8":"<div class=\"no-result\">No software data available</div>","s9":"Failed to load software data:","s10":"<div class=\"no-result\">❌ Failed to load data. Please check the data file.<br>"} };
/* 997.Software_download.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "997");
(function() {
            const DATA_URL = '../COMMON/software.json';
            const container = document.getElementById('linkContainer');
            const searchInput = document.getElementById('searchInput');
            let software = [];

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
                let filtered = software;
                if (keyword) {
                    filtered = software.filter(item => {
                        const title = (item.title || '').toLowerCase();
                        const desc = (item.desc || '').toLowerCase();
                        return title.includes(keyword) || desc.includes(keyword);
                    });
                }

                if (filtered.length === 0) {
                    container.innerHTML = `${__i18nT('s3')}`;
                    return;
                }

                let html = '';
                filtered.forEach(item => {
                    const title = (item.title || __i18nT('s4')).replace(/</g, '&lt;').replace(/>/g, '&gt;');
                    const desc = (item.desc || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
                    const url = item.url || '#';
                    const type = item.type || 'link';  // 默认为 link

                    let buttonHtml;
                    if (type === 'download') {
                        buttonHtml = `<button class="link-open-btn download-btn" data-url="${url}${__i18nT('s5')}`;
                    } else {
                        buttonHtml = `<a href="${url}${__i18nT('s6')}`;
                    }

                    html += `
                        <div class="link-row">
                            <div class="link-info">
                                <a href="${url}" target="_blank" rel="noopener noreferrer" class="link-title">${title}</a>
                                <div class="link-desc">${desc}</div>
                            </div>
                            ${buttonHtml}
                        </div>
                    `;
                });
                container.innerHTML = html;

                container.querySelectorAll('.download-btn').forEach(btn => {
                    btn.addEventListener('click', function(e) {
                        e.stopPropagation();
                        const url = this.dataset.url;
                        if (url) downloadFile(url);
                    });
                });
            }

            function loadData() {
                fetch(DATA_URL)
                    .then(res => {
                        if (!res.ok) throw new Error(__i18nT('s7'));
                        return res.json();
                    })
                    .then(data => {
                        const list = data.zh || [];
                        if (!Array.isArray(list) || list.length === 0) {
                            container.innerHTML = __i18nT('s8');
                            return;
                        }
                        software = list;
                        renderRows();
                    })
                    .catch(err => {
                        console.error(__i18nT('s9'), err);
                        container.innerHTML = `${__i18nT('s10')}${err.message}</div>`;
                    });
            }

            searchInput.addEventListener('input', function() {
                renderRows(this.value);
            });

            loadData();
        })();
