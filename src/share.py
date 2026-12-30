"""Give every thesis its own link, with its own preview card.

andrew-ngai.github.io/t/<id>/ carries that thesis's title, hook and card image, so pasting it into LinkedIn, iMessage
or Slack shows the thesis rather than the home page. People who click it land on the thesis itself.

Run after build.py whenever a thesis is added or its headline changes:
    python3 src/share.py
It renders the cards in Google Chrome through Playwright for Python (pip install playwright)."""
import html, json, os, pathlib, re, shutil, tempfile

from playwright.sync_api import sync_playwright

SRC = pathlib.Path(__file__).resolve().parent
OUT = SRC.parent
SITE = "https://andrew-ngai.github.io"
CHROME = os.environ.get("CHROME", "/usr/bin/google-chrome")
CARDS = "http://cards.local/"

head = (SRC / "head.html").read_text()
icon = re.search(r'<link rel="icon" href="[^"]+">', head).group(0)

PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | Andrew Ngai</title>
<meta name="description" content="{hook}">
<meta name="theme-color" content="#07101d">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Andrew Ngai">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{hook}">
<link rel="canonical" href="{site}/t/{id}/">
<meta property="og:url" content="{site}/t/{id}/">
<meta property="og:image" content="{site}/t/{id}/card.jpg">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{alt}">
<meta name="twitter:card" content="summary_large_image">
{icon}
<script>
// Readers go straight to the thesis. Link previewers (LinkedInBot, Slackbot, iMessage, which sends
// facebookexternalhit, WhatsApp) name themselves in the user agent, and stay to read the card.
// "Cubot" is a phone brand, not a bot. The query string (utm tags, ?ref) rides along so the visit keeps its source.
var ua = navigator.userAgent.replace(/cubot/ig, "");
if (!/bot|crawl|spider|uripreview|web preview|bingpreview|facebookexternalhit|embedly|whatsapp|vkshare|google-?inspectiontool|googleother/i.test(ua)) location.replace("/" + location.search + "#{id}");
</script>
<style>
:root{{color-scheme:dark}}
body{{margin:0;min-height:100vh;display:grid;place-items:center;background:#07101d;color:#eef4f8;font:19px/1.45 Georgia,serif;padding:24px;box-sizing:border-box}}
main{{max-width:34rem}}
p{{color:#9fb3c4}}
a{{color:#3fd6c8}}
h2{{font-size:1rem;margin:2em 0 .4em}}
ul{{padding-left:1.2em;color:#9fb3c4;font-size:15px}}
li{{margin:.35em 0}}
</style>
</head>
<body>
<main>
<p>Andrew Ngai · Die {die} · {bin}</p>
<h1>{title}</h1>
<p>{hook}</p>
{more}<p><a href="/#{id}">Read the thesis</a></p>
</main>
</body>
</html>
"""

index = (OUT / "index.html").read_text()
# the app lives in its own file (see build.py); inline it here so the card code can run inside it
m = re.search(r'<script defer src="(app\.[0-9a-f]+\.js)"></script>\n', index)
assert m, "run build.py first"
app = (OUT / m.group(1)).read_text()
tail = "})();\n"
assert app.endswith(tail), "the app should end by closing its wrapper"
card_js, card_css = (SRC / "share" / "card.js").read_text(), (SRC / "share" / "card.css").read_text()
app = app[:-len(tail)] + card_js + tail
page = index.replace(m.group(0), "").replace("</body>", f"<script>\n{app}</script>\n</body>", 1).replace("</head>", f"<style>\n{card_css}</style>\n</head>", 1)

def gist(t):
    """What a search engine reads on the share page: the short version, the bet, the kill condition and the sources.
    Readers never see it; they're sent straight to the thesis."""
    e = lambda x: html.escape(x, quote=True)
    out = []
    if t.get("gist"): out.append(f"<p>{e(t['gist'])}</p>")
    if t.get("bet"): out.append(f"<p><b>The bet:</b> {e(t['bet'])}</p>")
    if t.get("wrong"): out.append(f"<p><b>I’m wrong if:</b> {e(t['wrong'])}</p>")
    if t.get("trip"): out.append(f"<p><b>{'Met' if t['trip']['k'] == 'met' else 'Watching'}:</b> {e(t['trip']['why'])}</p>")
    if t.get("ref"): out.append(f'<p>Builds on <a href="{e(t["ref"]["href"])}">{e(t["ref"]["label"])}</a></p>')
    if t.get("sources"):
        out.append("<h2>Sources</h2><ul>" + "".join(f'<li><a href="{e(x["href"])}">{e(x["label"])}</a></li>' for x in t["sources"] if x.get("href")) + "</ul>")
    return "\n".join(out) + ("\n" if out else "")


with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    src = pathlib.Path(tmp) / "cards.html"
    src.write_text(page)
    browser = pw.chromium.launch(executable_path=CHROME if os.path.exists(CHROME) else None)
    tab = browser.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=1)
    # The cards page is served from a made-up address so it can load the site's own fonts (fonts/...): a page
    # opened from a file isn't allowed to.
    def serve(route):
        path = route.request.url.split(CARDS, 1)[1].split("?")[0]
        if path == "cards.html":
            return route.fulfill(path=str(src), content_type="text/html")
        f = OUT / path
        if f.is_file() and f.resolve().is_relative_to(OUT):
            return route.fulfill(path=str(f))
        route.fulfill(status=404, body="")
    tab.route(CARDS + "**", serve)
    tab.goto(CARDS + "cards.html")
    tab.evaluate("document.fonts.ready")
    tab.wait_for_timeout(600)
    theses = tab.evaluate("__cards.list()")
    (OUT / "t").mkdir(exist_ok=True)
    for t in theses:
        tab.evaluate("id => __cards.show(id)", t["id"])
        tab.wait_for_timeout(120)
        folder = OUT / "t" / t["id"]
        folder.mkdir(exist_ok=True)
        tab.screenshot(path=str(folder / "card.jpg"), type="jpeg", quality=90)
        esc = {k: html.escape(str(v), quote=True) for k, v in t.items() if isinstance(v, str)}
        alt = html.escape(f"{t['title']} Die {t['die']}, {t['bin']}, on Andrew Ngai's wafer of theses.", quote=True)
        (folder / "index.html").write_text(PAGE.format(site=SITE, icon=icon, alt=alt, more=gist(t), **esc))
    browser.close()

# a thesis that was taken down loses its page too
keep = {t["id"] for t in theses}
for d in (OUT / "t").iterdir():
    if d.is_dir() and d.name not in keep and (d / "card.jpg").exists():
        shutil.rmtree(d)
# the README lists every thesis, grouped by layer, between two markers
readme = OUT / "README.md"
if readme.exists():
    rm = readme.read_text()
    start, end = "<!-- theses:start -->", "<!-- theses:end -->"
    if start in rm and end in rm:
        rows, layer = [], None
        stack = ["Energy", "Chips", "Infra", "Models", "Apps", "Security", "Money"]  # bottom of the stack up, then the cross-cutting layers
        for t in sorted(theses, key=lambda t: stack.index(t["layer"]) if t["layer"] in stack else len(stack)):
            if t["layer"] != layer:
                layer = t["layer"]
                rows.append(f"\n**{layer}**\n\n| Die | Thesis | Take |\n|---|---|---|")
            rows.append(f"| {t['die']} | [{t['title']}]({SITE}/t/{t['id']}/) | {t['bin']} |")
        block = start + "\n" + "\n".join(rows).strip("\n") + "\n" + end
        readme.write_text(rm[:rm.index(start)] + block + rm[rm.index(end) + len(end):])

# a sitemap and robots file so search engines find every thesis page, not just the home page
pages = ["/", "/map/", "/model/", "/model/chips/"] + [f"/t/{t['id']}/" for t in theses]
(OUT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                                 + "".join(f"  <url><loc>{SITE}{p}</loc></url>\n" for p in pages) + "</urlset>\n")
(OUT / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n")
print("wrote", len(theses), "share pages to t/, and sitemap.xml")
