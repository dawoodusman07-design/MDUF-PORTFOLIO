"""Build components/home/card-lines.css: line counts reserved in the home work cards.

The site font may arrive too late on a first visit; the fallback then stays for
that page view (app/fonts.ts, display "optional"). At some phone widths a text
block takes one line more in one font than in the other, so the card, and the
page below it, changed height with the font. This reserves the larger line count
as a min-height, so nothing is clipped.

Run it again after changing card text, card padding or card font sizes:
  npm run build && npx wrangler dev   (in another terminal)
  python3 scripts/build-card-lines.py [--base http://127.0.0.1:8787] [--check]
  npm run build
--check writes nothing and fails if any card still changes height.
Needs: pip install playwright (uses an installed Chrome/Chromium), and Arial or Liberation Sans.
"""
import argparse
import base64
import pathlib
import shutil

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "components" / "home" / "card-lines.css"
WIDTHS = range(320, 640)  # the carousel's phone layout ends at 639
FACES = "".join(
    f'@font-face{{font-family:"Lines Jakarta";font-weight:{w};src:url(data:font/woff2;base64,'
    f'{base64.b64encode((ROOT / "public" / "fonts" / f"plus-jakarta-sans-latin-{w}-normal.woff2").read_bytes()).decode()})}}'
    for w in (400, 500, 600, 700, 800)
)
FONTS = {"jakarta": '"Lines Jakarta"', "fallback": '"Jakarta Fallback"'}
MEASURE = """() => Object.fromEntries([...document.querySelectorAll('.hp-car [data-card]')].map(c => {
  const o = { height: c.offsetHeight };
  [...c.querySelector('.hp-card-body').children].forEach((e, i) => {
    const r = document.createRange(); r.selectNodeContents(e);
    if (e.tagName === 'UL') { o['tags' + (i + 1)] = e.offsetHeight; return; }
    o[i + 1] = Math.round(r.getBoundingClientRect().height / parseFloat(getComputedStyle(e).lineHeight));
  });
  const l = c.querySelector('.hp-card-links');
  o.links = l.offsetHeight;
  return [c.dataset.card, o];
}))"""


def measure(page, font, reserve):
    page.evaluate(
        """([font, reserve]) => { document.getElementById('lines-style')?.remove(); const s = document.createElement('style'); s.id = 'lines-style';
        s.textContent = `.hp-car *{font-family:${font}!important;transition:none!important}` + (reserve ? '' : '.hp-car .hp-card-body > *,.hp-car .hp-card-links{min-height:0!important}');
        document.head.append(s); }""",
        [font, reserve],
    )
    out = {}
    for w in WIDTHS:
        page.set_viewport_size({"width": w, "height": 800})
        page.evaluate("() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))")
        out[w] = page.evaluate(MEASURE)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base", default="http://127.0.0.1:8787")
    ap.add_argument("--chrome", default=shutil.which("google-chrome") or shutil.which("chromium"))
    ap.add_argument("--check", action="store_true")
    a = ap.parse_args()
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=a.chrome)
        page = b.new_page(viewport={"width": 390, "height": 800}, reduced_motion="reduce")
        page.goto(a.base + "/", wait_until="load")
        page.add_style_tag(content=FACES)
        page.evaluate("() => Promise.all([400,500,600,700,800].map(w => document.fonts.load(w + ' 16px Lines Jakarta')))")
        got = {k: measure(page, f, a.check) for k, f in FONTS.items()}
        b.close()

    if a.check:
        bad = [(w, c, got["jakarta"][w][c]["height"], got["fallback"][w][c]["height"]) for w in WIDTHS for c in got["jakarta"][w] if abs(got["jakarta"][w][c]["height"] - got["fallback"][w][c]["height"]) > 1]
        print(f"checked {len(WIDTHS)} widths, {len(got['jakarta'][320])} cards: {len(bad)} height changes {bad[:12]}")
        raise SystemExit(1 if bad else 0)

    runs = {}  # (card, block) -> [[from, to, value], ...]
    for w in WIDTHS:
        for card, blocks in got["jakarta"][w].items():
            for k, j in blocks.items():
                f = got["fallback"][w][card][k]
                # Up to 480px reserve every block: Android has no Arial, and its Roboto wraps to fewer lines still.
                if k == "height" or max(j, f) == 1 or (j == f and w > 480):
                    continue
                r = runs.setdefault((card, k), [])
                if r and r[-1][1] == w - 1 and r[-1][2] == max(j, f):
                    r[-1][1] = w
                else:
                    r.append([w, w, max(j, f)])
    media = {}
    for (card, k), rs in runs.items():
        px = k == "links" or k.startswith("tags")
        for lo, hi, n in rs:
            sel = f'.hp-car [data-card="{card}"] ' + (".hp-card-links" if k == "links" else f".hp-card-body > :nth-child({k.removeprefix('tags')})")
            media.setdefault((lo, hi), []).append(f"{sel}{{min-height:{n}{'px' if px else 'lh'}}}")
    css = "/* Generated by scripts/build-card-lines.py; do not edit by hand. Reserves the larger line count of\n   the site font and its fallback, so a card keeps its height whichever font shows. */\n"
    for (lo, hi), rules in sorted(media.items()):
        css += f"@media (min-width:{lo}px) and (max-width:{hi}.98px){{{''.join(rules)}}}\n"
    OUT.write_text(css, encoding="utf-8")
    print(f"Wrote {OUT.relative_to(ROOT)}: {sum(map(len, media.values()))} rules, {len(css)} bytes")


if __name__ == "__main__":
    main()
