import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = { title: "Terms & conditions" };

const sections = [
  {
    title: "Reservations",
    body: "A reservation is confirmed once our team has acknowledged it by email. Rates are quoted per room, per night in Sri Lankan Rupees and include the applicable service charge shown at checkout.",
  },
  {
    title: "Arrival & departure",
    body: "Rooms are available from 2:00 pm on the day of arrival and must be vacated by 11:00 am on the day of departure. Early arrival and late departure can be arranged subject to availability.",
  },
  {
    title: "Cancellation",
    body: "Plans change. Cancellations made more than seven days before arrival are free of charge. Within seven days, the first night is retained. Please speak with us directly for exceptional circumstances.",
  },
  {
    title: "The property",
    body: "KayJay Beach Front is a small retreat. For the comfort of every guest, we ask for quiet after 10:00 pm, and smoking is permitted only in designated outdoor areas.",
  },
];

export default function TermsPage() {
  return (
    <>
      <SiteHeader variant="solid" />
      <main className="container-x max-w-3xl py-16 md:py-24">
        <p className="eyebrow text-pink">Kay Jay Hotels</p>
        <h1 className="display mt-5 text-[clamp(2.8rem,6vw,4.5rem)]">
          Terms &amp; conditions
        </h1>
        <div className="mt-10 space-y-8 text-[14px] leading-[1.9] text-muted">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="font-display text-2xl text-ink">{section.title}</h2>
              <p className="mt-2">{section.body}</p>
            </div>
          ))}
          <p>
            Questions about a booking? Call{" "}
            <a
              href="tel:+94742021777"
              className="text-ink underline underline-offset-4"
            >
              +94 74 202 1777
            </a>
            .
          </p>
          <p className="text-[11px] uppercase tracking-[0.16em]">
            Last updated December 2026
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
