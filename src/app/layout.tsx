import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Noto_Serif_Telugu } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
});

const telugu = Noto_Serif_Telugu({
  subsets: ["telugu"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-telugu",
});

export const metadata: Metadata = {
  title: "Kanuma Fine Dine Restaurant | Premium South Indian Restaurant in Vijayawada",
  description:
    "Experience authentic South Indian fine dining at Kanuma, Vijayawada. Explore traditional flavors, elegant ambience, and exceptional hospitality.",
  keywords: [
    "Kanuma Vijayawada",
    "South Indian Restaurant Vijayawada",
    "Fine Dining Vijayawada",
    "Andhra Cuisine",
    "Premium Restaurant Vijayawada",
    "Family Restaurant Vijayawada",
    "Best South Indian Restaurant Vijayawada",
  ],
  openGraph: {
    title: "Kanuma Fine Dine Restaurant",
    description: "Experience authentic South Indian fine dining at Kanuma, Vijayawada.",
    type: "website",
    locale: "en_IN",
    siteName: "Kanuma Fine Dine Restaurant",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kanuma Fine Dine Restaurant",
    description: "Experience authentic South Indian fine dining at Kanuma, Vijayawada.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} ${telugu.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full flex flex-col font-sans bg-kanuma-primary text-kanuma-text overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
