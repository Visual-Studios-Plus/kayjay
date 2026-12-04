"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A sun that sets as you scroll down from the retreat section. When the page
 * switches to its global dark mood (body.scroll-dark) it becomes a moon that
 * rises as you keep scrolling.
 */
// Fixed, seeded star positions so server and client render the same sky
const STARS = (() => {
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  return Array.from({ length: 90 }, () => ({
    left: rand() * 100,
    top: rand() * 100,
    size: rand() < 0.15 ? 2.5 : rand() < 0.5 ? 1.6 : 1,
    delay: rand() * 6,
    duration: 3 + rand() * 4,
  }));
})();

export function SkyCycle() {
  const ref = useRef<HTMLDivElement>(null);
  const [night, setNight] = useState(false);

  useEffect(() => {
    const sync = () => setNight(document.body.classList.contains("scroll-dark"));
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const retreat = document.querySelector<HTMLElement>("#retreat");
      const rooms = document.querySelector<HTMLElement>("#rooms");
      const exp = document.querySelector<HTMLElement>("#experiences");
      if (!retreat || !rooms) return;
      const sy = window.scrollY;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const size = el.offsetWidth;
      const doc = (n: HTMLElement) => n.getBoundingClientRect().top + sy;

      const start = doc(retreat) - vh * 0.3;
      const roomsRect = rooms.getBoundingClientRect();
      const darkAt = roomsRect.top + sy + roomsRect.height / 2 - vh / 2;
      const isDark = document.body.classList.contains("scroll-dark");
      const clamp = (v: number) => Math.min(Math.max(v, 0), 1);
      const ease = (t: number) => t * t * (3 - 2 * t);

      // Stays put; it simply turns from sun to moon when night falls
      void darkAt;
      void start;
      const x = vw * 0.8;
      const y = vh * 0.3;

      // Only in the sky between the retreat and the end of the experiences
      const end = exp ? doc(exp) + exp.offsetHeight - vh * 0.4 : Infinity;
      const visible = sy > doc(retreat) - vh * 0.7 && sy < end;

      el.style.transform = `translate3d(${x - size / 2}px, ${y - size / 2}px, 0)`;
      el.style.opacity = visible ? "1" : "0";
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      mo.disconnect();
    };
  }, []);

  return (
    <>
    <div
      aria-hidden
      className={`pointer-events-none fixed inset-0 z-0 transition-opacity duration-[2000ms] ${night ? "opacity-100" : "opacity-0"}`}
    >
      <style>{`@keyframes kj-twinkle{0%,100%{opacity:.25}50%{opacity:1}}`}</style>
      {STARS.map((star, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-[#f8f4ea]"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: star.size,
            height: star.size,
            boxShadow: star.size > 2 ? "0 0 6px rgba(248,244,234,0.8)" : undefined,
            animation: `kj-twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
          }}
        />
      ))}
    </div>
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-0 h-[110px] w-[110px] opacity-0 transition-opacity duration-700 md:h-[170px] md:w-[170px]"
    >
      {/* Sun */}
      <svg
        viewBox="0 0 200 200"
        className={`absolute inset-0 h-full w-full transition-all duration-1000 ${night ? "scale-50 opacity-0" : "scale-100 opacity-100"}`}
      >
        <defs>
          <radialGradient id="sky-sun-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffd9a0" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#f6b27a" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#f6b27a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="sky-sun-disc" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffcf7a" />
            <stop offset="100%" stopColor="#ee7a4f" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="100" fill="url(#sky-sun-glow)" />
        <circle cx="100" cy="100" r="46" fill="url(#sky-sun-disc)" />
      </svg>

      {/* Moon */}
      <svg
        viewBox="0 0 200 200"
        className={`absolute inset-0 h-full w-full transition-all duration-1000 ${night ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
      >
        <defs>
          <radialGradient id="sky-moon-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f8f4ea" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#f8f4ea" stopOpacity="0" />
          </radialGradient>
          <mask id="sky-crescent">
            <rect width="200" height="200" fill="white" />
            <circle cx="122" cy="86" r="42" fill="black" />
          </mask>
        </defs>
        <circle cx="100" cy="100" r="100" fill="url(#sky-moon-glow)" />
        <circle cx="100" cy="100" r="44" fill="#f3ecd8" mask="url(#sky-crescent)" />
      </svg>
    </div>
    </>
  );
}
