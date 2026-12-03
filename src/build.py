"""Build index.html from the files in src/.

Run from anywhere: python3 src/build.py"""
import hashlib, pathlib, re, subprocess

SRC = pathlib.Path(__file__).resolve().parent
OUT = SRC.parent


def strip_css(src):
    out = re.sub(r"/\*.*?\*/", "", src, flags=re.S)
    out = "\n".join(l.rstrip() for l in out.split("\n"))
    return re.sub(r"\n{2,}", "\n", out).strip() + "\n"


# A pixel length outside a string, a url() or a media query condition.
PX = re.compile(
    r'"(?:\\.|[^"\\])*"'
    r"|'(?:\\.|[^'\\])*'"
    r"|url\([^)]*\)"
    r"|@media[^{]*"
    r"|@container[^{]*"
    r"|@property[^{]*\{[^}]*\}"
    r"|--u[\w-]*:[^;}]*"
    r"|(?<![\w.#-])(-?(?:\d+\.?\d*|\.\d+))px\b"
)


def scale_px(src):
    """Write each CSS pixel length as a multiple of --u (see the top of style.css).

    Media and container query breakpoints stay in real pixels, and the --u and --u-* declarations themselves are left as written."""
    def unit(m):
        n = m.group(1)
        if n is None or float(n) == 0:
            return m.group(0)
        return f"calc({n}*var(--u))"
    return PX.sub(unit, src)


def strip_js(src):
    """Drop whole-line // and /* */ comments, never inside a template literal."""
    out, in_block, in_tpl = [], False, False
    for line in src.split("\n"):
        s = line.strip()
        if in_block:
            if "*/" in line:
                in_block = False
            continue
        if not in_tpl:
            if s.startswith("//"):
                continue
            if s.startswith("/*"):
                if "*/" not in s[2:]:
                    in_block = True
                continue
        ticks = len(re.findall(r"(?<!\\)`", line))
        if ticks % 2:
            in_tpl = not in_tpl
        out.append(line.rstrip())
    return re.sub(r"\n{2,}", "\n", "\n".join(out)).strip() + "\n"


def digest(text):
    return hashlib.sha256(text.encode()).hexdigest()[:10]


# Files the published page points at. A visitor's browser may hold that page for a few minutes after a new one goes up,
# so they stay until the next build after this one.
try:
    _live = subprocess.run(["git", "-C", str(OUT), "show", "HEAD:index.html"], capture_output=True, text=True).stdout
except OSError:
    _live = ""
KEEP = set(re.findall(r'(?:app|viz)\.[0-9a-f]{10}\.(?:js|css)', _live))


def write_hashed(stem, ext, text):
    """Write text to <stem>.<hash>.<ext> at the site root, dropping older copies the live page no longer needs, and return the file name."""
    for old in OUT.glob(f"{stem}.*.{ext}"):
        if old.name not in KEEP:
            old.unlink()
    name = f"{stem}.{digest(text)}.{ext}"
    (OUT / name).write_text(text)
    return name


# App-scope names the slide visuals reach for. The visuals now run in their own file, so the app hands these over
# through window.__APP. motionPaused changes while the page is open, so the visuals read it through __APP instead.
# If a visual starts using another app-level name, add it here; opening that thesis would otherwise throw.
BRIDGE = ["$", "$$", "ICON", "STARGATE", "US48", "board", "byId", "calm", "echo", "memo", "mono", "near", "route", "stop",
          "tally", "track", "words", "VIZ", "VIZ_INIT"]
LIVE = ["motionPaused"]

css_main = scale_px(strip_css((SRC / "style.css").read_text()))
css_viz = scale_px(strip_css((SRC / "visuals.css").read_text()))
js = strip_js((SRC / "app.js").read_text())
visuals = strip_js((SRC / "visuals.js").read_text())

# Lift the slide visuals (VIZ, VIZ_INIT and visuals.js) out of the app. The home page doesn't need them,
# so they download alongside it and a thesis opens once they're in.
i, j, k = js.index("\nconst VIZ = {"), js.index("\nconst VIZ_INIT = {"), js.index("\nfunction renderHome() {")
viz_lit, init_lit = js[i + len("\nconst VIZ = "):j].rstrip(), js[j + len("\nconst VIZ_INIT = "):k].rstrip()
assert viz_lit.startswith("{") and viz_lit.endswith("};") and init_lit.startswith("{") and init_lit.endswith("};")
lifted = viz_lit + init_lit + visuals
for n in LIVE:
    viz_lit, init_lit = (re.sub(rf"(?<![\w$.]){n}\b", f"__APP.{n}", x) for x in (viz_lit, init_lit))
viz_js = ("(() => {\n\"use strict\";\nconst __APP = window.__APP;\n"
          f"const {{ {', '.join(BRIDGE)} }} = __APP;\n"
          f"Object.assign(VIZ, {viz_lit[:-1]});\nObject.assign(VIZ_INIT, {init_lit[:-1]});\n{visuals}}})();\n")
viz_css_name = write_hashed("viz", "css", css_viz + "\n")
viz_js_name = write_hashed("viz", "js", viz_js)

getters = ", ".join(f"get {n}() {{ return {n}; }}" for n in BRIDGE + LIVE)
loader = f"""
const VIZ = {{}}, VIZ_INIT = {{}};
window.__APP = {{ {getters} }};
let vizReady = false, vizWait = null;
// the slide visuals and their styles, fetched as soon as the app starts; a thesis opens once both are in
function loadViz() {{
  if (!vizWait) vizWait = new Promise((ok, fail) => {{
    let left = 2;
    const done = () => {{ if (--left === 0) {{ vizReady = true; ok(); }} }};
    const bad = el => () => {{ el.remove(); vizWait = null; fail(); }};
    const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "{viz_css_name}"; l.onload = done; l.onerror = bad(l);
    const s = document.createElement("script"); s.src = "{viz_js_name}"; s.async = false; s.onload = done; s.onerror = bad(s);
    document.head.appendChild(l); document.body.appendChild(s);
  }});
  return vizWait;
}}
loadViz().catch(() => {{}});
"""
core = js[:i] + loader + js[k:]

# a thesis waits for the visuals; if the reader has moved on by then, it stays closed
anchor = "function openMemo(id) {\n"
assert core.count(anchor) == 1
core = core.replace(anchor, anchor + """  if (!vizReady) {
    loadViz().then(() => { if (decodeURIComponent(location.hash.slice(1)) === id) openMemo(id); }, () => {});
    return;
  }
""", 1)
app_name = write_hashed("app", "js", core)

body = (SRC / "body.html").read_text()
head = (SRC / "head.html").read_text()
head_tail = (SRC / "head-tail.html").read_text()
hints = (f'<link rel="preload" href="{viz_css_name}" as="style" fetchpriority="low">\n'
         f'<link rel="preload" href="{viz_js_name}" as="script" fetchpriority="low">\n'
         f'<script defer src="{app_name}"></script>\n')
index = f"{head}<style>\n{css_main}\n</style>{hints}{head_tail}{body}\n</body>\n</html>\n"
(OUT / "index.html").write_text(index)
for f in ["index.html", app_name, viz_js_name, viz_css_name]:
    print("built", f, (OUT / f).stat().st_size, "bytes")
