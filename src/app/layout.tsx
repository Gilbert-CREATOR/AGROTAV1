import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { COMPANY } from "@/data/company";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${COMPANY.name} | ${COMPANY.slogan}`,
    template: `%s | ${COMPANY.name}`,
  },
  description: COMPANY.description,
  openGraph: {
    title: `${COMPANY.name} | ${COMPANY.slogan}`,
    description: COMPANY.description,
    locale: "es_DO",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="es"
      className={`${plusJakartaSans.variable} ${newsreader.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}