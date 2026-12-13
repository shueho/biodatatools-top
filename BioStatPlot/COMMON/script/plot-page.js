
(function () {
    'use strict';

    const me = document.currentScript;
    const BASE = me && me.src ? me.src.replace(/[^/]*$/, '') : '../COMMON/script/';
    const PAGE = (me && me.getAttribute('data-page')) || guessPage();

    function guessPage() {
        const m = /(?:^|\/)(\d{3})\.html$/.exec(window.location.pathname || '');
        return m ? m[1] : '';
    }

    const isEn = window.location.pathname.indexOf('/en/') >= 0;

    const ORDER = [
        'plot-bootstrap',
        'plot-header',
        'plot-footer',
        'plot-footer-en',
        'donate-widget-left',
        'plot-common',
        'plot-canvas',
        'plot-i18n',
        'plot-app',
        'plot-mini-preview',
        'plot-shapes',
        'plot-formula',
        'plot-axis',
        'plot-continuous-palette',
        'plot-color-bar',
        'stat-common',
        'stat-test',
        'stat-fitting',
        'plot-errorbar',
        'plot-test',
        'bar-common',
        'box-common',
        'line-common',
        'scatter-common',
        'heatmap-common',
        'plot-stacked',
        'plot-facet'
    ];

    const GROUPS = {
        shell: ['plot-bootstrap', 'plot-header', 'plot-footer', 'donate-widget-left'],
        core: ['plot-common', 'plot-canvas', 'plot-i18n', 'plot-app', 'plot-mini-preview'],

        coreLite: ['plot-common', 'plot-canvas', 'plot-i18n', 'plot-mini-preview'],

        axis: ['plot-axis'],
        shapes: ['plot-shapes'],
        formula: ['plot-formula'],
        errorbar: ['plot-errorbar'],
        stacked: ['plot-stacked'],
        facet: ['plot-facet'],
        plottest: ['plot-test'],

        bar: ['bar-common'],
        box: ['box-common'],
        line: ['line-common'],
        scatter: ['scatter-common'],
        heatmap: ['heatmap-common'],

        stat: ['stat-common'],
        stattest: ['stat-test'],
        fitting: ['stat-fitting'],

        palette: ['plot-continuous-palette', 'plot-color-bar'],
        paletteOnly: ['plot-continuous-palette']
    };

    const PAGES = {
        '001': ['core'],
        '002': ['shapes', 'core'],
        '003': ['core'],
        '004': ['core'],
        '005': ['errorbar', 'core'],
        '006': ['core'],

        '007': ['axis', 'errorbar', 'bar', 'core'],
        '008': ['axis', 'errorbar', 'bar', 'core'],
        '009': ['axis', 'errorbar', 'bar', 'stacked', 'core'],
        '010': ['axis', 'errorbar', 'bar', 'stacked', 'core'],
        '011': ['axis', 'stat', 'stattest', 'errorbar', 'plottest', 'bar', 'core'],

        '012': ['axis', 'stat', 'stattest', 'bar', 'box', 'plottest', 'shapes', 'core'],
        '013': ['axis', 'stat', 'stattest', 'bar', 'box', 'plottest', 'shapes', 'core'],
        '014': ['axis', 'stat', 'stattest', 'bar', 'box', 'plottest', 'shapes', 'core'],
        '015': ['axis', 'stat', 'stattest', 'bar', 'box', 'plottest', 'shapes', 'facet', 'core'],

        '016': ['formula', 'axis', 'stat', 'fitting', 'bar', 'core'],
        '017': ['shapes', 'formula', 'axis', 'stat', 'fitting', 'bar', 'scatter', 'core'],
        '018': ['shapes', 'axis', 'stat', 'bar', 'line', 'core'],
        '019': ['shapes', 'axis', 'core'],
        '020': ['shapes', 'axis', 'bar', 'core'],
        '021': ['shapes', 'axis', 'stat', 'errorbar', 'plottest', 'bar', 'core'],
        '022': ['palette', 'axis', 'stat', 'heatmap', 'core'],

        '023': ['shapes', 'axis', 'core'],
        '024': ['axis', 'core'],
        '025': ['coreLite', 'paletteOnly'],
        '026': ['core'],
        '027': ['core'],
        '028': ['axis', 'core'],
        '029': ['axis', 'errorbar', 'bar', 'core'],
        '030': ['axis', 'core'],
        '031': ['core'],
        '032': ['shapes', 'axis', 'bar', 'core'],
        '033': ['axis', 'core'],
        '034': ['shapes', 'formula', 'axis', 'core'],
        '035': ['shapes', 'axis', 'stat', 'bar', 'box', 'core'],
        '036': ['shapes', 'axis', 'bar', 'core']
    };

    function resolve(page) {
        const groups = PAGES[page];
        if (!groups) {
            console.warn('[plot-page] 未登记的页号：' + page);
            return [];
        }

        const set = new Set();
        GROUPS.shell.forEach(function (m) {

            if (m === 'plot-footer') {
                set.add(isEn ? 'plot-footer-en' : 'plot-footer');
                return;
            }
            set.add(m);
        });
        groups.forEach(function (g) {
            const mods = GROUPS[g];
            if (!mods) {
                console.warn('[plot-page] 未知能力组：' + g);
                return;
            }
            mods.forEach(function (m) { set.add(m); });
        });

        const list = Array.from(set);

        list.sort(function (a, b) {
            const ia = ORDER.indexOf(a);
            const ib = ORDER.indexOf(b);
            return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
        });

        list.push(page);
        return list;
    }

    const PATHS = {
        'donate-widget-left': '../donate-widget-left'
    };

    function loadOne(name) {
        return new Promise(function (resolve) {
            const url = BASE + (PATHS[name] || name) + '.js';
            const s = document.createElement('script');
            s.src = url;
            s.async = false;
            s.onload = function () { resolve(true); };
            s.onerror = function () {
                console.error('[plot-page] 脚本加载失败：' + url);
                resolve(false);
            };
            document.head.appendChild(s);
        });
    }

    const list = resolve(PAGE);
    let i = 0;

    (function next() {
        if (i >= list.length) {
            document.documentElement.setAttribute('data-page', PAGE);
            return;
        }
        loadOne(list[i++]).then(next);
    })();
})();
