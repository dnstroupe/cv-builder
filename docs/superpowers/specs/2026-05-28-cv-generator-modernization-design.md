# CV Generator — UI Modernization Design

**Date:** 2026-05-28
**Status:** Approved (design)

## Goal

Modernize the look, feel, and feature set of the CV generator without
migrating the framework. The app currently feels dated (gimmicky 3D
buttons, emoji icons, hardcoded black dividers), loses all user work on
refresh, has only one layout, and exports PDFs through brittle imperative
DOM cloning. This effort delivers a "full product modernization on a stable
framework."

## Non-Goals (explicit YAGNI)

- **No framework upgrade.** Stay on Svelte 4 / SvelteKit 1. A Svelte 5 runes
  migration or SvelteKit 2 upgrade touches every file, carries large risk,
  and delivers zero user-visible benefit for a UI refresh. Bundling it with
  the visual overhaul would make regressions (especially in PDF export)
  impossible to bisect.
- No drag-and-drop section reordering.
- No internationalization.
- No backend, accounts, or cloud save.

## Hard Constraints (must preserve)

1. **SEO setup** — all structured data (`WebApplication`, `FAQPage`,
   `Organization`, `HowTo`, `BreadcrumbList`), OG/Twitter tags, canonical
   URLs, and the Microsoft Clarity snippet in `app.html` and `+page.svelte`
   stay intact. Do not regress search ranking.
2. **PDF export fidelity** — exported output must remain correct and
   professional. This is the core value of the tool.

## Architecture Overview

`+page.svelte` becomes a thin shell: it renders the `Controls` sidebar plus
the currently-selected template component, which it binds to `cvElement`
(the node passed to print/export). All CV data continues to live in a single
`cvStore`; templates are pure consumers of that store, so switching
templates never loses data.

New stores/utilities:

- `templateStore` — selected template id, persisted.
- `persistence` util — debounced localStorage save + guarded hydrate.
- `themeStore` (or a field on an app-prefs store) — editor dark-mode flag,
  persisted.

New component areas:

- `src/lib/templates/` — one component per template.
- An inline SVG icon set (no runtime dependency).

## Section 1 — Persistence & Dead-Code Cleanup

- **Autosave:** subscribe to `cvStore`, debounce-write to localStorage; on
  app init, hydrate from localStorage if present and valid, else fall back to
  the built-in defaults. Hydration is guarded against malformed/old shapes.
- **Reset:** a "Reset to defaults" control in `Controls` clears storage and
  restores the default store.
- **Dead code:** delete unused `CVHeader.svelte` and `LanguageEntry.svelte`
  (language editing is already inlined in `CVAside`). Resolve the unused
  `skills` array — wire it into the UI or remove it (decide during planning;
  default to removal if no template uses it).

## Section 2 — Design System & Visual Refresh

- **Buttons:** replace the `8px 8px 0 0` offset "3D" shadows in `app.css`
  (`.add-btn-3d`, `.export-btn`, `.btn-*`, `.remove-btn`) with a restrained
  modern elevation system — subtle shadow, smooth hover lift, clear active
  state — applied consistently.
- **Icons:** replace emoji contact icons (envelope, phone, pin) with inline
  SVG icons (lucide-style paths), themeable and consistent across browsers.
- **Theme-aware dividers:** the hardcoded `border-black` on the EXPERIENCE /
  EDUCATION headers becomes driven by `cvStore.headerColor`.
- **Controls panel:** restyle from a flat white box into a cleaner,
  card-grouped sidebar with improved spacing and hierarchy.
- **Editing affordance:** clearer hover/focus states on `contenteditable`
  fields (subtle ring + discoverable "click to edit" hinting).

## Section 3 — Editor Dark Mode

- Dark mode applies to **editor chrome only** (page background + Controls
  sidebar), **not** the CV preview. The CV preview stays driven by
  `bgColor`/`accentColor` so it always reflects the printed output — a dark
  editor framing a light "paper" CV (the Canva/Figma/Overleaf pattern).
- Toggle lives in `Controls`, persisted to localStorage.
- Implemented with Tailwind's `dark:` variant using the `class` strategy on
  `<html>` (requires `darkMode: 'class'` in `tailwind.config.js`).

## Section 4 — Template System

- Extract the hardcoded layout from `+page.svelte` into discrete template
  components under `src/lib/templates/`, each consuming `cvStore`.
- `+page.svelte` renders `<svelte:component this={currentTemplate}>` driven
  by `templateStore`, binding the root CV node for export.
- **Three launch templates:**
  1. **Classic Sidebar** — current layout refactored (accent sidebar + main
     column).
  2. **Modern Header** — full-width colored header band (name/title/contact),
     single content column below.
  3. **Minimal** — no color blocks; typographic, generous whitespace, thin
     rule dividers.
- **Template picker** in `Controls`, using visual thumbnail cards mirroring
  the existing color-scheme card pattern.
- **Dependency to manage:** PDF export currently queries the sidebar-specific
  `.aside-container` / `.main-container`. Section 5 makes export
  template-agnostic so all three templates print correctly.

## Section 5 — PDF Export Rewrite (Print CSS)

Replace the ~200-line `html2pdf.js` clone routine with a print-CSS approach:

- Add a `@media print` stylesheet that hides editor chrome (Controls,
  add/remove buttons, dark-mode toggle), sizes `#cv` to A4, and lets the
  browser paginate natively.
- The Export button calls `window.print()`; the user saves via the native
  "Save as PDF" dialog.
- **Benefits:** template-agnostic, real selectable text (not a rasterized
  image), native multi-page with no clipping, and removes the `html2pdf.js`
  dependency.
- **Accepted trade-off:** filename comes from the browser's save dialog
  rather than an in-app prompt; minor per-browser chrome differences.

## Edge Cases & Safety

- **contenteditable XSS:** fields bound with `bind:innerHTML` get
  plaintext-paste handling (intercept paste, insert text only) to prevent
  injecting markup/scripts.
- **localStorage hydration:** malformed or out-of-date stored data falls back
  to defaults rather than crashing.
- **Template switch:** all `cvStore` data is preserved across switches.

## Verification

Manual UI verification on the dev server before claiming completion:

- Each of the three templates renders with sample data.
- Color schemes and custom color pickers apply across all templates.
- Editor dark mode toggles and persists.
- Autosave survives a full page refresh; Reset restores defaults.
- Print preview produces a clean, correctly-paginated A4 PDF for each
  template, with editor chrome hidden.
- SEO `<head>` content and Clarity snippet remain present.
