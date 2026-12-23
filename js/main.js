function renderSideNav() {
    const navList = document.getElementById('navList');
    navList.innerHTML = '';

    const isChinese = window.location.pathname.includes('index-ch.html');
    const plotHome  = isChinese ? 'BioStatPlot/home-ch.html' : 'BioStatPlot/home.html';
    const artHome   = isChinese ? 'BioArt/home-ch.html' : 'BioArt/home.html';

    const blogItem = document.createElement('li');
    const blogIcon = '<svg viewBox="1.85 1.85 20.3 20.3" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" fill="#fff7e6" stroke="#dfb063" stroke-width="1.5"/><path d="M14 3v5h5" fill="#f4ddb0" stroke="#dfb063" stroke-width="1.5"/><path d="M8 12h6M8 16h4" stroke="#72bce8" stroke-width="1.4"/><path d="M8 8h3" stroke="#eeb45f" stroke-width="1.4"/></svg>';
    blogItem.innerHTML = `<a href="blog/home.html" class="parent-item blog-home-item">${blogIcon}<span>Blog</span></a>`;
    navList.appendChild(blogItem);

    const plotItem = document.createElement('li');
    const plotIcon = '<svg viewBox="2.7 2.7 18.6 18.6" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4v16h16" stroke="#b9cee2" stroke-width="1.5"/><rect x="6" y="13" width="3" height="5" rx="1" fill="#72bce8"/><rect x="10.5" y="9" width="3" height="9" rx="1" fill="#7dcb9e"/><rect x="15" y="11" width="3" height="7" rx="1" fill="#72bce8"/><path d="M10.5 6.5c1.5-2.5 4-2 4.5-1-1.5 2-3 2.2-4.5 1z" fill="#eeb45f"/></svg>';
    plotItem.innerHTML = `<a href="${plotHome}" target="_blank" class="parent-item blog-home-item">${plotIcon}<span>BioStatPlot</span></a>`;
    navList.appendChild(plotItem);

    const artItem = document.createElement('li');
    const artIcon = '<svg viewBox="3 3 18 18" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4a8 8 0 1 0 0 16c1.2 0 2-.8 2-1.8 0-.6-.3-1-.3-1.6 0-.8.6-1.3 1.4-1.3H17a3.5 3.5 0 0 0 3.5-3.5C20.5 7.6 16.8 4 12 4z" fill="#eaf6ef" stroke="#8dc3a4" stroke-width="1"/><circle cx="8.5" cy="10" r="1.1" fill="#72bce8"/><circle cx="12" cy="8" r="1.1" fill="#eeb45f"/><circle cx="15.2" cy="10.2" r="1.1" fill="#f2a0ad"/></svg>';
    artItem.innerHTML = `<a href="${artHome}" target="_blank" class="parent-item blog-home-item">${artIcon}<span>BioArt</span></a>`;
    navList.appendChild(artItem);

    toolConfig.forEach((category, catIndex) => {
        const categoryItem = document.createElement('li');
        const subMenuId = `submenu-${catIndex}`;
        categoryItem.innerHTML = `
            <a class="parent-item" href="#category-${catIndex}" onclick="toggleSubMenu(${catIndex})">
                ${category.categoryIcon}
                <span>${category.categoryName}</span>
            </a>
            <ul class="sub-menu" id="${subMenuId}"></ul>
        `;
        navList.appendChild(categoryItem);

        const subMenu = document.getElementById(subMenuId);
        category.tools.forEach((tool, toolIndex) => {
            const toolId = `tool-${catIndex}-${toolIndex}`;
            const toolItem = document.createElement('li');
            let iconText = (tool.toolIcon && typeof tool.toolIcon === 'string' && !tool.toolIcon.includes('images/')) ? tool.toolIcon : '';
            toolItem.innerHTML = `<a href="${tool.link}" target="_blank">${iconText} ${tool.toolName}</a>`;
            subMenu.appendChild(toolItem);
        });
    });
}

function toggleSubMenu(catIndex) {
    const currentSubMenu = document.getElementById(`submenu-${catIndex}`);
    const wasOpen = currentSubMenu.classList.contains('open');

    document.querySelectorAll('.sub-menu').forEach(menu => {
        menu.classList.remove('open');
    });

    if (!wasOpen) {
        currentSubMenu.classList.add('open');
    }
}

function scrollToCategory(catIndex) {
    const targetEl = document.getElementById(`category-${catIndex}`);
    if (targetEl) {
        const headerHeight = document.querySelector('header').offsetHeight || 100;
        const offsetTop = targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
}

function scrollToTool(toolId) {
    const targetEl = document.getElementById(toolId);
    if (targetEl) {
        const headerHeight = document.querySelector('header').offsetHeight || 100;
        const offsetTop = targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
}

let allCardElements = [];

function renderToolList() {
    const toolList = document.getElementById('toolList');
    toolList.innerHTML = '';
    allCardElements = [];

    toolConfig.forEach((category, catIndex) => {
        const catWrap = document.createElement('div');
        catWrap.className = 'tool-category';
        catWrap.setAttribute('data-category-index', catIndex);
        catWrap.id = `category-${catIndex}`;
        catWrap.innerHTML = `
            <div class="category-title">
                <span class="category-icon">${category.categoryIcon}</span>
                <h3>${category.categoryName}</h3>
            </div>
            <div class="sub-tool-grid" id="grid-${catIndex}"></div>
        `;
        toolList.appendChild(catWrap);

        const grid = document.getElementById(`grid-${catIndex}`);
        category.tools.forEach((tool, toolIndex) => {
            const toolId = `tool-${catIndex}-${toolIndex}`;
            const card = document.createElement('a');
            card.className = 'sub-tool-card';
            card.id = toolId;
            card.href = tool.link;
            card.target = '_blank';
            card.title = `${tool.toolName}\n${tool.toolDesc}`;

            card.innerHTML = `
                <div class="card-info">
                    <h4>${tool.toolName}</h4>
                    <p>${tool.toolDesc}</p>
                </div>
            `;

            grid.appendChild(card);
            allCardElements.push({
                card: card,
                categoryWrap: catWrap,
                toolName: (tool.toolName || '').toLowerCase(),
                toolDesc: (tool.toolDesc || '').toLowerCase()
            });
        });
    });
}

function filterToolsByKeyword(keyword) {
    const kw = keyword.trim().toLowerCase();
    const categoryHasVisible = new Map();

    allCardElements.forEach(item => {
        const match = kw === '' || item.toolName.includes(kw) || item.toolDesc.includes(kw);
        if (match) {
            item.card.style.display = 'flex';
            categoryHasVisible.set(item.categoryWrap, true);
        } else {
            item.card.style.display = 'none';
        }
    });

    const allCategories = document.querySelectorAll('.tool-category');
    allCategories.forEach(cat => {
        if (categoryHasVisible.get(cat)) {
            cat.style.display = 'block';
        } else {
            cat.style.display = 'none';
        }
    });
}

function initLanguageSwitch() {
    const btn = document.getElementById('langSwitchBtn');
    if (!btn) return;

    const isChinese = window.location.pathname.includes('index-ch.html');

    if (isChinese) {
        btn.textContent = '🌐 English';
        btn.onclick = () => location.href = 'index.html';
    } else {
        btn.textContent = '🌐 中文';
        btn.onclick = () => location.href = 'index-ch.html';
    }
}

window.addEventListener('DOMContentLoaded', function () {
    renderSideNav();
    renderToolList();

    const searchInput = document.getElementById('toolSearchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            filterToolsByKeyword(e.target.value);
        });
        const initialQuery = new URLSearchParams(window.location.search).get('q') || '';
        if (initialQuery) {
            searchInput.value = initialQuery;
            filterToolsByKeyword(initialQuery);
        }
    }

    initLanguageSwitch();

    (function() {
        const sideNav = document.getElementById('sideNav');
        const footer = document.querySelector('footer');

        function updateNavPosition() {
            if (!sideNav || !footer) return;

            const footerRect = footer.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            let bottomOffset = 20;

            if (footerRect.top < windowHeight) {
                if (footerRect.bottom <= windowHeight) {
                    bottomOffset = windowHeight - footerRect.top + 20;
                } else {
                    bottomOffset = windowHeight - footerRect.top + 20;
                }
            }

            const maxBottom = windowHeight - 150;
            bottomOffset = Math.min(bottomOffset, maxBottom);
            bottomOffset = Math.max(bottomOffset, 20);

            sideNav.style.bottom = bottomOffset + 'px';
        }

        window.addEventListener('scroll', updateNavPosition);
        window.addEventListener('resize', updateNavPosition);
        setTimeout(updateNavPosition, 200);
    })();
});