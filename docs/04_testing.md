# Testing, security and quality

Task T6. Every number below comes from a real run of `tests/run-tests.js` on 2026-12-03 (Chromium 158 via Playwright, local static server of `src/`). Raw rows: [`tests.csv`](tests.csv); screenshots: [`evidence/`](evidence/).

## Automated checks

Command: `npm install` then `npm test` (or `node tests/run-tests.js`). Result of the last run: **27 tests, 27 PASS, 0 FAIL**.

What is **not** covered by these results:

- Only Chromium was available when the tests were run. Firefox and Safari are **not tested** (NFR-07 stays open until the author checks them by hand).
- The tests ran against a local Node server, not against InfinityFree. HTTP headers from `.htaccess`, real HTTPS and the real 404 handling are checked only after deployment. The same script can be run against the public site with `BASE_URL=https://<site> node tests/run-tests.js`; it writes `docs/tests-deployed.csv` and nothing is claimed here until that has been done.
- The 404 test checks `404.html` and status code from the local server, not Apache's `ErrorDocument`.

### Requirements traceability (every AC to tests)

| AC | Parent US | Requirement (FR/NFR) | Tests | Result |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | FR-01 | T-01 | PASS |
| AC-02 | US-02 | FR-01 | T-02 | PASS |
| AC-03 | US-03 | FR-01 | T-03 | PASS |
| AC-04 | US-04 | FR-01 | T-04, T-19 | PASS |
| AC-05 | US-04 | FR-01 | T-05 | PASS |
| AC-06 | US-05 | FR-10 | T-06 | PASS |
| AC-07 | US-05 | FR-10 | T-07, T-20 | PASS |
| AC-08 | US-06 | FR-03 | T-08 | PASS |
| AC-09 | US-07 | FR-04 | T-09 | PASS |
| AC-10 | US-08 | FR-08 | T-10 | PASS |
| AC-11 | US-08 | FR-08 | T-11 | PASS |
| AC-12 | US-09 | NFR-01 | T-12, T-18 | PASS |
| AC-13 | US-10 | FR-09 | T-13 | PASS |
| AC-14 | US-11 | NFR-02 | T-14 | PASS |
| AC-15 | US-12 | FR-11 | T-15 | PASS |
| AC-16 | US-13 | NFR-04 | T-16 | PASS |
| AC-17 | US-14 | NFR-08 | T-17 | PASS |

### All executed tests

| Test | AC | Category | Result | What was observed |
| --- | --- | --- | --- | --- |
| T-01 | AC-01 | language | PASS | lang=ru; h1="Даниял Мухтарбек"; h2="Образование"; English leftovers: none |
| T-02 | AC-02 | language | PASS | lang=kk; h2="Білім"; Kazakh letters present: true; Latin section labels: 0 |
| T-03 | AC-03 | language | PASS | lang=en; h2="Education"; EN aria-pressed=true |
| T-04 | AC-04 | language | PASS | after reload lang=ru; h2="Образование" |
| T-05 | AC-05 | language | PASS | lang=kk; title="Даниял Мухтарбек — жеке сайт" |
| T-06 | AC-06 | navigation | PASS | sections found: 8/8; nav links: 7; not scrolled into view: none |
| T-07 | AC-07 | navigation | PASS | menu button visible=true; nav hidden at start=true; opens=true (aria-expanded=true); closes after link tap=true |
| T-08 | AC-08 | content | PASS | kk:ok, ru:ok, en:ok |
| T-09 | AC-09 | content | PASS | kk:6 cards, ru:6 cards, en:6 cards; identical keys in all dictionaries: 72 keys |
| T-10 | AC-10 | links | PASS | href=mailto:muhtarbekdanial@gmail.com |
| T-11 | AC-11 | forms | PASS | status="Скопировано"; clipboard="muhtarbekdanial@gmail.com" |
| T-12 | AC-12 | responsive | PASS | kk: scrollWidth 375 / clientWidth 375; ru: scrollWidth 375 / clientWidth 375; en: scrollWidth 375 / clientWidth 375 |
| T-13 | AC-13 | privacy | PASS | kk:ok, ru:ok, en:ok; phone-like number found: false; cookies set: 0 |
| T-14 | AC-14 | accessibility | PASS | images with alt: 1/1 ok=true; buttons named ok=true; h1=1; charset=true; viewport=true; distinct titles=3 |
| T-15 | AC-15 | error-handling | PASS | status=404; link home href=/; has ru/kk/en text=true |
| T-16 | AC-16 | security | PASS | requests=5; foreign=0; insecure foreign=0; console errors=0; CSP meta=true |
| T-17 | AC-17 | error-handling | PASS | lang=ru; page errors=0 |
| T-18 | AC-12 | responsive | PASS | 27 width/language combinations checked (320 to 1280 px); problems: none |
| T-19 | AC-04 | language | PASS | after reload lang=ru; url ends with ?lang=ru |
| T-20 | AC-07 | accessibility | PASS | menu closed=true; focused element data-testid=menu |
| T-21 | - | content | PASS | 64 elements compared (app.js blocked); differences: none |
| T-22 | - | accessibility | PASS | outline 3px, offset -3px (negative offset keeps the ring inside the overflow-hidden group) |
| T-23 | - | links | PASS | 5 references checked; broken: none |
| T-24 | - | performance | PASS | total 40.1 KB for 6 files |
| T-25 | - | accessibility | PASS | focused element class="skip", top=8px |
| T-26 | - | accessibility | PASS | text 16.5, muted 7.9, mutedSurface 7.4, accent 15.6, btn 15.2 |
| T-27 | - | security | PASS | 39 files scanned; findings: none |

## Manual user testing

**Status: not yet performed.** At the time of writing (3 December 2026) no other person has tested the site, so no manual result is reported. The course requires at least one other person. Plan:

| Item | Plan |
| --- | --- |
| Tester | One person other than the author (classmate or family member), name and relation recorded below |
| Devices | One phone and one computer, at least one not owned by the author |
| Tasks | 1) Find the university and major. 2) Switch to Kazakh, then Russian, then English. 3) Open the menu on the phone and go to Contact. 4) Copy the email address. 5) Say whether any text is wrong or confusing in kk, ru, en |
| Record | Date, tester, device and browser, what happened, defects, screenshot if useful |

| Date | Tester (first name, relation) | Device / browser | Task results | Defects found | Fixed in commit |
| --- | --- | --- | --- | --- | --- |
| *to be filled by the author after the session* | | | | | |

## Defects and corrections

| ID | Found by | Defect | Evidence | Correction | Commit |
| --- | --- | --- | --- | --- | --- |
| DF-01 | Visual check of screenshot `t01.png` by the AI agent | Section labels such as `01 / education` stayed English in ru and kk | `docs/evidence/t01.png` | `idx.*` keys added in all three dictionaries; tests T-01 and T-02 now check for Latin labels | 22e9620 (the fix was made before the first commit, so the git history does not show the broken state); test checks added in b3435e4 |
| DF-02 | Agentic review, then confirmed in a browser | Between 720 and 899 px the language buttons were pushed outside the window (right edge 898 px in a 720 px window) and hidden by `overflow-x: hidden`; the earlier no-scroll test could not see it | `docs/evidence/t18.png`, test T-18 | Inline navigation only from 1040 px, `overflow-x: hidden` removed | b3435e4 |
| DF-03 | Agentic review, confirmed in a screenshot | Focus ring of language buttons clipped by `overflow: hidden` | test T-22 | `outline-offset: -3px` for `.lang-btn:focus-visible` | b3435e4 |
| DF-04 | Agentic review, confirmed by test run | `?lang=kk` in the address overrode the user's later choice after reload | test T-19 | Address bar updated with `history.replaceState` on click | b3435e4 |
| DF-05 | Agentic review | After Escape the focus stayed inside the hidden menu | test T-20 | Focus returns to the menu button | b3435e4 |
| DF-06 | Agentic review | Kazakh heading used `қызметтер` (services) instead of hobbies | review item R-03 | Replaced with `әуестіктер`; author must still read the Kazakh text | b3435e4 |
| DF-07 | Test run | Test T-20 (first version) ran at desktop width where the menu button is hidden; test T-27 (first version) matched the word "secrets" in `requirements.csv` | `tests.csv` fix column | Both tests rewritten (test defects, not site defects) | b3435e4 |

## HTTPS, input validation, secrets, authentication, failure handling, backup

| Area | What is done | Evidence | Open |
| --- | --- | --- | --- |
| HTTPS | No `http://` URL anywhere in `src/`; all requests are same-origin; CSP `default-src 'self'`; `.htaccess` has no redirect (to avoid redirect loops) | T-16, T-27 | Hosted site must be opened with `https://` and checked after upload; InfinityFree provides the certificate |
| Input validation | The site has no forms and no text inputs. The only input is the `?lang=` parameter, which is accepted only if it is exactly `kk`, `ru` or `en` (`pickInitialLang`). Text is written with `textContent`, never `innerHTML`, so URL data cannot inject markup | T-05, code review | None |
| Secrets | No credentials in the repository. `.gitignore` excludes `.env`. Pattern scan of all text files for key=value secrets, private-key headers and token prefixes | T-27 | Author must never commit FTP or hosting passwords, also not later |
| Authentication | None, by design (D-04): public content only, no private area | `03_design.md` | None |
| Failure handling | Blocked `localStorage` (T-17), missing translation key falls back to English, English text in HTML if JavaScript fails (T-21), custom 404 page (T-15), copy button reports failure in the current language | T-15, T-17, T-21 | Real behavior of Apache 404 after deployment |
| Backup | Source is in git with a tag `v1.0`, pushed to GitHub; a zip of `src/` is exported with each release; the hosting copy is always re-uploadable from `src/` | git history | Author should download a copy of `htdocs` before each upload |
