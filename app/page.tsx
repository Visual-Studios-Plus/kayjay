import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { RetreatNightSky, RetreatSunset } from "@/components/retreat-sunset";
import { Logo } from "@/components/logo";
import { RoomsCarousel, ExperiencesFeature } from "@/components/rooms-carousel";
import { ScrollReveal } from "@/components/scroll-reveal";
import { ScrollThemeController } from "@/components/scroll-theme-controller";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function HomePage() {
  return (
    <>
      <ScrollThemeController />
      <ScrollReveal />
      <SiteHeader />

      <main className="relative">
        {/* Hero */}
        <section
          id="hero"
          className="relative flex h-svh max-h-[1080px] min-h-[720px] items-center overflow-hidden"
        >
          <Image
            src="/images/hero-cove.jpg"
            alt="Turquoise water, moored boats and overhanging palms on the KayJay Beach Front shoreline"
            fill
            priority
            sizes="100vw"
            data-hero-parallax
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/45 via-ink/10 to-ink/35" />

          <div className="container-x relative z-10 flex flex-col items-center text-center text-cream">
            <h1 className="display animate-rise text-[clamp(3.6rem,9.2vw,8.25rem)]">
              <span className="block">A slower kind</span>
              <span className="mt-1 block">of seaside.</span>
            </h1>
            <Link
              href="/booking"
              className="animate-rise group mt-10 inline-flex h-[74px] w-[260px] items-center justify-center gap-4 rounded-[50%] border border-cream/65 text-[12px] font-medium uppercase tracking-[0.16em] text-cream transition-colors duration-300 hover:bg-cream hover:text-ink md:mt-12"
              style={{ animationDelay: "300ms" }}
            >
              Find your room
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

        </section>

        {/* The retreat */}
        <section id="retreat" className="relative flex overflow-hidden min-h-svh scroll-mt-24 items-center justify-center pb-[230px] pt-16 sm:pb-[360px] md:min-h-[130svh] md:pb-[480px] md:pt-20">
          <div className="container-x relative z-[1] flex flex-col items-center text-center">
            <Logo
              widthClassName="w-[196px] md:w-[236px]"
              imageClassName="brightness-[0.36] saturate-[0.55]"
              wordmarkClassName="text-ink/70"
              showWordmark={false}
            />
            <p className="mt-8 max-w-[660px] text-[15px] font-medium leading-[1.8] text-muted md:text-base">
              Along the golden shores of Uswetakeiyawa, discover an intimate
              coastal hideaway. Eight rooms, a sunlit pool and the Indian Ocean
              just beyond — a place to trade the everyday for easy, unhurried
              days.
            </p>
          </div>

          <RetreatNightSky />
          <RetreatSunset />

          {/* Waves — the sun sets behind these */}
          <div
            data-waves
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[210px] overflow-hidden sm:h-[340px] md:h-[460px]"
          >
            <svg className="wave-layer wave-slow absolute bottom-0 h-full w-[200%]" viewBox="0 0 2880 400" preserveAspectRatio="none">
              <path d="M0 60 C 240 10 480 10 720 60 S 1200 110 1440 60 S 1920 10 2160 60 S 2640 110 2880 60 V400 H0Z" fill="#9fc3c4" opacity="0.6" />
            </svg>
            <svg className="wave-layer wave-mid absolute bottom-0 h-[72%] w-[200%]" viewBox="0 0 2880 400" preserveAspectRatio="none">
              <path d="M0 60 C 180 120 540 0 720 60 S 1260 120 1440 60 S 1980 0 2160 60 S 2700 120 2880 60 V400 H0Z" fill="#5f9ea3" opacity="0.85" />
            </svg>
            <svg className="wave-layer wave-fast absolute bottom-0 h-[45%] w-[200%]" viewBox="0 0 2880 400" preserveAspectRatio="none">
              <path d="M0 70 C 300 10 420 130 720 70 S 1140 10 1440 70 S 1860 130 2160 70 S 2580 10 2880 70 V400 H0Z" fill="#2f6f78" />
            </svg>
          </div>
        </section>

        {/* Rooms */}
        <section
          id="rooms"
          className="scroll-mt-16 overflow-hidden pb-20 pt-16 md:pb-28 md:pt-28"
        >
          <div className="container-x">
            <h2 data-reveal="title" className="display mx-auto max-w-[900px] text-center text-[clamp(2.9rem,7vw,6rem)] uppercase">
              Your room by sea
            </h2>

            <div className="relative z-10 left-1/2 mt-12 w-screen -translate-x-1/2 md:mt-16">
              <div data-reveal data-reveal-delay="0.1">
                <RoomsCarousel />
              </div>
            </div>

            <div data-reveal className="mx-auto mt-8 flex max-w-[1100px] flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-[12px] uppercase tracking-[0.2em] text-muted">
                Eight rooms · From LKR 18,000 a night
              </p>
              <Link href="/booking" className="btn-quiet">
                View rooms &amp; rates
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Experiences */}
        <section
          id="experiences"
          className="scroll-mt-24 pb-24 md:pb-32"
        >
          <div className="container-x">
            <h2 data-reveal="title" className="display mx-auto max-w-[960px] text-center text-[clamp(2.75rem,6.4vw,6rem)] uppercase">
              Timeless
              <br />
              experiences for
              <br />
              travelers
            </h2>

            <div data-reveal data-reveal-delay="0.1" className="mx-auto mt-14 max-w-[1100px] md:mt-16">
              <ExperiencesFeature />
            </div>

            <div data-reveal className="mx-auto mt-8 flex max-w-[1100px] items-center justify-end gap-4">
              <Link href="/booking" className="btn-quiet">
                Plan your stay
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Reserve */}
        <section id="reserve" className="scroll-mt-24 pb-28 md:pb-40">
          <div className="container-x flex flex-col items-center text-center">
            <p data-reveal className="eyebrow text-pink">Reservations</p>
            <h2 data-reveal="title" data-reveal-delay="0.1" className="display mt-6 text-[clamp(2.9rem,7vw,6.25rem)]">
              Stay a little longer.
            </h2>
            <p data-reveal data-reveal-delay="0.2" className="mt-5 font-display text-[17px] tracking-wide text-muted">
              Choose your dates. Find your room. Leave the everyday behind.
            </p>
            <Link
              href="/booking"
              data-reveal
              data-reveal-delay="0.3"
              className="btn-pink mt-9 min-w-[280px] gap-4 py-[1.15rem] md:min-w-[340px]"
            >
              Reserve your escape
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <p data-reveal data-reveal-delay="0.4" className="mt-7 text-[12px] tracking-wide text-ink/70">
              Prefer a personal touch?{" "}
              <a
                href="tel:+94742021777"
                className="underline decoration-ink/30 underline-offset-4 transition-colors hover:text-pink"
              >
                +94 74 202 1777
              </a>
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
