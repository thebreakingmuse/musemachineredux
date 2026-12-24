// The realm behind the Music door: a night country of instruments under a sky that is played like one.
// Addresses: #lyre, and #lyre-<id> for each portal listed under `music` in content.js.
const concert = (() => {
  const root = document.querySelector("#music"), view = root.querySelector(".view"), up = root.querySelector(".up"), stage = root.querySelector(".stage");
  const calm = matchMedia("(prefers-reduced-motion: reduce)"), tall = matchMedia("(max-aspect-ratio: 1/1)");
  const door = portals.find(p => p.id === "lyre"), name = door.name;
  const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const TAU = Math.PI * 2;

  // Inside each portal. "rings": the years of a tree, cut like the grooves of a record. "blank": staves with nothing written on them yet.
  const ring = (r, seed) => `M${each(48, i => { const a = i * TAU / 48, k = r + r * .045 * Math.sin(a * 3 + seed * .35) + r * .03 * Math.sin(a * 5 - seed * .22); return `${i ? "L" : ""}${(k * Math.cos(a)).toFixed(1)} ${(k * Math.sin(a)).toFixed(1)}`; })}Z`;
  const insides = {
    rings: () => `<svg class="deep" viewBox="-170 -170 340 340" aria-hidden="true"><defs><radialGradient id="heartwood"><stop offset="0" stop-color="#fff7dc"/><stop offset=".14" stop-color="#ffd27a"/><stop offset=".5" stop-color="#b4502a"/><stop offset="1" stop-color="#2a0838"/></radialGradient></defs>
      <circle r="172" fill="url(#heartwood)"/><g fill="none" stroke="#ffe39a" stroke-linejoin="round">${each(6, g => `<g class="turn" style="--t:${70 + g * 22}s;--d:${g % 2 ? "reverse" : "normal"}">${each(3, i => { const n = g * 3 + i; return `<path d="${ring(20 + n * 9, n)}" stroke-width="${i ? 1.3 : 3}" opacity="${i ? .55 : .9}"/>`; })}<circle cx="${20 + g * 27}" r="${4.5 - g * .3}" fill="#ff2e74" stroke="#ffd9e4" stroke-width="1"/></g>`)}</g></svg>`,
    blank: () => `<svg class="deep" viewBox="-170 -170 340 340" aria-hidden="true"><defs><radialGradient id="unheard"><stop offset="0" stop-color="#d8fff6"/><stop offset=".22" stop-color="#58cfc4"/><stop offset=".6" stop-color="#2a4a86"/><stop offset="1" stop-color="#150a2c"/></radialGradient></defs>
      <circle r="172" fill="url(#unheard)"/><g fill="none" stroke="#eafffb" stroke-width="1.6">${each(4, s => `<g class="drift" style="--t:${9 + s * 2}s" opacity="${.35 + s * .15}">${each(5, l => { const y = -128 + s * 72 + l * 9; return `<path d="M-230 ${y}q38-22 76 0t76 0t76 0t76 0t76 0t76 0"/>`; })}</g>`)}</g></svg>`,
  };
  const portal = (p, tag, attrs) => `<${tag} class="stand" ${attrs}><span class="float"><span class="depths">${insides[p.inside]()}</span><img class="art" src="img/music/${p.art}.webp" width="760" height="760" alt=""></span>`;

  const pages = {
    doors() {
      view.innerHTML = `${door.title ? `<h2 class="lettered" tabindex="-1"><img src="${door.title}" alt="${name}"></h2>` : `<h2 tabindex="-1">${name}</h2>`}<div class="stands">${music.map(p => `${portal(p, "a", `href="#lyre-${p.id}"`)}<span class="plaque"></span></a>`).join("")}</div>`;
      music.forEach((p, i) => { view.querySelectorAll(".plaque")[i].textContent = p.name; });
    },
    room(p) {
      view.innerHTML = `<h2 tabindex="-1"></h2><div class="alone">${portal(p, "div", "")}</div></div><p>Nothing here yet.</p>`;
      view.querySelector("h2").textContent = p.name;
    },
  };

  // ---- The staff in the sky. Planets are its notes; they are born in the galaxy, drift to the ringed world, and ring the string they sit on. ----
  const canvas = stage.querySelector("canvas"), x = canvas.getContext("2d");
  const hues = [[255, 196, 107], [120, 240, 226], [255, 120, 170], [186, 140, 255], [240, 236, 218], [255, 150, 96], [130, 190, 255]];
  const rgb = (c, a = 1) => `rgba(${c.join()},${a})`;
  const notes = Array.from({ length: 11 }, (_, i) => ({ at: (i + .5) / 11, slot: [6, 3, 7, 1, 4, 5, 2, 8, 3, 0, 5][i], hue: hues[i % 7], size: 1 + (i * 5 % 4) * .13, ringed: i % 4 === 2, next: i * 1.3 }));
  let W = 0, H = 0, plucks = [];
  const course = () => tall.matches ? { a: [.02, .205], b: [.98, .205], sag: .022, gap: .0085, r: .0095, few: true } : { a: [.165, .155], b: [.855, .135], sag: .065, gap: .0135, r: .0135 };
  const base = (c, s) => ({ x: (c.a[0] + (c.b[0] - c.a[0]) * s) * W, y: (c.a[1] + (c.b[1] - c.a[1]) * s + c.sag * Math.sin(Math.PI * s)) * H });
  const lineAt = (c, k, s, t) => { // k: 0 is the top line, 4 the bottom; halves are the spaces
    const spread = .25 + .75 * Math.min(1, Math.sin(Math.PI * Math.min(1, Math.max(0, s))) * 2.2), p = base(c, s);
    let y = p.y + (k - 2) * c.gap * H * spread + Math.sin(s * 7 - t * .5) * H * .006 + Math.sin(s * 13 + t * .37) * H * .003;
    for (const q of plucks) { const d = Math.abs(q.k - k), near = Math.exp(-(((s - q.s) / .13) ** 2)); if (d < 1) y += (1 - d) * near * Math.exp(-(t - q.t) * 1.9) * Math.sin((t - q.t) * 34) * H * .0065 * q.power; }
    return { x: p.x, y };
  };
  const pluck = (k, s, t, power = 1) => { plucks.push({ k, s, t, power }); if (plucks.length > 24) plucks.shift(); };
  const size = () => {
    const r = stage.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = stage.offsetWidth; H = stage.offsetHeight;
    if (!r.width) return;
    canvas.width = W * dpr; canvas.height = H * .5 * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const draw = t => {
    const c = course();
    x.clearRect(0, 0, W, H * .5);
    plucks = plucks.filter(q => t - q.t < 2.6);
    const fade = x.createLinearGradient(c.a[0] * W, 0, c.b[0] * W, 0);
    fade.addColorStop(0, "rgba(255,190,235,0)"); fade.addColorStop(.14, "rgba(255,190,235,.85)"); fade.addColorStop(.5, "rgba(170,255,240,.9)"); fade.addColorStop(.86, "rgba(255,226,160,.85)"); fade.addColorStop(1, "rgba(255,226,160,0)");
    x.strokeStyle = fade; x.lineCap = "round";
    for (let k = 0; k < 5; k++) {
      x.beginPath();
      for (let i = 0; i <= 120; i++) { const p = lineAt(c, k, i / 120, t); x[i ? "lineTo" : "moveTo"](p.x, p.y); }
      x.globalAlpha = .16; x.lineWidth = H * .008; x.stroke();
      x.globalAlpha = 1; x.lineWidth = Math.max(1, H * .0015); x.stroke();
    }
    for (const n of c.few ? notes.slice(0, 6) : notes) {
      const s = (n.at * (c.few ? 11 / 6 : 1) + t / 95) % 1, k = 4 - n.slot / 2, p = lineAt(c, k, s, t);
      if (!calm.matches && t > n.next) { if (n.next && s > .12 && s < .88) { pluck(Math.round(k), s, t, .8); n.rung = t; } n.next = t + 5 + (n.slot * 1.7) % 6; }
      const life = Math.min(1, Math.min(s, 1 - s) * 9), ring = Math.exp(-(t - (n.rung ?? -9)) * 1.6), r = c.r * H * n.size, way = n.slot > 3 ? 1 : -1, tip = p.y + way * H * c.gap * 4.6;
      x.globalAlpha = life;
      const halo = x.createRadialGradient(p.x, p.y, r * .6, p.x, p.y, r * (3 + ring * 2));
      halo.addColorStop(0, rgb(n.hue, .45 + ring * .4)); halo.addColorStop(1, rgb(n.hue, 0));
      x.fillStyle = halo; x.fillRect(p.x - r * 5, p.y - r * 5, r * 10, r * 10);
      const sx = p.x - way * r * .92; // the stem, and a comet's tail for its flag
      x.strokeStyle = rgb(n.hue); x.lineWidth = Math.max(1.2, H * .0022);
      x.beginPath(); x.moveTo(sx, p.y); x.lineTo(sx, tip);
      if (n.slot % 2) x.quadraticCurveTo(sx + r * .3, tip - way * r * 1.1, sx + r * 1.5, tip - way * r * 1.9);
      x.stroke();
      x.save(); x.translate(p.x, p.y); x.rotate(-.35);
      if (n.ringed) { x.strokeStyle = "#ffe9b8"; x.lineWidth = r * .22; x.beginPath(); x.ellipse(0, 0, r * 1.9, r * .5, 0, Math.PI, TAU); x.stroke(); }
      const g = x.createRadialGradient(r * .4, -r * .4, r * .1, 0, 0, r * 1.15);
      g.addColorStop(0, "#fff"); g.addColorStop(.3, rgb(n.hue)); g.addColorStop(1, rgb(n.hue.map(v => Math.round(v * .28))));
      x.fillStyle = g; x.beginPath(); x.ellipse(0, 0, r * 1.12, r * .92, 0, 0, TAU); x.fill();
      if (n.ringed) { x.beginPath(); x.ellipse(0, 0, r * 1.9, r * .5, 0, 0, Math.PI); x.stroke(); }
      x.restore();
    }
    x.globalAlpha = 1;
  };
  let raf = 0;
  const tick = ms => { raf = requestAnimationFrame(tick); draw(ms / 1000); };
  const play = on => {
    cancelAnimationFrame(raf); raf = 0;
    if (!on) return;
    size();
    if (calm.matches) draw(8); else raf = requestAnimationFrame(tick);
  };
  addEventListener("resize", () => { if (!root.hidden) { size(); draw(calm.matches ? 8 : performance.now() / 1000); } });

  // Drawing the pointer across the staff plucks its lines
  let was = null;
  root.addEventListener("pointermove", e => {
    if (calm.matches || !W) return;
    const r = canvas.getBoundingClientRect(), c = course(), t = performance.now() / 1000;
    const s = ((e.clientX - r.left) / r.width - c.a[0]) / (c.b[0] - c.a[0]), y = (e.clientY - r.top) / r.width * W;
    if (was && s > 0 && s < 1) for (let k = 0; k < 5; k++) { const l = lineAt(c, k, s, t).y; if ((was.y - l) * (y - l) < 0) pluck(k, s, t, 1.5); }
    was = { y };
  });

  // Portals are entered from where they stand
  root.addEventListener("click", e => {
    const a = e.target.closest("a.stand");
    if (!a) return;
    const r = a.getBoundingClientRect(), v = view.getBoundingClientRect();
    view.style.transformOrigin = `${r.left - v.left + r.width / 2}px ${r.top - v.top + r.height / 2}px`;
  });

  let depth = -1, from;
  return {
    // Shows the page for an address, or hides the realm. Returns its title, or nothing when the address is elsewhere.
    show(hash) {
      const inside = /^#lyre(-|$)/.test(hash);
      const arriving = inside && root.hidden;
      root.hidden = !inside;
      if (!inside) { depth = -1; play(false); return; }
      if (arriving) play(true);
      const p = music.find(p => hash === `#lyre-${p.id}`), deep = p ? 1 : 0;
      if (p) pages.room(p); else pages.doors();
      up.href = p ? "#lyre" : "#";
      up.textContent = p ? `Back to ${name}` : "Back to the doors";
      root.dataset.depth = deep;
      root.scrollTop = 0;
      view.classList.remove("deeper", "higher");
      if (depth >= 0) { void view.offsetWidth; view.classList.add(deep < depth ? "higher" : "deeper"); }
      const back = deep < depth && view.querySelector(`a[href="#lyre-${from}"]`);
      (back || view.querySelector("h2")).focus({ preventScroll: !back });
      depth = deep; from = p?.id;
      return p ? p.name : name;
    },
    up() { location.hash = up.getAttribute("href"); },
    get open() { return !root.hidden; },
  };
})();
