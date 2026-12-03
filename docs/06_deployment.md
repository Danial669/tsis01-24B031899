# Deployment and launch

**Status on 2026-12-03: not deployed yet.** The fields below that depend on the hosting account, the public URL, the tag and the launch day can be filled only by the author after he has done those steps. Nothing is claimed as done before it is done.

## Hosting platforms (all must use HTTPS)

| Platform | Use | HTTPS | Status |
| --- | --- | --- | --- |
| InfinityFree free hosting, subdomain `<name>.freedev.app` | Public website (upload of `src/` into `htdocs`) | Must be checked: open the site with `https://` | Not created yet |
| GitHub (public repository `tsis01-24B031899`) | Source, history, tag `v1.0` | Yes (github.com) | Not created yet |
| Vibe coding / AI tool: Claude (claude.ai) | Generated the first version and the documents | Yes | Used on 2026-12-03 |

No paid host, domain or subscription is used.

## Public URL

`https://` *(fill in after the InfinityFree site exists)*

## Release tag

`v1.0` and the full 40-character commit SHA from `git rev-parse v1.0`: *(fill in after tagging)*

## Launch date

*(fill in)*

## Screenshots

To be saved after launch in `docs/evidence/`: `deployed-desktop-kk.png`, `deployed-desktop-ru.png`, `deployed-desktop-en.png`, `deployed-mobile-kk.png`, `deployed-mobile-ru.png`, `deployed-mobile-en.png`. The command `node tests/screenshots.js https://<site>/` creates the same set under the names `site-desktop-*.png` and `site-mobile-*.png`.

## Checks on hosted site

Run after upload. Tick only what was really done.

- [ ] `node tests/run-tests.js` with `BASE_URL=https://<site>` gives all PASS (writes `docs/tests-deployed.csv`)
- [ ] Address starts with `https://`, browser shows a valid certificate
- [ ] Opens in Kazakh, Russian and English on a computer; Kazakh letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) display correctly
- [ ] Opens in all three languages on a phone
- [ ] No cookies set by the host and no injected scripts or ads (answers review item R-15; if the host injects something, the CSP will block it and the console will show errors)
- [ ] A wrong address (for example `/abc`) shows the trilingual 404 page
- [ ] Only the contents of `src/` are in `htdocs`, and the default `index2.html` placeholder of the host is removed
- [ ] All links work; email link opens a mail program

## Hosting limitations

To be confirmed after deployment. Possible, to check: free hosting may show a browser-check page to automated visitors, may be slow or briefly unavailable, may not apply `.htaccess` headers, and gives no staging environment. Record what is really observed here.
