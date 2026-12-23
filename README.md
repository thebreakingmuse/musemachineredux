# Muse Machine Redux

A plain static site: no build step. Open `index.html`, or connect this repository to Netlify and deploy as is.

- `content.js` holds the friends (name, photo and border) and the five portals (name, latch and what the room holds).
- `eye.js` is the realm behind the Eye: Telegram Pic Dump (years, then months) and Incoming New Pics. The Telegram pictures are in `photos/<year>-<month>/` as WebP, with wall-size copies in `small/`, listed in `photos/list.js`; extra pictures and the views through the year gates (`img/views/`) go in `content.js` under `eye`.
- Put photos in `img/` and point each friend's `photo` at the file. Square crops work best.
- `sigils.js` lays a sigil under each door and raises the light from it. The pictures `img/sigil0.webp` to `sigil4.webp` follow the order of the doors.
- `styles.css` is the look, `main.js` the doors, latches and orbits.
