"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function ScrollThemeController() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const body = document.body;
    const creamSurfaces = gsap.utils.toArray<HTMLElement>(
      "body, body main .bg-cream",
    );
    const sandSurfaces = gsap.utils.toArray<HTMLElement>(
      "body main .bg-sand",
    );
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const duration = reduceMotion ? 0.01 : 2.6;
    const heroImage = document.querySelector<HTMLElement>(
      "[data-hero-parallax]",
    );
    const heroParallax =
      heroImage && !reduceMotion
        ? gsap.fromTo(
            heroImage,
            { yPercent: -4, scale: 1.12 },
            {
              yPercent: 8,
              scale: 1.12,
              ease: "none",
              scrollTrigger: {
                trigger: "#hero",
                start: "top top",
                end: "bottom top",
                scrub: 1,
              },
            },
          )
        : null;

    // Evening sky: cream → peach → coral → rose → violet → indigo → night
    const dusk = ["#f6d9b8", "#f2a98a", "#d97a86", "#9a6a9e", "#4f4a7a", "#262a3f"];
    const evening = (from: string) => ({
      keyframes: { backgroundColor: [from, ...dusk, "#171915"], easeEach: "sine.inOut" },
      duration,
      ease: "none",
      immediateRender: false,
    });
    const theme = gsap
      .timeline({ paused: true })
      .to(creamSurfaces, evening("#f8f4ea"), 0)
      .to(sandSurfaces, evening("#efe7d8"), 0);

    let targetIsDark: boolean | null = null;

    // Mood follows the scroll from the 4 pm timeline step down to the reserve section
    const updateTheme = () => {
      // Evening begins at the 4 pm step of the timeline (fallback: retreat)
      const start =
        document.querySelector<HTMLElement>("#your-day ol > li:nth-child(2)") ??
        document.querySelector<HTMLElement>("#retreat");
      const reserve = document.querySelector<HTMLElement>("#reserve");
      if (!start || !reserve) return;

      const top = start.getBoundingClientRect().top + window.scrollY;
      const bottom = reserve.getBoundingClientRect().bottom + window.scrollY;
      const probe = window.scrollY + window.innerHeight * 0.5;
      const p = Math.min(Math.max((probe - top) / Math.max(bottom - top, 1), 0), 1);
      theme.progress(p);

      const shouldBeDark = p >= 0.5;
      if (shouldBeDark === targetIsDark) return;
      targetIsDark = shouldBeDark;
      body.classList.toggle("scroll-dark", shouldBeDark);
      window.dispatchEvent(
        new CustomEvent("kayjay-theme-change", { detail: { dark: shouldBeDark } }),
      );
    };

    const trigger = ScrollTrigger.create({
      trigger: "#retreat",
      start: "top top",
      endTrigger: "#reserve",
      end: "bottom bottom",
      onUpdate: updateTheme,
      onRefresh: updateTheme,
    });

    window.addEventListener("scroll", updateTheme, { passive: true });
    window.addEventListener("resize", updateTheme);
    updateTheme();

    return () => {
      window.removeEventListener("scroll", updateTheme);
      window.removeEventListener("resize", updateTheme);
      trigger.kill();
      heroParallax?.scrollTrigger?.kill();
      heroParallax?.kill();
      if (heroImage) gsap.set(heroImage, { clearProps: "transform" });
      theme.kill();
      gsap.set([...creamSurfaces, ...sandSurfaces], {
        clearProps: "backgroundColor",
      });
      body.classList.remove("scroll-dark");
    };
  }, []);

  return null;
}