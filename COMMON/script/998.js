/* 998 的本地化字典，仅本工具使用 */
window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
window.__SITE_I18N_DICT["998"] = { zh: {"s1":"<div class=\"no-result\">😕 没有匹配的链接</div>","s2":"未命名","s3":"\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"link-open-btn\">🔗 打开</a>\n                        </div>\n                    ","s4":"网络请求失败","s5":"<div class=\"no-result\">暂无链接数据</div>","s6":"加载链接数据失败:","s7":"<div class=\"no-result\">❌ 加载失败，请检查数据文件。<br>"}, en: {"s1":"<div class=\"no-result\">😕 No matching links found</div>","s2":"Unnamed","s3":"\" target=\"_blank\" rel=\"noopener noreferrer\" class=\"link-open-btn\">🔗 Open</a>\n                        </div>\n                    ","s4":"Network request failed","s5":"<div class=\"no-result\">No link data available</div>","s6":"Failed to load link data:","s7":"<div class=\"no-result\">❌ Failed to load data. Please check the data file.<br>"} };
/* 998.Links.html | 逻辑未改动，仅字符串改为 i18n 字典调用 */
const __i18nT = window.SITE_I18N.t.bind(null, "998");
(function() {
            const DATA_URL = '../COMMON/links.json';
            const container = document.getElementById('linkContainer');
            const searchInput = document.getElementById('searchInput');
            let links = [];

            function detectLanguage() {
                const path = window.location.pathname;
                if (path.includes('/ch/')) return 'zh';
                if (path.includes('/en/')) return 'en';
                // 默认英文（可按需改为 'zh'）
                return 'en';
            }

            function renderRows(filter = '') {
                const keyword = filter.trim().toLowerCase();
                let filtered = links;
                if (keyword) {
                    filtered = links.filter(item => {
                        const title = (item.title || '').toLowerCase();
                        const desc = (item.desc || '').toLowerCase();
                        return title.includes(keyword) || desc.includes(keyword);
                    });
                }

                if (filtered.length === 0) {
                    container.innerHTML = `${__i18nT('s1')}`;
                    return;
                }

                let html = '';
                filtered.forEach(item => {
                    const title = (item.title || __i18nT('s2')).replace(/</g, '&lt;').replace(/>/g, '&gt;');
                    const desc = (item.desc || '').replace(/</g, '&lt;').replace(/>/g, '&gt;');
                    const url = item.url || '#';
                    html += `
                        <div class="link-row">
                            <div class="link-info">
                                <a href="${url}" target="_blank" rel="noopener noreferrer" class="link-title">${title}</a>
                                <div class="link-desc">${desc}</div>
                            </div>
                            <a href="${url}${__i18nT('s3')}`;
                });
                container.innerHTML = html;
            }

            function loadData() {
                fetch(DATA_URL)
                    .then(res => {
                        if (!res.ok) throw new Error(__i18nT('s4'));
                        return res.json();
                    })
                    .then(data => {
                        // data 现在是 { zh: [...], en: [...] }
                        const lang = detectLanguage();
                        const list = data[lang] || data.en || [];
                        if (!Array.isArray(list) || list.length === 0) {
                            container.innerHTML = __i18nT('s5');
                            return;
                        }
                        links = list;
                        renderRows();
                    })
                    .catch(err => {
                        console.error(__i18nT('s6'), err);
                        container.innerHTML = `${__i18nT('s7')}${err.message}</div>`;
                    });
            }

            searchInput.addEventListener('input', function() {
                renderRows(this.value);
            });

            loadData();
        })();
