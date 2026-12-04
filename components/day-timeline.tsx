import Image from "next/image";
import { TimelineLine } from "@/components/timeline-line";
import type React from "react";
import type { ReactNode } from "react";

type Stop = {
  time: string;
  label: string;
  title: string;
  text: string;
  note: string;
  /** A hand-drawn doodle shown beside the note. */
  doodle: ReactNode;
  image: string;
  /** Optional looping clip; the image is its poster. */
  video?: string;
  alt: string;
  icon: ReactNode;
  tilt: string;
};

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-[18px] w-[18px]",
};

const STOPS: Stop[] = [
  {
    time: "2:00 pm",
    label: "Arrive",
    title: "Check in & welcome drink",
    text: "Keys, a cool towel and a glass of king coconut waiting at the door.",
    note: "first sip of the holiday",
    doodle: (
      <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="h-full w-full">
        {/* cocktail with umbrella */}
        <path d="M30 40h44L56 66v26M44 92h24" />
        <path d="M34 46h36" opacity=".5" />
        <path d="M58 40c4-16 20-24 36-20-6 2-10 6-12 12-4-4-10-4-14 0-2-4-6-6-10-8" />
        <path d="M70 26 60 46" />
        <circle cx="38" cy="36" r="5" />
      </svg>
    ),
    image: "/images/timeline/sematan-pool.jpg",
    alt: "A resort swimming pool surrounded by palm trees",
    tilt: "-rotate-3",
    icon: (
      <svg {...iconProps}>
        <path d="M6 3h12l-2 9a4 4 0 0 1-8 0L6 3Z" />
        <path d="M12 16v5M8.5 21h7M7 7h10" />
      </svg>
    ),
  },
  {
    time: "4:00 pm",
    label: "Unwind",
    title: "An afternoon on the beach",
    text: "Warm sand, an easy swim and the Indian Ocean just beyond the garden.",
    note: "toes in the sand",
    doodle: (
      <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="h-full w-full">
        {/* beach umbrella and deck chair */}
        <path d="M20 50C26 24 70 14 92 34 80 30 70 34 64 42 58 34 46 32 38 40 32 36 24 40 20 50Z" />
        <path d="M58 30 40 100" />
        <path d="M62 100l12-26h22l-8 26M70 86h22" />
        <path d="M10 104c14-4 26 4 40 0s26-4 40 0 20 2 26 0" opacity=".6" />
      </svg>
    ),
    image: "/images/timeline/mal-pool-beach.jpg",
    video: "/images/timeline/beach-waves.webm",
    alt: "A quiet tropical beach with clear water",
    tilt: "rotate-2",
    icon: (
      <svg {...iconProps}>
        <path d="M2 16c2 0 2-1.5 4-1.5S8 16 10 16s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" />
        <path d="M2 20c2 0 2-1.5 4-1.5S8 20 10 20s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" />
        <circle cx="16" cy="7" r="3" />
      </svg>
    ),
  },
  {
    time: "6:00 pm",
    label: "Golden hour",
    title: "Sunset by the pool",
    text: "A cocktail in hand as the sky turns gold, then pink, over the water.",
    note: "best seat in the house",
    doodle: (
      <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="h-full w-full">
        {/* palm tree and setting sun */}
        <circle cx="84" cy="74" r="14" />
        <path d="M60 88h56M66 96h44" opacity=".6" />
        <path d="M40 104c2-24 0-46-6-64" />
        <path d="M34 40c-10-8-24-6-30 2 10-2 18 0 24 6M34 40c4-12 16-18 28-14-10 2-16 8-20 16M34 40c12-4 24 2 28 12-8-6-18-6-26-2M34 40c-4 10-14 16-24 14 8-4 14-10 16-18" />
      </svg>
    ),
    image: "/images/timeline/tropical-beach-sunset.jpg",
    video: "/images/timeline/sunset-timelapse.webm",
    alt: "The sun setting over a tropical beach",
    tilt: "rotate-2",
    icon: (
      <svg {...iconProps}>
        <path d="M3 18h18M6 18a6 6 0 0 1 12 0" />
        <path d="M12 6V3M5.6 9.6 3.5 7.5M18.4 9.6l2.1-2.1" />
      </svg>
    ),
  },
  {
    time: "7:30 pm",
    label: "Dine",
    title: "Dinner by the sea",
    text: "Fresh catch, island spice and candlelight on the terrace as the tide rolls in.",
    note: "save room for dessert",
    doodle: (
      <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="h-full w-full">
        {/* candle, plate and fish */}
        <path d="M30 52v40h14V52z" />
        <path d="M37 52v-6M37 30c-6 6-6 12 0 14 6-2 6-8 0-14Z" />
        <ellipse cx="80" cy="84" rx="30" ry="9" />
        <path d="M62 76c8-10 24-10 32 0-8 8-24 8-32 0ZM94 76l10-6v12z" />
        <circle cx="70" cy="75" r="1.5" fill="currentColor" />
      </svg>
    ),
    image: "/images/images/2-N.jpg",
    alt: "Candlelit dinner tables on the terrace by the sea",
    tilt: "-rotate-2",
    icon: (
      <svg {...iconProps}>
        <path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3" />
        <path d="M17 21V3c-2 1.5-3 4-3 7h3" />
      </svg>
    ),
  },
  {
    time: "10:00 pm",
    label: "Rest",
    title: "Sleep to the sound of waves",
    text: "Crisp linen, a sea breeze and nothing on tomorrow's list but more of the same.",
    note: "goodnight, sea",
    doodle: (
      <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="h-full w-full">
        {/* moon, stars and gentle waves */}
        <path d="M70 20a26 26 0 1 0 26 34 20 20 0 0 1-26-34Z" />
        <path d="M30 30v8M26 34h8M98 24v6M95 27h6M24 62v6M21 65h6" />
        <path d="M10 92c10-6 20 6 30 0s20-6 30 0 20 6 30 0 14-4 16 0" />
        <path d="M18 104c10-6 20 6 30 0s20-6 30 0 20 6 30 0" opacity=".6" />
      </svg>
    ),
    image: "/images/images/1-NR.jpg",
    video: "/images/timeline/night-waves.webm",
    alt: "A softly lit room at night",
    tilt: "rotate-3",
    icon: (
      <svg {...iconProps}>
        <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
      </svg>
    ),
  },
];

const T = "/images/timeline/";

// Two extra photos and one round photo per step, for the collage
const COLLAGE: { a: string; b: string; round: string }[] = [
  { a: `${T}people-beach-relax.jpg`, b: "/images/grounds.jpg", round: "/images/pool.jpg" },
  { a: `${T}people-deckchair.jpg`, b: "/images/images/5-DR.jpg", round: "/images/ocean.jpg" },
  { a: `${T}people-sunset-chairs.jpg`, b: `${T}people-sunset-friends.jpg`, round: "/images/images/3-D.jpg" },
  { a: `${T}people-couple-dinner.jpg`, b: `${T}people-friends-dinner.jpg`, round: "/images/images/2-D.jpg" },
  { a: "/images/images/6-NR.jpg", b: "/images/images/5-NR.jpg", round: "/images/images/1-DR.jpg" },
];

/** Mirror a horizontal position when the collage sits on the right. */
const side = (flip: boolean, value: string): React.CSSProperties =>
  flip ? { right: value } : { left: value };

function Photo({ src, alt = "", sizes, className = "" }: { src: string; alt?: string; sizes: string; className?: string }) {
  return (
    <div className={`relative h-full w-full overflow-hidden bg-white shadow-[0_18px_40px_-26px_rgba(23,25,21,0.6)] ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}

function Collage({ stop, index, flip }: { stop: Stop; index: number; flip: boolean }) {
  const extra = COLLAGE[index % COLLAGE.length];
  return (
    <div data-reveal className="relative h-[360px] w-full sm:h-[440px] md:h-[480px]">
      {/* Main photo or clip */}
      <div className="absolute top-[12%] h-[58%] w-[64%]" style={side(flip, "0")}>
        {stop.video ? (
          <video
            src={stop.video}
            poster={stop.image}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={stop.alt}
            className="h-full w-full object-cover shadow-[0_18px_40px_-26px_rgba(23,25,21,0.6)]"
          />
        ) : (
          <Photo src={stop.image} alt={stop.alt} sizes="(max-width: 768px) 60vw, 380px" />
        )}
      </div>

      {/* Two overlapping snapshots */}
      <div className="absolute top-0 h-[40%] w-[38%]" style={side(flip, "60%")}>
        <Photo src={extra.a} sizes="240px" />
      </div>
      <div className="absolute bottom-[4%] h-[38%] w-[36%]" style={side(flip, "62%")}>
        <Photo src={extra.b} sizes="230px" />
      </div>

      {/* Round photo with a dotted ring */}
      <div
        className="absolute bottom-0 h-[150px] w-[150px] rounded-full border-2 border-dotted border-[#9b6a5a] p-[6px] md:h-[180px] md:w-[180px]"
        style={side(flip, "30%")}
      >
        <div className="relative h-full w-full overflow-hidden rounded-full bg-white">
          <Image src={extra.round} alt="" fill sizes="180px" className="object-cover" />
        </div>
      </div>

    </div>
  );
}

/** "A day at KayJay" — a scrapbook-style walk from check-in to bedtime. */
export function DayTimeline() {
  return (
    <section id="your-day" className="relative overflow-hidden pb-24 pt-8 md:pb-32 md:pt-10">
      <div className="container-x">
        {/* Heading */}
        <div data-reveal="title" className="text-center">
          <p className="font-display text-[40px] italic leading-[1.15] text-pink md:text-[52px]">a day</p>
          <h2 className="display -mt-1 text-[clamp(2.6rem,6vw,5rem)] uppercase">At KayJay</h2>
        </div>

        {/* Lead-in line with a loop */}
        <div aria-hidden className="relative mx-auto -mb-px mt-10 h-40 w-16 max-md:ml-[8px] max-md:mr-auto md:mt-14">
          <svg viewBox="0 0 64 160" fill="none" className="absolute inset-0 h-full w-full max-md:-translate-x-[31px]">
            <path
              d="M32 0V70c0 12-8 24-18 22S4 78 14 72s18 10 18 26V160"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="text-ink"
            />
          </svg>
        </div>

        {/* Timeline */}
        <div className="relative">
          <TimelineLine className="left-[8px] md:left-1/2 md:-translate-x-1/2" />

          <ol className="relative space-y-24 pt-16 md:space-y-32">
            {STOPS.map((stop, index) => {
              const flip = index % 2 === 1;
              return (
                <li
                  key={stop.title}
                  className="relative grid grid-cols-[18px_1fr] items-center gap-x-6 gap-y-10 md:grid-cols-[1fr_18px_1fr] md:gap-x-12"
                >
                  {/* Collage */}
                  <div className={`col-start-2 row-start-2 md:row-start-1 ${flip ? "md:col-start-3" : "md:col-start-1"}`}>
                    <Collage stop={stop} index={index} flip={flip} />
                  </div>

                  {/* Dot on the line */}
                  <span
                    aria-hidden
                    className="col-start-1 row-start-1 h-[14px] w-[14px] justify-self-center rounded-full border-2 border-ink bg-cream md:col-start-2"
                  />

                  {/* Text */}
                  <div
                    data-reveal
                    className={`col-start-2 row-start-1 ${flip ? "md:col-start-1 md:text-right" : "md:col-start-3"}`}
                  >
                    <span className="inline-block rounded-full border border-ink/60 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-ink">
                      {stop.time}
                    </span>
                    <h3 className="mt-5 font-display text-[30px] leading-[1.05] text-ink md:text-[38px]">{stop.title}</h3>
                    <p className="mt-3 max-w-[360px] text-[14px] leading-[1.75] text-muted md:inline-block">{stop.text}</p>
                    <p className="mt-4 font-display text-[22px] italic text-pink md:text-[26px]">{stop.note}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* End of the line: the line stops at this dot */}
          <div className="relative mt-20 h-[14px]">
            <span aria-hidden className="absolute left-[2px] top-0 h-[14px] w-[14px] rounded-full bg-ink md:left-1/2 md:-translate-x-1/2" />
          </div>
        </div>
        <p className="pl-[34px] pt-6 font-display text-[26px] italic text-pink md:pl-0 md:text-center">
          and again tomorrow…
        </p>
      </div>
    </section>
  );
}
