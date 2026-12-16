(function () {
    'use strict';

    if (window.BioFestival) return;

    var CALENDAR = [
        { id: 'christmas', from: '12-15', to: '12-27', priority: 10, script: 'packs/christmas.js' },
        { id: 'newyear', from: '12-28', to: '01-03', priority: 20, script: 'packs/newyear.js' }
    ];

    var packs = {};
    var state = { header: null, layer: null, active: [], mounted: {}, loading: {} };

    var scriptEl = document.currentScript;
    var BASE = scriptEl && scriptEl.src ? scriptEl.src.replace(/festival\.js(\?.*)?(#.*)?$/, '') : '';

    function pad(n) {
        return (n < 10 ? '0' : '') + n;
    }

    function inRange(md, from, to) {
        var v = parseInt(md.replace('-', ''), 10);
        var f = parseInt(from.replace('-', ''), 10);
        var t = parseInt(to.replace('-', ''), 10);
        return f <= t ? (v >= f && v <= t) : (v >= f || v <= t);
    }

    function pick() {
        var forced = null;
        try {
            forced = new URLSearchParams(window.location.search).get('festival');
        } catch (e) {}

        if (forced === 'off' || forced === 'none') return [];
        if (forced) {
            return CALENDAR.filter(function (item) { return item.id === forced; }).slice(0, 1);
        }

        var now = new Date();
        var md = pad(now.getMonth() + 1) + '-' + pad(now.getDate());
        var hit = CALENDAR.filter(function (item) { return inRange(md, item.from, item.to); });
        hit.sort(function (a, b) { return (b.priority || 0) - (a.priority || 0); });
        return hit.slice(0, 1);
    }

    function ensureStyle() {
        if (document.getElementById('bdt-festival-style')) return;
        var style = document.createElement('style');
        style.id = 'bdt-festival-style';
        style.textContent = '.bdt-festival-layer{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:-1;}' +
            '.bdt-festival-layer *{box-sizing:border-box;}' +
            '.bdt-festival-layer svg{display:block;}';
        (document.head || document.documentElement).appendChild(style);
    }

    function reset() {
        Object.keys(state.mounted).forEach(function (id) {
            try { state.mounted[id](); } catch (e) {}
        });
        state.mounted = {};
        if (state.layer && state.layer.parentNode) {
            state.layer.parentNode.removeChild(state.layer);
        }
        state.layer = null;
        state.header = null;
        state.active = [];
    }

    function apply(id) {
        if (!state.layer || !state.header || state.mounted[id]) return;
        var pack = packs[id];
        if (!pack || typeof pack.mount !== 'function') return;
        var ctx = {
            header: state.header,
            layer: state.layer,
            lang: (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0 ? 'en' : 'zh',
            reducedMotion: !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
        };
        var cleanup = pack.mount(ctx);
        state.mounted[id] = typeof cleanup === 'function' ? cleanup : function () {};
    }

    function loadPack(item) {
        if (packs[item.id]) {
            apply(item.id);
            return;
        }
        if (state.loading[item.id]) return;
        state.loading[item.id] = true;
        var s = document.createElement('script');
        s.src = BASE + item.script;
        s.async = true;
        s.onload = function () { apply(item.id); };
        s.onerror = function () { state.loading[item.id] = false; };
        (document.head || document.documentElement).appendChild(s);
    }

    function mount(headerEl) {
        var header = headerEl && headerEl.nodeType === 1 ? headerEl : document.querySelector('header');
        if (!header) return;
        if (state.header === header && state.layer && state.layer.parentNode === header) return;

        var active = pick();
        reset();
        if (!active.length) return;

        ensureStyle();
        state.active = active;

        var cs = window.getComputedStyle(header);
        if (cs.position === 'static') header.style.position = 'relative';
        header.style.isolation = 'isolate';

        var layer = document.createElement('div');
        layer.className = 'bdt-festival-layer';
        layer.setAttribute('aria-hidden', 'true');
        header.insertBefore(layer, header.firstChild);

        state.header = header;
        state.layer = layer;
        active.forEach(loadPack);
    }

    function register(id, pack) {
        packs[id] = pack;
        if (state.active.some(function (item) { return item.id === id; })) apply(id);
    }

    window.BioFestival = { register: register, mount: mount, calendar: CALENDAR };

    function boot() {
        var pending = window.__bdtFestivalHeader;
        if (pending && pending.isConnected) {
            mount(pending);
            return;
        }
        if (document.querySelector('header')) mount();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();