import type { Metadata } from "next";
import Image from "next/image";
import { connection } from "next/server";
import { BookingFlow } from "@/components/booking/booking-flow";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  ROOMS,
  addDays,
  getDefaultStay,
  nightsBetween,
  toISO,
} from "@/lib/booking";

export const metadata: Metadata = {
  title: "Reserve your stay",
  description:
    "Choose your dates and room at KayJay Beach Front in Uswetakeiyawa, Sri Lanka. Book direct for our best rate.",
};

export const instant = false;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function BookingPage({
  searchParams,
}: PageProps<"/booking">) {
  await connection();
  const params = await searchParams;
  const defaults = getDefaultStay();
  const today = toISO(new Date());

  const requestedIn = first(params.checkIn);
  const requestedOut = first(params.checkOut);
  const checkIn =
    requestedIn && ISO_DATE.test(requestedIn) ? requestedIn : defaults.checkIn;
  const checkOut =
    requestedOut &&
    ISO_DATE.test(requestedOut) &&
    nightsBetween(checkIn, requestedOut) > 0
      ? requestedOut
      : addDays(checkIn, 3);

  const requestedRoom = first(params.room);
  const roomId = ROOMS.some((room) => room.id === requestedRoom)
    ? (requestedRoom as string)
    : "deluxe";

  return (
    <>
      <SiteHeader variant="solid" />

      <main className="pt-[55px] md:pt-[84px]">
        <section className="border-b border-ink/10">
          <div className="container-x grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
            <div>
              <p className="eyebrow text-pink">Reservations · Beach Front</p>
              <h1 className="display mt-5 text-[clamp(3rem,6.2vw,5.5rem)]">
                Your stay,
                <br />
                <span className="italic">by the sea.</span>
              </h1>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">
                Choose your dates, settle into a room and leave the rest to us.
                Book directly with our team for the best available rate.
              </p>
              <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-[10px] uppercase tracking-[0.16em] text-muted">
                <li>Best rate, direct</li>
                <li>No booking fees</li>
                <li>Flexible cancellation</li>
              </ul>
            </div>

            <div className="relative hidden h-[340px] overflow-hidden border border-ink/10 lg:block">
              <Image
                src="/images/ocean.jpg"
                alt="The Indian Ocean seen from the KayJay Beach Front shoreline"
                fill
                priority
                sizes="(max-width: 1024px) 0px, 45vw"
                className="object-cover saturate-[0.8]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/5 to-transparent" />
              <p className="absolute inset-x-6 bottom-5 font-display text-[26px] leading-tight text-cream">
                Just steps from the shoreline.
              </p>
              <p className="eyebrow absolute top-5 right-6 text-[8px] text-cream/70">
                Uswetakeiyawa
              </p>
            </div>
          </div>
        </section>

        <div className="py-10 md:py-14">
          <BookingFlow
            defaultCheckIn={checkIn}
            defaultCheckOut={checkOut}
            defaultRoomId={roomId}
            today={today}
          />
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
