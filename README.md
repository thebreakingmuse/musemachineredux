# Muse Machine Redux

A plain static site: no build step. Open `index.html`, or connect this repository to Netlify and deploy as is.

- `content.js` holds the friends (name, photo and border) and the five portals (name, latch and what the room holds).
- `eye.js` is the realm behind the Eye: Telegram Pic Dump (years, then months) and Incoming New Pics. The Telegram pictures are in `photos/<year>-<month>/` as WebP, with wall-size copies in `small/`, listed in `photos/list.js`; extra pictures and the views through the year gates (`img/views/`) go in `content.js` under `eye`.
- `music.js` is the realm behind the Music door: a night country of instruments, shadowed players and a staff of planets in the sky, with a portal for each entry under `music` in `content.js`. Its pictures are in `img/music/`.
- `keepsakes.js` is the realm behind the Keepsakes door: a cosmos of floating flotsam with a portal for each entry under `keepsakes` in `content.js`, then folders by year and moons by month. Photos shows the pictures in `photos/list.js` and GIFs hangs everything on one page; Videos is locked with a password (its list and stills are encrypted in `media/private/`, and the videos themselves play from Google Drive); everything else is listed in `media/list.js`, and the realm's own pictures are in `img/keepsakes/`.
- Put photos in `img/` and point each friend's `photo` at the file. Square crops work best.
- `sigils.js` lays a sigil under each door and raises the light from it. The pictures `img/sigil0.webp` to `sigil4.webp` follow the order of the doors.
- `styles.css` is the look, `main.js` the doors, latches and orbits.
