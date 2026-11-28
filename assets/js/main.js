(() => {
  const { escapeHtml, formatDate, estimateReadTime, getSortedPosts, hydrateChrome } =
    window.BlogUtils;

  document.addEventListener("DOMContentLoaded", () => {
    hydrateChrome();

    const listEl = document.getElementById("post-list");
    if (!listEl) return;

    const searchInput = document.getElementById("search-input");
    const tagBar = document.getElementById("tag-bar");
    const countEl = document.getElementById("results-count");
    const heroSubtitle = document.getElementById("hero-subtitle");

    if (heroSubtitle && window.BLOG_CONFIG?.tagline) {
      heroSubtitle.textContent = window.BLOG_CONFIG.tagline;
    }

    const posts = getSortedPosts();
    let activeTag = "all";
    let query = "";

    // Support deep link filtering via ?tag=...
    const params = new URLSearchParams(window.location.search);
    const initialTag = params.get("tag");
    if (initialTag) {
      activeTag = initialTag;
    }

    function getTagCounts() {
      const counts = new Map();
      posts.forEach((post) => {
        (post.tags || []).forEach((tag) => {
          counts.set(tag, (counts.get(tag) || 0) + 1);
        });
      });
      return counts;
    }

    function renderTagBar() {
      if (!tagBar) return;
      const counts = getTagCounts();
      const sortedTags = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

      const pills = [
        `<button type="button" class="tag-pill ${activeTag === "all" ? "is-active" : ""}" data-tag="all">All <span class="tag-pill__count">${posts.length}</span></button>`,
        ...sortedTags.map(
          ([tag, count]) =>
            `<button type="button" class="tag-pill ${activeTag === tag ? "is-active" : ""}" data-tag="${escapeHtml(tag)}">#${escapeHtml(tag)} <span class="tag-pill__count">${count}</span></button>`
        ),
      ];

      tagBar.innerHTML = pills.join("");
    }

    function renderPosts() {
      const normalized = query.trim().toLowerCase();
      const filtered = posts.filter((post) => {
        const matchesTag = activeTag === "all" || (post.tags || []).includes(activeTag);
        if (!matchesTag) return false;
        if (!normalized) return true;

        const haystack = [
          post.title,
          post.excerpt,
          ...(post.tags || []),
          post.content,
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(normalized);
      });

      if (countEl) {
        countEl.textContent =
          filtered.length === 1 ? "1 article" : `${filtered.length} articles`;
      }

      if (filtered.length === 0) {
        listEl.innerHTML = `
          <div class="empty-state">
            <p>No articles match your current filter.</p>
            <button type="button" class="empty-state__btn" id="reset-filters">Reset filters</button>
          </div>
        `;
        const resetBtn = document.getElementById("reset-filters");
        if (resetBtn) {
          resetBtn.addEventListener("click", () => {
            activeTag = "all";
            query = "";
            if (searchInput) searchInput.value = "";
            renderTagBar();
            renderPosts();
          });
        }
        return;
      }

      listEl.innerHTML = filtered
        .map((post) => {
          const readTime = post.readTime || estimateReadTime(post.content);
          const tagsHtml = (post.tags || [])
            .map((t) => `<span class="post-tag">#${escapeHtml(t)}</span>`)
            .join("");

          return `
            <a class="post-card" href="article.html?slug=${encodeURIComponent(post.slug)}">
              <div class="post-card__meta">
                <time datetime="${escapeHtml(post.date)}">${escapeHtml(formatDate(post.date))}</time>
                <span>&middot;</span>
                <span>${escapeHtml(readTime)}</span>
                ${post.featured ? '<span class="post-card__badge">Featured</span>' : ""}
              </div>
              <h2 class="post-card__title">${escapeHtml(post.title)}</h2>
              <p class="post-card__excerpt">${escapeHtml(post.excerpt)}</p>
              <div class="post-card__tags">${tagsHtml}</div>
            </a>
          `;
        })
        .join("");
    }

    if (tagBar) {
      tagBar.addEventListener("click", (event) => {
        const btn = event.target.closest("[data-tag]");
        if (!btn) return;
        activeTag = btn.getAttribute("data-tag") || "all";
        renderTagBar();
        renderPosts();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", (event) => {
        query = event.target.value;
        renderPosts();
      });

      document.addEventListener("keydown", (event) => {
        if (
          event.key === "/" &&
          document.activeElement !== searchInput &&
          !/INPUT|TEXTAREA/.test(document.activeElement?.tagName || "")
        ) {
          event.preventDefault();
          searchInput.focus();
        }
      });
    }

    renderTagBar();
    renderPosts();
  });
})();
