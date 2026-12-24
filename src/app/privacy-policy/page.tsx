import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Aamakya Technologies. Learn how we collect, use, and protect your information.",
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | Aamakya Technologies",
    description:
      "Privacy Policy for Aamakya Technologies. Learn how we collect, use, and protect your information.",
    url: "/privacy-policy",
    type: "website",
  },
};

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-sm text-forest/70">
            Effective Date: January 1, 2026
          </p>
        </div>

        <div className="space-y-6 text-forest/85 text-base leading-relaxed">
          <p>
            Aamakya Technologies (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or
            &ldquo;us&rdquo;) respects your privacy and is committed to
            protecting the personal information you share with us through our
            website.
          </p>

          <h2 className="text-xl font-bold text-forest pt-2">
            1. Information We Collect
          </h2>
          <p>
            When you submit an enquiry through our contact form, we collect
            your full name, business name (if provided), email address, phone
            number, selected service, project budget range, and project
            description.
          </p>

          <h2 className="text-xl font-bold text-forest pt-2">
            2. How We Use Your Information
          </h2>
          <p>
            We use the information you provide solely to respond to your
            enquiries, evaluate project requirements, communicate regarding
            potential or active engagements, and improve our services. We do not
            sell, rent, or trade your personal information to third parties.
          </p>

          <h2 className="text-xl font-bold text-forest pt-2">
            3. Data Security
          </h2>
          <p>
            We implement appropriate technical and organizational measures to
            safeguard your submitted data against unauthorized access,
            alteration, or disclosure.
          </p>

          <h2 className="text-xl font-bold text-forest pt-2">
            4. Contact Us
          </h2>
          <p>
            If you have any questions about this Privacy Policy or wish to
            request deletion of your enquiry data, please contact us at{" "}
            <a
              href="mailto:aamakyatechnologies@gmail.com"
              className="font-semibold text-forest underline hover:text-moss"
            >
              aamakyatechnologies@gmail.com
            </a>{" "}
            or call{" "}
            <a
              href="tel:+919920894980"
              className="font-semibold text-forest underline hover:text-moss"
            >
              +91 99208 94980
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
