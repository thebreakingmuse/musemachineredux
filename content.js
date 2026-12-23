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
// To hang pictures, put the files in the photos/ folder and list them under their month, or under incoming.
// Each one is a path, or { src: "path", caption: "words" } to give it a caption:
//   "2021-03": ["photos/2021-03/garden.jpg", { src: "photos/2021-03/cat.jpg", caption: "The tabby" }],
const eye = {
  firstYear: 2018,
  telegram: {
  },
  incoming: [],
};
