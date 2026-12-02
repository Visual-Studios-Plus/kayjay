import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader variant="solid" />
      <main className="container-x max-w-3xl py-16 md:py-24">
        <p className="eyebrow text-pink">Kay Jay Hotels</p>
        <h1 className="display mt-5 text-[clamp(2.8rem,6vw,4.5rem)]">
          Privacy policy
        </h1>
        <div className="mt-10 space-y-7 text-[14px] leading-[1.9] text-muted">
          <p>
            Kay Jay Hotels (Pvt) Ltd respects your privacy. This policy explains
            what we collect when you browse this website or make a reservation,
            and how we look after it.
          </p>
          <div>
            <h2 className="font-display text-2xl text-ink">
              What we collect
            </h2>
            <p className="mt-2">
              When you request a stay we collect the name, email address,
              telephone number and arrival preferences you provide. We also
              receive basic, anonymous analytics about how the site is used.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-ink">
              How we use it
            </h2>
            <p className="mt-2">
              Your details are used only to confirm and manage your reservation,
              to answer your questions, and to meet our legal and accounting
              obligations. We never sell your information.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl text-ink">Contact</h2>
            <p className="mt-2">
              To access, correct or remove your information, write to{" "}
              <a
                href="mailto:info@kayjayhotels.com"
                className="text-ink underline underline-offset-4"
              >
                info@kayjayhotels.com
              </a>{" "}
              or call +94 74 202 1777.
            </p>
          </div>
          <p className="text-[11px] uppercase tracking-[0.16em]">
            Last updated December 2026
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
