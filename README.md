# teoxinen-ctrl.github.io

Personal blog and articles site built with zero-dependency static HTML, CSS, and vanilla JavaScript for GitHub Pages.

## Structure

- `index.html` — Articles feed with live search (`/`) and tag filtering
- `article.html` — Markdown article reader with reading progress bar, sticky table of contents, code copy buttons, and prev/next navigation
- `about.html` — About page and contact links
- `assets/css/styles.css` — Minimalist responsive styles with light/dark mode variables
- `assets/js/posts.js` — Site configuration (`BLOG_CONFIG`) and article entries (`BLOG_POSTS`)
- `assets/js/markdown.js` — Built-in Markdown-to-HTML renderer
- `assets/js/theme.js` — Light/dark theme toggle with `localStorage` persistence
- `.nojekyll` — Disables Jekyll processing for instant static GitHub Pages deployments

## Adding a New Article

Open `assets/js/posts.js` and add a new object to `window.BLOG_POSTS`:

```js
{
  slug: "my-post-slug",
  title: "Post Title",
  date: "2026-12-01",
  tags: ["notes", "web"],
  excerpt: "Short summary shown on the homepage.",
  content: `
## Section Heading

Write your article in Markdown here.
`
}
```
