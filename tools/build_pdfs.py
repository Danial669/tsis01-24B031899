"""Builds submission/01_Report.pdf and submission/03_AI_Evidence.pdf from the Markdown sources.
Usage: python3 tools/build_pdfs.py   (needs: pip install markdown playwright; playwright install chromium)
The PDFs contain exactly the text of the .md/.csv files, so rebuild them after every change."""
import pathlib, re, markdown
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
CSS = """
@page { size: A4; margin: 18mm 16mm; }
body { font: 10.5pt/1.5 'DejaVu Sans', 'Noto Sans', Arial, sans-serif; color: #111; }
h1 { font-size: 20pt; border-bottom: 2px solid #222; padding-bottom: 4px; page-break-before: always; }
h1.first, h1.nobreak { page-break-before: avoid; }
h2 { font-size: 14pt; margin-top: 18px; } h3 { font-size: 11.5pt; } h4 { font-size: 10.5pt; }
table { border-collapse: collapse; width: 100%; margin: 8px 0; font-size: 8.5pt; }
th, td { border: 1px solid #999; padding: 3px 5px; vertical-align: top; overflow-wrap: anywhere; }
th { background: #eee; }
code, pre { font-family: 'DejaVu Sans Mono', Consolas, monospace; font-size: 8pt; }
pre { background: #f4f4f4; border: 1px solid #ddd; padding: 6px; white-space: pre-wrap; overflow-wrap: anywhere; }
img { max-width: 100%; max-height: 230mm; display: block; margin: 8px auto; }
.cover { text-align: center; margin-top: 60mm; page-break-after: always; }
.cover h1 { border: 0; page-break-before: avoid; font-size: 26pt; }
.small { color: #444; font-size: 9pt; }
"""
def md2html(text, base):
    return markdown.markdown(text, extensions=['tables', 'fenced_code', 'sane_lists'])

def strip_front(t):
    return re.sub(r'^---\n.*?\n---\n', '', t, flags=re.S)

def fix_images(html, subdir):
    return re.sub(r'src="(?!http|file|data)([^"]+)"', lambda m: f'src="file://{(ROOT/subdir/m.group(1)).as_posix()}"', html)

def render(html_body, out):
    html = f"<!doctype html><html lang='en'><head><meta charset='utf-8'><style>{CSS}</style></head><body>{html_body}</body></html>"
    tmp = ROOT / 'tools' / '_tmp.html'
    tmp.write_text(html, encoding='utf8')
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page()
        pg.goto('file://' + tmp.as_posix()); pg.pdf(path=str(out), format='A4', print_background=True,
            display_header_footer=True, header_template='<span></span>',
            footer_template="<div style='font-size:8px;width:100%;text-align:center;color:#555'><span class='pageNumber'></span> / <span class='totalPages'></span></div>",
            margin={'top': '18mm', 'bottom': '18mm', 'left': '16mm', 'right': '16mm'})
        b.close()
    tmp.unlink()

def csv_as_md(path, title):
    import csv
    rows = list(csv.reader(open(path, encoding='utf8')))
    out = f"# {title}\n\n| " + " | ".join(rows[0]) + " |\n| " + " | ".join('---' for _ in rows[0]) + " |\n"
    for r in rows[1:]:
        out += "| " + " | ".join(c.replace('|', '\\|').replace('\n', ' ') for c in r) + " |\n"
    return out

sub = {}
import json
sub_json = json.load(open(ROOT / 'submission.json', encoding='utf8'))

# ---- Report
cover = f"""<div class='cover'><h1>TSIS #01 Report</h1><h2>Vibe-coded personal website (kk / ru / en)</h2>
<p><b>{sub_json['full_name']}</b><br>Student ID {sub_json['student_id']}<br>KBTU, Information Systems<br>Software Engineering, December 2026</p>
<p class='small'>Site: {sub_json['site_url']}<br>Repository: {sub_json['repo_url']}<br>Release tag: {sub_json['release_tag']}<br>AI tool: {sub_json['vibe_platform']}</p>
<p class='small'>This report is built from the Markdown and CSV files in the repository and says the same thing. Items marked as pending are real steps that have not been done yet.</p></div>"""
parts = [cover]
order = [('docs/01_requirements.md', 'docs'), ('docs/02_content_privacy.md', 'docs'), ('docs/03_design.md', 'docs'),
         ('docs/04_testing.md', 'docs'), ('docs/05_ai_review.md', 'docs'), ('docs/06_deployment.md', 'docs'),
         ('docs/07_reflection.md', 'docs'), ('docs/08_checkpoints.md', 'docs')]
for f, base in order:
    t = (ROOT / f).read_text(encoding='utf8')
    parts.append(fix_images(md2html(t, base), base))
    if f.endswith('01_requirements.md'):
        parts.append(md2html(csv_as_md(ROOT/'docs/requirements.csv', 'Appendix A. requirements.csv'), base))
# evidence appendix
ev = "# Appendix B. Evidence screenshots\n\nCaptured by `tests/screenshots.js` from the local version on 2026-12-03.\n\n"
for name, cap in [('site-desktop-en', 'Desktop, English'), ('site-desktop-ru', 'Desktop, Russian'), ('site-desktop-kk', 'Desktop, Kazakh'),
                  ('site-mobile-en', 'Mobile 375 px, English'), ('site-mobile-ru', 'Mobile 375 px, Russian'), ('site-mobile-kk', 'Mobile 375 px, Kazakh'),
                  ('site-mobile-menu-open-kk', 'Mobile menu open, Kazakh')]:
    ev += f"### {cap}\n\n![{cap}](evidence/{name}.png)\n\n"
parts.append(fix_images(md2html(ev, 'docs'), 'docs'))
parts.append(md2html(csv_as_md(ROOT/'docs/tests.csv', 'Appendix C. tests.csv (raw)'), 'docs'))
(ROOT/'submission').mkdir(exist_ok=True)
render('\n'.join(parts), ROOT / 'submission' / '01_Report.pdf')

# ---- AI evidence
cover2 = f"""<div class='cover'><h1>AI Evidence</h1><h2>Exact prompts, complete responses and evaluation</h2>
<p><b>{sub_json['full_name']}</b> · {sub_json['student_id']}</p>
<p class='small'>Tool: {sub_json['vibe_platform']}. Six exchanges of 2026-12-03: planning, implementation, testing, debugging, refactoring, review. Built from <code>ai/exchange-01.md</code> to <code>exchange-06.md</code> and <code>docs/05_ai_review.md</code>.</p>
<p class='small'>Honest note: the author typed four short messages in the session. In the stages testing, debugging and refactoring no separate prompt was typed; the assistant acted on the standing task, and each file says so. The review prompt was written by the assistant for a read-only review agent.</p></div>"""
parts2 = [cover2]
for i in range(1, 7):
    t = strip_front((ROOT / f'ai/exchange-0{i}.md').read_text(encoding='utf8'))
    front = re.match(r'^---\n(.*?)\n---\n', (ROOT / f'ai/exchange-0{i}.md').read_text(encoding='utf8'), re.S).group(1)
    meta = dict(l.split(': ', 1) for l in front.splitlines() if ': ' in l)
    head = f"# Exchange {i}: {meta.get('stage')}\n\n*Date {meta.get('date')} · Tool: {meta.get('tool')} · Model: {meta.get('model')}*\n\n"
    parts2.append(md2html(head + t, 'ai'))
parts2.append(md2html((ROOT/'docs/05_ai_review.md').read_text(encoding='utf8').replace('# AI workflow and agentic review', '# Evaluation: agentic review decisions', 1), 'docs'))
render('\n'.join(parts2), ROOT / 'submission' / '03_AI_Evidence.pdf')
print('ok')
