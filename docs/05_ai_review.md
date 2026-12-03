# AI workflow and agentic review

Task T7. Full prompts and responses are in [`../ai/`](../ai/) (exchange-01 to exchange-06) and in `submission/03_AI_Evidence.pdf`.

## Context given to the agent

The review was run on 2026-12-03 by a separate read-only AI agent (a sub-agent of the Claude session, same model family as the builder, so it is not an independent second opinion). The exact prompt is in `ai/exchange-06.md`. Context engineering instead of a vague "review my code":

- Requirements: the agent was told to read `docs/requirements.csv` first (FR, NFR, US, AC).
- Repository map: every file under `src/` and `tests/run-tests.js`, with its role.
- Constraints: three languages, `html lang` switching, the `data-testid` and `data-section` markers, 375 px, alt text, HTTPS only, no secrets, InfinityFree (Apache, static).
- Review lenses: requirements, security and privacy, accessibility (WCAG 2.1 AA), maintainability, correctness of Kazakh and Russian text.
- Output rules: severity, file and line, failure scenario, suggested fix, "not verified" for guesses, and a list of what was checked and found fine.

The agent said it did not render the page. Its line numbers were wrong for the CSS and JS files (it cited lines beyond the end of the files), so every finding was re-checked by the author's side in a real browser or against the code before a decision was made.

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Header navigation overflows between 720 and about 950 px, so language buttons can be pushed off screen; raise the breakpoint and remove `overflow-x: hidden` | accepted | Reproduced: at 720 px the language buttons ended at x=898, outside the window, and `overflow-x: hidden` hid it. My earlier no-scroll test could not detect this. Breakpoint for the inline menu moved to 1040 px | b3435e4, `src/css/style.css`, test T-18 |
| R-02 | Focus ring on language buttons is clipped by `overflow: hidden` | accepted | Confirmed in a screenshot of the focused KK button: the ring was cut at the edge | b3435e4, `src/css/style.css`, test T-22 |
| R-03 | Kazakh "қызметтер" (services) is wrong for activities; use "әуестіктер" and improve the subtitle | accepted | Dictionary meaning checked; "әуестік" means hobby. The author still has to read the Kazakh text | b3435e4, `src/js/translations.js` keys `activities.title`, `activities.sub` |
| R-04 | Kazakh spelling of the surname should be "Мұхтарбек" | rejected | Not verified by the agent. The name is the author's legal spelling and is not changed without his confirmation; the Russian spelling "Мухтарбек" is used in kk and ru for now. Open question for the author | `src/js/translations.js` key `intro.name` |
| R-05 | 404 page has no CSP; add CSP and X-Frame-Options headers, an HTTPS redirect and HSTS | corrected | Meta CSP added to `404.html` and `X-Frame-Options: SAMEORIGIN` added to `.htaccess`. The HTTPS redirect and HSTS were left out on purpose: redirect rules behind the free host's proxy can create redirect loops and cannot be tested locally | b3435e4, `src/404.html`, `src/.htaccess` |
| R-06 | `?lang=` in the URL overrides the visitor's later choice after reload; update the URL | corrected | Problem reproduced (RU clicked on `?lang=kk`, reload returned kk). The agent proposed rewriting the URL on every language application; I update it only on a user click so the first load does not rewrite the address | b3435e4, `src/js/app.js`, test T-19 |
| R-07 | Brand link accessible name "Daniyal Mukhtarbek" does not contain the visible text "dm" (WCAG 2.5.3) | corrected | The agent suggested a hidden translated span. A name is not translated, so I kept one label and made it contain the visible text: "dm, Daniyal Mukhtarbek" | b3435e4, `src/index.html` |
| R-08 | Language buttons should have full names (Қазақша, Русский, English) | rejected | An `aria-label` different from the visible "KK" would break the same label-in-name rule as R-07. Buttons already carry the `lang` attribute and sit in a group labelled "Language"; keeping the visible code is also required by the course markers | `src/index.html` (lang buttons) |
| R-09 | After Escape closes the mobile menu, return focus to the menu button | accepted | Reproduced by reading the code: focus stayed on a link inside the hidden menu | b3435e4, `src/js/app.js`, test T-20 |
| R-10 | Double spaces in the terminal lines collapse in HTML | accepted | Confirmed: computed `white-space` was `normal`. Set to `pre-wrap` | b3435e4, `src/css/style.css` |
| R-11 | Remove unused `data:` from the CSP `img-src` | accepted | No data: image is used; narrower policy | b3435e4, `src/index.html` |
| R-12 | Wording in ru and kk: "ИТ" vs "IT", "по электронной почте", redundant kk phrase in the privacy text, "пішіндер" for forms, Latin "Front end" in kk | corrected | Three Russian/Kazakh wording changes accepted. "пішіндер" and the kk technical terms were not changed: I cannot confirm them and the author must decide as a Kazakh speaker | b3435e4, `src/js/translations.js` |
| R-13 | "Writing clean code" does not describe Object-Oriented Programming; mention classes and inheritance | rejected | The one-line outcomes are the author's own words. Adding course content the author did not state would be an invented claim. The author may extend the text himself | `src/js/translations.js` keys `subjects.s6.*`, `02_content_privacy.md` |
| R-14 | English text exists twice (HTML and dictionary) and can drift; add a test | accepted | Cheap safeguard for the no-JavaScript fallback; 64 elements compared | b3435e4, test T-21 |
| R-15 | The free host may inject scripts or cookies, which would break the CSP and "no cookies" claims | accepted | Cannot be known before deployment. Added to the hosted-site checks that must pass before tag `v1.0` | `docs/06_deployment.md` |
| R-16 | Privacy text should mention the city (Shymkent) | rejected | The city is part of the school information and the text already says "school"; no separate private detail is added | `src/js/translations.js` key `privacy.text` |

Totals: 8 accepted, 4 corrected, 4 rejected (requirement: at least 3 accepted, 1 corrected, 1 rejected).

## Verification notes

- Items R-01, R-02, R-06 and R-10 were reproduced with a script in a real browser before any change.
- The review found no problems with: `data-section` and `data-testid` markers, dictionary key parity (72 keys each), `textContent` instead of `innerHTML`, `localStorage` in try/catch, one `h1`, skip link, landmarks, contrast, touch target size, reduced motion. Tests T-09, T-14, T-17, T-22 and T-26 confirm part of this independently.
- AI limits seen: wrong line numbers, a layout claim made without rendering, a Kazakh spelling claim it marked "not verified", and advice that conflicts with another of its own rules (R-08 versus R-07).
