# TSIS #01 personal website

Personal website of a KBTU student in Kazakh, Russian and English, built with an AI coding assistant and documented as an engineering process (requirements, design, code, tests, review, launch).

## Student

- Student ID: 24B031899
- Name: Mukhtarbek Daniyal
- University: Kazakh-British Technical University (KBTU), School of Information Technology and Engineering, Information Systems
- Course: Software Engineering, TSIS #01

## Links

- Website (HTTPS): https://din.infinityfree.me/
- Repository: `https://github.com/Danial669/tsis01-24B031899`
- Release: tag `v1.0`
- Vibe coding platform: Claude (claude.ai), see `submission/02_Source.txt`

## Scope

One-page, three-language personal site: intro, education, completed subjects, interests, project, future plans, contact (email) and privacy statement. Dark technical-minimal design, responsive from 320 px to desktop, accessible (alt text, skip link, focus styles, contrast checked), no cookies, no trackers, no forms, no login. Published for free on InfinityFree. Out of scope: authentication, private area, photos of other people, grades or documents.

## How to run

The site is static, no build step.

```bash
# view the site locally
cd src
python3 -m http.server 8000      # then open http://localhost:8000

# run the automated checks (Node 18+ and Chromium via Playwright)
npm install
npx playwright install chromium
npm test                         # 27 checks, writes docs/tests.csv and docs/evidence/*.png

# check the deployed site
BASE_URL=https://<your-subdomain>.freedev.app npm test   # writes docs/tests-deployed.csv

# regenerate screenshots
npm run shots
```

Deployment: upload the **contents** of `src/` (not the folder itself) into `htdocs` of the InfinityFree account through the File Manager or FTP, and remove the host's default placeholder page.

## Repository map

```
README.md, AGENTS.md, LICENSES.md, submission.json
src/                 website exactly as uploaded to htdocs
  index.html         the page (8 sections with data-section)
  css/style.css      design tokens, layout, components
  js/translations.js all texts in kk, ru, en
  js/app.js          language switching, menu, copy email, reveal
  404.html, .htaccess, assets/
tests/               run-tests.js (27 checks), screenshots.js
docs/                01_requirements ... 08_checkpoints, requirements.csv, tests.csv,
                     diagrams/ (.mmd, .svg + PNG), evidence/ (screenshots, first prompt and output)
ai/                  exchange-01.md ... exchange-06.md (real AI exchanges)
submission/          01_Report.pdf, 02_Source.txt, 03_AI_Evidence.pdf, 04_Demo.txt, 05_presentation.pptx
```

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.

## December 5 redesign
The live site uses src/index.html, src/kk.html, src/ru.html, src/style.css and src/language.js. Previous implementation and test artifacts remain in the repository history for evidence. See docs/04_testing.md for hosted verification.
