"use client";

import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import {
  PROJECTS,
  CATEGORY_META,
  type ProjectCategory,
} from "@/data/portfolio";

export function WorksGridClient() {
  const searchParams = useSearchParams();
  const raw = searchParams.get("category");
  const category: ProjectCategory | null =
    raw === "UI/UX" || raw === "Exhibition" || raw === "Project" ? raw : null;

  const meta = category
    ? CATEGORY_META[category]
    : {
        title: "Work",
        subline: "Brand Strategy & Identity, Naming, Brand Concept",
        description:
          "디지털 프로덕트와 브랜드 경험, 전시 공간을 아우르는 디자인 프로젝트를 기록합니다.",
      };

  const filtered = category
    ? PROJECTS.filter((p) => p.category === category)
    : PROJECTS;

  return (
    <main className="flex-1 bg-white">
      <section className="mx-auto max-w-[1920px] px-6 pt-14 pb-24 sm:px-10 lg:px-20 sm:pt-20">
        {/* Figma 55:2 TitleExplain Header */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-6">
            <h1 className="text-4xl font-bold tracking-[-0.03em] text-[#121212] sm:text-5xl lg:text-[64px] lg:leading-none">
              {meta.title}
            </h1>
            <p className="mt-5 text-sm font-normal text-[#121212] sm:text-base">
              {meta.subline}
            </p>
          </div>

          <div className="md:col-span-6 md:pt-2">
            <p className="max-w-xl text-sm leading-[1.6] font-normal text-[#121212] sm:text-base">
              {meta.description}
            </p>
          </div>
        </div>

        {/* 3-Column Sharp Editorial Grid (Matching Figma 55:2 full 1920px width & 565:331 ratio) */}
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <RevealOnScroll key={project.slug} delayMs={(idx % 3) * 70}>
              <Link href={`/works/${project.slug}`} className="group block">
                <div className="relative aspect-[565/331] w-full overflow-hidden bg-[#f5f5f7]">
                  <Image
                    src={project.thumbImage ?? project.heroImage}
                    alt={project.title}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />
                  <span className="absolute right-4 bottom-4 inline-flex translate-y-2 items-center gap-1 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#121212] opacity-0 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    View Case <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>

                <h2 className="mt-6 text-[20px] font-semibold leading-[1.5] tracking-[-0.01em] text-[#121212] transition-colors group-hover:text-[#555555]">
                  {project.title}
                </h2>
                <p className="text-[16px] font-normal leading-[1.5] text-[#121212]">
                  {project.categoryLabel}
                </p>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </section>
    </main>
  );
}
