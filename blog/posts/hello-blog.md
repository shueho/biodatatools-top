---
title: Rebuilding the Blog Around Markdown
date: 2026-12-03
category: Blog Notes
tags: blog, markdown, guide
cover: images/cover-blog.svg
coverWide: images/cover-blog-wide.svg
summary: The home page and article page were rebuilt to match the main site. Posts are now written in Markdown — write a file, add one line, publish.
---

The home page and the article page have been rebuilt over the past two days. The reason was simple: every new post used to mean copying another HTML file and then editing the navigation, the footer and the styles, only to go back and check whether anything had been missed. After a dozen posts, you stop feeling like writing.

Now there is only Markdown.

## What changed

- The home page now follows BioDataTools and BioStatPlot: the same navy header, white cards, buttons and footer. The old left-hand navigation is gone, and categories moved to the right column.
- Articles are laid out with a table of contents on the left and the text on the right. The outline highlights as you scroll, so you always know which section you are in.
- The Markdown engine is hand-written. No third-party library, one file.
- Each post exists once. The Chinese and English pages read the same `.md`; switching language only swaps the header, footer and interface labels.

::: tip In one line
To add a post, write a `.md` file and add one line to `posts/posts.js`. No HTML required.
:::

## The smallest possible post

Every file opens with a block of front matter between `---` markers:

```markdown
---
title: Post title
date: 2026-12-03
category: Tutorials
tags: bioinformatics, visualization
cover: images/cover-default.svg
summary: One sentence, shown in the list on the home page.
---

The body starts here. Use ## for sections.
```

What the fields mean:

| Field | Required | Notes |
| :--- | :---: | :--- |
| `title` | yes | Used in the browser tab and on the home page |
| `date` | recommended | `YYYY-MM-DD`; the home page sorts by it, newest first |
| `category` | recommended | Drives the category list in the right column |
| `tags` | optional | Comma-separated, shown under the title |
| `cover` | optional | Relative to `blog/`, or a full URL |
| `summary` | recommended | The excerpt in the list; omit it and only the title shows |

## Publishing takes three steps

1. Put the `.md` in `posts/` and any images in `blog/images/`.
2. Add the path to the `posts` array in `posts/posts.js`.
3. Open `post.html?p=posts/your-file.md` and refresh.

::: note Image paths
Images resolve relative to the Markdown file. Since posts live in `posts/`, `../images/test.png` points to `blog/images/test.png`. A full URL works as well.
:::

## A link is enough to render a post

The article page accepts a single parameter, `p`, and it can be either a site-relative path or an absolute URL:

- `post.html?p=posts/hello-blog.md`
- `post.html?p=https://raw.githubusercontent.com/user/repo/main/posts/demo.md`

So a draft can live anywhere while you show it to someone — no need to move it into the repository first. Remote sources must allow cross-origin requests; GitHub Raw and Gist both do.

Posts written on other platforms, Zhihu for instance, do not go through this route. Register them in the `links` array of `posts/posts.js` and they still appear on the home page, marked with a ↗ that opens the original.

## The outline, and a few details

The table of contents is generated from `##`, `###` and `####` headings, and follows your scroll position. A few small things came along with it:

- Code blocks carry a language label and a one-click copy button
- Images open in a lightbox; `Esc` closes it
- A reading-progress bar sits at the top
- Previous and next posts are linked automatically, ordered by date

Hovering a heading reveals a `#` anchor. Copy it when you want to send someone a single section.

## Where Chinese and English live

There is one copy of each post:

```text
posts/
├── posts.js
├── hello-blog.md
└── style-demo.md
```

`home.html` and `home-en.html` are two home pages, while there is only one article page, `post.html`. The language switch in the top-right corner changes the header, footer, outline labels and previous/next links — the Markdown itself stays as it is.

Write the content in whichever language you prefer: both sites read the same file.

- [x] Home page aligned with the main site
- [x] Markdown engine and article page
- [x] Chinese/English switch (interface only, shared body)
- [ ] Migrate the old posts (`document/` stays for now)

## What comes next

A few hand-written HTML articles are still sitting in `document/`. They will be converted to Markdown one at a time, and once the styling is consistent they can be removed from `posts/posts.js`.
