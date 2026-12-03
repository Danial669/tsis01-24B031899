# Requirements baseline

Task T1. Source of truth for IDs: [`requirements.csv`](requirements.csv) (11 FR, 8 NFR, 14 US, 17 AC). Tests that check each AC are in [`tests.csv`](tests.csv).

## Target audience

| Audience | Why they visit | Language |
| --- | --- | --- |
| Course teacher and graders | Check the TSIS #01 work: content, languages, evidence | en, ru |
| KBTU classmates and friends | Learn who the author is and what he studied | kk, ru, en |
| Possible employers or internship contacts | Quick view of education, skills and contact | en, ru |
| Visitors on phones | Most people open personal links on a phone | kk, ru, en |

## User goals

1. Read the site in the language they prefer (Kazakh, Russian or English) without getting lost.
2. Quickly learn the author's university, major, school and completed subjects.
3. See what the author is interested in and what he is working on.
4. Contact the author without the author exposing private data.
5. Trust the site: no tracking, no private data, no broken links.

## Scope

In scope:

- One-page personal website with sections: intro, education, subjects, activities (interests), projects, plans, contact, privacy.
- Full Kazakh, Russian and English text for content, navigation, buttons, status messages and page metadata (title, description, `html lang`).
- Responsive layout for desktop and mobile; small, tasteful animations that respect `prefers-reduced-motion`.
- Published on InfinityFree free hosting with the free `*.freedev.app` subdomain over HTTPS.
- Source in a public GitHub repository with README, AGENTS.md, diagrams, tests, AI logs and licenses.

## Constraints

- Individual work; the site must be original (very similar sites fail the course).
- No paid hosting, domain or vibe-coding subscription (free tokens only).
- Static site: HTML, CSS, JavaScript. No back end is needed for this content.
- Deadline: 6 December 2026, 23:59 (UTC+5). Only the commit tagged `v1.0` and referenced in the form is graded.
- Public repository: no passwords, tokens, test logins or private data, also not in history.
- Required automated-check markers: `data-testid` on language buttons, `data-section` on content blocks, `html lang` switching, `alt` text, no horizontal scroll at 375 px, HTTPS only.

## Risks

| ID | Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- | --- |
| RK-01 | Kazakh or Russian text is wrong or awkward because AI drafted the translation | Medium | High (counts as incomplete) | Author reads kk and ru himself before release; short, simple sentences; same keys in all dictionaries (AC-09) |
| RK-02 | Private data leaks into the public repository or site | Low | High | Content classification in `02_content_privacy.md`; secret/phone scan in `tests/run-tests.js`; no photo or phone published |
| RK-03 | Hosting problems (InfinityFree downtime, bot-check page, slow propagation of subdomain) | Medium | Medium | Deploy early; test hosted URL in 3 languages; record limitations in `06_deployment.md` |
| RK-04 | Site looks like another student's site | Medium | High | Own dark terminal-style design and own text; no template used |
| RK-05 | Generated code contains unneeded or unsafe parts | Medium | Medium | Review of every file; no dependencies; CSP; agentic review in `05_ai_review.md` |
| RK-06 | Deadline pressure leads to untested release | Medium | High | 22 automated checks run from one command; manual test with another person planned before tag `v1.0` |
| RK-07 | False or inflated claims about skills | Low | High | Only subject names and one-line outcomes given by the author are published; no invented achievements |

## Exclusions

- No login, no private area, no forms, no comments, no database (an authentication feature without real access control would give no credit, so it is left out on purpose).
- No phone number, home address, grades, documents, student ID or private photos on the site.
- No photographs or information about other people.
- No analytics, cookies, external fonts, external scripts or CSS frameworks.
- No extra languages beyond kk, ru and en.

## Backlog and iterations

Priority uses MoSCoW through the `priority` column (high = must, medium = should, low = could).

| Rank | ID | Item | Priority | Iteration |
| --- | --- | --- | --- | --- |
| 1 | FR-01 | Three-language switching | high | 1 |
| 2 | FR-02, FR-03, FR-04 | Intro, education, subjects | high | 1 |
| 3 | FR-09, NFR-03 | Privacy statement, no private data | high | 1 |
| 4 | FR-10, NFR-01 | Navigation and mobile layout | high | 1 |
| 5 | FR-05, FR-07 | Interests and plans | medium | 1 |
| 6 | NFR-06 | Maintainable structure, README, AGENTS.md | medium | 1 |
| 7 | FR-08 | Contact with copy button | high | 2 |
| 8 | NFR-02 | Accessibility (alt, focus, contrast, skip link) | high | 2 |
| 9 | NFR-04, NFR-05 | Security headers/CSP, performance budget | high / medium | 2 |
| 10 | NFR-08 | Works with blocked storage | medium | 2 |
| 11 | FR-06 | Projects section | medium | 2 |
| 12 | FR-11 | Trilingual 404 page | low | 2 |
| 13 | NFR-07 | Cross-browser manual check | medium | 2 |

### Iteration 1: core content and language switching

Goal: a readable three-language page with all required sections, responsive, with privacy statement. Result: all `data-section` blocks, language buttons and the mobile menu exist and pass the checks for AC-01 to AC-09, AC-12 and AC-13.

### Iteration 2: quality and hardening

Goal: contact, accessibility, security, reliability and error handling. Result: copy button, skip link, contrast check, CSP and same-origin check, blocked-storage test, 404 page, `.htaccess`.

### What changed after teacher checkpoints

No teacher supervision checkpoint has taken place yet at the time of writing (3 December 2026). Nothing is reported here as changed because of a checkpoint. When a checkpoint happens, the author adds the date and the real feedback in `08_checkpoints.md` and updates this section.

### Open question

The group value for `submission.json` must be confirmed by the author (the group code, not the lecture time slot).
