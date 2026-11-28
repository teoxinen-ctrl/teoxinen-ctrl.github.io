(() => {
  const STORAGE_KEY = "site-theme";
  const root = document.documentElement;

  function getPreferredTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      const nextTheme = theme === "dark" ? "light" : "dark";
      btn.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
      btn.setAttribute("title", `Switch to ${nextTheme} mode`);
      btn.setAttribute("aria-pressed", String(theme === "dark"));
    }
  }

  // Apply immediately before first paint to prevent theme flash
  applyTheme(getPreferredTheme());

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(getPreferredTheme());

    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
        const next = current === "dark" ? "light" : "dark";
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch {
          // Ignore storage access errors
        }
        applyTheme(next);
      });
    }
  });
})();
