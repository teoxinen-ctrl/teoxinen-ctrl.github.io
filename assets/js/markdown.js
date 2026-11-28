window.MarkdownRenderer = (() => {
  const { escapeHtml } = window.BlogUtils;

  function slugify(text) {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
  }

  function sanitizeUrl(url) {
    const trimmed = url.trim();
    if (/^(https?:|mailto:|\/|#|\.)/i.test(trimmed)) {
      return trimmed;
    }
    return "#";
  }

  function parseInline(raw) {
    const codeTokens = [];
    let text = raw.replace(/`([^`]+)`/g, (_, code) => {
      const idx = codeTokens.length;
      codeTokens.push(`<code>${escapeHtml(code)}</code>`);
      return `\u0000CODE${idx}\u0000`;
    });

    text = escapeHtml(text);

    text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
      const safe = escapeHtml(sanitizeUrl(url));
      const isExternal = /^https?:/i.test(safe);
      const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
      return `<a href="${safe}"${attrs}>${label}</a>`;
    });

    text = text
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/~~([^~]+)~~/g, "<del>$1</del>")
      .replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, "$1<em>$2</em>");

    return text.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codeTokens[Number(idx)]);
  }

  function renderTable(lines) {
    const splitRow = (line) =>
      line
        .trim()
        .replace(/^\|/, "")
        .replace(/\|$/, "")
        .split("|")
        .map((cell) => cell.trim());

    const headers = splitRow(lines[0]);
    const bodyRows = lines.slice(2).map(splitRow);

    const thead = `<thead><tr>${headers.map((h) => `<th>${parseInline(h)}</th>`).join("")}</tr></thead>`;
    const tbody = `<tbody>${bodyRows
      .map((row) => `<tr>${row.map((cell) => `<td>${parseInline(cell)}</td>`).join("")}</tr>`)
      .join("")}</tbody>`;

    return `<table>${thead}${tbody}</table>`;
  }

  function render(markdown) {
    const lines = String(markdown || "").replace(/\r\n/g, "\n").split("\n");
    const headings = [];
    const usedIds = new Map();
    const out = [];

    let i = 0;
    while (i < lines.length) {
      const line = lines[i];

      if (!line.trim()) {
        i += 1;
        continue;
      }

      // Fenced code blocks
      const fenceMatch = line.match(/^```([a-zA-Z0-9_-]*)\s*$/);
      if (fenceMatch) {
        const lang = fenceMatch[1] || "text";
        const codeLines = [];
        i += 1;
        while (i < lines.length && !/^```\s*$/.test(lines[i])) {
          codeLines.push(lines[i]);
          i += 1;
        }
        i += 1;
        out.push(
          `<div class="code-block">` +
            `<div class="code-block__header">` +
            `<span>${escapeHtml(lang)}</span>` +
            `<button type="button" class="code-block__copy">Copy</button>` +
            `</div>` +
            `<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>` +
            `</div>`
        );
        continue;
      }

      // Horizontal rule
      if (/^(\*{3,}|-{3,}|_{3,})\s*$/.test(line)) {
        out.push("<hr />");
        i += 1;
        continue;
      }

      // Headings
      const headingMatch = line.match(/^(#{1,6})\s+(.+)$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        const rawTitle = headingMatch[2].trim();
        let id = slugify(rawTitle) || "section";
        const count = usedIds.get(id) || 0;
        usedIds.set(id, count + 1);
        if (count > 0) {
          id = `${id}-${count + 1}`;
        }

        if (level >= 2 && level <= 3) {
          headings.push({ level, id, text: rawTitle });
        }

        out.push(`<h${level} id="${escapeHtml(id)}">${parseInline(rawTitle)}</h${level}>`);
        i += 1;
        continue;
      }

      // Blockquotes
      if (/^>\s?/.test(line)) {
        const quoteLines = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) {
          quoteLines.push(lines[i].replace(/^>\s?/, ""));
          i += 1;
        }
        out.push(`<blockquote><p>${quoteLines.map(parseInline).join("<br />")}</p></blockquote>`);
        continue;
      }

      // Markdown tables
      if (
        line.includes("|") &&
        i + 1 < lines.length &&
        /^\s*\|?(\s*:?-+:?\s*\|)+\s*:?-+:?\s*\|?\s*$/.test(lines[i + 1])
      ) {
        const tableLines = [lines[i], lines[i + 1]];
        i += 2;
        while (i < lines.length && lines[i].includes("|") && lines[i].trim()) {
          tableLines.push(lines[i]);
          i += 1;
        }
        out.push(renderTable(tableLines));
        continue;
      }

      // Unordered lists
      if (/^\s*[-*]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          items.push(`<li>${parseInline(lines[i].replace(/^\s*[-*]\s+/, ""))}</li>`);
          i += 1;
        }
        out.push(`<ul>${items.join("")}</ul>`);
        continue;
      }

      // Ordered lists
      if (/^\s*\d+\.\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          items.push(`<li>${parseInline(lines[i].replace(/^\s*\d+\.\s+/, ""))}</li>`);
          i += 1;
        }
        out.push(`<ol>${items.join("")}</ol>`);
        continue;
      }

      // Paragraph
      const paraLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !/^(#{1,6}\s|```|>\s?|\s*[-*]\s+|\s*\d+\.\s+|(\*{3,}|-{3,}|_{3,})\s*$)/.test(lines[i])
      ) {
        paraLines.push(lines[i].trim());
        i += 1;
      }
      out.push(`<p>${parseInline(paraLines.join(" "))}</p>`);
    }

    return {
      html: out.join("\n"),
      headings,
    };
  }

  return { render };
})();
