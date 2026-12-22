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

  // Orbits, centred on the machine in the muse's head
  const orbits = $(".orbits"), muse = $(".muse"), sky = $(".sky");
  const drawOrbits = () => {
    const s = sky.getBoundingClientRect(), m = muse.getBoundingClientRect();
    const cx = m.left - s.left + m.width * .503, cy = m.top - s.top + m.height * .256, flat = innerWidth > 640 ? 2.6 : .8;
    orbits.innerHTML = [.2, .34, .48, .62].map((k, i) => {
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
  let last;
  const show = () => {
    const p = portals.find(p => "#" + p.id === location.hash);
    room.hidden = !p;
    arcade.inert = !!p;
    document.documentElement.style.overflow = p ? "hidden" : "";
    document.title = p ? `${p.name} | Muse Machine Redux` : "Muse Machine Redux";
    if (p) {
      last = p.id;
      $("h2").textContent = p.name;
      $(".sign .latch").innerHTML = latches[p.latch];
      room.classList.add("enter");
      $("h2").focus({ preventScroll: true });
    } else {
      document.querySelectorAll(".bay").forEach(b => b.classList.remove("unlatch", "open"));
      if (last) $(`.bay[href="#${last}"]`).focus({ preventScroll: true });
      last = null;
    }
  };
  addEventListener("hashchange", show);
  addEventListener("keydown", e => { if (e.key === "Escape" && !room.hidden) location.hash = ""; });
  $(".back").addEventListener("click", e => { e.preventDefault(); location.hash = ""; });

  const wait = ms => new Promise(r => setTimeout(r, ms));
  bays.addEventListener("click", async e => {
    const bay = e.target.closest(".bay");
    if (!bay || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if ($(".unlatch", bays)) return;
    const r = bay.getBoundingClientRect();
    room.style.setProperty("--x", r.left + r.width / 2 + "px");
    room.style.setProperty("--y", r.top + r.height * .6 + "px");
    bay.classList.add("unlatch");
    if (!calm.matches) { await wait(620); bay.classList.add("open"); await wait(620); }
    location.hash = bay.hash;
  });
  show();
}
