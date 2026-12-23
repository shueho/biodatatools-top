'use strict';

const ICON_ROTATE_MIN      = 3000;
const ICON_ROTATE_MAX      = 15000;
const ICON_PROBE_MAX       = 30;
const ICON_SLIDE_DURATION  = 600;

const CDN_BASE   = 'https://cdn.jsdelivr.net/gh/shueho/biodatatools-top@main/BioStatPlot/images/';
const LOCAL_BASE = 'images/';

const LANG     = window.location.pathname.includes('home-ch.html') ? 'zh' : 'en';
const TOOL_DIR = LANG === 'zh' ? 'ch' : 'en';

function injectRotatorStyles() {
    if (document.getElementById('icon-rotator-style')) return;
    const style = document.createElement('style');
    style.id = 'icon-rotator-style';
    style.textContent = `
        .icon-rotator {
            position: relative;
            overflow: hidden;
            vertical-align: middle;
            flex-shrink: 0;
        }
        .icon-rotator .icon-slide {
            position: absolute;
            top: 0; left: 0;
            width: 100%; height: 100%;
            object-fit: contain;
            transition: transform ${ICON_SLIDE_DURATION}ms cubic-bezier(.4,0,.2,1);
            will-change: transform;
            backface-visibility: hidden;
            image-rendering: auto;
            image-rendering: -webkit-optimize-contrast;
        }
        .icon-rotator .icon-slide-in   { transform: translateX(0); }
        .icon-rotator .icon-slide-out  { transform: translateX(-100%); }
        .icon-rotator .icon-slide-wait { transform: translateX(100%); }
        .icon-rotator .icon-slide-reset { transition: none !important; }

        .icon-img, .icon {
            object-fit: contain;
            image-rendering: auto;
            image-rendering: -webkit-optimize-contrast;
        }
    `;
    document.head.appendChild(style);
}

const iconFileCache       = new Map();
const iconLoadingPromises = new Map();

function probeImage(url) {
    return new Promise(resolve => {
        const img = new Image();
        img.onload  = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = url;
    });
}

async function resolveIconFiles(id, forcedExt) {
    if (!id || typeof id !== 'string') return [];

    if (String(forcedExt || '').toUpperCase() === 'NULL') return [];
    const exts = forcedExt ? [forcedExt] : ['svg'];
    const files = [];

    for (let i = 1; i <= ICON_PROBE_MAX; i++) {
        let found = null;
        for (const ext of exts) {
            const name = `${id}-${i}.${ext}`;
            if (await probeImage(LOCAL_BASE + name)) {
                found = name;
                break;
            }
        }
        if (found) {
            files.push(found);
        } else {
            break;
        }
    }

    if (!files.length) {
        for (const ext of exts) {
            const name = `${id}.${ext}`;
            if (await probeImage(LOCAL_BASE + name)) {
                files.push(name);
                break;
            }
        }
    }

    if (!files.length) {
        files.push(`${id}.${exts[0]}`);
    }

    return files;
}

const iconExtMap = new Map();

function collectIconExts() {
    if (typeof toolCategories === 'undefined') return;

    const collect = (tools) => {
        (tools || []).forEach(t => {
            if (!t || !t.id) return;

            const raw = t.ext !== undefined ? t.ext
                      : t.iconExt !== undefined ? t.iconExt
                      : t.format;

            let ext;
            if (raw === undefined || raw === null) {
                ext = '';
            } else {
                const s = String(raw).trim();
                ext = (s === '' || s.toUpperCase() === 'NULL')
                    ? 'NULL'
                    : s.toLowerCase().replace(/^\./, '');
            }

            if (!iconExtMap.has(t.id)) {
                iconExtMap.set(t.id, ext);
            }
        });
    };

    toolCategories.forEach(cat => {
        collect(cat.tools);
        (cat.subcategories || []).forEach(sub => collect(sub.tools));
    });
}

function getIconFiles(id) {
    if (iconFileCache.has(id)) return Promise.resolve(iconFileCache.get(id));
    if (!iconLoadingPromises.has(id)) {
        iconLoadingPromises.set(id, resolveIconFiles(id, iconExtMap.get(id)));
    }
    return iconLoadingPromises.get(id)
        .catch(() => [])
        .then(files => {
            iconFileCache.set(id, files);
            return files;
        });
}

function iconImgTag(filename, cls = '', style = '') {
    const cdn   = CDN_BASE + filename;
    const local = LOCAL_BASE + filename;
    return `<img src="${cdn}" class="${cls}" style="${style}"
                 onerror="this.onerror=null;this.src='${local}';">`;
}

function buildSlidesHtml(files) {
    return files.map((f, i) => {
        const state = (i === 0) ? 'icon-slide-in' : 'icon-slide-wait';
        return iconImgTag(f, `icon-slide ${state}`);
    }).join('');
}

function renderIcon(id, size = 24) {
    if (!id) return '';
    return `<span class="icon-slot" data-icon-id="${id}" data-icon-size="${size}"
                  data-icon-kind="nav"
                  style="display:inline-block;width:${size}px;height:${size}px;vertical-align:middle;"></span>`;
}

function buildCardIconHtml(id) {
    if (!id) {
        return `<div class="icon" style="width:100%;height:100%;"></div>`;
    }
    return `<span class="icon-slot" data-icon-id="${id}" data-icon-kind="card"
                  style="display:block;width:100%;height:100%;"></span>`;
}

async function fillIconSlot(slot) {
    if (!slot || !slot.isConnected) return;

    const id   = slot.dataset.iconId;
    const kind = slot.dataset.iconKind;
    const size = slot.dataset.iconSize;
    const files = id ? await getIconFiles(id) : [];

    if (!slot.isConnected) return;

    let html = '';

    if (!files.length) {
        html = (kind === 'card')
            ? `<div class="icon" style="width:100%;height:100%;"></div>`
            : '';
    } else if (files.length === 1) {
        if (kind === 'card') {
            html = iconImgTag(files[0], 'icon',
                              'width:100%;height:100%;object-fit:contain;');
        } else {
            html = iconImgTag(files[0], 'icon-img',
                              `width:${size}px;height:${size}px;object-fit:contain;`);
        }
    } else {
        html = `<span class="icon-rotator"
                      data-icon-key="${id}" data-current="0"
                      style="display:block;width:100%;height:100%;">
                    ${buildSlidesHtml(files)}
                </span>`;
    }

    if (!html) {
        slot.remove();
        return;
    }

    const holder = document.createElement('div');
    holder.innerHTML = html;
    const node = holder.firstElementChild;
    if (!node) {
        slot.remove();
        return;
    }

    slot.replaceWith(node);
    if (node.classList && node.classList.contains('icon-rotator')) {
        scheduleNextRotation(node);
    }
}

function pickNextIndex(total, current) {
    if (total < 2) return current;
    const offset = 1 + Math.floor(Math.random() * (total - 1));
    return (current + offset) % total;
}

function slideNext(el) {
    const files = iconFileCache.get(el.dataset.iconKey) || [];
    if (files.length < 2) return;

    const imgs    = el.querySelectorAll('.icon-slide');
    const current = parseInt(el.dataset.current, 10) || 0;
    const next    = pickNextIndex(files.length, current);
    const curImg  = imgs[current];
    const nxtImg  = imgs[next];
    if (!curImg || !nxtImg) return;

    nxtImg.classList.remove('icon-slide-wait');
    nxtImg.classList.add('icon-slide-in');

    curImg.classList.remove('icon-slide-in');
    curImg.classList.add('icon-slide-out');

    setTimeout(() => {
        if (!curImg.classList.contains('icon-slide-out')) return;
        curImg.classList.add('icon-slide-reset');
        curImg.classList.remove('icon-slide-out');
        curImg.classList.add('icon-slide-wait');
        void curImg.offsetWidth;
        curImg.classList.remove('icon-slide-reset');
    }, ICON_SLIDE_DURATION + 20);

    el.dataset.current = next;
}

const rotatorTimers = new Map();

function scheduleNextRotation(el) {
    const delay = ICON_ROTATE_MIN + Math.random() * (ICON_ROTATE_MAX - ICON_ROTATE_MIN);
    const timer = setTimeout(() => {
        rotatorTimers.delete(el);
        if (!el.isConnected) return;
        slideNext(el);
        scheduleNextRotation(el);
    }, delay);
    rotatorTimers.set(el, timer);
}

function stopIconRotators() {
    rotatorTimers.forEach(t => clearTimeout(t));
    rotatorTimers.clear();
}

function observeIconSlots() {
    const slots = document.querySelectorAll('.icon-slot');
    if (!('IntersectionObserver' in window)) {
        slots.forEach(fillIconSlot);
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            obs.unobserve(entry.target);
            fillIconSlot(entry.target);
        });
    }, { root: null, rootMargin: '200px 0px', threshold: 0 });

    slots.forEach(slot => observer.observe(slot));
}

const langConfig = {
    en: {
        navTitle: 'Navigation',
        introDesc: 'BioStatPlot is a toolkit for biological statistical analysis and plotting. For SVG editing and figure composition, use BioArt.',
        searchPlaceholder: '🔍 Search by tool name or description...',
        author: 'Author: Di Shang Fei Zhu (Hao Xue)',
        bilibili: 'Bilibili Channel',
        github: 'GitHub',
        backHome: 'Back to BioDataTools',
        langBtn: '🌐 中文',
        langTarget: 'home-ch.html',
        comingSoon: 'This tool is under development. Stay tuned!'
    },
    zh: {
        navTitle: '功能导航',
        introDesc: 'BioStatPlot是用于生物学统计分析与绘图的工具集，如果需要进行SVG编辑和论文组图可以使用BioArt模块！',
        searchPlaceholder: '🔍 输入工具名称或描述中的关键词...',
        author: '作者：地上飞猪',
        bilibili: '前往B站主页',
        github: 'GitHub项目',
        backHome: '返回BioDataTools',
        langBtn: '🌐 English',
        langTarget: 'home.html',
        comingSoon: '该功能正在开发中，敬请期待！'
    }
};

function applyLanguage(lang) {
    const config = langConfig[lang];
    if (!config) return;

    const $ = id => document.getElementById(id);
    if ($('navTitle'))        $('navTitle').textContent = config.navTitle;
    if ($('introDesc'))       $('introDesc').innerHTML  = config.introDesc;
    if ($('authorText'))      $('authorText').textContent = config.author;
    if ($('bilibiliText'))    $('bilibiliText').textContent = config.bilibili;
    if ($('githubText'))      $('githubText').textContent = config.github;
    if ($('backHomeText'))    $('backHomeText').textContent = config.backHome;
    if ($('toolSearchInput')) $('toolSearchInput').placeholder = config.searchPlaceholder;

    const langBtn = $('langSwitchBtn');
    if (langBtn) {
        langBtn.textContent = config.langBtn;
        const newBtn = langBtn.cloneNode(true);
        langBtn.parentNode.replaceChild(newBtn, langBtn);
        newBtn.addEventListener('click', () => { location.href = config.langTarget; });
    }
}

function getToolUrl(tool) {
    const name = tool.file || tool.id;
    return `${TOOL_DIR}/${name}.html`;
}

function renderSideNav() {
    const navList = document.getElementById('navList');
    if (!navList) return;
    navList.innerHTML = '';

    if (typeof toolCategories === 'undefined') {
        console.error('toolCategories is not defined. Please check config.js');
        return;
    }

    const moduleLinks = [
        { href: LANG === 'zh' ? '../index-ch.html' : '../index.html', label: 'BioDataTools' },
        { href: LANG === 'zh' ? '../BioArt/home-ch.html' : '../BioArt/home.html', label: 'BioArt' }
    ];
    moduleLinks.forEach(item => {
        const moduleLi = document.createElement('li');
        moduleLi.innerHTML = `<a href="${item.href}" target="_blank" class="parent-item module-item">${item.label}</a>`;
        navList.appendChild(moduleLi);
    });

    toolCategories.forEach((cat, catIdx) => {
        const catId = `cat-${catIdx}`;
        const li = document.createElement('li');
        li.innerHTML = `
            <a class="parent-item" href="#cat-sec-${catIdx}" onclick="toggleCategory('${catId}'); return jumpToSection(event, 'cat-sec-${catIdx}');">${cat[LANG] || ''}</a>
            <ul class="sub-menu open" id="${catId}"></ul>
        `;
        navList.appendChild(li);

        const subMenu = document.getElementById(catId);

        if (cat.tools && cat.tools.length) {
            cat.tools.forEach(tool => {
                const toolLi = document.createElement('li');
                toolLi.innerHTML = `<a href="${getToolUrl(tool)}" target="_blank">${tool[LANG] || ''}</a>`;
                subMenu.appendChild(toolLi);
            });
            return;
        }

        (cat.subcategories || []).forEach((sub, subIdx) => {
            const subId = `sub-${catIdx}-${subIdx}`;
            const subLi = document.createElement('li');
            subLi.innerHTML = `
                <a class="sub-parent" href="#sub-sec-${catIdx}-${subIdx}" onclick="toggleSubCategory('${subId}'); return jumpToSection(event, 'sub-sec-${catIdx}-${subIdx}');">${sub[LANG] || ''}</a>
                <ul class="sub-sub-menu" id="${subId}"></ul>
            `;
            subMenu.appendChild(subLi);

            const subSubMenu = document.getElementById(subId);
            (sub.tools || []).forEach(tool => {
                const toolLi = document.createElement('li');
                toolLi.innerHTML = `<a href="${getToolUrl(tool)}" target="_blank">${tool[LANG] || ''}</a>`;
                subSubMenu.appendChild(toolLi);
            });
        });
    });
}

window.toggleCategory = function(id) {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('open');
};

window.toggleSubCategory = function (id) {
    const el = document.getElementById(id);
    if (!el) return;
    const willOpen = !el.classList.contains('open');

    el.parentElement.parentElement
      .querySelectorAll(':scope > li > ul.sub-sub-menu')
      .forEach(ul => {
          if (ul !== el) ul.classList.remove('open');
      });

    el.classList.toggle('open', willOpen);
};

window.jumpToSection = function(event, targetId) {
    event.preventDefault();
    const target = document.getElementById(targetId);
    if (!target) return false;
    const header = document.querySelector('header');
    const headerHeight = header ? header.offsetHeight : 100;
    const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
    window.scrollTo({ top: Math.max(0, offsetTop), behavior: 'smooth' });
    if (window.history && history.replaceState) {
        history.replaceState(null, '', '#' + targetId);
    }
    return false;
};

window.scrollToTool = function(toolId) {
    const target = document.getElementById(`tool-${toolId}`);
    if (!target) return;
    const headerHeight = document.querySelector('header')?.offsetHeight || 100;
    const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
};

window.scrollToCategory = function(catIdx) {
    const target = document.getElementById(`cat-sec-${catIdx}`);
    if (!target) return;
    const headerHeight = document.querySelector('header')?.offsetHeight || 100;
    const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
};

window.scrollToSubCategory = function(catIdx, subIdx) {
    const target = document.getElementById(`sub-sec-${catIdx}-${subIdx}`);
    if (!target) return;
    const headerHeight = document.querySelector('header')?.offsetHeight || 100;
    const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
};

function makeToolCard(tool) {
    const wrapper = document.createElement('div');
    wrapper.className = 'tool-item-wrapper';

    const isAvailable = !!(tool.id && tool.id !== 'xxx');
    const href = isAvailable ? getToolUrl(tool) : '#';

    const card = document.createElement('a');
    card.className = 'plot-card';
    card.id = `tool-${tool.id}`;
    card.href = href;
    if (isAvailable) card.target = '_blank';
    card.innerHTML = buildCardIconHtml(tool.id);

    const nameSpan = document.createElement('a');
    nameSpan.className = 'tool-name';
    nameSpan.href = href;
    if (isAvailable) nameSpan.target = '_blank';
    nameSpan.textContent = tool[LANG] || '';

    if (!isAvailable) {
        const comingSoon = (e) => {
            e.preventDefault();
            alert(langConfig[LANG].comingSoon);
        };
        card.addEventListener('click', comingSoon);
        nameSpan.addEventListener('click', comingSoon);
    }

    wrapper.appendChild(card);
    wrapper.appendChild(nameSpan);
    return wrapper;
}

function renderToolCards() {
    const container = document.getElementById('toolList');
    if (!container) return;
    container.innerHTML = '';

    if (typeof toolCategories === 'undefined') {
        console.error('toolCategories is not defined. Please check config.js');
        return;
    }

    toolCategories.forEach((cat, catIdx) => {
        const catDiv = document.createElement('div');
        catDiv.className = 'tool-category';
        catDiv.id = `cat-sec-${catIdx}`;
        catDiv.innerHTML = `<h2 class="category-title">${cat[LANG] || ''}</h2>`;
        container.appendChild(catDiv);

        if (cat.tools && cat.tools.length) {
            const grid = document.createElement('div');
            grid.className = 'sub-tool-grid';
            grid.style.marginTop = '10px';
            catDiv.appendChild(grid);
            cat.tools.forEach(tool => grid.appendChild(makeToolCard(tool)));
            return;
        }

        (cat.subcategories || []).forEach((sub, subIdx) => {
            const subDiv = document.createElement('div');
            subDiv.className = 'sub-category';
            subDiv.id = `sub-sec-${catIdx}-${subIdx}`;
            subDiv.innerHTML = `<h3 class="sub-title">${sub[LANG] || ''}</h3>`;
            catDiv.appendChild(subDiv);

            const grid = document.createElement('div');
            grid.className = 'sub-tool-grid';
            subDiv.appendChild(grid);

            (sub.tools || []).forEach(tool => grid.appendChild(makeToolCard(tool)));
        });
    });
}

function filterTools(keyword) {
    const kw = keyword.trim().toLowerCase();
    const wrappers      = document.querySelectorAll('.tool-item-wrapper');
    const subCategories = document.querySelectorAll('.sub-category');
    const categories    = document.querySelectorAll('.tool-category');

    wrappers.forEach(wrapper => {
        const name = wrapper.querySelector('.tool-name')?.innerText.toLowerCase() || '';
        wrapper.style.display = (kw === '' || name.includes(kw)) ? '' : 'none';
    });

    subCategories.forEach(sub => {
        const anyVisible = Array.from(sub.querySelectorAll('.tool-item-wrapper'))
            .some(w => w.style.display !== 'none');
        sub.style.display = anyVisible ? '' : 'none';
    });

    categories.forEach(cat => {
        const anyVisibleSub = Array.from(cat.querySelectorAll('.sub-category'))
            .some(sub => sub.style.display !== 'none');
        const anyVisibleTool = Array.from(cat.querySelectorAll('.tool-item-wrapper'))
            .some(w => w.style.display !== 'none');
        cat.style.display = (anyVisibleSub || anyVisibleTool) ? '' : 'none';
    });
}

document.addEventListener('DOMContentLoaded', function() {

    injectRotatorStyles();
    applyLanguage(LANG);

    renderSideNav();
    renderToolCards();

    const searchInput = document.getElementById('toolSearchInput');
    if (searchInput) {
        searchInput.addEventListener('input', e => filterTools(e.target.value));
        const initialQuery = new URLSearchParams(window.location.search).get('q') || '';
        if (initialQuery) {
            searchInput.value = initialQuery;
            filterTools(initialQuery);
        }
    }

    const toggleSideBtn = document.getElementById('toggleSideBtn');
    const sideNav  = document.querySelector('.side-nav');
    const mainWrap = document.querySelector('.main');
    if (toggleSideBtn && sideNav && mainWrap) {
        toggleSideBtn.addEventListener('click', () => {
            sideNav.classList.toggle('hidden');
            mainWrap.classList.toggle('full-width');
        });
    }

    (function() {
        const sideNav2 = document.getElementById('sideNav');
        const footer   = document.querySelector('footer');
        if (!sideNav2 || !footer) return;

        function updateNavPosition() {
            const footerRect   = footer.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            let bottomOffset = 20;
            if (footerRect.top < windowHeight) {
                bottomOffset = windowHeight - footerRect.top + 20;
            }
            bottomOffset = Math.min(bottomOffset, windowHeight - 150);
            bottomOffset = Math.max(bottomOffset, 20);

            sideNav2.style.bottom = bottomOffset + 'px';
        }

        window.addEventListener('scroll', updateNavPosition);
        window.addEventListener('resize', updateNavPosition);
        setTimeout(updateNavPosition, 200);
    })();

    collectIconExts();
    observeIconSlots();
});