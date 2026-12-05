# Testing and quality — redesign

The original Claude test results in tests.csv apply to the earlier design and are retained as historical evidence. The following checks were executed against the live redesign on 5 December 2026 in the ChatGPT in-app browser.

| Check | Observed result |
|---|---|
| HTTPS English home | PASS; title and introduction loaded |
| Kazakh switch | PASS; lang=kk, localized title, six subjects |
| Russian switch | PASS; lang=ru, localized title, six subjects |
| English switch | PASS; lang=en, six subjects |
| English 375px | PASS; scrollWidth=375, all navigation links in viewport |
| Kazakh 375px | PASS; scrollWidth=375, all navigation links in viewport |
| Russian 375px | PASS; scrollWidth=375, all navigation links in viewport |
| Contact navigation | PASS; hash=#contact, contact visible |
| Email link | PASS; mailto address matched |
| Language switch at contact | PASS; hash preserved on English page |
| 404 page | PASS; trilingual title and three home links |
| Missing URL | PASS; showed the custom 404 heading; HTTP status not independently captured |

Screenshots were visually captured during testing. Independent user testing, other browsers and full revised acceptance-criteria mapping remain outstanding. The new design uses language-specific documents and wrapped mobile navigation; old query-language, localStorage and copy-button tests are no longer applicable to this implementation.
