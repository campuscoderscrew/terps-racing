import { useMemo, useState } from "react";
import { Scene } from "~/components/cinematic";
import Reveal from "~/components/reveal";
import Backdrop from "~/components/backdrop";
import { CARS, FIRST_SEASON, LATEST_SEASON, type Car } from "~/data/cars";

/* ============================================================================
   Cars Through the Years (home page)

   Modeled on Virginia Tech Motorsports' "Our Cars" page: every season gets a
   card with the car, its name and how it placed, grouped by decade, newest
   first. Seasons without a photo show a silhouette, so the archive can be
   complete before every photo is found. Data: src/data/cars.ts.
   ========================================================================= */

// Only the folders car photos can come from, so this doesn't pull every image
// on the site into the bundle.
const IMAGES = import.meta.glob<string>(
  [
    "../public/images/cars/**/*.webp",
    "../public/images/gallery/**/thumbs/*.webp",
    "../public/images/IC/divisions_car.webp",
  ],
  { eager: true, import: "default" }
);
const photoUrl = (p?: string) => (p ? IMAGES[`../public/images/${p}`] : undefined);

const decadeOf = (y: number) => Math.floor(y / 10) * 10;
const DECADES = Array.from(
  { length: decadeOf(LATEST_SEASON) / 10 - decadeOf(FIRST_SEASON) / 10 + 1 },
  (_, i) => decadeOf(LATEST_SEASON) - i * 10
);

/** Side-on outline of a Formula SAE car, for seasons without a photo. */
function Silhouette({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 90" className={className} aria-hidden="true">
      <g fill="currentColor">
        {/* rear wing + support */}
        <path d="M194 20 L234 15 L234 25 L196 29 Z" />
        <path d="M211 27 L215 27 L209 52 L205 52 Z" />
        {/* body: nose on the left, sidepod, engine cover */}
        <path d="M8 63 C 30 57, 62 51, 94 47 L 120 45 L 128 37 L 148 37 L 156 46 L 196 49 L 214 54 L 214 63 L 196 65 L 170 65 L 162 60 L 82 60 L 76 65 L 44 65 L 22 67 Z" />
        {/* roll hoop and helmet */}
        <path d="M150 38 L 147 20 L 153 20 L 158 41 Z" />
        <circle cx="139" cy="34" r="7.5" />
        {/* front wing */}
        <path d="M4 67 L 48 67 L 48 72 L 4 72 Z" />
      </g>
      {/* wheels: a touch lighter so they read against the body */}
      <g fill="currentColor" opacity="0.75">
        <circle cx="60" cy="66" r="16" />
        <circle cx="182" cy="66" r="16" />
      </g>
      <g fill="var(--tr-ink, #08080a)" opacity="0.55">
        <circle cx="60" cy="66" r="6" />
        <circle cx="182" cy="66" r="6" />
      </g>
    </svg>
  );
}

function CarCard({ car }: { car: Car }) {
  const src = photoUrl(car.photo);
  const known = Boolean(car.name || car.result || car.note);

  return (
    <article
      className={`tr-card group relative flex h-full flex-col overflow-hidden !p-0 ${
        known ? "" : "opacity-70"
      }`}
    >
      <div className="tr-on-dark relative aspect-[16/10] overflow-hidden bg-[radial-gradient(120%_90%_at_50%_100%,rgb(255_255_255/0.06),transparent_60%)]">
        {src ? (
          <img
            src={src}
            alt={`${car.name ?? `The ${car.year} car`}${car.number ? `, car #${car.number}` : ""}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-[var(--tr-ease)] group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2">
            <Silhouette className="w-[72%] text-white/[0.13] drop-shadow-[0_8px_18px_rgba(0,0,0,0.5)]" />
            <span
              className="text-white/35"
              style={{ fontFamily: "var(--font-mono)", fontSize: "0.62rem", letterSpacing: "0.16em", textTransform: "uppercase" }}
            >
              Photo wanted
            </span>
          </div>
        )}
        <span
          className="absolute left-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-white"
          style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", letterSpacing: "0.12em" }}
        >
          {car.year}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <h4 className="text-white" style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontWeight: 900, fontSize: "1.15rem" }}>
          {car.name ?? `${car.year} season`}
          {car.number ? <span className="ml-2 text-white/45" style={{ fontSize: "0.85rem" }}>#{car.number}</span> : null}
        </h4>
        {car.result && <p className="text-sm text-tr-gold">{car.result}</p>}
        {car.note && <p className="text-sm text-white/60">{car.note}</p>}
        {!known && <p className="text-sm text-white/40">Details wanted</p>}
      </div>
    </article>
  );
}

export default function CarHistory() {
  const [decade, setDecade] = useState(DECADES[0]);
  const cars = useMemo(() => CARS.filter((c) => decadeOf(c.year) === decade), [decade]);
  const photos = (d: number) => CARS.filter((c) => decadeOf(c.year) === d && c.photo).length;

  return (
    <section
      className="tr-section relative overflow-hidden"
      id="cars"
      aria-labelledby="cars-title"
    >
      <Backdrop variant="floor" fade intensity={0.55} />
      <div className="tr-shell relative z-10">
        <Scene
          id="cars-title"
          eyebrow={`${FIRST_SEASON} → ${LATEST_SEASON}`}
          title="Cars Through the Years"
          ghost="Cars"
        />
        <p className="mb-8 max-w-2xl text-white/65">
          A new Formula car nearly every season since 1982. Pick a decade to see
          each year's car and how it placed.
        </p>

        <div role="tablist" aria-label="Decade" className="mb-8 flex flex-wrap gap-2">
          {DECADES.map((d) => {
            const on = d === decade;
            return (
              <button
                key={d}
                role="tab"
                aria-selected={on}
                aria-controls="cars-panel"
                onClick={() => setDecade(d)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  on
                    ? "border-tr-red bg-tr-red text-white"
                    : "border-white/15 bg-white/5 text-white/75 hover:bg-white/10"
                }`}
              >
                {d}s
                {photos(d) > 0 && (
                  <span className="ml-2 text-xs opacity-70">
                    {photos(d)} {photos(d) === 1 ? "photo" : "photos"}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div
          id="cars-panel"
          role="tabpanel"
          aria-label={`${decade}s`}
          className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-5"
        >
          {cars.map((car, i) => (
            <Reveal key={`${decade}-${car.year}`} variant="up" delay={Math.min(i, 9) * 45}>
              <CarCard car={car} />
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-sm text-white/50">
          Have a photo or results from a past season? Send them to the team and
          we'll add them here.
        </p>
      </div>
    </section>
  );
}
