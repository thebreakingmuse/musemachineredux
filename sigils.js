// The sigils in the enchanted ground: one beneath each door. While a door is hovered, focused or opening,
// its sigil wakes and an ethereal light climbs from it to the door.
{
  const garden = document.querySelector(".garden"), arcade = document.querySelector("#arcade");
  const calm = matchMedia("(prefers-reduced-motion: reduce)"), mouse = matchMedia("(hover: hover)");
  const TAU = Math.PI * 2, mint = [120, 255, 226], violet = [206, 130, 255], gold = [255, 214, 130];
  const rgba = (c, a) => `rgba(${c.map(Math.round)},${a})`;
  const mix = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

  // A soft spark, drawn once in each colour
  const spark = [mint, violet, gold].map(c => {
    const s = document.createElement("canvas"), x = s.getContext("2d");
    s.width = s.height = 32;
    const g = x.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, "#fff"); g.addColorStop(.18, rgba(c, .9)); g.addColorStop(.45, rgba(c, .22)); g.addColorStop(1, rgba(c, 0));
    x.fillStyle = g; x.fillRect(0, 0, 32, 32);
    return s;
  });

  const wells = [...document.querySelectorAll(".bay")].map((bay, i) => {
    const sigil = document.createElement("i");
    sigil.className = "sigil";
    sigil.innerHTML = `<b><img src="img/sigil${i}.webp" alt=""></b>`;
    garden.append(sigil);
    return { bay, sigil, mark: sigil.querySelector("img"), power: 0, seed: i * 1.7 };
  });

  const wanted = w => !arcade.inert && (w.bay.classList.contains("unlatch") || w.bay.matches(":focus-visible") || mouse.matches && w.bay.matches(":hover"));

  const measure = w => {
    const g = garden.getBoundingClientRect(), s = w.sigil.getBoundingClientRect(), b = w.bay.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 1.5);
    const wide = Math.max(b.width, s.width) * 1.15, top = b.top + b.height * .1, foot = s.top + s.height / 2, tall = foot - top + s.height;
    Object.assign(w, { wide, tall, dpr, R: s.width / 2.36, flat: s.height / s.width, rise: foot - top, label: foot - w.bay.querySelector(".plaque").getBoundingClientRect().bottom, door: b.top + b.height * .57 - top, span: b.width });
    w.canvas.width = wide * dpr; w.canvas.height = tall * dpr;
    w.canvas.style.cssText = `left:${s.left + s.width / 2 - g.left - wide / 2}px;top:${top - g.top}px;width:${wide}px;height:${tall}px`;
  };

  const draw = (w, t) => {
    const x = w.canvas.getContext("2d"), p = w.power, { R, flat, rise: H } = w, grow = smooth(0, .85, p), reach = H * grow;
    x.setTransform(w.dpr, 0, 0, w.dpr, 0, 0);
    x.clearRect(0, 0, w.wide, w.tall);
    x.globalCompositeOperation = "lighter";
    x.translate(w.wide / 2, H);

    // The veil: a plume of light standing on the sigil
    for (const [c, r, a] of [[violet, 1.15, .38], [mint, .72, .32], [gold, .40, .30]]) {
      const waver = 1 + .06 * Math.sin(t * 2.1 + r * 9 + w.seed);
      x.save(); x.scale(R * r * waver, reach || 1);
      const g = x.createRadialGradient(0, 0, 0, 0, 0, 1);
      g.addColorStop(0, rgba(c, a * p)); g.addColorStop(.45, rgba(c, a * .55 * p)); g.addColorStop(1, rgba(c, 0));
      x.fillStyle = g; x.beginPath(); x.rect(-1, -1, 2, 1); x.fill();
      x.restore();
    }

    // Ghosts of the sigil lift off and thin out as they climb, and are gone just below the door's label
    const room = Math.max(0, w.label - R * .66 * flat - 4), climb = room * grow, ghosts = Math.min(5, Math.max(2, Math.round(room / (R * flat * 2))));
    if (w.mark.complete && w.mark.naturalWidth) for (let i = 0; i < ghosts; i++) {
      const u = (t * .2 + i / ghosts) % 1, k = R * 1.18 * (1 - .38 * u);
      x.save(); x.globalAlpha = p * .72 * smooth(0, .22, u) * (1 - smooth(.8, 1, u));
      x.translate(0, -climb * u); x.scale(1, flat); x.rotate(t * .5 + i);
      x.drawImage(w.mark, -k, -k, 2 * k, 2 * k);
      x.restore();
    }

    // Strands of light wind round one another towards the latch
    x.lineCap = "round";
    const N = 34;
    for (let s = 0; s < 6; s++) {
      const ph = s * TAU / 6 + w.seed, hue = [mint, violet, gold][s % 3], high = .78 + .22 * Math.sin(s * 2.4 + t * .9);
      let px, py;
      for (let i = 0; i <= N; i++) {
        const v = i / N, a = v * 5.2 - t * 1.5 + ph, r = R * (.86 - .52 * v + .10 * Math.sin(v * 9 + t * 1.3 + ph));
        const X = r * Math.sin(a) + R * .07 * Math.sin(v * 17 - t * 2.2 + ph * 3), Y = -reach * v * high + r * flat * Math.cos(a) * .6;
        if (i) {
          const near = .55 + .45 * Math.cos(a), al = p * near * Math.min(1, v * 6) * (1 - v) ** .7, c = mix(hue, [255, 255, 255], .35 * near);
          x.beginPath(); x.moveTo(px, py); x.lineTo(X, Y);
          x.strokeStyle = rgba(hue, al * .16); x.lineWidth = R * .11; x.stroke();
          x.strokeStyle = rgba(c, al * .8); x.lineWidth = Math.max(.7, R * .014 * (.6 + near)); x.stroke();
        }
        px = X; py = Y;
      }
    }

    // Sparks drift up among them
    for (let i = 0; i < 46; i++) {
      const h = Math.sin(i * 127.1 + w.seed) * 43758.5453, f = h - Math.floor(h), f2 = f * 97 % 1;
      const u = (f + t * (.10 + .16 * f2)) % 1, size = R * (.05 + .11 * f2) * (1 - .5 * u);
      const X = R * (1 - .45 * u) * Math.sin(i * 2.4 + t * (.4 + f) + u * 3) * (.3 + .7 * f), Y = -reach * u;
      x.globalAlpha = p * Math.min(1, u * 8) * (1 - u) ** .6 * (.6 + .4 * Math.sin(t * 5 + i));
      x.drawImage(spark[i % 3], X - size, Y - size, 2 * size, 2 * size);
    }

    // and the light gathers behind the latch
    x.globalAlpha = 1;
    const y = w.door - H, r = w.span * .46 * (1 + .05 * Math.sin(t * 2.6)), a = p * smooth(.55, 1, grow), g = x.createRadialGradient(0, y, 0, 0, y, r);
    g.addColorStop(0, rgba(gold, .10 * a)); g.addColorStop(.55, rgba(mint, .26 * a)); g.addColorStop(.75, rgba(violet, .20 * a)); g.addColorStop(1, rgba(violet, 0));
    x.fillStyle = g; x.fillRect(-r, y - r, 2 * r, 2 * r);
  };

  let last = 0, running = false;
  const frame = now => {
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    let busy = false;
    for (const w of wells) {
      const on = wanted(w);
      w.sigil.classList.toggle("lit", on);
      if (calm.matches) continue; // the sigil still brightens, but nothing moves
      if (on && !w.canvas) { w.canvas = document.createElement("canvas"); w.canvas.className = "ether"; garden.append(w.canvas); measure(w); }
      if (!w.canvas) continue;
      w.power += ((on ? 1 : 0) - w.power) * (1 - Math.exp(-dt * (on ? 3.4 : 2.6)));
      if (!on && w.power < .012 || arcade.inert) { w.canvas.remove(); w.canvas = null; w.power = 0; continue; }
      draw(w, now / 1000 + w.seed);
      busy = true;
    }
    running = busy;
    if (busy) requestAnimationFrame(frame);
  };
  const wake = () => { if (running) return; running = true; requestAnimationFrame(now => { last = now - 16; frame(now); }); };
  const bays = document.querySelector(".bays");
  for (const e of ["pointerover", "pointerout", "focusin", "focusout", "click"]) bays.addEventListener(e, wake);
  addEventListener("hashchange", wake);
  addEventListener("resize", () => wells.forEach(w => w.canvas && measure(w)));
}
