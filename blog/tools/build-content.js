








const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');

function loadList() {
    const file = path.join(ROOT, 'posts', 'posts.js');
    const sandbox = { window: {} };
    vm.runInNewContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file });
    return (sandbox.window.BLOG_DATA && sandbox.window.BLOG_DATA.posts) || [];
}

function main() {
    const posts = loadList();
    const out = {};

    posts.forEach((p) => {
        const abs = path.join(ROOT, p);
        if (!fs.existsSync(abs)) {
            console.warn('跳过（文件不存在）', p);
            return;
        }
        out[p] = fs.readFileSync(abs, 'utf8').replace(/\r\n/g, '\n');
    });

    const body = '/* 由 tools/build-content.js 生成，改完 md 记得重新跑一次 */\n' +
        'window.BLOG_CONTENT = ' + JSON.stringify(out, null, 2) + ';\n';

    fs.writeFileSync(path.join(ROOT, 'posts', 'content.js'), body, 'utf8');
    console.log('已写入 posts/content.js，共 ' + Object.keys(out).length + ' 篇');
}

main();
