// Everything you are likely to change lives in this file.

// The two portraits either side of the muse: left first, then right.
// photo: put the picture in the img/ folder and write its path here (square crops work best).
// border: "datura" or "rose".
const friends = [
  { name: "Paul", photo: "img/paul.webp", border: "datura" },
  { name: "Berlynn", photo: "img/berlynn.webp", border: "rose" },
];

// The five portals. id is the page address (#eye); latch picks the lock drawn on the door.
const portals = [
  { id: "eye", name: "The Eye", latch: "eye" },
  { id: "hand", name: "The Hand", latch: "hand" },
  { id: "key", name: "The Key", latch: "key" },
  { id: "lyre", name: "The Lyre", latch: "lyre" },
  { id: "moon", name: "The Moon", latch: "moon" },
];

// The Eye opens onto two portals. "Telegram Pic Dump" holds a portal for every year from firstYear to
// the current one (a new year appears by itself each January), and each year holds its twelve months.
// "Incoming New Pics" is a single room.
// The Telegram export itself is listed in photos/list.js, by month; delete an entry there to take a picture down.
// To hang more pictures, put the files in the photos/ folder and list them under their month, or under incoming.
// Each one is a path, or { src: "path", caption: "words" } to give it a caption:
//   "2021-03": ["photos/2021-03/garden.jpg", { src: "photos/2021-03/cat.jpg", caption: "The tabby" }],
const eye = {
  firstYear: 2018,
  telegram: {
  },
  // The view through each year's gate: Boston for 2018 and 2019, Colorado from 2020 on.
  // Years after the last one here go round the Colorado views again.
  views: {
    2018: { src: "img/views/zakim.webp", place: "The Zakim Bridge, Boston" },
    2019: { src: "img/views/acorn.webp", place: "A brick lane on Beacon Hill, Boston" },
    2020: { src: "img/views/bells.webp", place: "The Maroon Bells, Colorado" },
    2021: { src: "img/views/garden.webp", place: "Garden of the Gods, Colorado" },
    2022: { src: "img/views/denver.webp", place: "Denver, Colorado" },
    2023: { src: "img/views/aspens.webp", place: "An aspen grove, Colorado" },
    2024: { src: "img/views/dunes.webp", place: "The Great Sand Dunes, Colorado" },
    2025: { src: "img/views/ski.webp", place: "A gondola over the snow, Colorado" },
    2026: { src: "img/views/columbine.webp", place: "Columbines below the peaks, Colorado" },
    2027: { src: "img/views/redrocks.webp", place: "Red Rocks, Colorado" },
  },
  incoming: [],
};
