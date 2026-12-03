---
id: 4
date: 2026-12-03
tool: Claude (claude.ai agent session with file, shell and browser-test tools)
model: claude-sonnet-5-5 (configured model id; the serving model may differ)
stage: debugging
---
## Prompt summary

No new prompt from me. During testing and review the assistant found real defects, reproduced them with a small browser script, and fixed them. This exchange records the debugging work.

## Exact prompt

No separate prompt. The trigger was the failing or suspicious results of the test runs and the findings of the review in exchange-06. The only message I typed in this period was `продолжай` (16:33), which told the assistant to continue.

## Complete response

Debugging steps, in order:

1. **English labels in ru and kk.** Looking at the screenshot `docs/evidence/t01.png` the assistant saw that the small labels `01 / education` stayed English in the Russian version. It added seven `idx.*` keys to each language in `translations.js`, put `data-i18n="idx.*"` on the label elements, and extended tests T-01 and T-02 to fail on Latin labels. This was done before the first commit.

2. **Verification script for review findings** (real output):

```
ru 720 {"barScroll":898,"barClient":720,"toolsRight":898,"vw":720,"navRight":748,"toolsLeft":764}
ru 800 {"barScroll":898,"barClient":800,"toolsRight":898,"vw":800,...}
ru 900 {"barScroll":900,"barClient":900,"toolsRight":898,"vw":900,...}
kk 720 {"barScroll":851,"barClient":720,"toolsRight":851,"vw":720,...}
en 720 {"barScroll":804,"barClient":720,"toolsRight":804,"vw":720,...}
en 1000 {"barScroll":960,"barClient":960,"toolsRight":964,...}
focused lang-kk
after RU click on ?lang=kk then reload -> kk
term-out white-space normal
```

Reading: at 720 px the Russian language buttons end at x=898, outside the 720 px window, so they are unreachable; the page had `overflow-x: hidden`, which hid the problem from the scroll test. A reload after choosing RU on `?lang=kk` goes back to Kazakh. The terminal lines use `white-space: normal`. The focus ring screenshot (`focus.png`, temporary) showed the ring cut at the edge of the button group.

3. **Fixes** (commit `b3435e4`): inline navigation only from 1040 px; `overflow-x: hidden` removed; `outline-offset: -3px` for language buttons; URL updated with `history.replaceState` on click; Escape returns focus to the menu button; `white-space: pre-wrap` for terminal output.

4. **Two defects in the tests themselves**, found when the new tests ran: T-20 (Escape test) failed with a click timeout because it ran at desktop width where the menu button is hidden; T-27 (secret scan) failed because it matched the word "secrets" inside `requirements.csv`. The assistant set the mobile viewport for T-20 and rewrote the scan to look for secret-like values, then re-ran all 27 tests: 27 PASS.

## Output used

All three fixes to the site and both fixes to the tests, kept in `b3435e4`.

## Problems found

- A passing test can be wrong: the no-scroll test passed because the page hid overflow.
- Visual inspection found something the tests did not look for (untranslated labels).
- Tests need debugging too (two test defects).

## Changes made

Site: `src/css/style.css`, `src/js/app.js`, `src/js/translations.js`, `src/index.html`, `src/404.html`, `src/.htaccess`. Tests: `tests/run-tests.js`. Documented in `docs/04_testing.md` as DF-01 to DF-07.

## Verification sources

The reproduction script above, the new tests T-18 to T-22 and T-27 (all PASS in the final run) and the screenshots in `docs/evidence/`.
