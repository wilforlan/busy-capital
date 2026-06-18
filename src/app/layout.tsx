import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Busy Capital | Fund I — Pre-seed for Africa's Builders",
  description:
    "Busy Capital is a $20MM pre-seed venture fund backing tech-oriented dropouts building amazing companies across Middle-East Africa and West Africa.",
  keywords: [
    "venture capital",
    "pre-seed",
    "Africa",
    "startup fund",
    "Busy Capital",
    "healthcare",
    "greentech",
    "mobility",
    "housing",
  ],
  openGraph: {
    title: "Busy Capital | Fund I",
    description:
      "A $20MM pre-seed fund for dropouts building tech companies in Middle-East Africa and West Africa.",
    type: "website",
  },
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
