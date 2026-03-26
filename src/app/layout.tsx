import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Frontier Parking — Student Parking Near MSU",
    template: "%s | Frontier Parking",
  },
  description:
    "Affordable long-term parking for Michigan State University students. Semester and full-year passes near campus. 24/7 access, no permits needed.",
  keywords: [
    "MSU parking",
    "Michigan State parking",
    "student parking East Lansing",
    "long-term parking MSU",
    "freshman parking MSU",
    "parking near Michigan State",
    "semester parking MSU",
  ],
  authors: [{ name: "Frontier Parking LLC" }],
  creator: "Frontier Parking LLC",
  metadataBase: new URL("https://frontierparking.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Frontier Parking",
    title: "Frontier Parking — Student Parking Near MSU",
    description:
      "Affordable semester and full-year parking passes for Michigan State students. 24/7 access, close to campus, no permits needed.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Frontier Parking — Student Parking Near MSU",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Frontier Parking — Student Parking Near MSU",
    description:
      "Affordable semester and full-year parking passes for Michigan State students.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    apple: "/apple-touch-icon.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-warm-white text-foreground">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
