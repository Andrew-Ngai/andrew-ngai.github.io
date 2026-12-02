// Geometry for the chip explorer. Every view is a stack of named layers; main.js slides them apart.
// Units are millimetres. Thin layers are thickened a little so they read on screen.
import {
  Group, Mesh, BoxGeometry, CylinderGeometry, SphereGeometry, CircleGeometry, PlaneGeometry, TubeGeometry, CatmullRomCurve3,
  MeshStandardMaterial, MeshBasicMaterial, InstancedMesh, Object3D, Vector3, CanvasTexture, SRGBColorSpace, DoubleSide, Color
} from "three";
import { RoundedBoxGeometry } from "three-addons/geometries/RoundedBoxGeometry.js";
import { byId, THESIS } from "./data.js";

/* ---------------------------------------------------------------- palette */
export const C = {
  teal: 0x3fd6c8, tealHi: 0x8de8df, beat: 0x6aa8ff, coral: 0xf4977a, paper: 0xeef4f8, dim: 0x9fb3c4,
  pcb: 0x123a33, sub: 0x1d4a3e, silicon: 0x8d9aa8, die: 0x0f1d2b, lid: 0xb7c3cf, gold: 0xd9b96a, copper: 0xc58a5c, steel: 0x5c6b7a
};

/* ---------------------------------------------------------------- textures */
const texCache = new Map();
function tex(key, w, h, draw) {
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  const g = c.getContext("2d"); draw(g, w, h);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4;
  texCache.set(key, t);
  return t;
}
// a seeded random so the same die always gets the same floorplan
const rnd = seed => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const hash = s => [...s].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) % 2147483647, 7) || 7;

// the top of a die: a floorplan of compute blocks, a memory edge and a name in the corner
function dieTop(kind, label, aspect = 1) {
  const W = 512, H = Math.round(512 / aspect);
  return tex(`die:${kind}:${label}:${aspect.toFixed(2)}`, W, H, (g) => {
    const r = rnd(hash(kind + label));
    const base = { gpu: "#0b1a26", tpu: "#0c1a24", asic: "#0d1824", cpu: "#1d1210", io: "#121a22", sram: "#08161d", base: "#101b26" }[kind] || "#0b1a26";
    const line = { gpu: "#3fd6c8", tpu: "#6aa8ff", asic: "#8de8df", cpu: "#f4977a", io: "#9fb3c4", sram: "#3fd6c8", base: "#6aa8ff" }[kind] || "#3fd6c8";
    g.fillStyle = base; g.fillRect(0, 0, W, H);
    if (kind === "sram") {
      // banks of SRAM: a fine, even weave
      const n = 22, m = Math.round(22 / aspect);
      for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
        const x = 14 + i * (W - 28) / n, y = 14 + j * (H - 28) / m, cw = (W - 28) / n - 3, ch = (H - 28) / m - 3;
        g.fillStyle = `rgba(63,214,200,${.18 + r() * .22})`; g.fillRect(x, y, cw, ch);
        g.fillStyle = "rgba(141,232,223,.5)"; g.fillRect(x, y + ch / 2, cw, 1);
      }
    } else {
      // compute blocks in a grid, the way SMs or cores tile a die
      const cols = kind === "cpu" ? 9 : kind === "io" ? 3 : 8, rows = Math.max(2, Math.round(cols / aspect));
      const pad = 26, gw = (W - pad * 2) / cols, gh = (H - pad * 2) / rows;
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
        const a = .14 + r() * .3;
        g.fillStyle = kind === "cpu" ? `rgba(244,151,122,${a})` : kind === "io" ? `rgba(159,179,196,${a * .7})` : `rgba(63,214,200,${a})`;
        g.fillRect(pad + i * gw + 3, pad + j * gh + 3, gw - 6, gh - 6);
        g.strokeStyle = line; g.globalAlpha = .35; g.strokeRect(pad + i * gw + 3.5, pad + j * gh + 3.5, gw - 7, gh - 7); g.globalAlpha = 1;
      }
      // the memory interfaces along the edges
      g.fillStyle = "rgba(106,168,255,.55)";
      for (let i = 0; i < 10; i++) { g.fillRect(pad + i * (W - pad * 2) / 10 + 4, 6, (W - pad * 2) / 10 - 8, 10); g.fillRect(pad + i * (W - pad * 2) / 10 + 4, H - 16, (W - pad * 2) / 10 - 8, 10); }
      // a glowing spine down the middle: the on-die network
      g.fillStyle = `rgba(141,232,223,.55)`; g.fillRect(W / 2 - 2, pad, 4, H - pad * 2);
    }
    g.strokeStyle = "rgba(238,244,248,.35)"; g.lineWidth = 3; g.strokeRect(2, 2, W - 4, H - 4);
    g.fillStyle = "rgba(238,244,248,.8)"; g.font = "700 26px 'Big Shoulders Text', 'Arial Narrow', sans-serif";
    g.fillText(label.toUpperCase(), 22, H - 26);
  });
}
// the top of an HBM stack
function hbmTop(gen) {
  return tex(`hbm:${gen}`, 256, 240, (g, W, H) => {
    g.fillStyle = "#13294a"; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 4; i++) { g.fillStyle = `rgba(106,168,255,${.25 + i * .08})`; g.fillRect(16, 18 + i * 52, W - 32, 40); }
    g.strokeStyle = "rgba(238,244,248,.4)"; g.lineWidth = 3; g.strokeRect(2, 2, W - 4, H - 4);
    g.fillStyle = "#eef4f8"; g.font = "800 34px 'Big Shoulders Text', 'Arial Narrow', sans-serif"; g.fillText(gen, 18, H - 18);
  });
}
// the wafer: 84 dies stitched edge to edge
function waferTop(cols, rows) {
  return tex(`wafer:${cols}x${rows}`, 1024, 1024, (g, W, H) => {
    const r = rnd(42);
    g.fillStyle = "#081520"; g.fillRect(0, 0, W, H);
    const cw = W / cols, ch = H / rows;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const x = i * cw, y = j * ch;
      for (let a = 0; a < 6; a++) for (let b = 0; b < 8; b++) {
        g.fillStyle = `rgba(63,214,200,${.1 + r() * .22})`;
        g.fillRect(x + 4 + a * (cw - 8) / 6 + 1, y + 4 + b * (ch - 8) / 8 + 1, (cw - 8) / 6 - 2, (ch - 8) / 8 - 2);
      }
      g.strokeStyle = "rgba(141,232,223,.6)"; g.lineWidth = 2; g.strokeRect(x + 1, y + 1, cw - 2, ch - 2);
    }
    // wires that cross the scribe lines: what turns 84 dies into one chip
    g.strokeStyle = "rgba(238,244,248,.55)"; g.lineWidth = 1.5;
    for (let i = 1; i < cols; i++) for (let j = 0; j < rows; j++) { g.beginPath(); g.moveTo(i * cw - 5, j * ch + ch / 2); g.lineTo(i * cw + 5, j * ch + ch / 2); g.stroke(); }
    for (let j = 1; j < rows; j++) for (let i = 0; i < cols; i++) { g.beginPath(); g.moveTo(i * cw + cw / 2, j * ch - 5); g.lineTo(i * cw + cw / 2, j * ch + 5); g.stroke(); }
  });
}
function pcbTex(gold) {
  return tex(`pcb:${gold}`, 512, 512, (g, W, H) => {
    const r = rnd(9);
    g.fillStyle = "#0e3029"; g.fillRect(0, 0, W, H);
    g.strokeStyle = "rgba(141,232,223,.14)"; g.lineWidth = 2;
    for (let i = 0; i < 60; i++) { const x = r() * W, y = r() * H; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - .5) * 160, y); g.lineTo(x + (r() - .5) * 160, y + (r() - .5) * 160); g.stroke(); }
    g.fillStyle = "rgba(217,185,106,.35)";
    for (let i = 0; i < 140; i++) g.fillRect(r() * W, r() * H, 3, 3);
  });
}
function gridTex(key, color) {
  return tex(`grid:${key}`, 256, 256, (g, W, H) => {
    g.fillStyle = color; g.fillRect(0, 0, W, H);
    g.strokeStyle = "rgba(238,244,248,.12)"; g.lineWidth = 1;
    for (let i = 0; i <= 16; i++) { g.beginPath(); g.moveTo(i * 16, 0); g.lineTo(i * 16, H); g.stroke(); g.beginPath(); g.moveTo(0, i * 16); g.lineTo(W, i * 16); g.stroke(); }
  });
}

/* ---------------------------------------------------------------- materials (each layer gets its own copies, so it can fade or glow alone) */
const std = (o) => new MeshStandardMaterial({ roughness: .55, metalness: .2, ...o });
const M = {
  sub: () => std({ color: C.sub, roughness: .8, map: gridTex("sub", "#1d4a3e") }),
  pcb: () => std({ color: 0xffffff, roughness: .75, map: pcbTex(1) }),
  inter: () => std({ color: 0x9aa7b4, metalness: .55, roughness: .45, map: gridTex("inter", "#6f7c89") }),
  side: () => std({ color: 0x1a2733, roughness: .45, metalness: .5 }),
  lid: () => std({ color: 0x9fadba, metalness: .85, roughness: .42, transparent: true }),
  hbmL: i => std({ color: i % 2 ? 0x34598f : 0x4a77b8, roughness: .55, metalness: .25, emissive: 0x16325a, emissiveIntensity: .18 }),
  hbmBase: () => std({ color: 0x24406a, roughness: .5, metalness: .4 }),
  spare: () => std({ color: 0x4a5866, roughness: .7, transparent: true, opacity: .55 }),
  gold: () => std({ color: 0xb8964f, metalness: .8, roughness: .45 }),
  copper: () => std({ color: 0xa8734d, metalness: .6, roughness: .5, transparent: true }),
  alu: () => std({ color: 0x8fa3b3, metalness: .85, roughness: .38, transparent: true }),
  dark: () => std({ color: 0x1b2633, metalness: .5, roughness: .5, transparent: true }),
  steel: () => std({ color: C.steel, metalness: .7, roughness: .45 }),
  glow: (c, k = 1.6) => new MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: k, roughness: .4 }),
  ghost: c => new MeshBasicMaterial({ color: c, transparent: true, opacity: .14, depthWrite: false, side: DoubleSide })
};
// a die: textured on top, dark on the sides
function dieMesh(w, d, h, kind, label) {
  const top = std({ color: 0xffffff, roughness: .32, metalness: .45, map: dieTop(kind, label, w / d), emissive: 0xffffff, emissiveMap: dieTop(kind, label, w / d), emissiveIntensity: .42 });
  const side = M.side();
  const m = new Mesh(new BoxGeometry(w, h, d), [side, side, top, side, side, side]);
  m.position.y = h / 2;
  return m;
}
const box = (w, h, d, mat, x = 0, y = 0, z = 0) => { const m = new Mesh(new BoxGeometry(w, h, d), mat); m.position.set(x, y + h / 2, z); return m; };
const rbox = (w, h, d, r, mat, x = 0, y = 0, z = 0) => { const m = new Mesh(new RoundedBoxGeometry(w, h, d, 3, r), mat); m.position.set(x, y + h / 2, z); return m; };

/* ---------------------------------------------------------------- layers */
// one named slab of the drawing; `off` is where it sits when fully pulled apart
function layer(key, title, detail, link, off, extra = {}) {
  const g = new Group(); g.name = key;
  title = title.charAt(0).toUpperCase() + title.slice(1);
  return { key, title, detail, link: link ? THESIS[link] : null, group: g, off: off.clone ? off : new Vector3(...off), ...extra };
}
const fmt = n => n.toLocaleString("en-US");
// what a die looks like, and which thesis it leads back to
const KIND = c => c.geo.kind || (c.geo.sramDie ? "sram" : { nv: "gpu", amd: "gpu", tpu: "tpu" }[c.fam] || "asic");
const DIELINK = c => c.geo.dieLink || (c.fam === "nv" ? "names" : c.fam === "amd" ? "cuda" : "asic");
const WORD = c => c.geo.word || ({ nv: "GPU", amd: "GPU" }[c.fam] || "chip");
const trs = n => n >= 1000 ? `${fmt(n / 1000)} trillion` : `${fmt(n)} billion`;

/* ---------------------------------------------------------------- an HBM stack: a base die and its DRAM layers, which fan out when pulled apart */
function hbmStack(spec, x, z, spare) {
  const g = new Group(); g.position.set(x, 0, z);
  const [w, d] = spec.big ? [12.6, 11] : [11, 10];
  const layers = [];
  if (spare) {
    g.add(box(w, 1.2, d, M.spare()));
    return { g, layers, w, d };
  }
  const n = spec.high || 8, base = box(w, .32, d, M.hbmBase());
  g.add(base);
  const t = .9 / n + .05;
  for (let i = 0; i < n; i++) {
    const top = i === n - 1;
    const mat = top ? std({ color: 0xffffff, map: hbmTop(spec.gen), roughness: .4, metalness: .3 }) : M.hbmL(i);
    const m = new Mesh(new BoxGeometry(w, t, d), top ? [M.hbmL(i), M.hbmL(i), mat, M.hbmL(i), M.hbmL(i), M.hbmL(i)] : mat);
    m.userData.y0 = .32 + t * i + t / 2; m.userData.i = i + 1; m.userData.thin = !top && i > 0;
    m.position.y = m.userData.y0;
    g.add(m); layers.push(m);
  }
  return { g, layers, w, d };
}

/* ---------------------------------------------------------------- a package: substrate, interposer, dies, memory, lid */
export function pkg(chip, opt = {}) {
  const G = chip.geo, L = [];
  const [dw, dd] = G.die;
  const H = G.hbm, dies = [], hbm = [], small = [];
  // lay the floorplan out
  const hw = H ? (H.big ? 12.6 : 11) : 0, hd = H ? (H.big ? 11 : 10) : 0, gap = 1.2;
  const lay = G.layout;
  if (lay === "mono") {
    dies.push([0, 0, dw, dd]);
    if (H) {
      const perSide = Math.ceil(H.n / 2), span = perSide * hd + (perSide - 1) * gap;
      for (let s = -1; s <= 1; s += 2) for (let i = 0; i < perSide && hbm.length < H.n; i++)
        hbm.push([s * (dw / 2 + gap + hw / 2), -span / 2 + hd / 2 + i * (hd + gap)]);
    }
  } else if (lay === "dual") {
    // two or more dies in a row, memory above and below each one
    const nd = G.nd || 2;
    for (let i = 0; i < nd; i++) dies.push([(i - (nd - 1) / 2) * (dw + 1), 0, dw, dd]);
    if (H) {
      const per = H.n / (2 * nd); // per die, per edge
      for (const [cx] of dies) for (let e = -1; e <= 1; e += 2) for (let i = 0; i < per; i++)
        hbm.push([cx - (per - 1) * (hw + gap) / 2 + i * (hw + gap), e * (dd / 2 + gap + hd / 2)]);
    }
    if (G.io) { const [a, b] = G.io; small.push([-(dw + 1 + gap + a[1] / 2), 0, a[1], a[2], "io", a[0]]); small.push([(dw + 1 + gap + b[1] / 2), 0, b[1], b[2], "io", b[0]]); }
  } else if (lay === "trn") {
    for (let s = -1; s <= 1; s += 2) dies.push([s * (dw / 2 + .6), 0, dw, dd]);
    for (const [cx] of dies) for (let e = -1; e <= 1; e += 2) hbm.push([cx + Math.sign(cx) * (dw / 2 + gap + hw / 2), e * (hd / 2 + gap / 2)]);
    if (G.blanks) { small.push([0, dd / 2 + 4.5, 10, 6, "io", "blank"]); small.push([0, -(dd / 2 + 4.5), 10, 6, "io", "blank"]); }
  } else if (lay === "mtia") {
    for (let s = -1; s <= 1; s += 2) dies.push([s * (dw / 2 + .6), 0, dw, dd]);
    small.push([0, dd / 2 + 5, 14, 7, "io", "network"], [0, -(dd / 2 + 5), 14, 7, "io", "network"], [0, dd / 2 + 13, 8, 6, "io", "I/O"]);
    for (const [cx] of dies) for (let e = -1; e <= 1; e += 2) hbm.push([cx + Math.sign(cx) * (dw / 2 + gap + hw / 2), e * (hd / 2 + gap / 2) * 1.0]);
  } else if (lay === "ascend") {
    for (let s = -1; s <= 1; s += 2) dies.push([s * (dw / 2 + .6), 0, dw, dd]);
    for (let s = -1; s <= 1; s += 2) small.push([s * (dw / 2 + .6), dd / 2 + 5.5, 12, 8, "io", "I/O die"]);
    const per = H.n / 2, span = per * hd + (per - 1) * gap;
    for (const [cx] of dies) for (let i = 0; i < per; i++) hbm.push([cx + Math.sign(cx) * (dw / 2 + gap + hw / 2), -span / 2 + hd / 2 + i * (hd + gap) + 1]);
  } else if (lay === "grid") {
    // compute chiplets in a grid, memory down the left and right
    const [gc, gr] = G.grid;
    for (let i = 0; i < gc; i++) for (let j = 0; j < gr; j++) dies.push([(i - (gc - 1) / 2) * (dw + .8), (j - (gr - 1) / 2) * (dd + .8), dw, dd]);
    const bw = gc * dw + (gc - 1) * .8, per = H.n / 2, span = per * hd + (per - 1) * gap;
    for (let s = -1; s <= 1; s += 2) for (let i = 0; i < per; i++) hbm.push([s * (bw / 2 + gap + hw / 2), -span / 2 + hd / 2 + i * (hd + gap)]);
  } else if (lay === "amd3d") {
    // I/O base dies in a grid, compute chiplets bonded on top, memory down the left and right
    const [bc, br] = G.base;
    for (let i = 0; i < bc; i++) for (let j = 0; j < br; j++) dies.push([(i - (bc - 1) / 2) * (dw + .6), (j - (br - 1) / 2) * (dd + .6), dw, dd]);
    const bw = bc * dw + (bc - 1) * .6, per = H ? H.n / 2 : 0, span = per * hd + (per - 1) * gap;
    for (let s = -1; s <= 1; s += 2) for (let i = 0; i < per; i++) hbm.push([s * (bw / 2 + gap + hw / 2), -span / 2 + hd / 2 + i * (hd + gap)]);
  } else if (lay === "mi455") {
    for (let s = -1; s <= 1; s += 2) dies.push([s * (dw / 2 + .6), 0, dw, dd]);
    const per = 3;
    for (const [cx] of dies) for (let e = -1; e <= 1; e += 2) for (let i = 0; i < per; i++)
      hbm.push([cx - (per - 1) * (hw + gap) / 2 + i * (hw + gap) + Math.sign(cx) * 2, e * (dd / 2 + gap + hd / 2)]);
  } else if (lay === "hub") {
    // one compute die in the middle; a memory die on each side of each half feeds its own stacks; I/O dies above and below
    dies.push([0, 0, dw, dd]);
    const [mw, md] = G.memDie || [7, 12], per = H.n / 4;
    for (let s = -1; s <= 1; s += 2) for (let j = -1; j <= 1; j += 2) {
      const mz = j * (hd + gap);
      small.push([s * (dw / 2 + gap + mw / 2), mz, mw, md, "io", "memory"]);
      for (let i = 0; i < per; i++) hbm.push([s * (dw / 2 + gap + mw + gap + hw / 2), mz + (i - (per - 1) / 2) * (hd + gap)]);
    }
    for (let j = -1; j <= 1; j += 2) small.push([0, j * (dd / 2 + gap + 4), 14, 8, "io", "I/O"]);
  }
  if (G.extra) G.extra.forEach(([nm, w, d, x, z]) => small.push([x, z, w, d, "io", nm]));
  // bounding box of everything on the interposer
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  const grow = (x, z, w, d) => { x0 = Math.min(x0, x - w / 2); x1 = Math.max(x1, x + w / 2); z0 = Math.min(z0, z - d / 2); z1 = Math.max(z1, z + d / 2); };
  dies.forEach(([x, z, w, d]) => grow(x, z, w, d)); hbm.forEach(([x, z]) => grow(x, z, hw, hd)); small.forEach(([x, z, w, d]) => grow(x, z, w, d));
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, iw = x1 - x0 + 3, id = z1 - z0 + 3;
  const shift = (x, z) => [x - cx, z - cz];
  const sw = iw + (G.inter ? 22 : 14), sd = id + (G.inter ? 22 : 14);
  const k = Math.max(sw, sd) / 70;  // how far things fly apart scales with the package
  const bare = opt.bare;            // inside a superchip there's no lid and no balls

  // solder balls
  if (!bare) {
    const Lb = layer("bga", "Solder balls", `Thousands of contacts that join the package to the board`, null, [0, -7 * k, 0]);
    const pitch = Math.max(1.1, Math.sqrt(sw * sd / 3200)), nx = Math.floor((sw - 3) / pitch), nz = Math.floor((sd - 3) / pitch);
    const im = new InstancedMesh(new SphereGeometry(pitch * .32, 8, 6), M.gold(), nx * nz), o = new Object3D();
    let n = 0;
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { o.position.set(-((nx - 1) * pitch) / 2 + i * pitch, -pitch * .2, -((nz - 1) * pitch) / 2 + j * pitch); o.updateMatrix(); im.setMatrixAt(n++, o.matrix); }
    Lb.group.add(im); L.push(Lb);
  }
  // substrate
  const Ls = layer("sub", "Package substrate", G.inter ? "Fans the interposer’s fine wiring out to board-sized contacts" : "Carries the die’s wiring out to the board", "backend", [0, 0, 0]);
  Ls.group.add(rbox(sw, 1.6, sd, .8, M.sub(), 0, 0, 0)); L.push(Ls);
  let y = 1.6;
  // interposer
  if (G.inter) {
    const txt = {
      "CoWoS-S": "CoWoS-S: one slab of silicon wiring, so memory sits millimetres from the compute",
      "CoWoS-L": "CoWoS-L: silicon bridges in an organic layer, so the package can outgrow one slab of silicon",
      "CoWoS": "TSMC CoWoS: silicon wiring that puts memory millimetres from the compute",
      "EFB bridges": "Elevated fan-out bridges: small slivers of silicon link each die to its memory, instead of one big interposer"
    }[G.inter] || "A silicon interposer: wiring far finer than any circuit board, linking dies to memory";
    const Li = layer("inter", G.inter.startsWith("CoWoS") ? `Interposer · ${G.inter}` : G.inter === "EFB bridges" ? "Silicon bridges · EFB" : "Interposer", txt, "backend", [0, 6 * k, 0]);
    Li.group.add(box(iw, .7, id, M.inter(), 0, y, 0)); L.push(Li);
    y += .7;
  }
  // compute dies
  const kind = KIND(chip), stacked = lay === "mi455" || lay === "amd3d";
  const nd = dies.length;
  const dieDetail = (() => {
    const bits = [];
    if (chip.num.tr) bits.push(`${trs(chip.num.tr)} transistors${nd > 1 ? " across both" : ""}`);
    if (chip.num.node) bits.push(chip.num.node);
    if (G.sram) bits.push(`${G.sram} MB of SRAM on chip`);
    if (G.sramDie) bits.push(`about 500 MB of SRAM, no HBM`);
    return bits.join(" · ") || "Design details not published";
  })();
  const T = G.top || { name: "Compute chiplets", node: null, per: [2, 2], tag: "XCD" };
  const dieTitle = stacked ? `${G.baseName || "Base dies"} ×${nd}${G.baseNode ? ` (${G.baseNode})` : ""}` : nd > 1 ? `${G.dieName} ×${nd}${G.link ? ` · joined by ${G.link}` : ""}` : /(die|chiplet)$/i.test(G.dieName) ? G.dieName : `${G.dieName} die`;
  const Ld = layer("die", dieTitle, stacked ? (G.baseDetail || "Cache and fabric dies that carry the memory controllers") : dieDetail, DIELINK(chip), [0, 13 * k, 0]);
  dies.forEach(([x, z, w, d]) => { const [sx, sz] = shift(x, z); const m = dieMesh(w, d, .9, stacked ? "base" : kind, stacked ? (G.baseTag || "base die") : G.dieName); m.position.x = sx; m.position.z = sz; m.position.y += y; Ld.group.add(m); });
  L.push(Ld);
  // 3D-stacked compute chiplets (AMD)
  if (stacked) {
    const [pc, pr] = T.per, n3 = nd * pc * pr;
    const Lc = layer("stack", `${T.name} ×${n3}${T.node ? ` (${T.node})` : ""}, bonded on top`, chip.num.tr ? `${trs(chip.num.tr)} transistors in all · stacked with hybrid bonding` : "Stacked with hybrid bonding, copper to copper", "heat", [0, 21 * k, 0]);
    dies.forEach(([x, z, w, d]) => { for (let i = 0; i < pc; i++) for (let j = 0; j < pr; j++) { const [sx, sz] = shift(x + (i - (pc - 1) / 2) * (w / pc), z + (j - (pr - 1) / 2) * (d / pr)); const m = dieMesh(w / pc - 1, d / pr - 1, .7, kind === "asic" ? "asic" : "gpu", T.tag || "XCD"); m.position.x = sx; m.position.z = sz; m.position.y += y + .9; Lc.group.add(m); } });
    L.push(Lc);
  }
  // small chiplets
  if (small.length) {
    const io = small.filter(s => s[2] > .5);
    const blank = io.every(s => s[5] === "blank");
    const Lx = layer("io", G.extraTitle || (blank ? `Structural dies ×${io.length}` : G.io ? "Link chiplets" : `I/O and network chiplets ×${io.length}`),
      G.extraDetail || (blank ? "Small extra dies that fill out the package" : G.io ? "NVLink 6 to the other 71 GPUs, NVLink-C2C to the CPU" : "The wiring to memory, the network and the other chips"),
      null, [0, 13 * k, 0]);
    io.forEach(([x, z, w, d, kd, nm]) => { const [sx, sz] = shift(x, z); const m = dieMesh(w, d, .7, "io", nm); m.position.x = sx; m.position.z = sz; m.position.y += y; Lx.group.add(m); });
    L.push(Lx);
  }
  // memory
  if (H) {
    const act = H.active || H.n, cap = H.gb ? `${H.gb} GB each` : "capacity not disclosed";
    const Lh = layer("hbm", `${H.gen} stacks ×${H.n}`, `${cap} · ${H.high} DRAM layers high${act < H.n ? ` · ${act} of ${H.n} in use` : ""}`, "memory", [0, 13 * k, 0], { stacks: [] });
    hbm.forEach(([x, z], i) => {
      const [sx, sz] = shift(x, z);
      const st = hbmStack(H, sx, sz, i >= act);
      st.g.position.y = y; Lh.group.add(st.g); Lh.stacks.push(st);
    });
    // pulled apart, the stack's own layers fan out too
    Lh.tick = f => Lh.stacks.forEach(st => st.layers.forEach(m => { m.position.y = m.userData.y0 + m.userData.i * f * .55; }));
    L.push(Lh);
  }
  // lid
  if (!bare) {
    const Ll = layer("lid", "Lid", chip.num.pw ? `A metal heat spreader that carries ${fmt(chip.num.pw)} W off the dies` : "A metal heat spreader that carries the heat off the dies", "heat", [0, 30 * k, -6 * k], { fade: true });
    Ll.group.add(rbox(iw + 6, 2.2, id + 6, .6, M.lid(), 0, y + 1.6, 0)); L.push(Ll);
  }
  return { layers: L, size: [sw, sd], k };
}

/* ---------------------------------------------------------------- a PCIe card or a compute module: board, memory chips, the chip, a heatsink */
function card(chip) {
  const G = chip.geo, L = [];
  const [bl, bw] = G.board, k = bl / 170, mod = G.module;
  const boardTitle = G.boardTitle || (mod ? "Compute module" : G.low ? "Low-profile PCIe card" : "Full-size PCIe card");
  const boardDetail = G.boardDetail || (G.sata ? "Built to slide into a server’s drive bay" : mod ? "The board the chip and its memory sit on" : chip.fam === "nv" ? "Plugs into a server’s PCIe slot; no NVLink" : "Plugs into a server’s PCIe slot");
  const Lb = layer("board", boardTitle, boardDetail, null, [0, 0, 0]);
  Lb.group.add(box(bl, 1.6, bw, M.pcb()));
  const o = new Object3D();
  if (!mod) {
    // gold fingers along the slot edge
    const fingers = new InstancedMesh(new BoxGeometry(1.1, .2, 7), M.gold(), 60);
    for (let i = 0; i < 60; i++) { o.position.set(-bl * .3 + i * 1.6, 1.7, bw / 2 - 3.5); o.updateMatrix(); fingers.setMatrixAt(i, o.matrix); }
    Lb.group.add(fingers);
    Lb.group.add(box(2, G.low ? 60 : 100, bw, M.steel(), bl / 2 + 1, -20, 0)); // bracket
  }
  L.push(Lb);
  const gx = G.gx ?? -bl * .08, gz = -bw * .05;
  const word = WORD(chip), kind = KIND(chip);
  const nd = G.dies || 1;
  const Lg = layer("die", `${G.dieName} ${word}${nd > 1 ? ` ×${nd}` : ""}`, [chip.num.tr && `${trs(chip.num.tr)} transistors`, chip.num.node, G.sram && `${G.sram >= 1000 ? fmt(G.sram / 1000) + " GB" : G.sram + " MB"} of SRAM on chip`].filter(Boolean).join(" · ") || "Design details not published", DIELINK(chip), [0, 10 * k, 0]);
  for (let i = 0; i < nd; i++) {
    const x = gx + (i - (nd - 1) / 2) * (G.die[0] + 24);
    Lg.group.add(rbox(G.die[0] + 16, 1.4, G.die[1] + 16, .5, M.sub(), x, 1.6, gz));
    const dm = dieMesh(G.die[0], G.die[1], .9, kind, G.dieName); dm.position.set(x, dm.position.y + 3, gz); Lg.group.add(dm);
  }
  L.push(Lg);
  if (G.mem) {
    const Lm = layer("mem", `${G.mem.title || "Memory chips"} ×${G.mem.n}`, G.mem.label, "memory", [0, 10 * k, 0]);
    const n = G.mem.n, [mw, md] = G.mem.size || [14, 12];
    if (n <= 12 && nd === 1) {
      const r = Math.max(G.die[0], G.die[1]) / 2 + 22;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + Math.PI / n;
        Lm.group.add(rbox(mw, 1.1, md, .3, M.dark(), gx + Math.cos(a) * r * 1.3, 1.6, gz + Math.sin(a) * r * .72));
      }
    } else {
      // two rows, above and below the chips
      const per = Math.ceil(n / 2), step = Math.min(mw + 3, (bl * .9) / per);
      for (let i = 0; i < n; i++) {
        const row = i < per ? -1 : 1, j = i < per ? i : i - per, cnt = row < 0 ? per : n - per;
        Lm.group.add(rbox(Math.min(mw, step - 2), 1.1, md, .3, M.dark(), gx - (cnt - 1) * step / 2 + j * step, 1.6, gz + row * (G.die[1] / 2 + 8 + md / 2 + 4)));
      }
    }
    L.push(Lm);
  }
  const hl = bl * .86, hw = bw * .86;
  if (G.cooler === "plate") {
    const Lc = layer("cooler", "Cold plate", chip.num.pw ? `Liquid carries ${fmt(chip.num.pw)} W off the chip` : "Liquid carries the heat off the chip", "heat", [0, 40 * k, -10 * k], { fade: true });
    Lc.group.add(rbox(hl * .7, 6, hw * .8, 1.2, M.copper(), gx, 6, gz));
    L.push(Lc);
  } else if (G.cooler !== "none") {
    const Lc = layer("cooler", G.cooler === "shroud" ? "Heatsink and shroud" : "Heatsink", chip.num.pw ? `Passive: the server’s fans push air through it to shed ${fmt(chip.num.pw)} W` : "Passive: the server’s fans push air through it", "heat", [0, 48 * k, -10 * k], { fade: true });
    const ny = Math.round(hl / 3.2);
    Lc.group.add(box(hl, 2, hw, M.alu(), -bl * .04, 10, 0));
    const fins = new InstancedMesh(new BoxGeometry(.8, G.cooler === "shroud" ? 26 : 16, hw), M.alu(), ny);
    for (let i = 0; i < ny; i++) { o.position.set(-bl * .04 - hl / 2 + i * 3.2, 12 + (G.cooler === "shroud" ? 13 : 8), 0); o.updateMatrix(); fins.setMatrixAt(i, o.matrix); }
    Lc.group.add(fins);
    if (G.cooler === "shroud") Lc.group.add(rbox(hl + 6, 32, hw + 6, 2, M.ghost(C.dim), -bl * .04, 8, 0));
    L.push(Lc);
  }
  return { layers: L, size: [bl, bw], k };
}

/* ---------------------------------------------------------------- a training tile: a grid of dies on one carrier (Tesla Dojo) */
function tile(chip) {
  const G = chip.geo, L = [], n = G.grid || 5, [dw, dd] = G.die, gap = 1.6;
  const span = n * dw + (n - 1) * gap, k = span / 70;
  const Lb = layer("board", "Power and I/O board", "Power comes in from the top; data leaves through the edges", null, [0, 0, 0]);
  Lb.group.add(box(span + 60, 4, span + 60, M.pcb()));
  L.push(Lb);
  const Lc = layer("inter", G.carrier || "Fan-out wafer carrier", G.carrierDetail || "One reconstituted wafer wires all the dies to each other at full speed", "backend", [0, 8 * k, 0]);
  Lc.group.add(box(span + 8, 1, span + 8, M.inter(), 0, 4, 0));
  L.push(Lc);
  const Ld = layer("die", `${G.dieName} ×${n * n}`, [chip.num.tr && `${trs(chip.num.tr)} transistors each`, chip.num.node, G.sram && `${G.sram} MB of SRAM each`].filter(Boolean).join(" · "), "asic", [0, 16 * k, 0]);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const m = dieMesh(dw, dd, .9, "asic", G.dieName); m.position.x = (i - (n - 1) / 2) * (dw + gap); m.position.z = (j - (n - 1) / 2) * (dd + gap); m.position.y += 5; Ld.group.add(m); }
  L.push(Ld);
  const Lp = layer("power", `Voltage regulators ×${n * n}`, G.powerDetail || "Each die gets its own power module, stacked straight on top", "heat", [0, 26 * k, 0]);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) Lp.group.add(rbox(dw * .8, 5, dd * .8, .6, M.dark(), (i - (n - 1) / 2) * (dw + gap), 7, (j - (n - 1) / 2) * (dd + gap)));
  L.push(Lp);
  const Lq = layer("plate", "Cold plate", chip.num.pw ? `Water carries about ${fmt(chip.num.pw / 1000)} kW off the tile` : "Water carries the heat off the tile", "heat", [0, 40 * k, -10 * k], { fade: true });
  Lq.group.add(rbox(span + 16, 10, span + 16, 2, M.copper(), 0, 14, 0));
  L.push(Lq);
  return { layers: L, size: [span + 60, span + 60], k };
}

/* ---------------------------------------------------------------- a superchip: one CPU, two GPUs, cold plates */
function superchip(chip) {
  const G = chip.geo, gpu = byId(G.gpu), L = [];
  const bl = 250, bw = 160, k = 2.4;
  const Lb = layer("board", `Superchip board · NVLink-C2C`, `The CPU and both GPUs share memory over NVLink-C2C at ${G.c2c}`, null, [0, 0, 0]);
  Lb.group.add(box(bl, 2, bw, M.pcb()));
  // the C2C links glow between the CPU and each GPU
  for (const s of [-1, 1]) {
    const curve = new CatmullRomCurve3([new Vector3(-62, 2.4, 0), new Vector3(-20, 2.4, s * 22), new Vector3(40, 2.4, s * 38)]);
    Lb.group.add(new Mesh(new TubeGeometry(curve, 40, .9, 6), M.glow(C.teal, 2.2)));
  }
  L.push(Lb);
  // two GPU packages, built the same way as the GPU on its own
  const Lg = layer("gpu", `${gpu.name.replace(" GPU", "")} GPUs ×2`, `${gpu.num.mem[0]} GB ${gpu.num.mem[1]} each at ${gpu.num.bw} TB/s`, "memory", [0, 14 * k, 0]);
  for (const s of [-1, 1]) {
    const p = pkg(gpu, { bare: true }), grp = new Group();
    p.layers.forEach(l => grp.add(l.group));
    const hb = p.layers.find(l => l.key === "hbm"); if (hb && hb.tick) hb.tick(0);
    grp.position.set(48, 2, s * 40); grp.scale.setScalar(.92);
    Lg.group.add(grp);
  }
  L.push(Lg);
  const Lc = layer("cpu", `${G.cpu} CPU`, `${G.cpuCores} Arm cores · it feeds the GPUs and holds the overflow`, null, [0, 14 * k, 0]);
  Lc.group.add(rbox(44, 1.6, 44, .6, M.sub(), -70, 2, 0));
  const cd = dieMesh(26, 24, .9, "cpu", G.cpu); cd.position.set(-70, cd.position.y + 3.6, 0); Lc.group.add(cd);
  L.push(Lc);
  const Lm = layer("mem", G.cpu === "Vera" ? "SOCAMM memory modules" : "LPDDR5X memory", `${G.cpuMem} for the CPU, which the GPUs can reach too`, "memory", [0, 14 * k, 0]);
  if (G.cpu === "Vera") for (const s of [-1, 1]) Lm.group.add(rbox(90, 3, 16, .6, M.dark(), -70, 2, s * 46));
  else for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; Lm.group.add(rbox(9, 1.1, 7, .3, M.dark(), -70 + Math.cos(a) * 34, 2, Math.sin(a) * 34)); }
  L.push(Lm);
  const Lp = layer("plate", "Cold plates", "Liquid runs over every chip: there are no fans on the hot parts", "heat", [0, 42 * k, -14 * k], { fade: true });
  [[48, -40, 70, 66], [48, 40, 70, 66], [-70, 0, 50, 50]].forEach(([x, z, w, d]) => Lp.group.add(rbox(w, 7, d, 1.5, M.copper(), x, 9, z)));
  const pipe = new CatmullRomCurve3([new Vector3(-110, 18, 0), new Vector3(-70, 18, 0), new Vector3(0, 20, 0), new Vector3(48, 18, -40), new Vector3(48, 18, 40), new Vector3(110, 18, 40)]);
  Lp.group.add(new Mesh(new TubeGeometry(pipe, 80, 2.4, 8), M.copper()));
  L.push(Lp);
  return { layers: L, size: [bl, bw], k };
}

/* ---------------------------------------------------------------- the rack */
function rack(chip) {
  const G = chip.geo, L = [];
  const W = 600, D = 1100, Hh = 2300, k = 22;
  const U = 44.45;
  // the column of trays, top to bottom
  const col = [...Array(4).fill("p"), ...Array(10).fill("c"), ...Array(9).fill("s"), ...Array(8).fill("c"), ...Array(4).fill("p")];
  const y0 = 320, trays = { p: [], c: [], s: [] };
  col.forEach((t, i) => trays[t].push(y0 + (col.length - 1 - i) * (U + 4)));
  const mk = (t, key, title, detail, link, off, led) => {
    const Lt = layer(key, title, detail, link, off, { trays: [] });
    trays[t].forEach(y => {
      const g = new Group(); g.position.y = y;
      g.add(box(W - 60, U - 4, D - 120, M.dark(), 0, 0, 0));
      g.add(box(W - 64, U - 10, 2, std({ color: 0x223246, roughness: .5, metalness: .6 }), 0, 3, (D - 120) / 2 + 1));
      for (let i = 0; i < 6; i++) g.add(box(10, 4, 1, M.glow(led, 2.4), -W / 2 + 70 + i * 18, U / 2 - 6, (D - 120) / 2 + 2.5));
      g.userData.y0 = y; Lt.group.add(g); Lt.trays.push(g);
    });
    // pulled apart, the trays fan out like an accordion as they slide forward
    Lt.tick = f => Lt.trays.forEach((g, i) => { g.position.y = g.userData.y0 + (g.userData.y0 - 1100) * .22 * f; });
    L.push(Lt);
  };
  mk("c", "compute", "Compute trays ×18", `2 superchips each: 4 GPUs and 2 ${G.cpu} CPUs a tray`, "ooms", [0, 0, 520], C.teal);
  mk("s", "switch", "NVLink switch trays ×9", "Switch chips that wire every GPU to every other GPU in the rack", "ooms", [0, 0, 300], C.beat);
  mk("p", "power", "Power shelves", G.kw ? `Turn the building’s power into DC for about ${G.kw} kW of chips` : "Turn the building’s power into DC for the trays", "heat", [0, 0, 160], C.coral);
  const Ls = layer("spine", G.spine === "cableless" ? "NVLink spine · cable-free trays" : "NVLink spine · copper cables",
    G.spine === "cableless" ? "Trays plug straight into the backplane: no cables to route by hand" : "Copper down the back of the rack links all 72 GPUs, no optics needed", "ooms", [0, 0, -420]);
  if (G.spine === "cableless") { Ls.group.add(box(W - 80, 1500, 20, M.dark(), 0, 420, -(D / 2) + 30)); for (let i = 0; i < 9; i++) Ls.group.add(box(W - 120, 6, 4, M.glow(C.beat, 1.2), 0, 520 + i * 150, -(D / 2) + 42)); }
  else {
    const n = 36, im = new InstancedMesh(new CylinderGeometry(4, 4, 1500, 8), std({ color: 0x2f3a46, roughness: .6, metalness: .5 }), n), o = new Object3D();
    for (let i = 0; i < n; i++) { o.position.set(-W / 2 + 60 + i * ((W - 120) / (n - 1)), 1170, -(D / 2) + 40 + (i % 3) * 12); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }
    Ls.group.add(im);
  }
  L.push(Ls);
  const Lf = layer("frame", "Rack and coolant manifold", "Liquid in and out of every tray; the rack weighs well over a tonne", "heat", [0, 0, 0], { fade: true });
  const post = M.steel();
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) Lf.group.add(box(30, Hh, 30, post, sx * (W / 2 - 15), 0, sz * (D / 2 - 15)));
  Lf.group.add(box(W, 30, D, post, 0, Hh - 30, 0)); Lf.group.add(box(W, 60, D, post, 0, 0, 0));
  for (const [sx, c] of [[-1, C.teal], [1, C.coral]]) Lf.group.add(box(26, 1700, 26, M.glow(c, .7), sx * (W / 2 - 60), 300, -(D / 2) + 90));
  L.push(Lf);
  return { layers: L, size: [W, D], k, tall: Hh };
}

/* ---------------------------------------------------------------- the wafer */
function wafer(chip) {
  const G = chip.geo, L = [], s = G.side, k = 4.2, N = chip.num;
  const Lb = layer("board", "Main board and power", "Power comes in from the back, straight up into the wafer", null, [0, 0, 0]);
  Lb.group.add(box(s + 90, 6, s + 90, M.pcb()));
  L.push(Lb);
  const Lw = layer("wafer", "The 300 mm wafer it’s cut from", "Cerebras keeps the biggest square that fits and drops the round edges", null, [0, 30 * k, 0], { ghost: true });
  const disc = new Mesh(new CircleGeometry(150, 96), M.ghost(C.tealHi)); disc.rotation.x = -Math.PI / 2; disc.position.y = 6.2; Lw.group.add(disc);
  const ring = new Mesh(new CylinderGeometry(150, 150, .4, 96, 1, true), M.ghost(C.tealHi)); ring.position.y = 6.2; Lw.group.add(ring);
  L.push(Lw);
  const memTxt = N.mem ? `${fmt(N.mem[0])} GB of SRAM` : "SRAM";
  const Le = layer("wse", `${chip.name} · ${G.grid[0] * G.grid[1]} dies as one chip`, `${trs(N.tr)} transistors, ${fmt(G.cores)} cores and ${memTxt} on ${fmt(46225)} mm²`, "asic", [0, 30 * k, 0]);
  const top = std({ color: 0xffffff, map: waferTop(...G.grid), emissive: 0xffffff, emissiveMap: waferTop(...G.grid), emissiveIntensity: .5, roughness: .3, metalness: .4 });
  const m = new Mesh(new BoxGeometry(s, 1.4, s), [M.side(), M.side(), top, M.side(), M.side(), M.side()]); m.position.y = 7; Le.group.add(m);
  L.push(Le);
  const Lh = layer("scale", "One H100 die, for scale", "814 mm² against 46,225 mm²: about 57 of them would fit", "names", [0, 30 * k, 0]);
  const hd = dieMesh(28.5, 28.6, 1.4, "gpu", "GH100"); hd.position.set(s / 2 + 26, hd.position.y + 6.4, -s / 2 + 16); Lh.group.add(hd);
  L.push(Lh);
  const Lp = layer("plate", "Cold plate", G.plate || "Water cools the whole wafer from above", "heat", [0, 70 * k, -10 * k], { fade: true });
  Lp.group.add(rbox(s + 30, 16, s + 30, 3, M.copper(), 0, 12, 0));
  for (const sx of [-1, 1]) Lp.group.add(new Mesh(new CylinderGeometry(7, 7, 60, 16), M.copper()).translateX(sx * 80).translateY(50));
  L.push(Lp);
  return { layers: L, size: [s + 90, s + 90], k };
}

/* ---------------------------------------------------------------- one view of a chip (a rack's ladder has three) */
export function buildView(chip, level) {
  const lv = level || (chip.ladder ? chip.ladder[0] : chip.tmpl);
  let v;
  if (lv === "rack") v = rack(chip);
  else if (lv === "super") v = superchip(chip);
  else if (lv === "gpu") v = pkg(byId(chip.geo.gpu));
  else if (chip.tmpl === "card") v = card(chip);
  else if (chip.tmpl === "wafer") v = wafer(chip);
  else if (chip.tmpl === "tile") v = tile(chip);
  else v = pkg(chip);
  const root = new Group();
  v.layers.forEach((l, i) => { l.i = i; root.add(l.group); l.group.traverse(o => { if (o.isMesh || o.isInstancedMesh) o.userData.layer = l.key; }); });
  v.root = root; v.level = lv;
  v.ref = lv === "rack" ? "person" : "card";
  return v;
}
