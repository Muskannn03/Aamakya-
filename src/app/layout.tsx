import type { Metadata, Viewport } from "next";
import {
  Plus_Jakarta_Sans,
  Geist_Mono,
  Comfortaa,
  Playfair_Display,
  Outfit,
} from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ConditionalFooter from "@/components/ConditionalFooter";
import PageLoader from "@/components/PageLoader";
import { getSiteUrl } from "@/lib/site-url";
import { serializeJsonLd } from "@/lib/json-ld";
import { projects } from "@/data/projects";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const comfortaa = Comfortaa({
  variable: "--font-brand",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-tagline",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  themeColor: "#3B4929",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "Aamakya Technologies",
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
    "Website Maintenance",
    "Digital Agency India",
  ],
  authors: [
    { name: "Aamakya Technologies" },
    { name: "Muskan Kapri" },
    { name: "Aman Yadav" },
  ],
  creator: "Aamakya Technologies",
  publisher: "Aamakya Technologies",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  formatDetection: {
    telephone: true,
    email: true,
    address: false,
  },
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
        width: 1024,
        height: 576,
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
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Aamakya Technologies",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/logo-mark.jpg`,
        width: 1024,
        height: 1024,
      },
      image: `${siteUrl}/images/logo-full.jpg`,
      description:
        "Aamakya Technologies helps businesses establish, strengthen, and grow their digital presence through innovative web development, software solutions, UI/UX design, and IT consulting.",
      slogan: "Technology That Moves Businesses Forward.",
      founders: [
        { "@type": "Person", name: "Muskan Kapri" },
        { "@type": "Person", name: "Aman Yadav" },
      ],
      email: "aamakyatechnologies@gmail.com",
      telephone: "+91-99208-94980",
      sameAs: ["https://www.instagram.com/aamakya/"],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+91-99208-94980",
          email: "aamakyatechnologies@gmail.com",
          contactType: "customer service",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
      ],
      knowsAbout: [
        "Website Design & Development",
        "Software Development",
        "UI/UX Design",
        "SEO & Digital Optimization",
        "Website Maintenance",
        "IT Consulting & Solutions",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Aamakya Technologies",
      description:
        "Building Digital Experiences That Drive Growth. IT Services, Web Development & Digital Solutions.",
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-IN",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#service`,
      name: "Aamakya Technologies",
      url: siteUrl,
      image: `${siteUrl}/images/logo-full.jpg`,
      telephone: "+91-99208-94980",
      email: "aamakyatechnologies@gmail.com",
      areaServed: "IN",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital Services",
        itemListElement: [
          "Website Design & Development",
          "Software Development",
          "UI/UX Design",
          "SEO & Digital Optimization",
          "Website Maintenance",
          "IT Consulting & Solutions",
        ].map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
    {
      "@type": "ItemList",
      "@id": `${siteUrl}/#portfolio`,
      name: "Some of Our Work",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "CreativeWork",
          name: project.name,
          description: project.description,
          url: project.href,
          creator: { "@id": `${siteUrl}/#organization` },
        },
      })),
    },
  ],
};

const themeInitScript = `(function(){try{var t=localStorage.getItem("aamakya-theme");var d=t==="dark"||(!t&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(d){document.documentElement.classList.add("dark");document.documentElement.style.colorScheme="dark";}else{document.documentElement.style.colorScheme="light";}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${geistMono.variable} ${comfortaa.variable} ${playfair.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-offwhite text-forest transition-colors duration-300">
        <script
          dangerouslySetInnerHTML={{
            __html: themeInitScript,
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-forest focus:text-beige focus:font-semibold focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-sage"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(structuredData),
          }}
        />
        <PageLoader />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <ConditionalFooter />
      </body>
    </html>
  );
}
