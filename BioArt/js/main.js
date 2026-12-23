const BioArtState = {
    isChinese: window.location.pathname.includes('home-ch.html') || window.location.pathname.includes('/ch/'),
    query: ''
};

function getText(zh, en) {
    return BioArtState.isChinese ? zh : en;
}

function renderBioArtNav() {
    const navList = document.getElementById('navList');
    if (!navList) return;
    const zh = BioArtState.isChinese;

    const moduleLinks = [
        {
            href: zh ? '../index-ch.html' : '../index.html',
            label: 'BioDataTools'
        },
        {
            href: zh ? '../BioStatPlot/home-ch.html' : '../BioStatPlot/home.html',
            label: 'BioStatPlot'
        }
    ];

    navList.innerHTML = '';
    moduleLinks.forEach(item => {
        const li = document.createElement('li');
        li.innerHTML = `<a href="${item.href}" target="_blank" class="parent-item module-item"><span>${item.label}</span></a>`;
        navList.appendChild(li);
    });

    toolCategories.forEach(category => {
        category.tools.forEach(tool => {
            const li = document.createElement('li');
            li.innerHTML = `<a href="${BioArtState.isChinese ? 'ch' : 'en'}/${tool.id}.html" target="_blank" class="tool-link">${getText(tool.zh, tool.en)}</a>`;
            navList.appendChild(li);
        });
    });
}

function toggleBioArtSubMenu(catIndex) {
    const current = document.getElementById(`submenu-${catIndex}`);
    if (!current) return;
    const wasOpen = current.classList.contains('open');
    document.querySelectorAll('.sub-menu').forEach(menu => menu.classList.remove('open'));
    if (!wasOpen) current.classList.add('open');
}

function renderBioArtTools() {
    const container = document.getElementById('toolList');
    if (!container) return;
    const q = BioArtState.query.trim().toLowerCase();
    container.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'tool-category';
    const grid = document.createElement('div');
    grid.className = 'sub-tool-grid';
    let visible = 0;

    toolCategories.forEach(category => {
        category.tools.forEach(tool => {
            const title = getText(tool.zh, tool.en);
            const desc = getText(tool.descZh, tool.descEn);
            const tags = getText(tool.tagsZh, tool.tagsEn) || [];
            const hay = `${title} ${desc} ${tags.join(' ')} ${tool.id}`.toLowerCase();
            if (q && !hay.includes(q)) return;
            visible += 1;
            const card = document.createElement('a');
            card.className = 'sub-tool-card';
            card.href = `${BioArtState.isChinese ? 'ch' : 'en'}/${tool.id}.html`;
            card.target = '_blank';
            card.title = `${title}\n${desc}`;
            card.innerHTML = `
                <div class="card-info">
                    <h4>${title}</h4>
                    <p>${desc}</p>
                </div>`;
            grid.appendChild(card);
        });
    });

    if (visible) {
        wrap.appendChild(grid);
        container.appendChild(wrap);
    }

    const empty = document.getElementById('toolEmpty');
    if (empty) empty.hidden = visible > 0;
}

function setupBioArtSidebar() {
    const btn = document.getElementById('toggleSideBtn');
    const nav = document.getElementById('sideNav');
    const main = document.querySelector('.main');
    if (!btn || !nav || !main) return;
    btn.addEventListener('click', () => {
        nav.classList.toggle('hidden');
        main.classList.toggle('full-width');
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderBioArtNav();
    renderBioArtTools();
    setupBioArtSidebar();
    const input = document.getElementById('toolSearchInput');
    if (input) {
        input.placeholder = getText('🔍 输入工具名称或功能描述中的关键词...', '🔍 Search tools or descriptions...');
        input.addEventListener('input', () => {
            BioArtState.query = input.value;
            renderBioArtTools();
        });
    }
});