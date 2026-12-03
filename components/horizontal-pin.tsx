"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Pins its section and slides the [data-track] child sideways as the page
 * scrolls down (desktop). On small screens the track is a native swipe row.
 */
export function HorizontalPin({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    const track = root?.querySelector<HTMLElement>("[data-track]");
    if (!root || !track) return;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => Math.max(track.scrollWidth - window.innerWidth, 0);
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      // Progress bar
      const bar = root.querySelector<HTMLElement>("[data-progress]");
      const barTween = bar
        ? gsap.fromTo(bar, { scaleX: 0 }, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top top", end: () => `+=${distance()}`, scrub: true },
          })
        : null;
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        barTween?.scrollTrigger?.kill();
        barTween?.kill();
        gsap.set(track, { clearProps: "transform" });
      };
    });
    // Re-measure once images and fonts have settled
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    const t = window.setTimeout(refresh, 1200);
    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(t);
      mm.revert();
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
