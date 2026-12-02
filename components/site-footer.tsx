import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { Logo } from "@/components/logo";

const explore = [
  { label: "The retreat", href: "/#retreat" },
  { label: "Rooms & rates", href: "/#rooms" },
  { label: "Experiences", href: "/#experiences" },
  { label: "Location", href: "/#location" },
];

export function SiteFooter() {
  return (
    <footer className="bg-footer text-cream">
      <div className="container-x pt-16 pb-8 md:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.1fr_0.7fr_1.2fr] lg:gap-16">
          <div>
            <Logo
              widthClassName="w-[136px]"
              wordmarkClassName="text-cream/65"
            />
            <p className="eyebrow mt-8 text-blush">Luxury in every detail</p>
            <p className="mt-3 max-w-[300px] font-serif text-[17px] leading-snug text-cream/75">
              A collection of stays.
              <br />
              A feeling that stays with you.
            </p>
          </div>

          <div>
            <p className="eyebrow text-blush">Beach Front</p>
            <ul className="mt-6 space-y-2">
              {explore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-[13px] text-cream/85 transition-colors hover:text-cream"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-60" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div id="location" className="scroll-mt-28">
            <p className="eyebrow text-blush">Let&apos;s plan your stay</p>
            <div className="mt-5 space-y-3">
              <a
                href="tel:+94742021777"
                className="block font-serif text-[27px] leading-none transition-colors hover:text-blush"
              >
                +94 74 202 1777
              </a>
              <a
                href="mailto:info@kayjayhotels.com"
                className="block text-sm text-cream/85 transition-colors hover:text-cream"
              >
                info@kayjayhotels.com
              </a>
              <p className="max-w-[300px] text-[13px] leading-relaxed text-cream/55">
                Beach Road, Uswetakeiyawa,
                <br />
                Western Province, Sri Lanka
              </p>
              <div className="flex gap-6 pt-2 text-[12px] text-cream/70">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-cream"
                >
                  Instagram <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-cream"
                >
                  Facebook <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-cream/10 pt-6 text-[11px] text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Kay Jay Hotels (Pvt) Ltd.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-cream/80">
              Privacy policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-cream/80">
              Terms &amp; conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
