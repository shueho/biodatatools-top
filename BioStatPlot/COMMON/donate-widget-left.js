


(function () {
    'use strict';

    if (window.__bdtDonateWidgetLeftInjected) return;
    window.__bdtDonateWidgetLeftInjected = true;

    var CFG = Object.assign({
        image: 'https://www.biodatatools.top/images/donate.png',
        helpImage: 'https://www.biodatatools.top/images/weixin.png',
        label: '',
        lang: 'auto',
        helpDocUrl: ''
    }, window.donateWidgetConfig || {}, window.donateWidgetConfigLeft || {});

    function detectLang() {
        if (CFG.lang === 'zh' || CFG.lang === 'en') return CFG.lang;
        try {
            var q = new URLSearchParams(window.location.search).get('lang');
            if (q === 'zh' || q === 'en') return q;
        } catch (e) {  }
        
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
                'BioDataTools是一套面向生物信息学研究的在线工具集，所有工具均可免费使用，网页源码亦以开源方式发布。如需引用，请<a href="#bdt-cite-card" class="bdt-jump">【点击此处】</a>查看引用格式。'
            ],
            parasPlain: 'BioDataTools是一套面向生物信息学研究的在线工具集，所有工具均可免费使用，网页源码亦以开源方式发布。',
            citeFallbackLabel: '引用格式：',
            citeJumpLine: '如需引用，请<a href="#bdt-cite-card" class="bdt-jump">【点击此处】</a>查看引用格式。',
            copyrightLabel: '使用说明：',
            copyrightText: 'BioDataTools全部工具免费开放使用，网页源码同步开源发布。所有数据分析在浏览器本地执行，数据不会上传服务器，页面加载完成后断网也可正常使用。少量工具基于其他开源项目改写，原作者及项目信息已在页面标注，相应版权归原作者所有。<strong>用户通过本网站得到的分析结果可自由使用。</strong>若本工具对您的研究有所帮助，欢迎在科研成果中提及，提及与否不作强制要求。',
            citeMethodsLabel: '方法章节（根据实际情况改写，选取其中之一即可，网址可以省略）：',
            citeMethods: [
                '1. 使用BioDataTools（https://www.biodatatools.cn）进行XXX分析/格式转换/绘图。',
                '2. 使用BioDataTools（https://www.biodatatools.top）进行XXX分析/格式转换/绘图。',
                '3. 使用BioDataTools（https://github.com/shueho/BioDataTools）进行XXX分析/格式转换/绘图。'
            ],
            citeRefLead: '如需引用：',
            citeRefs: [
                { show: '1. 引用网页：Xue, H. (2026). BioDataTools (https://www.biodatatools.top)/ (Version v1.1) [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.25181758',
                  copy: 'Xue, H. (2026). BioDataTools (https://www.biodatatools.top)/ (Version v1.1) [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.25181758' },
                { show: '2. 用于毕业论文：薛浩. 大石鸡（<i>Alectoris magna</i>）基因组结构与比较基因组分析[D]. 烟台: 烟台大学, 2024.',
                  copy: '薛浩. 大石鸡（Alectoris magna）基因组结构与比较基因组分析[D]. 烟台: 烟台大学, 2024.' }
            ],
            citeHelpLabel: '帮助文档：',
            citeHelpLink: '查看图文帮助文档 →',
            citeHelpNone: '暂无帮助文档。',
            citeCopyHint: '点击复制',
            citeCopied: '已复制',
            citeFail: '复制失败，请手动选中复制',
            supportLabel: '期待您助力平台的持续维护：',
            helpButton: '获取帮助',
            helpTitle: '获取帮助',
            helpDialogLabel: '获取帮助',
            helpImgAlt: '微信公众号二维码',
            helpParas: [
                '部分工具有视频教程，点击页面上方【当前工具使用教程视频】可查看详细演示。',
                '图文教程将持续更新，欢迎关注公众号并发送工具名称，查看帮助文档。'
            ]
        },
        en: {
            button: 'Donate',
            title: 'Support This Project',
            closeLabel: 'Close',
            dialogLabel: 'Support this project',
            imgAlt: 'Donation QR code',
            paras: [
                'BioDataTools is an online toolkit for bioinformatics research. All tools are free to use, and the site source code is released as open source. To cite the tools, click <a href="#bdt-cite-card" class="bdt-jump">here</a> to view the citation format.'
            ],
            parasPlain: 'BioDataTools is an online toolkit for bioinformatics research. All tools are free to use, and the site source code is released as open source.',
            citeFallbackLabel: 'Citation format: ',
            citeJumpLine: 'To cite the tools, click <a href="#bdt-cite-card" class="bdt-jump">here</a> to view the citation format.',
            copyrightLabel: 'Usage notes:',
            copyrightText: 'All BioDataTools tools are free to use, and the website source code is openly released. All data analysis runs locally in the browser, so no data is uploaded to any server, and the pages continue to work offline once loaded. A few tools are adapted from other open-source projects; the original authors and project information are credited on the corresponding pages, and the copyright remains with the original authors. <strong>You are free to use the analysis results obtained from this website.</strong> If a tool has helped your research, you are welcome to mention it in your publications, but mentioning is not required.',
            citeMethodsLabel: 'Methods section (rewrite as appropriate; choose one; the URL may be omitted):',
            citeMethods: [
                '1. Analyses, format conversions or plotting were performed using BioDataTools (https://www.biodatatools.cn).',
                '2. Analyses, format conversions or plotting were performed using BioDataTools (https://www.biodatatools.top).',
                '3. Analyses, format conversions or plotting were performed using BioDataTools (https://github.com/shueho/BioDataTools).'
            ],
            citeRefLead: 'To cite:',
            citeRefs: [
                { show: '1. Website: Xue, H. (2026). BioDataTools (https://www.biodatatools.top)/ (Version v1.1) [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.25181758',
                  copy: 'Xue, H. (2026). BioDataTools (https://www.biodatatools.top)/ (Version v1.1) [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.25181758' },
                { show: '2. For a thesis: Xue, H. (2024). Genome structure and comparative genomic analysis of the rusty-necklaced partridge (<i>Alectoris magna</i>) [D]. Yantai: Yantai University. (in Chinese)',
                  copy: 'Xue, H. (2024). Genome structure and comparative genomic analysis of the rusty-necklaced partridge (Alectoris magna) [D]. Yantai: Yantai University. (in Chinese)' }
            ],
            citeHelpLabel: 'Help documentation:',
            citeHelpLink: 'View the illustrated guide →',
            citeHelpNone: 'No help document available yet.',
            citeCopyHint: 'Click to copy',
            citeCopied: 'Copied',
            citeFail: 'Copy failed, please select the text manually',
            supportLabel: 'Your support helps us maintain this platform:',
            helpButton: 'Get Help',
            helpTitle: 'Get Help',
            helpDialogLabel: 'Get help',
            helpImgAlt: 'WeChat Official Account QR code',
            helpParas: [
                'Some tools have video tutorials. Click the "Tutorial video for this tool" button at the top of the tool page for a detailed demonstration.',
                'Illustrated guides will be updated continuously. Follow our WeChat Official Account and send the tool name to view the help documentation.'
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
    .bdt-donate-l-text a:hover {
        text-decoration: underline;
    }
    .bdt-donate-l-text a.bdt-jump {
        color: #c0392b;
        font-weight: 700;
        white-space: nowrap;
    }
    .bdt-cite-toast {
        position: fixed;
        left: 18px;
        bottom: 126px;
        z-index: 9999;
        display: inline-flex;
        align-items: flex-start;
        gap: 8px;
        max-width: min(400px, calc(100vw - 36px));
        padding: 8px 14px 8px 12px;
        border: 1px solid #cfdff2;
        border-left: 3px solid #3aa76d;
        border-radius: 8px;
        background: #edf4fd;
        color: #1f4068;
        font-size: .85rem;
        line-height: 1.55;
        box-shadow: 0 6px 16px rgba(31, 64, 104, .12);
        word-break: break-word;
        opacity: 0;
        pointer-events: none;
        transform: translateY(8px);
        transition: opacity .2s ease, transform .2s ease;
    }
    .bdt-cite-toast.is-on {
        opacity: 1;
        transform: none;
    }
    .bdt-cite-toast.is-err {
        border-left-color: #d9534f;
    }
    .bdt-cite-toast__icon {
        flex: 0 0 auto;
        font-weight: 700;
        line-height: 1.5;
        color: #2f9e5f;
    }
    .bdt-cite-toast.is-err .bdt-cite-toast__icon {
        color: #d9534f;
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

    .bdt-cite-card {
        box-sizing: border-box;
        padding: 1.2rem 2rem 1.3rem;
        margin: 0 0 2.5rem;
        background: #fff;
        border: 2px dashed #1f4068;
        border-radius: 12px;
        font-family: "Segoe UI", "Microsoft Yahei", sans-serif;
        scroll-margin-top: 90px;
        transition: box-shadow .25s ease;
    }
    .bdt-cite-card--standalone {
        margin-top: 2.5rem;
    }
    .bdt-cite-card.is-flash {
        box-shadow: 0 0 0 3px rgba(31, 64, 104, .22);
    }
    .bdt-cite-sub {
        margin: 14px 0 8px;
        padding-bottom: 4px;
        border-bottom: 1px solid #e8edf2;
        font-size: 13px;
        font-weight: 700;
        line-height: 1.75;
        color: #1f4068;
    }
    .bdt-cite-sub:first-child {
        margin-top: 0;
    }
    .bdt-cite-copyright {
        margin: 0 0 6px;
        font-size: 12.5px;
        line-height: 1.75;
        color: #44566b;
        text-align: justify;
    }
    .bdt-cite-item {
        display: block;
        width: 100%;
        box-sizing: border-box;
        padding: 3px 10px;
        margin: 0 0 2px;
        background: transparent;
        border: 1px solid transparent;
        border-radius: 8px;
        font-family: inherit;
        font-size: 13px;
        line-height: 1.75;
        color: #1f4068;
        text-align: left;
        word-break: break-word;
        cursor: pointer;
        -webkit-user-select: text;
        user-select: text;
        transition: background .2s ease, border-color .2s ease;
    }
    .bdt-cite-item:last-of-type {
        margin-bottom: 0;
    }
    .bdt-cite-item:hover {
        background: #f5f8fc;
        border-color: #e8edf2;
    }
    .bdt-cite-help-row {
        margin: 0;
        font-size: 13px;
        line-height: 1.75;
    }
    .bdt-cite-help {
        color: #4773AA;
        font-weight: 600;
        text-decoration: none;
    }
    .bdt-cite-help:hover {
        text-decoration: underline;
    }
    .bdt-cite-none {
        color: #9aa4b5;
    }

    @media (max-width: 768px) {
        .bdt-cite-card {
            padding: 1.1rem 1.1rem 1.2rem;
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

    var toastTimer = 0;
    function notify(msg, ok) {
        if (window.__bdtDanmakuReady && typeof window.showToast === 'function') {
            window.showToast(msg);
            return;
        }
        var tip = document.getElementById('bdt-cite-toast');
        if (!tip) {
            tip = document.createElement('div');
            tip.id = 'bdt-cite-toast';
            tip.className = 'bdt-cite-toast';
            tip.innerHTML = '<span class="bdt-cite-toast__icon"></span><span class="bdt-cite-toast__text"></span>';
            document.body.appendChild(tip);
        }
        tip.querySelector('.bdt-cite-toast__icon').textContent = ok ? '✓' : '✖';
        tip.querySelector('.bdt-cite-toast__text').textContent = msg.replace(/^[✅❌✔✖⚠]\uFE0F?\s*/, '');
        tip.classList.toggle('is-err', !ok);
        tip.classList.add('is-on');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { tip.classList.remove('is-on'); }, 1800);
    }

    function jumpToCite() {
        var card = document.getElementById('bdt-cite-card');
        if (!card) return;
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.add('is-flash');
        setTimeout(function () { card.classList.remove('is-flash'); }, 1600);
    }

    function buildTextHtml(paras) {
        return '<div class="bdt-donate-l-text">' +
            paras.map(function (p) { return '<p>' + p + '</p>'; }).join('') +
            '</div>';
    }

    var HAS_CITE_CARD = false;

    function citeFallbackHtml() {
        return T.citeFallbackLabel + T.citeRefs[0].copy;
    }

    function buildParasHtml() {
        if (HAS_CITE_CARD) return buildTextHtml(T.paras);
        return buildTextHtml([T.parasPlain, citeFallbackHtml()]);
    }

    function buildJumpHtml() {
        return '<div class="bdt-donate-l-text"><p>' +
            (HAS_CITE_CARD ? T.citeJumpLine : citeFallbackHtml()) +
            '</p></div>';
    }

    function createWidget() {
        var wrap = document.createElement('div');
        wrap.className = 'bdt-donate-l';
        wrap.setAttribute('lang', LANG === 'zh' ? 'zh-CN' : 'en');

        wrap.innerHTML =
            '<div class="bdt-donate-l-panel bdt-donate-l-panel--donate" role="dialog" aria-label="' + escapeAttr(T.dialogLabel) + '">' +
                '<button type="button" class="bdt-donate-l-close" aria-label="' + escapeAttr(T.closeLabel) + '">&times;</button>' +
                '<div class="bdt-donate-l-title">' + T.title + '</div>' +
                buildParasHtml() +
                '<div class="bdt-donate-l-text"><p>' + T.supportLabel + '</p></div>' +
                '<img class="bdt-donate-l-img" src="' + escapeAttr(CFG.image) + '" alt="' + escapeAttr(T.imgAlt) + '" loading="lazy">' +
            '</div>' +
            '<div class="bdt-donate-l-panel bdt-donate-l-panel--help" role="dialog" aria-label="' + escapeAttr(T.helpDialogLabel) + '">' +
                '<button type="button" class="bdt-donate-l-close" aria-label="' + escapeAttr(T.closeLabel) + '">&times;</button>' +
                '<div class="bdt-donate-l-title">' + T.helpTitle + '</div>' +
                buildTextHtml(T.helpParas) +
                buildJumpHtml() +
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

        wrap.querySelectorAll('.bdt-jump').forEach(function (link) {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();
                closeAll();
                jumpToCite();
            });
        });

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

    function resolveHelpUrl(value) {
        var v = String(value || '').trim();
        if (!v) return '';
        if (/\.html?(?:[?#]|$)/i.test(v)) return v;
        if (/^https?:\/\//i.test(v)) {
            return /\.md(?:[?#]|$)/i.test(v)
                ? '../blog/post.html?p=' + encodeURIComponent(v)
                : v;
        }
        if (v.charAt(0) === '/' || v.charAt(0) === '.') return v;
        var name = v.replace(/^posts\//i, '').replace(/\.md$/i, '');
        return '../blog/post.html?p=' + encodeURIComponent('posts/' + name + '.md');
    }

    function mountCiteCard() {
        var main = document.querySelector('.main');
        if (!main || main.id === 'mainWrap' || main.querySelector('.bdt-cite-card')) return;

        var helpUrl = resolveHelpUrl(CFG.helpDocUrl);
        var card = document.createElement('section');
        card.className = 'bdt-cite-card';
        card.id = 'bdt-cite-card';
        card.setAttribute('lang', LANG === 'zh' ? 'zh-CN' : 'en');
        card.innerHTML =
            '<p class="bdt-cite-sub">' + T.copyrightLabel + '</p>' +
            '<p class="bdt-cite-copyright">' + T.copyrightText + '</p>' +
            '<p class="bdt-cite-sub">' + T.citeMethodsLabel + '</p>' +
            '<div class="bdt-cite-methods"></div>' +
            '<p class="bdt-cite-sub">' + T.citeRefLead + '</p>' +
            '<div class="bdt-cite-refs"></div>' +
            '<p class="bdt-cite-sub">' + T.citeHelpLabel + '</p>' +
            '<p class="bdt-cite-help-row">' +
                (helpUrl
                    ? '<a class="bdt-cite-help" href="' + escapeAttr(helpUrl) + '" target="_blank" rel="noopener">' + T.citeHelpLink + '</a>'
                    : '<span class="bdt-cite-none">' + T.citeHelpNone + '</span>') +
            '</p>';

        function addItem(container, show, copy) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'bdt-cite-item';
            btn.innerHTML = show;
            btn.title = T.citeCopyHint;
            btn.setAttribute('data-copy', copy);
            container.appendChild(btn);
        }
        var methodsBox = card.querySelector('.bdt-cite-methods');
        T.citeMethods.forEach(function (text) {
            addItem(methodsBox, text, text.replace(/^\d+\.\s*/, ''));
        });
        var refsBox = card.querySelector('.bdt-cite-refs');
        T.citeRefs.forEach(function (ref) {
            addItem(refsBox, ref.show, ref.copy);
        });

        card.querySelectorAll('.bdt-cite-item').forEach(function (btn) {
            btn.addEventListener('click', function () {
                copyText(btn.getAttribute('data-copy') || '').then(function () {
                    notify('✅ ' + T.citeCopied, true);
                }, function () {
                    notify('❌ ' + T.citeFail, false);
                });
            });
        });

        var cards = main.querySelectorAll('.step-card');
        if (cards.length) {
            cards[cards.length - 1].insertAdjacentElement('afterend', card);
        } else {
            card.classList.add('bdt-cite-card--standalone');
            main.appendChild(card);
        }
    }

    function init() {
        injectStyle();
        mountCiteCard();
        HAS_CITE_CARD = !!document.getElementById('bdt-cite-card');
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