import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { SkyCycle } from "@/components/sky-cycle";
import { DayTimeline } from "@/components/day-timeline";
import { LazyVideo } from "@/components/lazy-video";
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
      <SkyCycle />
      <SiteHeader />

      <main className="relative">
        {/* Hero */}
        <section
          id="hero"
          className="relative flex h-svh max-h-[1080px] min-h-[720px] items-center overflow-hidden"
        >
          <div data-hero-parallax className="absolute inset-0">
            {/* First frame of the video: shows instantly, and stays for reduced motion */}
            <Image
              src="/images/hero-video-poster.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <LazyVideo
              src="/videos/hero.mp4"
              label="A long resort pool lined with tall palms and terracotta roofs, with the sea behind"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-ink/45 via-ink/15 to-ink/40" />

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
        <section id="retreat" className="relative flex overflow-hidden min-h-svh scroll-mt-24 items-center justify-center py-16 md:min-h-[130svh] md:py-20">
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
            </p>          </div>


        </section>

        <DayTimeline />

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

            <div data-reveal className="mx-auto mt-8 flex max-w-[1100px] flex-col items-center justify-center gap-4 sm:flex-row">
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
