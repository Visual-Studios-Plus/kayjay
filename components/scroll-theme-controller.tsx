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
    const duration = reduceMotion ? 0.01 : 1.25;

    const theme = gsap
      .timeline({ paused: true })
      .fromTo(
        creamSurfaces,
        { backgroundColor: "#f8f4ea" },
        {
          backgroundColor: "#171915",
          duration,
          ease: "power2.inOut",
          immediateRender: false,
        },
        0,
      )
      .fromTo(
        sandSurfaces,
        { backgroundColor: "#efe7d8" },
        {
          backgroundColor: "#171915",
          duration,
          ease: "power2.inOut",
          immediateRender: false,
        },
        0,
      );

    let targetIsDark: boolean | null = null;

    const updateTheme = () => {
      const rooms = document.querySelector<HTMLElement>("#rooms");
      if (!rooms) return;

      const roomsBounds = rooms.getBoundingClientRect();
      const roomsCenter = roomsBounds.top + roomsBounds.height / 2;
      const shouldBeDark = roomsCenter <= window.innerHeight / 2;
      if (shouldBeDark === targetIsDark) return;

      targetIsDark = shouldBeDark;
      body.classList.toggle("scroll-dark", shouldBeDark);
      if (shouldBeDark) {
        theme.play();
      } else {
        theme.reverse();
      }
    };

    const trigger = ScrollTrigger.create({
      trigger: "#rooms",
      start: "center center",
      end: "max",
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
      theme.kill();
      gsap.set([...creamSurfaces, ...sandSurfaces], {
        clearProps: "backgroundColor",
      });
      body.classList.remove("scroll-dark");
    };
  }, []);

  return null;
}