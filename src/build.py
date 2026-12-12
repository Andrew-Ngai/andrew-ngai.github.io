"""Build index.html from the files in src/.

Run from anywhere: python3 src/build.py"""
import hashlib, os, pathlib, re, shutil, subprocess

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


# esbuild squeezes the shipped JS and CSS (shorter names, no spaces); the source files stay as written. Without it,
# or with NOMINIFY=1 set (handy when reading the shipped files), the build still works and ships them unsqueezed.
ESBUILD = shutil.which("esbuild") or next((str(x) for x in [pathlib.Path("/opt/npm-tools/node_modules/esbuild/bin/esbuild")] if x.exists()), None)


def minify(text, loader, names=False):
    """names=True also shortens the script's own names; the app keeps them, because share.py runs its card code
    inside the app and reaches for them (THESES and the rest)."""
    if not ESBUILD or os.environ.get("NOMINIFY"):
        return text
    squeeze = ["--minify"] if names or loader == "css" else ["--minify-whitespace", "--minify-syntax"]
    out = subprocess.run([ESBUILD, *squeeze, f"--loader={loader}", "--target=esnext", "--charset=utf8", "--legal-comments=none", "--log-level=error"],
                         input=text, capture_output=True, text=True)
    if out.returncode:
        raise SystemExit(f"esbuild failed on the {loader}:\n{out.stderr}")
    return out.stdout


def digest(text):
    return hashlib.sha256(text.encode()).hexdigest()[:10]


# Files the published page points at. A visitor's browser may hold that page for a few minutes after a new one goes up,
# so they stay until the next build after this one.
try:
    _live = subprocess.run(["git", "-C", str(OUT), "show", "HEAD:index.html"], capture_output=True, text=True).stdout
except OSError:
    _live = ""
KEEP = set(re.findall(r'(?:app|viz)\.[0-9a-f]{10}\.(?:js|css)', _live))
# the published app loads its own visuals files, so keep the ones it names too
for _n in [n for n in KEEP if n.startswith("app.")]:
    _app = subprocess.run(["git", "-C", str(OUT), "show", f"HEAD:{_n}"], capture_output=True, text=True).stdout
    KEEP |= set(re.findall(r'viz\.[0-9a-f]{10}\.(?:js|css)', _app))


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
# so they download after it, and a thesis opens once they're in.
i, j, k = js.index("\nconst VIZ = {"), js.index("\nconst VIZ_INIT = {"), js.index("\nfunction renderHome() {")
viz_lit, init_lit = js[i + len("\nconst VIZ = "):j].rstrip(), js[j + len("\nconst VIZ_INIT = "):k].rstrip()
assert viz_lit.startswith("{") and viz_lit.endswith("};") and init_lit.startswith("{") and init_lit.endswith("};")
lifted = viz_lit + init_lit + visuals
for n in LIVE:
    viz_lit, init_lit = (re.sub(rf"(?<![\w$.]){n}\b", f"__APP.{n}", x) for x in (viz_lit, init_lit))
viz_js = ("(() => {\n\"use strict\";\nconst __APP = window.__APP;\n"
          f"const {{ {', '.join(BRIDGE)} }} = __APP;\n"
          f"Object.assign(VIZ, {viz_lit[:-1]});\nObject.assign(VIZ_INIT, {init_lit[:-1]});\n{visuals}}})();\n")
viz_css_name = write_hashed("viz", "css", minify(css_viz, "css"))
viz_js_name = write_hashed("viz", "js", minify(viz_js, "js", names=True))

getters = ", ".join(f"get {n}() {{ return {n}; }}" for n in BRIDGE + LIVE)
loader = f"""
const VIZ = {{}}, VIZ_INIT = {{}};
window.__APP = {{ {getters} }};
let vizReady = false, vizWait = null;
// the slide visuals and their styles; a thesis opens once both are in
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
// They're only for theses, so the home page doesn't wait on them: they come down once the page has loaded and gone
// quiet, or as soon as a reader points at, taps or tabs toward something. Opening a thesis also asks for them.
{{
  const soon = () => loadViz().catch(() => {{}});
  const idle = () => (window.requestIdleCallback ? requestIdleCallback(soon, {{ timeout: 2500 }}) : setTimeout(soon, 1200));
  if (document.readyState === "complete") idle(); else addEventListener("load", idle, {{ once: true }});
  for (const ev of ["pointerdown", "keydown", "touchstart"]) addEventListener(ev, soon, {{ once: true, passive: true }});
  document.addEventListener("pointerover", e => {{ if (e.target.closest && e.target.closest('a[href^="#"]')) soon(); }}, {{ passive: true }});
}}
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
app_name = write_hashed("app", "js", minify(core, "js"))

body = (SRC / "body.html").read_text()
head = (SRC / "head.html").read_text()
head_tail = (SRC / "head-tail.html").read_text()
hints = f'<script defer src="{app_name}"></script>\n'
index = f"{head}<style>\n{minify(css_main, 'css').strip()}\n</style>{hints}{head_tail}{body}\n</body>\n</html>\n"
(OUT / "index.html").write_text(index)
for f in ["index.html", app_name, viz_js_name, viz_css_name]:
    print("built", f, (OUT / f).stat().st_size, "bytes")
