/*!
 * i18n.js — 博客中英双语文案与语言切换
 */
(function (global) {
    'use strict';

    var STORAGE_KEY = 'bdt-blog-lang';

    var DICT = {
        zh: {
            htmlLang: 'zh-CN',
            siteTitle: '地上飞猪的博客',
            siteSub: '生物信息学、组学分析与数据可视化',
            introTitle: '生物信息学笔记',
            introDesc: '工具、组学分析与可视化的实践记录。',
            navTitle: '📚 博客导航',
            navHome: '博客首页',
            navLatest: '最新文章',
            navCategories: '文章分类',
            navLinks: '相关站点',
            searchPlaceholder: '🔍 搜索标题、标签或摘要…',
            featured: '最新发布',
            latest: '最新文章',
            all: '全部文章',
            readMore: '阅读全文 →',
            loading: '正在加载文章…',
            empty: '没有找到匹配的文章',
            loadError: '文章列表加载失败，请稍后重试',
            postCount: '共 {n} 篇文章',
            minutes: '分钟',
            readingTime: '约 {n} 分钟读完',
            published: '发布于',
            updated: '更新于',
            toc: '目录',
            tocEmpty: '本文暂无小节',
            copy: '复制',
            copied: '已复制',
            prev: '上一篇',
            next: '下一篇',
            backBlog: '返回博客首页',
            backSite: '返回BioDataTools',
            bilibili: '前往B站主页',
            github: 'GitHub项目',
            tags: '标签',
            langBtn: '🌐 English',
            notFoundTitle: '没有找到这篇文章',
            notFoundDesc: '链接可能已失效，或者文章还没有发布。',
            pickTitle: '请选择一篇文章',
            pickDesc: '从博客首页进入，或在网址后加上 ?p=你的 Markdown 路径。',
            backTop: '回到顶部',
            aboutTitle: '关于博主',
            aboutName: '地上飞猪',
            aboutDesc: '世界和平，国泰民安！',
            allShort: '全部',
            notice: '公告',
            langMissing: '这篇文章暂时没有另一种语言的版本',
            unitPost: '篇'
        },
        en: {
            htmlLang: 'en',
            siteTitle: 'Di Shang Fei Zhu · Blog',
            siteSub: 'Bioinformatics, Omics Analysis and Data Visualization',
            introTitle: 'Bioinformatics notes',
            introDesc: 'Notes on tools, omics analysis and visualization.',
            navTitle: '📚 Blog',
            navHome: 'Home',
            navLatest: 'Latest',
            navCategories: 'Categories',
            navLinks: 'Related sites',
            searchPlaceholder: '🔍 Search titles, tags or summaries…',
            featured: 'Latest post',
            latest: 'Latest posts',
            all: 'All posts',
            readMore: 'Read more →',
            loading: 'Loading posts…',
            empty: 'No matching posts',
            loadError: 'Failed to load the post list, please retry later',
            postCount: '{n} posts in total',
            minutes: 'min',
            readingTime: 'About {n} min read',
            published: 'Published',
            updated: 'Updated',
            toc: 'Contents',
            tocEmpty: 'No sections in this post',
            copy: 'Copy',
            copied: 'Copied',
            prev: 'Previous',
            next: 'Next',
            backBlog: 'Back to blog',
            backSite: 'Back to BioDataTools',
            bilibili: 'Bilibili Channel',
            github: 'GitHub',
            tags: 'Tags',
            langBtn: '🌐 中文',
            notFoundTitle: 'Post not found',
            notFoundDesc: 'The link may be broken, or the post has not been published yet.',
            pickTitle: 'Choose a post',
            pickDesc: 'Open one from the blog home page, or append ?p=your/markdown/path to the URL.',
            backTop: 'Back to top',
            aboutTitle: 'About',
            aboutName: 'Di Shang Fei Zhu',
            aboutDesc: 'Peace for the world, prosperity for all.',
            allShort: 'All',
            notice: 'Notice',
            langMissing: 'This post is not available in the other language yet',
            unitPost: 'posts'
        }
    };

    function normalize(lang) {
        return lang === 'en' ? 'en' : 'zh';
    }

    function detect() {
        try {
            var q = new URLSearchParams(location.search).get('lang');
            if (q === 'zh' || q === 'en') return q;
        } catch (e) { /* ignore */ }

        // 中英文分页面：home.html 中文，home-en.html 英文，页面自己说了算
        if (window.BLOG_PAGE_LANG === 'zh' || window.BLOG_PAGE_LANG === 'en') {
            return window.BLOG_PAGE_LANG;
        }

        try {
            var saved = localStorage.getItem(STORAGE_KEY);
            if (saved === 'zh' || saved === 'en') return saved;
        } catch (e) { /* ignore */ }

        var nav = (navigator.language || navigator.userLanguage || 'zh').toLowerCase();
        return nav.indexOf('zh') === 0 ? 'zh' : 'en';
    }

    var current = normalize(detect());

    function t(key, vars) {
        var table = DICT[current] || DICT.zh;
        var text = table[key];
        if (text === undefined) text = (DICT.zh[key] !== undefined ? DICT.zh[key] : key);
        if (vars) {
            Object.keys(vars).forEach(function (k) {
                text = text.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]);
            });
        }
        return text;
    }

    function formatDate(value) {
        if (!value) return '';
        var m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(String(value));
        if (!m) return String(value);

        if (current === 'zh') {
            return m[1] + '年' + parseInt(m[2], 10) + '月' + parseInt(m[3], 10) + '日';
        }
        var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
            'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        return months[parseInt(m[2], 10) - 1] + ' ' + parseInt(m[3], 10) + ', ' + m[1];
    }

    function apply(root) {
        var scope = root || document;
        document.documentElement.lang = t('htmlLang');

        scope.querySelectorAll('[data-i18n]').forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            if (key) el.textContent = t(key);
        });
        scope.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-placeholder');
            if (key) el.setAttribute('placeholder', t(key));
        });
        scope.querySelectorAll('[data-i18n-title]').forEach(function (el) {
            var key = el.getAttribute('data-i18n-title');
            if (key) el.setAttribute('title', t(key));
        });
    }

    function store(lang) {
        try {
            localStorage.setItem(STORAGE_KEY, normalize(lang));
        } catch (e) { /* ignore */ }
    }

    function setLang(lang, persist) {
        var next = normalize(lang);
        var changed = next !== current;
        current = next;
        if (persist) store(next);
        BlogI18N.lang = current;
        return changed;
    }

    function withLang(url, lang) {
        if (!url) return url;
        var sep = url.indexOf('?') === -1 ? '?' : '&';
        return url.replace(/([?&])lang=(zh|en)/g, '$1').replace(/[?&]$/, '') + sep + 'lang=' + lang;
    }

    function loadFooter() {
        var file = current === 'en' ? 'footer-en.js' : 'footer.js';
        var script = document.createElement('script');
        script.src = '../COMMON/' + file;
        script.onerror = function () {
            var fallback = document.createElement('script');
            fallback.src = '../COMMON/footer.js';
            document.body.appendChild(fallback);
        };
        document.body.appendChild(script);
    }

    var BlogI18N = {
        lang: current,
        other: function () { return current === 'en' ? 'zh' : 'en'; },
        t: t,
        formatDate: formatDate,
        apply: apply,
        store: store,
        setLang: setLang,
        withLang: withLang,
        loadFooter: loadFooter,
        dict: DICT
    };

    global.BlogI18N = BlogI18N;
})(typeof window !== 'undefined' ? window : globalThis);
