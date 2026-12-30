"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { ExpandingHero } from "@/components/ExpandingHero";
import {
  PROJECTS,
  PORTFOLIO_PROFILE,
  CAREER_HISTORY,
  type ProjectCategory,
} from "@/data/portfolio";

const FILTER_OPTIONS: { label: string; value: "ALL" | ProjectCategory }[] = [
  { label: "All", value: "ALL" },
  { label: "UI/UX", value: "UI/UX" },
  { label: "Exhibition", value: "Exhibition" },
  { label: "AI Project", value: "Project" },
];

export function PortfolioHomeClient() {
  const [selectedCategory, setSelectedCategory] = useState<"ALL" | ProjectCategory>("ALL");
  const [activeSlide, setActiveSlide] = useState(0);

  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const currentHero = featuredProjects[activeSlide] ?? PROJECTS[0];

  const filteredProjects =
    selectedCategory === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % featuredProjects.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length);
  };

  return (
    <main className="flex-1 bg-white">
      {/* 1. Scroll-Driven Expanding Main Key Visual Showcase */}
      <section className="w-full">
        <ExpandingHero>
          <div className="relative h-full w-full overflow-hidden bg-[#111111]">
          <Image
            src={currentHero.heroImage}
            alt={currentHero.title}
            fill
            priority
            className="object-cover transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-6 sm:p-10 lg:p-14">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium tracking-[0.08em] text-white/80 uppercase">
              <span className="border border-white/25 bg-white/10 px-3 py-1 backdrop-blur-md text-white">
                {currentHero.category}
              </span>
              <span>{currentHero.year}</span>
              <span>·</span>
              <span>Featured Case Study</span>
            </div>

            <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <h1 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl">
                  {currentHero.title}
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base lg:text-lg">
                  {currentHero.subtitle}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Link
                  href={`/works/${currentHero.slug}`}
                  className="inline-flex items-center gap-2 bg-white px-5 py-3 text-xs font-semibold tracking-[0.02em] text-[#111111] transition-transform hover:scale-[1.02] active:scale-95 sm:px-6 sm:py-3.5 sm:text-sm"
                >
                  View Case Study
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Slide Controls */}
            <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-5">
              <div className="flex items-center gap-2">
                {featuredProjects.map((item, idx) => (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`${item.title} 슬라이드로 이동`}
                    className={`h-1 transition-all duration-300 ${
                      idx === activeSlide ? "w-10 bg-white" : "w-4 bg-white/35 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="이전 프로젝트"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#111111]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="다음 프로젝트"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/25 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#111111]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
        </ExpandingHero>
      </section>

      {/* 2. Editorial Statement */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-24 lg:px-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6e6e73]">
              Design Philosophy — {PORTFOLIO_PROFILE.brand}
            </p>
            <h2 className="mt-4 whitespace-pre-line text-3xl font-semibold leading-[1.2] tracking-[-0.03em] text-[#111111] sm:text-4xl lg:text-[44px]">
              {PORTFOLIO_PROFILE.headline}
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-[#6e6e73] sm:text-base">
              {PORTFOLIO_PROFILE.subheadline}
            </p>
            <Link
              href="/career"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] underline underline-offset-4 hover:opacity-70 transition-opacity"
            >
              Career Description 보기
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Selected Works Grid (3-Column Studio Layout) */}
      <section id="works" className="border-t border-[#e5e5e7] bg-white">
        <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
          <div className="flex flex-col justify-between gap-6 pb-8 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#111111] sm:text-4xl">
                Selected Works
              </h2>
              <p className="mt-2 text-xs font-medium text-[#6e6e73] sm:text-[13px]">
                Brand Strategy & Identity, UI/UX, Exhibition Design
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="tablist">
              {FILTER_OPTIONS.map((option) => {
                const active = selectedCategory === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(option.value)}
                    className={`px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                      active
                        ? "bg-[#111111] text-white"
                        : "bg-[#f5f5f7] text-[#6e6e73] hover:bg-[#e5e5e7] hover:text-[#111111]"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <RevealOnScroll key={project.slug} delayMs={(idx % 3) * 80}>
                <Link href={`/works/${project.slug}`} className="group block">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f5f5f7]">
                    <Image
                      src={project.thumbImage ?? project.heroImage}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                    <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/15" />
                    <span className="absolute right-3.5 bottom-3.5 inline-flex translate-y-2 items-center gap-1 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-[#111111] opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      View Case <ArrowUpRight className="h-3 w-3" />
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-[15px] font-bold tracking-[-0.01em] text-[#111111] transition-colors group-hover:text-[#555555]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#6e6e73]">
                    {project.categoryLabel}
                  </p>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Career Snapshot */}
      <section className="border-t border-[#e5e5e7] bg-white">
        <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6e6e73]">
                Career Description
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#111111] sm:text-3xl">
                나의 커리어 이력
              </h2>
            </div>
            <Link
              href="/career"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] hover:opacity-70 transition-opacity"
            >
              전체 이력 보기
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 divide-y divide-[#e5e5e7] border-y border-[#e5e5e7]">
            {CAREER_HISTORY.map((item) => (
              <div
                key={item.period}
                className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-baseline"
              >
                <p className="text-sm font-medium text-[#6e6e73] md:col-span-3">
                  {item.period}
                </p>
                <div className="md:col-span-4">
                  <h3 className="text-lg font-semibold text-[#111111]">{item.company}</h3>
                  <p className="mt-0.5 text-sm text-[#6e6e73]">{item.role}</p>
                </div>
                <p className="text-sm leading-relaxed text-[#6e6e73] md:col-span-5">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
