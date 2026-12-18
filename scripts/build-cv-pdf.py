"""Build public/cv/Muhammad-Dawood-Usman-Farooq-CV.pdf from the /cv/ page.

The PDF uses the exact <article class="cv-sheet"> markup of the built /cv/ page
(out/cv/index.html, from components/cv/cv-page.tsx) and the shared stylesheet
components/cv/cv-sheet.css, so the page and the PDF never drift. Run `npm run build` first.
Text is real, selectable text (Chrome print-to-PDF), not a screenshot.

Usage:  python3 scripts/build-cv-pdf.py [--chrome /path/to/chrome]
Needs:  pip install playwright  (uses an installed Chrome/Chromium)
"""
import argparse
import pathlib
import re
import shutil
import tempfile

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
SRC = ROOT / "out" / "cv" / "index.html"
OUT = PUBLIC / "cv" / "Muhammad-Dawood-Usman-Farooq-CV.pdf"

FONT_WEIGHTS = (400, 600, 700, 800)


def build_html() -> str:
    page = SRC.read_text(encoding="utf-8")
    m = re.search(r'<article class="cv-sheet">.*?</article>\s*(?=</div>)', page, re.S)
    if not m:
        raise SystemExit("cv-sheet article not found in out/cv/index.html (run npm run build first)")
    sheet = m.group(0)
    fonts = "\n".join(
        f'@font-face{{font-family:"Plus Jakarta Sans";font-weight:{w};font-style:normal;'
        f'src:url("{(PUBLIC / "fonts" / f"plus-jakarta-sans-latin-{w}-normal.woff2").as_uri()}") format("woff2")}}'
        for w in FONT_WEIGHTS
    )
    css = (ROOT / "components" / "cv" / "cv-sheet.css").read_text(encoding="utf-8")
    return f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>Muhammad Dawood Usman Farooq - CV</title>
<meta name="author" content="Muhammad Dawood Usman Farooq">
<style>{fonts}
html,body{{margin:0;background:#fff}}
{css}</style></head>
<body><main class="cv-section"><div class="container">{sheet}</div></main></body></html>"""


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--chrome", default=shutil.which("google-chrome") or shutil.which("chromium"))
    args = ap.parse_args()
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=args.chrome)
        page = browser.new_page()
        with tempfile.TemporaryDirectory() as tmp:
            html_file = pathlib.Path(tmp) / "cv.html"
            html_file.write_text(build_html(), encoding="utf-8")
            page.goto(html_file.as_uri(), wait_until="networkidle")
        page.emulate_media(media="print")
        page.evaluate("document.fonts.ready")
        page.pdf(path=str(OUT), format="A4", prefer_css_page_size=True, print_background=True)
        browser.close()
    print(f"Wrote {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
