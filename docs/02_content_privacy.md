# Content, privacy and ethics

Task T2.

## Content inventory (kk, ru, en)

Every item exists in all three languages as a key in `src/js/translations.js` (72 keys per language, checked by AC-09).

| # | Item | kk | ru | en | Source | Owner | License |
| --- | --- | --- | --- | --- | --- | --- | --- |
| C-01 | Name, role, introduction | yes | yes | yes | Written by the author's input, drafted with AI | Author | Own text |
| C-02 | University, school of study, major | yes | yes | yes | Author's input | Author | Own text |
| C-03 | Previous school and city | yes | yes | yes | Author's input | Author | Own text |
| C-04 | 6 completed subjects with one-line outcome | yes | yes | yes | Author's input (subject names and outcomes) | Author | Own text |
| C-05 | Interests: gaming, music, anime, sport | yes | yes | yes | Author's input | Author | Own text |
| C-06 | Project "University system" | yes | yes | yes | Author's input | Author | Own text |
| C-07 | Future plan | yes | yes | yes | Author's input | Author | Own text |
| C-08 | Contact text and email | yes | yes | yes | Author's input | Author | Own text |
| C-09 | Privacy statement | yes | yes | yes | Drafted with AI from the project rules | Author | Own text |
| C-10 | Navigation labels, buttons, copy confirmation, ARIA labels, page title and description | yes | yes | yes | Drafted with AI | Author | Own text |
| C-11 | Monogram graphic `assets/monogram.svg` | n/a | n/a | n/a (alt text in 3 languages) | Drawn as SVG code with AI | Author | Own work |
| C-12 | Favicon `assets/favicon.svg` | n/a | n/a | n/a | Drawn as SVG code with AI | Author | Own work |
| C-13 | Fonts | n/a | n/a | n/a | System font stack of the visitor's device, nothing downloaded | n/a | n/a |

No photograph, icon pack, certificate, screenshot or third-party component is used. See `LICENSES.md`.

## Public / private / omitted

| Detail | Class | Decision |
| --- | --- | --- |
| Full name (Daniyal Mukhtarbek) | Public | Shown on the site |
| University, school, major | Public | Shown |
| Previous school and city (Shymkent) | Public | Shown; city only, no street address |
| Completed subject names and outcomes | Public | Shown; no grades |
| Interests (gaming, music, anime, sport) | Public | Shown |
| Project name and one-line description | Public | Shown; no link because it is not public |
| Email address | Public | Shown on purpose as the contact method |
| Student ID (24B031899) | Private | Only in the repository name, `submission.json` and the course form, never on the site pages |
| Group / schedule slot | Private | Only in `submission.json` and the form |
| Grades, transcripts, certificates, ID documents | Omitted | Not collected and not published |
| Phone number, home address | Omitted | Not collected and not published |
| Photographs of the author or other people | Omitted | None used |
| Information about other people | Omitted | None published |

The repository name `tsis01-24B031899` contains the student ID because the course requires it. The author accepts this.

## Permissions

- No information or photograph about another person is published, so no permission from third parties is needed.
- The author gave the facts for every public item himself (conversation of 3 December 2026) and decides what is public.
- If a friend, teammate or photo is added later, written or chat permission from that person must be recorded here first.

## Risk assessment: oversharing, copyright, false claims, bias, account security

| Risk | What could go wrong | Control | Status |
| --- | --- | --- | --- |
| Oversharing | Phone, address, grades or ID appear on the public site or in git history | Classification table above; secret and phone scan in `tests/run-tests.js` (T-22); no photo; review before each push | Controlled |
| Copyright | Reused photos, icons or fonts without a license | Nothing reused; own SVG graphics; system fonts; `LICENSES.md` states this | Controlled |
| False claims | AI invents achievements or skills; mistranslation changes the meaning | Only author-provided facts published; no achievements section content invented; the author must read kk and ru text before release | **Open until the author reviews translations** |
| Bias in generated text | AI text may stereotype, flatter or use an unnatural tone, and may be weaker in Kazakh than in English or Russian | Short factual sentences; no adjectives about the author's talent; review of Kazakh by the author | Open until review |
| Account security | Leak of GitHub, InfinityFree or email credentials; weak password; credentials in repository | Strong unique passwords and 2FA on GitHub (author's action); no credentials in files; FTP/hosting passwords never committed; email shown is a contact address, not a login | Author actions pending |
| Spam | Public email may receive spam | Accepted risk; address is plain text, not collected by a form; can be changed later | Accepted |

## Contact method

An email link (`mailto:`) and a Copy button in the Contact section. No form, no phone number, no address, no messaging account. This gives visitors a clear way to write without the site storing anything about them.
