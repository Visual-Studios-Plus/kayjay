"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { Logo } from "@/components/logo";

const links = [
  { label: "The retreat", href: "/#retreat" },
  { label: "Rooms & rates", href: "/#rooms" },
  { label: "Experiences", href: "/#experiences" },
  { label: "Location", href: "/#location" },
];

export function SiteHeader({
  variant = "overlay",
}: {
  variant?: "overlay" | "solid";
}) {
  const [open, setOpen] = useState(false);
  const [scrollMode, setScrollMode] = useState<"hero" | "light" | "dark">("hero");
  const overlay = variant === "overlay";

  useEffect(() => {
    const syncHeaderTheme = () => {
      const hero = document.querySelector<HTMLElement>("#hero");
      const heroBottom = hero?.getBoundingClientRect().bottom ?? 0;

      if (heroBottom > 108) {
        setScrollMode("hero");
      } else if (document.body.classList.contains("scroll-dark")) {
        setScrollMode("dark");
      } else {
        setScrollMode("light");
      }
    };

    syncHeaderTheme();
    window.addEventListener("scroll", syncHeaderTheme, { passive: true });
    window.addEventListener("resize", syncHeaderTheme);

    const observer = new MutationObserver(syncHeaderTheme);
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => {
      window.removeEventListener("scroll", syncHeaderTheme);
      window.removeEventListener("resize", syncHeaderTheme);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
          scrollMode === "hero"
            ? "text-cream"
            : scrollMode === "dark"
              ? "bg-ink/55 text-cream backdrop-blur-md"
              : "border-b border-ink/10 bg-cream/90 text-ink backdrop-blur-md"
        }`}
      >
        <div className="container-x relative flex h-[55px] items-center justify-between gap-6 md:h-[84px]">
          <Logo
            priority
            className="absolute left-1/2 -translate-x-1/2"
            showWordmark={false}
            wordmarkClassName={
              scrollMode === "light" ? "text-ink/60" : "text-cream/75"
            }
          />

          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 lg:flex"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative font-display text-[15px] tracking-[0.01em] after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full ${
                  scrollMode === "light"
                    ? "text-ink hover:text-pink"
                    : "text-cream/90 hover:text-cream"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <span
              className={`hidden font-display text-[11px] tracking-[0.12em] xl:inline ${
                scrollMode === "light" ? "text-muted" : "text-cream/80"
              }`}
            >
              LKR&nbsp;&nbsp;/&nbsp;&nbsp;EN
            </span>
            <Link
              href="/booking"
              className="hidden items-center gap-2 bg-pink px-6 py-3.5 text-[10px] font-medium uppercase tracking-[0.18em] text-cream transition-colors duration-300 hover:bg-pink-deep md:inline-flex"
            >
              Reserve your stay
              <ArrowUpRight className="h-3 w-3" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className={`group flex h-10 w-10 flex-col items-center justify-center gap-[6px] lg:hidden ${
                scrollMode === "light" ? "text-ink" : "text-cream"
              }`}
            >
              <span className="h-px w-6 bg-current transition-transform duration-300 group-hover:translate-x-0.5" />
              <span className="h-px w-6 bg-current transition-transform duration-300 group-hover:-translate-x-0.5" />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div className="animate-fade fixed inset-0 z-50 flex flex-col bg-ink px-6 py-6 text-cream">
          <div className="flex items-center justify-between">
            <Logo showWordmark={false} wordmarkClassName="text-cream/70" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="flex h-10 w-10 items-center justify-center"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                className="h-6 w-6"
                aria-hidden="true"
              >
                <path d="m5 5 14 14M19 5 5 19" />
              </svg>
            </button>
          </div>

          <nav
            aria-label="Mobile"
            className="mt-16 flex flex-1 flex-col gap-2"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-[38px] leading-tight text-cream/90 transition-colors hover:text-blush sm:text-[46px]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-10 border-t border-cream/15 pt-6">
            <p className="eyebrow text-blush">Let&apos;s plan your stay</p>
            <a
              href="tel:+94742021777"
              className="mt-3 block font-serif text-2xl"
            >
              +94 74 202 1777
            </a>
            <Link
              href="/booking"
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-pink px-6 py-4 text-[11px] font-medium uppercase tracking-[0.18em] text-cream"
            >
              Reserve your stay
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <p className="mt-6 text-[10px] uppercase tracking-[0.24em] text-cream/45">
              Uswetakeiyawa · Sri Lanka
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}
