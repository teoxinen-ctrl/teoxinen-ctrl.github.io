window.BLOG_CONFIG = {
  title: "TXE Notes",
  author: "TXE-1212",
  tagline:
    "Writing about software, thoughtful interfaces, and ideas worth keeping. Built as a fast, minimalist static blog on GitHub Pages.",
  githubUrl: "https://github.com/teoxinen-ctrl",
  email: "teoxinen@1utar.my",
};

/**
 * Add new articles by appending an object to BLOG_POSTS below.
 * Posts are automatically sorted newest-first by `date` (YYYY-MM-DD).
 */
window.BLOG_POSTS = [
  {
    slug: "welcome-to-my-blog",
    title: "Welcome to My Blog & Writing Space",
    date: "2026-11-28",
    featured: true,
    tags: ["meta", "writing", "github-pages"],
    excerpt:
      "A quick tour of this minimalist publishing setup, how articles are structured, and how to publish your next post in minutes.",
    content: `
This site is a clean, distraction-free home for essays, technical notes, and project write-ups hosted on GitHub Pages.

## Why Keep It Simple?

Most personal blogs lose momentum when publishing feels like maintaining a software framework. Here, everything runs as pure static HTML, CSS, and vanilla JavaScript with zero build steps or external dependencies.

> Good writing tools get out of your way so you can focus on clarity and ideas.

## How to Publish a New Article

Adding a new post takes less than a minute:

1. Open \`assets/js/posts.js\` in your editor.
2. Add a new entry to the \`BLOG_POSTS\` array with a unique \`slug\`, \`title\`, \`date\`, \`tags\`, and Markdown \`content\`.
3. Commit and push to \`main\` — GitHub Pages updates automatically.

\`\`\`js
{
  slug: "my-new-article",
  title: "My New Article Title",
  date: "2026-12-01",
  tags: ["notes", "engineering"],
  excerpt: "A short summary shown on the home page.",
  content: "## Heading\\n\\nWrite your Markdown here..."
}
\`\`\`

## Supported Formatting

The built-in Markdown renderer supports headings (which automatically populate the table of contents), fenced code blocks with one-click copy, blockquotes, lists, links, and tables:

| Feature | Syntax | Notes |
| --- | --- | --- |
| Headings | \`## Section\` | Auto-generates Table of Contents |
| Emphasis | \`**bold**\` / \`*italic*\` | Inline styling |
| Code | \`inline\` or fenced \`\`\` | Includes copy button |
| Quotes | \`> quote\` | Left-accented callout style |

Feel free to edit or replace these starter posts whenever you are ready to publish your own writing.
`,
  },
  {
    slug: "designing-minimalist-reading-experiences",
    title: "Designing Minimalist Reading Experiences for the Web",
    date: "2026-11-24",
    featured: false,
    tags: ["design", "typography", "ux"],
    excerpt:
      "Small details in line length, contrast, and spacing make long-form articles dramatically more comfortable to read.",
    content: `
A great reading interface is invisible. Readers should notice the ideas on the page, not the layout fighting for their attention.

## Respect the Measure

Typographers have long observed that comfortable reading sits between **55 and 75 characters per line**. Lines that stretch across an ultrawide monitor force the eye to travel too far when returning to the next line.

By constraining prose containers to a focused column width, every paragraph feels calm and scannable across laptops, tablets, and phones.

## Light and Dark Mode Without Glare

Pure black backgrounds with pure white text often create harsh halation on OLED and high-DPI displays. Using soft charcoal surfaces paired with slightly muted off-white ink keeps contrast high without fatiguing the eyes.

- **Light mode** favors warm paper tones over sterile stark white.
- **Dark mode** uses deep neutral grays instead of pure \`#000000\`.
- **Preferences persist** automatically via \`localStorage\` and respect your OS theme by default.

## Quiet Navigation

Keep navigation to what actually serves the reader: a clear link back to the archive, a theme switch, and a sticky table of contents on longer pieces so readers can orient themselves at a glance.
`,
  },
  {
    slug: "zero-dependency-static-sites",
    title: "Why Zero-Dependency Static Sites Still Shine",
    date: "2026-11-18",
    featured: false,
    tags: ["web", "architecture", "github-pages"],
    excerpt:
      "Why plain HTML, modern CSS, and lightweight JavaScript remain one of the most resilient ways to publish on the web.",
    content: `
Modern web tooling is extraordinary for interactive applications, yet personal blogs and documentation often thrive when stripped back to fundamentals.

## Instant Deploys, Zero Bit-Rot

When a repository has no \`node_modules\`, bundler config, or fragile plugin versions, it still works years later without maintenance. Pushing a typo fix from any computer—or directly from the GitHub web interface—takes seconds.

\`\`\`bash
git add .
git commit -m "Publish new note"
git push origin main
\`\`\`

## Modern Browser Capabilities

Today's browsers natively give us features that once required heavy libraries:

- **CSS Custom Properties** for instant light/dark theming.
- **CSS Grid & Flexbox** for responsive article and TOC layouts.
- **IntersectionObserver** for active section highlighting while scrolling.
- **Clipboard API** for one-click code copying.

Keeping the stack lean means pages load near-instantaneously on any connection and remain easy to customize anytime.
`,
  },
];
