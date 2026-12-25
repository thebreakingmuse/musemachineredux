{
  const $ = (s, el = document) => el.querySelector(s);
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const img = (file, cls) => `<img class="${cls}" src="img/${file}.webp" alt="">`;
  const svg = (cls, body) => `<svg class="${cls}" viewBox="-1.22 -1.22 2.44 2.44">${body}</svg>`;

  // Friends
  const list = $(".friends");
  friends.forEach(f => {
    const li = document.createElement("li");
    li.innerHTML = `<div class="face"><img class="photo"><img class="ring" src="img/${f.border}.webp" alt=""></div><span class="plaque"></span>`;
    $(".photo", li).src = f.photo;
    $(".photo", li).alt = `Portrait of ${f.name}`;
    $(".plaque", li).textContent = f.name;
    list.append(li);
  });

  // The heavens behind the sun: seven planets and seven moon phases on a slowly turning wheel,
  // a seven-pointed star, and rays that run straight, waved, dotted or tipped with stars
  const planets = [
    `<circle r="8"/><circle r="1.5"/>`, // Sun
    `<path d="M4-9A9 9 0 1 0 4 9A7.5 7.5 0 0 1 4-9Z"/>`, // Moon
    `<circle cy="-1" r="5"/><path d="M0 4V11M-4 8H4M-5-11A5 5 0 0 0 5-11"/>`, // Mercury
    `<circle cy="-4" r="5.5"/><path d="M0 1.5V11M-4.5 6.5H4.5"/>`, // Venus
    `<circle cx="-2" cy="2" r="6"/><path d="M2.5-2.5L9-9M3.5-9H9V-3.5"/>`, // Mars
    `<path d="M-7-6C-5-11 2-10 1-4C0 1-4 4-7 4.5H8M4.5-9V10"/>`, // Jupiter
    `<path d="M-3-11V6M-7-7H2M-3-1C0-5 6-4 5.5 1C5 5 2 6 3 9C3.5 11 6 11 7 9"/>`, // Saturn
  ];
  const phase = i => { // 0 to 6: new, waxing, full in the middle, waning
    const lit = 1 - Math.abs(i - 3) / 3, side = i > 3 ? -1 : 1, rx = Math.abs(1 - 2 * lit) * 7;
    return `<circle r="7"/>` + (lit ? `<path transform="scale(${side} 1)" fill="#f1ecda" stroke="none" d="M0-7A7 7 0 0 1 0 7A${rx} 7 0 0 ${lit > .5 ? 1 : 0} 0-7Z"/>` : "");
  };
  const spin = (deg, body) => `<g transform="rotate(${deg})">${body}</g>`;
  const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const point = (deg, r) => `${(r * Math.sin(deg * Math.PI / 180)).toFixed(1)} ${(-r * Math.cos(deg * Math.PI / 180)).toFixed(1)}`;
  const wave = "M0-268" + each(14, i => `q${i % 2 ? -7 : 7}-7 0-14`);
  $(".heavens").innerHTML = `<defs><radialGradient id="fade" gradientUnits="userSpaceOnUse" r="500" cx="0" cy="0"><stop offset=".5" stop-color="#e6c766"/><stop offset="1" stop-color="#e6c766" stop-opacity="0"/></radialGradient></defs>
    <g stroke="url(#fade)">${each(84, i => spin(i * 360 / 84, [
      `<path d="M-3-262L0-500L3-262Z" fill="url(#fade)" stroke="none"/>`,
      `<path d="M0-262V-330" stroke-width="1"/>`,
      `<path d="${wave}" stroke-width="1.8"/>`,
      `<path d="M0-262V-330" stroke-width="1"/>`,
      `<path d="M0-266V-420" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="0 9"/>`,
      `<path d="M0-262V-318M0-326L3-334L0-342L-3-334Z" stroke-width="1.2"/>`,
    ][i % 6]))}</g>
    <path d="M${each(7, i => (i ? "L" : "") + point(i * 360 * 3 / 7, 352))}Z" stroke-width="1.4" opacity=".55"/>
    <g class="wheel"><circle r="231" stroke="#140b20" stroke-width="35" opacity=".85"/><circle r="213" stroke-width="1.6"/><circle r="249" stroke-width="1.6"/><circle r="258" stroke-width="1"/>
      ${each(120, i => spin(i * 3, `<path d="M0-249V-${i % 5 ? 254 : 258}" stroke-width="1.2"/>`))}
      ${each(7, i => spin(i * 360 / 7, `<g transform="translate(0 -231) scale(1.2)" stroke-width="2" stroke-linecap="round">${planets[i]}</g>`) + spin((i + .5) * 360 / 7, `<g transform="translate(0 -231)" stroke-width="1.4">${phase(i)}</g>`)
        + spin((i + .25) * 360 / 7, `<circle cy="-231" r="2" fill="#ff2e74" stroke="none"/>`) + spin((i + .75) * 360 / 7, `<circle cy="-231" r="2" fill="#ff2e74" stroke="none"/>`))}</g>`;

  // Orbits, centred on the machine in the muse's head
  const orbits = $(".orbits"), muse = $(".muse"), sky = $(".sky");
  const drawOrbits = () => {
    const s = sky.getBoundingClientRect(), m = muse.getBoundingClientRect();
    const cx = m.left - s.left + m.width * .503, cy = m.top - s.top + m.height * .256, flat = innerWidth > 640 ? 2.6 : .8;
    orbits.innerHTML = [.34, .48, .62].map((k, i) => {
      const rx = Math.max(s.width, 560) * k;
      return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx / flat}"${i % 2 ? "" : ' class="hot"'}/>`;
    }).join("");
  };
  const orbitWatch = new ResizeObserver(drawOrbits);
  orbitWatch.observe(sky);
  muse.addEventListener("load", drawOrbits);

  // Latches
  const ticks = Array.from({ length: 24 }, (_, i) => `<path d="M0-.27V-.35" transform="rotate(${i * 15})" stroke-width=".025"/>`).join("");
  const latches = {
    eye: img("eye", "lids") + svg("iris", `<g><circle r=".36" fill="#4b0a31" stroke-width=".05"/>${ticks}<circle class="pupil" r=".13"/></g>`),
    hand: img("plate", "behind") + img("hand", "hand"),
    key: `<div class="frame-dark"></div>` + img("frame", "behind") + img("key", "key"),
    lyre: svg("strings", [-2, -1, 0, 1, 2].map(k => `<line x1="${k * .13}" x2="${k * .1}" y1="-.6" y2=".45" style="--k:${k || .4}"/>`).join("")) + img("lyre", "lyre"),
    moon: img("dial", "dial") + img("moon", "crescent"),
  };

  // Doors
  const bays = $(".bays");
  // A muse stands on every column: one at each door's left, and one closing each row on the right.
  const onColumns = ["calliope", "euterpe", "erato", "melpomene", "urania"];
  const closing = { 2: "clio", 4: "thalia" }; // clio only appears on phones, where the doors make two rows
  const end = cls => `<span class="end ${cls}"></span>`;
  const ends = { 0: end("left"), 2: end("right phone"), 3: end("left phone"), 4: end("right") };
  const statue = (name, side) => name ? `<img class="statue ${side}" src="img/${name}.webp" width="340" height="600" alt="Statue of the muse ${name[0].toUpperCase() + name.slice(1)}">` : "";
  bays.innerHTML = portals.map((p, i) => `<li>${statue(onColumns[i], "left")}${statue(closing[i], "right")}${ends[i] || ""}<a class="bay" href="#${p.id}">
    <span class="opening"><span class="leaf r"></span><span class="leaf l"><span class="latch" style="display:block">${latches[p.latch]}</span></span></span>
    ${img("bay", "stone")}<span class="plaque"></span></a></li>`).join("");
  portals.forEach((p, i) => { $(".plaque", bays.children[i]).textContent = p.name; });

  // The eye follows the pointer
  addEventListener("pointermove", e => {
    const g = $(".bays .iris g");
    if (!g || calm.matches) return;
    const r = g.closest("svg").getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, d = Math.hypot(x, y) || 1, k = Math.min(1, d / 260);
    g.style.translate = `${x / d * k * .27}px ${y / d * k * .1}px`;
  });

  // The room behind each door: arches receding into the light
  const arch = (w, h) => `M${-w} 520V${-h + w}A${w} ${w} 0 0 1 ${w} ${-h + w}V520Z`;
  const shades = ["#174a52", "#2b6a6c", "#4d8f88", "#86b397", "#bccb8d", "#e2d88c", "#f1ecda"];
  $(".tunnel").innerHTML = shades.map((c, i) => {
    const w = 860 * .8 ** i, h = 860 * .81 ** i;
    return `<path d="${arch(w, h)}" fill="${c}" stroke="#091d29" stroke-width="${9 - i}"/><path d="${arch(w - 22 * .8 ** i, h - 22 * .8 ** i)}" fill="none" stroke="${i % 2 ? "#ff2e74" : "#f3d67a"}" stroke-width="${5 - i * .5}"/>`;
  }).join("");

  const room = $("#room"), arcade = $("#arcade");
  document.querySelectorAll("#realm, #music, #keepsakes").forEach(r => r.classList.add("enter"));
  let last;
  const show = () => {
    const inEye = realm.show(location.hash), inMusic = concert.show(location.hash), inKeep = cosmos.show(location.hash), title = inEye || inMusic || inKeep; // these three doors have realms of their own
    const p = portals.find(p => p.id === (inEye ? "eye" : inMusic ? "lyre" : inKeep ? "key" : location.hash.slice(1)));
    room.hidden = !p || !!title;
    arcade.inert = !!p;
    document.documentElement.style.overflow = p ? "hidden" : "";
    document.title = p ? `${title || p.name} | Muse Machine Redux` : "Muse Machine Redux";
    if (title) last = p.id;
    else if (p) {
      last = p.id;
      $("h2", room).textContent = p.name;
      $("p", room).textContent = `This room is empty for now. ${p.holds} will be kept here.`;
      $(".sign .latch").innerHTML = latches[p.latch];
      room.classList.add("enter");
      $("h2", room).focus({ preventScroll: true });
    } else {
      document.querySelectorAll(".bay").forEach(b => b.classList.remove("unlatch", "open"));
      if (last) $(`.bay[href="#${last}"]`).focus({ preventScroll: true });
      last = null;
    }
  };
  addEventListener("hashchange", show);
  addEventListener("keydown", e => { if (e.key !== "Escape") return; if (realm.open) realm.up(); else if (concert.open) concert.up(); else if (cosmos.open) cosmos.up(); else if (!room.hidden) location.hash = ""; });
  document.querySelectorAll(".back").forEach(a => a.addEventListener("click", e => { e.preventDefault(); location.hash = a.getAttribute("href"); }));

  const wait = ms => new Promise(r => setTimeout(r, ms));
  bays.addEventListener("click", async e => {
    const bay = e.target.closest(".bay");
    if (!bay || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if ($(".unlatch", bays)) return;
    const r = bay.getBoundingClientRect();
    document.documentElement.style.setProperty("--x", r.left + r.width / 2 + "px");
    document.documentElement.style.setProperty("--y", r.top + r.height * .6 + "px");
    bay.classList.add("unlatch");
    if (!calm.matches) { await wait(620); bay.classList.add("open"); await wait(620); }
    location.hash = bay.hash;
  });
  show();
}
