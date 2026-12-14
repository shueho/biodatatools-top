(function (global) {
    'use strict';

    const store = {};

    function set(page, value) {
        store[page] = value;
    }

    function get(page, key) {
        const item = store[page];
        if (item === undefined || item === null) return '';
        if (key === undefined) return item;
        if (typeof item !== 'object') return '';
        const value = item[key];
        return value === undefined || value === null ? '' : value;
    }

    function has(page) {
        return Object.prototype.hasOwnProperty.call(store, page);
    }

    global.PlotExamples = {
        set: set,
        get: get,
        has: has
    };
})(window);
