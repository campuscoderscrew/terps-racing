/* ============================================================================
   Cars through the years: Formula IC (home page, "Cars Through the Years").

   One entry per season since 1982. Fill in what you know; leave the rest out.
   A season with no `photo` shows a silhouette, so the list can be complete
   long before the archive is.

   Fields
     year    season the car competed (TR26 = 2026)
     name    the car's name, e.g. "TR26". Leave out if unknown.
     number  car number, e.g. 111
     photo   path under src/public/images/ (thumbnail is fine; ~800px wide)
     result  one line, e.g. "11th overall · FSAE Michigan"
     note    one short extra line
     source  where the facts came from (not shown on the site)

   Only add facts you can source. To add a photo: put a side-on shot of the car
   in src/public/images/cars/ and set `photo: "cars/<file>.webp"`.
   ========================================================================= */

export type Car = {
  year: number;
  name?: string;
  number?: number;
  photo?: string;
  result?: string;
  note?: string;
  source?: string;
};

export const FIRST_SEASON = 1982;
export const LATEST_SEASON = 2026;

const KNOWN: Car[] = [
  {
    year: 2026,
    name: "TR26",
    number: 111,
    photo: "IC/divisions_car.webp",
    result: "11th overall · 9th in the nation · FSAE Michigan",
    note: "Design finalists, every endurance lap completed",
    source: "TR26 sponsorship packet; Fall 2026 General Interest Meeting slides",
  },
  {
    year: 2025,
    name: "TR25",
    number: 56,
    photo: "gallery/season26/thumbs/testing-fall-50.webp",
    result: "25th overall · FSAE Michigan",
    note: "Raced autonomous active aero",
    // Results: Fall 2026 GIM slides (TR24/TR25 awaiting a corrected results doc).
    // Photo: car #56 at fall 2025 testing (Drive: Pictures/Videos/Website),
    // assumed to be TR25; confirm with the team.
    source: "Fall 2026 GIM slides; Excellence in Technical Innovation Award PDF",
  },
  {
    year: 2024,
    name: "TR24",
    result: "43rd overall · FSAE Michigan",
    note: "3rd in skidpad",
    source: "Fall 2026 GIM slides (awaiting corrected results doc)",
  },
  {
    year: 2018,
    result: "92nd of 114 · FSAE Michigan",
    note: "39th of 67 at FSAE Nebraska",
    source: "eng.umd.edu, 'Another Great Year for Terps Racing Teams' (2018)",
  },
  {
    year: 2012,
    note: "Raced at FSAE West in Lincoln, Nebraska",
    source: "me.umd.edu, 'Terps Racing Formula SAE Competes in FSAE West' (2012)",
  },
  {
    year: 2008,
    result: "1st overall · Formula SAE West",
    note: "Won out of 83 teams; 1st in acceleration",
    source: "ece.umd.edu, 'Terps Take Formula SAE Racing Title' (2008)",
  },
  {
    year: 1987,
    result: "1st place · Formula SAE",
    source: "Team heritage stats (site ticker); confirm details with the team",
  },
  {
    year: 1982,
    note: "Terps Racing is founded",
    source: "Team history",
  },
];

/** Every season from 1982 to now, newest first; unknown seasons are blank. */
export const CARS: Car[] = Array.from(
  { length: LATEST_SEASON - FIRST_SEASON + 1 },
  (_, i) => {
    const year = LATEST_SEASON - i;
    return KNOWN.find((c) => c.year === year) ?? { year };
  }
);
