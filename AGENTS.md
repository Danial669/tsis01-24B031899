# Agent instructions

## Scope

Static personal website in Kazakh (kk), Russian (ru) and English (en) for the course Software Engineering, TSIS #01. One page, eight sections. No back end, no login, no forms, no analytics. Only information the owner chose to publish (name, study, school, subjects, interests, project, plans, email). Never add phone numbers, home address, grades, documents, student ID or photos of people on the site.

## Commands

- Serve locally: `cd src && python3 -m http.server 8000`
- Run all checks: `npm install && npx playwright install chromium && npm test`
- Check deployed site: `BASE_URL=https://<site> npm test`
- Screenshots: `npm run shots`
- Render a diagram: `mmdc -i docs/diagrams/<name>.mmd -o docs/diagrams/<name>.png`
- Before every commit: `npm test` must report all PASS.

## Conventions

- Plain HTML, CSS and JavaScript. No framework, no CSS framework, no external fonts, scripts or images, no build step.
- All visible text lives in `src/js/translations.js` with identical keys in `kk`, `ru`, `en`. In `index.html` the element carries `data-i18n="key"` and the English text as fallback. Attributes use `data-i18n-aria` and `data-i18n-alt`.
- Required markers must not be removed: `data-testid="lang-kk|lang-ru|lang-en"`, `data-testid="menu"`, `data-section="intro|education|subjects|activities|projects|plans|contact|privacy"`.
- Language switching must also change `<html lang>`, the page title and the meta description.
- No inline `<script>` or `style=""` (the Content-Security-Policy forbids them). Write text with `textContent`, never `innerHTML`.
- Every image has meaningful `alt` text; every button has an accessible name; keep one `h1`.
- Mobile first. No horizontal scrolling at 375 px. Navigation switches to the inline layout at 1040 px (measured for the longest Russian labels).
- Commit messages: one imperative line saying what and why, grouped by task (T1 to T8). Never commit secrets; `.gitignore` excludes `.env`.
- Report only real tests, real AI exchanges and real checkpoints. If something did not happen, say so.
- Every reused photo, icon or component must be listed in `LICENSES.md`.

## Acceptance criteria

The 17 acceptance criteria in `docs/requirements.csv` (AC-01 to AC-17) are the definition of done. Each has at least one test in `docs/tests.csv`. Summary:

- Language switching to kk, ru, en works, is remembered and can be set with `?lang=`.
- All eight sections exist and are reachable from the navigation, also with the menu on a phone.
- Education and six subjects are shown in every language.
- Email is a plain `mailto:` link with a copy button; privacy statement is present.
- No horizontal scrolling at 375 px, language buttons always inside the window.
- Alt text, named buttons, one `h1`, charset, viewport and a different title per language.
- Missing page returns 404 with a trilingual page.
- Only same-origin HTTPS requests, CSP present, no console errors; works with blocked `localStorage`.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
