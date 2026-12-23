// The realm behind the Eye. Addresses: #eye, #eye-incoming, #eye-telegram, #eye-telegram-2021 and #eye-telegram-2021-03.
const realm = (() => {
  const root = document.querySelector("#realm"), view = root.querySelector(".view"), up = root.querySelector(".up");
  const box = root.querySelector(".viewer");
  const $ = (s, el = view) => el.querySelector(s);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const hues = [200, 338, 142, 288, 262, 92, 222, 46, 6, 26, 34, 168]; // one iris per month, to suit its frame (img/month01.webp and on)
  const telegram = "Telegram Pic Dump", incoming = "Incoming New Pics";
  const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const pad = n => String(n).padStart(2, "0");
  const now = () => { const d = new Date(); return { y: d.getFullYear(), m: d.getMonth() + 1 }; };
  const years = () => Array.from({ length: Math.max(1, now().y - eye.firstYear + 1) }, (_, i) => eye.firstYear + i);
  const ahead = (y, m) => y > now().y || (y === now().y && m > now().m);
  // Telegram pictures come from photos/list.js, one entry each: "number day hhmm width height".
  // photos/2023-10/1000.webp is the picture and photos/2023-10/small/1000.webp the copy that hangs on the wall.
  const sent = key => (window.telegramPhotos?.[key] || "").split(",").filter(Boolean).map(line => {
    const [n, d, t, w, h] = line.split(" "), day = `${+d} ${months[key.slice(5) - 1]}`;
    return { src: `photos/${key}/${n}.webp`, small: `photos/${key}/small/${n}.webp`, w: +w, h: +h, day, caption: `${day} ${key.slice(0, 4)}, ${t.slice(0, 2)}:${t.slice(2)}` };
  });
  const photos = key => [...(key === "incoming" ? [] : sent(key)), ...((key === "incoming" ? eye.incoming : eye.telegram[key]) || []).map(p => typeof p === "string" ? { src: p } : p)];
  const cover = key => { const p = photos(key)[0]; return p && (p.small || p.src); };
  const yearCover = y => eye.covers?.[y] || months.map((_, i) => cover(`${y}-${pad(i + 1)}`)).find(Boolean);
  const count = n => n === 1 ? "1 picture" : `${n} pictures`;

  // Inside a year: arches receding to a lit doorway, in that year's own colour
  const corridor = y => {
    const hue = (268 + (y - 2018) * 137) % 360, arch = (w, h) => `M${-w} 210V${-h + w}A${w} ${w} 0 0 1 ${w} ${-h + w}V210Z`;
    return `<svg class="deep" viewBox="-170 -290 340 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${each(7, i => {
      const k = .74 ** i;
      return `<path d="${arch(182 * k, 300 * k)}" fill="hsl(${hue + i * 5} ${62 - i * 3}% ${11 + i * i * 1.9}%)" stroke="#0c0713" stroke-width="${5 * k}"/><path d="${arch(174 * k, 292 * k)}" fill="none" stroke="${i % 2 ? "#ff2e74" : "#f3d67a"}" stroke-width="${2.6 * k}"/>`;
    })}</svg>`;
  };
  const gate = y => `<li><a class="gate" href="#eye-telegram-${y}"><span class="depths">${corridor(y)}</span><img class="art" src="img/gate.webp" width="520" height="900" alt=""><span class="year">${y}</span></a></li>`;

  // Inside the messenger's ring: signals on the wire. The rings tap out TELEGRAM in Morse code.
  const morse = "- . .-.. . --. .-. .- --";
  const signal = () => {
    let at = 0;
    const marks = [...morse].flatMap(c => { const n = c === "-" ? 3 : c === "." ? 1 : 0; const s = n ? [[at, n]] : []; at += n ? n + 1 : 2; return s; });
    const ring = (r, w, turn) => {
      const p = a => `${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`, u = 2 * Math.PI / (at + 2);
      return `<g class="turn" style="--t:${Math.abs(turn)}s;--d:${turn < 0 ? "reverse" : "normal"}"><path stroke-width="${w}" d="${marks.map(([s, n]) => `M${p(s * u)}A${r} ${r} 0 0 1 ${p((s + n) * u)}`).join("")}"/></g>`;
    };
    return `<svg class="deep" viewBox="-170 -170 340 340" aria-hidden="true"><defs><radialGradient id="wire"><stop offset="0" stop-color="#f4fdff"/><stop offset=".16" stop-color="#9be4ff"/><stop offset=".45" stop-color="#1f8fd0"/><stop offset="1" stop-color="#071a3c"/></radialGradient></defs>
      <circle r="170" fill="url(#wire)"/><g fill="none" stroke="#d9f6ff">${ring(146, 7, 90)}${ring(118, 6, -70)}${ring(92, 5, 52)}${ring(68, 4, -38)}${ring(47, 3, 28)}</g></svg>`;
  };
  // Inside the lens: blank plates flying in from a far light
  const arrivals = () => `<svg class="deep" viewBox="-170 -170 340 340" aria-hidden="true"><defs><radialGradient id="flash"><stop offset="0" stop-color="#fffbe9"/><stop offset=".2" stop-color="#ffd27a"/><stop offset=".5" stop-color="#ff2e74"/><stop offset="1" stop-color="#2a0838"/></radialGradient></defs>
    <circle r="170" fill="url(#flash)"/><g stroke="#fff4c8" stroke-width="1.5" opacity=".55">${each(36, i => `<path d="M0-${26 + i % 3 * 12}V-170" transform="rotate(${i * 10})"/>`)}</g>
    ${each(9, i => `<g transform="rotate(${i * 137})"><g class="plate" style="--w:${(-i * .9).toFixed(1)}s;--at:${.25 + i * .09}"><rect x="-17" y="-21" width="34" height="42" fill="#f1ecda" stroke="#2a0838" stroke-width="2"/><rect x="-12" y="-16" width="24" height="25" fill="${["#4a1a5e", "#1f8fd0", "#174a52"][i % 3]}"/></g></g>`)}</svg>`;
  const main = (id, art, inside, name) => `<a class="main ${id}" href="#eye-${id}"><span class="float"><span class="depths">${inside}</span><img class="art" src="img/${art}.webp" width="940" height="560" alt=""></span><span class="plaque">${name}</span><img class="mirror" src="img/${art}.webp" alt=""></a>`;

  // A month: an eye whose iris is the way in
  const almond = "M57 221.6A189 189 0 0 1 403 221.6A189 189 0 0 1 57 221.6Z";
  const spikes = (n, long, short) => `M${each(n * 2, i => { const a = i * Math.PI / n, k = i % 2 ? short : long; return `${i ? "L" : ""}${(k * Math.sin(a)).toFixed(1)} ${(-k * Math.cos(a)).toFixed(1)}`; })}Z`;
  const round = "M0-44A44 44 0 0 1 0 44A44 44 0 0 1 0-44Z";
  const pupils = { // most are round; these months have their own
    1: spikes(6, 52, 27), // ice crystal
    2: "M0 46C-20 26-48 8-48-16C-48-40-14-46 0-22C14-46 48-40 48-16C48 8 20 26 0 46Z", // heart
    7: spikes(5, 54, 24), // star
    8: spikes(12, 52, 38), // sun
    10: "M0-66C26-30 26 30 0 66C-26 30-26-30 0-66Z", // cat's eye
    12: spikes(4, 60, 20), // north star
  };
  const iris = m => {
    const h = hues[m - 1], pupil = pupils[m] || round;
    return `<svg class="deep" viewBox="0 0 460 400" aria-hidden="true"><defs><clipPath id="lids${m}"><path d="${almond}"/></clipPath>
      <radialGradient id="iris${m}"><stop offset=".34" stop-color="hsl(${h} 90% 78%)"/><stop offset=".62" stop-color="hsl(${h} 72% 46%)"/><stop offset="1" stop-color="hsl(${h + 16} 70% 15%)"/></radialGradient>
      <radialGradient id="white${m}" gradientUnits="userSpaceOnUse" cx="215" cy="215" r="185"><stop offset=".5" stop-color="#f1ecda"/><stop offset="1" stop-color="#3f6a74"/></radialGradient></defs>
      <g clip-path="url(#lids${m})"><rect width="460" height="400" fill="url(#white${m})"/>
      <g class="iris" transform="translate(230 221.6)"><circle r="98" fill="url(#iris${m})" stroke="#0c0713" stroke-width="6"/>
      <path d="${each(60, i => { const a = i * Math.PI / 30, r = 78 + (i * 7 % 5) * 4; return `M${(40 * Math.cos(a)).toFixed(1)} ${(40 * Math.sin(a)).toFixed(1)}L${(r * Math.cos(a + .05)).toFixed(1)} ${(r * Math.sin(a + .05)).toFixed(1)}`; })}" stroke="hsl(${h} 95% 88%)" stroke-width="1.6" opacity=".6"/>
      <path class="pupil" d="${pupil}"/><path class="glow" d="${pupil}"/><circle cx="-27" cy="-31" r="11" fill="#fff" opacity=".9"/></g>
      <path d="M57 221.6A189 189 0 0 1 403 221.6V100H57Z" transform="translate(0 16)" fill="none" stroke="#0c0713" stroke-opacity=".35" stroke-width="34"/></g></svg>`;
  };
  const frame = m => `<img class="art" src="img/month${pad(m)}.webp" width="560" height="500" alt="">`;
  const oeil = (y, m) => {
    const shut = ahead(y, m), a = (m - 1) * Math.PI / 6, n = photos(`${y}-${pad(m)}`).length;
    const inside = `<span class="oeil dressed"><span class="ball">${iris(m)}<img class="lid" src="img/lid.webp" alt=""></span>${frame(m)}</span><span class="plaque">${months[m - 1]}</span>${n ? `<span class="count">${count(n)}</span>` : ""}`;
    return `<li style="--x:${Math.sin(a).toFixed(3)};--y:${rows[Math.min(m - 1, 13 - m)]};--i:${m}">${shut ? `<span class="month shut">${inside}<span class="count">Not here yet</span></span>` : `<a class="month" href="#eye-telegram-${y}-${pad(m)}">${inside}</a>`}</li>`;
  };

  const rows = [-1, -.9, -.56, 0, .56, .9, 1]; // January to July down the wheel, spread so the frames keep clear of each other

  const steps = (before, after) => `<nav class="beside" aria-label="Nearby">${before ? `<a href="${before[0]}">${before[1]}</a>` : ""}${after ? `<a href="${after[0]}">${after[1]}</a>` : ""}</nav>`;

  const pages = {
    doors() {
      view.innerHTML = `<h2 tabindex="-1">The Eye</h2><div class="mains">${main("telegram", "herald", signal(), telegram)}${main("incoming", "lens", arrivals(), incoming)}</div>`;
      if (cover("incoming")) hang($(".incoming .depths"), cover("incoming"));
    },
    years() {
      const all = years(), back = Math.floor(all.length / 2); // the earlier years stand behind
      view.innerHTML = `<h2 tabindex="-1">${telegram}</h2><div class="years${all.length % 2 ? "" : " even"}" style="--n:${all.length - back}"><ul class="gates rear">${all.slice(0, back).map(gate).join("")}</ul><ul class="gates fore">${all.slice(back).map(gate).join("")}</ul></div>`;
      all.forEach(y => { const src = yearCover(y); if (src) hang($(`[href="#eye-telegram-${y}"] .depths`), src); });
    },
    months(y) {
      const near = n => years().includes(n) && [`#eye-telegram-${n}`, n];
      view.innerHTML = `<div class="wheel"><svg class="orbit" viewBox="-100 -100 200 200" preserveAspectRatio="none" aria-hidden="true"><ellipse rx="78" ry="78"/><ellipse class="hot" rx="60" ry="60"/><ellipse rx="96" ry="96"/></svg>
        <div class="hub"><h2 tabindex="-1">${y}</h2>${steps(near(y - 1), near(y + 1))}</div><ol>${each(12, i => oeil(y, i + 1))}</ol></div>`;
    },
    pictures(key, name, before, after, month) {
      const all = photos(key);
      view.innerHTML = `<h2 tabindex="-1">${name}</h2>${all.length ? `<div class="wall"></div>` : `<div class="empty">${month ? `<span class="oeil dressed"><span class="ball"><img src="img/lid.webp" alt=""></span>${frame(month)}</span>` : `<span class="oeil"><img src="img/lid.webp" alt=""><img class="art" src="img/oeil.webp" width="460" height="400" alt=""></span>`}<p>No pictures here yet.</p></div>`}${steps(before, after)}`;
      let day, ul;
      all.forEach((p, i) => {
        if (!ul || p.day !== day) { // each day's pictures hang together under its date
          day = p.day;
          if (day) { const h = document.createElement("h3"); h.textContent = day; $(".wall").append(h); }
          ul = document.createElement("ul"); ul.className = day ? "hung rows" : "hung"; $(".wall").append(ul);
        }
        const li = document.createElement("li"), b = document.createElement("button"), im = new Image();
        if (p.w) { im.width = p.w; im.height = p.h; li.style.setProperty("--r", Math.min(2.4, Math.max(.5, p.w / p.h)).toFixed(3)); }
        im.loading = "lazy"; im.src = p.small || p.src; im.alt = p.caption || `${name}, picture ${i + 1}`;
        b.append(im); li.append(b);
        if (p.caption && !p.day) { const c = document.createElement("p"); c.textContent = p.caption; li.append(c); }
        b.addEventListener("click", () => open(all, i));
        ul.append(li);
      });
    },
  };
  const hang = (el, src) => { const im = new Image(); im.className = "cover"; im.alt = ""; im.src = src; el.append(im); };

  // One picture, full size
  let shown = [], at = 0;
  const open = (all, i) => {
    shown = all; at = (i + all.length) % all.length;
    const p = all[at], im = $("img", box);
    im.src = p.src; im.alt = p.caption || `Picture ${at + 1} of ${all.length}`;
    $("p", box).textContent = p.caption || "";
    box.classList.toggle("one", all.length < 2);
    if (!box.open) box.showModal();
  };
  $(".prev", box).addEventListener("click", () => open(shown, at - 1));
  $(".next", box).addEventListener("click", () => open(shown, at + 1));
  $(".shut", box).addEventListener("click", () => box.close());
  box.addEventListener("click", e => { if (e.target === box) box.close(); });
  box.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") open(shown, at - 1);
    if (e.key === "ArrowRight") open(shown, at + 1);
    if (e.key === "Escape") e.stopPropagation(); // closes the picture, not the room
  });

  // Portals are entered from where they stand
  root.addEventListener("click", e => {
    const a = e.target.closest(".view a");
    if (!a) return;
    const r = a.getBoundingClientRect(), v = view.getBoundingClientRect();
    view.style.transformOrigin = `${r.left - v.left + r.width / 2}px ${r.top - v.top + r.height / 2}px`;
  });

  let here = "", depth = -1;
  return {
    // Shows the page for an address, or hides the realm. Returns its title, or nothing when the address is elsewhere.
    show(hash) {
      const [, key] = hash.match(/^#eye(?:-(.+))?$/) || [];
      const inside = /^#eye(-|$)/.test(hash);
      if (box.open) box.close();
      root.hidden = !inside;
      if (!inside) { here = ""; depth = -1; return; }
      const [, y, m] = (key || "").match(/^telegram-(\d{4})(?:-(\d\d))?$/) || [];
      const year = years().includes(+y) && +y, month = year && +m >= 1 && +m <= 12 && !ahead(year, +m) && +m;
      let title = "The Eye", parent = "#", back = "Back to the doors", deep = 0;
      if (month) {
        const step = n => { const t = year * 12 + month - 1 + n, yy = Math.floor(t / 12), mm = t % 12 + 1; return years().includes(yy) && !ahead(yy, mm) && [`#eye-telegram-${yy}-${pad(mm)}`, `${months[mm - 1]} ${yy}`]; };
        title = `${months[month - 1]} ${year}`; parent = `#eye-telegram-${year}`; back = `Back to ${year}`; deep = 3;
        pages.pictures(`${year}-${pad(month)}`, title, step(-1), step(1), month);
      } else if (year) {
        title = String(year); parent = "#eye-telegram"; back = `Back to ${telegram}`; deep = 2;
        pages.months(year);
      } else if (/^telegram/.test(key)) {
        title = telegram; parent = "#eye"; back = "Back to The Eye"; deep = 1;
        pages.years();
      } else if (key === "incoming") {
        title = incoming; parent = "#eye"; back = "Back to The Eye"; deep = 3;
        pages.pictures("incoming", incoming);
      } else pages.doors();
      up.href = parent; up.textContent = back;
      root.dataset.depth = deep;
      root.scrollTop = 0;
      view.classList.remove("deeper", "higher");
      if (depth >= 0) { void view.offsetWidth; view.classList.add(deep < depth ? "higher" : "deeper"); }
      const from = deep < depth && [...view.querySelectorAll("a")].find(a => a.hash === here || here.startsWith(a.hash + "-"));
      (from || $("h2")).focus({ preventScroll: !from });
      here = "#eye" + (key ? "-" + key : ""); depth = deep;
      return title;
    },
    up() { location.hash = up.getAttribute("href"); },
    get open() { return !root.hidden && !box.open; },
  };
})();
