#!/usr/bin/env node

/**
 * Style Vega CSS Documentation Generator
 *
 * Reads:
 *   registry/css/style-vega.css
 *
 * Generates:
 *   reports/style-vega-report.html
 *
 * Features:
 *   - Component grouping using MARK comments
 *   - CSS class extraction
 *   - Tailwind @apply extraction
 *   - Individual utility copying
 *   - Full CSS copying
 *   - Search and filtering
 *   - Sidebar navigation
 *   - Deep links
 *   - Statistics
 *   - Responsive interface
 */
import fs from "node:fs"
import path from "node:path"
import process from "node:process"
import postcss from "postcss"

// ============================================================
// CONFIGURATION
// ============================================================

const ROOT = process.cwd()

const INPUT_FILE = path.resolve(
  ROOT,
  process.argv[2] || "registry/css/style-vega.css"
)

const OUTPUT_FILE = path.resolve(
  ROOT,
  process.argv[3] || "reports/style-vega-report.html"
)

const PROJECT_NAME = "Style Vega"

const PAGE_TITLE = "Style Vega CSS Documentation"

// ============================================================
// HELPERS
// ============================================================

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;")
}

function slugify(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

function unique(items) {
  return [...new Set(items)]
}

/**
 * Extract individual Tailwind utilities.
 *
 * This is intentionally a lightweight tokenizer.
 * The original @apply declaration is preserved separately,
 * so even complex arbitrary-value utilities remain copyable.
 */
function extractUtilities(value) {
  return value.trim().split(/\s+/).filter(Boolean)
}

/**
 * Get every @apply declaration inside a CSS rule.
 */
function extractApplyDeclarations(rule) {
  const declarations = []

  rule.walkAtRules("apply", (atRule) => {
    declarations.push({
      params: atRule.params,
      raw: atRule.toString(),
      utilities: extractUtilities(atRule.params),
    })
  })

  return declarations
}

/**
 * Extract all CSS declarations.
 */
function extractDeclarations(rule) {
  const declarations = []

  rule.walkDecls((decl) => {
    declarations.push({
      property: decl.prop,
      value: decl.value,
    })
  })

  return declarations
}

// ============================================================
// CSS PARSING
// ============================================================

function parseCss(file) {
  if (!fs.existsSync(file)) {
    throw new Error(`CSS file not found: ${file}`)
  }

  const css = fs.readFileSync(file, "utf8")

  const root = postcss.parse(css, {
    from: file,
  })

  /**
   * Find the .style-vega root.
   */
  let container = null

  root.walkRules((rule) => {
    if (rule.selector.trim() === ".style-vega") {
      container = rule
    }
  })

  if (!container) {
    throw new Error('Could not find the ".style-vega" CSS container.')
  }

  const categories = []

  let currentCategory = "General"

  /**
   * We inspect the direct children of .style-vega.
   *
   * This allows MARK comments to define the category
   * for the CSS rules that follow them.
   */
  container.nodes.forEach((node) => {
    if (node.type === "comment") {
      const match = node.text.match(/MARK:\s*(.+)/i)

      if (match) {
        currentCategory = match[1].trim()

        if (!categories.includes(currentCategory)) {
          categories.push(currentCategory)
        }
      }

      return
    }

    if (node.type !== "rule") {
      return
    }

    const selector = node.selector.trim()

    const id = slugify(selector)

    const applyDeclarations = extractApplyDeclarations(node)

    const utilities = unique(
      applyDeclarations.flatMap((item) => item.utilities)
    )

    const declarations = extractDeclarations(node)

    const cssText = node.toString()

    const entry = {
      id,
      selector,
      category: currentCategory,

      className: selector.split(",")[0].trim().replace(/^\./, ""),

      applyDeclarations,

      utilities,

      declarations,

      cssText,

      line: node.source?.start?.line ?? null,
    }

    const existingCategory = categories.find(
      (category) => category === currentCategory
    )

    if (!existingCategory) {
      categories.push(currentCategory)
    }

    const categoryIndex = categories.indexOf(currentCategory)

    if (!categories[categoryIndex].entries) {
      categories[categoryIndex] = {
        name: currentCategory,
        entries: [],
      }
    }

    categories[categoryIndex].entries.push(entry)
  })

  /**
   * Normalize categories.
   */
  const normalizedCategories = categories
    .filter((category) => typeof category === "object")
    .map((category) => ({
      name: category.name,
      id: slugify(category.name),
      entries: category.entries,
    }))

  return normalizedCategories
}

// ============================================================
// STATISTICS
// ============================================================

function calculateStatistics(categories) {
  const entries = categories.flatMap((category) => category.entries)

  const utilities = unique(entries.flatMap((entry) => entry.utilities))

  return {
    categories: categories.length,
    classes: entries.length,
    utilities: utilities.length,

    applyDeclarations: entries.reduce(
      (total, entry) => total + entry.applyDeclarations.length,
      0
    ),

    declarations: entries.reduce(
      (total, entry) => total + entry.declarations.length,
      0
    ),
  }
}

// ============================================================
// HTML GENERATION
// ============================================================

function renderUtility(utility) {
  return `
    <button
      class="utility-chip copy-action"
      data-copy="${escapeHtml(utility)}"
      title="Click to copy utility"
    >
      <code>${escapeHtml(utility)}</code>
      <span class="copy-icon">⧉</span>
    </button>
  `
}

function renderApplyDeclaration(declaration, index) {
  return `
    <div class="apply-block">

      <div class="apply-header">
        <span class="apply-label">
          @apply ${index + 1}
        </span>

        <button
          class="button button-small copy-action"
          data-copy="${escapeHtml(declaration.params)}"
        >
          Copy utilities
        </button>
      </div>

      <div class="utility-list">
        ${declaration.utilities.map(renderUtility).join("")}
      </div>

    </div>
  `
}

function renderEntry(entry) {
  const searchable = [
    entry.selector,
    entry.className,
    entry.category,
    ...entry.utilities,
  ]
    .join(" ")
    .toLowerCase()

  return `
    <article
      class="class-card"
      id="${escapeHtml(entry.id)}"
      data-category="${escapeHtml(entry.category)}"
      data-search="${escapeHtml(searchable)}"
    >

      <div class="class-header">

        <div class="class-heading">

          <a
            class="class-name"
            href="#${escapeHtml(entry.id)}"
          >
            ${escapeHtml(entry.selector)}
          </a>

          <span class="class-category">
            ${escapeHtml(entry.category)}
          </span>

        </div>

        <div class="class-actions">

          <button
            class="button button-small copy-action"
            data-copy="${escapeHtml(entry.selector)}"
            title="Copy selector"
          >
            Copy selector
          </button>

          <button
            class="button button-small copy-action"
            data-copy="${escapeHtml(entry.cssText)}"
            title="Copy complete CSS rule"
          >
            Copy CSS
          </button>

        </div>

      </div>

      ${
        entry.line
          ? `<div class="source-line">Source line: ${entry.line}</div>`
          : ""
      }

      ${
        entry.applyDeclarations.length
          ? `
            <section class="style-section">

              <div class="section-heading">
                <h4>Tailwind utilities</h4>

                <span class="count">
                  ${entry.utilities.length} utilities
                </span>
              </div>

              ${entry.applyDeclarations.map(renderApplyDeclaration).join("")}

            </section>
          `
          : ""
      }

      ${
        entry.declarations.length
          ? `
            <section class="style-section">

              <div class="section-heading">
                <h4>CSS declarations</h4>

                <span class="count">
                  ${entry.declarations.length} declarations
                </span>
              </div>

              <div class="declaration-list">

                ${entry.declarations
                  .map(
                    (declaration) => `
                      <div class="declaration">

                        <code class="property">
                          ${escapeHtml(declaration.property)}
                        </code>

                        <code class="value">
                          ${escapeHtml(declaration.value)}
                        </code>

                      </div>
                    `
                  )
                  .join("")}

              </div>

            </section>
          `
          : ""
      }

      <section class="style-section css-preview">

        <div class="section-heading">

          <h4>Original CSS</h4>

          <button
            class="button button-small copy-action"
            data-copy="${escapeHtml(entry.cssText)}"
          >
            Copy complete style
          </button>

        </div>

        <pre><code>${escapeHtml(entry.cssText)}</code></pre>

      </section>

      <div class="class-footer">

        <span>
          ${entry.applyDeclarations.length} @apply blocks
        </span>

        <span>
          ${entry.utilities.length} unique utilities
        </span>

        <a href="#top">Back to top ↑</a>

      </div>

    </article>
  `
}

function renderCategory(category) {
  return `
    <section
      class="category-section"
      id="category-${escapeHtml(category.id)}"
    >

      <div class="category-header">

        <div>
          <span class="category-label">COMPONENT CATEGORY</span>

          <h2>${escapeHtml(category.name)}</h2>
        </div>

        <span class="category-count">
          ${category.entries.length} classes
        </span>

      </div>

      <div class="category-entries">

        ${category.entries.map(renderEntry).join("")}

      </div>

    </section>
  `
}

function renderSidebar(categories) {
  return `
    <nav class="sidebar-navigation">

      <div class="sidebar-heading">
        COMPONENTS
      </div>

      ${categories
        .map(
          (category) => `
            <a
              href="#category-${escapeHtml(category.id)}"
              class="sidebar-link"
              data-category-link="${escapeHtml(category.id)}"
            >

              <span>${escapeHtml(category.name)}</span>

              <span class="sidebar-count">
                ${category.entries.length}
              </span>

            </a>
          `
        )
        .join("")}

    </nav>
  `
}

// ============================================================
// COMPLETE HTML DOCUMENT
// ============================================================

function generateHtml(categories) {
  const stats = calculateStatistics(categories)

  const sidebar = renderSidebar(categories)

  const content = categories.map(renderCategory).join("")

  return `<!DOCTYPE html>

<html lang="en">

<head>

  <meta charset="UTF-8">

  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  >

  <meta
    name="description"
    content="Interactive CSS and Tailwind documentation"
  >

  <title>${PAGE_TITLE}</title>

  <style>

    :root {
      color-scheme: dark;

      --background: #09090b;
      --surface: #111114;
      --surface-hover: #18181d;
      --border: #27272a;

      --text: #fafafa;
      --muted: #a1a1aa;

      --primary: #a78bfa;
      --primary-soft: #a78bfa18;

      --green: #86efac;

      --radius: 10px;
    }

    * {
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
      scroll-padding-top: 90px;
    }

    body {
      margin: 0;
      background: var(--background);
      color: var(--text);

      font-family:
        Inter,
        ui-sans-serif,
        system-ui,
        -apple-system,
        BlinkMacSystemFont,
        "Segoe UI",
        sans-serif;

      font-size: 14px;
      line-height: 1.6;
    }

    button,
    input {
      font: inherit;
    }

    a {
      color: inherit;
      text-decoration: none;
    }

    code,
    pre {
      font-family:
        "JetBrains Mono",
        "Fira Code",
        Consolas,
        monospace;
    }

    /* HEADER */

    .topbar {
      height: 64px;

      display: flex;
      align-items: center;
      justify-content: space-between;

      padding: 0 28px;

      background: rgba(17,17,20,.92);

      border-bottom: 1px solid var(--border);

      position: sticky;
      top: 0;
      z-index: 100;

      backdrop-filter: blur(16px);
    }

    .brand {
      font-size: 16px;
      font-weight: 700;
      letter-spacing: -.5px;
    }

    .brand span {
      color: var(--primary);
    }

    .topbar-meta {
      color: var(--muted);
      font-size: 12px;
    }

    /* LAYOUT */

    .layout {
      display: grid;
      grid-template-columns: 250px minmax(0, 1fr);

      min-height: calc(100vh - 64px);
    }

    /* SIDEBAR */

    .sidebar {
      border-right: 1px solid var(--border);

      padding: 24px 16px;

      position: sticky;
      top: 64px;

      height: calc(100vh - 64px);

      overflow-y: auto;

      background: var(--background);
    }

    .sidebar-heading {
      color: var(--muted);
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 1.2px;

      padding: 0 10px 12px;
    }

    .sidebar-link {
      display: flex;
      align-items: center;
      justify-content: space-between;

      padding: 8px 10px;
      margin-bottom: 3px;

      border-radius: 6px;

      color: var(--muted);

      font-size: 12px;

      transition: .15s;
    }

    .sidebar-link:hover,
    .sidebar-link.active {
      background: var(--primary-soft);
      color: var(--primary);
    }

    .sidebar-count {
      color: #71717a;
      font-size: 10px;
    }

    /* MAIN */

    main {
      max-width: 1500px;
      width: 100%;

      padding: 40px 48px;

      margin: 0 auto;
    }

    .hero {
      margin-bottom: 32px;
    }

    .hero h1 {
      font-size: 32px;
      letter-spacing: -1.2px;

      margin: 0 0 8px;
    }

    .hero p {
      color: var(--muted);
      margin: 0;
    }

    .hero-label {
      display: inline-block;

      color: var(--primary);
      background: var(--primary-soft);

      padding: 4px 9px;
      border-radius: 4px;

      font-size: 10px;
      font-weight: 700;

      letter-spacing: .8px;

      margin-bottom: 12px;
    }

    /* STATS */

    .stats {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));

      gap: 12px;

      margin-bottom: 28px;
    }

    .stat-card {
      background: var(--surface);

      border: 1px solid var(--border);
      border-radius: var(--radius);

      padding: 16px;
    }

    .stat-value {
      display: block;

      font-size: 25px;
      font-weight: 700;

      letter-spacing: -1px;
    }

    .stat-label {
      color: var(--muted);
      font-size: 11px;
    }

    /* SEARCH */

    .search-container {
      position: sticky;
      top: 76px;

      z-index: 50;

      background: var(--background);

      padding: 12px 0 20px;
    }

    .search-input {
      width: 100%;

      height: 44px;

      padding: 0 15px;

      border: 1px solid var(--border);
      border-radius: 8px;

      outline: none;

      background: var(--surface);
      color: var(--text);

      transition: .2s;
    }

    .search-input:focus {
      border-color: var(--primary);
      box-shadow: 0 0 0 3px var(--primary-soft);
    }

    .search-hint {
      color: var(--muted);
      font-size: 11px;
      margin-top: 7px;
    }

    /* CATEGORIES */

    .category-section {
      margin-bottom: 48px;
      scroll-margin-top: 100px;
    }

    .category-header {
      display: flex;
      align-items: center;
      justify-content: space-between;

      border-bottom: 1px solid var(--border);

      padding-bottom: 14px;
      margin-bottom: 18px;
    }

    .category-header h2 {
      margin: 3px 0 0;

      font-size: 22px;
      letter-spacing: -.5px;
    }

    .category-label {
      color: var(--primary);

      font-size: 9px;
      font-weight: 700;
      letter-spacing: 1px;
    }

    .category-count {
      color: var(--muted);
      font-size: 11px;
    }

    /* CLASS CARDS */

    .class-card {
      background: var(--surface);

      border: 1px solid var(--border);
      border-radius: var(--radius);

      padding: 20px;

      margin-bottom: 14px;

      scroll-margin-top: 100px;

      transition: border-color .2s;
    }

    .class-card:target {
      border-color: var(--primary);
      box-shadow: 0 0 0 2px var(--primary-soft);
    }

    .class-card:hover {
      border-color: #3f3f46;
    }

    .class-header {
      display: flex;
      align-items: center;
      justify-content: space-between;

      gap: 12px;
      flex-wrap: wrap;
    }

    .class-heading {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .class-name {
      font-size: 15px;
      font-weight: 700;

      color: var(--green);

      font-family: monospace;
    }

    .class-name:hover {
      color: var(--primary);
    }

    .class-category {
      font-size: 10px;

      color: var(--primary);

      background: var(--primary-soft);

      padding: 3px 8px;
      border-radius: 4px;
    }

    .class-actions {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }

    .source-line {
      font-size: 10px;
      color: #71717a;
      margin-top: 6px;
    }

    /* BUTTONS */

    .button {
      cursor: pointer;

      border: 1px solid var(--border);
      border-radius: 6px;

      background: #18181b;
      color: var(--muted);

      padding: 6px 10px;

      font-size: 11px;

      transition: .15s;
    }

    .button:hover {
      background: #27272a;
      color: var(--text);
      border-color: #52525b;
    }

    .button-small {
      padding: 5px 9px;
    }

    /* STYLE SECTIONS */

    .style-section {
      margin-top: 22px;
    }

    .section-heading {
      display: flex;
      align-items: center;
      justify-content: space-between;

      gap: 12px;

      margin-bottom: 10px;
    }

    .section-heading h4 {
      margin: 0;

      font-size: 12px;
      font-weight: 600;
    }

    .count {
      font-size: 10px;
      color: var(--muted);
    }

    /* UTILITIES */

    .apply-block {
      border: 1px solid var(--border);
      border-radius: 7px;

      padding: 12px;

      margin-bottom: 10px;

      background: #0d0d10;
    }

    .apply-header {
      display: flex;
      justify-content: space-between;
      align-items: center;

      margin-bottom: 10px;
    }

    .apply-label {
      font-size: 10px;
      color: var(--muted);
      font-weight: 600;
    }

    .utility-list {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .utility-chip {
      display: inline-flex;
      align-items: center;
      gap: 8px;

      background: #18181b;

      border: 1px solid #303036;
      border-radius: 5px;

      padding: 5px 8px;

      color: #c4b5fd;

      cursor: pointer;

      font-size: 10px;

      max-width: 100%;

      text-align: left;

      transition: .15s;
    }

    .utility-chip:hover {
      background: var(--primary-soft);
      border-color: var(--primary);
    }

    .utility-chip code {
      overflow-wrap: anywhere;
    }

    .copy-icon {
      color: #71717a;
      flex-shrink: 0;
    }

    /* DECLARATIONS */

    .declaration-list {
      background: #0d0d10;

      border: 1px solid var(--border);
      border-radius: 7px;

      padding: 10px 14px;
    }

    .declaration {
      display: flex;
      gap: 15px;

      padding: 4px 0;

      font-size: 11px;
    }

    .property {
      color: #93c5fd;
      min-width: 120px;
    }

    .value {
      color: #86efac;
      overflow-wrap: anywhere;
    }

    /* CSS PREVIEW */

    .css-preview pre {
      background: #0d0d10;

      border: 1px solid var(--border);
      border-radius: 7px;

      padding: 15px;

      overflow-x: auto;

      font-size: 11px;
      line-height: 1.8;

      color: #d4d4d8;
    }

    /* FOOTER */

    .class-footer {
      display: flex;
      gap: 15px;
      flex-wrap: wrap;

      border-top: 1px solid var(--border);

      padding-top: 12px;
      margin-top: 18px;

      color: #71717a;
      font-size: 10px;
    }

    .class-footer a {
      margin-left: auto;
      color: var(--primary);
    }

    /* EMPTY STATE */

    .empty-state {
      display: none;

      text-align: center;

      padding: 60px 20px;

      color: var(--muted);
    }

    .empty-state h3 {
      color: var(--text);
    }

    /* TOAST */

    .toast {
      position: fixed;

      bottom: 25px;
      left: 50%;

      transform: translate(-50%, 20px);

      background: #27272a;
      border: 1px solid #52525b;

      color: white;

      padding: 10px 18px;
      border-radius: 8px;

      font-size: 12px;

      opacity: 0;
      pointer-events: none;

      transition: .2s;

      z-index: 999;
    }

    .toast.visible {
      opacity: 1;
      transform: translate(-50%, 0);
    }

    /* RESPONSIVE */

    @media (max-width: 1000px) {

      .layout {
        grid-template-columns: 200px minmax(0, 1fr);
      }

      main {
        padding: 30px 25px;
      }

      .stats {
        grid-template-columns: repeat(3, 1fr);
      }

    }

    @media (max-width: 700px) {

      .layout {
        display: block;
      }

      .sidebar {
        position: relative;
        top: auto;

        height: auto;

        border-right: 0;
        border-bottom: 1px solid var(--border);

        padding: 15px;
      }

      .sidebar-navigation {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
      }

      .sidebar-heading {
        width: 100%;
      }

      .sidebar-link {
        background: var(--surface);
        border: 1px solid var(--border);
      }

      main {
        padding: 24px 15px;
      }

      .stats {
        grid-template-columns: repeat(2, 1fr);
      }

      .hero h1 {
        font-size: 25px;
      }

      .class-header {
        align-items: flex-start;
      }

    }

  </style>

</head>

<body id="top">

  <header class="topbar">

    <div class="brand">
      VEGA<span>.</span>CSS
    </div>

    <div class="topbar-meta">
      Generated CSS Documentation
    </div>

  </header>

  <div class="layout">

    <aside class="sidebar">

      ${sidebar}

    </aside>

    <main>

      <section class="hero">

        <span class="hero-label">
          CSS DOCUMENTATION
        </span>

        <h1>${PROJECT_NAME}</h1>

        <p>
          Interactive documentation for your CSS classes,
          Tailwind utilities and component styles.
        </p>

      </section>

      <section class="stats">

        <div class="stat-card">
          <span class="stat-value">${stats.categories}</span>
          <span class="stat-label">Categories</span>
        </div>

        <div class="stat-card">
          <span class="stat-value">${stats.classes}</span>
          <span class="stat-label">CSS Classes</span>
        </div>

        <div class="stat-card">
          <span class="stat-value">${stats.utilities}</span>
          <span class="stat-label">Unique Utilities</span>
        </div>

        <div class="stat-card">
          <span class="stat-value">${stats.applyDeclarations}</span>
          <span class="stat-label">@apply Blocks</span>
        </div>

        <div class="stat-card">
          <span class="stat-value">${stats.declarations}</span>
          <span class="stat-label">CSS Declarations</span>
        </div>

      </section>

      <div class="search-container">

        <input
          type="search"
          id="search"
          class="search-input"
          placeholder="Search classes, utilities, categories..."
          autocomplete="off"
        >

        <div class="search-hint">
          Search by selector, Tailwind utility or category.
          Click any utility to copy it.
        </div>

      </div>

      <div id="documentation">

        ${content}

      </div>

      <div class="empty-state" id="empty-state">

        <h3>No results found</h3>

        <p>
          Try searching for another class or utility.
        </p>

      </div>

    </main>

  </div>

  <div class="toast" id="toast">
    Copied to clipboard!
  </div>

  <script>

    // ========================================================
    // COPY TO CLIPBOARD
    // ========================================================

    const toast = document.getElementById("toast");

    let toastTimeout;

    async function copyText(value) {

      try {

        await navigator.clipboard.writeText(value);

        toast.textContent = "Copied to clipboard!";

        toast.classList.add("visible");

        clearTimeout(toastTimeout);

        toastTimeout = setTimeout(() => {
          toast.classList.remove("visible");
        }, 1600);

      } catch (error) {

        // Fallback for local HTML files and older browsers.

        const textarea = document.createElement("textarea");

        textarea.value = value;

        textarea.style.position = "fixed";
        textarea.style.opacity = "0";

        document.body.appendChild(textarea);

        textarea.select();

        try {

          document.execCommand("copy");

          toast.textContent = "Copied to clipboard!";

        } catch {

          toast.textContent = "Unable to copy automatically.";

        }

        textarea.remove();

        toast.classList.add("visible");

        clearTimeout(toastTimeout);

        toastTimeout = setTimeout(() => {
          toast.classList.remove("visible");
        }, 1600);

      }

    }

    document.addEventListener("click", (event) => {

      const button = event.target.closest("[data-copy]");

      if (!button) return;

      const value = button.getAttribute("data-copy");

      copyText(value);

    });


    // ========================================================
    // LIVE SEARCH
    // ========================================================

    const searchInput = document.getElementById("search");

    const cards = [
      ...document.querySelectorAll(".class-card")
    ];

    const categories = [
      ...document.querySelectorAll(".category-section")
    ];

    const emptyState = document.getElementById("empty-state");

    searchInput.addEventListener("input", () => {

      const query = searchInput.value
        .trim()
        .toLowerCase();

      let visibleCards = 0;

      cards.forEach((card) => {

        const searchable = card.dataset.search || "";

        const matches = searchable.includes(query);

        card.style.display = matches ? "" : "none";

        if (matches) {
          visibleCards++;
        }

      });

      categories.forEach((category) => {

        const hasVisibleCards = [
          ...category.querySelectorAll(".class-card")
        ].some((card) => card.style.display !== "none");

        category.style.display = hasVisibleCards ? "" : "none";

      });

      emptyState.style.display =
        visibleCards === 0 ? "block" : "none";

    });


    // ========================================================
    // SIDEBAR ACTIVE STATE
    // ========================================================

    const sidebarLinks = [
      ...document.querySelectorAll(".sidebar-link")
    ];

    const observer = new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (!entry.isIntersecting) return;

          const categoryId = entry.target.id.replace(
            "category-",
            ""
          );

          sidebarLinks.forEach((link) => {

            const active =
              link.dataset.categoryLink === categoryId;

            link.classList.toggle("active", active);

          });

        });

      },
      {
        rootMargin: "-100px 0px -70% 0px"
      }
    );

    categories.forEach((category) => {
      observer.observe(category);
    });


    // ========================================================
    // KEYBOARD SHORTCUTS
    // ========================================================

    document.addEventListener("keydown", (event) => {

      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {

        event.preventDefault();

        searchInput.focus();

      }

      if (event.key === "Escape") {

        searchInput.value = "";

        searchInput.dispatchEvent(
          new Event("input")
        );

        searchInput.blur();

      }

    });

  </script>

</body>

</html>`
}

// ============================================================
// MAIN
// ============================================================

function main() {
  console.log("")
  console.log("======================================")
  console.log("   STYLE VEGA DOCUMENTATION BUILDER")
  console.log("======================================")
  console.log("")

  console.log("Reading:", INPUT_FILE)

  const categories = parseCss(INPUT_FILE)

  const stats = calculateStatistics(categories)

  console.log("")
  console.log("Extracted information:")
  console.log("----------------------")

  console.log("Categories:", stats.categories)
  console.log("CSS classes:", stats.classes)
  console.log("Unique utilities:", stats.utilities)
  console.log("@apply blocks:", stats.applyDeclarations)
  console.log("CSS declarations:", stats.declarations)

  console.log("")

  const html = generateHtml(categories)

  fs.mkdirSync(path.dirname(OUTPUT_FILE), {
    recursive: true,
  })

  fs.writeFileSync(OUTPUT_FILE, html, "utf8")

  console.log("Report generated successfully!")
  console.log("")
  console.log("Output:", OUTPUT_FILE)
  console.log("")
}

try {
  main()
} catch (error) {
  console.error("")
  console.error("ERROR:", error.message)
  console.error("")

  process.exitCode = 1
}
