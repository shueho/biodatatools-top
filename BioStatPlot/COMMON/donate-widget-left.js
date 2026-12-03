(function () {
    'use strict';

    if (window.__bdtDonateWidgetLeftInjected) return;
    window.__bdtDonateWidgetLeftInjected = true;

    var CFG = Object.assign({
        image: 'https://www.biodatatools.top/images/donate.png',
        helpImage: 'https://www.biodatatools.top/images/weixin.png',
        label: '',
        lang: 'auto'
    }, window.donateWidgetConfig || {}, window.donateWidgetConfigLeft || {});

    function detectLang() {
        if (CFG.lang === 'zh' || CFG.lang === 'en') return CFG.lang;
        try {
            var q = new URLSearchParams(window.location.search).get('lang');
            if (q === 'zh' || q === 'en') return q;
        } catch (e) { /* ignore */ }
        // blog 等页面会显式声明自己的语言
        if (window.BLOG_PAGE_LANG === 'zh' || window.BLOG_PAGE_LANG === 'en') {
            return window.BLOG_PAGE_LANG;
        }
        var path = window.location.pathname || '';
        if (/\/ch(\/|$)/i.test(path)) return 'zh';
        if (/-ch(?:[-._/]|$)/i.test(path)) return 'zh';
        return 'en';
    }
    var LANG = detectLang();

    var I18N = {
        zh: {
            button: '赞赏支持',
            title: '赞赏支持',
            closeLabel: '关闭',
            dialogLabel: '赞赏支持',
            imgAlt: '赞赏二维码',
            paras: [
                'BioDataTools 是一套面向生物信息学研究的在线工具集，所有工具均可免费使用，网页源码亦以开源方式发布。如需引用，请点击【获取帮助】按钮。'
            ],
            citeLabel: '若本工具对您的研究有所帮助，欢迎引用（<strong>点击复制</strong>）：',
            citeText: 'Xue, H. (2026). BioDataTools (https://www.biodatatools.top) [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.24653709',
            supportLabel: '期待您助力平台的持续维护：',
            helpButton: '获取帮助',
            helpTitle: '获取帮助',
            helpDialogLabel: '获取帮助',
            helpImgAlt: '微信公众号二维码',
            helpParas: [
                '部分工具附带视频教程，点击工具页中的【当前工具使用教程视频】按钮可查看详细演示。',
                '各工具图文教程将持续更新，欢迎关注公众号并发送工具名称，查看对应帮助文档。'
            ]
        },
        en: {
            button: 'Donate',
            title: 'Support This Project',
            closeLabel: 'Close',
            dialogLabel: 'Support this project',
            imgAlt: 'Donation QR code',
            paras: [
                'BioDataTools is an online toolkit for bioinformatics research. All tools are free to use, and the site source code is released as open source. To cite the tools, click the "Get Help" button.'
            ],
            citeLabel: 'If these tools have contributed to your research, please cite them as follows (<strong>click to copy</strong>):',
            citeText: 'Xue, H. (2026). BioDataTools (https://www.biodatatools.top) [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.24653709',
            supportLabel: 'Your support helps us maintain this platform:',
            helpButton: 'Get Help',
            helpTitle: 'Get Help',
            helpDialogLabel: 'Get help',
            helpImgAlt: 'WeChat Official Account QR code',
            helpParas: [
                'Some tools come with video tutorials. Click the "Tutorial video for this tool" button on the tool page to view a detailed demonstration.',
                'Illustrated guides for each tool will be updated continuously. Follow our WeChat Official Account and send us the tool name to view its help documentation.'
            ]
        }
    };
    var T = I18N[LANG];
    if (CFG.label) T = Object.assign({}, T, { button: CFG.label });

    var CSS = `
    .bdt-donate-l {
        position: fixed;
        left: 24px;
        right: auto;
        bottom: 24px;
        z-index: 999;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 14px;
        font-family: "Segoe UI", "Microsoft Yahei", sans-serif;
        line-height: 1.6;
    }

    .bdt-donate-l-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
        padding: 10px 18px;
        border: none;
        border-radius: 999px;
        cursor: pointer;
        font-family: inherit;
        font-size: 14px;
        font-weight: 600;
        letter-spacing: .3px;
        white-space: nowrap;
        color: #fff;
        background: linear-gradient(135deg, #4773AA 0%, #1f4068 100%);
        box-shadow: 0 6px 18px rgba(31, 64, 104, .35);
        transition: transform .25s ease, box-shadow .25s ease;
    }
    .bdt-donate-l-btn:hover {
        transform: translateY(-3px);
        box-shadow: 0 10px 26px rgba(31, 64, 104, .45);
    }
    .bdt-donate-l-btn:active {
        transform: translateY(-1px) scale(.97);
    }
    .bdt-donate-l-btn svg {
        width: 18px;
        height: 18px;
        fill: currentColor;
        flex-shrink: 0;
        transition: transform .25s ease;
    }
    .bdt-donate-l-btn:hover svg {
        transform: scale(1.15);
    }

    .bdt-donate-l-panel {
        position: absolute;
        left: 0;
        right: auto;
        bottom: calc(100% + 14px);
        width: 360px;
        max-width: calc(100vw - 32px);
        max-height: calc(100vh - 120px);
        overflow-y: auto;
        padding: 20px 22px 18px;
        background: #fff;
        border: 1px solid #e8edf2;
        border-radius: 14px;
        box-shadow: 0 12px 34px rgba(31, 64, 104, .18);
        text-align: center;

        opacity: 0;
        visibility: hidden;
        transform: translateY(12px) scale(.96);
        transform-origin: bottom left;
        transition: opacity .25s ease, transform .25s ease, visibility .25s;
        pointer-events: none;
    }
    .bdt-donate-l.show .bdt-donate-l-panel--donate,
    .bdt-donate-l.show-help .bdt-donate-l-panel--help {
        opacity: 1;
        visibility: visible;
        transform: translateY(0) scale(1);
        pointer-events: auto;
    }
    .bdt-donate-l-panel::after {
        content: "";
        position: absolute;
        left: 30px;
        right: auto;
        bottom: -7px;
        width: 13px;
        height: 13px;
        background: #fff;
        border-right: 1px solid #e8edf2;
        border-bottom: 1px solid #e8edf2;
        transform: rotate(45deg);
    }

    .bdt-donate-l-panel::-webkit-scrollbar { width: 5px; }
    .bdt-donate-l-panel::-webkit-scrollbar-thumb {
        background: #d8e2ec;
        border-radius: 3px;
    }

    .bdt-donate-l-close {
        position: absolute;
        top: 8px;
        right: 10px;
        width: 24px;
        height: 24px;
        padding: 0;
        border: none;
        border-radius: 50%;
        background: transparent;
        color: #9aa9b8;
        font-size: 18px;
        line-height: 1;
        cursor: pointer;
        transition: background .2s, color .2s;
    }
    .bdt-donate-l-close:hover {
        background: #f0f4f8;
        color: #1f4068;
    }

    .bdt-donate-l-title {
        display: flex;
        align-items: center;
        gap: 10px;
        margin: 0 18px 10px;
        font-size: 16px;
        font-weight: 800;
        color: #1f4068;
        letter-spacing: .5px;
        padding-right: 16px;
    }
    .bdt-donate-l-title::before,
    .bdt-donate-l-title::after {
        content: "";
        flex: 1;
        height: 2px;
    }
    .bdt-donate-l-title::before {
        background: linear-gradient(90deg, transparent, #b8d4f0);
    }
    .bdt-donate-l-title::after {
        background: linear-gradient(90deg, #b8d4f0, transparent);
    }

    .bdt-donate-l-text {
        margin: 0 0 10px;
        font-size: 13px;
        line-height: 1.7;
        color: #5a6b7d;
        text-align: left;
        word-break: break-word;
    }
    .bdt-donate-l-text p {
        margin: 0 0 6px;
    }
    .bdt-donate-l-text p:last-child {
        margin-bottom: 0;
    }
    .bdt-donate-l-text a {
        color: #1f4068;
        font-weight: 600;
        text-decoration: none;
        word-break: break-all;
    }

    /* 引用块：独立成行，可点击复制 */
    .bdt-donate-l-cite {
        display: block;
        width: 100%;
        box-sizing: border-box;
        margin: 0 0 12px;
        padding: 9px 11px 8px;
        background: #f5f8fc;
        border: 1px dashed #b8d4f0;
        border-radius: 8px;
        font-family: inherit;
        font-size: 12.5px;
        line-height: 1.65;
        color: #1f4068;
        text-align: left;
        word-break: break-word;
        cursor: pointer;
        transition: background .2s, border-color .2s;
    }
    .bdt-donate-l-cite:hover {
        background: #eaf2fb;
        border-color: #4773AA;
    }
    .bdt-donate-l-text a:hover {
        text-decoration: underline;
    }

    .bdt-donate-l-img {
        display: block;
        width: 100%;
        max-height: 220px;
        object-fit: contain;
        height: auto;
        margin: 0 auto;
        padding: 4px;
        border: 1px solid #e8edf2;
        border-radius: 10px;
        background: #fff;
        box-sizing: border-box;
    }

    @media (max-width: 768px) {
        .bdt-donate-l {
            left: 14px;
            right: auto;
            bottom: 14px;
            gap: 12px;
        }
        .bdt-donate-l-btn {
            padding: 9px 15px;
            font-size: 13px;
        }
        .bdt-donate-l-btn svg {
            width: 16px;
            height: 16px;
        }
        .bdt-donate-l-panel {
            width: calc(100vw - 32px);
            max-width: 340px;
            max-height: calc(100vh - 100px);
            padding: 16px 16px 14px;
        }
        .bdt-donate-l-img {
            max-height: 180px;
        }
    }
    `;

    function injectStyle() {
        if (document.getElementById('bdt-donate-l-style')) return;
        var style = document.createElement('style');
        style.id = 'bdt-donate-l-style';
        style.textContent = CSS;
        document.head.appendChild(style);
    }

    function escapeAttr(s) {
        return String(s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function legacyCopy(text) {
        return new Promise(function (resolve, reject) {
            var ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.top = '-1000px';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            ta.setSelectionRange(0, text.length);
            try {
                var ok = document.execCommand('copy');
                document.body.removeChild(ta);
                if (ok) { resolve(); } else { reject(new Error('copy failed')); }
            } catch (err) {
                document.body.removeChild(ta);
                reject(err);
            }
        });
    }

    function copyText(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(text).catch(function () {
                return legacyCopy(text);
            });
        }
        return legacyCopy(text);
    }

    function buildTextHtml(paras) {
        return '<div class="bdt-donate-l-text">' +
            paras.map(function (p) { return '<p>' + p + '</p>'; }).join('') +
            '</div>';
    }

    function buildCiteHtml() {
        return '<div class="bdt-donate-l-text"><p class="bdt-donate-l-cite-label">' + T.citeLabel + '</p></div>' +
            '<button type="button" class="bdt-donate-l-cite" data-cite="' + escapeAttr(T.citeText) + '">' +
                '<span class="bdt-donate-l-cite-text">' + escapeAttr(T.citeText) + '</span>' +
            '</button>';
    }

    function createWidget() {
        var wrap = document.createElement('div');
        wrap.className = 'bdt-donate-l';
        wrap.setAttribute('lang', LANG === 'zh' ? 'zh-CN' : 'en');

        wrap.innerHTML =
            '<div class="bdt-donate-l-panel bdt-donate-l-panel--donate" role="dialog" aria-label="' + escapeAttr(T.dialogLabel) + '">' +
                '<button type="button" class="bdt-donate-l-close" aria-label="' + escapeAttr(T.closeLabel) + '">&times;</button>' +
                '<div class="bdt-donate-l-title">' + T.title + '</div>' +
                buildTextHtml(T.paras) +
                '<div class="bdt-donate-l-text"><p>' + T.supportLabel + '</p></div>' +
                '<img class="bdt-donate-l-img" src="' + escapeAttr(CFG.image) + '" alt="' + escapeAttr(T.imgAlt) + '" loading="lazy">' +
            '</div>' +
            '<div class="bdt-donate-l-panel bdt-donate-l-panel--help" role="dialog" aria-label="' + escapeAttr(T.helpDialogLabel) + '">' +
                '<button type="button" class="bdt-donate-l-close" aria-label="' + escapeAttr(T.closeLabel) + '">&times;</button>' +
                '<div class="bdt-donate-l-title">' + T.helpTitle + '</div>' +
                buildTextHtml(T.helpParas) +
                buildCiteHtml() +
                '<img class="bdt-donate-l-img" src="' + escapeAttr(CFG.helpImage) + '" alt="' + escapeAttr(T.helpImgAlt) + '" loading="lazy">' +
            '</div>' +
            '<button type="button" class="bdt-donate-l-btn bdt-donate-l-btn--donate" aria-expanded="false" aria-label="' + escapeAttr(T.button) + '">' +
                '<svg viewBox="0 0 24 24" aria-hidden="true">' +
                    '<path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3' +
                    'c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5' +
                    'c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>' +
                '</svg>' +
                '<span>' + T.button + '</span>' +
            '</button>' +
            '<button type="button" class="bdt-donate-l-btn bdt-donate-l-btn--help" aria-expanded="false" aria-label="' + escapeAttr(T.helpButton) + '">' +
                '<svg viewBox="0 0 24 24" aria-hidden="true">' +
                    '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z' +
                    'm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5' +
                    'c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8' +
                    'c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/>' +
                '</svg>' +
                '<span>' + T.helpButton + '</span>' +
            '</button>';

        return wrap;
    }

    function bindEvents(wrap) {
        var donateBtn = wrap.querySelector('.bdt-donate-l-btn--donate');
        var helpBtn = wrap.querySelector('.bdt-donate-l-btn--help');

        function closeAll() {
            wrap.classList.remove('show', 'show-help');
            donateBtn.setAttribute('aria-expanded', 'false');
            helpBtn.setAttribute('aria-expanded', 'false');
        }

        function toggle(which) {
            if (which === 'donate') {
                if (wrap.classList.contains('show')) { closeAll(); return; }
                closeAll();
                wrap.classList.add('show');
                donateBtn.setAttribute('aria-expanded', 'true');
            } else {
                if (wrap.classList.contains('show-help')) { closeAll(); return; }
                closeAll();
                wrap.classList.add('show-help');
                helpBtn.setAttribute('aria-expanded', 'true');
            }
        }

        donateBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            toggle('donate');
        });
        helpBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            toggle('help');
        });

        wrap.querySelectorAll('.bdt-donate-l-close').forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                closeAll();
            });
        });

        var citeBlock = wrap.querySelector('.bdt-donate-l-cite');
        if (citeBlock) {
            citeBlock.addEventListener('click', function (e) {
                e.stopPropagation();
                copyText(citeBlock.getAttribute('data-cite') || '');
            });
        }

        wrap.querySelectorAll('.bdt-donate-l-panel').forEach(function (panel) {
            panel.addEventListener('click', function (e) {
                e.stopPropagation();
            });
        });

        document.addEventListener('click', function (e) {
            if ((wrap.classList.contains('show') || wrap.classList.contains('show-help')) && !wrap.contains(e.target)) {
                closeAll();
            }
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && (wrap.classList.contains('show') || wrap.classList.contains('show-help'))) {
                closeAll();
            }
        });
    }

    function setupPositionTracking(wrap) {
        var panels = wrap.querySelectorAll('.bdt-donate-l-panel');
        var ticking = false;

        function update() {
            var footer = document.querySelector('footer');
            if (!footer) return;
            var baseGap = window.innerWidth <= 768 ? 14 : 24;
            var vh = window.innerHeight || document.documentElement.clientHeight;
            var footerTop = footer.getBoundingClientRect().top;
            var overlap = vh - footerTop;

            if (overlap > 0) {
                wrap.style.bottom = (overlap + baseGap) + 'px';
                var maxH = Math.max(220, vh - (overlap + baseGap) - 60);
                panels.forEach(function (p) { p.style.maxHeight = maxH + 'px'; });
            } else {
                wrap.style.bottom = baseGap + 'px';
                panels.forEach(function (p) { p.style.maxHeight = ''; });
            }
        }

        function onScroll() {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(function () {
                    update();
                    ticking = false;
                });
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        window.addEventListener('load', update);
        setTimeout(update, 100);
        setTimeout(update, 500);
    }

    function init() {
        injectStyle();
        var wrap = createWidget();
        document.body.appendChild(wrap);
        bindEvents(wrap);
        setupPositionTracking(wrap);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();