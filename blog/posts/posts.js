/*!
 * posts/posts.js — 博客的唯一索引（中英文页面共用这一份）
 *
 * 加一篇新文章：
 *   1. 把 md 放进 posts/
 *   2. 在下面 posts 数组里加一行路径
 *
 * 文章只有一份。中文页和英文页读的是同一个 md，
 * 切换语言只换页眉页脚、目录标题这些界面文字，正文不动。
 *
 * 首页顺序按 front matter 里的 date 排，跟这里的先后无关。
 * 写在知乎、公众号的成稿放 links 里，首页照样列出来。
 *
 * 字段（links）：
 *   category 分类名     title 标题     url 链接
 *   cover    封面图     summary 一句话
 */
window.BLOG_DATA = {
    posts: [
        'posts/00001.md',
        'posts/hello-blog.md',
        'posts/style-demo.md'
    ],

    links: [
        {
            category: '图文教程',
            title: '快速批量计算蛋白质理化性质的网页（与 ExPasy-ProtParam 结果相同）',
            url: 'https://zhuanlan.zhihu.com/p/2048862223758628857',
            cover: 'https://picx.zhimg.com/70/v2-5a5ebb987f30840b9bbd7a9249fd2117_1440w.avis?source=172ae18b&biz_tag=Post',
            summary: '知乎文章'
        },
        {
            category: '图文教程',
            title: 'tRNA 二级结构美化与组图网页（MITOS 与 RNAplot 绘图适用）',
            url: 'https://zhuanlan.zhihu.com/p/2047711556511782518',
            cover: 'https://pic1.zhimg.com/70/v2-56a0c54deca247171b257d1e33a5b249_1440w.avis?source=172ae18b&biz_tag=Post',
            summary: '知乎文章'
        }
    ]
};
