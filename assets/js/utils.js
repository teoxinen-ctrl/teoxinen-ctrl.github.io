window.BlogUtils = (() => {
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(isoDate) {
    const parsed = new Date(`${isoDate}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) {
      return isoDate;
    }
    return parsed.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }

  function estimateReadTime(markdown) {
    const words = String(markdown || "")
      .replace(/```[\s\S]*?```/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return `${minutes} min read`;
  }

  function getSortedPosts() {
    const posts = Array.isArray(window.BLOG_POSTS) ? [...window.BLOG_POSTS] : [];
    return posts.sort((a, b) => new Date(b.date) - new Date(a.date));
  }

  function hydrateChrome() {
    const config = window.BLOG_CONFIG || {};
    document.querySelectorAll("[data-site-title]").forEach((el) => {
      el.textContent = config.title || "Notes & Articles";
    });
    document.querySelectorAll("[data-site-author]").forEach((el) => {
      el.textContent = config.author || "Author";
    });
    document.querySelectorAll("[data-current-year]").forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
    document.querySelectorAll("[data-github-link]").forEach((el) => {
      if (config.githubUrl) el.setAttribute("href", config.githubUrl);
    });
    document.querySelectorAll("[data-email-link]").forEach((el) => {
      if (config.email) el.setAttribute("href", `mailto:${config.email}`);
    });
  }

  return {
    escapeHtml,
    formatDate,
    estimateReadTime,
    getSortedPosts,
    hydrateChrome,
  };
})();
