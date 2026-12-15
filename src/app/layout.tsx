import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Geist_Mono,
  Comfortaa,
  Playfair_Display,
  Outfit,
} from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageLoader from "@/components/PageLoader";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const comfortaa = Comfortaa({
  variable: "--font-brand",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-tagline",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["italic"],
});

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://aamakyatechnologies.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Aamakya Technologies | IT Services, Web Development & Digital Solutions",
    template: "%s | Aamakya Technologies",
  },
  description:
    "Aamakya Technologies helps businesses establish, strengthen, and grow their digital presence through innovative web development, software solutions, UI/UX design, and IT consulting.",
  keywords: [
    "Aamakya Technologies",
    "Web Development",
    "Software Development",
    "UI/UX Design",
    "IT Consulting",
    "SEO Optimization",
    "Digital Solutions",
    "Custom Web Applications",
  ],
  authors: [{ name: "Aamakya Technologies" }],
  creator: "Aamakya Technologies",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Aamakya Technologies",
    title: "Aamakya Technologies | Technology That Moves Businesses Forward.",
    description:
      "From powerful websites to innovative digital solutions, Aamakya Technologies helps businesses transform ideas into meaningful digital experiences.",
    images: [
      {
        url: "/images/logo-full.jpg",
        width: 1200,
        height: 630,
        alt: "Aamakya Technologies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aamakya Technologies | Technology That Moves Businesses Forward.",
    description:
      "Building Digital Experiences That Drive Growth. IT Services, Web Development & Digital Solutions.",
    images: ["/images/logo-full.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${geistMono.variable} ${comfortaa.variable} ${playfair.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-offwhite text-forest">
        <PageLoader />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
