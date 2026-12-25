import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { ALL_SERVICES } from "@/data/services";
import ServiceCardGrid from "@/components/ServiceCardGrid";
import OpenEnquiryButton from "@/components/OpenEnquiryButton";
import { TransitionLink } from "@/components/RouteTransition";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore all digital services offered by Aamakya Technologies — from web and app development to ERP, hotel management, booking portals, e-commerce, UI/UX, SEO, and IT consulting.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Our Services | Aamakya Technologies",
    description:
      "Explore all digital services offered by Aamakya Technologies — websites, apps, e-commerce stores, ERP, booking portals, and ongoing IT solutions.",
    url: "/services",
    type: "website",
  },
};

export default function AllServicesPage() {
  return (
    <section className="animate-page-enter pt-28 pb-20 lg:pt-32 lg:pb-24 bg-[#F3EBDD]/60 dark:bg-[#0C1F18] min-h-screen transition-colors duration-300 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <TransitionLink
          href="/#services"
          label="Back to Home"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#536747] dark:text-[#9AB2A7] hover:text-[#243D27] dark:hover:text-[#E2BD70] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </TransitionLink>

        <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-[#D9AD45]" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#243D27] dark:text-[#E2BD70]">
                What We Build
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#243D27] dark:text-[#F4F2EA] leading-[1.12]">
              Digital Solutions Built to Scale
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[#536747] dark:text-[#9AB2A7] leading-relaxed">
              From custom web and mobile apps to automated workflows and
              management portals—everything you need to run and grow your
              business online.
            </p>
            <div className="mt-5 w-14 h-0.5 rounded-full bg-[#9BA889]" />
          </div>

          <OpenEnquiryButton label="Get a Free Consultation" />
        </div>

        <ServiceCardGrid items={ALL_SERVICES} />

        {/* Bottom CTA */}
        <div className="mt-16 rounded-3xl bg-[#243D27] dark:bg-[#11261E] border border-[#536747]/40 dark:border-[#244739] px-8 py-10 sm:px-12 sm:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-[0_20px_50px_rgba(36,61,39,0.2)]">
          <div className="max-w-xl">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F3EBDD]">
              Need something customized?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#E8E0C9]/80 dark:text-[#9AB2A7] leading-relaxed">
              Tell us your idea and we&apos;ll tailor a solution around your exact
              workflow, goals, and timeline.
            </p>
          </div>
          <OpenEnquiryButton
            label="Let's Work Together"
            variant="light"
          />
        </div>
      </div>
    </section>
  );
}
