(function () {
    'use strict';

    var CJK = '\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff';
    var SIDE = 'A-Za-z0-9\u00d7\u00f7\u2265\u2264\u00b1\u00b0\u2030';
    var PUNC = '\uff1a\uff0c\u3002\uff1b\uff01\uff1f\u3001\uff09\u3011\u300b\u201d';
    var RE_A = new RegExp('([' + CJK + '])[ \\t\\u00a0]+(?=[' + SIDE + '])', 'g');
    var RE_B = new RegExp('([' + SIDE + '])[ \\t\\u00a0]+(?=[' + CJK + '])', 'g');
    var RE_C = new RegExp('([' + PUNC + '])[ \\t\\u00a0]+(?=[' + CJK + '])', 'g');

    function tidy(text) {
        if (!text) return text;
        return text.replace(RE_A, '$1').replace(RE_B, '$1').replace(RE_C, '$1');
    }

    var box = null;
    var lastShown = Object.create(null);

    function container() {
        if (!box) {
            box = document.getElementById('bdt-danmaku');
            if (!box) {
                box = document.createElement('div');
                box.id = 'bdt-danmaku';
                document.body.appendChild(box);
            }
        }
        return box;
    }

    var LEAD_MARK = /^[\s\u00a0]*(?:[\u2705\u2714\u2713\u221a\u2611\u2611\ufe0f\u274c\u2716\u2717\u2715\u26a0\ufe0f\u2757\u203c]+[\s\u00a0]*)+/;
    var TAIL_MARK = /(?:[\s\u00a0]*[\u2705\u2714\u2713\u221a\u2611\u274c\u2716\u2717\u2715\u26a0\u2757\u203c]+)+[\s\u00a0]*$/;
    var ICON = { success: '\u2714', error: '\u2716', warn: '\u26a0', info: '' };

    function strip(msg) {
        return String(msg == null ? '' : msg)
            .replace(LEAD_MARK, '')
            .replace(TAIL_MARK, '')
            .trim();
    }

    function typeOf(msg) {
        if (/❌|✗|✖|✕|失败|错误|无效|不能|请先|error|failed|invalid/i.test(msg)) return 'error';
        if (/⚠|警告|注意|warn/i.test(msg)) return 'warn';
        if (/✅|✔|✓|√|成功|完成|已|success|done|complete/i.test(msg)) return 'success';
        return 'info';
    }

    function render(text, duration, type) {
        var host = container();
        var el = document.createElement('div');
        el.className = 'bdt-dm bdt-dm--' + type;
        if (ICON[type]) {
            var icon = document.createElement('span');
            icon.className = 'bdt-dm__icon';
            icon.setAttribute('aria-hidden', 'true');
            icon.textContent = ICON[type];
            el.appendChild(icon);
        }
        el.appendChild(document.createTextNode(text));
        host.appendChild(el);

        var items = host.querySelectorAll('.bdt-dm');
        if (items.length > 4) {
            for (var i = 0; i < items.length - 4; i++) host.removeChild(items[i]);
        }

        var life = duration > 0 ? duration : (text.length > 40 ? 4200 : 2800);
        setTimeout(function () {
            if (!el.parentNode) return;
            el.classList.add('is-out');
            setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 200);
        }, life);
    }

    function push(msg, duration, force) {
        var raw = String(msg == null ? '' : msg);
        var kind = typeOf(raw);
        var text = tidy(strip(raw));
        if (!text) return;
        var now = Date.now();
        if (!force && lastShown[text] && now - lastShown[text] < 1500) return;
        lastShown[text] = now;
        render(text, duration, kind);
    }

    window.showToast = function (message, duration) {
        push(message, duration, true);
    };
    window.__bdtDanmakuReady = true;

    var RE_STATUS = /^(success|error)$/;
    var RE_SAY = /✅|❌|⚠|完成|成功|失败|错误|已导入|已复制|已导出|已保存/;

    function mirror(node) {
        if (!node || node.nodeType !== 1) return;
        var el = node;
        if (!RE_STATUS.test(String(el.className || '').trim())) {
            el = node.querySelector && node.querySelector('.success, .error');
            if (!el) return;
        }
        var text = (el.textContent || '').trim();
        if (!text || text.length > 120 || text.indexOf('\n') >= 0) return;
        if (!RE_SAY.test(text)) return;
        push(text, 0, false);
        var tag = el.tagName;
        if ((tag === 'SPAN' || tag === 'P' || (tag === 'DIV' && !el.children.length)) && el.parentNode) {
            el.parentNode.removeChild(el);
        }
    }
    var SKIP_TAG = /^(SCRIPT|STYLE|TEXTAREA|PRE|CODE|KBD|SAMP|INPUT|SELECT|TABLE|THEAD|TBODY|TR|TD|TH|SVG|MATH|NOSCRIPT)$/;
    var SKIP_CLASS = /(seq-area|result-box|file-path|file-list|bdt-file-name|sequence-item|res-seq|seq-name|copy-temp)/;

    function blocked(node) {
        var p = node.parentNode;
        var depth = 0;
        while (p && p.nodeType === 1 && depth < 6) {
            if (SKIP_TAG.test(p.tagName)) return true;
            if (p.className && typeof p.className === 'string' && SKIP_CLASS.test(p.className)) return true;
            p = p.parentNode;
            depth++;
        }
        return false;
    }

    function edgeTrim(n) {
        var v = n.nodeValue;
        var prev = n.previousSibling;
        var next = n.nextSibling;
        if (prev && /^[ \t\u00a0]/.test(v)) {
            var pt = (prev.textContent || '').slice(-1);
            if (pt && new RegExp('[' + PUNC + '\u3001\uff09]').test(pt)) {
                v = v.replace(/^[ \t\u00a0]+/, '');
            } else if (/[A-Za-z0-9]/.test(pt) && new RegExp('^[ \\t\\u00a0]+[' + CJK + ']').test(v)) {
                v = v.replace(/^[ \t\u00a0]+/, '');
            }
        }
        if (next && /[ \t\u00a0]$/.test(v)) {
            var nt = (next.textContent || '').replace(/^[ \t\u00a0]+/, '').charAt(0);
            if (nt && new RegExp('[' + PUNC + '\u3001\uff09]').test(nt)) {
                v = v.replace(/[ \t\u00a0]+$/, '');
            }
        }
        if (v !== n.nodeValue) n.nodeValue = v;
    }

    function fixTextNode(n) {
        var v = n.nodeValue;
        if (!v || v.length < 3) return;
        if (blocked(n)) return;
        edgeTrim(n);
        v = n.nodeValue;
        var t = tidy(v);
        if (t !== v) n.nodeValue = t;
    }

    function fixPlaceholder(el) {
        if (!el.getAttribute) return;
        var v = el.getAttribute('placeholder');
        if (!v) return;
        var t = tidy(v);
        if (t !== v) el.setAttribute('placeholder', t);
    }

    function walk(root) {
        if (!root) return;
        if (root.nodeType === 3) { fixTextNode(root); return; }
        if (root.nodeType !== 1) return;
        if (root.tagName && SKIP_TAG.test(root.tagName)) return;
        fixPlaceholder(root);
        var ph = root.querySelectorAll('[placeholder]');
        for (var p = 0; p < ph.length; p++) fixPlaceholder(ph[p]);
        var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
        var n, batch = [];
        while ((n = w.nextNode())) batch.push(n);
        for (var i = 0; i < batch.length; i++) fixTextNode(batch[i]);
    }

    function isZh() {
        var lang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
        return lang.indexOf('zh') === 0;
    }

    function fileFaces() {
        var zh = isZh();
        var inputs = document.querySelectorAll('.file-input > input[type="file"]');
        for (var i = 0; i < inputs.length; i++) {
            var input = inputs[i];
            var wrap = input.parentNode;
            if (!wrap || wrap.classList.contains('bdt-file-input')) continue;
            if (input.style.display === 'none') continue;
            var dir = input.hasAttribute('webkitdirectory');
            var empty = zh ? (dir ? '未选择文件夹' : '未选择任何文件') : (dir ? 'No folder chosen' : 'No file chosen');
            var face = document.createElement('span');
            var btn = document.createElement('span');
            var name = document.createElement('span');
            face.className = 'bdt-file-face';
            btn.className = 'bdt-file-btn';
            name.className = 'bdt-file-name';
            btn.textContent = zh ? (dir ? '选择文件夹' : '选择文件') : (dir ? 'Choose Folder' : 'Choose File');
            name.textContent = empty;
            face.appendChild(btn);
            face.appendChild(name);
            wrap.classList.add('bdt-file-input');
            wrap.appendChild(face);
            input.setAttribute('aria-label', btn.textContent);
            input.bdtName = name;
            input.bdtEmpty = empty;
            input.bdtZh = zh;
            input.addEventListener('click', function () {
                var d = input.hasAttribute('webkitdirectory');
                var z = input.bdtZh;
                var label = z ? (d ? '选择文件夹' : '选择文件') : (d ? 'Choose Folder' : 'Choose File');
                btn.textContent = label;
                input.setAttribute('aria-label', label);
                input.bdtEmpty = z ? (d ? '未选择文件夹' : '未选择任何文件') : (d ? 'No folder chosen' : 'No file chosen');
                if (!input.files || !input.files.length) name.textContent = input.bdtEmpty;
            });
        }
        document.addEventListener('change', function (e) {
            var t = e.target;
            if (!t || t.type !== 'file' || !t.bdtName) return;
            var files = t.files;
            if (!files || !files.length) {
                t.bdtName.textContent = t.bdtEmpty;
                return;
            }
            if (files.length > 1) {
                t.bdtName.textContent = files.length + (t.bdtZh ? ' 个文件' : ' files');
                return;
            }
            var rel = files[0].webkitRelativePath || '';
            t.bdtName.textContent = rel ? rel.split('/')[0] : files[0].name;
        });
    }

    function start() {
        container();
        fileFaces();
        if (isZh()) walk(document.body);

        if (!window.MutationObserver) return;
        var pending = [];
        var scheduled = false;

        var mo = new MutationObserver(function (records) {
            for (var i = 0; i < records.length; i++) {
                var r = records[i];
                if (r.type === 'characterData') {
                    pending.push(r.target);
                } else {
                    for (var j = 0; j < r.addedNodes.length; j++) {
                        var node = r.addedNodes[j];
                        pending.push(node);
                        mirror(node);
                    }
                }
            }
            if (scheduled || !pending.length) return;
            scheduled = true;
            (window.requestAnimationFrame || setTimeout)(function () {
                scheduled = false;
                var list = pending.slice(0, 40);
                pending = [];
                for (var k = 0; k < list.length; k++) {
                    var node = list[k];
                    if (node.nodeType === 3) fixTextNode(node);
                    else walk(node);
                }
            });
        });

        mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', start);
    } else {
        start();
    }
})();
