---
id: 6
date: 2026-12-03
tool: Claude (claude.ai agent session; review run by a read-only sub-agent)
model: claude-sonnet-5-5 (configured model id for the session; the sub-agent's exact model is not shown to me)
stage: review
---
## Prompt summary

The assistant started a separate read-only review agent and asked it to review the website source against the requirements, security, accessibility, maintainability and Kazakh/Russian text correctness, with the repository map and constraints as context.

## Exact prompt

Sent by the assistant on my behalf (I approved the work by asking for the whole assignment to be done):

```
You are reviewing a small static personal website (HTML/CSS/vanilla JS, no build step) in /home/claude/tsis01-24B031899. Do NOT modify any files; this is a read-only review.

Context (context engineering):
- Requirements are in docs/requirements.csv (FR-xx functional, NFR-xx non-functional, US-xx user stories, AC-xx Given/When/Then acceptance criteria). Read it first.
- Repository map: src/index.html (page, 8 sections with data-section), src/js/translations.js (window.I18N with kk/ru/en dictionaries), src/js/app.js (language switching, mobile menu, copy-email, scroll reveal), src/css/style.css, src/404.html, src/.htaccess, src/assets/*.svg, tests/run-tests.js (Playwright checks).
- Constraints: site must support Kazakh, Russian, English; html lang must change with the language; data-testid="lang-kk|lang-ru|lang-en" on language buttons, data-testid="menu" on the mobile menu button; data-section values intro, education, subjects, activities, projects, plans, contact, privacy; no horizontal scrolling at 375 px; every image has alt text; HTTPS only, no external resources; public repository so no secrets or private data (no phone number, address, grades); hosted on InfinityFree (Apache, static files only).

Review the code in src/ against: (1) requirements/acceptance criteria, (2) security and privacy, (3) accessibility (WCAG 2.1 AA), (4) maintainability and unused or placeholder code, (5) correctness of the Kazakh and Russian text (grammar, terminology, consistency with English).

Report as a numbered list. For each finding give: severity (high/medium/low), file and line, what is wrong, a concrete failure scenario, and a suggested fix. Only report things you are confident about after reading the actual code; say "not verified" for anything you are guessing. Also list anything you checked and found fine, in one line each. Keep the whole report under 700 words.
```

## Complete response

Complete report returned by the review agent (verbatim):

```
Review of src/ (read-only, nothing modified). I read every file in src/ and docs/requirements.csv. I did not render the site in a browser, so layout findings are code-based estimates.

**Findings**

1. **Medium: header nav likely overflows between 720 and about 950 px.** In `css/style.css` lines 392-395, the 720px breakpoint turns the nav into a row inside a non-wrapping flex bar. The nav links are mono at 13px with 10px side padding. The Russian labels (Образование … Конфиденциальность, about 68 characters) plus brand and the three language buttons come to roughly 900 px. Kazakh is similar (about 860 px). The language buttons could be pushed off-screen on a small tablet or a narrow window. `body{overflow-x:hidden}` (line 249) hides the scrollbar, so a scrollWidth test would still pass. This is an estimate and not rendered. Fix: raise the nav breakpoint to about 1000px, or add `flex-wrap:wrap` or smaller padding. Also remove `overflow-x:hidden` so real overflow shows up.

2. **Medium: focus ring on language buttons is clipped (WCAG 2.4.7).** `.lang` has `overflow:hidden` (style.css line 281). The global 3px outline with 3px offset (line 254) falls outside the button and is cut off. Fix: `.lang-btn:focus-visible{outline-offset:-3px}`.

3. **Medium: Kazakh "activities" is mistranslated.** translations.js line 55 uses "Қызығушылықтар мен қызметтер". "Қызметтер" means services or jobs, not hobbies. Fix: "Қызығушылықтар мен әуестіктер". Line 56 "не істегенді ұнатамын" is awkward. Better: "немен айналысқанды ұнатамын".

4. **Medium (not verified): Kazakh surname spelling.** Lines 11, 25, 75 use "Мухтарбек", which is the Russian spelling. Kazakh orthography would be "Мұхтарбек". Confirm with the owner.

5. **Low: the 404 page has no CSP.** `404.html` lines 1-8 lack the CSP meta that `index.html` has. NFR-04 and AC-16 are met only for the home page. Also, `.htaccess` sends no CSP header, no `frame-ancestors` (meta CSP cannot set it) and no HTTPS redirect or HSTS. NFR-04 "HTTPS only" depends on host settings. Fix: add `Content-Security-Policy` and `X-Frame-Options` headers in `.htaccess`, plus the meta tag in `404.html`.

6. **Low: language from a `?lang=` URL overrides the user's choice on reload.** `pickInitialLang` (app.js lines 219-227) checks the URL before storage. Selecting RU on `?lang=kk` stores RU, but a reload returns to Kazakh. The URL is never updated, so "shareable" (US-04) only works if the user types the parameter. Fix: call `history.replaceState` with `?lang=` in `applyLanguage`.

7. **Low: brand link fails WCAG 2.5.3 (label in name).** `index.html` line 21 has the visible text ">_ dm" but `aria-label="Daniyal Mukhtarbek"`. The label is also not translated. Fix: drop the aria-label and use a visually hidden translated name, or include "dm" in the label.

8. **Low: language buttons are announced as bare "KK", "RU", "EN".** There is no full name such as Қазақша or Русский. Fix: add a `title` attribute or a visually hidden span.

9. **Low: pressing Escape in the open mobile menu loses focus.** `app.js` lines 293-295 close the menu while focus is inside the hidden nav. Fix: move focus back to the menu button.

10. **Low: double spaces in the terminal lines collapse.** `intro.term2` ("gaming  music…") and the Kazakh and Russian versions use double spaces. HTML collapses them to one space. Fix: add `white-space:pre-wrap` to `.term-out`.

11. **Low: `img-src ... data:` in the CSP (`index.html` line 6) is unused.** Remove `data:`.

12. **Low: terminology and style in the Russian and Kazakh text.**
    - Russian `plans.text` uses "IT" in Latin letters, while `subjects.s5.name` uses "ИТ-". Choose one.
    - Kazakh `subjects.s3.text` keeps "Front end / back end" in Latin, while Russian uses "фронтендом / бэкендом".
    - Russian `contact.text` "на электронную почту" is better as "по электронной почте".
    - Kazakh `privacy.text` "тек мен жариялауды өзім таңдаған" is redundant. Better: "тек өзім жариялауды таңдаған".
    - Kazakh "формалар" is better as "пішіндер".

13. **Low: the Object-Oriented Programming blurb "Writing clean code" does not describe the subject.** This is a FR-04 accuracy issue. Mention classes and inheritance instead. The same problem applies in all three languages.

14. **Low: English text is duplicated in `index.html` and the `en` dictionary in `translations.js`.** This is intentional for NFR-08, but the two copies can drift. A test comparing them would catch that.

15. **Low (not verified): the free host may break the CSP and no-cookie claims.** InfinityFree may inject scripts or set a cookie. That would hit AC-13 and AC-16 and the privacy text "no cookies". Check the live site.

16. **Low: the privacy section lists published data but omits the city (Shymkent).** The school name and city are published in the education section. Add them to `privacy.text`.

**Checked and fine**
- All 8 `data-section` values exist, and `data-testid` is set on `lang-*` and `menu`.
- The kk, ru and en dictionaries have identical key sets (72 each), and there are 6 subjects with descriptions.
- The code uses `textContent`, with no `innerHTML`, `eval` or external requests.
- The CSP covers `script-src`, `style-src`, `base-uri` and `form-action`.
- `localStorage` access is wrapped in try/catch, and the copy fallback gives a message.
- The page has one h1, a sensible heading order, a skip link, landmarks, and `aria-pressed` and `aria-expanded` states.
- Alt text is translated.
- Contrast is high: the muted colour is about 7:1 or better on the dark surface.
- Touch targets are 44px or larger, and `prefers-reduced-motion` is respected.
- The reveal animation has a 3-second safety net.
- `html` lang, title and meta description change with the language.
- There are no phone number, address or grades, and no unused CSS selectors.
- `.htaccess` is safe and has `-Indexes`.
```

## Output used

Findings R-01, R-02, R-03, R-09, R-10, R-11, R-14 as proposed; R-05, R-06, R-07 and R-12 in a modified form; R-15 as a deployment check. Rejected: R-04, R-08, R-13, R-16. Decisions, reasons and evidence for all 16 items are in `docs/05_ai_review.md`.

## Problems found

- The agent said it had not rendered the page, and its line numbers for the CSS and JS files are wrong (it cited lines beyond the end of the files). A finding about layout was a guess; it turned out to be correct only because I tested it in a browser.
- One recommendation contradicts another (R-08 versus R-07).
- The review agent is the same kind of model that wrote the code, so it can share the same blind spots; it was not run in a fresh browser session with real devices.

## Changes made

Commit `b3435e4`; see exchange-04 and exchange-05.

## Verification sources

A browser reproduction script (exchange-04), tests T-18 to T-22 and T-27, screenshots in `docs/evidence/`, WCAG 2.1 success criteria 2.4.7 and 2.5.3 (names used by the agent; the effect was checked in the browser, not by reading the standard).
