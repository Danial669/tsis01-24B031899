---
id: 5
date: 2026-12-03
tool: Claude (claude.ai agent session with file, shell and browser-test tools)
model: claude-sonnet-5-5 (configured model id; the serving model may differ)
stage: refactoring
---
## Prompt summary

No new prompt from me. After the review the assistant restructured parts of the code: CSS breakpoints, language handling in `app.js`, accessibility details and wording in the dictionary.

## Exact prompt

No separate prompt; I only typed `продолжай` (16:33). The refactoring followed the decisions in `docs/05_ai_review.md`.

## Complete response

The complete change set of the refactoring is the following diff of the site code (commit `b3435e4`, files under `src/` only; the tests were also changed in that commit and are in `tests/run-tests.js`):

```diff
commit b3435e4b453a1110abc19210376b866656d98dc6
Author: Daniyal Mukhtarbek <24B031899@users.noreply.github.com>
Date:   Thu Dec 3 16:35:32 2026 +0500

    Fix tablet header overflow, focus ring, Escape focus, URL lang sync; wording fixes from review; 27 tests

diff --git a/src/.htaccess b/src/.htaccess
index d448613..7424752 100644
--- a/src/.htaccess
+++ b/src/.htaccess
@@ -3,5 +3,6 @@ ErrorDocument 404 /404.html
 Options -Indexes
 <IfModule mod_headers.c>
   Header always set X-Content-Type-Options "nosniff"
+  Header always set X-Frame-Options "SAMEORIGIN"
   Header always set Referrer-Policy "strict-origin-when-cross-origin"
 </IfModule>
diff --git a/src/404.html b/src/404.html
index bd559ba..6a5848d 100644
--- a/src/404.html
+++ b/src/404.html
@@ -4,6 +4,7 @@
   <meta charset="utf-8">
   <meta name="viewport" content="width=device-width, initial-scale=1">
   <title>404 — Page not found / Бет табылмады / Страница не найдена</title>
+  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self'; style-src 'self'; script-src 'self'; base-uri 'none'; form-action 'none'">
   <meta name="robots" content="noindex">
   <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
   <link rel="stylesheet" href="/css/style.css">
diff --git a/src/css/style.css b/src/css/style.css
index d09d241..f8600aa 100644
--- a/src/css/style.css
+++ b/src/css/style.css
@@ -21,7 +21,6 @@ body {
   background: var(--bg);
   color: var(--text);
   font: 1rem/1.65 var(--sans);
-  overflow-x: hidden;
 }
 img { max-width: 100%; height: auto; }
 a { color: var(--accent); text-underline-offset: 3px; }
@@ -60,6 +59,7 @@ a:hover { text-decoration-thickness: 2px; }
   border: 0; padding: 0 12px; min-width: 44px; min-height: 44px; cursor: pointer;
 }
 .lang-btn + .lang-btn { border-left: 1px solid var(--border); }
+.lang-btn:focus-visible { outline-offset: -3px; }
 .lang-btn:hover { color: var(--text); background: var(--surface-2); }
 .lang-btn[aria-pressed="true"] { background: var(--accent); color: var(--accent-ink); }
 
@@ -118,7 +118,7 @@ h1 { font-size: clamp(2rem, 8vw, 3.25rem); line-height: 1.1; margin: 0 0 12px; l
 }
 .term p { margin: 0; overflow-wrap: anywhere; }
 .term .prompt { color: var(--accent); }
-.term-out { color: var(--muted); }
+.term-out { color: var(--muted); white-space: pre-wrap; }
 .cursor { display: inline-block; width: 8px; height: 1em; background: var(--accent); vertical-align: text-bottom; animation: blink 1.1s steps(1) infinite; }
 @keyframes blink { 50% { opacity: 0; } }
 @keyframes line-in { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
@@ -165,10 +165,6 @@ h3 { font-size: 1.0625rem; line-height: 1.3; margin: 0 0 8px; overflow-wrap: any
 .notfound p { margin: 0; color: var(--muted); }
 
 @media (min-width: 720px) {
-  .menu-btn { display: none; }
-  .nav { display: flex; position: static; flex-direction: row; gap: 4px; background: transparent; border: 0; padding: 0; }
-  .nav a { border: 0; padding: 0 10px; display: inline-flex; align-items: center; font-size: 0.8125rem; }
-  .bar { gap: 16px; }
   .hero { padding: 72px 0 40px; }
   .hero-grid { grid-template-columns: 1.2fr 1fr; gap: 40px; }
   .grid.two { grid-template-columns: 1fr 1fr; }
@@ -176,6 +172,14 @@ h3 { font-size: 1.0625rem; line-height: 1.3; margin: 0 0 8px; overflow-wrap: any
   .block { padding: 64px 0; }
 }
 
+/* The inline navigation needs about 960 px in Russian, so the menu button stays until 1040 px. */
+@media (min-width: 1040px) {
+  .menu-btn { display: none; }
+  .nav { display: flex; position: static; flex-direction: row; gap: 4px; background: transparent; border: 0; padding: 0; }
+  .nav a { border: 0; padding: 0 10px; display: inline-flex; align-items: center; font-size: 0.8125rem; }
+  .bar { gap: 16px; }
+}
+
 @media (prefers-reduced-motion: reduce) {
   html { scroll-behavior: auto; }
   *, *::before, *::after { animation: none !important; transition: none !important; }
diff --git a/src/index.html b/src/index.html
index 8283af7..604c439 100644
--- a/src/index.html
+++ b/src/index.html
@@ -3,7 +3,7 @@
 <head>
   <meta charset="utf-8">
   <meta name="viewport" content="width=device-width, initial-scale=1">
-  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; base-uri 'none'; form-action 'none'">
+  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self'; style-src 'self'; script-src 'self'; base-uri 'none'; form-action 'none'">
   <title>Daniyal Mukhtarbek — personal website</title>
   <meta name="description" content="Daniyal Mukhtarbek is an Information Systems student at KBTU. Education, subjects, interests, projects, plans and contact.">
   <meta name="color-scheme" content="dark">
@@ -18,7 +18,7 @@
 
   <header class="site-header">
     <div class="bar">
-      <a class="brand" href="#intro" aria-label="Daniyal Mukhtarbek">
+      <a class="brand" href="#intro" aria-label="dm, Daniyal Mukhtarbek">
         <span class="brand-mark" aria-hidden="true">&gt;_</span><span class="brand-name">dm</span>
       </a>
 
diff --git a/src/js/app.js b/src/js/app.js
index 6e9e559..3304c0a 100644
--- a/src/js/app.js
+++ b/src/js/app.js
@@ -68,7 +68,14 @@
   function initLanguage() {
     Array.prototype.forEach.call(document.querySelectorAll('.lang-btn'), function (btn) {
       btn.addEventListener('click', function () {
-        applyLanguage(btn.getAttribute('data-lang'), true);
+        var chosen = btn.getAttribute('data-lang');
+        applyLanguage(chosen, true);
+        // Keep the address bar in step with the choice, so a reload or a shared link matches what is shown.
+        try {
+          var url = new URL(window.location.href);
+          url.searchParams.set('lang', chosen);
+          window.history.replaceState(null, '', url.toString());
+        } catch (e) { /* ignore */ }
       });
     });
     applyLanguage(pickInitialLang(), false);
@@ -89,7 +96,10 @@
       if (event.target && event.target.tagName === 'A') { setOpen(false); }
     });
     document.addEventListener('keydown', function (event) {
-      if (event.key === 'Escape') { setOpen(false); }
+      if (event.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
+        setOpen(false);
+        btn.focus();
+      }
     });
   }
 
diff --git a/src/js/translations.js b/src/js/translations.js
index fb993d0..4f82fcf 100644
--- a/src/js/translations.js
+++ b/src/js/translations.js
@@ -52,8 +52,8 @@ window.I18N = {
     "subjects.s5.text": "Желілердің негіздерін үйрену.",
     "subjects.s6.name": "Объектіге бағытталған бағдарламалау",
     "subjects.s6.text": "Таза код жазу.",
-    "activities.title": "Қызығушылықтар мен қызметтер",
-    "activities.sub": "Бос уақытымда не істегенді ұнатамын.",
+    "activities.title": "Қызығушылықтар мен әуестіктер",
+    "activities.sub": "Бос уақытымда немен айналысқанды ұнатамын.",
     "activities.gaming": "Ойындар",
     "activities.music": "Музыка",
     "activities.anime": "Аниме",
@@ -71,7 +71,7 @@ window.I18N = {
     "contact.copied": "Көшірілді",
     "contact.failed": "Көшіру мүмкін болмады, поштаны қолмен көшіріңіз",
     "privacy.title": "Құпиялылық",
-    "privacy.text": "Бұл сайтта тек мен жариялауды өзім таңдаған ақпарат бар: аты-жөнім, оқуым, мектебім, қызығушылықтарым және электрондық поштам. Телефон нөмірін, үй мекенжайын, бағаларды және құжаттарды жарияламаймын. Сайтта cookie, трекерлер және формалар жоқ. Таңдалған тіл тек сіздің браузеріңізде сақталады.",
+    "privacy.text": "Бұл сайтта тек өзім жариялауды таңдаған ақпарат бар: аты-жөнім, оқуым, мектебім, қызығушылықтарым және электрондық поштам. Телефон нөмірін, үй мекенжайын, бағаларды және құжаттарды жарияламаймын. Сайтта cookie, трекерлер және формалар жоқ. Таңдалған тіл тек сіздің браузеріңізде сақталады.",
     "footer.text": "© 2026 Даниял Мухтарбек. Сайт жасанды интеллект көмегімен жасалды, автор тексерген."
   },
   ru: {
@@ -138,9 +138,9 @@ window.I18N = {
     "projects.p1.text": "Университетская информационная система, аналог портала WSP КБТУ.",
     "projects.p1.link": "Публичной ссылки нет.",
     "plans.title": "Планы на будущее",
-    "plans.text": "После окончания университета я планирую работать в сфере IT.",
+    "plans.text": "После окончания университета я планирую работать в сфере ИТ.",
     "contact.title": "Контакты",
-    "contact.text": "Вы можете написать мне на электронную почту:",
+    "contact.text": "Вы можете написать мне по электронной почте:",
     "contact.copy": "Копировать",
     "contact.copied": "Скопировано",
     "contact.failed": "Не удалось скопировать, скопируйте адрес вручную",
```

## Output used

All hunks above. Main structural changes: the navigation rules moved from the 720 px media query into a separate 1040 px query with a comment explaining why; the click handler for language buttons now also keeps the URL in step; the Escape handler only acts when the menu is open.

## Problems found

- Code comments and the CSS now say why 1040 px is used, but the number is based on the longest Russian labels measured at 720 to 1000 px, not on a formula; adding a longer label may need a new measurement (test T-18 would then fail).
- English text still exists twice (HTML and dictionary); the new test T-21 guards the copy instead of removing the duplication, which is intentional for the no-JavaScript fallback.

## Changes made

Everything in the diff. Nothing else was refactored; I did not rewrite the code into modules because the site is small and a build step would add risk.

## Verification sources

Full test run after the change: 27 PASS (`docs/tests.csv`), and the browser reproduction script from exchange-04.
