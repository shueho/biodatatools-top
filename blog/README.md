# blog — 地上飞猪的博客

配色和页眉页脚都跟 BioDataTools 主站、BioStatPlot 走一套：深蓝 `#1f4068`、浅灰底 `#f0f4f8`、白色圆角卡片。页脚没有另写，直接注入 `../COMMON/footer.js`（英文界面用 `footer-en.js`）。

## 目录里有什么

```text
blog/
├── home.html               中文首页：精选 + 文章列表 + 右边栏
├── home-en.html            英文首页，和上面同一套版式
├── post.html               文章页（中英共用）：?p=路径 就能渲染，左边目录右边正文
├── post-en.html            老链接入口，转到 post.html 并带上 lang=en
├── css/
│   ├── blog.css            页眉页脚、首页、通用组件
│   └── article.css         文章页布局和 Markdown 排版
├── js/
│   ├── markdown.js         Markdown 引擎，零依赖
│   ├── i18n.js             中英文案、日期格式
│   ├── blog.js             首页逻辑
│   └── post.js             文章页逻辑（目录、高亮、复制、灯箱、上下篇）
├── posts/
│   ├── posts.js            文章清单：要加什么，改这一个文件
│   ├── content.js          md 正文的本地副本，跑 tools/build-content.js 生成
│   └── *.md                文章
├── tools/
│   └── build-content.js    把 md 读进 posts/content.js
├── images/                 封面和配图
├── document/               以前手写的 HTML 页面，留着不动
└── notice.txt              首页公告（英文 notice-en.txt）
```

首页中英各一页（`home.html` / `home-en.html`），`home.html` 这个名字不能动，主站导航和 sitemap 都指着它。

文章只有一份。`post.html` 一个页面服务中英文，正文就是 `posts/` 里那个 md，两边读到的是同一篇。右上角 🌐 切语言，换的只是页眉页脚、目录标题、上一篇下一篇这些界面文字，文章本身不动。

## 加一篇新文章

1. 在 `posts/` 下新建 `你的文件名.md`，开头写一段 front matter：

   ```markdown
   ---
   title: 文章标题
   date: 2026-12-03
   category: 图文教程
   tags: 生信, 可视化
   cover: images/cover-default.svg
   summary: 首页列表里的一句话。
   ---
   ```

2. 打开 `posts/posts.js`，在 `posts` 数组里加一行路径：

   ```js
   posts: [
       'posts/你的文件名.md'
   ]
   ```

3. 打开 `post.html?p=posts/你的文件名.md` 看看效果。

想让本地双击也能看到这篇，跑一下：

```bash
node tools/build-content.js
```

它会把这批 md 抄进 `posts/content.js`。挂在线上不跑也行，页面读不到副本会自己去 fetch。

正文里写 `##`、`###`、`####`，左边的目录自己就长出来了，不用手动维护。

> 为什么不用 txt：`fetch` 读 txt 在 `file://` 下会被浏览器拦，本地直接双击打不开；换成 js 文件用 `<script>` 引进来，本地和线上都能读。

## front matter 字段

| 字段 | 必填 | 说明 |
| :--- | :---: | :--- |
| `title` | 是 | 标题，浏览器标签和首页都用它 |
| `date` | 建议 | `YYYY-MM-DD`，列表按它倒序 |
| `category` | 建议 | 分类名，右边栏的分类从这里统计 |
| `tags` | 否 | 逗号分隔，显示在标题下面 |
| `cover` | 否 | 相对 `blog/` 的路径或完整网址，列表缩略图和文章页都用它 |
| `coverWide` | 否 | 首页「最新发布」那张大图，比例约 2.6:1，不写就用 `cover` |
| `summary` | 建议 | 列表里的摘要 |
| `updated` | 否 | 更新日期，显示在文章信息那一行 |

`lang`、`translation` 不用写了。正文用什么语言写随你，中英文站读到的是同一篇。

## 正文里的图片

按 md 所在目录算。文章在 `posts/`，写 `../images/test.png` 指的就是 `blog/images/test.png`，写完整网址也行。

## 知乎这类外部文章

成稿在别的平台上的，不用改成 Markdown，加进 `posts/posts.js` 的 `links` 就行：

```js
links: [
    {
        category: '图文教程',
        title: '文章标题',
        url: 'https://zhuanlan.zhihu.com/p/xxxx',
        cover: 'https://...jpg',
        summary: '知乎文章'
    }
]
```

`url` 是 http 开头就按外链处理，首页带 ↗，点了新窗口打开；填相对文件名则当 `document/` 下的页面。中英文首页都会列出来。

## 文章页参数

| 参数 | 说明 |
| :--- | :--- |
| `p`（也认 `post` / `md` / `file`） | Markdown 路径，站内相对路径或完整 URL |
| `lang` | 界面语言，`zh` / `en`，不写就沿用上次的选择 |

```text
post.html?p=posts/hello-blog.md
post.html?p=posts/hello-blog.md&lang=en
post.html?p=https://raw.githubusercontent.com/user/repo/main/posts/demo.md
```

## 本地预览

Markdown 正文还是要 `fetch` 才能读，所以起个静态服务器最稳：

```bash
cd E:/github/biodatatools-top
python -m http.server 8000
# http://localhost:8000/blog/home.html
```

## 目前的一些取舍

- 首页要读每篇 md 的 front matter，文章多了会慢，到时候再改成预生成一份 JSON。
- Markdown 引擎只做了常用语法，数学公式和脚注还没有。
- 没做深色模式，跟主站保持一致。
