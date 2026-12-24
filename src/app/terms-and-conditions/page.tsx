import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing the use of the Aamakya Technologies website and services.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
  openGraph: {
    title: "Terms & Conditions | Aamakya Technologies",
    description:
      "Terms and Conditions governing the use of the Aamakya Technologies website and services.",
    url: "/terms-and-conditions",
    type: "website",
  },
};

export default function TermsPage() {
  return (
    <section className="pt-32 pb-20 lg:pt-36 lg:pb-28 bg-offwhite">
      <div className="max-w-3xl mx-auto px-6 lg:px-8 space-y-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-moss hover:text-forest transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <div className="space-y-3 border-b border-forest/15 pb-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-forest">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-forest/70">
            Effective Date: January 1, 2026
          </p>
        </div>

        <div className="space-y-6 text-forest/85 text-base leading-relaxed">
          <p>
            By accessing and using the Aamakya Technologies website, you agree
            to comply with and be bound by the following terms and conditions.
          </p>

          <h2 className="text-xl font-bold text-forest pt-2">
            1. Use of Website
          </h2>
          <p>
            The content on this website is provided for general information
            about Aamakya Technologies and our IT, web development, and digital
            services. You agree not to misuse this website or attempt
            unauthorized access to our systems.
          </p>

          <h2 className="text-xl font-bold text-forest pt-2">
            2. Intellectual Property
          </h2>
          <p>
            All trademarks, logos, brand assets, text, and visual designs
            displayed on this website are the property of Aamakya Technologies
            unless otherwise stated and may not be reproduced without prior
            written consent.
          </p>

          <h2 className="text-xl font-bold text-forest pt-2">
            3. Project Engagements
          </h2>
          <p>
            Submitting an enquiry through this website does not constitute a
            binding contract. All client projects are governed by separate
            written proposals, scopes of work, and service agreements.
          </p>

          <h2 className="text-xl font-bold text-forest pt-2">
            4. Contact
          </h2>
          <p>
            For any questions regarding these Terms &amp; Conditions, please
            reach out to{" "}
            <a
              href="mailto:aaamkyatechnologies@gmail.com"
              className="font-semibold text-forest underline hover:text-moss"
            >
              aaamkyatechnologies@gmail.com
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
