"use client";

import { useEffect, useRef } from "react";

/**
 * A glowing SVG sun that starts at the top right of the retreat section and
 * slowly arcs down on its own to set behind the waves once the section is in view.
 */
export function RetreatSunset() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    const section = el?.closest("section");
    if (!el || !section) return;
    let frame = 0;
    let startTime: number | null = null;
    let isNight = false;
    const ease = "2.4s ease-in-out";
    section.style.transition = `background-color ${ease}`;
    const imgs = Array.from(section.querySelectorAll<HTMLElement>("img"));
    const texts = Array.from(section.querySelectorAll<HTMLElement>("p"));
    const wavesEl = section.querySelector<HTMLElement>("[data-waves]");
    [...imgs, ...texts, ...(wavesEl ? [wavesEl] : [])].forEach((n) => {
      n.style.transition = n === wavesEl ? "filter 0.4s linear" : `filter ${ease}, color ${ease}`;
    });
    const applyNight = (on: boolean) => {
      section.style.backgroundColor = on ? "#171915" : "";
      el.style.transition = "opacity 1.2s ease-in-out";
      el.style.opacity = on ? "0" : "1";
      imgs.forEach((n) => (n.style.filter = on ? "brightness(0) invert(0.92)" : ""));
      texts.forEach((n) => (n.style.color = on ? "rgb(248 244 234 / 0.72)" : ""));
      const sky = section.querySelector<HTMLElement>("[data-night-sky]");
      if (sky) sky.style.opacity = on ? "1" : "0";
    };
    const DURATION = 6000; // ms for a full sunset
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const update = (now: number) => {
      frame = 0;
      const r = section.getBoundingClientRect();
      const size = el.getBoundingClientRect().width;
      const waves = section.querySelector<HTMLElement>("[data-waves]");
      const wavesH = waves?.offsetHeight ?? 0;

      // Time-based: sets on its own once the section is in view
      const elapsed = startTime === null ? 0 : now - startTime;
      const lin = reduceMotion && startTime !== null ? 1 : Math.min(elapsed / DURATION, 1);
      const t = lin < 0.5 ? 2 * lin * lin : 1 - Math.pow(-2 * lin + 2, 2) / 2;

      // Top right → gentle arc → setting into the waves at centre-right
      const x0 = r.width - size * 1.05;
      const y0 = r.height * (window.innerWidth < 640 ? 0.12 : 0.06);
      const x1 = r.width * 0.5 - size / 2;
      const y1 = r.height - wavesH * 0.5 - size * 0.2;
      // Quadratic arc: the control point sits high and to the west, so the sun
      // glides across the sky first, then curves down into the sea
      const cx = x1 + (x0 - x1) * 0.55;
      const cy = y0;
      const u = 1 - t;
      const x = u * u * x0 + 2 * u * t * cx + t * t * x1;
      const y = u * u * y0 + 2 * u * t * cy + t * t * y1;

      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      el.style.left = "0px";
      el.style.right = "auto";
      el.style.top = "0px";
      el.style.filter = `saturate(${1 + t * 0.8}) hue-rotate(${-t * 18}deg)`;
      // Waves darken steadily as the sun goes down
      if (wavesEl) {
        const d = startTime === null ? 0 : t;
        wavesEl.style.filter = d > 0 ? `brightness(${1 - d * 0.82}) saturate(${1 - d * 0.4})` : "";
      }
      // Night falls over the section once the sun touches the waves
      const touching = startTime !== null && (t >= 0.9 || y + size * 0.5 >= r.height - wavesH * 0.6);
      // Sky colours: gold → orange → purple as the sun goes down
      const skyEl = section.querySelector<HTMLElement>("[data-sunset-sky]");
      if (skyEl) {
        const [top, bottom, a] = skyAt(startTime === null ? 0 : t);
        skyEl.style.background = `linear-gradient(to bottom, ${top}, ${bottom})`;
        skyEl.style.opacity = touching ? "0" : String(a);
      }
      if (touching !== isNight) {
        isNight = touching;
        section.classList.toggle("retreat-night", touching);
        if (touching) anchorY = window.scrollY;
        applyNight(touching);
      }
      if (startTime !== null && lin < 1) schedule();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update(performance.now());

    // Start the sunset once the section fills most of the screen; reset back
    // to day when you scroll up above it (or past it), so it plays again
    // Scrolling after dark brings back the day (mid-sunset scrolling is left
    // alone); the sunset plays again once the visitor
    // settles in the section again
    let idle = 0;
    let anchorY = window.scrollY;
    const inView = () => {
      const r = section.getBoundingClientRect();
      const vh = window.innerHeight;
      return r.top <= vh * 0.3 && r.bottom > vh * 0.5;
    };
    const tryStart = () => {
      if (startTime === null && inView()) {
        startTime = performance.now();
        anchorY = window.scrollY;
        schedule();
      }
    };
    const onScroll = () => {
      if (startTime !== null && isNight && Math.abs(window.scrollY - anchorY) > 24) {
        startTime = null;
        schedule();
      }
      window.clearTimeout(idle);
      idle = window.setTimeout(tryStart, 700);
    };
    idle = window.setTimeout(tryStart, 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(idle);
      window.removeEventListener("scroll", onScroll);
      applyNight(false);
      if (wavesEl) wavesEl.style.filter = "";
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <>
    <div
      data-sunset-sky
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0"
      style={{ opacity: 0, transition: "opacity 2.4s ease-in-out" }}
    />
    <svg
      ref={ref}
      aria-hidden
      viewBox="0 0 400 400"
      className="pointer-events-none absolute right-[4%] top-[8%] z-0 h-[150px] w-[150px] sm:h-[220px] sm:w-[220px] will-change-transform md:h-[320px] md:w-[320px]"
    >
      <defs>
        <radialGradient id="sunset-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd9a0" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#f6b27a" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#f6b27a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sunset-disc" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffcf7a" />
          <stop offset="100%" stopColor="#ee7a4f" />
        </linearGradient>
      </defs>
      <circle cx="200" cy="200" r="200" fill="url(#sunset-glow)" />
      <circle cx="200" cy="200" r="95" fill="url(#sunset-disc)" />
    </svg>
    </>
  );
}

// [t, top colour, horizon colour, opacity]
const SKY: [number, string, string, number][] = [
  [0, "#f8f4ea", "#f8f4ea", 0],
  [0.25, "#f7dc9a", "#fbe9bd", 0.9],
  [0.5, "#ee9a63", "#f8bb6c", 1],
  [0.72, "#8a5a9c", "#ea8466", 1],
  [1, "#2c2645", "#7b4c70", 1],
];

function mix(a: string, b: string, k: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * k)).join(" ")})`;
}

function skyAt(t: number): [string, string, number] {
  for (let i = 1; i < SKY.length; i++) {
    const [t1, top1, bot1, a1] = SKY[i];
    const [t0, top0, bot0, a0] = SKY[i - 1];
    if (t <= t1) {
      const k = (t - t0) / (t1 - t0);
      return [mix(top0, top1, k), mix(bot0, bot1, k), a0 + (a1 - a0) * k];
    }
  }
  const last = SKY[SKY.length - 1];
  return [last[1], last[2], last[3]];
}

// Deterministic pseudo-random so server and client render the same stars
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const STARS = (() => {
  const rand = seeded(42);
  return Array.from({ length: 90 }, (_, i) => ({
    x: rand() * 100,
    y: rand() * 62,
    r: rand() < 0.12 ? 1.6 : 0.5 + rand() * 0.8,
    dur: 2 + rand() * 4,
    delay: rand() * 4,
    key: i,
  }));
})();

/** Night sky (twinkling stars only) shown after sunset. */
export function RetreatNightSky() {
  return (
    <div
      data-night-sky
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0"
      style={{
        opacity: 0,
        transition: "opacity 2.4s ease-in-out",
      }}
    >
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
        {STARS.map((s) => (
          <circle key={s.key} cx={`${s.x}%`} cy={`${s.y}%`} r={s.r} fill="#f8f4ea">
            <animate
              attributeName="opacity"
              values="0.25;1;0.25"
              dur={`${s.dur}s`}
              begin={`${s.delay}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
      </svg>
    </div>
  );
}
