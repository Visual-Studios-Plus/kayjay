import Image from "next/image";
import {
  formatLKR,
  formatStayDate,
  stayTotals,
  type Room,
} from "@/lib/booking";

export function BookingSummary({
  room,
  checkIn,
  checkOut,
  nights,
  adults,
  children,
}: {
  room: Room;
  checkIn: string;
  checkOut: string;
  nights: number;
  adults: number;
  children: number;
}) {
  const totals = stayTotals(room, nights);
  const guestCount = adults + children;

  return (
    <aside className="overflow-hidden border border-ink/15 bg-[#fbf8f0]">
      <div className="relative h-44 sm:h-52 lg:h-44">
        <Image
          src={room.image}
          alt={room.name}
          fill
          sizes="(max-width: 1024px) 100vw, 380px"
          className={`object-cover saturate-[0.8] ${room.imagePosition ?? ""}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent" />
        <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-3">
          <p className="font-display text-[23px] leading-tight text-cream">
            {room.name}
          </p>
          <p className="eyebrow pb-1 text-[8px] text-cream/70">
            {room.size}
          </p>
        </div>
      </div>

      <div className="p-6">
        <p className="eyebrow text-pink">Your stay</p>

        <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3 border-b border-ink/10 pb-5">
          <div>
            <p className="text-[9px] uppercase tracking-[0.2em] text-muted">
              Arrival
            </p>
            <p className="mt-1.5 font-display text-[15px] leading-tight">
              {formatStayDate(checkIn)}
            </p>
          </div>
          <div className="text-ink/35">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M4 12h16m-5-5 5 5-5 5" />
            </svg>
          </div>
          <div className="text-right">
            <p className="text-[9px] uppercase tracking-[0.2em] text-muted">
              Departure
            </p>
            <p className="mt-1.5 font-display text-[15px] leading-tight">
              {formatStayDate(checkOut)}
            </p>
          </div>
        </div>

        <dl className="mt-5 space-y-2.5 text-[13px]">
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-muted">Nights</dt>
            <dd>{nights || "—"}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-muted">Guests</dt>
            <dd>
              {guestCount} {guestCount === 1 ? "guest" : "guests"}
              {children > 0 ? ` · ${children} ${children === 1 ? "child" : "children"}` : ""}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-muted">Room</dt>
            <dd className="text-right">{room.bed}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-muted">
              {formatLKR(room.price)} × {nights || 0}{" "}
              {nights === 1 ? "night" : "nights"}
            </dt>
            <dd>{formatLKR(totals.subtotal)}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-muted">Service charge (10%)</dt>
            <dd>{formatLKR(totals.service)}</dd>
          </div>
        </dl>

        <div className="mt-5 flex items-baseline justify-between gap-4 border-t border-ink/15 pt-4">
          <p className="text-[11px] uppercase tracking-[0.18em]">Total</p>
          <p className="font-display text-[26px] leading-none">
            {formatLKR(totals.total)}
          </p>
        </div>

        <p className="mt-5 text-[11px] leading-relaxed text-muted">
          No payment is taken today. Our team will confirm your reservation by
          email within 24 hours.
        </p>
      </div>
    </aside>
  );
}
