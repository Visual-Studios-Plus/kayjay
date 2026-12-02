import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { Logo } from "@/components/logo";
import { RoomsCarousel, ExperiencesFeature } from "@/components/rooms-carousel";
import { ScrollThemeController } from "@/components/scroll-theme-controller";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function HomePage() {
  return (
    <>
      <ScrollThemeController />
      <SiteHeader />

      <main>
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
            <p
              className="eyebrow animate-rise mb-7 text-cream/70"
              style={{ animationDelay: "120ms" }}
            >
              Kay Jay Beach Front · Sri Lanka
            </p>
            <h1 className="display animate-rise text-[clamp(3.6rem,9.2vw,8.25rem)]">
              <span className="block">A slower kind</span>
              <span className="mt-1 block">of seaside.</span>
            </h1>
            <Link
              href="/booking"
              className="animate-rise group mt-10 inline-flex h-[74px] w-[260px] items-center justify-center gap-4 rounded-[50%] border border-cream/65 text-[12px] font-medium uppercase tracking-[0.16em] text-cream backdrop-blur-[2px] transition-colors duration-300 hover:bg-cream hover:text-ink md:mt-12"
              style={{ animationDelay: "300ms" }}
            >
              Find your room
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="absolute inset-x-0 bottom-0 z-10">
            <div className="container-x flex items-end justify-between pb-7 text-cream/70">
              <p className="eyebrow text-[9px] md:text-[10px]">
                Uswetakeiyawa · Sri Lanka
              </p>
              <p className="hidden font-display text-[13px] tracking-wide md:block">
                Est. on the Indian Ocean
              </p>
            </div>
          </div>
        </section>

        {/* The retreat */}
        <section id="retreat" className="flex min-h-svh scroll-mt-24 items-center justify-center py-16 md:min-h-[130svh] md:py-20">
          <div className="container-x flex flex-col items-center text-center">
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
        </section>

        {/* Rooms */}
        <section
          id="rooms"
          className="scroll-mt-16 overflow-hidden pb-20 md:pb-28"
        >
          <div className="container-x">
            <h2 className="display mx-auto max-w-[900px] text-center text-[clamp(2.9rem,7vw,6rem)] uppercase">
              Your room by sea
            </h2>

            <div className="relative left-1/2 mt-12 w-screen -translate-x-1/2 md:mt-16">
              <RoomsCarousel />
            </div>

            <div className="mx-auto mt-8 flex max-w-[1100px] flex-col items-center justify-between gap-4 sm:flex-row">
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
            <h2 className="display mx-auto max-w-[960px] text-center text-[clamp(2.75rem,6.4vw,6rem)] uppercase">
              Timeless
              <br />
              experiences for
              <br />
              travelers
            </h2>

            <div className="mx-auto mt-14 max-w-[1100px] md:mt-16">
              <ExperiencesFeature />
            </div>

            <div className="mx-auto mt-8 flex max-w-[1100px] flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-[12px] uppercase tracking-[0.2em] text-muted">
                Pool · Ocean · Gardens
              </p>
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
            <p className="eyebrow text-pink">Reservations</p>
            <h2 className="display mt-6 text-[clamp(2.9rem,7vw,6.25rem)]">
              Stay a little longer.
            </h2>
            <p className="mt-5 font-display text-[17px] tracking-wide text-muted">
              Choose your dates. Find your room. Leave the everyday behind.
            </p>
            <Link
              href="/booking"
              className="btn-pink mt-9 min-w-[280px] gap-4 py-[1.15rem] md:min-w-[340px]"
            >
              Reserve your escape
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <p className="mt-7 text-[12px] tracking-wide text-ink/70">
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
