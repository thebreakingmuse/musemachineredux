// Everything you are likely to change lives in this file.

// The two portraits either side of the muse: left first, then right.
// photo: put the picture in the img/ folder and write its path here (square crops work best).
// border: "datura" or "rose".
const friends = [
  { name: "Paul", photo: "img/paul.webp", border: "datura" },
  { name: "Berlynn", photo: "img/berlynn.webp", border: "rose" },
];

// The five portals. name is what the placard on the door says; holds is what will hang in the room.
// id is the page address (#eye); latch picks the lock drawn on the door.
// title is a picture of the name, shown inside the realm; if you change the name, delete title and the new name is set in type instead.
const portals = [
  { id: "eye", name: "Images", latch: "eye", title: "img/title-images.webp" },
  { id: "hand", name: "Documents", latch: "hand", holds: "Letters, papers and other documents" },
  { id: "key", name: "Keepsakes", latch: "key", title: "img/title-keepsakes.webp" },
  { id: "lyre", name: "Music", latch: "lyre", title: "img/title-music.webp" },
  { id: "moon", name: "Esoterica", latch: "moon", holds: "Symbols, rituals and other esoteric things" },
];

// The Music door opens onto a night country of instruments with a portal for each entry here. Change name to rename one.
// id is the page address (#lyre-generations); art is its frame in img/music/; inside picks what turns in it: "rings" or "blank".
const music = [
  { id: "generations", name: "Generations", art: "generations", inside: "rings" },
  { id: "tbd", name: "TBD", art: "tbd", inside: "blank" },
];

// The Keepsakes door opens onto a dark cosmos with a portal for each entry here, holding a folder for every year and a moon for every month.
// Change name to rename one. id is the page address (#key-videos) and its list in media/list.js; one and many are the words used for counting.
// gate picks the instrument the portal is made of: "luna", "sol", "mercury" or "aion".
// album: "telegram" shows the pictures in photos/list.js here too, so deleting one there takes it down in both places.
// lock: a folder of encrypted files, opened by a password. The password itself is written nowhere on the site.
// together: true hangs everything on one page, newest first, with no years or months.
const keepsakes = [
  { id: "photos", name: "Photos", one: "photo", many: "photos", gate: "luna", album: "telegram" },
  { id: "videos", name: "Videos", one: "video", many: "videos", gate: "sol", lock: "media/private" },
  { id: "messages", name: "Video messages", one: "message", many: "messages", gate: "mercury" },
  { id: "gifs", name: "GIFs", one: "GIF", many: "GIFs", gate: "aion", together: true },
];

// The Images door, the one with the eye, opens onto two portals. "Telegram Pic Dump" holds a portal for every year from firstYear to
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
