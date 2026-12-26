import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import {
  ArrowRight,
  BriefcaseMedical,
  Building2,
  CheckCircle2,
  ChevronRight,
  Factory,
  Sparkles,
} from "lucide-react";
import { projects, type ProjectItem } from "@/data/projects";
import { TransitionLink } from "@/components/RouteTransition";
import VisitLiveSiteButton from "@/components/VisitLiveSiteButton";
import OpenEnquiryButton from "@/components/OpenEnquiryButton";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.id === slug);

  if (!project) {
    return {
      title: "Case Study Not Found",
    };
  }

  return {
    title: `${project.name} | Case Study`,
    description: project.caseStudy.subtitle,
    alternates: {
      canonical: `/work/${project.id}`,
    },
    openGraph: {
      title: `${project.name} | Aamakya Technologies Case Study`,
      description: project.caseStudy.subtitle,
      url: `/work/${project.id}`,
      type: "article",
      images: project.image
        ? [
            {
              url: project.image,
              width: project.imageWidth ?? 1600,
              height: project.imageHeight ?? 900,
              alt: project.name,
            },
          ]
        : undefined,
    },
  };
}

function CategoryIcon({ type }: { type: ProjectItem["categoryIcon"] }) {
  if (type === "factory") {
    return <Factory className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  }
  if (type === "medical") {
    return <BriefcaseMedical className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  }
  return <Building2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = projects.findIndex((item) => item.id === slug);
  if (currentIndex === -1) {
    notFound();
  }

  const project = projects[currentIndex];
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const { caseStudy } = project;

  return (
    <section className="animate-page-enter pt-24 pb-16 lg:pt-28 lg:pb-24 bg-[#F6F2E9] dark:bg-[#0C1F18] min-h-screen transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs sm:text-[13px] text-[#5B685E] dark:text-[#9AB2A7] mb-7"
        >
          <TransitionLink
            href="/#work"
            label="Our Work"
            eyebrow="Back to Portfolio"
            className="hover:text-[#1F3A26] dark:hover:text-[#E2BD70] transition-colors font-medium"
          >
            Work
          </TransitionLink>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
          <span className="text-[#5B685E] dark:text-[#7BA895]">Case Studies</span>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
          <span className="font-semibold text-[#18291E] dark:text-[#F4F2EA]">
            {project.name}
          </span>
        </nav>

        {/* Main 2-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN: Category, Headline, Subtitle, Screenshot & Actions */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10.5px] font-semibold uppercase tracking-[0.11em] bg-[#E3EEE7] dark:bg-[#173328] text-[#1E3B28] dark:text-[#E2BD70] border border-[#C8DBD0] dark:border-[#2C5A48]">
                <CategoryIcon type={project.categoryIcon} />
                {project.category}
              </span>
              <span className="text-xs font-medium text-[#5B685E] dark:text-[#9AB2A7]">
                {caseStudy.metaBadge}
              </span>
            </div>

            <h1 className="font-heading text-3xl sm:text-[2.15rem] lg:text-[2.35rem] font-bold tracking-tight text-[#142219] dark:text-[#F4F2EA] leading-[1.16]">
              {project.name} — {caseStudy.headline}
            </h1>

            <p className="text-sm sm:text-[15px] text-[#4C5B50] dark:text-[#9AB2A7] leading-relaxed">
              {caseStudy.subtitle}
            </p>

            {/* Clean Rounded Preview Frame with Bottom Highlight Strip */}
            <div className="rounded-2xl overflow-hidden bg-[#FFFFFF] dark:bg-[#11261E] border border-[#E0D9CA] dark:border-[#244739] shadow-[0_18px_46px_rgba(24,41,30,0.1)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
              {/* Subtle top browser bar */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#F2EDE3] dark:bg-[#0D1E17] border-b border-[#E4DDD0] dark:border-[#244739]">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D9A79B]/80 dark:bg-[#2F5B48]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#DFC57B]/85 dark:bg-[#E2BD70]/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#8CB096]/85 dark:bg-[#49876C]" />
                </div>
                <span className="font-mono text-[10px] text-[#5B685E] dark:text-[#7BA895] truncate max-w-[200px] sm:max-w-[260px]">
                  {project.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                </span>
                <span className="w-6" aria-hidden="true" />
              </div>

              {project.image && (
                <div className="relative w-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={`${project.name} website preview`}
                    width={project.imageWidth ?? 1600}
                    height={project.imageHeight ?? 900}
                    sizes="(max-width: 1024px) 100vw, 44vw"
                    className="w-full h-auto block"
                    priority
                  />
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2 px-4 py-3 bg-[#FAF8F4] dark:bg-[#11261E] border-t border-[#E6DFD2] dark:border-[#244739]">
                {caseStudy.heroPills.map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#EFEAE0] dark:bg-[#173328] text-[#283B2E] dark:text-[#DCEAE4] border border-[#E0D9CA] dark:border-[#2C5A48]"
                  >
                    <Sparkles className="w-3 h-3 text-[#2D6A4F] dark:text-[#E2BD70]" aria-hidden="true" />
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <VisitLiveSiteButton href={project.href} label={project.name} />
              <OpenEnquiryButton
                label="Build Something Similar"
                service={caseStudy.enquiryService}
                variant="outline"
              />
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#ECE7DC] dark:bg-[#142B22] text-[#3B4C40] dark:text-[#9AB2A7] border border-[#DBD4C5] dark:border-[#244739]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: 4 KPIs, Metadata Row, Challenge/Solution, 3 Pillars, Bottom Split */}
          <div className="lg:col-span-7 space-y-6">
            {/* 4 KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {caseStudy.kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-2xl p-4 bg-gradient-to-br from-[#ECF4F0] via-[#F7F6F1] to-[#FAF8F4] dark:from-[#153126] dark:via-[#11261E] dark:to-[#0F211A] border border-[#D4E2DA] dark:border-[#264C3D] shadow-[0_6px_20px_rgba(24,41,30,0.04)]"
                >
                  <p className="font-heading text-2xl sm:text-[1.7rem] font-bold text-[#14281B] dark:text-[#E2BD70] tracking-tight leading-none">
                    {kpi.value}
                  </p>
                  <p className="mt-2 text-xs font-bold text-[#1F3426] dark:text-[#F4F2EA] leading-snug">
                    {kpi.label}
                  </p>
                  <p className="mt-1 text-[11px] text-[#5B685E] dark:text-[#9AB2A7] leading-snug">
                    {kpi.sublabel}
                  </p>
                </div>
              ))}
            </div>

            {/* Metadata Strip: Client | Deliverables | Focus */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 px-5 rounded-xl bg-[#EFEBE1]/80 dark:bg-[#10231B] border border-[#E0D9CA] dark:border-[#244739]">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6B786D] dark:text-[#7BA895]">
                  Client
                </p>
                <p className="mt-1 text-xs sm:text-[13px] font-semibold text-[#18291E] dark:text-[#F4F2EA] leading-snug">
                  {caseStudy.clientLabel}
                </p>
              </div>
              <div className="sm:border-l sm:border-[#DDD5C5] dark:sm:border-[#244739] sm:pl-4">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6B786D] dark:text-[#7BA895]">
                  Deliverables
                </p>
                <p className="mt-1 text-xs sm:text-[13px] font-medium text-[#1F3426] dark:text-[#DCEAE4] leading-snug">
                  {caseStudy.deliverablesSummary}
                </p>
              </div>
              <div className="sm:border-l sm:border-[#DDD5C5] dark:sm:border-[#244739] sm:pl-4">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6B786D] dark:text-[#7BA895]">
                  Primary Focus
                </p>
                <p className="mt-1 text-xs sm:text-[13px] font-semibold text-[#18291E] dark:text-[#E2BD70] leading-snug">
                  {caseStudy.focusLabel}
                </p>
              </div>
            </div>

            {/* The Challenge & The Solution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
              <div>
                <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2B4333] dark:text-[#E2BD70] mb-2">
                  The Challenge
                </h2>
                <p className="text-[13.5px] sm:text-sm text-[#435247] dark:text-[#B3C8BF] leading-relaxed">
                  {caseStudy.challenge}
                </p>
              </div>
              <div>
                <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2B4333] dark:text-[#E2BD70] mb-2">
                  The Solution
                </h2>
                <p className="text-[13.5px] sm:text-sm text-[#435247] dark:text-[#B3C8BF] leading-relaxed">
                  {caseStudy.solution}
                </p>
              </div>
            </div>

            {/* 3 Numbered Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {caseStudy.pillars.map((pillar) => (
                <div
                  key={pillar.number}
                  className="rounded-2xl p-4 sm:p-5 bg-[#FAF8F4] dark:bg-[#11261E] border border-[#E2DBD0] dark:border-[#244739] shadow-[0_8px_24px_rgba(24,41,30,0.04)]"
                >
                  <p className="font-mono text-[11px] font-semibold text-[#6E7D72] dark:text-[#E2BD70]">
                    {pillar.number} /
                  </p>
                  <h3 className="mt-2 font-heading text-[15px] font-bold text-[#142219] dark:text-[#F4F2EA] leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#4C5B50] dark:text-[#9AB2A7] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Key Deliverables Checklist */}
            <div className="rounded-2xl p-5 bg-[#FAF8F4] dark:bg-[#11261E] border border-[#E2DBD0] dark:border-[#244739]">
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#5B685E] dark:text-[#7BA895] mb-3">
                Key Deliverables & Stack
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {caseStudy.deliverables.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 text-xs sm:text-[13px] text-[#24382A] dark:text-[#DCEAE4]"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#2D6A4F] dark:text-[#E2BD70] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-[#E6DFD2] dark:border-[#244739] flex flex-wrap items-center gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded-md font-mono text-[10.5px] font-medium bg-[#EFEAE0] dark:bg-[#173328] text-[#2B4032] dark:text-[#E2BD70] border border-[#DFD8C9] dark:border-[#2C5A48]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Split: Project Outcome Summary + Next Case Study */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
              <div className="md:col-span-7 rounded-2xl p-5 bg-[#FAF8F4] dark:bg-[#11261E] border border-[#E2DBD0] dark:border-[#244739] flex flex-col justify-center">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#2D6A4F] dark:text-[#E2BD70]">
                  {caseStudy.summaryCard.eyebrow}
                </p>
                <p className="mt-1.5 font-heading text-base font-bold text-[#142219] dark:text-[#F4F2EA]">
                  {caseStudy.summaryCard.title}
                </p>
                <p className="mt-1.5 text-xs sm:text-[13px] text-[#4C5B50] dark:text-[#9AB2A7] leading-relaxed">
                  {caseStudy.summaryCard.description}
                </p>
              </div>

              <TransitionLink
                href={`/work/${nextProject.id}`}
                label={nextProject.name}
                eyebrow="Next Case Study"
                className="group md:col-span-5 rounded-2xl p-4 bg-[#ECE8DF] hover:bg-[#E2DDD1] dark:bg-[#142E24] dark:hover:bg-[#1A3B2E] border border-[#DCD5C5] dark:border-[#2C5A48] hover:border-[#D9AD45]/60 dark:hover:border-[#E2BD70]/60 transition-all duration-200 flex flex-col justify-between gap-3"
              >
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#5B685E] dark:text-[#9AB2A7]">
                  Next Case Study
                </span>
                {nextProject.image && (
                  <div className="relative w-full aspect-[16/9] overflow-hidden rounded-xl border border-[#D8D0C0] dark:border-[#2C5A48] bg-[#FAF8F4] dark:bg-[#0D1E17] shadow-sm">
                    <Image
                      src={nextProject.image}
                      alt={`${nextProject.name} preview`}
                      fill
                      sizes="(max-width: 768px) 100vw, 240px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                )}
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading text-[15px] font-bold text-[#142219] dark:text-[#F4F2EA] group-hover:text-[#1F3A26] dark:group-hover:text-[#E2BD70] transition-colors leading-snug">
                    {nextProject.name}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 text-[#1F3A26] dark:text-[#E2BD70] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </TransitionLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
