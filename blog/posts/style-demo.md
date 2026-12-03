---
title: 样式示例
date: 2026-12-03
category: 博客说明
tags: 示例, 排版
cover: images/cover-markdown.svg
summary: 各种标题、正文、图片、表格、代码长什么样，写新文章时照着抄。
---

这页拿来对照样式。左边目录就是下面这些标题生成的。

## 二级标题长这样

正文用普通段落，行距松一点，长句子读起来不至于挤成一团。段落之间空一行，Markdown 里就是空一行。

这一段故意写长一点，看看换行的效果。中文没有词间空格，浏览器断行还算自然，但太长的段落还是拆开好读。

### 三级标题

三级标题会缩进一级，用在二级下面分小点。

#### 四级标题

四级再缩进一级。再往下就不进目录了。

## 图片

png：

![博主头像](../images/avatar.png "png 带图注的写法")

jpg：

![微信二维码](../../images/weixin.jpg)

svg：

![博客封面](../images/cover-blog.svg)

远程地址也能直接用：

![远程图片](https://www.biodatatools.top/images/logo.png)

## 列表和表格

- 无序列表第一项
- 第二项
  - 缩进两格的子项
- 第三项

1. 有序列表
2. 第二步

| 参数 | 默认值 | 说明 |
| :--- | :---: | ---: |
| threads | 4 | 线程数 |
| format | tsv | 输出格式 |

## 代码

行内代码 `pandas.read_csv()`，块级带语言标签和复制按钮：

```python
import pandas as pd

df = pd.read_csv("data.tsv", sep="\t")
print(df.shape)
```

## 引用和提示

> 引用一段别人的话，左边会有竖线。

::: tip 提示
提示框里的文字也能写 **Markdown**。
:::

::: warn 注意
这几种框只是颜色不同。
:::

## 分隔线

---

上面那条线就是三个短横线。
