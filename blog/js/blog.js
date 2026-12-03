/*!
 * blog.js — 博客首页：读取文章索引（Markdown + 外部链接）、分类筛选、搜索、语言切换
 */
(function () {
    'use strict';

    var I18N = window.BlogI18N;
    var MD = window.BlogMarkdown;
    var LANG = I18N.lang;
    var t = I18N.t;

    var store = { posts: [], category: '' };

    /* ------------------------------ 工具 ------------------------------ */

    function escape(text) {
        return String(text == null ? '' : text).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    function fetchText(path) {
        return fetch(path, { cache: 'no-store' }).then(function (res) {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            return res.text();
        }).catch(function (err) {
            // 本地双击打开时 fetch 会被拦，退回 posts/content.js 里预存的一份
            var local = window.BLOG_CONTENT && window.BLOG_CONTENT[path];
            if (typeof local === 'string') return local;
            throw err;
        });
    }

    function readingMinutes(body) {
        if (LANG === 'en') {
            var words = String(body || '').trim().split(/\s+/).filter(Boolean).length;
            return Math.max(1, Math.round(words / 220));
        }
        var chars = String(body || '').replace(/\s+/g, '').length;
        return Math.max(1, Math.round(chars / 400));
    }

    /* ------------------------------ 数据 ------------------------------ */

    function buildMarkdownPost(path, text) {
        var parsed = MD.parseFrontMatter(text);
        var meta = parsed.meta || {};
        var file = path.split('/').pop().replace(/\.md$/i, '');

        return {
            kind: 'md',
            path: path,
            title: meta.title || file,
            date: meta.date || '',
            category: meta.category || '笔记',
            summary: meta.summary || meta.description || '',
            tags: Array.isArray(meta.tags) ? meta.tags : (meta.tags ? [meta.tags] : []),
            cover: meta.cover || '',
            coverWide: meta.coverWide || meta.cover || '',
            minutes: readingMinutes(parsed.body),
            // 文章只有一份，中英文首页都指向同一个 post.html
            url: 'post.html?p=' + encodeURIComponent(path),
            external: false,
            sortTime: meta.date ? (Date.parse(meta.date) || 0) : 0
        };
    }

    /**
     * posts.js 里的外部链接条目，也兼容旧的 tab 分隔文本行
     */
    function buildLinkPosts(items) {
        return (items || []).map(function (item) {
            if (!item) return null;

            var raw = typeof item === 'string' ? item.split('\t') : null;
            var category = raw ? (raw[0] || '').trim() : String(item.category || '').trim();
            var title = raw ? (raw[1] || '').trim() : String(item.title || '').trim();
            var path = raw ? (raw[2] || '').trim() : String(item.url || '').trim();
            var cover = raw ? (raw[3] || '').trim() : String(item.cover || '').trim();
            var desc = raw ? (raw[4] || '').trim() : String(item.summary || item.desc || '').trim();
            if (!category || !title || !path) return null;

            var external = /^https?:\/\//i.test(path);
            var domain = '';
            if (external) {
                var m = /^https?:\/\/([^/]+)/i.exec(path);
                domain = m ? m[1].replace(/^www\./, '') : '';
            }

            return {
                kind: 'legacy',
                lang: raw ? 'zh' : String(item.lang || '').toLowerCase(),
                title: title,
                category: category,
                summary: desc,
                date: '',
                tags: [],
                cover: cover ? (/^https?:\/\//i.test(cover) ? cover : 'images/' + cover) : '',
                minutes: 0,
                url: external ? path : 'document/' + path,
                external: external,
                domain: domain,
                sortTime: 0
            };
        }).filter(Boolean);
    }

    function loadMarkdown(paths) {
        return Promise.all(paths.map(function (path) {
            return fetchText(path).then(function (text) {
                return buildMarkdownPost(path, text);
            }).catch(function () {
                return null;
            });
        })).then(function (posts) {
            return posts.filter(Boolean);
        });
    }

    function loadAll() {
        // 文章清单只有一份，中英文都在 posts/posts.js 里，按 front matter 的 lang 分
        var data = window.BLOG_DATA || { posts: [], links: [] };
        return loadMarkdown((data.posts || []).map(String)).then(function (posts) {
            return { markdown: posts, legacy: buildLinkPosts(data.links || []) };
        });
    }

    /* ------------------------------ 渲染 ------------------------------ */

    function renderFeatured(post) {
        var wrap = document.getElementById('featuredWrap');
        wrap.innerHTML = '';
        if (!post) {
            wrap.style.display = 'none';
            return;
        }
        wrap.style.display = '';

        var meta = [];
        if (post.category) meta.push('<span>' + escape(post.category) + '</span>');
        if (post.date) meta.push('<span>' + escape(I18N.formatDate(post.date)) + '</span>');
        if (post.minutes) meta.push('<span>' + escape(t('readingTime', { n: post.minutes })) + '</span>');

        var card = document.createElement('a');
        card.className = 'featured';
        card.href = post.url;
        card.setAttribute('aria-label', post.title);

        card.innerHTML =
            '<div class="featured-cover">' +
                (post.coverWide || post.cover
                    ? '<img src="' + escape(post.coverWide || post.cover) + '" alt="" loading="lazy" onerror="this.style.display=\'none\'">'
                    : '') +
            '</div>' +
            '<div class="featured-body">' +
                '<span class="featured-label">' + escape(t('featured')) + '</span>' +
                '<div class="featured-title">' + escape(post.title) + '</div>' +
                (post.summary ? '<div class="featured-desc">' + escape(post.summary) + '</div>' : '') +
                '<div class="featured-meta">' + meta.join('') + '</div>' +
            '</div>';

        wrap.appendChild(card);
    }

    function buildRow(post) {
        var row = document.createElement('a');
        row.className = 'post-row';
        row.href = post.url;
        if (post.external) {
            row.target = '_blank';
            row.rel = 'noopener noreferrer';
        }

        row.dataset.search = [post.title, post.summary, post.category, (post.tags || []).join(' ')]
            .join(' ').toLowerCase();
        row.dataset.category = post.category || '';

        var metaBits = [];
        if (post.date) metaBits.push(escape(I18N.formatDate(post.date)));
        if (post.minutes) metaBits.push(escape(t('readingTime', { n: post.minutes })));
        if (post.external && post.domain) metaBits.push(escape(post.domain));

        row.innerHTML =
            '<div class="row-thumb' + (post.cover ? '' : ' empty') + '">' +
                (post.cover ? '<img src="' + escape(post.cover) + '" alt="" loading="lazy" onerror="this.parentNode.classList.add(\'empty\');this.remove()">' : '') +
            '</div>' +
            '<div class="row-body">' +
                '<div class="row-meta">' +
                    '<span class="post-chip' + (post.external ? ' external' : '') + '">' +
                        escape(post.external ? (LANG === 'en' ? 'External' : '外部链接') : post.category) +
                    '</span>' +
                    (metaBits.length ? '<span class="row-sub">' + metaBits.join(' · ') + '</span>' : '') +
                '</div>' +
                '<div class="row-title">' + escape(post.title) + '</div>' +
                (post.summary ? '<div class="row-desc">' + escape(post.summary) + '</div>' : '') +
            '</div>' +
            '<span class="row-go">' + (post.external ? '↗' : '→') + '</span>';

        return row;
    }

    function renderList(posts) {
        var listWrap = document.getElementById('listWrap');
        var countEl = document.getElementById('postCount');
        listWrap.innerHTML = '';
        countEl.textContent = t('postCount', { n: posts.length });

        if (!posts.length) {
            listWrap.innerHTML = '<div class="state-box"><span class="state-emoji">🌱</span>' +
                escape(LANG === 'en'
                    ? 'No posts yet. Drop a Markdown file into posts/ and add it to posts/posts.js.'
                    : '这里还没有文章，去 posts/ 下放一篇 Markdown，再写进 posts/posts.js 就会出现在这里。') +
                '</div>';
            return;
        }

        posts.forEach(function (post) {
            listWrap.appendChild(buildRow(post));
        });

        var empty = document.createElement('div');
        empty.className = 'state-box';
        empty.id = 'emptyState';
        empty.style.display = 'none';
        empty.innerHTML = '<span class="state-emoji">🔍</span>' + escape(t('empty'));
        listWrap.appendChild(empty);
    }

    function renderCategories(posts) {
        var list = document.getElementById('catList');
        list.innerHTML = '';

        var counts = new Map();
        posts.forEach(function (post) {
            var key = post.category || t('all');
            counts.set(key, (counts.get(key) || 0) + 1);
        });

        function item(label, value, count) {
            var li = document.createElement('li');
            var a = document.createElement('a');
            a.href = 'javascript:void(0)';
            a.dataset.category = value;
            if (value === store.category) a.className = 'active';
            a.innerHTML = '<span>' + escape(label) + '</span><em>' + count + '</em>';
            a.addEventListener('click', function () {
                store.category = value;
                list.querySelectorAll('a').forEach(function (x) {
                    x.classList.toggle('active', x.dataset.category === value);
                });
                applyFilter();
            });
            li.appendChild(a);
            list.appendChild(li);
        }

        item(t('allShort'), '', posts.length);
        counts.forEach(function (count, category) {
            item(category, category, count);
        });
    }

    function renderNotice() {
        var wrap = document.getElementById('noticeWrap');
        var file = LANG === 'en' ? 'notice-en.txt' : 'notice.txt';
        fetchText(file).then(function (text) {
            var clean = String(text || '').trim();
            if (!clean) return;
            // 文案自带 emoji 时去掉，避免和图标重复
            if (/^\p{Extended_Pictographic}/u.test(clean)) {
                clean = clean.replace(/^[^\p{L}\p{N}]+/u, '');
            }
            wrap.innerHTML = '<div class="side-block">' +
                '<div class="side-title">' + escape(t('notice')) + '</div>' +
                '<div class="notice-text">' + escape(clean) + '</div></div>';
        }).catch(function () { /* 没有公告就不显示 */ });
    }

    /* ------------------------------ 交互 ------------------------------ */

    function applyFilter() {
        var input = document.getElementById('postSearchInput');
        var kw = input ? input.value.trim().toLowerCase() : '';
        var cat = store.category;

        var featured = document.getElementById('featuredWrap');
        if (featured) featured.style.display = (kw || cat) ? 'none' : '';

        var visible = 0;
        document.querySelectorAll('.post-row').forEach(function (row) {
            var textHit = !kw || (row.dataset.search || '').indexOf(kw) !== -1;
            var catHit = !cat || row.dataset.category === cat;
            var hit = textHit && catHit;
            row.style.display = hit ? '' : 'none';
            if (hit) visible++;
        });

        var empty = document.getElementById('emptyState');
        if (empty) empty.style.display = visible ? 'none' : '';
    }

    function bindSearch() {
        var input = document.getElementById('postSearchInput');
        if (!input) return;
        input.addEventListener('input', applyFilter);
    }

    function bindLangSwitch() {
        var btn = document.getElementById('langSwitchBtn');
        if (!btn) return;
        btn.addEventListener('click', function () {
            // 首页仍是中英各一页；记住选择，进文章页后界面语言跟着走
            var other = LANG === 'zh' ? 'en' : 'zh';
            I18N.setLang(other, true);
            location.href = other === 'en' ? 'home-en.html' : 'home.html';
        });
    }

    /* ------------------------------ 启动 ------------------------------ */

    function boot() {
        I18N.apply(document);
        document.title = LANG === 'en' ? 'Di Shang Fei Zhu · Blog' : '地上飞猪的博客 - BioDataTools';

        // 首页页眉保持主站原样：回主站首页
        var backSite = document.getElementById('backSiteLink');
        if (backSite) backSite.href = LANG === 'en' ? '../index.html' : '../index-ch.html';
        var siteHome = document.getElementById('siteHomeLink');
        if (siteHome) siteHome.href = LANG === 'en' ? '../index.html' : '../index-ch.html';
        var sitePlot = document.getElementById('sitePlotLink');
        if (sitePlot) sitePlot.href = LANG === 'en' ? '../BioStatPlot/home.html' : '../BioStatPlot/home-ch.html';

        bindLangSwitch();
        bindSearch();
        renderNotice();
        I18N.loadFooter();

        loadAll().then(function (data) {
            // 文章只有一份，中英文首页列的是同一批，不再按语言分
            var posts = data.markdown.slice().sort(function (a, b) {
                return (b.sortTime || 0) - (a.sortTime || 0);
            });

            // 外部链接不分语言，中英文首页都列出来
            posts = posts.concat(data.legacy);

            store.posts = posts;

            var latest = posts.find(function (post) { return post.kind === 'md' && !post.external; });

            renderFeatured(latest || posts[0]);
            renderCategories(posts);
            renderList(posts);
        }).catch(function (err) {
            document.getElementById('listWrap').innerHTML =
                '<div class="state-box"><span class="state-emoji">⚠️</span>' + escape(t('loadError')) + '</div>';
            console.error('[blog] 文章加载失败：', err);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
