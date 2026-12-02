"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/icons";

const slides = [
  {
    name: "Deluxe Sea View",
    note: "Room 04 · King bed · Sea-facing balcony",
    mainImage: "/images/room-luxury.jpg",
    mainPosition: "object-center",
    leftImage: "/images/room-standard.jpg",
    leftPosition: "object-center",
    rightImage: "/images/room-standard.jpg",
    rightPosition: "object-right",
    href: "/booking?room=deluxe",
  },
  {
    name: "Garden Room",
    note: "Room 02 · Queen bed · Private veranda",
    mainImage: "/images/room-standard.jpg",
    mainPosition: "object-center",
    leftImage: "/images/room-luxury.jpg",
    leftPosition: "object-center",
    rightImage: "/images/pool.jpg",
    rightPosition: "object-center",
    href: "/booking?room=garden",
  },
  {
    name: "Ocean Suite",
    note: "Room 07 · King bed & daybed · Private terrace",
    mainImage: "/images/room-luxury.jpg",
    mainPosition: "object-bottom",
    leftImage: "/images/pool.jpg",
    leftPosition: "object-center",
    rightImage: "/images/ocean.jpg",
    rightPosition: "object-center",
    href: "/booking?room=suite",
  },
];

const EXPERIENCE_SLIDES = [
  {
    name: "The Poolside",
    note: "Sunlit pool and terrace",
    mainImage: "/images/pool.jpg",
    mainPosition: "object-center",
    leftImage: "/images/ocean.jpg",
    leftPosition: "object-center",
    rightImage: "/images/grounds.jpg",
    rightPosition: "object-center",
    href: "/booking",
  },
];

export function RoomsCarousel() {
  const [index, setIndex] = useState(0);
  const [offset, setOffset] = useState<number | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  const centreSlide = useCallback((slideIndex: number) => {
    const viewport = viewportRef.current;
    const slide = slideRefs.current[slideIndex];
    if (!viewport || !slide) return;
    setOffset(
      (viewport.clientWidth - slide.clientWidth) / 2 - slide.offsetLeft,
    );
  }, []);

  useEffect(() => {
    centreSlide(index);
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new ResizeObserver(() => centreSlide(index));
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [centreSlide, index]);

  const current = slides[index];
  // Pad with last slide at start and first slide at end so both edges always peek
  const railSlides = [
    { ...slides[slides.length - 1], originalIndex: slides.length - 1, key: "clone-start" },
    ...slides.map((s, i) => ({ ...s, originalIndex: i, key: `slide-${i}` })),
    { ...slides[0], originalIndex: 0, key: "clone-end" },
  ];
  const activeRailIndex = index + 1;

  function goTo(nextIndex: number) {
    setIndex((nextIndex + slides.length) % slides.length);
  }

  useEffect(() => {
    centreSlide(activeRailIndex);
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new ResizeObserver(() => centreSlide(activeRailIndex));
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [centreSlide, activeRailIndex]);

  return (
    <div
      className="relative w-full"
      role="region"
      aria-roledescription="carousel"
      aria-label="Rooms at KayJay Beach Front"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          goTo(index - 1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          goTo(index + 1);
        }
      }}
    >
      <div ref={viewportRef} className="relative w-full overflow-hidden bg-cream">
        <div
          className={`flex items-center gap-6 transition-all duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] sm:gap-10 md:gap-14 ${
            offset === null ? "opacity-0" : "opacity-100"
          }`}
          style={{
            transform:
              offset === null ? undefined : `translate3d(${offset}px, 0, 0)`,
          }}
        >
          {railSlides.map((slide, railIndex) => {
            const active = railIndex === activeRailIndex;
            return (
              <div
                key={slide.key}
                ref={(node) => {
                  slideRefs.current[railIndex] = node;
                }}
                className={`relative shrink-0 overflow-hidden bg-sand transition-all duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
                  active
                    ? "h-[340px] w-[80vw] scale-100 opacity-100 sm:h-[440px] sm:w-[66vw] md:h-[500px] md:w-[58vw] max-w-[820px]"
                    : "h-[320px] w-[72vw] scale-100 opacity-80 sm:h-[410px] sm:w-[38vw] md:h-[465px] md:w-[22vw] max-w-[300px]"
                }`}
                aria-hidden={!active}
              >
                <Image
                  src={slide.mainImage}
                  alt={active ? slide.name : ""}
                  fill
                  priority={railIndex === 1}
                  sizes="(max-width: 640px) 80vw, (max-width: 1024px) 66vw, 820px"
                  className={`object-cover transition-transform duration-700 ${
                    active ? "scale-100" : "scale-[1.03]"
                  } ${slide.mainPosition}`}
                />
                {active ? (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent" />
                    <div className="animate-fade absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-cream sm:p-7">
                      <div aria-live="polite">
                        <p className="text-[9px] uppercase tracking-[0.24em] text-cream/70">
                          {String(index + 1).padStart(2, "0")} /{" "}
                          {String(slides.length).padStart(2, "0")}
                        </p>
                        <p className="mt-1 font-display text-[26px] leading-tight sm:text-3xl md:text-[38px]">
                          {slide.name}
                        </p>
                        <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-cream/75 sm:text-[11px]">
                          {slide.note}
                        </p>
                      </div>
                      <Link
                        href={slide.href}
                        className="hidden shrink-0 items-center gap-2 border border-cream/45 bg-ink/15 px-5 py-3 text-[10px] font-medium uppercase tracking-[0.16em] text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-ink md:inline-flex"
                      >
                        View room
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => goTo(slide.originalIndex)}
                    aria-label={`Show ${slide.name}`}
                    className="group absolute inset-0 flex items-center justify-center bg-ink/10 transition-colors hover:bg-ink/5"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/60 bg-ink/20 text-cream opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 focus-visible:opacity-100">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-4 z-10 flex justify-end px-4 sm:top-5 sm:px-6">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous room"
              className="pointer-events-auto flex h-10 w-10 items-center justify-center border border-cream/50 bg-ink/20 text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-ink sm:h-11 sm:w-11"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next room"
              className="pointer-events-auto flex h-10 w-10 items-center justify-center border border-cream/50 bg-ink/20 text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-ink sm:h-11 sm:w-11"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-6">
        <Link href={current.href} className="btn-quiet sm:hidden">
          View this stay
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
        <div className="ml-auto flex items-center gap-2.5">
          {slides.map((slide, slideIndex) => (
            <button
              key={`${slide.name}-dot-${slideIndex}`}
              type="button"
              onClick={() => goTo(slideIndex)}
              aria-label={`Show ${slide.name}`}
              aria-current={slideIndex === index ? "true" : undefined}
              className={`h-[2px] transition-all duration-300 ${
                slideIndex === index
                  ? "w-10 bg-pink"
                  : "w-5 bg-ink/20 hover:bg-ink/40"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="sr-only" aria-live="polite">
        {`${current.name}, image ${index + 1} of ${slides.length}`}
      </div>
    </div>
  );
}

export function ExperiencesCarousel() {
  const [index, setIndex] = useState(0);
  const [offset, setOffset] = useState<number | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);

  const centreSlide = useCallback((slideIndex: number) => {
    const viewport = viewportRef.current;
    const slide = slideRefs.current[slideIndex];
    if (!viewport || !slide) return;
    setOffset(
      (viewport.clientWidth - slide.clientWidth) / 2 - slide.offsetLeft,
    );
  }, []);

  useEffect(() => {
    centreSlide(index);
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new ResizeObserver(() => centreSlide(index));
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [centreSlide, index]);

  const current = EXPERIENCE_SLIDES[index];
  const previous = (index - 1 + EXPERIENCE_SLIDES.length) % EXPERIENCE_SLIDES.length;
  const next = (index + 1) % EXPERIENCE_SLIDES.length;

  function goTo(nextIndex: number) {
    setIndex((nextIndex + EXPERIENCE_SLIDES.length) % EXPERIENCE_SLIDES.length);
  }

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Experiences at KayJay Beach Front"
    >
      <div ref={viewportRef} className="relative overflow-hidden bg-cream">
        <div
          className={`flex gap-3 transition-all duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
            offset === null ? "opacity-0" : "opacity-100"
          }`}
          style={{
            transform:
              offset === null ? undefined : `translate3d(${offset}px, 0, 0)`,
          }}
        >
          {EXPERIENCE_SLIDES.map((slide, slideIndex) => {
            const active = slideIndex === index;
            return (
              <div
                key={`${slide.name}-${slideIndex}`}
                ref={(node) => {
                  slideRefs.current[slideIndex] = node;
                }}
                className="relative shrink-0 overflow-hidden bg-sand"
                style={{
                  width: active ? "58%" : "38%",
                  height: active ? "520px" : "420px",
                }}
                aria-hidden={!active}
              >
                <div className="absolute inset-y-0 left-0 w-[42%]">
                  <Image
                    src={slide.leftImage}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 38vw, 200px"
                    className={`object-cover saturate-[0.65] transition-transform duration-700 ${
                      active ? "scale-100" : "scale-[1.02]"
                    } ${slide.leftPosition}`}
                  />
                  <div className="absolute inset-0 bg-ink/35" />
                </div>

                <div
                  className={`relative absolute inset-y-0 left-[42%] w-[58%] transition-all duration-700 ${
                    active ? "z-10" : "z-0"
                  }`}
                >
                  <Image
                    src={slide.mainImage}
                    alt={slide.name}
                    fill
                    priority={slideIndex === 0}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 58vw, 750px"
                    className={`object-cover transition-transform duration-700 ${
                      active ? "scale-100 saturate-[0.8]" : "scale-[1.02] saturate-[0.65]"
                    } ${slide.mainPosition}`}
                  />
                  <div
                    className={`absolute inset-0 transition-colors duration-500 ${
                      active
                        ? "bg-gradient-to-t from-ink/65 via-ink/5 to-transparent"
                        : "bg-ink/35"
                    }`}
                  />
                  {active ? (
                    <div className="animate-fade absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-cream sm:p-7">
                      <div aria-live="polite">
                        <p className="text-[9px] uppercase tracking-[0.24em] text-cream/65">
                          {String(index + 1).padStart(2, "0")} /{" "}
                          {String(EXPERIENCE_SLIDES.length).padStart(2, "0")}
                        </p>
                        <p className="mt-1.5 font-display text-[28px] leading-tight sm:text-3xl md:text-[40px]">
                          {slide.name}
                        </p>
                        <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-cream/70 sm:text-[11px]">
                          {slide.note}
                        </p>
                      </div>
                      <Link
                        href={slide.href}
                        className="hidden shrink-0 items-center gap-2 border border-cream/45 bg-ink/10 px-5 py-3 text-[10px] font-medium uppercase tracking-[0.16em] text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-ink md:inline-flex"
                      >
                        View details
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => goTo(slideIndex)}
                      aria-label={`Show ${slide.name}`}
                      className="group absolute inset-0 flex items-center justify-center"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/50 bg-ink/15 text-cream opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 focus-visible:opacity-100">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </button>
                  )}
                </div>

                <div className="absolute inset-y-0 right-0 w-[42%]">
                  <Image
                    src={slide.rightImage}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 38vw, 200px"
                    className={`object-cover saturate-[0.65] transition-transform duration-700 ${
                      active ? "scale-100" : "scale-[1.02]"
                    } ${slide.rightPosition}`}
                  />
                  <div className="absolute inset-0 bg-ink/35" />
                </div>
              </div>
            );
          })}
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-4 z-10 flex justify-end px-4 sm:top-5 sm:px-5">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous experience"
              className="pointer-events-auto flex h-10 w-10 items-center justify-center border border-cream/50 bg-ink/20 text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-ink sm:h-11 sm:w-11"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next experience"
              className="pointer-events-auto flex h-10 w-10 items-center justify-center border border-cream/50 bg-ink/20 text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-ink sm:h-11 sm:w-11"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-6">
        <Link href={current.href} className="btn-quiet sm:hidden">
          View details
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
        <div className="ml-auto flex items-center gap-2.5">
          {EXPERIENCE_SLIDES.map((slide, slideIndex) => (
            <button
              key={`${slide.name}-dot-${slideIndex}`}
              type="button"
              onClick={() => goTo(slideIndex)}
              aria-label={`Show ${slide.name}`}
              aria-current={slideIndex === index ? "true" : undefined}
              className={`h-[2px] transition-all duration-300 ${
                slideIndex === index
                  ? "w-10 bg-pink"
                  : "w-5 bg-ink/20 hover:bg-ink/40"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
