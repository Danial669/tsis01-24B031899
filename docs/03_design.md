# Design

Task T3. Diagram sources are editable text (Mermaid `.mmd`, SVG) in [`diagrams/`](diagrams/); PNG copies are rendered from them for the report.

## Sitemap and wireframes

| Diagram | Source | Picture |
| --- | --- | --- |
| Sitemap | [`sitemap.mmd`](diagrams/sitemap.mmd) | [`sitemap.png`](diagrams/sitemap.png) |
| Desktop wireframe (low fidelity) | [`wireframe-desktop.svg`](diagrams/wireframe-desktop.svg) | [`wireframe-desktop.png`](diagrams/wireframe-desktop.png) |
| Mobile wireframe, 375 px | [`wireframe-mobile.svg`](diagrams/wireframe-mobile.svg) | [`wireframe-mobile.png`](diagrams/wireframe-mobile.png) |

![Sitemap](diagrams/sitemap.png)
![Desktop wireframe](diagrams/wireframe-desktop.png)
![Mobile wireframe](diagrams/wireframe-mobile.png)

Visual direction: dark technical minimalism. Near-black background, one mint accent colour, monospace labels (`01 / education`), a decorative terminal card in the intro, small reveal animations that are switched off when the visitor prefers reduced motion.

## UML diagrams

| Diagram | Kind | Source | Picture |
| --- | --- | --- | --- |
| Language switching | Sequence | [`sequence-language-switch.mmd`](diagrams/sequence-language-switch.mmd) | [`sequence-language-switch.png`](diagrams/sequence-language-switch.png) |
| Files and runtime parts | Component | [`component.mmd`](diagrams/component.mmd) | [`component.png`](diagrams/component.png) |

![Sequence diagram](diagrams/sequence-language-switch.png)
![Component diagram](diagrams/component.png)

## Architecture and page structure

A static site with three layers that do not depend on a server:

- **Content** in `src/index.html` (English text in the markup as a safe default) and `src/js/translations.js` (all texts in kk, ru, en with identical keys).
- **Presentation** in `src/css/style.css` (design tokens in `:root`, mobile-first layout, one breakpoint at 720 px).
- **Behavior** in `src/js/app.js` (language switching, mobile menu, copy-email button, scroll reveal). No libraries.

Page structure: header (brand, navigation, language buttons, menu button) and `main` with eight `<section>` blocks marked `data-section="intro | education | subjects | activities | projects | plans | contact | privacy"`, then a footer. One `h1`, one `h2` per section, cards for repeated items.

Extra files: `404.html` (trilingual error page), `.htaccess` (404 page, no directory listing, two safe headers), `assets/` (own SVG graphics).

## Navigation

Anchor links to sections in a header navigation. On screens under 720 px the links sit behind a menu button (`data-testid="menu"`, `aria-expanded`, `aria-controls`) that closes after a tap or on Escape. A skip link is the first focusable element. The language buttons stay visible in the header at every width, so the visitor can always change language.

## Language switching

1. On load, `app.js` picks a language in this order: `?lang=` URL parameter, saved choice, browser language, default English.
2. `applyLanguage()` sets `<html lang>`, `document.title`, the meta description, the text of every `[data-i18n]` element, `aria-label` (`data-i18n-aria`) and `alt` (`data-i18n-alt`), and marks the active button with `aria-pressed`.
3. A key that is missing in a language falls back to English, and a test checks that the three dictionaries have identical keys.
4. If JavaScript fails, the HTML already contains English text, so nothing is empty.

## Storage

Only one value is stored: `site-lang` in the visitor's own `localStorage`. Reads and writes are wrapped in `try/catch`, so a blocked storage does not break the page (AC-17). No cookies, no server database, no user data leaves the browser.

## Design decisions and trade-offs

### D-01 One page with anchors instead of several pages

- Chosen: a single `index.html` with eight sections.
- Why: little content per section; the visitor reads the story top to bottom; the language switch happens once and affects everything; fewer files to deploy and test.
- Trade-off: a long page, and one URL for all topics, so sections cannot be indexed or shared as separate pages (anchors still work). If the site grows, it may need to be split.

### D-02 All translations in one JavaScript dictionary instead of three HTML pages or fetched JSON

- Chosen: `translations.js` with `window.I18N`, applied by `app.js`.
- Why: one markup to maintain, a single place to check that kk, ru and en have the same keys, no extra network request, works when the page is opened from a file, and switching is instant without reloading.
- Trade-off: text depends on JavaScript (the English fallback stays in the HTML, but search engines that do not run scripts see only English); language changes are not separate URLs; a very large site would need a better i18n approach.

### D-03 Plain HTML, CSS and JavaScript instead of a CSS framework or a JavaScript framework

- Chosen: no dependencies at all, system fonts.
- Why: the page weighs about 38 KB, no supply-chain risk, nothing to license, easy to explain line by line, a strict Content-Security-Policy (`default-src 'self'`) is possible.
- Trade-off: more hand-written CSS and no ready components; custom code must be tested by hand (done in `tests/run-tests.js`).

### D-04 No login and no contact form

- Chosen: an email link with a copy button.
- Why: the content is public by design, so authentication would only be cosmetic (no credit by the course rules) and would add attack surface; a form would need server code, validation and spam protection on free hosting.
- Trade-off: visitors must open their mail program, and the address can be harvested by bots.

## Reused components

None. No photo, icon set, font file, library or template is reused. The monogram and favicon are own SVG code. System fonts are provided by the visitor's operating system and are not distributed with the site. See `../LICENSES.md`.

## Revised design (5 December 2026)
The preceding design is the initial Claude version. The current implementation uses index.html (English default), kk.html and ru.html, a shared style.css and language.js to preserve the current section fragment. The visual design is cream, forest green and a CSS course-record illustration. At 760px and below, the hero and education/about columns stack, while navigation wraps. The independent pages serve localized text and metadata without JavaScript; the trade-off is duplicated HTML structure. Contact is a mailto link. No private storage, external assets, authentication or analytics are required.
