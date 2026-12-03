"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** The timeline's vertical line, which draws itself down as you scroll. */
export function TimelineLine({ className = "" }: { className?: string }) {
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = fill.current;
    const track = el?.parentElement;
    if (!el || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(el, { scaleY: 1 });
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.fromTo(
      el,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: track, start: "top 60%", end: "bottom 60%", scrub: 0.6 },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <div aria-hidden className={`pointer-events-none absolute top-0 bottom-0 w-[2px] ${className}`}>
      <span className="absolute inset-0 bg-ink/12" />
      <span ref={fill} className="absolute inset-0 origin-top bg-ink" />
    </div>
  );
}
