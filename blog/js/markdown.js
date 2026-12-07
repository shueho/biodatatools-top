/*!
 * markdown.js — 博客 Markdown 渲染引擎（零依赖）
 * ------------------------------------------------------------------
 * 用法：
 *   var result = BlogMarkdown.render(source, {
 *       assetBase: 'posts/',   // 图片等相对资源的基准目录
 *       postPage: 'post.html',    // 站内 .md 链接转换成的页面
 *       lang: 'zh',               // 按钮文案语言
 *       allowHtml: true           // 是否放行行内 / 块级 HTML
 *   });
 *   result.html  -> 渲染后的 HTML 字符串
 *   result.toc   -> [{ level, text, id }] 目录数据
 *   result.meta  -> front matter 解析结果
 *   result.body  -> 去掉 front matter 后的正文
 *
 * 支持：ATX / Setext 标题、段落、粗体斜体删除线、行内代码、围栏代码块、
 *       有序无序列表（可嵌套、任务列表）、引用、表格（含对齐）、分割线、
 *       图片（带说明文字）、链接（自动外链、.md 自动转文章页）、
 *       ::: 提示框、原始 HTML、反斜杠转义、硬换行、标题锚点与目录。
 * ------------------------------------------------------------------
 */
(function (global) {
    'use strict';

    var PH = '\u0000';
    var PH_RE = /\u0000(\d+)\u0000/g;

    var CDN_BASE = 'https://cdn.jsdelivr.net/gh/shueho/biodatatools-top@main/blog/';

    function isExternalUrl(s) {
        var v = String(s == null ? '' : s);
        return /^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(v) || /^data:/i.test(v) || v.charAt(0) === '#';
    }

    /* ============================== 基础工具 ============================== */

    var ESCAPE_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

    function escapeHtml(str) {
        return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
            return ESCAPE_MAP[c];
        });
    }

    function isBlank(line) {
        return /^[ ]*$/.test(line);
    }

    function indentOf(line) {
        var m = /^[ ]*/.exec(line);
        return m ? m[0].length : 0;
    }

    function normalizePath(path) {
        var parts = String(path).split('/');
        var out = [];
        parts.forEach(function (seg) {
            if (seg === '..') {
                if (out.length && out[out.length - 1] !== '..') {
                    out.pop();
                } else {
                    out.push('..');
                }
            } else if (seg !== '.' && seg !== '') {
                out.push(seg);
            } else if (seg === '' && out.length === 0) {
                out.push('');
            }
        });
        var joined = out.join('/');
        return joined === '' ? '' : joined;
    }

    function normalizeSource(src) {
        return String(src == null ? '' : src)
            .replace(/^\uFEFF/, '')
            .replace(/\r\n?/g, '\n')
            .replace(/\t/g, '    ');
    }

    /* ============================== Front Matter ============================== */

    function parseFrontMatter(src) {
        var text = normalizeSource(src);
        var meta = {};
        var m = /^---[ ]*\n([\s\S]*?)\n---[ ]*(?:\n|$)/.exec(text);
        if (!m) {
            return { meta: meta, body: text };
        }

        m[1].split('\n').forEach(function (line) {
            if (!line.trim() || /^\s*#/.test(line)) return;
            var idx = line.indexOf(':');
            if (idx === -1) return;

            var key = line.slice(0, idx).trim();
            var value = line.slice(idx + 1).trim();
            if (!key) return;

            if (/^\[[\s\S]*\]$/.test(value)) {
                value = value
                    .slice(1, -1)
                    .split(',')
                    .map(function (s) { return s.trim().replace(/^["']|["']$/g, ''); })
                    .filter(Boolean);
            } else if ((key === 'tags' || key === 'keywords') && value.indexOf(',') !== -1) {
                value = value.split(',').map(function (s) {
                    return s.trim().replace(/^["']|["']$/g, '');
                }).filter(Boolean);
            } else {
                value = value.replace(/^["']|["']$/g, '');
            }

            meta[key] = value;
        });

        return { meta: meta, body: text.slice(m[0].length) };
    }

    /* ============================== 资源与链接 ============================== */

    function resolveAsset(url, ctx) {
        var src = String(url || '');
        if (/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(src) || /^data:/i.test(src) || src.charAt(0) === '#') {
            return src;
        }
        if (src.charAt(0) === '/') return src;

        var base = ctx.assetBase || '';
        if (!base) return normalizePath(src);
        return normalizePath(base.replace(/\/+$/, '') + '/' + src);
    }

    function resolveLink(href, ctx) {
        var url = String(href || '');
        if (/^(?:[a-z][a-z0-9+.-]*:)/i.test(url) || url.charAt(0) === '#') return url;
        if (/\?p=/.test(url)) return url;

        // 以 posts/ 或 blog/ 开头视作相对博客根目录，其余相对当前 md 所在目录
        var base = ctx.assetBase || '';
        if (/^(?:\.\/)?(?:posts|blog|document|images)\//.test(url)) {
            base = '';
        }
        var resolved = resolveAsset(url, { assetBase: base });
        if (/\.md(?:$|[?#])/i.test(resolved)) {
            var page = ctx.options.postPage || 'post.html';
            var q = page + '?p=' + encodeURIComponent(resolved);
            if (ctx.lang) q += '&lang=' + encodeURIComponent(ctx.lang);
            return q;
        }
        return resolved;
    }

    var IMG_PLACEHOLDER = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

    function buildImage(alt, src, title, ctx) {
        var local = resolveAsset(src, ctx);
        var external = isExternalUrl(src) || isExternalUrl(local) || String(local).charAt(0) === '/';
        var url = local;
        var fallback = '';
        if (!external && CDN_BASE) {
            url = CDN_BASE + String(local).replace(/^\/+/, '');
            fallback = ' data-fallback="' + escapeHtml(local) + '"';
        }
        var img = '<img class="md-img" data-src="' + escapeHtml(url) + '"' + fallback +
            ' src="' + IMG_PLACEHOLDER + '" alt="' + escapeHtml(alt || '') +
            '" loading="lazy" decoding="async"';
        if (title) img += ' title="' + escapeHtml(title) + '"';
        img += '>';

        if (title) {
            return '<figure class="md-figure">' + img +
                '<figcaption>' + escapeHtml(title) + '</figcaption></figure>';
        }
        return img;
    }

    /* ============================== 行内渲染 ============================== */

    function renderInline(text, ctx) {
        var store = [];
        function stash(html) {
            store.push(html);
            return PH + (store.length - 1) + PH;
        }

        var src = String(text == null ? '' : text);

        // 1. 行内代码（优先占位，内部不再解析）
        src = src.replace(/(`+)([\s\S]*?)\1/g, function (m, ticks, code) {
            var clean = code.replace(/^[ ]+|[ ]+$/g, '');
            return stash('<code class="md-code-inline">' + escapeHtml(clean) + '</code>');
        });

        // 2. 反斜杠转义
        src = src.replace(/\\([\\`*_{}\[\]()#+\-.!~>|])/g, function (m, ch) {
            return stash(escapeHtml(ch));
        });

        // 3. 图片
        src = src.replace(/!\[([^\]]*)\]\(\s*([^\s)]+)(?:\s+["']([^"']*)["'])?\s*\)/g,
            function (m, alt, href, title) {
                return stash(buildImage(alt, href, title, ctx));
            });

        // 4. 链接
        src = src.replace(/\[((?:[^\[\]]|\[[^\]]*\])*)\]\(\s*([^\s)]+)(?:\s+["']([^"']*)["'])?\s*\)/g,
            function (m, label, href, title) {
                var url = resolveLink(href, ctx);
                var isExternal = /^https?:\/\//i.test(url);
                var target = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
                var titleAttr = title ? ' title="' + escapeHtml(title) + '"' : '';
                return stash('<a class="md-link" href="' + escapeHtml(url) + '"' + titleAttr + target + '>' +
                    renderInline(label, ctx) + '</a>');
            });

        // 5. 自动链接 <https://...>
        src = src.replace(/<((?:https?:\/\/|mailto:)[^>\s]+)>/g, function (m, url) {
            var external = /^https?:/i.test(url) ? ' target="_blank" rel="noopener noreferrer"' : '';
            return stash('<a class="md-link" href="' + escapeHtml(url) + '"' + external + '>' +
                escapeHtml(url) + '</a>');
        });

        // 6. 行内 HTML
        if (ctx.allowHtml) {
            src = src.replace(/<\/?[a-zA-Z][^>]*>/g, function (m) {
                if (/^<(script|style|iframe|object|embed|form|input|button|link|meta)\b/i.test(m)) {
                    return escapeHtml(m);
                }
                return stash(m);
            });
        }

        // 7. 剩余文本转义
        src = escapeHtml(src);

        // 8. 强调
        src = src.replace(/\*\*\*([^*\n]+)\*\*\*/g, '<strong><em>$1</em></strong>');
        src = src.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
        src = src.replace(/(^|[^\w*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>');
        src = src.replace(/__([^_\n]+)__/g, '<strong>$1</strong>');
        src = src.replace(/(^|[^\w])_([^_\n]+)_(?!\w)/g, '$1<em>$2</em>');
        src = src.replace(/~~([^~\n]+)~~/g, '<del>$1</del>');

        // 9. 硬换行
        src = src.replace(/ {2,}\n/g, '<br>\n');

        // 10. 还原占位符
        var guard = 0;
        while (src.indexOf(PH) !== -1 && guard < 60) {
            src = src.replace(PH_RE, function (m, idx) {
                var html = store[Number(idx)];
                return html === undefined ? '' : html;
            });
            guard++;
        }

        return src;
    }

    /* ============================== 标题 / 目录 ============================== */

    function slugify(text) {
        var slug = String(text)
            .replace(/<[^>]+>/g, '')
            .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
            .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
            .replace(/[`*_~]/g, '')
            .trim()
            .toLowerCase()
            .replace(/[^\w\u4e00-\u9fa5\- ]+/g, '')
            .replace(/\s+/g, '-')
            .slice(0, 80);
        return slug || 'section';
    }

    function uniqueId(base, ctx) {
        var id = base;
        var n = 1;
        while (ctx.ids[id]) {
            n++;
            id = base + '-' + n;
        }
        ctx.ids[id] = true;
        return id;
    }

    function renderHeading(level, rawText, ctx) {
        var inline = renderInline(rawText, ctx);
        var plain = String(rawText)
            .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
            .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
            .replace(/[`*_~]/g, '')
            .trim();
        var id = uniqueId(slugify(plain), ctx);

        if (level <= 4) {
            ctx.toc.push({ level: level, text: plain, id: id });
        }

        return '<h' + level + ' id="' + id + '" class="md-heading md-h' + level + '">' +
            '<a class="md-anchor" href="#' + id + '" aria-hidden="true" tabindex="-1">#</a>' +
            inline +
            '</h' + level + '>';
    }

    /* ============================== 块级识别 ============================== */

    var FENCE_RE = /^ {0,3}(`{3,}|~{3,})[ ]*([^\s`]*)[ ]*$/;
    var HR_RE = /^ {0,3}(?:(?:\*[ ]*){3,}|(?:-[ ]*){3,}|(?:_[ ]*){3,})$/;
    var QUOTE_RE = /^ {0,3}>/;
    var CONTAINER_RE = /^ {0,3}:::[ ]*([a-zA-Z][a-zA-Z-]*)?[ ]*(.*)$/;
    var LIST_RE = /^([ ]*)([-*+]|\d{1,9}[.)])([ ]+)([\s\S]*)$/;
    var HTML_BLOCK_RE = /^ {0,3}<(?:\/?[a-zA-Z][\w-]*|!--)/;

    function matchListItem(line) {
        var m = LIST_RE.exec(line);
        if (!m) return null;
        return {
            indent: m[1].length,
            marker: m[2],
            ordered: /\d/.test(m[2]),
            start: parseInt(m[2], 10) || 1,
            content: m[4],
            contentIndent: m[1].length + m[2].length + m[3].length
        };
    }

    function isTableDelimiter(line) {
        if (line.indexOf('-') === -1 || line.indexOf('|') === -1) return false;
        var s = line.trim().replace(/^\|/, '').replace(/\|$/, '');
        var cells = s.split('|');
        if (!cells.length) return false;
        return cells.every(function (c) {
            return /^[ ]*:?-{1,}:?[ ]*$/.test(c);
        });
    }

    function matchAtx(line) {
        var m = /^ {0,3}(#{1,6})([ ]*)(.*)$/.exec(line);
        if (!m) return null;

        var text = m[3].trim();
        if (!text) return null;
        // 井号后没有空格时，仅当正文以非 ASCII 字符（如中文）开头才判定为标题
        if (m[2].length === 0 && /^[\x00-\x7F]/.test(text)) return null;

        text = text.replace(/[ ]+#+[ ]*$/, '').trim();
        if (!text) return null;
        return { level: m[1].length, text: text };
    }

    function isBlockStart(line) {
        return FENCE_RE.test(line) ||
            !!matchAtx(line) ||
            HR_RE.test(line) ||
            QUOTE_RE.test(line) ||
            CONTAINER_RE.test(line) ||
            LIST_RE.test(line) ||
            HTML_BLOCK_RE.test(line);
    }

    /* ============================== 表格 ============================== */

    function splitTableRow(row) {
        var s = row.trim().replace(/^\|/, '').replace(/\|$/, '');
        var cells = [];
        var cur = '';
        for (var i = 0; i < s.length; i++) {
            var ch = s.charAt(i);
            if (ch === '\\' && s.charAt(i + 1) === '|') {
                cur += '|';
                i++;
                continue;
            }
            if (ch === '|') {
                cells.push(cur);
                cur = '';
                continue;
            }
            cur += ch;
        }
        cells.push(cur);
        return cells.map(function (c) { return c.trim(); });
    }

    function parseTable(lines, start, ctx) {
        var header = splitTableRow(lines[start]);
        var delim = splitTableRow(lines[start + 1]);
        var align = delim.map(function (cell) {
            var c = cell.trim();
            var left = c.charAt(0) === ':';
            var right = c.charAt(c.length - 1) === ':';
            if (left && right) return 'center';
            if (right) return 'right';
            if (left) return 'left';
            return '';
        });

        var html = ['<div class="md-table-wrap"><table class="md-table"><thead><tr>'];
        header.forEach(function (cell, i) {
            var style = align[i] ? ' style="text-align:' + align[i] + '"' : '';
            html.push('<th' + style + '>' + renderInline(cell, ctx) + '</th>');
        });
        html.push('</tr></thead><tbody>');

        var i = start + 2;
        var rowCount = 0;
        while (i < lines.length && !isBlank(lines[i]) && lines[i].indexOf('|') !== -1) {
            var cells = splitTableRow(lines[i]);
            html.push('<tr>');
            for (var c = 0; c < header.length; c++) {
                var style2 = align[c] ? ' style="text-align:' + align[c] + '"' : '';
                html.push('<td' + style2 + '>' + renderInline(cells[c] || '', ctx) + '</td>');
            }
            html.push('</tr>');
            rowCount++;
            i++;
        }
        html.push('</tbody></table></div>');

        return { html: html.join(''), next: i, rows: rowCount };
    }

    /* ============================== 列表 ============================== */

    function parseList(lines, start, ctx) {
        var first = matchListItem(lines[start]);
        var ordered = first.ordered;
        var baseIndent = first.indent;
        var startNumber = first.start;
        var items = [];
        var loose = false;
        var i = start;
        var n = lines.length;

        while (i < n) {
            var item = matchListItem(lines[i]);
            if (!item || item.indent !== baseIndent || item.ordered !== ordered) break;

            var contentIndent = item.contentIndent;
            var block = [item.content];
            var itemLoose = false;
            i++;

            while (i < n) {
                var line = lines[i];

                if (isBlank(line)) {
                    var k = i + 1;
                    while (k < n && isBlank(lines[k])) k++;
                    if (k >= n) { i = k; break; }

                    var nextItem = matchListItem(lines[k]);
                    if (nextItem && nextItem.indent === baseIndent && nextItem.ordered === ordered) {
                        loose = true;
                        i = k;
                        break;
                    }
                    if (indentOf(lines[k]) >= contentIndent) {
                        block.push('');
                        itemLoose = true;
                        i++;
                        continue;
                    }
                    i = k;
                    break;
                }

                if (indentOf(line) >= contentIndent) {
                    block.push(line.slice(contentIndent));
                    i++;
                    continue;
                }

                var li = matchListItem(line);
                if (li && li.indent <= baseIndent) break;

                // 懒惰续行
                block.push(line.trim());
                i++;
            }

            if (itemLoose) loose = true;
            items.push(block);
        }

        var tag = ordered ? 'ol' : 'ul';
        var out = ['<' + tag + ' class="md-list' + (loose ? ' md-list-loose' : '') + '"' +
            (ordered && startNumber !== 1 ? ' start="' + startNumber + '"' : '') + '>'];

        items.forEach(function (itemLines) {
            var inner = parseBlocks(itemLines, ctx).trim();
            if (!loose) {
                inner = inner.replace(/^<p>([\s\S]*?)<\/p>/, '$1');
            }

            var task = /^\[([ xX])\][ ]+/.exec(inner);
            if (task) {
                inner = inner.replace(/^\[([ xX])\][ ]+/, '');
                out.push('<li class="md-li-task"><input type="checkbox" class="md-task-box" disabled' +
                    (task[1].toLowerCase() === 'x' ? ' checked' : '') + '><span>' + inner + '</span></li>');
            } else {
                out.push('<li>' + inner + '</li>');
            }
        });

        out.push('</' + tag + '>');
        return { html: out.join(''), next: i };
    }

    /* ============================== 主块解析 ============================== */

    function parseBlocks(lines, ctx) {
        var out = [];
        var i = 0;
        var n = lines.length;

        while (i < n) {
            var line = lines[i];

            if (isBlank(line)) { i++; continue; }

            // 围栏代码块
            var fence = FENCE_RE.exec(line);
            if (fence) {
                var fenceChar = fence[1].charAt(0);
                var fenceLen = fence[1].length;
                var lang = (fence[2] || '').toLowerCase();
                var codeLines = [];
                i++;
                while (i < n) {
                    var close = /^ {0,3}(`{3,}|~{3,})[ ]*$/.exec(lines[i]);
                    if (close && close[1].charAt(0) === fenceChar && close[1].length >= fenceLen) {
                        i++;
                        break;
                    }
                    codeLines.push(lines[i]);
                    i++;
                }
                var label = lang || (ctx.lang === 'en' ? 'text' : '文本');
                out.push('<div class="md-code">' +
                    '<div class="md-code-bar"><span class="md-code-lang">' + escapeHtml(label) + '</span>' +
                    '<button type="button" class="md-code-copy" data-copy>' +
                    (ctx.lang === 'en' ? 'Copy' : '复制') + '</button></div>' +
                    '<pre class="md-pre"><code class="language-' + escapeHtml(lang || 'text') + '">' +
                    escapeHtml(codeLines.join('\n')) + '</code></pre></div>');
                continue;
            }

            // 分割线
            if (HR_RE.test(line)) {
                out.push('<hr class="md-hr">');
                i++;
                continue;
            }

            // ATX 标题
            var atx = matchAtx(line);
            if (atx) {
                out.push(renderHeading(atx.level, atx.text, ctx));
                i++;
                continue;
            }

            // 表格（必须先于 Setext 判断）
            if (line.indexOf('|') !== -1 && i + 1 < n && isTableDelimiter(lines[i + 1])) {
                var table = parseTable(lines, i, ctx);
                out.push(table.html);
                i = table.next;
                continue;
            }

            // Setext 标题
            if (i + 1 < n && /^ {0,3}(=+|-{2,})[ ]*$/.test(lines[i + 1])) {
                var level = lines[i + 1].trim().charAt(0) === '=' ? 1 : 2;
                out.push(renderHeading(level, line.trim(), ctx));
                i += 2;
                continue;
            }

            // 引用
            if (QUOTE_RE.test(line)) {
                var quoteLines = [];
                while (i < n && QUOTE_RE.test(lines[i])) {
                    quoteLines.push(lines[i].replace(/^ {0,3}> ?/, ''));
                    i++;
                }
                out.push('<blockquote class="md-quote">' + parseBlocks(quoteLines, ctx) + '</blockquote>');
                continue;
            }

            // 提示框 ::: tip 标题
            var container = CONTAINER_RE.exec(line);
            if (container) {
                var ctype = (container[1] || 'note').toLowerCase();
                var ctitle = container[2] || '';
                var bodyLines = [];
                i++;
                while (i < n && !/^ {0,3}:::[ ]*$/.test(lines[i])) {
                    bodyLines.push(lines[i]);
                    i++;
                }
                if (i < n) i++;

                out.push('<div class="md-note md-note-' + escapeHtml(ctype) + '">' +
                    (ctitle ? '<div class="md-note-title">' + renderInline(ctitle, ctx) + '</div>' : '') +
                    '<div class="md-note-body">' + parseBlocks(bodyLines, ctx) + '</div></div>');
                continue;
            }

            // 列表
            if (matchListItem(line)) {
                var list = parseList(lines, i, ctx);
                out.push(list.html);
                i = list.next;
                continue;
            }

            // HTML 块
            if (ctx.allowHtml && HTML_BLOCK_RE.test(line)) {
                var htmlLines = [];
                while (i < n && !isBlank(lines[i])) {
                    htmlLines.push(lines[i]);
                    i++;
                }
                var raw = htmlLines.join('\n');
                out.push(/<(script|style|iframe|object|embed|form)\b/i.test(raw) ? escapeHtml(raw) : raw);
                continue;
            }

            // 段落
            var paraLines = [line];
            i++;
            while (i < n && !isBlank(lines[i]) && !isBlockStart(lines[i]) &&
                !(i + 1 < n && /^ {0,3}(=+|-{2,})[ ]*$/.test(lines[i + 1]))) {
                paraLines.push(lines[i]);
                i++;
            }

            var inline = renderInline(paraLines.join('\n'), ctx);
            if (/^<figure class="md-figure">[\s\S]*<\/figure>$/.test(inline)) {
                out.push(inline);
            } else {
                out.push('<p>' + inline + '</p>');
            }
        }

        return out.join('\n');
    }

    /* ============================== 对外接口 ============================== */

    function render(src, options) {
        options = options || {};
        var prepared = normalizeSource(src);
        var fm = parseFrontMatter(prepared);

        var ctx = {
            options: options,
            lang: options.lang === 'en' ? 'en' : 'zh',
            assetBase: options.assetBase || '',
            allowHtml: options.allowHtml !== false,
            toc: [],
            ids: Object.create(null)
        };

        var html = parseBlocks(fm.body.split('\n'), ctx);

        return {
            html: html,
            toc: ctx.toc,
            meta: fm.meta,
            body: fm.body
        };
    }

    var BlogMarkdown = {
        version: '1.0.0',
        render: render,
        parseFrontMatter: parseFrontMatter,
        renderInline: function (text) {
            return renderInline(text, { allowHtml: true, options: {}, lang: 'zh' });
        },
        escapeHtml: escapeHtml
    };

    global.BlogMarkdown = BlogMarkdown;

    if (typeof module !== 'undefined' && module.exports) {
        module.exports = BlogMarkdown;
    }
})(typeof window !== 'undefined' ? window : globalThis);
