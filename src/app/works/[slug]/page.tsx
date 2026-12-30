import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { ParallaxHero } from "@/components/ParallaxHero";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found — PARK YISEL" };
  return {
    title: `${project.title} — PARK YISEL`,
    description: project.subtitle,
  };
}

async function ProjectDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  if (currentIndex === -1) notFound();

  const project = PROJECTS[currentIndex];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  if (project.figmaFullSections && project.figmaFullSections.length > 0) {
    return (
      <main className="flex-1 bg-white">
        {/* Top Brand Hero Logo Banner */}
        {project.thumbImage && (
          <section className="w-full bg-white">
            <div className="mx-auto max-w-[1920px]">
              <Image
                src={project.thumbImage}
                alt={`${project.title} Key Visual`}
                width={1920}
                height={800}
                unoptimized
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </section>
        )}

        {/* Scroll-Driven Expanding Office Mockup Hero */}
        <ParallaxHero src={project.heroImage} alt={project.title} />

        {/* High-Resolution Figma Sections in Exact Order */}
        <div className="space-y-16 bg-white py-16 sm:space-y-24 sm:py-24">
          {project.figmaFullSections.map((section, idx) => (
            <section
              key={section.src}
              className={
                section.constrained
                  ? "mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14"
                  : "w-full"
              }
            >
              <RevealOnScroll delayMs={idx < 2 ? 0 : 40}>
                <div className="mx-auto w-full max-w-[1920px] overflow-hidden">
                  <Image
                    src={section.src}
                    alt={section.alt}
                    width={section.width}
                    height={section.height}
                    unoptimized
                    className="h-auto w-full object-contain"
                  />
                </div>
              </RevealOnScroll>
            </section>
          ))}
        </div>

        {/* Next Project Navigation */}
        <section className="bg-[#111111] text-white">
          <Link
            href={`/works/${nextProject.slug}`}
            className="group mx-auto flex max-w-[1440px] flex-col justify-between gap-8 px-6 py-16 sm:px-10 sm:py-20 lg:flex-row lg:items-center lg:px-14"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
                Next Project
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                {nextProject.title}
              </h2>
              <p className="mt-2 text-sm text-white/75 sm:text-base">
                {nextProject.subtitle}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">
                다음 케이스 스터디 보기
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-white/10 lg:w-[360px] shrink-0">
              <Image
                src={nextProject.thumbImage ?? nextProject.heroImage}
                alt={nextProject.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </Link>
        </section>
      </main>
    );
  }

  return (
    <>
      <main className="flex-1">
        {/* 1. Full-Bleed Parallax Key Visual Hero */}
        <ParallaxHero src={project.heroImage} alt={project.title} />

        {/* 2. Left Metadata (Role / Date / Client / Used Tool) + Right Narrative */}
        <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
          <Link
            href={`/works?category=${encodeURIComponent(project.category)}`}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#6e6e73] hover:text-[#111111] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {project.category} 목록으로
          </Link>

          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Meta Column */}
            <div className="space-y-6 lg:col-span-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8e8e93]">
                  Role
                </p>
                <p className="mt-1 text-sm font-semibold text-[#111111]">
                  {project.role}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8e8e93]">
                  Date
                </p>
                <p className="mt-1 text-sm font-semibold text-[#111111]">
                  {project.year}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8e8e93]">
                  Client
                </p>
                <p className="mt-1 text-sm font-semibold text-[#111111]">
                  {project.client}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8e8e93]">
                  Used Tool
                </p>
                <p className="mt-1 text-sm font-semibold text-[#111111]">
                  {project.tools ?? "Figma, Adobe Creative Cloud"}
                </p>
              </div>
            </div>

            {/* Right Story Column */}
            <div className="lg:col-span-8">
              <h1 className="text-2xl font-bold tracking-[-0.02em] text-[#111111] sm:text-3xl">
                {project.subtitle}
              </h1>
              <div className="mt-6 space-y-5 text-sm leading-[1.85] text-[#333333] sm:text-base">
                {project.summary.split("\n\n").map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {project.impactMetrics && (
                <div className="mt-12 grid grid-cols-1 gap-6 pt-4 sm:grid-cols-3">
                  {project.impactMetrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="text-2xl font-bold tracking-[-0.02em] text-[#111111]">
                        {metric.value}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#6e6e73]">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 3. Visual Detail Showcase (Figma Split Mockup or 2-Col Fallback) */}
        <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <RevealOnScroll>
            {project.splitVisualImage ? (
              <div className="group relative aspect-[1920/1088] w-full overflow-hidden bg-[#f5f5f7]">
                <Image
                  src={project.splitVisualImage}
                  alt={`${project.title} Mockup Showcase`}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="group relative aspect-[4/3] w-full overflow-hidden bg-[#f5f5f7]">
                  <Image
                    src={project.heroImage}
                    alt={`${project.title} Visual 1`}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="group relative aspect-[4/3] w-full overflow-hidden bg-[#e5e5e7]">
                  <Image
                    src={project.heroImage}
                    alt={`${project.title} Visual 2`}
                    fill
                    className="object-cover scale-110 transition-transform duration-700 ease-out group-hover:scale-[1.13]"
                  />
                </div>
              </div>
            )}
          </RevealOnScroll>
        </section>

        {/* 4. 3-Circle Overlapping Key Concept Diagram */}
        {project.keyConcepts && project.keyConcepts.length === 3 && (
          <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 sm:py-28 lg:px-14">
            <RevealOnScroll>
              {/* Mobile: Vertical stack with caption under each circle */}
              <div className="flex flex-col items-center gap-10 md:hidden">
                {project.keyConcepts.map((concept, idx) => (
                  <div key={concept.title} className="group flex flex-col items-center text-center">
                    <div
                      className={`flex h-48 w-48 items-center justify-center rounded-full p-6 transition-all duration-500 ${
                        concept.accent
                          ? "bg-[#FFCB00] text-[#111111]"
                          : idx === 0
                          ? "border border-[#FFCB00]/60 bg-[#FFFAE5] text-[#111111]"
                          : "bg-[#FFE580] text-[#111111]"
                      }`}
                    >
                      <p className="whitespace-pre-line text-sm font-bold leading-snug">
                        {concept.title}
                      </p>
                    </div>
                    <p className="mt-4 max-w-[220px] text-xs leading-relaxed text-[#6e6e73]">
                      {concept.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Desktop: Overlapping circles + non-overlapping 3-col captions */}
              <div className="mx-auto hidden max-w-[740px] md:block">
                <div className="flex items-center justify-center">
                  {project.keyConcepts.map((concept, idx) => (
                    <div
                      key={concept.title}
                      className={`group relative flex h-56 w-56 shrink-0 items-center justify-center rounded-full p-6 text-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:scale-[1.04] hover:shadow-xl ${
                        idx === 1 ? "-mx-5 z-10" : "z-0"
                      } ${
                        concept.accent
                          ? "bg-[#FFCB00] text-[#111111]"
                          : idx === 0
                          ? "border border-[#FFCB00]/60 bg-[#FFFAE5] text-[#111111]"
                          : "bg-[#FFE580] text-[#111111]"
                      }`}
                    >
                      <p className="whitespace-pre-line text-base font-bold leading-snug">
                        {concept.title}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 grid grid-cols-3 gap-8 text-center">
                  {project.keyConcepts.map((concept) => (
                    <p
                      key={concept.title}
                      className="text-xs leading-relaxed text-[#6e6e73]"
                    >
                      {concept.description}
                    </p>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          </section>
        )}

        {/* 5. Dual Phone & Hand Mockup Sections (When Provided from Figma) */}
        {project.dualPhoneImage && (
          <section className="mx-auto max-w-[1440px] px-6 pb-16 sm:px-10 lg:px-14">
            <div className="relative aspect-[16/8] w-full overflow-hidden bg-white">
              <Image
                src={project.dualPhoneImage}
                alt={`${project.title} Mobile UI Overview`}
                fill
                className="object-contain"
              />
            </div>
          </section>
        )}

        {project.handMockupImage && (
          <section className="mx-auto max-w-[1440px] px-6 pb-20 sm:px-10 lg:px-14">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#f5f5f7]">
              <Image
                src={project.handMockupImage}
                alt={`${project.title} Notification & Lifestyle Mockup`}
                fill
                className="object-cover"
              />
            </div>
          </section>
        )}

        {project.responsiveShowcaseImage && (
          <section className="mx-auto max-w-[1440px] px-6 pb-20 sm:px-10 lg:px-14">
            <RevealOnScroll>
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#6e6e73]">
                Desktop &amp; Mobile Responsive System
              </p>
              <div className="relative mx-auto w-full max-w-[1100px] overflow-hidden bg-white">
                <Image
                  src={project.responsiveShowcaseImage}
                  alt={`${project.title} Desktop and Mobile Responsive Design`}
                  width={1410}
                  height={3112}
                  className="h-auto w-full object-contain"
                />
              </div>
            </RevealOnScroll>
          </section>
        )}

        {project.extraShowcaseImages && project.extraShowcaseImages.length > 0 && (
          <section className="mx-auto max-w-[1440px] space-y-12 px-6 pb-20 sm:px-10 lg:px-14">
            {project.extraShowcaseImages.map((imgSrc, idx) => (
              <RevealOnScroll key={imgSrc} delayMs={idx * 60}>
                <div className="relative w-full overflow-hidden bg-[#f5f5f7]">
                  <Image
                    src={imgSrc}
                    alt={`${project.title} Showcase ${idx + 1}`}
                    width={1600}
                    height={1000}
                    className="h-auto w-full object-cover"
                  />
                </div>
              </RevealOnScroll>
            ))}
          </section>
        )}

        {/* 6. Storytelling Sections */}
        <div>
          {project.sections.map((section) => (
            <section
              key={section.number}
              className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:px-14"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6e6e73]">
                    {section.number} / {section.title}
                  </p>
                </div>
                <div className="lg:col-span-8">
                  <h2 className="text-2xl font-bold tracking-[-0.02em] text-[#111111] sm:text-3xl">
                    {section.heading}
                  </h2>
                  <p className="mt-4 text-sm leading-[1.85] text-[#6e6e73] sm:text-base">
                    {section.body}
                  </p>
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* 7. Dark Showcase Band */}
        <section className="w-full bg-[#1d1d1f] py-14 sm:py-20">
          <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
            {project.darkShowcaseImage ? (
              <div className="relative aspect-[2601/1080] w-full overflow-hidden">
                <Image
                  src={project.darkShowcaseImage}
                  alt={`${project.title} Screen System Showcase`}
                  fill
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[0, 1, 2].map((item) => (
                  <div
                    key={item}
                    className="relative aspect-[16/10] overflow-hidden bg-white/5"
                  >
                    <Image
                      src={project.heroImage}
                      alt={`${project.title} Showcase ${item + 1}`}
                      fill
                      className="object-cover opacity-90"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 8. Color System Tokens */}
        {project.colorTokens && (
          <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6e6e73]">
              Alias Token _ Main
            </p>
            <h2 className="mt-2 text-xl font-bold text-[#111111]">
              변수를 통해서 지자체별 디자인 시스템 관리
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:max-w-3xl">
              {project.colorTokens.map((group) => (
                <div key={group.group}>
                  <h3 className="text-sm font-bold text-[#111111]">
                    {group.group}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {group.items.map((swatch) => (
                      <li
                        key={swatch.name}
                        className="flex items-center gap-3 text-xs"
                      >
                        <span
                          className="h-5 w-5 shrink-0 border border-black/10"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span className="font-medium text-[#111111]">
                          {swatch.name}
                        </span>
                        <span className="text-[#6e6e73]">{swatch.hex}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 9. Next Project Navigation */}
        <section className="bg-[#111111] text-white">
          <Link
            href={`/works/${nextProject.slug}`}
            className="group mx-auto flex max-w-[1440px] flex-col justify-between gap-8 px-6 py-16 sm:px-10 sm:py-20 lg:flex-row lg:items-center lg:px-14"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
                Next Project
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
                {nextProject.title}
              </h2>
              <p className="mt-2 text-sm text-white/75 sm:text-base">
                {nextProject.subtitle}
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">
                다음 케이스 스터디 보기
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-white/10 lg:w-[360px] shrink-0">
              <Image
                src={nextProject.heroImage}
                alt={nextProject.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </Link>
        </section>
      </main>
    </>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <Suspense fallback={<div className="flex-1 bg-white" />}>
        <ProjectDetailContent params={params} />
      </Suspense>
      <ScrollToTopButton />
      <Footer />
    </div>
  );
}
