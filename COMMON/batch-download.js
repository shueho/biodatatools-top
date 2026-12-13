(function () {
    'use strict';

    function each(nodes, fn) {
        Array.prototype.forEach.call(nodes, fn);
    }

    function init(box) {
        var list = box.querySelector('.batch-list');
        if (!list) return;

        var all = box.querySelector('[data-batch-all]');
        var batchBtn = box.querySelector('[data-batch-download]');
        var emptyTip = box.getAttribute('data-empty-tip') || '';

        function decorate() {
            each(list.children, function (row) {
                if (row.querySelector('.batch-check')) return;
                var wrap = document.createElement('label');
                wrap.className = 'batch-check-box';
                var cb = document.createElement('input');
                cb.type = 'checkbox';
                cb.className = 'batch-check';
                wrap.appendChild(cb);
                row.insertBefore(wrap, row.firstChild);
            });
        }

        decorate();
        new MutationObserver(function () {
            decorate();
            if (all) all.checked = false;
        }).observe(list, { childList: true });

        if (all) {
            all.addEventListener('change', function () {
                each(list.querySelectorAll('.batch-check'), function (cb) {
                    cb.checked = all.checked;
                });
            });
            list.addEventListener('change', function (e) {
                if (!e.target.classList || !e.target.classList.contains('batch-check')) return;
                var total = list.querySelectorAll('.batch-check').length;
                var picked = list.querySelectorAll('.batch-check:checked').length;
                all.checked = total > 0 && total === picked;
            });
        }

        if (batchBtn) {
            batchBtn.addEventListener('click', function () {
                var checked = list.querySelectorAll('.batch-check:checked');
                if (!checked.length) {
                    if (emptyTip && window.showToast) window.showToast(emptyTip, 2200);
                    return;
                }
                each(checked, function (cb) {
                    var row = cb.parentNode.parentNode;
                    var btn = row.querySelector('.btn');
                    if (btn) btn.click();
                });
            });
        }
    }

    function boot() {
        each(document.querySelectorAll('[data-batch]'), init);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
