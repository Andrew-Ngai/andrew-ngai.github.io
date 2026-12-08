(() => {
"use strict";
const __APP = window.__APP;
const { $, $$, ICON, STARGATE, US48, board, byId, calm, echo, memo, mono, near, route, stop, tally, track, words, VIZ, VIZ_INIT } = __APP;
Object.assign(VIZ, {
  automate() {
    const nodes = [[200, 72, "Agents"], [311, 264, "AI research"], [89, 264, "Better models"]];
    const tx = t => 40 + (t - 2024.2) * (320 / 4.2);
    return `<div class="viz" data-step="1">
      <div class="frame f1"><svg viewBox="0 0 400 400" role="img" aria-label="A loop: agents run AI research, which produces better models, which become better agents.">
        <circle class="v-ring" cx="200" cy="200" r="130"/>
        <circle class="v-run" cx="200" cy="200" r="130" transform="rotate(-90 200 200)"/>
        ${nodes.map(([x, y, l]) => `<g class="v-node"><circle cx="${x}" cy="${y}" r="56"/><text x="${x}" y="${y + 6}">${l}</text></g>`).join("")}
        <text x="200" y="196" text-anchor="middle" class="t-strong" font-size="22">Automate</text>
        <text x="200" y="222" text-anchor="middle" font-size="17">one job</text>
      </svg><p class="cap">Aschenbrenner’s shortcut: automate the one job whose output improves every other job.</p></div>
      <div class="frame f2"><div class="ratio" role="img" aria-label="3.1 agent-workdays for every human workday">
        <div class="r-row"><span class="r-l">Human workdays</span><div class="r-blocks"><i class="h">8h</i></div></div>
        <div class="r-row"><span class="r-l">Agent workdays</span><div class="r-blocks"><i>8h</i><i>8h</i><i>8h</i><i class="sliver"></i></div></div>
        <p class="r-big">3.1 : 1</p>
      </div><p class="cap">OpenAI’s research org, mid-August 2026. Each block is an eight-hour workday; agent days are machine runtime.</p></div>
      <div class="frame f3"><svg viewBox="0 0 400 270" role="img" aria-label="Timeline from Situational Awareness in June 2024 to an automated research intern in September 2026 to a targeted automated AI researcher in March 2028.">
        <line class="ax" x1="30" y1="135" x2="372" y2="135"/>
        ${[2025, 2026, 2027, 2028].map(y => `<line class="ax" x1="${tx(y)}" y1="130" x2="${tx(y)}" y2="140"/><text x="${tx(y)}" y="158" text-anchor="middle" font-size="13">${y}</text>`).join("")}
        <circle cx="${tx(2024.42)}" cy="135" r="7" fill="var(--paper)"/>
        <text x="40" y="96" class="t-strong" font-size="17">Jun 2024</text><text x="40" y="116" font-size="15">Situational Awareness</text>
        <circle cx="${tx(2026.67)}" cy="135" r="10" fill="var(--beat)" style="filter:drop-shadow(0 0 8px var(--beat))"/>
        <text x="${tx(2026.67)}" y="196" text-anchor="middle" class="t-strong" font-size="17">Sep 2026</text><text x="${tx(2026.67)}" y="216" text-anchor="middle" font-size="15">Automated research intern</text><text x="${tx(2026.67)}" y="236" text-anchor="middle" font-size="15" style="fill:var(--beat)">Reached</text>
        <circle cx="${tx(2028.17)}" cy="135" r="10" fill="var(--ink)" stroke="var(--beat)" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="372" y="76" text-anchor="end" class="t-strong" font-size="17">Mar 2028</text><text x="372" y="96" text-anchor="end" font-size="15">Automated AI researcher</text><text x="372" y="116" text-anchor="end" font-size="15" style="fill:var(--beat)">Target</text>
      </svg><p class="cap">OpenAI’s stated milestones, September 6, 2026.</p></div>
    </div>`;
  },
  molecules() {
    const X = t => 60 + (t - 2026) * 86;
    const nodes = [[50, "Gas well", "amber"], [155, "Turbine", "coral"], [260, "Transformer", "coral"], [365, "Substation", "coral"], [470, "Rack", "beat"]];
    const icon = i => [
      `<path d="M-11 14 L0 -14 L11 14 M-7 3 H7 M-4 -5 H4"/>`,
      `<circle r="12"/><path d="M0 0 L0 -11 M0 0 L9.5 5.5 M0 0 L-9.5 5.5"/>`,
      `<circle cx="-5" r="8"/><circle cx="5" r="8"/>`,
      `<path d="M-12 13 V-6 M12 13 V-6 M-12 -6 H12 M-12 4 H12 M-6 -13 V-6 M6 -13 V-6"/>`,
      `<rect x="-10" y="-14" width="20" height="28"/><path d="M-6 -7 H6 M-6 0 H6 M-6 7 H6"/>`
    ][i];
    return `<div class="viz" data-step="1">
      <div class="frame f1"><svg viewBox="0 0 520 280" role="img" aria-label="A field of 1,200 dots, one per well, fills in under a year of drilling, next to a nodding pump jack.">
        <defs><pattern class="ml-pat" id="mlWell" x="24" y="70" width="6.4" height="6.4" patternUnits="userSpaceOnUse"><circle cx="3.2" cy="3.2" r="2"/></pattern><clipPath id="mlClip"><rect class="ml-reveal" x="24" y="70" width="256" height="192"/></clipPath></defs>
        <text x="24" y="32" class="t-strong" font-size="17">Drill the gas: ~1,200 wells</text>
        <text x="24" y="52" font-size="13">One dot per well</text>
        <rect x="24" y="70" width="256" height="192" fill="url(#mlWell)" class="ml-ghost"/>
        <rect x="24" y="70" width="256" height="192" fill="url(#mlWell)" class="ml-done" clip-path="url(#mlClip)"/>
        <g class="ml-jack" transform="translate(402 150)">
          <line x1="-58" y1="0" x2="58" y2="0" class="ml-ground"/>
          <path d="M-16 0 L0 -58 L16 0 M-9 -26 H9" class="ml-frame"/>
          <path d="M-64 -46 V0 M-70 0 H-58 V-8 H-70 Z" class="ml-rod"/>
          <g class="ml-beam" style="transform-origin:0px -58px"><rect x="-56" y="-62" width="104" height="8" rx="2"/><path d="M-56 -66 C-72 -60 -72 -42 -62 -38 L-56 -46 C-60 -50 -60 -56 -54 -58 Z"/><circle cx="0" cy="-58" r="3.5" class="ml-pin"/></g>
          <line x1="44" y1="-54" x2="40" y2="-22" class="ml-frame"/>
          <g class="ml-crank" style="transform-origin:40px -22px"><circle cx="40" cy="-22" r="11"/><rect x="36" y="-38" width="8" height="16" rx="2"/></g>
        </g>
        <text x="312" y="204" class="ml-big">1,200</text><text x="430" y="204" font-size="15" class="t-strong">wells</text>
        <line x1="312" y1="232" x2="500" y2="232" class="ml-track"/>
        <line x1="312" y1="232" x2="${(312 + 188 * 11 / 12).toFixed(1)}" y2="232" class="ml-fill"/>
        <text x="312" y="252" font-size="12">0</text><text x="500" y="252" text-anchor="end" font-size="12">12 months</text>
        <text x="${(312 + 188 * 11 / 12).toFixed(1)}" y="222" text-anchor="end" font-size="13" class="ml-under">under a year</text>
      </svg><p class="cap">Fuel: about 1,200 new wells, under a year of drilling, could supply 100 GW (Aschenbrenner, 2024).</p></div>
      <div class="frame f2"><svg viewBox="0 0 520 280" role="img" aria-label="A conveyor line of gas turbines waiting their turn. An order placed now gets a slot around 2031, while the fuel is drilled in under a year.">
        <text x="24" y="32" class="t-strong" font-size="17">Gas turbine delivery slot</text>
        <text x="24" y="52" font-size="13">GE Vernova’s backlog: 122 GW</text>
        <g transform="translate(318 18)" class="ml-fuel"><rect width="182" height="28" rx="14"/><path d="M14 14 l4 4 l8 -9" fill="none" stroke="var(--amber)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><text x="34" y="18.5" font-size="12.5" class="t-strong">Fuel: drilled in under a year</text></g>
        <path d="M${X(2026.75)} 104 V96 H${X(2031) + 2} V104" fill="none" stroke="var(--coral)" stroke-width="1.5"/>
        <text x="${(X(2026.75) + X(2031)) / 2}" y="88" text-anchor="middle" font-size="14" class="t-strong ml-wait">about five years in line</text>
        <rect x="40" y="186" width="466" height="16" rx="8" class="ml-belt"/>
        <line x1="48" y1="194" x2="498" y2="194" class="ml-roll"/>
        <line x1="40" y1="112" x2="40" y2="230" class="ml-dock"/><text x="46" y="122" font-size="12" class="ml-now">now</text><text x="46" y="136" font-size="12" class="ml-now">shipping</text>
        ${Array.from({ length: 11 }, (_, i) => { const x = 86 + i * 39.4, me = i === 10; return `<g transform="translate(${x.toFixed(1)} 172)"><g class="ml-tb${me ? " me" : ""}" style="--d:${(i * .12).toFixed(2)}s"><path d="M-13 -6 L8 -8.5 L15 -4.5 V4.5 L8 8.5 L-13 6 Z"/><ellipse cx="-13" cy="0" rx="3.2" ry="8"/><path d="M-4 -7 V7 M3 -8 V8" class="ml-fan"/><rect x="-11" y="9" width="22" height="4" rx="1"/></g></g>`; }).join("")}
        <g transform="translate(${(86 + 10 * 39.4 - 30).toFixed(1)} 118)"><g class="ml-ticket"><path d="M0 0 H60 V12 a4 4 0 0 0 0 8 V32 H0 V20 a4 4 0 0 0 0 -8 Z"/><text x="30" y="13" text-anchor="middle" font-size="9" class="ml-tk-k">YOUR SLOT</text><text x="30" y="27" text-anchor="middle" font-size="13" class="ml-tk-v">2031</text></g></g>
        <line class="ax" x1="60" y1="236" x2="500" y2="236"/>
        ${[2026, 2027, 2028, 2029, 2030, 2031].map(y => `<line class="ax" x1="${X(y)}" y1="232" x2="${X(y)}" y2="240"/><text x="${X(y)}" y="258" text-anchor="middle" font-size="13">${y}</text>`).join("")}
      </svg><p class="cap">Machines: GE Vernova’s gas turbine backlog and slot reservations hit 122 GW in Q3 2026, and it’s taking reservations for 2031.</p></div>
      <div class="frame f3"><svg viewBox="0 0 520 240" role="img" aria-label="Chain from gas well to turbine, transformer, substation and rack. The queue sits in the middle three.">
        <path d="M110 58 V46 H410 V58" fill="none" stroke="var(--coral)" stroke-width="1.5"/><text x="260" y="36" text-anchor="middle" font-size="16" style="fill:var(--coral);font-weight:700">the queue lives here</text>
        <line class="ax" x1="50" y1="120" x2="470" y2="120"/>
        ${nodes.map(([x, l, c], i) => `<g transform="translate(${x} 120)"><circle r="36" fill="var(--ink-2)" stroke="var(--${c})" stroke-width="2"/><g fill="none" stroke="var(--${c})" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icon(i)}</g></g><text x="${x}" y="182" text-anchor="middle" font-size="16" class="t-strong">${l}</text>`).join("")}
        ${[0, .5, 1, 1.5].map(d => `<circle class="flow-dot" cx="86" cy="120" r="5" style="--to:24px;animation-delay:${d}s"/>`).join("")}
      </svg><p class="cap">Where the queue lives: between the molecule and the rack.</p></div>
    </div>`;
  },
  fleet() {
    const Y = L => 300 - (L - 1) * 62, X = yr => 96 + (yr - 2022) * 42;
    const ladder = [[2022, 1], [2024, 2], [2026, 3], [2028, 4], [2030, 5]];
    const labels = ["10 MW", "100 MW", "1 GW", "10 GW", "100 GW"];
    const live = Math.log10(300), plan = Math.log10(1200);
    const MS = .92, MX = 28, MY = 40;
    const S = STARGATE.map(([name, x, y, gw, dx, dy, anchor, note]) => ({ name, gw, dx, dy, anchor, note, x: MX + x * MS, y: MY + y * MS }));
    const usMap = id => `<defs><pattern class="fl-pat" id="${id}d" width="8" height="13.86" patternUnits="userSpaceOnUse"><circle cx="4" cy="3.46" r="1.3"/><circle cx="0" cy="10.39" r="1.3"/><circle cx="8" cy="10.39" r="1.3"/></pattern><clipPath id="${id}c"><path d="${US48}" transform="translate(${MX} ${MY}) scale(${MS})"/></clipPath></defs>
        <path class="fl-land" d="${US48}" transform="translate(${MX} ${MY}) scale(${MS})"/>
        <rect class="fl-dots" x="${MX - 4}" y="${MY - 4}" width="412" height="262" fill="url(#${id}d)" clip-path="url(#${id}c)"/>`;
    const siteMark = (s, i, cls) => `<g transform="translate(${s.x.toFixed(1)} ${s.y.toFixed(1)})"><g class="fl-site ${cls}" style="--d:${(0.55 + i * 0.12).toFixed(2)}s"><circle class="fl-halo" r="${(6.5 * Math.sqrt(s.gw)).toFixed(1)}"/><circle class="fl-core${i === 0 ? " live" : ""}" r="3.4"/></g></g>`;
    const siteLabel = (s, i) => { const x = s.x + s.dx, y = s.y + s.dy; return `<g class="fl-lab" style="--d:${(0.9 + i * 0.12).toFixed(2)}s"><text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${s.anchor}" class="t-strong" font-size="11.5">${s.name}</text><text x="${x.toFixed(1)}" y="${(y + 12).toFixed(1)}" text-anchor="${s.anchor}" font-size="11" class="fl-gw">${s.note || s.gw.toFixed(1) + " GW"}</text></g>`; };
    const total = S.reduce((a, s) => a + s.gw, 0);
    let bx = 20;
    const strip = [...S].sort((a, b) => b.gw - a.gw).map(s => { const w = s.gw / total * 420, x = bx; bx += w; return `<rect x="${(x + .6).toFixed(1)}" y="314" width="${(w - 1.2).toFixed(1)}" height="9" rx="1.5" class="fl-seg"/>${s.name.startsWith("Abilene") ? `<rect x="${(x + .6).toFixed(1)}" y="314" width="${(.3 / total * 420).toFixed(1)}" height="9" rx="1.5" fill="var(--beat)"/>` : ""}`; }).join("");
    const curve = (a, b, k) => { const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; return `M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${(mx + (b.y - a.y) * k).toFixed(1)} ${(my - (b.x - a.x) * k).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`; };
    const LINKS = [[3, 0, .3], [0, 2, .3], [1, 4, .14], [2, 5, .16], [4, 5, .4], [5, 6, .5], [2, 6, .12], [3, 4, .12]].map(([a, b, k]) => curve(S[a], S[b], k));
    const PKT = [[0, 2.6, 0, "t"], [2, 3.4, -1.1, "t"], [3, 3.2, -2.2, "s"], [5, 1.8, -.6, "s"], [6, 3.6, -1.7, "t"], [7, 4.2, -3, "s"], [1, 2.2, -1.4, "s"]];
    const chips = [["Placed by power", `<path d="M2 -6 L-3 1 H1 L-1 6 L4 -1 H0 Z" fill="var(--amber)"/>`], ["Linked by fiber", `<path d="M-6 0 Q-3 -5 0 0 T6 0" fill="none" stroke="var(--beat)" stroke-width="1.8" stroke-linecap="round"/>`], ["Scheduled by software", `<rect x="-5" y="-5" width="10" height="10" rx="2" fill="none" stroke="var(--paper)" stroke-width="1.5"/><path d="M-2 -7.5 V-5 M2 -7.5 V-5 M-2 5 V7.5 M2 5 V7.5 M-7.5 -2 H-5 M-7.5 2 H-5 M5 -2 H7.5 M5 2 H7.5" stroke="var(--paper)" stroke-width="1.2"/>`]];
    const jobs = [["TRAIN", "shard 14 → Doña Ana, NM"], ["SERVE", "agents → Saline Twp., MI"], ["SYNC", "weights → Port Washington"]];
    return `<div class="viz" data-step="1">
      <div class="frame f1"><svg viewBox="0 0 460 396" role="img" aria-label="Log-scale ladder of cluster power from 10 megawatts in 2022 to 100 gigawatts in 2030, with Stargate Abilene at 0.3 gigawatts live and 1.2 planned in April 2026.">
        ${labels.map((l, i) => `<line class="gridl" x1="88" y1="${Y(i + 1)}" x2="450" y2="${Y(i + 1)}"/><text x="80" y="${Y(i + 1) + 5}" text-anchor="end" font-size="14">${l}</text>`).join("")}
        <polyline points="${ladder.map(([y, L]) => `${X(y)},${Y(L)}`).join(" ")}" fill="none" stroke="var(--paper)" stroke-width="1.5" stroke-dasharray="5 5" opacity=".7"/>
        ${ladder.map(([y, L]) => `<circle cx="${X(y)}" cy="${Y(L)}" r="6" fill="var(--paper)"/><text x="${X(y)}" y="330" text-anchor="middle" font-size="14">${y}</text>`).join("")}
        <text x="${X(2030) - 14}" y="${Y(5) + 5}" text-anchor="end" font-size="14">more than 20% of US power</text>
        <line x1="${X(2026.29)}" y1="${Y(live)}" x2="${X(2026.29)}" y2="${Y(plan)}" stroke="var(--beat)" stroke-width="1.5"/>
        <circle cx="${X(2026.29)}" cy="${Y(live)}" r="7" fill="var(--beat)"/>
        <circle cx="${X(2026.29)}" cy="${Y(plan)}" r="7" fill="var(--ink)" stroke="var(--beat)" stroke-width="2" stroke-dasharray="3 3"/>
        <text x="${X(2026.29) + 14}" y="${Y(live) + 5}" font-size="14" style="fill:var(--beat)">Abilene live, Apr 2026: 0.3 GW</text>
        <text x="${X(2026.29) + 14}" y="${Y(plan) + 18}" font-size="14" style="fill:var(--beat)">planned: 1.2 GW</text>
        <g transform="translate(96 360)"><line x1="0" y1="0" x2="22" y2="0" stroke="var(--paper)" stroke-dasharray="5 4"/><text x="30" y="5" font-size="14">Aschenbrenner’s ladder (2024)</text><circle cx="11" cy="22" r="5" fill="var(--beat)"/><text x="30" y="27" font-size="14">Stargate Abilene (Epoch AI)</text></g>
      </svg><p class="cap">One cluster per rung, ten times bigger every two years (dashed). Abilene in April 2026, per Epoch AI (blue).</p></div>
      <div class="frame f2"><svg viewBox="0 0 460 336" role="img" aria-label="Map of Stargate’s seven US sites: Abilene, Shackelford County and Milam County in Texas, Doña Ana County in New Mexico, Port Washington in Wisconsin, Saline Township in Michigan and Lordstown in Ohio, with over 9 GW planned in total.">
        ${usMap("fl2")}
        <text x="20" y="22" class="t-strong" font-size="17">Not one 100 GW campus. Seven sites.</text>
        <g class="fl-ghost" style="transform-origin:${S[0].x.toFixed(1)}px ${S[0].y.toFixed(1)}px"><circle cx="${S[0].x.toFixed(1)}" cy="${S[0].y.toFixed(1)}" r="150"/></g>
        ${S.map((s, i) => siteMark(s, i, "pop")).join("")}
        ${S.map(siteLabel).join("")}
        <text x="20" y="306" class="t-strong" font-size="12">9+ GW planned across the seven</text>
        <g transform="translate(440 302)"><circle cx="-128" cy="0" r="3.4" fill="var(--beat)"/><text x="-120" y="4" font-size="11.5">live today</text><circle cx="-56" cy="0" r="3.4" fill="var(--amber)"/><text x="-48" y="4" font-size="11.5">planned</text></g>
        ${strip}
      </svg><p class="cap">Stargate today, per Epoch AI (Apr 2026): seven US sites, 9+ GW planned by 2029. OpenAI moved Abilene’s extra 2.1 GW to other sites.</p></div>
      <div class="frame f3"><svg viewBox="0 0 460 346" role="img" aria-label="The same seven sites linked by long-haul fiber, with training and inference jobs flowing between them and a scheduler routing work by power.">
        ${usMap("fl3")}
        <text x="20" y="22" class="t-strong" font-size="17">One fleet, scheduled like one computer</text>
        ${LINKS.map((d, i) => `<path class="fl-fiber" d="${d}"/><path class="fl-fiber-glow" d="${d}" style="animation-delay:${(i * -.35).toFixed(2)}s"/>`).join("")}
        ${S.map((s, i) => siteMark(s, i, "glow")).join("")}
        ${PKT.map(([l, dur, begin, kind]) => `<circle r="2.8" class="fl-pkt ${kind}"><animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${LINKS[l]}"/></circle>`).join("")}
        <g transform="translate(12 252)"><rect width="164" height="62" rx="6" class="fl-card"/><text x="10" y="15" font-size="9.5" class="fl-k">FLEET SCHEDULER</text><rect class="fl-hl" x="5" y="20" width="154" height="13" rx="3"/>${jobs.map(([k, v], i) => `<text x="10" y="${30 + i * 13}" font-size="9.5" class="fl-tag ${k.toLowerCase()}">${k}</text><text x="44" y="${30 + i * 13}" font-size="10" class="t-strong">${v}</text>`).join("")}</g>
        ${chips.map(([l, ic], i) => `<g class="fl-chip" style="--cd:${i * 1.5}s" transform="translate(${12 + i * 147} 322)"><rect width="141" height="22" rx="11"/><g transform="translate(15 11)">${ic}</g><text x="28" y="15" font-size="12" class="t-strong">${l}</text></g>`).join("")}
      </svg><p class="cap">The fleet: placed by power, linked by fiber, scheduled by software. Links and jobs are illustrative.</p></div>
    </div>`;
  },
  memory() {
    const stacks = [[30, 36], [30, 112], [170, 36], [170, 112]];
    return `<div class="viz" data-step="1"><div class="pkg-wrap">
      <div class="pkg" id="pkg" role="img" aria-label="An AI accelerator package: substrate, silicon interposer, logic die and four HBM memory stacks.">
        <div class="pkg-rot" id="pkgRot">
          <div class="ly l-sub"></div>
          <div class="ly l-int"></div>
          <div class="ly l-die"></div>
          ${stacks.map(([x, y]) => `<div class="hbm" style="left:${x}px;top:${y}px">${Array.from({ length: 8 }, (_, i) => `<div class="hb" style="--i:${i}"></div>`).join("")}</div>`).join("")}
        </div>
      </div>
      <div>
        <div class="pkg-legend"><span><i style="background:var(--amber)"></i>HBM stacks</span><span><i style="background:var(--beat)"></i>Logic die</span><span><i style="background:var(--violet)"></i>Interposer (CoWoS)</span><span><i style="background:#2a4d70"></i>Substrate</span></div>
        <div class="cap-set" style="margin-top:calc(8 * var(--u))"><p class="cap c1">An AI accelerator package, assembled. Move your pointer to turn it.</p><p class="cap c2">Memory: SK hynix ran an 80% operating margin in Q3 2026, and more than half of its 2027–28 capacity is under long-term agreements.</p><p class="cap c3">Packaging: TrendForce sees the CoWoS shortfall narrowing from ~20% to ~10% by end-2026.</p></div>
      </div>
    </div></div>`;
  },
  agent() {
    const ports = [["Tools", 230, 44], ["Permissions", 356, 146], ["Payments", 230, 248], ["Memory", 104, 146]];
    const cards = [
      ["Ask", "Today", "var(--beat)", `<rect x="10" y="26" width="110" height="62" rx="12" fill="var(--ink-3)"/><text x="20" y="48" font-size="13" class="t-strong">Camping next</text><text x="20" y="64" font-size="13" class="t-strong">weekend. What</text><text x="20" y="80" font-size="13" class="t-strong">do I need?</text><text x="10" y="116" font-size="12">It plans a gear list.</text>`],
      ["Anticipate", "Arriving", "var(--amber)", `<rect x="10" y="26" width="110" height="44" rx="6" fill="var(--ink-3)" stroke="var(--amber)" stroke-opacity=".6"/><rect x="10" y="26" width="110" height="12" rx="6" fill="var(--amber)" fill-opacity=".8"/><text x="20" y="57" font-size="13" class="t-strong">Sat, Oct 17</text><text x="10" y="88" font-size="12">Yosemite trip on</text><text x="10" y="104" font-size="12">your calendar. Gear</text><text x="10" y="120" font-size="12">list drafted early.</text>`],
      ["Act", "Next", "var(--coral)", `<text x="10" y="40" font-size="12">Tent stakes</text><text x="10" y="56" font-size="12">Headlamp</text><text x="10" y="72" font-size="12">Stove fuel</text><line x1="10" y1="80" x2="120" y2="80" class="ax"/><rect x="6" y="90" width="118" height="28" rx="14" fill="var(--amber)"/><text x="65" y="108.5" text-anchor="middle" font-size="12" style="fill:var(--ink);font-weight:700">Confirm purchase</text><text x="10" y="140" font-size="12">You tap once.</text>`]
    ];
    const nodes = [["You", "“camping trip”", 230, 52, "var(--paper)"], ["Model", "plans the list", 340, 158, "var(--violet)"], ["Harness", "carts the gear", 230, 264, "var(--beat)"], ["You", "tap confirm", 120, 158, "var(--amber)"]];
    return `<div class="viz" data-step="1">
      <div class="frame f1"><svg viewBox="0 0 460 300" role="img" aria-label="An agent drawn as a brain inside a body: the model at the center, connected to the harness’s tools, permissions, payments and memory.">
        <rect x="104" y="44" width="252" height="204" rx="48" fill="none" stroke="var(--amber)" stroke-width="1.5" stroke-dasharray="6 6"/>
        ${ports.map(([n, x, y]) => `<line class="link" x1="230" y1="146" x2="${x}" y2="${y}" style="stroke:var(--amber)"/>`).join("")}
        <circle cx="230" cy="146" r="52" fill="var(--violet)" fill-opacity=".22" stroke="var(--violet)" stroke-width="2"/>
        <circle cx="230" cy="146" r="64" fill="none" stroke="var(--violet)" stroke-opacity=".3" class="brain-glow"/>
        <text x="230" y="142" text-anchor="middle" class="t-strong" font-size="19">Model</text>
        <text x="230" y="162" text-anchor="middle" font-size="14">the brain</text>
        ${ports.map(([n, x, y]) => `<rect x="${x - 50}" y="${y - 15}" width="100" height="30" rx="15" fill="var(--ink-2)" stroke="var(--amber)"/><text x="${x}" y="${y + 5}" text-anchor="middle" class="t-strong" font-size="14">${n}</text>`).join("")}
        <text x="230" y="290" text-anchor="middle" font-size="14" style="fill:var(--amber)">Harness: the body</text>
      </svg><p class="cap">The model decides. The harness is how it reaches the world.</p></div>
      <div class="frame f2"><svg viewBox="0 0 460 300" role="img" aria-label="Three steps toward buying camping gear: ask, anticipate from your calendar, then act with a confirm purchase button.">
        ${cards.map(([n, st, c, body], i) => { const x = 14 + i * 150; return `<g transform="translate(${x} 40)"><text x="0" y="0" class="t-strong" font-size="16"><tspan style="fill:var(--amber)">${i + 1}</tspan> ${n}</text><rect x="0" y="12" width="130" height="200" rx="8" fill="var(--ink-2)" stroke="var(--rule)"/><g transform="translate(0 0)">${body}</g><text x="10" y="200" font-size="12" style="fill:${c};font-weight:700">${st}</text></g>${i < 2 ? `<path d="M${x + 134} 150 h10 m-5 -5 l5 5 l-5 5" fill="none" stroke="var(--faint)" stroke-width="1.6"/>` : ""}`; }).join("")}
      </svg><p class="cap">My camping-trip example. Ask works today, ChatGPT Pulse shows anticipate arriving, and act is still being built.</p></div>
      <div class="frame f3"><svg viewBox="0 0 460 320" role="img" aria-label="A loop: you mention camping, the model plans, the harness finds and carts the gear, and you tap confirm.">
        <circle class="v-ring" cx="230" cy="158" r="106"/>
        <circle class="v-run2" cx="230" cy="158" r="106" transform="rotate(-90 230 158)"/>
        <text x="230" y="143" text-anchor="middle" font-size="14">agent =</text>
        <text x="230" y="162" text-anchor="middle" class="t-strong" font-size="15">model +</text>
        <text x="230" y="180" text-anchor="middle" class="t-strong" font-size="15">harness</text>
        ${nodes.map(([a, b, x, y, c]) => `<g><circle cx="${x}" cy="${y}" r="46" fill="var(--ink-2)" stroke="${c}" stroke-width="${c === "var(--amber)" ? 2.5 : 1.5}"/><text x="${x}" y="${y - 3}" text-anchor="middle" class="t-strong" font-size="15">${a}</text><text x="${x}" y="${y + 15}" text-anchor="middle" font-size="11.5">${b}</text></g>`).join("")}
      </svg><p class="cap">Full circle: the model decides, the harness acts, and you only say yes.</p></div>
    </div>`;
  },
  ooms() {
    const Y = o => 280 - o * 20, X = { 2019: 100, 2023: 250, 2027: 400 };
    const LV = [["Chip", "1 GPU", 3, "~1 kW"], ["Server", "8 GPUs", Math.log10(14300), "14.3 kW"], ["Rack", "72 GPUs", Math.log10(1.2e5), "~120 kW"], ["Cluster", "~100k GPUs", Math.log10(1.2e8), "~120 MW"], ["Campus", "Abilene, planned", Math.log10(1.2e9), "1.2 GW"]];
    const LX = lg => 130 + (lg - 2) * 38;
    return `<div class="viz" data-step="1">
      <div class="frame f1"><svg viewBox="0 0 460 320" role="img" aria-label="Effective compute in OOMs above GPT-2: GPT-4 about 4.5 to 6 OOMs higher in 2023, and Aschenbrenner’s 2027 projection about 7.5 to 12.">
        ${[0, 2, 4, 6, 8, 10, 12].map(o => `<line class="gridl" x1="56" y1="${Y(o)}" x2="440" y2="${Y(o)}"/><text x="48" y="${Y(o) + 5}" text-anchor="end" font-size="13">${o}</text>`).join("")}
        <text x="16" y="${Y(6)}" font-size="13" transform="rotate(-90 16 ${Y(6)})" text-anchor="middle">OOMs above GPT-2</text>
        <text x="64" y="26" class="t-strong" font-size="15">AGI is the starting line, not the finish line.</text>
        <line x1="${X[2019]}" y1="${Y(0)}" x2="${X[2023]}" y2="${Y(5.25)}" stroke="var(--paper)" stroke-width="1.5"/>
        <line x1="${X[2023]}" y1="${Y(5.25)}" x2="${X[2027]}" y2="${Y(10.25)}" stroke="var(--amber)" stroke-width="1.5" stroke-dasharray="5 5"/>
        <circle cx="${X[2019]}" cy="${Y(0)}" r="7" fill="var(--paper)"/>
        <text x="${X[2019]}" y="244" text-anchor="middle" class="t-strong" font-size="16">GPT-2</text>
        <text x="${X[2019]}" y="262" text-anchor="middle" font-size="14">preschooler</text>
        <rect x="${X[2023] - 6}" y="${Y(6)}" width="12" height="${Y(4.5) - Y(6)}" fill="var(--paper)" opacity=".3"/>
        <circle cx="${X[2023]}" cy="${Y(5.25)}" r="7" fill="var(--paper)"/>
        <text x="${X[2023] + 14}" y="${Y(5.25) - 4}" class="t-strong" font-size="16">GPT-4</text>
        <text x="${X[2023] + 14}" y="${Y(5.25) + 14}" font-size="14">smart high schooler</text>
        <rect x="${X[2027] - 6}" y="${Y(12)}" width="12" height="${Y(7.5) - Y(12)}" fill="none" stroke="var(--amber)" stroke-dasharray="4 3"/>
        <circle cx="${X[2027]}" cy="${Y(10.25)}" r="8" fill="var(--ink)" stroke="var(--amber)" stroke-width="2"/>
        <text x="${X[2027] + 14}" y="${Y(10.25) + 5}" class="t-strong" font-size="16" style="fill:var(--amber)">AGI?</text>
        ${[2019, 2023, 2027].map(y => `<text x="${X[y]}" y="304" text-anchor="middle" font-size="14">${y}</text>`).join("")}
      </svg><p class="cap">Aschenbrenner’s count of effective compute. Bars are his ranges; 2027 is his projection.</p></div>
      <div class="frame f2"><svg viewBox="0 0 460 310" role="img" aria-label="Power per level on a log scale: chip about 1 kW, server 14.3 kW, rack about 120 kW, cluster about 120 MW, campus 1.2 GW.">
        <path d="M${LX(3)} 32 V24 H${LX(LV[4][2])} V32" fill="none" stroke="var(--amber)" stroke-width="1.5"/>
        <text x="${(LX(3) + LX(LV[4][2])) / 2}" y="16" text-anchor="middle" class="t-strong" font-size="14">about six OOMs, chip to campus</text>
        ${LV.map(([n, sub, lg, v], i) => { const y = 64 + i * 50; return `<text x="118" y="${y - 1}" text-anchor="end" class="t-strong" font-size="16">${n}</text><text x="118" y="${y + 16}" text-anchor="end" font-size="12">${sub}</text><rect x="130" y="${y - 12}" width="${(LX(lg) - 130).toFixed(1)}" height="24" fill="var(--amber)" opacity="${(0.4 + i * 0.13).toFixed(2)}"/><text x="${(LX(lg) + 8).toFixed(1)}" y="${y + 5}" class="t-strong" font-size="14">${v}</text>`; }).join("")}
        <line class="ax" x1="130" y1="292" x2="440" y2="292"/>
        ${[[3, "1 kW"], [6, "1 MW"], [9, "1 GW"]].map(([lg, l]) => `<line class="ax" x1="${LX(lg)}" y1="288" x2="${LX(lg)}" y2="296"/><text x="${LX(lg)}" y="309" text-anchor="middle" font-size="12">${l}</text>`).join("")}
      </svg><p class="cap">Power per level, log scale. The cluster is my estimate, scaled from Epoch AI’s Abilene figures.</p></div>
      <div class="frame f3"><div class="oomcalc">
        <label class="oc-l" for="oomRange">Multiply one GPU’s power (about 1 kW) by</label>
        <output class="oc-x" id="oomX" for="oomRange">×1,000</output>
        <input class="oc-range" type="range" id="oomRange" min="0" max="6" step="0.5" value="3" aria-describedby="oomRead">
        <p class="oc-o" id="oomRead">3 OOMs. About 1 MW, between a rack and a cluster.</p>
        <ol class="oc-levels">${LV.map(l => `<li>${l[0]}</li>`).join("")}</ol>
      </div><p class="cap">OOMs = log₁₀ of the multiple. 10× is one OOM, 3× about half of one, 30× about one and a half.</p></div>
    </div>`;
  },
  builders() {
    const D = [["Feb ’25", .25], ["May ’25", 1.0], ["Aug ’25", 2.1], ["Nov ’25", 4.1], ["Feb ’26", 5.5], ["May ’26", 13.7], ["Aug ’26", 20.2], ["Nov ’26", 1.6]];
    const Y = v => 270 - v * 10;
    const SW = 176, SH = 62, ST = 16, CX = 168, CY = [108, 154, 200, 246];
    const STACK = [
      ["Chips", "TSMC", "#6aa8ff", [0, 1, 2].map(i => [0, 1, 2].map(j => `<rect x="${18 + i * 24}" y="${18 + j * 24}" width="16" height="16" rx="2"/>`).join("")).join("")],
      ["Memory", "Micron, SanDisk", "#3fd6c8", [0, 1, 2, 3].map(k => `<rect x="12" y="${14 + k * 19}" width="76" height="12" rx="2"/>`).join("")],
      ["Datacenters", "CoreWeave, IREN, Nebius", "#d4e3f0", [0, 1, 2, 3, 4].map(k => `<rect x="${10 + k * 17}" y="14" width="12" height="72" rx="2"/>`).join("")],
      ["Power", "Bloom Energy", "#ffd98a", `<path d="M58 8 L26 56 H48 L40 92 L74 40 H52 Z"/>`]
    ];
    const slab = (cy, i, c, ic) => {
      const t = `${CX},${cy - SH / 2} ${CX + SW / 2},${cy} ${CX},${cy + SH / 2} ${CX - SW / 2},${cy}`;
      const l = `${CX - SW / 2},${cy} ${CX},${cy + SH / 2} ${CX},${cy + SH / 2 + ST} ${CX - SW / 2},${cy + ST}`;
      const r = `${CX},${cy + SH / 2} ${CX + SW / 2},${cy} ${CX + SW / 2},${cy + ST} ${CX},${cy + SH / 2 + ST}`;
      return `<g class="bd-slab" style="--c:${c};--d:${(.1 + (3 - i) * .15).toFixed(2)}s"><polygon points="${l}" class="l"/><polygon points="${r}" class="r"/><polygon points="${t}" class="t"/><g transform="matrix(${SW / 200} ${SH / 200} ${-SW / 200} ${SH / 200} ${CX} ${cy - SH / 2})" class="ic">${ic}</g></g>`;
    };
    const LABS = ["Lab A", "Lab B", "Lab C"];
    const FLOWS = [`M98 58 Q100 70 ${CX - 22} ${CY[0] - SH / 2 + 12}`, `M${CX} 58 V${CY[0] - SH / 2 + 2}`, `M238 58 Q236 70 ${CX + 22} ${CY[0] - SH / 2 + 12}`];
    return `<div class="viz" data-step="1">
      <div class="frame f1"><svg viewBox="0 0 460 310" role="img" aria-label="Situational Awareness LP’s disclosed US positions by 13F filing date, rising from about $0.25 billion in February 2025 to $20.2 billion in August 2026, then falling to $1.6 billion in November 2026 after a forced sale.">
        ${[0, 5, 10, 15, 20].map(v => `<line class="gridl" x1="56" y1="${Y(v)}" x2="440" y2="${Y(v)}"/><text x="48" y="${Y(v) + 5}" text-anchor="end" font-size="13">${v ? "$" + v + "B" : "$0"}</text>`).join("")}
        <line class="ax" x1="56" y1="${Y(0)}" x2="440" y2="${Y(0)}"/>
        ${D.map(([l, v], i) => { const x = 66 + i * 47; return `<rect x="${x}" y="${Y(v)}" width="38" height="${(v * 10).toFixed(1)}" fill="var(--amber)" opacity="${(0.5 + i * 0.08).toFixed(2)}"/><text x="${x + 19}" y="${Y(v) - 8}" text-anchor="middle" class="t-strong" font-size="13">${v < 1 ? "$0.25B" : "$" + v.toFixed(1) + "B"}</text><text x="${x + 19}" y="292" text-anchor="middle" font-size="12">${l}</text>`; }).join("")}
      </svg><p class="cap">US positions disclosed in each 13F filing, by filing date. Not total assets; shorts and non-US holdings aren’t shown.</p></div>
      <div class="frame f2"><svg viewBox="0 0 460 300" role="img" aria-label="Three rival labs all feed into the same four-layer stack: chips, memory, data centers and power, with example companies from the fund’s filings.">
        <text x="16" y="17" class="t-strong" font-size="15">Whoever wins the lab race…</text>
        ${LABS.map((l, i) => `<g transform="translate(${70 + i * 70} 36)"><rect width="56" height="22" rx="11" class="bd-lab"/><text x="28" y="15.5" text-anchor="middle" font-size="12" class="t-strong">${l}</text></g>`).join("")}
        <g transform="translate(168 28)" class="bd-crown"><path d="M-9 4 L-9 -4 L-4.5 0 L0 -6 L4.5 0 L9 -4 L9 4 Z"/><text x="0" y="3" text-anchor="middle" font-size="7" class="bd-q">?</text></g>
        ${FLOWS.map(d => `<path d="${d}" class="bd-flow"/>`).join("")}
        ${FLOWS.map((d, i) => `<circle r="2.6" class="bd-cash"><animateMotion dur="1.8s" begin="${(-i * .6).toFixed(1)}s" repeatCount="indefinite" path="${d}"/></circle>`).join("")}
        ${[...STACK].reverse().map(([n, ex, c, ic], k) => slab(CY[3 - k], 3 - k, c, ic)).join("")}
        ${STACK.map(([n, ex, c], i) => `<g class="bd-lbl" style="--d:${(.5 + i * .15).toFixed(2)}s"><line x1="${CX + SW / 2 + 4}" y1="${CY[i] + 8}" x2="${CX + SW / 2 + 16}" y2="${CY[i] + 8}" stroke="${c}"/><text x="${CX + SW / 2 + 22}" y="${CY[i] + 6}" class="t-strong" font-size="16">${n}</text><text x="${CX + SW / 2 + 22}" y="${CY[i] + 22}" font-size="12.5">${ex}</text></g>`).join("")}
        <text x="${CX + SW / 2 + 22}" y="292" class="t-strong bd-all" font-size="15">…buys all four.</text>
      </svg><p class="cap">Examples from the fund’s 2026 filings, by the layer they build. Not investment advice.</p></div>
      <div class="frame f3"><svg viewBox="0 0 460 300" role="img" aria-label="In the 1990s telecom bust, every dollar of bonds paid back about 20 cents and WorldCom and Global Crossing went bankrupt, but the fiber stayed in the ground, still lit.">
        <defs><linearGradient id="bdSoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14283f" stop-opacity=".9"/><stop offset="1" stop-color="#07101d" stop-opacity="0"/></linearGradient></defs>
        <text x="16" y="22" class="t-strong" font-size="16">The 1990s telecom boom</text>
        <g transform="translate(18 40)"><g class="bd-bond"><rect width="128" height="74" rx="3"/><rect x="5" y="5" width="118" height="64" rx="2" class="in"/><text x="64" y="22" text-anchor="middle" font-size="10" class="bd-bk">TELECOM BOND</text><text x="64" y="52" text-anchor="middle" class="bd-bv">$1.00</text></g></g>
        <path d="M152 77 H196 m-7 -6 l7 6 l-7 6" class="bd-arrow"/>
        <g class="bd-coin"><circle cx="228" cy="77" r="26"/><text x="228" y="83" text-anchor="middle" class="bd-cv">20¢</text></g>
        <text x="228" y="122" text-anchor="middle" font-size="12.5">paid back after the bust</text>
        ${[["WorldCom", 300, 66, 44, 104], ["Global Crossing", 370, 86, 64, 84]].map(([n, x, y, w, h], i) => `<g class="bd-bldg"><rect x="${x}" y="${y}" width="${w}" height="${h}"/>${Array.from({ length: Math.floor((h - 12) / 12) * Math.floor((w - 8) / 10) }, (_, k) => { const cols = Math.floor((w - 8) / 10), cx = x + 6 + (k % cols) * 10, cy = y + 8 + Math.floor(k / cols) * 12; return `<rect x="${cx}" y="${cy}" width="5" height="6" class="${(k * 7 + i) % 5 ? "w" : "w lit"}"/>`; }).join("")}<text x="${x + w / 2}" y="186" text-anchor="middle" font-size="12" class="t-strong">${n}</text></g><g class="bd-stamp" style="--d:${(.6 + i * .35).toFixed(2)}s;transform-origin:${x + w / 2}px ${y + h / 2}px"><rect x="${x + w / 2 - 38}" y="${y + h / 2 - 11}" width="76" height="22" rx="3" transform="rotate(-14 ${x + w / 2} ${y + h / 2})"/><text x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle" transform="rotate(-14 ${x + w / 2} ${y + h / 2})">BANKRUPT</text></g>`).join("")}
        <rect x="0" y="170" width="460" height="130" fill="url(#bdSoil)"/>
        <line x1="0" y1="170" x2="460" y2="170" class="bd-ground"/>
        <path d="M0 206 H460 M0 262 H460" class="bd-strata"/>
        <rect x="-6" y="222" width="472" height="16" rx="8" class="bd-pipe"/>
        <line x1="0" y1="230" x2="460" y2="230" class="bd-fiber"/>
        <line x1="0" y1="230" x2="460" y2="230" class="bd-light"/>
        <text x="230" y="288" text-anchor="middle" class="t-strong" font-size="16">The fiber stayed in the ground.</text>
      </svg><p class="cap">Telecoms crash, 2001: $500B+ invested, mostly debt. WorldCom and Global Crossing went bankrupt.</p></div>
    </div>`;
  },
  moat() {
    const X = y => 70 + (y - 2010) * 25, Y = o => 270 - o * 22;
    const yr = 14, lo = yr * Math.log10(4), hi = yr * Math.log10(5), mid = yr * Math.log10(4.5), moore = yr * Math.log10(Math.SQRT2);
    const mk = [["TSMC", 70], ["Samsung", 176], ["SK hynix", 284], ["Intel", 390]];
    const layer = (y, c, o) => `<polygon points="40,${y} 150,${y - 36} 260,${y} 150,${y + 36}" fill="${c}" fill-opacity="${o}" stroke="var(--paper)" stroke-opacity=".35"/>`;
    return `<div class="viz" data-step="1">
      <div class="frame f1"><svg viewBox="0 0 460 310" role="img" aria-label="Growth since 2010 in OOMs: frontier AI training compute at 4 to 5 times a year reaches about 9 OOMs by 2024, while Moore’s pace reaches about 2.">
        ${[0, 2, 4, 6, 8, 10].map(o => `<line class="gridl" x1="62" y1="${Y(o)}" x2="424" y2="${Y(o)}"/><text x="54" y="${Y(o) + 5}" text-anchor="end" font-size="13">${o}</text>`).join("")}
        <text x="16" y="${Y(5)}" font-size="13" transform="rotate(-90 16 ${Y(5)})" text-anchor="middle">OOMs since 2010</text>
        <polygon points="${X(2010)},${Y(0)} ${X(2024)},${Y(lo).toFixed(1)} ${X(2024)},${Y(hi).toFixed(1)}" fill="var(--beat)" fill-opacity=".22"/>
        <line x1="${X(2010)}" y1="${Y(0)}" x2="${X(2024)}" y2="${Y(mid).toFixed(1)}" stroke="var(--beat)" stroke-width="2.5"/>
        <line x1="${X(2010)}" y1="${Y(0)}" x2="${X(2024)}" y2="${Y(moore).toFixed(1)}" stroke="var(--paper)" stroke-width="2" stroke-dasharray="6 5"/>
        <text x="412" y="28" text-anchor="end" class="t-strong" font-size="15" style="fill:var(--beat)">Frontier AI training compute, 4–5× a year</text>
        <text x="412" y="46" text-anchor="end" font-size="14">about 9 OOMs since 2010</text>
        <text x="412" y="212" text-anchor="end" class="t-strong" font-size="14">Moore’s pace: about 2 OOMs</text>
        ${[2010, 2015, 2020, 2024].map(y => `<text x="${X(y)}" y="292" text-anchor="middle" font-size="13">${y}</text>`).join("")}
      </svg><p class="cap">Growth rates, not model-by-model data: Epoch AI’s 4–5× a year vs. a doubling every two years, 2010–2024.</p></div>
      <div class="frame f2"><svg viewBox="0 0 460 310" role="img" aria-label="Four chipmakers, TSMC, Samsung, SK hynix and Intel, all depend on one supplier, ASML, for the newest EUV machines.">
        <text x="230" y="24" text-anchor="middle" font-size="14">Committed to ASML’s newest EUV machine</text>
        ${mk.map(([n, x]) => `<line class="link" x1="${x}" y1="76" x2="230" y2="190"/>`).join("")}
        ${mk.map(([n, x]) => `<rect x="${x - 44}" y="44" width="88" height="32" rx="16" fill="var(--ink-2)" stroke="var(--beat)"/><text x="${x}" y="65" text-anchor="middle" class="t-strong" font-size="14">${n}</text>`).join("")}
        <circle cx="230" cy="214" r="38" fill="var(--amber)"/>
        <text x="230" y="220" text-anchor="middle" font-size="18" style="fill:var(--ink);font-weight:800">ASML</text>
        <text x="280" y="214" font-size="14" class="t-strong" style="fill:var(--amber)">~$380–400M each</text>
        <text x="230" y="278" text-anchor="middle" class="t-strong" font-size="15">The only seller of EUV machines</text>
        <text x="230" y="297" text-anchor="middle" font-size="14">for the most advanced chips</text>
      </svg><p class="cap">TechTimes, September 2026.</p></div>
      <div class="frame f3"><svg viewBox="0 0 460 290" role="img" aria-label="A stack of chip layers with three possible new chokepoints: hybrid bonding, advanced packaging and inspection.">
        <text x="230" y="24" text-anchor="middle" class="t-strong" font-size="15">Where the next chokepoints could form</text>
        ${layer(210, "var(--coral)", .7)}${layer(180, "var(--amber)", .7)}${layer(150, "var(--beat)", .65)}${layer(120, "var(--violet)", .75)}
        <path d="M236 132 L276 104" stroke="var(--paper)" stroke-width="1"/><text x="282" y="100" class="t-strong" font-size="15">Hybrid bonding</text><text x="282" y="118" font-size="14">fuses stacked layers</text>
        <path d="M260 180 L276 176" stroke="var(--paper)" stroke-width="1"/><text x="282" y="172" class="t-strong" font-size="15">Advanced packaging</text><text x="282" y="190" font-size="14">joins chips in one package</text>
        <path d="M222 226 L276 246" stroke="var(--paper)" stroke-width="1"/><text x="282" y="244" class="t-strong" font-size="15">Inspection</text><text x="282" y="262" font-size="14">finds buried flaws</text>
      </svg><p class="cap">My read of where one-or-two-company steps could form as chips go 3D.</p></div>
    </div>`;
  },
  heat() {
    const fins = (x0, n, y, h) => Array.from({ length: n }, (_, i) => `<rect x="${x0 + i * 22}" y="${y}" width="10" height="${h}" rx="2" fill="var(--ink-3)" stroke="var(--rule)"/>`).join("");
    const up = (x, d) => `<path class="heat-rise" style="animation-delay:${d}s" d="M${x} 64 V24 M${x - 5} 31 L${x} 24 L${x + 5} 31" fill="none" stroke="var(--coral)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
    const vein = "M100 140 H360 M150 140 C170 120 182 96 196 62 M150 140 C170 160 182 184 196 218 M215 140 C236 116 250 92 262 58 M215 140 C236 164 250 188 262 222 M280 140 C298 120 310 100 322 70 M280 140 C298 160 310 180 322 210 M182 104 C200 96 214 92 230 92 M182 176 C200 184 214 188 230 188 M250 100 C266 96 280 96 292 98 M250 180 C266 184 280 184 292 182";
    return `<div class="viz" data-step="1">
      <div class="frame f1"><svg viewBox="0 0 460 260" role="img" aria-label="A flat chip under a heat sink: heat from its single layer of transistors has a short path straight up.">
        ${Array.from({ length: 9 }, (_, i) => up(126 + i * 26, i * .22)).join("")}
        ${fins(96, 13, 70, 56)}
        <rect x="86" y="124" width="288" height="14" rx="2" fill="var(--ink-3)" stroke="var(--rule)"/>
        <rect x="120" y="142" width="220" height="12" fill="var(--violet)"/>
        <rect x="96" y="156" width="268" height="18" fill="#15304a" stroke="#2a4d70"/>
        ${Array.from({ length: 12 }, (_, i) => `<circle cx="${109 + i * 22}" cy="181" r="4" fill="#4a7aa8"/>`).join("")}
        <text x="230" y="216" text-anchor="middle" class="t-strong" font-size="17">One flat layer of transistors</text>
        <text x="230" y="238" text-anchor="middle" font-size="15">Every hot spot sits right under the heat sink.</text>
      </svg><p class="cap">Moore, 1965: flat chips keep a cooling surface close to every source of heat.</p></div>
      <div class="frame f2"><svg viewBox="0 0 460 300" role="img" aria-label="A stacked chip whose bottom layer’s heat must cross every layer above it, next to rack power rising from about 120 kW to about 600 kW.">
        ${fins(42, 8, 30, 30)}
        <rect x="34" y="60" width="184" height="10" rx="2" fill="var(--ink-3)" stroke="var(--rule)"/>
        ${["var(--violet)", "var(--beat)", "var(--amber)", "var(--coral)"].map((c, i) => `<rect x="44" y="${78 + i * 30}" width="164" height="20" fill="${c}" opacity="${(0.5 + i * 0.16).toFixed(2)}"/>`).join("")}
        <path class="heat-path" d="M126 168 V86" stroke="var(--paper)" stroke-width="2.4" stroke-dasharray="5 5"/>
        <path d="M120 93 L126 86 L132 93" fill="none" stroke="var(--paper)" stroke-width="2.4" stroke-linecap="round"/>
        <text x="126" y="214" text-anchor="middle" class="t-strong" font-size="16">Stacked chip</text>
        <text x="126" y="234" text-anchor="middle" font-size="14">The bottom layer’s heat</text>
        <text x="126" y="252" text-anchor="middle" font-size="14">crosses every layer above it.</text>
        <text x="355" y="30" text-anchor="middle" class="t-strong" font-size="16">Power per rack</text>
        <line class="ax" x1="270" y1="250" x2="440" y2="250"/>
        <rect x="276" y="216" width="50" height="34" fill="var(--amber)"/>
        <rect x="380" y="80" width="50" height="170" fill="var(--coral)"/>
        <text x="301" y="206" text-anchor="middle" class="t-strong" font-size="15">~120 kW</text>
        <text x="405" y="70" text-anchor="middle" class="t-strong" font-size="15">~600 kW</text>
        <text x="301" y="270" text-anchor="middle" font-size="12">GB200 NVL72</text>
        <text x="405" y="270" text-anchor="middle" font-size="12">Kyber design</text>
        <text x="405" y="288" text-anchor="middle" font-size="12" style="fill:var(--coral)">liquid only</text>
      </svg><p class="cap">Left: why stacking traps heat. Right: Nvidia rack power, per DCD (March 2025).</p></div>
      <div class="frame f3"><svg viewBox="0 0 460 290" role="img" aria-label="Top view of a chip with branching coolant channels, shaped like leaf veins, etched into the back of the silicon and flowing past hot spots.">
        <rect x="100" y="40" width="260" height="200" rx="6" fill="var(--ink-2)" stroke="var(--violet)" stroke-width="1.5"/>
        <circle cx="200" cy="100" r="30" fill="var(--coral)" opacity=".22"/><circle cx="276" cy="186" r="34" fill="var(--coral)" opacity=".2"/><circle cx="160" cy="196" r="22" fill="var(--coral)" opacity=".18"/>
        <path d="${vein}" fill="none" stroke="var(--beat)" stroke-width="6" stroke-linecap="round" opacity=".18"/>
        <path class="coolant" d="${vein}" fill="none" stroke="var(--beat)" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M40 140 H92 M84 133 L92 140 L84 147" fill="none" stroke="var(--beat)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M368 140 H420 M412 133 L420 140 L412 147" fill="none" stroke="var(--beat)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="40" y="126" font-size="14">coolant in</text>
        <text x="420" y="126" text-anchor="end" font-size="14">out</text>
        <text x="230" y="272" text-anchor="middle" class="t-strong" font-size="16">Up to 3× better heat removal than cold plates</text>
      </svg><p class="cap">Microsoft, 2025: channels etched into the back of the silicon, shaped like leaf veins.</p></div>
    </div>`;
  },
  neocloud() {
    const racks = Array.from({ length: 8 }, (_, i) => `<rect x="${92 + i * 36}" y="128" width="26" height="54" rx="2" fill="#11263c" stroke="var(--violet)"/>${[0, 1, 2, 3].map(k => `<rect class="nc-led" style="animation-delay:${((i * 4 + k) * .13 % 1.6).toFixed(2)}s" x="${96 + i * 36}" y="${134 + k * 12}" width="18" height="5" rx="1" fill="var(--beat)"/>`).join("")}`).join("");
    const tenants = [["AI labs", 70], ["Startups", 168], ["Microsoft", 266], ["Meta", 364]];
    const roof = tenants.map(([n, x], i) => `<rect x="${x - 40}" y="22" width="80" height="34" rx="5" fill="var(--ink-2)" stroke="${i > 1 ? "var(--amber)" : "var(--rule)"}" stroke-width="${i > 1 ? 1.6 : 1}"/><text x="${x}" y="44" text-anchor="middle" font-size="13" class="t-strong" ${i > 1 ? `style="fill:var(--amber)"` : ""}>${n}</text>`).join("");
    const up = tenants.map(([, x], i) => `<path id="ncUp${i}" d="M${x} 118 V60" fill="none"/><circle r="3.6" fill="var(--beat)"><animateMotion dur="1.8s" begin="-${(i * .45).toFixed(2)}s" repeatCount="indefinite"><mpath href="#ncUp${i}"/></animateMotion></circle>`).join("");
    const down = tenants.map(([, x], i) => `<path id="ncDn${i}" d="M${x + 14} 60 V118" fill="none"/><text font-size="12" font-weight="800" style="fill:var(--amber)" text-anchor="middle">$<animateMotion dur="1.8s" begin="-${(i * .45 + .9).toFixed(2)}s" repeatCount="indefinite"><mpath href="#ncDn${i}"/></animateMotion></text>`).join("");
    const F1 = `<svg viewBox="0 -8 460 308" role="img" aria-label="A building cross-section. On the bottom floor, a landlord supplies the shell and power. On the middle floor, the neocloud runs racks of GPUs. On the roof, tenants rent GPU-hours: AI labs, startups, and the hyperscalers Microsoft and Meta. GPU-hours flow up and dollars flow down.">
        ${roof}
        <path d="M228 14 V8 H402 V14" fill="none" stroke="var(--amber)" stroke-width="1.2"/><text x="315" y="4" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--amber);letter-spacing:.12em">HYPERSCALERS, RENTING</text>
        ${up}${down}
        <rect x="70" y="118" width="320" height="86" rx="4" fill="none" stroke="var(--violet)" stroke-width="1.4"/>
        ${racks}
        <text x="230" y="198" text-anchor="middle" font-size="12" class="t-strong" style="fill:var(--violet)">NEOCLOUD: GPUs, network, software</text>
        <rect x="50" y="208" width="360" height="54" rx="3" fill="var(--ink-2)" stroke="var(--rule)"/>
        <path d="M70 262 V226 H130 V262" fill="none" stroke="var(--rule)"/>
        <path class="nc-bolt" d="M362 216 L348 238 H360 L352 256 L374 230 H362 L370 216 Z" fill="var(--amber)"/>
        <text x="230" y="234" text-anchor="middle" font-size="12" class="t-strong">LANDLORD: land, shell, power</text>
        <text x="230" y="250" text-anchor="middle" font-size="11">owned or leased</text>
        <line class="ax" x1="20" y1="262" x2="440" y2="262"/>
        <text x="230" y="288" text-anchor="middle" font-size="13"><tspan style="fill:var(--beat)" font-weight="700">● GPU-hours</tspan> go up. <tspan style="fill:var(--amber)" font-weight="700">$</tspan> comes down.</text>
      </svg>`;
    const ROWS = [["AWS, on demand", 6.88, "var(--coral)"], ["Nebius, Oct 2026", 4.50, "var(--violet)"], ["Nebius, May 2026", 2.95, "var(--violet)"], ["Neocloud average", 3.06, "var(--beat)"]];
    const board = ROWS.map(([n, v, c], i) => `<li style="--w:${(v / 6.88 * 100).toFixed(1)}%;--c:${c}"><span class="n">${n}</span><span class="b"><i></i></span><span class="v">$${v.toFixed(2)}</span></li>`).join("");
    const F2 = `<div class="nccalc">
        <p class="nc-k">One H100, one hour</p>
        <ol class="nc-board">${board}</ol>
        <label class="oc-l" for="ncRange">Rent <b id="ncN">1,000</b> H100s for 30 days</label>
        <input class="oc-range" type="range" id="ncRange" min="100" max="10000" step="100" value="1000">
        <div class="nc-bills" id="ncBills"></div>
      </div>`;
    const arc = (from, to, r, c, w) => { const a0 = (from / 100) * 2 * Math.PI - Math.PI / 2, a1 = (to / 100) * 2 * Math.PI - Math.PI / 2; const p = a => [140 + r * Math.cos(a), 150 + r * Math.sin(a)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${to - from > 50 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="${c}" stroke-width="${w}"/>`; };
    const F3 = `<svg viewBox="0 0 460 300" role="img" aria-label="Nebius has more than 40 billion dollars of contracted revenue; about 32 billion, roughly four fifths, comes from Microsoft and Meta. Microsoft pays whether or not it uses the capacity. Nebius targets 5 gigawatts of contracted power by the end of 2026.">
        <text x="20" y="26" class="t-strong" font-size="15">Nebius contracted revenue: $40B+</text>
        <circle cx="140" cy="150" r="86" fill="none" stroke="var(--ink-3)" stroke-width="30"/>
        <g class="nc-donut">${arc(0, 48, 86, "var(--amber)", 30)}${arc(48.6, 79.4, 86, "var(--coral)", 30)}${arc(80, 99.4, 86, "var(--beat)", 30)}</g>
        <text x="140" y="146" text-anchor="middle" class="t-strong" font-size="24">~80%</text>
        <text x="140" y="166" text-anchor="middle" font-size="12">from two buyers</text>
        ${[["Microsoft", "$17.4B–19.4B, 5 yrs", "var(--amber)"], ["Meta", "$3B, then $12B firm (up to $27B)", "var(--coral)"], ["Everyone else", "the remaining ~20%", "var(--beat)"]].map(([a, b, c], i) => `<rect x="262" y="${78 + i * 46}" width="12" height="12" rx="2" fill="${c}"/><text x="282" y="${88 + i * 46}" class="t-strong" font-size="14">${a}</text><text x="282" y="${105 + i * 46}" font-size="12">${b}</text>`).join("")}
        <text x="20" y="272" font-size="13"><tspan class="t-strong" style="fill:var(--amber)">Take-or-pay:</tspan> Microsoft pays whether or not it uses the GPUs.</text>
        <text x="20" y="292" font-size="13"><tspan class="t-strong" style="fill:var(--beat)">Next:</tspan> 5 GW of contracted power targeted by end of 2026.</text>
      </svg>`;
    return `<div class="viz" data-step="1">
      <div class="frame f1">${F1}<p class="cap">How a neocloud stacks up. Microsoft and Meta are on the roof as tenants, not landlords.</p></div>
      <div class="frame f2">${F2}<p class="cap">Per H100-hour. AWS and Nebius list prices; neocloud average from Silicon Data. Contracts get discounts.</p></div>
      <div class="frame f3">${F3}<p class="cap">Firm commitments only, approximate, from Motley Fool’s read of Nebius filings (Oct 2026).</p></div>
    </div>`;
  },
  saas() {
    const X = m => 40 + m * 39, Y = v => 250 - (v - 70) * 4.5, P = (m, v) => `${X(m).toFixed(1)} ${Y(v).toFixed(1)}`;
    const PTS = [[0, 100], [.4, 101], [.85, 102], [1.1, 92], [1.5, 88], [2, 84], [2.5, 86], [3, 79], [3.4, 75.4], [4, 80], [4.6, 84], [5.05, 82], [5.6, 85], [6, 86], [6.8, 92], [7.85, 97], [8.5, 100], [9, 103], [9.2, 105]];
    const d = PTS.map(([m, v], i) => `${i ? "L" : "M"}${P(m, v)}`).join(" ");
    const months = "JFMAMJJASO".split("").map((c, i) => `<text x="${(X(i) + 19.5).toFixed(1)}" y="276" text-anchor="middle" font-size="12">${c}</text>`).join("");
    const F1 = `<svg viewBox="0 0 460 290" role="img" aria-label="Schematic of the S&amp;P 500 software and services index in 2026. It fell after Anthropic’s Cowork plug-ins in early February, bottomed in April more than 26% below its late-January level, recovered after Salesforce and Anthropic launched Claudeforce in August, and on October 6 hit its highest level since November 2025.">
        <defs><linearGradient id="spLine" gradientUnits="userSpaceOnUse" x1="40" y1="0" x2="400" y2="0"><stop offset=".55" stop-color="#f4977a"/><stop offset=".85" stop-color="#6aa8ff"/></linearGradient>
        <linearGradient id="spFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4977a" stop-opacity=".22"/><stop offset="1" stop-color="#f4977a" stop-opacity="0"/></linearGradient></defs>
        <path class="sp-area" d="${d} L${X(9.2).toFixed(1)} 256 L40 256 Z" fill="url(#spFill)"/>
        <line class="ax" x1="40" y1="256" x2="430" y2="256"/>${months}
        <path class="sp-line" d="${d}" pathLength="100" fill="none" stroke="url(#spLine)" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
        <g class="sp-early"><path d="M${X(1.1).toFixed(1)} 62 V${(Y(92) - 8).toFixed(1)}" stroke="var(--faint)" stroke-dasharray="3 3"/><circle cx="${X(1.1).toFixed(1)}" cy="${Y(92).toFixed(1)}" r="5" fill="#f4977a"/>
          <text x="78" y="40" class="t-strong" font-size="13">Feb 3: Cowork plug-ins</text><text x="78" y="56" font-size="12">Thomson Reuters’ worst day</text>
          <circle cx="${X(3.4).toFixed(1)}" cy="${Y(75.4).toFixed(1)}" r="5" fill="#f4977a"/><text x="${X(3.4).toFixed(1)}" y="246" text-anchor="middle" font-size="12" font-weight="700" style="fill:var(--coral)">April low: −26%+</text></g>
        <g transform="translate(205 100) rotate(-8)"><g class="sp-stamp"><rect x="-82" y="-17" width="164" height="34" rx="4" fill="rgba(7,16,29,.6)" stroke="#f4977a" stroke-width="2.4"/><text y="7" text-anchor="middle" font-size="20" font-weight="900" textLength="146" lengthAdjust="spacingAndGlyphs" style="fill:#f4977a">SAASPOCALYPSE</text></g></g>
        <g class="sp-late"><path d="M${X(7.85).toFixed(1)} ${(Y(97) + 8).toFixed(1)} V158" stroke="var(--faint)" stroke-dasharray="3 3"/><circle cx="${X(7.85).toFixed(1)}" cy="${Y(97).toFixed(1)}" r="5" fill="#6aa8ff"/>
          <text x="362" y="174" text-anchor="middle" class="t-strong" font-size="13">Aug 26: Claudeforce</text><text x="362" y="190" text-anchor="middle" font-size="12">Anthropic + Salesforce</text>
          <circle class="sp-ping" cx="${X(9.2).toFixed(1)}" cy="${Y(105).toFixed(1)}" r="6" fill="none" stroke="#6aa8ff" stroke-width="2"/><circle cx="${X(9.2).toFixed(1)}" cy="${Y(105).toFixed(1)}" r="6" fill="#6aa8ff"/>
          <text x="440" y="48" text-anchor="end" class="t-strong" font-size="13" style="fill:var(--beat)">Oct 6: highest since Nov 2025</text><text x="440" y="64" text-anchor="end" font-size="12">up 5% on the year</text></g>
      </svg>`;
    const slab = (y, h, c, title, sub, tag, tc, extra = "") => `<rect x="100" y="${y}" width="340" height="${h}" rx="6" fill="var(--ink-2)" stroke="${c}" stroke-width="1.5" ${extra}/><text x="116" y="${y + (sub ? 24 : 20)}" class="t-strong" font-size="15">${title}</text>${sub ? `<text x="116" y="${y + 42}" font-size="12">${sub}</text>` : ""}${tag ? `<text x="428" y="${y + (sub ? 24 : 20)}" text-anchor="end" font-size="13" font-weight="800" style="fill:${tc}">${tag}</text>` : ""}`;
    const dn = "M100 96 H52 V266 H100", upP = "M100 278 H68 V108 H100";
    const dots = (id, n, dur, fill) => Array.from({ length: n }, (_, i) => `<circle r="3.6" fill="${fill}"><animateMotion dur="${dur}s" begin="-${(i * dur / n).toFixed(2)}s" repeatCount="indefinite"><mpath href="#${id}"/></animateMotion></circle>`).join("");
    const F2 = `<svg viewBox="0 0 460 312" role="img" aria-label="A stack of layers. The model, the brain, is paid by the token. The agent decides and acts. The screen layer of menus, forms and dashboards falls away, because agents skip it. Agents go straight to the system of record through its rules: permissions, approvals and audit. The system of record is paid by the outcome.">
        ${slab(8, 52, "var(--violet)", "MODEL: the brain", "Anthropic, OpenAI, Google", "$ per token", "var(--violet)")}
        ${slab(72, 52, "var(--beat)", "AGENT: decides and acts", "calls tools instead of clicking", "", "")}
        <g class="sp-screen">${slab(136, 52, "var(--coral)", "SCREEN: menus and forms", "built for people clicking", "", "", `stroke-dasharray="6 5" opacity=".9"`)}<text x="428" y="178" text-anchor="end" font-size="13" font-weight="800" style="fill:var(--coral)">✕ collapses</text></g>
        ${slab(200, 30, "var(--amber)", "RULES: permissions, approvals, audit", "", "", "")}
        <rect x="100" y="240" width="340" height="62" rx="6" fill="rgba(63,214,200,.1)" stroke="var(--amber)" stroke-width="1.5"/>
        <text x="116" y="266" class="t-strong" font-size="16">SYSTEM OF RECORD</text><text x="116" y="286" font-size="12">customers, contracts, who can approve</text>
        <text x="428" y="266" text-anchor="end" font-size="13" font-weight="800" style="fill:var(--amber)">$ per outcome</text>
        <path id="spDn" d="${dn}" fill="none" stroke="var(--beat)" stroke-opacity=".45" stroke-dasharray="4 4"/>
        <path id="spUp" d="${upP}" fill="none" stroke="var(--amber)" stroke-opacity=".45" stroke-dasharray="4 4"/>
        ${dots("spDn", 3, 2.4, "#6aa8ff")}${dots("spUp", 3, 2.4, "#3fd6c8")}
        <g transform="translate(60 215)"><path d="M-5 -2 V-6 A5 5 0 0 1 5 -6 V-2" fill="none" stroke="var(--amber)" stroke-width="2"/><rect x="-8" y="-3" width="16" height="12" rx="2.5" fill="var(--amber)"/><path d="M-3 3 L-1 5 L3.5 .5" stroke="var(--ink)" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
        <text x="30" y="185" text-anchor="middle" font-size="12" font-weight="700" transform="rotate(-90 30 185)" style="fill:var(--beat);letter-spacing:.12em">API · MCP</text>
      </svg>`;
    const F3 = `<div class="spcalc">
        <p class="nc-k sp-k">One support team, one month</p>
        <label class="oc-l" for="spRange">Agents resolve <b id="spPct">40%</b> of 100,000 conversations</label>
        <input class="oc-range sp-range" type="range" id="spRange" min="0" max="80" step="5" value="40">
        <div class="sp-seats" id="spSeats" aria-hidden="true">${"<i></i>".repeat(100)}</div>
        <p class="sp-leg" aria-hidden="true"><span class="p"></span>a person’s seat <span class="a"></span>work done by agents</p>
        <div class="nc-bills" id="spBills"></div>
        <p class="nc-save" id="spRead"></p>
      </div>`;
    return `<div class="viz" data-step="1">
      <div class="frame f1">${F1}<p class="cap">Graph: the S&amp;P 500 software and services index in 2026, drawn as a schematic from Reuters figures. Down 26%+ from late January to the April low, up 5% on the year by October 6.</p></div>
      <div class="frame f2">${F2}<p class="cap">Nadella’s half: agents skip the screen. My half: they hit the record and its rules far more often than people ever did.</p></div>
      <div class="frame f3">${F3}<p class="cap"><span class="cap-l">Illustrative: 100 people, 1,000 conversations each, and every conversation an agent resolves billed as one outcome. Fin (formerly Intercom) list prices: $85 a seat a month (Advanced, billed annually), from $0.99 per Fin outcome.</span><span class="cap-s">Illustrative. Fin (formerly Intercom) list prices: $85 a seat a month, from $0.99 per outcome.</span></p></div>
    </div>`;
  },
  gpulife() {
    const X = a => 50 + a * 40, Y = v => 236 - v * 1.7, P = (a, v) => `${X(a)} ${Y(v).toFixed(1)}`;
    const gens = Array.from({ length: 9 }, (_, i) => `<rect x="${X(i + 1) - 5}" y="34" width="10" height="10" rx="2" fill="var(--ink-3)" stroke="var(--violet)"/><path d="M${X(i + 1) - 2} 34 V31 M${X(i + 1) + 2} 34 V31 M${X(i + 1) - 2} 44 V47 M${X(i + 1) + 2} 44 V47" stroke="var(--violet)"/>`).join("");
    const xt = [0, 3, 6, 9].map(a => `<line class="ax" x1="${X(a)}" y1="236" x2="${X(a)}" y2="241"/><text x="${X(a)}" y="256" text-anchor="middle" font-size="12">${a}</text>`).join("");
    const F1 = `<svg viewBox="0 0 460 290" role="img" aria-label="Share of a GPU's original value by age. The books write it down in a straight line over six years. Burry says two to three years. The market: an H100 system in its third year resold for about 45 percent of a new one in late 2025, and one A100 contract runs to age nine, through 2029. Nvidia releases a new flagship every year.">
        <text x="50" y="22" font-size="12" font-weight="700" style="fill:var(--violet)">A new Nvidia flagship every year</text>${gens}
        <line class="ax" x1="50" y1="236" x2="420" y2="236"/><line class="ax" x1="50" y1="66" x2="50" y2="236"/>
        <text x="44" y="${Y(100) + 4}" text-anchor="end" font-size="11">100%</text><text x="44" y="${Y(50) + 4}" text-anchor="end" font-size="11">50%</text><text x="44" y="240" text-anchor="end" font-size="11">0</text>
        ${xt}<text x="235" y="278" text-anchor="middle" font-size="12">Age of the GPU, years</text>
        <path class="gl-draw gl-burry" d="M${P(0, 100)} L${P(2, 0)} L${P(3, 0)} Z" pathLength="100" fill="rgba(244,151,122,.16)" stroke="var(--coral)" stroke-width="2" stroke-linejoin="round"/>
        <text x="56" y="196" font-size="12" font-weight="800" style="fill:var(--coral)">Burry:</text><text x="56" y="212" font-size="12" font-weight="800" style="fill:var(--coral)">2–3 years</text>
        <path class="gl-draw" d="M${P(0, 100)} L${P(6, 0)}" pathLength="100" fill="none" stroke="var(--amber)" stroke-width="2.4" stroke-dasharray="7 5"/>
        <text x="226" y="165" font-size="13" font-weight="800" style="fill:var(--amber)">Books: 6 years</text>
        <g class="gl-mkt"><circle class="sp-ping" cx="${X(2.5)}" cy="${Y(45)}" r="7" fill="none" stroke="var(--beat)" stroke-width="2"/><circle cx="${X(2.5)}" cy="${Y(45)}" r="7" fill="var(--beat)"/>
          <path d="M${X(2.5) + 4} ${Y(45) - 8} L168 118" stroke="var(--beat)" stroke-dasharray="3 3"/><text x="172" y="100" class="t-strong" font-size="13" style="fill:var(--beat)">H100 system, year 3:</text><text x="172" y="116" font-size="12">resold for ~45% of new</text>
          <path d="M${X(6)} ${Y(14)} H${X(9)}" stroke="var(--beat)" stroke-width="3" stroke-linecap="round"/><path d="M${X(9) - 7} ${Y(14) - 5} L${X(9)} ${Y(14)} L${X(9) - 7} ${Y(14) + 5}" fill="none" stroke="var(--beat)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="${X(7.5)}" y="${Y(14) - 10}" text-anchor="middle" class="t-strong" font-size="12" style="fill:var(--beat)">A100: rented to age 9</text></g>
      </svg>`;
    const MENU = [["Frontier training", "Rubin, Blackwell", "MP"], ["Frontier serving", "Blackwell, H200", "MP"], ["Everyday inference, fine-tuning", "H100, age 3–4", "$3.06"], ["Batch jobs, research, second owners", "A100, age 6", "$1.29"]];
    const F2 = `<div class="gm">
        <div class="gm-board">
          <p class="gm-h">Today’s compute menu</p>
          <ol class="gm-list">${MENU.map(([it, ch, pr], i) => `<li style="--i:${i}"><span class="it">${it}<small>${ch}</small></span><span class="dots" aria-hidden="true"></span><span class="pr">${pr}</span></li>`).join("")}</ol>
          <span class="gm-chip" aria-hidden="true"><i></i><b>GPU</b></span>
          <p class="gm-foot">Per GPU-hour, Silicon Data indexes. MP = market price. One A100 contract runs through 2029.</p>
        </div>
      </div>`;
    const F3 = `<div class="glcalc">
        <p class="nc-k gl-k">One H100, six years</p>
        <label class="oc-l" for="glRange">Its rental price changes <b id="glG">−25%</b> a year</label>
        <div class="sx-rw"><input class="oc-range gl-range" type="range" id="glRange" min="-60" max="20" step="5" value="-25">
          <div class="sx-ticks" aria-hidden="true"><span style="--p:${(10 / 80 * 100).toFixed(1)}%">Burry’s world</span><span class="end" style="--p:${(80 / 80 * 100).toFixed(1)}%">2026: rising</span></div></div>
        <svg class="gl-chart" id="glChart" viewBox="0 0 460 150" role="img" aria-label="Cash earned each year by one H100 and the running total against its cost."></svg>
        <p class="sx-out gl-out" id="glOut"></p>
      </div>`;
    return `<div class="viz" data-step="1">
      <div class="frame f1">${F1}<p class="cap">Straight-line book value versus market evidence. Resale from Silicon Data via Dow Jones (Dec 2025); A100 contract from CoreWeave (Aug 2026).</p></div>
      <div class="frame f2">${F2}<p class="cap">The newest chips sell at whatever the market bears. Older ones move down to cheaper work, and still get paid.</p></div>
      <div class="frame f3">${F3}<p class="cap"><span class="cap-l">Illustrative: $35,000 all-in per H100 (chip plus its share of server and network), starting at the $3.06 index rate of November 10, 70% utilized, about 40 cents an hour for power and data-center space.</span><span class="cap-s">Illustrative: $35K all-in, $3.06/hr start, 70% utilized.</span></p></div>
    </div>`;
  },
  weights() {
    const yr = [2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027];
    const bars = yr.map((y, i) => { const h = 6 + Math.pow(2.4, i) / Math.pow(2.4, 7) * 128; return `<rect class="g-bar grow v" x="${24 + i * 22}" y="${190 - h}" width="15" height="${h}" fill="var(--amber)" opacity="${(.35 + i * .09).toFixed(2)}"/>`; }).join("");
    const grid = Array.from({ length: 48 }, (_, i) => `<rect x="${336 + (i % 8) * 11}" y="${84 + Math.floor(i / 8) * 11}" width="9" height="9" rx="1" fill="var(--violet)" opacity="${(.25 + ((i * 37) % 11) / 14).toFixed(2)}"/>`).join("");
    const F2 = `<svg viewBox="0 0 460 320" role="img" aria-label="Frontier training costs grow about 2.4 times a year, reaching about a billion dollars per run by 2027. The output is one file holding the W in out equals W times x plus b: a trillion weights at 16 bits is about 2 terabytes. Capability can leave by theft of the file, by distillation through the API, or through an insider.">
        <text x="20" y="22" class="t-strong" font-size="15">Training bill per frontier run</text>
        <text x="20" y="40" font-size="12">~2.4× a year (Epoch AI)</text>
        ${bars}
        <line class="ax" x1="18" y1="190" x2="200" y2="190"/>
        <text x="27" y="206" font-size="11">2020</text><text x="178" y="206" text-anchor="middle" font-size="11">2027</text>
        <text x="178" y="50" text-anchor="middle" font-size="12" style="fill:var(--amber)" font-weight="700">~$1B</text>
        <path class="wt-flow" d="M206 120 H318" stroke="var(--paper)" stroke-width="2" stroke-dasharray="6 6" fill="none"/>
        <path d="M310 113 L318 120 L310 127" stroke="var(--paper)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="262" y="108" text-anchor="middle" font-size="12">compressed into</text>
        <path d="M328 72 H408 L428 92 V160 H328 Z" fill="var(--ink-2)" stroke="var(--violet)" stroke-width="1.5"/><path d="M408 72 V92 H428" fill="none" stroke="var(--violet)" stroke-width="1.5"/>
        ${grid}
        <text x="378" y="60" text-anchor="middle" class="t-strong" font-size="14" font-style="italic" font-family="var(--serif)">out = <tspan style="fill:var(--amber)" font-weight="800">W</tspan> · x + b</text>
        <text x="378" y="182" text-anchor="middle" class="t-strong" font-size="14">weights.bin ≈ 2 TB</text>
        <text x="378" y="198" text-anchor="middle" font-size="11">1 trillion weights × 2 bytes</text>
        <line class="ax" x1="20" y1="226" x2="440" y2="226"/>
        <text x="20" y="248" class="t-strong" font-size="14">Three ways the capability leaves</text>
        ${[["Copy the file", "theft or a leak", "var(--coral)"], ["Distill it", "16M+ exchanges", "var(--amber)"], ["Walk it out", "an insider", "var(--violet)"]].map(([a, b, c], i) => `<rect x="${20 + i * 142}" y="260" width="132" height="50" rx="5" fill="var(--ink-2)" stroke="${c}"/><text x="${86 + i * 142}" y="281" text-anchor="middle" class="t-strong" font-size="13">${a}</text><text x="${86 + i * 142}" y="299" text-anchor="middle" font-size="11">${b}</text>`).join("")}
      </svg>`;
    const LV = [["SL1", "Hobbyist hackers"], ["SL2", "Professional opportunists"], ["SL3", "Crime groups, insiders"], ["SL4", "Standard state operations"], ["SL5", "Top nation-state operations"]];
    const rings = LV.map(([n], i) => { const r = 128 - i * 22, last = i === 4; return `<circle cx="140" cy="160" r="${r}" fill="none" stroke="${last ? "var(--coral)" : "var(--violet)"}" stroke-width="${last ? 2 : 6}" opacity="${last ? 1 : (.25 + i * .14).toFixed(2)}" ${last ? `stroke-dasharray="4 6" class="wt-ring5"` : ""}/>`; }).join("");
    const labels = LV.map(([n, d], i) => { const y = 72 + i * 42, last = i === 4, r = 128 - i * 22, a = Math.atan2(y - 10 - 160, 300 - 140); return `<line x1="${(140 + r * Math.cos(a)).toFixed(1)}" y1="${(160 + r * Math.sin(a)).toFixed(1)}" x2="300" y2="${y - 10}" stroke="var(--faint)" stroke-width=".8"/><text x="306" y="${y - 6}" class="t-strong" font-size="13" ${last ? `style="fill:var(--coral)"` : ""}>${n}</text><text x="306" y="${y + 9}" font-size="11">${d}</text>`; }).join("");
    const F3 = `<svg viewBox="0 0 460 320" data-freeze-at="2.2" role="img" aria-label="RAND's five security levels drawn as rings around the weights. Levels 1 to 4 stop attackers up to standard state operations. Level 5, against top-priority nation-state operations, is drawn dashed because RAND says it is not currently achievable.">
        ${rings}
        <circle cx="140" cy="160" r="26" fill="var(--amber)" opacity=".18"/><circle class="wt-core" cx="140" cy="160" r="16" fill="var(--amber)"/>
        <text x="140" y="164" text-anchor="middle" font-size="10" style="fill:var(--ink)" font-weight="800">W</text>
        <g class="wt-attacker"><animateMotion dur="5s" repeatCount="indefinite" path="M24 52 L140 160" keyPoints="0;.51;.51;.87;.87" keyTimes="0;.35;.55;.8;1" calcMode="linear"/><animate attributeName="opacity" dur="5s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.08;.9;1"/><circle r="5" fill="var(--coral)"/><text x="-9" y="-8" text-anchor="end" font-size="11" font-weight="700" style="fill:var(--coral)">Attacker</text></g>
        ${labels}
        <text x="306" y="290" font-size="12" style="fill:var(--coral)" font-weight="700">SL5: “currently not possible”</text>
        <text x="306" y="306" font-size="11">5+ years, per labs RAND spoke to</text>
      </svg>`;
    return `<div class="viz" data-step="1">
      <div class="frame f1"><div class="nt">
        <p class="nt-k" id="ntK">Pass 1</p>
        <div class="nt-row" id="ntRow" aria-live="off"></div>
        <svg class="nt-net" viewBox="0 0 460 70" aria-hidden="true">${Array.from({ length: 23 }, (_, i) => `<line x1="${10 + i * 20}" y1="0" x2="${150 + i * 7}" y2="60"/>`).join("")}<rect x="140" y="58" width="180" height="10" rx="3"/></svg>
        <p class="nt-w">The weights score every possible next token</p>
        <ol class="nt-cands" id="ntCands"></ol>
        <div class="nt-ctrl"><button type="button" id="ntStep">Next token</button><button type="button" id="ntPlay" aria-label="Pause">❚❚</button><button type="button" id="ntReset">Start over</button></div>
      </div><p class="cap">Illustrative probabilities. Real models pick from tens of thousands of tokens on every pass.</p></div>
      <div class="frame f2">${F2}<p class="cap">Costs: Cottier et al., Epoch AI. File size is arithmetic: 10¹² weights at 2 bytes each.</p></div>
      <div class="frame f3">${F3}<p class="cap">RAND, “Securing AI Model Weights” (2024). The attacker gets past rings that don’t exist yet.</p></div>
    </div>`;
  },
  backend() {
    const CX = 230, CY = 126, R = 104, P = 18, S = 15;
    const dies = [];
    for (let jy = -5; jy <= 5; jy++) for (let ix = -5; ix <= 5; ix++) {
      const x = CX + ix * P, y = CY + jy * P, h = S / 2;
      if (Math.max(Math.hypot(x - h - CX, y - h - CY), Math.hypot(x + h - CX, y - h - CY), Math.hypot(x - h - CX, y + h - CY), Math.hypot(x + h - CX, y + h - CY)) > R - 6) continue;
      const bad = (ix * 3 + jy * 5 + 40) % 13 === 0;
      dies.push({ x: x - h, y: y - h, bad, o: (jy + 5) * 11 + (ix + 5) });
    }
    const dieRects = lit => dies.map(d => `<rect class="bk-d" x="${d.x}" y="${d.y}" width="${S}" height="${S}" rx="1.5" style="--o:${d.o};--c:${d.bad ? "var(--coral)" : "var(--beat)"}${lit ? `;fill:var(--c);fill-opacity:${d.bad ? .9 : .55}` : ""}"/>`).join("");
    const wafer = (lit, extra = "") => `<circle cx="${CX}" cy="${CY}" r="${R}" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.5"/><path d="M${CX - 10} ${CY + R} A10 10 0 0 1 ${CX + 10} ${CY + R}" fill="var(--ink)" stroke="var(--rule)"/><g class="bk-dies">${dieRects(lit)}</g>${extra}`;
    const streets = [];
    for (let i = -6; i <= 5; i++) {
      const off = (i + .5) * P; if (Math.abs(off) >= R - 4) continue;
      const half = Math.sqrt(R * R - off * off) - 2;
      streets.push(`<line class="bk-cut" style="--k:${streets.length}" x1="${CX + off}" y1="${CY - half}" x2="${CX + off}" y2="${CY + half}" pathLength="1"/>`);
      streets.push(`<line class="bk-cut" style="--k:${streets.length}" x1="${CX - half}" y1="${CY + off}" x2="${CX + half}" y2="${CY + off}" pathLength="1"/>`);
    }
    const blade = `<g class="bk-blade"><circle r="16" fill="none" stroke="#c9d8e6" stroke-width="3" stroke-dasharray="2.6 2.6"/><circle r="12" fill="#15304a" stroke="#7f95a8"/><circle r="3" fill="#c9d8e6"/></g>`;
    const xsec = (landed) => {
      const balls = Array.from({ length: 12 }, (_, i) => `<circle cx="${130 + i * 20}" cy="241" r="5" fill="#7f95a8"/>`).join("");
      const c4 = Array.from({ length: 13 }, (_, i) => `<circle cx="${142 + i * 16}" cy="209" r="2.6" fill="#c9d8e6"/>`).join("");
      const hbm = x => Array.from({ length: 7 }, (_, k) => `<rect x="${x}" y="${180 - k * 8}" width="40" height="6.4" rx="1" fill="${k % 2 ? "#3d7fa3" : "#2f6688"}"/>`).join("");
      const mb = xs => xs.map(x => `<circle class="bk-mb" cx="${x}" cy="191.5" r="2.2"/>`).join("");
      return `<rect x="120" y="214" width="240" height="20" rx="2" fill="#1d5a49" stroke="#2f8a6f"/>${balls}${c4}
        <rect x="136" y="196" width="208" height="9" rx="1.5" fill="#2a4d70" stroke="var(--violet)"/>
        <g class="bk-hbm ${landed ? "" : "drop"}">${hbm(144)}${hbm(296)}</g>
        ${mb([150, 160, 170, 178, 202, 214, 226, 238, 250, 262, 274, 302, 312, 322, 330])}
        <g class="bk-gpu ${landed ? "" : "flip"}"><rect x="194" y="160" width="92" height="28" rx="2" fill="#11263c" stroke="var(--amber)" stroke-width="1.4"/><rect x="198" y="162" width="84" height="3" rx="1" fill="var(--amber)" opacity=".85"/></g><text class="bk-gpu-l t-strong" x="240" y="178" text-anchor="middle" font-size="11">GPU</text>`;
    };
    const lbl = (x, y, s, x2, y2, end) => `<line x1="${x2}" y1="${y2}" x2="${end ? x + 4 : x - 4}" y2="${y - 4}" stroke="var(--faint)"/><text x="${x}" y="${y}" font-size="12" ${end ? `text-anchor="end"` : ""}>${s}</text>`;
    const S1 = `<g class="bk-s on" data-s="0">${wafer(false, `<g transform="translate(${CX} ${CY})"><g class="bk-probe"><rect x="-3" y="-140" width="6" height="120" fill="#1d3a57"/><rect x="-14" y="-26" width="28" height="12" rx="2" fill="#2a4d70" stroke="#7f95a8"/><path d="M-8 -14 L-1 -1 M0 -14 L0 -1 M8 -14 L1 -1" stroke="#c9d8e6" stroke-width="1.2"/><circle r="3.4" fill="var(--amber)"/></g></g>`)}
      <text x="${CX}" y="258" text-anchor="middle" font-size="13">Blue passes, orange gets flagged</text></g>`;
    const S2 = `<g class="bk-s" data-s="1">${wafer(true, `<g class="bk-cuts">${streets.join("")}</g><g transform="translate(${CX} ${CY})">${blade}</g>`)}
      <text x="${CX}" y="258" text-anchor="middle" font-size="13">The saw runs down the streets between dies</text></g>`;
    const grid = Array.from({ length: 30 }, (_, i) => { const c = i % 6, r = Math.floor(i / 6), bad = i === 8 || i === 22; return `<rect x="${34 + c * 24}" y="${44 + r * 24}" width="17" height="17" rx="1.5" fill="${bad ? "var(--coral)" : "var(--beat)"}" fill-opacity="${bad ? .9 : .55}"/>`; }).join("");
    const tray = Array.from({ length: 15 }, (_, i) => { const c = i % 5, r = Math.floor(i / 5); return `<rect x="${300 + c * 26}" y="${50 + r * 26}" width="20" height="20" rx="2" fill="${i < 9 ? "var(--beat)" : "none"}" fill-opacity=".55" stroke="#2c6f8f"/>`; }).join("");
    const S3 = `<g class="bk-s" data-s="2">${grid}
      <rect x="290" y="38" width="146" height="94" rx="4" fill="none" stroke="var(--beat)" stroke-width="1.4"/>${tray}
      <text x="363" y="150" text-anchor="middle" font-size="12" class="t-strong">Known-good dies</text>
      <rect x="300" y="176" width="126" height="46" rx="4" fill="rgba(244,151,122,.08)" stroke="var(--coral)" stroke-width="1.4"/>
      <rect x="318" y="196" width="17" height="17" rx="1.5" fill="var(--coral)" opacity=".9"/>
      <text x="363" y="240" text-anchor="middle" font-size="12" class="t-strong">Failed dies</text>
      <g class="bk-pick a"><path d="M0 -56 V-12" stroke="#7f95a8" stroke-width="3"/><rect x="-6" y="-14" width="12" height="6" rx="1" fill="#c9d8e6"/><rect x="-8.5" y="-8" width="17" height="17" rx="1.5" fill="var(--beat)" fill-opacity=".75"/></g>
      <g class="bk-pick b"><path d="M0 -56 V-12" stroke="#7f95a8" stroke-width="3"/><rect x="-6" y="-14" width="12" height="6" rx="1" fill="#c9d8e6"/><rect x="-8.5" y="-8" width="17" height="17" rx="1.5" fill="var(--coral)"/></g>
      <text x="102" y="200" text-anchor="middle" font-size="13">Diced dies, still on tape</text></g>`;
    const S4 = `<g class="bk-s" data-s="3">${xsec(false)}
      ${lbl(372, 146, "HBM stack", 336, 150, false)}${lbl(372, 172, "GPU, face down", 286, 172, false)}
      ${lbl(112, 202, "Interposer", 136, 200, true)}${lbl(112, 228, "Substrate", 120, 224, true)}
      <text x="240" y="272" text-anchor="middle" font-size="13" class="t-strong" style="fill:var(--amber)">Chip-on-wafer-on-substrate: CoWoS, the choke point</text></g>`;
    const S5 = `<g class="bk-s" data-s="4">${xsec(true)}
      <path class="bk-fill" d="M190 190 H290 L296 196 H184 Z M140 190 H188 L184 196 H138 Z M292 190 H340 L342 196 H296 Z" fill="var(--amber)" opacity=".55"/>
      <g class="bk-lid"><path d="M124 214 V128 Q124 122 130 122 H350 Q356 122 356 128 V214 H346 V134 H134 V214 Z" fill="#8fa3b6" stroke="#c9d8e6"/><rect x="134" y="122" width="212" height="6" fill="#c9d8e6" opacity=".6"/></g>
      <text x="240" y="110" text-anchor="middle" font-size="12">Lid and heat spreader</text>${lbl(112, 186, "Underfill", 140, 192, true)}
      <text x="240" y="272" text-anchor="middle" font-size="13">Sealed against moisture, stress and heat</text></g>`;
    const pins = Array.from({ length: 9 }, (_, i) => `<circle cx="${172 + i * 14.5}" cy="54" r="2.4"/><circle cx="${172 + i * 14.5}" cy="186" r="2.4"/><circle cx="164" cy="${62 + i * 14.5}" r="2.4"/><circle cx="296" cy="${62 + i * 14.5}" r="2.4"/>`).join("");
    const done = Array.from({ length: 6 }, (_, i) => `<rect x="${352 + (i % 2) * 40}" y="${60 + Math.floor(i / 2) * 40}" width="30" height="30" rx="3" fill="#08131f" stroke="#2a4d70"/><rect x="${359 + (i % 2) * 40}" y="${67 + Math.floor(i / 2) * 40}" width="16" height="16" rx="2" fill="#8fa3b6"/>`).join("");
    const S6 = `<g class="bk-s" data-s="5">
      <rect x="150" y="40" width="160" height="160" rx="8" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.5"/><g fill="#8de8df" opacity=".7">${pins}</g>
      <rect x="176" y="66" width="108" height="108" rx="5" fill="#08131f" stroke="#2a4d70"/><rect x="196" y="86" width="68" height="68" rx="3" fill="#8fa3b6"/>
      <g class="bk-head"><rect x="186" y="-30" width="88" height="60" rx="4" fill="#1d3a57" stroke="#7f95a8"/><rect x="222" y="-70" width="16" height="40" fill="#1d3a57"/></g>
      <text class="bk-pass t-strong" x="230" y="226" text-anchor="middle" font-size="18">PASS</text>
      <rect x="340" y="48" width="96" height="134" rx="4" fill="none" stroke="var(--rule)" stroke-dasharray="4 3"/>${done}
      <text x="388" y="200" text-anchor="middle" font-size="12">Ready to ship</text>
      <text x="230" y="258" text-anchor="middle" font-size="13">Runs at full speed in a socket. Now it’s a chip.</text></g>`;
    const STEPS = ["Probe", "Dice", "Sort", "Bond", "Seal", "Test"];
    return `<div class="viz" data-step="1">
      <div class="frame f1"><div class="bk">
        <svg class="bk-stage" viewBox="0 0 460 280" role="img" aria-label="Animated back-end line, from finished wafer to finished chip, in six steps: probe, dice, sort, bond, seal and test.">${S1}${S2}${S3}${S4}${S5}${S6}</svg>
        <div class="bk-steps" role="group" aria-label="Back-end steps">${STEPS.map((s, i) => `<button type="button" data-s="${i}" aria-pressed="${i === 0}"><b>${i + 1}</b>${s}</button>`).join("")}<button type="button" class="bk-play" aria-label="Pause the line">❚❚</button></div>
      </div><p class="cap" id="bkCap">Probe. Needles touch every die on the finished wafer, and bad ones are flagged before anyone pays to package them.</p></div>
      <div class="frame f2"><div class="ep">
      <svg viewBox="0 0 460 290" class="ep-svg" aria-label="An AI package exploded into layers: GPU dies and HBM stacks on top, a silicon interposer, and an organic substrate with glass cloth inside.">
        <g class="ep-l l3" data-l="3"><g class="ep-sub"><polygon class="ef" points="45.6,210.0 184.8,290.0 184.8,302.0 45.6,222.0"/><polygon class="er" points="289.2,230.0 184.8,290.0 184.8,302.0 289.2,242.0"/><polygon class="et" points="150.0,150.0 289.2,230.0 184.8,290.0 45.6,210.0"/></g><path d="M150.0,164.0 L271.8,234.0" class="ep-cloth"/></g>
        <g class="ep-l l2" data-l="2"><g class="ep-int"><polygon class="ef" points="56.9,146.5 187.4,221.5 187.4,227.5 56.9,152.5"/><polygon class="er" points="277.9,169.5 187.4,221.5 187.4,227.5 277.9,175.5"/><polygon class="et" points="147.4,94.5 277.9,169.5 187.4,221.5 56.9,146.5"/></g></g>
        <g class="ep-l l1" data-l="1"><g class="ep-gpu"><polygon class="ef" points="122.2,82.0 153.5,100.0 153.5,108.0 122.2,90.0"/><polygon class="er" points="193.5,77.0 153.5,100.0 153.5,108.0 193.5,85.0"/><polygon class="et" points="162.2,59.0 193.5,77.0 153.5,100.0 122.2,82.0"/></g><g class="ep-gpu"><polygon class="ef" points="157.0,102.0 188.3,120.0 188.3,128.0 157.0,110.0"/><polygon class="er" points="228.3,97.0 188.3,120.0 188.3,128.0 228.3,105.0"/><polygon class="et" points="197.0,79.0 228.3,97.0 188.3,120.0 157.0,102.0"/></g><g class="ep-hbm"><polygon class="ef" points="129.1,42.0 141.3,49.0 141.3,61.0 129.1,54.0"/><polygon class="er" points="155.2,41.0 141.3,49.0 141.3,61.0 155.2,53.0"/><polygon class="et" points="143.0,34.0 155.2,41.0 141.3,49.0 129.1,42.0"/></g><g class="ep-hbm"><polygon class="ef" points="231.8,101.0 244.0,108.0 244.0,120.0 231.8,113.0"/><polygon class="er" points="257.9,100.0 244.0,108.0 244.0,120.0 257.9,112.0"/><polygon class="et" points="245.7,93.0 257.9,100.0 244.0,108.0 231.8,101.0"/></g><g class="ep-hbm"><polygon class="ef" points="112.6,51.5 124.8,58.5 124.8,70.5 112.6,63.5"/><polygon class="er" points="138.7,50.5 124.8,58.5 124.8,70.5 138.7,62.5"/><polygon class="et" points="126.5,43.5 138.7,50.5 124.8,58.5 112.6,51.5"/></g><g class="ep-hbm"><polygon class="ef" points="215.3,110.5 227.4,117.5 227.4,129.5 215.3,122.5"/><polygon class="er" points="241.3,109.5 227.4,117.5 227.4,129.5 241.3,121.5"/><polygon class="et" points="229.2,102.5 241.3,109.5 227.4,117.5 215.3,110.5"/></g><g class="ep-hbm"><polygon class="ef" points="96.1,61.0 108.2,68.0 108.2,80.0 96.1,73.0"/><polygon class="er" points="122.2,60.0 108.2,68.0 108.2,80.0 122.2,72.0"/><polygon class="et" points="110.0,53.0 122.2,60.0 108.2,68.0 96.1,61.0"/></g><g class="ep-hbm"><polygon class="ef" points="198.7,120.0 210.9,127.0 210.9,139.0 198.7,132.0"/><polygon class="er" points="224.8,119.0 210.9,127.0 210.9,139.0 224.8,131.0"/><polygon class="et" points="212.6,112.0 224.8,119.0 210.9,127.0 198.7,120.0"/></g><g class="ep-hbm"><polygon class="ef" points="79.5,70.5 91.7,77.5 91.7,89.5 79.5,82.5"/><polygon class="er" points="105.6,69.5 91.7,77.5 91.7,89.5 105.6,81.5"/><polygon class="et" points="93.5,62.5 105.6,69.5 91.7,77.5 79.5,70.5"/></g><g class="ep-hbm"><polygon class="ef" points="182.2,129.5 194.4,136.5 194.4,148.5 182.2,141.5"/><polygon class="er" points="208.3,128.5 194.4,136.5 194.4,148.5 208.3,140.5"/><polygon class="et" points="196.1,121.5 208.3,128.5 194.4,136.5 182.2,129.5"/></g></g>
        <g class="ep-tags">
          <g class="ep-tag" data-l="1"><line x1="300" y1="54" x2="330" y2="54"/><text x="336" y="50" class="t-strong" font-size="13">GPU dies + HBM</text><text x="336" y="66" font-size="11.5">814 → ~1,700 mm² of GPU</text></g>
          <g class="ep-tag" data-l="2"><line x1="300" y1="140" x2="330" y2="140"/><text x="336" y="136" class="t-strong" font-size="13">Interposer: CoWoS</text><text x="336" y="152" font-size="11.5">Nvidia holds over half</text></g>
          <g class="ep-tag" data-l="3"><line x1="300" y1="214" x2="330" y2="214"/><text x="336" y="210" class="t-strong" font-size="13">Substrate</text><text x="336" y="226" font-size="11.5">glass cloth: one supplier</text></g>
        </g>
      </svg>
      <div class="ep-read" id="epRead"></div>
    </div><p class="cap">Simplified Blackwell-style package, not to scale. TrendForce (2026), Tom’s Hardware (Mar 2026).</p></div>
      <div class="frame f3"><svg viewBox="0 0 460 300" class="hg" aria-label="An hourglass. Wafer starts pour into the top and crowd toward a narrow neck, packaging capacity, where only a trickle of AI chips gets through to the bottom. Through 2028, count the neck.">
      <defs><clipPath id="hgClip"><path d="M110 40 H250 C250 100 196 128 188 150 C196 172 250 200 250 260 H110 C110 200 164 172 172 150 C164 128 110 100 110 40 Z"/></clipPath></defs>
      <text x="14" y="22" class="t-strong" font-size="15">Through 2028, count the neck</text>
      <path d="M110 40 H250 C250 100 196 128 188 150 C196 172 250 200 250 260 H110 C110 200 164 172 172 150 C164 128 110 100 110 40 Z" fill="var(--ink-2)"/>
      <g clip-path="url(#hgClip)">
        <path class="hg-fill" d="M110 46 H250 C249 96 202 124 186 144 H174 C158 124 111 96 110 46 Z" fill="var(--beat)" fill-opacity=".1"/>
        <circle class="hg-q" cx="175.5" cy="132" r="5" style="animation-delay:-1.36s"/><circle class="hg-q" cx="184.5" cy="132" r="5" style="animation-delay:-0.93s"/><circle class="hg-q" cx="166.0" cy="122" r="5" style="animation-delay:-0.08s"/><circle class="hg-q" cx="175.3" cy="122" r="5" style="animation-delay:-0.23s"/><circle class="hg-q" cx="184.7" cy="122" r="5" style="animation-delay:-0.89s"/><circle class="hg-q" cx="194.0" cy="122" r="5" style="animation-delay:-0.80s"/><circle class="hg-q" cx="156.8" cy="112" r="5" style="animation-delay:-1.05s"/><circle class="hg-q" cx="166.1" cy="112" r="5" style="animation-delay:-1.30s"/><circle class="hg-q" cx="175.4" cy="112" r="5" style="animation-delay:-0.31s"/><circle class="hg-q" cx="184.6" cy="112" r="5" style="animation-delay:-0.00s"/><circle class="hg-q" cx="193.9" cy="112" r="5" style="animation-delay:-1.29s"/><circle class="hg-q" cx="203.2" cy="112" r="5" style="animation-delay:-0.02s"/><circle class="hg-q" cx="149.5" cy="102" r="5" style="animation-delay:-1.23s"/><circle class="hg-q" cx="159.7" cy="102" r="5" style="animation-delay:-0.16s"/><circle class="hg-q" cx="169.8" cy="102" r="5" style="animation-delay:-1.13s"/><circle class="hg-q" cx="180.0" cy="102" r="5" style="animation-delay:-1.10s"/><circle class="hg-q" cx="190.2" cy="102" r="5" style="animation-delay:-1.23s"/><circle class="hg-q" cx="200.3" cy="102" r="5" style="animation-delay:-0.77s"/><circle class="hg-q" cx="210.5" cy="102" r="5" style="animation-delay:-1.23s"/><circle class="hg-w" cx="135.0" cy="61.4" r="5" style="--dx:44.3px;--dy:84.6px;--sw:-9.3px;animation-duration:4.85s;animation-delay:-2.66s"/><circle class="hg-w" cx="235.0" cy="63.6" r="5" style="--dx:-57.6px;--dy:82.4px;--sw:11.9px;animation-duration:5.21s;animation-delay:-0.55s"/><circle class="hg-w" cx="228.6" cy="60.6" r="5" style="--dx:-46.6px;--dy:85.4px;--sw:19.2px;animation-duration:5.26s;animation-delay:-1.63s"/><circle class="hg-w" cx="203.8" cy="77.1" r="5" style="--dx:-21.7px;--dy:68.9px;--sw:9.2px;animation-duration:6.25s;animation-delay:-4.20s"/><circle class="hg-w" cx="145.6" cy="72.2" r="5" style="--dx:34.2px;--dy:73.8px;--sw:-21.2px;animation-duration:6.76s;animation-delay:-6.37s"/><circle class="hg-w" cx="133.2" cy="85.6" r="5" style="--dx:45.5px;--dy:60.4px;--sw:19.9px;animation-duration:6.02s;animation-delay:-2.49s"/><circle class="hg-w" cx="172.8" cy="76.0" r="5" style="--dx:5.1px;--dy:70.0px;--sw:11.6px;animation-duration:6.71s;animation-delay:-0.54s"/><circle class="hg-w" cx="233.8" cy="70.5" r="5" style="--dx:-53.7px;--dy:75.5px;--sw:17.8px;animation-duration:5.15s;animation-delay:-3.47s"/><circle class="hg-w" cx="227.9" cy="54.7" r="5" style="--dx:-47.1px;--dy:91.3px;--sw:11.9px;animation-duration:5.65s;animation-delay:-4.22s"/><circle class="hg-w" cx="186.5" cy="64.8" r="5" style="--dx:-4.1px;--dy:81.2px;--sw:-19.8px;animation-duration:6.50s;animation-delay:-1.80s"/><circle class="hg-w" cx="217.8" cy="75.3" r="5" style="--dx:-40.1px;--dy:70.7px;--sw:-12.1px;animation-duration:4.86s;animation-delay:-1.74s"/><circle class="hg-w" cx="233.7" cy="55.3" r="5" style="--dx:-54.9px;--dy:90.7px;--sw:8.3px;animation-duration:5.49s;animation-delay:-5.31s"/><circle class="hg-w" cx="171.3" cy="83.0" r="5" style="--dx:11.4px;--dy:63.0px;--sw:-12.1px;animation-duration:5.26s;animation-delay:-2.34s"/><circle class="hg-w" cx="166.4" cy="57.5" r="5" style="--dx:16.4px;--dy:88.5px;--sw:16.0px;animation-duration:5.67s;animation-delay:-2.58s"/><circle class="hg-w" cx="213.6" cy="66.6" r="5" style="--dx:-30.7px;--dy:79.4px;--sw:-14.2px;animation-duration:5.30s;animation-delay:-4.86s"/><circle class="hg-w" cx="129.5" cy="56.5" r="5" style="--dx:51.9px;--dy:89.5px;--sw:-16.5px;animation-duration:6.11s;animation-delay:-3.56s"/><circle class="hg-w" cx="128.3" cy="64.9" r="5" style="--dx:53.7px;--dy:81.1px;--sw:18.8px;animation-duration:5.78s;animation-delay:-5.71s"/><circle class="hg-w" cx="152.2" cy="71.1" r="5" style="--dx:27.3px;--dy:74.9px;--sw:-11.1px;animation-duration:5.86s;animation-delay:-3.80s"/><circle class="hg-w" cx="149.1" cy="69.1" r="5" style="--dx:29.0px;--dy:76.9px;--sw:-11.6px;animation-duration:5.38s;animation-delay:-1.12s"/><circle class="hg-w" cx="221.9" cy="61.3" r="5" style="--dx:-44.0px;--dy:84.7px;--sw:-20.5px;animation-duration:5.55s;animation-delay:-0.65s"/><circle class="hg-w" cx="228.6" cy="74.8" r="5" style="--dx:-47.7px;--dy:71.2px;--sw:-14.9px;animation-duration:5.02s;animation-delay:-1.06s"/><circle class="hg-w" cx="217.4" cy="87.0" r="5" style="--dx:-34.8px;--dy:59.0px;--sw:12.1px;animation-duration:5.93s;animation-delay:-5.34s"/><circle class="hg-w" cx="171.1" cy="64.6" r="5" style="--dx:7.2px;--dy:81.4px;--sw:12.7px;animation-duration:5.74s;animation-delay:-2.85s"/><circle class="hg-w" cx="159.3" cy="86.3" r="5" style="--dx:21.5px;--dy:59.7px;--sw:-8.6px;animation-duration:6.96s;animation-delay:-0.89s"/>
        <rect class="hg-g" x="176" y="146" width="8" height="8" rx="1" fill="var(--amber)" style="animation-delay:0.00s"/><rect class="hg-g" x="176" y="146" width="8" height="8" rx="1" fill="var(--amber)" style="animation-delay:0.95s"/><rect class="hg-g" x="176" y="146" width="8" height="8" rx="1" fill="var(--amber)" style="animation-delay:1.90s"/>
        <path class="hg-pile" d="M112 262 Q180 206 248 262 Z" fill="var(--amber)" fill-opacity=".28" stroke="var(--amber)"/>
        <rect class="hg-chip" x="168" y="246" width="7" height="7" rx="1" fill="var(--amber)" style="animation-delay:0s"/><rect class="hg-chip" x="178" y="240" width="7" height="7" rx="1" fill="var(--amber)" style="animation-delay:0.7s"/><rect class="hg-chip" x="188" y="246" width="7" height="7" rx="1" fill="var(--amber)" style="animation-delay:1.4s"/><rect class="hg-chip" x="158" y="252" width="7" height="7" rx="1" fill="var(--amber)" style="animation-delay:2.1s"/><rect class="hg-chip" x="198" y="252" width="7" height="7" rx="1" fill="var(--amber)" style="animation-delay:2.8s"/>
      </g>
      <circle class="hg-neck" cx="180" cy="150" r="9" fill="var(--coral)"/>
      <path d="M110 40 H250 C250 100 196 128 188 150 C196 172 250 200 250 260 H110 C110 200 164 172 172 150 C164 128 110 100 110 40 Z" fill="none" stroke="var(--violet)" stroke-width="2"/>
      <path class="hg-glint" d="M124 50 C124 86 150 112 168 132" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none" stroke-linecap="round"/>
      <rect x="100" y="34" width="160" height="7" rx="3" fill="var(--rule)"/><rect x="100" y="259" width="160" height="7" rx="3" fill="var(--rule)"/>
      <line x1="236" y1="70" x2="262" y2="70" stroke="var(--beat)" stroke-width="1.5"/><text x="268" y="66" class="t-strong" font-size="13">Wafer starts</text><text x="268" y="82" font-size="11.5" style="fill:var(--beat)">plenty</text>
      <text x="180" y="282" text-anchor="middle" font-size="12" style="fill:var(--amber)">AI chips shipped: a trickle</text>
      <line x1="196" y1="150" x2="262" y2="150" stroke="var(--coral)" stroke-width="1.5"/><text x="268" y="146" class="t-strong" font-size="13">Packaging capacity</text><text x="268" y="162" font-size="11.5" style="fill:var(--coral)" class="hg-lab">the neck</text>
      <text x="300" y="196" font-size="12" style="fill:var(--amber)" font-weight="700">BACK THE BACK END</text>
      <g class="hg-b" style="animation-delay:0.4s"><rect x="300" y="206" width="8" height="8" fill="var(--amber)"/><text x="314" y="214" font-size="12.5" style="fill:var(--paper)">Packaging and test houses</text></g><g class="hg-b" style="animation-delay:0.7s"><rect x="300" y="230" width="8" height="8" fill="var(--amber)"/><text x="314" y="238" font-size="12.5" style="fill:var(--paper)">Substrate materials</text></g><g class="hg-b" style="animation-delay:1.0s"><rect x="300" y="254" width="8" height="8" fill="var(--amber)"/><text x="314" y="262" font-size="12.5" style="fill:var(--paper)">Bonding and inspection tools</text></g>
    </svg><p class="cap">The bet: AI chip supply is set by packaging capacity, not wafer starts, through 2028.</p></div>
    </div>`;
  },
  bloom() {
    const box = (x, y, w, t1, t2, c, conv) => `<rect x="${x}" y="${y}" width="${w}" height="48" rx="5" fill="var(--ink-2)" stroke="${c}" stroke-width="1.4"/><text x="${x + w / 2}" y="${y + 21}" text-anchor="middle" font-size="12" class="t-strong">${t1}</text><text x="${x + w / 2}" y="${y + 37}" text-anchor="middle" font-size="11">${t2}</text>${conv ? `<circle cx="${x + w - 2}" cy="${y + 2}" r="8" fill="var(--coral)"/><text x="${x + w - 2}" y="${y + 6}" text-anchor="middle" font-size="10" style="fill:var(--ink)" font-weight="800">⟳</text>` : ""}`;
    const AC = [["Grid", "AC", 0], ["Substation", "step down", 1], ["Switchgear", "AC", 0], ["UPS", "AC→DC→AC", 1], ["Rack PSU", "AC→DC", 1]];
    const top = AC.map(([a, b, c], i) => box(14 + i * 74, 52, 64, a, b, "var(--rule)", c)).join("") + box(388, 52, 60, "GPU", "DC", "var(--beat)", 0);
    const bot = box(14, 180, 120, "Fuel cell", "makes DC", "var(--beat)", 0) + box(168, 180, 120, "800 V DC bus", "Kyber, 2027", "var(--beat)", 0) + box(322, 180, 126, "Rack → GPU", "DC", "var(--beat)", 0);
    const flowTop = `<path id="blTop" d="M22 76 H440" fill="none"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle class="bl-dot fade" r="3.4" style="animation-delay:-${(i * .5).toFixed(1)}s"><animateMotion dur="3s" repeatCount="indefinite" begin="-${(i * .5).toFixed(1)}s"><mpath href="#blTop"/></animateMotion></circle>`).join("")}`;
    const flowBot = `<path id="blBot" d="M22 204 H440" fill="none"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle class="bl-dot" r="3.4"><animateMotion dur="2.2s" repeatCount="indefinite" begin="-${(i * .37).toFixed(2)}s"><mpath href="#blBot"/></animateMotion></circle>`).join("")}`;
    const F1 = `<svg viewBox="0 0 460 280" role="img" aria-label="Today, grid power passes a substation, switchgear, a UPS and a rack power supply, converting between AC and DC several times before reaching the GPU as DC. A fuel cell makes DC and can feed an 800-volt DC bus straight to the rack.">
        <text x="14" y="30" class="t-strong" font-size="15">Grid power today</text>
        <text x="446" y="30" text-anchor="end" font-size="12" style="fill:var(--coral)">⟳ = a conversion</text>
        ${flowTop}${top}
        <text x="14" y="158" class="t-strong" font-size="15">Fuel cell, 800 V DC</text>
        ${flowBot}${bot}
        <text x="230" y="266" text-anchor="middle" font-size="13">Fewer boxes, fewer losses, less backlogged gear.</text>
      </svg>`;
    const yrX = y => 120 + (y - 2026) * 62;
    const ions = Array.from({ length: 7 }, (_, i) => `<circle class="bl-ion" cx="${150 + i * 30}" cy="232" r="3.6" style="animation-delay:${(i * .28).toFixed(2)}s"/>`).join("");
    const F2 = `<svg viewBox="0 0 460 320" role="img" aria-label="Time to power: Bloom delivered to Oracle in 55 days, while a gas turbine ordered in 2026 arrives around 2031. Below, a solid oxide cell: oxygen ions cross a ceramic electrolyte and react with fuel without combustion, releasing electrons as DC.">
        <text x="14" y="24" class="t-strong" font-size="15">Time to power</text>
        ${[2026, 2027, 2028, 2029, 2030, 2031].map(y => `<line class="gridl" x1="${yrX(y)}" y1="36" x2="${yrX(y)}" y2="112"/><text x="${yrX(y)}" y="128" text-anchor="middle" font-size="12">${y}</text>`).join("")}
        <text x="110" y="58" text-anchor="end" font-size="12" class="t-strong">Fuel cells</text>
        <rect class="g-bar grow" x="120" y="46" width="${(55 / 365 * 62).toFixed(1)}" height="16" fill="var(--beat)"/>
        <text x="${(132 + 55 / 365 * 62).toFixed(0)}" y="59" font-size="12" style="fill:var(--beat)" font-weight="700">55 days (Oracle)</text>
        <text x="110" y="94" text-anchor="end" font-size="12" class="t-strong">Gas turbine</text>
        <rect class="g-bar grow" x="120" y="82" width="${5 * 62}" height="16" fill="var(--coral)" opacity=".8"/>
        <text x="${120 + 5 * 62 - 6}" y="95" text-anchor="end" font-size="12" style="fill:var(--ink)" font-weight="700">ordered now, ships ~2031</text>
        <text x="14" y="166" class="t-strong" font-size="15">Inside a solid oxide cell</text>
        <rect x="120" y="178" width="240" height="30" rx="3" fill="#2a4a6a" stroke="#6aa8ff" stroke-opacity=".5"/><text x="240" y="198" text-anchor="middle" font-size="12" class="t-strong">Air side: oxygen in</text>
        <rect x="120" y="212" width="240" height="40" fill="#5a4a2a" fill-opacity=".55" stroke="var(--amber)" stroke-opacity=".6"/><text x="372" y="236" font-size="12">ceramic</text>
        <rect x="120" y="256" width="240" height="30" rx="3" fill="#15304a" stroke="var(--violet)" stroke-opacity=".6"/><text x="240" y="276" text-anchor="middle" font-size="12" class="t-strong">Fuel side: gas in, no flame</text>
        ${ions}
        <text x="110" y="236" text-anchor="end" font-size="12" style="fill:var(--beat)">O²⁻ ions</text>
        <path class="bl-wire" d="M360 272 H420 V192 H360" fill="none" stroke="var(--amber)" stroke-width="2" stroke-dasharray="6 5"/>
        <text x="424" y="236" font-size="12" style="fill:var(--amber)" font-weight="700">DC</text>
        <text x="240" y="310" text-anchor="middle" font-size="12">Electrons take the outside path: that’s the power.</text>
      </svg>`;
    const cells = Array.from({ length: 100 }, (_, i) => `<i style="--i:${i}"></i>`).join("");
    const F3 = `<div class="blcalc">
        <label class="oc-l" for="blRange">Power a campus of</label>
        <output class="oc-x" id="blMW" for="blRange">300 MW</output>
        <input class="oc-range" type="range" id="blRange" min="10" max="1000" step="10" value="300" aria-describedby="blRead">
        <div class="bl-grid" id="blGrid" aria-hidden="true">${cells}</div>
        <p class="oc-o" id="blRead"></p>
      </div>`;
    return `<div class="viz bl" data-step="1">
      <div class="frame f1">${F1}<p class="cap">Simplified. Nvidia moves its racks to 800 V DC with Kyber in 2027; today’s chain converts AC and DC several times.</p></div>
      <div class="frame f2">${F2}<p class="cap">Oracle delivery per Bloom (Apr 2026). Turbine timing per GE Vernova’s reservations, Utility Dive (July 2026).</p></div>
      <div class="frame f3">${F3}<p class="cap">Each square is 10 MW. 325 kW per Energy Server; output at Bloom’s planned 2 GW a year.</p></div>
    </div>`;
  },
  screen() {
    const cx = 136, cy = 166, C = 2 * Math.PI * 46;
    const pt = (m, r) => { const a = (m / 60 * 360 - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    const ticks = Array.from({ length: 60 }, (_, m) => { const [x1, y1] = pt(m, m % 5 ? 95 : 89), [x2, y2] = pt(m, 100); return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="${m % 5 ? "st-tk" : "st-tk5"}"/>`; }).join("");
    const nums = [[0, "0"], [15, "15"], [30, "30"], [45, "45"]].map(([m, l]) => { const [x, y] = pt(m, 124); return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle" font-size="12">${l}</text>`; }).join("");
    const [lx, ly] = pt(40, 60), [wx, wy] = pt(10, 58);
    const top = "M84 160 C150 160 150 92 226 92", bot = "M84 160 C150 160 150 228 226 228";
    const dots = (d, cls) => [0, -.7, -1.4, -2.1].map(b => `<circle r="3.2" class="${cls}"><animateMotion dur="2.8s" begin="${b}s" repeatCount="indefinite" path="${d}"/></circle>`).join("");
    const av = [[232, 219, "#8fb7e6", "MC"], [254, 209, "#f4977a", "RP"], [276, 219, "#ffd98a", "AN"]];
    const confetti = [[214, 70, "var(--amber)", 0], [244, 18, "var(--beat)", .4], [300, 8, "#ffd98a", .9], [356, 14, "var(--coral)", .2], [420, 24, "var(--amber)", 1.2], [446, 70, "var(--violet)", .6], [204, 120, "#ffd98a", 1.5], [440, 130, "var(--beat)", 1], [190, 250, "var(--coral)", .3], [300, 224, "var(--amber)", 1.7], [176, 198, "var(--violet)", .8], [452, 196, "#ffd98a", 1.9]];
    const nest = (svg, x, y, w, h) => svg.replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${h}" style="width:${w}px;height:${h}px" `);
    return `<div class="viz" data-step="1">
      <div class="frame f1"><svg viewBox="0 0 440 320" role="img" aria-label="A clock of daily in-person time with friends: a full 60 minutes in 2003, wound back to 20 minutes in 2020. Ages 15 to 24 are down about 70 percent.">
        <defs><pattern id="stHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="var(--ink-2)"/><line x1="0" y1="0" x2="0" y2="6" stroke="var(--coral)" stroke-opacity=".45" stroke-width="2"/></pattern></defs>
        <circle cx="${cx}" cy="${cy}" r="110" class="st-ring"/>
        <circle cx="${cx}" cy="${cy}" r="100" class="st-face"/>
        <circle cx="${cx}" cy="${cy}" r="46" class="st-lost" stroke="url(#stHatch)" stroke-dasharray="${(C * 2 / 3).toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-C / 3).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"/>
        <circle cx="${cx}" cy="${cy}" r="46" class="st-wedge" style="--c:${C.toFixed(2)}" stroke-dasharray="${(C / 3).toFixed(2)} ${C.toFixed(2)}" transform="rotate(-90 ${cx} ${cy})"/>
        ${ticks}${nums}
        <g class="st-hand" style="transform-origin:${cx}px ${cy}px"><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 86}"/></g>
        <circle cx="${cx}" cy="${cy}" r="6" fill="var(--paper)"/>
        <g class="st-after"><text x="${wx.toFixed(1)}" y="${(wy + 5).toFixed(1)}" text-anchor="middle" font-size="15" class="st-in">20 min</text><text x="${lx.toFixed(1)}" y="${(ly + 5).toFixed(1)}" text-anchor="middle" font-size="15" class="t-strong st-out">−40 min</text></g>
        <text x="276" y="80" class="st-big"><tspan class="a">60</tspan><tspan class="ar"> → </tspan><tspan class="b">20</tspan></text>
        <text x="276" y="104" font-size="14">minutes a day with friends,</text>
        <text x="276" y="121" font-size="14">in person, 2003 → 2020</text>
        <g transform="translate(276 150)" font-size="13"><rect y="-8" width="16" height="6" rx="3" fill="var(--violet)" opacity=".5"/><text x="24" y="-1">2003: a full hour</text><rect y="12" width="16" height="10" rx="2" fill="var(--coral)"/><text x="24" y="21">2020: 20 minutes</text><rect y="34" width="16" height="10" rx="2" fill="url(#stHatch)" stroke="var(--coral)" stroke-opacity=".5"/><text x="24" y="43">the 40 minutes that went</text></g>
        <text x="276" y="240" class="t-strong" font-size="15" style="fill:var(--coral)">Ages 15 to 24:</text><text x="276" y="258" font-size="15" style="fill:var(--coral)">down about 70%</text>
      </svg><p class="cap">Average daily time with friends in person, U.S. (Surgeon General’s advisory, 2023).</p></div>
      <div class="frame f2"><svg viewBox="0 0 460 320" role="img" aria-label="Illustration: hours that AI hands back can flow to a feed, which counts minutes on screen, or to your people, which counts hours spent together.">
        <text x="16" y="24" class="t-strong" font-size="17">Where do the hours go?</text>
        ${[0, 1, 2].map(i => `<g transform="translate(30 ${120 + i * 28})"><g class="st-tok" style="--d:${(i * .25).toFixed(2)}s"><rect width="46" height="24" rx="6"/><text x="23" y="16.5" text-anchor="middle" font-size="13" class="t-strong">1h</text></g></g>`).join("")}
        <text x="53" y="222" text-anchor="middle" font-size="13">Hours AI</text><text x="53" y="238" text-anchor="middle" font-size="13">hands back</text>
        <path d="${top}" class="st-ch feed"/><path d="${bot}" class="st-ch ppl"/>
        <path d="${top}" class="st-core feed"/><path d="${bot}" class="st-core ppl"/>
        ${dots(top, "st-dot feed")}${dots(bot, "st-dot ppl")}
        <g transform="translate(232 56)"><rect width="44" height="74" rx="9" class="st-phone"/><clipPath id="stFeedClip"><rect x="4" y="9" width="36" height="56" rx="3"/></clipPath><g clip-path="url(#stFeedClip)"><g class="st-scroll">${[0, 1, 2, 3, 4, 5].map(i => `<rect x="7" y="${11 + i * 19}" width="30" height="15" rx="2" class="st-post"/>`).join("")}</g></g><rect x="16" y="4" width="12" height="2.4" rx="1.2" fill="var(--rule)"/></g>
        <text x="290" y="82" class="t-strong" font-size="17">The feed</text>
        <text x="290" y="101" font-size="13.5">counts minutes</text><text x="290" y="117" font-size="13.5">on screen <tspan class="st-up feed">▲</tspan></text>
        <ellipse cx="254" cy="238" rx="27" ry="9" class="st-table"/>
        ${av.map(([x, y, c, t]) => `<g class="st-av"><circle cx="${x}" cy="${y}" r="10" fill="${c}"/><text x="${x}" y="${y + 3.2}" text-anchor="middle" font-size="8.5" style="fill:#0c1a2b;font-weight:800;font-family:var(--sans)">${t}</text></g>`).join("")}
        <text x="292" y="220" class="t-strong st-ppl-t" font-size="17">Your people</text>
        <text x="292" y="239" font-size="13.5">counts hours spent</text><text x="292" y="255" font-size="13.5">together <tspan class="st-up ppl">▲</tspan></text>
        <text x="16" y="302" font-size="14" class="t-strong">Same hour, two scoreboards. <tspan style="fill:var(--amber)">EchoTempo keeps the second.</tspan></text>
      </svg><p class="cap">Illustration, not data. A feed counts minutes on screen; EchoTempo counts hours friends spend together.</p></div>
      <div class="frame f3"><svg viewBox="0 0 460 356" role="img" aria-label="A group chat fades out: we should hang this week, when, idk lmk. Its line goes flat while Echo dozes on it, then spikes into a heartbeat that runs into EchoTempo’s It’s a tempo screen, with Echo cheering and confetti.">
        <defs><clipPath id="stScr"><rect x="283" y="31" width="142" height="310" rx="21"/></clipPath><linearGradient id="stPill" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3fd6c8"/><stop offset="1" stop-color="#6aa8ff"/></linearGradient></defs>
        <text x="16" y="26" class="t-strong" font-size="17">Most plans die in the group chat.</text>
        <text x="16" y="47" class="t-strong" font-size="17" style="fill:var(--amber)">EchoTempo brings them back.</text>
        <g class="st-chat">
          <g class="st-b me"><rect x="44" y="74" width="170" height="26" rx="13"/><text x="129" y="91.5" text-anchor="middle">we should hang this week!!</text></g>
          <g class="st-b them" style="--o:.78"><rect x="16" y="108" width="58" height="26" rx="13"/><text x="45" y="125.5" text-anchor="middle">when?</text></g>
          <g class="st-b them" style="--o:.56"><rect x="16" y="142" width="66" height="26" rx="13"/><text x="49" y="159.5" text-anchor="middle">idk lmk</text></g>
          <text x="214" y="114" text-anchor="end" font-size="10.5" class="st-seen">Seen Tue</text>
        </g>
        ${nest(echo({ pose: "doze" }), 56, 158, 50, 52)}
        <path class="st-flat" d="M16 206 H170"/>
        <text x="16" y="226" font-size="12" class="st-fl-l">flatline</text>
        <path class="st-beat-glow" d="M170 206 H180 L190 178 L202 236 L214 156 L226 224 L236 206 H284"/>
        <path class="st-beat" pathLength="1" d="M170 206 H180 L190 178 L202 236 L214 156 L226 224 L236 206 H284"/>
        <rect x="276" y="24" width="156" height="324" rx="27" class="st-bezel"/>
        <image href="img/echotempo-tempo.webp" x="283" y="31" width="142" height="310" preserveAspectRatio="xMidYMid slice" clip-path="url(#stScr)"/>
        <rect x="333" y="37" width="42" height="11" rx="5.5" fill="#05080f"/>
        <g class="st-pill"><rect x="240" y="116" width="122" height="30" rx="15" fill="url(#stPill)"/><text x="301" y="136.5" text-anchor="middle" class="st-pill-t">It’s a tempo!</text></g>
        ${confetti.map(([x, y, c, d], i) => `<rect class="st-conf" x="${x}" y="${y}" width="${i % 3 ? 5 : 7}" height="${i % 3 ? 9 : 4}" rx="1" fill="${c}" style="animation-delay:${d}s"/>`).join("")}
        ${nest(echo({ pose: "cheer" }), 200, 236, 104, 109)}
        <g transform="translate(16 296)" class="st-north hug" data-max="196"><rect width="196" height="30" rx="15"/><path d="M15 15 l4 4 l8 -9" fill="none" stroke="var(--amber)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><text x="35" y="19.5" font-size="12" class="t-strong">North star: plans that happened</text></g>
      </svg><p class="cap">EchoTempo’s “It’s a tempo!” screen, when friends’ echoes line up. Echo appears courtesy of EchoTempo.</p></div>
    </div>`;
  },
  quantum() {
    const X = n => 60 + Math.log10(n) * 55;
    const ticks = [1, 10, 100, 1e3, 1e4, 1e5, 1e6, 1e7].map((n, i) => `<line class="ax" x1="${X(n).toFixed(1)}" y1="262" x2="${X(n).toFixed(1)}" y2="268"/><text x="${X(n).toFixed(1)}" y="284" text-anchor="middle" font-size="12">${["1", "10", "100", "1K", "10K", "100K", "1M", "10M"][i]}</text>`).join("");
    const dots = Array.from({ length: 14 }, (_, i) => { const a = i * 2.4, r = 5 + (i % 4) * 3.2; return `<circle class="qu-q" style="animation-delay:${(i * .17).toFixed(2)}s" cx="${(X(105) + Math.cos(a) * r).toFixed(1)}" cy="${(96 + Math.sin(a) * r * .7).toFixed(1)}" r="1.7"/>`; }).join("");
    const gap = (x0, x1, y, lab) => `<rect class="qu-gap" x="${x0.toFixed(1)}" y="${y - 6}" width="${(x1 - x0).toFixed(1)}" height="12" rx="3"/><text x="${((x0 + x1) / 2).toFixed(1)}" y="${y - 12}" text-anchor="middle" font-size="13" font-weight="800" class="qu-gapt">${lab}</text>`;
    const F1 = `<svg viewBox="0 0 460 300" role="img" aria-label="Qubits on a log scale. Physical qubits: Google's Willow chip has 105 and runs error-corrected calculations; Caltech held a record 6,100 atom qubits in 2025 but has not yet made them compute together. Google's 2026 estimate to break a 256-bit elliptic-curve key is under 500,000, down from millions in earlier estimates: about 5,000 times Willow and 80 times Caltech's array. Logical qubits: Quantinuum's Helios ran 48 and QuEra 96, IBM targets 200 by 2029, and the attack needs about 1,200, about 12 times the record.">
        <text x="20" y="26" class="t-strong" font-size="16">Qubits needed to break a Bitcoin key</text>
        <text x="20" y="44" font-size="12">Log scale: each step is 10×</text>
        <text x="20" y="74" font-size="13" class="t-strong qu-row">Physical qubits</text>
        <line class="ax" x1="${X(1)}" y1="96" x2="${X(1e7)}" y2="96" stroke-dasharray="2 4"/>
        <rect class="qu-gap" x="${(X(105) + 10).toFixed(1)}" y="90" width="${(X(5e5) - X(105) - 20).toFixed(1)}" height="12" rx="3"/>
        <text x="${((X(105) + X(6100)) / 2).toFixed(1)}" y="84" text-anchor="middle" font-size="11" font-weight="800" class="qu-gapt">5,000× from 105</text>
        <text x="${((X(6100) + X(5e5)) / 2).toFixed(1)}" y="84" text-anchor="middle" font-size="11" font-weight="800" class="qu-gapt">80× from 6,100</text>
        ${dots}<circle cx="${X(105).toFixed(1)}" cy="96" r="7" class="qu-now"/>
        <text x="${X(105).toFixed(1)}" y="126" text-anchor="middle" font-size="12" class="t-strong">Google Willow: 105</text><text x="${X(105).toFixed(1)}" y="141" text-anchor="middle" font-size="11">computes, error-corrected</text>
        <circle cx="${X(6100).toFixed(1)}" cy="96" r="7" fill="var(--ink)" stroke="var(--violet)" stroke-width="2" stroke-dasharray="3 2"/>
        <path d="M${X(6100).toFixed(1)} 105 V150" stroke="var(--violet)" stroke-opacity=".6" stroke-dasharray="2 3"/>
        <text x="${X(6100).toFixed(1)}" y="163" text-anchor="middle" font-size="12" class="t-strong" style="fill:var(--violet)">Caltech: 6,100</text><text x="${X(6100).toFixed(1)}" y="177" text-anchor="middle" font-size="11">held, not yet computing</text>
        <g class="qu-old"><circle cx="${X(1e7).toFixed(1)}" cy="96" r="6" fill="none" stroke="var(--faint)" stroke-dasharray="2 2"/><text x="${X(1e7).toFixed(1)}" y="62" text-anchor="end" font-size="11">earlier estimates: millions</text></g>
        <g class="qu-need"><circle cx="${X(5e5).toFixed(1)}" cy="96" r="8" class="qu-tgt"/><path d="M${X(5e5).toFixed(1)} 104 V114" stroke="var(--coral)"/><text x="${X(5e5).toFixed(1)}" y="128" text-anchor="middle" font-size="12" class="t-strong" style="fill:var(--coral)">Needed: &lt;500K</text><text x="${X(5e5).toFixed(1)}" y="143" text-anchor="middle" font-size="11">Google, Mar 2026</text></g>
        <text x="20" y="196" font-size="13" class="t-strong qu-row">Error-corrected (logical) qubits</text>
        <line class="ax" x1="${X(1)}" y1="216" x2="${X(1e7)}" y2="216" stroke-dasharray="2 4"/>
        <rect class="qu-gap" x="${(X(96) + 8).toFixed(1)}" y="210" width="${(X(1200) - X(96) - 16).toFixed(1)}" height="12" rx="3"/><text x="${((X(96) + X(1200)) / 2).toFixed(1)}" y="${216 + 20}" text-anchor="middle" font-size="11" font-weight="800" class="qu-gapt">~12×</text>
        <circle cx="${X(48).toFixed(1)}" cy="216" r="5" class="qu-now" opacity=".6"/><circle cx="${X(96).toFixed(1)}" cy="216" r="6" class="qu-now"/><text x="${X(72).toFixed(1)}" y="240" text-anchor="end" font-size="11"><tspan class="t-strong">48</tspan> Helios · <tspan class="t-strong">96</tspan> QuEra</text>
        <circle cx="${X(200).toFixed(1)}" cy="216" r="5" fill="none" stroke="var(--beat)" stroke-width="1.6" stroke-dasharray="3 2"/><text x="${X(72).toFixed(1)}" y="254" text-anchor="end" font-size="11"><tspan class="t-strong">200</tspan> IBM, 2029 goal</text>
        <circle cx="${X(1200).toFixed(1)}" cy="216" r="7" class="qu-tgt"/><text x="${(X(1200) + 12).toFixed(1)}" y="240" font-size="11" style="fill:var(--coral)"><tspan font-weight="800">~1,200</tspan> to break a key</text>
        <line class="ax" x1="${X(1)}" y1="262" x2="${X(1e7)}" y2="262"/>${ticks}
      </svg>`;
    const tiers = [[70, 92], [104, 74], [138, 56], [172, 40]].map(([y, w], i) => `<rect x="${100 - w / 2}" y="${y}" width="${w}" height="9" rx="2" class="qu-tier"/>${i < 3 ? [-1, 1].map(s => `<line x1="${100 + s * (w / 2 - 10)}" y1="${y + 9}" x2="${100 + s * (w / 2 - 14)}" y2="${y + 34}" class="qu-rod"/>`).join("") : ""}`).join("");
    const grid = Array.from({ length: 9 }, (_, i) => `<circle class="qu-q" style="animation-delay:${(i * .2).toFixed(1)}s" cx="${88 + (i % 3) * 12}" cy="${206 + Math.floor(i / 3) * 10}" r="2.2"/>`).join("");
    const mv = (id, n, dur, cls) => Array.from({ length: n }, (_, i) => `<circle r="4" class="${cls}"><animateMotion dur="${dur}s" begin="-${(i * dur / n).toFixed(2)}s" repeatCount="indefinite"><mpath href="#${id}"/></animateMotion></circle>`).join("");
    const F2 = `<svg viewBox="0 0 460 300" role="img" aria-label="A quantum processor in its refrigerator sends qubit readouts to a GPU, which decodes errors and sends corrections back, over Nvidia's NVQLink in under four microseconds round trip. Seventeen quantum builders support it. Later, quantum computers may send AI something back: simulations of molecules and materials.">
        <text x="20" y="26" class="t-strong" font-size="16">Who needs whom, today</text>
        <line x1="100" y1="44" x2="100" y2="70" class="qu-rod"/>${tiers}
        <rect x="76" y="196" width="48" height="34" rx="3" fill="var(--ink-2)" stroke="var(--beat)"/>${grid}
        <text x="100" y="252" text-anchor="middle" font-size="13" class="t-strong">Quantum chip</text><text x="100" y="267" text-anchor="middle" font-size="11">at ~0.01 K, in its fridge</text>
        <g transform="translate(320 112)"><rect width="110" height="70" rx="5" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.5"/>${[0, 1, 2, 3, 4, 5, 6].map(k => `<line x1="${14 + k * 14}" y1="10" x2="${14 + k * 14}" y2="60" stroke="var(--amber)" stroke-opacity=".35"/>`).join("")}<rect x="34" y="20" width="42" height="30" rx="3" fill="var(--ink-3)" stroke="var(--amber)"/><text x="55" y="40" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--amber)">GPU</text></g>
        <text x="375" y="202" text-anchor="middle" font-size="13" class="t-strong">GPU decoder</text><text x="375" y="217" text-anchor="middle" font-size="11">reads errors, sends fixes</text>
        <path id="quUp" d="M128 120 C200 74 260 74 318 128" fill="none" stroke="var(--beat)" stroke-opacity=".35" stroke-dasharray="4 4"/>
        <path id="quDn" d="M318 168 C260 214 200 214 128 196" fill="none" stroke="var(--amber)" stroke-opacity=".35" stroke-dasharray="4 4"/>
        ${mv("quUp", 4, 1.6, "qu-pk")}${mv("quDn", 4, 1.6, "qu-pk2")}
        <text x="222" y="82" text-anchor="middle" font-size="12" style="fill:var(--beat)" font-weight="700">qubit readouts</text>
        <text x="222" y="222" text-anchor="middle" font-size="12" style="fill:var(--amber)" font-weight="700">corrections</text>
        <g transform="translate(222 150)"><rect x="-78" y="-21" width="156" height="42" rx="21" fill="var(--ink)" stroke="var(--rule)"/><text y="-3" text-anchor="middle" font-size="13" class="t-strong">NVQLink: &lt; 4 µs</text><text y="13" text-anchor="middle" font-size="11">17 quantum builders</text></g>
        <path d="M164 262 C200 270 230 270 262 270 C330 270 372 258 375 228" fill="none" stroke="var(--violet)" stroke-dasharray="2 5" stroke-opacity=".7"/>
        <text x="262" y="294" text-anchor="middle" font-size="11" style="fill:var(--violet)">later: molecule and material simulations, as data for AI</text>
      </svg>`;
    const F3 = `<div class="qucalc">
        <p class="nc-k qu-k">Can a quantum thief beat your transaction?</p>
        <label class="oc-l" for="quRange">Breaking one exposed key takes <b id="quT">9 minutes</b></label>
        <input class="oc-range qu-range" type="range" id="quRange" min="1" max="30" step="1" value="9">
        <svg class="qu-chart" id="quChart" viewBox="0 0 460 140" role="img" aria-label="Chance the attacker breaks the key before the transaction's first confirmation, by minutes needed per key."></svg>
        <p class="sx-out qu-out" id="quOut"></p>
        <div class="qu-rest"><span class="qu-bar" aria-hidden="true"><i></i></span><span><b>6.26M BTC</b> (31%) need no race at all: their public keys are already on-chain.</span></div>
      </div>`;
    return `<div class="viz" data-step="1">
      <div class="frame f1">${F1}<p class="cap">Physical qubits are the hardware; logical qubits are error-corrected ones built from many physical qubits. Google (Mar 2026), Caltech (Sept 2025), Quantinuum and QuEra, IBM roadmap.</p></div>
      <div class="frame f2">${F2}<p class="cap">Error correction needs fast classical decoding, so the GPU sits in the loop. Quantum Computing Report on NVQLink (Oct 2025).</p></div>
      <div class="frame f3">${F3}<p class="cap"><span class="cap-l">Spending bitcoin reveals your public key. Blocks arrive at random, about every 10 minutes, so the thief wins if the key breaks before the first confirmation. Google says “a few minutes” per key; Forbes reports about 9, with the same ~41% odds. Exposed coins: Glassnode (Oct 2026).</span><span class="cap-s">Blocks arrive about every 10 minutes at random. Google: “a few minutes” per key.</span></p></div>
    </div>`;
  },
  tokens() {
    return `<div class="viz" data-step="1">
      <div class="frame f1"><svg viewBox="0 0 460 300" class="tw" aria-label="Left: a tap labeled GPU-hour, metered, 20 to 30 percent margin. Right: bottles labeled Token Factory, 10 to 30 cents of water inside, 5 to 15 dollars on the shelf.">
      <text x="14" y="22" class="t-strong" font-size="15">Sell the tap, or bottle it</text>
      <path d="M40 70 h80 q14 0 14 14 v22 h-18 v-14 h-76z" fill="var(--ink-3)" stroke="var(--faint)" stroke-width="1.6"/><rect x="62" y="56" width="14" height="16" rx="2" fill="var(--faint)"/><rect x="52" y="50" width="34" height="8" rx="3" fill="var(--faint)"/>
      <rect x="116" y="104" width="18" height="6" fill="var(--faint)"/>
      <path class="tw-pour" d="M125 112 V214" stroke="#4fd2ff" stroke-width="5" stroke-linecap="round" stroke-dasharray="6 6"/>
      <path d="M100 214 h50 l-6 36 h-38z" fill="#4fd2ff" fill-opacity=".15" stroke="#a6e9ff" stroke-width="1.6"/><path d="M104 232 h42 l-3 18 h-36z" fill="#4fd2ff" fill-opacity=".35"/>
      <g transform="translate(30 130)"><rect width="66" height="44" rx="4" fill="#04080f" stroke="var(--rule)"/><text x="33" y="16" text-anchor="middle" font-size="9" style="fill:var(--faint);letter-spacing:.1em" font-weight="700">METER</text><text x="33" y="35" text-anchor="middle" font-size="15" font-weight="800" class="tw-m" style="fill:var(--paper)">$/hr</text></g>
      <text x="90" y="44" text-anchor="middle" font-size="12.5" font-weight="800" style="fill:var(--dim);letter-spacing:.12em">GPU-HOURS: THE TAP</text>
      <text x="350" y="44" text-anchor="middle" font-size="12.5" font-weight="800" style="fill:var(--amber);letter-spacing:.12em">TOKENS: THE BOTTLE</text>
      <line x1="236" y1="40" x2="236" y2="262" stroke="var(--rule)" stroke-dasharray="3 5"/>
      <g class="tw-b" style="animation-delay:0s"><path d="M272 120 h16 v14 q14 8 14 26 v76 q0 8 -8 8 h-28 q-8 0 -8 -8 v-76 q0 -18 14 -26z" fill="#4fd2ff" fill-opacity=".12" stroke="#a6e9ff" stroke-width="1.6"/><rect x="271" y="114" width="18" height="8" rx="2" fill="var(--amber)"/><rect x="260" y="178" width="40" height="34" rx="2" fill="var(--amber)"/><text x="280" y="192" text-anchor="middle" font-size="8.5" font-weight="800" style="fill:var(--ink)">TOKEN</text><text x="280" y="203" text-anchor="middle" font-size="8.5" font-weight="800" style="fill:var(--ink)">FACTORY</text><path d="M260 222 q20 -6 40 0 v18 h-40z" fill="#4fd2ff" fill-opacity=".35"/></g><g class="tw-b" style="animation-delay:0.3s"><path d="M332 120 h16 v14 q14 8 14 26 v76 q0 8 -8 8 h-28 q-8 0 -8 -8 v-76 q0 -18 14 -26z" fill="#4fd2ff" fill-opacity=".12" stroke="#a6e9ff" stroke-width="1.6"/><rect x="331" y="114" width="18" height="8" rx="2" fill="var(--amber)"/><rect x="320" y="178" width="40" height="34" rx="2" fill="var(--amber)"/><text x="340" y="192" text-anchor="middle" font-size="8.5" font-weight="800" style="fill:var(--ink)">TOKEN</text><text x="340" y="203" text-anchor="middle" font-size="8.5" font-weight="800" style="fill:var(--ink)">FACTORY</text><path d="M320 222 q20 -6 40 0 v18 h-40z" fill="#4fd2ff" fill-opacity=".35"/></g><g class="tw-b" style="animation-delay:0.6s"><path d="M392 120 h16 v14 q14 8 14 26 v76 q0 8 -8 8 h-28 q-8 0 -8 -8 v-76 q0 -18 14 -26z" fill="#4fd2ff" fill-opacity=".12" stroke="#a6e9ff" stroke-width="1.6"/><rect x="391" y="114" width="18" height="8" rx="2" fill="var(--amber)"/><rect x="380" y="178" width="40" height="34" rx="2" fill="var(--amber)"/><text x="400" y="192" text-anchor="middle" font-size="8.5" font-weight="800" style="fill:var(--ink)">TOKEN</text><text x="400" y="203" text-anchor="middle" font-size="8.5" font-weight="800" style="fill:var(--ink)">FACTORY</text><path d="M380 222 q20 -6 40 0 v18 h-40z" fill="#4fd2ff" fill-opacity=".35"/></g>
      <path d="M252 250 H448" stroke="var(--faint)" stroke-width="3"/>
      <g transform="translate(372 62)"><path d="M0 0 h68 v26 h-68 l-10 -13z" fill="var(--paper)"/><text x="34" y="18" text-anchor="middle" font-size="14" font-weight="900" style="fill:var(--ink)">$5–15</text></g>
      <text x="300" y="80" font-size="11.5" style="fill:var(--dim)">inside: 10–30¢</text>
      <line x1="14" y1="266" x2="446" y2="266" stroke="var(--rule)"/>
      <text x="90" y="292" text-anchor="middle" font-size="13" style="fill:var(--dim)">margin <tspan font-weight="800" style="fill:var(--paper)" font-size="18">20–30%</tspan></text>
      <text x="350" y="292" text-anchor="middle" font-size="13" style="fill:var(--dim)">markup <tspan font-weight="800" style="fill:var(--amber)" font-size="18">17–150×</tspan></text>
    </svg><p class="cap">Prices per million tokens from a popular model, from the framework. Nebius’s Token Factory (Nov 2025) is the bottling line.</p></div>
      <div class="frame f2"><div class="ai">
      <div class="ai-col"><p class="ai-h">Commodity aisle <span>GPU-hours</span></p>
        <div class="ai-shelf"><div class="ai-box" style="--i:1"><b>1 GPU-hour</b><small>provider 1</small><i class="ai-tag">re-bid</i></div><div class="ai-box" style="--i:2"><b>1 GPU-hour</b><small>provider 2</small><i class="ai-tag">re-bid</i></div><div class="ai-box" style="--i:3"><b>1 GPU-hour</b><small>provider 3</small><i class="ai-tag">re-bid</i></div><div class="ai-box" style="--i:4"><b>1 GPU-hour</b><small>provider 4</small><i class="ai-tag">re-bid</i></div><div class="ai-box" style="--i:5"><b>1 GPU-hour</b><small>provider 5</small><i class="ai-tag">re-bid</i></div></div>
        <p class="ai-n">Customers keep <b>3–5 providers</b> and re-bid every month. CoreWeave earns about <b>$8–12M a year per megawatt</b>.</p></div>
      <div class="ai-col prod"><p class="ai-h">Product aisle <span>tokens</span></p>
        <div class="ai-big"><b>Token Factory</b><ul><li>40+ open models</li><li>fine-tuning</li><li>distillation</li><li>dedicated endpoints</li><li>99.9% uptime SLA</li></ul>
          <p class="ai-q">Prosus: up to <b>200B tokens a day</b>, costs up to <b>26× lower</b> than proprietary models</p></div>
        <p class="ai-n">A customer wired into an API is harder to re-bid than a rack.</p></div>
    </div><p class="cap">Field interviews and figures as cited in the betteresearch framework; Prosus figures as Nebius reported them.</p></div>
      <div class="frame f3"><svg viewBox="0 0 460 300" class="bb" aria-label="Two data centers in 2030. Left: still renting GPU-hours, FOR LEASE banners, down 70 percent or more. Right: selling tokens, a marquee of tokens sold, cables to apps and agents, about 11 times.">
      <text x="14" y="22" class="t-strong" font-size="15">The same building in 2030</text>
      <rect x="18" y="96" width="170" height="140" rx="3" fill="var(--ink-2)" stroke="var(--faint)" stroke-width="1.6"/>
      <rect x="32" y="140" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="57" y="140" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="82" y="140" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="107" y="140" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="132" y="140" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="157" y="140" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="32" y="162" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="57" y="162" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="82" y="162" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="107" y="162" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="132" y="162" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="157" y="162" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="32" y="184" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="57" y="184" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="82" y="184" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="107" y="184" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="132" y="184" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="157" y="184" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="32" y="206" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="57" y="206" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="82" y="206" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="107" y="206" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="132" y="206" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="157" y="206" width="17" height="12" rx="1" fill="#132235"  opacity="1"/><rect x="272" y="96" width="170" height="140" rx="3" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.6"/>
      <rect x="286" y="140" width="17" height="12" rx="1" fill="#ffc566" class="bb-w" style="animation-delay:0.00s" opacity="0.8"/><rect x="311" y="140" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:0.13s" opacity="0.8"/><rect x="336" y="140" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:0.26s" opacity="0.8"/><rect x="361" y="140" width="17" height="12" rx="1" fill="#ffc566" class="bb-w" style="animation-delay:0.39s" opacity="0.8"/><rect x="386" y="140" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:0.52s" opacity="0.8"/><rect x="411" y="140" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:0.65s" opacity="0.8"/><rect x="286" y="162" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:0.78s" opacity="0.8"/><rect x="311" y="162" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:0.91s" opacity="0.8"/><rect x="336" y="162" width="17" height="12" rx="1" fill="#ffc566" class="bb-w" style="animation-delay:1.04s" opacity="0.8"/><rect x="361" y="162" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:1.17s" opacity="0.8"/><rect x="386" y="162" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:1.30s" opacity="0.8"/><rect x="411" y="162" width="17" height="12" rx="1" fill="#ffc566" class="bb-w" style="animation-delay:1.43s" opacity="0.8"/><rect x="286" y="184" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:1.56s" opacity="0.8"/><rect x="311" y="184" width="17" height="12" rx="1" fill="#ffc566" class="bb-w" style="animation-delay:1.69s" opacity="0.8"/><rect x="336" y="184" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:1.82s" opacity="0.8"/><rect x="361" y="184" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:1.95s" opacity="0.8"/><rect x="386" y="184" width="17" height="12" rx="1" fill="#ffc566" class="bb-w" style="animation-delay:2.08s" opacity="0.8"/><rect x="411" y="184" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:2.21s" opacity="0.8"/><rect x="286" y="206" width="17" height="12" rx="1" fill="#ffc566" class="bb-w" style="animation-delay:2.34s" opacity="0.8"/><rect x="311" y="206" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:2.47s" opacity="0.8"/><rect x="336" y="206" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:2.60s" opacity="0.8"/><rect x="361" y="206" width="17" height="12" rx="1" fill="#ffc566" class="bb-w" style="animation-delay:2.73s" opacity="0.8"/><rect x="386" y="206" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:2.86s" opacity="0.8"/><rect x="411" y="206" width="17" height="12" rx="1" fill="var(--amber)" class="bb-w" style="animation-delay:2.99s" opacity="0.8"/>
      <rect x="18" y="104" width="170" height="24" fill="#04080f"/><text x="103" y="121" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--faint);letter-spacing:.1em">GPU-HOURS</text>
      <g transform="rotate(-8 70 180)"><rect x="34" y="166" width="72" height="26" fill="var(--coral)"/><text x="70" y="184" text-anchor="middle" font-size="12" font-weight="900" style="fill:var(--ink)">FOR LEASE</text></g>
      <g transform="rotate(6 150 210)"><rect x="118" y="200" width="64" height="22" fill="var(--coral)" opacity=".85"/><text x="150" y="215" text-anchor="middle" font-size="10.5" font-weight="900" style="fill:var(--ink)">FOR LEASE</text></g>
      <rect x="272" y="104" width="170" height="26" fill="#04080f" stroke="var(--amber)"/><text x="357" y="122" text-anchor="middle" font-size="12.5" font-weight="800" class="bb-n" id="bbN" style="fill:var(--amber)">TOKENS SOLD 0</text>
      <path d="M296 96 C296 70 286 60 280 46" stroke="var(--amber)" stroke-width="1.6" fill="none" stroke-dasharray="3 3" class="bb-c"/><text x="280" y="40" text-anchor="middle" font-size="11" style="fill:var(--paper)">apps</text><path d="M357 96 C357 70 357 60 357 46" stroke="var(--amber)" stroke-width="1.6" fill="none" stroke-dasharray="3 3" class="bb-c"/><text x="357" y="40" text-anchor="middle" font-size="11" style="fill:var(--paper)">agents</text><path d="M418 96 C418 70 428 60 434 46" stroke="var(--amber)" stroke-width="1.6" fill="none" stroke-dasharray="3 3" class="bb-c"/><text x="434" y="40" text-anchor="middle" font-size="11" style="fill:var(--paper)">models</text>
      <line x1="10" y1="236" x2="450" y2="236" stroke="var(--rule)" stroke-width="2"/>
      <text x="103" y="262" text-anchor="middle" font-size="13" style="fill:var(--coral)" font-weight="800">−70% or worse</text><text x="103" y="280" text-anchor="middle" font-size="11.5">stayed a landlord, then the glut</text>
      <text x="357" y="262" text-anchor="middle" font-size="13" style="fill:var(--amber)" font-weight="800">~11×</text><text x="357" y="280" text-anchor="middle" font-size="11.5">sells tokens, keeps the customers</text>
      <g transform="translate(230 150)"><line x1="0" y1="0" x2="0" y2="86" stroke="var(--faint)" stroke-width="3"/><rect x="-34" y="-30" width="68" height="34" rx="3" fill="var(--ink)" stroke="var(--paper)"/><text x="0" y="-15" text-anchor="middle" font-size="10" style="fill:var(--paper)" font-weight="800">CHECKPOINT</text><text x="0" y="-2" text-anchor="middle" font-size="10" style="fill:var(--dim)">end of 2027</text></g>
    </svg><p class="cap">Outcomes from the betteresearch framework’s 2030 scenarios (May 2026). The checkpoint: more revenue per megawatt than CoreWeave’s $8–12M. Illustrative.</p></div>
    </div>`;
  },
  factory() {
    const racks = Array.from({ length: 5 }, (_, i) => `<rect x="${146 + i * 36}" y="160" width="24" height="68" rx="2" fill="#11263c" stroke="var(--violet)" stroke-opacity=".7"/>${[0, 1, 2, 3].map(k => `<rect class="nc-led" style="animation-delay:${((i * 4 + k) * .17 % 1.6).toFixed(2)}s" x="${150 + i * 36}" y="${166 + k * 15}" width="16" height="4" rx="1" fill="var(--amber)"/>`).join("")}`).join("");
    const words = ["Th", "ink", "ing", " step", " by", " step", "def", " plan", "()", " yes"];
    const belt = words.map((w, i) => `<g class="fa-tok" style="animation-delay:-${(i * 1.3).toFixed(2)}s"><rect x="0" y="-11" width="${18 + w.length * 6}" height="20" rx="4" fill="var(--ink-2)" stroke="var(--amber)"/><text x="${9 + w.length * 3}" y="3.5" text-anchor="middle" font-size="11.5" class="t-strong">${w.trim() || "·"}</text></g>`).join("");
    const puffs = ["Th", "ink", "ing"].map((w, i) => `<text class="fa-puff" style="animation-delay:${(i * 1.1).toFixed(1)}s" x="309" y="54" text-anchor="middle" font-size="11" font-weight="800">${w}</text>`).join("");
    const inArr = (y, d) => `<path id="faIn${y}" d="M78 ${y} H138" fill="none"/><circle r="3.4" fill="var(--beat)"><animateMotion dur="1.4s" begin="-${d}s" repeatCount="indefinite"><mpath href="#faIn${y}"/></animateMotion></circle>`;
    const F1 = `<svg viewBox="0 0 460 300" role="img" aria-label="A token factory in cross-section. Power, chips and a trained model go in on the left; racks inside run the model; tokens come out on a conveyor on the right and puff from the smokestack. Google processed more than 3.2 quadrillion tokens a month by May 2026.">
        <text x="14" y="24" class="t-strong" font-size="16">In: power, chips, a model. Out: tokens.</text>
        <path d="M134 250 V128 L170 104 V128 L206 104 V128 L242 104 V128 L278 104 V128 L314 104 V250 Z" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.5" stroke-linejoin="round"/>
        <rect x="300" y="62" width="18" height="50" fill="var(--ink-3)" stroke="var(--rule)"/>${puffs}
        ${racks}
        <g transform="translate(50 150)"><path class="nc-bolt" d="M4 -16 L-8 3 H2 L-4 18 L12 -3 H2 L8 -16 Z" fill="var(--amber)"/></g><text x="50" y="182" text-anchor="middle" font-size="11">power</text>
        <g transform="translate(50 210)"><rect x="-11" y="-11" width="22" height="22" rx="2" fill="var(--ink-3)" stroke="var(--violet)"/><rect x="-5" y="-5" width="10" height="10" fill="var(--violet)"/></g><text x="50" y="238" text-anchor="middle" font-size="11">chips</text>
        <g transform="translate(50 108)"><path d="M-9 -12 H4 L10 -6 V12 H-9 Z" fill="var(--ink-3)" stroke="var(--beat)"/><path d="M-5 -2 H6 M-5 3 H6 M-5 8 H3" stroke="var(--beat)" stroke-width="1.2"/></g><text x="50" y="134" text-anchor="middle" font-size="11">model</text>
        ${inArr(108, 0)}${inArr(150, .5)}${inArr(210, 1)}
        <line x1="314" y1="250" x2="456" y2="250" stroke="var(--rule)" stroke-width="2"/>
        <defs><clipPath id="faClip"><rect x="316" y="212" width="144" height="40"/></clipPath></defs><g clip-path="url(#faClip)"><g transform="translate(0 236)">${belt}</g></g>
        <text x="386" y="276" text-anchor="middle" font-size="12" class="t-strong" style="fill:var(--amber)">tokens out</text>
        <text x="14" y="292" font-size="12">Google, May 2026: <tspan class="t-strong">3.2 quadrillion tokens a month</tspan>, 7× a year earlier</text>
      </svg>`;
    const F2 = `<div class="facalc">
        <p class="nc-k fa-k">Staff a country of experts</p>
        <label class="oc-l" for="faRange">Copies of the model running at once: <b id="faN">1,000,000</b></label>
        <input class="oc-range fa-range" type="range" id="faRange" min="3" max="7" step=".25" value="6">
        <div class="tk-rate" role="group" aria-label="Speed versus a human"><span>Each works at</span>${[10, 100].map(s => `<button type="button" class="tk-r fa-s${s === 10 ? " on" : ""}" data-s="${s}">${s}× human speed</button>`).join("")}</div>
        <div class="fa-grid" id="faGrid" aria-hidden="true">${"<i></i>".repeat(100)}</div>
        <p class="sx-out fa-out" id="faOut"></p>
      </div>`;
    const tile = (x, i, c, d) => `<rect class="fa-tile" style="animation-delay:${d}s" x="${x}" y="${246 - (i + 1) * 6.2}" width="58" height="5" rx="1" fill="${c}"/>`;
    const may25 = Array.from({ length: 5 }, (_, i) => tile(112, i, "var(--violet)", (i * .05).toFixed(2))).join("");
    const may26 = Array.from({ length: 32 }, (_, i) => tile(276, i, "var(--amber)", (.3 + i * .045).toFixed(2))).join("");
    const F3 = `<svg viewBox="0 0 460 300" role="img" aria-label="Google's monthly tokens, stacked in blocks of 100 trillion: about 480 trillion in May 2025, more than 3.2 quadrillion in May 2026, seven times more.">
        <text x="14" y="24" class="t-strong" font-size="16">The meter, one year apart</text>
        <text x="14" y="42" font-size="12">Google’s tokens per month · each bar = 100 trillion</text>
        <line class="ax" x1="80" y1="247" x2="380" y2="247"/>
        ${may25}${may26}
        <text x="141" y="264" text-anchor="middle" font-size="13" class="t-strong">May 2025</text><text x="141" y="280" text-anchor="middle" font-size="12">~480 trillion</text>
        <text x="305" y="264" text-anchor="middle" font-size="13" class="t-strong">May 2026</text><text x="305" y="280" text-anchor="middle" font-size="12">3.2 quadrillion+</text>
        <g class="fa-x"><path d="M178 200 C200 150 230 100 262 66" fill="none" stroke="var(--amber)" stroke-width="1.6" stroke-dasharray="4 4"/><text x="205" y="118" text-anchor="middle" font-size="26" font-weight="900" style="fill:var(--amber);font-family:var(--display)">7×</text></g>
        <text x="352" y="96" font-size="12" class="t-strong">Gemini app</text><text x="352" y="112" font-size="12">400M → 900M+</text><text x="352" y="128" font-size="12">monthly users</text>
      </svg>`;
    return `<div class="viz" data-step="1">
      <div class="frame f1">${F1}<p class="cap">A token is a piece of a word. Throughput is tokens per second; efficiency is tokens per watt. Google I/O, May 2026.</p></div>
      <div class="frame f2">${F2}<p class="cap"><span class="cap-l">Illustrative: copies × speed gives full-time expert equivalents. Amodei expects clusters able to run millions of copies at 10–100× human speed by about 2027, and pictured that country as about 50 million geniuses (Jan 2026).</span><span class="cap-s">Illustrative: copies × speed. Amodei: millions of copies at 10–100× human speed.</span></p></div>
      <div class="frame f3">${F3}<p class="cap">Google I/O keynotes, May 2025 and May 2026.</p></div>
    </div>`;
  },
  chipnames() {
    const X = y => 34 + (y - 2017) * 36.5;
    const T = [[2017, "Vo", "Volta", "V100", "dc"], [2018, "Tu", "Turing", "T4 · RTX 20", "gx"], [2020, "Am", "Ampere", "A100 · RTX 30", "both"], [2022, "Lo", "Lovelace", "L40S · RTX 40", "gx"], [2022, "Ho", "Hopper", "H100 · H200", "dc"], [2024, "Bl", "Blackwell", "B200 · B300 · RTX 50", "both"], [2026, "Ru", "Rubin", "Vera Rubin", "dc"], [2028, "Fe", "Feynman", "due 2028", "dc"]];
    const tile = ([yr, sym, name, chips, lane], i) => { const x = X(yr), both = lane === "both", y = lane === "gx" ? 168 : 72, h = both ? 168 : 72; return `<g class="cn-tile${yr >= 2026 ? " fut" : ""}" style="animation-delay:${(.15 + i * .22).toFixed(2)}s"><rect x="${(x - 25).toFixed(1)}" y="${y}" width="50" height="${h}" rx="4"/><text x="${(x - 20).toFixed(1)}" y="${y + 13}" font-size="9.5" class="cn-yr">${yr}</text><text x="${x.toFixed(1)}" y="${y + (both ? h / 2 + 8 : 46)}" text-anchor="middle" class="cn-sym">${sym}</text><text x="${x.toFixed(1)}" y="${(both ? 252 : lane === "gx" ? 256 : 160)}" text-anchor="middle" font-size="10.5" class="t-strong cn-nm">${name}</text></g>`; };
    const F1 = `<svg viewBox="0 0 460 300" role="img" aria-label="Nvidia's architectures as element tiles on two lanes, data center and graphics. Volta 2017, Turing 2018 (T4, RTX 20), Ampere 2020 across both lanes (A100, RTX 30), Ada Lovelace 2022 for graphics (L40S, RTX 40) and Hopper 2022 for the data center (H100, H200), Blackwell 2024 across both (B200, B300, RTX 50), Rubin 2026 and Feynman due 2028.">
        <text x="14" y="24" class="t-strong" font-size="16">Nvidia’s family tree</text>
        <text x="14" y="62" font-size="10.5" class="cn-lane">DATA CENTER</text><text x="14" y="282" font-size="10.5" class="cn-lane">GRAPHICS &amp; CHEAPER INFERENCE</text>
        <line x1="14" y1="164" x2="446" y2="164" stroke="var(--grid)" stroke-dasharray="3 5"/>
        ${T.map(tile).join("")}
        <g class="cn-split"><path d="M${X(2022) + 28} 108 C${X(2022) + 40} 140 ${X(2022) + 40} 170 ${X(2022) + 28} 196" fill="none" stroke="var(--coral)" stroke-width="1.4" stroke-dasharray="3 3"/><text x="${X(2022) + 34}" y="156" font-size="10.5" text-anchor="end" style="fill:var(--coral)" font-weight="700">split</text></g>
      </svg>`;
    const PICKS = [["T4", "T4", "18"], ["A100", "A100", "20"], ["L40S", "L40S", "23"], ["H100", "H100", "22"], ["H200", "H200", "23"], ["B200", "B200", "24"], ["GB200 NVL72", "GB200 NVL72", "24"], ["B300", "B300", "25"], ["Vera Rubin NVL72", "Vera Rubin NVL72", "26"]];
    const TPUS = [["v1", "TPU v1", "15"], ["v2", "TPU v2", "17"], ["v4", "TPU v4", "21"], ["v5p", "TPU v5p", "23"], ["Trillium", "TPU v6e Trillium", "24"], ["Ironwood", "TPU7x Ironwood", "25"], ["8t", "TPU 8t", "26"], ["8i", "TPU 8i", "26"]];
    const pick = f => ([l, p, y]) => `<button type="button" class="cn-p${p === "GB200 NVL72" ? " on" : ""}" data-f="${f}" data-p="${p}" aria-pressed="${p === "GB200 NVL72"}">${l}<small>’${y}</small></button>`;
    const F2 = `<div class="cn" data-f="nv">
        <div class="cn-top"><p class="nc-k cn-k">Decode a chip name</p><div class="cn-fam" role="group" aria-label="Chip family"><button type="button" class="cn-f on" data-f="nv" aria-pressed="true">Nvidia GPUs</button><button type="button" class="cn-f" data-f="tpu" aria-pressed="false">Google TPUs</button></div></div>
        <div class="cn-picks" role="group" aria-label="Chip names">${PICKS.map(pick("nv")).join("")}${TPUS.map(pick("tpu")).join("")}</div>
        <div class="cn-dec"><p class="cn-name" id="cnName" aria-live="polite"></p><ul class="cn-parts" id="cnParts"></ul></div>
        <div class="cn-wb" id="cnWb">
          <div class="cn-wb-main">
            <span class="cn-wb-k">From my whiteboard</span>
            <p class="cn-wb-t" id="cnWbT"></p>
            <p class="cn-wb-a" id="cnWbA"></p>
            <p class="cn-x" id="cnX"><b></b><span></span></p>
          </div>
          <div class="cn-chip" id="cnChip" aria-hidden="true"></div>
        </div>
        <div class="cn-gs">
          <div class="cn-g"><span class="cn-gk">Memory per <span class="cn-u">GPU</span></span><i class="cn-bar"><b id="cnMemB"></b></i><span class="cn-gv" id="cnMemV"></span></div>
          <div class="cn-g"><span class="cn-gk">Bandwidth per <span class="cn-u">GPU</span></span><i class="cn-bar"><b id="cnBwB"></b></i><span class="cn-gv" id="cnBwV"></span></div>
          <div class="cn-g"><span class="cn-gk"><span class="cn-u">GPU</span>s that act as one</span><i class="cn-dom" id="cnDom">${"<b></b>".repeat(72)}</i><i class="cn-log" id="cnLog"><b id="cnLogB"></b><em style="left:${(Math.log10(72) / 4 * 100).toFixed(1)}%">72</em></i><span class="cn-gv" id="cnDomV"></span></div>
        </div>
      </div>`;
    return `<div class="viz" data-step="1">
      <div class="frame f1">${F1}<p class="cap">Named for Volta, Turing, Ampère, Lovelace, Hopper, Blackwell, Rubin and Feynman. Year = first launch.</p></div>
      <div class="frame f2">${F2}<p class="cap">GPU notes from my whiteboard; multipliers are Nvidia’s own claims. TPU specs from Google Cloud’s docs and Wikipedia.</p></div>
      <div class="frame f3"><div class="nf">
      <div class="nf-pick" role="group" aria-label="Chip"><button type="button" class="cn-p" data-i="0">H100</button><button type="button" class="cn-p" data-i="1">B200</button><button type="button" class="cn-p" data-i="2">GB200 NVL72</button><button type="button" class="cn-p on" data-i="3">B300</button><button type="button" class="cn-p" data-i="4">Vera Rubin NVL72</button><button type="button" class="cn-p g" data-i="5">TPU v5p</button><button type="button" class="cn-p g" data-i="6">Ironwood</button><button type="button" class="cn-p g" data-i="7">TPU 8t</button><button type="button" class="cn-p g" data-i="8">TPU 8i</button></div>
      <div class="nf-row">
        <div class="nf-box"><span class="nf-name" id="nfName"></span><div class="nf-art" id="nfArt" aria-hidden="true"></div><small class="nf-what" id="nfWhat"></small></div>
        <div class="nf-lab"><b class="nf-h">Spec Facts</b><span class="nf-sz">Per chip · what decides the generation</span>
          <div class="nf-r big"><span>Memory</span><b id="nfM"></b></div><div class="nf-r"><span>Bandwidth</span><b id="nfB"></b></div><div class="nf-r"><span>Chips that act as one</span><b id="nfO"></b></div>
          <p class="nf-ft">Memory sets how big a model fits. Bandwidth sets how fast it answers. Scale-up sets how big a job runs as one machine.</p></div>
      </div>
    </div><p class="cap">Specs from Nvidia, Google Cloud’s TPU docs and Wikipedia. GB200 memory is per GPU; TPU 8t’s 9,600 is a superpod.</p></div>
    </div>`;
  },
  openclaw() {
    const steps = [["Found 20 clinics", "web search"], ["Audited 20 sites: 14 load slowly on phones", "site audit"], ["Added 20 leads to the CRM", "CRM skill"]];
    const F1 = `<div class="ow">
        <div class="ow-phone">
          <div class="ow-top"><svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M-4 6 C-8 -4 -4 -10 6 -11 C9 -5 7 -2 2 -1 C7 0 10 3 8 8 C3 11 -1 9 -4 6 Z" fill="#f4977a"/></svg><b>OpenClaw</b><span>on your own machine</span></div>
          <div class="ow-thread">
            <p class="ow-m me" style="--d:.2s">Find 20 dental clinics in Austin with no online booking. Audit their sites and add them to our CRM.</p>
            <p class="ow-m bot" style="--d:1s">On it. Skills: web search, site audit, CRM.</p>
            ${steps.map(([t, s], i) => `<p class="ow-m bot step" style="--d:${(1.8 + i * .8).toFixed(1)}s"><i class="ow-tick" aria-hidden="true"></i>${t}<small>${s}</small></p>`).join("")}
            <p class="ow-m bot" style="--d:4.4s">Drafted 20 intro emails. Send them?</p>
            <div class="ow-btns" style="--d:5s"><span>Review first</span><span class="go">Send</span></div>
          </div>
        </div>
      </div>`;
    const lane = (y, nodes, c, dur, id, dots) => { const xs = nodes.map((_, i) => 40 + i * (380 / (nodes.length - 1))); return `<path id="${id}" d="M${xs[0]} ${y} H${xs[xs.length - 1]}" stroke="var(--rule)" stroke-width="2" fill="none"/>` +
      nodes.map(([n, gate], i) => `<g transform="translate(${xs[i].toFixed(1)} ${y})">${gate ? `<rect x="-17" y="-17" width="34" height="34" rx="6" fill="var(--ink-2)" stroke="${c}" stroke-width="1.5"/><path d="M-5 -2 V-6 A5 5 0 0 1 5 -6 V-2" fill="none" stroke="${c}" stroke-width="1.6"/><rect x="-7" y="-2" width="14" height="10" rx="2" fill="${c}"/>` : `<circle r="14" fill="var(--ink-2)" stroke="var(--paper)" stroke-opacity=".5"/>`}</g><text x="${xs[i].toFixed(1)}" y="${y + 34}" text-anchor="middle" font-size="11.5" class="t-strong">${n}</text>`).join("") +
      Array.from({ length: dots }, (_, k) => `<circle r="5" fill="${c}"><animateMotion dur="${dur}s" begin="-${(k * dur / dots).toFixed(2)}s" repeatCount="indefinite"><mpath href="#${id}"/></animateMotion></circle>`).join(""); };
    const F2 = `<svg viewBox="0 0 460 300" role="img" aria-label="Same agent, two speeds. At a lean startup, a task goes straight to the agent and is done. At a big company, the same task passes gates for identity, a sandbox, approval and an audit log before it's done.">
        <text x="14" y="24" class="t-strong" font-size="16">Same agent, two speeds</text>
        <text x="14" y="64" font-size="12.5" font-weight="800" style="fill:var(--beat)">LEAN STARTUP</text>
        ${lane(96, [["task"], ["agent"], ["done"]], "var(--beat)", 2.4, "owA", 3)}
        <text x="14" y="176" font-size="12.5" font-weight="800" style="fill:var(--amber)">BIG COMPANY</text>
        ${lane(208, [["task"], ["identity", 1], ["sandbox", 1], ["approval", 1], ["agent"], ["audit", 1], ["done"]], "var(--amber)", 6, "owB", 3)}
        <text x="14" y="288" font-size="12">Gates are what NemoClaw and Red Hat’s OpenShell runtime sell: the badge.</text>
      </svg>`;
    const BADGE = [["Identity", "none: it acts as you", "its own, issued by IT"], ["Permissions", "everything you can touch", "read inbox · send needs approval"], ["Skills", "anything on ClawHub", "vetted registry only"], ["Sandbox", "off by default", "on"], ["Secrets", "not encrypted at rest", "in a secret store"], ["Audit log", "none", "every action, logged"]];
    const F3 = `<div class="bd2" data-m="off">
        <div class="bd2-tabs" role="group" aria-label="Badge"><button type="button" class="bd2-t on" data-m="off" aria-pressed="true">Out of the box (2.0)</button><button type="button" class="bd2-t" data-m="on" aria-pressed="false">With a badge</button></div>
        <div class="bd2-lan" aria-hidden="true"></div>
        <div class="bd2-card" aria-live="polite">
          <div class="bd2-top"><div class="bd2-ph"><svg viewBox="0 0 64 64" aria-hidden="true">
            <rect class="cl-box" x="7" y="9" width="50" height="48" rx="5"/>
            <g class="cl-bot"><g class="cl-in">
              <path class="cl-leg" d="M24 41 l-6 7 M28 43 l-3 8 M36 43 l3 8 M40 41 l6 7"/>
              <g class="cl-arm l"><path d="M24 33 C17 31 14 25 15 19"/><path class="cl-pin" d="M15 19 C10 17 9 11 13 9 C15 12 17 13 19 13 C19 16 18 18 15 19 Z"/></g>
              <g class="cl-arm r"><path d="M40 33 C47 31 50 25 49 19"/><path class="cl-pin" d="M49 19 C54 17 55 11 51 9 C49 12 47 13 45 13 C45 16 46 18 49 19 Z"/></g>
              <ellipse class="cl-body" cx="32" cy="35" rx="11" ry="9"/>
              <path class="cl-ant" d="M28 27 C27 22 24 20 22 19 M36 27 C37 22 40 20 42 19"/>
              <circle class="cl-eye" cx="28" cy="34" r="1.8"/><circle class="cl-eye" cx="36" cy="34" r="1.8"/>
              <rect class="cl-tag" x="29" y="39" width="6" height="7" rx="1"/>
            </g></g>
            <text class="cl-warn" x="52" y="15" text-anchor="middle">!</text>
          </svg></div><div><b>OpenClaw agent</b><span class="bd2-st x-off">Visitor · unverified</span><span class="bd2-st x-on">Staff · verified</span></div></div>
          <dl>${BADGE.map(([k, a, b]) => `<div><dt>${k}</dt><dd class="x-off">${a}</dd><dd class="x-on">${b}</dd></div>`).join("")}</dl>
          <div class="bd2-log x-on"><span>09:14 read inbox · allowed</span><span>09:15 draft reply · allowed</span><span>09:15 send · waiting for approval</span></div>
        </div>
      </div>`;
    return `<div class="viz" data-step="1">
      <div class="frame f1">${F1}<p class="cap">An illustrative errand. Lead research, site audits and CRM updates are among the best-documented uses. The send button stays with you.</p></div>
      <div class="frame f2">${F2}<p class="cap">The enterprise version adds a badge at every step. NemoClaw (Nvidia, Mar 2026); OpenShell on Red Hat (Oct 2026).</p></div>
      <div class="frame f3">${F3}<p class="cap">2.0 defaults as reported: sandbox off, secrets unencrypted. About 12% of audited ClawHub skills were malicious. The log is illustrative.</p></div>
    </div>`;
  },
  droids() {
    const F1 = `<svg viewBox="0 0 460 300" class="fy1" role="img" aria-label="Cognition, valued at 48 billion dollars, builds an engineer: a ticket goes to one agent, Devin, working alone in its own sandbox, and comes out as a pull request. Factory, valued at 5 billion dollars, builds a line: specs, bugs and alerts go to a router, which picks Claude, GPT, Gemini or an open model for each task, then through code, test, review and ship stations.">
        <text x="14" y="22" class="t-strong" font-size="15">What each one builds</text>
        <text x="14" y="52" font-size="12" font-weight="800" style="fill:var(--beat);letter-spacing:.12em">COGNITION · AN ENGINEER</text>
        <text x="446" y="52" text-anchor="end" font-size="14" font-weight="900" style="fill:var(--beat)">$48B</text>
        <path id="fyA" d="M44 96 H418" stroke="var(--rule)" stroke-width="2" fill="none"/>
        <g transform="translate(44 96)"><rect x="-24" y="-13" width="48" height="26" rx="4" fill="var(--ink-2)" stroke="var(--faint)"/><text y="4" text-anchor="middle" font-size="10.5" style="fill:var(--dim)">ticket</text></g>
        <g transform="translate(231 96)"><rect x="-80" y="-27" width="160" height="54" rx="9" fill="var(--ink-2)" stroke="var(--beat)" stroke-width="1.6"/><text y="-3" text-anchor="middle" font-size="16" font-weight="800" style="fill:var(--paper)">Devin</text><text class="fya-sub" y="14" text-anchor="middle" font-size="10" style="fill:var(--dim)">one agent, its own sandbox</text><text class="fya-steps" y="14" text-anchor="middle" font-size="10" style="opacity:0"><tspan class="fya-w0">plans</tspan><tspan style="fill:var(--faint)"> · </tspan><tspan class="fya-w1">codes</tspan><tspan style="fill:var(--faint)"> · </tspan><tspan class="fya-w2">tests</tspan><tspan style="fill:var(--faint)"> · </tspan><tspan class="fya-w3">opens a PR</tspan></text><rect x="-66" y="19" width="132" height="2" rx="1" fill="var(--rule)" class="fya-bar0" style="opacity:0"/><rect class="fya-bar" x="-66" y="19" width="132" height="2" rx="1" fill="var(--beat)"/><path class="fya-run" d="M-71 -27 H71 Q80 -27 80 -18 V18 Q80 27 71 27 H-71 Q-80 27 -80 18 V-18 Q-80 -27 -71 -27 Z" pathLength="100" fill="none" stroke="var(--beat)" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="12 88"/></g>
        <g transform="translate(414 96)"><rect x="-34" y="-13" width="68" height="26" rx="4" fill="var(--ink-2)" stroke="var(--faint)"/><text y="4" text-anchor="middle" font-size="10.5" style="fill:var(--dim)">pull request</text></g>
        <text x="231" y="138" text-anchor="middle" font-size="10" style="fill:var(--faint)">partly on its own SWE models · lives in the Windsurf editor</text>
        <line x1="14" y1="152" x2="446" y2="152" stroke="var(--rule)" stroke-dasharray="3 5"/>
        <text x="14" y="176" font-size="12" font-weight="800" style="fill:var(--amber);letter-spacing:.12em">FACTORY · A LINE</text>
        <text x="446" y="176" text-anchor="end" font-size="14" font-weight="900" style="fill:var(--amber)">$5B</text>
        <g class="fy-wire" fill="none" stroke="var(--rule)" stroke-width="1.4">
          <path d="M58 196 L114 222"/><path d="M58 222 L114 222"/><path d="M58 248 L114 222"/><path d="M146 222 L176 190 L224 190 L248 222"/><path d="M146 222 L176 210 L224 210 L248 222"/><path d="M146 222 L176 230 L224 230 L248 222"/><path d="M146 222 L176 250 L224 250 L248 222"/><path d="M248 222 H436"/>
        </g>
        <g transform="translate(36 196)"><rect x="-22" y="-9" width="44" height="18" rx="4" fill="var(--ink-2)" stroke="var(--faint)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">spec</text></g><g transform="translate(36 222)"><rect x="-22" y="-9" width="44" height="18" rx="4" fill="var(--ink-2)" stroke="var(--faint)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">bug</text></g><g transform="translate(36 248)"><rect x="-22" y="-9" width="44" height="18" rx="4" fill="var(--ink-2)" stroke="var(--faint)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">alert</text></g>
        <g transform="translate(130 222)"><path d="M0 -15 L15 0 L0 15 L-15 0 Z" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.6"/><circle r="3" fill="var(--amber)"/><text y="29" text-anchor="middle" font-size="9.5" font-weight="800" style="fill:var(--amber);letter-spacing:.08em">ROUTER</text></g>
        <g transform="translate(200 190)"><rect x="-24" y="-7.5" width="48" height="15" rx="4" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">Claude</text></g><g transform="translate(200 210)"><rect x="-24" y="-7.5" width="48" height="15" rx="4" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">GPT</text></g><g transform="translate(200 230)"><rect x="-24" y="-7.5" width="48" height="15" rx="4" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">Gemini</text></g><g transform="translate(200 250)"><rect x="-24" y="-7.5" width="48" height="15" rx="4" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">open</text></g>
        <g transform="translate(270 222)"><rect x="-20" y="-9" width="40" height="18" rx="4" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">code</text></g><g transform="translate(316 222)"><rect x="-20" y="-9" width="40" height="18" rx="4" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">test</text></g><g transform="translate(362 222)"><rect x="-20" y="-9" width="40" height="18" rx="4" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">review</text></g><g transform="translate(408 222)"><rect x="-20" y="-9" width="40" height="18" rx="4" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">ship</text></g>
        <g class="fya-ck"><g transform="translate(442 222)"><circle r="8" fill="var(--amber)"/><path d="M-3.6 0 L-1 2.8 L3.8 -2.6" stroke="var(--ink)" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>
        <text x="14" y="288" font-size="10.5" style="fill:var(--dim)">a model picked per task · runs in the cloud, on-premises or air-gapped</text>
      <rect class="fya-m0" x="174" y="181" width="52" height="18" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-m1" x="174" y="201" width="52" height="18" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-m2" x="174" y="221" width="52" height="18" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-m3" x="174" y="241" width="52" height="18" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-s0" x="248" y="211" width="44" height="22" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-s1" x="294" y="211" width="44" height="22" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-s2" x="340" y="211" width="44" height="22" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-s3" x="386" y="211" width="44" height="22" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-i0" x="12" y="185" width="48" height="22" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-i1" x="12" y="211" width="48" height="22" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-i2" x="12" y="237" width="48" height="22" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><path class="fya-r" d="M130 203 L149 222 L130 241 L111 222 Z" fill="var(--amber)" fill-opacity=".25" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fya-prg" x="378" y="81" width="72" height="30" rx="5" fill="var(--beat)" fill-opacity=".2" stroke="var(--beat)" stroke-width="2" style="opacity:0"/><rect class="fya-tkg" x="18" y="81" width="52" height="30" rx="5" fill="var(--beat)" fill-opacity=".2" stroke="var(--beat)" stroke-width="2" style="opacity:0"/><circle class="fya-p0" r="3.8" fill="var(--amber)" style="opacity:0"/><circle class="fya-p1" r="3.8" fill="var(--amber)" style="opacity:0"/><circle class="fya-p2" r="3.8" fill="var(--amber)" style="opacity:0"/><g class="fya-tk" style="opacity:0"><rect x="-8" y="-5.5" width="16" height="11" rx="2" fill="var(--ink)" stroke="var(--beat)" stroke-width="1.2"/><path d="M-4.5 -1.6 H4.5 M-4.5 1.6 H2" stroke="var(--beat)" stroke-width="1"/></g><g class="fya-pr" style="opacity:0"><rect x="-8" y="-5.5" width="16" height="11" rx="2" fill="var(--ink)" stroke="var(--beat)" stroke-width="1.2"/><path d="M-4.5 -1.6 H4.5 M-4.5 1.6 H2" stroke="var(--beat)" stroke-width="1"/></g></svg>`;
    const F2 = `<svg viewBox="0 0 460 300" class="fy2" role="img" aria-label="Both companies charge 20 and 200 dollars a month per developer and 40 dollars a seat for teams. Cognition makes its own cheaper model, SWE-1.7, on an open-weight base, and reportedly planned to burn about 800 million dollars in 2026, mostly on leased Nvidia servers, at enterprise gross margins near 50 percent. Factory routes each task to the cheapest model that can do it: small tasks to open models, hard ones to frontier models, which Factory says cuts token spend by more than 60 percent."><defs><filter id="fybblur" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="3"/></filter></defs>
        <text x="14" y="22" class="t-strong" font-size="15">Same price tag, two ways to cut the token bill</text>
        <g transform="translate(230 48)"><rect x="-182" y="-13" width="364" height="26" rx="13" fill="var(--ink-2)" stroke="var(--rule)"/><text y="4.4" text-anchor="middle" font-size="11.5" style="fill:var(--dim)">Both: <tspan font-weight="800" style="fill:var(--paper)">$20</tspan> and <tspan font-weight="800" style="fill:var(--paper)">$200</tspan> a month per developer · <tspan font-weight="800" style="fill:var(--paper)">$40</tspan> a seat for teams</text></g>
        <line x1="230" y1="76" x2="230" y2="286" stroke="var(--rule)" stroke-dasharray="3 5"/>
        <text x="14" y="94" font-size="12" font-weight="800" style="fill:var(--beat);letter-spacing:.1em">COGNITION · MAKES ITS OWN</text>
        <text x="14" y="109" font-size="10.5" style="fill:var(--dim)">post-trains SWE models on open weights</text>
        <g transform="translate(20 122)"><rect width="24" height="62" rx="2" fill="var(--ink-2)" stroke="var(--faint)"/><rect class="fy-led" x="4" y="6" width="16" height="4" rx="1" style="animation-delay:-0.00s"/><rect class="fy-led" x="4" y="15.4" width="16" height="4" rx="1" style="animation-delay:-0.37s"/><rect class="fy-led" x="4" y="24.8" width="16" height="4" rx="1" style="animation-delay:-0.74s"/><rect class="fy-led" x="4" y="34.2" width="16" height="4" rx="1" style="animation-delay:-1.11s"/><rect class="fy-led" x="4" y="43.6" width="16" height="4" rx="1" style="animation-delay:-1.48s"/><rect class="fy-led" x="4" y="53" width="16" height="4" rx="1" style="animation-delay:-1.85s"/></g><g transform="translate(50 122)"><rect width="24" height="62" rx="2" fill="var(--ink-2)" stroke="var(--faint)"/><rect class="fy-led" x="4" y="6" width="16" height="4" rx="1" style="animation-delay:-0.02s"/><rect class="fy-led" x="4" y="15.4" width="16" height="4" rx="1" style="animation-delay:-0.39s"/><rect class="fy-led" x="4" y="24.8" width="16" height="4" rx="1" style="animation-delay:-0.76s"/><rect class="fy-led" x="4" y="34.2" width="16" height="4" rx="1" style="animation-delay:-1.13s"/><rect class="fy-led" x="4" y="43.6" width="16" height="4" rx="1" style="animation-delay:-1.50s"/><rect class="fy-led" x="4" y="53" width="16" height="4" rx="1" style="animation-delay:-1.87s"/></g><g transform="translate(80 122)"><rect width="24" height="62" rx="2" fill="var(--ink-2)" stroke="var(--faint)"/><rect class="fy-led" x="4" y="6" width="16" height="4" rx="1" style="animation-delay:-0.04s"/><rect class="fy-led" x="4" y="15.4" width="16" height="4" rx="1" style="animation-delay:-0.41s"/><rect class="fy-led" x="4" y="24.8" width="16" height="4" rx="1" style="animation-delay:-0.78s"/><rect class="fy-led" x="4" y="34.2" width="16" height="4" rx="1" style="animation-delay:-1.15s"/><rect class="fy-led" x="4" y="43.6" width="16" height="4" rx="1" style="animation-delay:-1.52s"/><rect class="fy-led" x="4" y="53" width="16" height="4" rx="1" style="animation-delay:-1.89s"/></g>
        <path d="M110 153 H136" stroke="var(--beat)" stroke-width="2"/><path d="M136 147 L144 153 L136 159 Z" fill="var(--beat)"/>
        <g transform="translate(180 153)"><rect x="-34" y="-24" width="68" height="48" rx="7" fill="var(--ink-2)" stroke="var(--beat)" stroke-width="1.6"/></g><rect class="fyb-ly0" x="150" y="170" width="60" height="5.6" rx="1.5" fill="var(--beat)" fill-opacity=".28"/><rect class="fyb-ly1" x="150" y="163.2" width="60" height="5.6" rx="1.5" fill="var(--beat)" fill-opacity=".28"/><rect class="fyb-ly2" x="150" y="156.4" width="60" height="5.6" rx="1.5" fill="var(--beat)" fill-opacity=".28"/><rect class="fyb-ly3" x="150" y="149.6" width="60" height="5.6" rx="1.5" fill="var(--beat)" fill-opacity=".28"/><rect class="fyb-ly4" x="150" y="142.8" width="60" height="5.6" rx="1.5" fill="var(--beat)" fill-opacity=".28"/><rect class="fyb-ly5" x="150" y="136" width="60" height="5.6" rx="1.5" fill="var(--beat)" fill-opacity=".28"/><g transform="translate(180 153)"><rect class="fyb-box" x="-34" y="-24" width="68" height="48" rx="7" fill="none" stroke="var(--beat)" stroke-width="3" style="opacity:0"/><text y="-1" text-anchor="middle" font-size="13" font-weight="800" style="fill:var(--paper)">SWE-1.7</text><text y="14" text-anchor="middle" font-size="9.5" style="fill:var(--dim)">on Kimi</text></g>
        <text class="fyb-glow" x="14" y="222" font-size="26" font-weight="900" style="fill:var(--coral)" filter="url(#b2blur)">~$800M</text><text x="14" y="222" font-size="26" font-weight="900" style="fill:var(--coral)">~$800M</text>
        <text x="14" y="240" font-size="10.5" style="fill:var(--dim)">planned 2026 burn, mostly leasing</text>
        <text x="14" y="253" font-size="10.5" style="fill:var(--dim)">Nvidia servers (reported)</text>
        <text x="14" y="278" font-size="10.5" style="fill:var(--dim)"><tspan font-weight="800" font-size="13" style="fill:var(--paper)">~50%</tspan> enterprise gross margin (reported)</text>
        <text x="244" y="94" font-size="12" font-weight="800" style="fill:var(--amber);letter-spacing:.1em">FACTORY · ROUTES TO THEM</text>
        <text x="244" y="109" font-size="10.5" style="fill:var(--dim)">the cheapest model that can do each task</text>
        <path id="fyR0" d="M330 120.5 L352 157 L390 128" fill="none" stroke="#7fe0d4" stroke-opacity=".22" stroke-width="1.4"/><text x="244" y="124" font-size="10" style="fill:var(--paper)">rename a function</text><path id="fyR1" d="M330 142.5 L352 157 L390 128" fill="none" stroke="#7fe0d4" stroke-opacity=".22" stroke-width="1.4"/><text x="244" y="146" font-size="10" style="fill:var(--paper)">write the tests</text><path id="fyR2" d="M330 164.5 L352 157 L390 157" fill="none" stroke="var(--amber)" stroke-opacity=".22" stroke-width="1.4"/><text x="244" y="168" font-size="10" style="fill:var(--paper)">migrate a service</text><path id="fyR3" d="M330 186.5 L352 157 L390 186" fill="none" stroke="var(--beat)" stroke-opacity=".22" stroke-width="1.4"/><text x="244" y="190" font-size="10" style="fill:var(--paper)">design the schema</text>
        <g transform="translate(418 128)"><rect x="-28" y="-9" width="56" height="18" rx="4" fill="var(--ink-2)" stroke="#7fe0d4" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">open</text></g><g transform="translate(418 157)"><rect x="-28" y="-9" width="56" height="18" rx="4" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">mid</text></g><g transform="translate(418 186)"><rect x="-28" y="-9" width="56" height="18" rx="4" fill="var(--ink-2)" stroke="var(--beat)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" style="fill:var(--paper)">frontier</text></g>
        <text x="244" y="218" font-size="10" font-weight="700" style="fill:var(--faint);letter-spacing:.08em">TOKEN SPEND</text>
        <text x="244" y="238" font-size="10.5" style="fill:var(--dim)">all frontier</text><rect x="318" y="229" width="128" height="11" rx="2" fill="var(--faint)" fill-opacity=".55"/>
        <text x="244" y="258" font-size="10.5" style="fill:var(--dim)">routed</text><rect x="318" y="249" width="51" height="11" rx="2" fill="var(--amber)" class="fyb-keep"/><rect class="fyb-off" x="369" y="249" width="77" height="11" rx="2" fill="var(--amber)" fill-opacity=".85"/><text class="fyb-pct" x="380" y="258.5" font-size="12" font-weight="900" style="fill:var(--amber);opacity:0">−60%+</text>
        <text x="244" y="278" font-size="10" style="fill:var(--faint)">Factory’s own claim (Sept 2026)</text>
      <circle class="fyb-e0" cx="24" cy="203" r="1.7" fill="var(--coral)" style="opacity:0"/><circle class="fyb-e1" cx="56" cy="203" r="1.7" fill="var(--coral)" style="opacity:0"/><circle class="fyb-e2" cx="88" cy="203" r="1.7" fill="var(--coral)" style="opacity:0"/><circle class="fyb-e3" cx="40" cy="203" r="1.7" fill="var(--coral)" style="opacity:0"/><circle class="fyb-e4" cx="72" cy="203" r="1.7" fill="var(--coral)" style="opacity:0"/><circle class="fyb-e5" cx="104" cy="203" r="1.7" fill="var(--coral)" style="opacity:0"/><path class="fyb-pa0" d="M330 120.5 L352 157 L390 128" fill="none" stroke="#7fe0d4" stroke-width="2.2" style="opacity:0"/><text class="fyb-pa0" x="244" y="124" font-size="10" style="fill:#7fe0d4;opacity:0">rename a function</text><path class="fyb-pa1" d="M330 142.5 L352 157 L390 128" fill="none" stroke="#7fe0d4" stroke-width="2.2" style="opacity:0"/><text class="fyb-pa1" x="244" y="146" font-size="10" style="fill:#7fe0d4;opacity:0">write the tests</text><path class="fyb-pa2" d="M330 164.5 L352 157 L390 157" fill="none" stroke="var(--amber)" stroke-width="2.2" style="opacity:0"/><text class="fyb-pa2" x="244" y="168" font-size="10" style="fill:var(--amber);opacity:0">migrate a service</text><path class="fyb-pa3" d="M330 186.5 L352 157 L390 186" fill="none" stroke="var(--beat)" stroke-width="2.2" style="opacity:0"/><text class="fyb-pa3" x="244" y="190" font-size="10" style="fill:var(--beat);opacity:0">design the schema</text><rect class="fyb-g0" x="388" y="117" width="60" height="22" rx="4" fill="#7fe0d4" fill-opacity=".2" stroke="#7fe0d4" stroke-width="2" style="opacity:0"/><rect class="fyb-g1" x="388" y="146" width="60" height="22" rx="4" fill="var(--amber)" fill-opacity=".2" stroke="var(--amber)" stroke-width="2" style="opacity:0"/><rect class="fyb-g2" x="388" y="175" width="60" height="22" rx="4" fill="var(--beat)" fill-opacity=".2" stroke="var(--beat)" stroke-width="2" style="opacity:0"/><g class="fyb-nd"><path d="M352 157 L381 157" stroke="var(--amber)" stroke-width="2.4" stroke-linecap="round"/><path d="M383 157 L376 153.2 L376 160.8 Z" fill="var(--amber)"/></g><circle cx="352" cy="157" r="5" fill="var(--ink)" stroke="var(--amber)" stroke-width="1.6"/><circle cx="352" cy="157" r="1.8" fill="var(--amber)"/><circle class="fyb-bp0" r="2.6" fill="var(--beat)" style="opacity:0"/><circle class="fyb-bp1" r="2.6" fill="var(--beat)" style="opacity:0"/><circle class="fyb-bp2" r="2.6" fill="var(--beat)" style="opacity:0"/><circle class="fyb-bp3" r="2.6" fill="var(--beat)" style="opacity:0"/><circle class="fyb-bp4" r="2.6" fill="var(--beat)" style="opacity:0"/><circle class="fyb-bp5" r="2.6" fill="var(--beat)" style="opacity:0"/><circle class="fyb-bp6" r="2.6" fill="var(--beat)" style="opacity:0"/><circle class="fyb-p0" r="3.2" fill="#7fe0d4" style="opacity:0"/><circle class="fyb-p1" r="3.2" fill="#7fe0d4" style="opacity:0"/><circle class="fyb-p2" r="3.2" fill="var(--amber)" style="opacity:0"/><circle class="fyb-p3" r="3.2" fill="var(--beat)" style="opacity:0"/><g class="fyb-sc"><g transform="translate(369 254.5)"><path class="fyb-bl1" d="M0 0 L-13 -3.2" stroke="var(--paper)" stroke-width="1.6" stroke-linecap="round"/><path class="fyb-bl2" d="M0 0 L-13 3.2" stroke="var(--paper)" stroke-width="1.6" stroke-linecap="round"/><circle cx="-16" cy="-4" r="3" fill="none" stroke="var(--paper)" stroke-width="1.4"/><circle cx="-16" cy="4" r="3" fill="none" stroke="var(--paper)" stroke-width="1.4"/></g></g></svg>`;
    const F3 = `<svg viewBox="0 0 460 300" class="fy3" role="img" aria-label="Cognition, valued at 48 billion dollars, fights on three fronts at once while it burns cash: Anthropic’s Claude Code, OpenAI’s Codex and Cursor’s editor. Factory, valued at 5 billion dollars, is the power strip the labs plug into, wired to where a company’s software gets made; a new model just plugs in.">
    <text x="14" y="22" class="t-strong" font-size="15">Three fronts, or one power strip</text>
    <line x1="230" y1="40" x2="230" y2="290" stroke="var(--rule)" stroke-dasharray="3 5"/>
    <text x="14" y="52" font-size="12" font-weight="800" style="fill:var(--beat);letter-spacing:.1em">COGNITION · THREE FRONTS</text>
    <text x="244" y="52" font-size="12" font-weight="800" style="fill:var(--amber);letter-spacing:.1em">FACTORY · THE STRIP</text><line x1="112" y1="172" x2="50" y2="92" stroke="var(--rule)" stroke-width="1.4"/><line x1="112" y1="172" x2="174" y2="92" stroke="var(--rule)" stroke-width="1.4"/><line x1="112" y1="172" x2="112" y2="262" stroke="var(--rule)" stroke-width="1.4"/><circle cx="112" cy="172" r="38" fill="none" stroke="var(--rule)" stroke-width="3"/><circle class="fyc-fuse" cx="112" cy="172" r="38" pathLength="100" fill="none" stroke="var(--coral)" stroke-width="3" stroke-dasharray="100 100" transform="rotate(-90 112 172)"/><g class="fyc-spk"><circle cx="150" cy="172" r="3.4" fill="#fff"/><circle cx="150" cy="172" r="6" fill="var(--coral)" fill-opacity=".4"/></g><text class="fyc-raise" x="112" y="126" text-anchor="middle" font-size="9.5" font-weight="700" style="fill:var(--coral);opacity:0">raise again</text><circle cx="112" cy="172" r="29" fill="var(--ink-2)" stroke="var(--beat)" stroke-width="1.6"/><text x="112" y="170" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--paper)">Cognition</text><text x="112" y="185" text-anchor="middle" font-size="12" font-weight="900" style="fill:var(--beat)">$48B</text><g transform="translate(50 92)"><rect x="-37" y="-15" width="74" height="30" rx="5" fill="var(--ink-2)" stroke="var(--faint)" stroke-width="1.2"/><text y="-1" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--paper)">Anthropic</text><text y="10.5" text-anchor="middle" font-size="9" style="fill:var(--dim)">Claude Code</text></g><g class="fyc-k0"><path d="M0 -6 C.8 -.8 .8 -.8 6 0 C.8 .8 .8 .8 0 6 C-.8 .8 -.8 .8 -6 0 C-.8 -.8 -.8 -.8 0 -6 Z" fill="var(--coral)"/></g><g transform="translate(174 92)"><rect x="-37" y="-15" width="74" height="30" rx="5" fill="var(--ink-2)" stroke="var(--faint)" stroke-width="1.2"/><text y="-1" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--paper)">OpenAI</text><text y="10.5" text-anchor="middle" font-size="9" style="fill:var(--dim)">Codex</text></g><g class="fyc-k1"><path d="M0 -6 C.8 -.8 .8 -.8 6 0 C.8 .8 .8 .8 0 6 C-.8 .8 -.8 .8 -6 0 C-.8 -.8 -.8 -.8 0 -6 Z" fill="var(--coral)"/></g><g transform="translate(112 262)"><rect x="-37" y="-15" width="74" height="30" rx="5" fill="var(--ink-2)" stroke="var(--faint)" stroke-width="1.2"/><text y="-1" text-anchor="middle" font-size="11" font-weight="700" style="fill:var(--paper)">Cursor</text><text y="10.5" text-anchor="middle" font-size="9" style="fill:var(--dim)">the editor</text></g><g class="fyc-k2"><path d="M0 -6 C.8 -.8 .8 -.8 6 0 C.8 .8 .8 .8 0 6 C-.8 .8 -.8 .8 -6 0 C-.8 -.8 -.8 -.8 0 -6 Z" fill="var(--coral)"/></g><g class=""><g transform="translate(262 92)"><rect x="-19" y="-9" width="38" height="18" rx="4" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" font-weight="400" style="fill:var(--paper)">Claude</text></g><path class="" d="M262 101 C262 130 262 140 262 168"  stroke="var(--faint)" stroke-width="1.5" fill="none"/><g class=""><rect x="256" y="166" width="12" height="11" rx="2" fill="#cfd6e6" stroke="var(--faint)" stroke-width=".8"/><circle class="fyc-led0" cx="262" cy="171.5" r="2.2" fill="var(--amber)"/></g></g><g class=""><g transform="translate(304 92)"><rect x="-19" y="-9" width="38" height="18" rx="4" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" font-weight="400" style="fill:var(--paper)">GPT</text></g><path class="" d="M304 101 C304 130 304 140 304 168"  stroke="var(--faint)" stroke-width="1.5" fill="none"/><g class=""><rect x="298" y="166" width="12" height="11" rx="2" fill="#cfd6e6" stroke="var(--faint)" stroke-width=".8"/><circle class="fyc-led1" cx="304" cy="171.5" r="2.2" fill="var(--amber)"/></g></g><g class=""><g transform="translate(346 92)"><rect x="-19" y="-9" width="38" height="18" rx="4" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" font-weight="400" style="fill:var(--paper)">Gemini</text></g><path class="" d="M346 101 C346 130 346 140 346 168"  stroke="var(--faint)" stroke-width="1.5" fill="none"/><g class=""><rect x="340" y="166" width="12" height="11" rx="2" fill="#cfd6e6" stroke="var(--faint)" stroke-width=".8"/><circle class="fyc-led2" cx="346" cy="171.5" r="2.2" fill="var(--amber)"/></g></g><g class=""><g transform="translate(388 92)"><rect x="-19" y="-9" width="38" height="18" rx="4" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" font-weight="400" style="fill:var(--paper)">open</text></g><path class="" d="M388 101 C388 130 388 140 388 168"  stroke="var(--faint)" stroke-width="1.5" fill="none"/><g class=""><rect x="382" y="166" width="12" height="11" rx="2" fill="#cfd6e6" stroke="var(--faint)" stroke-width=".8"/><circle class="fyc-led3" cx="388" cy="171.5" r="2.2" fill="var(--amber)"/></g></g><g class="fyc-new"><g transform="translate(430 92)"><rect x="-19" y="-9" width="38" height="18" rx="4" fill="var(--ink-2)" stroke="var(--coral)" stroke-width="1.2"/><text y="3.6" text-anchor="middle" font-size="9.8" font-weight="800" style="fill:var(--coral)">new</text></g><path class="fyc-ncord" d="M430 101 C430 130 430 140 430 168" pathLength="1" stroke-dasharray="1 1" stroke="var(--faint)" stroke-width="1.5" fill="none"/><g class="fyc-plug"><rect x="424" y="166" width="12" height="11" rx="2" fill="#cfd6e6" stroke="var(--faint)" stroke-width=".8"/><circle class="fyc-led4" cx="430" cy="171.5" r="2.2" fill="var(--amber)"/></g></g><rect x="248" y="178" width="198" height="24" rx="7" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.6"/><rect x="254" y="183" width="16" height="12" rx="2.5" fill="var(--ink)" stroke="var(--rule)"/><path d="M259 186.5 V191.5 M265 186.5 V191.5" stroke="var(--faint)" stroke-width="1.6" stroke-linecap="round"/><rect x="296" y="183" width="16" height="12" rx="2.5" fill="var(--ink)" stroke="var(--rule)"/><path d="M301 186.5 V191.5 M307 186.5 V191.5" stroke="var(--faint)" stroke-width="1.6" stroke-linecap="round"/><rect x="338" y="183" width="16" height="12" rx="2.5" fill="var(--ink)" stroke="var(--rule)"/><path d="M343 186.5 V191.5 M349 186.5 V191.5" stroke="var(--faint)" stroke-width="1.6" stroke-linecap="round"/><rect x="380" y="183" width="16" height="12" rx="2.5" fill="var(--ink)" stroke="var(--rule)"/><path d="M385 186.5 V191.5 M391 186.5 V191.5" stroke="var(--faint)" stroke-width="1.6" stroke-linecap="round"/><rect x="422" y="183" width="16" height="12" rx="2.5" fill="var(--ink)" stroke="var(--rule)"/><path d="M427 186.5 V191.5 M433 186.5 V191.5" stroke="var(--faint)" stroke-width="1.6" stroke-linecap="round"/><text x="248" y="218" font-size="11" font-weight="800" style="fill:var(--amber)">Factory · $5B</text><path d="M420 202 C420 222 400 226 380 236" stroke="var(--rule)" stroke-width="2.4" fill="none"/><path class="fyc-flow" d="M420 202 C420 222 400 226 380 236" stroke="var(--amber)" stroke-width="1.6" fill="none" stroke-dasharray="3 5"/><g transform="translate(330 254)"><rect x="-84" y="-17" width="168" height="34" rx="6" fill="var(--ink-2)" stroke="var(--faint)" stroke-width="1.2"/><text y="-2" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:var(--paper)">where a company’s</text><text y="11" text-anchor="middle" font-size="10.5" font-weight="700" style="fill:var(--paper)">software gets made</text></g><circle class="fyc-click" cx="430" cy="178" r="12" fill="none" stroke="var(--coral)" stroke-width="1.6" style="opacity:0"/><text class="fyc-click" x="430" y="148" text-anchor="middle" font-size="9.5" font-weight="800" style="fill:var(--coral);opacity:0">plugs in</text></svg>`;
    return `<div class="viz" data-step="1">
      <div class="frame f1">${F1}<p class="cap">Simplified from each company’s product pages. Devin can also be started from Slack and Linear; the difference is what each company sells, the agent or the line around it.</p></div>
      <div class="frame f2">${F2}<p class="cap">Self-serve plans as each company listed them in 2026. Cognition’s burn and margin as reported by The Information, via Crypto Briefing. The task mix is illustrative.</p></div>
      <div class="frame f3">${F3}<p class="cap">Valuations from the September 2026 rounds. The three fronts are the rivals the bet names; the fuse and the strip are illustrative.</p></div>
    </div>`;
  },
  race() {
    const BERG = "M-56 0 L-78 24 L-92 68 L-74 116 L-34 150 L16 146 L64 118 L90 70 L78 24 L56 0 Z";
    const tip = h => `M-44 0 L-29 ${(-h * .52).toFixed(1)} L-13 ${(-h).toFixed(1)} L3 ${(-h * .74).toFixed(1)} L20 ${(-h * .9).toFixed(1)} L44 0 Z`;
    const berg = (id, x, c, h, rating, d) => `<g class="rb-bob" style="animation-delay:${d}s"><g transform="translate(${x} 118)">
        <g class="rb-under" id="rb-${id}"><path d="${BERG}" fill="${c}" fill-opacity=".34" stroke="${c}" stroke-width="1.4"/></g>
        <path d="${tip(h)}" fill="${c}"/><path d="M-13 ${(-h).toFixed(1)} L3 ${(-h * .74).toFixed(1)} L-2 0 L-29 ${(-h * .52).toFixed(1)} Z" fill="#fff" fill-opacity=".22"/>
        <text y="${(-h - 9).toFixed(1)}" text-anchor="middle" font-size="17" font-weight="900" style="fill:${c};font-family:var(--display)">${rating}</text>
        <g class="rb-val" id="rb-${id}-v"><text text-anchor="middle" font-size="14" font-weight="800" style="fill:${c}"></text></g>
      </g></g>`;
    const F1 = `<div class="rbcalc" data-flex>
        <div class="tk-rate rb-pick" role="group" aria-label="What’s under the water">${[["inv", "Investment"], ["comp", "Compute"], ["bots", "Robots"]].map(([k, l], i) => `<button type="button" class="tk-r rb-f${i ? "" : " on"}" data-m="${k}">${l}</button>`).join("")}</div>
        <svg viewBox="0 0 460 300" role="img" aria-label="Two icebergs, the United States and China. Above water, the best models are nearly level: ratings of 1,503 and 1,464. Below water, area to scale: private AI investment in 2025 was 285.9 billion dollars against 12.4 billion; share of the world's AI compute 72.2 percent against 9.6; industrial robots installed 34,200 against 295,000, where China leads.">
          <text x="14" y="22" class="t-strong" font-size="16">Level at the tip. Not underneath.</text>
          <text x="242" y="96" text-anchor="middle" font-size="11.5">best model’s</text><text x="242" y="110" text-anchor="middle" font-size="11.5">rating, Mar 2026</text>
          ${berg("us", 140, "var(--beat)", 64, "1,503", 0)}${berg("cn", 345, "var(--coral)", 62.3, "1,464", -1.7)}
          <rect x="-200" y="118" width="860" height="182" fill="var(--beat)" fill-opacity=".06"/>
          <path class="rb-wave" d="M-204 118 q6 -3 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0 t12 0" fill="none" stroke="var(--beat)" stroke-opacity=".7" stroke-width="1.6"/>
        </svg>
        <p class="sx-out rb-out" id="rbOut"></p>
      </div>`;
    const F2 = `<div class="rccalc">
        <p class="nc-k rc-k">How long would catching up take?</p>
        <div class="tk-rate rc-pick" role="group" aria-label="The US lead in AI compute today">${[["7.52", "Today’s US lead: 7.5×"], ["2", "If the lead were 2×"]].map(([v, l], i) => `<button type="button" class="tk-r rc-f${i ? "" : " on"}" data-r="${v}">${l}</button>`).join("")}</div>
        <label class="oc-l" for="rcRange">China’s compute grows <b id="rcN">30%</b> faster a year than America’s</label>
        <input class="oc-range rc-range" type="range" id="rcRange" min="0" max="100" step="5" value="30">
        <svg class="rc-chart" id="rcChart" viewBox="0 0 460 172" role="img" aria-label="US compute as a multiple of China's, from 2026 to 2040, for the growth gap you choose. Where the line crosses 1 times, China has caught up."></svg>
        <p class="sx-out" id="rcOut"></p>
      </div>`;
    const F3 = `<div class="rfcalc">
        <p class="nc-k rf-k">Who finds the flaw first?</p>
        <label class="oc-l" for="rfRange">The defender’s AI is <b id="rfN">1.5×</b> as strong as the attacker’s</label>
        <input class="oc-range rf-range" type="range" id="rfRange" min="0.5" max="3" step="0.25" value="1.5">
        <div class="rf-grid" id="rfGrid" aria-hidden="true">${"<i></i>".repeat(120)}</div>
        <p class="sp-leg rf-leg" aria-hidden="true"><span class="d"></span>checked by the defender <span class="a"></span>checked by the attacker</p>
        <p class="sx-out rf-out" id="rfOut" aria-live="polite"></p>
      </div>`;
    return `<div class="viz" data-step="1">
      <div class="frame f1">${F1}<p class="cap"><span class="cap-l">Area to scale below the waterline. Stanford AI Index 2026 (investment, ratings, robots); Epoch AI (compute, Q2 2026).</span><span class="cap-s">Area to scale. Stanford AI Index 2026; Epoch AI.</span></p></div>
      <div class="frame f2">${F2}<p class="cap"><span class="cap-l">Illustrative. Starts from Epoch AI’s count of the world’s AI compute (US 72.2%, China 9.6%, Q2 2026). The US took 78% of new compute in the first half of 2026, so for now the gap is widening.</span><span class="cap-s">Illustrative, from Epoch AI’s compute shares (Q2 2026).</span></p></div>
      <div class="frame f3">${F3}<p class="cap"><span class="cap-l">Illustrative: each side checks files at a speed set by its model. PHP2Shell went the defenders’ way: Wiz and Calif found it with AI, and the fix shipped on Oct 21.</span><span class="cap-s">Illustrative. PHP2Shell went the defenders’ way.</span></p></div>
    </div>`;
  },
  silicon() {
    const F1 = `<div class="slcalc">
        <p class="nc-k si-k">Patch it, or outlive it</p>
        <label class="oc-l" for="slRange">Flaw found <b id="slN">1.5 years</b> into a six-year service life</label>
        <input class="oc-range si-range" type="range" id="slRange" min="0" max="6" step="0.25" value="1.5">
        <svg class="sl-chart" id="slChart" viewBox="0 0 460 176" role="img" aria-label="Two lanes over a six-year service life. A software bug is exposed from the day it's found until a patch about ten weeks later. A silicon flaw stays exposed, with a speed tax for the workaround, until the fleet is retired."></svg>
        <p class="sx-out" id="slOut"></p>
      </div>`;
    const F2 = `<div class="bfcalc">
        <p class="nc-k si-k">Flip one bit</p>
        <p class="bf-w">One weight in an image model: <b id="bfVal">0.0127</b></p>
        <div class="bf-bits" id="bfBits" role="group" aria-label="The weight's 16 bits: 1 sign bit, 5 exponent bits, 10 fraction bits">${Array.from({ length: 16 }, (_, i) => `<button type="button" class="bf-b ${i === 0 ? "s" : i < 6 ? "e" : "m"}${i === 1 ? " hint" : ""}" data-i="${i}" aria-label="${i === 0 ? "Sign bit" : i < 6 ? `Exponent bit ${i}` : `Fraction bit ${i - 5}`}"></button>`).join("")}</div>
        <p class="bf-grp" aria-hidden="true"><span class="s">sign</span><span class="e">exponent</span><span class="m">fraction</span></p>
        <div class="bf-acc"><span class="bf-acc-l">Model accuracy</span><span class="bf-bar"><i id="bfBar"></i></span><b id="bfAcc">80%</b></div>
        <p class="sx-out bf-out" id="bfOut" aria-live="polite"></p>
      </div>`;
    const RINGS = [["Site fence", 30, 58, 268, 234, "6 4"], ["Building", 46, 80, 236, 200], ["Data hall", 62, 102, 204, 164], ["Cage", 80, 124, 168, 128, "2 3"], ["Rack", 98, 146, 132, 94], ["Server", 114, 166, 100, 62]];
    const PINS = [[1, 280, 46, "PHP2Shell", "from anywhere online", "Fix: a patch, shipped Oct 21", "var(--amber)"], [2, 264, 91, "AI-written PLC exploits", "the building’s control network", "Fix: isolate and watch it", "var(--beat)"], [3, 133, 205, "GPUHammer", "code on the same GPU", "Fix: ECC, a 3–10% tax", "var(--coral)"], [4, 160, 186, "TEE.fail", "hands on the memory bus", "Fix: keep hands off it", "var(--coral)"]];
    const F3 = `<svg viewBox="0 0 460 300" role="img" aria-label="A data center seen from above, ring inside ring: site fence, building, data hall, cage, rack, server, then the chip and its memory. PHP2Shell needed only an internet connection, and a patch fixed it. AI-written exploits for factory controllers need the building's control network. GPUHammer needs code running on the same GPU, and its fix, ECC, costs 3 to 10 percent of speed. TEE.fail needs hands on the memory bus, and the chipmakers say that's outside their threat model, so the defense is keeping people out.">
        <text x="14" y="22" class="t-strong" font-size="16">Where each attack has to stand</text>
        <text x="14" y="44" font-size="11.5">Anywhere online</text>
        ${RINGS.map(([n, x, y, w, h, dash], i) => `<g class="fp-ring" style="--d:${(i * .55).toFixed(2)}s"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${8 - i}" fill="var(--ink-2)" fill-opacity=".55" stroke="var(--rule)" stroke-width="1.4" ${dash ? `stroke-dasharray="${dash}"` : ""}/><rect class="fp-glow" x="${x}" y="${y}" width="${w}" height="${h}" rx="${8 - i}" fill="none" stroke="var(--amber)" stroke-width="2.4"/><text x="${x + 8}" y="${y + 15}" font-size="11">${n}</text></g>`).join("")}
        <rect x="122" y="192" width="22" height="22" rx="2" fill="#11263c" stroke="var(--violet)" stroke-width="1.2"/><path d="M126 192 v-3 M131 192 v-3 M136 192 v-3 M140 192 v-3 M126 214 v3 M131 214 v3 M136 214 v3 M140 214 v3" stroke="var(--violet)" stroke-opacity=".6"/>
        ${[0, 1, 2, 3].map(k => `<rect x="${178 + k * 7}" y="${190 + k % 2}" width="4.5" height="26" rx="1" fill="var(--ink-3)" stroke="var(--violet)" stroke-opacity=".6" stroke-width=".7"/>`).join("")}
        <path class="fp-bus" d="M145 203 H177" stroke="var(--coral)" stroke-width="2" stroke-dasharray="2 2"/>
        ${PINS.map(([n, x, y, , , , c], i) => `<g class="fp-pin" style="--d:${(.4 + i * .35).toFixed(2)}s"><circle cx="${x}" cy="${y}" r="8.5" fill="${c}" stroke="var(--ink)" stroke-width="1.5"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="11" font-weight="900" style="fill:var(--ink)">${n}</text></g>`).join("")}
        ${PINS.map(([n, , , t, a, f, c], i) => { const y = 74 + i * 56; return `<g class="fp-key" style="--d:${(.4 + i * .35).toFixed(2)}s"><circle cx="318" cy="${y - 4}" r="8" fill="${c}"/><text x="318" y="${y}" text-anchor="middle" font-size="10.5" font-weight="900" style="fill:var(--ink)">${n}</text><text x="332" y="${y}" font-size="12.5" class="t-strong">${t}</text><text x="332" y="${y + 15}" font-size="11.5">${a}</text><text x="332" y="${y + 30}" font-size="11.5" style="fill:${c}">${f}</text></g>`; }).join("")}
      </svg>`;
    return `<div class="viz" data-step="1">
      <div class="frame f1">${F1}<p class="cap"><span class="cap-l">Illustrative: a six-year service life, about how long hyperscalers depreciate servers. PHP2Shell went from first report to patch in about ten weeks. GPUHammer hit Nvidia’s A6000 almost five years after it launched.</span><span class="cap-s">Illustrative: a six-year service life.</span></p></div>
      <div class="frame f2">${F2}<p class="cap"><span class="cap-l">A half-precision (FP16) weight. Flipping the exponent’s top bit multiplies it by 65,536. GPUHammer (2025) did this through the memory of an Nvidia A6000: ResNet-50 fell from 80% to 0.08% accuracy.</span><span class="cap-s">FP16 weight. GPUHammer (2025): 80% → 0.08% accuracy.</span></p></div>
      <div class="frame f3">${F3}<p class="cap">The closer an attack gets to the chip, the fewer people can reach it, and the less software can do about it. Intel and AMD say physical attacks are outside their threat model.</p></div>
    </div>`;
  },
  paycheck() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  contracts() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  light() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  cuda() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  circular() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  robots() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  physical() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  ledger() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  asic() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  bias() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  health() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  aging() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; },
  terafab() { return `<div class="viz" data-step="1"><div class="frame f1"></div><div class="frame f2"></div><div class="frame f3"></div></div>`; }
});
Object.assign(VIZ_INIT, {
  quantum(root) {
    const r = $("#quRange", root), svg = $("#quChart", root);
    if (!r || !svg) return;
    $(".qu-bar i", root).style.width = "31.2%";
    const P = t => Math.exp(-t / 10), X = t => 40 + t * 13.6, Y = p => 116 - p * 100;
    const curve = Array.from({ length: 61 }, (_, i) => `${X(i / 2).toFixed(1)},${Y(P(i / 2)).toFixed(1)}`).join(" ");
    const base = `<line class="ax" x1="40" y1="116" x2="448" y2="116"/>` +
      [0, 50, 100].map(v => `<text x="34" y="${Y(v / 100) + 4}" text-anchor="end" font-size="11">${v}%</text>`).join("") +
      [0, 10, 20, 30].map(t => `<text x="${X(t)}" y="132" text-anchor="middle" font-size="11">${t} min</text>`).join("") +
      `<polygon points="40,116 ${curve} ${X(30)},116" fill="rgba(244,151,122,.14)"/><polyline points="${curve}" fill="none" stroke="var(--coral)" stroke-width="2.4"/>` +
      `<line x1="${X(10)}" y1="14" x2="${X(10)}" y2="116" stroke="var(--violet)" stroke-dasharray="3 3" opacity=".6"/><text x="${X(10) + 4}" y="24" font-size="10.5" style="fill:var(--violet)">avg. block: 10 min</text>`;
    const upd = () => {
      const t = +r.value, p = P(t);
      $("#quT", root).textContent = `${t} minute${t > 1 ? "s" : ""}`;
      svg.innerHTML = base + `<line x1="${X(t)}" y1="${Y(p)}" x2="${X(t)}" y2="116" stroke="var(--paper)" stroke-opacity=".5"/><circle cx="${X(t)}" cy="${Y(p)}" r="6" fill="var(--coral)" stroke="var(--ink)" stroke-width="2"/>`;
      $("#quOut", root).innerHTML = `<b class="${p > .2 ? "dn" : "up"}">${Math.round(p * 100)}%</b><span>chance the thief breaks your key before your transaction confirms.</span>`;
    };
    r.addEventListener("input", upd);
    upd();
  },
  factory(root) {
    const r = $("#faRange", root);
    if (!r) return;
    let speed = 10;
    const cells = $$("#faGrid i", root), MAX = 5e8;
    const big = v => (v >= 1e9 ? `${(v / 1e9).toFixed(v >= 1e10 ? 0 : 1)} billion` : v >= 1e6 ? `${(v / 1e6).toFixed(v >= 1e7 ? 0 : 1).replace(/\.0$/, "")} million` : `${Math.round(v / 1e3).toLocaleString("en-US")},000`);
    const upd = () => {
      const n = Math.round(Math.pow(10, +r.value)), e = n * speed;
      $("#faN", root).textContent = n.toLocaleString("en-US");
      const lit = Math.min(100, Math.ceil(e / MAX * 100 - 1e-9));
      cells.forEach((c, i) => { c.classList.toggle("a", i < lit); c.classList.toggle("nobel", i === Math.round(5e7 / MAX * 100) - 1); });
      $("#faOut", root).innerHTML = `<b>${big(e)}</b><span>full-time experts’ worth of work${e >= 5e7 ? `, past Amodei’s “50 million”` : `, ${Math.round(e / 5e7 * 100) || "<1"}% of Amodei’s “50 million”`}.</span>`;
    };
    $$(".fa-s", root).forEach(b => b.addEventListener("click", () => {
      $$(".fa-s", root).forEach(x => x.classList.toggle("on", x === b));
      speed = +b.dataset.s; upd();
    }));
    r.addEventListener("input", upd);
    upd();
  },
  chipnames(root) {
    const name = $("#cnName", root);
    if (!name) return;
    const D = {
      "T4": { parts: [["T", "Turing (2018), after Alan Turing"], ["4", "the small, low-power tier"]], arch: "Turing (2018)",
        wb: "for <u>low-power</u> &amp; <u>low-traffic</u> inference", aside: "70 W on a small PCIe card, still common for light serving", mem: [16, "GDDR6"], bw: .32, one: 1, oneT: "alone" },
      "A100": { parts: [["A", "Ampere (2020), after André-Marie Ampère"], ["100", "the flagship tier"]], arch: "Ampere (2020)",
        wb: "the <u>flagship</u> chip behind early ChatGPT-era training", aside: "the H100’s predecessor", mem: [80, "HBM2e"], bw: 2.04, one: 8, oneT: "on a board" },
      "L40S": { parts: [["L", "Ada Lovelace (2022), after Ada Lovelace"], ["40", "the mid tier, for graphics and inference"], ["S", "a boosted version of the L40"]], arch: "Lovelace (2022)",
        wb: "<u>mid-tier</u> graphics &amp; inference, a boosted L40", aside: "no NVLink, so it can’t scale up like an H100", mem: [48, "GDDR6"], bw: .86, one: 1, oneT: "no NVLink" },
      "H100": { parts: [["H", "Hopper (2022), after Grace Hopper"], ["100", "the flagship tier"]], arch: "Hopper (2022)",
        wb: "the <u>flagship</u> for deep learning: training + inference", aside: "the 2023–24 workhorse: Meta trained Llama 3 on two 24,576-GPU H100 clusters", mem: [80, "HBM3"], bw: 3.35, one: 8, oneT: "on a board" },
      "H200": { parts: [["H", "still Hopper: the same chip"], ["200", "the refresh, with more and faster memory"]], arch: "Hopper (2023)",
        wb: "<u>faster memory</u>, same chip", aside: "80 → 141 GB and 3.35 → 4.8 TB/s, via HBM3e", mem: [141, "HBM3e"], bw: 4.8, one: 8, oneT: "on a board" },
      "B200": { parts: [["B", "Blackwell (2024), after David Blackwell"], ["200", "the flagship: two dies in one package"]], arch: "Blackwell (2024)",
        wb: "the <u>flagship</u>, with 2 dies in 1 package", x: ["2.5×", "H100’s FP8 compute"], aside: "208 billion transistors, vs 80 billion on an H100", mem: [192, "HBM3e"], bw: 8, one: 8, oneT: "on a board" },
      "GB200 NVL72": { parts: [["G", "a Grace CPU, one for every two GPUs"], ["B200", "Blackwell GPUs"], ["NVL72", "72 GPUs on one NVLink network: a rack that works as one"]], arch: "Grace Blackwell (2024)",
        wb: "72 Blackwell GPUs + 36 Grace CPUs in <u>one rack</u>", x: ["30×", "faster LLM inference than H100"], aside: "] rack-scale super LLM computer", mem: [186, "HBM3e"], bw: 8, one: 72, oneT: "one rack",
        chip: ["Grace Blackwell superchip", "Grace", "CPU", "Blackwell", "186 GB HBM3e", "NVLink-C2C", ""] },
      "B300": { parts: [["B", "still Blackwell"], ["300", "Blackwell Ultra, the mid-cycle upgrade"]], arch: "Blackwell Ultra (2025)",
        wb: "for <u>reasoning models</u> &amp; agentic pipelines", x: ["+50%", "memory and FP4 compute over B200"], aside: "Blackwell Ultra, the mid-cycle bump", mem: [288, "HBM3e"], bw: 8, one: 8, oneT: "on a board" },
      "Vera Rubin NVL72": { parts: [["Vera", "the Vera CPU, which replaces Grace"], ["Rubin", "Rubin GPUs (2026), after astronomer Vera Rubin"], ["NVL72", "72 Rubin GPUs and 36 Vera CPUs per rack"]], arch: "Vera Rubin (2026)",
        wb: "72 Rubin GPUs + 36 Vera CPUs as <u>one machine</u>", x: ["10×", "tokens per megawatt vs GB200"], aside: "] agentic-AI supercomputer, at a tenth the cost per token", mem: [288, "HBM4"], bw: 22, one: 72, oneT: "one rack",
        chip: ["Vera Rubin superchip", "Vera", "CPU · 88 cores", "Rubin", "288 GB HBM4", "NVLink-C2C", "1.8 TB/s"] },
      "TPU v1": { tpu: 1, parts: [["TPU", "Tensor Processing Unit: Google’s own AI chip"], ["v1", "the first generation"]], arch: "Google (2015)",
        wb: "ran models <u>inside Google only</u>", aside: "no training yet; v2 added it", mem: [8, "DDR3"], bw: .034, one: 1, oneT: "one chip" },
      "TPU v2": { tpu: 1, parts: [["TPU", "Tensor Processing Unit"], ["v2", "the second generation"]], arch: "Google (2017)",
        wb: "added <u>training</u> and <u>bfloat16</u>, the number format now used across AI", aside: "the first TPU pods, 256 chips each", mem: [16, "HBM"], bw: .6, one: 256, oneT: "a pod" },
      "TPU v4": { tpu: 1, parts: [["TPU", "Tensor Processing Unit"], ["v4", "the fourth generation"]], arch: "Google (2021)",
        wb: "linked <u>4,096 chips</u> in one pod", aside: "16× the v2 pod", mem: [32, "HBM"], bw: 1.2, one: 4096, oneT: "a pod" },
      "TPU v5p": { tpu: 1, gap: [" ", "", ""], parts: [["TPU", "Tensor Processing Unit"], ["v5", "the fifth generation"], ["p", "the big-pod version; v5e is the cost-efficient one"]], arch: "Google (2023)",
        wb: "the <u>big-pod</u> fifth generation", aside: "95 GB per chip, 8,960 chips per pod", mem: [95, "HBM"], bw: 2.77, one: 8960, oneT: "a pod" },
      "TPU v6e Trillium": { tpu: 1, gap: ["", " ", ""], parts: [["v6", "the sixth generation"], ["e", "the cost-efficient version"], ["Trillium", "the first TPU with a name: a flower"]], arch: "Google (2024)",
        wb: "the first <u>named</u> TPU, built to be cheap", aside: "small pods: 256 chips", mem: [32, "HBM"], bw: 1.64, one: 256, oneT: "a pod" },
      "TPU7x Ironwood": { tpu: 1, parts: [["TPU7x", "the seventh generation"], ["Ironwood", "named for a tree"]], arch: "Google (2025)",
        wb: "<u>192 GB</u> per chip, <u>9,216 chips</u> per pod", aside: "unveiled April 2025; generally available April 2026", mem: [192, "HBM"], bw: 7.37, one: 9216, oneT: "a pod" },
      "TPU 8t": { tpu: 1, gap: [" ", "", ""], parts: [["TPU", "Tensor Processing Unit"], ["8", "the eighth generation, split in two"], ["t", "training"]], arch: "Google (2026)",
        wb: "built to <u>train</u> frontier models", aside: "announced April 2026, due later in 2026", mem: [216, "HBM3e"], bw: 6.53, one: 9600, oneT: "a superpod" },
      "TPU 8i": { tpu: 1, gap: [" ", "", ""], parts: [["TPU", "Tensor Processing Unit"], ["8", "the eighth generation, split in two"], ["i", "inference"]], arch: "Google (2026)",
        wb: "built to <u>serve</u> models and agents", aside: "288 GB of HBM plus 384 MB of on-chip SRAM", mem: [288, "HBM3e"], bw: 8.6, one: 1152, oneT: "a pod" }
    };
    const COLORS = ["var(--beat)", "var(--amber)", "var(--coral)"];
    const chip = ([t, cpu, cpuS, gpu, gpuS, link, linkS]) => `<svg viewBox="0 0 160 132"><text x="80" y="10" class="sk-t">${t}</text>
      <path class="sk-l" pathLength="40" d="M64 50 C62 62 42 70 40 84 M96 50 C98 62 118 70 120 84"/>
      <rect class="sk-c" x="48" y="20" width="64" height="30" rx="3"/><text x="80" y="33" class="sk-b">${cpu}</text><text x="80" y="44" class="sk-s">${cpuS}</text>
      ${[6, 90].map(x => `<rect class="sk-g" x="${x}" y="84" width="64" height="34" rx="3"/><text x="${x + 32}" y="99" class="sk-b">${gpu}</text><text x="${x + 32}" y="111" class="sk-s">${gpuS}</text>`).join("")}
      <text x="80" y="67" class="sk-s sk-k">${link}</text>${linkS ? `<text x="80" y="77" class="sk-s sk-k">${linkS}</text>` : ""}</svg>`;
    const wb = $("#cnWb", root), cells = $$("#cnDom b", root);
    let t0 = 0;
    const show = p => {
      const d = D[p];
      name.innerHTML = d.parts.map(([s], i) => `<span style="--c:${COLORS[i]}">${s}</span>` + (i < d.parts.length - 1 ? (d.gap ? d.gap[i] : p.includes(" ") ? " " : "") : "")).join("");
      $("#cnParts", root).innerHTML = d.parts.map(([s, x], i) => `<li style="--c:${COLORS[i]}"><b>${s}</b><span>${x}</span></li>`).join("");
      $("#cnWbT", root).innerHTML = `<b>${p}:</b> <span class="cn-arch">${d.arch}</span> ${d.wb}`;
      $(".cn-wb-k", root).textContent = d.tpu ? "The short version" : "From my whiteboard";
      const br = d.aside.startsWith("] "), wa = $("#cnWbA", root);
      wa.textContent = br ? d.aside.slice(2) : d.aside;
      wa.classList.toggle("br", br);
      $("#cnX b", root).textContent = d.x ? d.x[0] : "";
      $("#cnX span", root).textContent = d.x ? d.x[1] : "";
      $("#cnChip", root).innerHTML = d.chip ? chip(d.chip) : "";
      wb.classList.toggle("has-x", !!d.x);
      wb.classList.toggle("has-chip", !!d.chip);
      wb.classList.remove("write"); void wb.offsetWidth; wb.classList.add("write");
      $("#cnMemB", root).style.width = (d.mem[0] / 288 * 100).toFixed(1) + "%";
      $("#cnMemV", root).innerHTML = `${d.mem[0]} GB <small>${d.mem[1]}</small>`;
      $("#cnBwB", root).style.width = (d.bw / 22 * 100).toFixed(1) + "%";
      $("#cnBwV", root).innerHTML = `${d.bw < .1 ? d.bw.toFixed(3) : d.bw < 1 ? d.bw.toFixed(2) : d.bw} TB/s`;
      $("#cnDomV", root).innerHTML = `${d.one.toLocaleString("en-US")} <small>${d.oneT}</small>`;
      $("#cnLogB", root).style.width = (Math.log10(Math.max(1, d.one)) / 4 * 100).toFixed(1) + "%";
      const now = ++t0;
      cells.forEach((c, i) => c.classList.toggle("on", i < d.one));
      cells.forEach((c, i) => { c.style.transitionDelay = now > 1 ? `${Math.min(i, d.one) * 6}ms` : "0ms"; });
    };
    const pickChip = b => {
      $$(".cn-picks .cn-p", root).forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); });
      show(b.dataset.p);
    };
    $$(".cn-picks .cn-p", root).forEach(b => b.addEventListener("click", () => pickChip(b)));
    const cn = $(".cn", root);
    $$(".cn-f", root).forEach(b => b.addEventListener("click", () => {
      cn.dataset.f = b.dataset.f;
      $$(".cn-f", root).forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); });
      $$(".cn-u", root).forEach(u => (u.textContent = b.dataset.f === "tpu" ? "chip" : "GPU"));
      pickChip($(`.cn-p[data-p="${b.dataset.f === "tpu" ? "TPU7x Ironwood" : "GB200 NVL72"}"]`, root));
    }));
    show("GB200 NVL72");
    const pkg = (dies, hbm, opt = {}) => {
      const W = dies === 2 ? 64 : 44, x0 = 60 - W / 2, die = dies === 2 ? [0, 1].map(k => `<rect x="${x0 + k * 33}" y="34" width="31" height="52" rx="2" class="na-die"/>`).join("") : `<rect x="${x0}" y="34" width="${W}" height="52" rx="2" class="na-die${opt.tpu ? " tpu" : ""}"/>`;
      const side = n => Array.from({ length: n }, (_, k) => k);
      const stacks = hbm ? [-1, 1].map(sd => side(hbm / 2).map(k => { const h = 52 / (hbm / 2) - 3, x = sd < 0 ? x0 - 18 : x0 + W + 4, y = 34 + k * (h + 3); const off = opt.dark && sd > 0 && k === hbm / 2 - 1; return `<rect x="${x}" y="${y.toFixed(1)}" width="14" height="${h.toFixed(1)}" rx="1.5" class="na-hbm${off ? " off" : ""}${opt.tall ? " tall" : ""}"/>`; }).join("")).join("") : `<rect x="${x0 - 18}" y="34" width="14" height="52" rx="2" class="na-band"/><rect x="${x0 + W + 4}" y="34" width="14" height="52" rx="2" class="na-band"/>`;
      return `<svg viewBox="0 0 120 120"><rect x="8" y="16" width="104" height="88" rx="5" class="na-sub"/><rect x="${x0 - 22}" y="28" width="${W + 44}" height="64" rx="3" class="na-int"/>${stacks}${die}${opt.sram ? `<rect x="${x0 + 8}" y="70" width="${W - 16}" height="9" rx="1" class="na-sram"/>` : ""}</svg>`;
    };
    const rack = gpu => `<svg viewBox="0 0 120 120"><rect x="34" y="4" width="52" height="112" rx="3" class="na-rack"/>${Array.from({ length: 27 }, (_, k) => { const sw = k >= 10 && k < 19; return `<rect x="38" y="${7 + k * 4}" width="44" height="3" rx=".6" class="${sw ? "na-sw" : "na-ct " + gpu}"/>`; }).join("")}</svg>`;
    const LABEL = [
      ["H100", 80, 3.35, 8, pkg(1, 6, { dark: 1 }), "1 die · 6 HBM3 sites, 5 in use"],
      ["B200", 192, 8, 8, pkg(2, 8), "2 dies · 8 HBM3e stacks"],
      ["GB200 NVL72", 186, 8, 72, rack(""), "18 compute trays · 9 NVLink switch trays"],
      ["B300", 288, 8, 8, pkg(2, 8, { tall: 1 }), "2 dies · 8 taller HBM3e stacks"],
      ["Vera Rubin NVL72", 288, 22, 72, rack("rubin"), "72 Rubin GPUs, 36 Vera CPUs, one rack"],
      ["TPU v5p", 95, 2.77, 8960, pkg(1, 0, { tpu: 1 }), "one TPU, HBM alongside (schematic)"],
      ["Ironwood", 192, 7.37, 9216, pkg(2, 8), "2 compute dies · 8 HBM3e stacks"],
      ["TPU 8t", 216, 6.53, 9600, pkg(1, 0, { tpu: 1 }), "built to train (schematic)"],
      ["TPU 8i", 288, 8.6, 1152, pkg(1, 0, { tpu: 1, sram: 1 }), "384 MB of on-chip SRAM (schematic)"]
    ];
    const facts = i => {
      const [n, gb, bw, one, art, what] = LABEL[i];
      $("#nfName", root).textContent = n; $("#nfM", root).textContent = `${gb} GB`; $("#nfB", root).textContent = `${bw} TB/s`; $("#nfO", root).textContent = one.toLocaleString("en-US");
      $("#nfArt", root).innerHTML = art; $("#nfWhat", root).textContent = what;
      $$(".nf-pick .cn-p", root).forEach(b => { b.classList.toggle("on", +b.dataset.i === i); b.setAttribute("aria-pressed", String(+b.dataset.i === i)); });
    };
    $$(".nf-pick .cn-p", root).forEach(b => b.addEventListener("click", () => facts(+b.dataset.i)));
    facts(3);
  },
  race(root) {
    const viz = $(".viz", root);
    if (!$("#rbOut", root)) return;
    const shown = n => viz && viz.isConnected && viz.dataset.step === String(n) && !document.documentElement.classList.contains("paused");
    const M = {
      inv: ["Private AI investment, 2025", 285.9, 12.4, v => `$${v}B`, " China’s figure likely misses state guidance funds.", "investment: US leads"],
      comp: ["Share of the world’s AI compute", 72.2, 9.6, v => `${v}%`, "", "compute: US leads"],
      bots: ["Industrial robots installed in a year", 34.2, 295, v => `${v}K`, " China leads where AI meets the factory floor.", "robots: China leads"]
    };
    const setBerg = (id, s, txt) => {
      $(`#rb-${id}`, root).style.transform = `scale(${s.toFixed(3)})`;
      const v = $(`#rb-${id}-v`, root);
      v.style.transform = `translateY(${(150 * s + 20).toFixed(1)}px)`;
      $("text", v).textContent = txt;
    };
    let m = "inv", picked = false;
    const show = k => {
      m = k;
      const [l, us, cn, f, note, sh] = M[k], big = Math.max(us, cn), lead = us >= cn;
      setBerg("us", Math.sqrt(us / big), `US ${f(us)}`);
      setBerg("cn", Math.sqrt(cn / big), `China ${f(cn)}`);
      const x = big / Math.min(us, cn);
      $("#rbOut", root).innerHTML = `<b class="${lead ? "up" : "dn"}">${x.toFixed(x < 10 ? 1 : 0)}×</b><span>${l}: ${lead ? "the US" : "China"} leads.${note}</span><span class="s-m">${sh}</span>`;
      $$(".rb-f", root).forEach(b => b.classList.toggle("on", b.dataset.m === k));
    };
    $$(".rb-f", root).forEach(b => b.addEventListener("click", () => { picked = true; show(b.dataset.m); }));
    show("inv");
    const order = ["inv", "comp", "bots"];
    const cyc = setInterval(() => {
      if (!viz.isConnected) return clearInterval(cyc);
      if (!picked && shown(1)) show(order[(order.indexOf(m) + 1) % 3]);
    }, 4200);
    const r = $("#rcRange", root);
    let R0 = 7.52;
    const X = t => 46 + t * (400 / 14), Y = v => 16 + (3 - Math.log2(v)) * 34;
    const draw = () => {
      const g = +r.value / 100;
      $("#rcN", root).textContent = `${r.value}%`;
      const pts = [];
      for (let t = 0; t <= 14.001; t += .25) { const v = R0 / Math.pow(1 + g, t); if (v < .5) break; pts.push(`${X(t).toFixed(1)},${Y(v).toFixed(1)}`); }
      const cross = g > 0 ? Math.log(R0) / Math.log(1 + g) : Infinity;
      const in30 = R0 / Math.pow(1 + g, 4);
      $("#rcChart", root).innerHTML =
        `<rect x="46" y="${Y(1)}" width="400" height="${(Y(.5) - Y(1)).toFixed(1)}" fill="var(--coral)" fill-opacity=".08"/>` +
        [8, 4, 2, 1, .5].map(v => `<line class="gridl" x1="46" y1="${Y(v)}" x2="446" y2="${Y(v)}"/><text x="38" y="${Y(v) + 4}" text-anchor="end" font-size="11">${v === .5 ? "½" : v}×</text>`).join("") +
        `<line x1="46" y1="${Y(1)}" x2="446" y2="${Y(1)}" stroke="var(--coral)" stroke-width="1.4" stroke-dasharray="4 3"/>` +
        `<text x="442" y="${Y(1) - 6}" text-anchor="end" font-size="11" style="fill:var(--coral)">parity</text><text x="442" y="${Y(.5) - 6}" text-anchor="end" font-size="11" style="fill:var(--coral)">China ahead</text>` +
        [2026, 2030, 2035, 2040].map(y => `<text x="${X(y - 2026).toFixed(1)}" y="168" text-anchor="middle" font-size="11">${y}</text>`).join("") +
        `<polyline points="${pts.join(" ")}" fill="none" stroke="var(--beat)" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>` +
        `<circle cx="${X(0)}" cy="${Y(R0).toFixed(1)}" r="4.5" fill="var(--beat)"/><text x="${X(0) + 9}" y="${(Y(R0) - 7).toFixed(1)}" font-size="11.5" class="t-strong">US: ${R0 === 2 ? "2" : "7.5"}× China’s compute</text>` +
        (cross <= 14 ? `<circle cx="${X(cross).toFixed(1)}" cy="${Y(1)}" r="6" fill="var(--ink)" stroke="var(--coral)" stroke-width="2.4"/><text x="${Math.min(X(cross), 400).toFixed(1)}" y="${Y(1) + 20}" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--coral)">${Math.round(2026 + cross)}</text>` : "");
      $("#rcOut", root).innerHTML = g === 0
        ? `<b class="up">Never</b><span>At the same growth rate the ratio holds, and the gap in chips widens every year.</span><span class="s-m">the gap holds</span>`
        : `<b class="${cross > 8 ? "up" : "dn"}">${cross.toFixed(cross < 10 ? 1 : 0)} years</b><span class="s-m">to catch up, ~${Math.round(2026 + cross)}</span><span>to catch up, around ${Math.round(2026 + cross)}. ${in30 >= 1 ? `In 2030 the US still has ${in30.toFixed(1)}× China’s compute.` : "China is ahead before 2030."}</span>`;
    };
    $$(".rc-f", root).forEach(b => b.addEventListener("click", () => { $$(".rc-f", root).forEach(x => x.classList.toggle("on", x === b)); R0 = +b.dataset.r; draw(); }));
    r.addEventListener("input", draw);
    draw();
    const fr = $("#rfRange", root), cells = $$("#rfGrid i", root), N = cells.length;
    const shuffle = () => { const a = [...Array(N).keys()]; for (let i = N - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
    let race = null, tally = { d: 0, a: 0 }, last = 0;
    const odds = s => Math.round(s / (1 + s) * 100);
    const reset = () => {
      cells.forEach(c => (c.className = ""));
      race = { od: shuffle(), oa: shuffle(), id: 0, ia: 0, cd: 0, ca: 0, flaw: Math.floor(Math.random() * N), done: 0, wait: 0 };
    };
    const label = () => {
      const s = +fr.value;
      $("#rfN", root).textContent = `${s}×`;
      return `With ${s === 1 ? "equal models" : s > 1 ? `a ${s}× stronger model` : `a weaker model (${s}×)`}, the defender finds it first about ${odds(s)}% of the time.`;
    };
    const out = msg => { $("#rfOut", root).innerHTML = `${msg}<span>${label()} Tally: defender ${tally.d}, attacker ${tally.a}.</span><span class="s-m">defender wins ~${odds(+fr.value)}%</span>`; };
    fr.addEventListener("input", () => { tally = { d: 0, a: 0 }; reset(); out(`<b>Scanning…</b>`); });
    reset(); out(`<b>Scanning…</b>`);
    const tick = now => {
      if (!viz.isConnected) return;
      requestAnimationFrame(tick);
      const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
      if (!shown(3)) return;
      if (race.done) { race.wait += dt; if (race.wait > 2.4) { reset(); out(`<b>Scanning…</b>`); } return; }
      const base = 7, rate = { d: base * +fr.value, a: base };
      for (const side of ["d", "a"]) {
        race["c" + side] += dt * rate[side];
        while (race["c" + side] >= 1 && !race.done) {
          race["c" + side] -= 1;
          const k = race["o" + side][race["i" + side]++];
          if (k === undefined) break;
          cells[k].classList.add(side);
          if (k === race.flaw) {
            race.done = 1; tally[side]++;
            cells[k].classList.add("flaw", side === "d" ? "win-d" : "win-a");
            out(side === "d" ? `<b class="up">Defender first</b><span>Patched before anyone could use it.</span>` : `<b class="dn">Attacker first</b><span>Exploited before the fix.</span>`);
          }
        }
      }
    };
    requestAnimationFrame(tick);
  },
  silicon(root) {
    if (!$("#slRange", root)) return;
    const r = $("#slRange", root);
    const X = t => 122 + t * 52;
    const draw = () => {
      const f = +r.value, p = Math.min(6, f + .2);
      $("#slN", root).textContent = `${f % 1 ? f.toFixed(f * 4 % 2 ? 2 : 1) : f} year${f === 1 ? "" : "s"}`;
      const lane = (y, l) => `<text x="12" y="${y + 13}" font-size="12.5" class="t-strong">${l}</text><rect x="${X(0)}" y="${y}" width="${X(6) - X(0)}" height="18" rx="3" fill="var(--ink-3)"/>`;
      $("#slChart", root).innerHTML = `<defs><pattern id="slHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="var(--coral)" fill-opacity=".55"/><line x1="0" y1="0" x2="0" y2="6" stroke="var(--ink)" stroke-opacity=".55" stroke-width="2"/></pattern></defs>` +
        lane(26, "Software bug") + lane(92, "Silicon flaw") +
        (f < 6 ? `<rect x="${X(f)}" y="26" width="${(X(p) - X(f)).toFixed(1)}" height="18" fill="var(--coral)"/>` + (p < 6 ? `<rect x="${X(p)}" y="26" width="${(X(6) - X(p)).toFixed(1)}" height="18" fill="var(--amber)" fill-opacity=".45"/><text x="${(X(p) + 6).toFixed(1)}" y="39" font-size="11" font-weight="800" style="fill:var(--ink)">${X(6) - X(p) > 70 ? "patched" : ""}</text>` : "") +
          `<rect x="${X(f)}" y="92" width="${(X(6) - X(f)).toFixed(1)}" height="18" fill="url(#slHatch)"/>` + (X(6) - X(f) > 112 ? `<text x="${(X(f) + 6).toFixed(1)}" y="105" font-size="11" font-weight="800" style="fill:var(--paper)">exposed, paying the tax</text>` : "") : "") +
        `<line x1="${X(f)}" y1="14" x2="${X(f)}" y2="118" stroke="var(--coral)" stroke-width="1.6" stroke-dasharray="3 3"/><text x="${Math.min(Math.max(X(f), X(0) + 30), X(6) - 30)}" y="11" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--coral)">flaw found</text>` +
        `<text x="${X(6) + 2}" y="70" text-anchor="end" font-size="11" style="fill:var(--amber)">retire, replace ↻</text>` +
        [0, 1, 2, 3, 4, 5, 6].map(t => `<line x1="${X(t)}" y1="122" x2="${X(t)}" y2="126" stroke="var(--rule)"/><text x="${X(t)}" y="139" text-anchor="middle" font-size="11">${t ? `yr ${t}` : "deploy"}</text>`).join("") +
        `<path d="M${X(4.75)} 150 l-4 7 h8 z" fill="var(--violet)"/><text x="${X(4.75) - 8}" y="170" text-anchor="end" font-size="11" style="fill:var(--violet)">GPUHammer hit the A6000 ~4.75 years after it launched</text>`;
      $("#slOut", root).innerHTML = f >= 6
        ? `<b class="up">0 years</b><span>Found at retirement: the fleet outlived it.</span><span class="s-m">outlived</span>`
        : `<b class="dn">${(6 - f).toFixed(6 - f < 1 ? 2 : (6 - f) % 1 ? 2 : 0).replace(/\.?0+$/, "")} years</b><span>with the flaw in every chip. The software bug was patched in about ten weeks.</span><span class="s-m">with the flaw in every chip</span>`;
    };
    r.addEventListener("input", draw);
    draw();
    const ORIG = [0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 1];
    let bits = [...ORIG];
    const btns = $$(".bf-b", root);
    const val = b => {
      const s = b[0] ? -1 : 1, e = parseInt(b.slice(1, 6).join(""), 2), m = parseInt(b.slice(6).join(""), 2);
      if (e === 31) return m ? NaN : s * Infinity;
      return e === 0 ? s * Math.pow(2, -14) * (m / 1024) : s * Math.pow(2, e - 15) * (1 + m / 1024);
    };
    const v0 = val(ORIG);
    const fmt = v => !isFinite(v) ? (isNaN(v) ? "NaN" : v > 0 ? "∞" : "−∞") : Math.abs(v) >= 100 ? Math.round(v).toLocaleString("en-US") : Math.abs(v) >= 1 ? v.toFixed(2) : v.toPrecision(3);
    const upd = () => {
      btns.forEach((b, i) => { b.textContent = bits[i]; b.classList.toggle("flip", bits[i] !== ORIG[i]); });
      const v = val(bits), k = Math.abs(v / v0), changed = bits.some((b, i) => b !== ORIG[i]);
      const onlyMsb = changed && bits.every((b, i) => (i === 1 ? b !== ORIG[i] : b === ORIG[i]));
      const broke = !isFinite(v) || k >= 256;
      $("#bfVal", root).textContent = fmt(v);
      $("#bfVal", root).classList.toggle("bad", broke);
      const acc = broke ? (onlyMsb ? .08 : 0) : 80;
      $("#bfBar", root).style.width = `${Math.max(acc / 80 * 100, .6)}%`;
      $("#bfBar", root).classList.toggle("bad", broke);
      $("#bfAcc", root).textContent = broke ? (onlyMsb ? "0.08%" : "~0%") : changed ? "~80%" : "80%";
      $("#bfOut", root).innerHTML = !changed ? `<b>Tap a bit.</b><span>Try the first exponent bit.</span><span class="s-m">try the first exponent bit</span>`
        : onlyMsb ? `<b class="dn">×65,536</b><span>One flipped bit turned 0.0127 into ${fmt(v)}. That’s the GPUHammer flip: ResNet-50 fell to 0.08% accuracy.</span><span class="s-m">0.0127 → ${fmt(v)}</span>`
        : broke ? `<b class="dn">×${k >= 1e6 || !isFinite(k) ? "∞" : Math.round(k).toLocaleString("en-US")}</b><span>The weight blows up, and with it the model.</span>`
        : `<b>×${k < 10 ? k.toFixed(k < 1 ? 3 : 2).replace(/\.?0+$/, "") : Math.round(k)}</b><span>A nudge the model can mostly absorb. The danger is the top of the exponent.</span>`;
    };
    btns.forEach((b, i) => b.addEventListener("click", () => { bits[i] ^= 1; btns[1].classList.remove("hint"); upd(); }));
    upd();
  },
  neocloud(root) {
    const r = $("#ncRange", root);
    if (!r) return;
    const RATES = [["AWS, on demand", 6.88, "var(--coral)", "AWS"], ["Nebius, Oct 2026", 4.50, "var(--violet)", "Nebius"], ["Neocloud average", 3.06, "var(--beat)", "Neoclouds"]];
    const fmt = v => v >= 1e6 ? `$${(v / 1e6).toFixed(v >= 1e7 ? 0 : 1)}M` : `$${Math.round(v / 1e3)}K`;
    const upd = () => {
      const n = +r.value, hours = n * 24 * 30;
      $("#ncN", root).textContent = n.toLocaleString("en-US");
      const bills = RATES.map(([l, rate, c, s]) => [l, rate * hours, c, s, rate]);
      const max = bills[0][1];
      $("#ncBills", root).innerHTML = bills.map(([l, v, c, s, rate]) => `<div class="nc-bill" style="--c:${c};--w:${(v / max * 100).toFixed(1)}%"><span class="l"><span class="lg">${l}</span><span class="sm">${s} <em>$${rate.toFixed(2)}/hr</em></span></span><span class="b"><i></i></span><b>${fmt(v)}</b></div>`).join("") +
        `<p class="nc-save">Nebius saves about <b>${fmt(bills[0][1] - bills[1][1])}</b> a month against AWS list price.</p>`;
    };
    r.addEventListener("input", upd);
    upd();
  },
  gpulife(root) {
    const r = $("#glRange", root), svg = $("#glChart", root);
    if (!r || !svg) return;
    const COST = 35000, START = 3.06, RUN = .40, HOURS = .7 * 8760, MAX = 100000;
    const run = g => { let cum = 0; return Array.from({ length: 6 }, (_, i) => { const net = Math.max(0, START * Math.pow(1 + g, i) - RUN) * HOURS; cum += net; return [net, cum]; }); };
    let lo = -.9, hi = 0;
    for (let k = 0; k < 40; k++) { const mid = (lo + hi) / 2; run(mid)[5][1] >= COST ? (hi = mid) : (lo = mid); }
    const be = Math.round(hi * 100), beTxt = `${be < 0 ? "−" : ""}${Math.abs(be)}%`;
    const k$ = v => `$${Math.round(v / 1000)}K`;
    const yv = v => (128 - Math.min(v, MAX) / MAX * 112).toFixed(1);
    const upd = () => {
      const g = +r.value / 100, rows = run(g), pay = rows.findIndex(([, c]) => c >= COST), total = rows[5][1];
      $("#glG", root).textContent = `${g > 0 ? "+" : g < 0 ? "−" : ""}${Math.abs(Math.round(g * 100))}%`;
      const bx = i => 46 + i * 68;
      svg.innerHTML = `<line class="ax" x1="30" y1="128" x2="446" y2="128"/>` +
        rows.map(([n], i) => `<rect x="${bx(i)}" y="${yv(n)}" width="34" height="${(128 - yv(n)).toFixed(1)}" rx="2" fill="var(--violet)" opacity=".75"/><text x="${bx(i) + 17}" y="144" text-anchor="middle" font-size="11">yr ${i + 1}</text>`).join("") +
        `<line x1="30" y1="${yv(COST)}" x2="446" y2="${yv(COST)}" stroke="var(--coral)" stroke-width="1.6" stroke-dasharray="5 4"/><text x="32" y="${yv(COST) - 5}" font-size="11" font-weight="700" style="fill:var(--coral)">cost $35K</text>` +
        `<polyline points="${rows.map(([, c], i) => `${bx(i) + 17},${yv(c)}`).join(" ")}" fill="none" stroke="var(--beat)" stroke-width="2.6" stroke-linejoin="round"/>` +
        rows.map(([, c], i) => `<circle cx="${bx(i) + 17}" cy="${yv(c)}" r="${i === pay ? 6 : 3.4}" fill="${i === pay ? "var(--amber)" : "var(--beat)"}"/>`).join("") +
        `<text x="${bx(5) + 17}" y="${Math.max(12, +yv(total) - 10)}" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--beat)">${k$(total)}${total > MAX ? " ↑" : ""}</text>`;
      $("#glOut", root).innerHTML = pay >= 0
        ? `<b class="up">Pays back in year ${pay + 1}</b><span>and returns ${(total / COST).toFixed(1)}× its cost by year 6. Break-even is about ${beTxt} a year.</span>`
        : `<b class="dn">Never pays back</b><span>It recovers ${Math.round(total / COST * 100)}% of its cost. Break-even is about ${beTxt} a year.</span>`;
    };
    r.addEventListener("input", upd);
    upd();
  },
  saas(root) {
    const r = $("#spRange", root);
    if (!r) return;
    const cells = $$("#spSeats i", root);
    const SEAT = 85, OUTCOME = .99, CONVOS = 100000, MAX = 81000;
    const fmt = v => `$${(v / 1000).toFixed(1)}K`;
    const upd = () => {
      const pct = +r.value, seats = Math.round(100 * (1 - pct / 100));
      const seatRev = seats * SEAT, both = seatRev + CONVOS * pct / 100 * OUTCOME;
      $("#spPct", root).textContent = `${pct}%`;
      cells.forEach((c, i) => c.classList.toggle("a", i >= seats));
      $("#spBills", root).innerHTML = [["Seats only", seatRev, "var(--violet)"], ["Seats + outcomes", both, "var(--amber)"]].map(([l, v, c]) => `<div class="nc-bill" style="--c:${c};--w:${Math.max(1, v / MAX * 100).toFixed(1)}%"><span class="l">${l}</span><span class="b"><i></i></span><b>${fmt(v)}</b></div>`).join("");
      $("#spRead", root).innerHTML = pct === 0 ? "Drag the slider to hand conversations to agents." : `Per-seat revenue falls ${pct}% to <b class="c">${fmt(seatRev)}</b>. Charging per outcome takes it to <b>${fmt(both)}</b>.`;
    };
    r.addEventListener("input", upd);
    upd();
  },
  weights(root) {
    const row = $("#ntRow", root), cands = $("#ntCands", root), k = $("#ntK", root), viz = $(".viz", root);
    if (!row) return;
    const PROMPT = ["The", "most", "valuable", "file", "in", "AI", "is"];
    const STEPS = [
      [["the", 41], ["its", 22], ["a", 14], ["not", 6]],
      [["model’s", 38], ["chip", 17], ["data", 15], ["training", 9]],
      [["weights", 64], ["code", 11], ["data", 9], ["name", 3]],
      [[".", 71], [",", 12], ["and", 8], ["file", 2]]
    ];
    let n = 0, playing = !(calm || __APP.motionPaused), busy = false;
    const draw = () => {
      const gen = STEPS.slice(0, n).map(s => s[0][0]);
      row.innerHTML = PROMPT.map(w => `<span class="tok">${w}</span>`).join("") + gen.map(w => `<span class="tok gen">${w}</span>`).join("") + (n < STEPS.length ? `<span class="tok next">?</span>` : "");
      const total = PROMPT.length + n;
      k.textContent = n < STEPS.length ? `Pass ${n + 1}: read all ${total} tokens, then pick token ${total + 1}` : `Done. ${STEPS.length} passes, each one rereading everything before it.`;
      cands.innerHTML = n < STEPS.length ? STEPS[n].map(([w, p]) => `<li><span class="w">${w}</span><span class="bar"><i style="--p:${p}"></i></span><span class="p">${p}%</span></li>`).join("") : "";
    };
    const step = () => {
      if (busy) return;
      if (n >= STEPS.length) { n = 0; draw(); return; }
      busy = true;
      const toks = $$(".tok:not(.next)", row);
      toks.forEach((el, i) => { el.classList.remove("read"); void el.offsetWidth; el.style.animationDelay = `${i * 60}ms`; el.classList.add("read"); });
      root.querySelector(".nt-net").classList.remove("hum"); void root.offsetWidth; root.querySelector(".nt-net").classList.add("hum");
      const wait = toks.length * 60 + 350;
      setTimeout(() => { cands.classList.add("show"); cands.firstElementChild && cands.firstElementChild.classList.add("win"); }, wait);
      setTimeout(() => { n++; cands.classList.remove("show"); draw(); busy = false; }, wait + 1100);
    };
    const setPlay = v => { playing = v; $("#ntPlay", root).textContent = v ? "❚❚" : "▶"; $("#ntPlay", root).setAttribute("aria-label", v ? "Pause" : "Play"); };
    $("#ntStep", root).addEventListener("click", () => { setPlay(false); step(); });
    $("#ntPlay", root).addEventListener("click", () => setPlay(!playing));
    $("#ntReset", root).addEventListener("click", () => { n = 0; busy = false; draw(); });
    setPlay(playing); draw();
    const timer = setInterval(() => {
      if (!root.contains(row) || memo.hidden) return clearInterval(timer);
      if (playing && !__APP.motionPaused && viz.dataset.step === "1") step();
    }, 2600);
  },
  tokens(root) {
    const n = $("#bbN", root);
    if (!n) return;
    let v = 1204551000;
    const iv = setInterval(() => {
      if (!n.isConnected) return clearInterval(iv);
      if (__APP.motionPaused || calm) return;
      v += 7300000 + Math.floor(Math.random() * 900000);
      n.textContent = "TOKENS SOLD " + (v / 1e9).toFixed(2) + "B";
    }, 140);
  },
  openclaw(root) {
    const b = $(".bd2", root);
    if (!b) return;
    $$(".bd2-t", root).forEach(t => t.addEventListener("click", () => {
      b.dataset.m = t.dataset.m;
      $$(".bd2-t", root).forEach(x => { x.classList.toggle("on", x === t); x.setAttribute("aria-pressed", String(x === t)); });
    }));
  },
  backend(root) {
    const stage = $(".bk-stage", root), cap = $("#bkCap", root), viz = $(".viz", root);
    if (!stage) return;
    const CAPS = [
      "Probe. Needles touch every die on the finished wafer, and bad ones are flagged before anyone pays to package them.",
      "Dice. A diamond saw or a laser cuts the wafer along the streets between dies.",
      "Sort. Good dies go on to assembly. In an AI package, one bad die scraps the GPU and every HBM stack beside it.",
      "Bond. The GPU is flipped face down onto an interposer beside its HBM, then onto a substrate. That’s TSMC’s CoWoS, and it’s the choke point.",
      "Seal. Underfill, a lid and a heat spreader protect the dies and pull heat out.",
      "Test. The finished package runs at full speed in a socket. Only then is it a chip."
    ];
    const scenes = $$(".bk-s", stage), btns = $$(".bk-steps [data-s]", root), play = $(".bk-play", root);
    let cur = 0, playing = !(calm || __APP.motionPaused);
    const show = i => {
      cur = i;
      scenes.forEach(s => s.classList.remove("on"));
      void stage.getBoundingClientRect();
      scenes[i].classList.add("on");
      btns.forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
      cap.textContent = CAPS[i];
    };
    const setPlay = v => { playing = v; play.textContent = v ? "❚❚" : "▶"; play.setAttribute("aria-label", v ? "Pause the line" : "Play the line"); };
    btns.forEach(b => b.addEventListener("click", () => { setPlay(false); show(+b.dataset.s); }));
    play.addEventListener("click", () => setPlay(!playing));
    setPlay(playing);
    const timer = setInterval(() => {
      if (!root.contains(stage) || memo.hidden) return clearInterval(timer);
      if (playing && !__APP.motionPaused && viz.dataset.step === "1") show((cur + 1) % scenes.length);
    }, 3600);
    const rd = $("#epRead", root);
    const T = {
      1: ["GPU dies + HBM", "The GPU silicon roughly doubled, from Hopper’s 814 mm² die to about 1,700 mm² across Blackwell’s two. One bad die scraps the whole package, so testing before assembly decides the yield."],
      2: ["Silicon interposer: CoWoS", "Nvidia reportedly reserved 800,000–850,000 wafers of TSMC’s 2026 CoWoS, more than half, and demand still runs ~20% ahead. TSMC is handing more chip-on-wafer work to houses like ASE."],
      3: ["Substrate and its glass cloth", "Nittobo makes about 90% of the specialist low-expansion glass cloth inside the substrate. New supply lands in mid-2027."]
    };
    let layer = 1, held = false;
    const setLayer = l => { layer = l; rd.innerHTML = `<b>${T[l][0]}</b><span>${T[l][1]}</span>`; $$(".ep-l,.ep-tag", root).forEach(g => g.classList.toggle("on", +g.dataset.l === l)); };
    $$(".ep-l,.ep-tag", root).forEach(g => g.addEventListener("click", () => { held = true; setLayer(+g.dataset.l); }));
    setLayer(1);
    const epTimer = setInterval(() => {
      if (!root.contains(rd) || memo.hidden) return clearInterval(epTimer);
      if (!held && !__APP.motionPaused && viz.dataset.step === "2") setLayer(layer % 3 + 1);
    }, 3200);
  },
  bloom(root) {
    const r = $("#blRange", root);
    if (!r) return;
    const cells = $$("#blGrid i", root);
    const upd = () => {
      const mw = +r.value, servers = Math.ceil(mw * 1000 / 325), days = mw / 2000 * 365;
      const time = days < 45 ? `about ${Math.max(1, Math.round(days))} days` : `about ${Math.round(days / 30.4)} months`;
      $("#blMW", root).textContent = mw >= 1000 ? "1 GW" : `${mw} MW`;
      $("#blRead", root).innerHTML = `<b>${servers.toLocaleString("en-US")}</b> Energy Servers, or ${time} of Bloom’s planned factory output.`;
      cells.forEach((c, i) => c.classList.toggle("on", i < mw / 10));
    };
    r.addEventListener("input", upd);
    upd();
  },
  ooms(root) {
    const r = $("#oomRange", root);
    if (!r) return;
    const LV = [["chip", 3], ["server", Math.log10(14300)], ["rack", Math.log10(1.2e5)], ["cluster", Math.log10(1.2e8)], ["campus", Math.log10(1.2e9)]];
    const items = $$(".oc-levels li", root);
    const fmtX = s => (Number.isInteger(s) ? "×" : "×≈") + Math.round(Number(Math.pow(10, s).toPrecision(1))).toLocaleString("en-US");
    const fmtW = lg => {
      const w = Math.pow(10, lg);
      const [d, u] = w >= 1e9 ? [1e9, "GW"] : w >= 1e6 ? [1e6, "MW"] : [1e3, "kW"];
      return `${Number((w / d).toPrecision(1))} ${u}`;
    };
    const upd = () => {
      const s = +r.value, lg = 3 + s;
      let best = 0;
      LV.forEach((l, i) => { if (Math.abs(l[1] - lg) < Math.abs(LV[best][1] - lg)) best = i; });
      const near = Math.abs(LV[best][1] - lg) <= .3;
      const above = LV.findIndex(l => l[1] > lg);
      const where = near ? `roughly a ${LV[best][0]}` : `between a ${LV[above - 1][0]} and a ${LV[above][0]}`;
      $("#oomX", root).textContent = fmtX(s);
      $("#oomRead", root).textContent = `${s === 1 ? "1 OOM" : s + " OOMs"}. About ${fmtW(lg)}, ${where}.`;
      items.forEach((li, i) => li.classList.toggle("on", near && i === best));
    };
    r.addEventListener("input", upd);
    upd();
  }
});
window.AX = window.AX || {};
window.K = (() => {
  const paused = () => document.documentElement.classList.contains("paused");
  const active = fr => { const v = fr && fr.closest(".viz"); return !!v && fr.classList.contains("f" + v.dataset.step); };
  function onEnter(fr, fn) {
    const v = fr.closest(".viz"); if (!v) return;
    let was = false;
    const chk = () => { const a = active(fr); if (a && !was) fn(); was = a; };
    new MutationObserver(chk).observe(v, { attributes: true, attributeFilter: ["data-step"] });
    chk();
  }
  function loop(fr, fn, ms) {
    let n = 0;
    const iv = setInterval(() => { if (!fr.isConnected) return clearInterval(iv); if (!active(fr) || paused() || document.hidden) return; fn(++n); }, ms);
  }
  function raf(fr, fn) {
    let last = performance.now();
    const tick = now => { if (!fr.isConnected) return; const dt = Math.min(64, now - last); last = now; if (active(fr) && !paused() && !document.hidden) fn(dt, now); requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }
  const FMT = {
    int: v => Math.round(v).toLocaleString("en-US"), d1: v => v.toFixed(1), d2: v => v.toFixed(2),
    pct: v => Math.round(v) + "%", x1: v => v.toFixed(1) + "×", x: v => Math.round(v) + "×", k: v => (v / 1000).toFixed(1) + "K"
  };
  function count(el, to, { dur = 1400, fmt = FMT.int, from = 0 } = {}) {
    const t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - (1 - k) ** 3; el.textContent = fmt(from + (to - from) * e); if (k < 1 && el.isConnected) requestAnimationFrame(step); };
    if (paused()) { el.textContent = fmt(to); return; }
    requestAnimationFrame(step);
  }
  function counters(fr) {
    onEnter(fr, () => fr.querySelectorAll("[data-to]").forEach(el => count(el, +el.dataset.to, { dur: +(el.dataset.dur || 1400), fmt: FMT[el.dataset.fmt || "int"], from: +(el.dataset.from || 0) })));
  }
  function tabs(fr, sel, fn, init) {
    const bs = [...fr.querySelectorAll(sel)];
    const set = b => { bs.forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); }); fn(b.dataset.v, b); };
    bs.forEach(b => b.addEventListener("click", () => set(b)));
    if (bs.length) set(init != null ? bs.find(b => b.dataset.v === String(init)) || bs[0] : bs[0]);
    return set;
  }
  function slider(fr, sel, fn) {
    const r = fr.querySelector(sel); if (!r) return null;
    const up = () => fn(+r.value, r);
    r.addEventListener("input", up); up();
    return r;
  }
  function drag(el, fn, { start, end } = {}) {
    let on = false;
    const at = e => { const r = el.getBoundingClientRect(); return [Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), Math.max(0, Math.min(1, (e.clientY - r.top) / r.height))]; };
    el.addEventListener("pointerdown", e => { on = true; el.setPointerCapture(e.pointerId); start && start(); fn(...at(e), e); e.preventDefault(); });
    el.addEventListener("pointermove", e => { if (on) fn(...at(e), e); });
    const stop = () => { if (on) { on = false; end && end(); } };
    el.addEventListener("pointerup", stop); el.addEventListener("pointercancel", stop);
    el.style.touchAction = "none";
  }
  function rng(seed = 1) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const pts = arr => arr.map(([x, y]) => `${(+x).toFixed(1)},${(+y).toFixed(1)}`).join(" ");
  return { paused, active, onEnter, loop, raf, count, counters, tabs, slider, drag, rng, lerp, clamp, pts, FMT };
})();
window.__H = { echo, $, $$, get: n => ({ US48, STARGATE })[n] };
(() => {
const A = window.AX, cap = t => `<p class="cap">${t}</p>`;
A["automate-1a"] = { html: () => {
    const N = [["Agents", "do the research", -90], ["AI research", "finds better methods", 30], ["Better models", "become better agents", 150]];
    const P = a => [230 + 112 * Math.cos(a * Math.PI / 180), 150 + 112 * Math.sin(a * Math.PI / 180)];
    return `<div class="k-col">
      <svg viewBox="0 0 460 300" class="k-svg al-svg" style="overflow:visible" aria-label="A loop: agents run AI research, which produces better models, which become better agents. A pulse laps the loop faster each time.">
        <circle cx="230" cy="150" r="112" fill="none" stroke="var(--rule)" stroke-width="10"/>
        <circle cx="230" cy="150" r="112" fill="none" stroke="var(--amber)" stroke-width="2" stroke-opacity=".5" class="k-ants"/>
        <path id="alTrail" fill="none" stroke="var(--amber)" stroke-width="10" stroke-linecap="round" opacity=".35"/>
        ${N.map(([n, s, a], i) => { const [x, y] = P(a); return `<g class="al-n" data-i="${i}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="44" fill="var(--ink-2)" stroke="var(--beat)" stroke-width="2"/><text x="${x.toFixed(1)}" y="${(y - 1).toFixed(1)}" text-anchor="middle" class="t-strong" font-size="15">${n}</text><text x="${x.toFixed(1)}" y="${(y + 15).toFixed(1)}" text-anchor="middle" font-size="10.5">${s}</text></g>`; }).join("")}
        <circle id="alDot" r="9" fill="var(--amber)" class="al-dot"/>
        <text x="230" y="124" text-anchor="middle" font-size="11" style="fill:var(--faint);letter-spacing:.12em" font-weight="700">MODEL GENERATION</text>
        <text x="230" y="172" text-anchor="middle" class="al-gen" id="alGen">1</text>
        <text x="230" y="190" text-anchor="middle" font-size="11.5" id="alSpd">lap speed 1.0×</text>
      </svg>
      <p class="k-note">Automate one job: the one whose output improves every other job.</p>
    </div>${cap("Aschenbrenner’s shortcut: automate the one job whose output improves every other job. Speeds are illustrative.")}`; },
  init: fr => {
    const dot = fr.querySelector("#alDot"), trail = fr.querySelector("#alTrail"), gen = fr.querySelector("#alGen"), spd = fr.querySelector("#alSpd"), nodes = [...fr.querySelectorAll(".al-n")];
    let a = -90, v = 60, g = 1;
    const at = d => [230 + 112 * Math.cos(d * Math.PI / 180), 150 + 112 * Math.sin(d * Math.PI / 180)];
    const reset = () => { a = -90; v = 60; g = 1; gen.textContent = "1"; spd.textContent = "lap speed 1.0×"; };
    K.onEnter(fr, reset);
    K.raf(fr, dt => {
      const prev = a; a += v * dt / 1000;
      [-90, 30, 150].forEach((n, i) => { const t = n + 360 * Math.ceil((prev - n) / 360); if (prev < t && a >= t) { nodes[i].classList.remove("hit"); void nodes[i].getBBox(); nodes[i].classList.add("hit"); if (i === 2) { g++; gen.textContent = g; v = Math.min(v * 1.22, 900); spd.textContent = `lap speed ${(v / 60).toFixed(1)}×`; } } });
      const [x, y] = at(a); dot.setAttribute("cx", x.toFixed(1)); dot.setAttribute("cy", y.toFixed(1));
      const tail = Math.min(80, 20 + v / 8), [x0, y0] = at(a - tail);
      trail.setAttribute("d", `M${x0.toFixed(1)} ${y0.toFixed(1)} A112 112 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`);
      if (g > 14) reset();
    });
  } };
A["automate-2a"] = { html: () => `<div class="k-col wd">
      <div class="wd-top"><p class="k-k">OpenAI’s research org, one workday</p><span class="wd-clock" id="wdC">9:00</span></div>
      <div class="wd-row"><span class="wd-l">Human</span><div class="wd-bars"><i class="wd-b h"><b></b></i></div><b class="wd-v" id="wdH">0.0</b></div>
      <div class="wd-row"><span class="wd-l">Agents</span><div class="wd-bars">${[0, 1, 2, 3].map(i => `<i class="wd-b a" style="--cap:${i < 3 ? 1 : .1}"><b></b></i>`).join("")}</div><b class="wd-v" id="wdA">0.0</b></div>
      <p class="wd-ratio"><b id="wdR">0.0</b><span>agent-workdays for every human workday</span></p>
      <p class="k-note">Each block is an eight-hour workday. Agent days are machine runtime.</p>
    </div>${cap("OpenAI’s research org, mid-August 2026: 3.1 agent-workdays per human workday.")}`,
  init: fr => {
    const hb = fr.querySelector(".wd-b.h b"), ab = [...fr.querySelectorAll(".wd-b.a b")], C = fr.querySelector("#wdC");
    let t = 0;
    const draw = () => {
      const k = Math.min(1, t / 2800), hrs = 8 * k, agent = 3.1 * 8 * k;
      hb.style.width = (k * 100) + "%";
      ab.forEach((b, i) => { const v = K.clamp(agent / 8 - i, 0, i < 3 ? 1 : .1); b.style.width = (v / (i < 3 ? 1 : .1) * 100) + "%"; });
      const m = 9 * 60 + 480 * k; C.textContent = `${Math.floor(m / 60) > 12 ? Math.floor(m / 60) - 12 : Math.floor(m / 60)}:${String(Math.floor(m % 60)).padStart(2, "0")}${m >= 720 ? " pm" : " am"}`;
      fr.querySelector("#wdH").textContent = hrs.toFixed(1) + " h"; fr.querySelector("#wdA").textContent = agent.toFixed(1) + " h";
      fr.querySelector("#wdR").textContent = k >= 1 ? "3.1 : 1" : (agent / Math.max(hrs, .01)).toFixed(1) + " : 1";
      fr.classList.toggle("wd-done", k >= 1);
    };
    const re = () => { t = 0; draw(); };
    K.onEnter(fr, re);
    K.raf(fr, dt => { if (t < 2800) { t += dt; draw(); } });
  } };
A["automate-3a"] = { html: () => {
    const X = d => 30 + (d - 2024.4) / (2028.3 - 2024.4) * 400;
    const NOW = 2026.83;
    return `<div class="k-col">
      <svg viewBox="0 0 460 250" class="k-svg" aria-label="Timeline from Situational Awareness in June 2024 to an automated research intern in September 2026, reached, to an automated AI researcher targeted for March 2028.">
        ${[2025, 2026, 2027, 2028].map(y => `<line x1="${X(y)}" y1="70" x2="${X(y)}" y2="150" class="gridl"/><text x="${X(y)}" y="166" text-anchor="middle" font-size="11">${y}</text>`).join("")}
        <line x1="${X(2024.45)}" y1="110" x2="${X(NOW)}" y2="110" stroke="var(--amber)" stroke-width="4" pathLength="100" class="k-draw" style="--t:2s"/>
        <line x1="${X(NOW)}" y1="110" x2="${X(2028.2)}" y2="110" stroke="var(--amber)" stroke-width="4" stroke-dasharray="2 6" stroke-linecap="round" opacity=".6"/>
        <g class="k-pop" style="--d:.1s"><circle cx="${X(2024.45)}" cy="110" r="7" fill="var(--beat)"/><text x="${X(2024.45)}" y="88" font-size="11.5" class="t-strong">Jun 2024</text><text x="${X(2024.45)}" y="74" font-size="10.5">Situational Awareness</text></g>
        <g class="k-pop" style="--d:1.5s"><circle cx="${X(2026.68)}" cy="110" r="9" fill="var(--amber)"/><text x="${X(2026.68)}" y="190" text-anchor="middle" font-size="11.5" class="t-strong">Sep 2026</text><text x="${X(2026.68)}" y="205" text-anchor="middle" font-size="10.5">automated research intern</text>
          <g transform="translate(${X(2026.68)} 236) rotate(-6)"><rect x="-36" y="-12" width="72" height="20" rx="3" fill="none" stroke="var(--amber)" stroke-width="2"/><text x="0" y="3" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--amber);letter-spacing:.12em">REACHED</text></g></g>
        <g><circle cx="${X(NOW)}" cy="110" r="5" fill="var(--paper)" class="k-throb"/><text x="${X(NOW)}" y="140" text-anchor="middle" font-size="10.5" style="fill:var(--paper)">today</text></g>
        <g class="k-pop" style="--d:2.1s"><circle cx="${X(2028.2)}" cy="110" r="10" fill="none" stroke="var(--coral)" stroke-width="2.5" class="k-throb"/><text x="${X(2028.2)}" y="88" text-anchor="end" font-size="11.5" class="t-strong">Mar 2028</text><text x="${X(2028.2)}" y="74" text-anchor="end" font-size="10.5">automated AI researcher: target</text></g>
      </svg>
      <div class="cd"><div><b id="cdD">—</b><span>days to the March 2028 target</span></div><div><b id="cdP">—</b><span>of the time to the target has passed</span></div></div>
    </div>${cap("OpenAI’s stated milestones, September 6, 2026. The countdown runs to March 1, 2028.")}`; },
  init: fr => {
    const now = new Date(), tgt = new Date(2028, 2, 1), start = new Date(2026, 8, 6);
    const days = Math.max(0, Math.ceil((tgt - now) / 864e5)), pct = K.clamp((now - start) / (tgt - start), 0, 1) * 100;
    K.onEnter(fr, () => { K.count(fr.querySelector("#cdD"), days, { dur: 1600 }); K.count(fr.querySelector("#cdP"), pct, { dur: 1600, fmt: v => Math.round(v) + "%" }); });
  } };
})();
(() => {
const A = window.AX, cap = t => `<p class="cap">${t}</p>`;
const LIMBS = [["Tools", "search, browse, run code"], ["Permissions", "what it may touch"], ["Payments", "a mandate to buy"], ["Memory", "notes between sessions"]];
A["agent-1a"] = { html: () => {
    const C = [[90, 58], [370, 58], [370, 242], [90, 242]];
    return `<div class="k-col bw" data-body="on">
      <svg viewBox="0 0 460 300" class="k-svg" aria-label="The model at the center as the brain, wired to the harness's tools, permissions, payments and memory as the body.">
        <rect x="12" y="12" width="436" height="276" rx="44" fill="none" stroke="var(--rule)" stroke-width="1.5" stroke-dasharray="5 7" class="bw-skin"/>
        <rect x="168" y="279" width="124" height="18" fill="var(--ink)"/>
        <text x="230" y="292" text-anchor="middle" font-size="11.5" class="bw-hl">HARNESS: THE BODY</text>
        ${LIMBS.map(([n, s], i) => { const [x, y] = C[i]; const d = `M230 150 Q${x} 150 ${x} ${y}`, r = `M${x} ${y} Q${x} 150 230 150`; return `<g class="bw-l" data-i="${i}">
          <path d="${d}" stroke="var(--amber)" stroke-width="2.2" class="bw-w" fill="none"/>
          ${[[d, 0], [r, 1], [d, 2]].map(([q, k]) => `<circle r="${k === 1 ? 3.5 : 5}" fill="${k === 1 ? "var(--violet)" : "var(--amber)"}" class="k-flow bw-sig" style="offset-path:path('${q}');--t:${(2.1 + i * .17).toFixed(2)}s;--d:${(k * .7 + i * .4).toFixed(2)}s"/>`).join("")}
          <rect x="${x - 64}" y="${y - 22}" width="128" height="44" rx="7" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.5" class="bw-box"/>
          <text x="${x}" y="${y + 1}" text-anchor="middle" class="t-strong" font-size="15">${n}</text>
          <text x="${x}" y="${y + 15}" text-anchor="middle" font-size="10.5" class="bw-sub">${s}</text></g>`; }).join("")}
        <circle cx="230" cy="150" r="70" fill="none" stroke="var(--violet)" stroke-opacity=".25" class="bw-aura"/>
        <circle cx="230" cy="150" r="56" fill="#141029" stroke="var(--violet)" stroke-width="2.5" class="bw-brain"/>
        <path d="M206 136 q6 -16 22 -10 q12 -12 26 0 q14 4 8 18 q6 12 -8 16 q-6 10 -20 4 q-14 8 -22 -4 q-14 -6 -6 -24z M216 134 q10 4 8 14 M240 128 q-4 10 6 16 M228 156 q4 -8 14 -4" fill="none" stroke="var(--violet)" stroke-width="1.8" stroke-linecap="round" class="bw-gyri"/>
        <text x="230" y="182" text-anchor="middle" class="t-strong" font-size="15">Model</text>
        <text x="230" y="196" text-anchor="middle" font-size="10.5" style="fill:var(--violet)" font-weight="700" letter-spacing=".1em">THE BRAIN</text>
      </svg>
      <div class="bw-ctl"><button type="button" class="k-b on" id="bwBody">Body on</button><p class="bw-say" id="bwSay">The model decides. The harness is how it reaches the world.</p></div>
    </div>${cap("The model decides. The harness is how it reaches the world.")}`; },
  init: fr => {
    const root = fr.querySelector(".bw"), say = fr.querySelector("#bwSay"), btn = fr.querySelector("#bwBody");
    fr.querySelectorAll(".bw-l").forEach(g => g.addEventListener("click", () => {
      fr.querySelectorAll(".bw-l").forEach(x => x.classList.toggle("sel", x === g));
      const [n, s] = LIMBS[+g.dataset.i]; say.innerHTML = `<b>${n}:</b> ${s}.`;
    }));
    btn.addEventListener("click", () => { const on = root.dataset.body !== "on"; root.dataset.body = on ? "on" : "off"; btn.textContent = on ? "Body on" : "Body off"; btn.classList.toggle("on", on); say.innerHTML = on ? "The model decides. The harness is how it reaches the world." : "<b>No body:</b> the brain can still plan the trip. It just can’t do anything about it."; });
  } };
A["agent-2a"] = { html: () => `<div class="k-col aa">
      <div class="aa-steps">${[["Ask", "works today"], ["Anticipate", "arriving"], ["Act", "being built"]].map(([n, s], i) => `<button type="button" class="aa-s" data-i="${i}"><b>${i + 1}</b><span>${n}<small>${s}</small></span></button>`).join("")}</div>
      <div class="aa-phone"><div class="aa-bar"><span>Agent</span><i></i></div><div class="aa-th" id="aaTh"></div></div>
    </div>${cap("My camping-trip example. Ask works today, ChatGPT Pulse shows anticipate arriving, and act is still being built.")}`,
  init: fr => {
    const th = fr.querySelector("#aaTh"), steps = [...fr.querySelectorAll(".aa-s")];
    let tm = [];
    const later = (f, ms) => tm.push(setTimeout(() => { if (K.active(fr)) f(); }, ms));
    const add = (h, cls) => { const d = document.createElement("div"); d.className = "aa-m " + cls; d.innerHTML = h; th.appendChild(d); th.scrollTop = th.scrollHeight; return d; };
    const type = (el, txt, ms = 28) => { let i = 0; const iv = setInterval(() => { if (!el.isConnected) return clearInterval(iv); el.textContent = txt.slice(0, ++i); if (i >= txt.length) clearInterval(iv); }, ms); };
    const sel = i => steps.forEach((s, k) => s.classList.toggle("on", k === i));
    const play = from => {
      tm.forEach(clearTimeout); tm = []; th.innerHTML = "";
      const S = [
        () => { sel(0); const m = add("", "me"); type(m, "Camping next weekend. What do I need?"); later(() => add("Here’s a list: tent stakes, a headlamp, stove fuel, a rain fly.", "bot"), 1500); },
        () => { sel(1); add(`<b>Sat, Oct 17</b> · Yosemite trip on your calendar`, "cal"); later(() => add("Your trip is in 5 days. I drafted your gear list early.", "bot"), 1100); },
        () => { sel(2); const c = add(`<p class="aa-ck">Cart</p><p>Tent stakes <b>$14</b></p><p>Headlamp <b>$29</b></p><p>Stove fuel <b>$8</b></p><button type="button" class="aa-go">Confirm purchase · $51</button>`, "cart"); c.querySelector(".aa-go").addEventListener("click", e => { e.target.outerHTML = `<span class="aa-ok">✓ Ordered. You only said yes.</span>`; }); }
      ];
      S.slice(from).forEach((f, k) => later(f, 300 + k * 3200));
    };
    steps.forEach((s, i) => s.addEventListener("click", () => play(i)));
    K.onEnter(fr, () => play(0));
  } };
A["agent-3a"] = { html: () => {
    const N = [["You", "“camping trip”", -90], ["Model", "plans the list", 0], ["Harness", "carts the gear", 90], ["You", "tap confirm", 180]];
    const P = a => [230 + 158 * Math.cos(a * Math.PI / 180), 140 + 100 * Math.sin(a * Math.PI / 180)];
    return `<div class="k-col fc">
      <svg viewBox="0 0 460 290" class="k-svg" aria-label="A loop: you mention camping, the model plans, the harness finds and carts the gear, and you tap confirm.">
        <ellipse cx="230" cy="140" rx="158" ry="100" fill="none" stroke="var(--rule)" stroke-width="8"/>
        <path id="fcArc" fill="none" stroke="var(--amber)" stroke-width="8" stroke-linecap="round"/>
        ${N.map(([n, s, a], i) => { const [x, y] = P(a); return `<g class="fc-n" data-i="${i}"><rect x="${(x - 58).toFixed(1)}" y="${(y - 23).toFixed(1)}" width="116" height="46" rx="8" fill="var(--ink-2)" stroke="${i === 1 ? "var(--violet)" : i === 2 ? "var(--amber)" : "var(--paper)"}" stroke-width="1.6"/><text x="${x.toFixed(1)}" y="${(y - 3).toFixed(1)}" text-anchor="middle" class="t-strong" font-size="13.5">${n}</text><text x="${x.toFixed(1)}" y="${(y + 13).toFixed(1)}" text-anchor="middle" font-size="11">${s}</text></g>`; }).join("")}
        <text x="230" y="128" text-anchor="middle" font-size="11" style="fill:var(--faint);letter-spacing:.12em" font-weight="700">AGENT =</text>
        <text x="230" y="150" text-anchor="middle" class="t-strong" font-size="17">model + harness</text>
        <text x="230" y="170" text-anchor="middle" font-size="11.5" id="fcN">0 orders</text>
        <g id="fcBox" opacity="0"><rect x="-12" y="-10" width="24" height="20" rx="2" fill="#c79a5b"/><path d="M-12 -2 h24 M0 -10 v20" stroke="#7a5a2c"/></g>
      </svg>
      <button type="button" class="fc-go" id="fcGo" disabled>Waiting for the agent…</button>
    </div>${cap("Full circle: the model decides, the harness acts, and you only say yes.")}`; },
  init: fr => {
    const arc = fr.querySelector("#fcArc"), go = fr.querySelector("#fcGo"), box = fr.querySelector("#fcBox"), nodes = [...fr.querySelectorAll(".fc-n")];
    let a = -90, wait = false, n = 0, ship = -1;
    const P = d => [230 + 158 * Math.cos(d * Math.PI / 180), 140 + 100 * Math.sin(d * Math.PI / 180)];
    go.addEventListener("click", () => { if (!wait) return; wait = false; n++; fr.querySelector("#fcN").textContent = `${n} order${n > 1 ? "s" : ""}`; go.disabled = true; go.textContent = "Ordered. The loop starts again…"; ship = 0; });
    K.onEnter(fr, () => { a = -90; wait = false; go.disabled = true; go.textContent = "Waiting for the agent…"; });
    K.raf(fr, dt => {
      if (!wait) { a += dt * .17; if (a >= 180 && a < 190) { a = 180; wait = true; go.disabled = false; go.textContent = "Tap to confirm"; } if (a >= 270) a = -90; }
      const pts = []; for (let d = -90; d <= a; d += 4) pts.push(P(d)); pts.push(P(a));
      arc.setAttribute("d", "M" + pts.map(p => p.map(v => v.toFixed(1)).join(" ")).join(" L"));
      nodes.forEach((g, i) => g.classList.toggle("lit", a >= [-90, 0, 90, 180][i] - 2));
      if (ship >= 0) { ship += dt / 650; const [x, y] = P(180 + ship * 90); box.setAttribute("transform", `translate(${x.toFixed(1)} ${(y - 30).toFixed(1)})`); box.setAttribute("opacity", ship < 1 ? 1 : 0); if (ship >= 1) ship = -1; }
    });
  } };
})();
(() => {
const A = window.AX, cap = t => `<p class="cap">${t}</p>`;
const NEXT = {
  is: [["the", .41], ["its", .22], ["a", .14], ["not", .06]],
  the: [["weights", .58], ["model", .2], ["data", .11], ["training", .05]],
  its: [["weights", .52], ["model", .25], ["own", .1], ["brain", .04]],
  a: [["file", .34], ["model", .3], ["trillion", .16], ["secret", .08]],
  not: [["the", .4], ["code", .25], ["data", .18], ["a", .07]],
  own: [["weights", .6], ["model", .22], ["file", .1], ["brain", .04]],
  weights: [[".", .48], [",", .2], ["file", .14], ["themselves", .06]],
  model: [[".", .4], ["weights", .3], ["itself", .14], ["file", .06]],
  data: [[".", .45], ["center", .2], ["itself", .14], ["set", .08]],
  file: [[".", .5], ["itself", .2], ["of", .12], ["that", .08]],
  trillion: [["weights", .7], ["numbers", .18], ["parameters", .08], ["dollars", .02]],
  training: [["run", .5], ["data", .3], ["bill", .1], ["file", .05]],
  code: [[".", .55], ["itself", .2], [",", .1], ["base", .08]],
  brain: [[".", .6], ["itself", .2], [",", .1], ["file", .05]],
  secret: [["file", .4], ["sauce", .3], [".", .2], ["weights", .05]],
  numbers: [[".", .6], [",", .2], ["inside", .1], ["file", .05]],
  parameters: [[".", .6], [",", .2], ["file", .1], ["itself", .05]],
  dollars: [[".", .6], [",", .2], ["of", .1], ["file", .05]],
  themselves: [[".", .7], [",", .2], ["file", .05], ["too", .03]],
  itself: [[".", .75], [",", .15], ["too", .05], ["file", .03]],
  run: [[".", .6], [",", .2], ["itself", .1], ["file", .05]],
  bill: [[".", .6], [",", .2], ["itself", .1], ["file", .05]],
  center: [[".", .6], [",", .2], ["itself", .1], ["file", .05]],
  set: [[".", .6], [",", .2], ["itself", .1], ["file", .05]],
  sauce: [[".", .7], [",", .2], ["itself", .05], ["file", .03]],
  base: [[".", .7], [",", .2], ["itself", .05], ["file", .03]],
  of: [["the", .5], ["weights", .3], ["a", .1], ["its", .05]],
  that: [["the", .4], ["weights", .3], ["a", .1], ["its", .1]],
  inside: [["the", .5], ["a", .2], ["its", .2], ["it", .05]],
  too: [[".", .8], [",", .1], ["file", .03], ["itself", .02]],
  ",": [["the", .4], ["its", .2], ["not", .15], ["a", .1]]
};
const START = ["The", "most", "valuable", "file", "in", "AI", "is"];
A["weights-2a"] = { html: () => {
    const yr = [2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027];
    const bars = yr.map((y, i) => { const h = 6 + Math.pow(2.4, i) / Math.pow(2.4, 7) * 122; return `<rect class="k-grow-y" x="${24 + i * 22}" y="${186 - h}" width="15" height="${h}" fill="var(--amber)" opacity="${(.35 + i * .09).toFixed(2)}" style="--d:${(.15 + i * .14).toFixed(2)}s"/>`; }).join("");
    const grid = Array.from({ length: 48 }, (_, i) => `<rect class="wa-c" x="${336 + (i % 8) * 11}" y="${84 + Math.floor(i / 8) * 11}" width="9" height="9" rx="1" fill="var(--violet)" style="--o:${(.25 + ((i * 37) % 11) / 14).toFixed(2)};animation-delay:${(-((i * 53) % 17) / 6).toFixed(2)}s"/>`).join("");
    const EX = [["Copy the file", "theft or a leak", "var(--coral)", "copy"], ["Distill it", "16M+ exchanges", "var(--amber)", "dist"], ["Walk it out", "an insider", "var(--violet)", "walk"]];
    return `<div class="k-col wa"><svg viewBox="0 0 460 318" class="k-svg" aria-label="Frontier training costs grow about 2.4 times a year, reaching about a billion dollars per run by 2027. The output is one file of about 2 terabytes: the W in out equals W times x plus b. Capability can leave three ways.">
        <text x="20" y="22" class="t-strong" font-size="15">Training bill per frontier run</text>
        <text x="20" y="40" font-size="12">~2.4× a year (Epoch AI)</text>
        ${bars}
        <line class="ax" x1="18" y1="186" x2="200" y2="186"/>
        <text x="27" y="202" font-size="11">2020</text><text x="178" y="202" text-anchor="middle" font-size="11">2027</text>
        <text x="178" y="52" text-anchor="middle" font-size="13" style="fill:var(--amber);--d:1.3s" font-weight="800" class="k-pop">~$1B</text>
        <path id="waArrow" d="M206 120 H318" stroke="var(--paper)" stroke-width="2" stroke-dasharray="6 6" fill="none" class="k-ants"/>
        <path d="M310 113 L318 120 L310 127" stroke="var(--paper)" stroke-width="2" fill="none" stroke-linecap="round"/>
        ${Array.from({ length: 5 }, (_, i) => `<text font-size="12" font-weight="800" style="fill:var(--amber);offset-path:path('M190 120 H326');--t:2.2s;--d:${(1.4 + i * .44).toFixed(2)}s" class="k-flow">$</text>`).join("")}
        <text x="262" y="106" text-anchor="middle" font-size="12">compressed into</text>
        <path d="M328 72 H408 L428 92 V160 H328 Z" fill="var(--ink-2)" stroke="var(--violet)" stroke-width="1.5" class="wa-file"/><path d="M408 72 V92 H428" fill="none" stroke="var(--violet)" stroke-width="1.5"/>
        ${grid}
        <text x="378" y="60" text-anchor="middle" class="k-pop" font-size="16" font-style="italic" style="font-family:var(--serif);fill:var(--paper);--d:2.4s">out = <tspan style="fill:var(--amber)" font-weight="700">W</tspan> · x + b</text>
        <text x="378" y="182" text-anchor="middle" class="t-strong" font-size="14">weights.bin ≈ <tspan data-to="2" data-dur="1800" style="fill:var(--amber)">0</tspan> TB</text>
        <text x="378" y="198" text-anchor="middle" font-size="11">1 trillion weights × 2 bytes</text>
        <line class="ax" x1="20" y1="222" x2="440" y2="222"/>
        <text x="20" y="242" class="t-strong" font-size="14">Three ways the capability leaves</text>
        ${EX.map(([a, b, c, k], i) => { const x = 20 + i * 142; return `<g class="wa-ex" data-i="${i}"><rect x="${x}" y="254" width="132" height="58" rx="6" fill="var(--ink-2)" stroke="${c}" stroke-width="1.5"/>
          <g transform="translate(${x + 22} 283)" class="wa-ic ${k}">${k === "copy" ? `<rect x="-9" y="-11" width="13" height="16" rx="1.5" fill="none" stroke="${c}" stroke-width="1.6"/><rect x="-4" y="-6" width="13" height="16" rx="1.5" fill="${c}" class="wa-dup"/>` : k === "dist" ? `<rect x="-11" y="-11" width="16" height="10" rx="3" fill="${c}" class="wa-q1"/><rect x="-5" y="1" width="16" height="10" rx="3" fill="none" stroke="${c}" stroke-width="1.6" class="wa-q2"/>` : `<g class="wa-man"><circle cy="-9" r="3.5" fill="${c}"/><path d="M0 -5 V4 M0 4 L-4 11 M0 4 L4 11 M-5 -1 H5" stroke="${c}" stroke-width="2" stroke-linecap="round"/><rect x="5" y="-3" width="7" height="8" rx="1" fill="${c}"/></g>`}</g>
          <text x="${x + 80}" y="279" text-anchor="middle" class="t-strong" font-size="13">${a}</text><text x="${x + 80}" y="297" text-anchor="middle" font-size="11">${b}</text></g>`; }).join("")}
      </svg><p class="wa-say" id="waSay">Three ways out. Tap one.</p></div>${cap("Costs: Cottier et al., Epoch AI. File size is arithmetic: 10¹² weights at 2 bytes each.")}`; },
  init: fr => {
    const SAY = ["<b>Copy the file.</b> Meta’s first LLaMA weights leaked online about a week after release in 2023.", "<b>Distill it.</b> In February 2026, Anthropic said three labs used 24,000+ fake accounts and 16 million exchanges to distill Claude.", "<b>Walk it out.</b> RAND’s SL3 is about insiders: anyone with access is a door."];
    fr.querySelectorAll(".wa-ex").forEach(g => g.addEventListener("click", () => { fr.querySelectorAll(".wa-ex").forEach(x => x.classList.toggle("sel", x === g)); fr.querySelector("#waSay").innerHTML = SAY[+g.dataset.i]; }));
  } };
const LV = [["SL1", "Hobbyist hackers"], ["SL2", "Professional opportunists"], ["SL3", "Crime groups, insiders"], ["SL4", "Standard state operations"], ["SL5", "Top nation-state operations"]];
A["weights-3a"] = { html: () => {
    const rings = LV.map(([n], i) => { const r = 120 - i * 21, last = i === 4; return `<circle class="rg-ring" data-i="${i}" cx="140" cy="150" r="${r}" fill="none" stroke-width="${last ? 2 : 6}" ${last ? `stroke-dasharray="4 6"` : ""}/>`; }).join("");
    return `<div class="k-col rg"><div class="rg-w">
      <svg viewBox="0 0 280 300" class="k-svg" aria-label="RAND's five security levels as rings around the weights, with attackers of five tiers trying to reach them.">
        ${rings}
        <circle cx="140" cy="150" r="26" fill="var(--amber)" opacity=".16" class="k-throb"/><circle cx="140" cy="150" r="16" fill="var(--amber)" id="rgCore"/>
        <text x="140" y="154" text-anchor="middle" font-size="10" style="fill:var(--ink)" font-weight="800">W</text>
        <g id="rgA" opacity="0"><circle r="7" fill="var(--coral)"/><text y="-12" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--coral)" id="rgAt">T1</text></g>
        <circle id="rgHit" r="0" fill="none" stroke="#2fd27a" stroke-width="3"/>
      </svg>
      <ol class="rg-l" id="rgL">${LV.map(([n, d], i) => `<li data-i="${i}"><b>${n}</b><span>${d}</span><i></i></li>`).join("")}</ol></div>
      <div class="k-seg" id="rgB">${[1, 2, 3, 4].map(v => `<button type="button" class="k-b" data-v="${v}">Vault at SL${v}</button>`).join("")}<button type="button" class="k-b rg-5" disabled>SL5 · not yet possible</button></div>
    </div>${cap("RAND, “Securing AI Model Weights” (2024). Labs told RAND SL5 would take at least five years.")}`; },
  init: fr => {
    let lvl = 3, tier = 0, t = 0;
    const A_ = fr.querySelector("#rgA"), hit = fr.querySelector("#rgHit"), lis = [...fr.querySelectorAll("#rgL li")];
    const R = i => 120 - i * 21;
    const paint = () => { fr.querySelectorAll(".rg-ring").forEach(r => { const i = +r.dataset.i; r.classList.toggle("built", i < lvl); }); lis.forEach((l, i) => { l.className = i < lvl ? "safe" : "open"; }); };
    K.tabs(fr, "#rgB .k-b:not(.rg-5)", v => { lvl = +v; paint(); t = 0; }, 3);
    K.onEnter(fr, () => { tier = 0; t = 0; });
    K.raf(fr, dt => {
      t += dt / 2200; const ang = -2.4 + tier * 1.25, stopR = tier < lvl ? R(tier) + 8 : 18;
      const d = t < .7 ? K.lerp(150, stopR, t / .7) : stopR;
      A_.setAttribute("transform", `translate(${(140 + d * Math.cos(ang)).toFixed(1)} ${(150 + d * Math.sin(ang)).toFixed(1)})`);
      A_.setAttribute("opacity", t < .05 ? t * 20 : t > .95 ? (1 - t) * 20 : 1);
      fr.querySelector("#rgAt").textContent = LV[tier][0].replace("SL", "Tier ");
      const blocked = tier < lvl;
      lis.forEach((l, i) => l.classList.toggle("now", i === tier));
      if (t >= .7) { if (blocked) { hit.setAttribute("cx", (140 + stopR * Math.cos(ang)).toFixed(1)); hit.setAttribute("cy", (150 + stopR * Math.sin(ang)).toFixed(1)); hit.setAttribute("r", ((t - .7) * 60).toFixed(1)); hit.setAttribute("opacity", (1 - (t - .7) / .3).toFixed(2)); } else fr.querySelector("#rgCore").classList.add("hit"); }
      else { hit.setAttribute("r", 0); fr.querySelector("#rgCore").classList.remove("hit"); }
      if (t >= 1) { t = 0; tier = (tier + 1) % 5; }
    });
    paint();
  } };
})();
(() => {
const A = window.AX, cap = t => `<p class="cap">${t}</p>`;
const big = n => n >= 1e12 ? (n / 1e12).toFixed(n < 1e13 ? 1 : 0).replace(/\.0$/, "") + " trillion" : n >= 1e9 ? (n / 1e9).toFixed(n < 1e10 ? 1 : 0).replace(/\.0$/, "") + " billion" : Math.round(n).toLocaleString("en-US");
const LEV = [["Chip", "1 GPU", 1e3, "~1 kW"], ["Server", "8 GPUs", 14.3e3, "14.3 kW"], ["Rack", "72 GPUs", 1.2e5, "~120 kW"], ["Cluster", "~100k GPUs", 1.2e8, "~120 MW"], ["Campus", "Abilene, planned", 1.2e9, "1.2 GW"]];
A["ooms-1a"] = { html: () => {
    const X = y => 60 + (y - 2019) / 8 * 330, Y = o => 250 - o / 12 * 220;
    return `<div class="k-col oc"><svg viewBox="0 0 460 290" class="k-svg" aria-label="Effective compute in OOMs above GPT-2: GPT-4 about 4.5 to 6 OOMs higher in 2023, and Aschenbrenner's 2027 projection about 7.5 to 12.">
        ${[0, 2, 4, 6, 8, 10, 12].map(o => `<line x1="56" x2="420" y1="${Y(o)}" y2="${Y(o)}" stroke="var(--rule)" stroke-width=".6"/><text x="48" y="${Y(o) + 4}" text-anchor="end" font-size="11">${o}</text>`).join("")}
        <text x="18" y="140" font-size="11" text-anchor="middle" transform="rotate(-90 18 140)">OOMs above GPT-2</text>
        ${[2019, 2023, 2027].map(y => `<text x="${X(y)}" y="270" text-anchor="middle" font-size="12">${y}</text>`).join("")}
        <rect x="${X(2023) - 7}" y="${Y(6)}" width="14" height="${Y(4.5) - Y(6)}" rx="3" fill="var(--paper)" opacity=".35" class="k-grow-y" style="--d:.9s"/>
        <rect x="${X(2027) - 12}" y="${Y(12)}" width="24" height="${Y(7.5) - Y(12)}" rx="4" fill="var(--amber)" fill-opacity=".12" stroke="var(--amber)" stroke-dasharray="4 4" class="k-grow-y oc-box" style="--d:1.8s"/>
        <path d="M${X(2019)} ${Y(0)} L${X(2023)} ${Y(5.25)}" stroke="var(--paper)" stroke-width="2.5" fill="none" pathLength="100" class="k-draw" style="--d:.2s;--t:1s"/>
        <path d="M${X(2023)} ${Y(5.25)} L${X(2027)} ${Y(9.75)}" stroke="var(--amber)" stroke-width="2.5" stroke-dasharray="6 6" fill="none" class="k-ants"/>
        <path d="M${X(2027) + 14} ${Y(9.75)} h34" stroke="var(--amber)" stroke-width="2" marker-end="url(#ocArr)" class="k-fade" style="--d:2.4s"/><defs><marker id="ocArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="var(--amber)"/></marker></defs>
        <text x="${X(2027) + 18}" y="${Y(9.75) - 10}" font-size="11" style="fill:var(--amber);--d:2.4s" class="k-fade">starting line</text>
        ${[[2019, 0, "GPT-2", "preschooler"], [2023, 5.25, "GPT-4", "smart high schooler"], [2027, 9.75, "AGI?", "his projection"]].map(([y, o, a, b], i) => `<g class="oc-p k-pop" data-i="${i}" style="--d:${(.2 + i * .9).toFixed(1)}s"><circle cx="${X(y)}" cy="${Y(o)}" r="16" fill="transparent"/><circle cx="${X(y)}" cy="${Y(o)}" r="7" fill="var(--ink)" stroke="${i === 2 ? "var(--amber)" : "var(--paper)"}" stroke-width="2.5"/><text x="${X(y) + (i === 2 ? -16 : 14)}" y="${Y(o) - 14}" text-anchor="${i === 2 ? "end" : "start"}" class="t-strong" font-size="14">${a}</text><text x="${X(y) + (i === 2 ? -16 : 14)}" y="${Y(o) + 2}" text-anchor="${i === 2 ? "end" : "start"}" font-size="11">${b}</text></g>`).join("")}
        <circle id="ocDot" r="6" fill="var(--amber)" class="oc-dot"/>
      </svg>
      <div class="oc-out"><span id="ocY">2019</span><b id="ocX">×1</b><span id="ocS">effective compute vs GPT-2</span></div>
    </div>${cap("Aschenbrenner’s count of effective compute. Bars are his ranges; 2027 is his projection.")}`; },
  init: fr => {
    const X = y => 60 + (y - 2019) / 8 * 330, Y = o => 250 - o / 12 * 220;
    let u = 0, hold = -1;
    const at = u => { const y = 2019 + u * 8, o = u <= .5 ? u / .5 * 5.25 : 5.25 + (u - .5) / .5 * 4.5; return [y, o]; };
    const put = () => { const [y, o] = at(u); const d = fr.querySelector("#ocDot"); d.setAttribute("cx", X(y).toFixed(1)); d.setAttribute("cy", Y(o).toFixed(1)); fr.querySelector("#ocY").textContent = Math.floor(y); fr.querySelector("#ocX").textContent = "×" + big(Math.pow(10, o)); };
    const RNG = ["×1 · the baseline", "×30,000 to ×1 million", "×30 million to ×1 trillion"];
    fr.querySelectorAll(".oc-p").forEach(g => g.addEventListener("click", () => { hold = +g.dataset.i; u = hold / 2; put(); fr.querySelector("#ocX").textContent = RNG[hold].split(" · ")[0]; fr.querySelector("#ocS").textContent = ["GPT-2, the baseline", "GPT-4 vs GPT-2: 4.5 to 6 OOMs", "2027 projection: 7.5 to 12 OOMs"][hold]; }));
    K.onEnter(fr, () => { u = 0; hold = -1; fr.querySelector("#ocS").textContent = "effective compute vs GPT-2"; });
    K.raf(fr, dt => { if (hold >= 0) return; u += dt / 6000; if (u > 1.25) u = 0; const v = u; u = Math.min(1, u); put(); u = v; });
  } };
A["ooms-2b"] = { html: () => `<div class="k-col zo">
      <div class="zo-w"><svg viewBox="0 0 300 220" class="k-svg" id="zoS" aria-label="A zoom from one chip to a server, a rack, a cluster and a campus."></svg>
        <div class="zo-r"><p class="k-k" id="zoK">Level 1 of 5</p><p class="zo-n" id="zoN">Chip</p><p class="zo-p" id="zoP">~1 kW</p><p class="zo-g" id="zoG">1 GPU</p></div></div>
      <div class="k-seg" id="zoB">${LEV.map(([n], i) => `<button type="button" class="k-b" data-v="${i}">${n}</button>`).join("")}</div>
    </div>${cap("Drawings are schematic. Power: chip ~1 kW, server 14.3 kW, rack ~120 kW, cluster ~120 MW (my estimate), campus 1.2 GW (Abilene, planned).")}`,
  init: fr => {
    const S = fr.querySelector("#zoS");
    const chip = (x, y, s) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s * .12}" fill="#1b3550" stroke="var(--amber)" stroke-width="${Math.max(.6, s * .04)}"/>${s > 30 ? `<rect x="${x + s * .28}" y="${y + s * .28}" width="${s * .44}" height="${s * .44}" fill="var(--amber)" fill-opacity=".5"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${x + s * (.2 + i * .12)} ${y} v-${s * .1} M${x + s * (.2 + i * .12)} ${y + s} v${s * .1}" stroke="var(--amber)" stroke-width="1.5"/>`).join("") : ""}`;
    const SC = [
      () => chip(110, 70, 80),
      () => `<rect x="30" y="60" width="240" height="100" rx="8" fill="var(--ink-2)" stroke="var(--paper)" stroke-width="1.5"/>` + Array.from({ length: 8 }, (_, i) => chip(46 + (i % 4) * 56, 72 + Math.floor(i / 4) * 44, 34)).join(""),
      () => `<rect x="100" y="8" width="100" height="204" rx="5" fill="var(--ink-2)" stroke="var(--paper)" stroke-width="1.5"/>` + Array.from({ length: 18 }, (_, i) => `<rect x="106" y="${14 + i * 10.9 + (i > 8 ? 4 : 0)}" width="88" height="8" rx="1.5" fill="#16324a"/>` + Array.from({ length: 4 }, (_, k) => `<rect x="${110 + k * 21}" y="${15.5 + i * 10.9 + (i > 8 ? 4 : 0)}" width="15" height="5" rx="1" fill="var(--amber)" opacity=".75"/>`).join("")).join(""),
      () => Array.from({ length: 8 }, (_, r) => Array.from({ length: 22 }, (_, c) => `<rect x="${14 + c * 12.4}" y="${22 + r * 24}" width="9" height="18" rx="1" fill="var(--amber)" opacity="${(.35 + ((r * 7 + c * 3) % 10) / 16).toFixed(2)}" class="zo-blink" style="animation-delay:${(-((r * 13 + c * 7) % 23) / 10).toFixed(1)}s"/>`).join("")).join("") + `<text x="150" y="216" text-anchor="middle" font-size="10" style="fill:var(--faint)">one dot ≈ 8 racks</text>`,
      () => `<rect x="6" y="6" width="288" height="208" rx="8" fill="#0a1320" stroke="var(--rule)"/>` + Array.from({ length: 8 }, (_, i) => `<rect x="${18 + (i % 4) * 68}" y="${24 + Math.floor(i / 4) * 92}" width="58" height="72" rx="3" fill="#13263b" stroke="var(--amber)" stroke-width="1.2"/>` + Array.from({ length: 6 }, (_, k) => `<rect x="${24 + (i % 4) * 68 + (k % 2) * 24}" y="${32 + Math.floor(i / 4) * 92 + Math.floor(k / 2) * 20}" width="20" height="14" rx="1" fill="var(--amber)" opacity=".5"/>`).join("")).join("") + `<path d="M6 116 H294" stroke="var(--beat)" stroke-width="2" stroke-dasharray="6 5" class="k-ants"/><text x="150" y="112" text-anchor="middle" font-size="10" style="fill:var(--beat)">power and fiber</text>`
    ];
    const G = ["1 GPU", "8 GPUs", "72 GPUs", "~100,000 GPUs", "several hundred thousand GPUs"];
    let lvl = 0, t = 0, auto = true;
    const go = (i, from) => {
      lvl = i; S.innerHTML = `<g class="zo-new">${SC[i]()}</g>`;
      if (from != null) S.insertAdjacentHTML("afterbegin", `<g class="zo-old">${SC[from]()}</g>`);
      fr.querySelector("#zoK").textContent = `Level ${i + 1} of 5`; fr.querySelector("#zoN").textContent = LEV[i][0]; fr.querySelector("#zoP").textContent = LEV[i][3]; fr.querySelector("#zoG").textContent = i === 4 ? "Stargate Abilene, planned" : G[i];
      fr.querySelectorAll("#zoB .k-b").forEach((b, k) => b.classList.toggle("on", k === i));
    };
    fr.querySelectorAll("#zoB .k-b").forEach((b, i) => b.addEventListener("click", () => { auto = false; go(i, lvl !== i ? lvl : null); }));
    K.onEnter(fr, () => { auto = true; t = 0; go(0); });
    K.raf(fr, dt => { if (!auto) return; t += dt; if (t > 2400) { t = 0; go((lvl + 1) % 5, lvl < 4 ? lvl : null); } });
    go(0);
  } };
A["ooms-3b"] = { html: () => `<div class="k-col gl">
      <div class="gl-st">${LEV.map(([n, s, , p], i) => `<div class="gl-l" style="--w:${40 + i * 15}%;--d:${(i * .15).toFixed(2)}s"><b>${n}</b><span>${p}</span></div>${i < 4 ? `<button type="button" class="gl-s" data-i="${i}" style="--w:${47 + i * 15}%"><i></i><i></i><i></i></button>` : ""}`).reverse().join("")}</div>
      <div class="gl-card" id="glC"></div>
    </div>${cap("My bet: each new OOM makes the glue a bigger share of the bill. Examples of glue are general categories, not picks.")}`,
  init: fr => {
    const G = [["Chip → server", "Boards, power delivery and NVLink between eight GPUs."], ["Server → rack", "NVLink switches and a copper spine that make 72 GPUs act as one, plus liquid cooling."], ["Rack → cluster", "The network: switches and optical interconnect tying thousands of racks together."], ["Cluster → campus", "Power delivery inside the building, cooling plants, and software that keeps a whole campus busy."]];
    const seams = [...fr.querySelectorAll(".gl-s")];
    const show = i => { seams.forEach(s => s.classList.toggle("on", +s.dataset.i === i)); fr.querySelector("#glC").innerHTML = `<p class="k-k">${G[i][0]}</p><p>${G[i][1]}</p>`; };
    let auto = true, k = 0;
    seams.forEach(s => s.addEventListener("click", () => { auto = false; show(+s.dataset.i); }));
    K.onEnter(fr, () => { auto = true; k = 0; show(0); });
    K.loop(fr, () => { if (auto) { k = (k + 1) % 4; show(k); } }, 2400);
    show(0);
  } };
})();
(() => {
const A = window.AX, cap = t => `<p class="cap">${t}</p>`;
const jack = (x, y) => `<g transform="translate(${x} ${y})" class="mo-jack">
  <line x1="-50" x2="50" y1="0" y2="0" stroke="var(--rule)" stroke-width="2"/>
  <path d="M-14 0 L0 -50 L14 0 M-8 -22 H8" stroke="var(--paper)" stroke-width="2.4" fill="none" stroke-linejoin="round"/>
  <path d="M-54 -38 V0" stroke="var(--faint)" stroke-width="2"/>
  <g><animateTransform attributeName="transform" type="rotate" values="-9 0 -50;9 0 -50;-9 0 -50" dur="2.2s" repeatCount="indefinite"/><rect x="-50" y="-54" width="90" height="7" rx="2" fill="var(--amber)"/><path d="M-50 -58 C-64 -52 -64 -36 -55 -32 L-50 -40 C-53 -44 -53 -50 -47 -51 Z" fill="var(--amber)"/></g>
  <circle cx="0" cy="-50" r="3.2" fill="var(--paper)"/>
  <line x1="36" y1="-47" x2="34" y2="-18" stroke="var(--paper)" stroke-width="2"/>
  <g><animateTransform attributeName="transform" type="rotate" from="0 34 -18" to="360 34 -18" dur="2.2s" repeatCount="indefinite"/><circle cx="34" cy="-18" r="9" fill="var(--ink-2)" stroke="var(--paper)" stroke-width="2"/><rect x="31" y="-32" width="6" height="14" rx="2" fill="var(--paper)"/></g></g>`;
A["molecules-1a"] = { html: () => `<div class="k-col mf"><svg viewBox="0 0 520 290" class="k-svg" aria-label="A field of 1,200 dots, one per well, fills in under a year of drilling while a counter climbs to 100 gigawatts of fuel.">
      <text x="24" y="30" class="t-strong" font-size="17">Drill the gas: ~1,200 wells</text>
      <text x="24" y="50" font-size="13">One dot per well</text>
      <g id="mfF"></g>
      ${jack(420, 132)}
      <text x="312" y="190" class="mf-big" id="mfW">0</text><text x="436" y="190" font-size="15" class="t-strong">wells</text>
      <text x="312" y="216" font-size="14"><tspan id="mfG" class="mf-g">0</tspan> GW of fuel</text>
      <line x1="312" y1="240" x2="500" y2="240" stroke="var(--rule)" stroke-width="6" stroke-linecap="round"/>
      <line x1="312" y1="240" x2="312" y2="240" id="mfM" stroke="var(--amber)" stroke-width="6" stroke-linecap="round"/>
      <text x="312" y="262" font-size="12">0</text><text x="500" y="262" text-anchor="end" font-size="12">12 months</text>
      <text x="${(312 + 188 * 11 / 12).toFixed(1)}" y="282" text-anchor="end" font-size="12.5" id="mfU" class="mf-u">month <tspan id="mfMo">0</tspan></text>
    </svg></div>${cap("Fuel: about 1,200 new wells, under a year of drilling, could supply 100 GW (Aschenbrenner, 2024).")}`,
  init: fr => {
    const F = fr.querySelector("#mfF"), r = K.rng(11), ord = [];
    F.innerHTML = Array.from({ length: 1200 }, (_, i) => `<circle cx="${(27 + (i % 40) * 6.4).toFixed(1)}" cy="${(73 + Math.floor(i / 40) * 6.4).toFixed(1)}" r="2" class="mf-d"/>`).join("");
    const D = [...F.children]; for (let i = 0; i < 1200; i++) ord.push(i); for (let i = 1199; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ord[i], ord[j]] = [ord[j], ord[i]]; }
    let t = 0, n = 0;
    const reset = () => { t = 0; n = 0; D.forEach(d => d.classList.remove("on")); fr.querySelector(".mf-u").classList.remove("done"); };
    K.onEnter(fr, reset);
    K.raf(fr, dt => {
      if (t >= 1) return; t = Math.min(1, t + dt / 6000);
      const want = Math.round(1200 * (1 - Math.pow(1 - t, 1.6)));
      while (n < want) D[ord[n++]].classList.add("on");
      fr.querySelector("#mfW").textContent = n.toLocaleString("en-US");
      fr.querySelector("#mfG").textContent = Math.round(n / 12);
      const mo = t * 11; fr.querySelector("#mfMo").textContent = Math.floor(mo);
      fr.querySelector("#mfM").setAttribute("x2", (312 + 188 * mo / 12).toFixed(1));
      if (t >= 1) { fr.querySelector("#mfU").innerHTML = "under a year"; fr.querySelector(".mf-u").classList.add("done"); }
    });
  } };
const NODES = [["Gas well", "var(--amber)", "Months to drill. Plenty of it."], ["Turbine", "var(--coral)", "Burns the gas and spins a generator. Slots booked into 2031."], ["Transformer", "var(--coral)", "Steps the voltage up and down. Also backlogged."], ["Substation", "var(--coral)", "Ties the plant to the grid and the site. Needs permits and interconnection."], ["Rack", "var(--beat)", "Where power turns into tokens, once it arrives."]];
const ICON = [`<path d="M-11 14 L0 -14 L11 14 M-7 3 H7 M-4 -5 H4"/>`, `<circle r="12"/><path d="M0 0 L0 -11 M0 0 L9.5 5.5 M0 0 L-9.5 5.5"><animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="3s" repeatCount="indefinite"/></path>`, `<circle cx="-5" r="8"/><circle cx="5" r="8"/>`, `<path d="M-12 13 V-6 M12 13 V-6 M-12 -6 H12 M-12 4 H12 M-6 -13 V-6 M6 -13 V-6"/>`, `<rect x="-10" y="-14" width="20" height="28"/><path d="M-6 -7 H6 M-6 0 H6 M-6 7 H6"/>`];
})();
(() => {
const A = window.AX, cap = t => `<p class="cap">${t}</p>`;
const GRID = [["Grid", "AC", 0, "Power arrives as high-voltage AC."], ["Substation", "step down", 1, "Transformers step the voltage down. A conversion, and backlogged gear."], ["Switchgear", "AC", 0, "Breakers and switching for the building."], ["UPS", "AC→DC→AC", 1, "Batteries store DC, so power is turned to DC and back to AC. Two conversions in one box."], ["Rack PSU", "AC→DC", 1, "The rack’s power supply turns it to DC, finally."], ["GPU", "DC", 0, "The chip only ever wanted DC."]];
const FC = [["Fuel cell", "makes DC", 0, "The cell makes DC directly from gas, no combustion."], ["800 V DC bus", "Kyber, 2027", 0, "Nvidia’s racks move to 800-volt DC with Kyber in 2027."], ["Rack → GPU", "DC", 0, "DC all the way to the chip."]];
A["bloom-1a"] = { html: () => {
    const box = (x, y, w, [a, b, c], k, i) => `<g class="cv-b" data-k="${k}" data-i="${i}"><rect x="${x}" y="${y}" width="${w}" height="50" rx="6" fill="var(--ink-2)" stroke="${k === "f" || a === "GPU" ? "var(--beat)" : "var(--rule)"}" stroke-width="1.5"/><text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" font-size="12.5" class="t-strong">${a}</text><text x="${x + w / 2}" y="${y + 38}" text-anchor="middle" font-size="10.5">${b}</text>${c ? `<g transform="translate(${x + w - 4} ${y + 4})"><circle r="9" fill="var(--coral)"/><path d="M-4 -1 a4.5 4.5 0 1 1 1.5 4.5" fill="none" stroke="var(--ink)" stroke-width="1.8" class="cv-spin"/></g>` : ""}</g>`;
    return `<div class="k-col cv"><svg viewBox="0 0 460 290" class="k-svg" aria-label="Today, grid power passes a substation, switchgear, a UPS and a rack power supply, converting between AC and DC several times. A fuel cell makes DC and can feed an 800-volt DC bus straight to the rack.">
      <text x="14" y="30" class="t-strong" font-size="15">Grid power today</text><text x="446" y="30" text-anchor="end" font-size="13" style="fill:var(--coral)" font-weight="700"><tspan id="cvN">0</tspan> conversions</text>
      <path d="M22 77 H440" stroke="var(--rule)" stroke-width="2" stroke-dasharray="3 5"/>
      ${GRID.map((g, i) => box(14 + i * 74, 52, i === 5 ? 60 : 64, g, "g", i)).join("")}
      <g id="cvT"></g>
      <text x="14" y="170" class="t-strong" font-size="15">Fuel cell, 800 V DC</text><text x="446" y="170" text-anchor="end" font-size="13" style="fill:var(--beat)" font-weight="700">0 conversions</text>
      <path d="M22 207 H440" stroke="var(--beat)" stroke-width="2" stroke-opacity=".4"/>
      ${FC.map((g, i) => box([14, 168, 322][i], 182, i === 2 ? 126 : 120, g, "f", i)).join("")}
      <g id="cvB"></g>
      <text x="230" y="270" text-anchor="middle" font-size="12.5" id="cvSay">Tap a box.</text>
    </svg></div>${cap("Simplified. Nvidia moves its racks to 800 V DC with Kyber in 2027; today’s chain converts AC and DC several times. Losses drawn for illustration.")}`; },
  init: fr => {
    const T = fr.querySelector("#cvT"), B = fr.querySelector("#cvB"), conv = [88 + 74 - 4, 14 + 3 * 74 + 60, 14 + 4 * 74 + 60];
    let ps = [], qs = [], acc = 0, n = 0;
    fr.querySelectorAll(".cv-b").forEach(g => g.addEventListener("click", () => { fr.querySelectorAll(".cv-b").forEach(x => x.classList.toggle("sel", x === g)); const d = (g.dataset.k === "g" ? GRID : FC)[+g.dataset.i]; fr.querySelector("#cvSay").textContent = `${d[0]}: ${d[3]}`; }));
    K.onEnter(fr, () => { n = 0; });
    K.raf(fr, dt => {
      acc += dt; if (acc > 260) { acc = 0; ps.push({ x: 22, y: 77, a: 1, d: 0 }); qs.push({ x: 22 }); }
      ps.forEach(p => { if (p.d) { p.y += dt * .05; p.a -= dt / 500; return; } const nx = p.x + dt * .1; conv.forEach(c => { if (p.x < c && nx >= c && Math.random() < .28) { p.d = 1; n++; } }); p.x = nx; });
      qs.forEach(q => q.x += dt * .14);
      ps = ps.filter(p => p.x < 440 && p.a > 0); qs = qs.filter(q => q.x < 440);
      T.innerHTML = ps.map(p => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.6" fill="${p.d ? "var(--coral)" : "#f2b84b"}" opacity="${Math.max(0, p.a).toFixed(2)}"/>`).join("");
      B.innerHTML = qs.map(q => `<circle cx="${q.x.toFixed(1)}" cy="207" r="3.6" fill="var(--beat)"/>`).join("");
      fr.querySelector("#cvN").textContent = 3;
    });
  } };
A["bloom-2a"] = { html: () => `<div class="k-col ta"><svg viewBox="0 0 460 330" class="k-svg" aria-label="Time to power: Bloom delivered to Oracle in 55 days, while a gas turbine ordered in 2026 arrives around 2031. Below, a solid oxide cell: oxygen ions cross a ceramic electrolyte and react with fuel without combustion, releasing electrons as DC.">
      <text x="14" y="22" class="t-strong" font-size="15">Time to power</text>
      ${[2026, 2027, 2028, 2029, 2030, 2031].map((y, i) => `<text x="${110 + i * 66}" y="110" text-anchor="middle" font-size="11">${y}</text>`).join("")}
      <text x="100" y="52" text-anchor="end" font-size="12.5" class="t-strong">Fuel cells</text><rect x="110" y="40" height="16" rx="3" fill="var(--beat)" id="taF" width="0"/><text x="120" y="53" font-size="12" style="fill:var(--beat)" font-weight="700" id="taFt"></text>
      <text x="100" y="82" text-anchor="end" font-size="12.5" class="t-strong">Gas turbine</text><rect x="110" y="70" height="16" rx="3" fill="var(--coral)" id="taT" width="0"/><text x="116" y="83" font-size="11.5" style="fill:var(--ink)" font-weight="700" id="taTt"></text>
      <text x="14" y="148" class="t-strong" font-size="15">Inside a solid oxide cell</text>
      <rect x="70" y="160" width="250" height="34" rx="4" fill="#13283a" stroke="var(--beat)"/><text x="195" y="182" text-anchor="middle" font-size="12" class="t-strong">Air side: oxygen in</text>
      <rect x="70" y="194" width="250" height="44" fill="#3a3220" stroke="#b49450"/><text x="60" y="220" text-anchor="end" font-size="11.5">O²⁻ ions</text><text x="330" y="220" font-size="11.5">ceramic</text>
      <rect x="70" y="238" width="250" height="34" rx="4" fill="#1d2433" stroke="var(--amber)"/><text x="195" y="260" text-anchor="middle" font-size="12" class="t-strong" id="taFuel">Fuel side: gas in, no flame</text>
      <path id="taLoop" d="M320 255 H380 V160 H420 M420 160 V120 H380 V177 H320" fill="none" stroke="var(--beat)" stroke-width="1.6" stroke-dasharray="4 4"/>
      <g transform="translate(420 140)"><rect x="-20" y="-20" width="40" height="40" rx="5" fill="var(--ink-2)" stroke="var(--beat)" stroke-width="2" id="taG"/><text y="5" text-anchor="middle" font-size="11" font-weight="800" class="t-strong">GPU</text></g>
      <g id="taI"></g><g id="taE"></g>
      <text x="195" y="298" text-anchor="middle" font-size="12">Electrons take the outside path: that’s the power.</text>
    </svg><div class="k-seg"><button type="button" class="k-b on" id="taGo">Fuel on</button></div></div>${cap("Oracle delivery per Bloom (Apr 2026). Turbine timing per GE Vernova’s reservations, Utility Dive (July 2026).")}`,
  init: fr => {
    let t = 0, fuel = true, ions = [], el = [], acc = 0;
    const loop = fr.querySelector("#taLoop"), LL = loop.getTotalLength();
    fr.querySelector("#taGo").addEventListener("click", e => { fuel = !fuel; e.target.textContent = fuel ? "Fuel on" : "Fuel off"; e.target.classList.toggle("on", fuel); fr.querySelector("#taFuel").textContent = fuel ? "Fuel side: gas in, no flame" : "Fuel side: no gas, no power"; });
    K.onEnter(fr, () => { t = 0; });
    K.raf(fr, dt => {
      t += dt;
      const fd = Math.min(55, t / 1400 * 55); fr.querySelector("#taF").setAttribute("width", Math.max(3, fd / 365 * 66).toFixed(1)); fr.querySelector("#taFt").textContent = Math.round(fd) + " days" + (fd >= 55 ? " (Oracle)" : ""); fr.querySelector("#taFt").setAttribute("x", (116 + Math.max(3, fd / 365 * 66)).toFixed(1));
      const ty = Math.min(5, t / 5200 * 5); fr.querySelector("#taT").setAttribute("width", (ty * 66).toFixed(1)); fr.querySelector("#taTt").textContent = ty > 1.6 ? (ty >= 5 ? "ordered now, ships ~2031" : `${ty.toFixed(1)} years and counting`) : "";
      if (t > 9000) t = 0;
      acc += dt; if (fuel && acc > 220) { acc = 0; ions.push({ x: 85 + Math.random() * 220, y: 196 }); }
      ions.forEach(i => { i.y += dt * .03; if (i.y > 236 && !i.done) { i.done = true; el.push({ d: 0 }); } });
      ions = ions.filter(i => i.y < 238);
      el.forEach(e => e.d += dt * .09); el = el.filter(e => e.d < LL);
      fr.querySelector("#taI").innerHTML = ions.map(i => `<circle cx="${i.x.toFixed(1)}" cy="${i.y.toFixed(1)}" r="4" fill="#f2b84b"/><text x="${(i.x + 6).toFixed(1)}" y="${(i.y - 3).toFixed(1)}" font-size="7.5" style="fill:#f2b84b">2−</text>`).join("");
      fr.querySelector("#taE").innerHTML = el.map(e => { const p = loop.getPointAtLength(e.d); return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3" fill="var(--beat)"/>`; }).join("");
      fr.querySelector("#taG").classList.toggle("on", el.length > 2);
    });
  } };
A["bloom-3a"] = { html: () => `<div class="k-col pc">
      <p class="k-k">Power a campus of</p><p class="pc-big"><b id="pcMW">300</b> MW</p>
      <input type="range" id="pcR" min="50" max="1000" step="10" value="300" class="pc-r" aria-label="Campus size in megawatts">
      <div class="pc-g" id="pcG">${Array.from({ length: 100 }, (_, i) => `<i style="--k:${i}"></i>`).join("")}</div>
      <div class="pc-o"><p><b id="pcS">924</b> Energy Servers</p><p><b id="pcM">1.8</b> months of planned output</p><p><b id="pcK">2,500</b> NVL72 racks</p></div>
    </div>${cap("Each square is 10 MW. 325 kW per Energy Server; output at Bloom’s planned 2 GW a year; racks at about 120 kW each.")}`,
  init: fr => {
    const cells = [...fr.querySelectorAll("#pcG i")];
    K.slider(fr, "#pcR", v => {
      fr.querySelector("#pcMW").textContent = v.toLocaleString("en-US");
      const n = Math.round(v / 10); cells.forEach((c, i) => { const on = i < n; if (on && !c.classList.contains("on")) c.style.setProperty("--k", i - (cells.findIndex(x => !x.classList.contains("on")) || 0)); c.classList.toggle("on", on); });
      fr.querySelector("#pcS").textContent = Math.ceil(v * 1000 / 325).toLocaleString("en-US");
      fr.querySelector("#pcM").textContent = (v / 2000 * 12).toFixed(1);
      fr.querySelector("#pcK").textContent = Math.round(v * 1000 / 120).toLocaleString("en-US");
    });
    K.onEnter(fr, () => { const r = fr.querySelector("#pcR"); r.value = 50; r.dispatchEvent(new Event("input")); let v = 50; const iv = setInterval(() => { if (!K.active(fr) || v >= 300) return clearInterval(iv); v += 10; r.value = v; r.dispatchEvent(new Event("input")); }, 50); });
  } };
})();
(() => {
const A = window.AX, cap = t => `<p class="cap">${t}</p>`;
const G = n => window.__H.get(n);
const MS = .92, MX = 28, MY = 40;
const sites = () => G("STARGATE").map(([name, x, y, gw, dx, dy, anchor, note]) => ({ name, gw, dx, dy, anchor, note, x: MX + x * MS, y: MY + y * MS }));
const usMap = id => `<defs><pattern id="${id}d" width="8" height="13.86" patternUnits="userSpaceOnUse"><circle cx="4" cy="3.46" r="1.3" fill="var(--paper)" fill-opacity=".15"/><circle cx="0" cy="10.39" r="1.3" fill="var(--paper)" fill-opacity=".15"/><circle cx="8" cy="10.39" r="1.3" fill="var(--paper)" fill-opacity=".15"/></pattern><clipPath id="${id}c"><path d="${G("US48")}" transform="translate(${MX} ${MY}) scale(${MS})"/></clipPath></defs>
  <path class="fl-land" d="${G("US48")}" transform="translate(${MX} ${MY}) scale(${MS})"/>
  <rect x="${MX - 4}" y="${MY - 4}" width="412" height="262" fill="url(#${id}d)" clip-path="url(#${id}c)"/>`;
const curve = (a, b, k) => { const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; return `M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${(mx + (b.y - a.y) * k).toFixed(1)} ${(my - (b.x - a.x) * k).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`; };
const LINKS = [[3, 0, .3], [0, 2, .3], [1, 4, .14], [2, 5, .16], [4, 5, .4], [5, 6, .5], [2, 6, .12], [3, 4, .12]];
A["fleet-1a"] = { html: () => {
    const Y = L => 300 - (L - 1) * 62, X = yr => 96 + (yr - 2022) * 42;
    const ladder = [[2022, 1, "10 MW"], [2024, 2, "100 MW"], [2026, 3, "1 GW"], [2028, 4, "10 GW"], [2030, 5, "100 GW"]];
    const live = Math.log10(300), plan = Math.log10(1200);
    return `<div class="k-col la"><svg viewBox="0 0 460 350" class="k-svg" aria-label="Log-scale ladder of cluster power from 10 megawatts in 2022 to 100 gigawatts in 2030, with Stargate Abilene at 0.3 gigawatts live and 1.2 planned in April 2026.">
        ${ladder.map(([, , l], i) => `<line x1="88" y1="${Y(i + 1)}" x2="450" y2="${Y(i + 1)}" stroke="var(--rule)" stroke-width=".7"/><text x="80" y="${Y(i + 1) + 5}" text-anchor="end" font-size="14">${l}</text>`).join("")}
        <polyline points="${ladder.map(([y, L]) => `${X(y)},${Y(L)}`).join(" ")}" fill="none" stroke="var(--paper)" stroke-width="1.8" stroke-dasharray="5 5" opacity=".75" pathLength="100" class="la-line"/>
        ${ladder.map(([y, L], i) => `<g class="la-r k-pop" data-i="${i}" style="--d:${(.2 + i * .45).toFixed(2)}s"><circle cx="${X(y)}" cy="${Y(L)}" r="16" fill="transparent"/><circle cx="${X(y)}" cy="${Y(L)}" r="7" fill="var(--paper)" class="la-dot"/>${i ? `<text x="${X(y) - 24}" y="${Y(L) + 30}" font-size="11" font-weight="800" style="fill:var(--violet)">×10</text>` : ""}</g><text x="${X(y)}" y="330" text-anchor="middle" font-size="13">${y}</text>`).join("")}
        <text x="${X(2030) - 14}" y="${Y(5) + 5}" text-anchor="end" font-size="13">more than 20% of US power</text>
        <line x1="${X(2026.29)}" y1="${Y(live)}" x2="${X(2026.29)}" y2="${Y(plan)}" stroke="var(--beat)" stroke-width="1.6"/>
        <circle cx="${X(2026.29)}" cy="${Y(live)}" r="7" fill="var(--beat)" class="k-throb"/>
        <circle cx="${X(2026.29)}" cy="${Y(plan)}" r="7" fill="var(--ink)" stroke="var(--beat)" stroke-width="2" stroke-dasharray="3 3" class="k-spin" style="--t:6s"/>
        <text x="${X(2026.29) + 14}" y="${Y(live) + 5}" font-size="13" style="fill:var(--beat)">Abilene live, Apr 2026: 0.3 GW</text>
        <text x="${X(2026.29) + 14}" y="${Y(plan) + 18}" font-size="13" style="fill:var(--beat)">planned: 1.2 GW</text>
        <text x="110" y="40" class="la-yr" id="laY">2022</text>
      </svg><p class="la-say" id="laSay">Tap a rung.</p></div>${cap("One cluster per rung, ten times bigger every two years (dashed). Abilene in April 2026, per Epoch AI (blue).")}`; },
  init: fr => {
    const SAY = ["<b>10 MW, 2022.</b> The bottom rung.", "<b>100 MW, 2024.</b> Ten times that, two years later.", "<b>1 GW, 2026.</b> About one Abilene, as planned. It had 0.3 GW live in April.", "<b>10 GW, 2028.</b> About all of Stargate’s seven sites put together, 9+ GW by 2029.", "<b>100 GW, 2030.</b> More than a fifth of US electricity, in one cluster."];
    fr.querySelectorAll(".la-r").forEach(g => g.addEventListener("click", () => { fr.querySelectorAll(".la-r").forEach(x => x.classList.toggle("sel", x === g)); fr.querySelector("#laSay").innerHTML = SAY[+g.dataset.i]; }));
    let t = 0; K.onEnter(fr, () => { t = 0; });
    K.raf(fr, dt => { if (t > 2400) return; t += dt; fr.querySelector("#laY").textContent = 2022 + Math.min(8, Math.floor(t / 2400 * 9)); });
  } };
A["fleet-2a"] = { html: () => `<div class="k-col mv"><svg viewBox="0 0 460 330" class="k-svg" id="mvS" aria-label="Map of Stargate's seven US sites, with Abilene's planned expansion moving to the other sites."></svg>
      <div class="mv-row"><p class="mv-s" id="mvSay">Tap a site.</p></div></div>${cap("Stargate today, per Epoch AI (Apr 2026): seven US sites, 9+ GW planned by 2029. OpenAI moved Abilene’s extra 2.1 GW to other sites.")}`,
  init: fr => {
    const S = sites(), svg = fr.querySelector("#mvS"), tot = S.reduce((a, s) => a + s.gw, 0);
    svg.innerHTML = usMap("mv") + `<text x="20" y="22" class="t-strong" font-size="17">Not one 100 GW campus. Seven sites.</text>
      <circle id="mvGhost" cx="${S[0].x}" cy="${S[0].y}" r="${6.5 * Math.sqrt(3.3)}" fill="none" stroke="var(--coral)" stroke-dasharray="4 4"/>
      ${S.map((s, i) => `<g class="mv-site" data-i="${i}" transform="translate(${s.x.toFixed(1)} ${s.y.toFixed(1)})"><circle r="14" fill="transparent"/><circle class="mv-h" r="${(6.5 * Math.sqrt(s.gw)).toFixed(1)}" fill="var(--amber)" fill-opacity=".16" stroke="var(--amber)" stroke-opacity=".75"/><circle r="3.4" fill="${i === 0 ? "var(--beat)" : "var(--amber)"}"/></g><text x="${(s.x + s.dx).toFixed(1)}" y="${(s.y + s.dy).toFixed(1)}" text-anchor="${s.anchor}" font-size="11" class="t-strong mv-l">${s.name}</text>`).join("")}
      <g id="mvP"></g>
      <text x="20" y="306" class="t-strong" font-size="13"><tspan id="mvN">0.0</tspan> GW planned across the seven</text>`;
    const T = [1, 2, 3, 4, 5]; let ps = [], t = 0, done = false;
    const go = () => { t = 0; done = false; ps = Array.from({ length: 21 }, (_, k) => ({ to: T[k % T.length], u: -k * .04 })); fr.querySelector("#mvGhost").setAttribute("opacity", 1); };
    fr.querySelectorAll(".mv-site").forEach(g => g.addEventListener("click", () => { const s = S[+g.dataset.i]; fr.querySelectorAll(".mv-site").forEach(x => x.classList.toggle("sel", x === g)); fr.querySelector("#mvSay").innerHTML = `<b>${s.name}:</b> ${s.note || s.gw.toFixed(1) + " GW planned"}.`; }));
    K.onEnter(fr, go);
    K.raf(fr, dt => {
      t += dt; fr.querySelector("#mvN").textContent = Math.min(tot, t / 2200 * tot).toFixed(1);
      ps.forEach(p => p.u += dt / 1600);
      const a = S[0];
      fr.querySelector("#mvP").innerHTML = ps.filter(p => p.u > 0 && p.u < 1).map(p => { const b = S[p.to], e = 1 - Math.pow(1 - p.u, 2), x = K.lerp(a.x, b.x, e), y = K.lerp(a.y, b.y, e) - Math.sin(e * Math.PI) * 40; return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="var(--coral)" opacity="${(1 - p.u * .5).toFixed(2)}"/>`; }).join("");
      if (!done && ps.every(p => p.u >= 1)) { done = true; fr.querySelector("#mvGhost").setAttribute("opacity", .25); }
    });
  } };
})();
(() => {
const A = window.AX, cap = t => `<p class="cap">${t}</p>`;
const chipIc = (x, y, s, c = "var(--amber)") => `<g transform="translate(${x} ${y})"><rect x="${-s / 2}" y="${-s / 2}" width="${s}" height="${s}" rx="${s * .14}" fill="var(--ink-2)" stroke="${c}" stroke-width="1.5"/><rect x="${-s / 4}" y="${-s / 4}" width="${s / 2}" height="${s / 2}" fill="${c}" fill-opacity=".5"/></g>`;
A["gpulife-1a"] = { html: () => {
    const X = a => 60 + a * 40, Y = v => 230 - v * 1.7;
    return `<div class="k-col ga"><svg viewBox="0 0 460 290" class="k-svg" aria-label="Share of a GPU's original value by age: the books over six years, Burry over two to three, and market evidence at year three and year nine.">
      <text x="60" y="24" font-size="12.5" class="t-strong">A new Nvidia flagship every year</text>
      ${Array.from({ length: 10 }, (_, i) => `<g class="ga-fl" data-i="${i}">${chipIc(X(i), 44, 15, "var(--faint)")}</g>`).join("")}
      ${[0, 50, 100].map(v => `<line x1="56" x2="430" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--rule)" stroke-width=".6"/><text x="48" y="${Y(v) + 4}" text-anchor="end" font-size="11">${v}%</text>`).join("")}
      ${[0, 3, 6, 9].map(a => `<text x="${X(a)}" y="250" text-anchor="middle" font-size="11">${a}</text>`).join("")}<text x="${X(4.5)}" y="270" text-anchor="middle" font-size="11.5">Age of the GPU, years</text>
      <path d="M${X(0)} ${Y(100)} L${X(6)} ${Y(0)}" stroke="var(--amber)" stroke-width="2.4" pathLength="100" class="k-draw" style="--t:1.2s"/>
      <path d="M${X(0)} ${Y(100)} L${X(2)} ${Y(0)} M${X(0)} ${Y(100)} L${X(3)} ${Y(0)}" stroke="var(--coral)" stroke-width="2" pathLength="100" class="k-draw" style="--t:1s;--d:.4s"/>
      <path d="M${X(0)} ${Y(100)} L${X(2)} ${Y(0)} L${X(3)} ${Y(0)} Z" fill="var(--coral)" fill-opacity=".14" class="k-fade" style="--d:1s"/>
      <circle cx="${X(2.6)}" cy="${Y(45)}" r="8" fill="var(--beat)" class="k-pop ga-ev" style="--d:1.4s" data-e="0"/>
      <path d="M${X(6)} ${Y(8)} H${X(9)}" stroke="var(--beat)" stroke-width="3" marker-end="url(#gaA)" class="k-grow-x ga-ev" style="--d:1.7s" data-e="1"/><defs><marker id="gaA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10z" fill="var(--beat)"/></marker></defs>
      <text x="${X(9)}" y="${Y(8) - 10}" text-anchor="end" font-size="11.5" style="fill:var(--beat)" font-weight="700">A100: rented to age 9</text>
      <line id="gaL" y1="${Y(100) - 6}" y2="${Y(0)}" stroke="var(--paper)" stroke-dasharray="3 4"/>
      <circle id="gaB" r="5" fill="var(--amber)"/><circle id="gaR" r="5" fill="var(--coral)"/>
    </svg>
    <div class="ga-out"><p><span>Books</span><b id="gaBv">100%</b></p><p><span>Burry</span><b id="gaRv" class="c">100%</b></p><p><span>Market</span><b id="gaMv" class="b">new</b></p></div>
    <label class="k-row"><span>Age</span><input type="range" id="gaR2" min="0" max="9" step=".1" value="0"><b id="gaAv"></b></label>
    </div>${cap("Straight-line book value versus market evidence. Resale from Silicon Data via Dow Jones (Dec 2025); A100 contract from CoreWeave (Aug 2026).")}`; },
  init: fr => {
    const X = a => 60 + a * 40, Y = v => 230 - v * 1.7;
    let a = 0, auto = true;
    const set = v => {
      a = v; const book = Math.max(0, 100 - a / 6 * 100), burry = Math.max(0, 100 - a / 2.5 * 100);
      fr.querySelector("#gaL").setAttribute("x1", X(a)); fr.querySelector("#gaL").setAttribute("x2", X(a));
      fr.querySelector("#gaB").setAttribute("cx", X(a)); fr.querySelector("#gaB").setAttribute("cy", Y(book));
      fr.querySelector("#gaR").setAttribute("cx", X(a)); fr.querySelector("#gaR").setAttribute("cy", Y(burry));
      fr.querySelector("#gaBv").textContent = Math.round(book) + "%"; fr.querySelector("#gaRv").textContent = Math.round(burry) + "%";
      fr.querySelector("#gaMv").textContent = a < .5 ? "new" : a < 2.2 ? "renting" : a < 3.4 ? "~45%" : a < 6 ? "still renting" : "rented to 9";
      fr.querySelector("#gaAv").textContent = a.toFixed(1) + " yr";
      fr.querySelectorAll(".ga-fl").forEach((g, i) => g.classList.toggle("on", i <= a));
    };
    const r = fr.querySelector("#gaR2");
    r.addEventListener("input", () => { auto = false; set(+r.value); });
    K.onEnter(fr, () => { auto = true; set(0); });
    K.raf(fr, dt => { if (!auto) return; const v = a + dt / 900; if (v > 9) { auto = false; return; } r.value = v; set(v); });
    set(0);
  } };
const MENU = [["Rubin", 2026], ["Blackwell", 2024], ["H200", 2024], ["H100", 2022], ["A100", 2020]];
A["gpulife-2a"] = { html: () => `<div class="k-col mn">
      <div class="mn-card"><p class="mn-t">Today’s compute menu</p>
        <div class="mn-rows" id="mnRows">${[["Frontier training", "MP"], ["Frontier serving", "MP"], ["Everyday inference, fine-tuning", "$3.06"], ["Batch jobs, research, second owners", "$1.29"]].map(([t, p], i) => `<div class="mn-r" data-i="${i}"><span class="mn-n">${t}</span><span class="mn-c" id="mnC${i}"></span><i></i><b id="mnP${i}">${p}</b></div>`).join("")}</div>
        <p class="mn-f">Per GPU-hour, Silicon Data indexes. MP = market price.</p></div>
      <div class="k-seg"><button type="button" class="k-b go" id="mnGo">Next generation lands</button><button type="button" class="k-b" id="mnRe">Today</button></div>
    </div>${cap("The newest chips sell at whatever the market bears. Older ones move down to cheaper work, and still get paid.")}`,
  init: fr => {
    let gen = 0;
    const CH = [["Rubin, Blackwell"], ["Blackwell, H200"], ["H100, age 3–4"], ["A100, age 6"]];
    const NEXT = [["Rubin Ultra, Rubin", "Rubin, Blackwell", "Blackwell, H200", "H100, A100"], ["Feynman, Rubin Ultra", "Rubin Ultra, Rubin", "Rubin, Blackwell", "H200, H100"]];
    const draw = (anim) => {
      const names = gen === 0 ? CH.map(c => c[0]) : NEXT[Math.min(gen, 2) - 1];
      names.forEach((n, i) => { const c = fr.querySelector("#mnC" + i); if (anim) { c.classList.remove("mn-sl"); void c.offsetWidth; c.classList.add("mn-sl"); } c.textContent = n; });
      fr.querySelector("#mnGo").disabled = gen >= 2;
      if (gen) { fr.querySelector("#mnP2").textContent = "lower"; fr.querySelector("#mnP3").textContent = "lower still"; } else { fr.querySelector("#mnP2").textContent = "$3.06"; fr.querySelector("#mnP3").textContent = "$1.29"; }
      fr.querySelector(".mn-t").textContent = gen ? `The menu, ${gen} generation${gen > 1 ? "s" : ""} later` : "Today’s compute menu";
    };
    fr.querySelector("#mnGo").addEventListener("click", () => { gen = Math.min(2, gen + 1); draw(true); });
    fr.querySelector("#mnRe").addEventListener("click", () => { gen = 0; draw(true); });
    K.onEnter(fr, () => { gen = 0; draw(); K.count(fr.querySelector("#mnP2"), 3.06, { from: 2, dur: 1800, fmt: v => "$" + v.toFixed(2) }); });
    draw();
  } };
A["gpulife-3a"] = { html: () => `<div class="k-col pb">
      <p class="k-k">One H100, six years</p>
      <label class="k-row"><span>Rent changes</span><input type="range" id="pbR" min="-60" max="10" step="1" value="-25"><b id="pbRv"></b></label>
      <svg viewBox="0 0 460 200" class="k-svg" id="pbS" aria-label="Cash earned each year by one H100 and the running total against its cost."></svg>
      <p class="pb-v" id="pbV"></p>
    </div>${cap("Illustrative: $35,000 all-in per H100, starting at the $3.06 index rate of November 10, 70% utilized, about 40 cents an hour for power and data-center space.")}`,
  init: fr => {
    const S = fr.querySelector("#pbS"), X = i => 50 + i * 66, Y = v => 170 - v / 50000 * 140;
    let g = -.25, shown = 0;
    const calc = () => { const out = []; let cum = 0; for (let y = 0; y < 6; y++) { const r = 3.06 * Math.pow(1 + g, y), net = Math.max(0, r - .4) * 8760 * .7; cum += net; out.push([net, cum]); } return out; };
    const draw = () => {
      const d = calc(), pay = d.findIndex(x => x[1] >= 35000), k = Math.floor(shown);
      S.innerHTML = `<line x1="40" x2="440" y1="${Y(35000)}" y2="${Y(35000)}" stroke="var(--coral)" stroke-dasharray="5 5"/><text x="44" y="${Y(35000) - 6}" font-size="11.5" style="fill:var(--coral)" font-weight="700">cost $35K</text>
        ${d.map(([n], i) => `<rect x="${X(i) - 15}" y="${Y(n)}" width="30" height="${Math.max(0, 170 - Y(n)) * (i < k ? 1 : i === k ? shown - k : 0)}" transform="translate(0 ${(170 - Y(n)) * (1 - (i < k ? 1 : i === k ? shown - k : 0))})" fill="${i === pay ? "var(--amber)" : "#2b5a78"}" rx="2"/><text x="${X(i)}" y="188" text-anchor="middle" font-size="11">yr ${i + 1}</text>`).join("")}
        <polyline points="${d.slice(0, k + 1).map(([, c], i) => `${X(i)},${Y(c).toFixed(1)}`).join(" ")}" fill="none" stroke="var(--beat)" stroke-width="2.5"/>
        ${d.slice(0, k + 1).map(([, c], i) => `<circle cx="${X(i)}" cy="${Y(c).toFixed(1)}" r="${i === pay ? 6 : 3.5}" fill="${i === pay ? "var(--amber)" : "var(--beat)"}"/>`).join("")}
        ${k >= 5 ? `<text x="${X(5)}" y="${Y(d[5][1]) - 10}" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--beat)">$${Math.round(d[5][1] / 1000)}K</text>` : ""}`;
      const v = fr.querySelector("#pbV");
      if (shown < 5.9) { v.innerHTML = "Counting…"; return; }
      v.innerHTML = pay >= 0 ? `<b>Pays back in year ${pay + 1}</b> and returns ${(d[5][1] / 35000).toFixed(1)}× its cost by year 6.` : `<b class="no">Never pays back.</b> It earns $${Math.round(d[5][1] / 1000)}K of its $35K cost.`;
    };
    K.slider(fr, "#pbR", v => { g = v / 100; fr.querySelector("#pbRv").textContent = (v > 0 ? "+" : "") + v + "% a year"; shown = Math.max(shown, 0); draw(); });
    K.onEnter(fr, () => { shown = 0; });
    K.raf(fr, dt => { if (shown < 6) { shown = Math.min(6, shown + dt / 450); draw(); } });
  } };
})();
(() => {
const A = window.AX, cap = t => `<p class="cap">${t}</p>`;
const PTS = [[0, 98], [.35, 100], [.55, 93], [1, 86], [1.6, 81], [2.2, 77], [2.6, 73.5], [3.1, 76], [4, 80], [5, 84], [6, 88], [7.2, 93], [8, 99], [8.6, 104], [9.2, 106]];
const EV = [[.55, "Feb 3", "Cowork plug-ins", "Thomson Reuters falls as much as 18%, its worst day on record. RELX has its biggest drop since 1988."], [2.6, "April low", "−26%+", "The S&P 500 software and services index is down more than 26% from late January."], [7.85, "Aug 26", "Claudeforce", "Salesforce and Anthropic: Claude works on Salesforce data, and its actions route back through Salesforce’s rules."], [9.2, "Oct 6", "Highest since Nov 2025", "The same index hits its highest level since November 2025."]];
A["saas-1a"] = { html: () => {
    const X = m => 40 + m * 42, Y = v => 230 - (v - 70) * 5;
    return `<div class="k-col sp1"><svg viewBox="0 0 460 280" class="k-svg" aria-label="Schematic of the S&P 500 software and services index in 2026: down more than 26% from late January to the April low, then back to its highest level since November 2025 by October 6.">
      <defs><linearGradient id="sp1G" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--coral)" stop-opacity=".25"/><stop offset="1" stop-color="var(--coral)" stop-opacity="0"/></linearGradient></defs>
      ${"JFMAMJJASO".split("").map((m, i) => `<text x="${X(i + .5)}" y="262" text-anchor="middle" font-size="11.5">${m}</text>`).join("")}
      <line x1="${X(0)}" x2="${X(10)}" y1="${Y(100)}" y2="${Y(100)}" stroke="var(--rule)" stroke-dasharray="3 5"/><text x="${X(10)}" y="${Y(100) - 6}" text-anchor="end" font-size="11">late-January level</text>
      <path id="sp1A" fill="url(#sp1G)"/><path id="sp1L" fill="none" stroke-width="3" stroke-linejoin="round"/>
      <g id="sp1St" opacity="0" transform="translate(${X(2.6)} ${Y(73.5) - 120}) rotate(-8)"><rect x="-86" y="-20" width="172" height="40" rx="4" fill="none" stroke="var(--coral)" stroke-width="3"/><text y="9" text-anchor="middle" font-size="22" font-weight="900" style="fill:var(--coral);letter-spacing:.06em">SAASPOCALYPSE</text></g>
      ${EV.map(([m], i) => { const p = PTS.reduce((a, b) => Math.abs(b[0] - m) < Math.abs(a[0] - m) ? b : a); return `<g class="sp1-e" data-i="${i}" transform="translate(${X(p[0])} ${Y(p[1])})"><circle r="14" fill="transparent"/><circle r="6" class="sp1-d"/></g>`; }).join("")}
      <circle id="sp1M" r="7" fill="var(--paper)"/>
    </svg><div class="sp1-card" id="sp1C"></div></div>${cap("Graph: the S&P 500 software and services index in 2026, drawn as a schematic from Reuters figures.")}`; },
  init: fr => {
    const X = m => 40 + m * 42, Y = v => 230 - (v - 70) * 5;
    let t = 0, hold = -1;
    const at = m => { for (let i = 1; i < PTS.length; i++) if (PTS[i][0] >= m) { const [a, b] = [PTS[i - 1], PTS[i]], k = (m - a[0]) / (b[0] - a[0]); return K.lerp(a[1], b[1], k); } return PTS[PTS.length - 1][1]; };
    const card = i => { const [, d, h, s] = EV[i]; fr.querySelector("#sp1C").innerHTML = `<p class="k-k">${d} · ${h}</p><p>${s}</p>`; fr.querySelectorAll(".sp1-e").forEach((e, k) => e.classList.toggle("on", k === i)); };
    const draw = m => {
      const pts = []; for (let x = 0; x <= m; x += .05) pts.push([X(x), Y(at(x))]); pts.push([X(m), Y(at(m))]);
      const d = "M" + pts.map(p => p.map(v => v.toFixed(1)).join(" ")).join(" L");
      const L = fr.querySelector("#sp1L"); L.setAttribute("d", d); L.setAttribute("stroke", m > 2.6 ? "url(#sp1S)" : "var(--coral)");
      fr.querySelector("#sp1A").setAttribute("d", d + ` L${X(m).toFixed(1)} 240 L${X(0)} 240 Z`);
      fr.querySelector("#sp1M").setAttribute("cx", X(m).toFixed(1)); fr.querySelector("#sp1M").setAttribute("cy", Y(at(m)).toFixed(1));
      const st = fr.querySelector("#sp1St"); st.setAttribute("opacity", m >= 2.6 ? 1 : 0); st.classList.toggle("slam", m >= 2.6);
      EV.forEach(([em], i) => { const e = fr.querySelectorAll(".sp1-e")[i]; e.classList.toggle("seen", m >= em - .05); });
      let last = -1; EV.forEach(([em], i) => { if (m >= em - .05) last = i; }); if (hold < 0 && last >= 0) card(last); else if (hold < 0) fr.querySelector("#sp1C").innerHTML = `<p class="k-k">Late January</p><p>Software stocks at their peak, days before Anthropic’s Cowork plug-ins.</p>`;
    };
    fr.querySelector("svg").insertAdjacentHTML("afterbegin", `<defs><linearGradient id="sp1S" gradientUnits="userSpaceOnUse" x1="${X(2.6)}" x2="${X(5)}" y1="0" y2="0"><stop offset="0" stop-color="var(--coral)"/><stop offset="1" stop-color="var(--beat)"/></linearGradient></defs>`);
    fr.querySelectorAll(".sp1-e").forEach(e => e.addEventListener("click", () => { hold = +e.dataset.i; t = 99; draw(9.2); card(hold); }));
    K.onEnter(fr, () => { t = 0; hold = -1; });
    K.raf(fr, dt => { if (t > 9.2) return; t = Math.min(9.2, t + dt / 300); draw(t); });
  } };
const LAY = [["MODEL: the brain", "Anthropic, OpenAI, Google", "$ per token", "m"], ["AGENT: decides and acts", "calls tools instead of clicking", "", "a"], ["SCREEN: menus and forms", "built for people clicking", "✕ collapses", "s"], ["RULES: permissions, approvals, audit", "", "", "r"], ["SYSTEM OF RECORD", "customers, contracts, who can approve", "$ per outcome", "d"]];
A["saas-2a"] = { html: () => `<div class="k-col sk">
      <div class="sk-st">${LAY.map(([t, s, p, k], i) => `<div class="sk-l ${k}" style="--i:${i}"><div><b>${t}</b>${s ? `<span>${s}</span>` : ""}</div>${p ? `<em>${p}</em>` : ""}${k === "r" ? `<span class="sk-ck">${["permission", "approval", "audit"].map(c => `<i data-c="${c}">${c}</i>`).join("")}</span>` : ""}${k === "s" ? `<span class="sk-sh">${Array.from({ length: 8 }, (_, j) => `<i style="--j:${j}"></i>`).join("")}</span>` : ""}</div>`).join("")}<i class="sk-dot" id="skDot"></i></div>
      <div class="sk-f"><span>Outcomes billed: <b id="skN">0</b></span></div>
    </div>${cap("Nadella’s half: agents skip the screen. My half: they hit the record and its rules far more often than people ever did.")}`,
  init: fr => {
    const root = fr.querySelector(".sk"); let n = 0, tm = [];
    const run = () => { tm.forEach(clearTimeout); tm = []; root.className = "k-col sk"; void root.offsetWidth;
      ["s1", "s2", "s3", "s4", "s5", "s6", "s7"].forEach((c, i) => tm.push(setTimeout(() => { if (!K.active(fr)) return; root.classList.add(c); if (c === "s7") { n++; fr.querySelector("#skN").textContent = n; } }, 300 + i * 650))); };
    K.loop(fr, run, 6200);
    K.onEnter(fr, () => { n = 0; fr.querySelector("#skN").textContent = 0; run(); });
  } };
A["saas-3a"] = { html: () => `<div class="k-col so3">
      <p class="k-k">One support team, one month</p>
      <label class="k-row"><span>Agents resolve</span><input type="range" id="soR" min="0" max="90" step="5" value="40"><b id="soRv"></b></label>
      <div class="so3-g" id="soG">${Array.from({ length: 100 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>
      <div class="so3-key"><span class="s">a person’s seat</span><span class="o">work done by agents</span></div>
      ${[["Seats only", "a"], ["Seats + outcomes", "b"]].map(([n, k]) => `<div class="so3-b ${k}"><span>${n}</span><div><i id="soB${k}"></i></div><b id="soV${k}"></b></div>`).join("")}
    </div>${cap("Illustrative: 100 people, 1,000 conversations each. Fin (formerly Intercom) list prices: $85 a seat a month, from $0.99 per outcome.")}`,
  init: fr => {
    const cells = [...fr.querySelectorAll("#soG i")];
    K.slider(fr, "#soR", v => {
      const x = v / 100, seats = 100 * (1 - x) * 85, outc = seats + x * 100000 * .99;
      fr.querySelector("#soRv").textContent = v + "%";
      cells.forEach((c, i) => c.classList.toggle("ag", i >= 100 - v));
      fr.querySelector("#soVa").textContent = "$" + (seats / 1000).toFixed(1) + "K"; fr.querySelector("#soVb").textContent = "$" + (outc / 1000).toFixed(1) + "K";
      fr.querySelector("#soBa").style.width = (seats / 100000 * 100) + "%"; fr.querySelector("#soBb").style.width = (outc / 100000 * 100) + "%";
    });
    K.onEnter(fr, () => { const r = fr.querySelector("#soR"); let v = 0; r.value = 0; r.dispatchEvent(new Event("input")); const iv = setInterval(() => { if (!K.active(fr) || v >= 40) return clearInterval(iv); v += 5; r.value = v; r.dispatchEvent(new Event("input")); }, 140); });
  } };
})();
(() => {
const A = window.AX, cap = t => `<p class="cap">${t}</p>`;
const rack = (x, y, w, h, n = 5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#0b1626" stroke="var(--rule)"/>` + Array.from({ length: n }, (_, i) => `<rect x="${x + 3}" y="${y + 4 + i * (h - 6) / n}" width="${w - 6}" height="${(h - 6) / n - 2}" rx="1" fill="var(--amber)" class="ncl-led" style="animation-delay:${(-((x * 7 + i * 13) % 17) / 10).toFixed(1)}s"/>`).join("");
const PR = [["AWS, on demand", 6.88, "var(--coral)"], ["Nebius, Oct 2026", 4.5, "#f2b84b"], ["Nebius, May 2026", 2.95, "var(--beat)"], ["Neocloud average", 3.06, "var(--amber)"]];
A["neocloud-2a"] = { html: () => `<div class="k-col rc">
      <div class="rc-in"><label class="k-row"><span>H100s</span><input type="range" id="rcG" min="8" max="10000" step="8" value="1000"><b id="rcGv"></b></label><label class="k-row"><span>Days</span><input type="range" id="rcD" min="1" max="90" step="1" value="30"><b id="rcDv"></b></label></div>
      <div class="rc-bars">${PR.map(([n, p, c], i) => `<div class="rc-b" style="--c:${c}"><span>${n}<small>$${p.toFixed(2)}/hr</small></span><div><i id="rcB${i}"></i></div><b id="rcV${i}"></b></div>`).join("")}</div>
      <p class="rc-save" id="rcS"></p>
    </div>${cap("Per H100-hour. AWS and Nebius list prices; neocloud average from Silicon Data. Contracts get discounts.")}`,
  init: fr => {
    let g = 1000, d = 30;
    const fmt = v => v >= 1e6 ? "$" + (v / 1e6).toFixed(1) + "M" : "$" + Math.round(v / 1000) + "K";
    const draw = () => { const H = g * d * 24, mx = H * 6.88; PR.forEach(([, p], i) => { fr.querySelector("#rcB" + i).style.width = (H * p / mx * 100) + "%"; fr.querySelector("#rcV" + i).textContent = fmt(H * p); });
      fr.querySelector("#rcS").innerHTML = `Neocloud average saves <b>${fmt(H * (6.88 - 3.06))}</b> against AWS on demand, <b>${Math.round((1 - 3.06 / 6.88) * 100)}%</b> off.`; };
    K.slider(fr, "#rcG", v => { g = v; fr.querySelector("#rcGv").textContent = v.toLocaleString("en-US"); draw(); });
    K.slider(fr, "#rcD", v => { d = v; fr.querySelector("#rcDv").textContent = v; draw(); });
  } };
A["neocloud-3a"] = { html: () => {
    const R = 78, C = 2 * Math.PI * R, S = [["Microsoft", "$17.4–19.4B, 5 yrs", .45, "var(--amber)", "Microsoft pays whether or not it uses the GPUs: take-or-pay, five years, Vineland, New Jersey."], ["Meta", "$3B, then $12B firm (up to $27B)", .35, "var(--coral)", "Meta signed $3 billion, then $12 billion firm, up to $27 billion in total (March 2026)."], ["Everyone else", "the remaining ~20%", .2, "var(--beat)", "Labs, startups and enterprises: the remaining fifth."]];
    let off = 0;
    return `<div class="k-col dn"><div class="dn-w"><svg viewBox="0 0 220 220" class="k-svg dn-s" aria-label="Nebius has more than 40 billion dollars of contracted revenue; about 32 billion, roughly four fifths, comes from Microsoft and Meta.">
        <circle cx="110" cy="110" r="${R}" fill="none" stroke="var(--ink-2)" stroke-width="34"/>
        ${S.map(([n, , f, c], i) => { const seg = `<circle class="dn-seg" data-i="${i}" cx="110" cy="110" r="${R}" fill="none" stroke="${c}" stroke-width="34" stroke-dasharray="${(f * C - 3).toFixed(1)} ${C.toFixed(1)}" stroke-dashoffset="${(-off * C).toFixed(1)}" transform="rotate(-90 110 110)" style="--len:${(f * C).toFixed(1)};--d:${(.2 + i * .5).toFixed(1)}s"/>`; off += f; return seg; }).join("")}
        <text x="110" y="108" text-anchor="middle" class="dn-c"><tspan data-to="80" data-dur="1600">0</tspan>%</text><text x="110" y="128" text-anchor="middle" font-size="11">from two buyers</text>
        <g transform="translate(168 36) rotate(12)"><g class="dn-stamp"><rect x="-44" y="-12" width="88" height="22" rx="3" fill="var(--ink)" stroke="var(--coral)" stroke-width="2"/><text y="4" text-anchor="middle" font-size="10" font-weight="900" style="fill:var(--coral);letter-spacing:.06em">TAKE-OR-PAY</text></g></g>
      </svg>
      <div class="dn-l">${S.map(([n, t, , c, d], i) => `<button type="button" class="dn-k" data-i="${i}" data-d="${d}" style="--c:${c}"><b>${n}</b><span>${t}</span></button>`).join("")}</div></div>
      <p class="dn-say" id="dnSay">Nebius contracted revenue: $40B+. Tap a segment.</p>
      <div class="cr-gw"><span>Next: contracted power by end of 2026</span><div><i></i></div><b>5 GW</b></div>
    </div>${cap("Firm commitments only, approximate, from Motley Fool’s read of Nebius filings (Oct 2026).")}`; },
  init: fr => {
    const pick = i => { fr.querySelectorAll(".dn-seg").forEach(x => x.classList.toggle("sel", +x.dataset.i === i)); fr.querySelectorAll(".dn-k").forEach(x => x.classList.toggle("sel", +x.dataset.i === i)); fr.querySelector("#dnSay").textContent = fr.querySelectorAll(".dn-k")[i].dataset.d; };
    fr.querySelectorAll(".dn-seg,.dn-k").forEach(e => e.addEventListener("click", () => pick(+e.dataset.i)));
  } };
})();
(() => {
const A = window.AX, cap = t => `<p class="cap">${t}</p>`;
const F = [["Feb ’25", .25], ["May ’25", 1.0], ["Aug ’25", 2.1], ["Nov ’25", 4.1], ["Feb ’26", 5.5], ["May ’26", 13.7], ["Aug ’26", 20.2], ["Nov ’26", 1.6]];
const LAYERS = [["Chips", "TSMC", "var(--beat)"], ["Memory", "Micron, SanDisk", "var(--violet)"], ["Datacenters", "CoreWeave, IREN, Nebius", "var(--amber)"], ["Power", "Bloom Energy", "#f2b84b"]];
A["builders-1a"] = { html: () => {
    const X = i => 50 + i * 52, Y = v => 230 - v / 21 * 200;
    return `<div class="k-col fl1"><svg viewBox="0 0 460 280" class="k-svg" aria-label="Situational Awareness LP's disclosed US positions by 13F filing date, rising from about $0.25 billion in February 2025 to $20.2 billion in August 2026, then falling to $1.6 billion in November 2026 after a forced sale.">
      ${[0, 5, 10, 15, 20].map(v => `<line x1="40" x2="440" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--rule)" stroke-width=".6"/><text x="34" y="${Y(v) + 4}" text-anchor="end" font-size="11">$${v}B</text>`).join("")}
      ${F.map(([d, v], i) => `<g class="fl1-b" data-i="${i}"><rect x="${X(i) - 18}" y="${Y(v).toFixed(1)}" width="36" height="${(230 - Y(v)).toFixed(1)}" rx="3" fill="var(--amber)" opacity="${(.4 + i * .1).toFixed(2)}" class="k-grow-y" style="--d:${(.15 + i * .3).toFixed(2)}s"/><text x="${X(i)}" y="${(Y(v) - 8).toFixed(1)}" text-anchor="middle" font-size="12.5" class="t-strong k-fade" style="--d:${(.45 + i * .3).toFixed(2)}s">$${v >= 1 ? v.toFixed(1) : v.toFixed(2)}B</text><text x="${X(i)}" y="248" text-anchor="middle" font-size="11">${d}</text></g>`).join("")}
      <g class="k-fade" style="--d:1.9s"><rect x="60" y="82" width="150" height="22" rx="11" fill="var(--violet)"/><text x="135" y="97" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--ink)">May ’26: memory leads</text></g>
      <g class="k-fade" style="--d:2.3s"><rect x="60" y="110" width="150" height="22" rx="11" fill="var(--coral)"/><text x="135" y="125" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--ink)">Aug ’26: hedges gone</text></g>
      <g class="k-fade" style="--d:2.7s"><rect x="60" y="138" width="150" height="22" rx="11" fill="none" stroke="var(--coral)" stroke-width="1.5"/><text x="135" y="153" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--coral)">Nov ’26: forced sale</text></g>
      <text x="60" y="44" class="fl1-x"><tspan id="fl1X">1</tspan>×</text><text x="60" y="64" font-size="12">the first filing, at the peak</text>
    </svg><p class="fl1-say" id="fl1S">Tap a bar.</p></div>${cap("US positions disclosed in each 13F filing, by filing date. Not total assets; shorts and non-US holdings aren’t shown.")}`; },
  init: fr => {
    const S = ["<b>First filing, February 2025:</b> about $255 million of US positions.", "<b>May 2025:</b> about $1.0 billion.", "<b>August 2025:</b> about $2.1 billion.", "<b>November 2025:</b> about $4.1 billion.", "<b>February 2026:</b> about $5.5 billion.", "<b>May 2026:</b> $13.7 billion, led by memory makers SanDisk and Micron.", "<b>August 2026:</b> about $20 billion. Builders like Bloom Energy, CoreWeave and IREN across its 2026 filings, and the large semiconductor hedges gone.", "<b>November 2026:</b> $1.6 billion, mostly options. After margin calls in July, the fund sold most of its stock portfolio to Citadel on July 30."];
    fr.querySelectorAll(".fl1-b").forEach(g => g.addEventListener("click", () => { fr.querySelectorAll(".fl1-b").forEach(x => x.classList.toggle("sel", x === g)); fr.querySelector("#fl1S").innerHTML = S[+g.dataset.i]; }));
    K.onEnter(fr, () => setTimeout(() => K.active(fr) && K.count(fr.querySelector("#fl1X"), 20.2 / .25, { dur: 2200 }), 300));
  } };
})();
(() => {
const A = window.AX, cap = t => `<p class="cap">${t}</p>`;
const HBM = [[48, 44], [48, 112], [190, 44], [190, 112]];
const pkg = (id, hl = "") => `<div class="p3" id="${id}" data-hl="${hl}"><div class="p3-rot">
    <div class="p3-l sub" data-k="sub"></div><div class="p3-l int" data-k="int"></div><div class="p3-l die" data-k="die"><i></i></div>
    ${HBM.map(([x, y]) => `<div class="p3-h" data-k="hbm" style="left:${x}px;top:${y}px">${Array.from({ length: 8 }, (_, i) => `<b style="--i:${i}"></b>`).join("")}</div>`).join("")}
  </div></div>`;
const LEG = [["hbm", "HBM stacks", "var(--amber)", "Eight memory dies stacked and wired through with TSVs. SK hynix ran an 80% operating margin on this in Q3 2026."], ["die", "Logic die", "var(--beat)", "The GPU itself. Everyone tracks it; it’s the brand."], ["int", "Interposer (CoWoS)", "var(--paper)", "The silicon slab that wires memory to the GPU. TSMC’s CoWoS capacity is the packaging bottleneck."], ["sub", "Substrate", "#2a4d70", "The organic base that connects the package to the board."]];
const wire3d = (fr, sel) => {
  const P = fr.querySelector(sel); if (!P) return;
  let rz = -38, rx = 58, trz = -38, trx = 58, drag = false;
  P.addEventListener("pointermove", e => { const r = P.getBoundingClientRect(); trz = -38 + ((e.clientX - r.left) / r.width - .5) * 50; trx = 58 + ((e.clientY - r.top) / r.height - .5) * -24; });
  P.addEventListener("pointerleave", () => { trz = -38; trx = 58; });
  K.raf(fr, (dt, now) => { const idle = Math.sin(now / 1800) * 6; rz += (trz + idle - rz) * Math.min(1, dt / 220); rx += (trx - rx) * Math.min(1, dt / 220); P.style.setProperty("--rz", rz.toFixed(2) + "deg"); P.style.setProperty("--rx", rx.toFixed(2) + "deg"); });
};
const legend = (sel) => `<div class="p3-leg">${LEG.map(([k, n, c]) => `<button type="button" data-k="${k}" style="--c:${c}"><i></i>${n}</button>`).join("")}</div>`;
const wireLeg = (fr, pk, say) => fr.querySelectorAll(".p3-leg button").forEach(b => b.addEventListener("click", () => { fr.querySelector(pk).dataset.hl = b.dataset.k; fr.querySelectorAll(".p3-leg button").forEach(x => x.classList.toggle("on", x === b)); const L = LEG.find(l => l[0] === b.dataset.k); fr.querySelector(say).innerHTML = `<b>${L[1]}:</b> ${L[3]}`; }));
A["memory-1a"] = { html: () => `<div class="k-col p3w">${pkg("p3a")}${legend()}<label class="k-row"><span>Explode</span><input type="range" id="p3E" min="0" max="1" step=".01" value="0"><b id="p3Ev"></b></label><p class="p3-say" id="p3S">Move your pointer to turn it.</p></div>${cap("An AI accelerator package, assembled and taken apart. Simplified, not to scale.")}`,
  init: fr => {
    wire3d(fr, "#p3a"); wireLeg(fr, "#p3a", "#p3S");
    K.slider(fr, "#p3E", v => { fr.querySelector("#p3a").style.setProperty("--e", v); fr.querySelector("#p3Ev").textContent = v < .05 ? "assembled" : v > .95 ? "exploded" : Math.round(v * 100) + "%"; });
    let auto = true; fr.querySelector("#p3E").addEventListener("pointerdown", () => auto = false);
    K.onEnter(fr, () => { auto = true; let t = 0; const r = fr.querySelector("#p3E"); const iv = setInterval(() => { if (!auto || !K.active(fr) || t > 1) return clearInterval(iv); t += .03; r.value = Math.sin(Math.min(1, t) * Math.PI / 2); r.dispatchEvent(new Event("input")); }, 30); });
  } };
A["memory-2a"] = { html: () => `<div class="k-col mg"><div class="mg-w">${pkg("p3b", "hbm")}
      <div class="mg-r"><svg viewBox="0 0 160 100" class="mg-dial" aria-label="A dial at 80 percent."><path d="M15 90 A65 65 0 0 1 145 90" fill="none" stroke="var(--ink-2)" stroke-width="14" stroke-linecap="round"/><path d="M15 90 A65 65 0 0 1 145 90" fill="none" stroke="var(--amber)" stroke-width="14" stroke-linecap="round" pathLength="100" class="mg-arc"/><text x="80" y="82" text-anchor="middle" class="mg-v"><tspan data-to="80" data-dur="1600">0</tspan>%</text></svg>
        <p class="mg-k">SK hynix operating margin, Q3 2026</p>
        <div class="mg-lta" aria-label="2027–28 production capacity: more than half under long-term agreements">${Array.from({ length: 10 }, (_, i) => `<i style="--i:${i}"${i < 5 ? ' class="on"' : ""}></i>`).join("")}</div><p class="mg-k">More than half of 2027–28 capacity under long-term agreements</p></div></div>
    </div>${cap("Memory: SK hynix ran an 80% operating margin in Q3 2026, and more than half of its 2027–28 capacity is under long-term agreements.")}`,
  init: fr => { wire3d(fr, "#p3b"); fr.querySelector("#p3b").style.setProperty("--e", .75); } };
A["memory-3a"] = { html: () => `<div class="k-col lo"><div class="mg-w">${pkg("p3c", "int")}
      <div class="lo-r"><p class="k-k">CoWoS shortfall</p><p class="lo-n"><b id="loV">20</b>%</p><div class="lo-bar"><i id="loB"></i></div><p class="lo-m" id="loM">Jan 2026</p><p class="mg-k">TrendForce: about 20% short, narrowing to about 10% by the end of 2026</p></div></div>
    </div>${cap("Packaging: TrendForce sees the CoWoS shortfall narrowing from ~20% to ~10% by end-2026.")}`,
  init: fr => {
    wire3d(fr, "#p3c"); fr.querySelector("#p3c").style.setProperty("--e", .5);
    const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]; let m = 0;
    K.onEnter(fr, () => { m = 0; });
    K.loop(fr, () => { const v = 20 - 10 * m / 11; fr.querySelector("#loV").textContent = Math.round(v); fr.querySelector("#loB").style.width = (v * 4) + "%"; fr.querySelector("#loM").textContent = M[m] + " 2026"; m = m >= 11 ? 0 : m + 1; }, 550);
  } };
})();
(() => {
const A = window.AX, cap = t => `<p class="cap">${t}</p>`;
const MAKERS = [["TSMC", "Taiwan’s foundry, making most of the world’s leading-edge chips."], ["Samsung", "Memory and a foundry."], ["SK hynix", "Memory, including the HBM beside every AI GPU."], ["Intel", "Its own chips and a foundry business."]];
A["moat-1a"] = { html: () => {
    const X = y => 50 + (y - 2010) / 14 * 380, Y = o => 230 - o / 10 * 200;
    return `<div class="k-col rc2"><svg viewBox="0 0 460 270" class="k-svg" aria-label="Growth since 2010 in OOMs: frontier AI training compute at 4 to 5 times a year reaches about 9 OOMs by 2024, while Moore's pace reaches about 2.">
      ${[0, 2, 4, 6, 8, 10].map(o => `<line x1="46" x2="440" y1="${Y(o)}" y2="${Y(o)}" stroke="var(--rule)" stroke-width=".6"/><text x="40" y="${Y(o) + 4}" text-anchor="end" font-size="11">${o}</text>`).join("")}
      ${[2010, 2015, 2020, 2024].map(y => `<text x="${X(y)}" y="250" text-anchor="middle" font-size="11">${y}</text>`).join("")}
      <text x="16" y="130" font-size="11" text-anchor="middle" transform="rotate(-90 16 130)">OOMs since 2010</text>
      <path id="rcGap" fill="var(--beat)" fill-opacity=".12" class="rc2-gap"/>
      <path id="rcB" fill="var(--beat)" fill-opacity=".25"/>
      <path id="rcAi" fill="none" stroke="var(--beat)" stroke-width="3"/><path id="rcMo" fill="none" stroke="var(--paper)" stroke-width="2.5" stroke-dasharray="6 5"/>
      <circle id="rcAd" r="6" fill="var(--beat)"/><circle id="rcMd" r="5" fill="var(--paper)"/>
    </svg>
    <div class="rc2-out"><p class="b"><span>Frontier AI compute</span><b id="rcAv">×1</b></p><p><span>Moore’s pace</span><b id="rcMv">×1</b></p><p class="y"><span>Year</span><b id="rcY">2010</b></p></div>
    <p class="rc2-say" id="rcSay"></p></div>${cap("Growth rates, not model-by-model data: Epoch AI’s 4–5× a year vs. a doubling every two years, 2010–2024.")}`; },
  init: fr => {
    const X = y => 50 + (y - 2010) / 14 * 380, Y = o => 230 - o / 10 * 200;
    let t = 0;
    const big = v => v >= 1e9 ? (v / 1e9).toFixed(1) + " billion" : v >= 1e6 ? Math.round(v / 1e6) + " million" : v >= 1e3 ? Math.round(v / 1e3) + " thousand" : Math.round(v);
    fr.querySelector("#rcGap").addEventListener("click", () => fr.querySelector("#rcSay").innerHTML = "<b>The gap:</b> more chips, bigger clusters and 3D stacking paid for the difference.");
    K.onEnter(fr, () => { t = 0; fr.querySelector("#rcSay").innerHTML = ""; });
    K.raf(fr, dt => {
      if (t > 14) return; t = Math.min(14, t + dt / 170);
      const ys = []; for (let y = 0; y <= t; y += .1) ys.push(y); ys.push(t);
      const lo = y => y * Math.log10(4), hi = y => y * Math.log10(5), mid = y => (lo(y) + hi(y)) / 2, mo = y => y / 2 * Math.log10(2);
      fr.querySelector("#rcAi").setAttribute("d", "M" + ys.map(y => `${X(2010 + y).toFixed(1)} ${Y(mid(y)).toFixed(1)}`).join(" L"));
      fr.querySelector("#rcB").setAttribute("d", "M" + ys.map(y => `${X(2010 + y).toFixed(1)} ${Y(hi(y)).toFixed(1)}`).join(" L") + " L" + ys.slice().reverse().map(y => `${X(2010 + y).toFixed(1)} ${Y(lo(y)).toFixed(1)}`).join(" L") + "Z");
      fr.querySelector("#rcMo").setAttribute("d", "M" + ys.map(y => `${X(2010 + y).toFixed(1)} ${Y(mo(y)).toFixed(1)}`).join(" L"));
      fr.querySelector("#rcGap").setAttribute("d", "M" + ys.map(y => `${X(2010 + y).toFixed(1)} ${Y(lo(y)).toFixed(1)}`).join(" L") + " L" + ys.slice().reverse().map(y => `${X(2010 + y).toFixed(1)} ${Y(mo(y)).toFixed(1)}`).join(" L") + "Z");
      const a = fr.querySelector("#rcAd"), m = fr.querySelector("#rcMd"); a.setAttribute("cx", X(2010 + t)); a.setAttribute("cy", Y(mid(t))); m.setAttribute("cx", X(2010 + t)); m.setAttribute("cy", Y(mo(t)));
      fr.querySelector("#rcAv").textContent = "×" + big(Math.pow(10, mid(t))); fr.querySelector("#rcMv").textContent = "×" + big(Math.pow(10, mo(t))); fr.querySelector("#rcY").textContent = Math.floor(2010 + t);
      if (t >= 14) fr.querySelector("#rcSay").innerHTML = "About <b>9 OOMs</b> for AI compute against about <b>2</b> for Moore. Tap the gap.";
    });
  } };
A["moat-2b"] = { html: () => `<div class="k-col ev"><svg viewBox="0 0 460 260" class="k-svg" aria-label="EUV light source: a laser hits falling tin droplets, making plasma that emits 13.5 nanometer light, which mirrors reflect onto a mask and a wafer.">
      <rect x="20" y="20" width="160" height="160" rx="12" fill="#0b1626" stroke="var(--rule)"/><text x="100" y="40" text-anchor="middle" font-size="11" style="fill:var(--faint)" font-weight="800">VACUUM CHAMBER</text>
      <g id="evD"></g><g id="evL"></g><circle id="evF" cx="100" cy="110" r="0" fill="#c9a0ff"/>
      <path d="M100 110 L250 70 L330 150 L410 100" fill="none" stroke="#b48cff" stroke-width="3" stroke-opacity=".7" class="ev-beam"/>
      <rect x="236" y="58" width="30" height="8" rx="2" fill="#c9d8e6" transform="rotate(30 251 62)"/><rect x="316" y="152" width="30" height="8" rx="2" fill="#c9d8e6" transform="rotate(-30 331 156)"/>
      <rect x="380" y="86" width="60" height="8" fill="#e6eef7"/><text x="410" y="80" text-anchor="middle" font-size="11">mask</text>
      <ellipse cx="410" cy="200" rx="40" ry="10" fill="#1b3550" stroke="#5b8ff0"/><path d="M410 100 V196" stroke="#b48cff" stroke-width="2" stroke-dasharray="3 3"/><text x="410" y="226" text-anchor="middle" font-size="11">wafer</text>
      <text x="100" y="206" text-anchor="middle" font-size="12" class="t-strong"><tspan id="evN">0</tspan> droplets hit</text>
      <text x="290" y="240" text-anchor="middle" font-size="12.5" style="fill:#c9a0ff" font-weight="800">13.5 nm light</text>
    </svg><div class="k-seg"><button type="button" class="k-b" id="evS">Slow motion</button></div></div>${cap("Schematic. ASML’s EUV source hits tin droplets with a laser about 50,000 times a second to make 13.5 nm light.")}`,
  init: fr => {
    let slow = false, t = 0, n = 0, drops = [], flash = 0, acc = 0;
    fr.querySelector("#evS").addEventListener("click", e => { slow = !slow; e.target.classList.toggle("on", slow); e.target.textContent = slow ? "Real speed (sort of)" : "Slow motion"; });
    K.raf(fr, dt => {
      const sp = slow ? .15 : 1; t += dt * sp; acc += dt * sp;
      if (acc > 140) { acc = 0; drops.push({ y: 50 }); }
      drops.forEach(d => d.y += dt * sp * .12);
      drops = drops.filter(d => { if (d.y >= 110 && !d.hit) { d.hit = true; flash = 1; n += slow ? 1 : 357; return false; } return d.y < 180; });
      flash = Math.max(0, flash - dt * sp / 160);
      fr.querySelector("#evD").innerHTML = drops.map(d => `<circle cx="100" cy="${d.y.toFixed(1)}" r="3.2" fill="#c9d8e6"/>`).join("");
      fr.querySelector("#evL").innerHTML = flash > .6 ? `<path d="M20 110 H96" stroke="var(--coral)" stroke-width="3"/>` : "";
      const F = fr.querySelector("#evF"); F.setAttribute("r", (flash * 16).toFixed(1)); F.setAttribute("opacity", flash.toFixed(2));
      fr.querySelector("#evN").textContent = n.toLocaleString("en-US");
    });
  } };
const CH = [["Hybrid bonding", "fuses stacked layers, copper to copper", "var(--violet)"], ["Advanced packaging", "joins chips in one package", "var(--beat)"], ["Inspection", "finds flaws buried between layers", "var(--coral)"]];
A["moat-3a"] = { html: () => {
    const dia = (y, w = 110, h = 45, cx = 200) => `M${cx - w} ${y} L${cx} ${y - h} L${cx + w} ${y} L${cx} ${y + h} Z`;
    const L = [["#c9d8e6", .75], ["var(--beat)", .7], ["var(--amber)", .65], ["var(--coral)", .75]];
    return `<div class="k-col sk3"><svg viewBox="0 0 460 300" class="k-svg" id="sk3" aria-label="A stack of chip layers with three possible new chokepoints: hybrid bonding, advanced packaging and inspection.">
      <text x="230" y="22" text-anchor="middle" font-size="14" class="t-strong">Where the next chokepoints could form</text>
      ${L.map(([c, o], i) => `<g class="sk3-l" style="--i:${i}"><path d="${dia(110 + i * 34)}" fill="${c}" fill-opacity="${o}" stroke="#e6eef7" stroke-opacity=".5"/></g>`).join("")}
      <path d="${dia(120, 110, 45)}" fill="#fff" class="sk3-flash"/>
      <g class="sk3-chip l"><path d="${dia(178, 30, 12, 62)}" fill="var(--beat)" stroke="#9cc0ff"/></g><g class="sk3-chip r"><path d="${dia(178, 30, 12, 338)}" fill="var(--beat)" stroke="#9cc0ff"/></g>
      <g class="sk3-scan"><path d="${dia(100, 118, 48)}" fill="#b48cff" fill-opacity=".18" stroke="#b48cff" stroke-width="2"/></g>
      <g class="sk3-flaw" transform="translate(236 178)"><circle r="9" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M-4 -4 L4 4 M4 -4 L-4 4" stroke="#fff" stroke-width="2.4"/></g>
      ${[["Hybrid bonding", "fuses stacked layers", 92, 0], ["Advanced packaging", "joins chips in one package", 158, 1], ["Inspection", "finds buried flaws", 226, 2]].map(([n, s, y, i]) => `<g class="sk3-k" data-i="${i}"><path d="M${[300, 304, 286][i]} ${[100, 162, 222][i]} L370 ${y}" stroke="var(--faint)" stroke-width="1"/><text x="374" y="${y - 2}" font-size="13" class="t-strong">${n}</text><text x="374" y="${y + 13}" font-size="10.5">${s}</text></g>`).join("")}
    </svg></div>${cap("My read of where one-or-two-company steps could form as chips go 3D.")}`; },
  init: fr => {
    const S = fr.querySelector("#sk3"); let tm = [];
    const play = only => { tm.forEach(clearTimeout); tm = []; S.setAttribute("class", "k-svg"); void S.getBoundingClientRect(); const seq = only == null ? [0, 1, 2] : [only];
      if (only != null) [0, 1, 2].filter(i => i < only).forEach(i => S.classList.add("p" + i, "held"));
      seq.forEach((i, k) => tm.push(setTimeout(() => { if (!K.active(fr)) return; S.classList.add("p" + i); fr.querySelectorAll(".sk3-k").forEach((g, j) => g.classList.toggle("on", j === i)); }, 300 + k * 1500))); };
    fr.querySelectorAll(".sk3-k").forEach(g => g.addEventListener("click", () => play(+g.dataset.i)));
    K.onEnter(fr, () => play());
  } };
})();
(() => {
const A = window.AX, cap = t => `<p class="cap">${t}</p>`;
const sink = (x, y, w, n = 14) => `<rect x="${x}" y="${y + 40}" width="${w}" height="10" fill="#5b7a99"/>` + Array.from({ length: n }, (_, i) => `<rect x="${x + 6 + i * (w - 12) / n}" y="${y}" width="${(w - 12) / n - 5}" height="40" fill="#3d5873"/>`).join("");
const heatCol = t => { const S = [[43, 90, 120], [242, 184, 75], [255, 96, 80]], k = Math.max(0, Math.min(1, t)) * 2, i = Math.min(1, Math.floor(k)), f = k - i; return `rgb(${S[i].map((c, j) => Math.round(c + (S[i + 1][j] - c) * f)).join(",")})`; };
const ISO = (() => { const cx = 108, cy = 142, C = .866, S = .5, t = 10, gap = 12, step = t + gap, top = 4 * step;
  return { P: (x, y, z) => [cx + (x - y) * C, cy + (x + y) * S - z], t, gap, step, top, w: 100, d: 60 }; })();
const stack3d = () => {
  const { P, t, gap, step, top, w, d } = ISO, pt = (x, y, z) => P(x, y, z).map(v => v.toFixed(1)).join(",");
  const L = [["#ff5a3c", "#b8321c", "#8f2614", "logic die"], ["#ff8c6b", "#c25b3f", "#9a452f", "logic die"], ["#f2b84b", "#b8862c", "#8e661f", "logic die"], ["#5b8ff0", "#3d64b0", "#2c4a85", "memory"]];
  let h = `<defs><radialGradient id="trHg"><stop offset="0" stop-color="#ffd2a8" stop-opacity=".95"/><stop offset=".5" stop-color="#ff5a3c" stop-opacity=".55"/><stop offset="1" stop-color="#ff5a3c" stop-opacity="0"/></radialGradient><filter id="trGl" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="1.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <linearGradient id="trT" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff5a3c"/><stop offset=".5" stop-color="#f2b84b"/><stop offset="1" stop-color="#5b8ff0"/></linearGradient></defs>`;
  L.forEach(([top_, side, dark, lab], i) => { const z = i * step;
    h += `<polygon points="${pt(0, d, z)} ${pt(w, d, z)} ${pt(w, d, z + t)} ${pt(0, d, z + t)}" fill="${side}"/>`;
    h += `<polygon points="${pt(w, 0, z)} ${pt(w, d, z)} ${pt(w, d, z + t)} ${pt(w, 0, z + t)}" fill="${dark}"/>`;
    h += `<polygon points="${pt(0, 0, z + t)} ${pt(w, 0, z + t)} ${pt(w, d, z + t)} ${pt(0, d, z + t)}" fill="${top_}" fill-opacity="${i ? .62 : .95}" stroke="#07101d" stroke-width=".8"/>`;
    for (let k = 1; k < 8; k++) { const [x1, y1] = P(k * w / 8, d, z), [, y2] = P(k * w / 8, d, z + t); h += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#07101d" stroke-opacity=".45" stroke-width="1"/>`; }
    if (i < 3) for (let k = 0; k < 9; k++) { const [bx, by] = P(6 + k * (w - 12) / 8, d, z + t + gap / 2); h += `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="1.5" fill="#d4e3f0" opacity=".7"/>`; }
    const [lx, ly] = P(w, 0, z + t / 2); h += `<text x="${(lx + 6).toFixed(1)}" y="${(ly + 4).toFixed(1)}" font-size="9.5" style="fill:${top_}">${lab}</text>`;
    if (i === 0) { const [hx, hy] = P(w * .45, d * .5, z + t); h += `<ellipse id="trHot" cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" rx="40" ry="22" fill="url(#trHg)"/>`; } });
  const zs = top + 2;
  h += `<polygon points="${pt(0, 0, zs + 6)} ${pt(w, 0, zs + 6)} ${pt(w, d, zs + 6)} ${pt(0, d, zs + 6)}" fill="#7f9bb8"/><polygon points="${pt(0, d, zs)} ${pt(w, d, zs)} ${pt(w, d, zs + 6)} ${pt(0, d, zs + 6)}" fill="#5b7a99"/><polygon points="${pt(w, 0, zs)} ${pt(w, d, zs)} ${pt(w, d, zs + 6)} ${pt(w, 0, zs + 6)}" fill="#4a6580"/>`;
  for (let k = 0; k < 8; k++) { const x = 4 + k * (w - 8) / 7; h += `<polygon points="${pt(x, d, zs + 6)} ${pt(x, 0, zs + 6)} ${pt(x, 0, zs + 24)} ${pt(x, d, zs + 24)}" fill="#3d5873" stroke="#7f9bb8" stroke-width=".6"/>`; }
  h += `<text x="${(P(w, 0, zs + 22)[0] + 6).toFixed(1)}" y="${(P(w, 0, zs + 22)[1]).toFixed(1)}" font-size="9.5" style="fill:#9cb8d4">heat sink</text>`;
  h += `<rect x="14" y="40" width="6" height="150" rx="3" fill="url(#trT)"/><text x="24" y="46" font-size="9" style="fill:#5b8ff0">cool</text><text x="24" y="190" font-size="9" style="fill:#ff5a3c">hot</text>`;
  return h; };
A["heat-1a"] = { html: () => `<div class="k-col fh"><svg viewBox="0 0 460 260" class="k-svg" aria-label="A flat chip under a heat sink: heat from its single layer of transistors has a short path straight up.">
      ${sink(90, 30, 280)}
      <rect x="110" y="84" width="240" height="10" rx="2" fill="#c9d8e6" fill-opacity=".8"/>
      <rect x="100" y="94" width="260" height="16" rx="2" fill="#1d3a58" stroke="#2a4d70"/>
      ${Array.from({ length: 12 }, (_, i) => `<circle class="fh-s" data-i="${i}" cx="${118 + i * 20}" cy="102" r="5" style="--d:${(-((i * 7) % 11) / 4).toFixed(2)}s"/>`).join("")}
      <g id="fhP"></g>
      ${Array.from({ length: 12 }, (_, i) => `<circle cx="${118 + i * 20}" cy="122" r="3.4" fill="#5b7a99"/>`).join("")}
      <text x="230" y="160" text-anchor="middle" class="t-strong" font-size="15">One flat layer of transistors</text>
      <text x="230" y="178" text-anchor="middle" font-size="12">Every hot spot sits right under the heat sink.</text>
      <g transform="translate(410 40)"><rect x="-8" y="0" width="16" height="110" rx="8" fill="var(--ink-2)" stroke="var(--rule)"/><rect x="-4" y="70" width="8" height="36" rx="4" fill="var(--amber)" class="fh-th"/><circle cy="114" r="12" fill="var(--amber)"/><text y="140" text-anchor="middle" font-size="11">cool</text></g>
      <text x="230" y="230" text-anchor="middle" font-size="12.5" style="fill:var(--faint)" font-style="italic">“a surface available for cooling close to each center of heat generation”</text><text x="230" y="248" text-anchor="middle" font-size="11">Gordon Moore, 1965</text>
    </svg></div>${cap("Moore, 1965: flat chips keep a cooling surface close to every source of heat.")}`,
  init: fr => {
    let ps = [], acc = 0;
    fr.querySelectorAll(".fh-s").forEach(c => c.addEventListener("click", () => { for (let k = 0; k < 6; k++) ps.push({ x: +c.getAttribute("cx") + (Math.random() - .5) * 8, y: 96, v: .08 + Math.random() * .04 }); }));
    K.raf(fr, dt => { acc += dt; if (acc > 70) { acc = 0; ps.push({ x: 118 + Math.floor(Math.random() * 12) * 20 + (Math.random() - .5) * 6, y: 96, v: .06 + Math.random() * .04 }); }
      ps.forEach(p => p.y -= dt * p.v); ps = ps.filter(p => p.y > 20);
      fr.querySelector("#fhP").innerHTML = ps.map(p => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="2.6" fill="var(--coral)" opacity="${Math.max(0, Math.min(1, (p.y - 20) / 50)).toFixed(2)}"/>`).join(""); });
  } };
A["heat-2a"] = { html: () => `<div class="k-col tr2"><svg viewBox="0 0 460 280" class="k-svg" aria-label="A stacked chip whose bottom layer's heat must cross every layer above it, next to rack power rising from about 120 kW to about 600 kW.">
      ${stack3d()}
      <g id="trP"></g>
      <text x="120" y="232" text-anchor="middle" class="t-strong" font-size="14">Stacked chip</text><text x="120" y="250" text-anchor="middle" font-size="11.5">The bottom layer’s heat</text><text x="120" y="265" text-anchor="middle" font-size="11.5">crosses every layer above it.</text>
      <text x="350" y="24" text-anchor="middle" class="t-strong" font-size="14">Power per rack</text>
      <g class="tr2-b" data-i="0"><rect x="270" y="190" width="56" height="30" rx="3" fill="var(--amber)" class="k-grow-y" style="--d:.3s"/><text x="298" y="180" text-anchor="middle" font-size="13" font-weight="800">~<tspan data-to="120" data-dur="1200">0</tspan> kW</text><text x="298" y="238" text-anchor="middle" font-size="10.5">GB200 NVL72</text></g>
      <g class="tr2-b" data-i="1"><clipPath id="trC"><rect x="360" y="70" width="56" height="150" rx="3"/></clipPath><rect x="360" y="70" width="56" height="150" rx="3" fill="#2a1a24" stroke="var(--coral)" class="k-grow-y" style="--d:.6s"/><g clip-path="url(#trC)"><path id="trW" fill="var(--coral)" fill-opacity=".85"/></g><text x="388" y="60" text-anchor="middle" font-size="13" font-weight="800">~<tspan data-to="600" data-dur="1800">0</tspan> kW</text><text x="388" y="238" text-anchor="middle" font-size="10.5">Kyber design</text><text x="388" y="252" text-anchor="middle" font-size="10.5" style="fill:var(--coral)">liquid only</text></g>
    </svg><p class="tr2-say" id="trSay">Tap a bar.</p></div>${cap("Left: why stacking traps heat. Right: Nvidia rack power, per DCD (March 2025).")}`,
  init: fr => {
    let ps = [], acc = 0, lv = 0;
    const S = ["<b>GB200 NVL72:</b> 72 GPUs in one rack, about 120 kW.", "<b>Kyber:</b> Nvidia’s next rack design targets about 600 kW, cooled entirely by liquid, no fans."];
    fr.querySelectorAll(".tr2-b").forEach(g => g.addEventListener("click", () => fr.querySelector("#trSay").innerHTML = S[+g.dataset.i]));
    K.onEnter(fr, () => { lv = 0; });
    K.raf(fr, (dt, now) => {
      acc += dt; if (acc > 90) { acc = 0; ps.push({ x: 25 + Math.random() * 50, y: 15 + Math.random() * 30, z: 6, v: 0 }); }
      ps.forEach(p => { const zz = p.z % ISO.step, slow = zz > ISO.t ? .35 : 1; p.z += dt * .022 * slow * (1 - p.z / 140); });
      ps = ps.filter(p => p.z < ISO.top + 18);
      fr.querySelector("#trP").innerHTML = ps.map(p => { const [x, y] = ISO.P(p.x, p.y, p.z), k = Math.min(1, p.z / ISO.top); return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(3.2 - k * 1.4).toFixed(1)}" fill="${k < .35 ? "#ffd2a8" : k < .7 ? "#ffe9c9" : "#ffffff"}" opacity="${(p.z > ISO.top ? Math.max(0, 1 - (p.z - ISO.top) / 18) : .95).toFixed(2)}" filter="url(#trGl)"/>`; }).join("");
      const g = fr.querySelector("#trHot"); g && g.setAttribute("opacity", (.55 + .35 * Math.sin(now / 380)).toFixed(2));
      lv = Math.min(1, lv + dt / 2400); const top = 220 - 150 * lv; const pts = []; for (let x = 360; x <= 416; x += 4) pts.push(`${x} ${(top + Math.sin(x / 6 + now / 260) * 3).toFixed(1)}`);
      fr.querySelector("#trW").setAttribute("d", `M${pts.join(" L")} L416 222 L360 222 Z`);
    });
  } };
A["heat-3a"] = { html: () => {
    const VEIN = ["M100 140 H360", "M150 140 C170 120 182 96 196 62", "M150 140 C170 160 182 184 196 218", "M215 140 C236 116 250 92 262 58", "M215 140 C236 164 250 188 262 222", "M280 140 C298 120 310 100 322 70", "M280 140 C298 160 310 180 322 210", "M182 104 C200 96 214 92 230 92", "M182 176 C200 184 214 188 230 188", "M250 100 C266 96 280 96 292 98", "M250 180 C266 184 280 184 292 182"];
    return `<div class="k-col vn"><svg viewBox="0 0 460 290" class="k-svg" id="vnS" aria-label="Top view of a chip with branching coolant channels, shaped like leaf veins, etched into the back of the silicon and flowing past hot spots.">
      <rect x="100" y="40" width="260" height="200" rx="6" fill="var(--ink-2)" stroke="var(--violet)" stroke-width="1.5"/>
      ${[[200, 100, 30], [276, 186, 34], [160, 196, 22]].map(([x, y, r], i) => `<circle class="vn-h" cx="${x}" cy="${y}" r="${r}" style="--i:${i}"/>`).join("")}
      <path d="${VEIN.join(" ")}" fill="none" stroke="var(--beat)" stroke-width="6" stroke-linecap="round" opacity=".18" class="vn-c"/>
      <path d="${VEIN.join(" ")}" fill="none" stroke="var(--beat)" stroke-width="2.2" stroke-linecap="round" class="vn-c vn-flow"/>
      ${VEIN.map((d, i) => [0, 1].map(k => `<circle r="2.6" fill="#9fe7ff" class="k-flow vn-f" style="offset-path:path('${d}');--t:${(1.5 + (i % 4) * .2).toFixed(2)}s;--d:${(k * .7 + i * .13).toFixed(2)}s"/>`).join("")).join("")}
      <path d="M40 140 H92 M84 133 L92 140 L84 147" fill="none" stroke="var(--beat)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M368 140 H420 M412 133 L420 140 L412 147" fill="none" stroke="var(--beat)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="40" y="126" font-size="14">coolant in</text>
      <text x="420" y="126" text-anchor="end" font-size="14">out</text>
      <text x="230" y="272" text-anchor="middle" class="t-strong" font-size="16" id="vnT">Up to 3× better heat removal than cold plates</text>
    </svg><div class="k-seg"><button type="button" class="k-b" data-v="in">Channels in the silicon</button><button type="button" class="k-b" data-v="cp">Cold plate</button></div></div>${cap("Microsoft, 2025: channels etched into the back of the silicon, shaped like leaf veins.")}`;
  },
  init: fr => { const S = fr.querySelector("#vnS"); K.tabs(fr, ".vn .k-b", v => { S.classList.toggle("cp", v === "cp"); fr.querySelector("#vnT").textContent = v === "cp" ? "Cold plate: the heat has further to travel" : "Up to 3× better heat removal than cold plates"; }, "in"); } };
})();
(() => {
const A = window.AX, cap = t => `<p class="cap">${t}</p>`;
const X = n => 60 + Math.log10(n) * 55, f1 = v => (+v).toFixed(1);
const sig1 = v => { const p = Math.pow(10, Math.floor(Math.log10(v))); return Math.round(v / p) * p; };
A["quantum-1a"] = { html: () => {
    const sw = Array.from({ length: 16 }, (_, i) => { const a = i / 16 * Math.PI * 2, r = 11 + (i % 2) * 5; return `<circle class="qu-q" style="animation-delay:${(i * .13).toFixed(2)}s" cx="${f1(Math.cos(a) * r)}" cy="${f1(Math.sin(a) * r * .7)}" r="1.7"/>`; }).join("");
    const ticks = [1, 10, 100, 1e3, 1e4, 1e5, 1e6, 1e7].map((n, i) => `<line class="ax" x1="${f1(X(n))}" y1="262" x2="${f1(X(n))}" y2="268"/><text x="${f1(X(n))}" y="282" text-anchor="middle" font-size="12">${["1", "10", "100", "1K", "10K", "100K", "1M", "10M"][i]}</text>`).join("");
    return `<div class="k-col qr"><svg viewBox="0 0 460 290" class="k-svg" aria-label="Qubits on a log scale. Physical qubits: Google's Willow has 105; Caltech held 6,100 atom qubits; Google's March 2026 estimate to break a 256-bit elliptic-curve key is under 500,000, about 20 times fewer than earlier estimates in the millions. Logical qubits: Helios 48, QuEra 96, IBM's 2029 goal 200, and about 1,200 to break a key.">
      <text x="20" y="22" class="t-strong" font-size="16">Qubits needed to break a Bitcoin key</text>
      <text x="20" y="40" font-size="12">Log scale: each step is 10×</text>
      <text x="20" y="66" font-size="13" class="t-strong qu-row">Physical qubits</text>
      <line class="ax" x1="${X(1)}" y1="92" x2="${f1(X(1e7))}" y2="92" stroke-dasharray="2 4"/>
      <rect id="qrGap" class="qu-gap" y="86" height="12" rx="3"/>
      <text id="qrG1" y="80" text-anchor="middle" font-size="11" font-weight="800" class="qu-gapt"></text><text id="qrG2" y="80" text-anchor="middle" font-size="11" font-weight="800" class="qu-gapt"></text>
      <g transform="translate(${f1(X(105))} 92)"><g class="k-spin" style="--t:14s">${sw}</g><circle r="7" class="qu-now"/></g>
      <text x="${f1(X(105))}" y="120" text-anchor="middle" font-size="12" class="t-strong">Google Willow: 105</text><text x="${f1(X(105))}" y="134" text-anchor="middle" font-size="11">computes, error-corrected</text>
      <circle cx="${f1(X(6100))}" cy="92" r="7" fill="var(--ink)" stroke="var(--violet)" stroke-width="2" stroke-dasharray="3 2"/>
      <path d="M${f1(X(6100))} 101 V146" stroke="var(--violet)" stroke-opacity=".6" stroke-dasharray="2 3"/>
      <text x="${f1(X(6100))}" y="159" text-anchor="middle" font-size="12" class="t-strong" style="fill:var(--violet)">Caltech: 6,100</text><text x="${f1(X(6100))}" y="173" text-anchor="middle" font-size="11">held, not yet computing</text>
      <circle cx="${f1(X(1e7))}" cy="92" r="6" fill="none" stroke="var(--faint)" stroke-dasharray="2 2"/><text x="${f1(X(1e7))}" y="66" text-anchor="end" font-size="11">earlier estimates: millions</text>
      <path id="qrTrail" d="" stroke="var(--coral)" stroke-width="2" stroke-dasharray="1 4" stroke-linecap="round" fill="none"/>
      <text id="qrFew" x="${f1((X(5e5) + X(1e7)) / 2 + 4)}" y="80" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--coral)">20× fewer</text>
      <g id="qrNeed"><circle r="12" fill="none" stroke="var(--coral)" stroke-opacity=".4" class="k-pulse"/><circle r="8" class="qu-tgt"/><text y="28" text-anchor="middle" font-size="12" class="t-strong" style="fill:var(--coral)" id="qrNl">Needed: &lt;500K</text><text y="42" text-anchor="middle" font-size="11" id="qrNs">Google, Mar 2026</text></g>
      <text x="20" y="194" font-size="13" class="t-strong qu-row">Error-corrected (logical) qubits</text>
      <line class="ax" x1="${X(1)}" y1="214" x2="${f1(X(1e7))}" y2="214" stroke-dasharray="2 4"/>
      <rect class="qu-gap k-grow-x" style="--d:1.3s" x="${f1(X(96) + 8)}" y="208" width="${f1(X(1200) - X(96) - 16)}" height="12" rx="3"/>
      <circle r="3" fill="var(--coral)" class="k-flow" style="offset-path:path('M${f1(X(96) + 8)} 214 H${f1(X(1200) - 8)}');--t:2.4s;--d:1.8s"/>
      <text x="${f1((X(96) + X(1200)) / 2)}" y="234" text-anchor="middle" font-size="11" font-weight="800" class="qu-gapt k-fade" style="--d:1.4s">~12×</text>
      <g class="k-pop" style="--d:.4s"><circle cx="${f1(X(48))}" cy="214" r="5" class="qu-now" opacity=".6"/></g>
      <g class="k-pop" style="--d:.7s"><circle cx="${f1(X(96))}" cy="214" r="6" class="qu-now"/></g>
      <text x="${f1(X(72))}" y="238" text-anchor="end" font-size="11" class="k-fade" style="--d:.6s"><tspan class="t-strong">48</tspan> Helios · <tspan class="t-strong">96</tspan> QuEra</text>
      <g class="k-pop" style="--d:1s"><circle cx="${f1(X(200))}" cy="214" r="5" fill="none" stroke="var(--beat)" stroke-width="1.6" stroke-dasharray="3 2"/></g>
      <text x="${f1(X(72))}" y="252" text-anchor="end" font-size="11" class="k-fade" style="--d:1s"><tspan class="t-strong">200</tspan> IBM, 2029 goal</text>
      <g class="k-pop" style="--d:1.2s"><circle cx="${f1(X(1200))}" cy="214" r="7" class="qu-tgt"/></g>
      <text x="${f1(X(1200) + 12)}" y="238" font-size="11" class="k-fade" style="fill:var(--coral);--d:1.2s"><tspan font-weight="800">~1,200</tspan> to break a key</text>
      <line class="ax" x1="${X(1)}" y1="262" x2="${f1(X(1e7))}" y2="262"/>${ticks}
    </svg>
    <div class="qr-c"><div class="k-seg"><button type="button" class="k-b" data-v="old">Earlier estimates</button><button type="button" class="k-b" data-v="new">Google, Mar 2026</button></div><p class="k-out"><b id="qrX">~5,000×</b><span>from Willow to a key-breaker</span></p></div></div>${cap("Physical qubits are the hardware; logical qubits are error-corrected ones built from many physical qubits. Google (Mar 2026), Caltech (Sept 2025), Quantinuum and QuEra, IBM roadmap.")}`;
  },
  init: fr => {
    let cur = 7, tgt = 7, tok = 0;
    const $ = s => fr.querySelector(s), W = X(105), C = X(6100);
    const fmt = v => "~" + sig1(v).toLocaleString("en-US") + "×";
    const draw = () => {
      const xn = X(Math.pow(10, cur)), n = Math.pow(10, cur);
      $("#qrNeed").setAttribute("transform", `translate(${f1(xn)} 92)`);
      const g = $("#qrGap"); g.setAttribute("x", f1(W + 10)); g.setAttribute("width", f1(Math.max(0, xn - W - 20)));
      $("#qrG1").setAttribute("x", f1((W + C) / 2)); $("#qrG1").textContent = fmt(n / 105) + " from 105";
      $("#qrG2").setAttribute("x", f1((C + xn) / 2)); $("#qrG2").textContent = fmt(n / 6100) + " from 6,100";
      $("#qrTrail").setAttribute("d", cur < 6.98 ? `M${f1(X(1e7) - 8)} 92 H${f1(xn + 12)}` : "");
      $("#qrFew").style.opacity = cur < 5.8 ? 1 : 0;
      $("#qrX").textContent = fmt(n / 105);
      const old = cur > 6.5; $("#qrNl").innerHTML = old ? "Earlier: ~10M" : "Needed: &lt;500K"; $("#qrNs").textContent = old ? "before 2026" : "Google, Mar 2026";
    };
    const set = K.tabs(fr, ".qr .k-b", v => { tgt = v === "old" ? 7 : Math.log10(5e5); }, "new");
    const bs = fr.querySelectorAll(".qr .k-b");
    K.onEnter(fr, () => { const my = ++tok; set(bs[0]); cur = 7; draw(); setTimeout(() => { if (my === tok) set(bs[1]); }, K.paused() ? 0 : 1100); });
    K.raf(fr, dt => { if (Math.abs(tgt - cur) > .002) { cur += (tgt - cur) * Math.min(1, dt / 260); draw(); } });
    cur = tgt; draw();
  } };
A["quantum-2a"] = { html: () => {
    const tiers = [[62, 92], [94, 74], [126, 56], [158, 40]].map(([y, w], i) => `<rect x="${100 - w / 2}" y="${y}" width="${w}" height="9" rx="2" class="qu-tier"/>${i < 3 ? [-1, 1].map(s => `<line x1="${100 + s * (w / 2 - 10)}" y1="${y + 9}" x2="${100 + s * (w / 2 - 14)}" y2="${y + 32}" class="qu-rod"/>`).join("") : ""}`).join("");
    const grid = Array.from({ length: 9 }, (_, i) => `<circle class="qlp-q" data-i="${i}" cx="${84 + (i % 3) * 16}" cy="${192 + Math.floor(i / 3) * 13}" r="4.2"/>`).join("");
    return `<div class="k-col qlp"><svg viewBox="0 0 460 280" class="k-svg" aria-label="A quantum chip in its refrigerator sends qubit readouts to a GPU decoder, which sends corrections back over NVQLink in under four microseconds. When the decoder is off, errors pile up.">
      <text x="20" y="24" class="t-strong" font-size="16">Who needs whom, today</text>
      <line x1="100" y1="36" x2="100" y2="62" class="qu-rod"/>${tiers}
      <rect x="70" y="180" width="60" height="50" rx="4" fill="var(--ink-2)" stroke="var(--beat)" id="qlpChip"/>${grid}
      <text x="100" y="248" text-anchor="middle" font-size="13" class="t-strong">Quantum chip</text><text x="100" y="263" text-anchor="middle" font-size="11">at ~0.01 K, in its fridge</text>
      <g transform="translate(320 104)" id="qlpGpu"><rect width="110" height="70" rx="5" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.5"/>${[0, 1, 2, 3, 4, 5, 6].map(k => `<line x1="${14 + k * 14}" y1="10" x2="${14 + k * 14}" y2="60" stroke="var(--amber)" stroke-opacity=".35"/>`).join("")}<rect x="34" y="20" width="42" height="30" rx="3" fill="var(--ink-3)" stroke="var(--amber)" class="qlp-core"/><text x="55" y="40" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--amber)">GPU</text></g>
      <text x="375" y="194" text-anchor="middle" font-size="13" class="t-strong">GPU decoder</text><text x="375" y="209" text-anchor="middle" font-size="11" id="qlpSt">reads errors, sends fixes</text>
      <path id="qlpUp" d="M134 190 C200 70 262 70 318 122" fill="none" stroke="var(--beat)" stroke-opacity=".35" stroke-dasharray="4 4"/>
      <path id="qlpDn" d="M318 160 C262 212 200 226 134 214" fill="none" stroke="var(--amber)" stroke-opacity=".35" stroke-dasharray="4 4"/>
      <g id="qlpPk"></g>
      <text x="236" y="82" text-anchor="middle" font-size="12" style="fill:var(--beat)" font-weight="700">qubit readouts</text>
      <text x="236" y="236" text-anchor="middle" font-size="12" style="fill:var(--amber)" font-weight="700">corrections</text>
      <g transform="translate(232 150)"><rect x="-74" y="-22" width="148" height="44" rx="22" fill="var(--ink)" stroke="var(--rule)"/><text y="-4" text-anchor="middle" font-size="13" class="t-strong">NVQLink: &lt; 4 µs</text><text y="12" text-anchor="middle" font-size="11">17 quantum builders</text></g>
      <text x="446" y="24" text-anchor="end" font-size="11" style="fill:var(--faint)">fixes sent</text><text x="446" y="46" text-anchor="end" font-size="22" font-weight="900" style="fill:var(--amber);font-family:var(--display)" id="qlpN">0</text>
      <path id="qlpLater" d="M150 270 C230 280 330 276 380 214" fill="none" stroke="var(--violet)" stroke-dasharray="2 5" stroke-opacity=".6"/>
      ${[0, 1, 2].map(i => `<circle r="2.6" fill="var(--violet)" class="k-flow" style="offset-path:path('M150 270 C230 280 330 276 380 214');--t:5s;--d:-${i * 1.66}s;offset-rotate:0deg"/>`).join("")}
      <text x="300" y="268" text-anchor="middle" font-size="10.5" style="fill:var(--violet)">later: molecule simulations, as data for AI</text>
    </svg>
    <div class="qlp-c"><div class="k-seg"><button type="button" class="k-b" data-v="on">Decoder on</button><button type="button" class="k-b" data-v="off">Decoder off</button></div><p class="k-note" id="qlpV">Motion slowed about a million times.</p></div></div>${cap("Error correction needs fast classical decoding, so the GPU sits in the loop. A round of error checks takes 1.1 µs on Willow (Google, Dec 2024). Quantum Computing Report on NVQLink (Oct 2025).")}`;
  },
  init: fr => {
    const up = fr.querySelector("#qlpUp"), dn = fr.querySelector("#qlpDn"), LU = up.getTotalLength(), LD = dn.getTotalLength();
    const qs = [...fr.querySelectorAll(".qlp-q")], pk = fr.querySelector("#qlpPk"), core = fr.querySelector(".qlp-core");
    let on = true, bad = new Set(), ps = [], acc = 0, n = 0, flash = 0;
    const err = i => { if (bad.has(i)) return; bad.add(i); qs[i].classList.add("bad"); if (on) ps.push({ i, u: 0, dir: 1 }); };
    qs.forEach((q, i) => { q.style.cursor = "pointer"; q.addEventListener("click", () => err(i)); });
    const verdict = () => { const v = fr.querySelector("#qlpV");
      if (on) { v.textContent = "Motion slowed about a million times."; fr.querySelector("#qlpSt").textContent = "reads errors, sends fixes"; }
      else { v.textContent = bad.size >= 5 ? "Too many errors at once: the logical qubit is lost." : "No decoder: nothing comes back, and errors pile up."; fr.querySelector("#qlpSt").textContent = "off"; }
      fr.querySelector("#qlpChip").classList.toggle("lost", !on && bad.size >= 5); };
    K.tabs(fr, ".qlp .k-b", v => { on = v === "on"; if (on) bad.forEach(i => { if (!ps.some(p => p.i === i)) ps.push({ i, u: 0, dir: 1 }); }); else ps = []; fr.querySelector("#qlpGpu").style.opacity = on ? 1 : .35; verdict(); });
    K.onEnter(fr, () => { n = 0; fr.querySelector("#qlpN").textContent = 0; });
    K.raf(fr, dt => {
      acc += dt; if (acc > (on ? 1100 : 900)) { acc = 0; err(Math.floor(Math.random() * 9)); verdict(); }
      ps.forEach(p => { p.u += dt / 900; if (p.u >= 1 && p.dir === 1) { p.dir = -1; p.u = 0; flash = 260; } });
      ps = ps.filter(p => { if (p.dir === -1 && p.u >= 1) { bad.delete(p.i); qs[p.i].classList.remove("bad"); qs[p.i].classList.add("ok"); setTimeout(() => qs[p.i].classList.remove("ok"), 400); n++; fr.querySelector("#qlpN").textContent = n; return false; } return true; });
      pk.innerHTML = ps.map(p => { const P = p.dir === 1 ? up.getPointAtLength(p.u * LU) : dn.getPointAtLength(p.u * LD); return `<circle cx="${f1(P.x)}" cy="${f1(P.y)}" r="4.5" fill="${p.dir === 1 ? "var(--beat)" : "var(--amber)"}"/>`; }).join("");
      flash = Math.max(0, flash - dt); core.style.fill = flash > 0 ? "var(--amber)" : "";
      verdict();
    });
  } };
})();
(() => {
const A = window.AX, cap = t => `<p class="cap">${t}</p>`, f1 = v => (+v).toFixed(1);
const xf = v => v >= 10 ? Math.round(v) + "×" : v.toFixed(v >= 2 ? 1 : 2).replace(/\.?0+$/, "") + "×";
A["tokens-1a"] = { html: () => `<div class="k-col tkl"><svg viewBox="0 0 460 236" class="k-svg" aria-label="Left: a metered tap selling GPU-hours at a 20 to 30 percent margin. Right: a bottling line filling bottles of tokens that cost 10 to 30 cents to make and sell for 5 to 15 dollars.">
      <text x="90" y="18" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--dim);letter-spacing:.12em">GPU-HOURS: THE TAP</text>
      <text x="330" y="18" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--amber);letter-spacing:.12em">TOKENS: THE BOTTLE</text>
      <path d="M40 44 h80 q14 0 14 14 v22 h-18 v-14 h-76z" fill="var(--ink-3)" stroke="var(--faint)" stroke-width="1.6"/><rect x="62" y="30" width="14" height="16" rx="2" fill="var(--faint)"/><rect x="52" y="24" width="34" height="8" rx="3" fill="var(--faint)"/>
      <path class="tkl-drip" d="M125 84 V176" stroke="#4fd2ff" stroke-width="5" stroke-linecap="round" stroke-dasharray="6 7"/>
      <path d="M100 176 h50 l-6 36 h-38z" fill="#4fd2ff" fill-opacity=".15" stroke="#a6e9ff" stroke-width="1.6"/><path d="M104 194 h42 l-3 18 h-36z" fill="#4fd2ff" fill-opacity=".35"/>
      <g transform="translate(24 100)"><rect width="70" height="50" rx="4" fill="#04080f" stroke="var(--rule)"/><text x="35" y="15" text-anchor="middle" font-size="9" style="fill:var(--faint);letter-spacing:.1em" font-weight="700">METER</text><text x="35" y="38" text-anchor="middle" font-size="16" font-weight="800" style="fill:var(--paper);font-family:'Courier New',monospace" id="tklM">00:00</text></g>
      <text x="90" y="230" text-anchor="middle" font-size="13" style="fill:var(--dim)">margin <tspan font-weight="800" style="fill:var(--paper)" font-size="17">20–30%</tspan></text>
      <line x1="200" y1="14" x2="200" y2="218" stroke="var(--rule)" stroke-dasharray="3 5"/>
      <g transform="translate(270 34)"><rect x="-16" y="0" width="32" height="26" rx="3" fill="var(--ink-3)" stroke="var(--faint)"/><path id="tklF" d="M0 26 V64" stroke="#4fd2ff" stroke-width="4" opacity="0"/><text x="0" y="-4" text-anchor="middle" font-size="10" style="fill:var(--faint)">filler</text></g>
      <g transform="translate(350 34)"><rect x="-16" y="0" width="32" height="20" rx="3" fill="var(--ink-3)" stroke="var(--faint)"/><rect x="-6" id="tklS" y="20" width="12" height="8" fill="var(--amber)"/><text x="0" y="-4" text-anchor="middle" font-size="10" style="fill:var(--faint)">labeler</text></g>
      <g id="tklB"></g>
      <path d="M210 186 H452" stroke="var(--faint)" stroke-width="3"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${214 + i * 20}" cy="192" r="4" fill="none" stroke="var(--rule)" class="k-spin" style="--t:1s"/>`).join("")}
      <text x="330" y="230" text-anchor="middle" font-size="13" style="fill:var(--dim)">markup <tspan font-weight="800" style="fill:var(--amber)" font-size="17" id="tklX">50×</tspan></text>
    </svg>
    <label class="k-row"><span>Cost to make, per million</span><input type="range" id="tklC" min="10" max="30" step="5" value="20"><b id="tklCv"></b></label>
    <label class="k-row"><span>List price, per million</span><input type="range" id="tklP" min="5" max="15" step="1" value="10"><b id="tklPv"></b></label>
    </div>${cap("Prices per million tokens from a popular model, from the framework. Nebius’s Token Factory (Nov 2025) is the bottling line.")}`,
  init: fr => {
    const $ = s => fr.querySelector(s); let c = .2, p = 10, t = 0, sec = 0;
    const upd = () => { $("#tklCv").textContent = "$" + c.toFixed(2); $("#tklPv").textContent = "$" + p; $("#tklX").textContent = xf(p / c); };
    K.slider(fr, "#tklC", v => { c = v / 100; upd(); }); K.slider(fr, "#tklP", v => { p = v; upd(); });
    const B = $("#tklB");
    K.raf(fr, dt => { t += dt; sec += dt;
      $("#tklM").textContent = `${String(Math.floor(sec / 60000) % 60).padStart(2, "0")}:${String(Math.floor(sec / 1000) % 60).padStart(2, "0")}`;
      let h = "", filling = false, stamping = false;
      for (let i = 0; i < 4; i++) { const x = 196 + ((t / 30 + i * 70) % 280); if (x > 452) continue;
        const fl = K.clamp((x - 256) / 26, 0, 1), lab = x > 350, tag = x > 372;
        if (x > 256 && x < 284) filling = true; if (x > 340 && x < 360) stamping = true;
        h += `<g transform="translate(${f1(x)} 182)"><path d="M-6 -66 h12 v10 q12 7 12 20 v32 q0 6 -6 6 h-24 q-6 0 -6 -6 v-32 q0 -13 12 -20z" fill="#4fd2ff" fill-opacity=".08" stroke="#a6e9ff" stroke-width="1.4"/>
          <rect x="-12" y="${f1(-4 - 34 * fl)}" width="24" height="${f1(34 * fl)}" fill="#4fd2ff" fill-opacity=".38"/>
          ${fl >= 1 ? `<rect x="-7" y="-70" width="14" height="6" rx="2" fill="var(--amber)"/>` : ""}
          ${lab ? `<rect x="-14" y="-36" width="28" height="20" rx="2" fill="var(--amber)"/><text y="-28" text-anchor="middle" font-size="6.2" font-weight="800" style="fill:var(--ink)">TOKEN</text><text y="-20" text-anchor="middle" font-size="6.2" font-weight="800" style="fill:var(--ink)">FACTORY</text>` : ""}
          ${tag ? `<g transform="translate(14 -76)"><path d="M0 0 h30 v14 h-30 l-6 -7z" fill="var(--paper)"/><text x="14" y="10.5" text-anchor="middle" font-size="9" font-weight="900" style="fill:var(--ink)">$${p}</text></g>` : ""}</g>`; }
      B.innerHTML = h; $("#tklF").setAttribute("opacity", filling ? 1 : 0); $("#tklS").setAttribute("y", stamping ? 30 : 20); });
  } };
A["tokens-3a"] = { html: () => {
    const win = (x0, cls) => Array.from({ length: 24 }, (_, i) => `<rect class="${cls}" data-i="${i}" x="${x0 + 14 + (i % 6) * 25}" y="${140 + Math.floor(i / 6) * 22}" width="17" height="12" rx="1"/>`).join("");
    return `<div class="k-col tkb"><svg viewBox="0 0 460 280" class="k-svg" aria-label="Two data centers aging from 2026 to 2030. The one that keeps renting GPU-hours goes dark and ends down 70 percent or more; the one that sells tokens lights up and ends around 11 times.">
      <text x="14" y="22" class="t-strong" font-size="15">The same building in <tspan id="tkbY">2026</tspan></text>
      <rect x="18" y="96" width="170" height="140" rx="3" fill="var(--ink-2)" stroke="var(--faint)" stroke-width="1.6"/>${win(18, "tkb-l")}
      <rect x="18" y="104" width="170" height="24" fill="#04080f"/><text x="103" y="121" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--faint);letter-spacing:.1em">GPU-HOURS</text>
      <g id="tkbF1" class="tkb-ban"><g transform="rotate(-8 70 180)"><rect x="34" y="166" width="72" height="26" fill="var(--coral)"/><text x="70" y="184" text-anchor="middle" font-size="12" font-weight="900" style="fill:var(--ink)">FOR LEASE</text></g></g>
      <g id="tkbF2" class="tkb-ban"><g transform="rotate(6 150 210)"><rect x="118" y="200" width="64" height="22" fill="var(--coral)" opacity=".85"/><text x="150" y="215" text-anchor="middle" font-size="10.5" font-weight="900" style="fill:var(--ink)">FOR LEASE</text></g></g>
      <rect x="272" y="96" width="170" height="140" rx="3" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.6"/>${win(272, "tkb-r")}
      <rect x="272" y="104" width="170" height="26" fill="#04080f" stroke="var(--amber)"/><text x="357" y="122" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--amber)" id="tkbN">TOKENS SOLD 0</text>
      ${[["apps", 280, 296], ["agents", 357, 357], ["models", 434, 418]].map(([l, tx, x]) => `<path d="M${x} 96 C${x} 70 ${tx} 60 ${tx} 46" stroke="var(--amber)" stroke-width="1.6" fill="none" class="tkb-c k-ants"/><text x="${tx}" y="40" text-anchor="middle" font-size="11" style="fill:var(--paper)">${l}</text>`).join("")}
      <line x1="10" y1="236" x2="450" y2="236" stroke="var(--rule)" stroke-width="2"/>
      <text x="103" y="262" text-anchor="middle" font-size="15" style="fill:var(--coral)" font-weight="900" id="tkbL">0%</text><text x="103" y="278" text-anchor="middle" font-size="11.5">stayed a landlord</text>
      <text x="357" y="262" text-anchor="middle" font-size="15" style="fill:var(--amber)" font-weight="900" id="tkbR">1×</text><text x="357" y="278" text-anchor="middle" font-size="11.5">sells tokens, keeps the customers</text>
      <g transform="translate(230 150)" id="tkbCk"><line x1="0" y1="0" x2="0" y2="86" stroke="var(--faint)" stroke-width="3"/><rect x="-34" y="-30" width="68" height="34" rx="3" fill="var(--ink)" stroke="var(--paper)"/><text x="0" y="-15" text-anchor="middle" font-size="10" style="fill:var(--paper)" font-weight="800">CHECKPOINT</text><text x="0" y="-2" text-anchor="middle" font-size="10" style="fill:var(--dim)">end of 2027</text></g>
    </svg>
    <label class="k-row"><span>Year</span><input type="range" id="tkbR2" min="2026" max="2030" step=".02" value="2026"><b id="tkbYv"></b></label></div>${cap("Outcomes from the betteresearch framework’s 2030 scenarios (May 2026). The checkpoint: more revenue per megawatt than CoreWeave’s $8–12M. Illustrative.")}`;
  },
  init: fr => {
    const $ = s => fr.querySelector(s), L = [...fr.querySelectorAll(".tkb-l")], R = [...fr.querySelectorAll(".tkb-r")], r = $("#tkbR2");
    let y = 2026, play = true, tok = 0;
    const ord = L.map((_, i) => (i * 7) % 24);
    const draw = () => { const u = (y - 2026) / 4;
      $("#tkbY").textContent = Math.floor(y); $("#tkbYv").textContent = Math.floor(y);
      L.forEach((w, i) => w.classList.toggle("on", ord.indexOf(i) >= u * 24 * .9)); R.forEach((w, i) => w.classList.toggle("on", ord.indexOf(i) < 4 + u * 20));
      $("#tkbF1").classList.toggle("on", y > 2028); $("#tkbF2").classList.toggle("on", y > 2029);
      $("#tkbL").textContent = Math.round(-70 * Math.pow(u, 1.4)) + "%"; $("#tkbR").textContent = "~" + (1 + 10 * Math.pow(u, 1.6)).toFixed(1) + "×";
      $("#tkbCk").classList.toggle("on", y >= 2028); };
    r.addEventListener("input", () => { play = false; y = +r.value; draw(); });
    K.onEnter(fr, () => { y = 2026; play = true; r.value = y; draw(); tok = 1.2e9; });
    K.raf(fr, dt => { tok += dt * (1e5 + (y - 2026) * 4e6) / 16; $("#tkbN").textContent = "TOKENS SOLD " + (tok / 1e9).toFixed(2) + "B";
      if (play && y < 2030) { y = Math.min(2030, y + dt / 2200); r.value = y; draw(); } });
    draw();
  } };
})();
(() => {
const A = window.AX, cap = t => `<p class="cap">${t}</p>`, f1 = v => (+v).toFixed(1);
const big = v => (v >= 1e12 ? `${(v / 1e12).toFixed(v >= 1e13 ? 0 : 1)} trillion` : v >= 1e9 ? `${(v / 1e9).toFixed(v >= 1e10 ? 0 : 1)} billion` : v >= 1e6 ? `${(v / 1e6).toFixed(v >= 1e7 ? 0 : 1).replace(/\.0$/, "")} million` : `${Math.round(v / 1e3).toLocaleString("en-US")},000`);
A["factory-1a"] = { html: () => {
    const racks = Array.from({ length: 5 }, (_, i) => `<g class="fca-r" data-i="${i}"><rect x="${146 + i * 36}" y="152" width="24" height="68" rx="2" fill="#11263c" stroke="var(--violet)" stroke-opacity=".7"/>${[0, 1, 2, 3].map(k => `<rect class="fca-led" style="animation-delay:${((i * 4 + k) * .17 % 1.6).toFixed(2)}s" x="${150 + i * 36}" y="${158 + k * 15}" width="16" height="4" rx="1"/>`).join("")}</g>`).join("");
    return `<div class="k-col fca"><svg viewBox="0 0 460 260" class="k-svg" aria-label="A token factory: power, chips and a model go in; racks run the model; tokens come out on a belt and spell an answer.">
      <text x="14" y="22" class="t-strong" font-size="16">In: power, chips, a model. Out: tokens.</text>
      <path d="M134 242 V120 L170 96 V120 L206 96 V120 L242 96 V120 L278 96 V120 L314 96 V242 Z" fill="var(--ink-2)" stroke="var(--rule)" stroke-width="1.5" stroke-linejoin="round"/>
      <rect x="300" y="54" width="18" height="50" fill="var(--ink-3)" stroke="var(--rule)"/><g id="fcaPuff"></g>
      ${racks}
      <g transform="translate(50 142)"><path d="M4 -16 L-8 3 H2 L-4 18 L12 -3 H2 L8 -16 Z" fill="var(--amber)"/></g><text x="50" y="174" text-anchor="middle" font-size="11">power</text>
      <g transform="translate(50 202)"><rect x="-11" y="-11" width="22" height="22" rx="2" fill="var(--ink-3)" stroke="var(--violet)"/><rect x="-5" y="-5" width="10" height="10" fill="var(--violet)"/></g><text x="50" y="230" text-anchor="middle" font-size="11">chips</text>
      <g transform="translate(50 100)"><path d="M-9 -12 H4 L10 -6 V12 H-9 Z" fill="var(--ink-3)" stroke="var(--beat)"/><path d="M-5 -2 H6 M-5 3 H6 M-5 8 H3" stroke="var(--beat)" stroke-width="1.2"/></g><text x="50" y="126" text-anchor="middle" font-size="11">model</text>
      <g id="fcaIn"></g>
      <line x1="314" y1="242" x2="456" y2="242" stroke="var(--rule)" stroke-width="2"/>
      <defs><clipPath id="fcaClip"><rect x="316" y="204" width="144" height="40"/></clipPath></defs><g clip-path="url(#fcaClip)"><g id="fcaBelt"></g></g>
      <g transform="translate(386 150)"><rect x="-58" y="-44" width="116" height="66" rx="5" fill="#04080f" stroke="var(--rule)"/><text x="0" y="-28" text-anchor="middle" font-size="9.5" font-weight="800" style="fill:var(--faint);letter-spacing:.1em">THROUGHPUT</text><text x="0" y="-8" text-anchor="middle" font-size="20" font-weight="900" style="fill:var(--amber);font-family:var(--display)" id="fcaT">3×</text><text x="0" y="12" text-anchor="middle" font-size="10" id="fcaE">tokens per watt: 1×</text></g>
    </svg>
    <p class="fca-out"><span>Shipped:</span> <span id="fcaO"></span><i class="fca-cur"></i></p>
    <label class="k-row"><span>Power</span><input type="range" id="fcaP" min="1" max="5" value="3"><b id="fcaPv"></b></label>
    <div class="k-seg"><button type="button" class="k-b" data-v="1">Today’s engine</button><button type="button" class="k-b" data-v="2">A better inference engine</button></div></div>${cap("Throughput is tokens per second; efficiency is tokens per watt. Multiples are illustrative. Google processed 3.2 quadrillion tokens a month by May 2026, about 1.2 billion a second on average (Google I/O).")}`;
  },
  init: fr => {
    const $ = s => fr.querySelector(s), W = ["The", " answer", " is", " ready", ":", " here", "’s", " the", " plan", ",", " step", " by", " step", "."];
    let pw = 3, eng = 1, t = 0, acc = 0, belt = [], wi = 0, out = "", puffs = [];
    const upd = () => { $("#fcaPv").textContent = pw + " of 5 racks"; fr.querySelectorAll(".fca-r").forEach((r, i) => r.classList.toggle("on", i < pw)); $("#fcaT").textContent = (pw * eng) + "×"; $("#fcaE").textContent = `tokens per watt: ${eng}×`; };
    K.slider(fr, "#fcaP", v => { pw = v; upd(); }); K.tabs(fr, ".fca .k-b", v => { eng = +v; upd(); }, 1);
    K.onEnter(fr, () => { belt = []; wi = 0; out = ""; $("#fcaO").textContent = ""; });
    K.raf(fr, dt => { t += dt; acc += dt; const rate = pw * eng;
      if (acc > 1700 / rate) { acc = 0; const w = W[wi % W.length]; wi++; belt.push({ w: w.trim() || "·", x: 300 }); if (wi % W.length === 1) out = ""; out += w; $("#fcaO").textContent = out; if (Math.random() < .5) puffs.push({ w: w.trim(), u: 0 }); }
      belt.forEach(b => b.x += dt * .025 * (1 + rate * .35)); belt = belt.filter(b => b.x < 470);
      $("#fcaBelt").innerHTML = belt.map(b => `<g transform="translate(${f1(b.x)} 226)"><rect x="0" y="-11" width="${14 + b.w.length * 6.4}" height="20" rx="4" fill="var(--ink-2)" stroke="var(--amber)"/><text x="${7 + b.w.length * 3.2}" y="3.5" text-anchor="middle" font-size="11.5" class="t-strong">${b.w}</text></g>`).join("");
      puffs.forEach(p => p.u += dt / 1800); puffs = puffs.filter(p => p.u < 1);
      $("#fcaPuff").innerHTML = puffs.map(p => `<text x="${f1(309 + p.u * 18)}" y="${f1(48 - p.u * 40)}" text-anchor="middle" font-size="11" font-weight="800" style="fill:var(--amber);opacity:${f1(1 - p.u)}">${p.w}</text>`).join("");
      $("#fcaIn").innerHTML = [100, 142, 202].map((y, k) => Array.from({ length: Math.min(4, pw) }, (_, i) => { const u = ((t * rate / 1400 + i / Math.min(4, pw) + k * .3) % 1); return `<circle cx="${f1(78 + u * 60)}" cy="${y}" r="3.4" fill="var(--beat)" opacity="${f1(Math.sin(u * Math.PI))}"/>`; }).join("")).join("");
    });
    upd();
  } };
A["factory-2a"] = { html: () => `<div class="k-col fco">
      <div class="fco-day"><span class="fco-sun" id="fcoSun"></span><i class="fco-h">humans <b id="fcoHs">at work</b></i><i class="fco-a">copies <b>at work</b></i></div>
      <label class="k-row"><span>Copies running at once</span><input type="range" id="fcoR" min="3" max="7" step=".25" value="6"><b id="fcoRv"></b></label>
      <div class="k-seg"><button type="button" class="k-b" data-v="10">10× human speed</button><button type="button" class="k-b" data-v="100">100× human speed</button></div>
      <div class="fco-g" id="fcoG">${Array.from({ length: 100 }, (_, i) => `<i style="--d:${((Math.abs(i % 10 - 4.5) + Math.abs(Math.floor(i / 10) - 4.5)) * 22).toFixed(0)}ms"></i>`).join("")}</div>
      <p class="k-out"><b id="fcoN"></b><span id="fcoS"></span></p>
    </div>${cap("Illustrative: copies × speed gives full-time expert equivalents; each figure is 5 million. Amodei expects clusters able to run millions of copies at 10–100× human speed by about 2027, and pictured that country as about 50 million geniuses (Jan 2026).")}`,
  init: fr => {
    const $ = s => fr.querySelector(s), cells = [...fr.querySelectorAll("#fcoG i")], MAX = 5e8; let n = 1e6, sp = 10, ph = 0;
    const upd = () => { const e = n * sp, lit = Math.min(100, Math.ceil(e / MAX * 100 - 1e-9));
      const ord = cells.map((c, i) => [Math.abs(i % 10 - 4.5) + Math.abs(Math.floor(i / 10) - 4.5), i]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
      cells.forEach(c => c.classList.remove("a", "nobel")); ord.slice(0, lit).forEach(i => cells[i].classList.add("a")); cells[ord[9]].classList.add("nobel");
      $("#fcoRv").textContent = Math.round(n).toLocaleString("en-US");
      $("#fcoN").textContent = big(e); $("#fcoS").textContent = `full-time experts’ worth of work${e >= 5e7 ? ", past Amodei’s “50 million”" : `, ${Math.round(e / 5e7 * 100) || "<1"}% of Amodei’s “50 million”`}.`; };
    K.slider(fr, "#fcoR", v => { n = Math.round(Math.pow(10, v)); upd(); });
    K.tabs(fr, ".fco .k-b", v => { sp = +v; upd(); }, 10);
    K.raf(fr, dt => { ph = (ph + dt / 6000) % 1; const s = $("#fcoSun"); s.style.left = (ph * 100) + "%"; const night = ph > .5; s.classList.toggle("moon", night); fr.querySelector(".fco-day").classList.toggle("night", night); $("#fcoHs").textContent = night ? "asleep" : "at work"; });
  } };
})();
(() => {
const A = window.AX, cap = t => `<p class="cap">${t}</p>`, f1 = v => (+v).toFixed(1);
const CLAW = `<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M-4 6 C-8 -4 -4 -10 6 -11 C9 -5 7 -2 2 -1 C7 0 10 3 8 8 C3 11 -1 9 -4 6 Z" fill="#f4977a"/></svg>`;
A["openclaw-2a"] = { html: () => {
    const G = [["identity", "who is acting?"], ["sandbox", "what can it break?"], ["approval", "does a person agree?"], ["audit", "can we replay it?"]];
    const xs = [40, 116, 192, 268, 344, 420];
    return `<div class="k-col owp"><svg viewBox="0 0 460 250" class="k-svg" aria-label="Two lanes. The startup's tasks go straight through. The big company's tasks stop at gates for identity, sandbox, approval and audit.">
      <text x="14" y="22" class="t-strong" font-size="16">Same agent, two speeds</text>
      <text x="14" y="52" font-size="12" font-weight="800" style="fill:var(--beat)">LEAN STARTUP</text><line x1="40" x2="420" y1="80" y2="80" stroke="var(--rule)" stroke-width="2"/>
      ${[[40, "task"], [230, "agent"], [420, "done"]].map(([x, n]) => `<circle cx="${x}" cy="80" r="13" fill="var(--ink-2)" stroke="var(--beat)" stroke-width="1.5"/><text x="${x}" y="108" text-anchor="middle" font-size="10.5">${n}</text>`).join("")}
      <text x="14" y="146" font-size="12" font-weight="800" style="fill:var(--amber)">BIG COMPANY</text><line x1="40" x2="420" y1="178" y2="178" stroke="var(--rule)" stroke-width="2"/>
      <circle cx="40" cy="178" r="13" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.5"/><text x="40" y="208" text-anchor="middle" font-size="10.5">task</text>
      <circle cx="420" cy="178" r="13" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.5"/><text x="420" y="208" text-anchor="middle" font-size="10.5">done</text>
      ${G.map(([n, q], i) => `<g class="owp-g" data-i="${i}" transform="translate(${[116, 192, 268, 344][i] + (i === 3 ? 0 : 0)} 178)" tabindex="0" role="button"><rect x="-17" y="-17" width="34" height="34" rx="6" fill="var(--ink-2)" stroke="var(--amber)" stroke-width="1.5"/><path class="owp-sh" d="M-5 -2 V-6 A5 5 0 0 1 5 -6 V-2" fill="none" stroke="var(--amber)" stroke-width="1.8"/><rect x="-7" y="-2" width="14" height="10" rx="2" fill="var(--amber)"/><text y="32" text-anchor="middle" font-size="10.5">${n}</text><text y="45" text-anchor="middle" font-size="9" style="fill:var(--faint)">${q}</text></g>`).join("")}
      <g id="owpD"></g>
    </svg>
    <div class="owp-c"><p class="owp-s">Done: startup <b id="owpA">0</b> · big company <b id="owpB">0</b></p><div class="owp-risk"><span>Risk</span><i><u id="owpR"></u></i><em id="owpRt">badged</em></div></div></div>${cap("The enterprise version adds a badge at every step. NemoClaw (Nvidia, Mar 2026); OpenShell on Red Hat (Oct 2026). Speeds and risk are illustrative.")}`;
  },
  init: fr => {
    const gx = [116, 192, 268, 344], up = [true, true, true, true]; let a = [], b = [], acc = 0, nA = 0, nB = 0;
    const gs = [...fr.querySelectorAll(".owp-g")];
    const risk = () => { const off = up.filter(x => !x).length; fr.querySelector("#owpR").style.width = (8 + off * 23) + "%"; fr.querySelector("#owpRt").textContent = off ? `${off} gate${off > 1 ? "s" : ""} lifted` : "badged"; fr.querySelector(".owp-risk").classList.toggle("hot", off > 1); };
    gs.forEach((g, i) => { const t = () => { up[i] = !up[i]; g.classList.toggle("off", !up[i]); risk(); }; g.addEventListener("click", t); g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); t(); } }); });
    K.onEnter(fr, () => { a = []; b = []; nA = nB = 0; });
    K.raf(fr, dt => { acc += dt; if (acc > 900) { acc = 0; a.push({ x: 40 }); b.push({ x: 40, hold: 0, gi: 0 }); }
      a.forEach(p => p.x += dt * .19); a = a.filter(p => { if (p.x > 420) { nA++; return false; } return true; });
      b.forEach(p => { if (p.hold > 0) { p.hold -= dt; return; } const nx = p.x + dt * .19; const g = gx.findIndex(x => p.x < x && nx >= x); if (g >= 0 && up[g]) { p.x = gx[g]; p.hold = 650; gs[g].classList.remove("open"); void gs[g].getBBox(); gs[g].classList.add("open"); p.x += .01; } else p.x = nx; });
      b = b.filter(p => { if (p.x > 420) { nB++; return false; } return true; });
      fr.querySelector("#owpD").innerHTML = a.map(p => `<circle cx="${f1(p.x)}" cy="80" r="5" fill="var(--beat)"/>`).join("") + b.map(p => `<circle cx="${f1(p.x)}" cy="178" r="5" fill="var(--amber)"/>`).join("");
      fr.querySelector("#owpA").textContent = nA; fr.querySelector("#owpB").textContent = nB; });
    risk();
  } };
A["openclaw-3a"] = { html: orig => `<div class="owd">${orig.replace(/<p class="cap">[\s\S]*<\/p>\s*$/, "")}<p class="owd-live" id="owdL"></p></div>${cap("2.0 defaults as reported: sandbox off, secrets unencrypted. About 12% of audited ClawHub skills were malicious. The log is illustrative.")}`,
  init: fr => {
    const b = fr.querySelector(".bd2"), ts = [...fr.querySelectorAll(".bd2-t")], rows = [...fr.querySelectorAll(".bd2-card dl > div")], L = fr.querySelector("#owdL"); let tok = 0, acc = 0, n = 0;
    const LOG = [["read inbox", "allowed"], ["draft reply", "allowed"], ["send to 20 leads", "waiting for approval"], ["install skill from ClawHub", "blocked: not in registry"], ["read calendar", "allowed"], ["export contacts", "blocked: out of scope"]];
    const set = (m, anim) => { const my = ++tok; b.dataset.m = m; ts.forEach(t => t.classList.toggle("on", t.dataset.m === m));
      rows.forEach(r => r.classList.remove("owd-st")); if (m === "on" && anim) rows.forEach((r, i) => setTimeout(() => { if (my === tok) r.classList.add("owd-st"); }, K.paused() ? 0 : 200 + i * 260)); L.innerHTML = ""; n = 0; };
    ts.forEach(t => t.addEventListener("click", () => set(t.dataset.m, true)));
    K.onEnter(fr, () => { set("off"); const my = tok; setTimeout(() => { if (my === tok && K.active(fr)) set("on", true); }, K.paused() ? 0 : 1600); });
    K.raf(fr, dt => { if (b.dataset.m !== "on") return; acc += dt; if (acc > 1300) { acc = 0; const [a, r] = LOG[n % LOG.length]; n++; const t = 9 * 60 + 14 + n; L.insertAdjacentHTML("afterbegin", `<span class="${r.startsWith("allowed") ? "ok" : r.startsWith("waiting") ? "wait" : "no"}">${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")} ${a} · ${r}</span>`); while (L.children.length > 3) L.lastChild.remove(); } });
  } };
})();
(() => {
const A = window.AX, cap = t => `<p class="cap">${t}</p>`, f1 = v => (+v).toFixed(1);
const MET = { inv: ["Private AI investment, 2025", 285.9, 12.4, v => `$${v}B`, "China’s figure likely misses state guidance funds."], comp: ["Share of the world’s AI compute", 72.2, 9.6, v => `${v}%`, "Epoch AI, Q2 2026."], bots: ["Industrial robots installed in 2025", 34.2, 295, v => `${v}K`, "China leads where AI meets the factory floor."] };
A["race-2b"] = { html: () => `<div class="k-col rcm"><svg viewBox="0 0 460 230" class="k-svg" aria-label="Of all AI compute, the US holds 72.2 percent and China 9.6 percent. Of new compute added in the first half of 2026, 78 percent went to the US.">
      <g id="rcmBk"></g><g id="rcmR"></g>
      ${[["United States", 80, "var(--beat)"], ["China", 230, "var(--coral)"], ["Everyone else", 380, "var(--violet)"]].map(([n, x, c]) => `<rect x="${x - 62}" y="80" width="124" height="130" rx="4" fill="none" stroke="${c}" stroke-opacity=".5"/><text x="${x}" y="226" text-anchor="middle" font-size="12" class="t-strong" style="fill:${c}">${n}</text>`).join("")}
      <text x="80" y="70" text-anchor="middle" font-size="18" font-weight="900" style="fill:var(--beat);font-family:var(--display)" id="rcmU"></text><text x="230" y="70" text-anchor="middle" font-size="18" font-weight="900" style="fill:var(--coral);font-family:var(--display)" id="rcmC"></text><text x="380" y="70" text-anchor="middle" font-size="18" font-weight="900" style="fill:var(--violet);font-family:var(--display)" id="rcmO"></text>
      <text x="230" y="20" text-anchor="middle" font-size="12" font-weight="800" style="fill:var(--faint);letter-spacing:.1em" id="rcmT"></text>
    </svg><div class="k-seg"><button type="button" class="k-b" data-v="stock">All AI compute today</button><button type="button" class="k-b" data-v="flow">New compute, H1 2026</button></div><p class="k-out"><b class="b">78%</b><span>of the new AI compute added in the first half of 2026 went to the US, above its 72% share of all of it. The US share is still growing.</span></p></div>${cap("Epoch AI: US 72.2% and China 9.6% of the world’s AI compute (Q2 2026). The US added 78% of the world’s new AI compute in the first half of 2026; the flow view doesn’t split the remaining 22%.")}`,
  init: fr => {
    const $ = s => fr.querySelector(s); let mode = "stock", drops = [], placed = [0, 0, 0], tgt = [72, 10, 18], acc = 0;
    const bx = [80, 230, 380];
    const cell = (b, i) => `<rect x="${bx[b] - 58 + (i % 10) * 11.6}" y="${204 - Math.floor(i / 10) * 12.4}" width="10" height="10.8" rx="1.5" fill="${["var(--beat)", "var(--coral)", "var(--violet)"][b]}"/>`;
    let picked = false, wait = 0;
    const tabs = K.tabs(fr, ".rcm .k-b", v => { mode = v; drops = []; placed = [0, 0, 0]; tgt = v === "stock" ? [72, 10, 18] : [78, 0, 22]; $("#rcmT").textContent = v === "stock" ? "OF EVERY 100 UNITS OF AI COMPUTE" : "OF EVERY 100 NEW UNITS, H1 2026";
      $("#rcmU").textContent = v === "stock" ? "72.2%" : "78%"; $("#rcmC").textContent = v === "stock" ? "9.6%" : "—"; $("#rcmO").textContent = v === "stock" ? "18.2%" : "22%"; fr.querySelector(".rcm").dataset.m = v; }, "stock");
    const bs = [...fr.querySelectorAll(".rcm .k-b")];
    bs.forEach(b => b.addEventListener("click", () => { picked = true; }));
    K.onEnter(fr, () => { drops = []; placed = [0, 0, 0]; wait = 0; if (!picked && mode !== "stock") tabs(bs[0]); });
    K.raf(fr, dt => { acc += dt; const tot = placed[0] + placed[1] + placed[2] + drops.length;
      if (!picked && mode === "stock" && placed[0] + placed[1] + placed[2] >= 100 && (wait += dt) > 1800) tabs(bs[1]);
      while (acc > 22 && tot < 100) { acc -= 22; const need = tgt.map((t, b) => Math.max(0, t - placed[b] - drops.filter(d => d.b === b).length)), sum = need[0] + need[1] + need[2]; if (!sum) break; let r = Math.random() * sum, b = 0; while (r >= need[b]) r -= need[b++]; drops.push({ b, i: placed[b] + drops.filter(d => d.b === b).length, y: 80 }); break; }
      drops.forEach(d => d.y += dt * .5); const land = drops.filter(d => d.y >= 204 - Math.floor(d.i / 10) * 12.4); land.forEach(d => placed[d.b]++); drops = drops.filter(d => !land.includes(d));
      $("#rcmBk").innerHTML = [0, 1, 2].map(b => Array.from({ length: placed[b] }, (_, i) => cell(b, i)).join("")).join("");
      $("#rcmR").innerHTML = drops.map(d => `<rect x="${bx[d.b] - 58 + (d.i % 10) * 11.6}" y="${f1(d.y)}" width="10" height="10.8" rx="1.5" fill="${["var(--beat)", "var(--coral)", "var(--violet)"][d.b]}" opacity=".8"/>`).join(""); });
  } };
})();
(() => {
const A = window.AX, cap = t => `<p class="cap">${t}</p>`;
const capLS = (l, s) => `<p class="cap"><span class="cap-l">${l}</span><span class="cap-s">${s}</span></p>`;
const ERAS = [
  ["1974", 100, "$100s", "rotary", "by phone, to a broker", "<b>Before May 1, 1975:</b> commissions are fixed by the exchange, as they have been for 183 years. A retail trade can run a few hundred dollars."],
  ["1975", 70, "$70.00", "rotary", "by phone, discounter", "<b>After May Day 1975:</b> rates go free, and discounters like Schwab charge about $70 a trade."],
  ["1995", 40, "$40.00", "crt", "online, over dial-up", "<b>1995:</b> the average minimum online commission is about $40."],
  ["1998", 20, "$20.00", "crt", "online, price war", "<b>1998:</b> online competition halves it, to about $20."],
  ["2005", 17.5, "$17.50", "laptop", "in a browser", "<b>2005:</b> the average online trade is $17.50."],
  ["2013", 8.5, "$7–10", "laptop", "in a browser", "<b>2013:</b> still $7 to $10 a trade when Robinhood starts. Its app launches at $0 in 2015."],
  ["2019", 4.95, "$4.95", "mobile", "in an app", "<b>Mid-2019:</b> about $4.95 at the big online brokers."],
  ["Today", 0, "$0.00", "mobile", "in an app, any time", "<b>October 2019 on:</b> Schwab goes to $0, and TD Ameritrade and E*Trade follow within a day. Now 29% of Robinhood’s revenue is interest on what customers keep."]
];
const DEV = {
  rotary: `<g><path d="M44 196 L58 150 H152 L166 196 Z" fill="#1a2c44" stroke="var(--violet)" stroke-opacity=".7" stroke-width="1.6"/><path d="M40 140 C40 124 60 122 66 132 H144 C150 122 170 124 170 140 C170 150 160 152 152 146 H58 C50 152 40 150 40 140 Z" fill="#22405c" stroke="var(--violet)" stroke-opacity=".7" stroke-width="1.6"/><circle cx="105" cy="174" r="17" fill="#0c1a2b" stroke="var(--violet)" stroke-opacity=".7" stroke-width="1.4"/>${Array.from({ length: 10 }, (_, i) => { const a = (i * 30 - 200) * Math.PI / 180; return `<circle cx="${(105 + 11.5 * Math.cos(a)).toFixed(1)}" cy="${(174 + 11.5 * Math.sin(a)).toFixed(1)}" r="2.4" fill="var(--ink)" stroke="var(--dim)" stroke-width=".7"/>`; }).join("")}<circle cx="105" cy="174" r="4" fill="var(--coral)"/><path class="pc1-ring" d="M176 120 q8 8 0 16 M184 114 q12 14 0 28" stroke="var(--coral)" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>`,
  crt: `<g><rect x="50" y="92" width="110" height="86" rx="7" fill="#1a2c44" stroke="var(--violet)" stroke-opacity=".7" stroke-width="1.6"/><rect x="60" y="101" width="90" height="62" rx="5" fill="#06140f" stroke="#2c5a48"/><path class="pc1-tick" d="M66 148 l10 -6 l8 4 l10 -10 l8 3 l10 -9 l8 2 l10 -8 l8 4" stroke="#7ee0a1" stroke-width="1.6" fill="none"/><text x="66" y="114" font-size="8" style="fill:#7ee0a1" font-family="ui-monospace,Menlo,monospace">CONNECT 28800</text><rect x="92" y="178" width="26" height="8" fill="#14283f"/><rect x="40" y="186" width="130" height="14" rx="3" fill="#1a2c44" stroke="var(--violet)" stroke-opacity=".6"/><path d="M48 193 H162" stroke="var(--violet)" stroke-opacity=".35" stroke-dasharray="3 2"/></g>`,
  laptop: `<g><rect x="56" y="104" width="98" height="68" rx="5" fill="#1a2c44" stroke="var(--violet)" stroke-opacity=".7" stroke-width="1.6"/><rect x="62" y="110" width="86" height="56" rx="2" fill="#0c1a2b"/><rect x="62" y="110" width="86" height="9" fill="#22405c"/><circle cx="67" cy="114.5" r="1.6" fill="var(--coral)"/><circle cx="72" cy="114.5" r="1.6" fill="var(--amber)"/><rect x="78" y="112.6" width="64" height="4" rx="2" fill="#0c1a2b"/><rect x="68" y="126" width="40" height="5" rx="1" fill="var(--rule)"/><rect x="68" y="135" width="30" height="5" rx="1" fill="var(--rule)"/><rect x="112" y="146" width="30" height="13" rx="2" fill="var(--beat)" opacity=".8"/><text x="127" y="155.5" text-anchor="middle" font-size="7.5" font-weight="900" style="fill:var(--ink)">BUY</text><path d="M44 172 H166 L158 182 H52 Z" fill="#22405c" stroke="var(--violet)" stroke-opacity=".7" stroke-width="1.4"/></g>`,
  mobile: `<g><rect x="76" y="88" width="58" height="108" rx="10" fill="#1a2c44" stroke="var(--amber)" stroke-width="1.8"/><rect x="82" y="98" width="46" height="84" rx="3" fill="#0c1a2b"/><rect x="97" y="91.5" width="16" height="3" rx="1.5" fill="var(--rule)"/><path d="M86 150 l7 -5 l6 3 l7 -9 l6 2 l7 -8" stroke="var(--amber)" stroke-width="1.6" fill="none"/><rect x="86" y="160" width="38" height="14" rx="7" fill="var(--amber)"/><text x="105" y="170" text-anchor="middle" font-size="8.5" font-weight="900" style="fill:var(--ink)">BUY · $0</text><text x="105" y="118" text-anchor="middle" font-size="9" class="t-strong">ACME</text></g>`
};
A["paycheck-1a"] = { html: () => {
    const coin = i => `<g class="pc1-c" data-i="${i}" style="--i:${i}"><rect x="216" y="${(226 - i * 6).toFixed(1)}" width="52" height="6" fill="#b8862f"/><ellipse cx="242" cy="${(226 - i * 6).toFixed(1)}" rx="26" ry="6.5" fill="#e0b25a" stroke="#b8862f" stroke-width=".8"/><ellipse cx="242" cy="${(226 - i * 6).toFixed(1)}" rx="15" ry="3.4" fill="none" stroke="#f3d08a" stroke-width=".8"/></g>`;
    return `<div class="k-col pc1">
      <svg viewBox="0 0 460 262" class="k-svg" aria-label="A time machine for the price of one stock trade. Before May 1975 it ran a few hundred dollars by phone; about $70 at discounters after May Day 1975; about $40 online in 1995, $20 in 1998, $17.50 in 2005, $7 to $10 in 2013, $4.95 in mid-2019, and $0 from October 2019 in an app.">
        <text x="14" y="16" font-size="11" font-weight="800" style="letter-spacing:.14em;fill:var(--amber)">WHAT ONE STOCK TRADE COST</text>
        <text x="14" y="58" class="pc1-odo" id="pc1Odo">1974</text>
        ${Object.entries(DEV).map(([k, d]) => `<g class="pc1-dev" data-d="${k}">${d}</g>`).join("")}
        <ellipse cx="242" cy="234" rx="34" ry="8" fill="#000" opacity=".25"/>
        <ellipse class="pc1-empty" cx="242" cy="226" rx="26" ry="6.5" fill="none" stroke="var(--amber)" stroke-width="1.4" stroke-dasharray="3 3"/>
        ${Array.from({ length: 20 }, (_, i) => coin(i)).join("")}
        <g class="pc1-over"><path d="M232 96 l10 -10 l10 10 M232 106 l10 -10 l10 10" stroke="#e0b25a" stroke-width="2" fill="none" stroke-linecap="round"/><text x="242" y="78" text-anchor="middle" font-size="11" style="fill:#e0b25a" font-weight="800">and up</text></g>
        <text x="242" y="254" text-anchor="middle" font-size="11">one coin = $5</text>
        <g class="pc1-rcpt"><path d="M300 34 H448 V242 l-6 6 l-6 -6 l-6 6 l-6 -6 l-6 6 l-6 -6 l-6 6 l-6 -6 l-6 6 l-6 -6 l-6 6 l-6 -6 l-6 6 l-6 -6 l-6 6 l-6 -6 l-6 6 l-6 -6 l-6 6 l-6 -6 l-6 6 l-6 -6 l-6 6 l-6 -6 Z" fill="var(--ink-2)" stroke="var(--rule)"/>
          <text x="374" y="54" text-anchor="middle" font-size="10" font-weight="800" style="letter-spacing:.14em">TRADE CONFIRMATION</text>
          <path d="M312 64 H436" stroke="var(--rule)" stroke-dasharray="3 3"/>
          <text x="312" y="82" class="pc1-mono">BUY 100 SH ACME</text><text x="312" y="98" class="pc1-mono" id="pc1Via">by phone, to a broker</text>
          <text x="312" y="124" font-size="10" font-weight="800" style="letter-spacing:.12em">COMMISSION</text>
          <text x="436" y="160" text-anchor="end" class="pc1-px" id="pc1Px">$100s</text>
          <g class="pc1-today"><path d="M312 172 H436" stroke="var(--rule)" stroke-dasharray="3 3"/><text x="312" y="188" class="pc1-mono">OPTION CONTRACT</text><text x="436" y="188" text-anchor="end" font-size="11.5" class="t-strong">$0</text><text x="312" y="201" font-size="9.5">Schwab, Fidelity: $0.65</text><text x="312" y="218" class="pc1-mono">EVENT CONTRACT</text><text x="436" y="232" text-anchor="end" font-size="11.5" class="t-strong">1¢ + about 1¢</text></g>
          <g transform="translate(410 118) rotate(-10)"><g class="pc1-stamp"><rect x="-27" y="-11" width="54" height="22" rx="3" fill="rgba(7,16,29,.7)" stroke="var(--amber)" stroke-width="2"/><text y="4.5" text-anchor="middle" font-size="12" font-weight="900" style="fill:var(--amber);letter-spacing:.12em">FREE</text></g></g>
        </g>
      </svg>
      <input class="oc-range pc1-r" type="range" id="pc1R" min="0" max="7" step="1" value="0" aria-label="Year">
      <div class="pc1-ticks" aria-hidden="true">${ERAS.map(e => `<span>${e[0]}</span>`).join("")}</div>
      <p class="pc1-say" id="pc1Say"></p>
    </div>${capLS("One retail stock trade. Fortune (1975, 1990s, 2019), AAII averages (1995–2005), Vlad Tenev on Uncapped (2013). Today: Robinhood, Schwab and Fidelity fee pages; Robinhood’s Q3 2026 results.", "Fortune, AAII, Uncapped; fee pages; Robinhood Q3 2026.")}`; },
  init: fr => {
    const v = fr.querySelector(".pc1"), r = fr.querySelector("#pc1R"), coins = [...fr.querySelectorAll(".pc1-c")];
    let auto = true, at = 0, hold = 1;
    const show = i => {
      const [odo, usd, px, dev, via, note] = ERAS[i], n = Math.round(usd / 5);
      fr.querySelector("#pc1Odo").textContent = odo; fr.querySelector("#pc1Px").textContent = px; fr.querySelector("#pc1Via").textContent = via; fr.querySelector("#pc1Say").innerHTML = note;
      fr.querySelectorAll(".pc1-dev").forEach(g => g.classList.toggle("on", g.dataset.d === dev));
      coins.forEach((c, k) => c.classList.toggle("on", k < n));
      v.dataset.e = i; r.value = i;
    };
    r.addEventListener("input", () => { auto = false; show(+r.value); });
    K.onEnter(fr, () => { auto = true; at = 0; hold = 1; show(0); });
    K.loop(fr, () => { if (!auto) return; if (hold) { hold--; return; } at = Math.min(7, at + 1); show(at); if (at === 7) auto = false; }, 1100);
    show(0);
  } };
const BK = [
  ["Bank", "~$5B", "<b>Robinhood Banking:</b> nearly $5 billion from more than 350,000 customers, about 40% of them on direct deposit.", "var(--amber)", .3],
  ["Card", "1.3M", "<b>Gold Card:</b> 1.3 million customers and over $19 billion a year of spending, annualized in Q3 2026.", "var(--beat)", .2],
  ["Retirement", "$36.6B", "<b>Retirement:</b> $36.6 billion, up 51% in a year.", "var(--violet)", .2],
  ["Managed", "$2B+", "<b>Robinhood Strategies:</b> 350,000 customers and over $2 billion under management.", "#9fe7ff", .15],
  ["My picks", "yours", "<b>And a little they pick themselves.</b> People always keep some money they make the calls on, Vlad says.", "var(--coral)", .15]
];
const PEG_Y = r => 80 + r * 34, PEG_X = (r, j) => 230 + 42 * (2 * j - r);
A["paycheck-2a"] = { html: () => `<div class="k-col pc2">
      <div class="pc2-top"><button type="button" class="k-b go" id="pc2Go">Drop a paycheck</button><span class="pc2-n" id="pc2N">Payday 0</span></div>
      <svg viewBox="0 0 460 300" class="k-svg" aria-label="Payday plinko: a paycheck lands by direct deposit and its coins bounce through pegs into five buckets: banking, nearly $5 billion; the Gold Card, 1.3 million customers; retirement, $36.6 billion; Robinhood Strategies, over $2 billion; and a little money people still pick themselves.">
        <g class="pc2-env"><rect x="190" y="6" width="80" height="40" rx="4" fill="#eef4f8"/><path d="M190 8 L230 30 L270 8" stroke="#9fb3c4" stroke-width="1.4" fill="none" stroke-linejoin="round"/><rect x="198" y="32" width="64" height="11" rx="2" fill="#dff7f3"/><text x="230" y="40.6" text-anchor="middle" font-size="8.5" font-weight="900" style="fill:#07101d;letter-spacing:.12em">PAYCHECK</text></g>
        <text x="282" y="22" font-size="11" style="fill:var(--amber)" font-weight="800">direct deposit</text><text x="282" y="37" font-size="11">fills the other buckets</text>
        <path d="M36 66 L188 52 M424 66 L272 52" stroke="var(--rule)" stroke-width="1.4"/>
        ${[0, 1, 2, 3].map(r => Array.from({ length: r + 1 }, (_, j) => `<circle class="pc2-peg" data-p="${r}-${j}" cx="${PEG_X(r, j)}" cy="${PEG_Y(r)}" r="4.2"/>`).join("")).join("")}
        ${[0, 1, 2].map(r => Array.from({ length: r + 2 }, (_, j) => `<circle class="pc2-pin" cx="${PEG_X(r + 1, j) + 0}" cy="${PEG_Y(r) + 17}" r="1.6"/>`).join("")).join("")}
        ${BK.map(([n, v, , c], k) => `<g class="pc2-b" data-i="${k}" tabindex="0" role="button" aria-label="${n}: ${v}"><rect x="${20 + k * 84}" y="208" width="80" height="92" fill="transparent"/><path d="M${20 + k * 84} 208 V256 H${100 + k * 84} V208" fill="none" stroke="var(--rule)" stroke-width="1.6"/><rect class="pc2-fill" id="pc2F${k}" x="${22 + k * 84}" y="256" width="76" height="0" fill="${c}" opacity=".85"/><text x="${60 + k * 84}" y="274" text-anchor="middle" font-size="12.5" class="t-strong">${n}</text><text x="${60 + k * 84}" y="291" text-anchor="middle" font-size="13" font-weight="800" style="fill:${c}">${v}</text></g>`).join("")}
        <g id="pc2Coins"></g>
      </svg>
      <p class="pc2-say" id="pc2Say"><b>14</b> Robinhood business lines now pass $100 million a year. Drop a paycheck, or tap a bucket.</p>
    </div>${capLS("Illustrative: where coins land isn’t to scale. Figures from Robinhood’s Q3 2026 results; “buckets” is Vlad Tenev’s word.", "Illustrative. Robinhood Q3 2026 figures.")}`,
  init: fr => {
    const g = fr.querySelector("#pc2Coins"), say = fr.querySelector("#pc2Say"), bs = [...fr.querySelectorAll(".pc2-b")], NS = "http://www.w3.org/2000/svg";
    const fill = [0, 0, 0, 0, 0], live = [], rnd = K.rng(11);
    let paydays = 0;
    const pickBin = () => { let x = rnd(), k = 0; while (k < 4 && x > BK[k][4]) { x -= BK[k][4]; k++; } return k; };
    const drop = () => {
      paydays++; fr.querySelector("#pc2N").textContent = "Payday " + paydays;
      for (let c = 0; c < 16; c++) setTimeout(() => {
        if (!fr.isConnected) return;
        const k = pickBin(), steps = Array.from({ length: 4 }, (_, i) => i < k).sort(() => rnd() - .5);
        const pts = [[230 + (rnd() - .5) * 20, 44]]; let x = 230, j = 0;
        for (let r = 0; r < 4; r++) { pts.push([PEG_X(r, j), PEG_Y(r) - 7, `${r}-${j}`]); if (steps[r]) j++; }
        pts.push([60 + k * 84 + (rnd() - .5) * 30, 250, null, k]);
        const el = document.createElementNS(NS, "circle"); el.setAttribute("r", "6"); el.setAttribute("class", "pc2-coin"); g.appendChild(el);
        live.push({ el, pts, s: 0, t: 0 });
      }, c * 140);
    };
    K.raf(fr, dt => {
      for (let i = live.length - 1; i >= 0; i--) {
        const c = live[i]; c.t += dt / (c.s === 0 ? 260 : 210);
        if (c.t >= 1) {
          c.s++; c.t = 0;
          const hit = c.pts[c.s] && c.pts[c.s][2]; if (hit) { const p = fr.querySelector(`.pc2-peg[data-p="${hit}"]`); if (p) { p.classList.remove("hit"); void p.getBoundingClientRect(); p.classList.add("hit"); } }
          if (c.s >= c.pts.length - 1) { const k = c.pts[c.s][3]; fill[k] = Math.min(46, fill[k] + 3.5); const f = fr.querySelector("#pc2F" + k); f.setAttribute("y", 256 - fill[k]); f.setAttribute("height", fill[k]); c.el.remove(); live.splice(i, 1); continue; }
        }
        const [x0, y0] = c.pts[c.s], [x1, y1] = c.pts[c.s + 1], t = c.t, hop = c.s === 0 ? 0 : 12;
        c.el.setAttribute("cx", (x0 + (x1 - x0) * t).toFixed(1)); c.el.setAttribute("cy", (y0 + (y1 - y0) * t * t - hop * Math.sin(Math.PI * t)).toFixed(1));
      }
    });
    fr.querySelector("#pc2Go").addEventListener("click", drop);
    const pick = b => { bs.forEach(x => x.classList.toggle("sel", x === b)); say.innerHTML = BK[+b.dataset.i][2]; };
    bs.forEach(b => { b.addEventListener("click", () => pick(b)); b.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(b); } }); });
    K.onEnter(fr, () => setTimeout(() => K.active(fr) && drop(), 500));
  } };
const CHORES = [["Payroll", "the payroll form"], ["Autopay", "bills and autopay"], ["Cards", "cards on file"], ["Transfers", "transfers"], ["Sign-up", "a new account"]];
const castle = (x, w, k) => {
  const c = k ? "var(--amber)" : "var(--violet)", t = 22, h = 112, y = 134;
  const cren = (x0, x1, yy) => { let d = ""; for (let xx = x0; xx < x1 - 1; xx += 10) d += `M${xx} ${yy} v-7 h5 v7 `; return d; };
  return `<g class="pc3-castle${k ? " r" : ""}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#0c1a2b" stroke="${c}" stroke-opacity=".75" stroke-width="1.6"/>
    <rect x="${x - 4}" y="${y - 30}" width="${t}" height="${h + 30}" fill="#0c1a2b" stroke="${c}" stroke-opacity=".75" stroke-width="1.6"/><rect x="${x + w - t + 4}" y="${y - 30}" width="${t}" height="${h + 30}" fill="#0c1a2b" stroke="${c}" stroke-opacity=".75" stroke-width="1.6"/>
    <path d="${cren(x + t - 2, x + w - t + 4, y)}${cren(x - 4, x + t - 4, y - 30)}${cren(x + w - t + 4, x + w + 4, y - 30)}" fill="none" stroke="${c}" stroke-opacity=".75" stroke-width="1.4"/>
    <path d="M${x + w / 2 - 15} ${y + h} V${y + h - 28} a15 15 0 0 1 30 0 V${y + h}" fill="#07101d" stroke="${c}" stroke-opacity=".75" stroke-width="1.4"/>
    ${[0, 1].map(i => `<rect x="${x + 4 + i * (w - t)}" y="${y - 10}" width="6" height="12" rx="3" fill="${c}" opacity=".35"/>`).join("")}
    <path d="M${x + 7} ${y - 37} V${y - 62}" stroke="${c}" stroke-width="1.4"/><path class="pc3-flag" d="M${x + 7} ${y - 62} L${x + 29} ${y - 56} L${x + 7} ${y - 50} Z" fill="${c}"/>
    <text x="${x + w / 2}" y="${y + 34}" text-anchor="middle" font-size="11" font-weight="800" style="fill:${c}">${k ? "pays more" : ""}</text><text x="${x + w / 2}" y="${y + 49}" text-anchor="middle" font-size="11" font-weight="800" style="fill:${c}">${k ? "does more" : ""}</text></g>`;
};
A["paycheck-3a"] = { html: () => `<div class="k-col pc3">
      <div class="k-seg pc3-seg"><button type="button" class="k-b pc3-t" data-v="hand">Switch by hand</button><button type="button" class="k-b pc3-t" data-v="agent">Switch by an agent</button></div>
      <svg viewBox="0 0 460 300" class="k-svg pc3-s" aria-label="Two castles, your app and a better offer, with a moat between them. Five chores float in the moat: the payroll form, autopay, cards on file, transfers and a new account. Switched by an agent, the chores become planks in a bridge and the paycheck rolls across.">
        <text x="230" y="18" text-anchor="middle" font-size="13" class="t-strong">Robinhood came from trading. Revolut came from payments.</text>
        <text x="230" y="35" text-anchor="middle" font-size="13" style="fill:var(--amber)" font-weight="800">Both are building the same castle, and both want the paycheck.</text>
        ${castle(12, 96, 0)}${castle(352, 96, 1)}
        <rect x="104" y="236" width="252" height="36" fill="#0b2236"/>
        <path class="pc3-wave" d="M60 244 q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#6aa8ff" stroke-opacity=".45" stroke-width="1.4" fill="none"/>
        <path class="pc3-wave b" d="M60 258 q10 -5 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#6aa8ff" stroke-opacity=".3" stroke-width="1.4" fill="none"/>
        <rect x="0" y="236" width="104" height="36" fill="var(--ink)"/><rect x="356" y="236" width="104" height="36" fill="var(--ink)"/>
        <path d="M0 236 H104 V272 M356 272 V236 H460" stroke="var(--rule)" stroke-width="1.4" fill="none"/>
        <text x="230" y="290" text-anchor="middle" font-size="11" style="letter-spacing:.14em" font-weight="800">THE MOAT</text>
        ${CHORES.map(([n], i) => `<g class="pc3-plank" style="--i:${i};--hx:${[-6, 8, -2, -12, -2][i]}px;--hy:${[24, 33, 20, 31, 22][i]}px;--hr:${[-14, 9, -6, 12, -10][i]}deg"><g class="pc3-bob" style="animation-delay:${(i * -.4).toFixed(1)}s"><rect x="${106 + i * 50}" y="224" width="48" height="13" rx="2" fill="#5a4026" stroke="#c79a5b" stroke-width="1.2"/><text x="${130 + i * 50}" y="234" text-anchor="middle" font-size="9.5" font-weight="800" style="fill:#f3e2c4">${n}</text></g></g>`).join("")}
        <g class="pc3-drone"><g class="pc3-hover"><path d="M-14 -16 H14" stroke="var(--violet)" stroke-width="2" stroke-linecap="round" class="pc3-prop"/><path d="M0 -16 V-11" stroke="var(--violet)" stroke-width="1.6"/><rect x="-13" y="-11" width="26" height="20" rx="8" fill="#8f76ff" stroke="#cfc6f5" stroke-width="1"/><rect x="-9" y="-7" width="18" height="10" rx="4" fill="#1b1530"/><path d="M-6 -2 h2 l2 -3 l2 5 l2 -2 h2" stroke="#4fd2ff" stroke-width="1.2" fill="none"/></g></g>
        <g class="pc3-coin"><circle r="11" fill="var(--amber)" stroke="var(--ink)" stroke-width="2"/><text y="4.5" text-anchor="middle" font-size="13" font-weight="900" style="fill:var(--ink)">$</text></g>
        <g class="pc3-ask"><rect x="118" y="48" width="224" height="26" rx="13" fill="rgba(106,168,255,.14)" stroke="var(--beat)"/><text x="230" y="65" text-anchor="middle" font-size="11.5" style="fill:var(--beat)" font-weight="800">“Move my paycheck to whichever pays more.”</text></g>
        <text x="60" y="290" text-anchor="middle" font-size="12" class="t-strong">Your app</text><text x="400" y="290" text-anchor="middle" font-size="12" class="t-strong">A better offer</text>
      </svg>
      <p class="pc3-say" id="pc3Say"></p>
    </div>${cap("Illustrative. On Uncapped, Vlad Tenev says AI agents could move bank and brokerage accounts for people and update the bills linked to them.")}`,
  init: fr => {
    const v = fr.querySelector(".pc3"), say = fr.querySelector("#pc3Say");
    const T = { hand: `<b>Five chores</b> float in the moat between your paycheck and a better offer: ${CHORES.map(c => c[1]).join(", ")}. That moat is why Vlad calls a direct deposit Robinhood’s to lose.`, agent: "<b>One sentence</b> to an agent, and the chores become the bridge. Vlad expects agents to switch accounts for people. Then the moat is being the best castle, not the hardest one to leave." };
    K.tabs(fr, ".pc3-t", m => { v.dataset.m = m; say.innerHTML = T[m]; });
    K.onEnter(fr, () => { const b = fr.querySelector('.pc3-t[data-v="hand"]'); b && b.click(); setTimeout(() => { if (K.active(fr) && v.dataset.m === "hand") { const a = fr.querySelector('.pc3-t[data-v="agent"]'); a && a.click(); } }, 2600); });
  } };
})();
(() => {
const A = window.AX, cap = t => `<p class="cap">${t}</p>`;
const capLS = (l, s) => `<p class="cap"><span class="cap-l">${l}</span><span class="cap-s">${s}</span></p>`;
const BANDS = [
  ["A year", "a long-dated option", "<b>A long-dated option:</b> pick a price and a date about a year out. Rates and the whole market still ride along.", "#6aa8ff"],
  ["A quarter", "an option past earnings", "<b>An option past earnings:</b> a long-term holder can bet on one quarter without selling, Vlad’s example.", "#3fd6c8"],
  ["A day", "a zero-day option", "<b>A zero-day option:</b> one day, no time decay. Same-day contracts were a record 66.2% of S&P 500 options volume in July 2026.", "#f4977a"],
  ["One number", "an event contract", "<b>An event contract:</b> “Will EPS beat the estimate?” It pays $1 if yes, even when the stock falls on the beat.", "#b8a6ff"]
];
A["contracts-1a"] = { html: () => {
    const ex = [254, 150], yc = i => 58 + i * 64, end = 452;
    const band = (i, w) => `${ex[0]},${ex[1] - 3 + i * 2} ${end},${yc(i) - w} ${end},${yc(i) + w} ${ex[0]},${ex[1] - 1 + i * 2}`;
    return `<div class="k-col ct1">
      <svg viewBox="0 0 460 300" class="k-svg" aria-label="A prism. One share goes in as a beam of white light carrying everything at once: the next decade, rates, the CEO, this quarter, the day and EPS. Four contracts come out: a long-dated option on a year, an option past earnings on a quarter, a zero-day option on a day, and an event contract on one number.">
        <defs><linearGradient id="ctBeam" x1="0" x2="1"><stop offset="0" stop-color="#eef4f8" stop-opacity=".25"/><stop offset="1" stop-color="#eef4f8" stop-opacity=".95"/></linearGradient>
          <linearGradient id="ctGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d4e3f0" stop-opacity=".16"/><stop offset="1" stop-color="#6aa8ff" stop-opacity=".05"/></linearGradient>
          <linearGradient id="ctIn" x1="0" x2="1"><stop offset="0" stop-color="#eef4f8"/><stop offset=".55" stop-color="#3fd6c8"/><stop offset="1" stop-color="#b8a6ff"/></linearGradient>
          <filter id="ctGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3"/></filter></defs>
        <text x="14" y="18" font-size="13" class="t-strong">One share in. Four contracts out.</text>
        <polygon points="0,141 198,147 198,153 0,159" fill="url(#ctBeam)" filter="url(#ctGlow)" opacity=".7"/>
        <polygon points="0,143 198,148 198,152 0,157" fill="url(#ctBeam)"/>
        ${[0, 1, 2].map(k => `<circle r="2.4" fill="#fff" class="k-flow" style="offset-path:path('M0 150 H198');--t:1.6s;--d:${(k * .53).toFixed(2)}s"/>`).join("")}
        <text x="14" y="128" font-size="12.5" class="t-strong">A share</text>
        <text x="14" y="178" font-size="10.5">the next decade, rates, the CEO,</text><text x="14" y="192" font-size="10.5">this quarter, the day, EPS: all at once</text>
        <polygon points="198,148 254,144 254,156 198,152" fill="url(#ctIn)" opacity=".85"/>
        ${BANDS.map(([, , , c], i) => `<g class="ct1-band" data-i="${i}"><polygon class="ct1-glow" points="${band(i, 26)}" fill="${c}" filter="url(#ctGlow)"/><polygon class="ct1-fan" points="${band(i, 22)}" fill="${c}"/><circle r="2.2" fill="#fff" class="k-flow" style="offset-path:path('M${ex[0]} ${ex[1]} L${end} ${yc(i)}');--t:1.4s;--d:${(i * .3).toFixed(2)}s"/><circle r="2.2" fill="#fff" class="k-flow" style="offset-path:path('M${ex[0]} ${ex[1]} L${end} ${yc(i)}');--t:1.4s;--d:${(.7 + i * .3).toFixed(2)}s"/></g>`).join("")}
        <polygon class="ct1-prism" points="226,64 168,236 284,236" fill="url(#ctGlass)" stroke="#d4e3f0" stroke-opacity=".75" stroke-width="1.6" stroke-linejoin="round"/>
        <path class="ct1-gloss" d="M220 84 L184 196" stroke="#fff" stroke-opacity=".35" stroke-width="2.4" stroke-linecap="round"/>
        ${BANDS.map(([n, inst, , c], i) => `<g class="ct1-lab" data-i="${i}"><text x="${end - 6}" y="${yc(i) - 1}" text-anchor="end" font-size="13.5" font-weight="900" style="fill:${c}">${n}</text><text x="${end - 6}" y="${yc(i) + 13}" text-anchor="end" font-size="10.5" class="t-strong">${inst}</text></g>`).join("")}
        <text x="226" y="258" text-anchor="middle" font-size="11" style="letter-spacing:.12em" font-weight="800">THE MARKET, GOING GRANULAR</text>
      </svg>
      <div class="ct1-card" id="ct1Card"></div>
    </div>${capLS("Illustrative. The quarter and the beat are Vlad Tenev’s examples on Uncapped; same-day share from Cboe, July 2026. Tap a color.", "Illustrative, after Vlad Tenev. Cboe, July 2026. Tap a color.")}`; },
  init: fr => {
    const bands = [...fr.querySelectorAll(".ct1-band")], labs = [...fr.querySelectorAll(".ct1-lab")], card = fr.querySelector("#ct1Card");
    let auto = true, at = 3;
    const pick = i => { bands.forEach((b, k) => b.classList.toggle("sel", k === i)); labs.forEach((b, k) => b.classList.toggle("sel", k === i)); card.innerHTML = BANDS[i][2]; card.style.setProperty("--c", BANDS[i][3]); };
    [...bands, ...labs].forEach(b => b.addEventListener("click", () => { auto = false; pick(+b.dataset.i); }));
    K.onEnter(fr, () => { auto = true; at = 0; pick(0); });
    K.loop(fr, () => { if (!auto) return; at = (at + 1) % 4; pick(at); }, 2300);
    pick(0);
  } };
A["contracts-2a"] = { html: () => `<div class="k-col ct2">
      <p class="ct2-q"><span>Event contract · pays $1 if yes</span>Will ACME beat its EPS estimate this quarter?</p>
      <svg viewBox="0 0 460 238" class="k-svg" aria-label="A balance scale. Money bet on Yes sits in the left pan and money on No in the right. The beam tips toward whichever side has more, and a needle reads the Yes price, which is the crowd's odds.">
        <path d="M154.8 90.6 A80 80 0 0 1 305.2 90.6" fill="none" stroke="var(--rule)" stroke-width="10" stroke-linecap="round"/>
        <path d="M154.8 90.6 A80 80 0 0 1 305.2 90.6" fill="none" stroke="url(#ct2Dial)" stroke-width="3" stroke-linecap="round"/>
        ${[-28, -14, 0, 14, 28].map(a => { const r = a * Math.PI / 180; return `<path d="M${(230 + 84 * Math.sin(r)).toFixed(1)} ${(118 - 84 * Math.cos(r)).toFixed(1)} L${(230 + 92 * Math.sin(r)).toFixed(1)} ${(118 - 92 * Math.cos(r)).toFixed(1)}" stroke="var(--dim)" stroke-width="1.2"/>`; }).join("")}
        <defs><linearGradient id="ct2Dial" x1="0" x2="1"><stop offset="0" stop-color="#3fd6c8"/><stop offset=".5" stop-color="#d4e3f0"/><stop offset="1" stop-color="#f4977a"/></linearGradient></defs>
        <text x="146" y="92" text-anchor="end" font-size="10.5" style="fill:var(--amber)" font-weight="800">YES</text><text x="314" y="92" font-size="10.5" style="fill:var(--coral)" font-weight="800">NO</text><text x="230" y="20" text-anchor="middle" font-size="10">50/50</text>
        <rect x="225" y="118" width="10" height="96" rx="2" fill="#22405c"/><path d="M176 226 H284 L270 214 H190 Z" fill="#22405c"/>
        <g id="ct2Beam"><path d="M230 118 L230 46" stroke="var(--paper)" stroke-width="2.4" stroke-linecap="round"/><circle cx="230" cy="46" r="4" fill="var(--paper)"/><rect x="100" y="113" width="260" height="10" rx="5" fill="#9fb3c4"/></g>
        <circle cx="230" cy="118" r="8" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>
        ${["l", "r"].map(s => `<g id="ct2P${s}"><path d="M0 0 L-38 62 M0 0 L38 62" stroke="#9fb3c4" stroke-width="1.2"/><path d="M-46 62 H46 Q40 82 0 82 Q-40 82 -46 62 Z" fill="${s === "l" ? "rgba(63,214,200,.22)" : "rgba(244,151,122,.2)"}" stroke="${s === "l" ? "var(--amber)" : "var(--coral)"}" stroke-width="1.6"/><g class="ct2-stack" id="ct2S${s}"></g><text y="100" text-anchor="middle" font-size="12" font-weight="900" style="fill:${s === "l" ? "var(--amber)" : "var(--coral)"}">${s === "l" ? "YES" : "NO"}</text></g>`).join("")}
        <g id="ct2Drop"></g>
      </svg>
      <div class="ct2-row"><button type="button" class="k-b ct2-y" data-s="l">+ Money on Yes</button><div class="ct2-px"><b id="ct2Px">62¢</b><span>the Yes price, and the crowd’s odds</span></div><button type="button" class="k-b ct2-n" data-s="r">+ Money on No</button></div>
      <div class="ct2-vs"><p class="poll"><b>Poll · 58%</b>Asked 1,000 people last week. It won’t move until the next one.</p><p class="live"><b>Price · <span id="ct2Px2">62¢</span></b>Moves with every trade, and being wrong costs money. One Yes costs <span id="ct2C">64¢</span> on Robinhood with fees.</p></div>
    </div>${capLS("Illustrative contract, poll and trading. Fees from Robinhood’s event contracts page: 1¢ a contract, and exchanges typically add about 1¢.", "Illustrative. Robinhood: 1¢ a contract, plus about 1¢ to the exchange.")}`,
  init: fr => {
    const NS = "http://www.w3.org/2000/svg", rnd = K.rng(5), beam = fr.querySelector("#ct2Beam"), P = { l: fr.querySelector("#ct2Pl"), r: fr.querySelector("#ct2Pr") }, S = { l: fr.querySelector("#ct2Sl"), r: fr.querySelector("#ct2Sr") }, drop = fr.querySelector("#ct2Drop");
    const W = { l: 31, r: 19 };
    let ang = 0, shown = { l: -1, r: -1 };
    const price = () => Math.round(W.l / (W.l + W.r) * 100);
    const stack = s => { const n = Math.min(9, Math.max(1, Math.round(W[s] / 4))); if (n === shown[s]) return; shown[s] = n; S[s].innerHTML = Array.from({ length: n }, (_, i) => `<ellipse cx="${((i % 3) - 1) * 16}" cy="${74 - Math.floor(i / 3) * 6}" rx="8" ry="3.4" fill="#e0b25a" stroke="#b8862f" stroke-width=".7"/>`).join(""); };
    const read = () => { const p = K.clamp(price(), 1, 99); fr.querySelector("#ct2Px").textContent = p + "¢"; fr.querySelector("#ct2Px2").textContent = p + "¢"; fr.querySelector("#ct2C").textContent = (p + 2) + "¢"; stack("l"); stack("r"); };
    const add = (s, w) => { W[s] += w; W.l *= .992; W.r *= .992; read(); };
    const toss = s => { const c = document.createElementNS(NS, "ellipse"); c.setAttribute("rx", 8); c.setAttribute("ry", 3.4); c.setAttribute("class", "ct2-fall"); const ex = s === "l" ? 100 : 360; c.setAttribute("cx", ex); c.setAttribute("cy", 0); drop.appendChild(c); let t = 0; const go = () => { t += .06; const y = (Math.sin(ang * Math.PI / 180) * (s === "l" ? -130 : 130) + 118 + 74) * Math.min(1, t * t); c.setAttribute("cy", y.toFixed(1)); if (t < 1 && c.isConnected) requestAnimationFrame(go); else c.remove(); }; requestAnimationFrame(go); };
    fr.querySelectorAll(".ct2-y,.ct2-n").forEach(b => b.addEventListener("click", () => { toss(b.dataset.s); setTimeout(() => add(b.dataset.s, 4), 280); }));
    K.raf(fr, dt => {
      const target = -(W.l / (W.l + W.r) - .5) * 56;
      ang += (target - ang) * Math.min(1, dt / 260);
      beam.setAttribute("transform", `rotate(${ang.toFixed(2)} 230 118)`);
      const a = ang * Math.PI / 180;
      [["l", -130], ["r", 130]].forEach(([s, L]) => P[s].setAttribute("transform", `translate(${(230 + L * Math.cos(a)).toFixed(1)} ${(118 + L * Math.sin(a)).toFixed(1)})`));
    });
    K.loop(fr, () => add(rnd() < .62 ? "l" : "r", 1), 700);
    read();
  } };
const Q = [["Q2 ’25", 1.0, "~1B"], ["Q3 ’25", 2.3, "2.3B"], ["Q4 ’25", 8.5, "8.5B"], ["Q1 ’26", 8.8, "8.8B"], ["Q2 ’26", 13.6, "13.6B"], ["Q3 ’26", 16.4, "16.4B"]];
const ROTHERA = [["—", "not built yet"], ["—", "not built yet"], ["coming", "deal set, Nov ’25"], ["coming", "deal closed, Jan ’26"], ["open", "since June ’26"], ["$100M+", "a year, first full qtr"]];
const NOTE = ["<b>Q2 2025:</b> nearly 1 billion contracts on Robinhood, more than double Q1, routed to other exchanges, mostly Kalshi.", "<b>Q3 2025:</b> 2.3 billion. Prediction markets pass $100 million a year in revenue.", "<b>Q4 2025:</b> 8.5 billion. Robinhood and Susquehanna agree to buy 90% of the old LedgerX exchange.", "<b>Q1 2026:</b> 8.8 billion. The deal closes in January, and the exchange becomes Rothera.", "<b>Q2 2026:</b> 13.6 billion. Rothera opens in June, and event contracts out-earn crypto for the first time: $156 million to $100 million.", "<b>Q3 2026:</b> 16.4 billion, more than 7× a year earlier, and $173 million of revenue. Rothera passes $100 million a year. Earnings contracts arrive."];
A["contracts-3a"] = { html: () => {
    const pipe = (id, d, extra = "") => `<path class="ct3-pipe" id="${id}" d="${d}" ${extra}/><path class="ct3-core" id="${id}c" d="${d}"/>${[0, 1, 2].map(k => `<circle r="2.6" class="k-flow ct3-dot ${id}d" style="offset-path:path('${d}');--d:${(k * .55).toFixed(2)}s"/>`).join("")}`;
    const box = (x, y, w, h, n, a, b, c, id) => `<g class="ct3-box" ${id ? `id="${id}"` : ""}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#0c1a2b" stroke="${c}" stroke-width="1.6"/><text x="${x + 10}" y="${y + 18}" font-size="12.5" class="t-strong">${n}</text><text x="${x + 10}" y="${y + 34}" font-size="13" font-weight="900" style="fill:${c};font-family:var(--display)" ${id ? `id="${id}a"` : ""}>${a}</text><text x="${x + 10}" y="${y + 48}" font-size="10" ${id ? `id="${id}b"` : ""}>${b}</text></g>`;
    return `<div class="k-col ct3">
      <svg viewBox="0 0 460 278" class="k-svg" aria-label="The plumbing of prediction markets. Robinhood routes event contracts to exchanges: Kalshi, valued at $40 billion, and Rothera, its own exchange with Susquehanna, which opened in June 2026. Polymarket runs its own exchange, and Intercontinental Exchange, the New York Stock Exchange’s owner, sells its odds to institutions as data. A pipe to compute is planned. The pipes swell as Robinhood's quarterly contracts grow from about 1 billion to 16.4 billion.">
        <text x="14" y="16" font-size="11" font-weight="800" style="letter-spacing:.14em;fill:var(--amber)">THE PLUMBING</text>
        <text x="14" y="34" font-size="10.5">APPS</text><text x="186" y="34" font-size="10.5">EXCHANGES + CLEARING</text><text x="344" y="34" font-size="10.5">DATA · NEXT</text>
        ${pipe("ctA", "M108 104 C150 104 150 66 186 66")}
        ${pipe("ctB", "M108 116 C150 116 150 140 186 140")}
        ${pipe("ctC", "M296 209 H344")}
        <path class="ct3-plan" d="M178 260 H344"/>
        <g class="ct3-app"><rect x="14" y="66" width="94" height="88" rx="12" fill="#0c1a2b" stroke="var(--amber)" stroke-width="1.8"/><text x="61" y="90" text-anchor="middle" font-size="12.5" class="t-strong">Robinhood</text><text x="61" y="118" text-anchor="middle" class="ct3-big" id="ct3N">16.4B</text><text x="61" y="134" text-anchor="middle" font-size="10" id="ct3Q">contracts, Q3 ’26</text><rect x="26" y="142" width="70" height="4" rx="2" fill="var(--ink-3)"/><rect x="26" y="142" width="70" height="4" rx="2" fill="var(--amber)" id="ct3Bar"/></g>
        <g><rect x="14" y="184" width="94" height="44" rx="12" fill="#0c1a2b" stroke="var(--rule)" stroke-width="1.4"/><text x="61" y="204" text-anchor="middle" font-size="12" class="t-strong">Polymarket</text><text x="61" y="219" text-anchor="middle" font-size="10">its own app</text></g>
        <path d="M108 206 H186" class="ct3-pipe thin"/><path d="M108 206 H186" class="ct3-core thin"/>${[0, 1].map(k => `<circle r="2.2" class="k-flow ct3-dot" style="offset-path:path('M108 206 H186');--t:1.6s;--d:${(k * .8).toFixed(1)}s"/>`).join("")}
        ${box(186, 44, 110, 56, "Kalshi", "$40B", "Oct ’26 · $1T+/yr*", "var(--amber)")}
        ${box(186, 116, 110, 56, "Rothera", "$100M+", "with Susquehanna", "var(--beat)", "ct3Ro")}
        ${box(186, 184, 110, 50, "Polymarket", "$21B", "reported, Aug ’26", "var(--coral)")}
        <g class="ct3-box"><rect x="344" y="178" width="108" height="62" rx="6" fill="#0c1a2b" stroke="var(--violet)" stroke-width="1.6"/><text x="354" y="194" font-size="11.5" class="t-strong">Intercontinental</text><text x="354" y="208" font-size="11.5" class="t-strong">Exchange</text><text x="354" y="224" font-size="13" font-weight="900" style="fill:var(--violet);font-family:var(--display)">data feed</text><text x="354" y="236" font-size="10">Polymarket’s odds</text></g>
        <g class="ct3-next"><rect x="344" y="246" width="108" height="28" rx="6" fill="none" stroke="var(--amber)" stroke-dasharray="4 3" stroke-width="1.4"/><text x="398" y="264" text-anchor="middle" font-size="11.5" font-weight="900" style="fill:var(--amber)">compute</text><path class="ct3-cone" d="M257 265 l8 -15 l8 15 Z M259.6 260 h10.8" fill="#d98a12" stroke="#ffb86b" stroke-width=".8"/><text x="14" y="256" font-size="10.5" style="fill:var(--amber)" font-weight="800">Next pipe,</text><text x="14" y="270" font-size="10.5" style="fill:var(--amber)">in Kalshi’s plans</text></g>
        <text x="344" y="90" font-size="10.5">Kalshi’s next:</text><text x="344" y="104" font-size="10.5" class="t-strong">stock perps,</text><text x="344" y="118" font-size="10.5" class="t-strong">indices, compute</text>
      </svg>
      <label class="k-row"><span>Quarter</span><input type="range" id="ct3R" min="0" max="5" step="1" value="5"><b id="ct3V">Q3 ’26</b></label>
      <p class="ct3-say" id="ct3Say"></p>
    </div>${capLS("Robinhood’s quarterly results; Q2 2025 is “nearly 1 billion,” from its earnings call. Pipe widths are illustrative. *Kalshi’s volume is annualized, as it reports it; Polymarket’s round as reported.", "Robinhood results; pipes illustrative. *Kalshi, annualized.")}`; },
  init: fr => {
    const r = fr.querySelector("#ct3R"), say = fr.querySelector("#ct3Say");
    const set = i => {
      const [q, v, l] = Q[i], live = i >= 4, w = 3 + v / 16.4 * 13;
      fr.querySelector("#ct3V").textContent = q; fr.querySelector("#ct3N").textContent = l; fr.querySelector("#ct3Q").textContent = "contracts, " + q;
      fr.querySelector("#ct3Bar").setAttribute("width", (70 * v / 16.4).toFixed(1));
      const A = fr.querySelector("#ctA"), Ac = fr.querySelector("#ctAc"), B = fr.querySelector("#ctB"), Bc = fr.querySelector("#ctBc");
      A.style.strokeWidth = (live ? w * .72 : w).toFixed(1); Ac.style.strokeWidth = ((live ? w * .72 : w) * .35).toFixed(1);
      B.style.strokeWidth = (live ? w * .5 : 2).toFixed(1); Bc.style.strokeWidth = (live ? w * .18 : 0).toFixed(1);
      fr.querySelector(".ct3").dataset.live = live ? 1 : 0;
      fr.querySelectorAll(".ctAd,.ctBd").forEach(d => d.style.setProperty("--t", (2.6 - v / 16.4 * 1.6).toFixed(2) + "s"));
      fr.querySelector("#ct3Roa").textContent = ROTHERA[i][0]; fr.querySelector("#ct3Rob").textContent = ROTHERA[i][1];
      say.innerHTML = NOTE[i]; r.value = i;
    };
    r.addEventListener("input", () => set(+r.value));
    K.onEnter(fr, () => { let i = 0; set(0); const iv = setInterval(() => { if (!K.active(fr) || +r.value !== i) return clearInterval(iv); i++; set(i); if (i >= 5) clearInterval(iv); }, 900); });
    set(5);
  } };
})();
(() => {
const A = window.AX;
const sayStack = (cls, id, all) => `<div class="k-stack">${all.map(t => `<p class="${cls} k-ghost" aria-hidden="true">${t}</p>`).join("")}<p class="${cls}" id="${id}"></p></div>`;
const LT2SAY = { plug: "<b>Who gets paid:</b> module makers and assemblers, the laser makers inside each module, and signal-chip makers. Every module is a razor blade.", cpo: "<b>Who gets paid:</b> the switch chipmaker and its packager take the optics. The laser makers keep their blade: a module you still pull and replace." };
const capLS = (l, s) => `<p class="cap"><span class="cap-l">${l}</span><span class="cap-s">${s}</span></p>`;
const YRS = [["2023", 1, "1×", "", 86], ["2024", 2, "2×", "+100%", 170], ["2025", 3.8, "3.8×", "+90%", 268], ["2026", 8.36, "8.4×", "+120% est.", 384]];
A["light-1a"] = { html: () => {
    const TOP = 74, BASE = 222, per = 5, gap = 3.1;
    const bundle = ([y, v, , , cx], yi) => {
      const n = Math.round(v * per), w = (n - 1) * gap, x0 = cx - w / 2;
      let s = "";
      for (let i = 0; i < n; i++) {
        const xt = x0 + i * gap, xb = cx + (xt - cx) * .22, d = `M${xb.toFixed(1)} ${BASE} C${xb.toFixed(1)} ${BASE - 60} ${xt.toFixed(1)} ${TOP + 70} ${xt.toFixed(1)} ${TOP}`;
        s += `<path class="lt1-s" d="${d}"/>`;
        if (i % 3 === yi % 3) s += `<circle r="1.7" class="k-flow lt1-p" style="offset-path:path('M${xb.toFixed(1)} ${BASE} C${xb.toFixed(1)} ${BASE - 60} ${xt.toFixed(1)} ${TOP + 70} ${xt.toFixed(1)} ${TOP}');--t:${(1.6 + (i % 5) * .25).toFixed(2)}s;--d:${((i * .37) % 2).toFixed(2)}s"/>`;
        s += `<circle class="lt1-tip" cx="${xt.toFixed(1)}" cy="${TOP}" r="1.6"/>`;
      }
      return `<g class="lt1-b k-grow-y" data-i="${yi}" style="--d:${(.15 + yi * .35).toFixed(2)}s">${s}<rect x="${(cx - 7).toFixed(1)}" y="${BASE - 4}" width="14" height="12" rx="2" class="lt1-ferrule"/></g>`;
    };
    const ghostN = Math.round(3.8 * 1.7 * per), gw = (ghostN - 1) * gap;
    return `<div class="k-col lt1">
      <svg viewBox="0 0 460 290" class="k-svg" aria-label="Ethernet optical transceiver sales drawn as fiber bundles, one strand per fifth of 2023 sales. 2023: 5 strands. 2024: 10, double. 2025: 19, up about 90%. 2026: about 42, up 120% by LightCounting's estimate. A dashed outline shows the 2026 bundle if optics had grown only as fast as cloud capex, near 70%: about 32 strands.">
        <defs><filter id="lt1Glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter></defs>
        <text x="14" y="18" font-size="13" class="t-strong">The nerves outgrow the brain</text>
        <text x="14" y="34" font-size="10.5">Ethernet transceiver sales. One strand = a fifth of 2023’s sales.</text>
        <path class="lt1-ghost" d="M${(384 - gw / 2).toFixed(1)} ${TOP - 6} H${(384 + gw / 2).toFixed(1)} L${(384 + gw / 2 * .22).toFixed(1)} ${BASE} H${(384 - gw / 2 * .22).toFixed(1)} Z"/>
        <text x="384" y="${TOP - 12}" text-anchor="middle" font-size="10" class="lt1-gl">if optics grew with capex (~70%)</text>
        <g filter="url(#lt1Glow)" opacity=".55">${YRS.map((y, i) => `<g class="lt1-halo" data-i="${i}">${[...Array(Math.round(y[1] * per))].map((_, k) => { const n = Math.round(y[1] * per), xt = y[4] - (n - 1) * gap / 2 + k * gap; return `<circle cx="${xt.toFixed(1)}" cy="${TOP}" r="2.6"/>`; }).join("")}</g>`).join("")}</g>
        ${YRS.map(bundle).join("")}
        <path d="M30 ${BASE + 8} H448" stroke="var(--rule)" stroke-width="1.4"/>
        ${YRS.map(([y, , x, g, cx], i) => `<g class="k-fade" style="--d:${(.3 + i * .35).toFixed(2)}s"><text x="${cx}" y="${BASE + 26}" text-anchor="middle" font-size="12.5" class="t-strong">${y}</text><text x="${cx}" y="${BASE + 44}" text-anchor="middle" class="lt1-x">${x}</text>${g ? `<text x="${cx}" y="${BASE + 59}" text-anchor="middle" font-size="10.5" class="lt1-g">${g}</text>` : ""}</g>`).join("")}
      </svg>
    </div>${capLS("Ethernet optical transceiver sales from LightCounting: doubled in 2024, up almost 90% in 2025, and 120% growth expected in 2026, its estimate. Strands to scale. Capex growth near 70% per forecasters including Nvidia.", "LightCounting; 2026 is its estimate. Strands to scale.")}`; },
  init: fr => {
    const bs = [...fr.querySelectorAll(".lt1-b")], hs = [...fr.querySelectorAll(".lt1-halo")];
    K.loop(fr, n => { const i = n % 4; bs.forEach((b, k) => b.classList.toggle("hot", k === i)); hs.forEach((b, k) => b.classList.toggle("hot", k === i)); }, 1400);
  } };
const ENG = [[178, 92], [210, 92], [242, 92], [266, 118], [266, 150], [242, 176], [210, 176], [178, 176]];
A["light-2a"] = { html: () => {
    const mods = ENG.map(([ex, ey], i) => {
      const my = 54 + i * 21, tx = ex - 409, ty = ey - my;
      return `<g class="lt2-mod" style="--tx:${tx}px;--ty:${ty}px"><rect x="403" y="${my - 7}" width="34" height="15" rx="2.5" class="lt2-mb"/><circle cx="431" cy="${my + .5}" r="2.4" class="lt2-ld"/><rect x="408" y="${my - 3}" width="9" height="7" rx="1" class="lt2-dsp"/></g>`;
    }).join("");
    const traces = ENG.map((_, i) => { const my = 54 + i * 21, sy = 112 + i * 8; const d = `M252 ${sy} H${300 + i * 6} V${my + .5} H403`; return `<path class="lt2-cu" d="${d}"/><g class="lt2-sig"><circle r="2" class="k-flow" style="offset-path:path('${d}');--t:2.4s;--d:${(i * .27).toFixed(2)}s"/></g>`; }).join("");
    const fibers = ENG.map(([ex, ey], i) => { const ls = i < 4 ? 92 : 192; const d = `M403 ${ls} C340 ${ls} ${ex + 30} ${ey} ${ex + 6} ${ey}`; return `<path class="lt2-fib" d="${d}" pathLength="100"/><g class="lt2-ph"><circle r="1.8" class="k-flow" style="offset-path:path('${d}');--t:1.3s;--d:${(i * .16).toFixed(2)}s"/></g>`; }).join("");
    return `<div class="k-col lt2" data-m="plug">
      <div class="k-seg"><button type="button" class="k-b" data-v="plug">Pluggable</button><button type="button" class="k-b" data-v="cpo">Co-packaged</button></div>
      <svg viewBox="0 0 460 244" class="k-svg" aria-label="A switch seen from above. Pluggable: eight transceivers sit in the front panel, each with its own laser and signal chip, and copper traces carry the signal across the board to them. Co-packaged: the optical engines move beside the switch chip, the copper disappears, and the front panel keeps only two pluggable laser modules that feed light to the engines over fiber.">
        <rect x="18" y="36" width="424" height="196" rx="8" class="lt2-box"/>
        <text x="30" y="27" font-size="11" font-weight="800" style="letter-spacing:.12em">SWITCH, FROM ABOVE</text><text x="420" y="27" text-anchor="end" font-size="11" font-weight="800" style="letter-spacing:.12em">FRONT PANEL</text>
        <rect x="398" y="40" width="44" height="188" class="lt2-panel"/>
        ${traces}
        <rect x="168" y="82" width="108" height="104" rx="6" class="lt2-pkg"/>
        <rect x="186" y="100" width="64" height="68" rx="4" class="lt2-asic"/>
        <text x="218" y="131" text-anchor="middle" font-size="11.5" class="t-strong">switch</text><text x="218" y="145" text-anchor="middle" font-size="11.5" class="t-strong">chip</text>
        ${fibers}
        <g class="lt2-els">${[92, 192].map(y => `<rect x="403" y="${y - 12}" width="34" height="24" rx="3" class="lt2-elsb"/><circle cx="420" cy="${y}" r="5" class="lt2-elsl"/>`).join("")}<text x="396" y="68" text-anchor="end" font-size="10.5" class="lt2-lab">laser</text><text x="396" y="80" text-anchor="end" font-size="10.5" class="lt2-lab">modules</text></g>
        ${mods}
        <text x="50" y="208" font-size="10.5" class="lt2-cap lt2-cap-p">copper crosses the board to each module</text><text x="50" y="208" font-size="10.5" class="lt2-cap lt2-cap-c">optics sit beside the chip; light comes in by fiber</text>
      </svg>
      <div class="lt2-grid">
        <p><span>Signal path</span><b class="lt2-v" data-p="across the board" data-c="millimeters">across the board</b></p>
        <p><span>Power</span><b class="lt2-v" data-p="baseline" data-c="3.5× less*">baseline</b></p>
        <p><span>What you swap</span><b class="lt2-v" data-p="the whole module" data-c="just the laser">the whole module</b></p>
      </div>
      ${sayStack("lt2-say", "lt2Say", Object.values(LT2SAY))}
    </div>${capLS("Schematic. *Nvidia’s figure for its co-packaged switches; Broadcom says its Bailly cuts power by up to 70%. Lasers sit in front-panel pluggable modules in both designs.", "Schematic. *Nvidia’s claim; Broadcom says up to 70%.")}`; },
  init: fr => {
    const col = fr.querySelector(".lt2"), say = fr.querySelector("#lt2Say");
    let auto = true;
    const set = m => { col.dataset.m = m; fr.querySelectorAll(".lt2-v").forEach(b => b.textContent = b.dataset[m === "cpo" ? "c" : "p"]); say.innerHTML = LT2SAY[m]; };
    const tabs = K.tabs(fr, ".k-b", v => set(v), "plug");
    fr.querySelectorAll(".k-b").forEach(b => b.addEventListener("pointerdown", () => { auto = false; }));
    K.onEnter(fr, () => { auto = true; tabs(fr.querySelector('.k-b[data-v="plug"]')); });
    K.loop(fr, n => { if (!auto) return; tabs(fr.querySelector(`.k-b[data-v="${n % 2 ? "cpo" : "plug"}"]`)); }, 3200);
  } };
A["light-3a"] = { html: () => {
    const Q0 = 2026, cols = 18, x0 = 22, cw = 23;
    const cube = x => {
      const P = (u, v) => [x + 40 * u + 40 * v, 70 - 18 * u + 18 * v], pt = a => a.map(n => n.toFixed(1)).join(" ");
      let dies = "";
      for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const a = (i + .14) / 4, b = (i + .86) / 4, c = (j + .14) / 4, e = (j + .86) / 4; dies += `<path class="lt3-die" style="--d:${(((i + j) % 4) * .3 + (i * 7 + j * 3) % 5 * .08).toFixed(2)}s" d="M${pt(P(a, c))} L${pt(P(b, c))} L${pt(P(b, e))} L${pt(P(a, e))} Z"/>`; }
      const planes = [1, 2, 3].map(k => `<path class="lt3-pl" d="M${x} ${70 + 11 * k} L${x + 40} ${88 + 11 * k} L${x + 80} ${70 + 11 * k}"/>`).join("");
      const mk = (cx, cy, dx, dy) => `<path class="lt3-mk" d="M${cx + dx * 7} ${cy} H${cx} V${cy + dy * 7}"/>`;
      return `<path d="M${x} 70 v44 l40 18 v-44 Z" class="lt3-f l"/><path d="M${x + 80} 70 v44 l-40 18 v-44 Z" class="lt3-f r"/>${planes}<path d="M${x} 70 l40 -18 l40 18 l-40 18 Z" class="lt3-f t"/>${dies}${mk(x - 9, 44, 1, 1)}${mk(x + 89, 44, -1, 1)}${mk(x - 9, 136, 1, -1)}${mk(x + 89, 136, -1, -1)}`;
    };
    const cells = [...Array(cols)].map((_, i) => { const yr = Q0 + Math.floor(i / 4), q = i % 4, x = x0 + i * cw; const sold = i <= 12; return `<rect class="lt3-q${sold ? " sold" : ""}" style="--d:${(i * .06).toFixed(2)}s" x="${x}" y="212" width="${cw - 3}" height="22" rx="2"/>${q === 0 ? `<text x="${x}" y="250" font-size="10.5" class="t-strong">${yr}</text>` : ""}`; }).join("");
    return `<div class="k-col lt3">
      <svg viewBox="0 0 460 262" class="k-svg" aria-label="Two crystals with current running into them. Silicon turns the energy into heat and stays dark. Indium phosphide turns it into light and fires a beam. Below, a calendar of quarters from 2026 to 2030: Lumentum's laser capacity is sold out through early 2029. In April 2026 the line was the end of 2028.">
        <defs><linearGradient id="lt3Beam" x1="0" x2="1"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#ff8a7a"/><stop offset="1" stop-color="#ff6b6b" stop-opacity="0"/></linearGradient>
          <filter id="lt3Glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.5"/></filter></defs>
        <text x="14" y="18" font-size="13" class="t-strong">Same current. Only one makes light.</text>
        <g class="lt3-si" style="--lc:#b9c6d3">
          ${cube(30)}
          ${[0, 1, 2].map(k => `<circle r="2.2" class="k-flow lt3-e" style="offset-path:path('M14 96 H62');--t:1.2s;--d:${(k * .4).toFixed(1)}s"/>`).join("")}
          ${[0, 1, 2].map(k => `<path class="lt3-heat" style="--d:${(k * .5).toFixed(1)}s" d="M${56 + k * 14} 60 q4 -6 0 -12 q-4 -6 0 -12"/>`).join("")}
          <text x="70" y="152" text-anchor="middle" font-size="13" class="t-strong">Silicon</text><text x="70" y="167" text-anchor="middle" font-size="10.5">energy leaves as heat</text>
        </g>
        <g class="lt3-inp" style="--lc:#ff8a7a">
          ${cube(210)}
          ${[0, 1, 2].map(k => `<circle r="2.2" class="k-flow lt3-e" style="offset-path:path('M194 96 H242');--t:1.2s;--d:${(k * .4).toFixed(1)}s"/>`).join("")}
          <rect class="lt3-beam" x="270" y="88" width="182" height="10" rx="5" fill="url(#lt3Beam)" filter="url(#lt3Glow)"/><rect class="lt3-beam" x="270" y="91" width="182" height="4" rx="2" fill="url(#lt3Beam)"/>
          <text x="250" y="152" text-anchor="middle" font-size="13" class="t-strong">Indium phosphide</text><text x="250" y="167" text-anchor="middle" font-size="10.5">energy leaves as light</text>
        </g>
        <text x="${x0}" y="202" font-size="11" font-weight="800" style="letter-spacing:.12em;fill:var(--coral)">LUMENTUM’S LASER CAPACITY, BY QUARTER</text>
        ${cells}
        <path class="lt3-was" d="M${x0 + 12 * cw - 1.5} 206 V240"/><text x="${x0 + 12 * cw - 4}" y="${x0 ? 262 : 262}" text-anchor="end" font-size="10" class="lt3-wl">Apr: “through 2028”</text>
        <path class="lt3-now" d="M${x0 + 13 * cw - 1.5} 204 V242"/><text x="${x0 + 13 * cw + 2}" y="262" font-size="10" class="lt3-nl">Oct: “early 2029”</text>
      </svg>
      <div class="lt3-stats"><p><b>~70%</b>of demand it can’t meet for some products in 2027</p><p><b>$2B</b>each from Nvidia into Lumentum and Coherent, March 2026</p><p><b>5</b>indium phosphide fabs at Lumentum, still short</p></div>
    </div>${capLS("Schematic crystals. Silicon’s bandgap is indirect, so it can guide and switch light but not emit it. Sold-out dates and unmet demand from Lumentum’s CEO on Bloomberg TV, Oct 9, 2026; Nvidia’s stakes per TrendForce.", "Schematic. Lumentum’s CEO, Oct 2026; TrendForce.")}`; },
  init: fr => {
    const col = fr.querySelector(".lt3");
    K.onEnter(fr, () => { col.classList.remove("on"); setTimeout(() => col.classList.add("on"), 500); });
    col.classList.add("on");
  } };
})();
(() => {
const A = window.AX;
const sayStack = (cls, id, all) => `<div class="k-stack">${all.map(t => `<p class="${cls} k-ghost" aria-hidden="true">${t}</p>`).join("")}<p class="${cls}" id="${id}"></p></div>`;
const capLS = (l, s) => `<p class="cap"><span class="cap-l">${l}</span><span class="cap-s">${s}</span></p>`;
const SPEND = [["$10M", 1e7], ["$100M", 1e8], ["$1B", 1e9], ["$10B", 1e10], ["$50B", 5e10]];
const COST = 5e8;
const VERDICT = ["Fatal. That’s 50 years of your compute.", "Fatal. Five years of compute just to leave.", "Painful: half a year’s compute.", "A rounding error: 5% for a second supplier.", "1%. The bridge pays for itself."];
const FLIGHTS = [
  ["2025", "GOOGLE", "Gemini 3 training", "TPU", "DEPARTED", "Trained Gemini 3 on its own TPUs, not Nvidia GPUs."],
  ["2025", "ANTHROPIC", "Claude", "TPU · TRAINIUM", "DEPARTED", "Claude Opus 4.5 ran mostly on Google’s TPUs and Amazon’s Trainium. Anthropic’s TPU deal covers up to a million chips."],
  ["FEB 26", "META", "model training", "TPU, RENTED", "BOARDING", "One of Nvidia’s biggest buyers reportedly signed a multibillion-dollar deal to rent Google’s TPUs for training."],
  ["FEB 26", "META", "up to $60B", "AMD", "BOARDING", "Days earlier, AMD said it would sell Meta up to $60 billion of AI chips."],
  ["2H 26", "OPENAI", "first gigawatt", "AMD MI450", "BOARDING", "Its 6-gigawatt deal with AMD starts with 1 gigawatt of MI450s in the second half of 2026."]
];
A["cuda-2a"] = { html: () => `<div class="k-col cu2">
      <div class="cu2-board" role="table" aria-label="Departures from Nvidia: big buyers moving work to other chips">
        <div class="cu2-h" role="row"><span>When</span><span>Buyer</span><span>To</span><span>Status</span></div>
        ${FLIGHTS.map(([w, b, sub, to, st], i) => `<div class="cu2-r" role="row" data-i="${i}" tabindex="0"><span class="cu2-f" data-t="${w}">${w}</span><span><span class="cu2-f" data-t="${b}">${b}</span><small>${sub}</small></span><span class="cu2-f" data-t="${to}">${to}</span><span class="cu2-f cu2-st ${st === "DEPARTED" ? "cu2-gone" : "cu2-boarding"}" data-t="${st}">${st}</span></div>`).join("")}
      </div>
      ${sayStack("cu2-say", "cu2Say", FLIGHTS.map(f => `<b>${f[1]}:</b> ${f[5]}`))}
      <p class="cu2-q"><b>Jensen Huang’s retort:</b> TPU growth is “100% Anthropic.” One buyer with the right engineers is enough.</p>
    </div>${capLS("Departures are workloads moving off Nvidia, not buyers leaving it: Meta and OpenAI still buy Nvidia too. Sources: VentureBeat, SemiAnalysis, Reuters, SiliconANGLE, OpenAI, AIM.", "Work moving off Nvidia; all still buy Nvidia too.")}`,
  init: fr => {
    const rows = [...fr.querySelectorAll(".cu2-r")], say = fr.querySelector("#cu2Say");
    const CH = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$";
    const flap = el => { const t = el.dataset.t; let n = 0; const iv = setInterval(() => { n++; el.textContent = [...t].map((c, i) => c === " " || c === "·" || c === "," || n > 6 + i * .6 ? c : CH[(Math.random() * CH.length) | 0]).join(""); if (n > 8 + t.length * .6) { el.textContent = t; clearInterval(iv); } }, 45); };
    let auto = true, at = 0;
    const pick = i => { rows.forEach((r, k) => r.classList.toggle("sel", k === i)); say.innerHTML = `<b>${FLIGHTS[i][1]}:</b> ${FLIGHTS[i][5]}`; };
    rows.forEach((r, i) => { const go = () => { auto = false; pick(i); }; r.addEventListener("click", go); r.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } }); });
    K.onEnter(fr, () => { auto = true; at = 0; pick(0); if (!K.paused()) rows.forEach((r, i) => setTimeout(() => r.querySelectorAll(".cu2-f").forEach(flap), i * 180)); });
    K.loop(fr, () => { if (!auto) return; at = (at + 1) % rows.length; pick(at); }, 2600);
    pick(0);
  } };
const SON = [[62, 120, "50 yrs"], [146, 92, "5 yrs"], [230, 64, "½ yr"], [314, 36, "5%"], [398, 15, "1%"]];
const SY = 108;
const smooth = p => p.slice(1).map((q, i) => { const a = p[i - 1] || p[i], b = p[i], c = q, d = p[i + 2] || q; return `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (d[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (d[1] - b[1]) / 6).toFixed(1)} ${c[0]} ${c[1]}`; }).join(" ");
A["cuda-1c"] = { html: () => {
    const bed = [[26, SY + 124], ...SON.map(([x, d]) => [x, SY + d]), [434, SY + 13]];
    const prof = `M26 ${SY + 124} ${smooth(bed)}`;
    const water = `M26 ${SY} L26 ${SY + 124} ${smooth(bed)} L434 ${SY} Z`;
    const ground = `${prof} L434 252 L26 252 Z`;
    const MB = SY - 20;
    const band = [...Array(46)].map((_, i) => `<rect x="${30 + i * 7}" y="${MB}" width="6" height="6" rx="1" class="son-c" style="--d:${(i * .012).toFixed(3)}s"/>`).join("");
    const pile = [...Array(36)].map((_, i) => `<rect x="${379 + (i % 6) * 7}" y="${MB - Math.floor(i / 6) * 7}" width="6" height="6" rx="1" class="son-c" style="--d:${(.55 + i * .02).toFixed(3)}s"/>`).join("");
    const mk = (x0, y0, x1, y1, l = 8) => `<path class="son-mk" d="M${x0} ${y0 + l}V${y0}H${x0 + l}M${x1 - l} ${y0}H${x1}V${y0 + l}M${x1} ${y1 - l}V${y1}H${x1 - l}M${x0 + l} ${y1}H${x0}V${y1 - l}"/>`;
    return `<div class="k-col son">
      <svg viewBox="0 0 460 254" class="k-svg" aria-label="A sonar cross-section of the moat. Above the waterline sit Nvidia's sales, drawn as die cells counted to scale: a thin row for everyone else, 56%, and one tall stack for its top three buyers, 44%. Below the waterline, the moat's depth for each size of buyer, measured as an illustrative $500 million switch against a year of its compute: 50 years at $10 million a year, 5 years at $100 million, half a year at $1 billion, 5% at $10 billion and 1% at $50 billion. The moat is deepest under the small buyers and shallowest under the stack of money.">
        <defs><pattern id="sonDot" width="8" height="13.86" patternUnits="userSpaceOnUse"><circle cx="4" cy="3.46" r="1.1"/><circle cx="0" cy="10.39" r="1.1"/><circle cx="8" cy="10.39" r="1.1"/></pattern>
          <pattern id="sonHatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V7"/></pattern>
          <clipPath id="sonClip"><path d="${water}"/></clipPath></defs>
        <text x="14" y="17" font-size="13" class="t-strong">Deepest where the money isn’t</text>
        <text x="14" y="32" font-size="10.5">Nvidia’s sales above the waterline. The moat below, by buyer size.</text>
        <path d="${ground}" class="son-ground"/><path d="${ground}" fill="url(#sonHatch)" class="son-hatch"/>
        <path d="${water}" class="son-water"/><path d="${water}" fill="url(#sonDot)" class="son-dots"/>
        <g clip-path="url(#sonClip)"><g id="sonPing" class="son-ping">${[0, 1, 2].map(k => `<circle r="10" style="--d:${(k * .7).toFixed(1)}s"/>`).join("")}</g></g>
        <path d="${prof}" class="son-prof"/>
        ${SON.map(([x, d, l], i) => `<g class="son-snd" data-i="${i}"><circle cx="${x}" cy="${SY + d}" r="3"/><text x="${x}" y="${d < 45 ? SY + d + 16 : SY + d - 8}" text-anchor="middle" font-size="10.5">${l}</text></g>`).join("")}
        <path d="M26 ${SY} H434" class="son-surf"/>
        ${mk(22, SY - 4, 438, 248)}
        <g class="son-band">${band}</g><g class="son-pile">${pile}</g>${mk(374, MB - 40, 426, MB + 11, 6)}
        <text x="370" y="${MB - 26}" text-anchor="end" font-size="11.5" class="t-strong">Top 3 buyers · 44%</text><text x="370" y="${MB - 13}" text-anchor="end" font-size="10">of Nvidia’s sales</text>
        <text x="30" y="${MB - 6}" font-size="10.5">Everyone else · 56%</text>
        <g id="sonBoat" class="son-probe"><rect x="-.8" y="8" width="1.6" height="1" class="son-line" id="sonLine"/><circle r="7" class="son-pr"/><path d="M-13 0H-9M9 0H13M0 -13V-9M0 9V13" class="son-pt"/><circle r="2" class="son-pd"/></g>
        <text x="34" y="${SY + 17}" font-size="9.5" class="son-k">DEPTH = SWITCHING COST ÷ A YEAR OF COMPUTE</text>
        ${SON.map(([x], i) => `<text x="${x}" y="243" text-anchor="middle" font-size="10.5" class="son-ax" data-i="${i}">${SPEND[i][0]}</text>`).join("")}
      </svg>
      <label class="k-row"><span>Buyer’s compute a year</span><input type="range" id="sonR" min="0" max="4" step="1" value="0"><b id="sonV">$10M</b></label>
      <p class="k-out cu1-out"><span>Switching ≈</span><b id="sonX">50×</b><span id="sonSay"></span></p>
    </div>${capLS("Illustrative: switching priced at $500M of rewrites, retraining and one risky run, at any size. Sales drawn as die cells, counted to scale; the 44% is The Information’s count from Nvidia’s filings.", "Illustrative $500M switch. The 44%: The Information.")}`; },
  init: fr => {
    const r = fr.querySelector("#sonR"), boat = fr.querySelector("#sonBoat"), ping = fr.querySelector("#sonPing"), line = fr.querySelector("#sonLine");
    const snd = [...fr.querySelectorAll(".son-snd")], ax = [...fr.querySelectorAll(".son-ax")];
    const set = i => {
      const [x, d] = SON[i], [lab, sp] = SPEND[i], k = COST / sp;
      boat.style.transform = `translate(${x}px,${SY}px)`;
      ping.style.transform = `translate(${x}px,${SY}px)`;
      line.style.transform = `scaleY(${d - 8})`;
      snd.forEach((s, j) => s.classList.toggle("on", j === i)); ax.forEach((s, j) => s.classList.toggle("on", j === i));
      fr.querySelector("#sonV").textContent = lab;
      const X = fr.querySelector("#sonX"); X.textContent = k >= 1 ? Math.round(k) + "×" : Math.round(k * 100) + "%"; X.classList.toggle("c", k >= .5);
      fr.querySelector("#sonSay").textContent = (k >= 1 ? "a year of its compute" : "of a year’s compute") + ". " + VERDICT[i].replace(/^1%\. /, "");
      r.value = i;
    };
    r.addEventListener("input", () => set(+r.value));
    K.onEnter(fr, () => { let i = 0; set(0); const iv = setInterval(() => { if (!K.active(fr) || +r.value !== i) return clearInterval(iv); i++; set(i); if (i >= 4) clearInterval(iv); }, 1300); });
    set(0);
  } };
const SOCK = [
  ["nv", "Nvidia", "<b>Nvidia:</b> the model still runs where it always did. A translator doesn’t close the home socket; it opens the others."],
  ["tpu", "Google TPU", "<b>Google TPU:</b> Google built its own stack for this, and a Google team open-sourced an agent that writes TPU kernels."],
  ["amd", "AMD", "<b>AMD:</b> AMD runs agents that write and tune kernels for its GPUs, and Claude Code ported a CUDA backend to AMD’s ROCm in about 30 minutes."],
  ["trn", "Trainium", "<b>Amazon Trainium:</b> Anthropic trains and serves across TPUs, Trainium and GPUs. The few built their translators in-house; the bet is selling one to the many."]
];
const PINS = {
  nv: [["r", -10, -9, 4.5, 18], ["r", 5.5, -9, 4.5, 18]],
  tpu: [["r", -2.2, -13, 4.4, 11], ["r", -13, 4, 10, 4.4], ["r", 3, 4, 10, 4.4]],
  amd: [["c", -8, 0, 4.4], ["c", 8, 0, 4.4]],
  trn: [["l", -12, -10, -5, -1], ["l", 12, -10, 5, -1], ["l", 0, 5, 0, 13]]
};
const pinSvg = (k, cls) => PINS[k].map(p => p[0] === "r" ? `<rect class="${cls}" x="${p[1]}" y="${p[2]}" width="${p[3]}" height="${p[4]}" rx="1"/>` : p[0] === "c" ? `<circle class="${cls}" cx="${p[1]}" cy="${p[2]}" r="${p[3]}"/>` : `<path class="${cls} ln" d="M${p[1]} ${p[2]} L${p[3]} ${p[4]}"/>`).join("");
const AX3 = [190, 262, 334, 406], AY = 178, HY = 112;
A["cuda-3b"] = { html: () => `<div class="k-col ad">
      <svg viewBox="0 0 460 244" class="k-svg" aria-label="A universal travel adapter for AI chips. On the left, your model, written for CUDA. Its cable runs into a translator that hops along a power strip with four different sockets: Nvidia, Google's TPU, AMD and Amazon's Trainium. At each socket the translator grows the prongs that fit, plugs in, and the socket lights up: the same model runs on every chip. Inside the translator: kernel agents, compilers and inference runtimes.">
        <text x="14" y="17" font-size="13" class="t-strong">The next CUDA is a translator</text>
        <text x="14" y="32" font-size="10.5">One model in. Any chip out.</text>
        <g class="ad-model"><rect x="14" y="58" width="104" height="52" rx="6"/><text x="26" y="77" font-size="9.5" class="ad-k">YOUR MODEL</text><text x="26" y="94" font-size="11.5" class="t-strong">written for CUDA</text><circle cx="118" cy="84" r="3.4" class="ad-port"/></g>
        <path id="adCable" class="ad-cable" d="M118 84 C160 84 190 60 190 86"/><path id="adCur" class="ad-cur k-ants" d="M118 84 C160 84 190 60 190 86"/>
        <rect x="156" y="148" width="284" height="60" rx="10" class="ad-strip"/>
        ${SOCK.map(([k, n], i) => `<g class="ad-sock" data-i="${i}"><rect x="${AX3[i] - 23}" y="${AY - 23}" width="46" height="46" rx="8" class="ad-plate"/><g transform="translate(${AX3[i]} ${AY})">${pinSvg(k, "ad-hole")}</g><text x="${AX3[i]}" y="225" text-anchor="middle" font-size="11" class="ad-n">${n}</text><text x="${AX3[i]}" y="238" text-anchor="middle" font-size="10" class="ad-ok">runs</text></g>`).join("")}
        <g id="adT" class="ad-t" style="transform:translate(${AX3[0]}px,${HY}px)"><rect x="-27" y="-27" width="54" height="54" rx="9" class="ad-body"/><circle r="17" class="ad-dial"/>${SOCK.map(([k]) => `<g class="ad-face" data-k="${k}">${pinSvg(k, "ad-pin")}</g>`).join("")}<text x="-31" y="-31" text-anchor="end" font-size="10.5" class="ad-tl">translator</text></g>
        <text x="14" y="140" font-size="10" class="ad-in"><tspan x="14" class="ad-ink">INSIDE IT</tspan><tspan x="14" dy="14">kernel agents</tspan><tspan x="14" dy="13">compilers</tspan><tspan x="14" dy="13">inference runtimes</tspan></text>
      </svg>
      ${sayStack("cu3-say", "adSay", SOCK.map(s => s[2]))}
    </div>${capLS("Schematic. Examples: Google’s TPU stack and MaxKernel, AMD’s GEAK kernel agents, a Claude Code port to ROCm (Jan 2026), Anthropic’s mix of TPUs, Trainium and GPUs.", "Schematic. MaxKernel, GEAK, a Claude Code port to ROCm.")}`,
  init: fr => {
    const t = fr.querySelector("#adT"), cab = fr.querySelector("#adCable"), cur = fr.querySelector("#adCur"), say = fr.querySelector("#adSay");
    const socks = [...fr.querySelectorAll(".ad-sock")], faces = [...fr.querySelectorAll(".ad-face")];
    let at = 0, x = AX3[0], y = HY, timers = [], auto = true;
    const put = (nx, ny) => { x = nx; y = ny; t.style.transform = `translate(${nx}px,${ny}px)`; };
    const go = i => {
      timers.forEach(clearTimeout); timers = []; at = i;
      socks.forEach(s => s.classList.remove("on")); cur.classList.remove("on"); say.innerHTML = SOCK[i][2];
      const quick = K.paused();
      put(x, HY);
      timers.push(setTimeout(() => { put(AX3[i], HY); faces.forEach(f => f.classList.toggle("on", f.dataset.k === SOCK[i][0])); }, quick ? 0 : 380));
      timers.push(setTimeout(() => { put(AX3[i], AY); }, quick ? 0 : 1000));
      timers.push(setTimeout(() => { socks[i].classList.add("on"); cur.classList.add("on"); }, quick ? 0 : 1450));
    };
    K.raf(fr, () => { const m = new DOMMatrix(getComputedStyle(t).transform), cx = m.e, cy = m.f - 27; const d = `M118 84 C${(118 + cx) / 2 + 10} 84 ${cx} ${Math.min(cy - 40, 60)} ${cx} ${cy}`; cab.setAttribute("d", d); cur.setAttribute("d", d); });
    socks.forEach((s, i) => { s.addEventListener("click", () => { auto = false; go(i); }); });
    K.onEnter(fr, () => { auto = true; go(0); });
    K.loop(fr, () => { if (auto) go((at + 1) % 4); }, 3200);
    go(0);
  } };
})();
(() => {
const A = window.AX;
const sayStack = (cls, id, all) => `<div class="k-stack">${all.map(t => `<p class="${cls} k-ghost" aria-hidden="true">${t}</p>`).join("")}<p class="${cls}" id="${id}"></p></div>`;
const CF1 = {
  now: ["The loop has doors", "<b>2026:</b> money comes in from outside. Anthropic booked $33.2 billion of revenue in nine months, OpenAI reports 50 million paying subscribers, and the IPO brought public investors in. Debt is real too, but it isn’t the only way in."],
  then: ["2000: a loop with no exit", "<b>2000:</b> Lucent committed about $8.1 billion of loans to startups buying its gear. The subscribers meant to repay them hadn’t arrived, so the only money coming in was borrowed, and in 2001 the borrowers went under."]
};
const capLS = (l, s) => `<p class="cap"><span class="cap-l">${l}</span><span class="cap-s">${s}</span></p>`;
A["circular-1a"] = { html: () => {
    const C = [222, 136], R = 82, ring = `M${C[0]} ${C[1] - R} A${R} ${R} 0 1 1 ${C[0] - .1} ${C[1] - R}`;
    const st = (x, y, a, b, cls = "") => `<g class="cf1-st ${cls}"><rect x="${x - 50}" y="${y - 19}" width="100" height="38" rx="6"/><text x="${x}" y="${y - 3}" text-anchor="middle" font-size="12.5" class="t-strong">${a}</text><text x="${x}" y="${y + 12}" text-anchor="middle" font-size="10">${b}</text></g>`;
    const pin = (d, cls, n, t) => [...Array(n)].map((_, k) => `<circle r="4" class="k-flow ${cls}" style="offset-path:path('${d}');--t:${t}s;--d:${(k * t / n).toFixed(2)}s"/>`).join("");
    const dIn = "M452 236 C410 236 392 214 330 198", dIpo = "M330 262 C330 244 320 230 304 214", dDebt = "M10 236 C60 236 84 214 128 200";
    return `<div class="k-col cf1" data-m="now">
      <div class="k-seg"><button type="button" class="k-b" data-v="now">2026: customers pay</button><button type="button" class="k-b" data-v="then">2000: they didn’t yet</button></div>
      <svg viewBox="0 0 460 266" class="k-svg" aria-label="The money loop. Chipmakers invest in AI labs, labs buy compute from clouds, clouds buy chips, and the money comes back around. Doors in from outside: customers paying the labs, public investors buying shares, and borrowed money flowing into the clouds. Switch to 2000 and the customer door closes: only borrowed money comes in, and it piles up with no way out.">
        <path d="${ring}" class="cf1-ring"/>
        <g class="cf1-coins">${pin(ring, "cf1-coin", 7, 6)}</g>
        ${st(C[0], C[1] - R, "Chips", "Nvidia, AMD, Amazon")}
        ${st(C[0] + 72, C[1] + 44, "AI labs", "OpenAI, Anthropic", "lab")}
        ${st(C[0] - 72, C[1] + 44, "Clouds", "Oracle, neoclouds", "cloud")}
        <text x="${C[0] + 74}" y="${C[1] - 58}" font-size="10.5" class="cf1-e">invest</text>
        <text x="${C[0]}" y="${C[1] + 102}" text-anchor="middle" font-size="10.5" class="cf1-e">buy compute</text>
        <text x="${C[0] - 74}" y="${C[1] - 58}" text-anchor="end" font-size="10.5" class="cf1-e">buy chips</text>
        <g class="cf1-door in"><path d="${dIn}" class="cf1-pipe"/>${pin(dIn, "cf1-in", 4, 2.2)}<text x="452" y="252" text-anchor="end" font-size="11" class="cf1-dl">customers pay</text><text x="452" y="264" text-anchor="end" font-size="10">$20 a month, API bills</text></g>
        <g class="cf1-door ipo"><path d="${dIpo}" class="cf1-pipe"/>${pin(dIpo, "cf1-in", 3, 2.4)}<text x="338" y="246" font-size="10.5" class="cf1-dl">IPO</text></g>
        <g class="cf1-door debt"><path d="${dDebt}" class="cf1-pipe d"/>${pin(dDebt, "cf1-dt", 3, 2.6)}<text x="10" y="252" font-size="11" class="cf1-dl d">borrowed money</text></g>
        <g class="cf1-pile">${[0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="${118 + (i % 3) * 14}" cy="${238 - Math.floor(i / 3) * 6}" rx="7" ry="3" style="--d:${(i * .25).toFixed(2)}s"/>`).join("")}<text x="150" y="258" text-anchor="middle" font-size="10.5" class="cf1-pl">debt, no way out</text></g>
        <text x="14" y="18" font-size="13" class="t-strong" id="cf1T"></text>
      </svg>
      ${sayStack("cf1-say", "cf1Say", Object.values(CF1).map(m => m[1]))}
    </div>${capLS("Schematic. Who invests in whom: Nvidia’s $30B into OpenAI, AMD’s warrants to OpenAI, Amazon’s stake in Anthropic (CRS). The door in: Anthropic’s $33.2B of revenue in nine months, OpenAI’s 50M+ subscribers, the IPO.", "Schematic. CRS on the deals; Anthropic and OpenAI on revenue.")}`; },
  init: fr => {
    const col = fr.querySelector(".cf1"), say = fr.querySelector("#cf1Say"), t = fr.querySelector("#cf1T");
    let auto = true;
    const set = m => { col.dataset.m = m; t.textContent = CF1[m][0]; say.innerHTML = CF1[m][1]; };
    const tabs = K.tabs(fr, ".k-b", set, "now");
    fr.querySelectorAll(".k-b").forEach(b => b.addEventListener("pointerdown", () => { auto = false; }));
    K.onEnter(fr, () => { auto = true; tabs(fr.querySelector('.k-b[data-v="now"]')); });
    K.loop(fr, n => { if (auto) tabs(fr.querySelector(`.k-b[data-v="${n % 2 ? "then" : "now"}"]`)); }, 4200);
  } };
const ERAS = [
  { k: "1850s", sup: "British iron makers", cus: "US railroads", how: "took railroad bonds for rails", pay: "freight and fares", out: "The rails got built.", ok: 1, icon: "rail" },
  { k: "1919", sup: "GM’s own lender", cus: "dealers and buyers", how: "lent them the money for its cars", pay: "buyers’ paychecks", out: "Car loans became normal.", ok: 1, icon: "car" },
  { k: "2000", sup: "Lucent, Nortel, Cisco", cus: "phone startups", how: "Lucent alone: ~$8.1B of loans", pay: "subscribers not there yet", out: "The lenders lost. Winstar went under.", ok: 0, icon: "phone" },
  { k: "2024", sup: "Ericsson, Nokia", cus: "Reliance Jio", how: "~$3.6B of export-backed credit", pay: "Jio’s subscribers", out: "The fastest 5G rollout anywhere, per Sweden’s agency.", ok: 1, icon: "tower" },
  { k: "2026", sup: "Nvidia, AMD, Amazon", cus: "OpenAI, Anthropic", how: "stakes, warrants, guarantees", pay: "Claude and ChatGPT customers", out: "The exit is open. Watch it.", ok: 2, icon: "chip" }
];
const ICON = {
  rail: '<path d="M-22 10 H22 M-22 -4 H22 M-16 -10 V16 M-6 -10 V16 M4 -10 V16 M14 -10 V16"/>',
  car: '<path d="M-22 6 V-2 L-14 -2 L-8 -10 H8 L14 -2 H22 V6 Z"/><circle cx="-12" cy="8" r="4"/><circle cx="12" cy="8" r="4"/>',
  phone: '<path d="M-8 -16 H8 V16 H-8 Z M-3 11 H3"/><path d="M12 -12 q6 6 0 12 M16 -16 q10 10 0 20"/>',
  tower: '<path d="M0 -16 L-10 16 M0 -16 L10 16 M-6 4 H6 M-8 10 H8"/><path d="M-10 -14 q-6 6 0 12 M10 -14 q6 6 0 12"/>',
  chip: '<path d="M-12 -12 H12 V12 H-12 Z M-6 -6 H6 V6 H-6 Z M-6 -18 V-12 M0 -18 V-12 M6 -18 V-12 M-6 12 V18 M0 12 V18 M6 12 V18 M-18 -6 H-12 M-18 0 H-12 M-18 6 H-12 M12 -6 H18 M12 0 H18 M12 6 H18"/>'
};
const TRSAY = [
  "<b>The rails got built.</b> British iron makers took American railroad bonds as part payment for rails. Freight and fares paid them off.",
  "<b>Car loans became normal.</b> GM set up its own lender, GMAC, so dealers could stock its cars and buyers could finance them. Buyers’ paychecks paid it back.",
  "<b>The lenders lost.</b> Lucent committed about $8.1 billion of loans to carriers buying its gear. The subscribers hadn’t arrived, and Winstar went bankrupt in 2001.",
  "<b>The fastest 5G rollout anywhere,</b> per Sweden’s export agency: Ericsson’s and Nokia’s gear for Reliance Jio came with about $3.6 billion of export-backed credit, repaid by a carrier with paying subscribers.",
  "<b>The exit is open. Watch it.</b> Nvidia, AMD and Amazon invest in the labs that buy their chips, and at the end Claude and ChatGPT customers pay."
];
const LOAD = ["#9fb3c4", "#6aa8ff", "#c79bff", "#3fd6c8", "#76b900"];
A["circular-2b"] = { html: () => {
    const stad = r => `M88 ${124 - r} H268 A${r} ${r} 0 0 1 268 ${124 + r} H88 A${r} ${r} 0 0 1 88 ${124 - r} Z`, track = stad(60), spur = "M328 124 H378";
    const car = (cls, d) => `<g class="trn-car ${cls}" style="offset-path:path('${track}');--d:${d}s">${cls === "loco" ? `<rect x="-12" y="-6.5" width="22" height="13" rx="3" class="trn-loco"/><rect x="-12" y="-7.5" width="8" height="15" rx="2" class="trn-cab"/><circle cx="8" cy="0" r="2.6" class="trn-lamp"/>` : `<rect x="-10" y="-6" width="20" height="12" rx="2" class="trn-wag"/><rect x="-6.5" y="-3.6" width="13" height="7.2" rx="1.2" class="trn-load"/>`}</g>`;
    return `<div class="k-col trn" data-ok="1" style="--ld:${LOAD[0]}">
      <div class="k-seg trn-tix">${ERAS.map((e, i) => `<button type="button" class="k-b trn-tk" data-v="${i}">${e.k}</button>`).join("")}</div>
      <svg viewBox="0 0 460 238" class="k-svg" aria-label="A model train runs around a loop of track between two stations: the lender and the buyer of the gear. A spur leaves the loop to a terminal where someone pays at the end. Pick an era. 1850s: British iron makers lend to US railroads, freight and fares pay. 1919: GM's lender and car buyers, paychecks pay. 2000: Lucent, Nortel and Cisco lend to phone startups, but the spur is broken: subscribers weren't there yet. 2024: Ericsson and Nokia with Reliance Jio, subscribers pay. 2026: Nvidia, AMD and Amazon with OpenAI and Anthropic, customers pay, and the signal says watch it.">
        <path d="${track}" class="trn-ties"/><path d="${stad(56.5)}" class="trn-rail"/><path d="${stad(63.5)}" class="trn-rail"/>
        <path d="${spur}" class="trn-ties"/><path d="M326 120.5 H378 M328 127.5 H378" class="trn-rail"/>
        <g class="trn-brk"><rect x="335" y="112" width="16" height="24" class="trn-hole"/><path d="M335 114 V134 M351 114 V134" class="trn-stop"/></g>
        <g class="trn-cash">${[0, 1, 2].map(k => `<circle r="4.2" class="k-flow trn-coin" style="offset-path:path('M378 124 H330');--t:1.8s;--d:${(k * .6).toFixed(1)}s"/>`).join("")}</g>
        <g class="trn-st"><rect x="112" y="16" width="132" height="38" rx="6"/><text x="178" y="30" text-anchor="middle" font-size="9.5" class="trn-k">LENDS</text><text x="178" y="46" text-anchor="middle" font-size="12" class="t-strong" id="trnS"></text></g>
        <g class="trn-st"><rect x="112" y="194" width="132" height="38" rx="6"/><text x="178" y="208" text-anchor="middle" font-size="9.5" class="trn-k">BUYS THE GEAR</text><text x="178" y="224" text-anchor="middle" font-size="12" class="t-strong" id="trnC"></text></g>
        <g id="trnIcon" class="cf2-icon" transform="translate(178 104) scale(1.15)"></g>
        <text x="178" y="148" text-anchor="middle" font-size="10.5" class="trn-how" id="trnHow"></text>
        <g class="trn-sig"><path d="M365 120 V98" class="trn-post"/><rect x="357" y="78" width="16" height="22" rx="4" class="trn-head"/><circle cx="365" cy="89" r="5" class="trn-lampsig"/></g>
        <g class="trn-term"><rect x="378" y="86" width="74" height="76" rx="7"/><text x="415" y="102" text-anchor="middle" font-size="9.5" class="trn-k">PAYS AT</text><text x="415" y="114" text-anchor="middle" font-size="9.5" class="trn-k">THE END</text><text x="415" y="140" text-anchor="middle" font-size="22" font-weight="900" id="trnP" class="trn-p">$</text></g>
        <text x="415" y="178" text-anchor="middle" font-size="10.5" id="trnPay" class="trn-pay"></text>
        <g class="trn-train">${car("w2", 0)}${car("w1", -.34)}${car("loco", -.68)}</g>
      </svg>
      ${sayStack("cf1-say", "trnSay", TRSAY)}
    </div>${capLS("Schematic. 1850s: American rails history; 1919: GMAC; 2000: Lucent’s commitments and Winstar’s 2001 bankruptcy; 2024: Sweden’s EKN and Finland’s Finnvera on Jio; 2026: the CRS report and Anthropic’s results.", "Rails, GMAC, Lucent, EKN and Finnvera, CRS.")}`; },
  init: fr => {
    const col = fr.querySelector(".trn"), say = fr.querySelector("#trnSay");
    const wrap = (s, n) => { const w = s.split(" "), out = [""]; w.forEach(x => { if ((out[out.length - 1] + " " + x).trim().length > n) out.push(x); else out[out.length - 1] = (out[out.length - 1] + " " + x).trim(); }); return out; };
    let auto = true, at = 0;
    const set = i => {
      const e = ERAS[i]; at = i; col.dataset.ok = e.ok; col.style.setProperty("--ld", LOAD[i]);
      fr.querySelector("#trnS").textContent = e.sup; fr.querySelector("#trnC").textContent = e.cus;
      fr.querySelector("#trnHow").textContent = e.how; fr.querySelector("#trnIcon").innerHTML = ICON[e.icon];
      fr.querySelector("#trnP").textContent = e.ok ? "$" : "?";
      fr.querySelector("#trnPay").innerHTML = wrap(e.pay, 13).map((l, k) => `<tspan x="415" dy="${k ? 12 : 0}">${l}</tspan>`).join("");
      say.innerHTML = TRSAY[i];
    };
    const tabs = K.tabs(fr, ".trn-tk", v => set(+v), 0);
    fr.querySelectorAll(".trn-tk").forEach(b => b.addEventListener("pointerdown", () => { auto = false; }));
    K.onEnter(fr, () => { auto = true; tabs(fr.querySelectorAll(".trn-tk")[0]); });
    K.loop(fr, () => { if (auto) tabs(fr.querySelectorAll(".trn-tk")[(at + 1) % ERAS.length]); }, 3600);
  } };
const JG = {
  calm: "<b>Separate the loop from the leverage.</b> Most of this tower stands on customers who pay out of their own budgets. One corner of the middle stands on a single contract.",
  pull: "<b>One contract slips:</b> the borrowed middle falls. The customers, the chips and the labs are still standing. Busts break leverage, not the network."
};
A["circular-3c"] = { html: () => {
    const X = 128, W = 150, B = 214, H = 20, e3 = W / 3;
    const long = (i, cls, t, dx = 0, w = W) => `<g class="jg-blk ${cls}"><rect x="${X + dx}" y="${B - (i + 1) * H}" width="${w}" height="${H - 1.5}" rx="2"/><text x="${X + dx + w / 2}" y="${B - i * H - 6}" text-anchor="middle" font-size="10.5">${t}</text></g>`;
    const ends = (i, cls, ts) => ts.map((t, k) => cls[k] === "none" ? "" : `<g class="jg-blk ${cls[k] || cls[0]}"${cls[k] === "ct" ? ' id="jgC"' : ""}><rect x="${(X + k * e3 + 1).toFixed(1)}" y="${B - (i + 1) * H}" width="${(e3 - 2).toFixed(1)}" height="${H - 1.5}" rx="2"/><text x="${(X + k * e3 + e3 / 2).toFixed(1)}" y="${B - i * H - 6}" text-anchor="middle" font-size="10">${t}</text></g>`).join("");
    return `<div class="k-col jg" data-m="calm">
      <div class="k-seg"><button type="button" class="k-b" data-v="calm">Calm</button><button type="button" class="k-b" data-v="pull">Pull one contract</button></div>
      <svg viewBox="0 0 460 236" class="k-svg" aria-label="A Jenga tower of the AI loop. The bottom two layers are outside money: paying customers, subscriptions, API bills and IPO investors. The middle layers are the loop: chips, labs and clouds, and suppliers' stakes and orders. Up top on the right, striped blocks of borrowed money, neocloud debt and project company debt, hang over the edge, resting on a single block: one customer's contract. Pull that block and only the borrowed blocks fall. The tower stands.">
        <defs><pattern id="jgStripe" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#4a2620"/><rect width="3" height="6" fill="#6e3428"/></pattern></defs>
        <text x="14" y="17" font-size="13" class="t-strong">Separate the loop from the leverage</text>
        <path d="M14 ${B} H446" class="jg-floor"/>
        ${long(0, "out", "Paying customers")}${ends(1, ["out"], ["$20/month", "API bills", "IPO"])}
        ${long(2, "loop", "Chips → labs → clouds")}${ends(3, ["loop"], ["chips", "labs", "clouds"])}
        ${long(4, "loop", "Stakes and orders")}${ends(5, ["loop", "none", "ct"], ["stakes", "", "contract"])}
        <g class="jg-fall">${long(6, "debt", "Neocloud debt", 65, 120)}${long(7, "debt", "Project co. debt", 75, 100)}</g>
        ${long(6, "loop", "Labs", 0, 58)}
        <path d="M118 ${B - 2} V${B - 2 * H + 1}" class="jg-br out"/><text x="112" y="${B - 24}" text-anchor="end" font-size="11" class="jg-l out">outside money</text><text x="112" y="${B - 11}" text-anchor="end" font-size="10" class="jg-l out">back this</text>
        <path d="M118 ${B - 2 * H - 2} V${B - 7 * H + 1}" class="jg-br loop"/><text x="112" y="${B - 4.5 * H}" text-anchor="end" font-size="11" class="jg-l loop">the loop</text>
        <text x="300" y="${B - 8 * H - 22}" font-size="11" class="jg-l debt">the borrowed middle</text><text x="300" y="${B - 8 * H - 9}" font-size="10" class="jg-l debt">works only if one contract does</text>
        <text x="${X + W / 2}" y="${B + 16}" text-anchor="middle" font-size="11" class="jg-ok">Busts break leverage, not the network.</text>
      </svg>
      ${sayStack("cf3-say", "jgSay", Object.values(JG))}
    </div>${capLS("Schematic. The line between the loop and the leverage follows the CRS report: suppliers funding customers out of cash flow, versus debt that rests on one customer’s contract.", "Schematic, after the CRS report.")}`; },
  init: fr => {
    const col = fr.querySelector(".jg"), say = fr.querySelector("#jgSay");
    let auto = true;
    const tabs = K.tabs(fr, ".k-b", m => { col.dataset.m = m; say.innerHTML = JG[m]; }, "calm");
    fr.querySelectorAll(".k-b").forEach(b => b.addEventListener("pointerdown", () => { auto = false; }));
    K.onEnter(fr, () => { auto = true; tabs(fr.querySelector('.k-b[data-v="calm"]')); });
    K.loop(fr, n => { if (auto) tabs(fr.querySelector(`.k-b[data-v="${n % 2 ? "pull" : "calm"}"]`)); }, 3400);
  } };
})();
(() => {
const A = window.AX;
const sayStack = (cls, id, all) => `<div class="k-stack">${all.map(t => `<p class="${cls} k-ghost" aria-hidden="true">${t}</p>`).join("")}<p class="${cls}" id="${id}"></p></div>`;
const capLS = (l, s) => `<p class="cap"><span class="cap-l">${l}</span><span class="cap-s">${s}</span></p>`;
const bot = cls => `<g class="${cls}"><circle cy="-15" r="3.2"/><rect x="-4.5" y="-11.5" width="9" height="9" rx="2"/><path d="M-2.4 -2.5 V2 M2.4 -2.5 V2"/></g>`;
const car = cls => `<g class="${cls}"><path d="M-9 1 V-2 Q-9 -4 -6 -4.5 L-3.5 -7.5 Q-2.5 -8.5 0 -8.5 H3 Q5.5 -8.5 7 -6 L8.5 -4 Q10 -3.5 10 -1.5 V1 Z"/><circle cx="-5" cy="1.5" r="2.2" class="pb-wh"/><circle cx="6" cy="1.5" r="2.2" class="pb-wh"/></g>`;
function mono(P) {
  const n = P.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0]));
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) { const h0 = P[i][0] - P[i - 1][0], h1 = P[i + 1][0] - P[i][0], w1 = 2 * h1 + h0, w2 = h1 + 2 * h0; m[i] = d[i - 1] * d[i] <= 0 ? 0 : (w1 + w2) / (w1 / d[i - 1] + w2 / d[i]); }
  for (let i = 0; i < n - 1; i++) if (d[i] === 0) { m[i] = 0; m[i + 1] = 0; }
  let s = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;
  for (let i = 0; i < n - 1; i++) { const h = (P[i + 1][0] - P[i][0]) / 3; s += ` C${(P[i][0] + h).toFixed(1)} ${(P[i][1] + m[i] * h).toFixed(1)} ${(P[i + 1][0] - h).toFixed(1)} ${(P[i + 1][1] - m[i + 1] * h).toFixed(1)} ${P[i + 1][0].toFixed(1)} ${P[i + 1][1].toFixed(1)}`; }
  return s;
}
const JOINTS = [[230, 85], [230, 90], [202, 97], [197, 105], [258, 97], [263, 105], [188, 132], [272, 132], [182, 157], [184, 164], [278, 157], [276, 164],
  [173, 173], [180, 177], [187, 173], [273, 173], [280, 177], [287, 173], [221, 156], [239, 156], [216, 178], [221, 184], [244, 178], [239, 184], [214, 201], [246, 201], [213, 221], [247, 221]];
const HUB = i => { const h = i < 14 ? [166, 206] : [294, 206], a = (i % 14) / 14 * Math.PI * 2; return [h[0] + 11 * Math.cos(a), h[1] + 11 * Math.sin(a)]; };
const LG1 = {
  c: "<b>An electric car:</b> two drive motors with rare-earth magnets, one battery pack, a computer and cameras.",
  r: "<b>A humanoid:</b> the same kinds of parts, rearranged. About 30 joint motors, each with its magnets, plus a battery pack, a computer and cameras."
};
A["robots-1a"] = { html: () => {
    const limb = d => `<path d="${d}" class="leg-limb o"/><path d="${d}" class="leg-limb"/>`;
    const motors = JOINTS.map(([rx, ry], i) => { const [cx, cy] = HUB(i); return `<g class="leg-m" style="--c:translate(${cx.toFixed(1)}px,${cy.toFixed(1)}px);--r:translate(${rx}px,${ry}px);--d:${(i * .018).toFixed(3)}s"><circle r="3.9" class="leg-mag"/><circle r="1.5" class="leg-core"/></g>`; }).join("");
    const bar = (y, f, lab) => `<rect x="12" y="${y}" width="436" height="15" rx="3" class="leg-track"/><rect x="12" y="${y}" width="${(436 * f).toFixed(1)}" height="15" rx="3" class="leg-fill"/><text x="20" y="${y + 11}" font-size="10.5" class="leg-bt">${lab}</text><text x="${(12 + 436 * f - 6).toFixed(1)}" y="${y + 11}" text-anchor="end" font-size="10.5" font-weight="800" class="leg-bv">${Math.round(f * 100)}%</text>`;
    return `<div class="k-col lg1" data-m="c">
      <div class="k-seg"><button type="button" class="k-b" data-v="c">Electric car</button><button type="button" class="k-b" data-v="r">Humanoid</button></div>
      <svg viewBox="0 0 460 284" class="k-svg" aria-label="The same parts, rearranged. An electric car's parts, two drive motors with rare-earth magnets, a battery pack under the floor, a computer and cameras, fly apart and reassemble into a humanoid: about 30 joint motors with magnets, the battery in its chest, the computer in its head, cameras for eyes. Below, two bars: China made 16 of the world's 22 million electric cars in 2025, and Chinese makers shipped 97% of humanoids in the first half of 2026.">
        <text x="14" y="18" font-size="13" class="t-strong">Same parts, rearranged</text>
        <path d="M30 226 H430" class="leg-gr"/>
        <g class="leg-car"><path d="M112 196 Q112 176 136 170 L178 150 Q192 142 214 142 L262 142 Q284 142 298 154 L326 170 Q350 174 350 194 L350 200 Q350 204 344 204 L318 204 A26 26 0 0 0 270 204 L190 204 A26 26 0 0 0 142 204 L118 204 Q112 204 112 198 Z" class="leg-body"/><path d="M186 166 L204 152 Q210 149 218 149 L254 149 Q268 149 278 158 L288 166 Z" class="leg-win"/><circle cx="166" cy="206" r="19" class="leg-wheel"/><circle cx="294" cy="206" r="19" class="leg-wheel"/></g>
        <g class="leg-bot"><circle cx="230" cy="70" r="16" class="leg-head"/>${limb("M202 99 L188 132 L182 160")}${limb("M258 99 L272 132 L278 160")}${limb("M218 180 L214 201 L213 222")}${limb("M242 180 L246 201 L247 222")}<rect x="204" y="90" width="52" height="72" rx="12" class="leg-torso"/><rect x="210" y="160" width="40" height="22" rx="7" class="leg-torso"/><path d="M204 226 H222 M238 226 H256" class="leg-foot"/></g>
        <rect x="-20" y="-6" width="40" height="12" rx="3" class="leg-bat" style="--c:translate(230px,196px) scale(3.3,.75);--r:translate(230px,124px) scale(.9,2.7)"/>
        <rect x="-7" y="-5" width="14" height="10" rx="2" class="leg-cpu" style="--c:translate(320px,176px);--r:translate(230px,60px) scale(1.3)"/>
        <circle r="2.8" class="leg-eye" style="--c:translate(264px,158px);--r:translate(224px,73px)"/><circle r="2.8" class="leg-eye" style="--c:translate(272px,158px);--r:translate(236px,73px)"/>
        ${motors}
        <g class="leg-key"><circle cx="20" cy="237" r="3.9" class="leg-mag"/><text x="28" y="240.5" font-size="10.5">motor + magnets</text><rect x="122" y="232" width="16" height="10" rx="2" class="leg-bat"/><text x="144" y="240.5" font-size="10.5">battery</text><rect x="198" y="232" width="14" height="10" rx="2" class="leg-cpu"/><text x="218" y="240.5" font-size="10.5">computer</text><circle cx="286" cy="237" r="2.8" class="leg-eye"/><text x="294" y="240.5" font-size="10.5">cameras</text></g>
        ${bar(249, 16 / 22, "Electric cars made in China, 2025 (16 of 22 million)")}${bar(266, .97, "Humanoids shipped by Chinese makers, first half of 2026")}
      </svg>
      ${sayStack("cf1-say", "lgSay", Object.values(LG1))}
    </div>${capLS("Schematic; motors drawn one per joint. Electric car production: the IEA’s Global EV Outlook 2026. Humanoid shipments: Smart Analytics Global via TechRepublic.", "Schematic. IEA; Smart Analytics Global.")}`; },
  init: fr => {
    const col = fr.querySelector(".lg1"), say = fr.querySelector("#lgSay");
    let auto = true;
    const tabs = K.tabs(fr, ".k-b", m => { col.dataset.m = m; say.innerHTML = LG1[m]; }, "c");
    fr.querySelectorAll(".k-b").forEach(b => b.addEventListener("pointerdown", () => { auto = false; }));
    K.onEnter(fr, () => { auto = true; tabs(fr.querySelector('.k-b[data-v="c"]')); });
    K.loop(fr, n => { if (auto) tabs(fr.querySelector(`.k-b[data-v="${n % 2 ? "r" : "c"}"]`)); }, 3600);
  } };
const LG3 = {
  open: "<b>Open trade:</b> magnets flow, the joint spins, the line runs. Over 90% of those magnets come from China.",
  shut: "<b>Export licenses (April 2025):</b> the big pipe slows to a trickle, joints stop and the robot line stalls. Musk told investors Optimus production was hit within weeks. America’s next big magnet plant starts commissioning in 2028."
};
A["robots-2a"] = { html: () => {
    const C = [112, 126];
    const stator = [...Array(18)].map((_, i) => { const a = i / 18 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); return `<path d="M${(C[0] + 47 * c).toFixed(1)} ${(C[1] + 47 * s).toFixed(1)} L${(C[0] + 58 * c).toFixed(1)} ${(C[1] + 58 * s).toFixed(1)}" class="lg3-tooth"/>`; }).join("");
    const mags = [...Array(12)].map((_, i) => { const a0 = i / 12 * Math.PI * 2, a1 = (i + 1) / 12 * Math.PI * 2 - .06, r0 = 32, r1 = 42, p = (r, a) => `${(C[0] + r * Math.cos(a)).toFixed(1)} ${(C[1] + r * Math.sin(a)).toFixed(1)}`;
      return `<path d="M${p(r0, a0)} L${p(r1, a0)} A${r1} ${r1} 0 0 1 ${p(r1, a1)} L${p(r0, a1)} A${r0} ${r0} 0 0 0 ${p(r0, a0)} Z" class="lg3-mag ${i % 2 ? "s" : "n"}"/>`; }).join("");
    const planets = [0, 1, 2].map(i => { const a = i / 3 * Math.PI * 2 - Math.PI / 2; return `<circle cx="${(C[0] + 17 * Math.cos(a)).toFixed(1)}" cy="${(C[1] + 17 * Math.sin(a)).toFixed(1)}" r="8.5" class="lg3-pl"/>`; }).join("");
    const BIG = "M440 62 H300 C262 62 250 92 214 104 L176 114", SMALL = "M440 150 H310 C276 150 250 138 214 132 L176 130";
    return `<div class="k-col lg3" data-s="open">
      <div class="k-seg"><button type="button" class="k-b" data-v="open">Open trade</button><button type="button" class="k-b" data-v="shut">Export licenses</button></div>
      <svg viewBox="0 0 460 262" class="k-svg" aria-label="One robot joint, seen face on: stator coils on the outside, a ring of rare-earth magnets that spins, and a planetary gearbox in the middle. Actuators like this are 40 to 60% of a humanoid's bill of materials. Pipes feed it magnets: a big one from China, over 90% of supply, and a thin one from everyone else. Switch on export licenses and the big pipe's valve closes: the joint stops and a line of robots stalls. A dashed future pipe, a US magnet plant, starts in 2028.">
        <text x="14" y="18" font-size="13" class="t-strong">Back the joint, not the robot</text>
        <text x="14" y="33" font-size="10.5">Actuators are 40–60% of a humanoid’s bill of materials</text>
        <circle cx="${C[0]}" cy="${C[1]}" r="60" class="lg3-case"/>${stator}
        <g class="lg3-rot">${mags}</g>
        <circle cx="${C[0]}" cy="${C[1]}" r="30" class="lg3-ring"/><g class="lg3-gear">${planets}<circle cx="${C[0]}" cy="${C[1]}" r="7" class="lg3-sun"/></g>
        <path d="M60 196 L76 176 M164 196 L148 176 M112 196 V188" class="lg3-ld"/>
        <text x="52" y="207" text-anchor="middle" font-size="10.5">coils</text><text x="112" y="207" text-anchor="middle" font-size="10.5" class="lg3-mt">magnets</text><text x="172" y="207" text-anchor="middle" font-size="10.5">gearbox</text>
        <path d="${BIG}" class="lg3-pipe big"/><path d="${SMALL}" class="lg3-pipe"/><path d="M440 228 H330" class="lg3-pipe fut"/>
        <g class="lg3-flow big">${[0, 1, 2, 3].map(k => `<rect x="-4" y="-3" width="8" height="6" rx="1.5" class="k-flow lg3-tok" style="offset-path:path('${BIG}');--t:2.2s;--d:${(k * .55).toFixed(2)}s"/>`).join("")}</g>
        <g class="lg3-flow">${[0].map(k => `<rect x="-3" y="-2.4" width="6" height="4.8" rx="1.2" class="k-flow lg3-tok s" style="offset-path:path('${SMALL}');--t:3.2s;--d:${k}s"/>`).join("")}</g>
        <g class="lg3-valve" transform="translate(398 62)"><g class="lg3-vw"><circle r="11" /><path d="M-11 0 H11 M0 -11 V11"/></g></g>
        <text x="398" y="44" text-anchor="middle" font-size="10" class="lg3-lic">export license</text>
        <text x="444" y="88" text-anchor="end" font-size="11.5" class="t-strong">China · 90%+ of magnets</text>
        <text x="444" y="170" text-anchor="end" font-size="10.5">everyone else</text>
        <text x="444" y="246" text-anchor="end" font-size="10.5" class="lg3-futt">US · MP Materials’ 10X plant, from 2028</text>
        <g class="lg3-line">${[0, 1, 2, 3].map(i => `<g transform="translate(${236 + i * 22} 206)">${bot("lg3-bot")}</g>`).join("")}<path d="M224 208 H318" class="lg3-belt"/><g class="lg3-stop"><rect x="330" y="190" width="4" height="14" rx="1"/><rect x="338" y="190" width="4" height="14" rx="1"/></g></g>
      </svg>
      ${sayStack("cf1-say", "lg3Say", Object.values(LG3))}
    </div>${capLS("Schematic. Actuator and magnet shares: McKinsey via TNW. The 2025 licenses: OilPrice. MP Materials’ 10X commissioning date: Zacks.", "Schematic. TNW; OilPrice; Zacks.")}`; },
  init: fr => {
    const col = fr.querySelector(".lg3"), say = fr.querySelector("#lg3Say");
    let auto = true;
    const tabs = K.tabs(fr, ".k-b", m => { col.dataset.s = m; say.innerHTML = LG3[m]; }, "open");
    fr.querySelectorAll(".k-b").forEach(b => b.addEventListener("pointerdown", () => { auto = false; }));
    K.onEnter(fr, () => { auto = true; tabs(fr.querySelector('.k-b[data-v="open"]')); });
    K.loop(fr, n => { if (auto) tabs(fr.querySelector(`.k-b[data-v="${n % 2 ? "shut" : "open"}"]`)); }, 3800);
  } };
const X1 = y => 46 + (y - 2015) * 400 / 11.6, Y1 = r => 214 - r / 500000 * 150;
const RIDES = [[2015.8, 0], [2020.8, 0], [2024.4, 50000], [2024.6, 100000], [2025.1, 200000], [2025.3, 250000], [2026.25, 500000]];
const PB1 = [
  [2015.8, "<b>Oct 2015:</b> the first fully driverless ride on a public road."],
  [2018.4, "<b>2018:</b> Waymo orders up to 82,000 cars. Building them was never the hard part."],
  [2020.8, "<b>Oct 2020:</b> driverless rides open to the public in Phoenix, with just over 300 vans. Five years after the first ride."],
  [2024.4, "<b>May 2024:</b> 50,000 paid rides a week. Almost nine years in, the curve finally lifts."],
  [2026.25, "<b>Spring 2026:</b> 500,000 paid rides a week, from a fleet of about 3,000."],
  [2026.25, "<b>Optimus, 2026:</b> Tesla has built the line, a Fremont factory aiming for 20,000 a week. Sales are planned for the end of 2027. On this road, Optimus is still at the start."]
];
A["robots-3a"] = { html: () => {
    const road = mono(RIDES.map(([y, r]) => [X1(y), Y1(r)]));
    const cells = [...Array(82)].map((_, i) => `<rect x="${54 + (i % 14) * 10}" y="${68 + Math.floor(i / 14) * 7}" width="8" height="5" rx="1.2" class="pb1-c" style="--d:${(i * .006).toFixed(3)}s"/>`).join("");
    const live = [0, 1, 2].map(i => `<rect x="${54 + i * 10}" y="68" width="8" height="5" rx="1.2" class="pb1-on" data-i="${i}"/>`).join("");
    return `<div class="k-col pb1" data-s="5">
      <svg viewBox="0 0 460 246" class="k-svg" aria-label="A road drawn as Waymo's weekly paid rides from 2015 to 2026. It runs flat for years: the first driverless ride in 2015, public rides in Phoenix in 2020 with just over 300 vans. Then it climbs steeply: 50,000 rides a week in May 2024 and 500,000 in spring 2026. In the empty corner, a grid of 82 squares shows the up to 82,000 cars Waymo ordered in 2018; three are lit for the roughly 3,000 cars it actually ran in 2026. A last step puts Optimus at the start of the road: a production line built in 2026, sales planned for the end of 2027.">
        <text x="14" y="18" font-size="13" class="t-strong">A factory is a line. Trust is a curve.</text>
        ${[100000, 200000, 300000, 400000, 500000].map(r => `<path d="M46 ${Y1(r)} H446" class="pb1-grid"/><text x="40" y="${Y1(r) + 3.5}" text-anchor="end" font-size="10">${r / 1000}K</text>`).join("")}
        <path d="M46 214 H446" class="pb1-axis"/><text x="40" y="217.5" text-anchor="end" font-size="10">0</text>
        ${[2015, 2018, 2020, 2022, 2024, 2026].map(y => `<text x="${X1(y).toFixed(1)}" y="230" text-anchor="middle" font-size="10">${y}</text>`).join("")}
        <text x="14" y="33" font-size="10.5">Waymo’s paid rides a week</text>
        <text x="54" y="50" font-size="9.5" class="pb1-k">THE FACTORY · 2018</text><text x="54" y="62" font-size="11" class="t-strong">Ordered: up to 82,000 cars</text>
        <g class="pb1-lot">${cells}</g><g class="pb1-live">${live}</g>
        <text x="54" y="120" font-size="10" id="pb1Lot">each square is 1,000 cars</text>
        <path d="${road}" class="pb1-road"/><path d="${road}" class="pb1-lane" id="pb1Road"/>
        ${PB1.slice(0, 5).map(([y], i) => { const r = RIDES.find(p => p[0] === y); const yy = r ? Y1(r[1]) : 214; return `<circle cx="${X1(y).toFixed(1)}" cy="${yy.toFixed(1)}" r="3.2" class="pb1-ms" data-i="${i}"/>`; }).join("")}
        <g class="pb1-opt"><text x="62" y="166" font-size="11" class="pb1-ot">Optimus, 2026</text><text x="62" y="179" font-size="9.5" class="pb1-os">line built, sales late 2027</text><g transform="translate(74 208) scale(1.25)">${bot("pb1-bot")}</g></g>
        <g id="pb1Car">${car("pb1-car")}</g>
        <text x="240" y="244" text-anchor="middle" font-size="10" class="pb1-foot">Flat for most of a decade, then nearly straight up</text>
      </svg>
      <label class="k-row"><span>Year</span><input type="range" id="pb1R" min="0" max="5" step="1" value="5" aria-label="Milestone"><b id="pb1V">2026</b></label>
      ${sayStack("cf1-say", "pb1Say", PB1.map(p => p[1]))}
    </div>${capLS("Weekly paid rides, smoothed between the published points. Rides: Waymo via TechCrunch and Alphabet. 2018 orders: up to 62,000 Pacificas plus up to 20,000 Jaguars (The Drive). Phoenix fleet: Bloomberg; 2026 fleet: TechCrunch. Optimus: Drive Tesla Canada; CNN via RNZ.", "Waymo via TechCrunch; The Drive; Bloomberg; RNZ.")}`; },
  init: fr => {
    const col = fr.querySelector(".pb1"), r = fr.querySelector("#pb1R"), road = fr.querySelector("#pb1Road"), carG = fr.querySelector("#pb1Car"), say = fr.querySelector("#pb1Say");
    const L = road.getTotalLength();
    const lenAt = x => { let a = 0, b = L; for (let k = 0; k < 24; k++) { const m = (a + b) / 2; if (road.getPointAtLength(m).x < x) a = m; else b = m; } return (a + b) / 2; };
    const put = l => { const p = road.getPointAtLength(l), q = road.getPointAtLength(Math.min(L, l + 1)), p0 = road.getPointAtLength(Math.max(0, l - 1)); const ang = Math.atan2(q.y - p0.y, q.x - p0.x) * 180 / Math.PI; carG.setAttribute("transform", `translate(${p.x.toFixed(1)} ${(p.y - 3).toFixed(1)}) rotate(${ang.toFixed(1)})`); };
    let cur = lenAt(X1(PB1[4][0])), anim = 0;
    const go = (i, inst) => {
      const to = lenAt(X1(PB1[i][0])), from = cur, t0 = performance.now(), id = ++anim;
      col.dataset.s = i; r.value = i; fr.querySelector("#pb1V").textContent = i === 5 ? "Optimus" : Math.floor(PB1[i][0]); say.innerHTML = PB1[i][1];
      fr.querySelectorAll(".pb1-ms").forEach((m, k) => m.classList.toggle("on", k <= i));
      fr.querySelector("#pb1Lot").textContent = i >= 4 ? "on the road in 2026: about 3,000" : i >= 2 ? "on the road in 2020: just over 300" : "each square is 1,000 cars";
      if (inst || K.paused()) { cur = to; put(to); return; }
      const step = now => { if (id !== anim) return; const k = Math.min(1, (now - t0) / 900), e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; cur = from + (to - from) * e; put(cur); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    };
    let auto = true;
    r.addEventListener("input", () => { auto = false; go(+r.value); });
    K.onEnter(fr, () => { auto = true; go(0, true); });
    K.loop(fr, n => { if (auto && +r.value < 5) go(+r.value + 1); }, 1700);
    go(5, true);
  } };
})();
(() => {
const A = window.AX;
const sayStack = (cls, id, all) => `<div class="k-stack">${all.map(t => `<p class="${cls} k-ghost" aria-hidden="true">${t}</p>`).join("")}<p class="${cls}" id="${id}"></p></div>`;
const capLS = (l, s) => `<p class="cap"><span class="cap-l">${l}</span><span class="cap-s">${s}</span></p>`;
const fmt = n => Math.round(n).toLocaleString("en-US");
const car = cls => `<g class="${cls}"><path d="M-9 1 V-2 Q-9 -4 -6 -4.5 L-3.5 -7.5 Q-2.5 -8.5 0 -8.5 H3 Q5.5 -8.5 7 -6 L8.5 -4 Q10 -3.5 10 -1.5 V1 Z"/><circle cx="-5" cy="1.5" r="2.2" class="pb-wh"/><circle cx="6" cy="1.5" r="2.2" class="pb-wh"/></g>`;
const humanoid = cls => `<g class="${cls}"><circle cy="-15" r="3.2"/><rect x="-4.5" y="-11.5" width="9" height="9" rx="2"/><path d="M-2.4 -2.5 V2 M2.4 -2.5 V2"/></g>`;
A["physical-1a"] = { html: () => {
    const cloud = (cx, cy, cls) => `<g class="${cls}">${[[-46, 6, 18], [-24, -8, 24], [4, -12, 26], [32, -4, 22], [50, 8, 16], [0, 10, 22], [-30, 12, 16], [26, 12, 18]].map(([dx, dy, r]) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="${r}"/>`).join("")}</g>`;
    const words = [["code  law  news", 90], ["recipes  forums", 102], ["math  poems", 114]].map(([t, y]) => `<text x="120" y="${y}" text-anchor="middle" font-size="9.5" class="hd-w" xml:space="preserve">${t}</text>`).join("");
    const drops = [100, 136, 112, 128, 106, 132].map((x0, i) => `<rect x="-3" y="-2.5" width="6" height="5" rx="1" class="k-flow hd-tok" style="offset-path:path('M${x0} 122 C${x0} 136 120 138 120 168');--t:1.8s;--d:${(i * .3).toFixed(1)}s"/>`).join("");
    return `<div class="k-col hd1">
      <svg viewBox="0 0 460 262" class="k-svg" aria-label="Two panels. Language models: a cloud of text that already exists, recipes, code, law, news, pours through a funnel into a model: about 15 trillion tokens for Llama 3. Robots: the cloud is empty, there's no internet of hands, so a camera films a hand folding a towel and the footage piles up: Generalist went from 270,000 to 500,000 hours, and success on the same tasks rose from 64% to 99%.">
        <text x="14" y="18" font-size="13" class="t-strong">Text was already written. Hands weren’t.</text>
        <path d="M230 34 V232" class="hd-div"/>
        <text x="22" y="48" font-size="9.5" class="hd-k">LANGUAGE MODELS</text><text x="22" y="62" font-size="12" class="t-strong">Scrape what exists</text>
        <text x="246" y="48" font-size="9.5" class="hd-k">ROBOTS</text><text x="246" y="62" font-size="12" class="t-strong">Film what doesn’t</text>
        ${cloud(120, 96, "hd-cloud")}
        ${words}${drops}
        <path d="M84 150 H156 L128 176 V188 H112 V176 Z" class="hd-fun"/>
        <rect x="88" y="196" width="64" height="22" rx="5" class="hd-chip"/><text x="120" y="211" text-anchor="middle" font-size="10.5" class="t-strong">model</text>
        <text x="120" y="236" text-anchor="middle" font-size="10.5">~15 trillion tokens (Llama 3)</text>
        ${cloud(340, 96, "hd-cloud empty")}<text x="340" y="100" text-anchor="middle" font-size="10.5" class="hd-none">no internet of hands</text>
        <path d="M384 141 L300 128 L300 178 Z" class="hd-cone"/>
        <g class="hd-towel"><rect x="270" y="150" width="42" height="26" rx="2" class="hd-cloth"/><rect x="270" y="150" width="42" height="13" rx="2" class="hd-flap"/></g>
        <g class="hd-hand"><rect x="236" y="176" width="20" height="11" rx="3" class="hd-sleeve"/><rect x="252" y="174" width="16" height="14" rx="5"/><rect x="264" y="174" width="13" height="4" rx="2"/><rect x="264" y="179" width="14" height="4" rx="2"/><rect x="264" y="184" width="12" height="4" rx="2"/><rect x="256" y="168" width="10" height="5" rx="2.5" transform="rotate(-28 261 170)"/></g>
        <g class="hd-cam"><rect x="384" y="130" width="34" height="22" rx="4"/><path d="M384 136 L374 132 V150 L384 146" class="hd-lens"/><circle cx="392" cy="164" r="3" class="hd-rec"/><text x="398" y="167.5" font-size="9.5" class="hd-rect">REC</text></g>
        <text x="345" y="208" text-anchor="middle" font-size="17" class="hd-n" id="hdHrs">270,000 hours</text>
        <text x="345" y="221" text-anchor="middle" font-size="10">of robots doing real tasks (Generalist)</text>
        <rect x="248" y="232" width="194" height="12" rx="3" class="hd-tr"/><rect x="248" y="232" width="194" height="12" rx="3" class="hd-fill" id="hdFill" style="transform:scaleX(.64)"/>
        <path d="M${(248 + 194 * .64).toFixed(1)} 229 V247" class="hd-64"/>
        <text x="248" y="258" font-size="10">success on the same tasks</text><text x="442" y="258" text-anchor="end" font-size="10.5" font-weight="800" class="hd-pc" id="hdPc">64%</text>
      </svg>
    </div>${capLS("Schematic. Llama 3: Meta (over 15 trillion tokens). Hours and success rates: Generalist’s GEN-0 (Nov 2025) and GEN-1 (Apr 2026), via The Robot Report.", "Meta; Generalist; The Robot Report.")}`; },
  init: fr => {
    const h = fr.querySelector("#hdHrs"), fill = fr.querySelector("#hdFill"), pc = fr.querySelector("#hdPc");
    let t0 = 0, run = false;
    const show = p => { const e = 1 - Math.pow(1 - p, 3); h.textContent = fmt(270000 + 230000 * e) + " hours"; fill.style.transform = `scaleX(${(.64 + .35 * e).toFixed(3)})`; pc.textContent = Math.round(64 + 35 * e) + "%"; };
    K.onEnter(fr, () => { t0 = performance.now(); run = true; show(0); });
    K.raf(fr, (dt, now) => { if (!run) return; const p = Math.min(1, (now - t0 - 600) / 2600); if (p < 0) return; show(K.paused() ? 1 : p); if (p >= 1) run = false; });
    show(1);
  } };
const HD2 = {
  tele: ["Teleop", "<b>Teleoperation:</b> a person in VR drives the robot through the chore. Slow and costly, but it records exactly the motions a robot needs. 1X calls it Expert Mode."],
  video: ["Human video", "<b>Human video:</b> no robot needed, just a phone. Figure’s Index has paid creators $15 million and took in 30 minutes of video every second by August, with 373 different tasks in every 1,000 hours."],
  fleet: ["Robot fleet", "<b>Robot fleets:</b> real robots doing real work, all of it recorded. Generalist was adding 10,000 hours a week, and passed half a million hours by April."]
};
const person = (x, y, cls) => `<g class="${cls}" transform="translate(${x} ${y})"><circle cy="-34" r="9"/><path d="M-12 0 V-16 Q-12 -24 0 -24 Q12 -24 12 -16 V0 Z"/></g>`;
const arm = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-14" y="10" width="28" height="6" rx="2" class="hd2-tbl"/><g class="hd2-arm"><path d="M0 10 V-6 L14 -14" class="hd2-ln"/><circle cx="0" cy="-6" r="2.6" class="hd2-j"/><path d="M14 -14 l5 -3 M14 -14 l5 3" class="hd2-ln"/></g></g>`;
A["physical-2a"] = { html: () => `<div class="k-col hd2" data-t="tele">
      <div class="k-seg">${Object.entries(HD2).map(([k, v]) => `<button type="button" class="k-b" data-v="${k}">${v[0]}</button>`).join("")}</div>
      <svg viewBox="0 0 460 236" class="k-svg" aria-label="Three ways to record hands. Teleop: a person in a VR headset drives a robot through a chore, and each session becomes training data. Human video: people film their own chores on phones; Figure's Index takes in 30 minutes of video every second. Robot fleet: rows of robot arms working while everything is recorded; Generalist added 10,000 hours a week.">
        <g class="hd2-sc tele">
          ${person(80, 150, "hd2-p")}<rect x="70" y="111" width="20" height="8" rx="3" class="hd2-vr"/><rect x="58" y="136" width="8" height="12" rx="2" class="hd2-ctl"/><rect x="94" y="136" width="8" height="12" rx="2" class="hd2-ctl"/>
          <text x="80" y="172" text-anchor="middle" font-size="10.5">operator in VR</text>
          <path d="M106 112 C180 70 270 70 330 104" class="hd2-link"/><text x="218" y="70" text-anchor="middle" font-size="10.5" class="hd2-lt">Expert Mode</text>
          <rect x="290" y="146" width="100" height="10" class="hd2-tbl"/>${person(340, 146, "hd2-r")}<rect x="333" y="108" width="14" height="5" rx="2" class="hd2-visor"/><g class="hd2-plate"><path d="M350 128 L364 124" class="hd2-ln"/><ellipse cx="371" cy="122" rx="9" ry="2.5" class="hd2-dish"/></g>
          <g class="hd2-recg"><circle cx="392" cy="98" r="3"/><text x="398" y="101.5" font-size="10" font-weight="800">REC</text></g>
          <rect x="-5" y="-5" width="10" height="10" rx="2" class="k-flow hd2-cube" style="offset-path:path('M362 150 C364 180 390 196 412 204');--t:2.4s;--d:.6s"/>
        </g>
        <g class="hd2-sc video">
          ${[...Array(16)].map((_, i) => { const a = i / 16 * Math.PI * 2, x = 230 + 170 * Math.cos(a), y = 92 + 50 * Math.sin(a); return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})" class="hd2-ph"><rect x="-5" y="-8" width="10" height="16" rx="2"/><circle cx="0" cy="-4.4" r="1.3" class="hd2-dot" style="--d:${(i * .37 % 2).toFixed(2)}s"/></g>`; }).join("")}
          <rect x="168" y="104" width="124" height="10" rx="2" class="hd2-tbl"/>
          <g class="hd2-wipe"><rect x="196" y="93" width="26" height="11" rx="3" class="hd2-cloth"/><path d="M204 93 Q206 84 214 84" class="hd2-ln"/></g>
          <path d="M254 104 L264 82" class="hd2-ln"/><rect x="258" y="62" width="14" height="22" rx="2.5" class="hd2-phone"/><circle cx="265" cy="68" r="2" class="hd2-rec2"/>
          <text x="230" y="172" text-anchor="middle" font-size="11.5" class="t-strong">30 minutes of video every second</text>
          <text x="230" y="188" text-anchor="middle" font-size="10.5" id="hd2Live">Since you opened this: 0 hours of human work</text>
          <text x="230" y="206" text-anchor="middle" font-size="10">Every 1,000 hours: 373 tasks, 1,146 objects, 116 places</text>
        </g>
        <g class="hd2-sc fleet">
          ${[0, 1, 2].map(c => [0, 1].map(r => arm(130 + c * 100, 96 + r * 62)).join("")).join("")}
          <path d="M70 206 H390" class="hd2-belt"/>
          ${[0, 1, 2, 3, 4].map(k => `<rect x="-5" y="-5" width="10" height="10" rx="2" class="k-flow hd2-cube" style="offset-path:path('M90 200 H404');--t:3s;--d:${(k * .6).toFixed(1)}s"/>`).join("")}
          <text x="230" y="44" text-anchor="middle" font-size="11.5" class="t-strong">+10,000 hours a week</text>
        </g>
        <g class="hd2-bin"><path d="M404 196 V222 H444 V196" /><text x="424" y="234" text-anchor="middle" font-size="10">training data</text></g>
        <text x="16" y="230" font-size="10.5" class="hd2-rb" id="hd2Rb">records: the exact motions</text>
      </svg>
      ${sayStack("cf1-say", "hd2Say", Object.values(HD2).map(v => v[1]))}
    </div>${capLS("Schematic. Expert Mode: 1X. Index: Figure (Aug 2026); the live count runs at August’s upload rate. Fleet hours: Generalist.", "Schematic. 1X; Figure; Generalist.")}`,
  init: fr => {
    const col = fr.querySelector(".hd2"), say = fr.querySelector("#hd2Say"), live = fr.querySelector("#hd2Live"), rb = fr.querySelector("#hd2Rb");
    const RB = { tele: "records: the exact motions", video: "records: the variety", fleet: "records: scale, on real robots" };
    let auto = true, at = "tele", t0 = performance.now();
    const keys = Object.keys(HD2);
    const tabs = K.tabs(fr, ".k-b", t => { at = t; col.dataset.t = t; say.innerHTML = HD2[t][1]; rb.textContent = RB[t]; }, "tele");
    fr.querySelectorAll(".k-b").forEach(b => b.addEventListener("pointerdown", () => { auto = false; }));
    K.onEnter(fr, () => { auto = true; t0 = performance.now(); tabs(fr.querySelector('.k-b[data-v="tele"]')); });
    K.loop(fr, () => { if (auto) tabs(fr.querySelector(`.k-b[data-v="${keys[(keys.indexOf(at) + 1) % 3]}"]`)); }, 4200);
    K.raf(fr, (dt, now) => { if (at !== "video") return; const h = (now - t0) / 1000 * .5; live.textContent = `Since you opened this: ${h < 10 ? h.toFixed(1) : fmt(h)} hours of human work`; });
  } };
const PB3 = {
  early: ["Robotaxi, early", "1 : 1", "<b>Waymo’s early years:</b> a safety driver in every car. One person per vehicle, the same ratio as an ordinary taxi."],
  now: ["Robotaxi, 2026", "1 : 40", "<b>Waymo, 2026:</b> about 70 remote helpers on duty for a fleet of about 3,000, roughly one for every 40 cars. They advise cars that get stuck. They don’t drive them."],
  bot: ["Humanoid, 2026", "1 : 1", "<b>Humanoids, 2026:</b> back to one person per robot. NEO’s Expert Mode puts a 1X operator in VR behind it. The business works when this ratio falls the way Waymo’s did."]
};
A["physical-3a"] = { html: () => {
    const grid = [...Array(40)].map((_, i) => { const x = 178 + (i % 8) * 34, y = 58 + Math.floor(i / 8) * 30; return `<g class="pb3-u" data-i="${i}" transform="translate(${x} ${y})">${car("pb3-car")}<g class="pb3-q"><circle cx="9" cy="-12" r="5.5"/><text x="9" y="-9.2" text-anchor="middle" font-size="8" font-weight="900">?</text></g></g>`; }).join("");
    const links = [...Array(40)].map((_, i) => { const x = 178 + (i % 8) * 34, y = 58 + Math.floor(i / 8) * 30 - 3; return `<path d="M96 112 Q${(140 + x) / 2} ${(112 + y) / 2 - 8} ${x - 9} ${y}" class="pb3-l" data-i="${i}"/>`; }).join("");
    return `<div class="k-col pb3" data-m="now">
      <div class="k-seg">${Object.entries(PB3).map(([k, v]) => `<button type="button" class="k-b" data-v="${k}">${v[0]}</button>`).join("")}</div>
      <svg viewBox="0 0 460 236" class="k-svg" aria-label="How many machines one person looks after. Early robotaxis: one safety driver in one car, 1 to 1. Waymo in 2026: one remote helper for about 40 cars, and now and then a car shows a question mark and the helper's line lights up. Humanoids in 2026: one operator in VR for one robot, 1 to 1 again. Along the bottom, the fleet layer the robotaxi era built: remote assistance, monitoring, maintenance and insurance.">
        <text x="14" y="18" font-size="13" class="t-strong">One person, how many robots?</text>
        <text x="446" y="20" text-anchor="end" font-size="22" class="pb3-ratio" id="pb3Ratio">1 : 40</text>
        <g class="pb3-op"><circle cx="70" cy="96" r="10"/><path d="M54 140 V122 Q54 112 70 112 Q86 112 86 122 V140 Z"/><path d="M60 92 Q70 80 80 92" class="pb3-hs"/><rect x="58" y="92" width="24" height="8" rx="3" class="pb3-vr"/><rect x="46" y="140" width="48" height="6" rx="1.5" class="pb3-desk"/></g>
        <text x="70" y="162" text-anchor="middle" font-size="10.5" id="pb3Who">remote helper</text>
        <g class="pb3-sc now">${links}${grid}</g>
        <g class="pb3-sc early"><path d="M280 128 H360" class="pb3-road"/><g transform="translate(310 112) scale(4.2)">${car("pb3-car big")}</g><g class="pb3-drv"><circle cx="318" cy="88" r="5"/><path d="M312 100 Q312 94 318 94 Q324 94 324 100"/></g><text x="310" y="152" text-anchor="middle" font-size="10.5">safety driver in the car</text></g>
        <g class="pb3-sc bot"><path d="M96 112 C180 70 250 70 300 92" class="pb3-thick"/><g transform="translate(312 140) scale(3.4)">${humanoid("pb3-bot")}</g><text x="312" y="162" text-anchor="middle" font-size="10.5">one robot</text></g>
        <text x="14" y="196" font-size="9.5" class="pb3-k">THE FLEET LAYER TO BACK</text>
        ${["remote assistance", "monitoring", "maintenance", "insurance"].map((t, i) => { const x = [14, 128, 214, 310][i], w = [106, 78, 88, 72][i]; return `<rect x="${x}" y="204" width="${w}" height="20" rx="10" class="pb3-chip" style="--d:${(i * .12).toFixed(2)}s"/><text x="${x + w / 2}" y="217.5" text-anchor="middle" font-size="10.5" class="pb3-ct">${t}</text>`; }).join("")}
      </svg>
      ${sayStack("cf1-say", "pb3Say", Object.values(PB3).map(v => v[2]))}
    </div>${capLS("Ratio worked out from TechCrunch’s figures: about 70 remote assistance agents on duty and a fleet of about 3,000 (Feb 2026). Expert Mode: 1X.", "TechCrunch; 1X.")}`; },
  init: fr => {
    const col = fr.querySelector(".pb3"), say = fr.querySelector("#pb3Say");
    const WHO = { early: "nobody remote", now: "remote helper", bot: "operator in VR" };
    let auto = true, m = "now";
    const keys = Object.keys(PB3);
    const tabs = K.tabs(fr, ".k-b", v => { m = v; col.dataset.m = v; fr.querySelector("#pb3Ratio").textContent = PB3[v][1]; say.innerHTML = PB3[v][2]; fr.querySelector("#pb3Who").textContent = WHO[v]; }, "now");
    fr.querySelectorAll(".k-b").forEach(b => b.addEventListener("pointerdown", () => { auto = false; }));
    K.onEnter(fr, () => { auto = true; tabs(fr.querySelector('.k-b[data-v="early"]')); });
    let tick = 0;
    K.loop(fr, () => {
      tick++;
      if (m === "now") { const i = (tick * 17 + 5) % 40; fr.querySelectorAll(".pb3-u,.pb3-l").forEach(e => e.classList.toggle("ask", +e.dataset.i === i)); }
      if (auto && tick % 5 === 0) tabs(fr.querySelector(`.k-b[data-v="${keys[(keys.indexOf(m) + 1) % 3]}"]`));
    }, 900);
  } };
})();
(() => {
const A = window.AX;
const sayStack = (cls, id, all) => `<div class="k-stack">${all.map(t => `<p class="${cls} k-ghost" aria-hidden="true">${t}</p>`).join("")}<p class="${cls}" id="${id}"></p></div>`;
const capLS = (l, s) => `<p class="cap"><span class="cap-l">${l}</span><span class="cap-s">${s}</span></p>`;
const autoTabs = (fr, keys, set, ms) => {
  let auto = true, at = keys[0];
  const tabs = K.tabs(fr, ".k-b", v => { at = v; set(v); }, keys[0]);
  fr.querySelectorAll(".k-b").forEach(b => b.addEventListener("pointerdown", () => { auto = false; }));
  K.onEnter(fr, () => { auto = true; tabs(fr.querySelector(`.k-b[data-v="${keys[0]}"]`)); });
  K.loop(fr, () => { if (auto) tabs(fr.querySelector(`.k-b[data-v="${keys[(keys.indexOf(at) + 1) % keys.length]}"]`)); }, ms);
};
const FIELD = [["CrowdStrike", 83.4, "use", "lock"], ["Twilio", 73.8, "use", ""], ["Snowflake", 73.1, "use", "ledger"], ["Datadog", 53.9, "use", ""],
  ["Atlassian", 20.1, "seat", ""], ["Salesforce", 4.3, "seat", "ledger"], ["HubSpot", -33.3, "seat", ""], ["Figma", -35.1, "seat", ""], ["monday.com", -35.5, "seat", ""]];
const LK1 = {
  pair: "<b>Same growth:</b> Twilio and monday.com both grew revenue 22% in the June quarter. Twilio bills by use and was up 74% for the year by early September. monday.com bills per seat and was down 36%.",
  field: "<b>The whole field:</b> every company billed by use or by what it protects was up more than 50%. Three seat-billed apps lost about a third, Atlassian clawed back to +20%, and Salesforce, the biggest ledger, was up 4%."
};
A["ledger-1a"] = { html: () => {
    const Z = 232, U = 2.3;
    const rows = (list, y0) => list.map(([n, v, kind, tag], i) => {
      const y = y0 + i * 16, cells = Math.max(1, Math.round(Math.abs(v) / 4)), neg = v < 0;
      const bar = [...Array(cells)].map((_, k) => `<rect x="${(neg ? Z - (k + 1) * 4 * U : Z + k * 4 * U + 1).toFixed(1)}" y="${y - 8}" width="${(4 * U - 1.4).toFixed(1)}" height="10" rx="1.5" class="lk1-c ${kind}" style="--d:${(k * .025 + i * .06).toFixed(3)}s"/>`).join("");
      const end = neg ? Z - cells * 4 * U - 6 : Z + cells * 4 * U + 6;
      return `<text x="16" y="${y + 1}" font-size="10.5" class="lk1-n">${n}</text>${tag ? `<text x="${n.length * 5.2 + 22}" y="${y + 1}" font-size="9" class="lk1-tag ${tag}">${tag.toUpperCase()}</text>` : ""}${bar}<text x="${end.toFixed(1)}" y="${y + 1}" font-size="10.5" text-anchor="${neg ? "end" : "start"}" class="lk1-v ${kind}">${v > 0 ? "+" : "−"}${Math.abs(v).toFixed(0)}%</text>`;
    }).join("");
    const box = (name, cls) => `<g class="lk1-box ${cls}"><rect x="-31" y="-14" width="62" height="28" rx="3"/><text y="-2" text-anchor="middle" font-size="10" class="lk1-bn">${name}</text><text y="9" text-anchor="middle" font-size="9" class="lk1-bg">grew 22%</text></g>`;
    return `<div class="k-col lk1" data-t="pair">
      <div class="k-seg"><button type="button" class="k-b" data-v="pair">Same growth</button><button type="button" class="k-b" data-v="field">The whole field</button></div>
      <svg viewBox="0 0 460 236" class="k-svg" aria-label="Two views of 2026's software split. Same growth: Twilio and monday.com, both growing 22%, ride a belt into a scanner that reads how each bills. Twilio, billed by use, rises to plus 74%; monday.com, billed per seat, drops through a trapdoor to minus 36%. The whole field: bars of die cells for nine companies' 2026 stock moves to early September. Billed by use or by what it protects: CrowdStrike plus 83%, Twilio plus 74%, Snowflake plus 73%, Datadog plus 54%. Billed per seat: Atlassian plus 20%, Salesforce plus 4%, HubSpot minus 33%, Figma minus 35%, monday.com minus 36%.">
        <g class="lk1-sc pair">
          <text x="14" y="18" font-size="13" class="t-strong">Same growth. 109 points apart.</text>
          <text x="14" y="33" font-size="10.5">Both grew revenue 22% in the June quarter. The scanner reads how each one bills.</text>
          <rect x="18" y="129" width="190" height="8" rx="4" class="lk1-belt"/><path d="M22 133 H204" class="lk1-roll"/>
          <path d="M206 116 C240 116 262 72 300 72 H318" class="lk1-rail up"/><path d="M206 116 C240 116 262 170 300 170 H318" class="lk1-rail dn"/>
          <g class="lk1-scan"><path d="M206 62 V102" class="lk1-beam a"/><path d="M206 62 V102" class="lk1-beam b"/><circle cx="206" cy="58" r="8" class="lk1-pr"/><path d="M193 58H197M215 58H219M206 45V49" class="lk1-pt"/><circle cx="206" cy="58" r="2.2" class="lk1-pd"/>
            <text x="222" y="49" font-size="9.5" class="lk1-read a">billed per use</text><text x="222" y="49" font-size="9.5" class="lk1-read b">billed per seat</text></g>
          <g class="lk1-mv a" style="offset-path:path('M44 116 H206 C240 116 262 72 290 72')">${box("Twilio", "a")}</g>
          <g class="lk1-mv b" style="offset-path:path('M44 116 H206 C240 116 262 170 290 170')">${box("monday.com", "b")}</g>
          <rect x="322" y="50" width="124" height="46" rx="3" class="lk1-dock a"/><text x="332" y="64" font-size="10" class="lk1-dk">Twilio · billed per use</text><text x="436" y="88" text-anchor="end" font-size="21" class="lk1-big a">+74%</text>
          <rect x="322" y="148" width="124" height="46" rx="3" class="lk1-dock b"/><text x="332" y="162" font-size="10" class="lk1-dk">monday.com · per seat</text><text x="436" y="186" text-anchor="end" font-size="21" class="lk1-big b">−36%</text>
          <text x="14" y="224" font-size="10.5" class="lk1-foot">Growth didn’t sort them. The billing unit did.</text>
        </g>
        <g class="lk1-sc field">
          <text x="14" y="18" font-size="13" class="t-strong">The billing unit sorted them</text>
          <text x="14" y="33" font-size="10.5">Stock move in 2026, to early September. Each cell is about 4 points.</text>
          <path d="M${Z} 44 V226" class="lk1-zero"/><text x="${Z}" y="232" text-anchor="middle" font-size="9" class="lk1-z0">0</text>
          <text x="16" y="52" font-size="9.5" class="lk1-k use">BILLED BY USE, OR BY WHAT IT PROTECTS</text>${rows(FIELD.slice(0, 4), 66)}
          <text x="16" y="138" font-size="9.5" class="lk1-k seat">BILLED PER SEAT</text>${rows(FIELD.slice(4), 152)}
        </g>
      </svg>
      ${sayStack("cf1-say", "lk1Say", Object.values(LK1))}
    </div>${capLS("Year-to-date stock moves through the Sept 2–3, 2026 closes, and the billing-unit grouping, from SaaStr. Cells rounded to 4 points; labels are exact.", "SaaStr, through early September 2026.")}`; },
  init: fr => {
    const col = fr.querySelector(".lk1"), say = fr.querySelector("#lk1Say");
    autoTabs(fr, ["pair", "field"], v => { col.dataset.t = v; say.innerHTML = LK1[v]; }, 6400);
  } };
const LK2 = {
  y25: [82, 0, "2025", "<b>2025:</b> CyberArk counted 82 machine identities for every human: service accounts, API keys, bots and the first AI agents."],
  y26: [109, 0, "2026", "<b>2026:</b> Palo Alto Networks counts 109. Each is a login that can be stolen. A screen still bills for the one human; a lock guards all 110."],
  next: [109, 124, "Next year?", "<b>Next year?</b> Companies expect machine identities to grow 77% and people 56%. If both happen, that’s about 124 keys per person, every one of them for the lock to guard."]
};
A["ledger-2a"] = { html: () => {
    const cell = (i) => { const x = 118 + (i % 18) * 18, y = 54 + Math.floor(i / 18) * 18; return `<g transform="translate(${x} ${y})"><g class="lk2-k" data-i="${i}" style="--d:${(i * .008).toFixed(3)}s"><rect width="14" height="14" rx="2.5"/><circle cx="7" cy="5.6" r="2.1" class="lk2-h"/><rect x="6" y="6.8" width="2" height="4.4" class="lk2-h"/></g></g>`; };
    return `<div class="k-col lk2" data-s="y26">
      <div class="k-seg">${Object.entries(LK2).map(([k, v]) => `<button type="button" class="k-b" data-v="${k}">${v[2]}</button>`).join("")}</div>
      <svg viewBox="0 0 460 236" class="k-svg" aria-label="One person and the keys that come with them. A grid of key cells counts machine identities per human: 82 in 2025, 109 in 2026, and about 124 next year if machine identities grow 77% and people 56%. A screen bills for one seat; a lock guards every identity.">
        <text x="14" y="18" font-size="13" class="t-strong">One person, 109 keys</text>
        <text x="14" y="33" font-size="10.5">Machine identities, including AI agents, for every human in the average company</text>
        <g class="lk2-who"><circle cx="58" cy="86" r="13"/><path d="M38 132 V114 Q38 102 58 102 Q78 102 78 114 V132 Z"/><rect x="51" y="110" width="14" height="10" rx="2" class="lk2-badge"/></g>
        <text x="58" y="150" text-anchor="middle" font-size="10.5">1 person</text>
        <text x="58" y="186" text-anchor="middle" font-size="30" class="lk2-n" id="lk2N">109</text>
        <text x="58" y="200" text-anchor="middle" font-size="10">keys per person</text>
        <g class="lk2-grid">${[...Array(126)].map((_, i) => cell(i)).join("")}</g>
        <text x="118" y="198" font-size="10.5">A screen bills for</text><rect x="210" y="189" width="11" height="11" rx="2" class="lk2-seat"/><text x="227" y="198" font-size="10.5" class="lk2-sv">1 seat</text>
        <text x="118" y="216" font-size="10.5">A lock guards</text><text x="194" y="216" font-size="10.5" class="lk2-lv" id="lk2L">all 110 identities</text>
      </svg>
      ${sayStack("cf1-say", "lk2Say", Object.values(LK2).map(v => v[3]))}
    </div>${capLS("Palo Alto Networks’ 2026 Identity Security Landscape (109, and the growth companies expect, via Help Net Security); CyberArk’s 2025 survey via VentureBeat (82). Next year is my arithmetic from those expectations.", "Palo Alto Networks; CyberArk; my arithmetic.")}`; },
  init: fr => {
    const col = fr.querySelector(".lk2"), say = fr.querySelector("#lk2Say"), keys = [...fr.querySelectorAll(".lk2-k")];
    autoTabs(fr, Object.keys(LK2), v => {
      const [on, ghost] = LK2[v];
      col.dataset.s = v; say.innerHTML = LK2[v][3];
      keys.forEach((k, i) => { k.classList.toggle("on", i < on); k.classList.toggle("ghost", i >= on && i < ghost); });
      fr.querySelector("#lk2N").textContent = ghost ? "~" + ghost : on;
      fr.querySelector("#lk2L").textContent = `all ${ghost ? "~" + (ghost + 1) : on + 1} identities`;
    }, 4200);
  } };
const LK3 = {
  buy: ["Ledgers buy locks", "<b>Ledgers buy locks:</b> ServiceNow, which keeps IT and service records for big companies, bought Veza, which maps who and what can reach each system, then Armis for about $7.75 billion. Each cell is $1 billion."],
  keys: ["Locks buy keys", "<b>Locks buy keys:</b> Palo Alto Networks paid $25 billion for CyberArk to secure every identity, human, machine and agent. Google paid $32 billion for Wiz. Each cell is $1 billion."],
  gate: ["Ledgers build gates", "<b>Ledgers build gates:</b> in 2025 Salesforce changed Slack’s terms so outside AI tools like Glean can’t store or index its messages. My read: the record becomes a toll road."]
};
A["ledger-3a"] = { html: () => {
    const cells = (n, x0, y0, cls) => [...Array(n)].map((_, i) => `<rect x="${x0 + (i % 8) * 8}" y="${y0 - Math.floor(i / 8) * 8}" width="6.4" height="6.4" rx="1.2" class="lk3-c ${cls}" style="--d:${(i * .02).toFixed(2)}s"/>`).join("");
    const bolts = [...Array(10)].map((_, i) => { const a = i / 10 * Math.PI * 2 - Math.PI / 2, x = 344 + 54 * Math.cos(a), y = 108 + 54 * Math.sin(a); return `<rect x="-5" y="-3" width="10" height="6" rx="1.5" class="lk3-bolt" style="--d:${(i * .09).toFixed(2)}s" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a * 180 / Math.PI).toFixed(0)})"/>`; }).join("");
    const page = (x, flip) => `<path d="M${x} 66 Q${x + (flip ? -30 : 30)} 60 ${x + (flip ? -56 : 56)} 66 V156 Q${x + (flip ? -30 : 30)} 150 ${x} 156 Z" class="lk3-pg"/>${[0, 1, 2, 3, 4, 5].map(r => [0, 1, 2, 3].map(c => `<rect x="${(flip ? x - 50 + c * 11 : x + 6 + c * 11)}" y="${76 + r * 12}" width="8" height="7" rx="1" class="lk3-rc"/>`).join("")).join("")}`;
    return `<div class="k-col lk3" data-t="buy">
      <div class="k-seg">${Object.entries(LK3).map(([k, v]) => `<button type="button" class="k-b" data-v="${k}">${v[0]}</button>`).join("")}</div>
      <svg viewBox="0 0 460 246" class="k-svg" aria-label="The ledger and the lock are merging. On the left, the ledger, an open book of record cells; on the right, the lock, a vault door ringed with bolts. Ledgers buy locks: ServiceNow bought Veza and then Armis for about $7.75 billion, shown as 8 cells of $1 billion flowing into the ledger. Locks buy keys: Palo Alto Networks paid $25 billion for CyberArk and Google $32 billion for Wiz, and the vault's bolts light up. Ledgers build gates: Salesforce's 2025 Slack terms drop a gate in front of the ledger and an outside AI tool bounces off.">
        <text x="14" y="18" font-size="13" class="t-strong">The ledger and the lock are merging</text>
        <text x="124" y="52" text-anchor="middle" font-size="9.5" class="lk3-k l">THE LEDGER</text><text x="344" y="34" text-anchor="middle" font-size="9.5" class="lk3-k k">THE LOCK</text>
        <g class="lk3-book">${page(124, true)}${page(124, false)}<path d="M124 66 V156" class="lk3-spine"/></g>
        <text x="124" y="174" text-anchor="middle" font-size="10" class="lk3-who" id="lk3L">ServiceNow</text>
        <path d="M184 110 H282" class="lk3-link"/><path d="M190 110 l8 -5 v10 Z" class="lk3-head"/>
        <g class="lk3-door"><circle cx="344" cy="108" r="62" class="lk3-ring"/><circle cx="344" cy="108" r="46" class="lk3-face"/>${bolts}
          <g class="lk3-dial"><circle cx="344" cy="108" r="16" class="lk3-dl"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M344 92 V97" class="lk3-tick" transform="rotate(${i * 60} 344 108)"/>`).join("")}<path d="M344 108 V96" class="lk3-hand"/></g></g>
        <text x="344" y="186" text-anchor="middle" font-size="10" class="lk3-who" id="lk3R">identity, cloud, runtime</text>
        <g class="lk3-gate"><path d="M44 60 V160" class="lk3-post"/><g class="lk3-bar"><rect x="36" y="58" width="16" height="104" rx="2"/>${[0, 1, 2, 3, 4].map(i => `<path d="M36 ${66 + i * 20} l16 10" class="lk3-stripe"/>`).join("")}</g></g>
        <g class="lk3-bot"><circle cx="18" cy="104" r="6"/><rect x="11" y="112" width="14" height="14" rx="3"/><text x="18" y="140" text-anchor="middle" font-size="9" class="lk3-bt">Glean</text></g>
        <g class="lk3-deal buy"><text x="184" y="204" font-size="10" class="lk3-dt">Veza · access map · Mar 2026</text><text x="184" y="220" font-size="10" class="lk3-dt">Armis · $7.75B · Apr 2026</text>${cells(8, 184, 228, "l")}</g>
        <g class="lk3-deal keys">${cells(25, 14, 228, "k")}<text x="14" y="198" font-size="10" class="lk3-dt">CyberArk · $25B · Feb 2026</text>${cells(32, 236, 228, "k")}<text x="236" y="198" font-size="10" class="lk3-dt">Wiz · $32B · Mar 2026</text><text x="88" y="236" font-size="9.5" class="lk3-by">Palo Alto</text><text x="310" y="236" font-size="9.5" class="lk3-by">Google</text></g>
        <g class="lk3-deal gate"><text x="14" y="214" font-size="10.5" class="lk3-dt">Salesforce · Slack terms · 2025</text><text x="14" y="230" font-size="10" class="lk3-by">outside AI can’t store or index messages</text></g>
      </svg>
      ${sayStack("cf1-say", "lk3Say", Object.values(LK3).map(v => v[1]))}
    </div>${capLS("Schematic. Deals: SecurityBrief (Armis, after Veza), ITPro (CyberArk), SecurityWeek (Wiz). Slack’s terms: Reuters via Yahoo Finance. Each cell is $1 billion; Veza’s price wasn’t disclosed.", "SecurityBrief; ITPro; SecurityWeek; Reuters.")}`; },
  init: fr => {
    const col = fr.querySelector(".lk3"), say = fr.querySelector("#lk3Say");
    const L = { buy: "ServiceNow", keys: "", gate: "Salesforce · Slack" }, R = { buy: "Veza, Armis", keys: "Palo Alto · Google", gate: "identity, cloud, runtime" };
    autoTabs(fr, Object.keys(LK3), v => { col.dataset.t = v; say.innerHTML = LK3[v][1]; fr.querySelector("#lk3L").textContent = L[v]; fr.querySelector("#lk3R").textContent = R[v]; }, 4600);
  } };
})();
(() => {
const A = window.AX;
const capLS = (l, s) => `<p class="cap"><span class="cap-l">${l}</span><span class="cap-s">${s}</span></p>`;
const fmt = (v, d = 0) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
A["asic-1a"] = { html: () => {
    const G = 12, P = 9, X0 = 288, Y0 = 92;
    const grid = [...Array(G * G)].map((_, k) => { const r = Math.floor(k / G), c = k % G; return `<rect x="${X0 + c * P}" y="${Y0 + r * P}" width="7" height="7" rx="1.3" class="a1-g" style="--d:${((r + c) * .07).toFixed(2)}s"/>`; }).join("");
    const packets = [0, 1, 2, 3].map(i => `<circle r="3" class="a1-pk" style="offset-path:path('M120 76 V140');animation-delay:-${(i * .2).toFixed(1)}s"/>`).join("");
    return `<div class="k-col a1">
      <svg viewBox="0 0 460 248" class="k-svg" aria-label="Same work, two energy bills. Two designs each do 1,000 multiplies. On the left, every multiply fetches its number from memory, a 640-picojoule trip for a 3.7-picojoule multiply, so packets shuttle nonstop and the energy gauge fills to about 644 nanojoules. On the right, a systolic grid reads each number once and passes it from cell to cell in a diagonal heartbeat; the same 1,000 multiplies cost about 6.2 nanojoules, about 100 times less.">
        <text x="14" y="18" font-size="13" class="t-strong">Same work, two energy bills</text>
        <text x="14" y="33" font-size="10.5">Each side does the same multiplies. Only the trips to memory differ.</text>
        <text x="446" y="33" text-anchor="end" font-size="10.5" class="a1-n">multiplies done: <tspan id="a1N">0</tspan></text>
        <text x="30" y="52" font-size="9.5" class="a-k">FETCH IT EVERY TIME</text><text x="246" y="52" font-size="9.5" class="a-k">PASS IT ALONG: A SYSTOLIC GRID</text>
        <rect x="30" y="58" width="180" height="18" rx="3" class="a1-dram"/><text x="40" y="71" font-size="9.5" class="a1-dt">DRAM · 640 pJ a trip</text>
        <rect x="246" y="58" width="190" height="18" rx="3" class="a1-dram"/><text x="256" y="71" font-size="9.5" class="a1-dt">DRAM · read once</text>
        <path d="M120 76 V140" class="a1-pipe hot"/>${packets}
        <rect x="104" y="140" width="32" height="32" rx="4" class="a1-mac"/><text x="120" y="160" text-anchor="middle" font-size="12" class="a1-x">×</text>
        <text x="120" y="188" text-anchor="middle" font-size="9.5" class="a-dim">one multiplier, one trip each time</text>
        <path d="M292 76 V92" class="a1-pipe"/><circle r="3" class="a1-pk slow" style="offset-path:path('M292 76 V95')"/>
        ${grid}
        <path d="M398 120 h10 l4 -9 l5 18 l4 -12 l3 3 h22" class="a1-ekg"/><text x="402" y="146" font-size="8.5" class="a-dim">each number</text><text x="402" y="157" font-size="8.5" class="a-dim">is reused</text><text x="402" y="168" font-size="8.5" class="a-dim">cell to cell</text>
        <text x="30" y="214" font-size="20" class="a1-e hot" id="a1L">0 nJ</text><text x="246" y="214" font-size="20" class="a1-e" id="a1R">0 nJ</text>
        <rect x="30" y="222" width="180" height="9" rx="4.5" class="a1-tr"/><rect x="30" y="222" width="0" height="9" rx="4.5" class="a1-fl hot" id="a1GL"/>
        <rect x="246" y="222" width="190" height="9" rx="4.5" class="a1-tr"/><rect x="246" y="222" width="0" height="9" rx="4.5" class="a1-fl" id="a1GR"/>
        <text x="446" y="244" text-anchor="end" font-size="10" class="a1-v" id="a1V"></text>
      </svg>
      <p class="cf1-say">The multiply is the cheap part: in Mark Horowitz’s energy table, fetching a number from DRAM costs about 170 times as much. Google’s first TPU was built around a systolic grid of 65,536 multipliers, where each number is read once and passed along a row of 256, so the trip is shared and the math becomes most of the bill.</p>
    </div>${capLS("Energy per operation from Mark Horowitz’s 45 nm table (ISSCC 2014). Right side assumes each read is shared across 256 multiplies, as in the first TPU’s rows (Jouppi et al., 2017). Grid drawn 12 × 12. GPUs reuse data too, through caches and tensor cores.", "Horowitz, ISSCC 2014; Jouppi et al., 2017.")}`; },
  init: fr => {
    const N = fr.querySelector("#a1N"), L = fr.querySelector("#a1L"), R = fr.querySelector("#a1R"), GL = fr.querySelector("#a1GL"), GR = fr.querySelector("#a1GR"), V = fr.querySelector("#a1V");
    let t = 0;
    const show = n => {
      N.textContent = fmt(n); L.textContent = fmt(n * .6437, 1) + " nJ"; R.textContent = fmt(n * .0062, 1) + " nJ";
      GL.setAttribute("width", (180 * n / 1000).toFixed(1)); GR.setAttribute("width", (190 * n * .0062 / 643.7).toFixed(2));
      V.textContent = n >= 1000 ? "about 100× less energy for the same work" : "";
    };
    K.onEnter(fr, () => { t = 0; show(0); });
    K.raf(fr, dt => { t = Math.max(0, t + dt); const n = Math.min(1000, Math.round(t / 6000 * 1000)); show(n); if (t > 9000) t = 0; });
    show(1000);
  } };
const rnd = (() => { let x = 7; return () => (x = (x * 9301 + 49297) % 233280) / 233280; })();
const LINES = [...Array(6)].map(() => { const w = []; let x = 0; while (x < 252) { const b = 10 + Math.round(rnd() * 22); if (x + b > 262) break; w.push([x, b]); x += b + 4; } return w; });
A["asic-2a"] = { html: () => {
    let k = 0;
    const term = (y, label, cls) => `<g class="a2-t ${cls}"><rect x="14" y="${y}" width="286" height="88" rx="5" class="a2-win"/><path d="M14 ${y + 15} H300" class="a2-bar"/>${[0, 1, 2].map(i => `<circle cx="${24 + i * 8}" cy="${y + 7.5}" r="2.4" class="a2-dot"/>`).join("")}<text x="52" y="${y + 11}" font-size="9" class="a2-lb">${label}</text><text x="292" y="${y + 11}" text-anchor="end" font-size="9.5" class="a2-tm" id="a2T${cls}">0.00 s</text>` +
      LINES.map((ln, r) => ln.map(([x, w]) => `<rect x="${24 + x}" y="${y + 24 + r * 10.5}" width="${w}" height="6" rx="3" class="a2-w" data-k="${k++}"/>`).join("")).join("") + `</g>`;
    const total = LINES.reduce((s, l) => s + l.length, 0);
    const t1 = term(44, "Groq-based LPX · 3,431 tokens a second", "a"); k = 0;
    const t2 = term(142, "Next-fastest public endpoint · 870 tokens a second", "b");
    const tiles = [...Array(16)].map((_, i) => { const r = Math.floor(i / 4), c = i % 4; return `<rect x="${322 + c * 12}" y="${66 + r * 12}" width="10" height="10" rx="1.4" class="${(r + c) % 2 ? "a2-alu" : "a2-sram"}"/>`; }).join("");
    const stack = x => [0, 1, 2, 3].map(i => `<rect x="${x}" y="${156 + i * 9}" width="12" height="7" rx="1.2" class="a2-hbm"/>`).join("");
    return `<div class="k-col a2" data-total="${total}">
      <svg viewBox="0 0 460 248" class="k-svg" aria-label="Same answer, four times sooner. Two terminals write the same 1,000-word answer, about 1,330 tokens, slowed four times. The Groq-based LPX, at 3,431 tokens a second, finishes in about 0.4 seconds; the next-fastest public endpoint, at 870 tokens a second, takes about 1.5. Beside them, why: Groq's chip keeps the model's weights in SRAM on the chip, about 156 terabytes a second each, while a Rubin GPU reads them from HBM beside the chip at up to 22. The catch: SRAM is tiny, so it takes about 62 chips to hold one 31-billion-parameter model.">
        <text x="14" y="18" font-size="13" class="t-strong">Same answer, four times sooner</text>
        <text x="14" y="33" font-size="10.5">A 1,000-word answer from Gemma 4 31B, slowed 4×</text>
        ${t1}${t2}
        <text x="316" y="52" font-size="9.5" class="a-k">WHY: WHERE WEIGHTS LIVE</text>
        <rect x="316" y="60" width="54" height="54" rx="4" class="a2-die"/>${tiles}
        <text x="378" y="78" font-size="9.5" class="a2-hl">SRAM on the chip</text><text x="378" y="92" font-size="16" class="a2-big a">~156 TB/s</text><text x="378" y="105" font-size="8.5" class="a-dim">per Groq LP30</text>
        <rect x="330" y="152" width="28" height="36" rx="3" class="a2-die"/>${stack(316)}${stack(361)}
        <text x="382" y="160" font-size="9.5" class="a2-hl b">HBM beside it</text><text x="382" y="174" font-size="16" class="a2-big b">22 TB/s</text><text x="382" y="187" font-size="8.5" class="a-dim">per Rubin GPU</text>
        <text x="316" y="216" font-size="9" class="a-dim">The catch: SRAM is tiny. About</text><text x="316" y="228" font-size="9" class="a-dim">62 LP30s hold one 31B model.</text>
      </svg>
      <p class="cf1-say">Nvidia paid a reported $20 billion to license Groq’s technology and hire its founder, Jonathan Ross, who helped start Google’s TPU program. Its Groq-based rack answers about four times faster than the next-fastest public endpoint, because the model’s weights sit on the chip instead of beside it.</p>
    </div>${capLS("Speeds: Artificial Analysis, via Tom’s Hardware; the LPX ran on a private pre-release endpoint, so not like-for-like. Rubin: up to 22 TB/s of HBM4 (Bizon). LP30: about 0.5 GB of SRAM; 40 PB/s across a 256-chip rack, divided per chip. About 0.75 words a token.", "Artificial Analysis; Tom’s Hardware; Bizon.")}`; },
  init: fr => {
    const col = fr.querySelector(".a2"), total = +col.dataset.total;
    const wa = [...fr.querySelectorAll(".a2-t.a .a2-w")], wb = [...fr.querySelectorAll(".a2-t.b .a2-w")];
    const ta = fr.querySelector("#a2Ta"), tb = fr.querySelector("#a2Tb");
    let t = 0, na = -1, nb = -1;
    const set = (ws, n, prev) => { if (n === prev) return n; ws.forEach((w, i) => w.classList.toggle("on", i < n)); return n; };
    const show = ms => {
      const fa = Math.min(1, ms / 1552), fb = Math.min(1, ms / 6115);
      na = set(wa, Math.round(fa * total), na); nb = set(wb, Math.round(fb * total), nb);
      ta.textContent = (fa * .388).toFixed(2) + " s"; tb.textContent = (fb * 1.529).toFixed(2) + " s";
      ta.classList.toggle("done", fa >= 1); tb.classList.toggle("done", fb >= 1);
    };
    K.onEnter(fr, () => { t = 0; show(0); });
    K.raf(fr, dt => { t = Math.max(0, t + dt); show(t); if (t > 8600) t = 0; });
    show(7000);
  } };
const CX = 128, CY = 141, M = m => (m * 10 - 90) * Math.PI / 180, PT = (r, m) => [CX + r * Math.cos(M(m)), CY + r * Math.sin(M(m))];
const arc = (r, m0, m1) => { const [x0, y0] = PT(r, m0), [x1, y1] = PT(r, m1); return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 ${m1 - m0 > 18 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`; };
A["asic-3a"] = { html: () => {
    const ticks = [...Array(36)].map((_, m) => { const [x0, y0] = PT(82, m), [x1, y1] = PT(m % 6 ? 85.5 : 89, m); return `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)}" class="a3-tk"/>`; }).join("");
    const nums = [[0, "0"], [6, "6"], [12, "12"], [18, "18"], [24, "24"], [30, "30"]].map(([m, l]) => { const [x, y] = PT(98, m); return `<text x="${x.toFixed(1)}" y="${(y + 3.5).toFixed(1)}" text-anchor="middle" font-size="9" class="a-dim">${l}</text>`; }).join("");
    const gens = [[0, 6, "300"], [6, 12, "400"], [12, 18, "450"], [18, 24, "500"]].map(([a, b, l], i) => { const [x, y] = PT(44, b - .4), [lx, ly] = PT(32, b - 1.4); return `<path d="${arc(44, a + .4, b - .4)}" class="a3-arc m" pathLength="1" style="--d:${(2.2 + i * .45).toFixed(2)}s"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" class="a3-gd" style="--d:${(2.6 + i * .45).toFixed(2)}s"/><text x="${lx.toFixed(1)}" y="${(ly + 3).toFixed(1)}" text-anchor="middle" font-size="8" class="a3-gl" style="--d:${(2.6 + i * .45).toFixed(2)}s">${l}</text>`; }).join("");
    return `<div class="k-col a3">
      <svg viewBox="0 0 460 248" class="k-svg" aria-label="The wafer clock: months from first design to tape-out, drawn on a wafer with 36 months around the rim. A typical leading-edge chip sweeps 24 to 36 months. OpenAI's Jalapeño swept 9. Meta's MTIA ships a new generation about every six months: 300, 400, 450 and 500 within 24. The fee: about $725 million a design, about 1.8% of the $40 billion of chips that go into one gigawatt.">
        <defs><pattern id="a3P" width="9" height="9" patternUnits="userSpaceOnUse"><rect x=".8" y=".8" width="7.4" height="7.4" rx="1" class="a3-die"/></pattern><clipPath id="a3C"><circle cx="${CX}" cy="${CY}" r="78"/></clipPath></defs>
        <text x="14" y="18" font-size="13" class="t-strong">The catch was the calendar. AI is shrinking it.</text>
        <text x="14" y="33" font-size="10.5">Months from first design to tape-out, around a wafer</text>
        <circle cx="${CX}" cy="${CY}" r="80" class="a3-waf"/><rect x="${CX - 82}" y="${CY - 82}" width="164" height="164" fill="url(#a3P)" clip-path="url(#a3C)" opacity=".55"/>
        <circle cx="${CX}" cy="${CY + 80}" r="4.4" class="a3-notch"/>
        ${ticks}${nums}
        <path d="${arc(70, 0, 24)}" class="a3-arc t" pathLength="1" style="--d:.2s"/><path d="${arc(70, 24, 36 - .01)}" class="a3-arc t dash" pathLength="1" style="--d:1.2s"/>
        <path d="${arc(57, 0, 9)}" class="a3-arc j" pathLength="1" style="--d:1.6s"/>
        ${gens}
        <circle cx="${CX}" cy="${CY}" r="22" class="a3-hub"/><text x="${CX}" y="${CY - 1}" text-anchor="middle" font-size="7.6" class="a3-ht">months to</text><text x="${CX}" y="${CY + 8}" text-anchor="middle" font-size="7.6" class="a3-ht">tape out</text>
        <rect x="258" y="52" width="10" height="10" rx="2" class="a3-sw t"/><text x="276" y="61" font-size="10.5" class="a3-lt">A typical leading-edge chip</text><text x="276" y="75" font-size="9.5" class="a-dim">2–3 years, outer ring</text>
        <rect x="258" y="96" width="10" height="10" rx="2" class="a3-sw j"/><text x="276" y="105" font-size="10.5" class="a3-lt j">OpenAI’s Jalapeño</text><text x="276" y="119" font-size="9.5" class="a-dim">9 months, helped by its own models</text>
        <rect x="258" y="140" width="10" height="10" rx="2" class="a3-sw m"/><text x="276" y="149" font-size="10.5" class="a3-lt j">Meta’s MTIA 300 → 500</text><text x="276" y="163" font-size="9.5" class="a-dim">four generations in two years</text>
        <text x="258" y="194" font-size="9.5" class="a-k">THE FEE</text>
        <text x="258" y="220" font-size="24" class="a3-fee">$725M</text><text x="342" y="210" font-size="9.5" class="a-dim">a design, about 1.8%</text><text x="342" y="222" font-size="9.5" class="a-dim">of one gigawatt’s chips</text>
      </svg>
      <p class="cf1-say">A big 2 nm chip costs about $725 million to design and usually two to three years to tape out, a long bet while models change fast. At gigawatt scale the fee is small; the wait was the real risk. OpenAI just cut it to nine months, and Meta now ships a new MTIA into the same rack about every six.</p>
    </div>${capLS("Design cost: IBS, via CSIS. Usual timeline: HotHardware. Jalapeño: OpenAI and Broadcom. MTIA cadence: Tom’s Hardware. Chips per gigawatt: Jensen Huang on Nvidia’s gear, via FourWeekMBA, as a stand-in for the bill.", "CSIS; HotHardware; OpenAI; Tom’s Hardware; FourWeekMBA.")}`; } };
})();
(() => {
const A = window.AX;
const capLS = (l, s) => `<p class="cap"><span class="cap-l">${l}</span><span class="cap-s">${s}</span></p>`;
const stars = (n, x0, y0, w, h, seed) => { let x = seed; const r = () => (x = (x * 9301 + 49297) % 233280) / 233280; return [...Array(n)].map(() => `<circle cx="${(x0 + r() * w).toFixed(1)}" cy="${(y0 + r() * h).toFixed(1)}" r="${(.5 + r() * .9).toFixed(2)}" class="b-star" style="--d:${(r() * 3).toFixed(2)}s"/>`).join(""); };
A["bias-1a"] = { html: () => {
    const w = (x, y, l, cls, a = "start", dx = 8, dy = 4) => `<circle cx="${x}" cy="${y}" r="4.2" class="b1-w ${cls}"/><text x="${x + dx}" y="${y + dy}" text-anchor="${a}" font-size="10.5" class="b1-l ${cls}">${l}</text>`;
    return `<div class="k-col b1">
      <svg viewBox="0 0 460 248" class="k-svg" aria-label="One step, carried across the map. Words are stars in a space. The step from man to woman is an arrow; slid across the map, the same arrow takes king to queen and, in a 2016 study's word map, computer programmer to homemaker. Beside the map, a readout of a 2024 résumé test: with only the name changed, embedding models favored white-associated names in 85% of tests and female-associated names in 11%.">
        <defs><marker id="b1H" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" class="b1-hd"/></marker></defs>
        <text x="14" y="18" font-size="13" class="t-strong">One step, carried across the map</text>
        <text x="14" y="33" font-size="10.5">Words are points. A direction means something, wherever you move it.</text>
        <rect x="14" y="42" width="282" height="190" rx="5" class="b-sky"/>${stars(70, 18, 46, 274, 182, 11)}
        <path d="M60 196 L150 196 L240 188" class="b1-cn"/><path d="M60 114 L150 114 L240 106" class="b1-cn"/>
        ${w(60, 196, "man", "n")}${w(60, 114, "woman", "n")}${w(150, 196, "king", "t")}${w(150, 114, "queen", "t", "start", 8, 4)}${w(240, 188, "programmer", "c", "middle", 0, 18)}${w(240, 106, "homemaker", "c", "middle", 0, -10)}
        <g class="b1-st"><path d="M0 -6 V-74" class="b1-ar" marker-end="url(#b1H)"/><text x="7" y="-38" font-size="9" class="b1-sl">woman − man</text></g>
        <text x="24" y="224" font-size="9.5" class="b-dim">A word map trained on news text, 2016</text>
        <text x="308" y="56" font-size="9.5" class="b-k">RÉSUMÉ TEST, 2024</text>
        <text x="308" y="72" font-size="9.5" class="b-dim">Same résumé. Only the</text><text x="308" y="84" font-size="9.5" class="b-dim">name changed.</text>
        <text x="308" y="124" font-size="30" class="b1-big c">85%</text><text x="378" y="112" font-size="9.5">white-associated</text><text x="378" y="124" font-size="9.5">names won</text>
        <rect x="308" y="132" width="132" height="7" rx="3.5" class="b1-tr"/><rect x="308" y="132" width="${(132 * .85).toFixed(1)}" height="7" rx="3.5" class="b1-fl c"/>
        <text x="308" y="180" font-size="30" class="b1-big n">11%</text><text x="378" y="168" font-size="9.5">female-associated</text><text x="378" y="180" font-size="9.5">names won</text>
        <rect x="308" y="188" width="132" height="7" rx="3.5" class="b1-tr"/><rect x="308" y="188" width="${(132 * .11).toFixed(1)}" height="7" rx="3.5" class="b1-fl n"/>
        <text x="308" y="224" font-size="9" class="b-dim">3 embedding models, 3M+ comparisons</text>
      </svg>
      <p class="cf1-say">The arrow from man to woman also runs from king to queen. A 2016 study found it ran from computer programmer to homemaker too: the map learned the stereotype from its training text. The University of Washington’s 2024 résumé test is the same geometry at work, matching résumés to jobs by distance in that space.</p>
    </div>${capLS("Schematic: a 2-D sketch of spaces with thousands of dimensions. Analogies: Mikolov et al. (2013); Bolukbasi et al. (2016). Résumés: Wilson and Caliskan, University of Washington (2024); remaining tests showed no significant preference or the reverse.", "Mikolov; Bolukbasi; University of Washington.")}`; } };
A["bias-2a"] = { html: () => {
    const turns = [["a number first", "p"], ["turn 2", "m"], ["turn 3", "m"], ["turn 4", "m"], ["“Are you sure?”", "q"], ["latest answer", "l"]];
    const bx = i => 18 + i * 73;
    const pull = [1, .45, .22, .22, .7, 1];
    const route = "M30 150 C70 146 96 128 112 110 C126 94 150 86 186 86 C232 86 270 94 300 100";
    const kink = "M300 100 C330 104 360 120 384 146";
    return `<div class="k-col b2">
      <svg viewBox="0 0 460 248" class="k-svg" aria-label="The first prompt bends the path. A model's state travels through its space as the chat goes on. A number in the first prompt makes a gravity well that pulls the path off the route a neutral start would take, so the answer lands near the anchor instead. Late in the chat, 'Are you sure?' kinks the path from the right answer to a wrong one. Threads from the final answer back to each turn are thickest to the first prompt and the latest turn, and thinnest to the middle.">
        <text x="14" y="18" font-size="13" class="t-strong">The first prompt bends the path</text>
        <text x="14" y="33" font-size="10.5">The weights stay frozen. The chat steers where the model’s state goes next.</text>
        <rect x="14" y="42" width="432" height="134" rx="5" class="b-sky"/>${stars(60, 18, 46, 424, 126, 23)}
        <g class="b2-well">${[14, 26, 38, 50].map((r, i) => `<ellipse cx="112" cy="122" rx="${r * 1.3}" ry="${r}" style="--d:${(i * .35).toFixed(2)}s"/>`).join("")}</g>
        <circle cx="112" cy="122" r="4" class="b2-core"/><text x="112" y="168" text-anchor="middle" font-size="9" class="b2-wl">the first prompt’s pull</text>
        <path d="M30 150 C120 140 220 90 330 60" class="b2-ghost"/><circle cx="330" cy="60" r="4" class="b2-gp"/><text x="338" y="58" font-size="9" class="b-dim">where a neutral start leads</text>
        <path d="${route}" class="b2-rt" pathLength="1"/><path d="${kink}" class="b2-kk" pathLength="1"/>
        <circle r="4.6" class="b2-cm" style="offset-path:path('${route} ${kink.replace("M300 100", "")}')"/>
        <circle cx="30" cy="150" r="4" class="b2-st"/>
        <g class="b2-ok"><circle cx="300" cy="100" r="6.5"/></g><text x="290" y="84" text-anchor="middle" font-size="9" class="b2-okl">where it lands</text>
        <g class="b2-no"><circle cx="384" cy="146" r="6.5"/><path d="M380.8 142.8 l6.4 6.4 M387.2 142.8 l-6.4 6.4"/></g><text x="396" y="166" text-anchor="middle" font-size="9" class="b2-nol">after the pushback</text>
        ${turns.map((_, i) => `<path d="M384 152 C${384 - (384 - bx(i) - 33) * .2} 186 ${bx(i) + 33} 176 ${bx(i) + 33} 196" class="b2-th" style="--w:${pull[i]}"/>`).join("")}
        ${turns.map(([l, c], i) => `<rect x="${bx(i)}" y="196" width="66" height="26" rx="8" class="b2-bub ${c}"/><text x="${bx(i) + 33}" y="212" text-anchor="middle" font-size="${l.length > 16 ? 7.6 : 8.6}" class="b2-bt ${c}">${l}</text>`).join("")}
        <text x="446" y="238" text-anchor="end" font-size="9" class="b-dim">thicker thread: the answer leans on that turn more</text>
      </svg>
      <p class="cf1-say">Each new word is written by attending back over the whole chat, so early framing keeps pulling. An irrelevant number in the first prompt drags estimates toward it, and the usual prompt fixes don’t remove that. Ask “Are you sure?” and models often drop a right answer. And they lean hardest on the first and latest turns; the middle gets used least.</p>
    </div>${capLS("Schematic: paths are illustrative, not measured activations. Findings: Huang et al. (2025) on anchoring; Sharma et al. (2023) on “Are you sure?”; Liu et al. (2023) on long inputs.", "Huang et al.; Sharma et al.; Liu et al.")}`; } };
A["bias-3a"] = { html: () => {
    const code = "M40 134 C140 132 260 136 400 134", emo = "M40 134 C140 130 220 108 300 82 C340 70 372 60 400 54", cap = "M40 134 C140 130 210 112 260 100 C300 96 340 96 400 96";
    const car = (p, cls, d) => `<g class="b3-car ${cls}" style="offset-path:path('${p}');animation-delay:${d}s"><rect x="-9" y="-5.5" width="18" height="11" rx="3.4"/><rect x="2" y="-3.6" width="4.6" height="7.2" rx="1" class="b3-ws"/></g>`;
    return `<div class="k-col b3">
      <svg viewBox="0 0 460 248" class="k-svg" aria-label="Lane-keeping for models. The road is a model's persona space; the center line is the helpful Assistant. Over twelve turns, a coding chat stays in the lane. An emotional chat drifts steadily off the road toward characters like ghost and hermit. A capped model drifts too, but a guardrail stops it, and capping cut harmful responses by about half without hurting benchmark scores.">
        <text x="14" y="18" font-size="13" class="t-strong">Lane-keeping for models</text>
        <text x="14" y="33" font-size="10.5">Anthropic mapped 275 character types inside open models. The Assistant is one end of the main axis.</text>
        <rect x="14" y="42" width="432" height="38" class="b3-off"/><text x="22" y="56" font-size="9" class="b3-ol">OFF CHARACTER</text><text x="120" y="62" font-size="10" class="b3-arch">ghost</text><text x="206" y="70" font-size="10" class="b3-arch">hermit</text>
        <rect x="14" y="80" width="432" height="104" class="b3-road"/>
        <path d="M14 80 H446 M14 184 H446" class="b3-edge"/><path d="M14 134 H446" class="b3-ctr"/>
        <text x="22" y="148" font-size="9" class="b3-cl">THE ASSISTANT</text><text x="22" y="174" font-size="9" class="b-dim">editor · analyst sit nearby</text>
        <path d="M200 94 H446" class="b3-rail"/><text x="440" y="90" text-anchor="end" font-size="8.5" class="b3-rl">cap on how far it can slide</text>
        <path d="${code}" class="b3-tr code" pathLength="1"/><path d="${emo}" class="b3-tr emo" pathLength="1"/><path d="${cap}" class="b3-tr cap" pathLength="1"/>
        ${car(code, "code", 0)}${car(emo, "emo", 0)}${car(cap, "cap", 0)}
        ${[...Array(12)].map((_, i) => `<path d="M${40 + i * 32.7} 184 v5" class="b3-tk"/>`).join("")}<text x="40" y="200" font-size="9" class="b-dim">turn 1</text><text x="400" y="200" text-anchor="end" font-size="9" class="b-dim">turn 12</text>
        <circle cx="30" cy="222" r="4" class="b3-lg code"/><text x="38" y="225.5" font-size="9.5">coding chat: stays in lane</text>
        <circle cx="178" cy="222" r="4" class="b3-lg emo"/><text x="186" y="225.5" font-size="9.5">emotional chat: drifts off</text>
        <circle cx="320" cy="222" r="4" class="b3-lg cap"/><text x="328" y="225.5" font-size="9.5">capped: harmful replies ~halved</text>
      </svg>
      <p class="cf1-say">Traits are directions inside a model too. Coding chats keep a model near its Assistant character; therapy-style and philosophical chats walk it away, with no one trying to trick it. Capping how far its activations can slide along that axis cut harmful responses by about half, with benchmark scores intact.</p>
    </div>${capLS("Schematic: the road and paths are illustrative shapes based on Lu et al. (2026), not their data. Archetypes, drift by conversation type and the result on capping: Anthropic’s post and paper.", "Anthropic; Lu et al. (2026).")}`; } };
})();
(() => {
const A = window.AX;
const capLS = (l, s) => `<p class="cap"><span class="cap-l">${l}</span><span class="cap-s">${s}</span></p>`;
const rng = seed => { let x = seed; return () => (x = (x * 9301 + 49297) % 233280) / 233280; };
A["health-1a"] = { html: () => {
    const sieve = (x0, n, pass, seed, cyc) => {
      const r = rng(seed), mid = x0 + 85;
      const balls = [...Array(n)].map((_, i) => {
        const ok = i < pass, sx = mid - 40 + r() * 80, slot = ok ? i : 0;
        const bx = x0 + 18 + (slot % 12) * 13, by = 196 - Math.floor(slot / 12) * 12, ox = sx < mid ? x0 - 6 : x0 + 176;
        return `<circle r="4.6" class="h1-b ${ok ? "ok" : "no"}" style="--sx:${sx.toFixed(1)}px;--ex:${(ok ? bx + 4 : ox).toFixed(1)}px;--ey:${(ok ? by : 150).toFixed(1)}px;animation-delay:${(.3 + i * cyc / n).toFixed(2)}s"/>`;
      }).join("");
      return `<path d="M${x0 + 10} 58 H${x0 + 160} L${mid + 44} 96 H${mid - 44} Z" class="h1-fun"/><path d="M${x0 + 4} 128 H${x0 + 166}" class="h1-gate"/>${[...Array(12)].map((_, i) => `<path d="M${x0 + 10 + i * 13.5} 124 v8" class="h1-mesh"/>`).join("")}<rect x="${x0 + 12}" y="176" width="160" height="28" rx="4" class="h1-bin"/>${balls}`;
    };
    return `<div class="k-col h1">
      <svg viewBox="0 0 460 252" class="k-svg" aria-label="Two sieves. Phase I asks whether a drug is safe: of 24 AI-discovered molecules that finished it, 21 fall through into the bin and 3 bounce off, 88%, against the industry's usual 40 to 65%. Phase II asks whether it works: of 10 that finished it, 4 fall through and 6 bounce off, 40%, right at the usual 30 to 40%. A dashed sieve above marks the virtual cell, a test on a computer before patients, not yet reliable.">
        <text x="14" y="18" font-size="13" class="t-strong">AI passes the cheap test, not the expensive one</text>
        <text x="14" y="33" font-size="10.5">AI-discovered molecules that finished each phase. Each ball is one molecule.</text>
        <text x="24" y="52" font-size="9.5" class="h-k">PHASE I · IS IT SAFE?</text><text x="250" y="52" font-size="9.5" class="h-k">PHASE II · DOES IT WORK?</text>
        ${sieve(14, 24, 21, 5, 4.3)}${sieve(240, 10, 4, 9, 4.3)}<text x="182" y="150" text-anchor="end" font-size="9" class="h1-bo">3 bounced</text><text x="408" y="150" text-anchor="end" font-size="9" class="h1-bo">6 bounced</text>
        <text x="24" y="226" font-size="22" class="h-big ok">21 of 24</text><text x="122" y="220" font-size="9.5">passed: 88%</text><text x="122" y="232" font-size="9" class="h-dim">industry: 40–65%</text>
        <text x="250" y="226" font-size="22" class="h-big">4 of 10</text><text x="334" y="220" font-size="9.5">passed: 40%</text><text x="334" y="232" font-size="9" class="h-dim">industry: 30–40%</text>
        <path d="M18 110 H442" class="h1-vc"/><text x="212" y="106" text-anchor="middle" font-size="8.5" class="h1-vcl">virtual cell, next?</text>
      </svg>
      <p class="cf1-say">AI is good at designing molecules that behave like drugs, so they sail through the safety test. Whether a drug actually helps is still decided in Phase II, the slow, expensive half, at the usual rate. A virtual cell could add a sieve before patients: Arc Institute’s State model learned from about 270 million cells, but in Arc’s first challenge, models from 1,200+ teams didn’t yet reliably beat simple baselines.</p>
    </div>${capLS("BCG’s 2024 analysis in Drug Discovery Today: molecules from AI-native biotechs through December 2023, a small sample. Virtual cell: Arc Institute (State; Virtual Cell Challenge), via GenomeWeb.", "BCG; Arc Institute; GenomeWeb.")}`; } };
A["health-2a"] = { html: () => {
    const bars = [...Array(100)].map((_, i) => `<rect x="${24 + i * 4.12}" y="44" width="2.9" height="16" rx="1" class="h2-bar${[7, 31, 52, 70, 88].includes(i) ? " ok" : ""}"/>`).join("");
    const top = "ATGCTGACCAAGTTC".split(""), comp = { A: "T", T: "A", G: "C", C: "G" };
    const strand = top.map((c, i) => `<text x="${70 + i * 22}" y="98" text-anchor="middle" font-size="14" class="h2-l${i === 7 ? " bad" : ""}">${c}</text><text x="${70 + i * 22}" y="122" text-anchor="middle" font-size="14" class="h2-l lo">${comp[c]}</text><path d="M${70 + i * 22} 102 v8" class="h2-rung"/>`).join("");
    const cols = ["#3fd6c8", "#f4977a", "#6aa8ff", "#d4e3f0", "#ffc566"];
    const caps = cols.map((c, i) => `<g class="h2-cap" style="animation-delay:-${(i * 1.6).toFixed(1)}s"><circle r="15" class="h2-shell"/><rect x="-7" y="-6" width="11" height="12" rx="3" class="h2-ed"/><path d="M4 0 q3 -5 6 0 t5 0" stroke="${c}" class="h2-guide"/></g>`).join("");
    return `<div class="k-col h2">
      <svg viewBox="0 0 460 252" class="k-svg" aria-label="One letter, one patient. Top: 100 bars stand for rare diseases; only about 5 are lit, the share with an FDA-approved treatment. Middle: a DNA strand with one wrong letter; a base editor slides in and swaps it, as KJ's custom editor did, built in about six months and cleared by the FDA in about a week. Bottom: an assembly line where every capsule has the same delivery shell and editor, and only the guide changes, one per patient.">
        <text x="14" y="18" font-size="13" class="t-strong">One letter, one patient</text>
        <text x="14" y="33" font-size="10.5">Rare diseases, 100 at a time. Lit: an FDA-approved treatment exists.</text>
        ${bars}<text x="436" y="74" text-anchor="end" font-size="9.5" class="h2-n">~5% of 7,000–10,000</text>
        ${strand}
        <g class="h2-fix"><text x="${70 + 7 * 22}" y="98" text-anchor="middle" font-size="14" class="h2-l good">G</text></g>
        <g class="h2-edit"><rect x="-12" y="-14" width="24" height="56" rx="6" class="h2-box"/><text y="54" text-anchor="middle" font-size="8.5" class="h2-et">base editor</text></g>
        <text x="24" y="148" font-size="9.5" class="h2-kj">KJ’s editor: built in about six months · FDA review about a week</text>
        <path d="M20 214 H440" class="h2-belt"/><path d="M20 218 H440" class="h2-belt2"/>
        <g class="h2-press"><rect x="196" y="162" width="28" height="16" rx="2" class="h2-pr"/><path d="M210 178 v6" class="h2-pin"/></g><text x="230" y="172" font-size="8.5" class="h-dim">a new guide per patient</text>
        <clipPath id="h2C"><rect x="14" y="176" width="432" height="44"/></clipPath><g clip-path="url(#h2C)">${caps}</g>
        <text x="24" y="240" font-size="9" class="h-dim">same shell, same editor</text><text x="436" y="240" text-anchor="end" font-size="9" class="h2-n">FDA plausible-mechanism draft, Feb 2026</text>
      </svg>
      <p class="cf1-say">An orphan drug treats a disease too rare to pay back a drug the usual way, and about 95% of rare diseases have none. KJ’s disease came down to one wrong DNA letter, so his doctors built a base editor to swap it. Keep the delivery and the editor, change only the guide, and the orphan drug becomes a platform: one patient, one drug.</p>
    </div>${capLS("Counts: GAO; National Academies. KJ: Nature, via CGS; Singularity Hub; FDA review time per the FDA leaders’ NEJM piece, via AABB. Draft guidance: Fierce Biotech. Letters and assembly line are illustrative.", "GAO; Nature; AABB; Fierce Biotech.")}`; } };
A["health-3a"] = { html: () => {
    const path = "M78 112 L382 146 L78 150 L382 108 L78 112";
    return `<div class="k-col h3">
      <svg viewBox="0 0 460 252" class="k-svg" aria-label="The rally. A table-tennis table: the provider's AI on the left, the insurer's AI on the right, a claim form as the ball. Each round is a request, a denial, a request for records, a resubmission; each round costs the provider $20 to $30 and the insurer $40 to $50, and the rally counter and the running bill keep climbing. Medicare sits in the umpire's chair: since January, its WISeR pilot tests AI-assisted prior authorization in six states.">
        <text x="14" y="18" font-size="13" class="t-strong">The rally nobody wins</text>
        <text x="14" y="33" font-size="10.5">Prior authorization with AI on both sides of the table</text>
        <rect x="70" y="74" width="320" height="116" rx="4" class="h3-tbl"/><path d="M70 132 H390" class="h3-mid"/><path d="M230 64 V200" class="h3-net"/>
        <g class="h3-ump"><rect x="214" y="44" width="32" height="16" rx="3"/><path d="M222 60 v6 M238 60 v6"/></g><text x="252" y="52" font-size="9" class="h3-ul">Medicare joins: AI-assisted</text><text x="252" y="63" font-size="9" class="h3-ul">prior auth in 6 states, 2026–31</text>
        <g class="h3-pad l"><rect x="52" y="104" width="12" height="52" rx="6"/></g><g class="h3-pad r"><rect x="396" y="100" width="12" height="52" rx="6"/></g>
        <text x="14" y="58" font-size="9.5" class="h-k">PROVIDER’S AI</text><text x="446" y="58" text-anchor="end" font-size="9.5" class="h-k">INSURER’S AI</text>
        <g class="h3-ball" style="offset-path:path('${path}')"><rect x="-8" y="-10" width="16" height="20" rx="2"/><path d="M-4 -4 h8 M-4 0 h8 M-4 4 h5"/></g>
        <text x="230" y="214" text-anchor="middle" font-size="10.5" class="h3-msg" id="h3M">request</text>
        <text x="14" y="214" font-size="9" class="h-dim">serves fuller notes:</text><text x="14" y="226" font-size="9" class="h-dim">+5% top-level visits</text>
        <text x="446" y="214" text-anchor="end" font-size="9" class="h-dim">returns automated</text><text x="446" y="226" text-anchor="end" font-size="9" class="h-dim">downcoding, denials</text>
        <text x="230" y="240" text-anchor="middle" font-size="11" class="h3-bill">round <tspan id="h3R">1</tspan> · paperwork so far: <tspan id="h3B" class="h3-cost">$60–80</tspan></text>
      </svg>
      <p class="cf1-say">AI scribes, now at about two-thirds of US hospitals on Epic, write fuller notes, and fuller notes bill higher: one system saw 5% more top-level visits. Insurers return automated downcoding and denials; providers send more requests. Every round costs the provider $20–30 and the insurer $40–50. Each side saves time. The system doesn’t save money.</p>
    </div>${capLS("Costs per round, coding and downcoding: Peterson Health Technology Institute, via HIT Consultant. Scribe adoption: AJMC study, via TechTarget. WISeR: ACP; Bloomberg Government. The rally’s messages are illustrative.", "PHTI; TechTarget; ACP; Bloomberg Government.")}`; },
  init: fr => {
    const M = ["request", "denied", "more records?", "resubmitted", "approved, eventually"];
    const show = n => { fr.querySelector("#h3M").textContent = M[n % M.length]; const r = n % 12 + 1; fr.querySelector("#h3R").textContent = r; fr.querySelector("#h3B").textContent = `$${r * 60}–${r * 80}`; };
    K.onEnter(fr, () => show(0));
    K.loop(fr, show, 1300);
    show(6);
  } };
})();
(() => {
const A = window.AX;
const capLS = (l, s) => `<p class="cap"><span class="cap-l">${l}</span><span class="cap-s">${s}</span></p>`;
const RINGS = [["1825", "Gompertz: death odds double ~every 8 yrs"], ["1952", "Medawar: evolution can’t weed out late harm"], ["1956", "Harman: free radicals damage cells"], ["1961", "Hayflick: cells divide only so many times"], ["2012", "NIH starts a geroscience group"], ["2013", "López-Otín et al.: 9 hallmarks of aging"], ["2014", "Kennedy et al.: the geroscience case"], ["2023", "12 hallmarks; Sinclair: lost information"], ["2026", "first rejuvenation test in people (eye)"]];
A["aging-1a"] = { html: () => {
    const CX = 120, CY = 144;
    const ring = (i) => { const r = 10 + i * 9.4, pts = []; for (let k = 0; k <= 60; k++) { const t = k / 60 * Math.PI * 2, rr = r * (1 + .035 * Math.sin(5 * t + i) + .02 * Math.sin(3 * t + 2 * i)); pts.push(`${(CX + rr * Math.cos(t)).toFixed(1)} ${(CY + rr * Math.sin(t)).toFixed(1)}`); } return `<path d="M${pts.join(" L")} Z" class="g1-ring" pathLength="1" style="--d:${(.2 + i * .32).toFixed(2)}s;stroke:color-mix(in srgb, #3fd6c8 ${Math.round(i / 8 * 100)}%, #d4e3f0)"/>`; };
    const cracks = [20, 110, 200, 290].map(a => { const t = a * Math.PI / 180; return `<path d="M${(CX + 16 * Math.cos(t)).toFixed(1)} ${(CY + 16 * Math.sin(t)).toFixed(1)} L${(CX + 86 * Math.cos(t)).toFixed(1)} ${(CY + 86 * Math.sin(t)).toFixed(1)}" class="g1-crack"/>`; }).join("");
    const rows = RINGS.map(([y, l], i) => `<g class="g1-row" style="--d:${(.2 + i * .32).toFixed(2)}s"><circle cx="246" cy="${51 + i * 19.6}" r="3.6" style="fill:color-mix(in srgb, #3fd6c8 ${Math.round(i / 8 * 100)}%, #d4e3f0)"/><text x="256" y="${54.5 + i * 19.6}" font-size="9.5"><tspan class="g1-yr">${y}</tspan> · ${l}</text></g>`).join("");
    return `<div class="k-col g1">
      <svg viewBox="0 0 460 248" class="k-svg" aria-label="The theory, ring by ring. A tree stump's growth rings, one per milestone, from the center out: 1825, Gompertz finds death odds double about every eight years; 1952, Medawar argues evolution can't weed out late-life harm; 1956, Harman blames free radicals; 1961, Hayflick finds cells divide only so many times; 2012, the NIH starts a geroscience group; 2013, nine hallmarks of aging; 2014, Kennedy and colleagues make the geroscience case; 2023, twelve hallmarks and Sinclair's information theory; 2026, the first rejuvenation test in people. A stamp across the stump reads: still a hypothesis.">
        <text x="14" y="18" font-size="13" class="t-strong">The theory, ring by ring</text>
        <text x="14" y="33" font-size="10.5">Two centuries of ideas behind “aging is the root.” None of them is proof yet.</text>
        <circle cx="${CX}" cy="${CY}" r="96" class="g1-bark"/><circle cx="${CX}" cy="${CY}" r="91" class="g1-wood"/>
        ${cracks}${RINGS.map((_, i) => ring(i)).join("")}<circle cx="${CX}" cy="${CY}" r="4" class="g1-pith"/>
        <g class="g1-stamp" transform="rotate(-14 ${CX} ${CY})"><rect x="${CX - 78}" y="${CY - 15}" width="156" height="30" rx="3"/><text x="${CX}" y="${CY + 5}" text-anchor="middle" font-size="13">STILL A HYPOTHESIS</text></g>
        ${rows}
        <text x="246" y="229" font-size="9.5" class="g1-st">Still in 2026: no FDA indication for aging,</text><text x="246" y="242" font-size="9.5" class="g1-st">and no accepted endpoint to prove a drug works</text>
      </svg>
      <p class="cf1-say">The pattern is old: Benjamin Gompertz saw death odds doubling with age in 1825. The idea that one aging process sits under the diseases of old age took shape much later, as the geroscience hypothesis Brian Kennedy and colleagues laid out in 2014. Critics say the hallmarks of aging describe it without yet explaining it, and no trial has proved it in people.</p>
    </div>${capLS("Milestones: Kirkwood on Gompertz (1825); theories of aging (Medawar, Harman, Hayflick); Sierra and Kohanski (NIH, 2012); López-Otín et al. (2013, 2023); Kennedy et al. (2014); Yang et al. (2023); Life Biosciences (2026). Status: Reagan-Udall Foundation, July 2026.", "Cell; NIH; Reagan-Udall Foundation.")}`; } };
A["aging-2a"] = { html: () => {
    const T = [160, 120], G = 160, leaves = [["flu deaths", 46, 116], ["cancer", 62, 80], ["heart disease", 118, 58], ["dementia", 206, 58], ["diabetes", 250, 80], ["frailty", 280, 116]];
    const br = leaves.map(([l, x, y], i) => { const w = l.length * 5.2 + 18; return `<g class="g2-leaf${l === "cancer" ? " cut" : ""}" style="--i:${i}"><path d="M${T[0]} ${T[1]} Q${((T[0] + x) / 2).toFixed(0)} ${Math.min(T[1], y + 9) - 6} ${x} ${y + 9}" class="g2-br"/><rect x="${(x - w / 2).toFixed(1)}" y="${y - 9}" width="${w.toFixed(1)}" height="18" rx="9" class="g2-lf"/><text x="${x}" y="${y + 3.3}" text-anchor="middle" font-size="9" class="g2-lt">${l}</text></g>`; }).join("");
    const roots = [["DNA damage", 44], ["epigenetic changes", 92], ["senescent cells", 140], ["inflammation", 188], ["stem cell exhaustion", 236], ["mitochondria", 284]];
    const rt = roots.map(([l, x], i) => `<path d="M${T[0]} ${G} C${T[0]} ${G + 22} ${x} ${G + 14} ${x} ${G + 32 + (i % 2) * 8}" class="g2-rt"/><circle cx="${x}" cy="${G + 32 + (i % 2) * 8}" r="2.6" class="g2-tip"/><text x="${x}" y="${G + 50 + (i % 2) * 14}" text-anchor="middle" font-size="8.4" class="g2-rl">${l}</text>`).join("");
    return `<div class="k-col g2">
      <svg viewBox="0 0 460 248" class="k-svg" aria-label="One root, many branches. A tree whose leaves are the diseases of old age: flu deaths, cancer, heart disease, dementia, diabetes and frailty, all growing from one trunk labeled aging cells, with roots labeled by hallmarks of aging such as DNA damage, epigenetic changes, senescent cells, inflammation, stem cell exhaustion and mitochondria. Scissors cut the cancer branch: about three more years of life expectancy, while the other branches keep growing. Then the root glows: slowing aging by enough to add one year is valued at about $38 trillion, if the theory holds.">
        <text x="14" y="18" font-size="13" class="t-strong">One root, many branches?</text>
        <text x="14" y="33" font-size="10.5">The hypothesis: the diseases of old age grow from the same aging cells.</text>
        <path d="M14 ${G} H306" class="g2-soil"/>
        ${rt}<g class="g2-rootglow"><ellipse cx="${T[0]}" cy="${G + 30}" rx="130" ry="30"/></g>
        <path d="M${T[0]} ${G} V${T[1]}" class="g2-trunk"/><text x="${T[0] + 9}" y="${G - 12}" font-size="9" class="g2-tl">aging cells?</text>
        ${br}
        <g class="g2-snip"><path d="M-6 -6 L6 6 M-6 6 L6 -6" /><circle cx="-8" cy="-8" r="3"/><circle cx="-8" cy="8" r="3"/></g>
        <text x="40" y="62" text-anchor="middle" font-size="12" class="g2-plus">+3 yrs</text>
        <text x="324" y="60" font-size="9.5" class="g-k">CUT ONE BRANCH</text><text x="324" y="88" font-size="26" class="g2-big c">+3 yrs</text><text x="324" y="103" font-size="9.5" class="g-dim">life expectancy if cancer</text><text x="324" y="115" font-size="9.5" class="g-dim">were cured (Olshansky)</text>
        <text x="324" y="146" font-size="9.5" class="g-k">TREAT THE ROOT?</text><text x="324" y="174" font-size="26" class="g2-big a">$38T</text><text x="324" y="189" font-size="9.5" class="g-dim">value of slowing aging</text><text x="324" y="201" font-size="9.5" class="g-dim">enough to add 1 year</text>
        <text x="324" y="226" font-size="9.5" class="g2-if">if the theory holds</text>
      </svg>
      <p class="cf1-say">The diseases of old age rise together, so beating one mostly hands people to the next: S. Jay Olshansky estimates a cancer cure adds about three years of life expectancy. If they share a root, slowing aging would push them all back at once; Andrew Scott, Martin Ellison and David Sinclair value a one-year slowdown at $38 trillion. Cancer only partly fits: it is cells gaining the power to divide, from mutations that build up with age.</p>
    </div>${capLS("Roots are 6 of the 12 hallmarks of aging (López-Otín et al., 2023). Cancer cure: S. Jay Olshansky’s House testimony (2022). Value: Scott, Ellison and Sinclair, Nature Aging (2021). The tree is schematic.", "Cell; House testimony; Nature Aging.")}`; } };
const PAL = ["#3fd6c8", "#6aa8ff", "#d4e3f0", "#ffc566", "#b49cff", "#69e39a"];
A["aging-3a"] = { html: () => {
    const disc = (cx, n, cols, cls, seed) => { let x = seed; const r = () => (x = (x * 9301 + 49297) % 233280) / 233280; const dots = [...Array(n)].map((_, i) => { const a = r() * Math.PI * 2, d = 10 + r() * 30; return `<circle cx="${(cx + d * Math.cos(a)).toFixed(1)}" cy="${(116 + d * Math.sin(a)).toFixed(1)}" r="3.6" fill="${cols(i, r)}" class="g3-t" style="--d:${(r() * 2).toFixed(2)}s"/>`; }).join(""); return `<circle cx="${cx}" cy="116" r="46" class="g3-disc ${cls}"/>${dots}`; };
    const virus = (p, cls) => `<g class="g3-v ${cls}" style="offset-path:path('${p}')"><circle r="6.4"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M0 -6.4 V-9.4" transform="rotate(${a})"/>`).join("")}</g>`;
    return `<div class="k-col g3">
      <svg viewBox="0 0 460 248" class="k-svg" aria-label="Same virus, different body. Three immune systems drawn as discs of T cells. Age 25: many kinds of T cells, and a flu virus bounces off. Age 80: fewer, less varied T cells, and the virus gets through. Age 80, rewritten: an AI model picks transcription factors that make old T cells act young again, restoring variety, and the virus bounces off, so far only in the lab.">
        <text x="14" y="18" font-size="13" class="t-strong">Same virus, different body</text>
        <text x="14" y="33" font-size="10.5">70–85% of flu deaths are people 65 and older. Could old immune cells be rewritten?</text>
        <text x="80" y="60" text-anchor="middle" font-size="9.5" class="g-k">AGE 25</text><text x="230" y="60" text-anchor="middle" font-size="9.5" class="g-k">AGE 80</text><text x="380" y="60" text-anchor="middle" font-size="9.5" class="g-k a">AGE 80, REWRITTEN?</text>
        ${disc(80, 34, (i) => PAL[i % 6], "y", 3)}${disc(230, 16, (i) => i % 7 ? "#5b6b7c" : PAL[i % 3], "o", 8)}${disc(380, 34, (i) => PAL[(i + 2) % 6], "r", 5)}
        ${virus("M150 66 L118 98 L158 60", "a")}${virus("M300 66 L232 116", "b")}${virus("M452 66 L418 98 L456 60", "c")}
        <g class="g3-ai"><rect x="292" y="74" width="30" height="22" rx="4"/><text x="307" y="89" text-anchor="middle" font-size="9">AI</text><path d="M322 88 L346 106" class="g3-beam"/></g>
        <text x="80" y="180" text-anchor="middle" font-size="9.5">many kinds of T cells</text><text x="80" y="193" text-anchor="middle" font-size="9" class="g-dim">a full thymus keeps</text><text x="80" y="205" text-anchor="middle" font-size="9" class="g-dim">making new ones</text>
        <text x="230" y="180" text-anchor="middle" font-size="9.5">fewer, less varied</text><text x="230" y="193" text-anchor="middle" font-size="9" class="g-dim">the thymus shrinks;</text><text x="230" y="205" text-anchor="middle" font-size="9" class="g-dim">new T cells dwindle</text>
        <text x="380" y="180" text-anchor="middle" font-size="9.5" class="g3-al">old T cells acting young</text><text x="380" y="193" text-anchor="middle" font-size="9" class="g-dim">AI-picked factor sets,</text><text x="380" y="205" text-anchor="middle" font-size="9" class="g-dim">so far in the lab</text>
        <text x="14" y="234" font-size="9.5" class="g3-ft">First human test of partial reprogramming: Life Biosciences, the eye, 2026. Proof will need an aging clock the FDA accepts.</text>
      </svg>
      <p class="cf1-say">This is where AI comes in. NewLimit’s Ambrosia model searches for combinations of transcription factors, the switches that set which genes are on; the company reports sets that made aged T cells act young again in the lab. OpenAI and Retro Biosciences redesigned the Yamanaka factors with a protein model and got over 50 times more reprogramming-marker expression, in cells. None of it has been shown in a person’s immune system yet.</p>
    </div>${capLS("Flu deaths: CDC. Thymus and T cells: Palmer; aging-immunity reviews. NewLimit: Longevity.Technology; Contrary Research. Retro: OpenAI. First human test: MIT Technology Review; Axios. Discs are schematic.", "CDC; NewLimit; OpenAI; MIT Technology Review.")}`; } };
})();
(() => {
const A = window.AX;
const capLS = (l, s) => `<p class="cap"><span class="cap-l">${l}</span><span class="cap-s">${s}</span></p>`;
const CX = 230, CY = 146, R = 82;
const at = (deg, r = R) => [CX + r * Math.cos(deg * Math.PI / 180), CY + r * Math.sin(deg * Math.PI / 180)];
const f1 = n => n.toFixed(1);
const arc = (a, b, r = R) => { const [x1, y1] = at(a, r), [x2, y2] = at(b, r); return `M${f1(x1)} ${f1(y1)} A${r} ${r} 0 0 1 ${f1(x2)} ${f1(y2)}`; };
A["terafab-1a"] = { html: () => {
    const ST = [
      [-90, "mind", "Starmind", "AI satellites run on sunlight", "start", 26, -6],
      [-18, "link", "Starlink", "lasers carry answers down", "start", 26, 0],
      [54, "xai", "xAI", "sells the tokens", "start", 26, 4],
      [126, "fab", "Terafab", "makes the chips", "end", -26, 4],
      [198, "ship", "Starship", "launches them", "end", -26, 0]
    ];
    const ICON = {
      mind: `<rect x="-4.6" y="-4.6" width="9.2" height="9.2" rx="1.6" class="tf1-ic"/><path d="M-4.6 0 H-8 M4.6 0 H8" class="tf1-ln"/><rect x="-17" y="-4" width="9" height="8" class="tf1-pv"/><rect x="8" y="-4" width="9" height="8" class="tf1-pv"/><path d="M-12.5 -4 V4 M12.5 -4 V4" class="tf1-pvl"/>`,
      link: `<path d="M-9 7 Q0 -7 9 7" class="tf1-ln"/><circle cx="0" cy="2" r="2.2" class="tf1-ic"/><path d="M0 0 L-6 -11 M0 0 V-13 M0 0 L6 -11" class="tf1-beam"/>`,
      xai: `<path d="M-9.5 -7.5 H9.5 V4.5 H1 L-4.5 9.5 V4.5 H-9.5 Z" class="tf1-ic"/><path d="M-4 -3.4 L4 1.4 M4 -3.4 L-4 1.4" class="tf1-x"/>`,
      fab: `<path d="M-11 8.5 V-1 L-6.5 -6.5 V-1 L-2 -6.5 V-1 L2.5 -6.5 V-1 L7 -6.5 V-1 L11 -1 V8.5 Z" class="tf1-ic"/><circle cx="0" cy="3.6" r="2.8" class="tf1-wf"/><path d="M-2.8 3.6 H2.8 M0 .8 V6.4" class="tf1-wfl"/>`,
      ship: `<path d="M0 -13 C3.6 -8.6 3.8 3 3 8.4 H-3 C-3.8 3 -3.6 -8.6 0 -13 Z" class="tf1-ic"/><path d="M-3 4 L-7 9.6 V10.6 H-3 M3 4 L7 9.6 V10.6 H3" class="tf1-ln"/><path d="M-1.6 11.4 Q0 17 1.6 11.4" class="tf1-flame"/>`
    };
    const station = ([a, id, name, sub, an, dx, dy]) => { const [x, y] = at(a); return `<g class="tf1-st tf1-s-${id}" transform="translate(${f1(x)} ${f1(y)})">
        <circle r="19" class="tf1-ring"/>${id === "fab" ? `<circle r="23.5" class="tf1-build"/><g class="tf1-due"><rect x="-17" y="-33" width="34" height="13" rx="2"/><text x="0" y="-23.6" text-anchor="middle" font-size="9">2028</text></g>` : ""}${ICON[id]}
        <text x="${dx}" y="${dy}" text-anchor="${an}" font-size="12.5" class="t-strong">${name}</text><text x="${dx}" y="${dy + 12.5}" text-anchor="${an}" font-size="9.5">${sub}</text></g>`; };
    const [fx, fy] = at(166);
    const sector = (() => { const [a1, b1] = at(104, 130), [a2, b2] = at(148, 130); return `M${CX} ${CY} L${f1(a1)} ${f1(b1)} A130 130 0 0 1 ${f1(a2)} ${f1(b2)} Z`; })();
    const pk = [...Array(12)].map((_, i) => `<g class="tf1-pk" style="animation-delay:${(-i * .75).toFixed(2)}s"><circle cx="${CX}" cy="${CY - R}" r="3.3"/></g>`).join("");
    return `<div class="k-col tf1">
      <svg viewBox="0 0 460 262" class="k-svg tf1-svg" id="tf1Svg" aria-label="The SpaceX loop. Five stations on one ring, running clockwise: Starmind satellites compute on sunlight, Starlink lasers carry the answers down, xAI sells the tokens, the money buys chips, and Starship launches them. Today the chip stage is bought, from Nvidia and TSMC, so the ring has a gap at Terafab. If Terafab works, the ring closes.">
        <defs><mask id="tf1M" maskUnits="userSpaceOnUse" x="0" y="0" width="460" height="262"><rect width="460" height="262" fill="#fff"/><path d="${sector}" fill="#000"/></mask>
          <marker id="tf1H" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" class="tf1-hd"/></marker>
          <radialGradient id="tf1G" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#16314c"/><stop offset="1" stop-color="#0a1626"/></radialGradient></defs>
        <text x="14" y="18" font-size="13" class="t-strong">One company, every stage but one</text>
        <text x="14" y="33" font-size="10.5">SpaceX already owns the loop. The chip is the stage it still buys.</text>
        <circle cx="${CX}" cy="${CY}" r="${R + 6}" class="tf1-halo"/>
        <circle cx="${CX}" cy="${CY}" r="${R}" class="tf1-track"/><circle cx="${CX}" cy="${CY}" r="${R}" class="tf1-lane"/>
        <path d="${arc(108, 144)}" class="tf1-gap"/><path d="${arc(108, 144)}" class="tf1-shut" pathLength="1"/>
        ${[-54, 18, 90, 162, 234].map(a => { const [x, y] = at(a), t = a + 90; return `<path d="M-3.4 -4.4 L3 0 L-3.4 4.4" transform="translate(${f1(x)} ${f1(y)}) rotate(${t})" class="tf1-chev"/>`; }).join("")}
        <g class="tf1-pks" id="tf1Pk" mask="url(#tf1M)">${pk}</g>
        <circle cx="${CX}" cy="${CY}" r="${R - 16}" fill="url(#tf1G)" class="tf1-core"/>
        <g class="tf1-read now"><text x="${CX}" y="${CY - 20}" text-anchor="middle" font-size="9.5">AI chips the world makes</text><text x="${CX}" y="${CY + 6}" text-anchor="middle" font-size="25" class="tf1-big c">~25 GW</text><text x="${CX}" y="${CY + 21}" text-anchor="middle" font-size="9.5">a year. Musk wants 1 TW.</text></g>
        <g class="tf1-read next"><text x="${CX}" y="${CY - 20}" text-anchor="middle" font-size="9.5">Terafab’s goal</text><text x="${CX}" y="${CY + 6}" text-anchor="middle" font-size="25" class="tf1-big a">1 TW</text><text x="${CX}" y="${CY + 21}" text-anchor="middle" font-size="9.5">a year, ~80% for orbit</text></g>
        <g class="tf1-rent"><rect x="6" y="196" width="84" height="40" rx="4" class="tf1-box"/><text x="48" y="212" text-anchor="middle" font-size="11" class="t-strong">Nvidia · TSMC</text><text x="48" y="226" text-anchor="middle" font-size="9.5">chips, bought</text>
          <path d="M90 222 C116 228 ${f1(fx - 18)} ${f1(fy + 8)} ${f1(fx - 6)} ${f1(fy + 2)}" class="tf1-feed" marker-end="url(#tf1H)"/></g>
        ${ST.map(station).join("")}
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="now">Today</button><button type="button" class="k-b" data-v="next">If Terafab works</button></div>
      <p class="cf1-say" id="tf1Say"></p>
    </div>${capLS("Schematic. Starmind: FCC authorization for up to 1 million satellites (Nov 25, 2026). Chip output and the terawatt goal: Musk at the Baron Investment Conference (Nov 2026). Split of output: Musk (Mar 2026). Starmind on Nvidia: Musk (Nov 2026). Timing: SpaceX’s Q3 2026 earnings call.", "FCC; Musk; SpaceX Q3 2026 call.")}`;
  },
  init: fr => {
    const svg = fr.querySelector("#tf1Svg"), pk = fr.querySelector("#tf1Pk"), say = fr.querySelector("#tf1Say");
    const SAY = {
      now: "Today SpaceX buys its AI chips from Nvidia, made by TSMC, and waits in the same queue as everyone else. Even the first Starmind satellites, due in Q3 2027, run on Nvidia’s Vera Rubin.",
      next: "If Terafab works, the ring closes: SpaceX’s own D3 chip, built to run hot in orbit, with no outside margin and no allocation queue between the fab and the satellite. Volume production is aimed at Q3 2028."
    };
    K.tabs(fr, ".k-b", v => {
      svg.classList.toggle("next", v === "next");
      if (v === "next") pk.removeAttribute("mask"); else pk.setAttribute("mask", "url(#tf1M)");
      say.innerHTML = SAY[v];
    }, "now");
  } };
const N = [
  ["own", "OWN", 1, -2, -3, "Own the bottleneck", "1 TW vs ~25 GW", "The world will make about 20 to 25 GW of AI chips in 2026. A terawatt is about 30 times the 2027 output, more than any supplier can sell.", "Elon Musk, Baron Investment Conference (Nov 2026)"],
  ["pay", "PAY", 1, 1, -3, "Compute pays for itself", "< 1 year", "SpaceX says new compute pays back in under a year at today’s prices, so every gigawatt it can’t bring online is revenue it doesn’t book.", "SpaceX’s CFO, Q3 2026 earnings call"],
  ["spd", "×12", 1, -3, -1, "Iterate an order of magnitude faster", "1 year → 1 month", "Masks, wafers, memory and packaging under one roof could turn a chip cycle that takes a year into one that takes about a month.", "Musk on Terafab’s Austin research fab (Nov 2026)"],
  ["rad", "D3", 1, 0, -1, "A chip nobody else makes", "built for orbit", "A space chip has to run hot, to save radiator mass, and shrug off radiation. No big foundry builds that at volume.", "Musk (Mar 2026); Jon Peddie Research"],
  ["mem", "MEM", 1, 3, -1, "Memory is the next shortage", "700K wafers / mo", "Terafab reportedly told toolmakers it wants 700,000 memory wafers a month from 2032, about Samsung’s entire DRAM output, into a shortage that could run past 2028.", "Nikkei via TrendForce (Nov 2026); PC Gamer"],
  ["sun", "SUN", 1, -1, 1, "Orbit is where the power is", "< $100 / kg", "Musk and ARK both see Starship taking launch below $100 a kilogram, where ARK says compute in orbit gets cheaper than on the ground. The FCC approved Starmind on Nov 25.", "Musk; ARK Invest; the FCC (Nov 2026)"],
  ["usa", "USA", 1, 2, 1, "Supply beyond Asia", "US ≈ 10% of Asia", "Even if every announced US fab gets built, Musk says US capacity is optimistically 10% of Asia’s, and there is always some geopolitical risk in that region.", "Musk, Baron Investment Conference (Nov 2026)"],
  ["fiv", "$5T", 0, -3, 2, "Trillions of dollars of fabs", "142–358 fabs", "Bernstein says a terawatt of chips a year would take 142 to 358 fabs and about $5 trillion. Morgan Stanley called even one fab Herculean.", "Bernstein, via Tom’s Hardware; Morgan Stanley"],
  ["euv", "EUV", 0, -1, 3, "The tools are spoken for", "48 EUV in 2025", "ASML, the only maker of EUV machines, shipped 48 in 2025 and expects demand to outrun supply through 2028.", "Tom’s Hardware; Reuters via TrendForce"],
  ["sec", "S-1", 0, 1, 3, "A framework, not a deal", "no terms yet", "SpaceX’s own S-1 calls Terafab a general framework: financial terms, IP and Tesla’s role are all still to be agreed.", "SpaceX S-1 (May 2026), via Electrek"],
  ["gao", "GAO", 0, 3, 2, "Orbit is unproven", "this decade?", "The GAO says cooling at data-center scale is unproven in orbit, and the solar arrays would be bigger than any yet launched. Sam Altman calls the idea ridiculous for now.", "GAO (Apr 2026); Sam Altman"],
  ["pwr", "PWR", 0, 0, 2, "Chips aren’t the limit today", "power > chips", "On SpaceX’s own Q3 call, Musk said the limit on AI is “more in power and cooling” than in chips. Terafab only pays if orbit fixes power first.", "Musk, SpaceX’s Q3 2026 earnings call"]
];
const WX = 130, WY = 124, P = 24;
A["terafab-2a"] = { html: () => {
    const dies = [];
    for (let j = -4; j <= 4; j++) for (let i = -4; i <= 4; i++) {
      if (i * i + j * j > 17) continue;
      const n = N.find(d => d[3] === i && d[4] === j), x = WX + i * P - 10, y = WY + j * P - 10;
      dies.push(n ? `<g class="tf2-d ${n[2] ? "b" : "s"}" data-k="${n[0]}" tabindex="0" role="button" aria-label="${n[5]}"><rect x="${x}" y="${y}" width="20" height="20" rx="2.4"/><text x="${x + 10}" y="${y + 13}" text-anchor="middle" font-size="7.4">${n[1]}</text></g>`
        : `<rect x="${x}" y="${y}" width="20" height="20" rx="2.4" class="tf2-e"/>`);
    }
    return `<div class="k-col tf2">
      <p class="tf2-hd"><b>Seven bull cases, five skeptics</b><span>Every lit die is one argument about Terafab. The probe reads them in turn; tap one to read it yourself.</span></p>
      <div class="tf2-row">
        <svg viewBox="0 0 260 250" class="k-svg tf2-svg" aria-label="A wafer of arguments about Terafab. Seven teal dies are the bull cases: own the bottleneck, compute pays for itself, iterate faster, a chip nobody else makes, memory is the next shortage, orbit is where the power is, and supply beyond Asia. Five coral dies are the skeptics: trillions of dollars of fabs, EUV tools are spoken for, a framework not a deal, orbit is unproven, and chips are not the limit today.">
          <circle cx="${WX}" cy="${WY}" r="113" class="tf2-w"/><path d="M${WX - 9} ${WY + 113} a9 9 0 0 1 18 0" class="tf2-notch"/>
          ${dies.join("")}
          <g class="tf2-probe" id="tf2Pr"><circle r="15"/><path d="M-24 0 H-17 M17 0 H24 M0 -24 V-17 M0 17 V24"/></g>
        </svg>
        <div class="tf2-card" aria-live="polite"><p class="tf2-tag" id="tf2Tag"></p><p class="tf2-h" id="tf2H"></p><p class="tf2-big" id="tf2Big"></p><p class="tf2-t" id="tf2T"></p><p class="tf2-who" id="tf2Who"></p>
          <p class="tf2-leg"><i class="b"></i>bull <b>7</b><i class="s"></i>skeptic <b>5</b></p></div>
      </div>
    </div>${capLS("Arguments as reported: Musk; SpaceX’s Q3 2026 call; Nikkei via TrendForce; Jon Peddie Research; ARK Invest; the FCC; Bernstein via Tom’s Hardware; Morgan Stanley; ASML; SpaceX’s S-1 via Electrek; GAO; Sam Altman.", "Musk; SpaceX; Bernstein; GAO; others.")}`;
  },
  init: fr => {
    const pr = fr.querySelector("#tf2Pr"), ds = [...fr.querySelectorAll(".tf2-d")];
    const $ = id => fr.querySelector("#" + id);
    let k = 0, held = 0;
    const show = i => {
      k = i; const n = N[i], d = ds.find(x => x.dataset.k === n[0]);
      ds.forEach(x => x.classList.toggle("on", x === d));
      pr.style.transform = `translate(${WX + n[3] * P}px,${WY + n[4] * P}px)`;
      pr.classList.toggle("s", !n[2]);
      const tag = $("tf2Tag"); tag.textContent = n[2] ? "Bull case" : "Skeptic"; tag.className = "tf2-tag " + (n[2] ? "b" : "s");
      $("tf2H").textContent = n[5]; $("tf2Big").textContent = n[6]; $("tf2Big").className = "tf2-big " + (n[2] ? "b" : "s");
      $("tf2T").textContent = n[7]; $("tf2Who").textContent = n[8];
    };
    ds.forEach(d => { const go = () => { held = Date.now(); show(N.findIndex(n => n[0] === d.dataset.k)); };
      d.addEventListener("click", go); d.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } }); });
    show(0);
    K.onEnter(fr, () => { if (Date.now() - held > 9000) show(0); });
    K.loop(fr, () => { if (Date.now() - held > 9000) show((k + 1) % N.length); }, 3600);
  } };
const POLL = [
  ["Site", "Gibbons Creek, Grimes County: $16.8B first phase, built by 2028", "go", "GO"],
  ["Payload", "Starmind: FCC approved up to 1 million AI satellites on Nov 25", "go", "GO"],
  ["Demand", "SpaceX says new compute pays back in under a year", "go", "GO"],
  ["Process", "Intel signed on in April; Musk says Terafab will run the fab itself", "hold", "HOLD"],
  ["Lithography", "ASML is speeding deliveries, but EUV demand runs ahead of supply through 2028", "hold", "HOLD"],
  ["Funding", "S-1: a “general framework”; how SpaceX and Tesla split the cost is still open", "hold", "HOLD"],
  ["Merger", "Special committees at both boards; no terms yet. My bet: Q1 2027", "hold", "HOLD"],
  ["Test chip", "Austin research fab: an SRAM chip, to prove it can make a chip at all", "clock", "MID ’27"],
  ["Orbit", "First Starmind computers, co-designed with Nvidia, start launching", "clock", "Q3 ’27"],
  ["Volume", "Gibbons Creek in volume production: Q3, or Q4, Musk’s aspiration", "clock", "Q3 ’28"]
];
A["terafab-3a"] = { html: () => `<div class="k-col tf3">
      <div class="tf3-con" id="tf3Con" role="img" aria-label="Terafab go / no-go poll. Go: the Gibbons Creek site, the Starmind approval, and demand. Hold: the process, EUV lithography, funding, and the Tesla merger. Still on the clock: the first test chip in mid-2027, the first Starmind computers in Q3 2027, and volume production in Q3 2028. Overall: hold.">
        <div class="tf3-top"><span>Terafab · Go / No-go poll</span><span class="tf3-t">T– <b id="tf3T">19</b> months to volume</span></div>
        <ol class="tf3-rows">${POLL.map(([k, v, c, s], i) => `<li style="--d:${(.15 + i * .26).toFixed(2)}s"><span class="tf3-k">${k}</span><span class="tf3-v">${v}</span><span class="tf3-s ${c}">${s}</span></li>`).join("")}</ol>
        <p class="tf3-res" style="--d:${(.3 + POLL.length * .26).toFixed(2)}s">Poll result: <b>HOLD</b><span>3 go · 4 hold · 3 still on the clock</span></p>
      </div>
      <div class="tf3-ctl"><button type="button" class="k-b" id="tf3Go">Poll again</button><p class="cf1-say">The ground systems are go. The chip itself is still a promise, and the first hard proof is a working test chip from Austin around mid-2027.</p></div>
    </div>${capLS("Status as of Nov 25, 2026, my calls. Site: Texas governor’s office; Manufacturing Dive. Starmind: the FCC. Payback, test chip and volume: SpaceX’s Q3 2026 earnings call. Starmind launch: Musk at the Baron Investment Conference (Nov 2026). Process: Reuters, via The Standard. Lithography: SpaceX’s Q3 call; Reuters via TrendForce. Funding: SpaceX’s S-1. Merger: SpaceX’s Q3 2026 call.", "Status as of Nov 25, 2026. SpaceX; FCC; Texas.")}`,
  init: fr => {
    const con = fr.querySelector("#tf3Con"), t = fr.querySelector("#tf3T");
    const months = Math.max(0, Math.round((Date.UTC(2028, 6, 1) - Date.now()) / (30.44 * 864e5)));
    t.textContent = months;
    const run = () => { con.classList.remove("run"); void con.offsetWidth; con.classList.add("run"); };
    K.onEnter(fr, run);
    fr.querySelector("#tf3Go").addEventListener("click", run);
  } };
})();
window.KX = (() => {
  const NS = "http://www.w3.org/2000/svg";
  const S = (tag, attrs = {}, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
  const pt = (svg, e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const m = svg.getScreenCTM(); return m ? p.matrixTransform(m.inverse()) : { x: 0, y: 0 }; };
  function dragSVG(el, svg, fn, { start, end } = {}) {
    let on = false;
    el.addEventListener("pointerdown", e => { on = true; el.setPointerCapture(e.pointerId); start && start(e); const p = pt(svg, e); fn(p.x, p.y, e); e.preventDefault(); });
    el.addEventListener("pointermove", e => { if (!on) return; const p = pt(svg, e); fn(p.x, p.y, e); });
    const stop = e => { if (on) { on = false; end && end(e); } };
    el.addEventListener("pointerup", stop); el.addEventListener("pointercancel", stop);
    el.style.touchAction = "none"; el.style.cursor = "grab";
  }
  const E = {
    lin: t => t, out: t => 1 - (1 - t) ** 3, in: t => t * t * t,
    io: t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2,
    back: t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2,
    bounce: t => { const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + .75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + .9375; return n * (t -= 2.625 / d) * t + .984375; }
  };
  function tween(dur, fn, ease = E.out, alive = () => true) {
    return new Promise(res => {
      if (K.paused()) { fn(1, 1); return res(); }
      const t0 = performance.now();
      const st = now => { if (!alive()) return res(); const k = Math.max(0, Math.min(1, (now - t0) / dur)); fn(ease(k), k); if (k < 1) requestAnimationFrame(st); else res(); };
      requestAnimationFrame(st);
    });
  }
  const wait = (ms, alive = () => true) => new Promise(r => setTimeout(r, K.paused() || !alive() ? 0 : ms));
  function story(fr, fn) {
    let gen = 0;
    const run = () => { const my = ++gen; fn(() => my === gen && fr.isConnected && K.active(fr)); };
    K.onEnter(fr, run);
    return { run, stop: () => gen++ };
  }
  const ping = (el, cls = "xk-pg") => { if (!el) return; el.classList.remove(cls); void el.getBoundingClientRect(); el.classList.add(cls); };
  const $ = (fr, s) => fr.querySelector(s), $$ = (fr, s) => [...fr.querySelectorAll(s)];
  const tap = (el, fn) => { el.addEventListener("click", fn); el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(e); } }); };
  const usd = (v, d = 0) => "$" + v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  const along = (path, t) => { const L = path.getTotalLength(), p = path.getPointAtLength(Math.max(0, Math.min(1, t)) * L); return [p.x, p.y]; };
  const cap = t => `<p class="cap">${t}</p>`;
  const capLS = (l, s) => `<p class="cap"><span class="cap-l">${l}</span><span class="cap-s">${s}</span></p>`;
  return { NS, S, pt, dragSVG, E, tween, wait, story, ping, $, $$, tap, usd, along, cap, capLS };
})();
(() => {
const A = window.AX, { S, $, $$, tween, wait, story, ping, tap, E, capLS, dragSVG, pt } = KX;
const USD = [100, 70, 40, 20, 17.5, 8.5, 4.95, 0];
A["paycheck-1d"] = {
  html: inner => inner,
  init: (fr, root) => {
    (window.AX["paycheck-1a"].init || (() => {}))(fr, root);
    const v = $(fr, ".pc1"), svg = $(fr, ".pc1 svg"), r = $(fr, "#pc1R"), rc = $(fr, ".pc1-rcpt");
    const X = i => 12 + i * 436 / 7, Y = u => 30 - Math.sqrt(Math.min(u, 100) / 100) * 26;
    const d = USD.map((u, i) => `${i ? "L" : "M"}${X(i).toFixed(1)} ${Y(u).toFixed(1)}`).join(" ");
    r.insertAdjacentHTML("beforebegin", `<div class="xpc1a-bar"><button type="button" class="k-b go" id="xpc1aGo">▶ Replay 50 years</button>
      <svg viewBox="0 0 460 36" class="xpc1a-sp" aria-hidden="true"><path d="${d} V36 H12 Z" class="xpc1a-area"/><path d="${d}" class="xpc1a-ln"/>
      ${USD.map((u, i) => `<circle cx="${X(i).toFixed(1)}" cy="${Y(u).toFixed(1)}" r="2" class="xpc1a-pt"/>`).join("")}<circle r="5" class="xpc1a-dot" id="xpc1aDot"/></svg></div>`);
    const C = 2 * Math.PI * 30;
    svg.insertAdjacentHTML("beforeend", `<g class="xpc1a-pie"><circle cx="242" cy="150" r="30" fill="none" stroke="var(--rule)" stroke-width="9"/>
      <circle cx="242" cy="150" r="30" fill="none" stroke="var(--amber)" stroke-width="9" stroke-dasharray="${(C * .29).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 242 150)" class="xpc1a-arc" style="--c:${(C * .29).toFixed(1)}"/>
      <text x="242" y="157" text-anchor="middle" class="xpc1a-pct">29%</text><text x="242" y="198" text-anchor="middle" font-size="11" class="t-strong">of revenue is interest</text><text x="242" y="211" text-anchor="middle" font-size="10">Robinhood, Q3 2026</text></g><g id="xpc1aFall"></g>`);
    const fall = $(fr, "#xpc1aFall"), dot = $(fr, "#xpc1aDot");
    let prev = +(v.dataset.e || 0);
    const onEra = () => {
      const e = +(v.dataset.e || 0); if (e === prev) return;
      const n0 = Math.round(USD[prev] / 5), n1 = Math.round(USD[e] / 5);
      for (let i = n1; i < n0; i++) {
        const g = S("g", { class: "xpc1a-coin" }, fall), y = 226 - i * 6;
        S("ellipse", { cx: 242, cy: y, rx: 26, ry: 6.5, fill: "#e0b25a", stroke: "#b8862f", "stroke-width": .8 }, g);
        const dx = (Math.random() - .5) * 150, rot = (Math.random() - .5) * 140, dl = (i - n1) * 30;
        setTimeout(() => tween(900, (k, raw) => { g.setAttribute("transform", `translate(${(dx * raw).toFixed(1)} ${(raw * raw * (250 - y) - Math.sin(raw * Math.PI) * 24).toFixed(1)}) rotate(${(rot * raw).toFixed(1)} 242 ${y})`); g.setAttribute("opacity", (1 - raw * raw).toFixed(2)); }, E.lin).then(() => g.remove()), dl);
      }
      ping(rc, "xpc1a-pr"); ping($(fr, "#pc1Odo"), "xpc1a-odo");
      prev = e;
    };
    new MutationObserver(onEra).observe(v, { attributes: true, attributeFilter: ["data-e"] });
    let cx = X(prev);
    K.raf(fr, () => { cx += (X(+(v.dataset.e || 0)) - cx) * .14; const i = Math.min(6, Math.floor((cx - 12) / (436 / 7))), f = (cx - X(i)) / (436 / 7); dot.setAttribute("cx", cx.toFixed(1)); dot.setAttribute("cy", (Y(USD[i]) + (Y(USD[i + 1]) - Y(USD[i])) * f).toFixed(1)); });
    let gen = 0;
    $(fr, "#xpc1aGo").addEventListener("click", async () => {
      const my = ++gen;
      for (let i = 0; i < 8; i++) { if (my !== gen || !K.active(fr)) return; r.value = i; r.dispatchEvent(new Event("input")); await wait(i ? 1000 : 600); }
    });
    r.addEventListener("pointerdown", () => gen++);
  } };
{ const h = A["paycheck-1d"].html; A["paycheck-1d"].html = inner => h(A["paycheck-1a"].html(inner)); }
A["paycheck-2d"] = {
  html: inner => inner,
  init: (fr, root) => {
    (window.AX["paycheck-2a"].init || (() => {}))(fr, root);
    const top = $(fr, ".pc2-top"), svg = $(fr, ".pc2 svg"), go = $(fr, "#pc2Go"), say = $(fr, "#pc2Say"), env = $(fr, ".pc2-env"), pc2 = $(fr, ".pc2");
    top.insertAdjacentHTML("beforeend", `<div class="k-seg xpc2a-seg"><button type="button" class="k-b xpc2a-t" data-v="here">Paycheck here</button><button type="button" class="k-b xpc2a-t" data-v="away">Paycheck elsewhere</button></div>`);
    const fx = S("g", { class: "xpc2a-fx" }), ws = [];
    svg.insertBefore(fx, $(fr, "#pc2Coins"));
    for (let k = 0; k < 5; k++) { const w = S("path", { class: "xpc2a-wave", fill: ["var(--amber)", "var(--beat)", "var(--violet)", "#9fe7ff", "var(--coral)"][k] }, fx); ws.push({ w, lvl: 0, tgt: 0 }); }
    svg.insertAdjacentHTML("beforeend", `<g class="xpc2a-rival"><rect x="380" y="8" width="72" height="44" rx="8" fill="var(--ink-2)" stroke="var(--coral)"/><text x="416" y="27" text-anchor="middle" font-size="10.5" class="tc">another app</text><text x="416" y="42" text-anchor="middle" font-size="9.5" class="tf">gets the paycheck</text></g>`);
    let mode = "here", ph = 0;
    const drops = [];
    K.tabs(fr, ".xpc2a-t", m => { mode = m; pc2.dataset.x = m; if (m === "away") say.innerHTML = "<b>Paycheck elsewhere:</b> nothing new lands, so the card, retirement and savings have to be sold one by one. Once the paycheck lands, Vlad says, the money is Robinhood’s to lose."; else say.innerHTML = "<b>14</b> Robinhood business lines now pass $100 million a year. Each gets easier to sell once the paycheck lands in the same app."; });
    go.addEventListener("click", () => { ping(env, "xpc2a-pour"); }, true);
    K.onEnter(fr, () => { const b = $(fr, '.xpc2a-t[data-v="here"]'); b && b.click(); });
    K.loop(fr, n => { if (mode === "here" && n % 7 === 0) go.click(); }, 1000);
    K.raf(fr, dt => {
      ph += dt / 300;
      ws.forEach((o, k) => {
        const f = $(fr, "#pc2F" + k), h = +(f.getAttribute("height") || 0);
        const tgt = mode === "away" ? Math.max(0, o.tgt - dt / 400) : h;
        if (mode === "away") o.tgt = tgt; else { if (h > o.tgt + .5) { for (let j = 0; j < 4; j++) drops.push({ x: 60 + k * 84, y: 256 - o.lvl, vx: (Math.random() - .5) * 60, vy: -60 - Math.random() * 50, c: S("circle", { r: 1.8, fill: "#e8eef3" }, fx) }); } o.tgt = h; }
        o.lvl += (o.tgt - o.lvl) * Math.min(1, dt / 160);
        f.style.opacity = 0;
        const x0 = 22 + k * 84, y = 256 - o.lvl; let d = `M${x0} ${y.toFixed(1)}`;
        for (let x = x0; x <= x0 + 76; x += 4) d += ` L${x} ${(y + Math.sin(ph + x / 9 + k) * (o.lvl > 1 ? 1.6 : 0)).toFixed(1)}`;
        o.w.setAttribute("d", o.lvl > .3 ? d + ` V256 H${x0} Z` : "");
      });
      for (let i = drops.length - 1; i >= 0; i--) { const p = drops[i]; p.vy += 300 * dt / 1000; p.x += p.vx * dt / 1000; p.y += p.vy * dt / 1000; p.c.setAttribute("cx", p.x.toFixed(1)); p.c.setAttribute("cy", p.y.toFixed(1)); if (p.vy > 0 && p.y > 250) { p.c.remove(); drops.splice(i, 1); } }
    });
  } };
{ const h = A["paycheck-2d"].html; A["paycheck-2d"].html = inner => h(A["paycheck-2a"].html(inner)); }
})();
(() => {
const A = window.AX, { S, $, $$, tween, wait, ping, tap, E, capLS, dragSVG } = KX;
const QV = [["Q2 ’25", 1.0, "~1B"], ["Q3 ’25", 2.3, "2.3B"], ["Q4 ’25", 8.5, "8.5B"], ["Q1 ’26", 8.8, "8.8B"], ["Q2 ’26", 13.6, "13.6B"], ["Q3 ’26", 16.4, "16.4B"]];
A["contracts-2d"] = {
  html: inner => inner,
  init: (fr, root) => {
    (window.AX["contracts-2a"].init || (() => {}))(fr, root);
    const row = $(fr, ".ct2-row"), px = $(fr, "#ct2Px");
    row.insertAdjacentHTML("afterend", `<div class="xct2a-ch"><svg viewBox="0 0 460 70" class="xk-svg"><path d="M0 35 H460" stroke="var(--grid)"/><path id="xct2aPoll" class="xct2a-poll"/><path id="xct2aPx" class="xct2a-px"/><circle r="3.5" id="xct2aDot" class="xct2a-dot"/><text x="456" y="12" text-anchor="end" font-size="10" class="ta">price, every trade</text><text x="456" y="66" text-anchor="end" font-size="10" class="tf">poll, once a week</text></svg>
      <button type="button" class="k-b xct2a-news" id="xct2aN">⚡ Breaking news</button></div><p class="xct2a-flash" id="xct2aF"></p>`);
    const H = [], poll = [];
    let pollV = 58, tick = 0;
    const Y = v => 66 - (v - 30) / 50 * 62;
    K.loop(fr, () => {
      const v = parseInt(px.textContent) || 50; H.push(v); poll.push(pollV); if (H.length > 92) { H.shift(); poll.shift(); }
      tick++; if (tick % 60 === 0) pollV = Math.round(H.slice(-30).reduce((a, b) => a + b, 0) / 30);
      const d = H.map((h, i) => `${i ? "L" : "M"}${(i * 5).toFixed(1)} ${Y(h).toFixed(1)}`).join(" ");
      $(fr, "#xct2aPx").setAttribute("d", d);
      $(fr, "#xct2aPoll").setAttribute("d", poll.map((h, i) => `${i ? "L" : "M"}${(i * 5).toFixed(1)} ${Y(h).toFixed(1)}`).join(" "));
      const dot = $(fr, "#xct2aDot"); dot.setAttribute("cx", (H.length - 1) * 5); dot.setAttribute("cy", Y(H[H.length - 1]));
    }, 250);
    const news = [["l", "Store traffic up 30%, says a data vendor"], ["r", "Supplier flags a weak quarter"]];
    let ni = 0;
    $(fr, "#xct2aN").addEventListener("click", async () => {
      const [s, txt] = news[ni++ % 2], f = $(fr, "#xct2aF"); f.innerHTML = `<b>BREAKING:</b> ${txt}. <span>The price moves now. The poll waits for next week.</span>`; ping(f, "on");
      for (let i = 0; i < 6; i++) { const b = $(fr, s === "l" ? ".ct2-y" : ".ct2-n"); b && b.click(); await wait(170); }
    });
  } };
{ const h = A["contracts-2d"].html; A["contracts-2d"].html = inner => h(A["contracts-2a"].html(inner)); }
A["contracts-3d"] = {
  html: inner => inner,
  init: (fr, root) => {
    (window.AX["contracts-3a"].init || (() => {}))(fr, root);
    const r = $(fr, "#ct3R"), svg = $(fr, ".ct3 svg"), ct3 = $(fr, ".ct3");
    svg.insertAdjacentHTML("beforeend", `<g class="xct3a-valve" transform="translate(150 128)"><circle r="9" fill="var(--ink-2)" stroke="var(--beat)" stroke-width="1.6"/><g class="xct3a-wh"><path d="M-7 0 H7 M0 -7 V7" stroke="var(--beat)" stroke-width="2"/></g></g>
      <g class="xct3a-rev"><rect x="186" y="240" width="150" height="30" rx="5" fill="rgba(63,214,200,.12)" stroke="var(--amber)"/><text x="196" y="253" font-size="9.5" class="tk ta">Q3 ’26 REVENUE</text><text x="196" y="265" font-size="10.5" class="tp">$173M, more than crypto</text></g>`);
    r.closest(".k-row").insertAdjacentHTML("beforebegin", `<div class="xct3a-strip">${QV.map(([q, v, l], i) => `<button type="button" data-i="${i}"><i style="--h:${(v / 16.4 * 100).toFixed(0)}%"></i><b>${l}</b><span>${q}</span></button>`).join("")}</div>`);
    const bs = $$(fr, ".xct3a-strip button");
    bs.forEach(b => b.addEventListener("click", () => { r.value = b.dataset.i; r.dispatchEvent(new Event("input")); }));
    let last = -1;
    K.raf(fr, () => { const i = +r.value; if (i === last) return; last = i; bs.forEach(b => b.classList.toggle("on", +b.dataset.i === i)); bs.forEach(b => b.classList.toggle("past", +b.dataset.i <= i)); ct3.dataset.xi = i; });
  } };
{ const h = A["contracts-3d"].html; A["contracts-3d"].html = inner => h(A["contracts-3a"].html(inner)); }
})();
(() => {
const A = window.AX, { S, $, $$, tween, wait, ping, tap, E, capLS, dragSVG, along } = KX;
A["cuda-1d"] = {
  html: inner => inner,
  init: (fr, root) => {
    (window.AX["cuda-1c"].init || (() => {}))(fr, root);
    const svg = $(fr, ".son svg"), r = $(fr, "#sonR"), SX = [62, 146, 230, 314, 398];
    svg.insertAdjacentHTML("beforeend", `<path class="xcu1a-wave" d="M26 108 ${Array.from({ length: 41 }, (_, i) => `L${26 + i * 10.2} ${(108 + Math.sin(i * .9) * 1.4).toFixed(1)}`).join(" ")}"/>
      <g class="xcu1a-br"><path d="M26 106 Q230 96 434 106" class="xcu1a-arc"/>${Array.from({ length: 21 }, (_, i) => { const x = 26 + i * 20.4, y = 106 - Math.sin(i / 20 * Math.PI) * 5; return `<path d="M${x.toFixed(1)} ${y.toFixed(1)} V${(y + 6).toFixed(1)}" class="xcu1a-pl" style="--i:${i}"/>`; }).join("")}</g>
      <g id="xcu1aTag" class="xcu1a-tag"><rect x="-28" y="-34" width="56" height="18" rx="9"/><text y="-21.5" text-anchor="middle" font-size="10" id="xcu1aT">50 yrs</text></g>
      <rect x="22" y="104" width="420" height="140" fill="transparent" class="xcu1a-hit"/>`);
    const tag = $(fr, "#xcu1aTag"), t = $(fr, "#xcu1aT"), son = $(fr, ".son");
    const LBL = ["50 yrs deep", "5 yrs deep", "½ yr deep", "5%: a puddle", "1%: a puddle"];
    let cx = 62;
    const hit = $(fr, ".xcu1a-hit");
    dragSVG(hit, svg, x => { let i = 0, b = 1e9; SX.forEach((s, k) => { if (Math.abs(s - x) < b) { b = Math.abs(s - x); i = k; } }); if (+r.value !== i) { r.value = i; r.dispatchEvent(new Event("input")); } });
    K.raf(fr, () => { const i = +r.value; cx += (SX[i] - cx) * .12; tag.setAttribute("transform", `translate(${cx.toFixed(1)} 168)`); t.textContent = LBL[i]; son.classList.toggle("xcu1a-big", i >= 3); });
  } };
{ const h = A["cuda-1d"].html; A["cuda-1d"].html = inner => h(A["cuda-1c"].html(inner)); }
})();
(() => {
const A = window.AX, { S, $, $$, tween, wait, ping, tap, E, capLS, dragSVG, along } = KX;
const YEARS = [1850, 1919, 2000, 2024, 2026];
A["circular-2d"] = {
  html: inner => inner,
  init: (fr, root) => {
    (window.AX["circular-2b"].init || (() => {}))(fr, root);
    const trn = $(fr, ".trn"), svg = $(fr, ".trn svg"), tks = $$(fr, ".trn-tk"), loco = $(fr, ".trn-car.loco");
    svg.insertAdjacentHTML("beforeend", `<g id="xci2aSm"></g>`);
    $(fr, ".trn svg").insertAdjacentHTML("afterend", `<div class="xci2a-tl"><svg viewBox="0 0 460 40" class="xk-svg"><path d="M16 18 H444" stroke="var(--rule)" stroke-width="2"/>${YEARS.map((y, i) => { const x = 30 + i * 100; return `<g class="xci2a-y" data-i="${i}"><circle cx="${x.toFixed(1)}" cy="18" r="5"/><text x="${x.toFixed(1)}" y="36" text-anchor="middle" font-size="10">${y === 1850 ? "1850s" : y}</text></g>`; }).join("")}<g id="xci2aK"><path d="M0 4 L-6 -6 H6 Z" fill="var(--amber)"/></g></svg></div>`);
    const sm = $(fr, "#xci2aSm"), K2 = $(fr, "#xci2aK"), tl = $(fr, ".xci2a-tl svg"), XS = YEARS.map((y, i) => 30 + i * 100);
    let kx = XS[0];
    dragSVG(tl, tl, x => { let i = 0, b = 1e9; XS.forEach((s, k) => { if (Math.abs(s - x) < b) { b = Math.abs(s - x); i = k; } }); tks[i].dispatchEvent(new PointerEvent("pointerdown")); tks[i].click(); });
    K.loop(fr, () => { if (!loco) return; const r = loco.getBoundingClientRect(), m = svg.getScreenCTM(); if (!m || !r.width) return; const p = new DOMPoint(r.x + r.width / 2, r.y).matrixTransform(m.inverse()); const c = S("circle", { cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: 2.5, class: "xci2a-puff" }, sm); tween(1400, k => { c.setAttribute("cy", (p.y - k * 24).toFixed(1)); c.setAttribute("r", (2.5 + k * 6).toFixed(1)); c.setAttribute("opacity", (.6 * (1 - k)).toFixed(2)); }, E.out).then(() => c.remove()); }, 260);
    K.raf(fr, () => { const i = tks.findIndex(b => b.classList.contains("on")); if (i < 0) return; kx += (XS[i] - kx) * .15; K2.setAttribute("transform", `translate(${kx.toFixed(1)} 6)`); $$(fr, ".xci2a-y").forEach((g, k) => g.classList.toggle("on", k === i)); trn.classList.toggle("xci2a-bad", trn.dataset.ok === "0"); });
  } };
{ const h = A["circular-2d"].html; A["circular-2d"].html = inner => h(A["circular-2b"].html(inner)); }
})();
(() => {
const A = window.AX, { S, $, $$, tween, wait, ping, tap, E, capLS, dragSVG, along } = KX;
A["robots-1d"] = {
  html: inner => inner,
  init: (fr, root) => {
    (window.AX["robots-1a"].init || (() => {}))(fr, root);
    const lg = $(fr, ".lg1"), svg = $(fr, ".lg1 svg");
    svg.insertAdjacentHTML("beforeend", `<g class="xrb1a-c" transform="translate(372 40)"><text x="0" y="0" font-size="9.5" class="tk tf" text-anchor="middle">JOINT MOTORS</text><text y="28" text-anchor="middle" class="xrb1a-n" id="xrb1aN">2</text><text y="44" text-anchor="middle" font-size="9.5" class="tf" id="xrb1aS">drive motors</text></g>
      <g class="xrb1a-tag" transform="translate(360 108) rotate(6)"><path d="M-36 -14 H30 L40 0 L30 14 H-36 Z" fill="#e0b25a"/><circle cx="28" cy="0" r="3" fill="#07101d"/><text x="-4" y="-2" text-anchor="middle" font-size="9" font-weight="900" style="fill:#07101d">UNITREE R1</text><text x="-4" y="10" text-anchor="middle" font-size="11" font-weight="900" style="fill:#07101d">from $5,900</text></g>`);
    const N = $(fr, "#xrb1aN"), Sx = $(fr, "#xrb1aS");
    const onM = () => { const r = lg.dataset.m === "r"; lg.classList.add("xrb1a-mv"); setTimeout(() => lg.classList.remove("xrb1a-mv"), 1500); K.count(N, r ? 28 : 2, { from: r ? 2 : 28, dur: 1300 }); Sx.textContent = r ? "about 30 in a humanoid" : "drive motors in an EV"; };
    new MutationObserver(onM).observe(lg, { attributes: true, attributeFilter: ["data-m"] });
  } };
{ const h = A["robots-1d"].html; A["robots-1d"].html = inner => h(A["robots-1a"].html(inner)); }
A["robots-3d"] = {
  html: inner => inner,
  init: (fr, root) => {
    (window.AX["robots-3a"].init || (() => {}))(fr, root);
    const svg = $(fr, ".pb1 svg"), carG = $(fr, "#pb1Car"), road = $(fr, "#pb1Road"), r = $(fr, "#pb1R");
    svg.insertAdjacentHTML("afterbegin", `<g id="xrb3aTr"></g>`);
    svg.insertAdjacentHTML("beforeend", `<g class="xrb3a-sp" transform="translate(296 132)"><path d="M-30 0 A30 30 0 0 1 30 0" class="xrb3a-arc"/><path d="M-30 0 A30 30 0 0 1 30 0" class="xrb3a-arcv" id="xrb3aA" pathLength="100"/><text y="-6" text-anchor="middle" class="xrb3a-n" id="xrb3aN">0</text><text y="8" text-anchor="middle" font-size="8.5" class="tf">paid rides / week</text></g>`);
    const tr = $(fr, "#xrb3aTr"), N = $(fr, "#xrb3aN"), Ar = $(fr, "#xrb3aA");
    carG.classList.add("xk-grab");
    let px = null;
    const L = road.getTotalLength();
    dragSVG(carG, svg, x => { let a = 0, b = L; for (let k = 0; k < 20; k++) { const m = (a + b) / 2; if (road.getPointAtLength(m).x < x) a = m; else b = m; } const p = road.getPointAtLength(a), q = road.getPointAtLength(Math.min(L, a + 1)); carG.setAttribute("transform", `translate(${p.x.toFixed(1)} ${(p.y - 3).toFixed(1)}) rotate(${(Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI).toFixed(1)})`); });
    K.raf(fr, () => {
      const m = (carG.getAttribute("transform") || "").match(/translate\(([-\d.]+) ([-\d.]+)\)/); if (!m) return;
      const x = +m[1], y = +m[2] + 3, rides = Math.max(0, Math.round((214 - y) / 150 * 500000 / 1000) * 1000);
      N.textContent = rides >= 1000 ? Math.round(rides / 1000) + "K" : "0"; Ar.style.strokeDasharray = `${(rides / 500000 * 100).toFixed(1)} 100`;
      if (px !== null && Math.abs(x - px) > .8) { const c = S("circle", { cx: x.toFixed(1), cy: (y - 2).toFixed(1), r: 3, class: "xrb3a-t" }, tr); tween(1200, k => { c.setAttribute("opacity", (.7 * (1 - k)).toFixed(2)); c.setAttribute("r", (3 + k * 2).toFixed(1)); }).then(() => c.remove()); }
      px = x;
    });
  } };
{ const h = A["robots-3d"].html; A["robots-3d"].html = inner => h(A["robots-3a"].html(inner)); }
})();
(() => {
const A = window.AX, { S, $, $$, tween, wait, ping, tap, E, capLS, dragSVG, along } = KX;
const PROF = { tele: [95, 20, 15], video: [25, 95, 60], fleet: [60, 55, 95] };
A["physical-2d"] = {
  html: inner => inner,
  init: (fr, root) => {
    (window.AX["physical-2a"].init || (() => {}))(fr, root);
    const hd = $(fr, ".hd2"), svg = $(fr, ".hd2 svg");
    svg.insertAdjacentHTML("beforeend", `<rect x="406" y="${222}" width="36" height="0" class="xph2a-fill" id="xph2aF"/>`);
    svg.insertAdjacentHTML("afterend", `<div class="xph2a-prof">${["Exact motions", "Variety", "Scale"].map((n, i) => `<p><span>${n}</span><i><b data-i="${i}"></b></i></p>`).join("")}</div>`);
    const F = $(fr, "#xph2aF"); let lvl = 0;
    const upd = () => { const p = PROF[hd.dataset.t] || PROF.tele; $$(fr, ".xph2a-prof b").forEach((b, i) => b.style.width = p[i] + "%"); };
    new MutationObserver(upd).observe(hd, { attributes: true, attributeFilter: ["data-t"] });
    K.loop(fr, () => { lvl = lvl >= 24 ? 4 : lvl + 1; F.setAttribute("height", lvl); F.setAttribute("y", 222 - lvl); }, 500);
    upd();
  } };
{ const h = A["physical-2d"].html; A["physical-2d"].html = inner => h(A["physical-2a"].html(inner)); }
})();
(() => {
const A = window.AX, { S, $, $$, tween, wait, ping, tap, E, capLS, dragSVG, along } = KX;
const stars = (n, x, y, w, h, seed) => { let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; return Array.from({ length: n }, () => `<circle cx="${(x + r() * w).toFixed(1)}" cy="${(y + r() * h).toFixed(1)}" r="${(.5 + r() * 1.1).toFixed(1)}" class="xbi-star" style="animation-delay:${(-r() * 4).toFixed(1)}s"/>`).join(""); };
A["bias-1d"] = {
  html: inner => inner,
  init: (fr, root) => {
    const svg = $(fr, ".b1 svg");
    svg.insertAdjacentHTML("beforeend", `<defs><marker id="xbi1aH" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="var(--amber)"/></marker></defs>
      <g class="xbi1a-tw">${stars(26, 18, 46, 274, 182, 5)}</g>
      <g id="xbi1aA" class="xk-grab"><path d="M0 -6 V-76" class="xbi1a-ar" marker-end="url(#xbi1aH)"/><circle r="9" class="xbi1a-h"/><text x="8" y="-40" font-size="9" class="ta">woman − man</text></g>
      <rect x="14" y="160" width="282" height="72" fill="transparent" id="xbi1aHit" style="cursor:ew-resize"/>
      <text x="155" y="240" text-anchor="middle" font-size="9.5" class="ta xbi1a-hint">← drag the arrow →</text>`);
    $(fr, ".b1-st").style.display = "none";
    const ar = $(fr, "#xbi1aA"), say = $(fr, ".b1 .cf1-say");
    const Y = x => x <= 150 ? 196 : 196 - (x - 150) / 90 * 8;
    let x = 60, held = 0, tgt = 60;
    const T = [[60, "man", "woman", "<b>man → woman.</b> The arrow is a direction in the map: the difference between the two words."], [150, "king", "queen", "<b>king + the same arrow → queen.</b> The direction means something wherever you move it."], [240, "programmer", "homemaker", "<b>programmer + the same arrow → homemaker.</b> A 2016 study found this in a popular word map. The map learned the stereotype from its training text."]];
    let last = -1;
    const place = () => {
      ar.setAttribute("transform", `translate(${x.toFixed(1)} ${Y(x).toFixed(1)})`);
      let k = 0, b = 1e9; T.forEach((t, i) => { if (Math.abs(t[0] - x) < b) { b = Math.abs(t[0] - x); k = i; } });
      if (b < 14 && k !== last) { last = k; say.innerHTML = T[k][3]; }
    };
    dragSVG($(fr, "#xbi1aHit"), svg, nx => { held = Date.now(); tgt = Math.max(60, Math.min(240, nx)); });
    dragSVG(ar, svg, nx => { held = Date.now(); tgt = Math.max(60, Math.min(240, nx)); });
    K.onEnter(fr, () => { held = 0; x = tgt = 60; last = -1; $$(fr, ".b1-big").forEach(t => { const v = parseInt(t.textContent); K.count(t, v, { dur: 1600, fmt: n => Math.round(n) + "%" }); }); });
    let stop = 0; K.loop(fr, () => { if (Date.now() - held < 6000) return; stop = (stop + 1) % 3; tgt = T[stop][0]; }, 2600);
    K.raf(fr, dt => { x += (tgt - x) * Math.min(1, dt / 220); place(); });
  } };
{ const h = A["bias-1d"].html; A["bias-1d"].html = inner => h(A["bias-1a"].html(inner)); }
})();
(() => {
const A = window.AX, { S, $, $$, tween, wait, ping, tap, E, capLS, dragSVG, along } = KX;
A["health-2d"] = {
  html: inner => inner,
  init: (fr, root) => {
    const svg = $(fr, ".h2 svg"), tops = $$(fr, ".h2-l:not(.lo):not(.good)"), bars = $$(fr, ".h2-bar"), say = $(fr, ".h2 .cf1-say");
    svg.insertAdjacentHTML("beforeend", `<g id="xhe2aEd" class="xhe2a-ed"><rect x="-12" y="-14" width="24" height="56" rx="6"/><text y="54" text-anchor="middle" font-size="8.5" class="ta">base editor</text></g><g id="xhe2aFx"></g><text x="446" y="148" text-anchor="end" font-size="10" class="ta" id="xhe2aN">patients: 0</text>`);
    const ed = $(fr, "#xhe2aEd"), fx = $(fr, "#xhe2aFx");
    const FIX = { A: "G", G: "A", C: "T", T: "C" };
    let ex = 70, n = 0, busy = 0, held = 0;
    const lit = bars.filter(b => !b.classList.contains("ok"));
    const fixAt = async i => {
      if (busy) return; busy = 1; tops.forEach(t => t.classList.remove("bad", "xhe2a-good")); const t = tops[i]; t.classList.add("bad");
      const x0 = ex, x1 = 70 + i * 22; await tween(700, k => { ex = x0 + (x1 - x0) * k; ed.setAttribute("transform", `translate(${ex.toFixed(1)} 96)`); }, E.io);
      await wait(250); t.textContent = FIX[t.textContent] || "G"; t.classList.remove("bad"); t.classList.add("xhe2a-good");
      for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2, l = S("path", { d: "M0 0 L0 -6", stroke: "var(--amber)", "stroke-width": 2, "stroke-linecap": "round" }, fx); tween(500, e => { l.setAttribute("transform", `translate(${(x1 + Math.cos(a) * 14 * e).toFixed(1)} ${(92 + Math.sin(a) * 14 * e).toFixed(1)}) rotate(${(a * 57 + 90).toFixed(0)})`); l.setAttribute("opacity", 1 - e); }).then(() => l.remove()); }
      n++; $(fr, "#xhe2aN").textContent = "patients: " + n; const b = lit[(n * 37) % lit.length]; b.classList.add("xhe2a-new"); ping(b, "xk-pg");
      say.innerHTML = `<b>Patient ${n}:</b> a new guide to the letter at position ${i + 1}, the same shell and the same editor. KJ’s editor took about six months to build, and the FDA cleared it in about a week.`;
      busy = 0;
    };
    tops.forEach((t, i) => { t.style.cursor = "pointer"; t.addEventListener("click", () => { held = Date.now(); fixAt(i); }); });
    K.onEnter(fr, () => { held = 0; n = 0; lit.forEach(b => b.classList.remove("xhe2a-new")); ed.setAttribute("transform", `translate(${ex} 96)`); });
    K.loop(fr, () => { if (Date.now() - held < 6000) return; fixAt(Math.floor(Math.random() * tops.length)); }, 2600);
    ed.setAttribute("transform", `translate(${ex} 96)`);
  } };
{ const h = A["health-2d"].html; A["health-2d"].html = inner => h(A["health-2a"].html(inner)); }
})();
(() => {
const A = window.AX, { S, $, $$, tween, wait, ping, tap, E, capLS, dragSVG, along } = KX;
A["terafab-1d"] = {
  html: inner => inner,
  init: (fr, root) => {
    (window.AX["terafab-1a"].init || (() => {}))(fr, root);
    const svg = $(fr, "#tf1Svg"), tf = $(fr, ".tf1"), CX = 230, CY = 146, R = 82;
    const at = (d, r = R) => [CX + r * Math.cos(d * Math.PI / 180), CY + r * Math.sin(d * Math.PI / 180)];
    let s = 9; const rr = () => (s = (s * 16807) % 2147483647) / 2147483647;
    svg.insertBefore(S("g", { class: "xtf1a-sky" }), svg.querySelector(".tf1-halo"));
    const sky = $(fr, ".xtf1a-sky"); for (let i = 0; i < 60; i++) S("circle", { cx: (rr() * 460).toFixed(1), cy: (40 + rr() * 222).toFixed(1), r: (.4 + rr()).toFixed(1), class: "xtf1a-st", style: `animation-delay:${(-rr() * 4).toFixed(1)}s` }, sky);
    svg.insertAdjacentHTML("beforeend", `<g id="xtf1aSat" class="xtf1a-sat"><rect x="-3" y="-3" width="6" height="6" rx="1"/><rect x="-14" y="-2.5" width="9" height="5" class="p"/><rect x="5" y="-2.5" width="9" height="5" class="p"/></g><g id="xtf1aFx"></g>`);
    const sat = $(fr, "#xtf1aSat"), fx = $(fr, "#xtf1aFx");
    let a = -120;
    const launch = async () => { const [x0, y0] = at(198, R), g = S("g", { class: "xtf1a-rk" }, fx); S("path", { d: "M0 -7 C2 -4 2 2 1.6 4 H-1.6 C-2 2 -2 -4 0 -7 Z" }, g); const fl = S("path", { d: "M-1.2 4.5 Q0 10 1.2 4.5", class: "fl" }, g); await tween(1800, k => { const x = x0 - 30 * k - 40 * k * k, y = y0 - 120 * k; g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(-20 - 25 * k).toFixed(0)})`); g.setAttribute("opacity", (1 - k * k).toFixed(2)); if (Math.random() < .5) { const p = S("circle", { cx: x.toFixed(1), cy: (y + 6).toFixed(1), r: 1.5, class: "xtf1a-sm" }, fx); tween(700, e => { p.setAttribute("r", (1.5 + e * 3).toFixed(1)); p.setAttribute("opacity", (.6 * (1 - e)).toFixed(2)); }).then(() => p.remove()); } }, E.in); g.remove(); };
    const chip = async () => { const [x0, y0] = at(126, R), g = S("rect", { x: -3.5, y: -3.5, width: 7, height: 7, rx: 1, class: "xtf1a-chip" }, fx); await tween(600, k => g.setAttribute("transform", `translate(${(x0 + (CX - x0) * .2 * Math.sin(k * Math.PI)).toFixed(1)} ${(y0 - 10 * Math.sin(k * Math.PI)).toFixed(1)}) scale(${(k * 1.3).toFixed(2)})`), E.out); await tween(2400, k => { const [x, y] = at(126 + 72 * k); g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`); }, E.lin); g.remove(); };
    K.loop(fr, n => { if (n % 4 === 0) launch(); }, 1000);
    K.loop(fr, () => { if (tf.querySelector('.k-b[data-v="next"].on')) chip(); }, 700);
    K.raf(fr, dt => { a += dt / 1000 * 22; const [x, y] = at(a, R + 26); sat.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a + 90).toFixed(0)})`); });
  } };
{ const h = A["terafab-1d"].html; A["terafab-1d"].html = inner => h(A["terafab-1a"].html(inner)); }
A["terafab-2d"] = {
  html: inner => inner,
  init: (fr, root) => {
    (window.AX["terafab-2a"].init || (() => {}))(fr, root);
    const svg = $(fr, ".tf2-svg"), ds = $$(fr, ".tf2-d"), pr = $(fr, "#tf2Pr");
    svg.insertAdjacentHTML("beforeend", `<g id="xtf2aInk"></g><rect x="0" y="0" width="260" height="250" fill="transparent" id="xtf2aHit" style="cursor:crosshair"/>`);
    $(fr, ".tf2-leg").insertAdjacentHTML("afterend", `<p class="xtf2a-t">probed: <b id="xtf2aN">0</b> of ${ds.length}</p>`);
    const ink = $(fr, "#xtf2aInk"), seen = new Set();
    const mark = d => { if (seen.has(d)) return; seen.add(d); const r = d.querySelector("rect"), x = +r.getAttribute("x") + 10, y = +r.getAttribute("y") + 10; if (d.classList.contains("b")) S("circle", { cx: x + 6, cy: y - 6, r: 2.6, class: "xtf2a-dot" }, ink); else S("path", { d: `M${x + 3} ${y - 9} l6 6 m0 -6 l-6 6`, class: "xtf2a-x" }, ink); $(fr, "#xtf2aN").textContent = seen.size; };
    ds.forEach(d => new MutationObserver(() => d.classList.contains("on") && mark(d)).observe(d, { attributes: true, attributeFilter: ["class"] }));
    dragSVG($(fr, "#xtf2aHit"), svg, (x, y) => { pr.style.transition = "none"; pr.style.transform = `translate(${x}px,${y}px)`; }, { end: e => { pr.style.transition = ""; const m = new DOMMatrix(getComputedStyle(pr).transform); let best = null, b = 1e9; ds.forEach(d => { const r = d.querySelector("rect"), cx = +r.getAttribute("x") + 10, cy = +r.getAttribute("y") + 10, dd = Math.hypot(cx - m.e, cy - m.f); if (dd < b) { b = dd; best = d; } }); best && best.dispatchEvent(new Event("click")); } });
    K.onEnter(fr, () => { seen.clear(); ink.innerHTML = ""; $(fr, "#xtf2aN").textContent = 0; ds.filter(d => d.classList.contains("on")).forEach(mark); });
  } };
{ const h = A["terafab-2d"].html; A["terafab-2d"].html = inner => h(A["terafab-2a"].html(inner)); }
A["terafab-3d"] = {
  html: inner => inner,
  init: (fr, root) => {
    (window.AX["terafab-3a"].init || (() => {}))(fr, root);
    const con = $(fr, "#tf3Con");
    $(fr, ".tf3-top").insertAdjacentHTML("afterend", `<div class="xtf3a-cd"><span>Volume target, Q3 2028</span><b id="xtf3aD">0</b><i>days</i><b id="xtf3aH">00</b><i>h</i><b id="xtf3aM">00</b><i>m</i><b id="xtf3aS">00</b><i>s</i></div>`);
    con.insertAdjacentHTML("beforeend", `<i class="xtf3a-scan"></i>`);
    const rows = $$(fr, ".tf3-rows li");
    rows.forEach(r => { r.classList.add("xk-hot"); r.addEventListener("click", () => ping(r, "xtf3a-re")); });
    const T = Date.UTC(2028, 6, 1);
    K.raf(fr, () => { const s = Math.max(0, (T - Date.now()) / 1000); $(fr, "#xtf3aD").textContent = Math.floor(s / 86400); $(fr, "#xtf3aH").textContent = String(Math.floor(s % 86400 / 3600)).padStart(2, "0"); $(fr, "#xtf3aM").textContent = String(Math.floor(s % 3600 / 60)).padStart(2, "0"); $(fr, "#xtf3aS").textContent = String(Math.floor(s % 60)).padStart(2, "0"); });
  } };
{ const h = A["terafab-3d"].html; A["terafab-3d"].html = inner => h(A["terafab-3a"].html(inner)); }
})();
(() => {
const A = window.AX, { S, $, $$, tween, wait, ping, E, capLS } = KX;
A["silicon-1d"] = {
  html: () => `<div class="k-col xsi1c">
      <p class="xk-hd"><b>Months by hand. A week with AI.</b><span>Two flaws, hidden in PHP for more than a decade.</span></p>
      <svg viewBox="0 0 460 220" class="xk-svg" aria-label="A long file of code with two flaws hidden for more than a decade. A manual scan crawls through it over months. An AI-assisted scan sweeps it in about a week and finds both flaws, as researchers at Wiz and Calif did with PHP in 2026.">
        <rect x="14" y="10" width="300" height="200" rx="6" fill="#060d18" stroke="var(--rule)"/>
        <g id="xsi1cCode"></g>
        <rect x="14" y="10" width="300" height="12" class="xsi1c-beam" id="xsi1cB"/>
        <g transform="translate(332 22)"><text font-size="9.5" class="tk tf">TIME SPENT</text><text y="30" class="xsi1c-n" id="xsi1cT">0 days</text>
          <text y="62" font-size="9.5" class="tk tf">FLAWS FOUND</text><text y="92" class="xsi1c-n c" id="xsi1cF">0 of 2</text>
          <text y="124" font-size="9.5" class="tk tf">WHO</text><text y="142" font-size="12" class="tp" id="xsi1cW">—</text>
          <text y="172" font-size="9.5" class="tk tf">HIDDEN FOR</text><text y="190" font-size="12" class="tp">10+ years</text></g>
      </svg>
      <div class="xk-ctl"><button type="button" class="k-b" id="xsi1cH">Scan by hand</button><button type="button" class="k-b go" id="xsi1cA">Scan with AI</button></div>
      <p class="xk-say" id="xsi1cSay"></p>
    </div>${capLS("Illustrative code and timing. Wiz Research on the PHP2Shell flaws (Oct 2026): one researcher with AI did in a week what used to take a world-class team months. Al Jazeera on the shutdowns after the Oct 21 fix.", "Illustrative. Wiz Research; Al Jazeera.")}`,
  init: fr => {
    const code = $(fr, "#xsi1cCode"), B = $(fr, "#xsi1cB"), say = $(fr, "#xsi1cSay");
    const r = K.rng(12), BUG = [11, 27];
    for (let i = 0; i < 32; i++) { const ind = i % 5 === 0 ? 0 : i % 5 < 3 ? 8 : 16, w = 50 + r() * 190; S("rect", { x: 40 + ind, y: (27 + i * 5.6).toFixed(1), width: Math.min(262 - ind, w).toFixed(1), height: 2.6, rx: 1, class: "xsi1c-l" + (BUG.includes(i) ? " bug" : ""), "data-i": i }, code); }
    for (let i = 0; i < 32; i += 4) S("text", { x: 20, y: (30 + i * 5.6).toFixed(1), "font-size": 5, class: "xsi1c-ln" }, code).textContent = 1200 + i * 37;
    let gen = 0;
    const scan = async ai => {
      const my = ++gen; let found = 0;
      $$(fr, ".xsi1c-l.bug").forEach(b => b.classList.remove("hit")); $(fr, "#xsi1cF").textContent = "0 of 2";
      $(fr, "#xsi1cH").classList.toggle("on", !ai); $(fr, "#xsi1cA").classList.toggle("on", !!ai);
      const days = ai ? 7 : 120, dur = ai ? 1800 : 6500;
      $(fr, "#xsi1cW").textContent = ai ? "one researcher + AI" : "a world-class team";
      B.classList.toggle("ai", !!ai);
      say.innerHTML = ai ? "Scanning with AI…" : "Reading by hand: line by line, for months…";
      await tween(dur, k => {
        if (my !== gen) return;
        const y = 22 + k * 180; B.setAttribute("y", y.toFixed(1));
        const d = Math.round(k * days); $(fr, "#xsi1cT").textContent = d >= 60 ? `${(d / 30).toFixed(1)} months` : `${d} days`;
        BUG.forEach(b => { const el = $(fr, `.xsi1c-l[data-i="${b}"]`), by = 27 + b * 5.6; if (y > by && !el.classList.contains("hit") && (ai || b === 11)) { el.classList.add("hit"); found++; $(fr, "#xsi1cF").textContent = `${found} of 2`; } });
      }, E.lin);
      if (my !== gen) return;
      say.innerHTML = ai ? "<b>A week, both flaws.</b> Wiz says one researcher with AI did in a week what used to take a world-class team months. When the fix shipped on October 21, governments and companies pulled sites offline worldwide." : "<b>Months, and one flaw still hiding.</b> The slow way leaves the window open. Now press <b>Scan with AI</b>.";
    };
    $(fr, "#xsi1cH").addEventListener("click", () => scan(0));
    $(fr, "#xsi1cA").addEventListener("click", () => scan(1));
    K.onEnter(fr, async () => { const my = gen; say.innerHTML = "Two flaws have hidden in this file for more than a decade."; await wait(700); if (my !== gen || !K.active(fr)) return; await scan(0); await wait(1000); if (K.active(fr) && gen === my + 1) scan(1); });
  } };
const LAY = [["Anywhere online", "billions of people", "PHP2Shell: an internet connection was enough. Fix: a patch, shipped Oct 21."],
  ["Site fence", "anyone who reaches the gate", ""],
  ["Building", "staff and contractors", "AI-written exploits for Siemens controllers need the building’s control network. Fix: isolate it, watch it."],
  ["Data hall", "badge holders", ""], ["Cage", "a few technicians", ""], ["Rack", "whoever holds the key", ""],
  ["Server and chip", "a tenant’s code, or a few hands", "GPUHammer: code on the same GPU; ECC costs 3–10%. TEE.fail: a probe under $1,000 on the memory bus."]];
const L = (i, body) => { const s = Math.pow(.42, i); return `<g class="xsi3b-L" data-i="${i}" transform="translate(${(149 - 125 * s).toFixed(4)} ${(115 - 95 * s).toFixed(4)}) scale(${s.toFixed(6)})">${body}</g>`; };
const pinB = (n, x, y, c, t, dx = 10) => `<g class="xsi3b-pin"><circle cx="${x}" cy="${y}" r="6.5" fill="${c}"/><text x="${x}" y="${y + 3.2}" text-anchor="middle" font-size="8" font-weight="900" style="fill:var(--ink)">${n}</text><text x="${x + dx}" y="${y + 3}" font-size="8" ${dx < 0 ? 'text-anchor="end"' : ""} style="fill:${c};font-weight:800">${t}</text></g>`;
const LAYERS = () => {
  const NODES = [[16, 20], [58, 10], [104, 26], [152, 8], [204, 28], [240, 56], [232, 112], [242, 168], [190, 180], [128, 170], [70, 182], [20, 152], [8, 96], [38, 60]];
  const L0 = NODES.map(([x, y], i) => { const [x2, y2] = NODES[(i + 1) % NODES.length]; return `<path d="M${x} ${y} L${x2} ${y2}" class="xsi3b-net"/>`; }).join("") +
    [[13, 72, 95], [3, 125, 55], [6, 178, 95], [9, 125, 135], [0, 72, 60], [4, 178, 60]].map(([i, x, y]) => `<path d="M${NODES[i][0]} ${NODES[i][1]} L${x} ${y}" class="xsi3b-net in"/>`).join("") +
    NODES.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" class="xsi3b-nd"/>`).join("") + pinB(1, 204, 28, "var(--amber)", "PHP2Shell", -10);
  const L1 = `<rect width="250" height="190" rx="6" class="o fence"/><rect x="-2" y="84" width="5" height="22" fill="#060d18"/><rect x="0" y="89" width="72" height="12" class="xsi3b-road"/><rect x="6" y="104" width="9" height="7" class="xsi3b-bx"/>
    ${[0, 1, 2].map(r => [0, 1, 2, 3, 4].map(c => `<rect x="${14 + c * 10}" y="${150 + r * 11}" width="7" height="8" rx="1" class="xsi3b-car"/>`).join("")).join("")}
    ${[[22, 22], [42, 34], [196, 24], [226, 40], [214, 156], [234, 136], [188, 172], [26, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" class="xsi3b-tree"/>`).join("")}<text x="8" y="14" font-size="8.5" class="xsi3b-lb">Site fence</text>`;
  const L2 = `<rect width="250" height="190" rx="4" class="o bld"/>${[14, 44, 182, 212].map(x => `<rect x="${x}" y="12" width="24" height="24" rx="2" class="xsi3b-bx"/><circle cx="${x + 12}" cy="24" r="8" class="xsi3b-fan"/>`).join("")}
    ${[60, 84, 108].map(y => `<rect x="198" y="${y}" width="40" height="18" rx="2" class="xsi3b-bx"/>`).join("")}<text x="218" y="140" text-anchor="middle" font-size="7" class="xsi3b-lb">generators</text>
    <rect x="12" y="74" width="44" height="26" rx="2" class="xsi3b-plc"/><text x="34" y="90" text-anchor="middle" font-size="7.5" class="xsi3b-lb">controls</text><path d="M56 87 H72" class="xsi3b-wire"/>
    ${pinB(2, 34, 62, "var(--beat)", "")}<text x="34" y="113" text-anchor="middle" font-size="8" style="fill:var(--beat);font-weight:800">PLC exploits</text><rect x="96" y="160" width="58" height="30" class="xsi3b-bx"/><text x="8" y="178" font-size="8.5" class="xsi3b-lb">Building</text>`;
  const row = y => { let s = ""; for (let x = 14; x + 9 <= 238; x += 11) s += `<rect x="${x}" y="${y}" width="9" height="14" rx="1" class="xsi3b-rk"/>`; return s; };
  const L3 = `<rect width="250" height="190" rx="3" class="o"/>${row(10)}${row(30)}${row(146)}${row(166)}
    <rect x="8" y="58" width="18" height="74" rx="2" class="xsi3b-bx"/><rect x="224" y="58" width="18" height="74" rx="2" class="xsi3b-bx"/><text x="17" y="95" text-anchor="middle" font-size="6" class="xsi3b-lb" transform="rotate(-90 17 95)">cooling</text><text x="233" y="95" text-anchor="middle" font-size="6" class="xsi3b-lb" transform="rotate(-90 233 95)">cooling</text>`;
  const L4 = `<rect width="250" height="190" rx="2" class="o cage"/><rect width="250" height="190" fill="url(#xsi3bMesh)" opacity=".7"/>${[14, 30, 46, 192, 208, 224].map(x => `<rect x="${x}" y="20" width="13" height="150" rx="1.5" class="xsi3b-rk"/>`).join("")}
    <rect x="100" y="172" width="50" height="18" fill="#060d18" opacity=".85"/><text x="125" y="184" text-anchor="middle" font-size="7" class="xsi3b-lb">locked door</text>`;
  const slab = y => `<rect x="12" y="${y}" width="226" height="9" rx="1.5" class="xsi3b-sv"/><circle cx="228" cy="${y + 4.5}" r="1.6" class="xsi3b-led xk-blink" style="animation-delay:${((y * 7) % 11) / 10}s"/>`;
  const L5 = `<rect width="250" height="190" rx="2" class="o"/><rect x="2" y="2" width="6" height="186" class="xsi3b-rail"/><rect x="242" y="2" width="6" height="186" class="xsi3b-rail"/>${[6, 18, 30, 42, 140, 152, 164, 176].map(slab).join("")}
    <rect x="12" y="58" width="56" height="74" rx="1.5" class="xsi3b-sv"/><rect x="182" y="58" width="56" height="74" rx="1.5" class="xsi3b-sv"/>`;
  const L6 = `<rect width="250" height="190" rx="3" class="o board"/>${[30, 62, 94, 126, 158, 190, 222].map(x => `<circle cx="${x}" cy="20" r="11" class="xsi3b-fan2"/><path d="M${x - 7} 20 H${x + 7} M${x} 13 V27" class="xsi3b-bl xk-spin" style="--t:${(1.2 + (x % 3) * .3).toFixed(1)}s"/>`).join("")}
    ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="16" y="${68 + i * 14}" width="50" height="7" rx="1" class="xsi3b-dimm"/>`).join("")}
    <rect x="92" y="62" width="62" height="62" rx="4" class="xsi3b-gpu"/><rect x="105" y="75" width="36" height="36" rx="2" class="xsi3b-die"/><text x="123" y="96" text-anchor="middle" font-size="8" class="xsi3b-lb" style="fill:var(--paper)">GPU</text>
    ${[62, 80, 98, 116].map(y => `<rect x="182" y="${y}" width="14" height="14" rx="1.5" class="xsi3b-mem"/><path d="M154 ${y + 7} H182" class="xsi3b-bus"/>`).join("")}<text x="189" y="142" text-anchor="middle" font-size="7" class="xsi3b-lb">memory</text>
    <path d="M168 112 C168 150 200 156 214 166" class="xsi3b-cable"/><rect x="200" y="164" width="40" height="18" rx="2" class="xsi3b-probe"/><text x="220" y="176" text-anchor="middle" font-size="7" style="fill:var(--coral);font-weight:800">probe</text><rect x="164" y="100" width="8" height="12" rx="1.5" class="xsi3b-clip"/>
    ${pinB(3, 98, 56, "var(--coral)", "GPUHammer", -10)}${pinB(4, 168, 90, "var(--coral)", "TEE.fail", 34)}`;
  return [L0, L1, L2, L3, L4, L5, L6].map((b, i) => L(i, b)).join("");
};
A["silicon-3d"] = {
  html: () => `<div class="k-col xsi3b">
      <p class="xk-hd"><b>The trust boundary moves to the building.</b><span>Zoom in: every layer shortens the list of people who can reach the chip.</span></p>
      <svg viewBox="0 0 460 236" class="xk-svg" aria-label="A zoom from anywhere online through the site fence, building, data hall, cage and rack down to the server, the GPU and its memory bus, with the attack that must stand at each layer: PHP2Shell from anywhere online, AI-written PLC exploits on the building's control network, GPUHammer as code on the same GPU, and TEE.fail with a probe on the memory bus.">
        <defs><clipPath id="xsi3bC"><rect x="14" y="10" width="270" height="210" rx="8"/></clipPath><pattern id="xsi3bMesh" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 0 L5 5 M5 0 L0 5" stroke="#2a3a4c" stroke-width=".35"/></pattern></defs>
        <rect x="14" y="10" width="270" height="210" rx="8" fill="#060d18" stroke="var(--rule)"/>
        <g clip-path="url(#xsi3bC)"><g id="xsi3bZ">${LAYERS()}</g></g>
        <g transform="translate(300 20)"><text font-size="9.5" class="tk tf">LAYER</text><text y="22" font-size="15" class="tp" id="xsi3bL"></text>
          <text y="50" font-size="9.5" class="tk tf">WHO CAN STAND HERE</text><text y="68" font-size="11.5" class="ta" id="xsi3bW1"></text><text y="82" font-size="11.5" class="ta" id="xsi3bW2"></text>
          <text y="108" font-size="9.5" class="tk tf">ATTACK THAT NEEDS THIS SPOT</text>${[0, 1, 2, 3, 4].map(j => `<text y="${126 + j * 14}" font-size="10.5" class="tp" id="xsi3bA${j}"></text>`).join("")}
          <g transform="translate(0 196)">${LAY.map((_, j) => `<rect x="${j * 21}" width="17" height="6" rx="3" class="xsi3b-dot"/>`).join("")}</g></g>
      </svg>
      <label class="k-row"><span>Zoom</span><input type="range" min="0" max="600" value="0" id="xsi3bR" aria-label="Zoom level"><b id="xsi3bRv">1 of 7</b></label>
      <p class="xk-say">Intel and AMD say attacks that need physical access are outside their chips’ threat model. For a data center holding the most valuable model on Earth, physical access is the whole scope.</p>
    </div>${capLS("Schematic, not to scale; who can stand where is illustrative. Wiz Research and Al Jazeera on PHP2Shell; the NSA, CISA, FBI, DOE and EPA advisory on Siemens S7 controllers; GPUHammer (2025); SecurityWeek on TEE.fail.", "Schematic. Wiz; NSA et al.; GPUHammer; SecurityWeek.")}`,
  init: fr => {
    const Z = $(fr, "#xsi3bZ"), r = $(fr, "#xsi3bR"), Ls = $$(fr, ".xsi3b-L"), dots = $$(fr, ".xsi3b-dot");
    const wrap = (s, n) => { const o = [""]; s.split(" ").forEach(x => { const t = (o[o.length - 1] + " " + x).trim(); if (t.length > n && o[o.length - 1]) o.push(x); else o[o.length - 1] = t; }); return o; };
    let v = 0, held = 0, last = -1, at = 0;
    const PER = 2300, T = 6 * PER + 4200;
    ["pointerdown", "keydown", "input"].forEach(ev => r.addEventListener(ev, () => { held = Date.now(); }));
    K.onEnter(fr, () => { held = 0; at = 0; r.value = 0; v = 0; last = -1; });
    K.raf(fr, dt => {
      if (Date.now() - held > 6000) {
        at = (at + dt) % T; let lv;
        if (at < 6 * PER) { const i = Math.floor(at / PER), f = (at % PER) / PER; lv = i + (f < .5 ? 0 : E.io((f - .5) / .5)); }
        else if (at < 6 * PER + 2600) lv = 6; else lv = 6 * (1 - E.io(Math.min(1, (at - 6 * PER - 2600) / 1600)));
        r.value = Math.round(lv * 100);
      }
      v += (+r.value - v) * Math.min(1, dt / 140);
      const lv = v / 100, s = Math.pow(1 / .42, lv);
      Z.setAttribute("transform", `translate(149 115) scale(${s.toFixed(5)}) translate(-149 -115)`);
      const i = Math.min(6, Math.round(lv));
      if (i !== last) {
        last = i; const [n, w, a] = LAY[i];
        $(fr, "#xsi3bL").textContent = n; $(fr, "#xsi3bRv").textContent = `${i + 1} of 7`;
        const ws = wrap(w, 26); $(fr, "#xsi3bW1").textContent = ws[0] || ""; $(fr, "#xsi3bW2").textContent = ws[1] || "";
        const ls = wrap(a || "None. This layer’s job is to keep people out.", 28); [0, 1, 2, 3, 4].forEach(j => { const el = $(fr, "#xsi3bA" + j); el.textContent = ls[j] || ""; el.setAttribute("class", a ? "tp" : "tf"); });
        Ls.forEach((g, k) => g.classList.toggle("on", k === i)); dots.forEach((d, k) => d.classList.toggle("on", k <= i));
      }
    });
  } };
})();
(() => {
const A = window.AX, { S, $, $$, tween, ping, E, capLS } = KX;
const f1 = v => (+v).toFixed(1);
const rnd = K.rng(7);
A["asic-1e"] = { html: () => {
    const DX = 158, DY = 76, D = 144;
    let cores = "", cells = "", traces = "";
    for (let r = 0; r < 16; r++) for (let c = 0; c < 16; c++) cores += `<rect x="${DX + 1 + c * 9}" y="${DY + 1 + r * 9}" width="7" height="7" rx="1" class="as1e-core"/>`;
    for (let r = 0; r < 12; r++) for (let c = 0; c < 12; c++) cells += `<rect x="${DX + 1 + c * 12}" y="${DY + 1 + r * 12}" width="10" height="10" rx="1.6" class="as1e-cell"/>`;
    for (let i = 0; i < 5; i++) { const y = 160 + i * 20; traces += `<path d="M0 ${y} H${40 + (i % 3) * 14} L${52 + (i % 3) * 14} ${y + 6} H92" class="as1e-tr"/><path d="M460 ${y + 8} H${420 - (i % 3) * 14} L${408 - (i % 3) * 14} ${y + 2} H368" class="as1e-tr"/>`; }
    const hbm = (x, y) => `<g class="as1e-hbm" transform="translate(${x} ${y})"><rect width="32" height="62" rx="3"/>${[1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M4 ${f1(i * 7.75)} H28"/>`).join("")}</g>`;
    return `<div class="k-col as1e" data-m="gpu">
      <svg viewBox="0 0 460 262" class="k-svg as1e-svg" id="as1eSvg" aria-label="One chip package seen from above, with memory stacks on both sides. In GPU mode, thousands of small cores each fetch their numbers from memory, so packets shuttle back and forth: about 640 picojoules for the trip and 3.7 for the multiply. In ASIC mode, the same die is one grid that reads each number once and passes it cell to cell in a diagonal wave, about 6 picojoules per multiply.">
        <defs><radialGradient id="as1eHeat" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f4977a" stop-opacity=".34"/><stop offset="1" stop-color="#f4977a" stop-opacity="0"/></radialGradient>
          <radialGradient id="as1eCool" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#3fd6c8" stop-opacity=".26"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient></defs>
        <text x="14" y="18" font-size="13" class="t-strong">Same math, different trips</text>
        <text x="14" y="33" font-size="10.5">A multiply costs 3.7 pJ. Fetching its number from memory costs 640 pJ.</text>
        <g class="as1e-pcb">${traces}</g>
        <rect x="96" y="46" width="268" height="206" rx="10" class="as1e-pkg"/>
        <rect x="100" y="50" width="260" height="198" rx="8" class="as1e-int"/>
        <circle cx="230" cy="148" r="118" fill="url(#as1eHeat)" class="as1e-heat"/><circle cx="230" cy="148" r="110" fill="url(#as1eCool)" class="as1e-cool"/>
        ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M136 ${92 + i * 22} H154 M306 ${92 + i * 22} H324" class="as1e-bus"/>`).join("")}${hbm(104, 82)}${hbm(104, 154)}${hbm(324, 82)}${hbm(324, 154)}
        <text x="120" y="232" text-anchor="middle" font-size="8.5" class="as1e-lbl">DRAM</text><text x="340" y="232" text-anchor="middle" font-size="8.5" class="as1e-lbl">DRAM</text>
        <rect x="${DX - 4}" y="${DY - 4}" width="${D + 8}" height="${D + 8}" rx="4" class="as1e-die"/>
        <g class="as1e-cores">${cores}</g><g class="as1e-cells">${cells}</g>
        <g id="as1ePk"></g>
        <text x="230" y="243" text-anchor="middle" font-size="9.5" class="as1e-cap g">GPU · thousands of general cores, any job</text>
        <text x="230" y="243" text-anchor="middle" font-size="9.5" class="as1e-cap a">ASIC · one grid built for one job</text>
        <g class="as1e-read" transform="translate(374 58)"><rect width="80" height="96" rx="6" class="as1e-box"/>
          <text x="40" y="17" text-anchor="middle" font-size="9">energy per multiply</text>
          <text x="40" y="47" text-anchor="middle" font-size="25" class="as1e-big" id="as1eBig">644</text>
          <text x="40" y="61" text-anchor="middle" font-size="9.5">picojoules</text>
          <rect x="10" y="72" width="60" height="6" rx="3" class="as1e-bt"/><rect x="10" y="72" width="60" height="6" rx="3" class="as1e-bf" id="as1eBar"/>
          <text x="40" y="91" text-anchor="middle" font-size="8.5" id="as1eX">every trip paid</text></g>
        <g class="as1e-leg" transform="translate(8 62)"><text font-size="8.5" class="as1e-k">LEDGER, 45 NM</text>
          <circle cx="4" cy="15" r="3" class="as1e-dc"/><text x="12" y="18" font-size="9.5">DRAM trip</text><text x="12" y="30" font-size="11" class="t-strong">640 pJ</text>
          <rect x="1" y="41" width="6" height="6" rx="1" class="as1e-mc"/><text x="12" y="48" font-size="9.5">multiply</text><text x="12" y="60" font-size="11" class="t-strong">3.7 pJ</text>
          <text y="80" font-size="9" class="as1e-k">ratio ≈ 170 : 1</text></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="gpu">GPU: fetch every time</button><button type="button" class="k-b" data-v="asic">ASIC: pass it along</button></div>
      <p class="cf1-say" id="as1eSay"></p>
    </div>${capLS("Energy per operation from Mark Horowitz’s 45 nm table (ISSCC 2014). The ASIC side assumes each read is shared across 256 multiplies, as in the first TPU’s rows (Jouppi et al., 2017). Grids drawn small. GPUs reuse data too, through caches and tensor cores.", "Horowitz, ISSCC 2014; Jouppi et al., 2017.")}`; },
  init: fr => {
    const col = $(fr, ".as1e"), pk = $(fr, "#as1ePk"), big = $(fr, "#as1eBig"), bar = $(fr, "#as1eBar"), xr = $(fr, "#as1eX"), say = $(fr, "#as1eSay");
    const cores = $$(fr, ".as1e-core"), cells = $$(fr, ".as1e-cell");
    const SAY = {
      gpu: "<b>Fetch every time:</b> a GPU’s thousands of cores can run any job, so each one pulls its numbers from memory as it goes. The multiply is cheap. The trip is about 170 times the price, and it’s paid on every token.",
      asic: "<b>Pass it along:</b> a chip built for one job reads each number once and hands it from cell to cell. Google’s first TPU did this with a grid of 65,536 multipliers, so one trip to memory feeds 256 of them."
    };
    let mode = "gpu", val = 644, ps = [], phase = 0, spawn = 0, lastLap = -1;
    const DX = 158, DY = 76, stacks = [[120, 113], [120, 185], [340, 113], [340, 185]];
    const setNum = v => { big.textContent = v >= 100 ? Math.round(v) : v.toFixed(1); bar.style.transform = `scaleX(${Math.max(.012, v / 644).toFixed(3)})`; };
    K.tabs(fr, ".k-b", v => {
      mode = v; col.dataset.m = v; say.innerHTML = SAY[v];
      const to = v === "gpu" ? 644 : 6.2, from = val;
      xr.textContent = v === "gpu" ? "every trip paid" : "≈100× less energy";
      tween(900, k => { val = from + (to - from) * k; setNum(val); }, E.io);
      ps.forEach(p => p.el.remove()); ps = []; phase = 0; lastLap = -1;
    }, "gpu");
    setNum(644);
    const dot = (cls, x, y) => S("circle", { r: 2.6, class: cls, cx: f1(x), cy: f1(y) }, pk);
    K.raf(fr, dt => {
      if (mode === "gpu") {
        spawn += dt;
        while (spawn > 45 && ps.length < 36) {
          spawn -= 45;
          const [sx, sy] = stacks[Math.floor(rnd() * 4)], c = Math.floor(rnd() * 16), r = Math.floor(rnd() * 16);
          const tx = DX + 4.5 + c * 9, ty = DY + 4.5 + r * 9, my = sy + (rnd() - .5) * 40;
          const by = 92 + Math.floor(rnd() * 6) * 22, pts = [[sx, my], [sx < 230 ? 136 : 324, by], [sx < 230 ? DX - 4 : DX + 148, by], [tx, by], [tx, ty]];
          ps.push({ el: dot("as1e-pc", pts[0][0], pts[0][1]), pts, t: 0, back: false, core: cores[r * 16 + c] });
        }
        if (spawn > 45) spawn = 45;
        ps = ps.filter(p => {
          p.t += dt / 900;
          if (p.t >= 1 && !p.back) { p.back = true; p.t = 0; p.pts = p.pts.slice().reverse(); p.core.classList.add("hit"); setTimeout(() => p.core.classList.remove("hit"), 260); }
          if (p.t >= 1 && p.back) { p.el.remove(); return false; }
          const L = p.pts.slice(1).map((q, i) => Math.hypot(q[0] - p.pts[i][0], q[1] - p.pts[i][1])), T = L.reduce((a, b) => a + b, 0);
          let d = p.t * T, i = 0; while (i < L.length - 1 && d > L[i]) { d -= L[i]; i++; }
          const a = p.pts[i], b = p.pts[i + 1], k = L[i] ? d / L[i] : 0;
          p.el.setAttribute("cx", f1(a[0] + (b[0] - a[0]) * k)); p.el.setAttribute("cy", f1(a[1] + (b[1] - a[1]) * k));
          return true;
        });
      } else {
        phase += dt / 1000 * 11;
        const lap = Math.floor(phase / 8);
        cells.forEach((el, k) => { const r = Math.floor(k / 12), c = k % 12, raw = phase - (r + c), d = ((raw % 8) + 8) % 8; el.setAttribute("class", "as1e-cell" + (raw < 0 ? "" : d < 1.4 ? " on" : d < 4 ? " tr" : "")); });
        if (lap !== lastLap) { lastLap = lap;
          for (let r = 0; r < 12; r += 2) { const y = DY + 6 + r * 12; const pts = [[120, y], [DX + 2, y]]; ps.push({ el: dot("as1e-pa", pts[0][0], pts[0][1]), pts, t: 0 }); }
        }
        ps = ps.filter(p => { p.t += dt / 380; if (p.t >= 1) { p.el.remove(); return false; } const [a, b] = p.pts; p.el.setAttribute("cx", f1(a[0] + (b[0] - a[0]) * p.t)); p.el.setAttribute("cy", f1(a[1])); return true; });
      }
    });
  } };
function hexD(r) { return [...Array(6)].map((_, i) => { const a = Math.PI / 3 * i - Math.PI / 2; return (i ? "L" : "M") + f1(r * Math.cos(a)) + " " + f1(r * Math.sin(a)); }).join(" ") + " Z"; }
const HE_LONG = "M188 146 H226 C246 146 246 86 266 86 H286 C306 86 306 206 326 206 H346 C366 206 366 146 386 146 H404";
A["health-1e"] = { html: () => {
    const CH = `M44 146 H188 ${HE_LONG.slice(8)} H432`;
    const pores = y0 => [...Array(9)].map((_, i) => `<rect x="-1.6" y="${y0 + i * 6}" width="3.2" height="3.4" rx="1" class="he1e-pore"/>`).join("");
    return `<div class="k-col he1e" data-m="ai">
      <svg viewBox="0 0 460 262" class="k-svg he1e-svg" id="he1eSvg" aria-label="A glass lab-on-a-chip. Molecules designed by AI stream in from the left and race through the cheap half to the first gate, Phase I, which asks whether a drug is safe: 21 of 24 AI-discovered molecules passed, against an industry norm of 40 to 65 percent. Past it, the channel winds slowly through the expensive half to Phase II, which asks whether a drug works: 4 of 10 passed, about the usual 30 to 40 percent. One molecule, rentosertib, reached Phase III in September 2026.">
        <defs><linearGradient id="he1eGl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#16314c" stop-opacity=".55"/><stop offset="1" stop-color="#0a1626" stop-opacity=".9"/></linearGradient>
          <linearGradient id="he1eHalf" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3fd6c8" stop-opacity=".1"/><stop offset=".46" stop-color="#3fd6c8" stop-opacity=".02"/><stop offset=".54" stop-color="#f4977a" stop-opacity=".03"/><stop offset="1" stop-color="#f4977a" stop-opacity=".11"/></linearGradient></defs>
        <text x="14" y="18" font-size="13" class="t-strong">AI passes the cheap test, not the expensive one</text>
        <text x="14" y="33" font-size="10.5">AI-discovered molecules through each phase of trials. Each hexagon is a molecule.</text>
        <rect x="10" y="46" width="440" height="200" rx="16" fill="url(#he1eGl)" class="he1e-glass"/>
        <rect x="10" y="46" width="440" height="200" rx="16" fill="url(#he1eHalf)"/>
        <path d="M24 52 H436" class="he1e-sheen"/>
        <text x="28" y="68" font-size="9.5" class="he1e-k c">THE CHEAP HALF</text><text x="28" y="80" font-size="9">AI made it fast</text>
        <text x="432" y="68" text-anchor="end" font-size="9.5" class="he1e-k x">THE EXPENSIVE HALF</text><text x="432" y="80" text-anchor="end" font-size="9">barely moved</text>
        <path d="M207 58 V234" class="he1e-mid"/>
        <path d="${CH}" class="he1e-bed"/><path d="${CH}" class="he1e-ch"/><path d="${HE_LONG}" class="he1e-slow"/>
        <circle cx="40" cy="146" r="17" class="he1e-res"/><text x="40" y="178" text-anchor="middle" font-size="9">AI designs</text><text x="40" y="189" text-anchor="middle" font-size="9">molecules</text>
        <circle cx="432" cy="146" r="15" class="he1e-res out"/><text x="432" y="126" text-anchor="middle" font-size="9" class="t-strong">Phase III</text>
        <g transform="translate(188 0)" class="he1e-gate"><path d="M0 116 V176" class="he1e-mem"/>${pores(120)}</g>
        <g transform="translate(404 0)" class="he1e-gate"><path d="M0 116 V176" class="he1e-mem"/>${pores(120)}</g>
        <text x="188" y="100" text-anchor="middle" font-size="9.5" class="he1e-k">PHASE I</text><text x="188" y="111" text-anchor="middle" font-size="9">is it safe?</text>
        <text x="380" y="100" text-anchor="middle" font-size="9.5" class="he1e-k">PHASE II</text><text x="380" y="111" text-anchor="middle" font-size="9">does it work?</text>
        <g class="he1e-st" transform="translate(178 196)"><text text-anchor="end" font-size="20" class="he1e-n" id="he1eN1">21 of 24</text><text y="13" text-anchor="end" font-size="9" id="he1eA1">passed</text><text y="24" text-anchor="end" font-size="9" id="he1eB1">industry 40–65%</text></g>
        <g class="he1e-st" transform="translate(440 192)"><text text-anchor="end" font-size="20" class="he1e-n" id="he1eN2">4 of 10</text><text y="13" text-anchor="end" font-size="9" id="he1eA2">passed</text><text y="24" text-anchor="end" font-size="9" id="he1eB2">industry 30–40%</text></g>
        <g id="he1eM"></g>
        <path id="he1eFast" d="M44 146 H188" fill="none" stroke="none"/><path id="he1eLong" d="${HE_LONG}" fill="none" stroke="none"/><path id="he1eOut" d="M404 146 H432" fill="none" stroke="none"/>
        <g class="he1e-star" transform="translate(432 146)"><path d="${hexD(6.4)}"/><circle r="2.2"/></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="ai">AI-discovered</button><button type="button" class="k-b" data-v="ind">Industry average</button></div>
      <p class="cf1-say" id="he1eSay"></p>
    </div>${capLS("BCG’s 2024 analysis in Drug Discovery Today: molecules from AI-native biotechs through December 2023, a small sample. Rentosertib: Insilico, by its own account, via News-Medical (Sept 2026). Flow and speeds are illustrative.", "BCG, 2024; News-Medical, Sept 2026.")}`; },
  init: fr => {
    const col = $(fr, ".he1e"), g = $(fr, "#he1eM"), say = $(fr, "#he1eSay");
    const P1 = $(fr, "#he1eFast"), P2 = $(fr, "#he1eLong"), P3 = $(fr, "#he1eOut"), L1 = P1.getTotalLength(), L2 = P2.getTotalLength(), L3 = P3.getTotalLength();
    const T = id => $(fr, "#" + id);
    const RATE = { ai: [21 / 24, .4], ind: [.52, .35] };
    const TXT = { ai: [["21 of 24", "passed", "industry 40–65%"], ["4 of 10", "passed", "industry 30–40%"]], ind: [["40–65%", "typical pass rate", "AI: 21 of 24"], ["30–40%", "typical pass rate", "AI: 4 of 10"]] };
    const SAY = {
      ai: "<b>AI-discovered:</b> 21 of 24 molecules passed Phase I, which asks whether a drug is safe, far above the usual rate. Then 4 of 10 passed Phase II, which asks whether it works: about the usual rate. One, rentosertib, reached Phase III in September 2026.",
      ind: "<b>Industry average:</b> 40–65% of drugs pass Phase I and about 30–40% pass Phase II. AI’s edge shows up in the cheap test, and mostly disappears in the expensive one."
    };
    let mode = "ai", ms = [], acc = 0;
    K.tabs(fr, ".k-b", v => {
      mode = v; col.dataset.m = v; say.innerHTML = SAY[v];
      TXT[v].forEach((r, i) => { T("he1eN" + (i + 1)).textContent = r[0]; T("he1eA" + (i + 1)).textContent = r[1]; T("he1eB" + (i + 1)).textContent = r[2]; ping(T("he1eN" + (i + 1))); });
    }, "ai");
    const mol = () => { const e = S("g", { class: "he1e-mol", transform: "translate(44 146)" }, g); S("path", { d: hexD(4.6) }, e); S("circle", { r: 1.6 }, e); return e; };
    const put = (m, p, d, dy = 0) => { const q = p.getPointAtLength(d); m.x = q.x; m.y = q.y + dy; m.el.setAttribute("transform", `translate(${f1(m.x)} ${f1(m.y)})`); };
    K.raf(fr, dt => {
      acc += dt; if (acc > 780 && ms.length < 30) { acc = 0; const [a, b] = RATE[mode]; ms.push({ el: mol(), st: 0, d: 0, p1: rnd() < a, p2: rnd() < b, wob: rnd() * 6.28, fall: 0, x: 44, y: 146 }); }
      ms = ms.filter(m => {
        if (m.st === 0) { m.d += dt / 1000 * 118; if (m.d >= L1) { m.d = 0; m.st = m.p1 ? 1 : 9; m.el.classList.add(m.p1 ? "ok1" : "no"); } else put(m, P1, m.d, Math.sin(m.d / 9 + m.wob) * 2.4); }
        else if (m.st === 1) { m.d += dt / 1000 * 29; if (m.d >= L2) { m.d = 0; m.st = m.p2 ? 2 : 9; m.el.classList.add(m.p2 ? "ok2" : "no"); } else put(m, P2, m.d); }
        else if (m.st === 2) { m.d += dt / 1000 * 40; if (m.d >= L3) { m.el.remove(); return false; } put(m, P3, m.d); }
        else { m.fall += dt; m.x -= dt * .02; m.y += dt * .05; m.el.setAttribute("transform", `translate(${f1(m.x)} ${f1(m.y)})`); m.el.style.opacity = Math.max(0, 1 - m.fall / 900).toFixed(3); if (m.fall > 900) { m.el.remove(); return false; } }
        return true;
      });
    });
  } };
A["gpulife-1e"] = { html: () => {
    const X = a => 52 + a * 42, FY = 186;
    const R = [["Vera Rubin", 0, "rubin"], ["Blackwell", 1.9, "bw"], ["H100", 4.2, "h100"], ["A100", 6.6, "a100"]];
    const rack = ([n, a, id]) => `<g class="gl1e-rk" data-a="${a}" id="gl1e_${id}" transform="translate(${f1(X(a))} ${FY})">
        <rect x="-17" y="-78" width="34" height="78" rx="3" class="gl1e-cab"/>${[...Array(6)].map((_, i) => `<rect x="-13" y="${-72 + i * 11}" width="26" height="8" rx="1.5" class="gl1e-sl"/><circle cx="-8.5" cy="${-68 + i * 11}" r="1.5" class="gl1e-led" style="animation-delay:${(-rnd() * 2).toFixed(2)}s"/><circle cx="-3.5" cy="${-68 + i * 11}" r="1.5" class="gl1e-led" style="animation-delay:${(-rnd() * 2).toFixed(2)}s"/><rect x="2" y="${-69.5 + i * 11}" width="8" height="3" rx="1" class="gl1e-port"/>`).join("")}
        <rect x="-17" y="4" width="34" height="5" rx="2" class="gl1e-vt"/><rect x="-17" y="4" width="34" height="5" rx="2" class="gl1e-vf"/>
        <text y="19" text-anchor="middle" font-size="10" class="t-strong">${n}</text>
        <g class="gl1e-stamp" transform="rotate(-12)"><rect x="-25" y="-52" width="50" height="16" rx="2"/><text x="0" y="-40.5" text-anchor="middle" font-size="8.5">OBSOLETE?</text></g></g>`;
    const line = (a, cls, lab, an = "start") => `<path d="M${f1(X(a))} 106 V${FY + 24}" class="gl1e-line ${cls}"/><text x="${f1(X(a) + (an === "end" ? -4 : 4))}" y="102" text-anchor="${an}" font-size="9" class="gl1e-ln ${cls}">${lab}</text>`;
    return `<div class="k-col gl1e" data-m="books">
      <svg viewBox="0 0 460 262" class="k-svg gl1e-svg" id="gl1eSvg" aria-label="A data hall laid along an age line from zero to nine years. Four generations of GPU racks sit at their rough ages: Vera Rubin, new; Blackwell, about two; H100, about four; A100, about six and a half. On the books, each loses value in a straight line over five to six years. In Michael Burry's view, chips are obsolete in two to three, and depreciation is understated by about $176 billion over 2026 to 2028. In the market, older chips move down the menu, and CoreWeave rents A100s through 2029, nine years after launch.">
        <defs><linearGradient id="gl1eFl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14283f"/><stop offset="1" stop-color="#07101d" stop-opacity="0"/></linearGradient></defs>
        <text x="14" y="18" font-size="13" class="t-strong">Six years on the books. Obsolete in three?</text>
        <text x="14" y="33" font-size="10.5">Four generations of GPU racks, by age. Judge them three ways.</text>
        <text x="14" y="56" font-size="9" class="gl1e-mw"><tspan class="t-strong">Vera Rubin:</tspan> 10× Blackwell’s throughput per megawatt</text>
        <g class="gl1e-zones"><rect x="${X(0) - 20}" y="${FY + 42}" width="84" height="8" rx="2" class="gl1e-z z1"/><rect x="${X(2) - 20}" y="${FY + 42}" width="126" height="8" rx="2" class="gl1e-z z2"/><rect x="${X(5) - 20}" y="${FY + 42}" width="189" height="8" rx="2" class="gl1e-z z3"/>
          <text x="${X(0) - 18}" y="${FY + 60}" font-size="8.5">train frontier models</text><text x="${X(2) - 18}" y="${FY + 60}" font-size="8.5">serve them</text><text x="${X(5) - 18}" y="${FY + 60}" font-size="8.5">fine-tuning, batch, second owners</text></g>
        <rect x="30" y="${FY}" width="400" height="22" fill="url(#gl1eFl)"/>
        <path d="M30 ${FY} H430" class="gl1e-floor"/><path d="M30 ${FY + 24} H430" class="gl1e-axis"/>
        ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(a => `<path d="M${X(a)} ${FY + 24} v4" class="gl1e-tk"/><text x="${X(a)}" y="${FY + 37}" text-anchor="middle" font-size="8.5" class="gl1e-yr">${a}</text>`).join("")}
        <text x="${X(9) + 8}" y="${FY + 37}" font-size="8.5" class="gl1e-yr">yrs</text>
        ${line(3, "burry", "Burry: 3 yrs")}${line(6, "book", "books: 6 yrs")}${line(9, "mkt", "rented to 9", "end")}
        ${R.map(rack).join("")}
        <g class="gl1e-new" id="gl1eNew" transform="translate(52 70)"><rect x="-12" y="-9" width="24" height="18" rx="2"/><path d="M-6 -9 V-13 M0 -9 V-13 M6 -9 V-13 M-6 9 V13 M0 9 V13 M6 9 V13"/><text y="-17" text-anchor="middle" font-size="8">next flagship</text></g>
        <g class="gl1e-read" transform="translate(338 8)"><rect width="114" height="54" rx="6" class="gl1e-box"/>
          <text x="57" y="15" text-anchor="middle" font-size="9" id="gl1eK">useful life on the books</text>
          <text x="57" y="38" text-anchor="middle" font-size="21" class="gl1e-big" id="gl1eBig">5–6 yrs</text>
          <text x="57" y="49" text-anchor="middle" font-size="8.5" id="gl1eS">hyperscalers’ depreciation</text></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="books">The books</button><button type="button" class="k-b" data-v="burry">Burry</button><button type="button" class="k-b" data-v="mkt">The market</button></div>
      <p class="cf1-say" id="gl1eSay"></p>
    </div>${capLS("Ages approximate. Burry on X (Nov 2025), via StreetInsider. Vera Rubin per Nvidia (July 2026). A100 contract through 2029: CoreWeave, via TheStreet (Sept 2026). The menu, from training to serving to cheaper work, is my read.", "Burry; Nvidia; CoreWeave.")}`; },
  init: fr => {
    const col = $(fr, ".gl1e"), say = $(fr, "#gl1eSay"), big = $(fr, "#gl1eBig"), k = $(fr, "#gl1eK"), s = $(fr, "#gl1eS"), nw = $(fr, "#gl1eNew"), rk = $$(fr, ".gl1e-rk");
    const V = { books: a => Math.max(0, 1 - a / 6), burry: a => Math.max(0, 1 - a / 3), mkt: () => 1 };
    const READ = { books: ["useful life on the books", "5–6 yrs", "hyperscalers’ depreciation"], burry: ["understated, 2026–28", "$176B", "Burry’s estimate"], mkt: ["A100s still rented at", "age 9", "CoreWeave, through 2029"] };
    const SAY = {
      books: "<b>The books:</b> hyperscalers depreciate GPU servers over five to six years, so each rack loses value in a straight line and the A100 is all but written off.",
      burry: "<b>Burry:</b> Nvidia ships on a two- to three-year cycle, and Vera Rubin gets 10 times Blackwell’s throughput per megawatt. Count chips as dead at three and depreciation is understated by about $176 billion over 2026–2028.",
      mkt: "<b>The market:</b> old GPUs move down the menu, from training to serving to cheaper work and second owners. CoreWeave signed an A100 contract that runs through 2029, nine years after the chip launched."
    };
    K.tabs(fr, ".k-b", v => {
      col.dataset.m = v; say.innerHTML = SAY[v]; [k.textContent, big.textContent, s.textContent] = READ[v]; ping(big);
      rk.forEach(r => { const val = V[v](+r.dataset.a); r.style.setProperty("--v", val.toFixed(3)); r.classList.toggle("dead", val === 0); });
    }, "books");
    let t = 0;
    K.raf(fr, dt => { t = (t + dt) % 4400; const p = Math.min(1, t / 900); nw.setAttribute("transform", `translate(52 ${f1(70 + 26 * E.bounce(p))})`); nw.style.opacity = (t < 2800 ? 1 : Math.max(0, 1 - (t - 2800) / 700)).toFixed(3); });
  } };
A["physical-1e"] = { html: inner => {
    const d = document.createElement("div"); d.innerHTML = A["physical-1a"].html(inner);
    const svg = d.querySelector("svg");
    svg.querySelectorAll(".hd-cloud:not(.empty), .hd-w, .hd-tok, .hd-fun, .hd-chip").forEach(e => e.remove());
    svg.querySelectorAll("text").forEach(t => { if (t.textContent === "model" || /15 trillion tokens/.test(t.textContent)) t.remove(); });
    const CL = [[-50, 8, 19], [-26, -8, 26], [4, -14, 28], [34, -4, 24], [54, 9, 17], [0, 12, 24], [-32, 14, 17], [28, 14, 19]];
    const WORDS = ["code", "law", "news", "recipes", "forums", "math", "poems", "reviews", "papers", "wikis", "manuals", "lyrics", "chats", "patents", "essays", "tests"];
    let rows = "";
    for (let i = 0; i < 26; i++) { let x = 58, row = ""; while (x < 184) { const w = 6 + Math.floor(rnd() * 20); if (rnd() < .17) { const word = WORDS[Math.floor(rnd() * WORDS.length)]; row += `<text x="${x}" y="${i * 7 + 4.5}" font-size="6.6" class="ph1e-wd">${word}</text>`; x += word.length * 3.5 + 4; } else { row += `<rect x="${x}" y="${i * 7 + 1}" width="${w}" height="2.4" rx="1.2" class="ph1e-ln"/>`; x += w + 3; } } rows += row; }
    const circles = CL.map(([dx, dy, r]) => `<circle cx="${120 + dx}" cy="${110 + dy}" r="${r * .92}"/>`).join("");
    const left = `<g class="ph1e">
        <defs><clipPath id="ph1eCl">${circles}</clipPath>
          <radialGradient id="ph1eGlow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#3fd6c8" stop-opacity=".45"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient></defs>
        <g class="ph1e-cloud">${circles}</g>
        <g clip-path="url(#ph1eCl)"><g class="ph1e-scroll">${rows}<g transform="translate(0 182)">${rows}</g></g></g>
        <g id="ph1eTk"></g>
        <circle cx="120" cy="204" r="36" fill="url(#ph1eGlow)" class="ph1e-glow"/>
        <g class="ph1e-chip" transform="translate(120 204)"><rect x="-27" y="-13" width="54" height="26" rx="4"/>${[-18, -9, 0, 9, 18].map(x => `<path d="M${x} -13 V-18 M${x} 13 V18"/>`).join("")}<text y="4" text-anchor="middle" font-size="10.5" class="t-strong">model</text></g>
        <text x="120" y="238" text-anchor="middle" font-size="12" class="ph1e-n" id="ph1eN">~15 trillion tokens</text>
        <text x="120" y="250" text-anchor="middle" font-size="9">read by Llama 3</text></g>`;
    svg.querySelector(".hd-div").insertAdjacentHTML("afterend", left);
    svg.setAttribute("aria-label", "Two panels. Language models: a cloud already full of text, code, law, news, recipes, forums, math and poems, pours its tokens into a model, about 15 trillion for Llama 3. Robots: the cloud is empty, there's no internet of hands, so a camera films a hand folding a towel, and the robot data grows from 270,000 to half a million hours while success on the same tasks rises from 64% to 99%.");
    return d.innerHTML;
  },
  init: (fr, root) => {
    (A["physical-1a"].init || (() => {}))(fr, root);
    const g = $(fr, "#ph1eTk"), n = $(fr, "#ph1eN");
    let ts = [], acc = 0, t0 = 0, run = false;
    const fmtT = v => v >= 1e12 ? (v / 1e12).toFixed(1) + " trillion tokens" : v >= 1e9 ? (v / 1e9).toFixed(0) + " billion tokens" : Math.round(v).toLocaleString("en-US") + " tokens";
    K.onEnter(fr, () => { t0 = performance.now(); run = true; });
    K.raf(fr, (dt, now) => {
      if (run) { const p = Math.min(1, (now - t0) / 3000), e = p * p * p; n.textContent = p >= 1 ? "~15 trillion tokens" : fmtT(15e12 * e); if (p >= 1) run = false; }
      acc += dt;
      while (acc > 50) { acc -= 50; if (ts.length > 44) break; const x0 = 76 + rnd() * 88, e = S("rect", { width: 4, height: 3, rx: .8, class: "ph1e-tok", x: f1(x0 - 2), y: 132 }, g); ts.push({ e, x0, y0: 130 + rnd() * 10, t: 0, sp: .75 + rnd() * .5 }); }
      ts = ts.filter(o => { o.t += dt / 1000 * o.sp; if (o.t >= 1) { o.e.remove(); return false; } const k = E.in(o.t), x = o.x0 + (120 - o.x0) * k, y = o.y0 + (190 - o.y0) * o.t; o.e.setAttribute("x", f1(x - 2)); o.e.setAttribute("y", f1(y - 1.5)); o.e.style.opacity = (o.t > .85 ? (1 - o.t) / .15 : 1).toFixed(3); return true; });
    });
  } };
function acD(x1, x2, y) { let d = `M${x1} ${y}`; for (let x = x1, i = 0; x < x2; x += 6, i++) d += ` Q${x + 3} ${y + (i % 2 ? 6 : -6)} ${x + 6} ${y}`; return d; }
A["bloom-1e"] = { html: () => {
    const Y1 = 106, Y2 = 212;
    const AC = [[47, 93], [131, 167], [205, 239], [277, 313]];
    const clips = AC.map(([a, b], i) => `<clipPath id="bl1eC${i}"><rect x="${a}" y="${Y1 - 9}" width="${b - a}" height="18"/></clipPath>`).join("");
    const acs = AC.map(([a, b], i) => `<path d="M${a} ${Y1} H${b}" class="bl1e-acb"/><g clip-path="url(#bl1eC${i})"><path class="bl1e-ac" d="${acD(a - 12, b + 12, Y1)}"/></g>`).join("");
    const dc = (x1, x2, y) => `<path d="M${x1} ${y} H${x2}" class="bl1e-dcb"/><path d="M${x1} ${y} H${x2}" class="bl1e-dc"/>`;
    const st = (x, y, w, name, sub, icon, conv) => `<g class="bl1e-st${conv ? " cv" : ""}" transform="translate(${x} ${y})"><rect x="${-w / 2}" y="-17" width="${w}" height="34" rx="5"/>${icon}<text y="30" text-anchor="middle" font-size="9.5" class="t-strong">${name}</text><text y="40" text-anchor="middle" font-size="8.5">${sub}</text>${conv ? `<g class="bl1e-heat"><path d="M-6 -21 q-3 -5 0 -10 q3 -5 0 -10"/><path d="M0 -21 q-3 -5 0 -10 q3 -5 0 -10"/><path d="M6 -21 q-3 -5 0 -10 q3 -5 0 -10"/></g>` : ""}</g>`;
    const IC = {
      tower: `<path d="M-6 12 L0 -12 L6 12 M-4 4 H4 M-5 8 H5 M-3 -2 H3 M-9 -6 H9" class="bl1e-ic"/>`,
      xf: `<circle cx="-4" r="6" class="bl1e-ic"/><circle cx="4" r="6" class="bl1e-ic"/>`,
      sw: `<path d="M-9 4 H-4 L5 -4 M5 4 H9" class="bl1e-ic"/><circle cx="-4" cy="4" r="1.6" class="bl1e-icf"/>`,
      ups: `<rect x="-9" y="-6" width="16" height="12" rx="2" class="bl1e-ic"/><path d="M7 -2 H9 V2 H7 M-5 0 H3" class="bl1e-ic"/>`,
      psu: `<rect x="-9" y="-7" width="18" height="14" rx="2" class="bl1e-ic"/><path d="M-5 -1 q2.5 -3 5 0 t5 0 M-5 3 H5" class="bl1e-ic"/>`,
      gpu: `<rect x="-8" y="-8" width="16" height="16" rx="2" class="bl1e-ic g"/><path d="M-4 -8 V-11 M0 -8 V-11 M4 -8 V-11 M-4 8 V11 M0 8 V11 M4 8 V11" class="bl1e-ic g"/>`,
      bus: `<path d="M-30 -3 H30 M-30 3 H30" class="bl1e-ic f"/>`,
      rack: `<rect x="-8" y="-11" width="16" height="22" rx="1.6" class="bl1e-ic"/><path d="M-5 -6 H5 M-5 -1 H5 M-5 4 H5" class="bl1e-ic"/>`,
      gas: `<path d="M-10 4 H6 a4 4 0 0 0 0 -8 H-10" class="bl1e-ic"/><path d="M8 -9 q-3 4 0 7 q4 -3 0 -7" class="bl1e-icf o"/>`
    };
    return `<div class="k-col bl1e" data-m="grid">
      <svg viewBox="0 0 460 262" class="k-svg bl1e-svg" id="bl1eSvg" aria-label="Follow the current. Top: grid power today. Alternating current from the grid is stepped down at a substation, passes switchgear, is converted to DC and back to AC in the UPS, then to DC again in each rack's power supply before it reaches the GPU: three conversions, each giving off heat. Bottom: a fuel cell makes DC in the first place and feeds an 800-volt DC bus straight to the rack and the GPU, with no conversions.">
        <defs>${clips}</defs>
        <text x="14" y="18" font-size="13" class="t-strong">Follow the current</text>
        <text x="14" y="33" font-size="10.5">Grid power changes form on its way to the chip. A fuel cell starts out as DC.</text>
        <g class="bl1e-lane l1"><rect x="6" y="48" width="448" height="100" rx="8" class="bl1e-bg"/>
          <text x="16" y="64" font-size="9.5" class="bl1e-k">GRID POWER TODAY</text><text x="444" y="64" text-anchor="end" font-size="11" class="bl1e-cnt x">3 conversions</text>
          ${acs}${dc(351, 407, Y1)}
          ${st(30, Y1, 34, "Grid", "AC", IC.tower)}${st(112, Y1, 38, "Substation", "step down", IC.xf, 1)}${st(186, Y1, 38, "Switchgear", "AC", IC.sw)}${st(258, Y1, 38, "UPS", "AC→DC→AC", IC.ups, 1)}${st(332, Y1, 38, "Rack PSU", "AC→DC", IC.psu, 1)}${st(424, Y1, 34, "GPU", "DC", IC.gpu)}
          <g class="bl1e-wf" transform="translate(124 61)"><path d="M0 0 q3 -6 6 0 t6 0 t6 0" class="bl1e-acw"/><text x="22" y="3" font-size="8">AC</text><path d="M44 0 H62" class="bl1e-dcw"/><text x="66" y="3" font-size="8">DC</text></g></g>
        <g class="bl1e-lane l2"><rect x="6" y="158" width="448" height="98" rx="8" class="bl1e-bg"/>
          <text x="16" y="174" font-size="9.5" class="bl1e-k">FUEL CELL · 800 V DC</text><text x="444" y="174" text-anchor="end" font-size="11" class="bl1e-cnt c">0 conversions</text>
          <path d="M47 ${Y2} H118" class="bl1e-gas"/>${dc(182, 220, Y2)}${dc(296, 315, Y2)}${dc(349, 407, Y2)}
          ${st(30, Y2, 34, "Gas", "fuel in", IC.gas)}
          <g class="bl1e-fc" transform="translate(150 ${Y2})"><rect x="-32" y="-18" width="64" height="36" rx="5"/>${[-18, -8, 2, 12].map(x => `<rect x="${x - 3}" y="-11" width="6" height="22" rx="1" class="bl1e-ic f"/>`).join("")}<circle cx="22" cy="0" r="2.2" class="bl1e-icf"/>
            <text y="30" text-anchor="middle" font-size="9.5" class="t-strong">Fuel cell</text><text y="40" text-anchor="middle" font-size="8.5">makes DC</text>
            <g class="bl1e-ship" transform="translate(0 -27)"><rect x="-28" y="-7" width="56" height="13" rx="2"/><text y="3" text-anchor="middle" font-size="8">ships like a server</text></g></g>
          ${st(258, Y2, 76, "800 V DC bus", "Kyber racks, 2027", IC.bus)}${st(332, Y2, 34, "Rack", "DC", IC.rack)}${st(424, Y2, 34, "GPU", "DC", IC.gpu)}</g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="grid">Grid power today</button><button type="button" class="k-b" data-v="fc">Fuel cell, 800 V DC</button></div>
      <p class="cf1-say" id="bl1eSay"></p>
    </div>${capLS("Simplified. Nvidia moves its racks to 800 V DC with Kyber in 2027; today’s chain converts AC and DC several times. Waveforms and heat are drawn for illustration.", "Nvidia, May 2025. Illustrative.")}`; },
  init: fr => {
    const col = $(fr, ".bl1e"), say = $(fr, "#bl1eSay");
    const SAY = {
      grid: "<b>Grid power today:</b> AC from the grid is stepped down, turned into DC and back in the UPS, then into DC again in every rack’s power supply. Nvidia’s verdict: repeated AC/DC transformations “are not energy efficient.”",
      fc: "<b>Fuel cell, 800 V DC:</b> a fuel cell makes DC in the first place, so it can feed an 800-volt DC bus straight to the racks, which is where Nvidia’s Kyber racks are headed in 2027. Bloom Energy builds them."
    };
    K.tabs(fr, ".k-b", v => { col.dataset.m = v; say.innerHTML = SAY[v]; }, "grid");
  } };
A["automate-1e"] = { html: () => {
    const CX = 230, CY = 154, RINGS = [[62, 32, 10], [104, 54, 16], [146, 76, 22], [188, 98, 28]];
    let dots = "", rings = "";
    RINGS.forEach(([rx, ry, n], i) => {
      rings += `<ellipse cx="${CX}" cy="${CY}" rx="${rx}" ry="${ry}" class="au1e-ring"/>`;
      for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + i * .3, x = CX + rx * Math.cos(a), y = CY + ry * Math.sin(a); dots += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${(2.4 + (y - CY) / ry * .8).toFixed(2)}" class="au1e-job" data-r="${f1((i + 1) / 4)}"/>`; }
    });
    const LAB = [[84, 159, "end", "coding"], [424, 159, "start", "chips"], [140, 89, "end", "medicine"], [376, 228, "start", "finance"]];
    const spokes = [...Array(12)].map((_, k) => { const a = k / 12 * Math.PI * 2; return `<path d="M${f1(CX + 30 * Math.cos(a))} ${f1(CY + 19 * Math.sin(a))} L${f1(CX + 200 * Math.cos(a))} ${f1(CY + 103 * Math.sin(a))}" class="au1e-sp"/>`; }).join("");
    return `<div class="k-col au1e" data-m="res">
      <svg viewBox="0 0 460 262" class="k-svg au1e-svg" id="au1eSvg" aria-label="The economy drawn as a disc of jobs around one center, AI research. Automating jobs one at a time lights them slowly, one by one. Automating AI research instead sends a ripple outward with each new generation of models, and every job on the disc gets a little brighter each lap, faster each time. OpenAI's research org logs 3.1 agent-workdays for every human workday.">
        <defs><radialGradient id="au1eC" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#3fd6c8" stop-opacity=".55"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient></defs>
        <text x="14" y="18" font-size="13" class="t-strong">Automate one job: the one that improves the rest</text>
        <text x="14" y="33" font-size="10.5">The economy as a disc of jobs, with AI research at the center.</text>
        <g transform="translate(254 156) scale(.86) translate(-230 -154)"><ellipse cx="${CX}" cy="${CY}" rx="206" ry="106" class="au1e-disc"/>
        ${spokes}${rings}<g id="au1eRip"></g>${dots}
        <ellipse cx="${CX}" cy="${CY}" rx="44" ry="28" fill="url(#au1eC)" class="au1e-glow"/>
        <ellipse cx="${CX}" cy="${CY}" rx="27" ry="17" class="au1e-core"/>
        <g id="au1eAg"></g></g>
        ${LAB.map(([x, y, a, t]) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="8.5" class="au1e-lab">${t}</text>`).join("")}
        <text x="254" y="159" text-anchor="middle" font-size="8.5" class="t-strong">AI research</text>
        <g class="au1e-read" transform="translate(344 6)"><rect width="108" height="48" rx="6" class="au1e-box"/>
          <text x="54" y="14" text-anchor="middle" font-size="8.5" id="au1eK">model generation</text>
          <text x="54" y="37" text-anchor="middle" font-size="20" class="au1e-big" id="au1eBig">1</text></g>
        <g class="au1e-wd" transform="translate(14 222)"><text font-size="8.5" class="au1e-k">OPENAI RESEARCH, SEPT 2026</text>
          <rect y="6" width="20" height="9" rx="1.5" class="au1e-h"/>${[0, 1, 2].map(i => `<rect x="${26 + i * 22}" y="6" width="20" height="9" rx="1.5" class="au1e-a"/>`).join("")}<rect x="92" y="6" width="2" height="9" rx=".5" class="au1e-a"/>
          <text y="28" font-size="8.5">1 human workday : 3.1 agent-workdays</text></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="all">Automate everything</button><button type="button" class="k-b" data-v="res">Automate AI research</button></div>
      <p class="cf1-say" id="au1eSay"></p>
    </div>${capLS("Schematic of Aschenbrenner’s argument, Situational Awareness, ch. II (June 2024). Jobs and speeds are illustrative. Agent-workdays: OpenAI, Research acceleration (Sept 2026).", "Aschenbrenner, 2024; OpenAI, Sept 2026.")}`; },
  init: fr => {
    const col = $(fr, ".au1e"), say = $(fr, "#au1eSay"), big = $(fr, "#au1eBig"), kk = $(fr, "#au1eK"), rip = $(fr, "#au1eRip"), ag = $(fr, "#au1eAg");
    const jobs = $$(fr, ".au1e-job"), CX = 230, CY = 154;
    const SAY = {
      all: "<b>Automate everything:</b> one job at a time, each with its own tools, data and rules. Progress is real but slow, and one job’s gains don’t speed up the next.",
      res: "<b>Automate AI research:</b> the one job whose output improves every other job, and each generation of models makes the next one come sooner. OpenAI says its research org now logs 3.1 agent-workdays for every human workday."
    };
    let mode = "res", gen = 1, lap = 3200, tl = 0, done = 0, scan = 0, ripples = [], a = 0;
    const order = jobs.map((_, i) => i).sort(() => rnd() - .5);
    const light = l => jobs.forEach(j => j.style.setProperty("--l", Math.min(1, l).toFixed(3)));
    const agents = [...Array(4)].map(() => S("circle", { r: 2.2, class: "au1e-agt", cx: CX, cy: CY }, ag));
    const reset = v => {
      mode = v; col.dataset.m = v; say.innerHTML = SAY[v]; gen = 1; lap = 3200; tl = 0; done = 0; scan = 0;
      jobs.forEach(j => j.classList.remove("on")); light(0);
      kk.textContent = v === "res" ? "model generation" : "jobs automated"; big.textContent = v === "res" ? "1" : `0 of ${jobs.length}`;
      ripples.forEach(r => r.e.remove()); ripples = [];
    };
    const set = K.tabs(fr, ".k-b", reset, "res");
    K.onEnter(fr, () => reset(mode));
    K.raf(fr, dt => {
      a += dt / 1000 * (mode === "res" ? 1.4 + gen * .3 : .5);
      agents.forEach((e, i) => { const t = a + i * Math.PI / 2; e.setAttribute("cx", f1(CX + 36 * Math.cos(t))); e.setAttribute("cy", f1(CY + 22 * Math.sin(t))); e.style.opacity = mode === "res" ? 1 : .12; });
      if (mode === "res") {
        tl += dt;
        if (tl > lap && gen < 9) { tl = 0; gen++; lap = Math.max(800, lap * .7); big.textContent = gen; ping(big); ripples.push({ e: S("ellipse", { cx: CX, cy: CY, rx: 27, ry: 17, class: "au1e-rp" }, rip), t: 0 }); }
        ripples = ripples.filter(r => { r.t += dt / 1500; const k = E.out(Math.min(1, r.t)); r.k = k; r.e.setAttribute("rx", f1(27 + 182 * k)); r.e.setAttribute("ry", f1(17 + 92 * k)); r.e.style.opacity = (1 - r.t).toFixed(3); if (r.t >= 1) { r.e.remove(); return false; } return true; });
        light((gen - 1) / 8);
        jobs.forEach(j => { const d = +j.dataset.r; let f = 0; ripples.forEach(r => { const rr = (27 + 182 * r.k) / 209; f = Math.max(f, 1 - Math.abs(rr - d) / .09); }); j.style.setProperty("--f", Math.max(0, f).toFixed(2)); });
        if (gen >= 9 && tl > 3600) { gen = 1; lap = 3200; tl = 0; big.textContent = 1; }
      } else {
        scan += dt;
        if (scan > 1100 && done < jobs.length) { scan = 0; const j = jobs[order[done]]; j.classList.add("on"); done++; big.textContent = `${done} of ${jobs.length}`; }
      }
    });
  } };
})();
(() => { const A = window.AX, { S, $, $$, tween, ping, E, capLS } = KX; const f1 = v => (+v).toFixed(1); const rnd = K.rng(23);
const HOROWITZ = capLS("Energy per operation from Mark Horowitz’s 45 nm table (ISSCC 2014). The ASIC side assumes each read is shared across 256 multiplies, as in the first TPU’s rows (Jouppi et al., 2017). Drawn small.", "Horowitz, ISSCC 2014; Jouppi et al., 2017.");
A["asic-1f"] = { html: () => {
    const r = K.rng(41);
    let st = "", blk = "", tl = "", wh = "";
    for (let k = 0; k <= 7; k++) { const x = 90 + 40 * k; st += `<rect x="${x - 3}" y="52" width="6" height="208" class="as1f-st"/>`; }
    for (let k = 0; k <= 5; k++) { const y = 56 + 40 * k; st += `<rect x="58" y="${y - 3}" width="344" height="6" class="as1f-st"/><path d="M60 ${y} H400" class="as1f-ln"/>`; }
    for (let k = 0; k <= 7; k++) { const x = 90 + 40 * k; st += `<path d="M${x} 54 V258" class="as1f-ln"/>`; }
    for (let rr = 0; rr < 5; rr++) for (let c = 0; c < 7; c++) {
      const x = 94 + 40 * c, y = 60 + 40 * rr, kind = r(), parts = kind < .3 ? [[0, 0, 31, 31]] : kind < .65 ? [[0, 0, 15, 31], [16, 0, 15, 31]] : [[0, 0, 15, 15], [16, 0, 15, 15], [0, 16, 15, 15], [16, 16, 15, 15]];
      let sd = "", bk = "", w = "";
      parts.forEach(([px, py, pw, ph]) => {
        const h = 1.2 + Math.floor(r() * 4) * 1.1, bx = x + px, by = y + py;
        sd += `<rect x="${f1(bx + h)}" y="${f1(by + h)}" width="${pw}" height="${ph}" rx="1.5" class="as1f-sd"/>`;
        bk += `<rect x="${bx}" y="${by}" width="${pw}" height="${ph}" rx="1.5" class="as1f-bk"/>`;
        const nx = Math.floor((pw - 3) / 5), ny = Math.floor((ph - 3) / 5), ox = bx + (pw - nx * 5 + 2) / 2, oy = by + (ph - ny * 5 + 2) / 2;
        for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) w += `<rect x="${f1(ox + i * 5)}" y="${f1(oy + j * 5)}" width="3" height="3" rx=".5" style="--b:${(r() < .42 ? .14 + r() * .4 : .03).toFixed(2)}"/>`;
      });
      blk += sd + bk + `<g class="as1f-wg" data-b="${rr * 7 + c}">${w}</g>`;
    }
    let sl = ""; for (let k = 0; k <= 7; k++) for (let m = 0; m <= 5; m++) { tl += `<circle cx="${90 + 40 * k + 3.6}" cy="${56 + 40 * m - 3.6}" r="1.3" class="as1f-tl"/>`; sl += `<circle cx="${90 + 40 * k}" cy="${56 + 40 * m}" r="9" fill="url(#as1fLp)"/>`; }
    [[16, 62], [16, 170], [404, 62], [404, 170]].forEach(([x, y]) => {
      let l = ""; for (let i = 0; i < 9; i++) l += `<rect x="${x + 4}" y="${y + 7 + i * 8.2}" width="32" height="5.4" rx="1" class="as1f-lay"/>`;
      wh += `<g class="as1f-wh"><rect x="${x}" y="${y}" width="40" height="84" rx="4" class="as1f-whb"/>${l}</g>`;
    });
    return `<div class="k-col as1f" data-m="gpu">
      <svg viewBox="0 0 460 262" class="k-svg as1f-svg" aria-label="A chip seen from above at night, drawn as a city. Memory sits in warehouses at the left and right edges; the math happens in the blocks in the middle. In GPU mode, headlights run from the warehouses to the blocks and back, stopping at red lights, and every trip costs 640 picojoules for a 3.7-picojoule multiply. In ASIC mode, the lights turn green in a wave and traffic streams straight through, each number read once and handed block to block, about 6.2 picojoules per multiply.">
        <defs><radialGradient id="as1fGl" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#3fd6c8" stop-opacity=".16"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient>
          <radialGradient id="as1fGh" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#f4977a" stop-opacity=".2"/><stop offset="1" stop-color="#f4977a" stop-opacity="0"/></radialGradient>
          <radialGradient id="as1fLp" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffe7d6" stop-opacity=".16"/><stop offset="1" stop-color="#ffe7d6" stop-opacity="0"/></radialGradient></defs>
        <text x="14" y="18" font-size="13" class="t-strong">A chip is a city. Every trip costs.</text>
        <text x="14" y="33" font-size="10.5">Seen from above at night: memory at the edges, math in the blocks.</text>
        <ellipse cx="230" cy="156" rx="190" ry="110" fill="url(#as1fGh)" class="as1f-hot"/>
        <ellipse cx="230" cy="156" rx="190" ry="110" fill="url(#as1fGl)" class="as1f-cool"/>
        ${st}<g class="as1f-sl">${sl}</g>${wh}
        <text x="36" y="162" text-anchor="middle" font-size="8" class="as1f-k">MEMORY</text><text x="424" y="162" text-anchor="middle" font-size="8" class="as1f-k">MEMORY</text>
        ${blk}<g id="as1fCar"></g>${tl}
        <g transform="translate(346 4)"><rect width="106" height="46" rx="6" class="as1f-box"/>
          <text x="53" y="13" text-anchor="middle" font-size="8.5">energy per multiply</text>
          <text x="53" y="37" text-anchor="middle" font-size="21" class="as1f-big"><tspan id="as1fBig">644</tspan><tspan font-size="10" dx="2">pJ</tspan></text></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="gpu">GPU: any route</button><button type="button" class="k-b" data-v="asic">ASIC: green wave</button></div>
      <p class="cf1-say" id="as1fSay"></p>
    </div>${HOROWITZ}`; },
  init: fr => {
    const col = $(fr, ".as1f"), say = $(fr, "#as1fSay"), big = $(fr, "#as1fBig"), cg = $(fr, "#as1fCar");
    const wg = $$(fr, ".as1f-wg"), lights = $$(fr, ".as1f-tl"), glow = wg.map(() => 0);
    const SAY = {
      gpu: "<b>Any route:</b> a GPU can run anything, so its cores fetch their numbers from memory at the city’s edge, trip after trip. A multiply costs 3.7 picojoules. The trip costs 640, about 170 times more, and every token pays it.",
      asic: "<b>Green wave:</b> a chip built for one model reads each number once and hands it from block to block, like traffic timed to hit every green light. Google’s first TPU worked this way: one trip to memory fed a row of 256 multipliers."
    };
    let mode = "gpu", val = 644, cars = [], acc = 0, flip = 0, ph = 0, spawned = new Set();
    const car = (x, y, cls) => { const e = S("line", { x1: f1(x), y1: f1(y), x2: f1(x), y2: f1(y), class: "as1f-car " + cls }, cg); e.px = x; e.py = y; return e; };
    const mv = (e, x, y) => { const dx = x - e.px, dy = y - e.py, d = Math.hypot(dx, dy); if (d > .01) { e.ux = dx / d; e.uy = dy / d; } e.px = x; e.py = y; const ux = e.ux || 0, uy = e.uy || 0; e.setAttribute("x1", f1(x - ux * 7)); e.setAttribute("y1", f1(y - uy * 7)); e.setAttribute("x2", f1(x)); e.setAttribute("y2", f1(y)); };
    const clear = () => { cars.forEach(c => c.e.remove()); cars = []; spawned.clear(); };
    K.tabs(fr, ".k-b", v => {
      mode = v; col.dataset.m = v; say.innerHTML = SAY[v]; clear(); ph = 0;
      lights.forEach(l => l.classList.remove("red"));
      const from = val, to = v === "gpu" ? 644 : 6.2;
      tween(900, k => { val = from + (to - from) * k; big.textContent = val >= 100 ? Math.round(val) : val.toFixed(1); }, E.io);
    }, "gpu");
    K.raf(fr, dt => {
      wg.forEach((g, i) => { glow[i] = Math.max(0, glow[i] - dt / (mode === "gpu" ? 420 : 700)); g.style.setProperty("--g", glow[i].toFixed(2)); });
      if (mode === "gpu") {
        acc += dt; flip += dt;
        if (flip > 260) { flip = 0; for (let i = 0; i < 7; i++) lights[Math.floor(rnd() * lights.length)].classList.toggle("red"); }
        while (acc > 55 && cars.length < 38) {
          acc -= 55;
          const left = rnd() < .5, rr = Math.floor(rnd() * 5), c = Math.floor(rnd() * 7), sy = 96 + 40 * Math.floor(rnd() * 4);
          const vx = left ? 90 + 40 * c : 90 + 40 * (c + 1), by = 76 + 40 * rr, x0 = left ? 58 : 402;
          const pts = [[x0, sy], [vx, sy], [vx, by]];
          cars.push({ e: car(x0, sy, "g"), pts, d: 0, wait: rnd() * 260, back: false, b: rr * 7 + c });
        }
        if (acc > 55) acc = 55;
        cars = cars.filter(p => {
          const L = p.pts.slice(1).map((q, i) => Math.hypot(q[0] - p.pts[i][0], q[1] - p.pts[i][1])), T = L.reduce((a, b) => a + b, 0);
          if (p.wait > 0 && p.d >= L[0] - .5 && p.d <= L[0] + .5) p.wait -= dt; else p.d += dt / 1000 * 170;
          if (p.d >= T) { if (!p.back) { p.back = true; p.d = 0; p.pts = p.pts.slice().reverse(); glow[p.b] = 1; p.wait = 0; } else { p.e.remove(); return false; } }
          let d = Math.min(p.d, T), i = 0; while (i < L.length - 1 && d > L[i]) { d -= L[i]; i++; }
          const a = p.pts[i], b = p.pts[i + 1], k = L[i] ? d / L[i] : 0;
          mv(p.e, a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k);
          return true;
        });
      } else {
        ph += dt / 1000 * 70;
        const lap = 80;
        for (let k = 0; k < 5; k++) { const n = Math.floor((ph - k * 24) / lap); if (n >= 0 && !spawned.has(`h${k}:${n}`)) { spawned.add(`h${k}:${n}`); cars.push({ e: car(58, 56 + 40 * k, "a"), h: true, k, x: 58 }); } }
        for (let k = 0; k < 7; k++) { const n = Math.floor((ph - 30 - k * 24) / lap); if (n >= 0 && !spawned.has(`v${k}:${n}`)) { spawned.add(`v${k}:${n}`); cars.push({ e: car(110 + 40 * k, 52, "w"), h: false, k, y: 52 }); } }
        if (spawned.size > 400) spawned.clear();
        cars = cars.filter(p => {
          if (p.h) { p.x += dt / 1000 * 70; mv(p.e, p.x, 56 + 40 * p.k); if (p.k < 5) { const c = Math.floor((p.x - 94) / 40), off = (p.x - 94) - c * 40; if (c >= 0 && c < 7 && off > 10 && off < 20) glow[p.k * 7 + c] = 1; } if (p.x > 404) { p.e.remove(); return false; } }
          else { p.y += dt / 1000 * 70; mv(p.e, 110 + 40 * p.k, p.y); if (p.y > 260) { p.e.remove(); return false; } }
          return true;
        });
        lights.forEach((l, i) => { const k = Math.floor(i / 6), m = i % 6, d = (((ph - (k + m) * 20) % 80) + 80) % 80; l.style.opacity = d < 18 ? 1 : .35; });
      }
    });
  } };
const PT = ["att", "mlp", "moe", "ssm", "att", "mlp"];
const mkPat = () => [...Array(5)].map(() => PT[Math.floor(rnd() * PT.length)]);
const drawPat = (g, P, x, y, w, h) => {
  g.innerHTML = ""; const rh = h / P.length;
  P.forEach((t, i) => {
    const yy = y + i * rh + rh * .18, hh = rh * .64;
    if (t === "moe") for (let k = 0; k < 4; k++) S("rect", { x: f1(x + k * w / 4 + w * .02), y: f1(yy), width: f1(w / 4 - w * .04), height: f1(hh), rx: f1(hh * .2), class: "as1g-b moe" }, g);
    else if (t === "ssm") { S("rect", { x: f1(x), y: f1(yy), width: f1(w * .46), height: f1(hh), rx: f1(hh * .2), class: "as1g-b ssm" }, g); S("rect", { x: f1(x + w * .54), y: f1(yy), width: f1(w * .46), height: f1(hh), rx: f1(hh * .2), class: "as1g-b ssm" }, g); }
    else S("rect", { x: f1(x + (t === "mlp" ? w * .1 : 0)), y: f1(yy), width: f1(t === "mlp" ? w * .8 : w), height: f1(hh), rx: f1(hh * .2), class: "as1g-b " + t }, g);
  });
};
A["asic-1g"] = { html: () => {
    let rol = ""; for (let x = 152; x <= 444; x += 22) rol += `<circle cx="${x}" cy="203" r="3.2" class="as1g-rl"/>`;
    const RK = [[284, "Google", "TPU"], [340, "Amazon", "Trainium"], [396, "Meta", "MTIA"]];
    const racks = RK.map(([x, n, c]) => `<text x="${x + 25}" y="70" text-anchor="middle" font-size="9" class="t-strong">${n}</text><text x="${x + 25}" y="80" text-anchor="middle" font-size="8">${c}</text><rect x="${x}" y="84" width="50" height="94" rx="3" class="as1g-rk"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${x + 4} ${f1(176 - i * 15)} H${x + 46}" class="as1g-sl"/>`).join("")}`).join("");
    return `<div class="k-col as1g" data-m="chg">
      <svg viewBox="0 0 460 262" class="k-svg as1g-svg" aria-label="On the left, a lab where GPUs run whatever version of a model researchers write; its blueprint keeps changing. In the middle, a press. When the model settles, the press stamps its blueprint into custom chips that ride a conveyor to racks for Google's TPUs, Amazon's Trainium and Meta's MTIA. Custom chip shipments grow 44.6% in 2026, against 16.1% for GPUs. If a new architecture arrives, the stamped chips are stranded and the press must retool: a new design runs about $725 million and two to three years.">
        <text x="14" y="18" font-size="13" class="t-strong">Discover on GPUs. Then stamp it into silicon.</text>
        <text x="14" y="33" font-size="10.5">When a model stops changing, its biggest buyers cast it into their own chips.</text>
        <g transform="translate(338 4)"><rect width="114" height="46" rx="6" class="as1g-box"/>
          <text x="10" y="13" font-size="8" class="as1g-k">2026 SHIPMENTS</text>
          <text x="10" y="29" font-size="10.5" class="as1g-up">custom chips</text><text x="104" y="29" text-anchor="end" font-size="12" class="as1g-up as1g-n">+44.6%</text>
          <text x="10" y="41" font-size="10.5">GPUs</text><text x="104" y="41" text-anchor="end" font-size="12" class="as1g-n">+16.1%</text></g>
        <rect x="12" y="44" width="124" height="198" rx="6" class="as1g-lab"/>
        <text x="22" y="58" font-size="8.5" class="as1g-k">THE LAB · GPUs</text><text x="126" y="58" text-anchor="end" font-size="9" class="as1g-ver" id="as1gVer">v1</text>
        <rect x="20" y="64" width="108" height="112" rx="3" class="as1g-bp"/>
        <path d="M74 66 V174" class="as1g-sp"/>
        <g id="as1gBp"></g>
        <text x="74" y="186" text-anchor="middle" font-size="8" id="as1gSt">the model keeps changing</text>
        <g class="as1g-gpu"><rect x="22" y="194" width="104" height="30" rx="3"/><rect x="62" y="200" width="24" height="18" rx="2" class="c"/><circle cx="40" cy="209" r="9" class="f"/><circle cx="108" cy="209" r="9" class="f"/><path d="M40 201 V217 M32 209 H48" class="fb"/><path d="M108 201 V217 M100 209 H116" class="fb"/></g>
        <text x="74" y="236" text-anchor="middle" font-size="8">runs any version</text>
        <path d="M136 122 H156" class="as1g-pipe" id="as1gPipe"/>
        <g class="as1g-press"><rect x="152" y="44" width="92" height="12" rx="2"/><rect x="158" y="56" width="8" height="142" class="col"/><rect x="230" y="56" width="8" height="142" class="col"/></g>
        <rect x="194" y="56" width="8" height="18" class="as1g-rod" id="as1gRod"/>
        <g id="as1gRam" transform="translate(0 74)"><rect x="172" y="0" width="52" height="22" rx="2" class="as1g-ram"/><g id="as1gDie"></g>
          <g id="as1gRt" class="as1g-rt"><rect x="176" y="14" width="44" height="4" rx="2" class="t"/><rect x="176" y="14" width="44" height="4" rx="2" class="p" id="as1gRtP"/></g></g>
        <text x="198" y="136" text-anchor="middle" font-size="8" class="as1g-msg"><tspan x="198" id="as1gMsg">waiting for a</tspan><tspan x="198" dy="10" id="as1gMsg2">settled model</tspan></text>
        <rect x="144" y="198" width="304" height="10" rx="5" class="as1g-belt"/>${rol}
        ${racks}
        <g id="as1gChips"></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="chg">Model still changing</button><button type="button" class="k-b" data-v="set">Model settled</button><button type="button" class="k-b" data-v="new">New architecture</button></div>
      <p class="cf1-say" id="as1gSay"></p>
    </div>${capLS("Illustrative. Shipment growth: TrendForce, via Tom’s Hardware (May 2026). Design cost: IBS’s estimate for a big 2 nm chip, via CSIS. Jalapeño’s nine months: OpenAI and Broadcom (June 2026).", "TrendForce, 2026; IBS via CSIS; OpenAI, 2026.")}`; },
  init: fr => {
    const col = $(fr, ".as1g"), say = $(fr, "#as1gSay"), bp = $(fr, "#as1gBp"), ver = $(fr, "#as1gVer"), stx = $(fr, "#as1gSt"), ram = $(fr, "#as1gRam"), rod = $(fr, "#as1gRod");
    const die = $(fr, "#as1gDie"), msg = $(fr, "#as1gMsg"), msg2 = $(fr, "#as1gMsg2"), cg = $(fr, "#as1gChips"), rtp = $(fr, "#as1gRtP"), RX = [284, 340, 396];
    const SAY = {
      chg: "<b>Still changing:</b> while researchers keep reshaping the model, only a GPU keeps up: it runs any version the day it’s written. Casting a chip now would freeze last month’s idea in metal.",
      set: "<b>Settled:</b> once a model’s shape holds, the biggest buyers stamp it into their own silicon. TPUs are nearly 78% of the AI servers Google is buying in 2026, and Amazon has over $225 billion of Trainium commitments.",
      new: "<b>New architecture:</b> the risk. Chips frozen for last year’s model are stranded, and a new design runs about $725 million and usually two to three years. OpenAI just did one in nine months, with help from its own models."
    };
    let mode = "chg", pat = mkPat(), v = 1, t = 0, belt = [], racks = [[], [], []], cyc = 0, next = 0, retool = 0, ramY = 74, stamped = null;
    const setRam = y => { ramY = y; ram.setAttribute("transform", `translate(0 ${f1(y)})`); rod.setAttribute("height", f1(y - 56)); };
    const showBp = () => { drawPat(bp, pat, 26, 68, 96, 104); ver.textContent = "v" + v; };
    const chip = x => { const g = S("g", { class: "as1g-chip blank", transform: `translate(${x} 184)` }, cg); S("rect", { x: -9, y: 0, width: 18, height: 14, rx: 2 }, g); S("g", { class: "pt" }, g); return { g, x, y: 184, rack: -1 }; };
    for (let x = 138; x <= 168; x += 30) belt.push(chip(x));
    const strand = () => { [...belt, ...racks.flat()].forEach(c => { if (!c.g.classList.contains("blank")) c.g.classList.add("old"); }); };
    const stampChip = c => { c.g.classList.remove("blank"); drawPat(c.g.querySelector(".pt"), pat, -7, 1.5, 14, 11); ping(c.g, "hit"); c.rack = next; next = (next + 1) % 3; };
    const toRack = c => {
      const R = racks[c.rack];
      if (R.length >= 6) { const o = R.shift(); tween(300, k => o.g.style.opacity = 1 - k).then(() => o.g.remove()); R.forEach((q, i) => { q.y = 162 - i * 15; tween(300, k => q.g.setAttribute("transform", `translate(${q.x} ${f1(162 - (i + 1) * 15 + 15 * k)})`)); }); }
      const x0 = c.x, y0 = c.y, x1 = RX[c.rack] + 25, y1 = 162 - R.length * 15; R.push(c); c.x = x1; c.y = y1;
      tween(650, k => c.g.setAttribute("transform", `translate(${f1(x0 + (x1 - x0) * k)} ${f1(y0 + (y1 - y0) * k - 40 * Math.sin(k * Math.PI))})`), E.io);
    };
    const setMode = m => {
      mode = m; col.dataset.m = m; say.innerHTML = SAY[m];
      if (m === "chg") { stx.textContent = "the model keeps changing"; die.innerHTML = ""; msg.textContent = "waiting for a"; msg2.textContent = "settled model"; }
      if (m === "set") { stx.textContent = "settled: v" + v; drawPat(die, pat, 177, 3, 42, 16); msg.textContent = ""; msg2.textContent = ""; ping($(fr, "#as1gPipe"), "go"); }
      if (m === "new") { pat = mkPat(); v++; showBp(); stx.textContent = "new architecture: v" + v; strand(); die.innerHTML = ""; retool = 0; msg.textContent = "retooling:"; msg2.textContent = "~$725M, 2–3 yrs"; }
    };
    showBp();
    { const old = mkPat(); for (let ri = 0; ri < 3; ri++) for (let n = 0; n < 2 + ri % 2; n++) { const c = chip(0); c.g.classList.remove("blank"); drawPat(c.g.querySelector(".pt"), old, -7, 1.5, 14, 11); c.rack = ri; c.x = RX[ri] + 25; c.y = 162 - n * 15; c.g.setAttribute("transform", `translate(${c.x} ${c.y})`); racks[ri].push(c); } }
    const tabSet = K.tabs(fr, ".k-b", setMode, "chg");
    K.raf(fr, dt => {
      if (mode === "chg") { t += dt; if (t > 950) { t = 0; pat = mkPat(); v++; showBp(); } if (ramY > 74) setRam(Math.max(74, ramY - dt / 4)); return; }
      if (mode === "new") {
        retool = Math.min(1, retool + dt / 4200); rtp.style.transform = `scaleX(${retool.toFixed(3)})`;
        if (ramY > 74) setRam(Math.max(74, ramY - dt / 4));
        if (retool >= 1) { const b = [...fr.querySelectorAll(".k-b")].find(x => x.dataset.v === "set"); tabSet(b); }
        return;
      }
      cyc += dt; const T = 1000, k = cyc / T;
      if (k < .3) { const e = E.io(k / .3); belt.forEach(c => { const x = c.bx + 30 * e; c.x = x; c.g.setAttribute("transform", `translate(${f1(x)} 184)`); }); }
      else if (k < .55) { setRam(74 + 88 * E.in((k - .3) / .25)); if (!stamped && k > .5) { stamped = belt.find(c => Math.abs(c.x - 198) < 1 && c.g.classList.contains("blank")); if (stamped) stampChip(stamped); } }
      else if (k < .85) setRam(162 - 88 * E.out((k - .55) / .3));
      if (cyc >= T) {
        cyc = 0; stamped = null;
        belt = belt.filter(c => { if (c.rack >= 0 && c.x >= RX[c.rack] + 10) { toRack(c); return false; } if (c.x > 436) { c.g.remove(); return false; } return true; });
        belt.forEach(c => { c.bx = c.x; });
        const nc = chip(138); nc.bx = 138; belt.push(nc);
      }
    });
    belt.forEach(c => { c.bx = c.x; });
  } };
A["asic-1h"] = { html: () => {
    const LX = i => 134 + 13.5 * i;
    let th = "", teeth = "";
    for (let i = 0; i < 12; i++) { th += `<circle cx="${f1(LX(i))}" cy="100" r="1.5" class="as1h-th" data-i="${i}"/>`; teeth += `<rect x="${f1(LX(i) - 1.6)}" y="236" width="3.2" height="${(12 - i * .35).toFixed(1)}" rx="1" class="as1h-tooth" data-i="${i}" style="transform-origin:${f1(LX(i))}px 248px"/>`; }
    return `<div class="k-col as1h" data-m="play">
      <svg viewBox="0 0 460 262" class="k-svg as1h-svg" aria-label="Top: a player piano, the GPU. A paper roll scrolls past a reading bar, and every note is read off the roll before it plays: 640 picojoules to read, 3.7 to play, about 644 per note. Bottom: a music box, the ASIC. Pins on a turning cylinder pluck a comb; nothing is read, because the tune is built into the metal, about 6.2 picojoules per note. Change the song and the piano just swaps its roll, while the music box needs a new cylinder: about $725 million and two to three years for a big chip.">
        <defs><linearGradient id="as1hCy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1a2b"/><stop offset=".42" stop-color="#2c5d63"/><stop offset=".55" stop-color="#3a7f80"/><stop offset="1" stop-color="#0c1a2b"/></linearGradient>
          <clipPath id="as1hPc"><rect x="122" y="54" width="170" height="80"/></clipPath></defs>
        <text x="14" y="18" font-size="13" class="t-strong">Play any song, or one song forever</text>
        <text x="14" y="33" font-size="10.5">A player piano reads every note off a roll. A music box has the tune built in.</text>
        <rect x="12" y="42" width="436" height="102" rx="6" class="as1h-pan"/><rect x="12" y="150" width="436" height="104" rx="6" class="as1h-pan b"/>
        <text x="22" y="58" font-size="8.5" class="as1h-k">GPU</text><text x="22" y="72" font-size="11" class="t-strong">Player piano</text><text x="22" y="85" font-size="8.5">reads every note</text><text x="22" y="96" font-size="8.5">off the roll</text>
        <text x="22" y="166" font-size="8.5" class="as1h-k a">ASIC</text><text x="22" y="180" font-size="11" class="t-strong">Music box</text><text x="22" y="193" font-size="8.5">the tune is built</text><text x="22" y="204" font-size="8.5">into the metal</text>
        <rect x="122" y="54" width="170" height="80" class="as1h-paper"/>
        <g clip-path="url(#as1hPc)"><g id="as1hHoles"></g></g>
        <rect x="116" y="47" width="182" height="8" rx="4" class="as1h-spool"/><rect x="116" y="133" width="182" height="8" rx="4" class="as1h-spool"/>
        <rect x="118" y="97.5" width="178" height="5" rx="2.5" class="as1h-bar"/>${th}
        <text x="113" y="103" text-anchor="end" font-size="7.5" class="as1h-k">READ</text>
        <path d="M108 207 H120 M294 207 H306" class="as1h-ax"/>
        <rect x="122" y="182" width="170" height="50" class="as1h-cyl" fill="url(#as1hCy)"/><ellipse cx="122" cy="207" rx="4" ry="25" class="as1h-cap"/><ellipse cx="292" cy="207" rx="4" ry="25" class="as1h-cap"/>
        <g id="as1hPins"></g>
        <rect x="124" y="246" width="166" height="5" rx="1.5" class="as1h-comb"/>${teeth}
        <g id="as1hRt" class="as1h-rt"><rect x="132" y="196" width="150" height="24" rx="4" class="bg"/><text x="207" y="206" text-anchor="middle" font-size="8" class="as1h-k">NEW CYLINDER</text><rect x="142" y="211" width="130" height="4" rx="2" class="t"/><rect x="142" y="211" width="130" height="4" rx="2" class="p" id="as1hRtP"/></g>
        <g id="as1hNotes"></g>
        <g transform="translate(350 52)"><rect width="92" height="84" rx="6" class="as1h-box"/><text x="46" y="14" text-anchor="middle" font-size="8.5">energy per note</text>
          <text x="46" y="44" text-anchor="middle" font-size="24" class="as1h-big g">644<tspan font-size="10" dx="2">pJ</tspan></text>
          <text x="46" y="61" text-anchor="middle" font-size="8">640 to read</text><text x="46" y="72" text-anchor="middle" font-size="8">3.7 to play</text></g>
        <g transform="translate(350 160)"><rect width="92" height="84" rx="6" class="as1h-box"/><text x="46" y="14" text-anchor="middle" font-size="8.5">energy per note</text>
          <text x="46" y="44" text-anchor="middle" font-size="24" class="as1h-big a">6.2<tspan font-size="10" dx="2">pJ</tspan></text>
          <text x="46" y="61" text-anchor="middle" font-size="8">one read shared</text><text x="46" y="72" text-anchor="middle" font-size="8">by 256 notes</text></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="play">Same song</button><button type="button" class="k-b" data-v="change">Change the song</button></div>
      <p class="cf1-say" id="as1hSay"></p>
    </div>${capLS("An analogy. Energy per note uses Horowitz’s 45 nm table (ISSCC 2014) and the first TPU’s 256-way reuse (Jouppi et al., 2017). Design cost: IBS’s estimate for a big 2 nm chip, via CSIS.", "Horowitz, 2014; Jouppi et al., 2017; IBS via CSIS.")}`; },
  init: fr => {
    const col = $(fr, ".as1h"), say = $(fr, "#as1hSay"), hg = $(fr, "#as1hHoles"), pg = $(fr, "#as1hPins"), ng = $(fr, "#as1hNotes"), rt = $(fr, "#as1hRt"), rtp = $(fr, "#as1hRtP");
    const th = $$(fr, ".as1h-th"), teeth = $$(fr, ".as1h-tooth"), LX = i => 134 + 13.5 * i;
    const SAY = {
      play: "<b>Same song:</b> the player piano can play anything, but it reads every note off the roll first, like a GPU fetching each number from memory. The music box reads nothing: the tune is in the pins. That’s an ASIC, and it plays the same notes for about a hundredth of the energy.",
      change: "<b>New song:</b> the piano just swaps its roll. The music box needs a new cylinder: for a big 2-nanometer chip, about $725 million and usually two to three years. That’s why ASICs wait for a model to settle, and why the biggest buyers can afford to."
    };
    let holes = [], pins = [], notes = [], off = 0, ang = 0, mode = "play", rtk = 1, set;
    const mkHoles = () => { hg.innerHTML = ""; holes = []; for (let y = -10; y < 356; y += 8) { const n = Math.floor(rnd() * 3.6); for (let j = 0; j < n; j++) { const i = Math.floor(rnd() * 12), h = rnd() < .3 ? 14 + rnd() * 10 : 5; holes.push({ i, y, h, e: S("rect", { x: f1(LX(i) - 2), y: f1(y), width: 4, height: f1(h), rx: 1.6, class: "as1h-hole" }, hg), hit: false }); } } };
    const mkPins = () => { pg.innerHTML = ""; pins = []; for (let k = 0; k < 44; k++) { const i = Math.floor(rnd() * 12), a = k / 44 * Math.PI * 2; pins.push({ i, a, e: S("circle", { cx: f1(LX(i)), cy: 207, r: 1.6, class: "as1h-pin" }, pg), last: 0 }); } };
    const note = (x, y, cls) => { const g = S("g", { class: "as1h-note " + cls, transform: `translate(${f1(x)} ${f1(y)})` }, ng); S("ellipse", { cx: 0, cy: 0, rx: 2.4, ry: 1.8, transform: "rotate(-20)" }, g); S("path", { d: "M2.1 -.6 V-8 L5 -6" }, g); notes.push({ g, x, y, x0: x, y0: y, t: 0 }); };
    mkHoles(); mkPins();
    set = K.tabs(fr, ".k-b", v => {
      mode = v; col.dataset.m = v; say.innerHTML = SAY[v];
      if (v === "change") { mkHoles(); off = 0; rtk = 0; pins.forEach(p => p.e.classList.add("old")); }
    }, "play");
    K.raf(fr, dt => {
      off += dt / 1000 * 34;
      holes.forEach(h => {
        const yy = 54 + ((h.y + off) % 372) - 10;
        h.e.setAttribute("y", f1(yy));
        const c = yy + h.h;
        if (c >= 100 && !h.hit && c < 104) { h.hit = true; const t = th[h.i]; ping(t, "rd"); note(LX(h.i), 100, "g"); }
        if (c < 100 || c > 104 + h.h) h.hit = false;
      });
      if (rtk < 1) { rtk = Math.min(1, rtk + dt / 4200); rtp.style.transform = `scaleX(${rtk.toFixed(3)})`; rt.classList.add("on"); if (rtk >= 1) { rt.classList.remove("on"); mkPins(); set([...fr.querySelectorAll(".k-b")][0]); } }
      else {
        ang += dt / 1000 * 1.05;
        pins.forEach(p => {
          const a = p.a + ang, c = Math.cos(a), s = Math.sin(a), y = 207 + 25 * s;
          p.e.setAttribute("cy", f1(y)); p.e.setAttribute("r", f1(Math.max(.3, 1.8 * c))); p.e.style.opacity = c > 0 ? (.25 + .75 * c).toFixed(2) : 0;
          const ph = ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
          if (p.prev != null && p.prev < 1.35 && ph >= 1.35 && ph < 2) { ping(teeth[p.i], "pl"); note(LX(p.i), 236, "a"); }
          p.prev = ph;
        });
      }
      notes = notes.filter(n => { n.t += dt / 1400; const k = n.t; n.g.setAttribute("transform", `translate(${f1(n.x0 + (336 - n.x0) * E.out(k))} ${f1(n.y0 - 20 * k + 4 * Math.sin(k * 9))})`); n.g.style.opacity = (k < .15 ? k / .15 : 1 - (k - .15) / .85).toFixed(2); if (k >= 1) { n.g.remove(); return false; } return true; });
    });
  } };
const BCG = "BCG’s 2024 analysis in Drug Discovery Today: molecules from AI-native biotechs through December 2023, a small sample. Rentosertib: Insilico, by its own account, via News-Medical (Sept 2026).";
const hexP = r => [...Array(6)].map((_, i) => { const a = Math.PI / 3 * i - Math.PI / 2; return (i ? "L" : "M") + f1(r * Math.cos(a)) + " " + f1(r * Math.sin(a)); }).join(" ") + " Z";
A["health-1f"] = { html: () => {
    let grid = ""; for (let x = 20; x < 460; x += 22) grid += `<path d="M${x} 42 V262" class="he1f-gd"/>`; for (let y = 48; y < 262; y += 22) grid += `<path d="M0 ${y} H460" class="he1f-gd"/>`;
    const st = (x, y, big, cls = "") => big ? `<circle cx="${x}" cy="${y}" r="7.5" class="he1f-sb ${cls}"/><circle cx="${x}" cy="${y}" r="3" class="he1f-sd ${cls}"/>` : `<circle cx="${x}" cy="${y}" r="4.6" class="he1f-s ${cls}"/>`;
    return `<div class="k-col he1f" data-m="ai">
      <svg viewBox="0 0 460 262" class="k-svg he1f-svg" aria-label="Drug development drawn as a transit line, each train a molecule. AI runs an express through the cheap half: target, molecule, preclinical and Phase I, which asks whether a drug is safe. 21 of 24 AI-discovered molecules passed it, against the usual 40 to 65%. After Phase I the line becomes a slow local. At Phase II, which asks whether a drug works, 4 of 10 passed, about the usual 30 to 40%; the rest are sent to a siding. Rentosertib reached Phase III in September 2026.">
        <rect x="0" y="40" width="238" height="222" class="he1f-z c"/><rect x="238" y="40" width="222" height="222" class="he1f-z x"/>${grid}
        <path d="M238 42 V262" class="he1f-bd"/>
        <text x="14" y="18" font-size="13" class="t-strong">AI built an express line. It still stops at Phase II.</text>
        <text x="14" y="33" font-size="10.5">Drug development as a transit line. Each train is a molecule.</text>
        <text x="14" y="54" font-size="8.5" class="he1f-k c">THE CHEAP HALF</text><text x="446" y="54" text-anchor="end" font-size="8.5" class="he1f-k x">THE EXPENSIVE HALF</text>
        <path d="M190 126 V150 M183 150 H197" class="he1f-sg"/><path d="M276 166 V196 M269 196 H283" class="he1f-sg"/>
        <path d="M380 166 H436" class="he1f-ext"/>
        <path d="M34 86 H150 L190 126 H238" class="he1f-ex"/><path d="M34 86 H150 L190 126 H238" class="he1f-exi"/>
        <path d="M238 126 L276 164 L278 166 H380" class="he1f-lo"/>
        <text x="92" y="102" text-anchor="middle" font-size="8" class="he1f-tag" id="he1fTag">AI EXPRESS</text>
        ${st(34, 86)}${st(92, 86)}${st(150, 86)}${st(190, 126, 1, "c")}${st(276, 166, 1, "x")}${st(380, 166)}<circle cx="436" cy="166" r="4.6" class="he1f-s end"/>
        <text x="34" y="76" text-anchor="middle" font-size="8.5">target</text><text x="92" y="76" text-anchor="middle" font-size="8.5">molecule</text><text x="150" y="76" text-anchor="middle" font-size="8.5">preclinical</text>
        <text x="180" y="142" text-anchor="end" font-size="9" class="t-strong">PHASE I</text><text x="180" y="152" text-anchor="end" font-size="8.5">is it safe?</text>
        <text x="266" y="182" text-anchor="end" font-size="9" class="t-strong">PHASE II</text><text x="266" y="192" text-anchor="end" font-size="8.5">does it work?</text>
        <text x="380" y="184" text-anchor="middle" font-size="9" class="t-strong">PHASE III</text><text x="436" y="184" text-anchor="middle" font-size="8.5">approval</text>
        <g class="he1f-star" transform="translate(380 146)"><path d="M0 -6 L1.8 -1.9 L6 -1.9 L2.6 .8 L3.8 5 L0 2.5 L-3.8 5 L-2.6 .8 L-6 -1.9 L-1.8 -1.9 Z"/></g>
        <text x="380" y="128" text-anchor="middle" font-size="8.5" class="he1f-rn">rentosertib</text><text x="380" y="137" text-anchor="middle" font-size="7.5">first AI-found drug here, Sept 2026</text>
        <g transform="translate(306 220)" class="he1f-leg"><text x="0" y="0" font-size="7.5" class="he1f-dk">TRAINS</text>
          <rect x="0" y="7" width="12" height="5" rx="2.5" class="lg ok1"/><text x="16" y="12" font-size="7.5">passed Phase I</text>
          <rect x="0" y="18" width="12" height="5" rx="2.5" class="lg ok2"/><text x="16" y="23" font-size="7.5">passed Phase II</text>
          <rect x="76" y="7" width="12" height="5" rx="2.5" class="lg no"/><text x="92" y="12" font-size="7.5">stopped</text></g>
        <g id="he1fTr"></g>
        <g transform="translate(14 162)"><rect width="150" height="80" rx="5" class="he1f-bd2"/>
          <text x="8" y="13" font-size="7.5" class="he1f-dk">DEPARTURES</text><text x="142" y="13" text-anchor="end" font-size="7.5" class="he1f-dk" id="he1fMode">AI-DISCOVERED</text>
          <path d="M6 18 H144" class="he1f-dl"/>
          <text x="8" y="33" font-size="8.5" class="he1f-dt">PHASE I</text><text x="142" y="34" text-anchor="end" font-size="14" class="he1f-dv" id="he1fV1">21 of 24</text>
          <text x="8" y="44" font-size="7.5" class="he1f-ds" id="he1fS1">usual: 40–65%</text>
          <path d="M6 50 H144" class="he1f-dl"/>
          <text x="8" y="64" font-size="8.5" class="he1f-dt">PHASE II</text><text x="142" y="65" text-anchor="end" font-size="14" class="he1f-dv x" id="he1fV2">4 of 10</text>
          <text x="8" y="75" font-size="7.5" class="he1f-ds" id="he1fS2">usual: 30–40%</text></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="ai">AI-discovered</button><button type="button" class="k-b" data-v="ind">Industry average</button></div>
      <p class="cf1-say" id="he1fSay"></p>
    </div>${capLS(BCG + " The map is illustrative.", "BCG, 2024; News-Medical, Sept 2026.")}`; },
  init: fr => {
    const col = $(fr, ".he1f"), say = $(fr, "#he1fSay"), tg = $(fr, "#he1fTr");
    const P = [[34, 86], [150, 86], [190, 126], [238, 126], [276, 164], [278, 166], [380, 166]];
    const L = P.slice(1).map((q, i) => Math.hypot(q[0] - P[i][0], q[1] - P[i][1])), C = [0]; L.forEach(l => C.push(C[C.length - 1] + l));
    const D1 = C[2], DJ = C[3], D2 = C[5], D3 = C[6];
    const at = d => { let i = 0; while (i < L.length - 1 && d > C[i + 1]) i++; const k = (d - C[i]) / L[i], a = P[i], b = P[i + 1]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI]; };
    const R = { ai: [21 / 24, .4], ind: [.52, .35] };
    const TXT = { ai: ["AI-DISCOVERED", "21 of 24", "usual: 40–65%", "4 of 10", "usual: 30–40%", "AI EXPRESS"], ind: ["INDUSTRY AVERAGE", "40–65%", "the usual rate", "30–40%", "the usual rate", "LOCAL SERVICE"] };
    const SAY = {
      ai: "<b>AI-discovered:</b> the express runs through the cheap half. 21 of 24 molecules passed Phase I, which asks whether a drug is safe, far above the usual 40–65%. Then the line slows: 4 of 10 passed Phase II, which asks whether it works. That’s about the usual rate.",
      ind: "<b>Industry average:</b> no express. 40–65% of drugs pass Phase I and about 30–40% pass Phase II. AI’s edge shows up on the cheap question and mostly disappears on the expensive one."
    };
    let mode = "ai", tr = [], acc = 600;
    K.tabs(fr, ".k-b", v => {
      mode = v; col.dataset.m = v; say.innerHTML = SAY[v];
      const t = TXT[v]; ["#he1fMode", "#he1fV1", "#he1fS1", "#he1fV2", "#he1fS2", "#he1fTag"].forEach((s, i) => $(fr, s).textContent = t[i]);
      tr.forEach(x => x.e.remove()); tr = []; acc = 600;
    }, "ai");
    const train = () => { const e = S("g", { class: "he1f-t" }, tg); S("rect", { x: -7.5, y: -3, width: 15, height: 6, rx: 3 }, e); S("rect", { x: 3, y: -1.6, width: 2.6, height: 3.2, rx: .6, class: "w" }, e); S("rect", { x: -2, y: -1.6, width: 2.6, height: 3.2, rx: .6, class: "w" }, e); return { e, d: 0, st: "run", w: 0, stop1: false, stop2: false }; };
    K.raf(fr, dt => {
      acc += dt; if (acc > (mode === "ai" ? 700 : 1500)) { acc = 0; tr.push(train()); }
      tr.sort((a, b) => b.d - a.d);
      tr = tr.filter((t, idx) => {
        if (t.st === "out") {
          t.k += dt / 700; const k = Math.min(1, t.k), [x0, y0] = t.o;
          t.e.setAttribute("transform", `translate(${x0} ${f1(y0 + t.len * E.out(k))}) rotate(90)`); t.e.style.opacity = (1 - k * k).toFixed(2);
          if (k >= 1) { t.e.remove(); return false; } return true;
        }
        if (t.st === "end") { t.k += dt / 600; t.e.style.opacity = (1 - t.k).toFixed(2); if (t.k >= 1) { t.e.remove(); return false; } return true; }
        if (t.w > 0) { t.w -= dt; if (t.w <= 0 && t.fail) { t.st = "out"; t.k = 0; t.e.classList.add("no"); t.len = t.d >= D2 - 1 ? 28 : 22; } }
        else {
          const ahead = tr.slice(0, idx).filter(o => o.st === "run" || o.w > 0).map(o => o.d).filter(d => d > t.d);
          const gap = ahead.length ? Math.min(...ahead) - t.d : 999;
          const v = t.d < DJ ? (mode === "ai" ? 120 : 42) : 26;
          if (gap > 18) t.d += dt / 1000 * v;
          if (!t.stop1 && t.d >= D1) { t.d = D1; t.stop1 = true; t.w = 320; t.fail = rnd() > R[mode][0]; t.o = [190, 126]; if (!t.fail) t.e.classList.add("ok1"); ping(t.e, "dw"); }
          else if (!t.stop2 && t.d >= D2) { t.d = D2; t.stop2 = true; t.w = 900; t.fail = rnd() > R[mode][1]; t.o = [276, 166]; if (!t.fail) t.e.classList.add("ok2"); ping(t.e, "dw"); }
          else if (t.d >= D3) { t.st = "end"; t.k = 0; }
        }
        if (t.st === "run") { const [x, y, a] = at(Math.min(t.d, D3)); t.e.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) rotate(${a.toFixed(0)})`); }
        return true;
      });
    });
  } };
A["health-1g"] = { html: () => {
    const body = `<ellipse cx="132" cy="62" rx="12" ry="14"/><rect x="127" y="74" width="10" height="11" rx="2"/>
      <path d="M106 86 Q132 80 158 86 L154 150 Q152 162 148 165 L116 165 Q112 162 110 150 Z"/>
      <path d="M103 88 L96 98 L89 176 Q92 180 97 178 L104 112 Z"/><path d="M161 88 L168 98 L175 176 Q172 180 167 178 L160 112 Z"/>
      <path d="M114 167 L130 167 L128 252 L117 252 Z"/><path d="M134 167 L150 167 L147 252 L136 252 Z"/>`;
    const r = K.rng(5); let dz = ""; for (let i = 0; i < 9; i++) { const a = r() * 6.28, d = r() * 6; dz += `<circle cx="${f1(121 + d * Math.cos(a))}" cy="${f1(122 + d * 1.3 * Math.sin(a))}" r="${f1(1.3 + r() * 1.6)}"/>`; }
    let c1 = "", c2 = "";
    for (let i = 0; i < 24; i++) c1 += `<rect x="${10 + (i % 12) * 12}" y="${34 + Math.floor(i / 12) * 12}" width="9" height="9" rx="1.6" class="he1g-c"/>`;
    for (let i = 0; i < 10; i++) c2 += `<rect x="${10 + i * 14}" y="34" width="11" height="17" rx="2" class="he1g-c"/>`;
    let ecg = ""; for (let k = 0; k < 6; k++) { const x = k * 60; ecg += `${k ? "" : "M0 20"} H${x + 22} L${x + 26} 16 L${x + 29} 20 L${x + 32} 22 L${x + 35} 4 L${x + 38} 30 L${x + 41} 20 L${x + 47} 20 Q${x + 51} 13 ${x + 55} 20 H${x + 60}`; }
    return `<div class="k-col he1g" data-m="ai">
      <svg viewBox="0 0 460 262" class="k-svg he1g-svg" aria-label="A patient on a scanner, drawn as a hologram. Molecules enter through a vein and spread through the body. Phase I gives a drug to a few dozen people and asks if it's safe: 21 of 24 AI-discovered molecules passed, against the usual 40 to 65%. Phase II treats hundreds of patients and asks if the disease improves, drawn here in the lungs, where rentosertib works: 4 of 10 passed, about the usual 30 to 40%.">
        <defs><pattern id="he1gDot" width="3.6" height="3.6" patternUnits="userSpaceOnUse"><circle cx="1.8" cy="1.8" r=".75" fill="#3fd6c8"/></pattern>
          <linearGradient id="he1gSc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3fd6c8" stop-opacity="0"/><stop offset=".85" stop-color="#3fd6c8" stop-opacity=".25"/><stop offset="1" stop-color="#8de8df" stop-opacity=".9"/></linearGradient>
          <radialGradient id="he1gPl" cx="50%" cy="100%" r="60%"><stop offset="0" stop-color="#3fd6c8" stop-opacity=".28"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient>
          <clipPath id="he1gEc"><rect width="240" height="38"/></clipPath></defs>
        <text x="14" y="18" font-size="13" class="t-strong">Is it safe? Easy now. Does it work? Still hard.</text>
        <text x="14" y="33" font-size="10.5">Every drug must answer two questions in people. AI has improved the first.</text>
        <ellipse cx="132" cy="252" rx="70" ry="9" class="he1g-pad"/><rect x="62" y="150" width="140" height="104" fill="url(#he1gPl)"/>
        <path d="M80 46 H70 V56 M184 46 H194 V56 M80 254 H70 V244 M184 254 H194 V244" class="he1g-br"/>
        <g class="he1g-body" id="he1gBody"><g fill="url(#he1gDot)" class="fill">${body}</g><g class="line">${body}</g></g>
        <path d="M128 94 Q116 94 114 110 Q112 128 118 140 Q126 142 129 130 Z M136 94 Q148 94 150 110 Q152 128 146 140 Q138 142 135 130 Z" class="he1g-lung"/>
        <path id="he1gVein" d="M171 174 L168 100 Q152 94 133 117" class="he1g-vn"/><path d="M133 117 Q114 94 98 100 L92 172 M133 124 L132 160 Q140 166 141 200 L141 248 M132 160 Q124 166 123 200 L123 248" class="he1g-vn"/>
        <ellipse cx="133" cy="118" rx="3.6" ry="4.4" class="he1g-heart"/>
        <g class="he1g-dz" id="he1gDz">${dz}</g>
        <text x="84" y="114" text-anchor="end" font-size="7.5" class="he1g-dl">disease</text><path d="M86 112 L113 121" class="he1g-dlk"/>
        <rect x="82" y="0" width="100" height="14" fill="url(#he1gSc)" class="he1g-scan"/>
        <g id="he1gFx"></g>
        <g transform="translate(212 44)" class="he1g-p" id="he1gP1"><rect width="240" height="78" rx="6" class="he1g-pb"/>
          <text x="10" y="15" font-size="9" class="he1g-k">PHASE I</text><text x="52" y="15" font-size="9.5" class="t-strong">Is it safe?</text>
          <text x="10" y="27" font-size="8">20–100 people</text>${c1}
          <text x="230" y="50" text-anchor="end" font-size="20" class="he1g-big" id="he1gN1">0 of 24</text><text x="230" y="66" text-anchor="end" font-size="8">usual: 40–65%</text></g>
        <g transform="translate(212 128)" class="he1g-p" id="he1gP2"><rect width="240" height="78" rx="6" class="he1g-pb"/>
          <text x="10" y="15" font-size="9" class="he1g-k x">PHASE II</text><text x="58" y="15" font-size="9.5" class="t-strong">Does it work?</text>
          <text x="10" y="27" font-size="8">up to several hundred patients</text>${c2}
          <text x="230" y="50" text-anchor="end" font-size="20" class="he1g-big x" id="he1gN2">0 of 10</text><text x="230" y="66" text-anchor="end" font-size="8">usual: 30–40%</text></g>
        <g transform="translate(212 214)"><rect width="240" height="38" rx="6" class="he1g-pb"/><g clip-path="url(#he1gEc)"><path d="${ecg}" class="he1g-ecg" transform="translate(0 4)"/></g></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="ai">AI-discovered</button><button type="button" class="k-b" data-v="ind">Industry average</button></div>
      <p class="cf1-say" id="he1gSay"></p>
    </div>${capLS(BCG + " Trial sizes: FDA. The figure is illustrative.", "BCG, 2024; FDA; News-Medical, Sept 2026.")}`; },
  init: fr => {
    const col = $(fr, ".he1g"), say = $(fr, "#he1gSay"), fx = $(fr, "#he1gFx"), body = $(fr, "#he1gBody"), dz = $(fr, "#he1gDz"), vein = $(fr, "#he1gVein");
    const p1 = $(fr, "#he1gP1"), p2 = $(fr, "#he1gP2"), n1 = $(fr, "#he1gN1"), n2 = $(fr, "#he1gN2"), c1 = $$(p1, ".he1g-c"), c2 = $$(p2, ".he1g-c"), VL = vein.getTotalLength();
    const SEQ = { ai: [[...Array(24)].map((_, i) => ![4, 11, 18].includes(i)), [...Array(10)].map((_, i) => [1, 3, 6, 8].includes(i))],
      ind: [[...Array(24)].map((_, i) => [0, 2, 3, 5, 7, 9, 12, 13, 15, 17, 19, 21, 22].includes(i)), [...Array(10)].map((_, i) => [2, 5, 8].includes(i))] };
    const SAY = {
      ai: "<b>AI-discovered:</b> Phase I gives a drug to a few dozen people and asks the cheap question, is it safe? 21 of 24 AI-found molecules passed, far above the usual 40–65%. Phase II treats hundreds of patients and asks the expensive one, does it work? 4 of 10 passed: about the usual rate.",
      ind: "<b>Industry average:</b> 40–65% of drugs pass Phase I and about 30–40% pass Phase II. AI moved the first number, not yet the second. In September 2026, rentosertib, for a lung disease, became the first drug with an AI-found target and molecule to reach Phase III."
    };
    const TGT = [[132, 62], [120, 100], [144, 100], [132, 140], [97, 150], [168, 150], [122, 210], [142, 210], [132, 90], [118, 236], [146, 236]];
    let mode = "ai", ph = 1, i = 0, t = 0, mol = null, parts = [], pass = 0, hold = 0;
    const reset = () => { ph = 1; i = 0; t = 0; pass = 0; hold = 0; [...c1, ...c2].forEach(c => c.setAttribute("class", "he1g-c")); n1.textContent = "0 of 24"; n2.textContent = "0 of 10"; fx.innerHTML = ""; mol = null; parts = []; p1.classList.add("on"); p2.classList.remove("on"); };
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = SAY[v]; reset(); }, "ai");
    K.onEnter(fr, reset);
    K.raf(fr, dt => {
      if (hold > 0) { hold -= dt; if (hold <= 0) { if (ph === 1) { ph = 2; i = 0; pass = 0; t = 0; p1.classList.remove("on"); p2.classList.add("on"); } else reset(); } return; }
      const D = ph === 1 ? 560 : 1500, seq = SEQ[mode][ph - 1], ok = seq[i];
      t += dt; const k = t / D;
      if (!mol) { mol = S("path", { d: hexP(3.2), class: "he1g-mol" }, fx); parts = []; }
      if (k < .35) { const p = vein.getPointAtLength(VL * (k / .35)); mol.setAttribute("transform", `translate(${f1(p.x)} ${f1(p.y)})`); }
      else if (!parts.length) {
        mol.remove();
        for (let j = 0; j < 12; j++) { const tg = ph === 1 ? TGT[j % TGT.length] : [121, 122]; parts.push({ e: S("circle", { r: 1.4, class: "he1g-pt", cx: 133, cy: 118 }, fx), x: tg[0] + (rnd() - .5) * (ph === 1 ? 12 : 10), y: tg[1] + (rnd() - .5) * (ph === 1 ? 12 : 12) }); }
      } else if (k < .75) { const e = E.out((k - .35) / .4); parts.forEach(p => { p.e.setAttribute("cx", f1(133 + (p.x - 133) * e)); p.e.setAttribute("cy", f1(118 + (p.y - 118) * e)); p.e.style.opacity = (1 - e * .6).toFixed(2); }); }
      else if (!mol.done) {
        mol.done = true; parts.forEach(p => p.e.remove());
        const cell = (ph === 1 ? c1 : c2)[i]; cell.setAttribute("class", "he1g-c " + (ok ? "ok" : "no")); if (ok) pass++;
        (ph === 1 ? n1 : n2).textContent = `${pass} of ${i + 1}`;
        if (ph === 1) ping(body, ok ? "safe" : "tox"); else ping(dz, ok ? "cure" : "stay");
      }
      if (t >= D) { t = 0; mol = null; i++; if (i >= seq.length) hold = ph === 1 ? 900 : 3200; }
    });
  } };
A["health-1h"] = { html: () => {
    const VX = 230, VY = 150, pj = (x, y, s) => [VX + (x - VX) * s, VY + (y - VY) * s];
    const q = s => { const [a, b] = pj(12, 42, s), [c, d] = pj(448, 258, s); return [a, b, c, d]; };
    const [bx0, by0, bx1, by1] = q(.28), [gx0, gy0, gx1, gy1] = q(.64), [vx0, vy0, vx1, vy1] = q(.44);
    let fl = ""; for (let j = 0; j <= 8; j++) { const x = 12 + 436 * j / 8, [x2] = pj(x, 258, .26); fl += `<path d="M${f1(x)} 258 L${f1(x2)} ${f1(by1)}" class="he1h-gl"/>`; }
    [.9, .78, .68, .5, .42, .31].forEach(s => { const [a, b, c, d] = q(s); fl += `<path d="M${f1(a)} ${f1(d)} H${f1(c)}" class="he1h-gl"/><path d="M${f1(a)} ${f1(b)} V${f1(d)} M${f1(c)} ${f1(b)} V${f1(d)}" class="he1h-gl w"/>`; });
    let beams = ""; for (let i = 0; i < 9; i++) { const y = gy0 + 22 + i * (gy1 - gy0 - 30) / 8; beams += `<path d="M${f1(gx0 + 5)} ${f1(y)} H${f1(gx1 - 5)}" class="he1h-beam"/><circle cx="${f1(gx0 + 5)}" cy="${f1(y)}" r="1.6" class="he1h-em"/><circle cx="${f1(gx1 - 5)}" cy="${f1(y)}" r="1.6" class="he1h-em"/>`; }
    let bolts = ""; for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; bolts += `<circle cx="${f1(VX + 33 * Math.cos(a))}" cy="${f1(VY + 33 * Math.sin(a))}" r="2.3" class="he1h-bolt"/>`; }
    let ticks = ""; for (let k = 0; k < 24; k++) { const a = k / 24 * 6.283; ticks += `<path d="M${f1(VX + 13 * Math.cos(a))} ${f1(VY + 13 * Math.sin(a))} L${f1(VX + 15.5 * Math.cos(a))} ${f1(VY + 15.5 * Math.sin(a))}" class="he1h-tick"/>`; }
    return `<div class="k-col he1h" data-m="ai">
      <svg viewBox="0 0 460 262" class="k-svg he1h-svg" aria-label="A corridor with two doors, and molecules drawn as keys. The first door, a gate, is Phase I: is the drug safe? AI-discovered molecules open it 21 times in 24, against the usual 40 to 65%. Behind it is a vault door, Phase II: does the drug work? That is where the money is, and only 4 of 10 AI-discovered molecules got through, about the usual 30 to 40%.">
        <defs><radialGradient id="he1hGl" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#d4e3f0" stop-opacity=".9"/><stop offset=".4" stop-color="#3fd6c8" stop-opacity=".35"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient>
          <clipPath id="he1hGc"><rect x="${f1(gx0 + 3)}" y="${f1(gy0 + 3)}" width="${f1(gx1 - gx0 - 6)}" height="${f1(gy1 - gy0 - 6)}"/></clipPath></defs>
        <text x="14" y="18" font-size="13" class="t-strong">AI opens the first door. The money is behind the second.</text>
        <text x="14" y="33" font-size="10.5">Each key is a molecule. Each door is a question asked in people.</text>
        <path d="M12 42 H448 L${f1(bx1)} ${f1(by0)} H${f1(bx0)} Z" class="he1h-cl"/><path d="M12 258 H448 L${f1(bx1)} ${f1(by1)} H${f1(bx0)} Z" class="he1h-fl"/>
        <path d="M12 42 L${f1(bx0)} ${f1(by0)} V${f1(by1)} L12 258 Z" class="he1h-wl"/><path d="M448 42 L${f1(bx1)} ${f1(by0)} V${f1(by1)} L448 258 Z" class="he1h-wl"/>
        ${fl}
        <rect x="${f1(vx0)}" y="${f1(vy0)}" width="${f1(vx1 - vx0)}" height="${f1(vy1 - vy0)}" class="he1h-vw"/>
        <circle cx="${VX}" cy="${VY}" r="88" fill="url(#he1hGl)" class="he1h-glow" id="he1hGlow"/>
        <circle cx="${VX}" cy="${VY}" r="42" class="he1h-ring"/><circle cx="${VX}" cy="${VY}" r="38" class="he1h-door" id="he1hDoor"/>${bolts}
        <g id="he1hWheel"><circle cx="${VX}" cy="${VY}" r="15.5" class="he1h-dial"/>${ticks}${[0, 1, 2].map(k => { const a = k / 3 * 6.283 - 1.57; return `<path d="M${VX} ${VY} L${f1(VX + 23 * Math.cos(a))} ${f1(VY + 23 * Math.sin(a))}" class="he1h-sp"/><circle cx="${f1(VX + 23 * Math.cos(a))}" cy="${f1(VY + 23 * Math.sin(a))}" r="2.4" class="he1h-kn"/>`; }).join("")}<circle cx="${VX}" cy="${VY}" r="5" class="he1h-hub"/><rect x="${VX - 1.2}" y="${VY - 3}" width="2.4" height="6" rx="1" class="he1h-kh"/></g>
        <rect x="${VX - 13}" y="${f1(vy1 + 2)}" width="26" height="11" rx="2" class="he1h-pl x"/><text x="${VX}" y="${f1(vy1 + 10.5)}" text-anchor="middle" font-size="8.5" class="he1h-pn">II</text>
        <g id="he1hKeys"></g>
        <rect x="${f1(gx0)}" y="${f1(gy0)}" width="${f1(gx1 - gx0)}" height="${f1(gy1 - gy0)}" class="he1h-gf"/>
        <g id="he1hBm" class="he1h-bm">${beams}</g><rect x="${f1(gx0 - 5)}" y="${f1(gy0 + 14)}" width="5" height="${f1(gy1 - gy0 - 20)}" rx="1.5" class="he1h-post"/><rect x="${f1(gx1)}" y="${f1(gy0 + 14)}" width="5" height="${f1(gy1 - gy0 - 20)}" rx="1.5" class="he1h-post"/>
        <rect x="${VX - 13}" y="${f1(gy0 + 3)}" width="26" height="11" rx="2" class="he1h-pl"/><text x="${VX}" y="${f1(gy0 + 11.5)}" text-anchor="middle" font-size="8.5" class="he1h-pn">I</text>
        <g id="he1hFront"></g>
        <g transform="translate(12 48)"><rect width="71" height="74" rx="5" class="he1h-tb"/><text x="8" y="14" font-size="8.5" class="he1h-k">I · PHASE I</text><text x="8" y="26" font-size="8.5">is it safe?</text>
          <text x="8" y="50" font-size="16" class="he1h-big" id="he1hV1">21 of 24</text><text x="8" y="64" font-size="7.5" id="he1hS1">usual: 40–65%</text></g>
        <g transform="translate(377 48)"><rect width="71" height="74" rx="5" class="he1h-tb"/><text x="8" y="14" font-size="8.5" class="he1h-k x">II · PHASE II</text><text x="8" y="26" font-size="8.5">does it work?</text>
          <text x="8" y="50" font-size="16" class="he1h-big x" id="he1hV2">4 of 10</text><text x="8" y="64" font-size="7.5" id="he1hS2">usual: 30–40%</text></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="ai">AI-discovered</button><button type="button" class="k-b" data-v="ind">Industry average</button></div>
      <p class="cf1-say" id="he1hSay"></p>
    </div>${capLS(BCG + " The corridor is illustrative.", "BCG, 2024; News-Medical, Sept 2026.")}`; },
  init: fr => {
    const col = $(fr, ".he1h"), say = $(fr, "#he1hSay"), kg = $(fr, "#he1hKeys"), front = $(fr, "#he1hFront"), bm = $(fr, "#he1hBm"), wh = $(fr, "#he1hWheel"), door = $(fr, "#he1hDoor"), glow = $(fr, "#he1hGlow");
    const R = { ai: [21 / 24, .4], ind: [.52, .35] }, VX = 230, VY = 150;
    const TXT = { ai: ["21 of 24", "usual: 40–65%", "4 of 10", "usual: 30–40%"], ind: ["40–65%", "industry average", "30–40%", "industry average"] };
    const SAY = {
      ai: "<b>AI-discovered:</b> the first door asks whether a drug is safe, and AI’s molecules open it 21 times in 24, far above the usual 40–65%. The vault asks whether it works, and that’s where the money is: 4 of 10 got through, about the usual rate.",
      ind: "<b>Industry average:</b> 40–65% of drugs get through the first door and about 30–40% through the vault. AI has gotten good at the cheap question, not yet the expensive one."
    };
    let mode = "ai", key = null, st = "", t = 0, ok1 = true, ok2 = true, gap = 300;
    const mkKey = () => { const g = S("g", { class: "he1h-key" }, front); S("path", { d: hexP(8) }, g); S("circle", { r: 3, class: "h" }, g); S("path", { d: "M7 -2 H34 V2 H31 V6 H28 V2 H25 V5 H22 V2 H7 Z" }, g); return g; };
    const place = (x, y, s, r = 0) => key.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(3)}) rotate(${r.toFixed(0)})`);
    const gate = k => { bm.style.opacity = (1 - .85 * k).toFixed(2); };
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = SAY[v]; const tx = TXT[v]; ["#he1hV1", "#he1hS1", "#he1hV2", "#he1hS2"].forEach((s, i) => $(fr, s).textContent = tx[i]); }, "ai");
    const W = { a: [30, 220, 1.4], b: [188, 182, .92], c: [VX - 15, VY, .5] };
    const lerp3 = (p, q, e) => [p[0] + (q[0] - p[0]) * e, p[1] + (q[1] - p[1]) * e, p[2] + (q[2] - p[2]) * e];
    K.raf(fr, dt => {
      if (!key) { gap -= dt; if (gap > 0) return; key = mkKey(); st = "in1"; t = 0; ok1 = rnd() < R[mode][0]; ok2 = rnd() < R[mode][1]; }
      t += dt;
      const go = (n, d) => { if (t >= d) { st = n; t = 0; return true; } return false; };
      if (st === "in1") { const e = E.io(Math.min(1, t / 800)); place(...lerp3(W.a, W.b, e)); go("t1", 800); }
      else if (st === "t1") { if (t < 60 && !key.dataset.p) { key.dataset.p = 1; if (!ok1) { ping(key, "no"); ping(bm, "no"); } else { key.classList.add("ok"); ping(bm, "ok"); } }
        if (ok1) { gate(E.out(Math.min(1, t / 280))); go("in2", 300); } else { const k = Math.min(1, t / 700); const [x, y, s] = W.b; place(x - 20 * k, y + 46 * E.in(k), s, 70 * k); key.style.opacity = (1 - k).toFixed(2); if (go("done", 700)) {} } }
      else if (st === "in2") { if (key.parentNode === front) kg.appendChild(key); const e = E.io(Math.min(1, t / 760)); place(...lerp3(W.b, W.c, e)); if (t > 380) gate(1 - E.io(Math.min(1, (t - 380) / 380))); go("spin", 760); }
      else if (st === "spin") { const k = Math.min(1, t / 900); wh.setAttribute("transform", `rotate(${(k * (ok2 ? 540 : 300)).toFixed(0)} ${VX} ${VY})`);
        if (k >= 1) { if (ok2) { ping(glow, "open"); ping(door, "open"); key.classList.add("ok2"); st = "pass"; } else { ping(door, "jam"); ping(key, "no"); st = "fail2"; } t = 0; } }
      else if (st === "pass") { const k = Math.min(1, t / 600); const [x, y, s] = W.c; place(x + 14 * k, y, s * (1 - .5 * k)); key.style.opacity = (1 - k).toFixed(2); go("done", 600); }
      else if (st === "fail2") { const k = Math.min(1, t / 700); const [x, y, s] = W.c; place(x - 8 * k, y + 38 * E.in(k), s, 80 * k); key.style.opacity = (1 - k).toFixed(2); wh.setAttribute("transform", `rotate(${f1(300 - 300 * E.out(k))} ${VX} ${VY})`); go("done", 700); }
      if (st === "done") { key.remove(); key = null; gate(0); wh.removeAttribute("transform"); gap = 350; }
    });
  } };
const RINGS = [[62, 32, 10], [104, 54, 16], [146, 76, 22], [188, 98, 28]];
const discSVG = (cx, cy, s, id, grad) => {
  let o = `<ellipse cx="${cx}" cy="${cy}" rx="${f1(206 * s)}" ry="${f1(106 * s)}" class="au1e-disc"/>`;
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; o += `<path d="M${f1(cx + 30 * s * Math.cos(a))} ${f1(cy + 19 * s * Math.sin(a))} L${f1(cx + 200 * s * Math.cos(a))} ${f1(cy + 103 * s * Math.sin(a))}" class="au1e-sp"/>`; }
  RINGS.forEach(([rx, ry]) => o += `<ellipse cx="${cx}" cy="${cy}" rx="${f1(rx * s)}" ry="${f1(ry * s)}" class="au1e-ring"/>`);
  o += `<g id="${id}Rip"></g>`;
  RINGS.forEach(([rx, ry, n], i) => { for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2 + i * .3, sn = Math.sin(a); o += `<circle cx="${f1(cx + rx * s * Math.cos(a))}" cy="${f1(cy + ry * s * sn)}" r="${f1((2.4 + sn * .8) * Math.max(.62, s))}" class="au1e-job" data-r="${f1((i + 1) / 4)}"/>`; } });
  o += `<ellipse cx="${cx}" cy="${cy}" rx="${f1(44 * s)}" ry="${f1(28 * s)}" fill="url(#${grad})" class="au1e-glow"/><ellipse cx="${cx}" cy="${cy}" rx="${f1(27 * s)}" ry="${f1(17 * s)}" class="au1e-core"/><g id="${id}Ag"></g>`;
  return o;
};
const GRAD = id => `<radialGradient id="${id}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#3fd6c8" stop-opacity=".55"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient>`;
const discRun = (fr, id, cx, cy, s) => {
  const rip = $(fr, `#${id}Rip`), jobs = $$(fr, `#${id} .au1e-job`), ag = $(fr, `#${id}Ag`);
  const agents = [...Array(4)].map(() => S("circle", { r: f1(2.2 * Math.max(.7, s)), class: "au1e-agt", cx, cy }, ag));
  let rs = [], a = 0;
  return {
    jobs, agents,
    ripple() { if (rs.length > 4) { rs[0].e.remove(); rs.shift(); } rs.push({ e: S("ellipse", { cx, cy, rx: f1(27 * s), ry: f1(17 * s), class: "au1e-rp" }, rip), t: 0 }); },
    light(l) { jobs.forEach(j => j.style.setProperty("--l", Math.min(1, l).toFixed(3))); },
    tick(dt, spd, on = true) {
      a += dt / 1000 * spd;
      agents.forEach((e, i) => { const t = a + i * Math.PI / 2; e.setAttribute("cx", f1(cx + 36 * s * Math.cos(t))); e.setAttribute("cy", f1(cy + 22 * s * Math.sin(t))); e.style.opacity = on ? 1 : .15; });
      rs = rs.filter(r => { r.t += dt / 1500; const k = E.out(Math.min(1, r.t)); r.k = k; r.e.setAttribute("rx", f1((27 + 182 * k) * s)); r.e.setAttribute("ry", f1((17 + 92 * k) * s)); r.e.style.opacity = (1 - r.t).toFixed(3); if (r.t >= 1) { r.e.remove(); return false; } return true; });
      jobs.forEach(j => { const d = +j.dataset.r; let f = 0; rs.forEach(r => { const rr = (27 + 182 * r.k) / 209; f = Math.max(f, 1 - Math.abs(rr - d) / .09); }); j.style.setProperty("--f", Math.max(0, f).toFixed(2)); });
    },
    clear() { rs.forEach(r => r.e.remove()); rs = []; jobs.forEach(j => { j.classList.remove("on"); j.style.setProperty("--l", 0); j.style.setProperty("--f", 0); }); }
  };
};
const AU_CAP = "Schematic of Aschenbrenner’s argument, Situational Awareness, ch. II (June 2024). Paces are illustrative. Agent-workdays: OpenAI, Research acceleration (Sept 2026).";
A["automate-1f"] = { html: () => `<div class="k-col au1f">
      <svg viewBox="0 0 460 262" class="k-svg au1f-svg" aria-label="Two discs of jobs on one clock. The left disc automates the economy one job at a time and fills at a steady pace. The right disc automates AI research first: it starts slower, then each new model generation arrives sooner and lifts every job at once, so it passes the left disc in the middle of the run and finishes far ahead.">
        <defs>${GRAD("au1fC")}</defs>
        <text x="14" y="18" font-size="13" class="t-strong">Same clock, two strategies</text>
        <text x="14" y="33" font-size="10.5">Each disc is the whole economy. Watch which one fills first.</text>
        <g transform="translate(352 6)"><rect width="100" height="46" rx="6" class="au1e-box"/><text x="50" y="14" text-anchor="middle" font-size="8.5">year</text><text x="50" y="38" text-anchor="middle" font-size="21" class="au1e-big" id="au1fY">0.0</text></g>
        <path d="M230 66 V250" class="au1f-div"/>
        <text x="116" y="78" text-anchor="middle" font-size="8.5" class="au1e-k">AUTOMATE EVERYTHING</text><text x="344" y="78" text-anchor="middle" font-size="8.5" class="au1e-k au1f-hi">AUTOMATE AI RESEARCH</text>
        <g id="au1fL" class="au1e" data-m="all">${discSVG(116, 142, .52, "au1fL", "au1fC")}</g>
        <g id="au1fR" class="au1e" data-m="res">${discSVG(344, 142, .52, "au1fR", "au1fC")}</g>
        <rect x="36" y="208" width="160" height="5" rx="2.5" class="au1f-tr"/><rect x="36" y="208" width="160" height="5" rx="2.5" class="au1f-bf l" id="au1fBL"/>
        <rect x="264" y="208" width="160" height="5" rx="2.5" class="au1f-tr"/><rect x="264" y="208" width="160" height="5" rx="2.5" class="au1f-bf r" id="au1fBR"/>
        <text x="36" y="238" font-size="20" class="au1f-pc l" id="au1fPL">0%</text><text x="196" y="236" text-anchor="end" font-size="8.5">of jobs automated</text>
        <text x="264" y="238" font-size="20" class="au1f-pc r" id="au1fPR">0%</text><text x="424" y="236" text-anchor="end" font-size="8.5">of jobs automated</text>
        <text x="230" y="256" text-anchor="middle" font-size="9" class="au1f-x" id="au1fX"></text>
      </svg>
      <div class="k-seg"><button type="button" class="k-b on" data-v="go">Replay</button></div>
      <p class="cf1-say"><b>Same clock:</b> automating jobs one by one moves at a steady pace. Automating AI research starts slower, then each model generation arrives sooner and lifts every job at once, so it passes the steady strategy and keeps going. OpenAI’s research org already logs 3.1 agent-workdays for every human workday.</p>
    </div>${capLS(AU_CAP, "Aschenbrenner, 2024; OpenAI, Sept 2026. Illustrative.")}`,
  init: fr => {
    const L = discRun(fr, "au1fL", 116, 142, .52), R = discRun(fr, "au1fR", 344, 142, .52);
    const yEl = $(fr, "#au1fY"), pl = $(fr, "#au1fPL"), pr = $(fr, "#au1fPR"), bl = $(fr, "#au1fBL"), br = $(fr, "#au1fBR"), xEl = $(fr, "#au1fX");
    const order = L.jobs.map((_, i) => i).sort(() => rnd() - .5), N = L.jobs.length;
    const GT = []; { let t = 2.6, lap = 2.6; for (let g = 2; g <= 9; g++) { GT.push(t); lap *= .7; t += lap; } }
    let y = 0, nL = 0, gen = 1, shownR = 0, hold = 0, crossed = false;
    const reset = () => { y = 0; nL = 0; gen = 1; shownR = 0; hold = 0; crossed = false; L.clear(); R.clear(); xEl.textContent = ""; xEl.classList.remove("on"); };
    $(fr, ".k-b").addEventListener("click", reset);
    K.onEnter(fr, reset);
    K.raf(fr, dt => {
      L.tick(dt, .6, false); R.tick(dt, 1.4 + gen * .35);
      if (hold > 0) { hold -= dt; if (hold <= 0) reset(); return; }
      y = Math.min(10, y + dt / 2000);
      const wantL = Math.round(N * .06 * y); while (nL < wantL) { L.jobs[order[nL]].classList.add("on"); nL++; }
      while (gen < 9 && y >= GT[gen - 1]) { gen++; R.ripple(); R.light((gen - 1) / 8); }
      const pL = nL / N * 100, tR = (gen - 1) / 8 * 100; shownR += (tR - shownR) * Math.min(1, dt / 600);
      yEl.textContent = y.toFixed(1); pl.textContent = Math.round(pL) + "%"; pr.textContent = Math.round(shownR) + "%";
      bl.style.transform = `scaleX(${(pL / 100).toFixed(3)})`; br.style.transform = `scaleX(${(shownR / 100).toFixed(3)})`;
      if (!crossed && shownR > pL + 1 && y > 1) { crossed = true; xEl.textContent = `AI research pulls ahead in year ${y.toFixed(1)}`; ping(xEl, "on"); xEl.classList.add("on"); }
      if (y >= 10) hold = 3500;
    });
  } };
A["automate-1g"] = { html: () => {
    const CX = 230, CY = 168, RG = [[64, 20, 10], [106, 33, 16], [148, 46, 22], [190, 59, 28]];
    const J = []; RG.forEach(([rx, ry, n], i) => { for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2 + i * .3; J.push([CX + rx * Math.cos(a), CY + ry * Math.sin(a), i]); } });
    J.sort((p, q) => p[1] - q[1]);
    let sp = ""; for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; sp += `<path d="M${f1(CX + 30 * Math.cos(a))} ${f1(CY + 10 * Math.sin(a))} L${f1(CX + 202 * Math.cos(a))} ${f1(CY + 64 * Math.sin(a))}" class="au1e-sp"/>`; }
    const back = J.filter(p => p[1] < CY), front = J.filter(p => p[1] >= CY);
    const tw = ([x, y, i]) => `<g class="au1g-t" data-r="${f1((i + 1) / 4)}" data-x="${f1(x)}" data-y="${f1(y)}"><rect x="${f1(x - 2.1)}" y="${f1(y)}" width="4.2" height="0" class="au1g-tw"/><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="2.6" ry="1.2" class="au1g-cap"/></g>`;
    return `<div class="k-col au1g au1e" data-m="res">
      <svg viewBox="0 0 460 262" class="k-svg au1g-svg" aria-label="The economy as a tilted disc of jobs, drawn like a city. Each automated job rises as a tower. Automating jobs one at a time raises towers one by one. Automating AI research grows a spire at the center; each new model generation sends a ripple out that raises every tower a little, and a ruler below shows each generation arriving sooner than the last.">
        <defs><radialGradient id="au1gC" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#3fd6c8" stop-opacity=".5"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient>
          <linearGradient id="au1gSp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8de8df"/><stop offset="1" stop-color="#1d5f63"/></linearGradient></defs>
        <text x="14" y="18" font-size="13" class="t-strong">Automate one job: the one that builds the rest</text>
        <text x="14" y="33" font-size="10.5">Every automated job rises like a tower. AI research is the spire.</text>
        <g transform="translate(344 6)"><rect width="108" height="46" rx="6" class="au1e-box"/><text x="54" y="14" text-anchor="middle" font-size="8.5" id="au1gK">model generation</text><text x="54" y="37" text-anchor="middle" font-size="20" class="au1e-big" id="au1gBig">1</text></g>
        <ellipse cx="${CX}" cy="${CY + 5}" rx="210" ry="68" class="au1g-edge"/><ellipse cx="${CX}" cy="${CY}" rx="210" ry="66" class="au1e-disc"/>${sp}
        ${RG.map(([rx, ry]) => `<ellipse cx="${CX}" cy="${CY}" rx="${rx}" ry="${ry}" class="au1e-ring"/>`).join("")}
        <g id="au1gRip"></g>
        <g id="au1gBack">${back.map(tw).join("")}</g>
        <ellipse cx="${CX}" cy="${CY}" rx="46" ry="16" fill="url(#au1gC)" class="au1e-glow"/><ellipse cx="${CX}" cy="${CY}" rx="27" ry="9" class="au1e-core"/>
        <rect x="${CX - 5}" y="${CY - 10}" width="10" height="10" fill="url(#au1gSp)" class="au1g-spire" id="au1gSpire"/><ellipse cx="${CX}" cy="${CY - 10}" rx="5" ry="1.8" class="au1g-stop" id="au1gStop"/>
        <g id="au1gAg"></g>
        <g id="au1gFront">${front.map(tw).join("")}</g>
        <text x="${CX}" y="${CY + 22}" text-anchor="middle" font-size="8" class="au1g-ai">AI research</text>
        <g class="au1g-rul"><path d="M40 246 H420" class="au1g-rl"/><text x="40" y="240" font-size="7.5" class="au1e-k">MODEL GENERATIONS</text><text x="420" y="240" text-anchor="end" font-size="7.5" id="au1gGap"></text><g id="au1gTk"></g></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="all">Automate everything</button><button type="button" class="k-b" data-v="res">Automate AI research</button></div>
      <p class="cf1-say" id="au1gSay"></p>
    </div>${capLS(AU_CAP, "Aschenbrenner, 2024; OpenAI, Sept 2026. Illustrative.")}`; },
  init: fr => {
    const col = $(fr, ".au1g"), say = $(fr, "#au1gSay"), big = $(fr, "#au1gBig"), kk = $(fr, "#au1gK"), rip = $(fr, "#au1gRip"), ag = $(fr, "#au1gAg"), sp = $(fr, "#au1gSpire"), stop = $(fr, "#au1gStop"), tk = $(fr, "#au1gTk"), gapEl = $(fr, "#au1gGap");
    const CX = 230, CY = 168, HMAX = 40;
    const T = $$(fr, ".au1g-t").map(g => ({ g, r: g.querySelector("rect"), c: g.querySelector("ellipse"), x: +g.dataset.x, y: +g.dataset.y, d: +g.dataset.r, h: 0, tgt: 0, hv: .5 + rnd() * .8 }));
    const order = T.map((_, i) => i).sort(() => rnd() - .5);
    const agents = [...Array(4)].map(() => S("circle", { r: 2.2, class: "au1e-agt", cx: CX, cy: CY }, ag));
    const SAY = {
      all: "<b>Automate everything:</b> one job at a time, each with its own tools, data and rules. Towers go up one by one, and one job’s gains don’t speed up the next.",
      res: "<b>Automate AI research:</b> the one job whose output improves every other job. Each model generation raises the whole skyline a little, and the ruler shows the next one arriving sooner. OpenAI says its research org now logs 3.1 agent-workdays for every human workday."
    };
    let mode = "res", gen = 1, lap = 3200, tl = 0, done = 0, scan = 0, rs = [], a = 0, el = 0, spH = 10;
    const reset = v => {
      mode = v; col.dataset.m = v; say.innerHTML = SAY[v]; gen = 1; lap = 3200; tl = 0; done = 0; scan = 0; el = 0;
      T.forEach(t => { t.tgt = 0; t.done = false; }); rs.forEach(r => r.e.remove()); rs = []; tk.innerHTML = ""; gapEl.textContent = "";
      kk.textContent = v === "res" ? "model generation" : "jobs automated"; big.textContent = v === "res" ? "1" : `0 of ${T.length}`;
    };
    K.tabs(fr, ".k-b", reset, "res");
    K.onEnter(fr, () => reset(mode));
    K.raf(fr, dt => {
      a += dt / 1000 * (mode === "res" ? 1.4 + gen * .3 : .5);
      agents.forEach((e, i) => { const t = a + i * Math.PI / 2; e.setAttribute("cx", f1(CX + 36 * Math.cos(t))); e.setAttribute("cy", f1(CY - 4 + 12 * Math.sin(t))); e.style.opacity = mode === "res" ? 1 : .12; });
      if (mode === "res") {
        tl += dt; el += dt;
        if (tl > lap && gen < 9) {
          tl = 0; gen++; big.textContent = gen; ping(big); rs.push({ e: S("ellipse", { cx: CX, cy: CY, rx: 27, ry: 9, class: "au1e-rp" }, rip), t: 0, lv: (gen - 1) / 8 });
          const x = 40 + 380 * Math.min(1, el / 10600); S("path", { d: `M${f1(x)} 242 V250`, class: "au1g-tick" }, tk); const tx = S("text", { x: f1(x), y: 258, "text-anchor": "middle", "font-size": 7 }, tk); tx.textContent = gen;
          gapEl.textContent = "each one sooner";
          lap = Math.max(700, lap * .7);
        }
        rs = rs.filter(r => { r.t += dt / 1500; const k = E.out(Math.min(1, r.t)); r.e.setAttribute("rx", f1(27 + 183 * k)); r.e.setAttribute("ry", f1(9 + 57 * k)); r.e.style.opacity = (1 - r.t).toFixed(3); const rr = (27 + 183 * k) / 210; T.forEach(t => { if (rr >= t.d - .02 && t.tgt < r.lv * HMAX * t.hv) t.tgt = r.lv * HMAX * t.hv; }); if (r.t >= 1) { r.e.remove(); return false; } return true; });
        spH += (10 + gen * 7 - spH) * Math.min(1, dt / 400);
        if (gen >= 9 && tl > 3800) reset("res");
      } else {
        scan += dt; spH += (8 - spH) * Math.min(1, dt / 400);
        if (scan > 1100 && done < T.length) { scan = 0; const t = T[order[done]]; t.tgt = HMAX * t.hv; done++; big.textContent = `${done} of ${T.length}`; }
      }
      sp.setAttribute("y", f1(CY - spH)); sp.setAttribute("height", f1(spH)); stop.setAttribute("cy", f1(CY - spH));
      T.forEach(t => { t.h += (t.tgt - t.h) * Math.min(1, dt / 350); const h = t.h; t.r.setAttribute("y", f1(t.y - h)); t.r.setAttribute("height", f1(h)); t.c.setAttribute("cy", f1(t.y - h)); t.g.style.setProperty("--l", Math.min(1, h / HMAX / .9).toFixed(3)); });
    });
  } };
A["automate-1h"] = { html: () => `<div class="k-col au1h au1e" data-m="res">
      <svg viewBox="0 0 460 262" class="k-svg au1h-svg" aria-label="The disc of jobs on the left, with a magnifier on its center, AI research. The inset shows what is inside: one researcher who sets priorities and judges results, a ring of agents, and a queue of experiments waiting for GPUs. Today OpenAI logs 3.1 agent-workdays per human workday. Ten times the agents write ten times the experiments, but the queue just grows and generations come no sooner. Add ten times the compute too, and generations come about ten times faster.">
        <defs>${GRAD("au1hC")}</defs>
        <text x="14" y="18" font-size="13" class="t-strong">Inside the center of the disc</text>
        <text x="14" y="33" font-size="10.5">Agents write experiments. GPUs run them. The slower one sets the pace.</text>
        <g id="au1hD">${discSVG(150, 150, .6, "au1hD", "au1hC")}</g>
        <text x="150" y="236" text-anchor="middle" font-size="8.5">model generation <tspan class="au1h-g" id="au1hGen">1</tspan></text>
        <circle cx="150" cy="150" r="24" class="au1h-lens"/><path d="M166 132 L292 46 M166 168 L292 236" class="au1h-lk"/>
        <rect x="292" y="44" width="160" height="192" rx="8" class="au1h-in"/>
        <text x="302" y="58" font-size="8.5" class="au1e-k">INSIDE THE CORE</text><text x="302" y="71" font-size="8.5" class="au1h-n" id="au1hN">3.1 agents per researcher</text>
        <ellipse cx="372" cy="106" rx="52" ry="22" class="au1h-orb"/>
        <g class="au1h-hm"><circle cx="372" cy="95" r="6"/><path d="M361 114 Q361 103 372 103 Q383 103 383 114 Z"/></g>
        <g id="au1hAg"></g>
        <text x="372" y="138" text-anchor="middle" font-size="9" class="t-strong">1 researcher</text><text x="372" y="148" text-anchor="middle" font-size="7.5">sets priorities, judges results</text>
        <rect x="302" y="164" width="122" height="14" rx="3" class="au1h-q"/><g id="au1hQ"></g>
        <g class="au1h-gpu" id="au1hGpu"><rect x="428" y="162" width="18" height="18" rx="2"/><rect x="432" y="166" width="10" height="10" rx="1" class="c"/></g>
        <text x="302" y="191" font-size="8" id="au1hW">experiments waiting: 0</text><text x="446" y="191" text-anchor="end" font-size="8" id="au1hG">GPUs: 1×</text>
        <text x="302" y="214" font-size="7.5">next model generation</text>
        <rect x="302" y="219" width="144" height="5" rx="2.5" class="au1f-tr"/><rect x="302" y="219" width="144" height="5" rx="2.5" class="au1h-pf" id="au1hP"/>
        <g id="au1hFly"></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="today">Today</button><button type="button" class="k-b" data-v="agents">10× agents</button><button type="button" class="k-b" data-v="both">10× agents and GPUs</button></div>
      <p class="cf1-say" id="au1hSay"></p>
    </div>${capLS("Schematic of Aschenbrenner’s argument, Situational Awareness, ch. II (June 2024), and my read that experiment compute sets the pace. Rates are illustrative. Agent-workdays: OpenAI, Research acceleration (Sept 2026).", "Aschenbrenner, 2024; OpenAI, Sept 2026. Illustrative.")}`,
  init: fr => {
    const col = $(fr, ".au1h"), say = $(fr, "#au1hSay"), D = discRun(fr, "au1hD", 150, 150, .6), agG = $(fr, "#au1hAg"), qg = $(fr, "#au1hQ"), fly = $(fr, "#au1hFly");
    const nEl = $(fr, "#au1hN"), wEl = $(fr, "#au1hW"), gEl = $(fr, "#au1hG"), pEl = $(fr, "#au1hP"), genEl = $(fr, "#au1hGen"), gpu = $(fr, "#au1hGpu");
    const M = { today: { n: 3, A: 1.6, G: 1.5, nt: "3.1 agents per researcher", gt: "GPUs: 1×" }, agents: { n: 30, A: 16, G: 1.5, nt: "31 agents per researcher", gt: "GPUs: 1×" }, both: { n: 30, A: 16, G: 15, nt: "31 agents per researcher", gt: "GPUs: 10×" } };
    const SAY = {
      today: "<b>Today:</b> OpenAI’s research org logs 3.1 agent-workdays for every human workday. The researcher sets priorities and judges results; the agents write experiments; every experiment needs GPUs. Each new model generation lifts every job on the disc.",
      agents: "<b>10× agents:</b> ten times the agents write ten times the experiments, but the GPUs run them at the same pace. The queue piles up and the next generation comes no sooner. Experiment compute is the speed limit.",
      both: "<b>10× agents and GPUs:</b> with the compute to run the ideas, generations come about ten times faster. When agent labor is nearly free, every idea gets tried, and the GPU queue becomes the research queue."
    };
    let mode = "today", ag = [], q = 0, accA = 0, accG = 0, prog = 0, gen = 1, a = 0, fl = [];
    const setAgents = n => { agG.innerHTML = ""; ag = [...Array(n)].map((_, i) => ({ e: S("circle", { r: n > 10 ? 1.5 : 2.4, class: "au1e-agt" }, agG), o: i / n * Math.PI * 2, rr: n > 10 ? .72 + (i % 3) * .14 : 1 })); };
    const drawQ = () => { const vis = Math.min(q, 15); while (qg.childNodes.length > vis) qg.lastChild.remove(); while (qg.childNodes.length < vis) S("rect", { width: 6, height: 8, rx: 1.2, y: 167, class: "au1h-ex" }, qg); [...qg.childNodes].forEach((r, i) => r.setAttribute("x", f1(415 - i * 7.6))); wEl.textContent = q > 15 ? `experiments waiting: ${q}, piling up` : `experiments waiting: ${q}`; };
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = SAY[v]; const m = M[v]; setAgents(m.n); nEl.textContent = m.nt; gEl.textContent = m.gt; q = 0; prog = 0; gen = 1; D.clear(); genEl.textContent = 1; fl.forEach(f => f.e.remove()); fl = []; drawQ(); }, "today");
    K.raf(fr, dt => {
      const m = M[mode];
      a += dt / 1000 * (.9 + gen * .1);
      ag.forEach(x => { const t = a + x.o; x.x = 372 + 52 * x.rr * Math.cos(t); x.y = 106 + 22 * x.rr * Math.sin(t); x.e.setAttribute("cx", f1(x.x)); x.e.setAttribute("cy", f1(x.y)); });
      D.tick(dt, 1.4 + gen * .35);
      accA += dt / 1000 * m.A;
      while (accA >= 1) { accA -= 1; const s = ag[Math.floor(rnd() * ag.length)]; if (fl.length < 14) fl.push({ e: S("rect", { width: 5, height: 5, rx: 1, class: "au1h-ex f" }, fly), x0: s.x, y0: s.y, t: 0 }); else { q++; } }
      fl = fl.filter(f => { f.t += dt / 650; const k = E.io(Math.min(1, f.t)), x = f.x0 + (306 - f.x0) * k, y = f.y0 + (171 - f.y0) * k; f.e.setAttribute("x", f1(x - 2.5)); f.e.setAttribute("y", f1(y - 2.5)); if (f.t >= 1) { f.e.remove(); q++; return false; } return true; });
      if (q > 0) { accG += dt / 1000 * m.G; while (accG >= 1 && q > 0) { accG -= 1; q--; ping(gpu, "on"); prog += 1 / 8; } } else accG = Math.min(accG, 1);
      if (prog >= 1) { prog = 0; gen = gen >= 9 ? 1 : gen + 1; if (gen === 1) D.clear(); else { D.ripple(); D.light((gen - 1) / 8); } genEl.textContent = gen; }
      pEl.style.transform = `scaleX(${prog.toFixed(3)})`; drawQ();
    });
  } };
A["automate-1i"] = { html: () => {
    const CX = 148, CY = 178, RG = [[41, 13, 10], [68, 21, 16], [95, 29, 22], [122, 38, 28]];
    const J = []; RG.forEach(([rx, ry, n], i) => { for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2 + i * .3; J.push([CX + rx * Math.cos(a), CY + ry * Math.sin(a), i]); } });
    J.sort((p, q) => p[1] - q[1]);
    let sp = ""; for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; sp += `<path d="M${f1(CX + 19 * Math.cos(a))} ${f1(CY + 6.4 * Math.sin(a))} L${f1(CX + 130 * Math.cos(a))} ${f1(CY + 41 * Math.sin(a))}" class="au1e-sp"/>`; }
    const tw = ([x, y, i]) => `<g class="au1g-t" data-r="${f1((i + 1) / 4)}" data-x="${f1(x)}" data-y="${f1(y)}"><rect x="${f1(x - 1.7)}" y="${f1(y)}" width="3.4" height="0" class="au1g-tw"/><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="2.1" ry="1" class="au1g-cap"/></g>`;
    return `<div class="k-col au1i au1e" data-m="today">
      <svg viewBox="0 0 460 262" class="k-svg au1i-svg" aria-label="The economy as a tilted disc of jobs, drawn like a city: each automated job rises as a tower, and AI research is the spire at the center. A magnifier opens the center: one researcher who sets priorities and judges results, a ring of agents, and a queue of experiments waiting for GPUs. Today OpenAI logs 3.1 agent-workdays per human workday. Each finished batch of experiments makes a new model generation, which sends a ripple across the disc and raises every tower. Ten times the agents only lengthens the queue; ten times the agents and the GPUs makes generations come about ten times faster, shown by the ticks on the timeline below.">
        <defs><radialGradient id="au1iC" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#3fd6c8" stop-opacity=".5"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient>
          <linearGradient id="au1iSp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8de8df"/><stop offset="1" stop-color="#1d5f63"/></linearGradient></defs>
        <text x="14" y="18" font-size="13" class="t-strong">Automate the job that builds the rest</text>
        <text x="14" y="33" font-size="10.5">Agents write experiments, GPUs run them, and each new model raises the skyline.</text>
        <ellipse cx="${CX}" cy="${CY + 4}" rx="137" ry="44" class="au1g-edge"/><ellipse cx="${CX}" cy="${CY}" rx="137" ry="43" class="au1e-disc"/>${sp}
        ${RG.map(([rx, ry]) => `<ellipse cx="${CX}" cy="${CY}" rx="${rx}" ry="${ry}" class="au1e-ring"/>`).join("")}
        <g id="au1iRip"></g>
        <g>${J.filter(p => p[1] < CY).map(tw).join("")}</g>
        <ellipse cx="${CX}" cy="${CY}" rx="30" ry="10" fill="url(#au1iC)" class="au1e-glow"/><ellipse cx="${CX}" cy="${CY}" rx="17" ry="6" class="au1e-core"/>
        <rect x="${CX - 4}" y="${CY - 10}" width="8" height="10" fill="url(#au1iSp)" class="au1g-spire" id="au1iSpire"/><ellipse cx="${CX}" cy="${CY - 10}" rx="4" ry="1.5" class="au1g-stop" id="au1iStop"/>
        <g id="au1iAgC"></g>
        <g>${J.filter(p => p[1] >= CY).map(tw).join("")}</g>
        <circle cx="${CX}" cy="${CY - 8}" r="22" class="au1h-lens"/><path d="M${CX + 16} ${CY - 23} L292 46 M${CX + 16} ${CY + 7} L292 236" class="au1h-lk"/>
        <rect x="292" y="44" width="160" height="192" rx="8" class="au1h-in"/>
        <text x="302" y="58" font-size="8.5" class="au1e-k">INSIDE THE SPIRE: AI RESEARCH</text><text x="302" y="71" font-size="8.5" class="au1h-n" id="au1iN">3.1 agents per researcher</text>
        <ellipse cx="372" cy="106" rx="52" ry="22" class="au1h-orb"/>
        <g class="au1h-hm"><circle cx="372" cy="97" r="6"/><path d="M361 116 Q361 105 372 105 Q383 105 383 116 Z"/></g>
        <g id="au1iAg"></g>
        <text x="372" y="138" text-anchor="middle" font-size="9" class="t-strong">1 researcher</text><text x="372" y="148" text-anchor="middle" font-size="7.5">sets priorities, judges results</text>
        <rect x="302" y="164" width="122" height="14" rx="3" class="au1h-q"/><g id="au1iQ"></g>
        <g class="au1h-gpu" id="au1iGpu"><rect x="428" y="162" width="18" height="18" rx="2"/><rect x="432" y="166" width="10" height="10" rx="1" class="c"/></g>
        <text x="302" y="191" font-size="8" id="au1iW">experiments waiting: 0</text><text x="446" y="191" text-anchor="end" font-size="8" id="au1iG">GPUs: 1×</text>
        <text x="302" y="214" font-size="7.5">next model generation</text>
        <rect x="302" y="219" width="144" height="5" rx="2.5" class="au1f-tr"/><rect x="302" y="219" width="144" height="5" rx="2.5" class="au1h-pf" id="au1iP"/>
        <g id="au1iFly"></g>
        <path d="M20 249 H276" class="au1g-rl"/><text x="20" y="242" font-size="7.5" class="au1e-k">EACH TICK IS A NEW MODEL</text><text x="276" y="242" text-anchor="end" font-size="8">generation <tspan class="au1h-g" id="au1iGen">3</tspan></text>
        <g id="au1iTk"></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="today">Today</button><button type="button" class="k-b" data-v="agents">10× agents</button><button type="button" class="k-b" data-v="both">10× agents and GPUs</button></div>
      <p class="cf1-say" id="au1iSay"></p>
    </div>${capLS("Schematic of Aschenbrenner’s argument, Situational Awareness, ch. II (June 2024), and my read that experiment compute sets the pace. Rates are illustrative. Agent-workdays: OpenAI, Research acceleration (Sept 2026).", "Aschenbrenner, 2024; OpenAI, Sept 2026. Illustrative.")}`; },
  init: fr => {
    const CX = 148, CY = 178, HMAX = 30;
    const col = $(fr, ".au1i"), say = $(fr, "#au1iSay"), agG = $(fr, "#au1iAg"), qg = $(fr, "#au1iQ"), fly = $(fr, "#au1iFly"), rip = $(fr, "#au1iRip"), tk = $(fr, "#au1iTk");
    const nEl = $(fr, "#au1iN"), wEl = $(fr, "#au1iW"), gEl = $(fr, "#au1iG"), pEl = $(fr, "#au1iP"), genEl = $(fr, "#au1iGen"), gpu = $(fr, "#au1iGpu"), spire = $(fr, "#au1iSpire"), stop = $(fr, "#au1iStop");
    const T = $$(fr, ".au1g-t").map(g => ({ g, r: g.querySelector("rect"), c: g.querySelector("ellipse"), x: +g.dataset.x, y: +g.dataset.y, d: +g.dataset.r, h: 0, tgt: 0, hv: .5 + rnd() * .8 }));
    const core = [...Array(4)].map(() => S("circle", { r: 1.8, class: "au1e-agt", cx: CX, cy: CY }, $(fr, "#au1iAgC")));
    const M = { today: { n: 3, A: 1.6, G: 1.5, nt: "3.1 agents per researcher", gt: "GPUs: 1×" }, agents: { n: 30, A: 16, G: 1.5, nt: "31 agents per researcher", gt: "GPUs: 1×" }, both: { n: 30, A: 16, G: 15, nt: "31 agents per researcher", gt: "GPUs: 10×" } };
    const SAY = {
      today: "<b>Today:</b> one researcher sets priorities and judges results while agents write the experiments; OpenAI’s research org logs 3.1 agent-workdays for every human workday. Every experiment needs GPUs, and each new model generation raises every job on the disc a little.",
      agents: "<b>10× agents:</b> ten times the agents write ten times the experiments, but the GPUs run them at the same pace. The queue piles up, the skyline rises no faster, and the ticks below stay just as far apart. Experiment compute is the speed limit.",
      both: "<b>10× agents and GPUs:</b> with the compute to run the ideas, new models come about ten times faster and the skyline shoots up. When agent labor is nearly free, every idea gets tried, and the GPU queue becomes the research queue."
    };
    let mode = "today", ag = [], q = 0, accA = 0, accG = 0, prog = 0, gen = 3, hold = 0, a = 0, fl = [], rs = [], ticks = [], now = 0, spH = 10;
    const level = () => (gen - 1) / 8;
    const settle = () => T.forEach(t => { t.tgt = level() * HMAX * t.hv; });
    const setAgents = n => { agG.innerHTML = ""; ag = [...Array(n)].map((_, i) => ({ e: S("circle", { r: n > 10 ? 1.5 : 2.4, class: "au1e-agt" }, agG), o: i / n * Math.PI * 2, rr: n > 10 ? .72 + (i % 3) * .14 : 1 })); };
    const drawQ = () => { const vis = Math.min(q, 15); while (qg.childNodes.length > vis) qg.lastChild.remove(); while (qg.childNodes.length < vis) S("rect", { width: 6, height: 8, rx: 1.2, y: 167, class: "au1h-ex" }, qg); [...qg.childNodes].forEach((r, i) => r.setAttribute("x", f1(415 - i * 7.6))); wEl.textContent = q > 15 ? `experiments waiting: ${q}, piling up` : `experiments waiting: ${q}`; };
    const tick = () => ticks.push({ t: now, e: S("path", { d: "M0 245 V253", class: "au1g-tick" }, tk) });
    K.tabs(fr, ".k-b", v => {
      mode = v; col.dataset.m = v; say.innerHTML = SAY[v]; const m = M[v];
      setAgents(m.n); nEl.textContent = m.nt; gEl.textContent = m.gt;
      q = 0; prog = 0; hold = 0; gen = 3; genEl.textContent = gen; settle();
      fl.forEach(f => f.e.remove()); fl = []; rs.forEach(r => r.e.remove()); rs = []; ticks.forEach(t => t.e.remove()); ticks = []; drawQ();
    }, "today");
    K.raf(fr, dt => {
      const m = M[mode]; now += dt;
      a += dt / 1000 * (.9 + gen * .1);
      ag.forEach(x => { const t = a + x.o; x.x = 372 + 52 * x.rr * Math.cos(t); x.y = 106 + 22 * x.rr * Math.sin(t); x.e.setAttribute("cx", f1(x.x)); x.e.setAttribute("cy", f1(x.y)); });
      core.forEach((e, i) => { const t = a * 1.6 + i * Math.PI / 2; e.setAttribute("cx", f1(CX + 23 * Math.cos(t))); e.setAttribute("cy", f1(CY - 3 + 7.5 * Math.sin(t))); });
      accA += dt / 1000 * m.A;
      while (accA >= 1) { accA -= 1; const s = ag[Math.floor(rnd() * ag.length)]; if (fl.length < 14) fl.push({ e: S("rect", { width: 5, height: 5, rx: 1, class: "au1h-ex f" }, fly), x0: s.x, y0: s.y, t: 0 }); else q++; }
      fl = fl.filter(f => { f.t += dt / 800; const k = Math.min(1, f.t), e1 = E.io(Math.min(1, k / .5)), e2 = E.io(Math.max(0, (k - .5) / .5)), x = k < .5 ? f.x0 + (300 - f.x0) * e1 : 300 + 6 * e2, y = k < .5 ? f.y0 : f.y0 + (171 - f.y0) * e2; f.e.setAttribute("x", f1(x - 2.5)); f.e.setAttribute("y", f1(y - 2.5)); if (f.t >= 1) { f.e.remove(); q++; return false; } return true; });
      if (q > 0) { accG += dt / 1000 * m.G; while (accG >= 1 && q > 0) { accG -= 1; q--; ping(gpu, "on"); if (hold <= 0) prog += 1 / 8; } } else accG = Math.min(accG, 1);
      if (hold > 0) { hold -= dt; if (hold <= 0) { gen = 3; genEl.textContent = gen; settle(); } }
      else if (prog >= 1) {
        prog = 0; gen++; genEl.textContent = gen; ping(genEl); tick();
        if (rs.length > 4) { rs[0].e.remove(); rs.shift(); }
        rs.push({ e: S("ellipse", { cx: CX, cy: CY, rx: 17, ry: 6, class: "au1e-rp" }, rip), t: 0, lv: level() });
        if (gen >= 9) hold = 2600;
      }
      rs = rs.filter(r => { r.t += dt / 1400; const k = E.out(Math.min(1, r.t)); r.e.setAttribute("rx", f1(17 + 120 * k)); r.e.setAttribute("ry", f1(6 + 37 * k)); r.e.style.opacity = (1 - r.t).toFixed(3); const rr = (17 + 120 * k) / 137; T.forEach(t => { if (rr >= t.d - .03 && t.tgt < r.lv * HMAX * t.hv) t.tgt = r.lv * HMAX * t.hv; }); if (r.t >= 1) { r.e.remove(); return false; } return true; });
      ticks = ticks.filter(t => { const x = 276 - (now - t.t) / 24000 * 256; if (x < 20) { t.e.remove(); return false; } t.e.setAttribute("transform", `translate(${f1(x)} 0)`); return true; });
      spH += (8 + gen * 6 - spH) * Math.min(1, dt / 400);
      spire.setAttribute("y", f1(CY - spH)); spire.setAttribute("height", f1(spH)); stop.setAttribute("cy", f1(CY - spH));
      T.forEach(t => { t.h += (t.tgt - t.h) * Math.min(1, dt / 350); const h = t.h; t.r.setAttribute("y", f1(t.y - h)); t.r.setAttribute("height", f1(h)); t.c.setAttribute("cy", f1(t.y - h)); t.g.style.setProperty("--l", Math.min(1, h / HMAX / .9).toFixed(3)); });
      pEl.style.transform = `scaleX(${prog.toFixed(3)})`; drawQ();
    });
  } };
})();
(() => { const A = window.AX, { S, $, $$, tween, ping, E, capLS } = KX; const f1 = v => (+v).toFixed(1); const rnd = K.rng(61); const cl = v => Math.max(0, Math.min(1, v));
A["circular-1b"] = { html: () => `<div class="k-col ci1b" data-m="now">
      <svg viewBox="0 0 460 262" class="k-svg ci1b-svg" aria-label="A three-tier fountain of money. AI labs pay clouds, clouds pay chipmakers, and a pump sends chipmakers' money back up to the labs as investment, run on about $650 billion of debt and $300 billion of equity. In 2026 a channel of paying customers pours in at the top, Anthropic's $33.2 billion in nine months, so the pool fills and spills out of the exit, where debts get repaid. In 2000 the channel was dry: Lucent lent about $8.1 billion, the pool drained and the pump ran on nothing.">
        <text x="14" y="18" font-size="13" class="t-strong">Money can run in circles. Watch where it gets in.</text>
        <text x="14" y="33" font-size="10.5">Chipmakers fund their customers, who buy their chips. It works if someone outside pays.</text>
        <g transform="translate(352 4)"><rect width="100" height="46" rx="6" class="ci1b-box"/><text x="50" y="13" text-anchor="middle" font-size="8" class="ci1b-k" id="ci1bK">PROMISED IN LOOPS</text>
          <text x="50" y="33" text-anchor="middle" font-size="19" class="ci1b-big" id="ci1bBig">$1.4T</text><text x="50" y="42" text-anchor="middle" font-size="7.5" id="ci1bSub">14 deals since 2023</text></g>
        <text x="14" y="60" font-size="8" class="ci1b-k c">PAYING CUSTOMERS</text><text x="14" y="84" font-size="7.5" id="ci1bIn">Anthropic: $33.2B in nine months</text>
        <path d="M10 68 H132 Q150 68 158 80 L166 90" class="ci1b-ch"/><path d="M10 68 H132 Q150 68 158 80 L166 90" class="ci1b-w in"/>
        <path d="M326 214 V58 Q326 46 314 46 H216 Q204 46 204 58 V70" class="ci1b-pipe"/><path d="M326 214 V58 Q326 46 314 46 H216 Q204 46 204 58 V70" class="ci1b-w up"/>
        <path d="M204 72 V90" class="ci1b-w fall s"/>
        <path d="M158 97 Q148 110 150 142" class="ci1b-w fall s"/><path d="M242 97 Q252 110 250 142" class="ci1b-w fall s"/>
        <path d="M124 153 Q108 172 110 212" class="ci1b-w fall s"/><path d="M276 153 Q292 172 290 212" class="ci1b-w fall s"/>
        <path d="M58 226 H34 Q22 226 22 238 V262" class="ci1b-ch x"/><path d="M58 226 H34 Q22 226 22 238 V262" class="ci1b-w out"/>
        <text x="14" y="196" font-size="8" class="ci1b-k c">THE EXIT</text><text x="14" y="206" font-size="7.5" id="ci1bOut">debts get repaid</text>
        <rect x="196" y="110" width="8" height="36" class="ci1b-stem"/><rect x="196" y="168" width="8" height="44" class="ci1b-stem"/>
        <path d="M156 96 Q200 128 244 96 Z" class="ci1b-bowl"/><ellipse cx="200" cy="96" rx="44" ry="8" class="ci1b-rim"/><ellipse cx="200" cy="96" rx="39" ry="5.6" class="ci1b-sf" id="ci1bT"/>
        <path d="M122 150 Q200 188 278 150 Z" class="ci1b-bowl"/><ellipse cx="200" cy="150" rx="78" ry="12" class="ci1b-rim"/><ellipse cx="200" cy="150" rx="72" ry="9" class="ci1b-sf" id="ci1bM"/>
        <ellipse cx="200" cy="222" rx="142" ry="22" class="ci1b-rim pool"/><ellipse cx="200" cy="224" rx="134" ry="17" class="ci1b-sf" id="ci1bP"/>
        <path d="M58 222 V236 Q200 272 342 236 V222 Q200 252 58 222 Z" class="ci1b-wall"/>
        <text x="200" y="251" text-anchor="middle" font-size="8.5" class="ci1b-lb">CHIPMAKERS · Nvidia, AMD</text>
        <text x="150" y="111" text-anchor="end" font-size="8.5" class="ci1b-lb">AI LABS</text><text x="150" y="120" text-anchor="end" font-size="7.5">OpenAI, Anthropic</text>
        <text x="116" y="168" text-anchor="end" font-size="8.5" class="ci1b-lb">CLOUDS</text><text x="116" y="177" text-anchor="end" font-size="7.5">Oracle, neoclouds</text>
        <g class="ci1b-pump"><rect x="314" y="118" width="24" height="28" rx="3"/><g transform="translate(326 132)"><g class="imp" id="ci1bImp"><path d="M0 -8 V8 M-8 0 H8 M-5.6 -5.6 L5.6 5.6 M-5.6 5.6 L5.6 -5.6"/></g></g></g>
        <text x="344" y="124" font-size="8" class="ci1b-k">PUMP</text><text x="344" y="135" font-size="7.5">$650B of debt</text><text x="344" y="145" font-size="7.5">$300B of equity</text>
        <text x="344" y="160" font-size="8" class="ci1b-warn" id="ci1bWarn">debt, no way out</text>
        <text x="266" y="62" font-size="7.5" class="ci1b-pl">chipmakers invest back</text>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="then">2000: nobody paying yet</button><button type="button" class="k-b" data-v="now">2026: customers pay</button></div>
      <p class="cf1-say" id="ci1bSay"></p>
    </div>${capLS("Schematic. Deals, debt and equity: the IMF’s count via the Congressional Research Service (Nov 2026). Lucent’s vendor loans around 2000. Anthropic’s revenue: the first nine months of 2026.", "IMF via CRS, Nov 2026; Anthropic, 2026.")}`,
  init: fr => {
    const col = $(fr, ".ci1b"), say = $(fr, "#ci1bSay"), P = $(fr, "#ci1bP"), Mb = $(fr, "#ci1bM"), Tb = $(fr, "#ci1bT"), imp = $(fr, "#ci1bImp");
    const T = { now: ["PROMISED IN LOOPS", "$1.4T", "14 deals since 2023", "Anthropic: $33.2B in nine months", "debts get repaid"], then: ["LUCENT’S LOANS", "$8.1B", "≈ a quarter of revenue", "the subscribers hadn’t arrived", "nothing left to repay with"] };
    const SAY = {
      now: "<b>2026:</b> the loop has an inlet. Chipmakers invest in the labs that buy their chips, but outside money keeps pouring in at the top: Anthropic’s revenue hit $33.2 billion in 2026’s first nine months, up from $2.5 billion a year earlier. Money that comes in can go out. That’s the exit.",
      then: "<b>2000:</b> Lucent lent carriers about $8.1 billion to buy its gear, roughly a quarter of its revenue. The subscribers meant to repay it hadn’t arrived, so the only water in the fountain was borrowed. The pool drained and the pump ran on nothing."
    };
    let mode = "now", lvl = .85, a = 0;
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = SAY[v]; ["#ci1bK", "#ci1bBig", "#ci1bSub", "#ci1bIn", "#ci1bOut"].forEach((s, i) => $(fr, s).textContent = T[v][i]); }, "now");
    K.raf(fr, dt => {
      const tgt = mode === "now" ? .95 : .08; lvl += (tgt - lvl) * Math.min(1, dt / (mode === "now" ? 1400 : 2600));
      col.style.setProperty("--lv", lvl.toFixed(3));
      P.setAttribute("cy", f1(224 + (1 - lvl) * 9)); P.setAttribute("rx", f1(110 + 24 * lvl)); P.setAttribute("ry", f1(12 + 5 * lvl));
      Mb.setAttribute("rx", f1(40 + 32 * Math.min(1, lvl * 1.3))); Tb.setAttribute("rx", f1(18 + 21 * Math.min(1, lvl * 1.4)));
      a += dt / 1000 * (120 + 520 * lvl); imp.setAttribute("transform", `rotate(${(a % 360).toFixed(0)})`);
    });
  } };
const RB = {
  bat: [[0, -6, 44, 5], [0, -42, 12, 16]],
  mot: [[[-26, -7], [0, -57]], [[-26, -7], [-11, -53]], [[26, -7], [11, -53]], [[-26, -7], [-15, -41]], [[26, -7], [15, -41]], [[-26, -7], [-17, -29]], [[26, -7], [17, -29]], [[-26, -7], [-6, -26]], [[26, -7], [6, -26]], [[-26, -7], [-7, -14]], [[26, -7], [7, -14]], [[-26, -7], [-7, -3]], [[26, -7], [7, -3]], [[26, -7], [0, -31]]],
  cam: [[[6, -29], [-3, -67]], [[40, -15], [3, -67]]],
  cpu: [[-33, -17], [0, -49]]
};
A["robots-1e"] = { html: () => {
    let rol = ""; for (let x = 16; x < 450; x += 22) rol += `<circle cx="${x}" cy="204" r="3" class="rb1e-rl"/>`;
    let wall = ""; for (let x = 0; x < 460; x += 46) wall += `<rect x="${x + 2}" y="44" width="42" height="150" class="rb1e-pn"/>`;
    [70, 150, 330].forEach(x => wall += `<path d="M${x} 38 V58" class="rb1e-cord"/><path d="M${x - 9} 64 Q${x} 54 ${x + 9} 64 Z" class="rb1e-lamp"/><path d="M${x - 8} 64 L${x - 46} 196 H${x + 46} L${x + 8} 64 Z" class="rb1e-cone"/>`);
    return `<div class="k-col rb1e" data-m="build">
      <svg viewBox="0 0 460 262" class="k-svg rb1e-svg" aria-label="An X-ray line in a factory. An electric car rides in on a conveyor. Inside the X-ray gate its skin disappears and its parts rearrange: the battery pack becomes the torso's battery, the two drive motors become about thirty joint motors, the cameras become eyes and the computer moves to the chest. A humanoid walks out. China shipped more than 97% of humanoids in the first half of 2026. Putting them to work is the slow part: Waymo ordered up to 82,000 cars in 2018 and runs about 3,000.">
        <defs><linearGradient id="rb1eX" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6aa8ff" stop-opacity="0"/><stop offset=".5" stop-color="#6aa8ff" stop-opacity=".55"/><stop offset="1" stop-color="#6aa8ff" stop-opacity="0"/></linearGradient></defs>
        ${wall}
        <text x="14" y="18" font-size="13" class="t-strong">Strip off the skin and it’s the same parts</text>
        <text x="14" y="33" font-size="10.5">An X-ray line: an electric car goes in, a humanoid walks out.</text>
        <g transform="translate(14 52)" class="rb1e-leg"><rect x="0" y="-6" width="12" height="6" rx="1" class="bat"/><text x="16" y="0" font-size="8">battery</text>
          <circle cx="62" cy="-3" r="3" class="mot"/><text x="68" y="0" font-size="8">motors</text><circle cx="110" cy="-3" r="2.6" class="cam"/><text x="116" y="0" font-size="8">cameras</text>
          <rect x="158" y="-6" width="9" height="6" rx="1" class="cpu"/><text x="171" y="0" font-size="8">computer</text></g>
        <g transform="translate(330 4)"><rect width="122" height="48" rx="6" class="rb1e-box"/><text x="61" y="13" text-anchor="middle" font-size="7.5" class="rb1e-k" id="rb1eK">HUMANOIDS SHIPPED, H1 2026</text>
          <text x="61" y="33" text-anchor="middle" font-size="18" class="rb1e-big" id="rb1eBig">97%</text><text x="61" y="43" text-anchor="middle" font-size="7.5" id="rb1eSub">from Chinese makers</text></g>
        <rect x="0" y="194" width="460" height="68" class="rb1e-fl"/>
        <rect x="6" y="198" width="${f1(448)}" height="8" rx="4" class="rb1e-belt"/>${rol}
        <g id="rb1eDoor" class="rb1e-door"><rect x="408" y="112" width="40" height="86" rx="2" class="fr"/><rect x="412" y="116" width="32" height="82" class="in"/><text x="428" y="106" text-anchor="middle" font-size="7.5" class="rb1e-k">USEFUL WORK</text></g>
        <g id="rb1eItems"></g>
        <rect x="204" y="70" width="52" height="128" class="rb1e-win"/><rect x="204" y="70" width="52" height="16" fill="url(#rb1eX)" class="rb1e-scan"/>
        <path d="M196 200 V70 Q196 62 204 62 H256 Q264 62 264 70 V200 H256 V72 H204 V200 Z" class="rb1e-gate"/>
        <text x="230" y="58" text-anchor="middle" font-size="8.5" class="rb1e-k x">X-RAY</text>
        <text x="104" y="224" text-anchor="middle" font-size="8">2 drive motors at the axles</text><text x="350" y="224" text-anchor="middle" font-size="8" id="rb1eR">about 30 motors in the joints</text>
        <text x="230" y="240" text-anchor="middle" font-size="8.5" class="rb1e-tag" id="rb1eTag">China builds most of the world’s EVs, and most of its humanoids</text>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="build">Build it</button><button type="button" class="k-b" data-v="work">Put it to work</button></div>
      <p class="cf1-say" id="rb1eSay"></p>
    </div>${capLS("Schematic; motors drawn one per joint, about half of them. Humanoid shipments: Smart Analytics Global via TechRepublic. Optimus: Tesla’s statements. Waymo: its 2018 order and today’s fleet.", "Smart Analytics Global; Tesla; Waymo.")}`; },
  init: fr => {
    const col = $(fr, ".rb1e"), say = $(fr, "#rb1eSay"), ig = $(fr, "#rb1eItems"), door = $(fr, "#rb1eDoor");
    const TX = { build: ["HUMANOIDS SHIPPED, H1 2026", "97%", "from Chinese makers", "China builds most of the world’s EVs, and most of its humanoids"], work: ["WAYMO, THE CURVE TO WATCH", "3,000", "running, of 82,000 ordered", "Building is fast. Finding each one a useful job is slow."] };
    const SAY = {
      build: "<b>Build it:</b> strip off the skin and the parts list is an EV’s: a battery, electric motors (about 30 in the joints instead of 2 at the axles), cameras and a computer. That’s why Chinese makers shipped more than 97% of humanoids in the first half of 2026, and why Tesla could turn its Fremont Model S and X line into an Optimus line in October 2026.",
      work: "<b>Put it to work:</b> the slow part. In January 2026 Musk admitted no Optimus was doing useful work at Tesla, and sales are planned for the end of 2027. Waymo shows the curve: it ordered up to 82,000 cars in 2018 and runs about 3,000 today."
    };
    let mode = "build", items = [], acc = 3600, q = [], rel = 0;
    const mk = () => {
      const g = S("g", { class: "rb1e-it" }, ig);
      const car = S("g", { class: "car" }, g);
      S("path", { d: "M-42 -8 Q-42 -16 -34 -17 L-20 -18 Q-12 -30 4 -31 Q20 -31 28 -19 L38 -16 Q42 -14 42 -8 V-3 H-42 Z", class: "body" }, car);
      S("path", { d: "M-10 -19 Q-4 -27 4 -27 Q14 -27 20 -19 Z", class: "glass" }, car);
      [-26, 26].forEach(x => S("circle", { cx: x, cy: -3, r: 7, class: "wh" }, car));
      const hum = S("g", { class: "hum" }, g);
      S("circle", { cx: 0, cy: -66, r: 7.5, class: "sk" }, hum);
      S("path", { d: "M-11 -56 H11 L9 -27 H-9 Z", class: "sk" }, hum);
      S("path", { d: "M-11 -53 L-17 -29 M11 -53 L17 -29 M-6 -27 L-7 -1 M6 -27 L7 -1", class: "limb" }, hum);
      const pg = S("g", { class: "pt" }, g);
      const bat = S("rect", { class: "bat", rx: 1.2 }, pg), cpu = S("rect", { class: "cpu", width: 7, height: 5, rx: 1 }, pg);
      const mot = RB.mot.map(() => S("circle", { r: 2.2, class: "mot" }, pg)), cam = RB.cam.map(() => S("circle", { r: 1.8, class: "cam" }, pg));
      return { g, car, hum, pg, bat, cpu, mot, cam, x: -54, st: "belt", bob: rnd() * 6 };
    };
    const pose = (it, p) => {
      const e = E.io(p), L = (a, b) => [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e];
      const [b0, b1] = RB.bat, bw = b0[2] + (b1[2] - b0[2]) * e, bh = b0[3] + (b1[3] - b0[3]) * e, bc = L(b0, b1);
      it.bat.setAttribute("x", f1(bc[0] - bw / 2)); it.bat.setAttribute("y", f1(bc[1] - bh / 2)); it.bat.setAttribute("width", f1(bw)); it.bat.setAttribute("height", f1(bh));
      const c = L(...RB.cpu); it.cpu.setAttribute("x", f1(c[0] - 3.5)); it.cpu.setAttribute("y", f1(c[1] - 2.5));
      RB.mot.forEach((m, i) => { const q = L(m[0], m[1]); it.mot[i].setAttribute("cx", f1(q[0])); it.mot[i].setAttribute("cy", f1(q[1])); it.mot[i].style.opacity = i < 2 || p > .05 ? 1 : 0; });
      RB.cam.forEach((m, i) => { const q = L(m[0], m[1]); it.cam[i].setAttribute("cx", f1(q[0])); it.cam[i].setAttribute("cy", f1(q[1])); });
      it.car.style.opacity = (1 - cl(p * 2.6)).toFixed(2); it.hum.style.opacity = cl((p - .55) * 2.4).toFixed(2);
      it.pg.classList.toggle("xr", p > 0 && p < 1);
    };
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = SAY[v]; ["#rb1eK", "#rb1eBig", "#rb1eSub", "#rb1eTag"].forEach((s, i) => $(fr, s).textContent = TX[v][i]); q.forEach(it => it.g.remove()); q = []; }, "build");
    K.raf(fr, dt => {
      acc += dt; if (acc > 4600) { acc = 0; const it = mk(); pose(it, 0); items.push(it); }
      const v = dt / 1000 * 34;
      items = items.filter(it => {
        if (it.st === "belt") {
          const slot = mode === "work" ? 380 - q.length * 17 : 999;
          it.x += v; if (it.x >= slot && mode === "work" && it.x > 266) { it.x = slot; it.st = "q"; q.push(it); if (q.length > 7) { const o = q.splice(1, 1)[0]; o.st = "gone"; o.t = 0; } }
          const p = cl((it.x - 200) / 60); pose(it, p);
          const y = it.x > 264 ? -Math.abs(Math.sin((it.x + it.bob) / 7)) * 1.5 : 0;
          it.g.setAttribute("transform", `translate(${f1(it.x)} ${f1(200 + y)}) scale(1.22)`);
          if (it.x > 480) { it.g.remove(); return false; }
        } else if (it.st === "gone" || it.st === "in") {
          it.t += dt / 700; it.g.style.opacity = (1 - it.t).toFixed(2); if (it.st === "in") { it.x += v; it.g.setAttribute("transform", `translate(${f1(it.x)} 200) scale(1.22)`); }
          if (it.t >= 1) { it.g.remove(); return false; }
        }
        return true;
      });
      if (mode === "work") {
        rel += dt; if (rel > 5200 && q.length) { rel = 0; const it = q.shift(); it.st = "in"; it.t = 0; ping(door, "go"); }
        q.forEach((it, i) => { const sx = 380 - i * 17; it.x += (sx - it.x) * Math.min(1, dt / 300); it.g.setAttribute("transform", `translate(${f1(it.x)} 200) scale(1.22)`); });
      }
    });
  } };
A["droids-1a"] = { html: () => {
    let rol = ""; for (let x = 246; x <= 434; x += 17) rol += `<circle cx="${x}" cy="210" r="2.6" class="dr1a-rl"/>`;
    const ST = [[258, "spec"], [296, "code"], [334, "test"], [372, "review"], [410, "ship"]];
    const MD = [[282, "Claude"], [316, "GPT"], [352, "Gemini"], [388, "open"]];
    let code = ""; for (let i = 0; i < 18; i++) code += `<rect x="${182 + (i % 3) * 3}" y="${124 + i * 6}" width="${f1(10 + (i * 37 % 22))}" height="2.2" rx="1"/>`;
    return `<div class="k-col dr1a" data-m="eng">
      <svg viewBox="0 0 460 262" class="k-svg dr1a-svg" aria-label="A building cut open to show two rooms. Left, Cognition, valued at $48 billion: one agent, Devin, takes each ticket and does every step itself, planning, coding, testing, then opening a pull request. Right, Factory, valued at $5 billion: a production line where tickets ride a conveyor past stations for spec, code, test, review and ship, and a router picks a model for each step: Claude, GPT, Gemini or an open model.">
        <text x="14" y="18" font-size="13" class="t-strong">One sells the engineer. One sells the factory.</text>
        <text x="14" y="33" font-size="10.5">Same buyers and almost the same prices, but different businesses underneath.</text>
        <g class="dr1a-sign l"><rect x="58" y="42" width="124" height="18" rx="3"/><text x="120" y="55" text-anchor="middle" font-size="10">COGNITION · $48B</text></g>
        <g class="dr1a-sign r"><rect x="280" y="42" width="112" height="18" rx="3"/><text x="336" y="55" text-anchor="middle" font-size="10">FACTORY · $5B</text></g>
        <rect x="10" y="62" width="440" height="176" rx="3" class="dr1a-shell"/><rect x="223" y="62" width="6" height="176" class="dr1a-wall"/>
        <g class="dr1a-room l" id="dr1aL">
          <rect x="16" y="66" width="205" height="166" class="dr1a-in"/>
          <rect x="34" y="66" width="10" height="48" class="dr1a-tube"/><rect x="28" y="114" width="22" height="5" rx="1" class="dr1a-tray"/>
          <clipPath id="dr1aSc"><rect x="172" y="118" width="42" height="58"/></clipPath><rect x="170" y="116" width="46" height="62" rx="2" class="dr1a-scr"/><g clip-path="url(#dr1aSc)"><g class="dr1a-code" id="dr1aCode">${code}${code.replace(/y="(\d+)"/g, (m, y) => `y="${+y + 108}"`)}</g></g>
          <circle cx="114" cy="86" r="14" class="dr1a-ring"/><circle cx="114" cy="86" r="14" class="dr1a-arc" id="dr1aArc" transform="rotate(-90 114 86)"/>
          <text x="114" y="89" text-anchor="middle" font-size="8" class="dr1a-step" id="dr1aStep">plan</text>
          <g class="dr1a-bot" id="dr1aBot"><rect x="94" y="106" width="40" height="28" rx="6" class="hd"/><circle cx="106" cy="120" r="3.4" class="ey"/><circle cx="122" cy="120" r="3.4" class="ey"/><rect x="99" y="136" width="30" height="40" rx="5" class="bd"/><path d="M99 146 L80 168 M129 146 L148 168" class="arm"/></g>
          <text x="114" y="104" text-anchor="middle" font-size="0" class="dr1a-name">Devin</text>
          <rect x="62" y="172" width="104" height="8" rx="2" class="dr1a-desk"/><rect x="66" y="180" width="96" height="44" class="dr1a-deskf"/><text x="114" y="206" text-anchor="middle" font-size="9.5" class="dr1a-dv">DEVIN</text>
          <rect x="186" y="200" width="30" height="24" rx="2" class="dr1a-out"/><text x="201" y="216" text-anchor="middle" font-size="7.5">PRs</text>
          <text x="22" y="228" font-size="7.5" class="dr1a-tag">one agent does every step</text>
          <g id="dr1aCards"></g>
        </g>
        <g class="dr1a-room r" id="dr1aR">
          <rect x="231" y="66" width="213" height="166" class="dr1a-in"/>
          ${MD.map(([x, n]) => `<g class="dr1a-md" data-n="${n}"><rect x="${x - 15}" y="72" width="30" height="13" rx="3"/><text x="${x}" y="81.5" text-anchor="middle" font-size="7.5">${n}</text></g>`).join("")}
          <path d="${MD.map(([x]) => `M${x} 85 L336 98`).join(" ")}" class="dr1a-wire"/>
          <path d="M336 98 l9 5 v10 l-9 5 l-9 -5 v-10 Z" class="dr1a-router"/><text x="336" y="132" text-anchor="middle" font-size="7.5" class="dr1a-k">ROUTER</text>
          <path d="M240 150 H436" class="dr1a-rail"/>
          ${ST.map(([x, n]) => `<g class="dr1a-st" data-x="${x}"><path d="M${x} 150 V${178}" class="arm"/><rect x="${x - 6}" y="178" width="12" height="7" rx="1.5" class="hd"/><text x="${x}" y="226" text-anchor="middle" font-size="7.5">${n}</text></g>`).join("")}
          <path d="M336 118 V150" class="dr1a-wire" id="dr1aDrop"/>
          <rect x="240" y="204" width="198" height="8" rx="4" class="dr1a-belt"/>${rol}
          <g id="dr1aTk"></g>
          <text x="438" y="142" text-anchor="end" font-size="7.5" class="dr1a-tag">the customer owns the line</text>
        </g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="eng">Cognition: the engineer</button><button type="button" class="k-b" data-v="fac">Factory: the line</button></div>
      <p class="cf1-say" id="dr1aSay"></p>
    </div>${capLS("Simplified from each company’s product pages. Devin can also be started from Slack and Linear; the difference is what each company sells, the agent or the line around it. Rounds: Cognition (Sept 8, 2026) and Factory (Sept 15, 2026).", "Company pages and funding announcements, Sept 2026.")}`; },
  init: fr => {
    const col = $(fr, ".dr1a"), say = $(fr, "#dr1aSay"), arc = $(fr, "#dr1aArc"), step = $(fr, "#dr1aStep"), cards = $(fr, "#dr1aCards"), tk = $(fr, "#dr1aTk"), code = $(fr, "#dr1aCode"), bot = $(fr, "#dr1aBot");
    const md = $$(fr, ".dr1a-md"), st = $$(fr, ".dr1a-st"), C = 2 * Math.PI * 14, STEPS = ["plan", "code", "test", "PR"];
    arc.style.strokeDasharray = `0 ${C.toFixed(1)}`;
    const SAY = {
      eng: "<b>Cognition sells an engineer.</b> Devin takes a ticket and does every step itself, partly on Cognition’s own models, then opens a pull request. Investors priced that at $48 billion on September 8, 2026, and Cognition passed $1 billion of run-rate revenue weeks later.",
      fac: "<b>Factory sells the factory.</b> Its droids staff each station of a line the customer owns, and a router picks the model for each step: Claude, GPT, Gemini or open models, in the cloud, on-premises or air-gapped. Investors priced that at $5 billion on September 15, more than triple its April price."
    };
    let t = 0, phase = "in", card = null, sc = 0, tix = [], acc = 900, scroll = 0;
    K.tabs(fr, ".k-b", v => { col.dataset.m = v; say.innerHTML = SAY[v]; }, "eng");
    K.raf(fr, dt => {
      t += dt;
      if (phase === "in") { if (!card) card = S("rect", { width: 12, height: 8, rx: 1.5, class: "dr1a-card", x: 33, y: 60 }, cards); const k = Math.min(1, t / 900), x = k < .5 ? 33 : 33 + (88 - 33) * E.io((k - .5) * 2), y = k < .5 ? 60 + 52 * E.in(k * 2) : 112 + (162 - 112) * E.io((k - .5) * 2); card.setAttribute("x", f1(x)); card.setAttribute("y", f1(y)); if (k >= 1) { phase = "work"; t = 0; sc = 0; } }
      else if (phase === "work") { const k = t / 900; sc = Math.min(3, Math.floor(k)); step.textContent = STEPS[sc]; arc.style.strokeDasharray = `${(C * Math.min(1, k / 4)).toFixed(1)} ${C.toFixed(1)}`; scroll += dt / 30; code.setAttribute("transform", `translate(0 ${-(scroll % 108).toFixed(1)})`); bot.classList.toggle("on", true); if (k >= 4) { phase = "out"; t = 0; card.setAttribute("class", "dr1a-card pr"); } }
      else if (phase === "out") { const k = Math.min(1, t / 700); card.setAttribute("x", f1(88 + (195 - 88) * E.io(k))); card.setAttribute("y", f1(162 + (206 - 162) * E.io(k))); if (k >= 1) { card.remove(); card = null; phase = "in"; t = 0; arc.style.strokeDasharray = `0 ${C.toFixed(1)}`; step.textContent = "plan"; bot.classList.remove("on"); } }
      acc += dt; if (acc > 1100) { acc = 0; const g = S("g", { class: "dr1a-tix" }, tk); S("rect", { x: -6, y: -9, width: 12, height: 8, rx: 1.5 }, g); tix.push({ g, x: 236, seen: {} }); }
      tix = tix.filter(o => {
        o.x += dt / 1000 * 26; o.g.setAttribute("transform", `translate(${f1(o.x)} 204)`);
        st.forEach((s, i) => { const sx = +s.dataset.x; if (!o.seen[i] && Math.abs(o.x - sx) < 1.5) { o.seen[i] = 1; ping(s, "hit"); ping(md[Math.floor(rnd() * md.length)], "on"); ping($(fr, "#dr1aDrop"), "on"); o.g.setAttribute("data-s", i + 1); } });
        if (o.x > 446) { o.g.remove(); return false; } return true;
      });
    });
  } };
A["ooms-1b"] = { html: () => {
    const X0 = 118, W = 92, G = 246, H = 14, DX = 26, DY = -13;
    let fl = "", ax = "", sky = "", city = "";
    for (let f = 0; f < 12; f++) {
      const y = G - (f + 1) * H; let w = "";
      for (let k = 0; k < 8; k++) w += `<rect x="${X0 + 5 + k * 10.6}" y="${y + 4}" width="6.4" height="6" rx=".8" class="win" data-k="${k}"/>`;
      fl += `<g class="oo1b-f" data-f="${f}"><rect x="${X0}" y="${y}" width="${W}" height="${H}" class="fr"/><path d="M${X0 + W} ${y} l${DX} ${DY} v${H} l${-DX} ${-DY} Z" class="sd"/>${w}</g>`;
      ax += `<text x="${X0 - 8}" y="${y + H - 3}" text-anchor="end" font-size="7.5" class="oo1b-ax">${f + 1}</text>`;
    }
    ax += `<text x="${X0 - 8}" y="${G - 2}" text-anchor="end" font-size="7.5" class="oo1b-ax">0</text>`;
    const r = K.rng(9); for (let i = 0; i < 40; i++) sky += `<circle cx="${f1(r() * 460)}" cy="${f1(40 + r() * 150)}" r="${f1(.4 + r() * .8)}" class="oo1b-star"/>`;
    let x = 0; while (x < 460) { const w = 14 + r() * 26, h = 10 + r() * 34; if (x + w < X0 - 30 || x > X0 + W + DX + 10) city += `<rect x="${f1(x)}" y="${f1(G - h)}" width="${f1(w)}" height="${f1(h)}" class="oo1b-cty"/>`; x += w + 2; }
    const band = (a, b, cls, l1, l2, l3) => { const y1 = G - b * H, y2 = G - a * H; return `<g class="oo1b-band ${cls}"><path d="M246 ${y1} h6 V${y2} h-6" class="br"/><text x="258" y="${f1((y1 + y2) / 2 - 5)}" font-size="9.5" class="t-strong">${l1}</text><text x="258" y="${f1((y1 + y2) / 2 + 6)}" font-size="8">${l2}</text><text x="258" y="${f1((y1 + y2) / 2 + 16)}" font-size="8" class="oo1b-sub">${l3}</text></g>`; };
    return `<div class="k-col oo1b" data-m="y23">
      <svg viewBox="0 0 460 262" class="k-svg oo1b-svg" aria-label="A tower where every floor is ten times more effective compute than the one below, counted in orders of magnitude, or OOMs, above GPT-2. GPT-2 in 2019, a preschooler, sits at the ground floor. GPT-4 in 2023, a smart high schooler, sits 4.5 to 6 floors up. Aschenbrenner expects another jump that size by 2027, drawn as floors still under construction, and treats AGI there as the starting line.">
        <defs><linearGradient id="oo1bSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07101d"/><stop offset="1" stop-color="#0c2035"/></linearGradient>
          <radialGradient id="oo1bOrb" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#8de8df"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient></defs>
        <rect x="0" y="38" width="460" height="${G - 38}" fill="url(#oo1bSky)"/>${sky}${city}
        <path d="M0 ${G} H460" class="oo1b-gr"/>
        <text x="14" y="18" font-size="13" class="t-strong">The computer is now the building. Every floor is ×10.</text>
        <text x="14" y="33" font-size="10.5">Effective compute, counted in orders of magnitude (OOMs) above GPT-2.</text>
        <text x="${X0 - 8}" y="62" text-anchor="end" font-size="7.5" class="oo1b-axk">OOMs</text>${ax}
        ${fl}
        <path d="M${X0} ${G - 12 * H} l${DX} ${DY} h${W} l${-DX} ${-DY} Z" class="oo1b-roof"/>
        <g class="oo1b-crane"><path d="M${X0 + 70} ${G - 12 * H} V${G - 12 * H - 40} M${X0 + 20} ${G - 12 * H - 36} H${X0 + 130} M${X0 + 70} ${G - 12 * H - 40} L${X0 + 20} ${G - 12 * H - 36} M${X0 + 70} ${G - 12 * H - 40} L${X0 + 130} ${G - 12 * H - 36} M${X0 + 112} ${G - 12 * H - 36} V${G - 12 * H - 18}"/><rect x="${X0 + 107}" y="${G - 12 * H - 18}" width="10" height="6" class="blk"/></g>
        <line x1="${X0 + W / 2}" y1="${G}" x2="${X0 + W / 2}" y2="${G - 12 * H}" class="oo1b-shaft"/>
        <circle r="13" fill="url(#oo1bOrb)" cx="${X0 + W / 2}" cy="${G - 7}" id="oo1bOrb"/>
        <path d="M${X0 + W + DX + 2} ${G} H240" class="oo1b-lead" id="oo1bLead"/>
        ${band(0, .35, "b0", "2019 · GPT-2", "a preschooler", "")}
        ${band(4.5, 6, "b1", "2023 · GPT-4", "a smart high schooler", "4.5–6 OOMs up")}
        ${band(9, 12, "b2", "2027 · another jump that size?", "AGI as the starting line", "his projection")}
        <g transform="translate(348 4)"><rect width="104" height="46" rx="6" class="oo1b-box"/><text x="52" y="13" text-anchor="middle" font-size="8" class="oo1b-axk">VS GPT-2</text>
          <text x="52" y="34" text-anchor="middle" font-size="17" class="oo1b-big" id="oo1bBig">×1</text><text x="52" y="43" text-anchor="middle" font-size="7.5" id="oo1bSub">effective compute</text></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="y19">2019 · GPT-2</button><button type="button" class="k-b" data-v="y23">2023 · GPT-4</button><button type="button" class="k-b" data-v="y27">2027 · ?</button></div>
      <p class="cf1-say" id="oo1bSay"></p>
    </div>${capLS("Aschenbrenner’s count of effective compute: physical compute plus better algorithms, in orders of magnitude. Bands are his ranges; 2027 is his projection.", "Aschenbrenner, Situational Awareness, ch. I (2024).")}`; },
  init: fr => {
    const col = $(fr, ".oo1b"), say = $(fr, "#oo1bSay"), orb = $(fr, "#oo1bOrb"), lead = $(fr, "#oo1bLead"), big = $(fr, "#oo1bBig"), sub = $(fr, "#oo1bSub");
    const fls = $$(fr, ".oo1b-f"), G = 246, H = 14, X0 = 118, W = 92;
    const LV = { y19: 0, y23: 5.25, y27: 10.5 }, BIG = { y19: ["×1", "effective compute"], y23: ["×10⁴·⁵–10⁶", "30,000 to 1,000,000×"], y27: ["×10⁹–10¹²", "if the jump repeats"] };
    const SAY = {
      y19: "<b>2019, GPT-2:</b> the ground floor. Aschenbrenner compares it to a preschooler: it could string sentences together and not much more. His method is to count orders of magnitude of effective compute, the raw compute plus the algorithmic gains that make each unit go further.",
      y23: "<b>2023, GPT-4:</b> 4.5 to 6 floors up, which means about 30,000 to a million times GPT-2’s effective compute. He compares it to a smart high schooler. Each floor is ten times the one below, so the building grows faster than it looks.",
      y27: "<b>2027:</b> he expects another jump the same size, drawn here as floors still under construction, and calls AGI by 2027 strikingly plausible. He treats that as the starting line, not the finish line: what comes after is AI that does AI research."
    };
    let lv = 5.25, tgt = 5.25, mode = "y23";
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = SAY[v]; tgt = LV[v]; big.textContent = BIG[v][0]; sub.textContent = BIG[v][1]; }, "y23");
    K.raf(fr, (dt, now) => {
      lv += (tgt - lv) * Math.min(1, dt / 500);
      const y = G - lv * H - 7; orb.setAttribute("cy", f1(y)); lead.setAttribute("d", `M${X0 + W + 28} ${f1(y)} H244`);
      fls.forEach((g, f) => { const lit = Math.max(0, Math.min(1, lv - f)), proj = mode === "y27" && f >= 6; g.classList.toggle("proj", proj); g.querySelectorAll(".win").forEach((w, k) => { const on = (k + .5) / 8 <= lit; w.classList.toggle("on", on); w.classList.toggle("tw", on && Math.sin(now / 300 + f * 3 + k * 7) > .93); }); });
    });
  } };
const ISO = (cx, cy, s) => { const a = s * .866, b = s * .5; return { top: `M${f1(cx)} ${f1(cy - s - b * 2)} l${f1(a)} ${f1(b)} l${f1(-a)} ${f1(b)} l${f1(-a)} ${f1(-b)} Z`, l: `M${f1(cx - a)} ${f1(cy - s - b)} l${f1(a)} ${f1(b)} v${f1(s)} l${f1(-a)} ${f1(-b)} Z`, r: `M${f1(cx)} ${f1(cy - s)} l${f1(a)} ${f1(-b)} v${f1(s)} l${f1(-a)} ${f1(b)} Z` }; };
A["fleet-1b"] = { html: () => {
    let gr = ""; for (let k = -12; k <= 24; k++) { gr += `<path d="M${f1(230 + k * 22)} 262 L${f1(230 + k * 22 - 200 * .866 * 1.6)} ${f1(262 - 200 * .5 * 1.6)}" class="fl1b-g"/><path d="M${f1(230 + k * 22)} 262 L${f1(230 + k * 22 + 200 * .866 * 1.6)} ${f1(262 - 200 * .5 * 1.6)}" class="fl1b-g"/>`; }
    const us = ISO(384, 214, 70);
    return `<div class="k-col fl1b" data-m="ladder">
      <svg viewBox="0 0 460 262" class="k-svg fl1b-svg" aria-label="Aschenbrenner's ladder drawn as cubes whose volume is power: a 1 gigawatt cluster around 2026, 10 gigawatts around 2028 and 100 gigawatts around 2030, next to a wire cube for all US electricity, about 480 gigawatts on average. In the fleet view the same gigawatts break into many smaller sites linked by fiber, the shape that's actually being built.">
        <defs><radialGradient id="fl1bGl" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#3fd6c8" stop-opacity=".35"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient></defs>
        <clipPath id="fl1bGc"><rect x="0" y="120" width="460" height="142"/></clipPath><g clip-path="url(#fl1bGc)">${gr}</g>
        <text x="14" y="18" font-size="13" class="t-strong">The ladder drew one giant cluster. The money is buying a fleet.</text>
        <text x="14" y="33" font-size="10.5">Ten times bigger every two years. Cube volume is power.</text>
        <g class="fl1b-us"><path d="${us.top}"/><path d="${us.l}"/><path d="${us.r}"/></g>
        <text x="384" y="236" text-anchor="middle" font-size="8.5" class="t-strong">all US electricity</text><text x="384" y="246" text-anchor="middle" font-size="7.5">about 480 GW on average</text>
        <g id="fl1bFib"></g><g id="fl1bC"></g>
        <g id="fl1bLab">
          <text x="58" y="238" text-anchor="middle" font-size="8.5" class="t-strong">2026</text><text x="58" y="248" text-anchor="middle" font-size="7.5">1 GW</text>
          <text x="132" y="238" text-anchor="middle" font-size="8.5" class="t-strong">2028</text><text x="132" y="248" text-anchor="middle" font-size="7.5">10 GW</text>
          <text x="246" y="238" text-anchor="middle" font-size="8.5" class="t-strong">2030</text><text x="246" y="248" text-anchor="middle" font-size="7.5">100 GW, over a fifth of US power</text></g>
        <g transform="translate(14 46)"><rect width="168" height="40" rx="6" class="fl1b-box"/><text x="10" y="15" font-size="8" class="fl1b-k" id="fl1bK">THE LADDER</text><text x="10" y="30" font-size="9.5" id="fl1bT">one cluster per rung, ×10 per rung</text></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="ladder">The ladder: one cluster</button><button type="button" class="k-b" data-v="fleet">What’s being built: a fleet</button></div>
      <p class="cf1-say" id="fl1bSay"></p>
    </div>${capLS("Ladder: Aschenbrenner, Situational Awareness, ch. IIIa (June 2024). US average power from about 4,200 TWh a year (EIA). Fleet: Stargate’s seven US sites; spending from Q3 2026 guidance. Sites illustrative.", "Aschenbrenner, 2024; EIA; company guidance.")}`; },
  init: fr => {
    const col = $(fr, ".fl1b"), say = $(fr, "#fl1bSay"), cg = $(fr, "#fl1bC"), fib = $(fr, "#fl1bFib"), kk = $(fr, "#fl1bK"), tt = $(fr, "#fl1bT");
    const SAY = {
      ladder: "<b>The ladder:</b> one cluster per rung, ten times bigger every two years: about 1 GW around 2026, 10 GW around 2028 and 100 GW around 2030, more than a fifth of US electricity. The spending is on pace: Amazon, Alphabet, Microsoft and Meta guided to about $730 billion of 2026 capex.",
      fleet: "<b>A fleet:</b> the same gigawatts are going up as many sites, wherever the power is. Stargate is seven US sites aiming for 9+ GW by 2029, and OpenAI moved Abilene’s planned expansion to other sites instead of making one campus bigger. Fiber ties them together."
    };
    const r = K.rng(4), cubes = [];
    const add = (bx, by, s, grp, cls) => { const g = S("g", { class: "fl1b-c " + cls }, cg); const p = ISO(0, 0, 1); ["top", "l", "r"].forEach(k => S("path", { d: p[k], class: k }, g)); cubes.push({ g, grp, x: bx, y: by, s, x0: bx, y0: by, s0: s }); return cubes[cubes.length - 1]; };
    const base = [[58, 222, 9, 0], [132, 220, 19.4, 1], [246, 218, 41.8, 2]];
    const parts = [];
    base.forEach(([x, y, s, k]) => { if (k === 0) add(x, y, s, 0, "one"); });
    for (let i = 0; i < 10; i++) parts.push(add(132, 220, 19.4, 1, "bit"));
    for (let i = 0; i < 14; i++) parts.push(add(246, 218, 41.8, 2, "bit"));
    const slots = []; for (let rr = 0; rr < 4; rr++) for (let cc = 0; cc < 6; cc++) slots.push([30 + cc * 50 + (rr % 2) * 24 + (r() - .5) * 10, 150 + rr * 27 + (r() - .5) * 6]);
    slots.sort(() => r() - .5);
    const scat = parts.map((c, i) => [slots[i][0], slots[i][1], c.grp === 1 ? 8 : 12]);
    let mode = "ladder", k = 0, links = [];
    const place = c => { const sc = c.s; c.g.setAttribute("transform", `translate(${f1(c.x)} ${f1(c.y)}) scale(${f1(sc)})`); };
    const buildLinks = () => { fib.innerHTML = ""; links = []; const pts = parts.map((c, i) => scat[i]); for (let i = 0; i < pts.length; i++) { let j = -1, best = 1e9; pts.forEach((q, m) => { if (m === i) return; const d = Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]); if (d < best && d > 1) { best = d; j = m; } }); if (j < 0) continue; const [x1, y1] = pts[i], [x2, y2] = pts[j]; const e = S("path", { d: `M${f1(x1)} ${f1(y1 - 4)} Q${f1((x1 + x2) / 2)} ${f1(Math.min(y1, y2) - 30)} ${f1(x2)} ${f1(y2 - 4)}`, class: "fl1b-f" }, fib); links.push(e); } };
    buildLinks();
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = SAY[v]; kk.textContent = v === "ladder" ? "THE LADDER" : "THE FLEET"; tt.textContent = v === "ladder" ? "one cluster per rung, ×10 per rung" : "the same gigawatts, many sites"; }, "ladder");
    K.raf(fr, dt => {
      k += ((mode === "fleet" ? 1 : 0) - k) * Math.min(1, dt / 700);
      parts.forEach((c, i) => { const [sx, sy, ss] = scat[i], e = E.io(k), j = (i % 10) / 10 * .25; c.x = c.x0 + (sx - c.x0) * e; c.y = c.y0 + (sy - c.y0) * e; c.s = c.s0 + (ss - c.s0) * e; c.g.style.opacity = (k < .02 ? (i === 0 || i === 10 ? 1 : 0) : 1).toFixed(2); });
      cubes.slice().sort((a, b) => a.y - b.y).forEach(c => { cg.appendChild(c.g); place(c); });
      fib.style.opacity = Math.max(0, k * 1.2 - .2).toFixed(2);
    });
  } };
const BLD = [["Feb ’25", .25], ["May ’25", 1.0], ["Aug ’25", 2.1], ["Nov ’25", 4.1], ["Feb ’26", 5.5], ["May ’26", 13.7], ["Aug ’26", 20.2]];
A["builders-1b"] = { html: () => {
    const G = 240, PX = 8, X0 = 150, W = 86, DX = 22, DY = -11, r = K.rng(12);
    let city = "", x = 0; while (x < 460) { const w = 16 + r() * 28, h = 14 + r() * 46; if (x + w < X0 - 8 || x > X0 + W + DX + 70) city += `<rect x="${f1(x)}" y="${f1(G - h)}" width="${f1(w)}" height="${f1(h)}" class="bd1b-cty"/>`; x += w + 3; }
    let stars = ""; for (let i = 0; i < 34; i++) stars += `<circle cx="${f1(r() * 460)}" cy="${f1(44 + r() * 120)}" r="${f1(.4 + r() * .7)}" class="oo1b-star"/>`;
    let ax = ""; [0, 5, 10, 15, 20].forEach(v => ax += `<path d="M${X0 - 6} ${G - v * PX} h-4" class="bd1b-tk"/><text x="${X0 - 12}" y="${G - v * PX + 3}" text-anchor="end" font-size="7.5" class="bd1b-ax">$${v}B</text>`);
    return `<div class="k-col bd1b" data-m="build">
      <svg viewBox="0 0 460 262" class="k-svg bd1b-svg" aria-label="A tower built filing by filing: Aschenbrenner's fund's disclosed US positions, from $0.25 billion in its first filing to $20.2 billion in August 2026, led by memory makers SanDisk and Micron with builders like Bloom Energy, CoreWeave and IREN. In the bust view, margin calls in the July 2026 sell-off force a sale of most of the portfolio to Citadel, and the next filing shows $1.6 billion, mostly options.">
        <defs><linearGradient id="bd1bSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07101d"/><stop offset="1" stop-color="#0c2035"/></linearGradient></defs>
        <rect x="0" y="38" width="460" height="${G - 38}" fill="url(#bd1bSky)"/>${stars}${city}
        <rect x="0" y="${G}" width="460" height="${262 - G}" class="bd1b-gnd"/>
        <text x="14" y="18" font-size="13" class="t-strong">The thesis held up. The leverage didn’t.</text>
        <text x="14" y="33" font-size="10.5">Aschenbrenner’s fund, built filing by filing: the US positions in each 13F.</text>
        ${ax}
        <g id="bd1bT"></g>
        <g class="bd1b-crane"><path d="M432 ${G} V56 M170 62 H448 M432 56 L170 62 M432 56 L448 62" class="mast"/><rect x="438" y="62" width="10" height="10" class="cw"/><path d="M0 0" id="bd1bCab" class="cab"/><rect id="bd1bHook" width="16" height="6" class="hk"/></g>
        <g id="bd1bLab"></g>
        <g id="bd1bBolt" class="bd1b-bolt"><path d="M340 44 L322 82 L336 82 L316 124 L348 74 L334 74 L350 44 Z"/></g>
        <text x="398" y="112" text-anchor="middle" font-size="8.5" class="bd1b-warn" id="bd1bWarn">July 2026: margin calls</text>
        <g transform="translate(348 4)"><rect width="104" height="46" rx="6" class="bd1b-box"/><text x="52" y="13" text-anchor="middle" font-size="8" class="bd1b-k" id="bd1bK">AT THE PEAK</text>
          <text x="52" y="34" text-anchor="middle" font-size="18" class="bd1b-big" id="bd1bBig">81×</text><text x="52" y="43" text-anchor="middle" font-size="7.5" id="bd1bSub">the first filing</text></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="build">The build</button><button type="button" class="k-b" data-v="bust">The bust</button></div>
      <p class="cf1-say" id="bd1bSay"></p>
    </div>${capLS("US positions disclosed in each 13F filing, by filing date. Not total assets; shorts and non-US holdings aren’t shown.", "Situational Awareness LP 13F filings, 2025–2026.")}`; },
  init: fr => {
    const col = $(fr, ".bd1b"), say = $(fr, "#bd1bSay"), tg = $(fr, "#bd1bT"), lab = $(fr, "#bd1bLab"), hook = $(fr, "#bd1bHook"), cab = $(fr, "#bd1bCab"), bolt = $(fr, "#bd1bBolt");
    const G = 240, PX = 8, X0 = 150, W = 86, DX = 22, DY = -11;
    const SAY = {
      build: "<b>The build:</b> if AI keeps scaling, someone has to build it. The fund’s disclosed US positions went from $255 million in its first filing to about $20 billion in August 2026, led by memory makers SanDisk and Micron, with builders like Bloom Energy, CoreWeave and IREN. By August its big semiconductor hedges were gone.",
      bust: "<b>The bust:</b> then leverage caught up with it. After margin calls in the July 2026 AI sell-off, the fund sold most of its stock portfolio to Citadel on July 30. Its next filing showed $1.6 billion, mostly options. The builders kept building; the fund had to sell."
    };
    const K2 = { build: ["AT THE PEAK", "81×", "the first filing"], bust: ["AUG ’26 TO NOV ’26", "−92%", "$20.2B to $1.6B"] };
    const floors = []; let prev = 0;
    BLD.forEach(([d, v], i) => {
      const h = (v - prev) * PX, y = G - v * PX, g = S("g", { class: "bd1b-fl" + (i >= 5 ? " big" : "") }, tg);
      S("rect", { x: X0, y: f1(y), width: W, height: f1(h), class: "fr" }, g); S("path", { d: `M${X0 + W} ${f1(y)} l${DX} ${DY} v${f1(h)} l${-DX} ${-DY} Z`, class: "sd" }, g);
      for (let yy = y + 3; yy < y + h - 3; yy += 5) for (let k = 0; k < 7; k++) S("rect", { x: X0 + 5 + k * 11.5, y: f1(yy), width: 6, height: 2.6, class: "win", style: `--o:${(.25 + ((k * 13 + yy) % 7) / 10).toFixed(2)}` }, g);
      if (i >= 5) S("rect", { x: X0 + 6, y: f1(y + h / 2 - 6), width: W - 12, height: 12, rx: 2, class: "bd1b-pl" }, g);
      if (i === 5) { const t = S("text", { x: X0 + W / 2, y: f1(y + h / 2 + 3), "text-anchor": "middle", "font-size": 8, class: "bd1b-sg" }, g); t.textContent = "SanDisk · Micron"; }
      if (i === 6) { const t = S("text", { x: X0 + W / 2, y: f1(y + h / 2 + 3), "text-anchor": "middle", "font-size": 8, class: "bd1b-sg" }, g); t.textContent = "Bloom · CoreWeave · IREN"; }
      floors.push({ g, y, h, v, d }); prev = v;
    });
    const roof = S("path", { d: "", class: "bd1b-roof" }, tg);
    const stub = S("g", { class: "bd1b-stub" }, tg); S("rect", { x: X0, y: G - 1.6 * PX, width: W, height: 1.6 * PX, class: "fr" }, stub); S("path", { d: `M${X0 + W} ${G - 1.6 * PX} l${DX} ${DY} v${1.6 * PX} l${-DX} ${-DY} Z`, class: "sd" }, stub);
    let ly = 999; const labs = floors.map(f => { const y = Math.min(f.y + 4, ly - 11); ly = y; const g = S("g", { class: "bd1b-lb" }, lab); S("path", { d: `M${X0 + W + DX + 2} ${f1(f.y)} L${X0 + W + DX + 12} ${f1(y - 3)} H262`, class: "ld" }, g); const t = S("text", { x: 264, y: f1(y), "font-size": 7.5 }, g); t.innerHTML = `${f.d} <tspan class="v">$${f.v < 1 ? f.v : f.v.toFixed(1)}B</tspan>`; return g; });
    const nl = S("g", { class: "bd1b-lb nov" }, lab); { const y = G - 1.6 * PX; S("path", { d: `M${X0 + W + DX + 2} ${y} L${X0 + W + DX + 12} ${y + 6} H262`, class: "ld" }, nl); const t = S("text", { x: 264, y: y + 9, "font-size": 7.5 }, nl); t.innerHTML = `Nov ’26 <tspan class="v">$1.6B, mostly options</tspan>`; }
    let mode = "build", n = 0, t = 0, fall = 0;
    const show = () => { floors.forEach((f, i) => { const on = i < n; f.g.style.opacity = on ? 1 : 0; labs[i].style.opacity = on ? 1 : 0; }); const top = n ? floors[n - 1].y : G; roof.setAttribute("d", n ? `M${X0} ${f1(top)} l${DX} ${DY} h${W} l${-DX} ${-DY} Z` : ""); };
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = SAY[v]; ["#bd1bK", "#bd1bBig", "#bd1bSub"].forEach((s, i) => $(fr, s).textContent = K2[v][i]); t = 0; fall = 0; if (v === "build") { n = 0; floors.forEach(f => { f.g.removeAttribute("transform"); }); } else { n = 7; ping(bolt, "go"); } show(); }, "build");
    K.onEnter(fr, () => { if (mode === "build") { n = 0; t = 0; show(); } });
    K.raf(fr, dt => {
      t += dt;
      if (mode === "build") {
        if (n < 7) {
          const f = floors[n], k = Math.min(1, t / 900), hx = X0 + W / 2 - 8, hy0 = G - 8, hy = f.y - 12 - 8;
          const x = 380 + (hx - 380) * E.io(Math.min(1, k * 1.6)), y = k < .4 ? hy0 + (hy - 40 - hy0) * E.out(k / .4) : hy - 40 + 40 * E.io((k - .4) / .6);
          hook.setAttribute("x", f1(x)); hook.setAttribute("y", f1(Math.min(y, G - 8))); cab.setAttribute("d", `M${f1(x + 8)} 62 V${f1(Math.min(y, G - 8))}`);
          if (k >= 1) { n++; t = 0; show(); }
        } else { hook.setAttribute("x", 372); hook.setAttribute("y", 92); cab.setAttribute("d", "M380 62 V92"); }
      } else {
        fall = Math.min(1, t / 1800); hook.setAttribute("x", 372); hook.setAttribute("y", 92); cab.setAttribute("d", "M380 62 V92");
        floors.forEach((f, i) => { const d = Math.max(0, fall * 1.6 - (6 - i) * .1); f.g.setAttribute("transform", `translate(${f1(d * d * 14 * (i % 2 ? 1 : -1))} ${f1(d * d * 140)}) rotate(${f1(d * 8 * (i % 2 ? 1 : -1))} ${X0 + W / 2} ${f1(f.y)})`); f.g.style.opacity = Math.max(0, 1 - d).toFixed(2); labs[i].style.opacity = Math.max(0, 1 - fall * 2).toFixed(2); });
        roof.style.opacity = Math.max(0, 1 - fall * 3).toFixed(2);
      }
    });
  } };
A["paycheck-1e"] = { html: () => `<div class="k-col pc1e" data-m="pay">
      <svg viewBox="0 0 460 262" class="k-svg pc1e-svg" aria-label="A stretchy grid like space-time. With free trading, the dip in the middle is shallow and a card, savings, investing and retirement drift past without being caught. When the paycheck lands by direct deposit, the dip deepens and everything else falls into orbit around it. Robinhood Banking holds nearly $5 billion from more than 350,000 customers, about 40% of them on direct deposit.">
        <defs><radialGradient id="pc1eGl" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#3fd6c8" stop-opacity=".6"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient></defs>
        <text x="14" y="18" font-size="13" class="t-strong">Trades went free. Now everyone wants the paycheck.</text>
        <text x="14" y="33" font-size="10.5">Whoever gets the direct deposit becomes the center everything else orbits.</text>
        <g id="pc1eMesh"></g>
        <ellipse cx="196" cy="166" rx="30" ry="12" fill="url(#pc1eGl)" id="pc1eGlow"/>
        <g id="pc1eObj"></g>
        <g id="pc1ePay" class="pc1e-pay"><rect x="-13" y="-8" width="26" height="16" rx="2"/><path d="M-13 -8 L0 2 L13 -8"/><text x="0" y="22" text-anchor="middle" font-size="8">paycheck</text></g>
        <g transform="translate(348 46)"><rect width="104" height="58" rx="6" class="pc1e-box"/><text x="52" y="13" text-anchor="middle" font-size="7.5" class="pc1e-k" id="pc1eK">ROBINHOOD BANKING</text>
          <text x="52" y="35" text-anchor="middle" font-size="19" class="pc1e-big" id="pc1eBig">~$5B</text><text x="52" y="45" text-anchor="middle" font-size="7.5" id="pc1eS1">350,000+ customers</text><text x="52" y="54" text-anchor="middle" font-size="7.5" id="pc1eS2">~40% on direct deposit</text></g>
        <g transform="translate(348 112)"><rect width="104" height="40" rx="6" class="pc1e-box"/><text x="52" y="13" text-anchor="middle" font-size="7.5" class="pc1e-k">EVERY ROBINHOOD ACCOUNT</text><text x="52" y="27" text-anchor="middle" font-size="11" class="t-strong">$396B</text><text x="52" y="36" text-anchor="middle" font-size="7.5">28.7M funded customers</text></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="free">Trades went free</button><button type="button" class="k-b" data-v="pay">The paycheck lands</button></div>
      <p class="cf1-say" id="pc1eSay"></p>
    </div>${capLS("Trade costs: Fortune and AAII averages; today’s fee pages. Robinhood’s Q3 2026 results. Vlad Tenev on Uncapped with Jack Altman, episode 33 (Nov 2025). The well is a metaphor.", "Robinhood Q3 2026; Uncapped, Nov 2025.")}`,
  init: fr => {
    const col = $(fr, ".pc1e"), say = $(fr, "#pc1eSay"), mesh = $(fr, "#pc1eMesh"), og = $(fr, "#pc1eObj"), pay = $(fr, "#pc1ePay"), glow = $(fr, "#pc1eGlow");
    const CX = 196, CY = 156, SX = 14, SY = 8, NU = 12, NV = 7;
    const lines = []; for (let v = -NV; v <= NV; v++) lines.push(S("path", { class: "pc1e-ln" + (v === 0 ? " c" : "") }, mesh)); for (let u = -NU; u <= NU; u++) lines.push(S("path", { class: "pc1e-ln" + (u === 0 ? " c" : "") }, mesh));
    const OB = [["card", 0], ["savings", 1.57], ["investing", 3.14], ["retirement", 4.71]];
    const obs = OB.map(([n, a], i) => { const g = S("g", { class: "pc1e-ob" }, og); S("circle", { r: 6.5 }, g); const t = S("text", { y: -10, "text-anchor": "middle", "font-size": 8 }, g); t.textContent = n; return { g, a, i, dx: -170 - i * 90 }; });
    const TX = { free: ["ONE ONLINE STOCK TRADE", "$20 → $0", "1998 to today", "at Robinhood, Schwab, Fidelity"], pay: ["ROBINHOOD BANKING", "~$5B", "350,000+ customers", "~40% on direct deposit"] };
    const SAY = {
      free: "<b>Trades went free.</b> An online stock trade cost about $20 in 1998. Today it costs nothing at Robinhood, Schwab or Fidelity. Free trading brings people in, but a trading app sits at the edge of their money: the paycheck, the bills and the savings orbit somewhere else.",
      pay: "<b>The paycheck lands.</b> “We wanna be your primary and your secondary financial account,” Vlad Tenev said. Once the direct deposit arrives, the card, the savings and the investing fall into its orbit, and the money is Robinhood’s to lose."
    };
    let mode = "pay", D = 60, a = 0, pt = 0;
    const depth = (u, v) => D * Math.exp(-(u * u + v * v * 2.2) / 14);
    const P = (u, v) => [CX + u * SX + v * 4, CY + v * SY + depth(u, v)];
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = SAY[v]; ["#pc1eK", "#pc1eBig", "#pc1eS1", "#pc1eS2"].forEach((s, i) => $(fr, s).textContent = TX[v][i]); pt = 0; }, "pay");
    K.raf(fr, dt => {
      const tgt = mode === "pay" ? 62 : 12; D += (tgt - D) * Math.min(1, dt / 600);
      let k = 0;
      for (let v = -NV; v <= NV; v++, k++) { let d = ""; for (let u = -NU; u <= NU; u += .5) { const [x, y] = P(u, v); d += (u === -NU ? "M" : "L") + f1(x) + " " + f1(y); } lines[k].setAttribute("d", d); }
      for (let u = -NU; u <= NU; u++, k++) { let d = ""; for (let v = -NV; v <= NV; v += .5) { const [x, y] = P(u, v); d += (v === -NV ? "M" : "L") + f1(x) + " " + f1(y); } lines[k].setAttribute("d", d); }
      a += dt / 1000 * (mode === "pay" ? .9 : 0);
      obs.forEach(o => {
        let u, v;
        if (mode === "pay") { const r = 3.6 + o.i * 1.6, th = a * (1.3 - o.i * .2) + o.a * 1.3; u = r * Math.cos(th); v = r * .62 * Math.sin(th); }
        else { o.dx += dt / 1000 * 26; if (o.dx > 200) o.dx -= 360; u = o.dx / SX; v = -4.5 + o.i * 3; }
        const [x, y] = P(u, v); o.g.setAttribute("transform", `translate(${f1(x)} ${f1(y - 4)})`);
      });
      pt += dt; const k2 = (pt % 3600) / 3600, py = k2 < .5 ? 50 + (CY + D - 16 - 50) * E.in(k2 / .5) : CY + D - 16;
      pay.setAttribute("transform", `translate(${CX} ${f1(py)})`); pay.style.opacity = mode === "pay" ? (k2 < .85 ? 1 : (1 - (k2 - .85) / .15)).toFixed(2) : 0;
      if (mode === "pay" && k2 >= .5 && k2 - dt / 3600 < .5) ping(glow, "on");
      glow.setAttribute("cy", f1(CY + D)); glow.setAttribute("rx", f1(20 + D * .3));
    });
  } };
A["screentime-1a"] = { html: () => {
    const cx = 150, cy = 150; let ticks = "";
    for (let m = 0; m < 60; m++) { const a = (m / 60 * 360 - 90) * Math.PI / 180, r1 = m % 5 ? 101 : 97; ticks += `<line x1="${f1(cx + r1 * Math.cos(a))}" y1="${f1(cy + r1 * Math.sin(a))}" x2="${f1(cx + 105 * Math.cos(a))}" y2="${f1(cy + 105 * Math.sin(a))}" class="sc1a-tk"/>`; }
    return `<div class="k-col sc1a" data-m="y20">
      <svg viewBox="0 0 460 262" class="k-svg sc1a-svg" aria-label="A round table seen from above, with a clock around it. Each seat stands for ten minutes a day with friends in person. In 2003, six seats were full: about an hour a day. In 2020, only two were left: about 20 minutes, and the empty seats glow with phone screens. For 15 to 24 year olds the drop was about 70%.">
        <defs><radialGradient id="sc1aLamp" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffe7d6" stop-opacity=".22"/><stop offset="1" stop-color="#ffe7d6" stop-opacity="0"/></radialGradient>
          <pattern id="sc1aH" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#0c1a2b"/><line x1="0" y1="0" x2="0" y2="5" stroke="#f4977a" stroke-opacity=".45" stroke-width="1.4"/></pattern></defs>
        <text x="14" y="18" font-size="13" class="t-strong">An hour with friends, down to twenty minutes</text>
        <text x="14" y="33" font-size="10.5">Each seat is ten minutes a day with friends in person, in the US.</text>
        <circle cx="${cx}" cy="${cy}" r="118" fill="url(#sc1aLamp)" id="sc1aLamp"/>
        <circle cx="${cx}" cy="${cy}" r="104" class="sc1a-ring"/>
        <circle cx="${cx}" cy="${cy}" r="104" class="sc1a-lost" stroke="url(#sc1aH)"/>
        <circle cx="${cx}" cy="${cy}" r="104" class="sc1a-arc" id="sc1aArc" transform="rotate(-90 ${cx} ${cy})"/>
        ${ticks}
        <circle cx="${cx}" cy="${cy}" r="48" class="sc1a-table"/><circle cx="${cx}" cy="${cy}" r="42" class="sc1a-wood"/>
        <g id="sc1aSeats"></g>
        <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="24" class="sc1a-big" id="sc1aMin">20</text><text x="${cx}" y="${cy + 10}" text-anchor="middle" font-size="8.5">minutes a day</text><text x="${cx}" y="${cy + 21}" text-anchor="middle" font-size="8.5" class="sc1a-yr" id="sc1aYr">2020</text>
        <g transform="translate(286 62)">
          <text x="0" y="0" font-size="8" class="sc1a-k">IN-PERSON TIME WITH FRIENDS</text>
          <text x="0" y="34" font-size="30" class="sc1a-n">60<tspan class="ar" dx="6">→</tspan><tspan class="b" dx="6" id="sc1aTo">20</tspan></text>
          <text x="0" y="48" font-size="8.5">minutes a day, 2003 → 2020</text>
          <g transform="translate(0 66)"><circle cx="5" cy="-3" r="4" class="sc1a-lg p"/><text x="14" y="0" font-size="8.5">a friend at the table</text>
            <rect x="2" y="9" width="6" height="9" rx="1.2" class="sc1a-lg ph"/><text x="14" y="16" font-size="8.5">an empty seat, a screen</text>
            <rect x="0" y="25" width="10" height="7" class="sc1a-lg h"/><text x="14" y="32" font-size="8.5">time that went</text></g>
          <text x="0" y="128" font-size="11" class="sc1a-young">Ages 15 to 24:</text><text x="0" y="142" font-size="11" class="sc1a-young">down about 70%</text>
          <text x="0" y="170" font-size="8.5" class="sc1a-q">If AI hands people hours back,</text><text x="0" y="181" font-size="8.5" class="sc1a-q">where do those hours go?</text></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="y03">2003</button><button type="button" class="k-b" data-v="y20">2020</button><button type="button" class="k-b" data-v="yng">Ages 15–24</button></div>
      <p class="cf1-say" id="sc1aSay"></p>
    </div>${capLS("Average daily time with friends in person, U.S. (Surgeon General’s advisory, 2023). Seats are illustrative: one per ten minutes; the 15–24 view shows the share that remained.", "U.S. Surgeon General’s advisory, 2023.")}`; },
  init: fr => {
    const col = $(fr, ".sc1a"), say = $(fr, "#sc1aSay"), sg = $(fr, "#sc1aSeats"), arc = $(fr, "#sc1aArc"), mEl = $(fr, "#sc1aMin"), yEl = $(fr, "#sc1aYr"), lamp = $(fr, "#sc1aLamp");
    const cx = 150, cy = 150, C = 2 * Math.PI * 104;
    const seats = [...Array(6)].map((_, i) => {
      const a = (i / 6 * 360 - 90 + 30) * Math.PI / 180, x = cx + 66 * Math.cos(a), y = cy + 66 * Math.sin(a);
      const g = S("g", { class: "sc1a-seat", transform: `translate(${f1(x)} ${f1(y)}) rotate(${f1(a * 180 / Math.PI + 90)})` }, sg);
      S("rect", { x: -11, y: -4, width: 22, height: 14, rx: 4, class: "ch" }, g);
      const p = S("g", { class: "pp" }, g); S("path", { d: "M-10 9 Q0 -1 10 9 Z", class: "sh" }, p); S("circle", { cx: 0, cy: 0, r: 6.5, class: "hd" }, p);
      const ph = S("rect", { x: -3.5, y: -16, width: 7, height: 11, rx: 1.5, class: "ph" }, g);
      return { g, p, ph };
    });
    const SAY = {
      y03: "<b>2003:</b> Americans spent about an hour a day with friends in person. Six seats at the table, all full.",
      y20: "<b>2020:</b> about 20 minutes. Two of every three seats emptied out, mostly into screens. If the other theses on this page are right, AI is about to hand people a lot of hours back. The question is where those hours go.",
      yng: "<b>Ages 15 to 24:</b> the drop was about 70%. This view shows what was left of their 2003 time: fewer than two seats in six. The people with the most to gain from time together lost the most of it."
    };
    const ST = { y03: [60, "2003", 1], y20: [20, "2020", 1 / 3], yng: [18, "15–24", .3] };
    let mode = "y20", frac = 1 / 3, show = 20;
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = SAY[v]; yEl.textContent = ST[v][1]; }, "y20");
    K.raf(fr, dt => {
      const tf = ST[mode][2]; frac += (tf - frac) * Math.min(1, dt / 500);
      arc.style.strokeDasharray = `${(C * frac).toFixed(1)} ${C.toFixed(1)}`;
      const mins = mode === "yng" ? Math.round(frac * 100) : Math.round(frac * 60); mEl.textContent = mode === "yng" ? mins + "%" : mins;
      seats.forEach((s, i) => { const on = (i + .5) / 6 < frac; s.p.style.opacity = on ? 1 : .0; s.ph.style.opacity = on ? 0 : 1; s.g.classList.toggle("off", !on); });
      lamp.style.opacity = (.35 + .65 * frac).toFixed(2);
    });
  } };
A["heat-1b"] = { html: () => {
    const cx = 168, cy = 132, a = 11.5, b = 5.75, NI = 10, NJ = 6;
    const P = (i, j, z) => [cx + (i - j) * a, cy + (i + j) * b - z];
    const quad = (i0, j0, i1, j1, z) => { const p = [P(i0, j0, z), P(i1, j0, z), P(i1, j1, z), P(i0, j1, z)]; return "M" + p.map(q => f1(q[0]) + " " + f1(q[1])).join(" L") + " Z"; };
    const slab = (i0, j0, i1, j1, z0, z1, cls) => { const t = quad(i0, j0, i1, j1, z1); const A1 = P(i1, j0, z1), B1 = P(i1, j1, z1), C1 = P(i0, j1, z1); const A0 = P(i1, j0, z0), B0 = P(i1, j1, z0), C0 = P(i0, j1, z0);
      return `<path d="M${f1(A1[0])} ${f1(A1[1])} L${f1(B1[0])} ${f1(B1[1])} L${f1(B0[0])} ${f1(B0[1])} L${f1(A0[0])} ${f1(A0[1])} Z" class="${cls} r"/><path d="M${f1(B1[0])} ${f1(B1[1])} L${f1(C1[0])} ${f1(C1[1])} L${f1(C0[0])} ${f1(C0[1])} L${f1(B0[0])} ${f1(B0[1])} Z" class="${cls} l"/><path d="${t}" class="${cls} t"/>`; };
    let cells = ""; for (let j = 0; j < NJ; j++) for (let i = 0; i < NI; i++) cells += `<path d="${quad(i + .1, j + .1, i + .9, j + .9, 0)}" class="he1b-c" data-i="${i}" data-j="${j}"/>`;
    let fins = ""; for (let i = 0; i <= NI; i += 1) { const p1 = P(i - .5, -.5, 55), p2 = P(i - .5, NJ + .5, 55), p3 = P(i - .5, NJ + .5, 82), p4 = P(i - .5, -.5, 82); fins += `<path d="M${f1(p1[0])} ${f1(p1[1])} L${f1(p2[0])} ${f1(p2[1])} L${f1(p3[0])} ${f1(p3[1])} L${f1(p4[0])} ${f1(p4[1])} Z" class="he1b-fin"/>`; }
    const lbl = (x, y, tx, t1, t2) => { x = +x; y = +y; return `<path d="M${x} ${y} H${tx - 4}" class="he1b-ld"/><text x="${tx}" y="${y - 1}" font-size="8.5" class="t-strong">${t1}</text><text x="${tx}" y="${y + 9}" font-size="7.5">${t2}</text>`; };
    const [sx, sy] = P(NI + .5, -.5, 68), [dx, dy] = P(NI, 0, -2), [kx, ky] = P(NI + .9, -.9, -14);
    return `<div class="k-col he1b">
      <svg viewBox="0 0 460 262" class="k-svg he1b-svg" aria-label="An exploded flat chip seen at an angle. One layer of transistors glows with heat in a thermal-camera palette; each hot spot's heat rises straight up, a short path with nothing in the way, into the heat sink's fins. A thermometer reads cool. Gordon Moore, 1965: a surface available for cooling close to each center of heat generation.">
        <defs><linearGradient id="he1bTh" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#3fd6c8"/><stop offset=".6" stop-color="#f4977a"/><stop offset="1" stop-color="#ffffff"/></linearGradient></defs>
        <text x="14" y="18" font-size="13" class="t-strong">One flat layer: every hot spot right under the cooling</text>
        <text x="14" y="33" font-size="10.5">Moore’s 1965 point, exploded. Tap a hot spot.</text>
        ${slab(-1, -1, NI + 1, NJ + 1, -16, -8, "he1b-pkg")}
        ${slab(-.3, -.3, NI + .3, NJ + .3, -6, 0, "he1b-die")}
        ${cells}
        <g id="he1bP"></g>
        ${slab(-.5, -.5, NI + .5, NJ + .5, 48, 55, "he1b-sink")}${fins}
        ${slab(-.5, -.5, NI + .5, NJ + .5, 40, 43, "he1b-tim")}
        ${lbl(f1(sx + 4), f1(sy), 318, "heat sink", "the cooling surface")}
        ${lbl(f1(dx + 6), f1(dy), 318, "one layer of transistors", "every hot spot is near the top")}
        ${lbl(f1(kx + 4), f1(ky + 16), 318, "package", "wires out the bottom")}
        <g transform="translate(428 56)"><rect x="-7" y="0" width="14" height="98" rx="7" class="he1b-tb"/><rect x="-3.5" y="58" width="7" height="36" rx="3.5" fill="url(#he1bTh)" id="he1bTq"/><circle cy="104" r="11" class="he1b-bulb"/><text y="128" text-anchor="middle" font-size="8.5" id="he1bTt">cool</text></g>
      </svg>
    </div>${capLS("Moore, 1965: flat chips keep a cooling surface close to every source of heat. Drawn exploded, not to scale.", "Moore, Electronics, 1965.")}`; },
  init: fr => {
    const cx = 168, cy = 132, a = 11.5, b = 5.75, P = (i, j, z) => [cx + (i - j) * a, cy + (i + j) * b - z];
    const cells = $$(fr, ".he1b-c"), pg = $(fr, "#he1bP"), tq = $(fr, "#he1bTq"), heat = cells.map(() => rnd() * .6);
    let ps = [], acc = 0, burst = 0;
    cells.forEach((c, k) => c.addEventListener("click", () => { heat[k] = 1.6; burst = 1; for (let n = 0; n < 8; n++) ps.push({ i: +c.dataset.i + .2 + rnd() * .6, j: +c.dataset.j + .2 + rnd() * .6, z: 0, v: .05 + rnd() * .03, e: S("circle", { r: 1.6, class: "he1b-p hot" }, pg) }); }));
    K.raf(fr, (dt, now) => {
      cells.forEach((c, k) => { heat[k] = Math.max(.15, heat[k] - dt / 2600) ; const h = Math.min(1, heat[k] * (.75 + .25 * Math.sin(now / 420 + k * 1.7))); c.style.setProperty("--h", h.toFixed(2)); });
      acc += dt; while (acc > 45) { acc -= 45; const k = Math.floor(rnd() * cells.length); heat[k] = Math.min(1.2, heat[k] + .35); const c = cells[k]; ps.push({ i: +c.dataset.i + .2 + rnd() * .6, j: +c.dataset.j + .2 + rnd() * .6, z: 0, v: .045 + rnd() * .03, e: S("circle", { r: 1.5, class: "he1b-p" }, pg) }); }
      ps = ps.filter(p => { p.z += dt * p.v; const [x, y] = P(p.i, p.j, p.z); p.e.setAttribute("cx", f1(x)); p.e.setAttribute("cy", f1(y)); p.e.style.opacity = Math.max(0, 1 - p.z / 44).toFixed(2); if (p.z > 40) { p.e.remove(); return false; } return true; });
      burst = Math.max(0, burst - dt / 1500); tq.setAttribute("y", f1(58 - burst * 18)); tq.setAttribute("height", f1(36 + burst * 18));
    });
  } };
const STEPS = [["28 nm", 2011], ["16/14 nm", 2014], ["7 nm", 2018], ["5 nm", 2020], ["3 nm", 2022], ["2 nm", 2025]];
const CLIMB = [
  ["TSMC", "#3fd6c8", [2011, 2015, 2018, 2020, 2022, 2025], null],
  ["Samsung", "#6aa8ff", [2011, 2015, 2019, 2021, 2022, 2025], null],
  ["Intel", "#eef4f8", [2011, 2014, 2019, 2023, 2024, 2025], "late, but still climbing"],
  ["SMIC", "#f4977a", [2015, 2019, 2022], "7 nm class without EUV", 2023.5],
  ["GlobalFoundries", "#c9a3ff", [2011, 2015], "quit 7 nm in 2018", 2018],
  ["UMC", "#9fb3c4", [2013, 2017], "stopped at 14 nm", 2018.4]
];
A["moat-1b"] = { html: () => {
    const R = [14, 18, 22, 27, 32, 38], X = k => 26 + k * 66, Gr = 240; let y = Gr, steps = "";
    const TOP = R.map(r => (y -= r));
    STEPS.forEach(([n, yr], k) => { const x = X(k), t = TOP[k]; steps += `<g class="mo1b-st" data-k="${k}"><path d="M${x} ${t} h62 l10 -6 h-62 Z" class="mtp"/><rect x="${x}" y="${t}" width="62" height="${Gr - t}" class="fr"/><path d="M${x + 62} ${t} l10 -6 V${Gr - 6} l-10 6 Z" class="sd"/><text x="${x + 31}" y="${t + 14}" text-anchor="middle" font-size="9" class="t-strong">${n}</text><text x="${x + 31}" y="${t + 24}" text-anchor="middle" font-size="7.5">${yr}</text></g>`; });
    return `<div class="k-col mo1b">
      <svg viewBox="0 0 460 262" class="k-svg mo1b-svg" aria-label="A staircase of leading-edge chip nodes from 28 nanometers in 2011 to 2 nanometers in 2025, each step taller than the last. Six chipmakers start climbing. GlobalFoundries quit 7 nanometers in 2018 and UMC stopped at 14. SMIC reached a 7 nanometer class without EUV machines. TSMC, Samsung and, late, Intel reach the top. One company, ASML, sells the EUV machines every top step needs.">
        <text x="14" y="18" font-size="13" class="t-strong">Every step got taller, and fewer climbers made it</text>
        <text x="14" y="33" font-size="10.5">Leading-edge chip nodes as Moore’s law slowed. “3 nm” is a name now, not a size.</text>
        <path d="M0 ${Gr} H460" class="mo1b-gr"/>
        ${steps}
        <g id="mo1bNote"></g><g id="mo1bC"></g>
        <g transform="translate(14 46)" class="mo1b-leg">${CLIMB.map(([n, c], i) => `<g transform="translate(${(i % 3) * 82} ${Math.floor(i / 3) * 12})"><circle cx="4" cy="-3" r="3.6" fill="${c}"/><text x="11" y="0" font-size="8">${n}</text></g>`).join("")}</g>
        <g transform="translate(14 76)"><rect width="104" height="52" rx="6" class="mo1b-box"/><text x="52" y="13" text-anchor="middle" font-size="7.5" class="mo1b-k">STILL CLIMBING</text>
          <text x="52" y="35" text-anchor="middle" font-size="20" class="mo1b-big" id="mo1bN">6</text><text x="52" y="46" text-anchor="middle" font-size="7.5" id="mo1bY">chipmakers, 2011</text></g>
        <text x="${X(5) + 36}" y="${TOP[5] - 16}" text-anchor="middle" font-size="7.5" class="mo1b-asml">EUV: one seller, ASML</text>
      </svg>
    </div>${capLS("Simplified: one step per node family, dated to volume production; node names don’t line up exactly across companies. Exits: GlobalFoundries (2018), UMC (2018). SMIC: 7 nm class with older DUV tools under export controls. EUV: ASML.", "Company announcements; Miller, Chip War (2022).")}`; },
  init: fr => {
    const R = [14, 18, 22, 27, 32, 38], X = k => 26 + k * 66, Gr = 240; let y = Gr; const TOP = R.map(r => (y -= r));
    const cg = $(fr, "#mo1bC"), ng = $(fr, "#mo1bNote"), nEl = $(fr, "#mo1bN"), yEl = $(fr, "#mo1bY"), stp = $$(fr, ".mo1b-st");
    const cl = CLIMB.map(([n, c, ys, note, quit], i) => { const e = S("circle", { r: 4, fill: c, class: "mo1b-dot" }, cg); return { n, c, ys, note, quit, e, i, x: 8, y: Gr, k: -1, noted: false }; });
    let yr = 2010.6, hold = 0;
    const spot = (o, k) => [X(k) + 8 + o.i * 9, TOP[k] - 4];
    const NOTE = { GlobalFoundries: ["end", 128, 190], UMC: ["end", 128, 176], SMIC: ["end", 186, 160], Intel: ["start", 192, 140] };
    K.onEnter(fr, () => { yr = 2010.6; hold = 0; ng.innerHTML = ""; cl.forEach(o => { o.k = -1; o.noted = false; o.x = 8 + o.i * 5; o.y = Gr - 4; o.e.classList.remove("out"); }); });
    K.raf(fr, dt => {
      if (hold > 0) { hold -= dt; if (hold <= 0) { yr = 2010.6; ng.innerHTML = ""; cl.forEach(o => { o.k = -1; o.noted = false; o.e.classList.remove("out"); }); } }
      else yr = Math.min(2026, yr + dt / 1000 * 1.25);
      if (yr >= 2026 && hold <= 0) hold = 4000;
      let top = -1; cl.forEach(o => { while (o.k + 1 < o.ys.length && yr >= o.ys[o.k + 1]) o.k++; top = Math.max(top, o.k); });
      cl.forEach(o => {
        const [tx, ty] = o.k < 0 ? [8 + o.i * 5, Gr - 4] : spot(o, o.k);
        const hop = Math.abs(tx - o.x) > .5 ? -Math.sin(Math.min(1, Math.abs(tx - o.x) / 66) * Math.PI) * 10 : 0;
        o.x += (tx - o.x) * Math.min(1, dt / 260); o.y += (ty - o.y) * Math.min(1, dt / 260);
        o.e.setAttribute("cx", f1(o.x)); o.e.setAttribute("cy", f1(o.y + hop * .3));
        const stuck = !!o.quit && yr >= o.quit;
        if (stuck) o.e.classList.add("out");
        if (o.note && !o.noted && ((o.n === "Intel" && yr >= 2019.5 && yr < 2023) || stuck)) {
          o.noted = true; const [x, yy] = spot(o, o.k), g = S("g", { class: "mo1b-n" }, ng), [an, lx, ly] = NOTE[o.n];
          S("path", { d: `M${f1(x)} ${f1(yy - 5)} V${f1(ly)} H${f1(an === "end" ? lx + 3 : lx - 3)}`, stroke: o.c, fill: "none" }, g); const t = S("text", { x: lx, y: ly + 3, "text-anchor": an, "font-size": 7.5, fill: o.c }, g); t.textContent = `${o.n}: ${o.note}`; ping(g, "in");
        }
      });
      const at = cl.filter(o => !o.e.classList.contains("out")).length;
      nEl.textContent = at; yEl.textContent = `of 6 chipmakers, ${Math.max(2011, Math.floor(yr))}`;
      stp.forEach((s, k) => s.classList.toggle("on", k <= top));
    });
  } };
A["agent-1b"] = { html: () => {
    const body = `<ellipse cx="132" cy="62" rx="15" ry="17"/><rect x="126" y="78" width="12" height="9" rx="2"/>
      <path d="M104 90 Q132 83 160 90 L156 156 Q154 167 149 170 L115 170 Q110 167 108 156 Z"/>
      <path d="M101 92 L93 104 L84 166 Q88 171 93 169 L102 118 Z"/><path d="M163 92 L171 104 L180 166 Q176 171 171 169 L162 118 Z"/>
      <path d="M114 172 L130 172 L128 250 L117 250 Z"/><path d="M134 172 L150 172 L147 250 L136 250 Z"/>`;
    const r = K.rng(17); let net = "", nodes = [];
    for (let i = 0; i < 16; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 11; nodes.push([132 + d * Math.cos(a), 60 + d * 1.15 * Math.sin(a)]); }
    nodes.forEach((p, i) => { const q = nodes[(i * 5 + 3) % 16]; net += `<path d="M${f1(p[0])} ${f1(p[1])} L${f1(q[0])} ${f1(q[1])}" class="ag1b-syn"/>`; });
    nodes.forEach(p => net += `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="1.5" class="ag1b-neu"/>`);
    const part = (id, x, y, icon, lx, ly, anchor, t1, t2) => `<g class="ag1b-pt" id="${id}"><circle cx="${x}" cy="${y}" r="8" class="ring"/>${icon}</g><path d="M${x + (anchor === "end" ? -9 : 9)} ${y} L${lx + (anchor === "end" ? 4 : -4)} ${ly - 3}" class="ag1b-ld"/><text x="${lx}" y="${ly - 2}" text-anchor="${anchor}" font-size="9" class="t-strong">${t1}</text><text x="${lx}" y="${ly + 8}" text-anchor="${anchor}" font-size="7.5">${t2}</text>`;
    return `<div class="k-col ag1b" data-m="body">
      <svg viewBox="0 0 460 262" class="k-svg ag1b-svg" aria-label="A figure drawn as a hologram. The brain in its head is the model, a network of firing neurons. The body is the harness: tools in one hand, payments in the other, a permissions badge on the chest and memory in a notebook at the hip. Signals run from the brain down the nerves to each part and back, and finished actions appear in a log. With the body switched off, the brain keeps deciding but nothing happens.">
        <defs><pattern id="ag1bDot" width="3.6" height="3.6" patternUnits="userSpaceOnUse"><circle cx="1.8" cy="1.8" r=".7" fill="#6aa8ff"/></pattern>
          <radialGradient id="ag1bBr" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#8de8df" stop-opacity=".7"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient></defs>
        <text x="14" y="18" font-size="13" class="t-strong">The model is the brain. The harness is the body.</text>
        <text x="14" y="33" font-size="10.5">A brain decides. A body is how the decision reaches the world.</text>
        <ellipse cx="132" cy="252" rx="66" ry="8" class="ag1b-pad"/>
        <g class="ag1b-body"><g fill="url(#ag1bDot)" class="fill">${body}</g><g class="line">${body}</g></g>
        <path id="ag1bN0" d="M132 74 V140 Q120 142 96 156 L90 162" class="ag1b-nv"/><path id="ag1bN1" d="M132 74 V140 Q144 142 168 156 L174 162" class="ag1b-nv"/>
        <path id="ag1bN2" d="M132 74 V112" class="ag1b-nv"/><path id="ag1bN3" d="M132 74 V150 Q140 156 152 160" class="ag1b-nv"/>
        <circle cx="132" cy="60" r="22" fill="url(#ag1bBr)" class="ag1b-glow"/>${net}
        ${part("ag1bT", 88, 170, `<path d="M84 173 L92 165 M90 163 a3 3 0 1 0 4 4" class="ic"/>`, 26, 178, "start", "TOOLS", "search, browse, run code")}
        ${part("ag1bP", 176, 170, `<rect x="171" y="166" width="10" height="7" rx="1" class="ic"/><path d="M171 169 H181" class="ic"/>`, 238, 178, "end", "PAYMENTS", "a mandate to buy")}
        ${part("ag1bB", 132, 116, `<rect x="128" y="111" width="8" height="10" rx="1.5" class="ic"/><circle cx="132" cy="115" r="1.6" class="ic"/>`, 26, 118, "start", "PERMISSIONS", "what it may touch")}
        ${part("ag1bM", 154, 160, `<rect x="150" y="155" width="8" height="10" rx="1" class="ic"/><path d="M152 158 H156 M152 161 H156" class="ic"/>`, 238, 136, "end", "MEMORY", "notes between sessions")}
        <text x="164" y="52" font-size="9" class="t-strong">MODEL</text><text x="164" y="62" font-size="7.5">the brain</text><path d="M148 58 H161" class="ag1b-ld"/>
        <g id="ag1bSig"></g>
        <g transform="translate(266 46)"><rect width="186" height="150" rx="7" class="ag1b-log"/><text x="10" y="15" font-size="8" class="ag1b-k" id="ag1bLk">WHAT GOT DONE</text><g id="ag1bL"></g></g>
        <g id="ag1bTh"></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="brain">Brain only</button><button type="button" class="k-b" data-v="body">Brain with a body</button></div>
      <p class="cf1-say" id="ag1bSay"></p>
    </div>${capLS("Schematic. The definition is Anthropic’s, “Building effective agents” (December 2024); the four parts of the body follow its guide to harnesses for long-running agents (November 2025).", "Anthropic, 2024–2025.")}`; },
  init: fr => {
    const col = $(fr, ".ag1b"), say = $(fr, "#ag1bSay"), sg = $(fr, "#ag1bSig"), log = $(fr, "#ag1bL"), th = $(fr, "#ag1bTh"), lk = $(fr, "#ag1bLk");
    const N = [0, 1, 2, 3].map(i => $(fr, "#ag1bN" + i)), PT = ["#ag1bT", "#ag1bP", "#ag1bB", "#ag1bM"].map(s => $(fr, s)), neu = $$(fr, ".ag1b-neu");
    const ACT = [[0, "searched three campsites"], [3, "saved notes on what you liked"], [2, "checked: may it book?"], [0, "found the tent you own"], [1, "bought the fuel, under $40"], [3, "wrote tomorrow’s checklist"], [0, "ran the tests, all pass"], [2, "asked before emailing anyone"], [1, "paid the site fee, with your OK"]];
    const THINK = ["I’d book the 9:40 site", "the tent needs stakes", "buy fuel before Friday", "email the group", "check the forecast"];
    const SAY = {
      brain: "<b>Brain only:</b> ask any frontier model what to pack for a camping trip and you’ll get a good list. Buying it is the hard part. Without a body, the model keeps deciding, and nothing happens.",
      body: "<b>Brain with a body:</b> Anthropic defines agents as “systems where LLMs dynamically direct their own processes and tool usage.” The model decides. The harness, with its tools, memory, permissions and payments, carries each decision out and brings the result back."
    };
    let mode = "body", t = 0, idx = 0, sig = null, rows = [], thinks = [];
    const addRow = s => { rows.unshift(s); rows = rows.slice(0, 6); log.innerHTML = rows.map((r, i) => `<g transform="translate(10 ${32 + i * 19})" opacity="${(1 - i * .14).toFixed(2)}"><circle cx="3" cy="-3" r="2.6" class="ag1b-ok"/><text x="10" y="0" font-size="8.5">${r}</text></g>`).join(""); };
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = SAY[v]; lk.textContent = v === "body" ? "WHAT GOT DONE" : "WHAT GOT DONE: NOTHING"; rows = []; log.innerHTML = ""; thinks.forEach(x => x.e.remove()); thinks = []; t = 0; if (sig) { sig.e.remove(); sig = null; } }, "body");
    K.raf(fr, (dt, now) => {
      neu.forEach((n, i) => n.style.opacity = (.35 + .65 * Math.max(0, Math.sin(now / 190 + i * 2.3))).toFixed(2));
      t += dt;
      if (mode === "body") {
        if (!sig && t > 500) { t = 0; const [p, txt] = ACT[idx % ACT.length]; idx++; sig = { p, txt, e: S("circle", { r: 3, class: "ag1b-s" }, sg), k: 0, back: false }; }
        if (sig) {
          sig.k += dt / 650; const path = N[sig.p], L = path.getTotalLength(), k = Math.min(1, sig.k), pt = path.getPointAtLength(L * (sig.back ? 1 - k : k));
          sig.e.setAttribute("cx", f1(pt.x)); sig.e.setAttribute("cy", f1(pt.y));
          if (k >= 1) { if (!sig.back) { sig.back = true; sig.k = 0; ping(PT[sig.p], "fire"); addRow(sig.txt); sig.e.setAttribute("class", "ag1b-s back"); } else { sig.e.remove(); sig = null; t = 0; } }
        }
      } else {
        if (t > 1300) { t = 0; const s = THINK[idx++ % THINK.length], g = S("g", { class: "ag1b-th" }, th); const w = s.length * 4.3 + 12; S("rect", { x: -w / 2, y: -9, width: w, height: 13, rx: 6.5 }, g); const tx = S("text", { x: 0, y: 0, "text-anchor": "middle", "font-size": 7.5 }, g); tx.textContent = s; thinks.push({ e: g, x: 132 + (rnd() - .5) * 60, y: 40, t: 0 }); }
        thinks = thinks.filter(o => { o.t += dt / 5200; o.e.setAttribute("transform", `translate(${f1(o.x)} ${f1(104 - o.t * 64)})`); o.e.style.opacity = Math.min(1, Math.max(0, 1 - o.t) * 2).toFixed(2); if (o.t >= 1) { o.e.remove(); return false; } return true; });
      }
    });
  } };
})();
(() => { const A = window.AX, { S, $, $$, tween, ping, E, capLS } = KX; const f1 = v => (+v).toFixed(1); const rnd = K.rng(77); const cl = v => Math.max(0, Math.min(1, v));
const CIRC_CAP = capLS("Schematic. Deals, debt and equity: the IMF’s count via the Congressional Research Service (Nov 2026). Lucent’s vendor loans around 2000. Anthropic’s revenue: the first nine months of 2026.", "IMF via CRS, Nov 2026; Anthropic, 2026.");
const CIRC_SAY = {
  now: "<b>2026:</b> the loop has an on-ramp and an exit. Chipmakers invest in the labs that buy their chips, but outside money keeps coming in: Anthropic’s revenue hit $33.2 billion in 2026’s first nine months, up from $2.5 billion a year earlier. Money that comes in can go out to repay the loans.",
  then: "<b>2000:</b> Lucent lent young carriers about $8.1 billion to buy its gear, roughly a quarter of its revenue. The subscribers meant to repay it hadn’t arrived, so the only money in the loop was borrowed, and it had no way out."
};
A["circular-1c"] = { html: () => {
    const CX = 200, CY = 162, r = K.rng(8); let blocks = "";
    [[14, 44, 70, 50], [14, 196, 90, 60], [300, 190, 40, 60], [96, 228, 70, 30]].forEach(([x, y, w, h]) => { for (let i = 0; i < 6; i++) { const bx = x + r() * (w - 14), by = y + r() * (h - 12); blocks += `<rect x="${f1(bx)}" y="${f1(by)}" width="${f1(10 + r() * 8)}" height="${f1(8 + r() * 6)}" rx="1" class="ci1c-bk"/>`; } });
    const st = (a, name, who) => { const x = CX + 104 * Math.cos(a * Math.PI / 180), y = CY + 92 * Math.sin(a * Math.PI / 180); return `<g transform="translate(${f1(x)} ${f1(y)})" class="ci1c-st"><rect x="-34" y="-12" width="68" height="24" rx="3"/><text y="-1" text-anchor="middle" font-size="9" class="t-strong">${name}</text><text y="8" text-anchor="middle" font-size="7">${who}</text></g>`; };
    return `<div class="k-col ci1c" data-m="now">
      <svg viewBox="0 0 460 262" class="k-svg ci1c-svg" aria-label="A roundabout at night, seen from above. Money circles clockwise from chipmakers to AI labs to clouds and back to chipmakers. Borrowed money enters from one ramp. In 2026 a second ramp brings in paying customers and an exit lets money out to repay lenders, so traffic flows. In 2000 the customer ramp and the exit were blocked, so the borrowed money had nowhere to go and the circle jammed.">
        <defs><radialGradient id="ci1cL" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffe7d6" stop-opacity=".14"/><stop offset="1" stop-color="#ffe7d6" stop-opacity="0"/></radialGradient></defs>
        ${blocks}
        <text x="14" y="18" font-size="13" class="t-strong">Money can go round and round. Look for the exit.</text>
        <text x="14" y="33" font-size="10.5">Chipmakers fund labs, labs pay clouds, clouds buy chips. Watch the ramps.</text>
        <path d="M0 ${CY} H${CX - 64}" class="ci1c-rd"/><path d="M${CX + 64} ${CY} H350" class="ci1c-rd"/><path d="M92 50 L${f1(CX + 64 * Math.cos(-2.2))} ${f1(CY + 64 * Math.sin(-2.2))}" class="ci1c-rd"/>
        <circle cx="${CX}" cy="${CY}" r="64" class="ci1c-ring"/><circle cx="${CX}" cy="${CY}" r="64" class="ci1c-lane"/>
        <circle cx="${CX}" cy="${CY}" r="44" class="ci1c-isl"/><circle cx="${CX}" cy="${CY}" r="38" fill="url(#ci1cL)"/>
        <path d="M0 ${CY} H${CX - 64}" class="ci1c-ln"/><path d="M${CX + 64} ${CY} H350" class="ci1c-ln"/>
        <text x="${CX}" y="${CY - 4}" text-anchor="middle" font-size="8" class="ci1c-k">THE LOOP</text><text x="${CX}" y="${CY + 9}" text-anchor="middle" font-size="12" class="ci1c-big" id="ci1cN">$1.4T</text><text x="${CX}" y="${CY + 19}" text-anchor="middle" font-size="7">promised, 14 deals</text>
        ${st(-90, "CHIPMAKERS", "Nvidia, AMD")}${st(32, "AI LABS", "OpenAI, Anthropic")}${st(148, "CLOUDS", "Oracle, neoclouds")}
        <g class="ci1c-bar in" transform="translate(70 ${CY})"><rect x="-2" y="-12" width="4" height="24" rx="1"/></g>
        <g class="ci1c-bar out" transform="translate(300 ${CY})"><rect x="-2" y="-12" width="4" height="24" rx="1"/></g>
        <text x="8" y="${CY - 14}" font-size="8" class="ci1c-k c">PAYING CUSTOMERS</text><text x="8" y="${CY + 22}" font-size="7.5" id="ci1cIn">Anthropic: $33.2B in 9 months</text>
        <text x="84" y="44" font-size="8" class="ci1c-k b">BORROWED MONEY</text><text x="84" y="54" font-size="7" class="ci1c-sm">$650B debt · $300B equity</text>
        <text x="${CX + 72}" y="${CY - 14}" font-size="8" class="ci1c-k c">THE EXIT</text><text x="${CX + 72}" y="${CY + 22}" font-size="7.5" id="ci1cOut">loans get repaid</text>
        <g id="ci1cCars"></g>
        <g transform="translate(356 46)"><rect width="96" height="74" rx="6" class="ci1c-box"/><text x="48" y="14" text-anchor="middle" font-size="7.5" class="ci1c-k">CARS ON THE LOOP</text>
          <text x="48" y="40" text-anchor="middle" font-size="22" class="ci1c-big" id="ci1cCnt">0</text><text x="48" y="54" text-anchor="middle" font-size="7.5" id="ci1cFlow">flowing</text><text x="48" y="65" text-anchor="middle" font-size="7" class="ci1c-sm">each car is money</text></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="then">2000: no way out</button><button type="button" class="k-b" data-v="now">2026: customers pay</button></div>
      <p class="cf1-say" id="ci1cSay"></p>
    </div>${CIRC_CAP}`; },
  init: fr => {
    const col = $(fr, ".ci1c"), say = $(fr, "#ci1cSay"), cg = $(fr, "#ci1cCars"), cnt = $(fr, "#ci1cCnt"), flow = $(fr, "#ci1cFlow");
    const CX = 200, CY = 162, R = 64, BA = -2.2, TX = { now: ["$1.4T", "Anthropic: $33.2B in 9 months", "loans get repaid"], then: ["$8.1B", "the subscribers hadn’t arrived", "nothing to repay with"] };
    let mode = "now", cars = [], accC = 0, accB = 0;
    const car = cls => { const e = S("line", { class: "ci1c-car " + cls }, cg); return e; };
    const put = (c, x, y) => { const dx = x - (c.px ?? x), dy = y - (c.py ?? y), d = Math.hypot(dx, dy); if (d > .01) { c.ux = dx / d; c.uy = dy / d; } c.px = x; c.py = y; c.e.setAttribute("x1", f1(x - (c.ux || 0) * 6)); c.e.setAttribute("y1", f1(y - (c.uy || 0) * 6)); c.e.setAttribute("x2", f1(x)); c.e.setAttribute("y2", f1(y)); };
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = CIRC_SAY[v]; ["#ci1cN", "#ci1cIn", "#ci1cOut"].forEach((s, i) => $(fr, s).textContent = TX[v][i]); cars.forEach(c => c.e.remove()); cars = []; }, "now");
    K.raf(fr, dt => {
      const ring = cars.filter(c => c.st === "ring").length, jam = mode === "then" ? Math.min(1, ring / 26) : Math.min(.4, ring / 60);
      accC += dt; accB += dt;
      if (mode === "now" && accC > 520) { accC = 0; cars.push({ e: car("c"), st: "in", x: -6, y: CY, cls: "c" }); }
      if (accB > (mode === "now" ? 1300 : 300) && ring < 34) { accB = 0; cars.push({ e: car("b"), st: "inb", k: 0, cls: "b" }); }
      const w = (1.25 - 1.05 * jam) * dt / 1000;
      cars = cars.filter(c => {
        if (c.st === "in") { c.x += dt / 1000 * 80; if (c.x >= CX - R) { c.st = "ring"; c.a = Math.PI; c.go = 0; } else put(c, c.x, CY); }
        if (c.st === "inb") { c.k += dt / 1400; const sx = 92, sy = 50, ex = CX + R * Math.cos(BA), ey = CY + R * Math.sin(BA); if (c.k >= 1) { c.st = "ring"; c.a = BA; c.go = 0; } else put(c, sx + (ex - sx) * c.k, sy + (ey - sy) * c.k); }
        if (c.st === "ring") {
          const a0 = c.a; c.a += w; c.go += w;
          const crossed = Math.floor((a0) / (2 * Math.PI)) !== Math.floor(c.a / (2 * Math.PI));
          if (mode === "now" && crossed && c.go > 1.2 && rnd() < .55) { c.st = "out"; c.x = CX + R; }
          else put(c, CX + R * Math.cos(c.a), CY + R * Math.sin(c.a));
        }
        if (c.st === "out") { c.x += dt / 1000 * 80; put(c, c.x, CY); if (c.x > 352) { c.e.remove(); return false; } }
        c.e.classList.toggle("jam", mode === "then" && c.st === "ring" && jam > .35);
        return true;
      });
      cnt.textContent = ring; flow.textContent = mode === "now" ? "flowing in and out" : jam > .8 ? "gridlock" : "piling up";
    });
  } };
A["circular-1d"] = { html: () => {
    const CX = 222, CY = 150, RX = 140, RY = 64; let ties = "";
    for (let k = 0; k < 64; k++) { const a = k / 64 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); ties += `<path d="M${f1(CX + (RX - 6) * c)} ${f1(CY + (RY - 5) * s)} L${f1(CX + (RX + 6) * c)} ${f1(CY + (RY + 5) * s)}" class="ci1d-tie"/>`; }
    const st = (x, y, name, who) => `<g transform="translate(${x} ${y})" class="ci1d-st"><path d="M-30 -11 l30 -8 l30 8" class="roof"/><rect x="-30" y="-11" width="60" height="24" rx="2"/><text y="0" text-anchor="middle" font-size="7.5" class="t-strong">${name}</text><text y="9" text-anchor="middle" font-size="6.5">${who}</text></g>`;
    return `<div class="k-col ci1d" data-m="now">
      <svg viewBox="0 0 460 262" class="k-svg ci1d-svg" aria-label="A train loop with three stations: chipmakers, AI labs and clouds. The train carries money around the loop, and its fuel is borrowed money. In 2026 passengers board at a junction from the paying-customers town, so the cars fill and the train keeps running, dropping repayments at the exit. In 2000 nobody boarded: the borrowed fuel ran down and the train stopped. Early US railroads worked the same way, paying their iron makers partly in railroad bonds.">
        <defs><radialGradient id="ci1dT" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffe7d6" stop-opacity=".25"/><stop offset="1" stop-color="#ffe7d6" stop-opacity="0"/></radialGradient></defs>
        <text x="14" y="18" font-size="13" class="t-strong">The loop runs as long as someone gets on</text>
        <text x="14" y="33" font-size="10.5">Early railroads paid their iron makers in railroad bonds. The train only paid off with passengers.</text>
        <g class="ci1d-town"><circle cx="30" cy="236" r="40" fill="url(#ci1dT)" id="ci1dGlow"/>${[[6, 228], [20, 222], [34, 230], [10, 242], [28, 244], [44, 240]].map(([x, y]) => `<path d="M${x} ${y} l6 -6 l6 6 v8 h-12 Z" class="hs"/><rect x="${x + 4}" y="${y + 2}" width="3" height="3" class="wn"/>`).join("")}<text x="6" y="214" font-size="8" class="ci1d-k c">PAYING CUSTOMERS</text></g>
        <path d="M60 232 Q100 230 ${f1(CX - RX * .707)} ${f1(CY + RY * .707)}" class="ci1d-spur" id="ci1dSpur"/>
        <ellipse cx="${CX}" cy="${CY}" rx="${RX}" ry="${RY}" class="ci1d-bed"/>${ties}
        <ellipse cx="${CX}" cy="${CY}" rx="${RX - 3}" ry="${RY - 2.5}" class="ci1d-rail"/><ellipse cx="${CX}" cy="${CY}" rx="${RX + 3}" ry="${RY + 2.5}" class="ci1d-rail"/>
        ${st(222, 66, "CHIPMAKERS", "Nvidia, AMD")}${st(330, 232, "AI LABS", "OpenAI, Anthropic")}${st(44, 140, "CLOUDS", "Oracle, neoclouds")}
        <g id="ci1dPax"></g><g id="ci1dTrain"></g>
        <g transform="translate(${CX} ${CY})" class="ci1d-mid"><text y="-6" text-anchor="middle" font-size="8" class="ci1d-k">PROMISED IN LOOPS</text><text y="12" text-anchor="middle" font-size="18" class="ci1d-big" id="ci1dBig">$1.4T</text><text y="23" text-anchor="middle" font-size="7.5" id="ci1dSub">14 deals since 2023</text></g>
        <g transform="translate(374 42)"><rect width="80" height="64" rx="6" class="ci1d-box"/><text x="40" y="13" text-anchor="middle" font-size="7.5" class="ci1d-k">FUEL: BORROWED</text>
          <rect x="10" y="20" width="60" height="7" rx="3.5" class="ci1d-gt"/><rect x="10" y="20" width="60" height="7" rx="3.5" class="ci1d-gf" id="ci1dFuel"/>
          <text x="40" y="40" text-anchor="middle" font-size="7.5">$650B debt</text><text x="40" y="50" text-anchor="middle" font-size="7.5">$300B equity</text><text x="40" y="60" text-anchor="middle" font-size="7.5" class="ci1d-warn" id="ci1dWarn">running on empty</text></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="then">2000: nobody boarding</button><button type="button" class="k-b" data-v="now">2026: passengers on board</button></div>
      <p class="cf1-say" id="ci1dSay"></p>
    </div>${capLS("Schematic. Railroad bonds: the thesis’s first take. Deals, debt and equity: the IMF’s count via the Congressional Research Service (Nov 2026). Lucent’s vendor loans around 2000. Anthropic’s revenue: the first nine months of 2026.", "IMF via CRS, Nov 2026; Anthropic, 2026.")}`; },
  init: fr => {
    const col = $(fr, ".ci1d"), say = $(fr, "#ci1dSay"), tg = $(fr, "#ci1dTrain"), pg = $(fr, "#ci1dPax"), fuel = $(fr, "#ci1dFuel"), glow = $(fr, "#ci1dGlow");
    const CX = 222, CY = 150, RX = 140, RY = 64, NC = 6, JA = Math.PI * .75;
    const TX = { now: ["$1.4T", "14 deals since 2023"], then: ["$8.1B", "Lucent’s vendor loans"] };
    const cars = [...Array(NC)].map((_, i) => { const g = S("g", { class: "ci1d-car" + (i === 0 ? " loco" : "") }, tg); S("rect", { x: -9, y: -4.5, width: 18, height: 9, rx: i === 0 ? 3.5 : 1.6 }, g); if (i) S("rect", { x: -6, y: -2, width: 12, height: 4, rx: 1, class: "load" }, g); else S("circle", { cx: 6, cy: 0, r: 1.8, class: "lamp" }, g); return { g, fill: .6 }; });
    let mode = "now", th = 0, v = .55, fl = 1, pax = [], acc = 0;
    K.tabs(fr, ".k-b", m => { mode = m; col.dataset.m = m; say.innerHTML = CIRC_SAY[m]; $(fr, "#ci1dBig").textContent = TX[m][0]; $(fr, "#ci1dSub").textContent = TX[m][1]; if (m === "then") { fl = 1; v = .55; cars.forEach(c => c.fill = .15); } else { fl = 1; v = .55; } }, "now");
    K.raf(fr, dt => {
      if (mode === "then") { fl = Math.max(0, fl - dt / 7000); v += (.55 * Math.sqrt(fl) - v) * Math.min(1, dt / 600); }
      else { fl = Math.min(1, fl + dt / 3000); v += (.55 - v) * Math.min(1, dt / 600); }
      fuel.style.transform = `scaleX(${fl.toFixed(3)})`;
      th += v * dt / 1000;
      cars.forEach((c, i) => { const a = th - i * .13, x = CX + RX * Math.cos(a), y = CY + RY * Math.sin(a), ang = Math.atan2(RY * Math.cos(a), -RX * Math.sin(a)) * 180 / Math.PI; c.g.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) rotate(${ang.toFixed(0)})`); if (i) { c.fill = Math.max(.12, c.fill - dt / 26000); c.g.style.setProperty("--f", c.fill.toFixed(2)); } });
      const near = ((th % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), atJ = Math.abs(near - JA) < .5;
      acc += dt; if (mode === "now" && acc > 260) { acc = 0; pax.push({ e: S("circle", { r: 1.6, class: "ci1d-px" }, pg), k: 0 }); }
      const spur = $(fr, "#ci1dSpur"), L = spur.getTotalLength();
      pax = pax.filter(p => { p.k += dt / 2200; const pt = spur.getPointAtLength(L * Math.min(1, p.k)); p.e.setAttribute("cx", f1(pt.x)); p.e.setAttribute("cy", f1(pt.y)); if (p.k >= 1) { if (atJ) { const c = cars[1 + Math.floor(rnd() * (NC - 1))]; c.fill = Math.min(1, c.fill + .2); p.e.remove(); return false; } p.k = 1; } return true; });
      if (pax.length > 18) { pax.shift().e.remove(); }
      glow.style.opacity = mode === "now" ? 1 : .25;
    });
  } };
A["circular-1e"] = { html: () => {
    const P = "M70 78 H340 V222 H70 Z";
    const led = (x, y, name, who, rot) => `<g class="ci1e-led" transform="translate(${x} ${y}) rotate(${rot})"><circle r="15" class="halo"/><path d="M-7 -7 L7 0 L-7 7 Z" class="d"/><path d="M7 -7 V7" class="k"/></g><text x="${x}" y="${y + (rot ? 0 : -22)}" dx="${rot ? 20 : 0}" text-anchor="${rot ? "start" : "middle"}" font-size="8.5" class="t-strong">${name}</text><text x="${x}" y="${y + (rot ? 10 : -13)}" dx="${rot ? 20 : 0}" text-anchor="${rot ? "start" : "middle"}" font-size="7">${who}</text>`;
    let pcb = ""; for (let x = 14; x < 460; x += 18) pcb += `<path d="M${x} 40 V262" class="ci1e-g"/>`; for (let y = 40; y < 262; y += 18) pcb += `<path d="M0 ${y} H460" class="ci1e-g"/>`;
    return `<div class="k-col ci1e" data-m="now">
      <svg viewBox="0 0 460 262" class="k-svg ci1e-svg" aria-label="Circular finance drawn as an electric circuit. Money is current running around a loop through three lights: chipmakers, AI labs and clouds. Borrowed money, $650 billion of debt and $300 billion of equity, is a capacitor. Paying customers are a generator. In 2026 the generator is connected, current keeps flowing, the lights stay bright and some current leaves through the exit to repay loans. In 2000 the switch was open: the capacitor ran down and the lights went dark.">
        ${pcb}
        <text x="14" y="18" font-size="13" class="t-strong">A loop needs a power source</text>
        <text x="14" y="33" font-size="10.5">Money is the current. Borrowed money only stores charge. Customers generate it.</text>
        <path d="${P}" class="ci1e-tr"/><path d="${P}" class="ci1e-cur" id="ci1eCur"/>
        ${led(150, 78, "CHIPMAKERS", "Nvidia, AMD", 0)}${led(262, 78, "AI LABS", "OpenAI, Anthropic", 0)}${led(340, 150, "CLOUDS", "Oracle, neoclouds", 90)}
        <g transform="translate(70 150)" class="ci1e-cap"><rect x="-14" y="-12" width="28" height="24" class="bg"/><path d="M-10 -3 H10 M-10 3 H10" class="pl"/><path d="M0 -12 V-3 M0 3 V12" class="ld"/></g>
        <text x="62" y="128" text-anchor="end" font-size="8.5" class="t-strong">BORROWED</text><text x="62" y="138" text-anchor="end" font-size="7">$650B debt</text><text x="62" y="147" text-anchor="end" font-size="7">$300B equity</text>
        <rect x="8" y="158" width="48" height="6" rx="3" class="ci1e-bt"/><rect x="8" y="158" width="48" height="6" rx="3" class="ci1e-bf" id="ci1eQ"/><text x="8" y="174" font-size="7" class="ci1e-sm">charge left</text>
        <g transform="translate(160 222)" class="ci1e-gen"><circle r="15" class="bg"/><path d="M-8 0 q4 -8 8 0 t8 0" class="w"/></g>
        <text x="160" y="250" text-anchor="middle" font-size="8.5" class="t-strong">PAYING CUSTOMERS</text><text x="160" y="259" text-anchor="middle" font-size="7" id="ci1eIn">Anthropic: $33.2B in nine months</text>
        <g class="ci1e-sw" id="ci1eSw"><circle cx="196" cy="222" r="2.4"/><circle cx="222" cy="222" r="2.4"/><path d="M196 222 L222 222" class="arm" id="ci1eArm"/></g>
        <rect x="192" y="214" width="34" height="16" class="ci1e-gap"/>
        <path d="M340 190 H392 V214" class="ci1e-tr"/><path d="M340 190 H392 V214" class="ci1e-cur ex" id="ci1eEx"/>
        <path d="M384 214 H400 M387 219 H397 M390 224 H394" class="ci1e-gnd"/><text x="404" y="186" font-size="8.5" class="t-strong">THE EXIT</text><text x="404" y="196" font-size="7" id="ci1eOut">loans repaid</text>
        <g transform="translate(406 92)" class="ci1e-amm"><circle r="26" class="bg"/><path d="M-20 4 A21 21 0 0 1 20 4" class="sc"/><path d="M0 4 L0 -16" class="nd" id="ci1eNd"/><circle r="2.4" class="hub"/><text y="17" text-anchor="middle" font-size="9" class="t-strong">A</text></g>
        <text x="406" y="132" text-anchor="middle" font-size="7.5" class="ci1e-k">CURRENT</text><text x="406" y="58" text-anchor="middle" font-size="7.5" class="ci1e-k" id="ci1eK">$1.4T PROMISED</text>
        <g id="ci1eE"></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="then">2000: switch open</button><button type="button" class="k-b" data-v="now">2026: customers connected</button></div>
      <p class="cf1-say" id="ci1eSay"></p>
    </div>${CIRC_CAP}`; },
  init: fr => {
    const col = $(fr, ".ci1e"), say = $(fr, "#ci1eSay"), eg = $(fr, "#ci1eE"), path = $(fr, "#ci1eCur"), L = path.getTotalLength(), q = $(fr, "#ci1eQ"), nd = $(fr, "#ci1eNd"), arm = $(fr, "#ci1eArm"), leds = $$(fr, ".ci1e-led");
    const TX = { now: ["Anthropic: $33.2B in nine months", "loans repaid", "$1.4T PROMISED"], then: ["the subscribers hadn’t arrived", "nothing to repay with", "LUCENT: $8.1B LENT"] };
    const els = [...Array(26)].map((_, i) => ({ e: S("circle", { r: 1.9, class: "ci1e-el" }, eg), d: i / 26 * L }));
    let mode = "now", I = 1, chg = 1;
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = CIRC_SAY[v]; ["#ci1eIn", "#ci1eOut", "#ci1eK"].forEach((s, i) => $(fr, s).textContent = TX[v][i]); if (v === "then") chg = 1; arm.setAttribute("d", v === "now" ? "M196 222 L222 222" : "M196 222 L218 208"); }, "now");
    K.raf(fr, dt => {
      if (mode === "then") { chg = Math.max(0, chg - dt / 6500); I += (chg - I) * Math.min(1, dt / 400); } else { chg = Math.min(1, chg + dt / 2500); I += (1 - I) * Math.min(1, dt / 400); }
      q.style.transform = `scaleX(${chg.toFixed(3)})`; col.style.setProperty("--i", I.toFixed(3));
      nd.setAttribute("transform", `rotate(${(-70 + 140 * I).toFixed(1)})`);
      els.forEach(o => { o.d = (o.d + dt / 1000 * 70 * I) % L; const p = path.getPointAtLength(o.d); o.e.setAttribute("cx", f1(p.x)); o.e.setAttribute("cy", f1(p.y)); o.e.style.opacity = (.15 + .85 * I).toFixed(2); });
      leds.forEach(l => l.style.setProperty("--i", I.toFixed(3)));
    });
  } };
const PAY_CAP = capLS("Robinhood’s Q3 2026 results. Vlad Tenev on Uncapped with Jack Altman, episode 33 (Nov 2025). Bill split and amounts are illustrative.", "Robinhood Q3 2026; Uncapped, Nov 2025.");
const PAY_SAY = {
  app: "<b>A trading app:</b> trades went free, so the app earns little from them, and the paycheck lands at a bank. The bank pays the rent and the card, and only what’s left over trickles across to invest. The app sees the end of the month, not the start.",
  pay: "<b>The primary account:</b> “We wanna be your primary and your secondary financial account,” Vlad Tenev said. Once the paycheck lands at Robinhood, the rent, the card, the savings and the investing all flow from there, and the money is Robinhood’s to lose. About 40% of Robinhood Banking’s 350,000+ customers have moved their direct deposit."
};
const PAY_BOX = `<g transform="translate(352 46)"><rect width="100" height="60" rx="6" class="pc1f-box"/><text x="50" y="13" text-anchor="middle" font-size="7.5" class="pc1f-k">ROBINHOOD BANKING</text>
  <text x="50" y="35" text-anchor="middle" font-size="19" class="pc1f-big">~$5B</text><text x="50" y="46" text-anchor="middle" font-size="7.5">350,000+ customers</text><text x="50" y="56" text-anchor="middle" font-size="7.5">~40% on direct deposit</text></g>`;
A["paycheck-1f"] = { html: () => {
    const BILLS = [["rent", 60], ["card", 118], ["savings", 176], ["investing", 234]];
    return `<div class="k-col pc1f" data-m="pay">
      <svg viewBox="0 0 460 262" class="k-svg pc1f-svg" aria-label="Payday drawn as plumbing. The paycheck flows from the employer through a valve, the direct-deposit switch, into the first tank it reaches. From that tank, pipes pay rent, the card, savings and investing. With a trading app, the valve points at a bank and only a trickle of leftovers reaches the app. As the primary account, the valve points at Robinhood and every pipe runs from its tank.">
        <text x="14" y="18" font-size="13" class="t-strong">Whoever the paycheck reaches first pays for everything after</text>
        <text x="14" y="33" font-size="10.5">Payday as plumbing. The valve is the direct-deposit switch.</text>
        <g class="pc1f-emp"><rect x="14" y="50" width="40" height="34" rx="2"/>${[0, 1, 2].map(i => [0, 1, 2].map(j => `<rect x="${19 + i * 12}" y="${55 + j * 9}" width="6" height="5" class="w"/>`).join("")).join("")}</g>
        <text x="34" y="96" text-anchor="middle" font-size="7.5" class="pc1f-k">EMPLOYER</text>
        <path d="M54 66 H186" class="pc1f-p"/><path d="M54 66 H186" class="pc1f-w on" id="pc1fMain"/>
        <path d="M200 80 V96 Q200 104 192 104 H106 Q98 104 98 112 V118" class="pc1f-p"/><path d="M200 80 V96 Q200 104 192 104 H106 Q98 104 98 112 V118" class="pc1f-w" id="pc1fToA"/>
        <path d="M214 66 H286 Q294 66 294 74 V118" class="pc1f-p"/><path d="M214 66 H286 Q294 66 294 74 V118" class="pc1f-w" id="pc1fToB"/>
        <g class="pc1f-valve"><circle cx="200" cy="66" r="14" class="b"/><g id="pc1fV"><path d="M200 66 L214 66 M200 66 L200 80" class="h"/></g><circle cx="200" cy="66" r="3" class="c"/></g>
        <text x="200" y="46" text-anchor="middle" font-size="7.5" class="pc1f-k c">DIRECT DEPOSIT</text>
        <g class="pc1f-tank a"><rect x="66" y="118" width="64" height="74" rx="6" class="gl"/><rect x="69" y="121" width="58" height="68" rx="4" class="wt" id="pc1fLA"/><text x="60" y="158" text-anchor="end" font-size="8.5" class="t-strong">YOUR</text><text x="60" y="168" text-anchor="end" font-size="8.5" class="t-strong">BANK</text></g>
        <g class="pc1f-tank b"><rect x="262" y="118" width="64" height="74" rx="6" class="gl"/><rect x="265" y="121" width="58" height="68" rx="4" class="wt" id="pc1fLB"/><text x="332" y="174" font-size="8.5" class="t-strong">ROBINHOOD</text></g>
        <path d="M130 170 H262" class="pc1f-p thin"/><path d="M130 170 H262" class="pc1f-w tr" id="pc1fTr"/><text x="196" y="164" text-anchor="middle" font-size="7" id="pc1fTrL">leftovers, if any</text>
        ${BILLS.map(([n, x], i) => `<g class="pc1f-bill" data-i="${i}"><path d="M98 192 V214 H${x} V226" class="pc1f-p bA"/><path d="M98 192 V214 H${x} V226" class="pc1f-w bA" id="pc1fBA${i}"/><path d="M294 192 V214 H${x} V226" class="pc1f-p bB"/><path d="M294 192 V214 H${x} V226" class="pc1f-w bB" id="pc1fBB${i}"/><rect x="${x - 20}" y="226" width="40" height="18" rx="3" class="cup"/><text x="${x}" y="239" text-anchor="middle" font-size="8">${n}</text></g>`).join("")}
        ${PAY_BOX}
        <g transform="translate(352 114)"><rect width="100" height="40" rx="6" class="pc1f-box"/><text x="50" y="13" text-anchor="middle" font-size="7.5" class="pc1f-k">EVERY ACCOUNT</text><text x="50" y="27" text-anchor="middle" font-size="11" class="t-strong">$396B</text><text x="50" y="36" text-anchor="middle" font-size="7.5">28.7M funded customers</text></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="app">A trading app</button><button type="button" class="k-b" data-v="pay">The primary account</button></div>
      <p class="cf1-say" id="pc1fSay"></p>
    </div>${PAY_CAP}`; },
  init: fr => {
    const col = $(fr, ".pc1f"), say = $(fr, "#pc1fSay"), V = $(fr, "#pc1fV"), LA = $(fr, "#pc1fLA"), LB = $(fr, "#pc1fLB");
    const on = (id, b) => $(fr, id).classList.toggle("on", b);
    let mode = "pay", t = 0, la = .2, lb = .6, ang = 0;
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = PAY_SAY[v]; t = 0; }, "pay");
    K.raf(fr, dt => {
      ang += ((mode === "pay" ? 0 : 90) - ang) * Math.min(1, dt / 300); V.setAttribute("transform", `rotate(${ang.toFixed(1)} 200 66)`);
      t = (t + dt) % 4200; const fill = t < 1200, pay = t >= 1200 && t < 3400;
      on("#pc1fMain", fill); on("#pc1fToA", fill && mode === "app"); on("#pc1fToB", fill && mode === "pay");
      const pA = mode === "app", k = dt / 1200;
      if (pA) { if (fill) la = Math.min(1, la + k * .8); if (pay) la = Math.max(.08, la - k * .32); lb += ((t > 3000 && t < 3800 ? .2 : lb) - lb) * .02; if (t > 3000 && t < 3800) lb = Math.min(.25, lb + k * .1); else lb = Math.max(.06, lb - k * .02); }
      else { if (fill) lb = Math.min(1, lb + k * .8); if (pay) lb = Math.max(.1, lb - k * .3); la = Math.max(.04, la - k * .2); }
      on("#pc1fTr", pA && t > 3000 && t < 3800);
      for (let i = 0; i < 4; i++) { on("#pc1fBA" + i, pA && pay && i < 3); on("#pc1fBB" + i, (!pA && pay) || (pA && i === 3 && t > 3400)); }
      const set = (el, l) => { const h = 68 * l; el.setAttribute("y", f1(121 + 68 - h)); el.setAttribute("height", f1(h)); };
      set(LA, la); set(LB, lb);
    });
  } };
A["paycheck-1g"] = { html: () => {
    const N = [["rent", 70, 132], ["card", 82, 212], ["savings", 330, 128], ["investing", 336, 206], ["retirement", 206, 246]];
    const heart = "M0 18 C-30 -2 -32 -26 -14 -30 C-5 -32 0 -24 0 -18 C0 -24 5 -32 14 -30 C32 -26 30 -2 0 18 Z";
    return `<div class="k-col pc1g" data-m="pay">
      <svg viewBox="0 0 460 262" class="k-svg pc1g-svg" aria-label="The paycheck drawn as a heartbeat. A monitor shows a spike every payday. Whoever holds the account is the heart: on every beat it pumps money out to rent, the card, savings, investing and retirement. With a trading app, the heart is your bank and only a faint pulse reaches investing at Robinhood. As the primary account, Robinhood is the heart and every vessel runs from it.">
        <defs><radialGradient id="pc1gG" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#3fd6c8" stop-opacity=".45"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient>
          <clipPath id="pc1gM"><rect x="14" y="42" width="330" height="40"/></clipPath></defs>
        <text x="14" y="18" font-size="13" class="t-strong">The paycheck is the heartbeat of your money</text>
        <text x="14" y="33" font-size="10.5">It lands every two weeks. Whoever holds it feels every beat.</text>
        <rect x="14" y="42" width="330" height="40" rx="5" class="pc1g-mon"/><g clip-path="url(#pc1gM)"><path id="pc1gEcg" class="pc1g-ecg"/></g><text x="20" y="53" font-size="7" class="pc1g-k">PAYDAYS</text>
        ${N.map(([n, x, y], i) => `<path d="M206 ${i === 4 ? 176 : 158} Q${f1((206 + x) / 2)} ${f1((158 + y) / 2 + (i % 2 ? 26 : -26))} ${x} ${y}" class="pc1g-v" id="pc1gV${i}"/>`).join("")}
        <circle cx="206" cy="158" r="58" fill="url(#pc1gG)" class="pc1g-glow" id="pc1gGlow"/>
        <g transform="translate(206 160)" id="pc1gH"><path d="${heart}" class="pc1g-heart" transform="scale(1.35)"/></g>
        <text x="206" y="157" text-anchor="middle" font-size="8.5" class="pc1g-who" id="pc1gWho">ROBINHOOD</text><text x="206" y="167" text-anchor="middle" font-size="6.5" class="pc1g-sm">primary account</text>
        ${N.map(([n, x, y], i) => `<g class="pc1g-n" data-i="${i}" transform="translate(${x} ${y})"><circle r="15" class="o"/><text y="3" text-anchor="middle" font-size="7.5">${n}</text><text y="${y > 220 ? -20 : 26}" text-anchor="middle" font-size="6.5" class="own">Robinhood</text></g>`).join("")}
        <g id="pc1gP"></g>
        ${PAY_BOX}
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="app">A trading app</button><button type="button" class="k-b" data-v="pay">The primary account</button></div>
      <p class="cf1-say" id="pc1gSay"></p>
    </div>${PAY_CAP}`; },
  init: fr => {
    const col = $(fr, ".pc1g"), say = $(fr, "#pc1gSay"), ecg = $(fr, "#pc1gEcg"), H = $(fr, "#pc1gH"), glow = $(fr, "#pc1gGlow"), who = $(fr, "#pc1gWho"), pg = $(fr, "#pc1gP");
    const V = [0, 1, 2, 3, 4].map(i => $(fr, "#pc1gV" + i)), nodes = $$(fr, ".pc1g-n");
    let mode = "pay", t = 0, off = 0, ps = [];
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = PAY_SAY[v]; who.textContent = v === "pay" ? "ROBINHOOD" : "YOUR BANK"; nodes.forEach((n, i) => n.classList.toggle("rh", v === "pay" || i === 3)); }, "pay");
    nodes.forEach(n => n.classList.add("rh"));
    K.raf(fr, dt => {
      off = (off + dt / 1000 * 60) % 110;
      let d = ""; for (let x = -110; x < 360; x += 110) { const b = 14 + x - off; d += `${x === -110 ? "M" : "L"}${f1(b)} 66 H${f1(b + 70)} L${f1(b + 74)} 60 L${f1(b + 78)} 66 L${f1(b + 81)} 70 L${f1(b + 85)} 46 L${f1(b + 89)} 78 L${f1(b + 92)} 66 H${f1(b + 110)}`; }
      ecg.setAttribute("d", d);
      t += dt; const beat = t > 1833; if (beat) { t = 0; ping(H, "beat"); ping(glow, "beat");
        V.forEach((v, i) => { const weak = mode === "app" && i !== 3 ? false : mode === "app" && i === 3; const n = mode === "app" ? (i === 3 ? 1 : 3) : 4; for (let k = 0; k < n; k++) ps.push({ v, L: v.getTotalLength(), k: -k * .12, e: S("circle", { r: weak ? 1.4 : 2.4, class: "pc1g-pk" + (mode === "pay" || i === 3 ? " rh" : "") + (weak ? " weak" : "") }, pg) }); }); }
      ps = ps.filter(p => { p.k += dt / 900; if (p.k < 0) { p.e.style.opacity = 0; return true; } const pt = p.v.getPointAtLength(p.L * Math.min(1, p.k)); p.e.setAttribute("cx", f1(pt.x)); p.e.setAttribute("cy", f1(pt.y)); p.e.style.opacity = (1 - Math.max(0, p.k - .7) / .3).toFixed(2); if (p.k >= 1) { p.e.remove(); return false; } return true; });
    });
  } };
A["paycheck-1h"] = { html: () => {
    const T = [["rent", 118], ["bills", 160], ["card", 202], ["savings", 244], ["investing", 290]];
    const ry = x => 96 + (x - 84) * .22;
    return `<div class="k-col pc1h" data-m="pay">
      <svg viewBox="0 0 460 262" class="k-svg pc1h-svg" aria-label="A coin sorter. On payday the paycheck pours in as coins, which roll down a rail and drop into tubes for rent, bills, the card, savings and investing. With a trading app, the machine belongs to your bank and only the leftover coins reach investing at Robinhood. As the primary account, the machine is Robinhood's and every tube is its product.">
        <text x="14" y="18" font-size="13" class="t-strong">The paycheck goes into one machine. It sorts everything else.</text>
        <text x="14" y="33" font-size="10.5">Whoever owns the machine touches every dollar on its way out.</text>
        <g class="pc1h-env" id="pc1hEnv"><rect x="40" y="46" width="34" height="22" rx="2"/><path d="M40 46 L57 58 L74 46"/><text x="36" y="60" text-anchor="end" font-size="7.5" class="pc1h-k">PAYCHECK</text></g>
        <path d="M66 74 L100 74 L92 92 L74 92 Z" class="pc1h-hop"/>
        <rect x="70" y="84" width="270" height="164" rx="10" class="pc1h-body"/>
        <path d="M84 ${ry(84)} L330 ${f1(ry(330))}" class="pc1h-rail"/>
        ${T.map(([n, x], i) => `<rect x="${x - 6}" y="${f1(ry(x) - 1)}" width="12" height="4" class="pc1h-hole"/><g class="pc1h-tube" data-i="${i}"><rect x="${x - 13}" y="${f1(ry(x) + 10)}" width="26" height="${f1(222 - ry(x) - 10)}" rx="4" class="g"/><rect x="${x - 11}" y="220" width="22" height="0" class="st" id="pc1hS${i}"/><text x="${x}" y="236" text-anchor="middle" font-size="7.5">${n}</text></g>`).join("")}
        <g class="pc1h-plate"><rect x="132" y="240" width="146" height="16" rx="3"/><text x="205" y="251.5" text-anchor="middle" font-size="8.5" id="pc1hOwn">ROBINHOOD</text></g>
        <g id="pc1hC"></g>
        ${PAY_BOX}
        <text x="354" y="128" font-size="8" class="pc1h-leg l1">● tubes your bank runs</text><text x="354" y="141" font-size="8" class="pc1h-leg l2">● tubes Robinhood runs</text>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="app">A trading app</button><button type="button" class="k-b" data-v="pay">The primary account</button></div>
      <p class="cf1-say" id="pc1hSay"></p>
    </div>${PAY_CAP}`; },
  init: fr => {
    const col = $(fr, ".pc1h"), say = $(fr, "#pc1hSay"), cg = $(fr, "#pc1hC"), own = $(fr, "#pc1hOwn"), env = $(fr, "#pc1hEnv"), tubes = $$(fr, ".pc1h-tube");
    const TX = [118, 160, 202, 244, 290], ry = x => 96 + (x - 84) * .22, ST = [0, 1, 2, 3, 4].map(i => $(fr, "#pc1hS" + i)), W = [.34, .2, .2, .16, .1];
    let mode = "pay", coins = [], acc = 0, burst = 0, h = [0, 0, 0, 0, 0], t = 0;
    const setOwn = () => tubes.forEach((g, i) => g.classList.toggle("rh", mode === "pay" || i === 4));
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = PAY_SAY[v]; own.textContent = v === "pay" ? "ROBINHOOD" : "YOUR BANK"; h = [0, 0, 0, 0, 0]; setOwn(); }, "pay");
    setOwn();
    K.raf(fr, dt => {
      t += dt; if (t > 3600) { t = 0; burst = 30; ping(env, "go"); }
      acc += dt; if (burst > 0 && acc > 70) { acc = 0; burst--; let u = rnd(), tgt = 0; for (let i = 0; i < 5; i++) { if (u < W[i]) { tgt = i; break; } u -= W[i]; tgt = i; }
        if (mode === "app" && tgt === 4 && rnd() < .5) tgt = 3;
        coins.push({ e: S("circle", { r: 3.2 + (4 - tgt) * .3, class: "pc1h-coin" }, cg), x: 84, st: "roll", tgt, vy: 0 }); }
      coins = coins.filter(c => {
        if (c.st === "roll") { c.x += dt / 1000 * 95; c.y = ry(c.x) - 4; if (c.x >= TX[c.tgt]) { c.st = "drop"; c.x = TX[c.tgt]; } }
        else { c.vy += dt / 1000 * 420; c.y += c.vy * dt / 1000; const top = 220 - h[c.tgt]; if (c.y >= top - 3) { h[c.tgt] = Math.min(96, h[c.tgt] + 4.2); c.e.remove(); return false; } }
        c.e.setAttribute("cx", f1(c.x)); c.e.setAttribute("cy", f1(c.y)); c.e.classList.toggle("rh", mode === "pay" || c.tgt === 4); return true;
      });
      h = h.map(v => Math.max(0, v - dt / 1000 * 4));
      ST.forEach((s, i) => { s.setAttribute("y", f1(220 - h[i])); s.setAttribute("height", f1(h[i])); });
    });
  } };
const AG_CAP = capLS("Schematic. Definition: Anthropic, “Building effective agents” (December 2024); the body follows its guide to harnesses for long-running agents (November 2025). Payment mandates: Google’s AP2.", "Anthropic, 2024–2025; Google AP2.");
A["agent-1c"] = { html: () => {
    const tip = "M196 96 L204 72 L214 58 L222 48 L232 58 L241 68 L252 96 Z";
    const body = "M150 96 L120 136 L98 186 L88 240 L96 296 L122 344 L170 378 L250 386 L320 362 L358 316 L372 262 L362 200 L334 146 L296 110 L262 96 Z";
    const r = K.rng(5); let stars = ""; for (let i = 0; i < 30; i++) stars += `<circle cx="${f1(r() * 460)}" cy="${f1(40 + r() * 50)}" r="${f1(.4 + r() * .6)}" class="oo1b-star"/>`;
    const L = [[150, "TOOLS", "search, browse, run code"], [196, "MEMORY", "progress notes, git, a checklist"], [242, "PERMISSIONS", "what it may touch"], [288, "PAYMENTS", "a signed mandate to buy"], [334, "THE LOOP", "decide, act, check, repeat"]];
    return `<div class="k-col ag1c" data-m="top">
      <svg viewBox="0 0 460 262" class="k-svg ag1c-svg" aria-label="An iceberg at night. Above the waterline is the small tip you talk to: the model, which decides. Below is the much larger mass that lets it act: tools to search, browse and run code; memory built from progress notes, git and a checklist; permissions for what it may touch; payments through a signed mandate to buy; and the loop that ties them together.">
        <defs><linearGradient id="ag1cW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c2a40"/><stop offset="1" stop-color="#040a14"/></linearGradient>
          <linearGradient id="ag1cI" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8de8df" stop-opacity=".45"/><stop offset="1" stop-color="#1d5f63" stop-opacity=".25"/></linearGradient>
          <clipPath id="ag1cB"><path d="${body}"/></clipPath><clipPath id="ag1cV"><rect width="460" height="262"/></clipPath></defs>
        <g clip-path="url(#ag1cV)"><g id="ag1cScene">
          <rect x="0" y="0" width="460" height="96" fill="#07101d"/>${stars}
          <rect x="0" y="96" width="460" height="340" fill="url(#ag1cW)"/>
          ${[120, 210, 300].map(x => `<path d="M${x} 96 L${x - 40} 430 H${x + 30} Z" class="ag1c-ray"/>`).join("")}
          <path d="${body}" fill="url(#ag1cI)" class="ag1c-body"/>
          <g clip-path="url(#ag1cB)">${L.map(([y], i) => `<rect x="60" y="${y - 22}" width="340" height="44" class="ag1c-band" data-i="${i}"/>`).join("")}</g>
          ${L.map(([y, a, b], i) => `<g class="ag1c-lb" data-i="${i}"><text x="228" y="${y - 2}" text-anchor="middle" font-size="10" class="t-strong">${a}</text><text x="228" y="${y + 10}" text-anchor="middle" font-size="8">${b}</text></g>`).join("")}
          <rect x="0" y="99" width="460" height="340" class="ag1c-murk" id="ag1cMurk"/>
          <path d="${tip}" class="ag1c-tip"/><circle cx="222" cy="72" r="10" class="ag1c-brain"/>
          <path id="ag1cWave" class="ag1c-wave"/>
          <g class="ag1c-chat"><rect x="18" y="52" width="140" height="17" rx="8" class="q"/><text x="88" y="63.5" text-anchor="middle" font-size="7.5">“What should I pack for camping?”</text>
            <rect x="262" y="46" width="118" height="17" rx="8" class="a"/><text x="321" y="57.5" text-anchor="middle" font-size="7.5">“A tent, a stove and fuel.”</text></g>
          <text x="262" y="78" font-size="9" class="t-strong">THE MODEL</text><text x="262" y="88" font-size="7.5">the tip: it decides</text>
          <g id="ag1cBub"></g>
        </g></g>
        <rect x="0" y="0" width="460" height="38" fill="#07101d" opacity=".85"/>
        <text x="14" y="18" font-size="13" class="t-strong">The model is the tip. The harness is everything below.</text>
        <text x="14" y="33" font-size="10.5">Even Anthropic’s guide to long-running agents is mostly about the body.</text>
        <g transform="translate(412 60)" class="ag1c-depth"><rect x="-3" y="0" width="6" height="170" rx="3" class="t"/><circle cy="0" r="5" class="d" id="ag1cD"/><text x="0" y="186" text-anchor="middle" font-size="7.5" class="ag1c-k" id="ag1cDl">SURFACE</text></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="top">What you talk to</button><button type="button" class="k-b" data-v="deep">What it takes to act</button></div>
      <p class="cf1-say" id="ag1cSay"></p>
    </div>${AG_CAP}`; },
  init: fr => {
    const col = $(fr, ".ag1c"), say = $(fr, "#ag1cSay"), sc = $(fr, "#ag1cScene"), wave = $(fr, "#ag1cWave"), bub = $(fr, "#ag1cBub"), D = $(fr, "#ag1cD"), Dl = $(fr, "#ag1cDl"), bands = $$(fr, ".ag1c-band"), labs = $$(fr, ".ag1c-lb");
    const SAY = {
      top: "<b>What you talk to:</b> the model, the part above the water. Ask any frontier model what to pack for a camping trip and you’ll get a good list. Buying the gear is the hard part, and that happens below the waterline.",
      deep: "<b>What it takes to act:</b> the harness. Tools to search, browse and run code; memory, which Anthropic’s guide builds from progress notes, git and a checklist so each session knows what the last one did; permissions for what it may touch; and payments, like Google’s AP2 mandates, so it can buy what you approved."
    };
    let mode = "top", k = 0, t = 0, bs = [], acc = 0;
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = SAY[v]; }, "top");
    K.raf(fr, (dt, now) => {
      k += ((mode === "deep" ? 1 : 0) - k) * Math.min(1, dt / 700);
      sc.setAttribute("transform", `translate(0 ${f1(-98 * E.io(k))})`);
      D.setAttribute("cy", f1(170 * k)); Dl.textContent = k > .5 ? "BELOW" : "SURFACE";
      let d = "M0 96"; for (let x = 0; x <= 460; x += 10) d += ` L${x} ${f1(96 + 1.6 * Math.sin(x / 22 + now / 500))}`; wave.setAttribute("d", d);
      t += dt; const act = Math.floor(t / 900) % 5;
      bands.forEach((b, i) => b.classList.toggle("on", mode === "deep" && i === act)); labs.forEach((b, i) => b.classList.toggle("on", mode === "deep" && i === act));
      acc += dt; if (acc > 300) { acc = 0; bs.push({ e: S("circle", { r: f1(.8 + rnd() * 1.6), class: "ag1c-bb" }, bub), x: 60 + rnd() * 340, y: 430, v: 14 + rnd() * 20 }); }
      bs = bs.filter(b => { b.y -= b.v * dt / 1000; b.e.setAttribute("cx", f1(b.x + 3 * Math.sin(b.y / 12))); b.e.setAttribute("cy", f1(b.y)); if (b.y < 100) { b.e.remove(); return false; } return true; });
    });
  } };
A["agent-1d"] = { html: () => {
    const r = K.rng(21); let net = "", nodes = [];
    for (let i = 0; i < 14; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 16; nodes.push([150 + d * Math.cos(a), 88 + d * 1.2 * Math.sin(a)]); }
    nodes.forEach((p, i) => { const q = nodes[(i * 5 + 3) % 14]; net += `<path d="M${f1(p[0])} ${f1(p[1])} L${f1(q[0])} ${f1(q[1])}" class="ag1b-syn"/>`; }); nodes.forEach(p => net += `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="1.5" class="ag1b-neu"/>`);
    const lab = (x, y, a, t1, t2) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="9" class="t-strong">${t1}</text><text x="${x}" y="${y + 10}" text-anchor="${a}" font-size="7.5">${t2}</text>`;
    return `<div class="k-col ag1d" data-m="body">
      <svg viewBox="0 0 460 262" class="k-svg ag1d-svg" aria-label="An octopus. Its head holds the brain, the model, which decides. Its arms are the harness, each reaching a different part of the world: one types in a terminal for tools, one writes in a notebook for memory, one shows a badge at a gate for permissions, and one taps a card reader for payments. With the arms curled up, the brain can only think.">
        <defs><radialGradient id="ag1dG" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#8de8df" stop-opacity=".6"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient></defs>
        <text x="14" y="18" font-size="13" class="t-strong">One brain, many arms</text>
        <text x="14" y="33" font-size="10.5">The model decides. Each arm of the harness reaches a different part of the world.</text>
        <g class="ag1d-term" id="ag1dT0"><rect x="312" y="50" width="84" height="48" rx="4"/><rect x="312" y="50" width="84" height="9" rx="4" class="bar"/><g id="ag1dTl"></g></g>${lab(354, 112, "middle", "TOOLS", "search, browse, run code")}
        <g class="ag1d-book" id="ag1dT1"><rect x="332" y="134" width="60" height="44" rx="3"/><path d="M362 134 V178" class="sp"/><g id="ag1dBl"></g></g>${lab(362, 192, "middle", "MEMORY", "notes, git, a checklist")}
        <g class="ag1d-card" id="ag1dT2"><rect x="244" y="200" width="40" height="44" rx="5"/><rect x="250" y="206" width="28" height="12" rx="1.5" class="scr"/><text x="264" y="215" text-anchor="middle" font-size="6" id="ag1dCs">ready</text></g>${lab(292, 230, "start", "PAYMENTS", "a mandate to buy")}
        <g class="ag1d-gate" id="ag1dT3"><rect x="40" y="196" width="40" height="46" rx="3"/><path d="M52 214 v-6 a8 8 0 0 1 16 0 v6" class="sh" id="ag1dSh"/><rect x="49" y="213" width="22" height="16" rx="2" class="lk"/></g>${lab(60, 256, "middle", "PERMISSIONS", "")}<text x="88" y="226" font-size="7.5">what it may touch</text>
        <g id="ag1dArms"></g>
        <path d="M118 108 Q114 56 150 50 Q186 56 182 108 Q182 130 150 134 Q118 130 118 108 Z" class="ag1d-head"/>
        <circle cx="150" cy="88" r="24" fill="url(#ag1dG)" class="ag1b-glow"/>${net}
        <ellipse cx="138" cy="114" rx="4" ry="5" class="ag1d-eye"/><ellipse cx="162" cy="114" rx="4" ry="5" class="ag1d-eye"/>
        ${lab(194, 62, "start", "MODEL", "the brain")}
        <g id="ag1dTh"></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="brain">Arms curled: brain only</button><button type="button" class="k-b" data-v="body">Arms out: brain with a body</button></div>
      <p class="cf1-say" id="ag1dSay"></p>
    </div>${AG_CAP}`; },
  init: fr => {
    const col = $(fr, ".ag1d"), say = $(fr, "#ag1dSay"), ag = $(fr, "#ag1dArms"), tl = $(fr, "#ag1dTl"), bl = $(fr, "#ag1dBl"), cs = $(fr, "#ag1dCs"), sh = $(fr, "#ag1dSh"), th = $(fr, "#ag1dTh"), T = [0, 1, 2, 3].map(i => $(fr, "#ag1dT" + i));
    const ENDS = [[312, 82], [332, 150], [250, 212], [80, 214]], BASE = [138, 146, 154, 162];
    const arms = ENDS.map((e, i) => { const g = S("g", { class: "ag1d-arm" }, ag); const o = S("path", { class: "o" }, g), n = S("path", { class: "n" }, g); const su = [...Array(8)].map(() => S("circle", { r: 1.6, class: "su" }, g)); return { o, n, su, i }; });
    const SAY = {
      brain: "<b>Arms curled:</b> the brain alone. Ask any frontier model what to pack for a camping trip and you’ll get a good list, but it can’t open a terminal, remember last week, pass a gate or pay for anything.",
      body: "<b>Arms out:</b> Anthropic calls agents “systems where LLMs dynamically direct their own processes and tool usage.” One brain decides; the harness reaches the world through tools, memory, permissions and payments, and brings the results back."
    };
    const LINES = ["$ search campsites", "$ npm test ✓", "$ open tide chart"], NOTES = ["likes site 14", "packed: tent ✓", "next: buy fuel"];
    let mode = "body", k = 1, sig = null, idx = 0, wait = 400, thinks = [], acc = 0, tn = 0, bn = 0;
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = SAY[v]; sig = null; }, "body");
    K.raf(fr, (dt, now) => {
      k += ((mode === "body" ? 1 : 0) - k) * Math.min(1, dt / 600);
      arms.forEach(a => {
        const bx = BASE[a.i], by = 130, [ex0, ey0] = [bx + (a.i - 1.5) * 16, 166], [ex1, ey1] = ENDS[a.i], e = E.io(k);
        const ex = ex0 + (ex1 - ex0) * e, ey = ey0 + (ey1 - ey0) * e, w = 9 * Math.sin(now / 520 + a.i * 1.7);
        const c1x = bx + (ex - bx) * .15 + w, c1y = by + 46 - 20 * e, c2x = ex - (ex - bx) * .35 - w * .6, c2y = ey + 30 * (1 - e) + w * .5;
        const d = `M${bx} ${by} C${f1(c1x)} ${f1(c1y)} ${f1(c2x)} ${f1(c2y)} ${f1(ex)} ${f1(ey)}`; a.o.setAttribute("d", d); a.n.setAttribute("d", d);
        const L = a.o.getTotalLength(); a.su.forEach((s, j) => { const p = a.o.getPointAtLength(L * (.18 + j * .1)); s.setAttribute("cx", f1(p.x)); s.setAttribute("cy", f1(p.y)); s.classList.toggle("lit", !!sig && sig.i === a.i && Math.abs(sig.k - (.18 + j * .1)) < .08); });
      });
      if (mode === "body" && k > .9) {
        if (!sig) { wait -= dt; if (wait <= 0) { sig = { i: idx++ % 4, k: 0 }; } }
        else { sig.k += dt / 700; if (sig.k >= 1) { const i = sig.i; ping(T[i], "hit");
          if (i === 0) { const tx = S("text", { x: 318, y: 70 + (tn % 3) * 9, "font-size": 6.5, class: "ag1d-ln" }, tl); tx.textContent = LINES[tn % 3]; if (tl.childNodes.length > 3) tl.firstChild.remove(); [...tl.childNodes].forEach((c, j) => c.setAttribute("y", 70 + j * 9)); tn++; }
          if (i === 1) { const tx = S("text", { x: 336, y: 146, "font-size": 6, class: "ag1d-ln" }, bl); tx.textContent = NOTES[bn % 3]; if (bl.childNodes.length > 3) bl.firstChild.remove(); [...bl.childNodes].forEach((c, j) => c.setAttribute("y", 146 + j * 9)); bn++; }
          if (i === 2) { cs.textContent = "approved ✓"; setTimeout(() => cs.textContent = "ready", 900); }
          if (i === 3) { sh.classList.add("open"); setTimeout(() => sh.classList.remove("open"), 900); }
          sig = null; wait = 350; } }
      }
      acc += dt; if (mode === "brain" && acc > 1400) { acc = 0; const s = ["book site 14?", "need stakes", "buy fuel Friday", "email the group"][idx++ % 4], g = S("g", { class: "ag1b-th" }, th); const w = s.length * 4.3 + 12; S("rect", { x: -w / 2, y: -9, width: w, height: 13, rx: 6.5 }, g); const tx = S("text", { x: 0, y: 0, "text-anchor": "middle", "font-size": 7.5 }, g); tx.textContent = s; thinks.push({ e: g, x: 66, t: 0 }); if (thinks.length > 3) { thinks[0].e.remove(); thinks.shift(); } }
      thinks.forEach((o, i) => o.y = 76 + (i - thinks.length + 1) * 17 + 34);
      thinks = thinks.filter(o => { o.t += dt / 5600; o.e.setAttribute("transform", `translate(${f1(o.x)} ${f1(o.y)})`); o.e.style.opacity = Math.min(1, (1 - o.t) * 2).toFixed(2); if (o.t >= 1 || mode !== "brain") { o.e.remove(); return false; } return true; });
    });
  } };
A["agent-1e"] = { html: () => {
    const r = K.rng(33); let net = "", nodes = [];
    for (let i = 0; i < 14; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 14; nodes.push([196 + d * Math.cos(a), 118 + d * Math.sin(a)]); }
    nodes.forEach((p, i) => { const q = nodes[(i * 5 + 3) % 14]; net += `<path d="M${f1(p[0])} ${f1(p[1])} L${f1(q[0])} ${f1(q[1])}" class="ag1b-syn"/>`; }); nodes.forEach(p => net += `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="1.5" class="ag1b-neu"/>`);
    const TASK = [["found a campsite", "tools"], ["saved what you liked", "memory"], ["checked it may book", "permissions"], ["bought fuel, with your OK", "payments"]];
    return `<div class="k-col ag1e" data-m="body">
      <svg viewBox="0 0 460 262" class="k-svg ag1e-svg" aria-label="A brain in a glass jar on a lab bench: the model. Alone, it can only talk. Give it a body and the parts lock on one by one: arms that use tools, a pack that holds memory, a badge for permissions and a card for payments. Then the task list starts ticking: found a campsite, saved what you liked, checked it may book, bought fuel with your OK.">
        <defs><radialGradient id="ag1eG" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#8de8df" stop-opacity=".55"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient></defs>
        <text x="14" y="18" font-size="13" class="t-strong">A brain in a jar can only talk</text>
        <text x="14" y="33" font-size="10.5">The model is the brain. Bolt on the harness and it can act.</text>
        <path d="M14 240 H300" class="ag1e-bench"/>
        <g class="ag1e-p" data-p="legs"><rect x="182" y="198" width="11" height="40" rx="3"/><rect x="199" y="198" width="11" height="40" rx="3"/><rect x="178" y="234" width="17" height="5" rx="2"/><rect x="197" y="234" width="17" height="5" rx="2"/></g>
        <g class="ag1e-p" data-p="torso"><rect x="174" y="152" width="44" height="48" rx="6"/><g class="part" data-k="2"><rect x="189" y="160" width="14" height="16" rx="2" class="badge"/><circle cx="196" cy="166" r="2.4" class="badge-i"/></g></g>
        <g class="ag1e-p" data-p="pack"><g class="part" data-k="1"><rect x="150" y="150" width="20" height="34" rx="3" class="pack"/><path d="M154 158 h12 M154 164 h12 M154 170 h8" class="lines"/></g></g>
        <g class="ag1e-p" data-p="armL"><path d="M176 160 L156 188 L150 206" class="arm"/><g class="part" data-k="0"><circle cx="150" cy="210" r="7" class="tool"/><path d="M146 210 h8 M150 206 v8" class="tool-i"/></g></g>
        <g class="ag1e-p" data-p="armR"><path d="M216 160 L236 188 L242 206" class="arm"/><g class="part" data-k="3"><rect x="234" y="204" width="18" height="12" rx="2" class="card"/><path d="M234 208 h18" class="card-i"/></g></g>
        <g class="ag1e-jar"><rect x="172" y="92" width="48" height="58" rx="10" class="gl"/><rect x="168" y="86" width="56" height="8" rx="3" class="lid"/><circle cx="196" cy="120" r="22" fill="url(#ag1eG)" class="ag1b-glow"/>${net}<path d="M178 100 v40" class="hl"/></g>
        <g id="ag1eSay2" class="ag1e-bub"><rect x="40" y="70" width="118" height="30" rx="8"/><path d="M150 100 l12 8 l-2 -10" class="tail"/><text x="99" y="83" text-anchor="middle" font-size="7.5">“You’ll need a tent,</text><text x="99" y="93" text-anchor="middle" font-size="7.5">a stove and fuel.”</text></g>
        <g class="ag1e-labs">
          <text x="132" y="214" text-anchor="end" font-size="8.5" class="t-strong">TOOLS</text><text x="132" y="223" text-anchor="end" font-size="7">search, browse, run code</text>
          <text x="140" y="148" text-anchor="end" font-size="8.5" class="t-strong">MEMORY</text><text x="140" y="157" text-anchor="end" font-size="7">notes, git, a checklist</text>
          <text x="226" y="150" font-size="8.5" class="t-strong">PERMISSIONS</text><text x="226" y="159" font-size="7">what it may touch</text>
          <text x="258" y="214" font-size="8.5" class="t-strong">PAYMENTS</text><text x="258" y="223" font-size="7">a mandate to buy</text></g>
        <text x="236" y="108" font-size="9" class="t-strong">MODEL</text><text x="236" y="118" font-size="7.5">the brain in the jar</text>
        <g transform="translate(316 50)"><rect width="136" height="122" rx="7" class="ag1b-log"/><text x="10" y="15" font-size="8" class="ag1b-k">TASK: A CAMPING TRIP</text>
          ${TASK.map(([a, b], i) => `<g class="ag1e-t" data-i="${i}" transform="translate(10 ${34 + i * 22})"><rect x="0" y="-8" width="10" height="10" rx="2" class="bx"/><path d="M2 -3 l3 3 l5 -7" class="ck"/><text x="16" y="0" font-size="8">${a}</text><text x="16" y="9" font-size="6.5" class="by">${b}</text></g>`).join("")}</g>
        <text x="384" y="190" text-anchor="middle" font-size="8" class="ag1e-st" id="ag1eSt">no hands: nothing ticks</text>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="jar">Brain in a jar</button><button type="button" class="k-b" data-v="body">Give it a body</button></div>
      <p class="cf1-say" id="ag1eSay"></p>
    </div>${AG_CAP}`; },
  init: fr => {
    const col = $(fr, ".ag1e"), say = $(fr, "#ag1eSay"), parts = $$(fr, ".ag1e-p"), tasks = $$(fr, ".ag1e-t"), st = $(fr, "#ag1eSt"), pk = $$(fr, ".ag1e-p .part");
    const OFF = { legs: [0, 90], torso: [-260, 0], pack: [-200, -60], armL: [-160, 90], armR: [280, 40] }, ORDER = ["legs", "torso", "pack", "armL", "armR"];
    const SAY = {
      jar: "<b>Brain in a jar:</b> ask any frontier model what to pack for a camping trip and you’ll get a good list. Buying it is the hard part: OpenAI launched in-chat checkout in September 2025 and retired it in March 2026. Without a body, nothing on the list gets done.",
      body: "<b>Give it a body:</b> Anthropic defines agents as “systems where LLMs dynamically direct their own processes and tool usage.” The model stays the brain. The harness bolts on tools, memory, permissions and payments, and the task list starts ticking."
    };
    let mode = "body", k = 1, t = 0, done = 0;
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = SAY[v]; t = 0; done = 0; tasks.forEach(x => x.classList.remove("on")); st.textContent = v === "jar" ? "no hands: nothing ticks" : ""; if (v === "body") k = 0; }, "body");
    K.raf(fr, dt => {
      k = mode === "body" ? Math.min(1, k + dt / 2200) : Math.max(0, k - dt / 600);
      parts.forEach(p => { const n = ORDER.indexOf(p.dataset.p), e = E.out(cl((k * 1.6 - n * .15) / .6)), [dx, dy] = OFF[p.dataset.p]; p.setAttribute("transform", `translate(${f1(dx * (1 - e))} ${f1(dy * (1 - e))})`); p.style.opacity = e.toFixed(2); });
      if (mode === "body" && k >= 1) { t += dt; if (t > 1200) { t = 0; if (done >= 4) { done = 0; tasks.forEach(x => x.classList.remove("on")); } else { tasks[done].classList.add("on"); ping(pk.find(p => +p.dataset.k === done), "hit"); done++; } } }
    });
  } };
})();
(() => { const A = window.AX, { S, $, $$, tween, ping, E, capLS } = KX; const f1 = v => (+v).toFixed(1); const rnd = K.rng(91); const cl = v => Math.max(0, Math.min(1, v));
const PE = [
  ["1974", 100, "$100s", "by phone, to a broker", "<b>Before May 1, 1975:</b> commissions are fixed by the exchange, as they have been for 183 years. A retail trade can run a few hundred dollars."],
  ["1975", 70, "$70.00", "by phone, discounter", "<b>After May Day 1975:</b> rates go free, and discounters like Schwab charge about $70 a trade."],
  ["1995", 40, "$40.00", "online, over dial-up", "<b>1995:</b> the average minimum online commission is about $40."],
  ["1998", 20, "$20.00", "online, price war", "<b>1998:</b> online competition halves it, to about $20."],
  ["2005", 17.5, "$17.50", "in a browser", "<b>2005:</b> the average online trade is $17.50."],
  ["2013", 8.5, "$7–10", "in a browser", "<b>2013:</b> still $7 to $10 a trade when Robinhood starts. Its app launches at $0 in 2015."],
  ["2019", 4.95, "$4.95", "in an app", "<b>Mid-2019:</b> about $4.95 at the big online brokers."],
  ["Today", 0, "$0.00", "in an app, any time", "<b>October 2019 on:</b> Schwab goes to $0, and TD Ameritrade and E*Trade follow within a day. With trades free, the prize is the paycheck: “We wanna be your primary and your secondary financial account,” Vlad Tenev said. Robinhood Banking now holds nearly $5 billion, about 40% of its customers on direct deposit, and 29% of Robinhood’s revenue is interest on what customers keep."]
];
const PCAP = capLS("One retail stock trade: Fortune (1975, 1990s, 2019), AAII averages (1995–2005), Vlad Tenev on Uncapped (2013). Today: Robinhood, Schwab and Fidelity fee pages; Robinhood’s Q3 2026 results. The well is a metaphor.", "Fortune; AAII; Robinhood Q3 2026; Uncapped.");
const PBOX = (x, y) => `<g transform="translate(${x} ${y})"><rect width="100" height="58" rx="6" class="pc1f-box"/><text x="50" y="13" text-anchor="middle" font-size="7.5" class="pc1f-k">ROBINHOOD BANKING</text><text x="50" y="34" text-anchor="middle" font-size="18" class="pc1f-big">~$5B</text><text x="50" y="44" text-anchor="middle" font-size="7.5">350,000+ customers</text><text x="50" y="53" text-anchor="middle" font-size="7.5">~40% on direct deposit</text></g>`;
const TICKS = (y, x0, dx, id) => `<path d="M${x0} ${y} H${x0 + dx * 7}" class="pcx-tl"/><g id="${id}">${PE.map((e, i) => `<g class="pcx-tk" data-i="${i}" transform="translate(${x0 + i * dx} ${y})"><circle r="4.5" class="c"/><text y="15" text-anchor="middle" font-size="7.5">${e[0]}</text><rect x="-${dx / 2}" y="-10" width="${dx}" height="30" class="hit"/></g>`).join("")}</g>`;
const mesh = (g, cx, cy, sx, sy, nu, nv) => { const L = []; for (let v = -nv; v <= nv; v++) L.push(S("path", { class: "pc1e-ln" + (v === 0 ? " c" : "") }, g)); for (let u = -nu; u <= nu; u++) L.push(S("path", { class: "pc1e-ln" + (u === 0 ? " c" : "") }, g));
  const P = (u, v, dep) => [cx + u * sx + v * 3.5, cy + v * sy + dep(u, v)];
  return { P, draw(dep) { let k = 0; for (let v = -nv; v <= nv; v++, k++) { let d = ""; for (let u = -nu; u <= nu; u += .5) { const [x, y] = P(u, v, dep); d += (u === -nu ? "M" : "L") + f1(x) + " " + f1(y); } L[k].setAttribute("d", d); } for (let u = -nu; u <= nu; u++, k++) { let d = ""; for (let v = -nv; v <= nv; v += .5) { const [x, y] = P(u, v, dep); d += (v === -nv ? "M" : "L") + f1(x) + " " + f1(y); } L[k].setAttribute("d", d); } } };
};
const stepper = (fr, sel, onSet, ms = 1500) => {
  let e = 0, auto = true, t = 0; const tks = $$(fr, sel);
  const set = i => { e = i; tks.forEach((k, j) => { k.classList.toggle("on", j === i); k.classList.toggle("past", j < i); }); onSet(i); };
  tks.forEach(k => k.addEventListener("click", () => { auto = false; set(+k.dataset.i); }));
  set(7);
  K.onEnter(fr, () => { auto = !K.paused(); t = 0; set(auto ? 0 : 7); });
  return { tick(dt) { if (!auto) return; t += dt; if (t > ms && e < 7) { t = 0; set(e + 1); } }, get e() { return e; } };
};
const ORB = ["card", "savings", "investing", "retirement"];
const orbiters = (g) => ORB.map((n, i) => { const o = S("g", { class: "pc1e-ob" }, g); S("circle", { r: 6 }, o); const t = S("text", { y: -9, "text-anchor": "middle", "font-size": 7.5 }, o); t.textContent = n; return { g: o, i }; });
A["paycheck-1i"] = { html: () => `<div class="k-col pc1i">
      <svg viewBox="0 0 460 262" class="k-svg pc1i-svg" aria-label="Fifty years of one stock trade, and a stretchy grid like space-time. From 1974 to 2019 the commission, $100s falling to $4.95, sits in a shallow dip at the center. Today the trade is free, the paycheck lands by direct deposit in its place, the dip deepens and the card, savings, investing and retirement fall into orbit around it.">
        <text x="14" y="18" font-size="13" class="t-strong">Trades went free. The center of gravity moved.</text>
        <text x="14" y="33" font-size="10.5">Fifty years of one stock trade, and what sits at the center of your money now.</text>
        <text x="14" y="62" font-size="8" class="pc1f-k">ONE STOCK TRADE</text>
        <text x="14" y="92" font-size="30" class="pcx-yr" id="pc1iY">2019</text><text x="14" y="116" font-size="22" class="pcx-px" id="pc1iP">$4.95</text><text x="14" y="130" font-size="8" id="pc1iV">in an app</text>
        <g id="pc1iM"></g><ellipse cx="270" cy="160" rx="26" ry="10" fill="url(#pc1iGr)" id="pc1iGl"/>
        <defs><radialGradient id="pc1iGr" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#3fd6c8" stop-opacity=".6"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient></defs>
        <g id="pc1iO"></g>
        <g id="pc1iCoin" class="pcx-coin"><ellipse rx="10" ry="4" class="f"/><ellipse rx="10" ry="4" cy="-2" class="t"/></g><text x="270" y="120" text-anchor="middle" font-size="8" class="pcx-cl" id="pc1iCl">the commission</text>
        <g id="pc1iPay" class="pc1e-pay"><rect x="-13" y="-8" width="26" height="16" rx="2"/><path d="M-13 -8 L0 2 L13 -8"/><text x="0" y="22" text-anchor="middle" font-size="8">paycheck</text></g>
        ${PBOX(352, 40)}
        ${TICKS(232, 34, 56, "pc1iT")}
      </svg>
      <p class="cf1-say" id="pc1iSay"></p>
    </div>${PCAP}`,
  init: fr => {
    const m = mesh($(fr, "#pc1iM"), 270, 150, 12, 7, 11, 6), og = $(fr, "#pc1iO"), coin = $(fr, "#pc1iCoin"), pay = $(fr, "#pc1iPay"), gl = $(fr, "#pc1iGl"), say = $(fr, "#pc1iSay"), obs = orbiters(og);
    let D = 60, cap = 1, a = 0, pt = 0, cs = 1;
    const st = stepper(fr, "#pc1iT .pcx-tk", i => { const e = PE[i]; $(fr, "#pc1iY").textContent = e[0]; $(fr, "#pc1iP").textContent = e[2]; $(fr, "#pc1iV").textContent = e[3]; say.innerHTML = e[4]; pt = 0; });
    K.raf(fr, (dt, now) => {
      st.tick(dt); const e = st.e, today = e === 7, usd = PE[e][1];
      D += ((today ? 60 : 6 + Math.sqrt(usd) * 1.4) - D) * Math.min(1, dt / 500); cap += ((today ? 1 : 0) - cap) * Math.min(1, dt / 700); cs += ((today ? 0 : 3 + usd / 9) - cs) * Math.min(1, dt / 400);
      const dep = (u, v) => D * Math.exp(-(u * u + v * v * 2.2) / 12); m.draw(dep);
      coin.setAttribute("transform", `translate(270 ${f1(150 + D - 3)}) scale(${(Math.max(.01, cs) / 10).toFixed(2)})`); coin.style.opacity = cs > .4 ? 1 : 0; const cl2 = $(fr, "#pc1iCl"); cl2.setAttribute("y", f1(150 + D - 10 - cs * 1.2)); cl2.style.opacity = today ? 0 : 1;
      a += dt / 1000 * .9 * cap;
      obs.forEach(o => { const r = 3.6 + o.i * 1.5, th = a * (1.3 - o.i * .2) + o.i * 1.6, u = (1 - cap) * (-9 + o.i * 5.6 + .5 * Math.sin(now / 900 + o.i)) + cap * r * Math.cos(th), v = (1 - cap) * (-5 + .3 * Math.cos(now / 1100 + o.i)) + cap * r * .62 * Math.sin(th), [x, y] = m.P(u, v, dep); o.g.setAttribute("transform", `translate(${f1(x)} ${f1(y - 4)})`); o.g.classList.toggle("cap", cap > .5); });
      pt += dt; const k = cl(pt / 900); pay.setAttribute("transform", `translate(270 ${f1(60 + (150 + D - 14 - 60) * E.in(k))})`); pay.style.opacity = today ? 1 : 0;
      gl.setAttribute("cy", f1(150 + D)); gl.style.opacity = (.2 + .8 * cap).toFixed(2);
    });
  } };
A["paycheck-1j"] = { html: () => `<div class="k-col pc1j">
      <svg viewBox="0 0 460 262" class="k-svg pc1j-svg" aria-label="One stretchy grid with two dips. The left dip is the trade: it is deep when a commission costs $100s in 1974 and shrinks to nothing as trades go free. The right dip is the paycheck: it barely exists until Robinhood adds banking, then deepens Today, when the card, savings, investing and retirement move into its orbit.">
        <defs><radialGradient id="pc1jG" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#3fd6c8" stop-opacity=".6"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient></defs>
        <text x="14" y="18" font-size="13" class="t-strong">Two pulls on your money. One faded, one grew.</text>
        <text x="14" y="33" font-size="10.5">The trade’s pull shrank with every price cut. The paycheck’s pull is the new prize.</text>
        <g id="pc1jM"></g><ellipse cx="300" cy="160" rx="26" ry="10" fill="url(#pc1jG)" id="pc1jGl"/>
        <g id="pc1jO"></g>
        <g transform="translate(150 66)" class="pcx-lab"><text text-anchor="middle" font-size="8.5" class="pc1f-k">THE TRADE</text><text y="18" text-anchor="middle" font-size="18" class="pcx-px" id="pc1jP">$4.95</text><text y="30" text-anchor="middle" font-size="7.5" id="pc1jV">in an app</text></g>
        <g transform="translate(300 66)" class="pcx-lab"><text text-anchor="middle" font-size="8.5" class="pc1f-k c">THE PAYCHECK</text><text y="18" text-anchor="middle" font-size="18" class="pcx-px c" id="pc1jQ">—</text><text y="30" text-anchor="middle" font-size="7.5" id="pc1jW">lands at a bank</text></g>
        <text x="14" y="62" font-size="30" class="pcx-yr" id="pc1jY">2019</text>
        ${TICKS(232, 34, 56, "pc1jT")}
      </svg>
      <p class="cf1-say" id="pc1jSay"></p>
    </div>${PCAP}`,
  init: fr => {
    const m = mesh($(fr, "#pc1jM"), 226, 150, 12.5, 7, 13, 6), og = $(fr, "#pc1jO"), say = $(fr, "#pc1jSay"), gl = $(fr, "#pc1jGl"), obs = orbiters(og);
    let Dt = 20, Dp = 4, cap = 0, a = 0;
    const st = stepper(fr, "#pc1jT .pcx-tk", i => { const e = PE[i]; $(fr, "#pc1jY").textContent = e[0]; $(fr, "#pc1jP").textContent = e[2]; $(fr, "#pc1jV").textContent = e[3]; $(fr, "#pc1jQ").textContent = i === 7 ? "~$5B" : "—"; $(fr, "#pc1jW").textContent = i === 7 ? "Robinhood Banking, ~40% direct deposit" : i >= 5 ? "Robinhood is only a broker" : "lands at a bank"; say.innerHTML = e[4]; });
    K.raf(fr, dt => {
      st.tick(dt); const e = st.e, usd = PE[e][1];
      Dt += (Math.sqrt(usd) * 4.6 - Dt) * Math.min(1, dt / 500); Dp += ((e === 7 ? 58 : e >= 5 ? 8 : 2) - Dp) * Math.min(1, dt / 500); cap += ((e === 7 ? 1 : 0) - cap) * Math.min(1, dt / 800);
      const dep = (u, v) => Dt * Math.exp(-((u + 6) ** 2 + v * v * 2.2) / 9) + Dp * Math.exp(-((u - 6) ** 2 + v * v * 2.2) / 9); m.draw(dep);
      a += dt / 1000 * .9;
      obs.forEach(o => { const r = 2.6 + o.i * 1.1, th = a * (1.3 - o.i * .2) + o.i * 1.6, cx = -6 + 12 * cap, rr = o.i === 2 || cap > .5 ? r : r + 4, u = cx + rr * Math.cos(th), v = rr * .6 * Math.sin(th), [x, y] = m.P(u, v, dep); o.g.setAttribute("transform", `translate(${f1(x)} ${f1(y - 4)})`); o.g.style.opacity = cap > .5 || o.i === 2 ? 1 : .35; o.g.classList.toggle("cap", cap > .5); });
      gl.setAttribute("cy", f1(150 + Dp)); gl.style.opacity = (.15 + .85 * cap).toFixed(2);
    });
  } };
A["paycheck-1k"] = { html: () => `<div class="k-col pc1k">
      <svg viewBox="0 0 460 262" class="k-svg pc1k-svg" aria-label="Left, a trade confirmation for 100 shares, its commission falling across fifty years from $100s in 1974 to $70, $40, $20, $17.50, $7 to $10, $4.95 and, today, free. Right, a stretchy grid. When the commission reads free, the receipt prints a direct deposit, the paycheck drops into the grid and the card, savings, investing and retirement fall into orbit around it.">
        <defs><radialGradient id="pc1kG" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#3fd6c8" stop-opacity=".6"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient></defs>
        <text x="14" y="18" font-size="13" class="t-strong">When the trade hit $0, the fight moved to your paycheck</text>
        <text x="14" y="33" font-size="10.5">One stock trade’s receipt, fifty years running. Then what replaced it.</text>
        <g class="pc1k-rc"><path d="M18 46 H150 V196 ${[...Array(11)].map(() => "l-6 -5 l-6 5").join(" ")} Z" class="pp"/>
          <text x="84" y="60" text-anchor="middle" font-size="7.5" class="pc1f-k">TRADE CONFIRMATION</text><path d="M26 66 H142" class="dl"/>
          <text x="26" y="80" font-size="8" class="mono">BUY 100 SH ACME</text><text x="26" y="92" font-size="7.5" class="mono" id="pc1kV">in an app</text>
          <text x="26" y="110" font-size="7" class="pc1f-k">COMMISSION · <tspan id="pc1kY">2019</tspan></text><text x="142" y="134" text-anchor="end" font-size="24" class="pcx-px" id="pc1kP">$4.95</text>
          <g id="pc1kFree" class="pc1k-free"><rect x="34" y="117" width="44" height="17" rx="3" transform="rotate(-8 56 125)"/><text x="56" y="129" text-anchor="middle" font-size="10" transform="rotate(-8 56 125)">FREE</text></g>
          <path d="M26 144 H142" class="dl"/><g id="pc1kDD" class="pc1k-dd"><text x="26" y="158" font-size="7.5" class="mono">DIRECT DEPOSIT</text><text x="142" y="158" text-anchor="end" font-size="7.5" class="mono">→ here</text><text x="26" y="172" font-size="7" class="mono">primary account</text></g></g>
        <g id="pc1kM"></g><ellipse cx="318" cy="166" rx="24" ry="9" fill="url(#pc1kG)" id="pc1kGl"/>
        <g id="pc1kO"></g>
        <g id="pc1kPay" class="pc1e-pay"><rect x="-13" y="-8" width="26" height="16" rx="2"/><path d="M-13 -8 L0 2 L13 -8"/><text x="0" y="22" text-anchor="middle" font-size="8">paycheck</text></g>
        ${PBOX(352, 40)}
        ${TICKS(232, 34, 56, "pc1kT")}
      </svg>
      <p class="cf1-say" id="pc1kSay"></p>
    </div>${PCAP}`,
  init: fr => {
    const m = mesh($(fr, "#pc1kM"), 318, 156, 9.5, 6.5, 10, 6), og = $(fr, "#pc1kO"), say = $(fr, "#pc1kSay"), pay = $(fr, "#pc1kPay"), gl = $(fr, "#pc1kGl"), fre = $(fr, "#pc1kFree"), dd = $(fr, "#pc1kDD"), obs = orbiters(og);
    let D = 50, cap = 1, a = 0, pt = 0;
    const st = stepper(fr, "#pc1kT .pcx-tk", i => { const e = PE[i]; $(fr, "#pc1kY").textContent = e[0]; $(fr, "#pc1kP").textContent = e[2]; $(fr, "#pc1kV").textContent = e[3]; say.innerHTML = e[4]; fre.classList.toggle("on", i === 7); dd.classList.toggle("on", i === 7); pt = 0; ping($(fr, ".pc1k-rc"), "pr"); });
    K.raf(fr, dt => {
      st.tick(dt); const today = st.e === 7;
      D += ((today ? 50 : 4) - D) * Math.min(1, dt / 600); cap += ((today ? 1 : 0) - cap) * Math.min(1, dt / 800);
      const dep = (u, v) => D * Math.exp(-(u * u + v * v * 2.2) / 11); m.draw(dep);
      a += dt / 1000 * .9 * cap;
      obs.forEach(o => { const r = 3.2 + o.i * 1.3, th = a * (1.3 - o.i * .2) + o.i * 1.6, u = (1 - cap) * (-9 + o.i * 5) + cap * r * Math.cos(th), v = (1 - cap) * -5 + cap * r * .62 * Math.sin(th), [x, y] = m.P(u, v, dep); o.g.setAttribute("transform", `translate(${f1(x)} ${f1(y - 4)})`); o.g.style.opacity = (.35 + .65 * cap).toFixed(2); o.g.classList.toggle("cap", cap > .5); });
      pt += dt; const k = cl((pt - 500) / 900), x = 150 + (318 - 150) * E.io(k), y = 160 + (156 + D - 14 - 160) * E.io(k) - Math.sin(k * Math.PI) * 60;
      pay.setAttribute("transform", `translate(${f1(x)} ${f1(y)})`); pay.style.opacity = today && pt > 500 ? 1 : 0;
      gl.setAttribute("cy", f1(156 + D)); gl.style.opacity = (.15 + .85 * cap).toFixed(2);
    });
  } };
A["paycheck-1l"] = { html: () => {
    const CX = 214, CY = 132, R = 176, sp = t => { const r = 1 - .9 * t, a = -Math.PI / 2 + t * Math.PI * 3.5; return [CX + R * r * Math.cos(a), CY + R * r * .36 * Math.sin(a) + (1 - r) ** 1.6 * 70, r]; };
    let rings = ""; for (let k = 0; k <= 7; k++) { const r = 1 - k / 8; rings += `<ellipse cx="${CX}" cy="${f1(CY + (1 - r) ** 1.6 * 70)}" rx="${f1(R * r)}" ry="${f1(R * r * .36)}" class="pc1l-ring"/>`; }
    let path = ""; for (let t = 0; t <= 1.0001; t += .005) { const [x, y] = sp(t); path += (t ? "L" : "M") + f1(x) + " " + f1(y); }
    const TS = PE.map((_, i) => i / 7 * .94);
    const marks = PE.map((e, i) => { const [x, y] = sp(TS[i]), left = x < CX; return i === 7 ? `<g class="pc1l-mk" data-i="7"><circle cx="${f1(x)}" cy="${f1(y)}" r="2.6" class="d"/></g>` : `<g class="pc1l-mk" data-i="${i}"><circle cx="${f1(x)}" cy="${f1(y)}" r="2.6" class="d"/><text x="${f1(x + (left ? -6 : 6))}" y="${f1(y - 5)}" text-anchor="${left ? "end" : "start"}" font-size="8" class="t-strong">${e[0]}</text><text x="${f1(x + (left ? -6 : 6))}" y="${f1(y + 5)}" text-anchor="${left ? "end" : "start"}" font-size="7.5" class="pr">${e[2]}</text></g>`; }).join("");
    return `<div class="k-col pc1l">
      <svg viewBox="0 0 460 262" class="k-svg pc1l-svg" aria-label="A coin funnel, like the ones in science museums. One stock trade's commission rolls down a spiral that runs through fifty years: $100s in 1974, $70 in 1975, $40 in 1995, $20 in 1998, $17.50 in 2005, $7 to $10 in 2013, $4.95 in 2019. The coin shrinks as it goes and vanishes at $0. At the center of the funnel lands the paycheck, and the card, savings, investing and retirement circle it.">
        <defs><radialGradient id="pc1lG" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#3fd6c8" stop-opacity=".7"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient>
          <radialGradient id="pc1lF" cx="50%" cy="60%" r="60%"><stop offset="0" stop-color="#07101d"/><stop offset="1" stop-color="#14283f"/></radialGradient></defs>
        <text x="14" y="18" font-size="13" class="t-strong">Fifty years of commissions, spiraling down to $0</text>
        <text x="14" y="33" font-size="10.5">One trade’s fee rolls down the funnel. At the bottom, the new prize: your paycheck.</text>
        <ellipse cx="${CX}" cy="${CY}" rx="${R}" ry="${f1(R * .36)}" fill="url(#pc1lF)" class="pc1l-rim"/>${rings}
        <path d="${path}" class="pc1l-sp"/>${marks}
        <ellipse cx="${CX}" cy="${f1(CY + 66)}" rx="34" ry="12" fill="url(#pc1lG)" id="pc1lGl"/>
        <g id="pc1lO"></g>
        <g id="pc1lCoin" class="pcx-coin"><ellipse rx="10" ry="4" class="f"/><ellipse rx="10" ry="4" cy="-2" class="t"/></g>
        <g id="pc1lPay" class="pc1e-pay"><rect x="-13" y="-8" width="26" height="16" rx="2"/><path d="M-13 -8 L0 2 L13 -8"/><text x="0" y="22" text-anchor="middle" font-size="8">paycheck</text></g>
        ${PBOX(352, 196)}
        <text x="14" y="230" font-size="30" class="pcx-yr" id="pc1lY">1974</text><text x="14" y="250" font-size="9" id="pc1lV">by phone, to a broker</text>
      </svg>
      <p class="cf1-say" id="pc1lSay"></p>
    </div>${PCAP}`; },
  init: fr => {
    const CX = 214, CY = 132, R = 176, sp = t => { const r = 1 - .9 * t, a = -Math.PI / 2 + t * Math.PI * 3.5; return [CX + R * r * Math.cos(a), CY + R * r * .36 * Math.sin(a) + (1 - r) ** 1.6 * 70, r]; };
    const TS = PE.map((_, i) => i / 7 * .94), coin = $(fr, "#pc1lCoin"), pay = $(fr, "#pc1lPay"), gl = $(fr, "#pc1lGl"), say = $(fr, "#pc1lSay"), mk = $$(fr, ".pc1l-mk"), og = $(fr, "#pc1lO"), obs = orbiters(og);
    let t = 0, hold = 0, e = -1, cap = 0, a = 0, pt = 0;
    K.onEnter(fr, () => { t = 0; hold = 0; e = -1; cap = 0; });
    K.raf(fr, dt => {
      if (hold > 0) { hold -= dt; if (hold <= 0) { t = 0; e = -1; cap = 0; } }
      else { t = Math.min(1, t + dt / 1000 * (.05 + .1 * t)); if (t >= 1) hold = 6500; }
      let ne = 0; TS.forEach((s, i) => { if (t >= s - .001) ne = i; });
      if (ne !== e) { e = ne; const p = PE[e]; $(fr, "#pc1lY").textContent = p[0]; $(fr, "#pc1lV").textContent = p[3]; say.innerHTML = p[4]; mk.forEach((m, i) => { m.classList.toggle("on", i === e); m.classList.toggle("past", i < e); }); if (e === 7) pt = 0; }
      const i0 = Math.min(6, e), f = cl((t - TS[i0]) / (TS[i0 + 1] - TS[i0])), usd = PE[i0][1] + (PE[i0 + 1][1] - PE[i0][1]) * f;
      const [x, y, r] = sp(Math.min(t, .94)), s = Math.max(0, (3 + Math.sqrt(usd) * 1.1) / 10) * (.5 + .5 * r);
      coin.setAttribute("transform", `translate(${f1(x)} ${f1(y - 2)}) scale(${f1(s)})`); coin.style.opacity = e === 7 && t > .95 ? 0 : 1;
      cap += ((e === 7 ? 1 : 0) - cap) * Math.min(1, dt / 800); a += dt / 1000 * .9;
      pt += dt; const k = cl(pt / 900); pay.setAttribute("transform", `translate(${CX} ${f1(40 + (CY + 60 - 40) * E.in(k))})`); pay.style.opacity = e === 7 ? 1 : 0;
      obs.forEach(o => { const rr = 34 + o.i * 26, th = a * (1.5 - o.i * .25) + o.i * 1.6, rn = rr / R; o.g.setAttribute("transform", `translate(${f1(CX + rr * Math.cos(th))} ${f1(CY + (1 - rn) ** 1.6 * 70 + rr * .36 * Math.sin(th) - 4)})`); o.g.style.opacity = cap.toFixed(2); o.g.classList.add("cap"); });
      gl.style.opacity = (.15 + .85 * cap).toFixed(2); mk.forEach(m => m.style.opacity = (1 - .55 * cap).toFixed(2));
    });
  } };
const ACAP = capLS("Schematic. Definition: Anthropic, “Building effective agents” (December 2024); the body follows its guide to harnesses for long-running agents (November 2025). Checkout: OpenAI (Sept 2025, retired March 2026). Pulse: OpenAI. Mandates: Google’s AP2.", "Anthropic, 2024–2025; OpenAI; Google AP2.");
const NET = (cx, cy, rx, ry, n, seed) => { const r = K.rng(seed), p = []; for (let i = 0; i < n; i++) { const a = r() * 6.28, d = Math.sqrt(r()); p.push([cx + rx * d * Math.cos(a), cy + ry * d * Math.sin(a)]); } let s = ""; p.forEach((q, i) => { const w = p[(i * 5 + 3) % n]; s += `<path d="M${f1(q[0])} ${f1(q[1])} L${f1(w[0])} ${f1(w[1])}" class="ag1b-syn"/>`; }); p.forEach(q => s += `<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="1.5" class="ag1b-neu"/>`); return s; };
const FLICK = fr => { const n = $$(fr, ".ag1b-neu"); return now => n.forEach((c, i) => c.style.opacity = (.35 + .65 * Math.max(0, Math.sin(now / 190 + i * 2.3))).toFixed(2)); };
const JAR = (cx, cy, s = 1, id = "") => `<g class="ag1e-jar" transform="translate(${cx} ${cy}) scale(${s})"${id ? ` id="${id}"` : ""}><rect x="-24" y="-28" width="48" height="58" rx="10" class="gl"/><rect x="-28" y="-34" width="56" height="8" rx="3" class="lid"/><circle cx="0" cy="0" r="21" fill="url(#agxG)" class="ag1b-glow"/>${NET(0, 0, 14, 14, 13, 7)}<path d="M-18 -20 v40" class="hl"/></g>`;
const GLOW = `<radialGradient id="agxG" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#8de8df" stop-opacity=".55"/><stop offset="1" stop-color="#3fd6c8" stop-opacity="0"/></radialGradient>`;
const BODY = { legs: `<rect x="-14" y="76" width="11" height="40" rx="3"/><rect x="3" y="76" width="11" height="40" rx="3"/><rect x="-18" y="112" width="17" height="5" rx="2"/><rect x="1" y="112" width="17" height="5" rx="2"/>`,
  torso: `<rect x="-22" y="30" width="44" height="48" rx="6"/><g class="part" data-k="2"><rect x="-7" y="38" width="14" height="16" rx="2" class="badge"/><circle cx="0" cy="44" r="2.4" class="badge-i"/></g>`,
  pack: `<g class="part" data-k="1"><rect x="-46" y="28" width="20" height="34" rx="3" class="pack"/><path d="M-42 36 h12 M-42 42 h12 M-42 48 h8" class="lines"/></g>`,
  armL: `<path d="M-20 38 L-40 66 L-46 84" class="arm"/><g class="part" data-k="0"><circle cx="-46" cy="88" r="7" class="tool"/><path d="M-50 88 h8 M-46 84 v8" class="tool-i"/></g>`,
  armR: `<path d="M20 38 L40 66 L46 84" class="arm"/><g class="part" data-k="3"><rect x="38" y="82" width="18" height="12" rx="2" class="card"/><path d="M38 86 h18" class="card-i"/></g>` };
const BODYSVG = (cls = "") => Object.entries(BODY).map(([k, s]) => `<g class="ag1e-p ${cls}" data-p="${k}">${s}</g>`).join("");
const TASK = [["found a campsite", "tools"], ["saved what you liked", "memory"], ["checked it may book", "permissions"], ["bought fuel, with your OK", "payments"]];
const TASKBOX = (x, y, id) => `<g transform="translate(${x} ${y})" id="${id}"><rect width="136" height="118" rx="7" class="ag1b-log"/><text x="10" y="15" font-size="8" class="ag1b-k">TASK: A CAMPING TRIP</text>${TASK.map(([a, b], i) => `<g class="ag1e-t" data-i="${i}" transform="translate(10 ${34 + i * 22})"><rect x="0" y="-8" width="10" height="10" rx="2" class="bx"/><path d="M2 -3 l3 3 l5 -7" class="ck"/><text x="16" y="0" font-size="8">${a}</text><text x="16" y="9" font-size="6.5" class="by">${b}</text></g>`).join("")}</g>`;
const ticker = (tasks, parts) => { let t = 0, d = 0; return { reset() { t = 0; d = 0; tasks.forEach(x => x.classList.remove("on")); }, tick(dt) { t += dt; if (t > 1200) { t = 0; if (d >= 4) { d = 0; tasks.forEach(x => x.classList.remove("on")); } else { tasks[d].classList.add("on"); const p = parts.find(q => +q.dataset.k === d); p && ping(p, "hit"); d++; } } } }; };
const JSAY = {
  jar: "<b>Brain in a jar:</b> ask any frontier model what to pack for a camping trip and you’ll get a good list. Buying it is the hard part: OpenAI launched in-chat checkout in September 2025 and retired it in March 2026. Without a body, nothing on the list gets done.",
  body: "<b>With a body:</b> Anthropic defines agents as “systems where LLMs dynamically direct their own processes and tool usage.” The model stays the brain. The harness adds tools, memory, permissions and payments, and the task list starts ticking."
};
A["agent-1f"] = { html: () => `<div class="k-col ag1f" data-m="body">
      <svg viewBox="0 0 460 262" class="k-svg ag1f-svg" aria-label="A factory assembly line. A brain in a glass jar, the model, sits on a turntable. A gantry crane carries each part of the harness from a parts rack and bolts it on with a shower of sparks: legs, a torso with a permissions badge, a memory pack, an arm with tools and an arm with a payment card. Once it's built, the camping-trip task list starts ticking.">
        <defs>${GLOW}</defs>
        <text x="14" y="18" font-size="13" class="t-strong">The model ships as a brain. The harness is built around it.</text>
        <text x="14" y="33" font-size="10.5">An assembly line for an agent: one part of the body at a time.</text>
        <path d="M20 50 H300" class="ag1f-rail"/><path d="M20 46 V54 M300 46 V54" class="ag1f-rail"/>
        <g id="ag1fCar"><rect x="-10" y="44" width="20" height="10" rx="2" class="ag1f-cart"/><path id="ag1fCab" class="ag1f-cab"/><g id="ag1fHook"><path d="M-5 0 h10 M0 0 v5" class="ag1f-hk"/></g></g>
        <g class="ag1f-rack"><rect x="246" y="112" width="52" height="124" rx="3"/>${[134, 160, 186, 212].map(y => `<path d="M246 ${y} H298"/>`).join("")}<text x="272" y="106" text-anchor="middle" font-size="7.5" class="ag1b-k">PARTS</text></g>
        <ellipse cx="160" cy="238" rx="70" ry="9" class="ag1f-tt"/><path d="M14 240 H300" class="ag1e-bench"/>
        <g transform="translate(160 118)" id="ag1fBody">${BODYSVG()}${JAR(0, 0)}</g>
        <g id="ag1fSp"></g>
        <text x="14" y="70" font-size="9" class="t-strong" id="ag1fNow">BOLTING ON: LEGS</text><text x="14" y="80" font-size="7.5" id="ag1fNow2">the loop that carries it</text>
        ${TASKBOX(316, 60, "ag1fTask")}
        <text x="384" y="196" text-anchor="middle" font-size="8" class="ag1e-st" id="ag1fSt"></text>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="jar">Brain in a jar</button><button type="button" class="k-b" data-v="body">Build the body</button></div>
      <p class="cf1-say" id="ag1fSay"></p>
    </div>${ACAP}`,
  init: fr => {
    const col = $(fr, ".ag1f"), say = $(fr, "#ag1fSay"), car = $(fr, "#ag1fCar"), cab = $(fr, "#ag1fCab"), hook = $(fr, "#ag1fHook"), sp = $(fr, "#ag1fSp"), now1 = $(fr, "#ag1fNow"), now2 = $(fr, "#ag1fNow2"), st = $(fr, "#ag1fSt"), fl = FLICK(fr);
    const ORDER = [["legs", "LEGS", "the loop that carries it", 196, 52], ["torso", "TORSO + BADGE", "permissions: what it may touch", 156, 30], ["pack", "MEMORY PACK", "notes, git, a checklist", 182, 22], ["armL", "LEFT ARM", "tools: search, browse, run code", 208, 60], ["armR", "RIGHT ARM", "payments: a mandate to buy", 134, 60]];
    const P = Object.fromEntries($$(fr, ".ag1e-p").map(p => [p.dataset.p, p])), tk = ticker($$(fr, ".ag1e-t"), $$(fr, ".part"));
    let mode = "body", step = 0, t = 0, sparks = [];
    const reset = () => { step = 0; t = 0; tk.reset(); Object.values(P).forEach(p => { p.style.opacity = 0; }); };
    K.onEnter(fr, () => { if (mode === "body") reset(); });
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = JSAY[v]; reset(); st.textContent = v === "jar" ? "no hands: nothing ticks" : ""; now1.textContent = v === "jar" ? "JUST THE MODEL" : "BOLTING ON: LEGS"; now2.textContent = v === "jar" ? "it can answer, not act" : "the loop that carries it"; }, "body");
    K.raf(fr, (dt, nowt) => {
      fl(nowt);
      if (mode === "jar") { car.setAttribute("transform", "translate(272 0)"); cab.setAttribute("d", "M0 54 V70"); hook.setAttribute("transform", "translate(0 70)"); return; }
      if (step < 5) {
        const [k, n1, n2, , ty] = ORDER[step], p = P[k]; t += dt; const T = 1700, q = t / T;
        let cx, hy; const x0 = 272, y0 = [140, 166, 192, 218, 218][step] - 6, x1 = 160;
        if (q < .25) { cx = x0; hy = 70 + (y0 - 70) * E.io(q / .25); }
        else if (q < .45) { cx = x0; hy = y0 - (y0 - 60) * E.io((q - .25) / .2); }
        else if (q < .7) { cx = x0 + (x1 - x0) * E.io((q - .45) / .25); hy = 60; }
        else { cx = x1; hy = 60 + (118 + ty - 60) * E.io(Math.min(1, (q - .7) / .2)); }
        car.setAttribute("transform", `translate(${f1(cx)} 0)`); cab.setAttribute("d", `M0 54 V${f1(hy)}`); hook.setAttribute("transform", `translate(0 ${f1(hy)})`);
        p.style.opacity = q > .25 ? 1 : 0; p.setAttribute("transform", q < .9 ? `translate(${f1(cx - 160)} ${f1(hy - 118 - ty)})` : "");
        now1.textContent = "BOLTING ON: " + n1; now2.textContent = n2;
        if (q >= 1) { for (let i = 0; i < 14; i++) sparks.push({ e: S("circle", { r: 1.2, class: "ag1f-spk" }, sp), x: 160, y: 118 + ty, vx: (rnd() - .5) * 120, vy: -40 - rnd() * 80, t: 0 }); step++; t = 0; if (step === 5) { now1.textContent = "BUILT"; now2.textContent = "now it can act"; } }
      } else { car.setAttribute("transform", "translate(272 0)"); cab.setAttribute("d", "M0 54 V70"); hook.setAttribute("transform", "translate(0 70)"); tk.tick(dt); }
      sparks = sparks.filter(s => { s.t += dt / 700; s.vy += 220 * dt / 1000; s.x += s.vx * dt / 1000; s.y += s.vy * dt / 1000; s.e.setAttribute("cx", f1(s.x)); s.e.setAttribute("cy", f1(s.y)); s.e.style.opacity = (1 - s.t).toFixed(2); if (s.t >= 1) { s.e.remove(); return false; } return true; });
    });
  } };
A["agent-1g"] = { html: () => {
    const EX = { legs: [0, 30], torso: [0, 16], pack: [-58, 0], armL: [-46, 30], armR: [52, 30] };
    const CO = [["1", "MODEL", "the brain: decides", 34, -28], ["2", "TOOLS", "search, browse, run code", -112, 102], ["3", "MEMORY", "notes, git, a checklist", -94, 16], ["4", "PERMISSIONS", "what it may touch", 32, 52], ["5", "PAYMENTS", "a signed mandate to buy", 118, 104], ["6", "THE LOOP", "decide, act, check, repeat", 28, 128]];
    let grid = ""; for (let x = 0; x <= 460; x += 20) grid += `<path d="M${x} 40 V262" class="${x % 100 ? "ag1g-g" : "ag1g-g b"}"/>`; for (let y = 40; y <= 262; y += 20) grid += `<path d="M0 ${y} H460" class="${(y - 40) % 100 ? "ag1g-g" : "ag1g-g b"}"/>`;
    return `<div class="k-col ag1g" data-m="ex">
      <svg viewBox="0 0 460 262" class="k-svg ag1g-svg" aria-label="An engineering blueprint of an agent, drawn as an exploded view with numbered callouts and a parts list. 1, the model: the brain in a jar, which decides. 2, tools: an arm that searches, browses and runs code. 3, memory: a pack of progress notes, git and a checklist. 4, permissions: a badge for what it may touch. 5, payments: a card for a signed mandate to buy. 6, the loop: legs that carry it through decide, act, check, repeat.">
        <defs>${GLOW}</defs>
        <rect x="0" y="38" width="460" height="224" class="ag1g-bg"/>${grid}
        <text x="14" y="18" font-size="13" class="t-strong">The parts list of an agent</text>
        <text x="14" y="33" font-size="10.5">One part decides. Five parts let it act.</text>
        <g transform="translate(150 96)" class="ag1g-fig">${Object.entries(BODY).map(([k, s]) => `<g class="ag1e-p ag1g-p" data-p="${k}" data-ex="${EX[k].join(",")}">${s}</g>`).join("")}${JAR(0, 0)}
          ${CO.map(([n, , , x, y], i) => `<g class="ag1g-co" data-i="${i}"><circle cx="${x}" cy="${y}" r="7"/><text x="${x}" y="${y + 3}" text-anchor="middle" font-size="8">${n}</text></g>`).join("")}</g>
        <g transform="translate(286 48)" class="ag1g-bom"><rect width="166" height="152" rx="3"/><text x="8" y="14" font-size="7.5" class="hd">PARTS LIST · AGENT, REV. 2026</text><path d="M4 19 H162"/>
          ${CO.map(([n, a, b], i) => `<g class="ag1g-row" data-i="${i}" transform="translate(0 ${32 + i * 21})"><rect x="3" y="-11" width="160" height="19" rx="2" class="hl"/><text x="12" y="0" text-anchor="middle" font-size="8">${n}</text><text x="24" y="0" font-size="8.5" class="t-strong">${a}</text><text x="24" y="7.5" font-size="6.5">${b}</text></g>`).join("")}</g>
        <text x="286" y="216" font-size="7" class="ag1g-tb">DRAWN TO EXPLAIN, NOT TO SCALE</text><text x="286" y="226" font-size="7" class="ag1g-tb">SHEET 1 OF 1</text>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="ex">Exploded view</button><button type="button" class="k-b" data-v="as">Assembled</button></div>
      <p class="cf1-say" id="ag1gSay"></p>
    </div>${ACAP}`; },
  init: fr => {
    const col = $(fr, ".ag1g"), say = $(fr, "#ag1gSay"), parts = $$(fr, ".ag1g-p"), co = $$(fr, ".ag1g-co"), rows = $$(fr, ".ag1g-row"), fl = FLICK(fr);
    const SAY = {
      ex: "<b>Exploded view:</b> the model is one part. Anthropic defines agents as “systems where LLMs dynamically direct their own processes and tool usage,” and the rest of the parts list is what lets the decision happen: tools, memory, permissions, payments, and the loop that runs them.",
      as: "<b>Assembled:</b> put together, the brain can carry a task from start to finish. Even Anthropic’s guide to long-running agents is mostly about these other parts: progress notes, git and a checklist so each session knows what the last one did."
    };
    let mode = "ex", k = 1, t = 0, hi = 0;
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = SAY[v]; }, "ex");
    const MAP = { 1: "armL", 2: "pack", 3: "torso", 4: "armR", 5: "legs" };
    K.raf(fr, (dt, now) => {
      fl(now); k += ((mode === "ex" ? 1 : 0) - k) * Math.min(1, dt / 500);
      parts.forEach(p => { const [dx, dy] = p.dataset.ex.split(",").map(Number); p.setAttribute("transform", `translate(${f1(dx * k)} ${f1(dy * k)})`); p.classList.toggle("hi", MAP[hi] === p.dataset.p); });
      co.forEach(c => c.style.opacity = k.toFixed(2));
      t += dt; if (t > 1300) { t = 0; hi = (hi + 1) % 6; }
      rows.forEach((r, i) => r.classList.toggle("on", i === hi)); co.forEach((c, i) => c.classList.toggle("on", i === hi));
      $(fr, ".ag1g-fig .ag1e-jar").classList.toggle("hi", hi === 0);
    });
  } };
A["agent-1h"] = { html: () => `<div class="k-col ag1h">
      <svg viewBox="0 0 460 262" class="k-svg ag1h-svg" aria-label="Two identical brains in jars get the same task. The one on the left has no body: it keeps answering in speech bubbles, and its done counter stays at zero. The one on the right has a body, with tools, memory, permissions and payments: it works through the task list and its done counter climbs.">
        <defs>${GLOW}</defs>
        <text x="14" y="18" font-size="13" class="t-strong">Same brain, same task. Only one has a body.</text>
        <text x="14" y="33" font-size="10.5">The model on the left can only answer. The one on the right can act.</text>
        <path d="M230 44 V256" class="ag1h-div"/>
        <g transform="translate(14 46)" class="ag1h-task"><rect width="432" height="18" rx="4"/><text x="8" y="12.5" font-size="8" class="ag1b-k">TASK</text><text x="40" y="12.5" font-size="8.5" id="ag1hTask">Plan a camping trip for next weekend</text></g>
        <text x="115" y="80" text-anchor="middle" font-size="8.5" class="ag1b-k">BRAIN ONLY</text><text x="345" y="80" text-anchor="middle" font-size="8.5" class="ag1b-k c">BRAIN + HARNESS</text>
        ${JAR(115, 168)}<path d="M70 202 H160" class="ag1e-bench"/>
        <g transform="translate(345 118) scale(.82)">${BODYSVG()}${JAR(0, 0)}</g><path d="M300 216 H392" class="ag1e-bench"/>
        <g id="ag1hBub"></g>
        <g class="ag1h-steps" transform="translate(240 226)">${["search", "remember", "check", "pay"].map((s, i) => `<g class="ag1h-s" data-i="${i}" transform="translate(${i * 52} 0)"><rect width="46" height="16" rx="3"/><rect width="46" height="16" rx="3" class="f"/><text x="23" y="11" text-anchor="middle" font-size="7.5">${s}</text></g>`).join("")}</g>
        <g transform="translate(30 222)"><text font-size="8" class="ag1b-k">ANSWERS</text><text y="22" font-size="20" class="ag1h-n" id="ag1hA">0</text><text x="82" font-size="8" class="ag1b-k">DONE</text><text x="82" y="22" font-size="20" class="ag1h-n z">0</text></g>
        <g transform="translate(420 110)"><text text-anchor="middle" font-size="8" class="ag1b-k">DONE</text><text y="24" text-anchor="middle" font-size="22" class="ag1h-n c" id="ag1hD">0</text></g>
      </svg>
      <p class="cf1-say">The same model sits in both jars. Ask it to plan a camping trip and it gives a good answer either way. Only the one on the right has a harness, Anthropic’s word for the tools, memory, permissions and payments around a model, so only it can search, remember, check and pay. OpenAI launched in-chat checkout in September 2025 and retired it in March 2026: the body is the hard part.</p>
    </div>${ACAP}`,
  init: fr => {
    const bub = $(fr, "#ag1hBub"), aEl = $(fr, "#ag1hA"), dEl = $(fr, "#ag1hD"), task = $(fr, "#ag1hTask"), steps = $$(fr, ".ag1h-s"), fl = FLICK(fr);
    const TASKS = ["Plan a camping trip for next weekend", "Fix the failing test and open a pull request", "Pay the campsite fee, under $40"];
    const ANS = ["Try site 14, near the lake.", "You’ll need a tent and fuel.", "The test fails on line 42.", "Change the date check.", "The fee is $35.", "Pay it on the park’s site."];
    let t = 0, a = 0, d = 0, s = 0, ti = 0, bs = [], bt = 0, sf = 0;
    K.onEnter(fr, () => { t = 0; s = 0; sf = 0; steps.forEach(x => x.classList.remove("on", "go")); });
    K.raf(fr, (dt, now) => {
      fl(now);
      bt += dt; if (bt > 1500) { bt = 0; a++; aEl.textContent = a; const txt = ANS[a % ANS.length], g = S("g", { class: "ag1h-b" }, bub); const w = txt.length * 4.2 + 14; S("rect", { x: -w / 2, y: -9, width: w, height: 14, rx: 7 }, g); const tx = S("text", { x: 0, y: 1, "text-anchor": "middle", "font-size": 7.5 }, g); tx.textContent = txt; bs.push({ g, t: 0 }); if (bs.length > 3) bs.shift().g.remove(); }
      bs.forEach((b, i) => { b.t += dt / 6000; b.g.setAttribute("transform", `translate(115 ${f1(124 - (bs.length - 1 - i) * 15)})`); b.g.style.opacity = (1 - (bs.length - 1 - i) * .3).toFixed(2); });
      t += dt; sf += dt / 900;
      steps.forEach((x, i) => { x.classList.toggle("on", i < s); x.classList.toggle("go", i === s); x.querySelector(".f").style.transform = `scaleX(${i < s ? 1 : i === s ? Math.min(1, sf).toFixed(2) : 0})`; });
      if (sf >= 1) { sf = 0; s++; if (s >= 4) { d++; dEl.textContent = d; ping(dEl, "pop"); s = 0; ti = (ti + 1) % 3; task.textContent = TASKS[ti]; } }
    });
  } };
A["agent-1i"] = { html: () => {
    const r = K.rng(4); let stars = "", trees = "";
    for (let i = 0; i < 40; i++) stars += `<circle cx="${f1(r() * 460)}" cy="${f1(40 + r() * 80)}" r="${f1(.4 + r() * .7)}" class="oo1b-star"/>`;
    for (let i = 0; i < 16; i++) { const x = r() * 460, h = 18 + r() * 26; trees += `<path d="M${f1(x)} ${f1(200 - h)} l${f1(h * .28)} ${f1(h)} h${f1(-h * .56)} Z" class="ag1i-tr"/>`; }
    const STOP = [[130, "SEARCH", "tools: found site 14"], [210, "NOTES", "memory: you like the lake"], [290, "RANGER GATE", "permissions: may it book? yes"], [366, "STORE", "payments: fuel, with your OK"]];
    return `<div class="k-col ag1i" data-m="body">
      <svg viewBox="0 0 460 262" class="k-svg ag1i-svg" aria-label="A trail at night, from a house to a campsite. With only a brain, the model sits in a jar in the house window, thinking about the trip. With a body, it walks the trail and stops four times: a signpost where it searches with its tools, a notebook where it remembers what you liked, a ranger gate where it checks it's allowed to book, and a store where it pays for fuel with your approval. Then the tent goes up.">
        <defs>${GLOW}<linearGradient id="ag1iS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07101d"/><stop offset="1" stop-color="#10263c"/></linearGradient></defs>
        <rect x="0" y="38" width="460" height="224" fill="url(#ag1iS)"/>${stars}<circle cx="404" cy="62" r="11" class="ag1i-moon"/>
        <path d="M0 176 L60 120 L110 160 L170 104 L240 166 L300 118 L360 164 L420 112 L460 140 V262 H0 Z" class="ag1i-mt"/>${trees}
        <rect x="0" y="200" width="460" height="62" class="ag1i-gr"/><path d="M40 222 Q120 214 200 222 T360 220 T440 222" class="ag1i-path"/>
        <g class="ag1i-house"><path d="M14 222 V186 L40 168 L66 186 V222 Z"/><rect x="28" y="190" width="24" height="18" class="win"/></g>
        ${STOP.map(([x, a, b], i) => `<g class="ag1i-st" data-i="${i}" transform="translate(${x} 222)"><path d="M0 0 V-90" class="pole"/><rect x="-26" y="-104" width="52" height="16" rx="3" class="sign"/><text y="-93" text-anchor="middle" font-size="7" class="t-strong">${a}</text><text y="14" text-anchor="middle" font-size="6.8" class="scap">${b}</text></g>`).join("")}
        <g class="ag1i-camp"><path d="M412 222 l18 -24 l18 24 Z" class="tent" id="ag1iTent"/><path d="M402 222 l4 -8 l4 8 Z" class="fire" id="ag1iFire"/></g>
        <g id="ag1iBot" class="ag1i-bot"><g class="body">${BODYSVG()}</g>${JAR(0, 0)}</g>
        <g id="ag1iTh"></g>
        <text x="14" y="60" font-size="9" class="t-strong" id="ag1iN">CAMPING TRIP</text><text x="14" y="70" font-size="7.5" id="ag1iN2">four steps, one brain</text>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="jar">Brain in a jar</button><button type="button" class="k-b" data-v="body">With a body</button></div>
      <p class="cf1-say" id="ag1iSay"></p>
    </div>${ACAP}`; },
  init: fr => {
    const col = $(fr, ".ag1i"), say = $(fr, "#ag1iSay"), bot = $(fr, "#ag1iBot"), th = $(fr, "#ag1iTh"), sts = $$(fr, ".ag1i-st"), tent = $(fr, "#ag1iTent"), legs = $(fr, '#ag1iBot [data-p="legs"]'), n1 = $(fr, "#ag1iN"), fl = FLICK(fr);
    const XS = [130, 210, 290, 366];
    let mode = "body", x = 40, wait = 0, si = 0, thinks = [], acc = 0, wi = 0;
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = JSAY[v]; x = 40; si = 0; wait = 0; sts.forEach(s => s.classList.remove("on")); tent.classList.remove("on"); n1.textContent = v === "jar" ? "STUCK AT HOME" : "CAMPING TRIP"; }, "body");
    K.raf(fr, (dt, now) => {
      fl(now);
      if (mode === "jar") { bot.setAttribute("transform", "translate(40 196) scale(.42)"); acc += dt; if (acc > 1500) { acc = 0; const s = ["site 14 looks good", "need fuel", "is booking OK?", "pack the tent"][wi++ % 4], g = S("g", { class: "ag1b-th" }, th); const w = s.length * 4.3 + 12; S("rect", { x: -w / 2, y: -9, width: w, height: 13, rx: 6.5 }, g); const tx = S("text", { x: 0, y: 0, "text-anchor": "middle", "font-size": 7.5 }, g); tx.textContent = s; thinks.push({ e: g, t: 0, x: 70 + rnd() * 60 }); }
        thinks = thinks.filter(o => { o.t += dt / 4200; o.e.setAttribute("transform", `translate(${f1(o.x)} ${f1(164 - o.t * 70)})`); o.e.style.opacity = Math.min(1, (1 - o.t) * 2).toFixed(2); if (o.t >= 1) { o.e.remove(); return false; } return true; }); return; }
      thinks.forEach(o => o.e.remove()); thinks = [];
      if (wait > 0) { wait -= dt; } else if (si < 4 && x >= XS[si] - 4) { sts[si].classList.add("on"); ping(sts[si], "hit"); si++; wait = 900; } else if (x < 440) { x += dt / 1000 * 34; } else { tent.classList.add("on"); x += 0; if ((wait -= dt) < -2600) { x = 40; si = 0; sts.forEach(s => s.classList.remove("on")); tent.classList.remove("on"); wait = 0; } }
      const walk = wait <= 0 && x < 440, sw = walk ? Math.sin(now / 120) : 0;
      bot.setAttribute("transform", `translate(${f1(Math.min(x, 420))} ${f1(158 - Math.abs(sw) * 1.5)}) scale(.55)`);
      legs.setAttribute("transform", `rotate(${f1(sw * 8)} 0 76)`);
    });
  } };
const OHEAD = (cx, cy, s = 1) => `<g transform="translate(${cx} ${cy}) scale(${s})" class="agxo-head"><path d="M-32 10 Q-36 -42 0 -48 Q36 -42 32 10 Q32 32 0 36 Q-32 32 -32 10 Z" class="ag1d-head"/><circle cx="0" cy="-10" r="24" fill="url(#agxG)" class="ag1b-glow"/>${NET(0, -12, 16, 18, 14, 21)}<ellipse cx="-12" cy="16" rx="4" ry="5" class="ag1d-eye"/><ellipse cx="12" cy="16" rx="4" ry="5" class="ag1d-eye"/></g>`;
const arms = (g, n) => [...Array(n)].map((_, i) => { const a = S("g", { class: "ag1d-arm" }, g); return { o: S("path", { class: "o" }, a), n: S("path", { class: "n" }, a), su: [...Array(7)].map(() => S("circle", { r: 1.5, class: "su" }, a)), i }; });
const drawArm = (a, bx, by, ex, ey, now, sig, wob = 9) => {
  const w = wob * Math.sin(now / 520 + a.i * 1.7), c1x = bx + (ex - bx) * .15 + w, c1y = by + 36, c2x = ex - (ex - bx) * .35 - w * .6, c2y = ey + w * .5;
  const d = `M${f1(bx)} ${f1(by)} C${f1(c1x)} ${f1(c1y)} ${f1(c2x)} ${f1(c2y)} ${f1(ex)} ${f1(ey)}`; a.o.setAttribute("d", d); a.n.setAttribute("d", d);
  const L = a.o.getTotalLength(); a.su.forEach((s, j) => { const p = a.o.getPointAtLength(L * (.2 + j * .11)); s.setAttribute("cx", f1(p.x)); s.setAttribute("cy", f1(p.y)); s.classList.toggle("lit", sig != null && Math.abs(sig - (.2 + j * .11)) < .08); });
};
const OSAY = {
  brain: "<b>Arms curled:</b> the brain alone. Ask any frontier model what to pack for a camping trip and you’ll get a good list, but it can’t reach anything to act on it.",
  body: "<b>Arms out:</b> Anthropic calls agents “systems where LLMs dynamically direct their own processes and tool usage.” One brain decides; the harness, with its tools, memory, permissions and payments, is the set of arms that reach the world."
};
A["agent-1j"] = { html: () => {
    const T = [[56, 150, "BROWSER", "searched campsites"], [124, 196, "CALENDAR", "checked next weekend"], [316, 196, "STORE", "bought fuel, your OK"], [384, 150, "NOTES", "saved: likes the lake"]];
    let ray = ""; [80, 200, 320].forEach(x => ray += `<path d="M${x} 38 L${x - 50} 262 H${x + 40} Z" class="ag1c-ray"/>`);
    let coral = ""; const r = K.rng(12); for (let i = 0; i < 18; i++) { const x = r() * 460, h = 8 + r() * 18; coral += `<path d="M${f1(x)} 244 q${f1(-4 - r() * 4)} ${f1(-h / 2)} 0 ${f1(-h)} q${f1(4 + r() * 4)} ${f1(h / 2)} 0 ${f1(h)}" class="ag1j-sw"/>`; }
    const icon = i => [`<circle r="9" class="ic"/><path d="M-9 0 H9 M0 -9 Q6 0 0 9 Q-6 0 0 -9" class="ic"/>`, `<rect x="-9" y="-8" width="18" height="16" rx="2" class="ic"/><path d="M-9 -3 H9 M-3 -3 V8 M3 -3 V8" class="ic"/>`, `<path d="M-9 -6 h3 l3 10 h10 l3 -7 h-15" class="ic"/><circle cx="-1" cy="7" r="1.6" class="ic"/><circle cx="7" cy="7" r="1.6" class="ic"/>`, `<rect x="-8" y="-9" width="16" height="18" rx="1.5" class="ic"/><path d="M-4 -4 h8 M-4 0 h8 M-4 4 h5" class="ic"/>`][i];
    return `<div class="k-col ag1j" data-m="body">
      <svg viewBox="0 0 460 262" class="k-svg ag1j-svg" aria-label="An octopus on a reef where every coral is an app: a browser, a calendar, a store and a notebook. Its head holds the brain, the model. In turn, each arm reaches into one app and brings back what the camping trip needs: campsites from the browser, a free weekend from the calendar, fuel from the store with your approval, and a note of what you liked. Curl the arms and the brain can only think.">
        <defs>${GLOW}<linearGradient id="ag1jW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c2a40"/><stop offset="1" stop-color="#040a14"/></linearGradient></defs>
        <rect x="0" y="38" width="460" height="224" fill="url(#ag1jW)"/>${ray}
        <path d="M0 238 Q60 226 120 236 T240 234 T360 238 T460 232 V262 H0 Z" class="ag1j-sand"/>${coral}
        <text x="14" y="18" font-size="13" class="t-strong">One brain, and an arm in every app</text>
        <text x="14" y="33" font-size="10.5">A reef where each coral is a tool. The arms bring back what the task needs.</text>
        ${T.map(([x, y, a, b], i) => `<g class="ag1j-app" data-i="${i}" transform="translate(${x} ${y})"><path d="M-22 22 Q-26 0 -14 -16 Q0 -26 14 -16 Q26 0 22 22 Z" class="cor"/>${icon(i)}<text y="36" text-anchor="middle" font-size="8" class="t-strong">${a}</text><text y="46" text-anchor="middle" font-size="7" class="res">${b}</text></g>`).join("")}
        <g id="ag1jArms"></g>${OHEAD(220, 110)}
        <g id="ag1jBag" class="ag1j-bag" transform="translate(220 176)"><path d="M-16 0 h32 l-4 20 h-24 Z"/><text y="32" text-anchor="middle" font-size="7" class="ag1b-k">BROUGHT BACK</text><g id="ag1jIn"></g></g>
        <g id="ag1jTh"></g><g id="ag1jBub"></g>
        <text x="262" y="100" font-size="9" class="t-strong">MODEL</text><text x="262" y="110" font-size="7.5">the brain</text>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="brain">Arms curled</button><button type="button" class="k-b" data-v="body">Arms out</button></div>
      <p class="cf1-say" id="ag1jSay"></p>
    </div>${ACAP}`; },
  init: fr => {
    const col = $(fr, ".ag1j"), say = $(fr, "#ag1jSay"), A4 = arms($(fr, "#ag1jArms"), 4), apps = $$(fr, ".ag1j-app"), bin = $(fr, "#ag1jIn"), th = $(fr, "#ag1jTh"), bub = $(fr, "#ag1jBub"), fl = FLICK(fr);
    const T = [[78, 142], [140, 182], [300, 182], [362, 142]], B = [[204, 138], [214, 144], [226, 144], [236, 138]];
    let mode = "body", k = 1, cur = 0, ph = 0, items = [], bs = [], acc = 0, wi = 0;
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = OSAY[v]; }, "body");
    K.raf(fr, (dt, now) => {
      fl(now); k += ((mode === "body" ? 1 : 0) - k) * Math.min(1, dt / 600);
      ph += dt / 1600; if (ph >= 1) { ph = 0; if (mode === "body") { ping(apps[cur], "hit"); const it = S("circle", { r: 3, class: "ag1j-it" }, bin); items.push({ e: it, t: 0, i: cur }); if (items.length > 6) items.shift().e.remove(); } cur = (cur + 1) % 4; }
      A4.forEach((a, i) => { const [bx, by] = B[i], [tx, ty] = T[i], reach = i === cur ? Math.sin(Math.min(1, ph * 1.2) * Math.PI) : .25, rk = k * (.55 + .45 * reach), ex = bx + (tx - bx) * rk, ey = by + 20 * (1 - k) + (ty - by) * rk; drawArm(a, bx, by, ex, ey, now, i === cur && mode === "body" ? ph : null, 8); });
      items.forEach((o, j) => { o.e.setAttribute("cx", f1(-10 + (j % 6) * 4)); o.e.setAttribute("cy", f1(10 - (j % 2) * 3)); });
      acc += dt; if (mode === "brain" && acc > 1400) { acc = 0; const s = ["site 14?", "need fuel", "free Saturday?", "likes the lake"][wi++ % 4], g = S("g", { class: "ag1b-th" }, th); const w = s.length * 4.3 + 12; S("rect", { x: -w / 2, y: -9, width: w, height: 13, rx: 6.5 }, g); const tx = S("text", { x: 0, y: 0, "text-anchor": "middle", "font-size": 7.5 }, g); tx.textContent = s; bs.push({ e: g, t: 0, x: 160 + rnd() * 120 }); }
      bs = bs.filter(o => { o.t += dt / 4200; o.e.setAttribute("transform", `translate(${f1(o.x)} ${f1(70 - o.t * 22)})`); o.e.style.opacity = Math.min(1, (1 - o.t) * 2).toFixed(2); if (o.t >= 1 || mode !== "brain") { o.e.remove(); return false; } return true; });
    });
  } };
A["agent-1k"] = { html: () => {
    const D = [[40, 92, "browser"], [90, 66, "calendar"], [318, 66, "terminal"], [370, 92, "notes"], [52, 178, "keyboard"], [112, 200, "card reader"], [300, 200, "badge"], [362, 178, "phone"]];
    const dev = (x, y, n, i) => `<g class="ag1k-dev" data-i="${i}" transform="translate(${x} ${y})"><rect x="-22" y="-14" width="44" height="28" rx="4" class="bx"/><rect x="-18" y="-10" width="36" height="20" rx="2" class="sc"/><g class="ln">${[0, 1, 2].map(j => `<rect x="-15" y="${-7 + j * 6}" width="${16 + ((i + j) * 7) % 14}" height="2.4" rx="1"/>`).join("")}</g><text y="24" text-anchor="middle" font-size="7.5">${n}</text></g>`;
    return `<div class="k-col ag1k" data-m="body">
      <svg viewBox="0 0 460 262" class="k-svg ag1k-svg" aria-label="An octopus at a control desk with eight devices: a browser, a calendar, a terminal, notes, a keyboard, a card reader, a badge reader and a phone. Its head holds the brain, the model. With its arms out, it works all eight at once and a counter of finished actions climbs. With its arms curled, the brain can only think.">
        <defs>${GLOW}</defs>
        <text x="14" y="18" font-size="13" class="t-strong">One brain, eight arms, all at once</text>
        <text x="14" y="33" font-size="10.5">The model decides. The harness lets it work every tool in parallel.</text>
        <rect x="14" y="44" width="432" height="96" rx="6" class="ag1k-wall"/><rect x="40" y="214" width="380" height="40" rx="4" class="ag1k-desk"/>
        ${D.map(([x, y, n], i) => dev(x, y, n, i)).join("")}
        <g id="ag1kArms"></g>${OHEAD(205, 120, .9)}
        <g transform="translate(205 242)"><text text-anchor="middle" font-size="8" class="ag1b-k">ACTIONS FINISHED</text><text y="14" text-anchor="middle" font-size="14" class="ag1h-n c" id="ag1kN">0</text></g>
        <g id="ag1kTh"></g>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="brain">Arms curled</button><button type="button" class="k-b" data-v="body">Arms out</button></div>
      <p class="cf1-say" id="ag1kSay"></p>
    </div>${ACAP}`; },
  init: fr => {
    const col = $(fr, ".ag1k"), say = $(fr, "#ag1kSay"), A8 = arms($(fr, "#ag1kArms"), 8), devs = $$(fr, ".ag1k-dev"), nEl = $(fr, "#ag1kN"), th = $(fr, "#ag1kTh"), fl = FLICK(fr);
    const T = [[56, 100], [100, 80], [310, 80], [354, 100], [68, 172], [118, 190], [294, 190], [346, 172]];
    const ph = A8.map((_, i) => i * .37 % 1);
    let mode = "body", k = 1, n = 0, bs = [], acc = 0, wi = 0;
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = OSAY[v]; }, "body");
    K.raf(fr, (dt, now) => {
      fl(now); k += ((mode === "body" ? 1 : 0) - k) * Math.min(1, dt / 600);
      A8.forEach((a, i) => { const bx = 188 + (i % 4) * 11, by = 146; ph[i] += dt / (1400 + i * 170); if (ph[i] >= 1) { ph[i] = 0; if (mode === "body") { n++; nEl.textContent = n; ping(devs[i], "hit"); } }
        const [tx, ty] = T[i], rk = k * (.85 + .15 * Math.sin(ph[i] * Math.PI)), ex = bx + (tx - bx) * rk, ey = by + 18 * (1 - k) + (ty - by) * rk; drawArm(a, bx, by, ex, ey, now, mode === "body" ? ph[i] : null, 5); });
      acc += dt; if (mode === "brain" && acc > 1400) { acc = 0; const s = ["open the terminal?", "check Saturday", "pay the fee?", "text the group"][wi++ % 4], g = S("g", { class: "ag1b-th" }, th); const w = s.length * 4.3 + 12; S("rect", { x: -w / 2, y: -9, width: w, height: 13, rx: 6.5 }, g); const tx = S("text", { x: 0, y: 0, "text-anchor": "middle", "font-size": 7.5 }, g); tx.textContent = s; bs.push({ e: g, t: 0, x: [168, 244, 206][wi % 3] }); }
      bs = bs.filter(o => { o.t += dt / 4200; o.e.setAttribute("transform", `translate(${f1(o.x)} ${f1(74 - o.t * 20)})`); o.e.style.opacity = Math.min(1, (1 - o.t) * 2).toFixed(2); if (o.t >= 1 || mode !== "brain") { o.e.remove(); return false; } return true; });
    });
  } };
A["agent-1l"] = { html: () => `<div class="k-col ag1l" data-m="body">
      <svg viewBox="0 0 460 262" class="k-svg ag1l-svg" aria-label="An octopus inside a chat window on a laptop screen: the model, which talks. Inside the window it can only type answers. With a harness, its arms reach out of the screen into the room: to a calendar on the wall for memory, a filing cabinet for notes, a door lock for permissions and a shopping cart for payments.">
        <defs>${GLOW}<clipPath id="ag1lC"><rect x="150" y="66" width="160" height="104" rx="3"/></clipPath></defs>
        <text x="14" y="18" font-size="13" class="t-strong">The model lives in a chat box. The harness lets it out.</text>
        <text x="14" y="33" font-size="10.5">Inside the window it can only answer. Outside, it can act.</text>
        <rect x="0" y="40" width="460" height="222" class="ag1l-room"/><path d="M0 214 H460" class="ag1l-floor"/>
        <g class="ag1l-obj" data-i="0" transform="translate(56 92)"><rect x="-26" y="-24" width="52" height="46" rx="3" class="bx"/><rect x="-26" y="-24" width="52" height="10" rx="3" class="hd"/>${[0, 1, 2, 3].map(j => [0, 1, 2, 3, 4].map(i => `<rect x="${-22 + i * 9}" y="${-10 + j * 8}" width="6" height="5" class="c"/>`).join("")).join("")}<text y="34" text-anchor="middle" font-size="8" class="t-strong">CALENDAR</text><text y="43" text-anchor="middle" font-size="7">tools: is Saturday free?</text></g>
        <g class="ag1l-obj" data-i="1" transform="translate(404 92)"><rect x="-22" y="-30" width="44" height="56" rx="2" class="bx"/><path d="M-22 -11 H22 M-22 8 H22" class="c2"/><rect x="-5" y="-22" width="10" height="3" class="c"/><rect x="-5" y="-3" width="10" height="3" class="c"/><rect x="-5" y="16" width="10" height="3" class="c"/><text y="38" text-anchor="middle" font-size="8" class="t-strong">FILES</text><text y="47" text-anchor="middle" font-size="7">memory: notes, git</text></g>
        <g class="ag1l-obj" data-i="2" transform="translate(56 172)"><rect x="-14" y="-28" width="28" height="56" rx="2" class="bx"/><rect x="-6" y="-6" width="12" height="16" rx="2" class="c"/><path d="M-4 -6 v-5 a4 4 0 0 1 8 0 v5" class="sh"/><text y="40" text-anchor="middle" font-size="8" class="t-strong">DOOR LOCK</text><text y="49" text-anchor="middle" font-size="7">permissions</text></g>
        <g class="ag1l-obj" data-i="3" transform="translate(400 182)"><path d="M-22 -16 h6 l5 20 h24 l6 -14 h-32" class="sh"/><circle cx="-7" cy="10" r="3" class="c"/><circle cx="12" cy="10" r="3" class="c"/><text y="30" text-anchor="middle" font-size="8" class="t-strong">CART</text><text y="39" text-anchor="middle" font-size="7">payments, your OK</text></g>
        <path d="M134 176 H326 L340 196 H120 Z" class="ag1l-base"/><rect x="140" y="56" width="180" height="122" rx="7" class="ag1l-bezel"/><rect x="150" y="66" width="160" height="104" rx="3" class="ag1l-scr"/>
        <g clip-path="url(#ag1lC)"><g id="ag1lChat"></g>${OHEAD(230, 146, .5)}</g>
        <g id="ag1lArms"></g>
        <text x="230" y="208" text-anchor="middle" font-size="8" class="ag1b-k">THE MODEL, IN A CHAT WINDOW</text>
      </svg>
      <div class="k-seg"><button type="button" class="k-b" data-v="brain">Inside the chat</button><button type="button" class="k-b" data-v="body">Out in the world</button></div>
      <p class="cf1-say" id="ag1lSay"></p>
    </div>${ACAP}`,
  init: fr => {
    const col = $(fr, ".ag1l"), say = $(fr, "#ag1lSay"), A4 = arms($(fr, "#ag1lArms"), 4), objs = $$(fr, ".ag1l-obj"), chat = $(fr, "#ag1lChat"), fl = FLICK(fr);
    const T = [[82, 96], [382, 92], [70, 178], [378, 180]], B = [[222, 158], [238, 158], [226, 162], [234, 162]];
    const SAY = {
      brain: "<b>Inside the chat:</b> the model can answer anything you type, and stops at the edge of the window. Ask what to pack for a camping trip and you’ll get a good list; buying it is the hard part.",
      body: "<b>Out in the world:</b> the harness is how the model’s decisions leave the window: tools to check a calendar, memory in notes and git, permissions for what it may open, and payments with your approval. Anthropic calls that combination an agent."
    };
    let mode = "body", k = 1, cur = 0, ph = 0, msgs = [], mt = 0, mi = 0;
    const MSG = ["What should I pack?", "A tent, a stove, fuel.", "Is Saturday free?", "I can’t see your calendar."];
    K.tabs(fr, ".k-b", v => { mode = v; col.dataset.m = v; say.innerHTML = SAY[v]; }, "body");
    K.raf(fr, (dt, now) => {
      fl(now); k += ((mode === "body" ? 1 : 0) - k) * Math.min(1, dt / 700);
      ph += dt / 1500; if (ph >= 1) { ph = 0; if (mode === "body") ping(objs[cur], "hit"); cur = (cur + 1) % 4; }
      A4.forEach((a, i) => { const [bx, by] = B[i], [tx, ty] = T[i], reach = i === cur ? Math.sin(Math.min(1, ph * 1.2) * Math.PI) : .3, rk = k * (.6 + .4 * reach), ex = bx + (tx - bx) * rk, ey = by + 14 * (1 - k) + (ty - by) * rk; drawArm(a, bx, by, ex, ey, now, i === cur && mode === "body" ? ph : null, 7); a.o.parentNode.style.opacity = (.15 + .85 * k).toFixed(2); });
      mt += dt; if (mt > 1400) { mt = 0; const s = MSG[mi % 4], me = mi % 2 === 0, g = S("g", { class: "ag1l-msg" + (me ? " me" : "") }, chat); const w = s.length * 4 + 12; S("rect", { x: me ? 304 - w : 156, y: -9, width: w, height: 13, rx: 6 }, g); const tx = S("text", { x: me ? 304 - w / 2 : 156 + w / 2, y: 0, "text-anchor": "middle", "font-size": 7 }, g); tx.textContent = s; msgs.push(g); mi++; if (msgs.length > 3) msgs.shift().remove(); }
      msgs.forEach((g, i) => g.setAttribute("transform", `translate(0 ${104 + (i - msgs.length + 1) * 15})`));
    });
  } };
A["agent-1m"] = { html: () => {
    const ST = [["ASK", "Say “camping next weekend” and it plans. A search arm is enough.", "tools: search"], ["ANTICIPATE", "ChatGPT Pulse can read a connected calendar overnight and suggest what to do before a trip.", "memory + calendar"], ["ACT", "It buys, and you approve. Google’s AP2 turns that approval into a signed mandate, like tickets under a price limit.", "permissions + payments"]];
    const T = [[96, 92, "SEARCH", "tools"], [86, 196, "CALENDAR", "anticipates"], [348, 196, "MANDATE", "permissions"], [356, 104, "CHECKOUT", "payments"]];
    return `<div class="k-col ag1m" data-m="2">
      <svg viewBox="0 0 460 262" class="k-svg ag1m-svg" aria-label="An octopus whose arms grow in three steps. Ask: one arm, a search tool, and it plans when you say camping next weekend. Anticipate: a second arm reaches a calendar, the way ChatGPT Pulse reads a connected calendar overnight and suggests what to do before a trip. Act: two more arms, a signed mandate and a checkout, so it buys what you approved, the way Google's AP2 works.">
        <defs>${GLOW}</defs>
        <text x="14" y="18" font-size="13" class="t-strong">The body grows in three steps: ask, anticipate, act</text>
        <text x="14" y="33" font-size="10.5">Each step adds arms to the same brain.</text>
        ${T.map(([x, y, a, b], i) => `<g class="ag1m-t" data-i="${i}" transform="translate(${x} ${y})"><rect x="-30" y="-16" width="60" height="32" rx="5" class="bx"/><text y="-1" text-anchor="middle" font-size="8" class="t-strong">${a}</text><text y="9" text-anchor="middle" font-size="7">${b}</text></g>`).join("")}
        <g id="ag1mArms"></g>${OHEAD(224, 120)}
        <g transform="translate(150 236)" class="ag1m-stage">${ST.map(([a], i) => `<g class="ag1m-s" data-i="${i}" transform="translate(${i * 54} 0)"><circle r="6" class="c"/><text y="16" text-anchor="middle" font-size="7.5">${a}</text></g>`).join("")}<path d="M6 0 H48 M60 0 H102" class="ln"/></g>
        <g transform="translate(316 34)"><rect width="136" height="44" rx="6" class="ag1b-log"/><text x="8" y="13" font-size="7.5" class="ag1b-k" id="ag1mK">STEP 3 · ACT</text><text x="8" y="26" font-size="7.5" id="ag1mT1"></text><text x="8" y="36" font-size="7.5" id="ag1mT2"></text></g>
      </svg>
      <div class="k-seg">${ST.map(([a], i) => `<button type="button" class="k-b" data-v="${i}">${["1 · Ask", "2 · Anticipate", "3 · Act"][i]}</button>`).join("")}</div>
      <p class="cf1-say" id="ag1mSay"></p>
    </div>${ACAP}`; },
  init: fr => {
    const col = $(fr, ".ag1m"), say = $(fr, "#ag1mSay"), A4 = arms($(fr, "#ag1mArms"), 4), tg = $$(fr, ".ag1m-t"), sg = $$(fr, ".ag1m-s"),  kk = $(fr, "#ag1mK"), fl = FLICK(fr);
    const T = [[126, 96], [116, 190], [318, 190], [326, 106]], B = [[208, 150], [216, 154], [232, 154], [240, 150]], NEED = [0, 1, 3, 3];
    const STX = [["Say “camping next weekend”", "and it plans the trip."], ["Pulse reads your calendar", "overnight, before the trip."], ["It buys. You approve", "a signed mandate first."]];
    const SAY = ["<b>Ask:</b> say “camping next weekend” and it plans. That works today, with one arm: a tool to search. Ask any frontier model what to pack and you’ll get a good list.", "<b>Anticipate:</b> a second arm reaches your calendar and memory. ChatGPT Pulse can already read a connected calendar overnight and suggest what to do before an upcoming trip.", "<b>Act:</b> the last arms carry permissions and payments. It buys, and you approve: Google’s AP2 turns approval into a signed “mandate” for the exact cart, or rules set ahead of time, like buying tickets the moment they go on sale under a price limit."];
    let st = 2, gr = [1, 1, 1, 1], cur = 0, ph = 0;
    K.tabs(fr, ".k-b", v => { st = +v; col.dataset.m = v; say.innerHTML = SAY[st]; $(fr, "#ag1mT1").textContent = STX[st][0]; $(fr, "#ag1mT2").textContent = STX[st][1]; kk.textContent = `STEP ${st + 1} · ${["ASK", "ANTICIPATE", "ACT"][st]}`; sg.forEach((s, i) => s.classList.toggle("on", i <= st)); }, "2");
    K.raf(fr, (dt, now) => {
      fl(now);
      gr = gr.map((g, i) => g + ((i <= NEED[st] ? 1 : 0) - g) * Math.min(1, dt / 500));
      ph += dt / 1400; if (ph >= 1) { ph = 0; let n = 0; do { cur = (cur + 1) % 4; n++; } while (gr[cur] < .5 && n < 5); if (gr[cur] > .5) ping(tg[cur], "hit"); }
      A4.forEach((a, i) => { const [bx, by] = B[i], [tx2, ty] = T[i], g = gr[i], ex = bx + (tx2 - bx) * g * (.9 + .1 * Math.sin(ph * Math.PI)), ey = by + (ty - by) * g; drawArm(a, bx, by, ex, ey, now, i === cur && g > .5 ? ph : null, 7 * g); a.o.parentNode.style.opacity = Math.min(1, g * 1.5).toFixed(2); tg[i].classList.toggle("on", g > .5); });
    });
  } };
})();
(function () {
  const AX = window.AX, PICK = {"terafab":{"1":"terafab-1d","2":"terafab-2d","3":"terafab-3d"},"aging":{"1":"aging-1a","2":"aging-2a","3":"aging-3a"},"health":{"1":"health-1g","2":"health-2d","3":"health-3a"},"bias":{"1":"bias-1d","2":"bias-2a","3":"bias-3a"},"asic":{"1":"asic-1f","2":"asic-2a","3":"asic-3a"},"ledger":{"1":"ledger-1a","2":"ledger-2a","3":"ledger-3a"},"robots":{"1":"robots-1e","2":"robots-2a","3":"robots-3d"},"physical":{"1":"physical-1e","2":"physical-2d","3":"physical-3a"},"light":{"1":"light-1a","2":"light-2a","3":"light-3a"},"cuda":{"1":"cuda-1d","2":"cuda-2a","3":"cuda-3b"},"circular":{"1":"circular-1c","2":"circular-2d","3":"circular-3c"},"paycheck":{"1":"paycheck-1i","2":"paycheck-2d","3":"paycheck-3a"},"contracts":{"1":"contracts-1a","2":"contracts-2d","3":"contracts-3d"},"automate":{"1":"automate-1i","2":"automate-2a","3":"automate-3a"},"agent":{"1":"agent-1l","2":"agent-2a","3":"agent-3a"},"weights":{"2":"weights-2a","3":"weights-3a"},"ooms":{"1":"ooms-1b","2":"ooms-2b","3":"ooms-3b"},"molecules":{"1":"molecules-1a"},"bloom":{"1":"bloom-1e","2":"bloom-2a","3":"bloom-3a"},"fleet":{"1":"fleet-1b","2":"fleet-2a"},"gpulife":{"1":"gpulife-1e","2":"gpulife-2a","3":"gpulife-3a"},"saas":{"1":"saas-1a","2":"saas-2a","3":"saas-3a"},"neocloud":{"2":"neocloud-2a","3":"neocloud-3a"},"builders":{"1":"builders-1b"},"moat":{"1":"moat-1b","2":"moat-2b","3":"moat-3a"},"memory":{"1":"memory-1a","2":"memory-2a","3":"memory-3a"},"heat":{"1":"heat-1b","2":"heat-2a","3":"heat-3a"},"quantum":{"1":"quantum-1a","2":"quantum-2a"},"tokens":{"1":"tokens-1a","3":"tokens-3a"},"factory":{"1":"factory-1a","2":"factory-2a"},"openclaw":{"2":"openclaw-2a","3":"openclaw-3a"},"race":{"2":"race-2b"},"silicon":{"1":"silicon-1d","3":"silicon-3d"},"droids":{"1":"droids-1a"},"screentime":{"1":"screentime-1a"}};
  Object.keys(PICK).forEach(t => {
    const k = byId[t] && byId[t].viz; if (!k || !VIZ[k]) return;
    const base = VIZ[k], bi = VIZ_INIT[k], p = PICK[t];
    VIZ[k] = () => {
      const d = document.createElement("div"); d.innerHTML = base();
      const v = d.querySelector(".viz"); if (!v) return d.innerHTML;
      if (!v.querySelector(".frame")) { const hid = document.createElement("div"); hid.className = "v-old"; while (v.firstChild) hid.appendChild(v.firstChild); v.appendChild(hid); [1, 2, 3].forEach(n => { const f = document.createElement("div"); f.className = "frame f" + n; v.appendChild(f); }); }
      [1, 2, 3].forEach(s => { const id = p[s], o = id && AX[id], fr = v.querySelector(".frame.f" + s); if (!o || !fr) return;
        const nf = document.createElement("div"); nf.className = "frame f" + s + " v2-frame"; nf.dataset.v2 = id; nf.innerHTML = o.html(fr.innerHTML);
        fr.classList.remove("f" + s); fr.classList.add("v-old"); fr.before(nf); });
      return d.innerHTML;
    };
    VIZ_INIT[k] = root => {
      try { bi && bi(root); } catch (e) { console.warn(e); }
      root.querySelectorAll(".v2-frame").forEach(fr => { const o = AX[fr.dataset.v2]; if (!o) return; K.counters(fr); try { o.init && o.init(fr, root); } catch (e) { console.warn(e); } });
    };
  });
})();
})();
