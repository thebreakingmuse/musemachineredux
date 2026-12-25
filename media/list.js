// What hangs behind the Keepsakes door. Years, months and counts are worked out from the dates.
// One line per item:
//   { src: "media/videos/one.mp4", thumb: "media/videos/one.webp", date: "2026-03-14T18:22:05", w: 1280, h: 720 },
// thumb is the small picture shown in the month (for videos, a still). w and h are the size in pixels.
// While a list is empty, its portal shows preview folders.
window.keepsakeMedia = {
  photos: [],
  videos: [],
  messages: [],
  gifs: [],
};
