// Builds submission/05_presentation.pptx. Usage: node tools/build_pptx.js
const path = require('path');
const pptxgen = require('pptxgenjs');
const SKILL = process.env.PPTX_SKILL_DIR;
const ROOT = path.resolve(__dirname, '..');
const img = (p) => path.join(ROOT, p);

const THEME = { name: 'DM Terminal', headFontFace: 'Calibri', bodyFontFace: 'Calibri',
  colors: { dk1: '0B0D10', lt1: 'FFFFFF', dk2: '12161B', lt2: 'E6EDF3', accent1: '7CFFB2', accent2: '5BC0EB', accent3: 'F2C14E', accent4: 'FF7F7F', accent5: '9AA7B4', accent6: '232B36', hlink: '7CFFB2', folHlink: '9AA7B4' } };
const BG = '0B0D10', SURF = '12161B', LINE = '232B36', TXT = 'E6EDF3', MUTED = '9AA7B4', ACC = '7CFFB2', INK = '06130C';

const pres = new pptxgen();
pres.layout = 'LAYOUT_WIDE';
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
pres.title = 'TSIS #01: vibe-coded personal website'; pres.author = 'Mukhtarbek Daniyal';
pres.defineSlideMaster({ title: 'DARK', background: { color: BG },
  objects: [{ placeholder: { options: { name: 'title', type: 'title', x: 0.7, y: 0.45, w: 11.9, h: 0.9, fontSize: 36, bold: true, color: TXT, fontFace: 'Calibri', margin: 0, valign: 'top', align: 'left' }, text: '' } }],
  slideNumber: { x: 12.3, y: 7.0, w: 0.6, h: 0.3, color: MUTED, fontSize: 10, fontFace: 'Calibri' } });
const slide = (title, notes) => { const s = pres.addSlide({ masterName: 'DARK' }); if (title) s.addText(title, { placeholder: 'title' }); if (notes) s.addNotes(notes); return s; };
const card = (s, x, y, w, h, name) => s.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: 0.12, fill: { color: SURF }, line: { color: LINE, width: 1 }, objectName: name || 'card' });
const T = (s, text, o) => s.addText(text, Object.assign({ isTextBox: true, margin: 0, fontFace: 'Calibri', color: TXT, fontSize: 16, valign: 'top' }, o));

// 1 title
let s = pres.addSlide({ masterName: 'DARK' });
T(s, '>_ dm', { x: 0.7, y: 0.6, w: 3, h: 0.5, fontFace: 'Courier New', fontSize: 20, color: ACC, bold: true });
T(s, 'Vibe-coded personal website', { x: 0.7, y: 2.2, w: 8, h: 1.6, fontSize: 48, bold: true });
T(s, 'Kazakh · Russian · English, built with AI and checked like engineering work', { x: 0.7, y: 3.9, w: 7.4, h: 0.9, fontSize: 20, color: MUTED });
T(s, 'Mukhtarbek Daniyal · 24B031899\nKBTU, Information Systems · TSIS #01, December 2026', { x: 0.7, y: 5.6, w: 8, h: 0.8, fontSize: 16, color: TXT });
s.addImage({ path: img('docs/evidence/site-mobile-menu-open-kk.png'), x: 9.6, y: 0.9, w: 2.9, h: 5.15, altText: 'Screenshot of the website on a phone with the menu open, in Kazakh' });
s.addNotes('Introduce the project: a trilingual personal site, built with an AI assistant and documented as a traceable engineering process.');

// 2 goal
s = slide('What I built and why');
const goals = [['3 languages', 'kk, ru, en on every view, html lang changes with the language'], ['8 sections', 'intro, education, subjects, interests, projects, plans, contact, privacy'], ['0 trackers', 'no cookies, no forms, no login, no private data'], ['Free & public', 'InfinityFree hosting over HTTPS, public GitHub repository']];
goals.forEach((g, i) => { const x = 0.7 + (i % 2) * 6.1, y = 1.8 + Math.floor(i / 2) * 2.4; card(s, x, y, 5.8, 2.1, 'goal-card'); T(s, g[0], { x: x + 0.35, y: y + 0.3, w: 5.1, h: 0.7, fontSize: 30, bold: true, color: ACC }); T(s, g[1], { x: x + 0.35, y: y + 1.1, w: 5.1, h: 0.8, fontSize: 16, color: TXT }); });
s.addNotes('The brief: original personal site, three languages, desktop and mobile, with evidence from requirements to launch.');

// 3 history
s = slide('Development history');
const steps = [['T1', 'Requirements', '11 FR, 8 NFR, 14 stories, 17 criteria, backlog in 2 iterations'], ['T2', 'Content and privacy', 'public/private/omitted table, 5 risks'], ['T3', 'Design', 'sitemap, wireframes, sequence and component diagrams, 4 decisions'], ['T4/5', 'Build and languages', 'plain HTML/CSS/JS, one dictionary with 72 keys per language'], ['T6', 'Testing', '27 automated checks, every criterion covered'], ['T7', 'AI review', '16 findings: 8 accepted, 4 corrected, 4 rejected'], ['T8', 'Launch', 'pending: hosting, tag v1.0, manual test, checkpoints']];
steps.forEach((r, i) => { const y = 1.55 + i * 0.77; const pend = i === 6;
  s.addShape(pres.ShapeType.ellipse, { x: 0.7, y, w: 0.62, h: 0.62, fill: { color: pend ? SURF : ACC }, line: { color: ACC, width: 1.5 }, objectName: 'step-dot' });
  T(s, r[0], { x: 0.7, y: y + 0.17, w: 0.62, h: 0.3, fontSize: 12, bold: true, align: 'center', color: pend ? ACC : INK });
  T(s, r[1], { x: 1.6, y: y + 0.12, w: 3.2, h: 0.4, fontSize: 18, bold: true });
  T(s, r[2], { x: 4.9, y: y + 0.14, w: 7.8, h: 0.4, fontSize: 16, color: MUTED }); });
s.addNotes('Real order of work. The launch step is honestly marked pending: hosting, tag, manual test with another person and teacher checkpoints are not done yet.');

// 4 features + screenshot
s = slide('Key features');
s.addImage({ path: img('docs/evidence/t03.png'), x: 0.7, y: 1.6, w: 4.2, h: 2.625, altText: 'Screenshot of the top of the website in English on a desktop' });
T(s, 'Dark terminal-style design, one mint accent, system fonts', { x: 0.7, y: 4.45, w: 4.2, h: 0.9, fontSize: 14, color: MUTED });
const feats = [['Instant language switch', 'kk / ru / en buttons in the header; choice remembered; ?lang= links'], ['Phone-first layout', 'works from 320 px; menu button below 1040 px; no horizontal scroll'], ['Accessible', 'skip link, focus rings, alt text, contrast at least 7:1 for body text'], ['Safe by design', 'CSP, same-origin only, text set with textContent, works with blocked storage']];
feats.forEach((f, i) => { const y = 1.6 + i * 1.35; card(s, 5.1, y, 7.5, 1.2, 'feature-card'); T(s, f[0], { x: 5.4, y: y + 0.17, w: 7, h: 0.4, fontSize: 20, bold: true, color: ACC }); T(s, f[1], { x: 5.4, y: y + 0.65, w: 7, h: 0.45, fontSize: 15, color: TXT }); });
s.addNotes('Show the site live if possible: switch language, open menu on a phone, press Copy.');

// 5 architecture
s = slide('Architecture: static and dependency-free');
s.addImage({ path: img('docs/diagrams/component.png'), x: 0.7, y: 1.5, w: 8.2, h: 3.0, altText: 'Component diagram: index.html uses style.css, translations.js and app.js; app.js uses localStorage' });
T(s, [{ text: 'Content', options: { bold: true, color: ACC, breakLine: true } }, { text: 'translations.js: all text in 3 languages', options: { breakLine: true } }, { text: 'Behavior', options: { bold: true, color: ACC, breakLine: true } }, { text: 'app.js: language, menu, copy, reveal', options: { breakLine: true } }, { text: 'Presentation', options: { bold: true, color: ACC, breakLine: true } }, { text: 'style.css: tokens and components', options: {} }], { x: 9.3, y: 1.5, w: 3.4, h: 3.2, fontSize: 16, paraSpaceAfter: 6 });
card(s, 0.7, 4.9, 5.9, 1.9, 'decision-card'); T(s, 'D-02 One dictionary file', { x: 1.0, y: 5.05, w: 5.3, h: 0.4, fontSize: 18, bold: true, color: ACC }); T(s, 'Instant switch, one place to check key parity. Trade-off: text depends on JavaScript, English fallback stays in HTML.', { x: 1.0, y: 5.55, w: 5.3, h: 1.1, fontSize: 14 });
card(s, 6.8, 4.9, 5.8, 1.9, 'decision-card'); T(s, 'D-03 No framework', { x: 7.1, y: 5.05, w: 5.2, h: 0.4, fontSize: 18, bold: true, color: ACC }); T(s, 'About 40 KB in total, nothing to license, strict CSP possible. Trade-off: more hand-written CSS.', { x: 7.1, y: 5.55, w: 5.2, h: 1.1, fontSize: 14 });
s.addNotes('Four documented design decisions; two shown here: one page vs several, one dictionary vs per-language pages, no framework, no login.');

// 6 numbers
s = slide('Quality evidence');
const stats = [['27', 'automated browser checks, all PASS'], ['17', 'acceptance criteria, each with a test'], ['72', 'text keys, identical in kk, ru, en'], ['40 KB', 'whole site, no external requests']];
stats.forEach((x, i) => { const px = 0.7 + i * 3.05; card(s, px, 1.7, 2.85, 2.9, 'stat-card'); T(s, x[0], { x: px + 0.2, y: 2.0, w: 2.45, h: 1.1, fontSize: 54, bold: true, color: ACC, align: 'left' }); T(s, x[1], { x: px + 0.25, y: 3.3, w: 2.4, h: 1.0, fontSize: 16 }); });
T(s, 'Results are written by the test script itself from what it observed. Chromium only; Firefox, Safari and the hosted site are still to be tested.', { x: 0.7, y: 5.1, w: 11.5, h: 1.0, fontSize: 18, color: MUTED });
s.addNotes('All numbers come from docs/tests.csv and src/js/translations.js. Be explicit about what is not covered.');

// 7 challenges
s = slide('Challenges and what they taught me');
const ch = [['Untranslated labels', 'Found by looking at a screenshot: "01 / education" stayed English in ru and kk. Tests did not look for it. Fix and a new check.'], ['A passing test that was wrong', 'Language buttons were pushed off screen at 720 to 899 px; overflow-x: hidden hid it from my no-scroll test. Fixed breakpoint, removed the rule, added a width sweep.'], ['Tests have bugs too', 'A menu test ran at desktop width and a secret scan matched the word "secrets". Both rewritten.']];
ch.forEach((c, i) => { const y = 1.6 + i * 1.75; card(s, 0.7, y, 11.9, 1.55, 'challenge-card'); T(s, c[0], { x: 1.0, y: y + 0.18, w: 11.3, h: 0.4, fontSize: 20, bold: true, color: ACC }); T(s, c[1], { x: 1.0, y: y + 0.68, w: 11.3, h: 0.8, fontSize: 15 }); });
s.addNotes('These are real defects recorded in docs/04_testing.md as DF-01 to DF-07.');

// 8 AI review chart
s = slide('Agentic review: I checked every finding');
s.addChart(pres.charts.DOUGHNUT, [{ name: 'Decisions', labels: ['Accepted', 'Corrected', 'Rejected'], values: [8, 4, 4] }], { x: 0.7, y: 1.6, w: 5.2, h: 5.0, holeSize: 55, chartColors: [ACC, '5BC0EB', 'F2C14E'], showLegend: true, legendPos: 'b', legendColor: TXT, legendFontSize: 14, legendFontFace: 'Calibri', showPercent: false, showValue: true, dataLabelColor: BG, dataLabelFontSize: 16, dataLabelFontBold: true, showTitle: false });
T(s, [{ text: '16 findings from a read-only review agent', options: { bold: true, color: ACC, breakLine: true } }, { text: 'Its line numbers were wrong and it had not rendered the page, so I reproduced the layout claims in a browser first.', options: { breakLine: true } }, { text: 'Accepted: tablet header overflow, clipped focus ring, wrong Kazakh word.', options: { breakLine: true } }, { text: 'Rejected: adding course content I never wrote (would be an invented claim).', options: {} }], { x: 6.5, y: 1.7, w: 6.1, h: 4.5, fontSize: 18, paraSpaceAfter: 12 });
s.addNotes('Doughnut: 8 accepted, 4 corrected, 4 rejected. Details and reasons in docs/05_ai_review.md.');

// 9 status
s = slide('Honest status and next steps');
card(s, 0.7, 1.6, 5.9, 4.9, 'status-card'); T(s, 'Done', { x: 1.0, y: 1.8, w: 5.3, h: 0.5, fontSize: 24, bold: true, color: ACC });
T(s, ['Site, tests, diagrams, documents', 'AI log of 6 exchanges and review', 'Report and AI evidence PDFs', 'Git history with commits grouped by task'].map((t, i, a) => ({ text: t, options: { bullet: true, breakLine: i < a.length - 1 } })), { x: 1.0, y: 2.5, w: 5.3, h: 3.6, fontSize: 18, paraSpaceAfter: 10 });
card(s, 6.8, 1.6, 5.8, 4.9, 'status-card'); T(s, 'Still to do', { x: 7.1, y: 1.8, w: 5.2, h: 0.5, fontSize: 24, bold: true, color: 'F2C14E' });
T(s, ['Deploy to InfinityFree over HTTPS', 'Re-run tests on the public URL', 'Manual test with another person', 'Teacher checkpoints, tag v1.0, form'].map((t, i, a) => ({ text: t, options: { bullet: true, breakLine: i < a.length - 1 } })), { x: 7.1, y: 2.5, w: 5.2, h: 3.6, fontSize: 18, paraSpaceAfter: 10 });
s.addNotes('Update this slide after launch with the public URL and the final commit SHA.');

(async () => {
  const out = path.join(ROOT, 'submission', '05_presentation.pptx');
  await pres.writeFile({ fileName: out });
  if (SKILL) { const { applyTheme } = require(path.join(SKILL, 'scripts/apply_theme.js')); await applyTheme(out, THEME); }
  console.log('written', out);
})();
