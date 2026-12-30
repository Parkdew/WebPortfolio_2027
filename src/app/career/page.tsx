import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Download } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { CareerVideoHero } from "@/components/CareerVideoHero";
import {
  PORTFOLIO_PROFILE,
  CAREER_HISTORY,
  EDUCATION_HISTORY,
  UNIVERSITY_ACTIVITIES,
  EXHIBITION_AWARDS,
  CAPABILITIES,
} from "@/data/portfolio";

export const metadata = {
  title: "Career Description — PARK YISEL",
  description:
    "Product Designer 박이슬(PARK YISEL)의 경력기술서, 학력 및 프로젝트 이력",
};

export default function CareerPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />

      <main className="flex-1">
        {/* Video Hero Directly Below Header with Mouse-Tracking Gaze */}
        <CareerVideoHero src="/videos/career-hero.mp4" />

        {/* Intro Header */}
        <section className="mx-auto max-w-[1440px] px-6 pt-12 pb-16 sm:px-10 sm:pt-16 sm:pb-24 lg:px-14">
          <Link
            href="/works"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#6e6e73] hover:text-[#111111] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Works
          </Link>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6e6e73]">
                Career Description — {PORTFOLIO_PROFILE.roleTitle}{" "}
                {PORTFOLIO_PROFILE.nameKr} ({PORTFOLIO_PROFILE.brand})
              </p>
              <h1 className="mt-4 whitespace-pre-line text-3xl font-bold leading-[1.2] tracking-[-0.03em] text-[#111111] sm:text-5xl">
                {PORTFOLIO_PROFILE.headline}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#6e6e73]">
                {PORTFOLIO_PROFILE.subheadline}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {PORTFOLIO_PROFILE.keywords.map((tag) => (
                  <span
                    key={tag}
                    className="bg-[#f5f5f7] px-3 py-1 text-xs font-medium text-[#333333]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="inline-flex items-center gap-2 bg-[#111111] px-5 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-85"
                >
                  이메일로 연락하기
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PORTFOLIO_PROFILE.portfolioDownloadUrl}
                  download="박이슬_경력기술서.pdf"
                  className="inline-flex items-center gap-2 border border-[#e5e5e7] bg-white px-5 py-2.5 text-xs font-semibold text-[#111111] transition-colors hover:bg-[#f5f5f7]"
                >
                  <Download className="h-3.5 w-3.5" />
                  경력기술서 PDF 다운로드
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <div className="relative aspect-[5/6] w-full max-w-[360px] overflow-hidden bg-[#f5f5f7]">
                <Image
                  src="/images/profile-park-yisel.jpg"
                  alt="박이슬 (PARK YISEL) 프로필 사진"
                  fill
                  priority
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 01 / Work Experience */}
        <section className="bg-[#f7f7f7]">
          <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6e6e73]">
              01 / Job Career
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#111111] sm:text-3xl">
              경력 사항
            </h2>

            <div className="mt-10 divide-y divide-[#e5e5e7]">
              {CAREER_HISTORY.map((item, idx) => (
                <RevealOnScroll key={item.period} delayMs={idx * 40}>
                  <div className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12">
                    <div className="lg:col-span-3">
                      <p className="text-sm font-semibold text-[#111111]">
                        {item.period}
                      </p>
                      <p className="mt-1 text-xs text-[#6e6e73]">
                        {item.location}
                      </p>
                    </div>
                    <div className="lg:col-span-4">
                      <h3 className="text-xl font-bold tracking-[-0.01em] text-[#111111]">
                        {item.company}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#6e6e73]">
                        {item.role}
                      </p>
                    </div>
                    <div className="lg:col-span-5">
                      <p className="text-sm leading-relaxed text-[#111111] sm:text-base">
                        {item.summary}
                      </p>
                      <ul className="mt-4 space-y-2 text-sm text-[#6e6e73]">
                        {item.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#111111]" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* 02 / Academic Record & University Activities */}
        <section className="bg-white">
          <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6e6e73]">
                  02 / Academic Record
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#111111]">
                  학력 및 대학교 활동
                </h2>
                <div className="mt-8 space-y-6">
                  {EDUCATION_HISTORY.map((edu) => (
                    <div key={edu.school} className="bg-[#f7f7f7] p-6">
                      <p className="text-xs font-medium text-[#6e6e73]">
                        {edu.period}
                      </p>
                      <h3 className="mt-2 text-lg font-bold text-[#111111]">
                        {edu.school}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[#111111]">
                        {edu.major}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#6e6e73]">
                        {edu.note}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6e6e73]">
                    Global Exhibitions
                  </p>
                  <div className="mt-4 divide-y divide-[#e5e5e7]">
                    {EXHIBITION_AWARDS.map((record) => (
                      <div
                        key={record.title}
                        className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <h3 className="text-sm font-semibold text-[#111111]">
                            {record.title}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#6e6e73]">
                            {record.venue} · {record.role}
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-[#111111]">
                          {record.year}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6e6e73]">
                  University Details
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#111111]">
                  주요 프로젝트 · 현장실습 · 해외 탐방
                </h2>
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {UNIVERSITY_ACTIVITIES.map((block) => (
                    <div key={block.title} className="bg-[#f7f7f7] p-6">
                      <h3 className="text-sm font-bold text-[#111111]">
                        {block.title}
                      </h3>
                      <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#6e6e73]">
                        {block.items.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#111111]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03 / Capabilities */}
        <section className="bg-[#f7f7f7]">
          <div className="mx-auto max-w-[1440px] px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6e6e73]">
              03 / Capabilities
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-[#111111]">
              핵심 역량 및 툴
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {CAPABILITIES.map((cap) => (
                <div key={cap.category} className="bg-white p-7">
                  <h3 className="text-lg font-bold text-[#111111]">
                    {cap.category}
                  </h3>
                  <ul className="mt-5 space-y-2.5 text-sm text-[#6e6e73]">
                    {cap.items.map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span className="h-1 w-1 rounded-full bg-[#111111]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <ScrollToTopButton />
      <Footer />
    </div>
  );
}
