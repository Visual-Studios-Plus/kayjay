"use client";

import { useEffect, useRef } from "react";

/**
 * A muted looping clip that only plays while it is on screen, so off-screen
 * videos don't keep decoding and stealing frames from scrolling.
 */
export function LazyVideo({
  src,
  poster,
  label,
  className = "",
  seconds,
}: {
  src: string;
  poster?: string;
  /** Loop only the first few seconds of the clip */
  seconds?: number;
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.src) video.src = src;
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(video);
    const trim = () => {
      if (seconds && video.currentTime >= seconds) video.currentTime = 0;
    };
    video.addEventListener("timeupdate", trim);
    return () => {
      io.disconnect();
      video.removeEventListener("timeupdate", trim);
    };
  }, [src, seconds]);

  return (
    <video
      ref={ref}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      className={className}
    />
  );
}
