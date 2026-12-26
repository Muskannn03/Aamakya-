import type { Metadata } from "next";
import DigitalCardActions from "@/components/DigitalCardActions";

export const metadata: Metadata = {
  title: "Digital Business Card",
  description:
    "Connect with Aamakya Technologies — IT Services, Web Development & Digital Solutions.",
  alternates: {
    canonical: "/card",
  },
  openGraph: {
    title: "Digital Business Card | Aamakya Technologies",
    description:
      "Connect with Aamakya Technologies — IT Services, Web Development & Digital Solutions.",
    url: "/card",
    type: "website",
  },
};

export default function DigitalCardPage() {
  return (
    <section className="min-h-screen pt-20 pb-8 px-4 sm:px-6 bg-gradient-to-b from-[#EDE6D6] via-[#F4EFE4] to-[#E5DEC9] dark:from-[#0C1F18] dark:via-[#0A1A14] dark:to-[#06110D] flex items-center justify-center transition-colors duration-300">
      <DigitalCardActions />
    </section>
  );
}
