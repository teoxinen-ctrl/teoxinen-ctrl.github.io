(() => {
  const { escapeHtml, formatDate, estimateReadTime, getSortedPosts, hydrateChrome } =
    window.BlogUtils;

  function setupProgressBar() {
    const bar = document.getElementById("reading-progress");
    if (!bar) return;

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      bar.style.width = `${progress}%`;
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function setupCopyButtons(container) {
    container.querySelectorAll(".code-block__copy").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const code = btn.closest(".code-block")?.querySelector("pre code")?.textContent || "";
        try {
          await navigator.clipboard.writeText(code);
          btn.textContent = "Copied";
          setTimeout(() => {
            btn.textContent = "Copy";
          }, 1600);
        } catch {
          btn.textContent = "Failed";
        }
      });
    });
  }

  function setupTocTracking(tocContainer) {
    const links = [...tocContainer.querySelectorAll(".toc__link")];
    if (!links.length || !("IntersectionObserver" in window)) return;

    const targets = links
      .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((l) => l.classList.remove("is-active"));
            const active = tocContainer.querySelector(`a[href="#${CSS.escape(entry.target.id)}"]`);
            if (active) active.classList.add("is-active");
          }
        });
      },
      { rootMargin: "-80px 0px -70% 0px", threshold: 0 }
    );

    targets.forEach((target) => observer.observe(target));
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateChrome();
    setupProgressBar();

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const posts = getSortedPosts();
    const index = slug ? posts.findIndex((p) => p.slug === slug) : 0;
    const post = index >= 0 ? posts[index] : null;

    const headerEl = document.getElementById("article-header");
    const bodyEl = document.getElementById("article-body");
    const tocEl = document.getElementById("article-toc");
    const layoutEl = document.getElementById("article-layout");
    const navEl = document.getElementById("post-nav");

    if (!post) {
      document.title = "Article Not Found";
      if (headerEl) {
        headerEl.innerHTML = `<h1 class="article-header__title">Article not found</h1>`;
      }
      if (bodyEl) {
        bodyEl.innerHTML = `<p>The requested article does not exist. <a href="index.html">Return to all articles</a>.</p>`;
      }
      return;
    }

    const siteTitle = window.BLOG_CONFIG?.title || "TXE Notes";
    document.title = `${post.title} — ${siteTitle}`;

    const readTime = post.readTime || estimateReadTime(post.content);
    const tagsHtml = (post.tags || [])
      .map(
        (tag) =>
          `<a class="post-tag" href="index.html?tag=${encodeURIComponent(tag)}">#${escapeHtml(tag)}</a>`
      )
      .join("");

    if (headerEl) {
      headerEl.innerHTML = `
        <div class="article-header__meta">
          <time datetime="${escapeHtml(post.date)}">${escapeHtml(formatDate(post.date))}</time>
          <span>&middot;</span>
          <span>${escapeHtml(readTime)}</span>
        </div>
        <h1 class="article-header__title">${escapeHtml(post.title)}</h1>
        <p class="article-header__excerpt">${escapeHtml(post.excerpt)}</p>
        <div class="post-card__tags">${tagsHtml}</div>
      `;
    }

    const rendered = window.MarkdownRenderer.render(post.content);
    if (bodyEl) {
      bodyEl.innerHTML = rendered.html;
      setupCopyButtons(bodyEl);
    }

    if (tocEl && rendered.headings.length > 0) {
      layoutEl?.classList.add("article-layout--with-toc");
      tocEl.innerHTML = `
        <p class="toc__title">On this page</p>
        <ul class="toc__list">
          ${rendered.headings
            .map(
              (h) => `
              <li>
                <a class="toc__link ${h.level === 3 ? "toc__link--sub" : ""}" href="#${escapeHtml(h.id)}">
                  ${escapeHtml(h.text)}
                </a>
              </li>`
            )
            .join("")}
        </ul>
      `;
      setupTocTracking(tocEl);
    } else if (tocEl) {
      tocEl.remove();
    }

    if (navEl) {
      const newerPost = index > 0 ? posts[index - 1] : null;
      const olderPost = index < posts.length - 1 ? posts[index + 1] : null;
      const cards = [];

      if (newerPost) {
        cards.push(`
          <a class="post-nav__card" href="article.html?slug=${encodeURIComponent(newerPost.slug)}">
            <span class="post-nav__label">&larr; Newer</span>
            <span class="post-nav__title">${escapeHtml(newerPost.title)}</span>
          </a>
        `);
      }
      if (olderPost) {
        cards.push(`
          <a class="post-nav__card" href="article.html?slug=${encodeURIComponent(olderPost.slug)}">
            <span class="post-nav__label">Older &rarr;</span>
            <span class="post-nav__title">${escapeHtml(olderPost.title)}</span>
          </a>
        `);
      }
      navEl.innerHTML = cards.join("");
    }
  });
})();
