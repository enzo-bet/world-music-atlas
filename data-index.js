// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  genre: { n: "Music genres", count: 783, min: 15, person: 0, f: ["Comes from"] },
  instrument: { n: "Musical instruments", count: 565, min: 15, person: 0, f: ["Hornbostel-Sachs"] },
  band: { n: "Bands and groups", count: 1114, min: 25, person: 0, f: ["Members", "Label"] },
  label: { n: "Record labels", count: 224, min: 15, person: 0, f: ["Founded by", "Owner"] },
  festival: { n: "Music festivals", count: 219, min: 8, person: 0, f: ["Place"] },
  tour: { n: "Concert tours", count: 188, min: 10, person: 0, f: ["Performer"] },
  award: { n: "Music awards and contests", count: 97, min: 8, person: 0, f: ["Presented by"] },
  anthem: { n: "National anthems", count: 452, min: 5, person: 0, f: ["Music by", "Words by"] },
  venue: { n: "Opera houses and concert halls", count: 142, min: 15, person: 0, f: ["Architect"] },
  singer: { n: "Singers", count: 736, min: 50, person: 1, f: ["Genre", "Label"] },
  composer: { n: "Composers", count: 660, min: 40, person: 1, f: ["Genre", "Known for"] },
  player: { n: "Guitarists, pianists, drummers and violinists", count: 255, min: 35, person: 1, f: ["Genre", "Instrument"] },
  conductor: { n: "Conductors", count: 224, min: 30, person: 1, f: ["Known for", "Awards"] },
  rapper: { n: "Rappers and DJs", count: 338, min: 30, person: 1, f: ["Genre", "Label"] }
};
