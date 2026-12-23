# Muse Machine Redux

A plain static site: no build step. Open `index.html`, or connect this repository to Netlify and deploy as is.

- `content.js` holds the friends (name, photo and border) and the five portals (name and latch).
- `eye.js` is the realm behind the Eye: Telegram Pic Dump (years, then months) and Incoming New Pics. Its pictures are listed in `content.js` under `eye`.
- Put photos in `img/` and point each friend's `photo` at the file. Square crops work best.
- `styles.css` is the look, `main.js` the doors, latches and orbits.
