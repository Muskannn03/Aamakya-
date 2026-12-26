import type { Metadata } from "next";
import DigitalCardActions from "@/components/DigitalCardActions";

export const metadata: Metadata = {
  title: "Digital Business Card",
  description:
    "Muskan Kapri & Aman Yadav — Founders, Aamakya Technologies. View our Digital Business Card, Services, Portfolio & Book a Free Consultation.",
  alternates: {
    canonical: "/card",
  },
  openGraph: {
    title: "Aamakya Technologies — Digital Business Card",
    description:
      "Smart Contact, Services, Featured Work & Consultation by Muskan Kapri & Aman Yadav.",
    url: "/card",
    type: "website",
    images: [
      {
        url: "/card/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Aamakya Technologies — Digital Business Card",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aamakya Technologies — Digital Business Card",
    description:
      "Smart Contact, Services, Featured Work & Consultation by Muskan Kapri & Aman Yadav.",
    images: ["/card/twitter-image"],
  },
};

export default function DigitalCardPage() {
  return (
    <section className="relative min-h-screen pt-24 sm:pt-26 pb-12 px-4 sm:px-6 bg-[#EDE6D6] dark:bg-[#0A1A14] flex flex-col items-center justify-start overflow-hidden transition-colors duration-300">
      {/* Split olive-forest backdrop positioned below fixed navbar for crisp link contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-0 right-0 h-[310px] bg-gradient-to-br from-[#243D27] via-[#3A5337] to-[#7C8664] dark:from-[#0C2119] dark:via-[#112A20] dark:to-[#173328]"
      />
      <div className="relative z-10 w-full max-w-4xl text-center mb-6">
        <p className="font-mono text-[10.5px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#E2BD70]">
          Aamakya Technologies &mdash; Digital Business Card
        </p>
        <p className="mt-1 text-xs sm:text-sm text-[#F3EBDD]/85">
          Smart Contact, Services, Portfolio &amp; Consultation
        </p>
      </div>

      <div className="relative z-10 w-full flex justify-center">
        <DigitalCardActions />
      </div>
    </section>
  );
}
