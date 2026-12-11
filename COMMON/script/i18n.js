
(function () {
    'use strict';
    var lang = window.location.pathname.indexOf('/en/') >= 0 ? 'en' : 'zh';
    window.__SITE_I18N_DICT = window.__SITE_I18N_DICT || {};
    window.__SITE_I18N_FMT = window.__SITE_I18N_FMT || {};

    
    window.__SITE_I18N_COMMON = window.__SITE_I18N_COMMON || { zh: {}, en: {} };

    function t(page, key) {
        var d = window.__SITE_I18N_DICT[page];
        var v = d && d[lang] && d[lang][key];
        if (v === undefined) v = d && d.zh && d.zh[key];
        if (v === undefined) v = window.__SITE_I18N_COMMON[lang] && window.__SITE_I18N_COMMON[lang][key];
        return v === undefined ? key : v;
    }

    function f(page, key, args) {
        var d = window.__SITE_I18N_FMT[page] && window.__SITE_I18N_FMT[page][key];
        var s = d ? (lang === 'en' ? d.en : d.zh) : key;
        return String(s).replace(/\{\{(\d+)\}\}/g, function (m, i) {
            return args[Number(i)] === undefined ? m : args[Number(i)];
        });
    }

    window.SITE_I18N = { lang: lang, t: t, f: f };
})();
