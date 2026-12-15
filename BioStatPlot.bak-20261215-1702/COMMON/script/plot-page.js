(function () {
    'use strict';

    const me = document.currentScript;
    const BASE = me && me.src ? me.src.replace(/[^/]*$/, '') : '../COMMON/script/';
    const PAGE = (me && me.getAttribute('data-page')) || guessPage();
    const isEn = window.location.pathname.indexOf('/en/') >= 0;

    function guessPage() {
        const m = /(?:^|\/)(\d{3}|s\d{3})\.html$/.exec(window.location.pathname || '');
        return m ? m[1] : '';
    }

    function loadOne(name) {
        return new Promise(function (resolve) {
            const url = BASE + name + '.js';
            const s = document.createElement('script');
            s.src = url;
            s.async = false;
            s.onload = function () { resolve(true); };
            s.onerror = function () { resolve(false); };
            document.head.appendChild(s);
        });
    }

    function shellPaths(M) {
        const list = [];
        M.SHELL.forEach(function (name) {
            if (name === 'plot-footer') {
                list.push(isEn ? 'plot-footer-en' : 'plot-footer');
                return;
            }
            list.push(M.PATHS[name] || name);
        });
        return list;
    }

    function modulePaths(M, page) {
        const set = new Set();
        (M.PAGES[page] || []).forEach(function (group) {
            (M.GROUPS[group] || []).forEach(function (path) { set.add(path); });
        });
        const list = Array.from(set);
        list.sort(function (a, b) {
            const ia = M.ORDER.indexOf(a);
            const ib = M.ORDER.indexOf(b);
            return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
        });
        return list;
    }

    function resolvePaths(M, page) {
        const list = shellPaths(M).concat(modulePaths(M, page));
        if (M.EXAMPLES.indexOf(page) >= 0) list.push(M.EXAMPLE_DIR + '/' + page);
        list.push(M.CHART_DIR + '/' + page);
        return list;
    }

    loadOne('manifest').then(function (ok) {
        const M = window.PlotManifest;
        if (!ok || !M) {
            console.warn('[plot-page] manifest 加载失败');
            return;
        }
        if (!M.PAGES[PAGE]) {
            console.warn('[plot-page] 未登记的页号：' + PAGE);
            return;
        }
        const list = resolvePaths(M, PAGE);
        let i = 0;
        (function next() {
            if (i >= list.length) {
                document.documentElement.setAttribute('data-page', PAGE);
                return;
            }
            loadOne(list[i++]).then(next);
        })();
    });
})();
