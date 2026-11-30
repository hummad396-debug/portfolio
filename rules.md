# Portfolio Build Guidelines (`Must`, `Rules`, and `Don't`)

Guidelines for building **Muhammad Ammad's** Web & App Developer portfolio website (paired with [Design.md](./Design.md)). Follow these on every page so the site stays clean, fast, accessible, and easy to update.

---

## Must

- **Use HTML5** for the full semantic structure of the website (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<details>`).
- **Use CSS3** for all styling, layout (Grid & Flexbox), colors, typography, and animations.
- **Support all screen sizes** smoothly across Mobile, Tablet, and Desktop.
- **Guarantee zero horizontal scrolling** on every viewport width.
- **Stack multi-column grids** cleanly into a single column (`1fr`) on mobile screens.
- **Collapse navigation links** into a clean, accessible mobile menu toggle on small screens.
- **Enforce `44px` minimum tap target height** on all buttons, links, filter controls, and interactive elements on mobile.
- **Include all portfolio content from `Design.md`**: Hero identity (`Muhammad Ammad — Web & App Developer`), About, Featured Apps & Side Projects (`PulseTrack`, `DeskFlow`, `CartCraft`, `MarkNote`), Core Tech Stack, and Get in Touch (`hummad396@gmail.com`).

---

## Rules

- **Keep the codebase pure and lightweight** so every page loads quickly and stays simple to maintain.
- **Scope vanilla JavaScript (`js/main.js`) strictly** to interactions HTML5 and CSS3 cannot handle alone:
  - Mobile navbar menu toggle (`aria-expanded` state management)
  - Project category filter (All / Web / Mobile / Tools) and smooth scrolling
  - Simple contact form validation and clear inline feedback
  - FAQ open/close (only if not using native HTML5 `<details>`/`<summary>`)
- **Keep project structure organized**: `index.html`, `css/style.css`, and `js/main.js`.

---

## Don't

- **Don't use heavy frameworks or CSS libraries** — no React, no Bootstrap, no Tailwind CSS, and no external JS UI kits.
- **Don't add unnecessary JavaScript** where native HTML5/CSS3 already solves the problem (e.g., use `<details>` for FAQs and CSS transitions for hover/focus states).
- **Don't ship horizontal overflow** (`width` exceeding viewport, unclipped tables, or rigid grid tracks without `minmax(0, 1fr)`).
- **Don't create undersized touch targets** (`< 44px` height) on mobile navigation links, buttons, or form controls.
- **Don't leave unrelated boilerplate copy** from other projects in rules or site content.
