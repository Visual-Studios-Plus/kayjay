import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Instrument_Serif,
  Inter,
} from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "KayJay Beach Front — A slower kind of seaside",
    template: "%s · KayJay Beach Front",
  },
  description:
    "An intimate coastal hideaway in Uswetakeiyawa, Sri Lanka. Eight rooms, a sunlit pool and the Indian Ocean just beyond.",
  keywords: [
    "KayJay Beach Front",
    "Uswetakeiyawa hotel",
    "Sri Lanka beach hotel",
    "boutique hotel Sri Lanka",
  ],
  openGraph: {
    title: "KayJay Beach Front — A slower kind of seaside",
    description:
      "Eight rooms, a sunlit pool and the Indian Ocean just beyond. Reserve your escape in Uswetakeiyawa, Sri Lanka.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream text-ink">
        {children}
      </body>
    </html>
  );
}
