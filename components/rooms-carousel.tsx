"use client";

import Image from "next/image";
import Link from "next/link";
import type React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/icons";

const slides = [
  {
    name: "Deluxe Sea View",
    note: "Room 04 · King bed · Sea-facing balcony",
    mainImage: "/images/images/1-DR.jpg",
    mainPosition: "object-center",
    leftImage: "/images/images/5-DR.jpg",
    leftPosition: "object-center",
    rightImage: "/images/images/6-DR.jpg",
    rightPosition: "object-right",
    href: "/booking?room=deluxe",
  },
  {
    name: "Garden Room",
    note: "Room 02 · Queen bed · Private veranda",
    mainImage: "/images/images/5-DR.jpg",
    mainPosition: "object-center",
    leftImage: "/images/images/6-DR.jpg",
    leftPosition: "object-center",
    rightImage: "/images/images/1-DR.jpg",
    rightPosition: "object-center",
    href: "/booking?room=garden",
  },
  {
    name: "Ocean Suite",
    note: "Room 07 · King bed & daybed · Private terrace",
    mainImage: "/images/images/6-DR.jpg",
    mainPosition: "object-center",
    leftImage: "/images/images/1-DR.jpg",
    leftPosition: "object-center",
    rightImage: "/images/images/5-DR.jpg",
    rightPosition: "object-center",
    href: "/booking?room=suite",
  },
];

const EXPERIENCE_SLIDES = [
  {
    name: "The Poolside",
    note: "Sunlit pool and terrace",
    mainImage: "/images/images/3-D.jpg",
    mainPosition: "object-center",
    leftImage: "/images/images/2-D.jpg",
    leftPosition: "object-center",
    rightImage: "/images/images/7-D.jpg",
    rightPosition: "object-center",
    href: "/booking",
  },
];

// Soft, uneven blob corners that follow the pointer across a card
const BLOB_REST = "28px";
function warpCard(event: React.MouseEvent<HTMLDivElement>) {
  const el = event.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (event.clientX - r.left) / r.width; // 0..1
  const y = (event.clientY - r.top) / r.height;
  el.style.transition = "clip-path 1100ms cubic-bezier(0.25,0.8,0.25,1)";
  el.style.clipPath = blobPath(r.width, r.height, x, y, 1);
  window.clearTimeout(Number(el.dataset.restTimer));
}
function restCard(event: React.MouseEvent<HTMLDivElement>) {
  const el = event.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.clipPath = blobPath(r.width, r.height, 0.5, 0.5, 0);
  // Hand back to plain rounded corners once it has eased flat
  el.dataset.restTimer = String(
    window.setTimeout(() => {
      el.style.clipPath = "";
      el.style.transition = "";
    }, 1200),
  );
}

/**
 * A rounded rectangle whose sides bow inward near the pointer, as if the
 * card were being pressed. `x`/`y` are 0..1 pointer positions.
 */
function blobPath(w: number, h: number, x: number, y: number, strength: number) {
  const R = 28;
  const max = Math.min(w, h) * 0.07 * strength;
  // Each side dips in more the closer the pointer is to it
  const near = (d: number) => Math.max(0, 1 - d * 2) ** 1.5;
  const top = max * near(y);
  const bottom = max * near(1 - y);
  const left = max * near(x);
  const right = max * near(1 - x);
  const px = R + (w - 2 * R) * x;
  const py = R + (h - 2 * R) * y;
  const f = (n: number) => n.toFixed(1);
  return `path("M ${R} 0 Q ${f(px)} ${f(top * 2)} ${f(w - R)} 0 Q ${w} 0 ${w} ${R} Q ${f(w - right * 2)} ${f(py)} ${w} ${f(h - R)} Q ${w} ${h} ${f(w - R)} ${h} Q ${f(px)} ${f(h - bottom * 2)} ${R} ${h} Q 0 ${h} 0 ${f(h - R)} Q ${f(left * 2)} ${f(py)} 0 ${R} Q 0 0 ${R} 0 Z")`;
}

export function RoomsCarousel() {
  const [index, setIndex] = useState(0);
  const [nightMode, setNightMode] = useState(
    () => typeof document !== "undefined" && document.body.classList.contains("scroll-dark"),
  );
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
    const syncTheme = (event: Event) => {
      const customEvent = event as CustomEvent<{ dark: boolean }>;
      setNightMode(customEvent.detail.dark);
    };

    const syncBodyClass = () => {
      setNightMode(document.body.classList.contains("scroll-dark"));
    };

    syncBodyClass();
    window.addEventListener("kayjay-theme-change", syncTheme);
    const observer = new MutationObserver(syncBodyClass);
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });

    return () => {
      window.removeEventListener("kayjay-theme-change", syncTheme);
      observer.disconnect();
    };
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
      <div ref={viewportRef} className="relative w-full overflow-hidden bg-transparent">
        <div
          className={`flex items-center gap-6 transition-all duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] sm:gap-10 md:gap-[6vw] ${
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
                className={`relative shrink-0 overflow-hidden bg-transparent transition-all duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
                  active
                    ? "h-[340px] w-[80vw] scale-100 opacity-100 sm:h-[440px] sm:w-[66vw] md:h-[500px] md:w-[66vw] md:max-w-[1025px]"
                    : "h-[320px] w-[72vw] scale-100 opacity-80 sm:h-[410px] sm:w-[66vw] md:h-[465px] md:w-[66vw] md:max-w-[1025px]"
                }`}
                aria-hidden={!active}
                style={{ borderRadius: BLOB_REST }}
                onMouseMove={warpCard}
                onMouseLeave={restCard}
              >
                <Image
                  src={slide.mainImage}
                  alt={active ? slide.name : ""}
                  fill
                  priority={railIndex === 1}
                  sizes="(max-width: 640px) 80vw, (max-width: 1024px) 66vw, 820px"
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1200 ease-in-out ${
                    nightMode ? "opacity-0" : "opacity-100"
                  } ${slide.mainPosition}`}
                />
                <Image
                  src={slide.mainImage.replace("-DR.jpg", "-NR.jpg")}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 80vw, (max-width: 1024px) 66vw, 820px"
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1200 ease-in-out ${
                    nightMode ? "opacity-100" : "opacity-0"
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
                        className="group hidden h-[58px] w-[170px] shrink-0 items-center justify-center gap-3 rounded-[50%] border border-cream/65 text-[10px] font-medium uppercase tracking-[0.16em] text-cream transition-colors duration-300 hover:bg-cream hover:text-ink md:inline-flex"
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

        {/* Arrows on either side of the active image */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <div className="relative flex w-[80vw] items-center justify-between px-3 sm:w-[66vw] sm:px-5 md:max-w-[1025px]">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              aria-label="Previous room"
              className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-cream/50 bg-cream/20 text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-ink sm:h-14 sm:w-14"
            >
              <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              aria-label="Next room"
              className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-cream/50 bg-cream/20 text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-ink sm:h-14 sm:w-14"
            >
              <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
          </div>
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

export function ExperiencesFeature() {
  const experience = EXPERIENCE_SLIDES[0];
  const [nightMode, setNightMode] = useState(
    () => typeof document !== "undefined" && document.body.classList.contains("scroll-dark"),
  );

  useEffect(() => {
    const syncTheme = (event: Event) => {
      const customEvent = event as CustomEvent<{ dark: boolean }>;
      setNightMode(customEvent.detail.dark);
    };

    const syncBodyClass = () => {
      setNightMode(document.body.classList.contains("scroll-dark"));
    };

    syncBodyClass();
    window.addEventListener("kayjay-theme-change", syncTheme);
    const observer = new MutationObserver(syncBodyClass);
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });

    return () => {
      window.removeEventListener("kayjay-theme-change", syncTheme);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="grid gap-5 md:grid-cols-[0.9fr_1.1fr] md:gap-6">
      <div className="relative aspect-[1.05] overflow-hidden bg-sand md:aspect-auto md:min-h-[440px]">
        <Image
          src={experience.mainImage}
          alt="Sunlit swimming pool beside the coast"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 42vw"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1200 ease-in-out ${nightMode ? "opacity-0" : "opacity-100"}`}
        />
        <Image
          src={experience.mainImage.replace("-D.jpg", "-N.jpg")}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 42vw"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1200 ease-in-out ${nightMode ? "opacity-100" : "opacity-0"}`}
        />
      </div>
      <div className="grid content-start gap-5">
        <div className="grid grid-cols-2 gap-4 md:gap-5">
          <div className="relative aspect-[1.12] overflow-hidden bg-sand">
            <Image
              src={experience.leftImage}
              alt="Ocean view from the property"
              fill
              sizes="(max-width: 768px) 48vw, 27vw"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1200 ease-in-out ${nightMode ? "opacity-0" : "opacity-100"}`}
            />
            <Image
              src={experience.leftImage.replace("-D.jpg", "-N.jpg")}
              alt=""
              fill
              sizes="(max-width: 768px) 48vw, 27vw"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1200 ease-in-out ${nightMode ? "opacity-100" : "opacity-0"}`}
            />
          </div>
          <div className="relative aspect-[1.12] overflow-hidden bg-sand">
            <Image
              src={experience.rightImage}
              alt="Green garden grounds at the property"
              fill
              sizes="(max-width: 768px) 48vw, 27vw"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1200 ease-in-out ${nightMode ? "opacity-0" : "opacity-100"}`}
            />
            <Image
              src={experience.rightImage.replace("-D.jpg", "-N.jpg")}
              alt=""
              fill
              sizes="(max-width: 768px) 48vw, 27vw"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1200 ease-in-out ${nightMode ? "opacity-100" : "opacity-0"}`}
            />
          </div>
        </div>
        <div className="max-w-[660px] text-[13px] leading-[1.75] text-muted md:text-[14px]">
          <p>
            Where the ocean meets effortless comfort. Designed for travelers
            seeking sun-soaked days and tranquil nights, Kay Jay Beach Front
            places you just steps from the shoreline. Wake up to sweeping sea
            views, unwind to the rhythm of the waves, and experience coastal
            hospitality at its finest.
          </p>
          <Link href={experience.href} className="btn-quiet mt-4">
            View experiences
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
