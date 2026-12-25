import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-[75vh] flex items-center justify-center px-6 py-28 bg-offwhite bg-tech-grid">
      <div className="max-w-lg text-center space-y-6">
        <span className="font-mono text-6xl font-extrabold text-moss">
          404
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-forest">
          Page Not Found
        </h1>
        <p className="text-base text-forest/75 leading-relaxed">
          The page you are looking for does not exist or has been moved. Let&apos;s
          get you back to Aamakya Technologies.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#243D27] text-[#F3EBDD] dark:bg-[#E2BD70] dark:text-[#0A1A14] text-sm font-semibold hover:bg-[#3B5237] dark:hover:bg-[#ECCD89] transition-colors shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
