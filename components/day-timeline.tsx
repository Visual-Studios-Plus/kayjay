import Image from "next/image";
import type { ReactNode } from "react";
import { HorizontalPin } from "@/components/horizontal-pin";

type Stop = {
  time: string;
  label: string;
  title: string;
  text: string;
  note: string;
  image: string;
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
    image: "/images/pool.jpg",
    alt: "The sunlit pool and terrace at KayJay Beach Front",
    tilt: "-rotate-3",
    icon: (
      <svg {...iconProps}>
        <path d="M6 3h12l-2 9a4 4 0 0 1-8 0L6 3Z" />
        <path d="M12 16v5M8.5 21h7M7 7h10" />
      </svg>
    ),
  },
  {
    time: "3:00 pm",
    label: "Settle",
    title: "Settle into your room",
    text: "Cool floors, fresh linen and a balcony with your first glimpse of the sea.",
    note: "shoes off, finally",
    image: "/images/room-luxury.jpg",
    alt: "A calm, light-filled room at KayJay",
    tilt: "rotate-2",
    icon: (
      <svg {...iconProps}>
        <path d="M3 18v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6M3 18h18M3 21v-3M21 21v-3" />
        <path d="M6 10V7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" />
      </svg>
    ),
  },
  {
    time: "4:00 pm",
    label: "Unwind",
    title: "An afternoon on the beach",
    text: "Warm sand, an easy swim and the Indian Ocean just beyond the garden.",
    note: "toes in the sand",
    image: "/images/ocean.jpg",
    alt: "The Indian Ocean from the KayJay shoreline",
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
    image: "/images/images/3-D.jpg",
    alt: "The pool terrace in the evening light",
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
    image: "/images/images/1-NR.jpg",
    alt: "A softly lit room at night",
    tilt: "rotate-3",
    icon: (
      <svg {...iconProps}>
        <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
      </svg>
    ),
  },
  {
    time: "8:00 am",
    label: "Wake",
    title: "Breakfast in the garden",
    text: "Tropical fruit, hoppers and strong Ceylon tea under the palms.",
    note: "one more cup?",
    image: "/images/grounds.jpg",
    alt: "The green garden grounds at KayJay",
    tilt: "-rotate-3",
    icon: (
      <svg {...iconProps}>
        <path d="M4 10h13v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-4Z" />
        <path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17M8 3c0 1.5 1 1.5 1 3M12 3c0 1.5 1 1.5 1 3" />
      </svg>
    ),
  },
  {
    time: "10:00 am",
    label: "Swim",
    title: "A slow morning swim",
    text: "Lazy laps in the pool, then a sun lounger and a good book until lunch.",
    note: "no plans, no rush",
    image: "/images/images/7-D.jpg",
    alt: "Sunlit outdoor space at KayJay",
    tilt: "rotate-3",
    icon: (
      <svg {...iconProps}>
        <path d="M2 18c2 0 2-1.5 4-1.5S8 18 10 18s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" />
        <path d="M8 14V5a2 2 0 0 1 4 0M16 14V5a2 2 0 0 0-4 0M8 9h8" />
      </svg>
    ),
  },
];

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 40" fill="none" className={className} aria-hidden>
      <path
        d="M3 6c14 2 30 10 42 26"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path d="M38 31l7 2 1-7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function StopCard({ stop, index }: { stop: Stop; index: number }) {
  return (
    <article
      data-reveal
      data-reveal-delay={String(index * 0.12)}
      className="relative flex w-[270px] flex-col items-center sm:w-[300px]"
    >
      {/* Photo with floating info card */}
      <div className="relative w-full max-w-[300px]">
        <div
          className={`relative aspect-[4/5] max-h-[40svh] mx-auto overflow-hidden rounded-[22px] bg-sand shadow-[0_24px_50px_-28px_rgba(23,25,21,0.55)] ring-[6px] ring-white ${stop.tilt} transition-transform duration-500 hover:rotate-0`}
        >
          <Image
            src={stop.image}
            alt={stop.alt}
            fill
            sizes="(max-width: 1024px) 80vw, 300px"
            className="object-cover"
          />
          <span className="absolute left-3 top-3 rounded-full bg-cream/90 px-3 py-1 text-[9px] font-medium uppercase tracking-[0.22em] text-ink backdrop-blur-sm">
            {stop.time}
          </span>
        </div>

        <div
          className={`absolute -bottom-10 ${index % 2 === 0 ? "-right-4 sm:-right-8" : "-left-4 sm:-left-8"} w-[210px] rounded-[18px] bg-white/95 p-4 shadow-[0_18px_40px_-22px_rgba(23,25,21,0.45)] backdrop-blur-sm`}
        >
          <div className="flex items-start justify-between gap-3">
            <span className="text-[9px] uppercase tracking-[0.22em] text-muted">
              {String(index + 1).padStart(2, "0")} · {stop.label}
            </span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/20 text-ink/80">
              {stop.icon}
            </span>
          </div>
          <h3 className="mt-3 font-display text-[21px] leading-[1.05] text-ink">{stop.title}</h3>
          <p className="mt-2 text-[11.5px] leading-[1.6] text-muted">{stop.text}</p>
        </div>
      </div>

      {/* Handwritten note */}
      <p
        className="relative mt-14 flex items-center gap-1 whitespace-nowrap font-display italic text-[22px] leading-none text-pink"
      >
        <Arrow className="h-6 w-9 -scale-y-100 text-pink/70" />
        {stop.note}
      </p>
    </article>
  );
}

/** "A day at KayJay" — check-in to bedtime, scrolling sideways like a scrapbook. */
export function DayTimeline() {
  return (
    <section id="your-day" className="relative overflow-hidden">
      <HorizontalPin className="relative flex flex-col justify-center py-20 md:h-svh md:pb-6 md:pt-[128px] lg:pb-6">
        {/* Heading */}
        <div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div data-reveal="title">
            <p className="font-display italic text-[40px] leading-[1.15] text-pink md:text-[52px]">a day</p>
            <h2 className="display -mt-2 text-[clamp(2.6rem,6vw,5rem)] uppercase">At KayJay</h2>
          </div>
        </div>

        {/* Track */}
        <div className="mt-10 overflow-x-auto pb-6 [scrollbar-width:none] md:mt-6 md:overflow-visible md:pb-0 [&::-webkit-scrollbar]:hidden">
          <ol
            data-track
            className="relative flex w-max snap-x snap-mandatory items-center gap-16 px-6 py-16 md:px-10 lg:gap-28 lg:py-10 lg:pl-[max(2.5rem,calc((100vw-1280px)/2+2.5rem))] md:pr-[25vw]"
          >
            {STOPS.map((stop, index) => (
              <li
                key={stop.title}
                className={`relative snap-center ${index % 2 === 0 ? "md:-translate-y-10" : "md:translate-y-10"}`}
              >
                <StopCard stop={stop} index={index} />
              </li>
            ))}
            <li aria-hidden className="relative flex items-center gap-3 pl-4">
              <span className="h-2 w-2 rounded-full bg-ink" />
              <span className="font-display italic text-[26px] text-pink">and again tomorrow…</span>
            </li>
          </ol>
        </div>
      </HorizontalPin>
    </section>
  );
}
