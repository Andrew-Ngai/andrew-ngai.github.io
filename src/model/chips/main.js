// Chips, exploded: every AI chip in the theses, pulled apart layer by layer.
// Bundled with three.js into model/chips.js (see src/model/build-chips.sh).
import {
  Scene, PerspectiveCamera, WebGLRenderer, Color, HemisphereLight, DirectionalLight, PointLight, Group, Mesh, Vector2, Vector3, Box3,
  Raycaster, PlaneGeometry, ShaderMaterial, CapsuleGeometry, SphereGeometry, PMREMGenerator, ACESFilmicToneMapping, SRGBColorSpace, MeshBasicMaterial,
  EdgesGeometry, LineSegments, LineDashedMaterial
} from "three";
import { OrbitControls } from "three-addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three-addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three-addons/geometries/RoundedBoxGeometry.js";
import { EffectComposer } from "three-addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three-addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three-addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three-addons/postprocessing/OutputPass.js";
import { CHIPS, SHELVES, SECTIONS, SRC, byId } from "./data.js";
import { buildView } from "./build.js";
import { CITE, SURE, PARTS, MORE } from "./cite.js";
const ALLSRC = { ...SRC, ...MORE };

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fmt = n => n.toLocaleString("en-US");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const LIST = CHIPS.filter(c => !c.hidden);
// each section's chips, oldest first; announced-only chips sort by when they're due
const SEC = SECTIONS.map(s => ({ ...s, chips: LIST.filter(c => c.fam === s.k).sort((a, b) => a.year - b.year || !!a.ghost - !!b.ghost) })).filter(s => s.chips.length);
const ORDER = SEC.flatMap(s => s.chips);

/* ================================================================ the scene */
const stage = $("#stage"), cv = $("#cv"), labelsEl = $("#labels");
let renderer;
try { renderer = new WebGLRenderer({ canvas: cv, antialias: true, powerPreference: "high-performance" }); }
catch (e) { document.body.classList.add("no-gl"); }
const scene = new Scene();
const camera = new PerspectiveCamera(32, 1, 1, 40000);
let controls, composer, bloom;
if (renderer) {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = .95; renderer.outputColorSpace = SRGBColorSpace;
  renderer.setClearColor(0x040a13, 1);
  const pm = new PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture;
  scene.add(new HemisphereLight(0xbcd2e6, 0x07101d, .55));
  const key = new DirectionalLight(0xffffff, 1.6); key.position.set(1, 2.2, 1.4); scene.add(key);
  const rim = new PointLight(0x3fd6c8, 0, 0, 0); rim.intensity = 3; scene.add(rim); scene.userData.rim = rim;
  controls = new OrbitControls(camera, cv);
  controls.enableDamping = true; controls.dampingFactor = .08; controls.enablePan = false;
  controls.autoRotateSpeed = .55;
  composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  bloom = new UnrealBloomPass(new Vector2(256, 256), .32, .4, .9);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
}

// the bench: a grid that fades out at the edges, sized to whatever is on it
const floorMat = new ShaderMaterial({
  transparent: true, depthWrite: false,
  uniforms: { step: { value: 10 }, big: { value: 50 }, fade: { value: 300 } },
  vertexShader: `varying vec2 vP; void main(){ vec4 w = modelMatrix * vec4(position,1.); vP = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: `varying vec2 vP; uniform float step; uniform float big; uniform float fade;
    float ln(vec2 p, float s){ vec2 g = abs(fract(p / s - .5) - .5) / fwidth(p / s); return 1. - min(min(g.x, g.y), 1.); }
    void main(){ float a = ln(vP, step) * .16 + ln(vP, big) * .3; float r = length(vP) / fade; a *= smoothstep(1., .2, r);
      gl_FragColor = vec4(vec3(.42,.62,.78), a); }`
});
const floor = new Mesh(new PlaneGeometry(1, 1), floorMat); floor.rotation.x = -Math.PI / 2; scene.add(floor);

// things for scale: a credit card on the bench, or a person beside a rack
const refMat = new MeshBasicMaterial({ color: 0x9fb3c4, transparent: true, opacity: .22, depthWrite: false });
const cardRef = new Mesh(new RoundedBoxGeometry(85.6, .76, 53.98, 2, 3), refMat);
const person = new Group();
person.add(new Mesh(new CapsuleGeometry(170, 1120, 6, 16), refMat).translateY(730));
person.add(new Mesh(new SphereGeometry(120, 16, 12), refMat).translateY(1580));
scene.add(cardRef, person);

/* ================================================================ state */
const S = { chip: null, level: null, view: null, e: 0, target: 1, focus: null, pin: null, last: performance.now(), idle: 0, labels: [] };
const ex = $("#ex"), exBtn = $("#exBtn");

/* ================================================================ announced-only chips: drawn as dashed outlines over a faint fill */
function ghostify(v) {
  const k = v.k || 1, add = [];
  v.root.traverse(o => {
    if (!(o.isMesh || o.isInstancedMesh)) return;
    const fill = new MeshBasicMaterial({ color: 0x3fd6c8, transparent: true, opacity: o.isInstancedMesh ? .025 : .055, depthWrite: false });
    fill.userData.ghost = true;
    o.material = fill;
    if (o.isInstancedMesh || o.userData.thin) return;
    const ln = new LineSegments(new EdgesGeometry(o.geometry, 25), new LineDashedMaterial({ color: 0x8de8df, dashSize: .9 * k, gapSize: .65 * k, transparent: true, opacity: .62, depthWrite: false }));
    ln.computeLineDistances(); ln.userData.layer = o.userData.layer; add.push([o, ln]);
  });
  add.forEach(([o, ln]) => o.add(ln));
}

/* ================================================================ loading a chip */
function show(id, level, keepCam) {
  const chip = byId(id) || LIST[0];
  if (S.view) { scene.remove(S.view.root); S.view.root.traverse(o => { if (o.geometry) o.geometry.dispose(); }); }
  S.chip = chip; S.level = level || (chip.ladder ? chip.ladder[0] : null);
  const v = buildView(chip, S.level);
  if (chip.ghost) ghostify(v);
  S.view = v; scene.add(v.root);
  // every material gets its own resting opacity, so layers can fade and isolate
  v.root.traverse(o => { if (o.material) [].concat(o.material).forEach(m => { m.transparent = true; m.userData.o = m.opacity; }); });
  // where each layer's label hangs: the right edge of the layer, measured with it at rest
  v.layers.forEach(l => {
    l.group.position.set(0, 0, 0); if (l.tick) l.tick(1);
    const b = new Box3().setFromObject(l.group);
    l.anchor = new Vector3(b.max.x, (b.min.y + b.max.y) / 2, (b.min.z + b.max.z) / 2);
    if (l.tick) l.tick(0);
  });
  fit(keepCam);
  S.e = calm ? 1 : 0; S.target = 1; ex.value = 100;
  buildLabels(); renderSpec(); markRail();
  const name = chip.name + (S.level && S.level !== "rack" ? ` · ${S.level === "super" ? "superchip" : "GPU"}` : "");
  cv.setAttribute("aria-label", `A 3D model of ${name}, pulled apart into ${v.layers.length} layers. Drag to turn it.`);
  document.title = `${chip.name} · Chips, exploded · Andrew Ngai`;
  history.replaceState(null, "", `#${chip.id}${S.level && chip.ladder && S.level !== chip.ladder[0] ? "-" + S.level : ""}`);
}

// frame the drawing as it looks fully pulled apart, and lay the bench and the scale object beside it
const cam = { from: null, to: null, t0: 0, tFrom: new Vector3(), tTo: new Vector3() };
function fit(keep) {
  const v = S.view;
  v.layers.forEach(l => { l.group.position.copy(l.off); if (l.tick) l.tick(1); });
  const b = new Box3().setFromObject(v.root);
  v.layers.forEach(l => { l.group.position.set(0, 0, 0); if (l.tick) l.tick(0); });
  const c = b.getCenter(new Vector3()), sz = b.getSize(new Vector3());
  const rack = v.level === "rack";
  // the bench sits just under the lowest part
  floor.position.set(c.x, b.min.y - (rack ? 2 : 1.5), c.z);
  const span = Math.max(sz.x, sz.z) * 2.6 + (rack ? 3000 : 200);
  floor.scale.set(span, span, 1);
  floorMat.uniforms.step.value = rack ? 100 : sz.x > 250 ? 20 : 10;
  floorMat.uniforms.big.value = rack ? 500 : sz.x > 250 ? 100 : 50;
  floorMat.uniforms.fade.value = span * .42;
  cardRef.visible = !rack; person.visible = rack;
  if (!rack) cardRef.position.set(b.max.x + 60, b.min.y - 1, b.max.z - 30);
  else person.position.set(b.max.x + 520, b.min.y, b.max.z - 150);
  if (scene.userData.rim) scene.userData.rim.position.set(c.x - sz.x, c.y + sz.y, c.z - sz.z * 1.4);
  // camera: three-quarters from the front, a little above, framed in the space the panels leave free
  const dir = rack ? new Vector3(1, .42, 1.3).normalize() : new Vector3(.62, .78, 1).normalize();
  const r = sz.length() / 2;
  const W = Math.max(1, cv.clientWidth), Hh = Math.max(1, cv.clientHeight), fr = freeRect(W, Hh);
  camera.setViewOffset(W, Hh, W / 2 - (fr.x0 + fr.x1) / 2, Hh / 2 - (fr.y0 + fr.y1) / 2, W, Hh);
  const t = Math.tan(camera.fov * Math.PI / 360);
  const fovV = 2 * Math.atan(t * (fr.y1 - fr.y0) / Hh), fovH = 2 * Math.atan(t * (fr.x1 - fr.x0) / Hh);
  const dist = r / Math.sin(Math.min(fovV, fovH) / 2) * .98;
  S.fitD = dist;
  const target = c.clone();
  const pos = target.clone().addScaledVector(dir, dist);
  camera.near = dist / 50; camera.far = dist * 20; camera.updateProjectionMatrix();
  if (!controls) { camera.position.copy(pos); camera.lookAt(target); return; }
  controls.minDistance = dist * .35; controls.maxDistance = dist * 2.4;
  if (keep || calm || !cam.to) { camera.position.copy(pos); controls.target.copy(target); cam.to = pos; return; }
  cam.from = camera.position.clone(); cam.to = pos; cam.tFrom.copy(controls.target); cam.tTo.copy(target); cam.t0 = performance.now();
}

// the part of the stage not covered by the title, the panel or the dock
function freeRect(W, H) {
  const st = stage.getBoundingClientRect(), spec = $("#spec").getBoundingClientRect(), dock = $("#dock").getBoundingClientRect(), ti = $(".title").getBoundingClientRect();
  if (innerWidth <= 860) return { x0: 8, y0: Math.min(H * .45, ti.bottom - st.top + 6), x1: W - 8, y1: H - 8 };
  // keep clear of the hints above the dock when they're showing
  const co = $(".cx-coach"), bottom = co && co.offsetParent ? co.getBoundingClientRect().top : dock.top;
  return { x0: Math.min(W * .3, (ti.right - st.left) * (H < 820 ? .62 : .45)), y0: Math.max(0, ti.top - st.top), x1: spec.left - st.left - 14, y1: bottom - st.top - 12 };
}

/* ================================================================ the labels: a tag on each layer, with a leader running to it from the layer's edge */
const SVGNS = "http://www.w3.org/2000/svg";
const svgEl = (tag, cls) => { const e = document.createElementNS(SVGNS, tag); if (cls) e.setAttribute("class", cls); return e; };
function buildLabels() {
  labelsEl.innerHTML = "";
  // the leaders sit in one drawing under the tags, so a line always runs from its layer to its tag however far the tag has had to move
  const svg = svgEl("svg", "leads"); labelsEl.appendChild(svg);
  const ref = document.createElement("div"); ref.className = "cl ref";
  ref.innerHTML = S.view.ref === "person" ? "<b>A person, 1.75 m</b>" : "<b>A credit card, for scale</b>";
  labelsEl.appendChild(ref); S.refEl = ref;
  S.labels = S.view.layers.map(l => {
    const el = document.createElement("div");
    el.className = "cl"; el.dataset.k = l.key;
    el.innerHTML = `<b>${esc(l.title)}</b><span>${esc(l.detail)}</span>`;
    labelsEl.appendChild(el);
    const g = svgEl("g"), line = svgEl("polyline"), halo = svgEl("circle", "halo"), dot = svgEl("circle", "dot");
    halo.setAttribute("r", 5); dot.setAttribute("r", 2.5);
    g.append(line, halo, dot); svg.appendChild(g);
    return { l, el, g, line, halo, dot, x: 0, y: 0 };
  });
  S.minScale = null;
}
const tmp = new Vector3();
const GAP = 4, REACH = 18, SHOULDER = 9;  // space between tags; leader length when a tag sits level with its layer; the flat run into the tag
function placeLabels(dt = 0) {
  const w = cv.clientWidth, h = cv.clientHeight, list = [];
  // the tags shrink a little as you back away from the chip so their stack stays close to it, but never below 11px type
  if (!S.minScale || S.minW !== innerWidth) {
    const b = S.labels[0] && S.labels[0].el.querySelector("b"), fs = b ? parseFloat(getComputedStyle(b).fontSize) : 14;
    S.minScale = Math.min(1, Math.max(.82, 11 / fs)); S.minW = innerWidth;
  }
  const away = controls && S.fitD ? camera.position.distanceTo(controls.target) / S.fitD : 1;
  const sc = clamp(1 - (away - 1) * .16, S.minScale, 1), at = 9 * sc;  // at: how far down the tag its leader comes in
  S.labels.forEach(L => {
    const f = L.l.f || 0;
    tmp.copy(L.l.anchor).add(L.l.group.position).project(camera);
    const x = (tmp.x * .5 + .5) * w, y = (-tmp.y * .5 + .5) * h;
    const on = f > .6 && tmp.z < 1 && x > 2 && x < w - 2 && y > 2 && y < h - 2;  // a layer that has slid off the screen loses its tag
    L.show = on; L.x = x; L.y = y;
    if (on) { L.hh = L.el.offsetHeight * sc; L.ww = L.el.offsetWidth * sc; L.want = y - at; list.push(L); }
  });
  // stack them so they never overlap: a run of crowded tags is centred on the layers it points at, which keeps every leader short
  list.sort((a, b) => a.y - b.y);
  const fr = freeRect(w, h);
  const stack = ls => {
    const runs = [];
    ls.forEach(L => {
      let r = { ls: [L], top: L.want, h: L.hh };
      while (runs.length) {
        const p = runs[runs.length - 1];
        if (p.top + p.h + GAP <= r.top) break;
        runs.pop();
        const all = p.ls.concat(r.ls); let off = 0, sum = 0;
        all.forEach(M => { sum += M.want - off; off += M.hh + GAP; });
        r = { ls: all, top: sum / all.length, h: off - GAP };
      }
      runs.push(r);
    });
    runs.forEach(r => { let t = r.top; r.ls.forEach(M => { M.top = t; t += M.hh + GAP; }); });
    // keep the stack below the headline...
    let ceil = Math.min(fr.y0, h * .5);
    ls.forEach(L => { L.top = Math.max(L.top, ceil); ceil = L.top + L.hh + GAP; });
    // ...then lift the bottom of it back above the dock and the hints, if it ran past them
    let floorY = fr.y1 + 14;
    for (let i = ls.length - 1; i >= 0; i--) { const L = ls[i]; L.top = Math.max(Math.min(L.top, floorY - L.hh), Math.min(L.top, fr.y0 + 40), L.want - 60); floorY = L.top - GAP; }
    // on a short screen there may not be room for them all: a tag that would still sit on the one above it waits, unless it's the one in focus
    let lastB = -1e9, hid = false;
    ls.forEach(L => { if (L.top < lastB + 2 && S.focus !== L.l.key) { L.show = false; hid = true; } else lastB = L.top + L.hh; });
    return hid;
  };
  // once some have stood down, the rest close up around the space they leave
  for (let n = 0; n < 8 && stack(list.filter(L => L.show)); n++);
  const st0 = stage.getBoundingClientRect(), tr = $(".title") && $(".title").getBoundingClientRect();
  const tb = tr && tr.width ? { l: tr.left - st0.left - 6, r: tr.right - st0.left + 6, t: tr.top - st0.top - 4, b: tr.bottom - st0.top + 4 } : null;
  // tags that ended up stacked against each other line up in a column, clear of every layer they point at, so no leader
  // runs past another layer's dot; a tag on its own just hangs off its layer. The further a tag has had to move up or down,
  // the further out the column sits, so leaders slope rather than drop straight.
  const shown = list.filter(L => L.show), limR = Math.min(fr.x1 + 30, w - 4);
  shown.forEach(L => { L.ly = L.top + at; L.out = REACH + Math.min(Math.abs(L.ly - L.y) * .5, 40); });
  for (let i = 0; i < shown.length;) {
    let j = i + 1;
    while (j < shown.length && shown[j].top - (shown[j - 1].top + shown[j - 1].hh) <= GAP + 1) j++;
    const run = shown.slice(i, j);
    // the column goes right if there's room, sliding in toward the layers (never closer than 12px) to make it; else it goes
    // left the same way; else each tag that fits on the right slides in on its own, and the rest hang left of their layers
    const maxW = Math.max(...run.map(L => L.ww)), ax1 = Math.max(...run.map(L => L.x)), ax0 = Math.min(...run.map(L => L.x));
    const colR = Math.min(Math.max(...run.map(L => L.x + L.out)), limR - maxW), colL = Math.max(Math.min(...run.map(L => L.x - L.out)), 4 + maxW);
    // once on the left, it waits for a little spare room on the right before crossing back, so it doesn't flicker at the edge
    const wasLeft = run.filter(L => L.flip).length * 2 > run.length;
    const right = colR >= ax1 + 12 + (wasLeft ? 6 : 0), left = !right && colL <= ax0 - 12;
    run.forEach(L => {
      if (right) { L.flip = false; L.lx = colR; }
      else if (left) { L.flip = true; L.lx = colL - L.ww; }
      else {
        L.flip = L.x + 12 + L.ww + (L.flip ? 6 : 0) > limR;
        L.lx = clamp(L.flip ? L.x - L.out - L.ww : Math.min(L.x + L.out, limR - L.ww), 4, w - 4 - L.ww);
      }
    });
    // two layers at about the same height can send their leaders across each other: swap their places in the column until none cross
    if ((right || left) && run.length > 1) {
      const top0 = run[0].top, kx = right ? colR - SHOULDER : colL + SHOULDER;
      const lay = () => { let t = top0; run.forEach(L => { L.top = t; L.ly = t + at; t += L.hh + GAP; }); };
      const side = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
      const crosses = (A, B) => { const p = [A.x, A.y], q = [kx, A.ly], r = [B.x, B.y], u = [kx, B.ly];
        return side(p, q, r) * side(p, q, u) < 0 && side(r, u, p) * side(r, u, q) < 0; };
      for (let pass = 0, moved = true; moved && pass < run.length; pass++) {
        moved = false;
        for (let k = 0; k + 1 < run.length; k++) if (crosses(run[k], run[k + 1])) { [run[k], run[k + 1]] = [run[k + 1], run[k]]; lay(); moved = true; }
      }
      if (left) run.forEach(L => { L.lx = colL - L.ww; });
    }
    i = j;
  }
  // when a tag's place changes all at once (it joins a column, swaps to uncross, or moves to the other side) it glides there
  // instead of jumping; its leader is drawn to wherever it is, so it stays attached the whole way
  const keep = calm ? 0 : Math.exp(-dt / .09);
  S.labels.forEach(L => {
    const s = L.el.style, gs = L.g.style;
    const hide = () => { s.opacity = 0; gs.opacity = 0; L.box = null; L.pt = null; };
    if (!L.show) return hide();
    const flip = L.flip, lw = L.ww;
    if (L.pt) { const dx = L.lx - L.pt[0], dy = L.top - L.pt[1]; if (Math.hypot(dx, dy) > 6) { L.ox -= dx; L.oy -= dy; } }
    else { L.ox = 0; L.oy = 0; }
    L.pt = [L.lx, L.top];
    L.ox *= keep; L.oy *= keep; if (Math.abs(L.ox) + Math.abs(L.oy) < .3) { L.ox = 0; L.oy = 0; }
    const lx = L.lx + L.ox, top = L.top + L.oy, ly = top + at;
    L.el.classList.toggle("flip", flip);
    // a tag pushed left onto the headline and its blurb would cover them; it waits instead
    if (flip && S.focus !== L.l.key && tb && lx < tb.r && lx + lw > tb.l && top < tb.b && top + L.hh > tb.t) return hide();
    const op = S.focus && S.focus !== L.l.key ? .25 : 1;
    s.opacity = op; gs.opacity = op;
    s.transform = `translate(${lx.toFixed(1)}px, ${top.toFixed(1)}px) scale(${sc.toFixed(3)})`;
    // the leader: from the layer, out to a knee, then flat into the tag
    const ex = flip ? lx + lw : lx, kx = flip ? Math.min(ex + SHOULDER, L.x) : Math.max(ex - SHOULDER, L.x);
    L.line.setAttribute("points", `${L.x.toFixed(1)},${L.y.toFixed(1)} ${kx.toFixed(1)},${ly.toFixed(1)} ${ex.toFixed(1)},${ly.toFixed(1)}`);
    for (const c of [L.halo, L.dot]) { c.setAttribute("cx", L.x.toFixed(1)); c.setAttribute("cy", L.y.toFixed(1)); }
    const on = S.focus === L.l.key;
    L.el.classList.toggle("on", on); L.g.classList.toggle("on", on);
    L.box = { l: lx, r: lx + lw, t: top, b: top + L.hh };
  });
  // the thing for scale gets a caption too: kept on the screen, and hidden if it would sit on a layer's tag
  if (S.refEl) {
    const o = S.view.ref === "person" ? person : cardRef;
    tmp.copy(o.position); if (o === person) tmp.y += 1900; else tmp.y += 4;
    tmp.project(camera);
    const x = (tmp.x * .5 + .5) * w, y = (-tmp.y * .5 + .5) * h, rw = S.refEl.offsetWidth, rh = S.refEl.offsetHeight;
    const rx = Math.max(4, Math.min(w - rw - 4, x - rw / 2)), ry = y - 30;
    const hit = S.labels.some(L => L.show && L.box && rx < L.box.r && rx + rw > L.box.l && ry < L.box.b && ry + rh > L.box.t);
    const ok = tmp.z < 1 && x > 0 && x < fr.x1 && y > fr.y0 && y < fr.y1 && !hit;
    S.refEl.style.opacity = ok ? .8 : 0;
    S.refEl.style.transform = `translate(${rx.toFixed(1)}px, ${ry.toFixed(1)}px)`;
  }
}

/* ================================================================ pulling apart */
function applyExplode() {
  const ls = S.view.layers, n = ls.length, st = .07, span = 1 + st * (n - 1);
  // the top of the stack lifts first, the way you'd take it apart by hand
  ls.forEach((l, i) => {
    const rank = n - 1 - i;
    const f = ease(clamp((S.e * span - st * rank), 0, 1));
    l.f = f;
    l.group.position.copy(l.off).multiplyScalar(f);
    if (l.tick) l.tick(f);
    const fadeTo = l.fade ? 1 - .7 * f : 1;
    const dim = S.focus && S.focus !== l.key ? .12 : 1;
    l.group.traverse(o => { if (o.material) [].concat(o.material).forEach(m => { m.opacity = (m.userData.o ?? 1) * fadeTo * dim; m.depthWrite = m.opacity > .9; }); });
  });
}

/* ================================================================ hovering and picking a layer */
const ray = new Raycaster(), ptr = new Vector2(); let hoverQ = null;
cv.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); ptr.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); hoverQ = true; });
cv.addEventListener("pointerleave", () => { hoverQ = null; setFocus(S.pin); });
let down = null;
cv.addEventListener("pointerdown", e => { down = [e.clientX, e.clientY]; S.idle = 0; });
cv.addEventListener("pointerup", e => {
  if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
  const k = pick();
  S.pin = k && S.pin !== k ? k : null; setFocus(S.pin);
});
function pick() {
  if (!S.view) return null;
  ray.setFromCamera(ptr, camera);
  const hit = ray.intersectObject(S.view.root, true).find(h => { const m = [].concat(h.object.material)[0]; return m && (m.opacity > .3 || (m.userData.ghost && m.opacity > .02)) && h.object.userData.layer; });
  return hit ? hit.object.userData.layer : null;
}
function setFocus(k) {
  S.focus = k || null;
  $$(".cx-layer").forEach(r => r.classList.toggle("on", r.dataset.k === S.focus));
  cv.style.cursor = k ? "pointer" : "";
}

/* ================================================================ the side panel */
function bar(v, lo, hi, log) {
  if (v == null) return 0;
  return clamp(log ? (Math.log10(v) - Math.log10(lo)) / (Math.log10(hi) - Math.log10(lo)) : v / hi, .02, 1) * 100;
}
function renderSpec() {
  const c = S.chip, v = S.view, N = c.num;
  const COLORS = ["var(--beat)", "var(--teal)", "var(--coral)"];
  const paint = full => { let at = 0, out = ""; for (const [[p], i] of c.parts.map((x, i) => [x, i])) { const j = full.indexOf(p, at); if (j < 0) return null; out += esc(full.slice(at, j)) + `<span style="--c:${COLORS[i % 3]}">${esc(p)}</span>`; at = j + p.length; } return out + esc(full.slice(at)); };
  const name = paint(c.name) || (c.sub && paint(`${c.sub} ${c.name}`)) || c.parts.map(([s], i) => `<span style="--c:${COLORS[i % 3]}">${esc(s)}</span>`).join(" ");
  const ladder = c.ladder ? `<div class="cx-ladder" role="group" aria-label="Zoom level">${c.ladder.map(l => `<button type="button" data-l="${l}" aria-pressed="${l === S.level}">${{ rack: "The rack", super: "A superchip", gpu: "One GPU" }[l]}</button>`).join("")}</div>` : "";
  const rows = [...v.layers].reverse().map(l => `<li class="cx-layer" data-k="${l.key}"><button type="button"><b>${esc(l.title)}</b><span>${esc(l.detail)}</span></button>${l.link ? `<a href="../../#${l.link[0]}" class="cx-th">${esc(l.link[1])}</a>` : ""}</li>`).join("");
  const memTxt = N.mem ? (N.mem[0] < 1 ? `${Math.round(N.mem[0] * 1000)} MB` : N.mem[0] >= 1000 ? `${fmt(N.mem[0] / 1000)} TB` : `${fmt(N.mem[0])} GB`) : "Not disclosed";
  const bwTxt = N.bw == null ? "Not disclosed" : N.bw >= 1000 ? `${fmt(N.bw / 1000)} PB/s` : `${N.bw < .1 ? N.bw.toFixed(3) : N.bw < 1 ? N.bw.toFixed(2) : fmt(N.bw)} TB/s`;
  const facts = [N.tr && (N.tr >= 1000 ? `${fmt(N.tr / 1000)} trillion transistors` : `${fmt(N.tr)}B transistors`), N.node, N.pw && `${fmt(N.pw)} W`, N.rack].filter(Boolean);
  $("#spec").innerHTML = `
    <p class="cx-k">${esc(c.maker)} · ${esc(c.yearTxt || c.year)}${c.sub ? ` · ${esc(c.sub)}` : ""}</p>
    <h2 class="cx-name">${name}</h2>
    <p class="cx-role">${esc(c.role)}</p>
    ${ladder}
    ${c.ghost ? `<p class="cx-soon"><b>${esc(c.when || "Announced, not shipping yet.")}</b> Drawn in outline from what’s been said so far.</p>` : ""}
    <p class="cx-take">${esc(c.take)}</p>
    <dl class="cx-nums">
      <div><dt>Memory</dt><dd><i class="log" style="--w:${N.mem ? bar(N.mem[0], .1, 2048, true) : 0}%"></i><b>${memTxt}</b><small>${N.mem ? esc(N.mem[1]) : ""}</small></dd></div>
      <div><dt>Bandwidth</dt><dd><i class="log" style="--w:${bar(N.bw, .03, 50000, true)}%"></i><b>${bwTxt}</b><small>${N.bw ? "log scale" : ""}</small></dd></div>
      <div><dt>Act as one</dt><dd><i class="log" style="--w:${N.one ? bar(N.one[0], 1, 20000, true) : 0}%"></i><b>${N.one ? fmt(N.one[0]) : "—"}</b><small>${N.one ? esc(N.one[1]) : "not published"}</small></dd></div>
    </dl>
    ${facts.length ? `<p class="cx-facts">${facts.map(esc).join(" · ")}</p>` : ""}
    <h3 class="cx-h">What you’re looking at <span>top to bottom</span></h3>
    <ol class="cx-layers">${rows}</ol>
    ${sureLine(c)}`;
  $$(".cx-ladder button").forEach(b => b.addEventListener("click", () => show(c.id, b.dataset.l)));
  $$(".cx-layer").forEach(r => {
    r.addEventListener("pointerenter", () => setFocus(r.dataset.k));
    r.addEventListener("pointerleave", () => setFocus(S.pin));
    $("button", r).addEventListener("click", () => { S.pin = S.pin === r.dataset.k ? null : r.dataset.k; setFocus(S.pin); if (S.e < .5) setTarget(1); });
  });
  $("#spec").scrollTop = 0;
  renderCite(c);
}

/* ================================================================ how sure each drawing is, and where it comes from */
const cite = c => CITE[c.id] || { sure: "inferred", src: (c.src || []).map(k => [k, "t"]) };
// one line in the panel: the grade, the note on how it was drawn, and a jump to the sources
function sureLine(c) {
  const ci = cite(c), g = SURE[ci.sure];
  return `<div class="cx-sure" data-s="${ci.sure}"><p><b><i aria-hidden="true"></i>${g.n}</b>${c.drawn ? ` ${esc(c.drawn)}` : ""}</p>
    <a href="#sources" class="cx-jump">${ci.src.length} ${ci.src.length === 1 ? "source" : "sources"}, and what each one backs ↓</a></div>`;
}
// the section below the model: this chip's sources, grouped by the part of the drawing each one backs
function renderCite(c) {
  const el = $("#cite"); if (!el) return;
  const ci = cite(c), g = SURE[ci.sure];
  // a source sits under every part it backs, so each part of the drawing can be checked on its own
  const groups = PARTS.map(([k, n]) => {
    const items = ci.src.filter(([, p]) => p.includes(k)).map(([key]) => {
      const s = ALLSRC[key]; if (!s) return "";
      return `<li><a href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}</a></li>`;
    }).join("");
    return items ? `<div class="cx-g"><h4>${n}</h4><ul class="src">${items}</ul></div>` : "";
  }).join("");
  // say plainly what nothing public covers
  const has = k => ci.src.some(([, p]) => p.includes(k)), N = c.num || {};
  const gaps = [!has("l") && "Nothing public shows how the package is laid out, so it’s drawn generic.",
    !has("m") && !N.mem && "The memory isn’t disclosed.", !has("s") && !N.tr && !N.node && "Neither the transistor count nor the process is disclosed.",
    !has("p") && !N.pw && !N.one && "Power and scale aren’t disclosed."].filter(Boolean);
  el.innerHTML = `
    <p class="kicker">Sources</p>
    <h2>${esc(c.name)}</h2>
    <div class="cx-sure big" data-s="${ci.sure}"><p><b><i aria-hidden="true"></i>${g.n}</b> ${esc(g.d)}</p>${c.drawn ? `<p class="cx-how">${esc(c.drawn)}</p>` : ""}</div>
    <div class="cx-gs">${groups}</div>
    ${gaps.length ? `<p class="cx-gap">${gaps.join(" ")}</p>` : ""}`;
}
// every chip, by how sure its drawing is
function buildIndex() {
  const el = $("#sureIdx"); if (!el) return;
  el.innerHTML = Object.entries(SURE).map(([k, g]) => {
    const list = ORDER.filter(c => cite(c).sure === k);
    return `<div class="cx-sure" data-s="${k}"><p><b><i aria-hidden="true"></i>${g.n}</b> <small>${list.length}</small></p><p class="cx-def">${esc(g.d)}</p>
      <p class="cx-idx">${list.map(c => `<a href="#${c.id}" data-id="${c.id}">${esc(c.name)}</a>`).join("")}</p></div>`;
  }).join("");
  el.addEventListener("click", e => {
    const a = e.target.closest("a[data-id]"); if (!a) return;
    e.preventDefault(); show(a.dataset.id); scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
  });
}

/* ================================================================ the rail: a strip of sections by shelf, then the chosen section's chips */
let curSec = null;
function buildRail() {
  const strip = SHELVES.map(sh => {
    const ss = SEC.filter(s => s.shelf === sh.k);
    return ss.length ? `<span class="cx-shelf">${esc(sh.n)}</span>` + ss.map(s => `<button type="button" class="cx-sec" data-s="${s.k}" aria-pressed="false">${esc(s.n)}<small>${s.chips.length}</small></button>`).join("") : "";
  }).join("");
  $("#rail").innerHTML = `<div class="cx-secs" role="group" aria-label="Sections">${strip}</div><div class="cx-lane"><p class="cx-lk"><b id="secName"></b><span id="secTag"></span></p><div class="cx-pills" id="pills" role="group" aria-label="Chips in this section"></div></div>`;
  $$(".cx-sec").forEach(b => b.addEventListener("click", () => {
    const s = SEC.find(x => x.k === b.dataset.s);
    // open on the newest chip that has shipped
    show(([...s.chips].reverse().find(c => !c.ghost) || s.chips[0]).id);
  }));
}
const slide = (row, el) => row.scrollTo({ left: el.offsetLeft - row.offsetLeft - (row.clientWidth - el.offsetWidth) / 2, behavior: calm ? "auto" : "smooth" });
function fillLane(k) {
  if (curSec === k) return;
  curSec = k;
  const s = SEC.find(x => x.k === k);
  $("#secName").textContent = s.n; $("#secTag").textContent = s.d;
  $("#pills").innerHTML = s.chips.map(c => `<button type="button" class="cx-pill${c.ghost ? " ghost" : ""}" data-id="${c.id}"${c.ghost ? ` title="Announced, not shipping yet"` : ""}><b>${esc(c.name)}</b><small>${esc(c.yearTxt || c.year)}</small></button>`).join("");
  $$(".cx-pill").forEach(b => b.addEventListener("click", () => show(b.dataset.id)));
  // bring the section into view by scrolling the strip sideways only, never the page
  $$(".cx-sec").forEach(b => { const on = b.dataset.s === k; b.setAttribute("aria-pressed", on); if (on) slide(b.parentElement, b); });
}
function markRail() {
  fillLane(S.chip.fam);
  $$(".cx-pill").forEach(b => { const on = b.dataset.id === S.chip.id; b.setAttribute("aria-pressed", on); if (on) slide(b.parentElement, b); });
}

/* ================================================================ controls */
function setTarget(t) { S.target = t; ex.value = Math.round(t * 100); exBtn.textContent = t > .5 ? "Put it back together" : "Pull it apart"; exBtn.setAttribute("aria-pressed", t > .5); }
ex.addEventListener("input", () => { S.target = ex.value / 100; S.e = S.target; exBtn.textContent = S.target > .5 ? "Put it back together" : "Pull it apart"; });
exBtn.addEventListener("click", () => setTarget(S.target > .5 ? 0 : 1));
const step = d => { const i = ORDER.findIndex(c => c.id === S.chip.id); show(ORDER[(i + d + ORDER.length) % ORDER.length].id); };
$("#prevChip").addEventListener("click", () => step(-1));
$("#nextChip").addEventListener("click", () => step(1));
addEventListener("keydown", e => {
  if (e.target.closest("input, textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === "ArrowRight") { step(1); e.preventDefault(); }
  else if (e.key === "ArrowLeft") { step(-1); e.preventDefault(); }
  else if (e.key === "e" || e.key === "E") setTarget(S.target > .5 ? 0 : 1);
  else if (e.key === "Escape") { S.pin = null; setFocus(null); }
});

/* ================================================================ size and loop */
function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  if (!renderer || !w || !h) return;
  renderer.setSize(w, h, false); composer.setSize(w, h);
  document.documentElement.style.setProperty("--dockh", $("#dock").offsetHeight + "px");
  camera.aspect = w / h; camera.updateProjectionMatrix();
}
new ResizeObserver(() => { resize(); if (S.view) fit(true); }).observe(stage);
let visible = true;
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(stage);
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min(.05, (now - S.last) / 1000); S.last = now;
  if (!renderer || !visible || document.hidden || !S.view) return;
  // ease the explode toward its target
  const sp = calm ? 1 : dt * 1.5;
  S.e += clamp(S.target - S.e, -sp, sp);
  applyExplode();
  // glide the camera to a new chip
  if (cam.from) {
    const t = clamp((now - cam.t0) / 900, 0, 1), k = ease(t);
    camera.position.lerpVectors(cam.from, cam.to, k); controls.target.lerpVectors(cam.tFrom, cam.tTo, k);
    if (t >= 1) cam.from = null;
  }
  // turn slowly once no one's touched it for a while
  S.idle += dt;
  controls.autoRotate = !calm && S.idle > 5 && !cam.from;
  controls.update();
  if (hoverQ) { hoverQ = null; const k = pick(); setFocus(k || S.pin); }
  composer.render();
  if (!S.drawn) { S.drawn = true; document.body.classList.add("gl-ready"); }
  placeLabels(dt);
}
controls && controls.addEventListener("start", () => { S.idle = 0; cam.from = null; });

/* ================================================================ boot */
buildRail();
buildIndex();
// the jump to the sources scrolls without touching the address, which holds the chip
$("#spec").addEventListener("click", e => { if (!e.target.closest(".cx-jump")) return; e.preventDefault(); $("#sources").scrollIntoView({ behavior: calm ? "auto" : "smooth" }); });
resize();
const h = location.hash.slice(1).split("-"), start = byId(h[0]) && !byId(h[0]).hidden ? h[0] : "h100";
show(start, ["rack", "super", "gpu"].includes(h[1]) ? h[1] : null);
// the stage shows a plain grid until the first frame
requestAnimationFrame(frame);
const navEl = $("#nav"); const solid = () => navEl.classList.toggle("solid", scrollY > 40); addEventListener("scroll", solid, { passive: true }); solid();
if (DEBUG) window.__c = { S, show, camera, controls };
