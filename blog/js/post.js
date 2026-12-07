/*!
 * post.js — 文章页：根据 ?p= 的 Markdown 路径渲染正文、生成左侧目录、滚动高亮、
 *           代码复制、图片灯箱、上一篇 / 下一篇、中英切换
 *
 * 用法示例：
 *   post.html?p=posts/hello-blog.md
 *   post.html?p=https://raw.githubusercontent.com/user/repo/main/posts/x.md
 *
 * 文章只有一份，中英文共用这一个页面；切语言只换界面文字。
 */
(function () {
    'use strict';

    var I18N = window.BlogI18N;
    var MD = window.BlogMarkdown;
    var t = I18N.t;

    var state = {
        path: '',
        meta: {},
        lang: I18N.lang,
        toc: []
    };

    /* ------------------------------ 工具 ------------------------------ */

    function escape(text) {
        return String(text == null ? '' : text).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    function getParam(name) {
        try {
            return new URLSearchParams(location.search).get(name);
        } catch (e) {
            return null;
        }
    }

    function fetchText(path) {
        return fetch(path, { cache: 'no-store' }).then(function (res) {
            if (!res.ok) throw new Error('HTTP ' + res.status + ' · ' + path);
            return res.text();
        }).catch(function (err) {
            var local = window.BLOG_CONTENT && window.BLOG_CONTENT[path];
            if (typeof local === 'string') return local;
            throw err;
        });
    }

    function normalizeInput(raw) {
        var p = String(raw || '').trim();
        if (!p) return '';
        if (/^https?:\/\//i.test(p)) return p;

        var m = /^https?:\/\/[^/]+\/blog\/(.+)$/i.exec(p);
        if (m) p = m[1];

        p = p.replace(/^\.?\//, '').split('?')[0].split('#')[0];
        if (!/\.md$/i.test(p)) p += '.md';
        return p;
    }

    function readingMinutes(body) {
        if (I18N.lang === 'en') {
            var words = String(body || '').trim().split(/\s+/).filter(Boolean).length;
            return Math.max(1, Math.round(words / 220));
        }
        var chars = String(body || '').replace(/\s+/g, '').length;
        return Math.max(1, Math.round(chars / 400));
    }

    function setMeta(name, content) {
        if (!content) return;
        var el = document.querySelector('meta[name="' + name + '"]') ||
            document.querySelector('meta[property="' + name + '"]');
        if (!el) {
            el = document.createElement('meta');
            if (name.indexOf('og:') === 0) {
                el.setAttribute('property', name);
            } else {
                el.setAttribute('name', name);
            }
            document.head.appendChild(el);
        }
        el.setAttribute('content', content);
    }

    function toast(message) {
        var box = document.querySelector('.toast');
        if (!box) {
            box = document.createElement('div');
            box.className = 'toast';
            document.body.appendChild(box);
        }
        box.textContent = message;
        box.classList.add('show');
        clearTimeout(box._timer);
        box._timer = setTimeout(function () {
            box.classList.remove('show');
        }, 2200);
    }

    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            return navigator.clipboard.writeText(text);
        }
        return new Promise(function (resolve, reject) {
            var area = document.createElement('textarea');
            area.value = text;
            area.style.position = 'fixed';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            try {
                document.execCommand('copy');
                resolve();
            } catch (e) {
                reject(e);
            } finally {
                document.body.removeChild(area);
            }
        });
    }

    /* ------------------------------ 渲染 ------------------------------ */

    function updateHomeLinks() {
        var home = I18N.lang === 'en' ? 'home-en.html' : 'home.html';
        ['backBlogTop', 'backBlogBottom'].forEach(function (id) {
            var el = document.getElementById(id);
            if (el) el.href = home;
        });
        // 页眉那个按钮也回博客首页（博客内部的页面，不再往回跳主站）
        var backSite = document.getElementById('backSiteLink');
        if (backSite) backSite.href = home;
    }

    function buildToc(toc) {
        var items = toc.filter(function (h) {
            return h.level >= 2 && h.level <= 4;
        });
        if (!items.length) {
            items = toc.filter(function (h) { return h.level <= 3; });
        }

        var html = items.map(function (h) {
            return '<li class="lv' + h.level + '"><a href="#' + escape(h.id) +
                '" data-target="' + escape(h.id) + '">' + escape(h.text) + '</a></li>';
        }).join('');

        document.getElementById('tocList').innerHTML = html;
        document.getElementById('tocListMobile').innerHTML = html;
        document.getElementById('tocEmpty').style.display = items.length ? 'none' : '';
    }

    function renderArticle(text, parsed, path) {
        var meta = parsed.meta || {};
        var assetBase = /^https?:/i.test(path) ? path.replace(/[^\/]*$/, '') : path.replace(/[^\/]*$/, '');

        var result = MD.render(text, {
            assetBase: assetBase,
            postPage: 'post.html',
            lang: I18N.lang,
            allowHtml: true
        });

        state.toc = result.toc;

        var title = meta.title || (path.split('/').pop() || '').replace(/\.md$/i, '');
        document.title = title + ' - ' + t('siteTitle');
        setMeta('description', meta.summary || meta.description || '');
        setMeta('og:title', title);
        setMeta('og:description', meta.summary || meta.description || '');
        setMeta('og:url', 'https://www.biodatatools.top/blog/post.html?p=' + encodeURIComponent(path));
        if (meta.cover) {
            setMeta('og:image', /^https?:/i.test(meta.cover) ? meta.cover : 'https://www.biodatatools.top/blog/' + meta.cover);
        }

        var chip = document.getElementById('articleChip');
        chip.textContent = meta.category || '';
        chip.style.display = meta.category ? '' : 'none';

        document.getElementById('articleTitle').textContent = title;

        var metaItems = [];
        if (meta.date) metaItems.push('<span>' + escape(t('published')) + ' ' + escape(I18N.formatDate(meta.date)) + '</span>');
        if (meta.updated) metaItems.push('<span>' + escape(t('updated')) + ' ' + escape(I18N.formatDate(meta.updated)) + '</span>');
        metaItems.push('<span>' + escape(t('readingTime', { n: readingMinutes(parsed.body) })) + '</span>');
        if (meta.author) metaItems.push('<span>' + escape(meta.author) + '</span>');
        document.getElementById('articleMeta').innerHTML = metaItems.join('<span class="dot">·</span>');

        var tags = Array.isArray(meta.tags) ? meta.tags : (meta.tags ? [meta.tags] : []);
        document.getElementById('articleTags').innerHTML = tags.map(function (tag) {
            return '<span>' + escape(tag) + '</span>';
        }).join('');

        document.getElementById('articleBody').innerHTML = result.html;
        initLazyImages(document.getElementById('articleBody'));
        buildToc(result.toc);
    }

    function showState(title, desc) {
        document.title = title + ' - ' + t('siteTitle');
        document.getElementById('articleTitle').textContent = title;
        document.getElementById('articleChip').style.display = 'none';
        document.getElementById('articleMeta').innerHTML = '';
        document.getElementById('articleTags').innerHTML = '';
        document.getElementById('articleBody').innerHTML =
            '<div class="state-box"><span class="state-emoji">🧭</span>' + escape(desc) + '</div>';
        document.getElementById('tocList').innerHTML = '';
        document.getElementById('tocListMobile').innerHTML = '';
        document.getElementById('tocEmpty').style.display = 'none';
    }

    /* ------------------------------ 上一篇 / 下一篇 ------------------------------ */

    function sortByDateDesc(a, b) {
        return (Date.parse(b.date) || 0) - (Date.parse(a.date) || 0);
    }

    function readIndexPaths() {
        var data = window.BLOG_DATA || { posts: [] };
        return Promise.resolve((data.posts || []).map(String));
    }

    function loadNeighbors(currentPath) {
        readIndexPaths().then(function (paths) {
            return Promise.all(paths.map(function (p) {
                if (p === currentPath) {
                    return { path: p, title: state.meta.title || p, date: state.meta.date || '' };
                }
                return fetchText(p).then(function (content) {
                    var fm = MD.parseFrontMatter(content).meta || {};
                    return { path: p, title: fm.title || p, date: fm.date || '' };
                }).catch(function () {
                    return null;
                });
            }));
        }).then(function (list) {
            list = list.filter(Boolean).sort(sortByDateDesc);
            var index = -1;
            list.forEach(function (item, i) {
                if (item.path === currentPath) index = i;
            });
            if (index === -1) {
                document.getElementById('articleFoot').style.display = 'none';
                return;
            }

            var newer = index > 0 ? list[index - 1] : null;
            var older = index < list.length - 1 ? list[index + 1] : null;
            var foot = document.getElementById('articleFoot');

            function card(item, label, cls) {
                if (!item) {
                    return '<div class="pn-card ' + cls + ' disabled"><div class="pn-label">' + escape(label) +
                        '</div><div class="pn-title">—</div></div>';
                }
                var href = 'post.html?p=' + encodeURIComponent(item.path);
                return '<a class="pn-card ' + cls + '" href="' + href + '"><div class="pn-label">' +
                    escape(label) + '</div><div class="pn-title">' + escape(item.title) + '</div></a>';
            }

            foot.innerHTML = card(newer, t('prev'), 'prev') + card(older, t('next'), 'next');
        }).catch(function (err) {
            console.warn('[post] 相邻文章加载失败：', err);
        });
    }

    /* ------------------------------ 语言切换 ------------------------------ */

    /**
     * 文章只有一份，切语言不换文章也不换页面，
     * 只是重载一次，让页眉页脚、目录标题这些界面文字换成另一种语言。
     */
    function setupLangSwitch() {
        var btn = document.getElementById('langSwitchBtn');
        if (!btn) return;

        btn.addEventListener('click', function () {
            var other = I18N.other();
            I18N.setLang(other, true);
            try {
                var url = new URL(location.href);
                url.searchParams.set('lang', other);
                location.href = url.toString();
            } catch (e) {
                location.reload();
            }
        });
    }

    /* ------------------------------ 交互 ------------------------------ */

    function bindSideNav() {
        var btn = document.getElementById('toggleSideBtn');
        var nav = document.querySelector('.side-nav');
        var main = document.querySelector('.main');
        if (!btn || !nav || !main) return;

        btn.addEventListener('click', function () {
            nav.classList.toggle('hidden');
            main.classList.toggle('full-width');
        });

        // 翻到底部时目录跟着往上收，别压住页脚（跟主站首页一个做法）
        function updateNavBottom() {
            var footer = document.querySelector('#common-footer footer') ||
                document.getElementById('common-footer') ||
                document.querySelector('footer');
            if (!footer) return;

            var win = window.innerHeight;
            var rect = footer.getBoundingClientRect();
            var offset = 20;

            if (rect.top < win) offset = win - rect.top + 20;

            // 留一点高度，别收成一条缝
            offset = Math.min(offset, Math.max(20, win - 300));
            offset = Math.max(offset, 20);

            nav.style.bottom = offset + 'px';
        }

        window.addEventListener('scroll', updateNavBottom, { passive: true });
        window.addEventListener('resize', updateNavBottom);
        setTimeout(updateNavBottom, 300);
        setTimeout(updateNavBottom, 1200);
    }

    function bindScroll() {
        var progress = document.getElementById('readProgress');
        var current = null;
        var ticking = false;

        function activeId() {
            var offset = 150;
            var active = null;
            document.querySelectorAll('#articleBody .md-heading[id]').forEach(function (h) {
                if (h.getBoundingClientRect().top - offset <= 0) active = h.id;
            });
            return active;
        }

        function update() {
            ticking = false;

            var doc = document.documentElement;
            var max = doc.scrollHeight - window.innerHeight;
            var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
            if (progress) progress.style.width = Math.max(0, Math.min(100, pct)) + '%';

            var id = activeId();
            if (!id && window.scrollY < 120) {
                var first = document.querySelector('.toc-list a[data-target]');
                if (first) id = first.getAttribute('data-target');
            }
            if (id === current) return;
            current = id;

            document.querySelectorAll('.toc-list a[data-target]').forEach(function (a) {
                a.classList.toggle('active', a.getAttribute('data-target') === id);
            });
        }

        window.addEventListener('scroll', function () {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(update);
        }, { passive: true });

        window.addEventListener('resize', update);
        update();

        document.addEventListener('click', function (e) {
            var link = e.target.closest('.toc-list a[data-target]');
            if (!link) return;
            var target = document.getElementById(link.getAttribute('data-target'));
            if (!target) return;
            e.preventDefault();
            var top = target.getBoundingClientRect().top + window.scrollY - 145;
            window.scrollTo({ top: top, behavior: 'smooth' });

            var mobile = document.getElementById('tocMobile');
            if (mobile && mobile.open) mobile.open = false;
        });
    }

    function bindCopy() {
        document.addEventListener('click', function (e) {
            var btn = e.target.closest('.md-code-copy');
            if (!btn) return;

            var box = btn.closest('.md-code');
            var code = box ? box.querySelector('code') : null;
            if (!code) return;

            copyText(code.innerText || code.textContent || '').then(function () {
                var old = btn.textContent;
                btn.textContent = t('copied');
                setTimeout(function () { btn.textContent = old; }, 1600);
            }).catch(function () {
                toast(t('loadError'));
            });
        });
    }

    function initLazyImages(root) {
        if (!root) return;
        var imgs = root.querySelectorAll('img.md-img[data-src]');
        if (!imgs.length) return;

        function load(img) {
            var real = img.getAttribute('data-src');
            if (!real) return;
            var fb = img.getAttribute('data-fallback');
            img.removeAttribute('data-src');
            img.removeAttribute('data-fallback');
            if (fb) {
                img.addEventListener('error', function () {
                    img.onerror = null;
                    img.src = fb;
                }, { once: true });
            }
            img.src = real;
        }

        if (typeof IntersectionObserver === 'undefined') {
            Array.prototype.forEach.call(imgs, load);
            return;
        }

        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    io.unobserve(entry.target);
                    load(entry.target);
                }
            });
        }, { rootMargin: '400px 0px' });

        Array.prototype.forEach.call(imgs, function (img) { io.observe(img); });
    }

    function bindLightbox() {
        var lightbox = document.getElementById('lightbox');
        if (!lightbox) return;
        var img = lightbox.querySelector('img');

        document.getElementById('articleBody').addEventListener('click', function (e) {
            var target = e.target.closest('img.md-img');
            if (!target) return;
            img.src = target.currentSrc || target.getAttribute('data-src') || target.src;
            lightbox.classList.add('show');
        });

        lightbox.addEventListener('click', function () {
            lightbox.classList.remove('show');
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') lightbox.classList.remove('show');
        });
    }

    /* ------------------------------ 启动 ------------------------------ */

    function boot() {
        I18N.apply(document);
        updateHomeLinks();
        bindSideNav();
        bindScroll();
        bindCopy();
        bindLightbox();

        var raw = getParam('p') || getParam('post') || getParam('md') || getParam('file');
        var path = normalizeInput(raw);

        if (!path) {
            showState(t('pickTitle'), t('pickDesc'));
            I18N.loadFooter();
            return;
        }

        state.path = path;

        fetchText(path).then(function (text) {
            var parsed = MD.parseFrontMatter(text);
            var meta = parsed.meta || {};

            // 界面语言：?lang= 优先，其次记住的上次选择；正文内容不受影响
            var urlLang = getParam('lang');
            if (urlLang === 'zh' || urlLang === 'en') {
                I18N.setLang(urlLang, true);
            }
            I18N.apply(document);
            updateHomeLinks();
            state.lang = I18N.lang;
            state.meta = meta;
            document.documentElement.lang = t('htmlLang');

            renderArticle(text, parsed, path);
            setupLangSwitch();
            loadNeighbors(path);
            I18N.loadFooter();
        }).catch(function (err) {
            console.error('[post] 文章加载失败：', err);
            showState(t('notFoundTitle'), t('notFoundDesc'));
            setupLangSwitch();
            I18N.loadFooter();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
