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

    const enterDark = () => {
      body.classList.add("scroll-dark");
      theme.play();
    };
    const returnToLight = () => {
      body.classList.remove("scroll-dark");
      theme.reverse();
    };

    const trigger = ScrollTrigger.create({
      trigger: "#rooms",
      start: "top center",
      endTrigger: document.body,
      end: "bottom bottom",
      onEnter: enterDark,
      onEnterBack: enterDark,
      onLeaveBack: returnToLight,
    });

    body.classList.toggle("scroll-dark", trigger.isActive);
    theme.progress(trigger.isActive ? 1 : 0);

    return () => {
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