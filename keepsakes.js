// The realm behind the Keepsakes door. Addresses: #key, #key-videos, #key-videos-2026 and #key-videos-2026-03.
const cosmos = (() => {
  const root = document.querySelector("#keepsakes"), door = portals.find(p => p.id === "key");
  const $ = s => root.querySelector(s);
  const view = $(".ks-view"), up = $(".up"), sky = $(".ks-sky"), viewer = $("#ks-viewer"), stage = $(".ks-stage");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  // Flotsam: picture, left %, top %, size in vmin, seconds per drift. "wide" ones sit out on phones.
  const far = [
    ["planet", 86, 20, 17, 47], ["column", 9, 72, 16, 52], ["shell", 70, 9, 9, 41], ["watch", 30, 14, 10, 44], ["rock-b", 52, 30, 5, 38],
    ["glass", 95, 58, 12, 49], ["letter", 17, 30, 8, 43], ["rock-a", 40, 66, 5, 36], ["hand", 46, 86, 9, 50], ["cup", 3, 40, 9, 46],
  ];
  const near = [
    ["jelly", 6, 17, 23, 39], ["stair", 91, 84, 25, 45], ["watch", 82, 47, 12, 37, "wide"], ["glass", 14, 91, 17, 42], ["rock-a", 74, 93, 9, 33],
    ["letter", 97, 12, 13, 40, "wide"], ["shell", 27, 80, 11, 44, "wide"], ["rock-b", 24, 8, 7, 35, "wide"],
  ];
  const travellers = [["rock-a", 0, 24, 6, 170], ["cup", 0, 62, 12, 230], ["rock-b", 0, 84, 8, 145]];
  const bit = ([file, x, y, s, t, cls = ""], i) => `<div class="ks-bit ${cls}" style="left:${x}%;top:${y}%;--s:${s}vmin;--t:${t}s;--d:${-(i * 13.7 + 5) % t}s"><i><img src="img/keepsakes/${file}.webp" alt=""></i></div>`;
  $(".ks-far").innerHTML = far.map(bit).join("") + travellers.slice(0, 2).map((b, i) => bit([...b, "traveller"], i * 7 + 3)).join("");
  $(".ks-near").innerHTML = near.map(bit).join("") + bit([...travellers[2], "traveller"], 6);

  // The chart behind the portals: twelve signs, a seven-pointed star and the hours, in fine gold lines
  const signs = ["M-8-3C-9-10-2-11 0-2V9M8-3C9-10 2-11 0-2", "M0-2.5A5.5 5.5 0 1 0 .1-2.5M-7-9C-5-1 5-1 7-9", "M-7-9C-3-6 3-6 7-9M-7 9C-3 6 3 6 7 9M-3-7V7M3-7V7", "M-8-3A3 3 0 1 1-2-3A3 3 0 1 1-8-3C-7-9 4-9 8-6M8 3A3 3 0 1 1 2 3A3 3 0 1 1 8 3C7 9-4 9-8 6", "M-7 3A3 3 0 1 1-1 3A3 3 0 1 1-7 3M-2 1C-8-9 5-13 5-5C5 0 0 6 4 9C6 10 8 8 8 7", "M-9-7C-7-7-7-5-7-3V7M-7-4C-5-9-2-8-2-4V7M-2-4C0-9 3-8 3-4V6C3 9 5 10 8 10M3-2C7-7 11 0 1 8", "M-8 8H8M-8 3H-3C-9-9 9-9 3 3H8", "M-9-7C-7-7-7-5-7-3V7M-7-4C-5-9-2-8-2-4V7M-2-4C0-9 3-8 3-4V5C3 8 6 8 9 7M6 4L9 7L6 10", "M-7 8L8-8M1-8H8V-1M-5-1L2 6", "M-9-7C-6-7-6-4-6 4C-6-5-2-10 0-6V4C0 9-3 10-5 9M0 3A4 4 0 1 1 4 7C2 7 0 5 0 3", "M-9-1L-5-5L-2-1L2-5L5-1L9-5M-9 6L-5 2L-2 6L2 2L5 6L9 2", "M-6-9C-1-4-1 4-6 9M6-9C1-4 1 4 6 9M-7 0H7"];
  const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join(""), at360 = (deg, body) => `<g transform="rotate(${deg})">${body}</g>`;
  const star = (n, skip, r) => `M${each(n, i => { const a = i * skip * 2 * Math.PI / n; return `${i ? "L" : ""}${(r * Math.sin(a)).toFixed(1)} ${(-r * Math.cos(a)).toFixed(1)}`; })}Z`;
  $(".ks-chart").innerHTML = `<svg viewBox="-300 -300 600 600"><circle r="296"/><circle r="290"/><circle r="246"/>${each(72, i => at360(i * 5, `<path d="M0-246V-${i % 6 ? 251 : 290}"/>`))}${signs.map((d, i) => at360(i * 30 + 15, `<path class="sign" transform="translate(0 -268) scale(1.25)" d="${d}"/>`)).join("")}</svg>
    <svg class="counter" viewBox="-300 -300 600 600"><circle r="236"/><path d="${star(7, 3, 236)}"/><path d="${star(7, 2, 236)}"/><circle r="104"/><circle r="98"/>${each(7, i => at360(i * 360 / 7, `<circle class="bead" cy="-236" r="6"/>`))}${each(28, i => at360(i * 360 / 28, `<path d="M0-98V-${i % 7 ? 91 : 70}"/>`))}</svg>`;

  // The four instruments. Each layer is [picture, width %, centre x %, centre y %, how it moves]; "deep" is the galaxy
  // seen through the opening, cut to shape. The glyph under each is its planet: Moon, Sun, Mercury, Saturn.
  const lens = Array.from({ length: 48 }, (_, i) => { // the opening between Mercury's serpents
    const t = i / 48, q = t < .5 ? t * 2 : 2 - t * 2, x = .565 * Math.sin(Math.PI * q) ** .8 * (t < .5 ? 1 : -1), y = .62 - 1.31 * q;
    return `${(50 + x / 2.16 * 100).toFixed(1)}% ${(50 - y / 2.592 * 100).toFixed(1)}%`;
  }).join(",");
  const gates = {
    luna: { cut: "polygon(50% 25.5%, 75.5% 63%, 24.5% 63%)", deep: ["photos", 74, 50, 50], back: [["luna-iris", 17, 50, 53.4, "look"]], front: [["luna", 100, 50, 50]],
      glyph: "M4-9A9 9 0 1 0 4 9A7.5 7.5 0 0 1 4-9Z" },
    sol: { cut: "circle(31.5% at 50% 50%)", deep: ["videos", 64, 50, 50], back: [["sol-star", 63, 50, 50, "widdershins"]], front: [["sol-flames", 100, 50, 50, "sunwise"], ["sol-core", 27, 50, 50, "pulse"]],
      glyph: "M0-8A8 8 0 1 0 .1-8M0-1.2A1.2 1.2 0 1 0 .1-1.2" },
    mercury: { cut: `polygon(${lens})`, deep: ["messages", 66, 50, 50], back: [], front: [["mercury", 100, 50, 50], ["lips", 37, 50, 50, "pulse"]],
      glyph: "M0-6A5 5 0 1 0 .1-6M0 4V11M-4 8H4M-5-11A5 5 0 0 0 5-11" },
    aion: { cut: "circle(32% at 50% 50%)", deep: ["gifs", 65, 50, 50], back: [["aion-stone", 58, 50, 50, "widdershins"]], front: [["aion-serpents", 100, 50, 50, "sunwise"], ["loop", 20, 50, 50, "pulse"]],
      glyph: "M-3-11V6M-7-7H2M-3-1C0-5 6-4 5.5 1C5 5 2 6 3 9C3.5 11 6 11 7 9" },
  };

  // Stars that breathe, and now and then one that falls
  const canvas = $(".ks-stars"), pen = canvas.getContext("2d");
  let stars = [], falling = null, frame = 0, lastDraw = 0;
  const tints = ["#f1ecda", "#f3d67a", "#ff8fb4", "#9fe0da", "#c9b2f2"];
  const seed = () => {
    const k = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * k; canvas.height = innerHeight * k;
    stars = Array.from({ length: Math.min(260, innerWidth * innerHeight / 4200) }, () => ({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: (.5 + Math.random() ** 4 * 2.2) * k, p: Math.random() * 7, v: .2 + Math.random() * .7, c: tints[Math.floor(Math.random() ** 2 * 5)] }));
  };
  const draw = now => {
    const t = now / 1000;
    pen.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      pen.globalAlpha = .35 + .6 * (.5 + .5 * Math.sin(t * s.v + s.p));
      pen.fillStyle = s.c;
      if (s.r > 2.4) { // the big ones have four points
        const a = s.r * 3.4, b = s.r * .5;
        pen.beginPath();
        for (let i = 0; i < 8; i++) { const q = i % 2 ? b : a, h = i * Math.PI / 4; pen.lineTo(s.x + q * Math.cos(h), s.y + q * Math.sin(h)); }
        pen.fill();
      } else { pen.beginPath(); pen.arc(s.x, s.y, s.r, 0, 7); pen.fill(); }
    }
    if (!falling && Math.random() < .0035) falling = { x: canvas.width * (.2 + Math.random() * .7), y: canvas.height * Math.random() * .4, t };
    if (falling) {
      const q = (t - falling.t) / 1.6, len = canvas.width * .1, x = falling.x - q * canvas.width * .28, y = falling.y + q * canvas.width * .13;
      const g = pen.createLinearGradient(x, y, x + len, y - len * .46);
      g.addColorStop(0, "#fff"); g.addColorStop(1, "#ff2e7400");
      pen.globalAlpha = Math.max(0, Math.sin(Math.PI * Math.min(q, 1)));
      pen.strokeStyle = g; pen.lineWidth = 2; pen.beginPath(); pen.moveTo(x, y); pen.lineTo(x + len, y - len * .46); pen.stroke();
      if (q >= 1) falling = null;
    }
    pen.globalAlpha = 1;
  };
  const tick = now => {
    frame = 0;
    if (root.hidden) return;
    if (now - lastDraw > 48) { lastDraw = now; draw(now); }
    if (!calm.matches && !document.hidden) frame = requestAnimationFrame(tick);
  };
  const wake = () => { if (!frame && !root.hidden) frame = requestAnimationFrame(tick); };
  addEventListener("resize", () => { seed(); wake(); });
  document.addEventListener("visibilitychange", wake);
  addEventListener("pointermove", e => {
    if (root.hidden || calm.matches || e.pointerType === "touch") return;
    sky.style.setProperty("--px", (e.clientX / innerWidth * 2 - 1).toFixed(3));
    sky.style.setProperty("--py", (e.clientY / innerHeight * 2 - 1).toFixed(3));
  });

  // Words and lists
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  // A portal with album: "telegram" also shows the pictures of photos/list.js, the ones behind the Images door,
  // so they are stored only once. Each entry there reads "number day hhmm width height".
  const telegram = () => Object.entries(window.telegramPhotos || {}).flatMap(([month, line]) => line.split(",").filter(Boolean).map(entry => {
    const [n, d, t, w, h] = entry.split(" ");
    return { src: `photos/${month}/${n}.webp`, thumb: `photos/${month}/small/${n}.webp`, date: `${month}-${d}T${t.slice(0, 2)}:${t.slice(2)}:00`, w: +w, h: +h };
  }));
  // A portal with a lock in content.js: its list and stills lie in that folder encrypted, and only the password opens them.
  // The videos themselves are in Google Drive, so their addresses must never be listed in the open.
  // vault.json holds the real key, wrapped in one made from the password. Every other file is 12 bytes of nonce, then AES-GCM.
  const keys = {}, stills = new Map();
  const bytes = b64 => Uint8Array.from(atob(b64), c => c.charCodeAt(0));
  const fetched = async url => { const r = await fetch(url); if (!r.ok) throw new Error(`${url}: ${r.status}`); return r; };
  const unseal = async (key, url) => { const b = await (await fetched(url)).arrayBuffer(); return crypto.subtle.decrypt({ name: "AES-GCM", iv: b.slice(0, 12) }, key, b.slice(12)); };
  const enter = async (k, raw) => { // throws if the key is wrong
    const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["decrypt"]);
    (window.keepsakeMedia ||= {})[k.id] = JSON.parse(new TextDecoder().decode(await unseal(key, `${k.lock}/list.bin`)));
    delete albums[k.id];
    keys[k.id] = key;
  };
  const unlock = async (k, password) => { // false if the password is wrong
    const v = await (await fetched(`${k.lock}/vault.json`)).json();
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(password.normalize("NFKC").trim()), "PBKDF2", false, ["deriveKey"]);
    const wrap = await crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: bytes(v.salt), iterations: v.rounds }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    const raw = await crypto.subtle.decrypt({ name: "AES-GCM", iv: bytes(v.iv) }, wrap, bytes(v.key)).catch(() => null);
    if (!raw) return false;
    await enter(k, raw);
    try { sessionStorage.setItem(`key-${k.id}`, btoa(String.fromCharCode(...new Uint8Array(raw)))); } catch {} // until the tab closes
    return true;
  };
  const still = (k, x) => { // the small picture of an item, decrypted first if the portal is locked
    const i = img("");
    i.removeAttribute("src");
    const url = `${k.lock}/${x.still}.bin`;
    if (!stills.has(url)) stills.set(url, unseal(keys[k.id], url).then(b => URL.createObjectURL(new Blob([b], { type: "image/webp" }))));
    stills.get(url).then(u => { i.src = u; }, () => { stills.delete(url); i.remove(); });
    return i;
  };
  const albums = {};
  const list = id => albums[id] ||= [...(keepsakes.find(k => k.id === id)?.album === "telegram" ? telegram() : []), ...(window.keepsakeMedia?.[id] || [])];
  const count = (k, n) => `${n.toLocaleString()} ${n === 1 ? k.one : k.many}`;
  const inYear = (k, y) => list(k.id).filter(x => x.date.slice(0, 4) === y);
  const inMonth = (k, y, m) => inYear(k, y).filter(x => x.date.slice(5, 7) === m).sort((a, b) => a.date < b.date ? -1 : 1);
  const thisYear = new Date().getFullYear();
  const yearsOf = k => list(k.id).length ? [...new Set(list(k.id).map(x => x.date.slice(0, 4)))].sort().reverse() : [0, 1, 2].map(i => String(thisYear - i));
  const when = d => {
    const [y, mo, da, h = 0, mi = 0] = d.split(/\D/).map(Number);
    return new Date(y, mo - 1, da, h, mi).toLocaleString(undefined, { dateStyle: "long", timeStyle: "short" });
  };
  const heading = text => { const h = el("h2", "", text); h.tabIndex = -1; return h; };
  const title = () => { // the drawn lettering, or the name in type
    if (!door.title) return heading(door.name);
    const h = heading(""), i = new Image(); h.className = "lettered"; i.src = door.title; i.alt = door.name; h.append(i); return h;
  };
  const ul = (cls, items) => { const u = el("ul", cls); u.append(...items); return u; };
  const img = (src, cls = "") => { const i = el("img", cls); i.src = src; i.alt = ""; return i; };

  // First room: the four portals
  const portalsView = () => [title(), ul("ks-portals", keepsakes.map((k, i) => {
    const li = el("li"), a = el("a", "ks-portal"), gate = el("span", "ks-gate");
    a.href = `#key-${k.id}`;
    gate.style.setProperty("--t", 9 + i * 1.7 + "s");
    const g = gates[k.gate] || gates.sol, deep = el("span", "deeps");
    const layer = ([file, w, x, y, move = ""]) => { const n = img(`img/keepsakes/${file}.webp`, move); n.style.cssText = `width:${w}%;left:${x}%;top:${y}%`; return n; };
    deep.style.clipPath = g.cut;
    deep.append(layer([`swirl-${g.deep[0]}`, ...g.deep.slice(1), "sunwise"]));
    gate.append(deep, ...g.back.map(layer), ...g.front.map(layer));
    const label = el("span", "ks-name");
    label.innerHTML = `<svg viewBox="-13 -13 26 26" aria-hidden="true"><path d="${g.glyph}"/></svg>`;
    label.append(el("span", "", k.name));
    a.append(gate, label);
    if (list(k.id).length) a.append(el("small", "", count(k, list(k.id).length)));
    li.append(a);
    return li;
  }))];

  // Before a locked portal: the password
  const lockView = k => {
    const form = el("form", "ks-lock"), field = el("input"), go = el("button", "", "Unlock"), note = el("p", "ks-wrong"), label = el("label", "", "Password");
    field.type = "password"; field.name = field.id = "ks-password"; field.autocomplete = "current-password"; field.required = true;
    field.setAttribute("aria-describedby", note.id = "ks-wrong");
    label.htmlFor = field.id;
    note.setAttribute("role", "alert");
    form.append(label, field, go, note);
    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (go.disabled) return;
      go.disabled = true; go.textContent = "Unlocking"; note.textContent = "";
      let wrong = "The videos could not be reached. Check your connection and try again.";
      try { if (await unlock(k, field.value)) { if (form.isConnected) reopen(); return; } wrong = "That password doesn't match. Try again."; } catch (err) { console.error(err); }
      go.disabled = false; go.textContent = "Unlock"; note.textContent = wrong; field.select();
    });
    return [heading(k.name), form];
  };

  // Inside a portal: one folder for each year
  const foldersView = k => {
    const real = list(k.id).length > 0;
    const out = [heading(k.name)];
    if (!real) out.push(el("p", "ks-note", `Preview folders. The real years appear here once your ${k.many} are added.`));
    out.push(ul("ks-folders", yearsOf(k).map((y, i) => {
      const li = el("li"), a = el("a", "ks-folder"), front = el("span", "ks-front"), all = real ? inYear(k, y) : [];
      li.style.cssText = `--t:${8 + i % 4 * 1.3}s;--d:${-i * 2.9}s`;
      a.href = `#key-${k.id}-${y}`;
      a.append(img("img/keepsakes/folder-back.webp", "spine"), el("span", "tab", real ? count(k, all.length) : k.name.split(" ").pop()));
      [["10%", "-5deg"], ["34%", "2deg"], ["57%", "6deg"]].forEach(([l, r], j) => {
        const p = el("span", "ks-paper"), peek = all[Math.floor(all.length * j / 3)];
        p.style.cssText = `--l:${l};--r:${r}`;
        if (peek?.still) p.append(still(k, peek));
        else if (peek && (peek.thumb || k.id === "photos")) p.append(img(peek.thumb || peek.src));
        a.append(p);
      });
      front.append(img("img/keepsakes/folder.webp"), el("b", "", y));
      a.append(front);
      li.append(a);
      return li;
    })));
    return out;
  };

  // Inside a year: twelve moons, waxing to midsummer and waning to December
  const monthsView = (k, y) => {
    const real = list(k.id).length > 0, box = el("div", "ks-year");
    box.append(heading(y), ul("ks-moons", months.map((name, i) => {
      const m = String(i + 1).padStart(2, "0"), n = real ? inMonth(k, y, m).length : 0, open = n || !real;
      const li = el("li"), a = el(open ? "a" : "span", "ks-month" + (open ? "" : " none")), orb = el("span", "ks-orb"), h = (i * 30 - 90) * Math.PI / 180;
      li.style.cssText = `--c:${Math.cos(h).toFixed(3)};--n:${Math.sin(h).toFixed(3)}`;
      orb.style.setProperty("--m", i);
      if (open) a.href = `#key-${k.id}-${y}-${m}`;
      orb.append(el("i"), img("img/keepsakes/medal.webp"));
      a.append(orb, el("span", "plaque", name));
      if (n) a.append(el("small", "", count(k, n)));
      li.append(a);
      return li;
    })));
    return [box];
  };

  // Inside a month: the keepsakes themselves
  let shown = [], kind = null, at = 0;
  // A GIF tile holds a still, and gets its moving picture only while it is near the window, so a long wall stays light
  const watcher = new IntersectionObserver(es => es.forEach(({ target, isIntersecting }) => {
    const playing = target.querySelector("video");
    if (isIntersecting && !playing && !calm.matches) {
      const v = clip(shown[target.dataset.i], true);
      target.append(v);
      v.play().catch(() => {});
    } else if (!isIntersecting && playing) { playing.removeAttribute("src"); playing.load(); playing.remove(); }
  }), { root, rootMargin: "120px 0px" });
  const clip = (x, loop) => {
    const v = el("video");
    v.src = x.src; v.playsInline = true; v.preload = "metadata";
    if (x.thumb) v.poster = x.thumb;
    if (loop) { v.muted = v.loop = true; }
    return v;
  };
  const isVideo = x => /\.(mp4|webm|mov)$/i.test(x.src) || kind.id === "videos" || kind.id === "messages";
  const byDay = (items, k) => {
    const out = [];
    items.forEach((li, i) => {
      const day = shown[i].date.slice(0, 10);
      if (!i || day !== shown[i - 1].date.slice(0, 10)) out.push(el("h3", "ks-day", `${months[day.slice(5, 7) - 1]} ${+day.slice(8)}`), ul("ks-wall " + k.id, []));
      out.at(-1).append(li);
    });
    return out;
  };
  const tile = (k, x, i) => {
    const li = el("li"), b = el("button", "ks-item");
    li.style.setProperty("--a", k.id === "messages" ? 1 : Math.min(2.4, Math.max(.55, (x.w || 4) / (x.h || 3))).toFixed(3));
    b.setAttribute("aria-label", `Open the ${k.one} from ${when(x.date)}`);
    if (x.still) b.append(still(k, x));
    else if (!isVideo(x) || x.thumb) { const p = img(x.thumb || x.src); p.loading = "lazy"; b.append(p); }
    if (k.id === "gifs" && isVideo(x)) { b.dataset.i = i; watcher.observe(b); }
    else if (isVideo(x) && !x.thumb && !x.drive) b.append(clip(x));
    if (k.id === "videos" || k.id === "messages") b.insertAdjacentHTML("beforeend", `<svg viewBox="0 0 24 24"><path d="M6 3.5 20 12 6 20.5Z"/></svg>`);
    b.addEventListener("click", () => open(i));
    li.append(b);
    return li;
  };
  // Everything in a portal on one page, newest first
  const togetherView = k => {
    kind = k; shown = [...list(k.id)].sort((a, b) => a.date < b.date ? 1 : -1);
    if (!shown.length) return [heading(k.name), el("p", "ks-note", `Your ${k.many} will hang here once they are added.`)];
    return [heading(k.name), el("p", "ks-note", count(k, shown.length)), ul("ks-wall together " + k.id, shown.map((x, i) => tile(k, x, i)))];
  };
  const wallView = (k, y, m) => {
    kind = k; shown = inMonth(k, y, m);
    const out = [heading(`${months[m - 1]} ${y}`)];
    if (!shown.length) out.push(el("p", "ks-note", `Nothing has drifted in yet. Your ${k.many} from ${months[m - 1]} ${y} will hang here.`));
    else out.push(el("p", "ks-note", count(k, shown.length)), ...byDay(shown.map((x, i) => tile(k, x, i)), k));
    // Step to the neighbouring months that hold something
    const all = [...new Set(list(k.id).map(x => x.date.slice(0, 7)))].sort(), here = all.indexOf(`${y}-${m}`), turn = el("div", "ks-turn");
    if (here >= 0) [all[here - 1], all[here + 1]].forEach(s => {
      if (!s) return;
      const a = el("a", "", `${months[s.slice(5) - 1]} ${s.slice(0, 4)}`);
      a.href = `#key-${k.id}-${s}`;
      turn.append(a);
    });
    if (turn.children.length) out.push(turn);
    return out;
  };

  const open = i => {
    at = i;
    const x = shown[i];
    let node;
    if (x.drive) { // plays in Google Drive's own player
      node = el("iframe");
      node.src = `https://drive.google.com/file/d/${x.drive}/preview`; node.allow = "autoplay; fullscreen"; node.allowFullscreen = true;
      node.referrerPolicy = "no-referrer"; node.title = `The ${kind.one} from ${when(x.date)}`;
      node.style.setProperty("--r", ((x.w || 16) / (x.h || 9)).toFixed(3));
    } else if (isVideo(x)) {
      node = clip(x, kind.id === "gifs");
      node.controls = kind.id !== "gifs" || calm.matches;
      if (kind.id === "messages") node.className = "round";
    } else node = img(x.src);
    stage.replaceChildren(node);
    $(".ks-when").textContent = when(x.date);
    $(".ks-prev").hidden = i === 0;
    $(".ks-next").hidden = i === shown.length - 1;
    if (!viewer.open) viewer.showModal();
    if (node.play && !(kind.id === "gifs" && calm.matches)) node.play().catch(() => {});
  };
  const step = d => { if (shown[at + d]) open(at + d); };
  $(".ks-prev").addEventListener("click", () => step(-1));
  $(".ks-next").addEventListener("click", () => step(1));
  $(".ks-close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", e => { if (e.target === stage) viewer.close(); });
  viewer.addEventListener("close", () => { stage.replaceChildren(); view.querySelectorAll(".ks-item")[at]?.focus(); });
  viewer.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
    if (e.key === "Escape") e.stopPropagation(); // the dialog closes itself; don't also leave the month
  });

  view.addEventListener("click", e => {
    const a = e.target.closest(".ks-portal");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || calm.matches) return;
    e.preventDefault();
    if (view.classList.contains("ks-diving")) return;
    view.classList.add("ks-diving"); a.classList.add("dive");
    const from = location.hash;
    setTimeout(() => { if (location.hash === from) location.hash = a.hash; }, 560);
  });
  seed();

  let here = null;
  const reopen = () => { cosmos.show(location.hash); };
  // A tab that has already given the password is not asked again
  const ready = Promise.all(keepsakes.filter(k => k.lock).map(async k => {
    let raw = null;
    try { raw = sessionStorage.getItem(`key-${k.id}`); } catch {}
    if (raw) await enter(k, bytes(raw)).catch(() => {});
  }));
  ready.then(() => { if (Object.keys(keys).length && !root.hidden) reopen(); });
  return {
    // Shows the page for an address, or hides the realm. Returns its title, or nothing when the address is elsewhere.
    show(hash) {
      const inside = /^#key(-|$)/.test(hash);
      if (viewer.open) viewer.close();
      watcher.disconnect();
      root.hidden = !inside;
      if (!inside) { view.replaceChildren(); here = null; return; }
      const [, id, y, m] = hash.slice(1).split("-");
      const k = keepsakes.find(k => k.id === id), year = k && !k.together && /^\d{4}$/.test(y) ? y : null, month = year && /^(0[1-9]|1[0-2])$/.test(m) ? m : null;
      const path = ["#key", k && k.id, year, month].filter(Boolean);
      view.replaceChildren(...(k?.lock && !keys[k.id] ? lockView(k) : month ? wallView(k, year, month) : year ? monthsView(k, year) : k ? (k.together ? togetherView(k) : foldersView(k)) : portalsView()));
      view.classList.remove("ks-diving");
      view.style.animation = "none"; void view.offsetWidth; view.style.animation = "";
      sky.style.setProperty("--deep", path.length - 1);
      up.href = path.length > 1 ? path.slice(0, -1).join("-") : "#";
      up.textContent = "Back to " + (month ? year : year ? k.name : k ? door.name : "the doors");
      root.scrollTop = 0;
      // Climbing back lands on the portal, folder or moon just left
      const from = here && here.startsWith(path.join("-") + "-") && [...view.querySelectorAll("a")].find(a => a.hash === here || here.startsWith(a.hash + "-"));
      (from || $(".ks-lock input") || $("h2")).focus({ preventScroll: !from });
      here = path.join("-");
      wake();
      return month ? `${months[month - 1]} ${year}` : year || (k ? k.name : door.name);
    },
    up() { location.hash = up.getAttribute("href"); },
    get open() { return !root.hidden && !viewer.open; },
  };
})();
