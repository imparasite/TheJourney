import type { Metadata, Viewport } from "next";
import { Caveat, Fraunces, Great_Vibes, Manrope } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { WatercolorFilters } from "@/components/illustrations/WatercolorFilters";
import { site } from "@/data/content";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
  display: "swap",
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    type: "website",
  },
  twitter: { card: "summary", title: site.title, description: site.description },
};

export const viewport: Viewport = {
  themeColor: "#f7f0e3",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} ${caveat.variable} ${greatVibes.variable} antialiased`}
    >
      <body className="min-h-dvh bg-paper text-ink">
        {/* Without JavaScript, show every reveal in its final state. */}
        <noscript>
          <style>{`.js-reveal{opacity:1!important;transform:none!important}.js-draw{stroke-dasharray:none!important;stroke-dashoffset:0!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <WatercolorFilters />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
