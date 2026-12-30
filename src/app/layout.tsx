import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  DM_Sans,
  JetBrains_Mono,
  Newsreader,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { siteData } from "@/data/site";
import { DesignProvider } from "@/context/DesignContext";
import { SiteShell } from "@/components/layout/site-shell";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteData.brandName} (${siteData.shortName}) | Academic Coaching for Classes 1 to 12`,
  description: siteData.introductionBody,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-design="experimental"
      className={`${newsreader.variable} ${jakarta.variable} ${bricolage.variable} ${dmSans.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-[var(--bg)] text-[var(--ink)] antialiased">
        <DesignProvider>
          <SiteShell>{children}</SiteShell>
        </DesignProvider>
      </body>
    </html>
  );
}
