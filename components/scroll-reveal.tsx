"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Fades and lifts every [data-reveal] element into place as it scrolls into
 * view. Use data-reveal="title" for a larger, slower rise and
 * data-reveal-delay="0.15" to stagger siblings.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const els = gsap.utils.toArray<HTMLElement>("[data-reveal]");
    const tweens = els.map((el) => {
      const title = el.dataset.reveal === "title";
      return gsap.fromTo(
        el,
        { autoAlpha: 0, y: title ? 70 : 40, clipPath: title ? "inset(0 0 100% 0)" : "none" },
        {
          autoAlpha: 1,
          y: 0,
          clipPath: title ? "inset(0 0 0% 0)" : "none",
          duration: title ? 1.3 : 1,
          delay: Number(el.dataset.revealDelay ?? 0),
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        },
      );
    });

    return () => {
      tweens.forEach((t) => {
        t.scrollTrigger?.kill();
        t.kill();
      });
      gsap.set(els, { clearProps: "all" });
    };
  }, []);

  return null;
}
