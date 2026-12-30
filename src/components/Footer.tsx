import Link from "next/link";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="mt-auto bg-white pt-16 pb-12 sm:pt-24 sm:pb-16">
      <div className="mx-auto max-w-[1920px] px-6 sm:px-10 lg:px-20">
        <div className="grid grid-cols-1 gap-12 border-t border-[#e5e5e7] pt-12 md:grid-cols-12">
          {/* Left Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 md:col-span-5">
            <ul className="space-y-3 text-sm font-semibold text-[#111111]">
              <li>
                <Link href="/career" className="hover:opacity-60 transition-opacity">
                  About
                </Link>
              </li>
              <li>
                <Link href="/works" className="hover:opacity-60 transition-opacity">
                  Work
                </Link>
              </li>
              <li>
                <Link
                  href="/works?category=Project"
                  className="hover:opacity-60 transition-opacity"
                >
                  AI Project
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="hover:opacity-60 transition-opacity"
                >
                  Contact
                </a>
              </li>
            </ul>

            <ul className="space-y-3 text-sm font-semibold text-[#111111]">
              <li>
                <a
                  href={PORTFOLIO_PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:opacity-60 transition-opacity"
                >
                  Linked In
                </a>
              </li>
              <li>
                <a
                  href={PORTFOLIO_PROFILE.portfolioDownloadUrl}
                  download="박이슬_경력기술서.pdf"
                  className="underline underline-offset-4 hover:opacity-60 transition-opacity"
                >
                  Portfolio Download
                </a>
              </li>
            </ul>
          </div>

          {/* Right Contact & Giant Wordmark */}
          <div className="flex flex-col justify-between gap-10 md:col-span-7 md:items-end">
            <div className="flex flex-wrap items-center gap-6 text-xs font-semibold text-[#111111] sm:gap-10 sm:text-sm">
              <a
                href={`tel:${PORTFOLIO_PROFILE.phone.replace(/\s+/g, "")}`}
                className="hover:opacity-60 transition-opacity"
              >
                {PORTFOLIO_PROFILE.phone}
              </a>
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="hover:opacity-60 transition-opacity"
              >
                {PORTFOLIO_PROFILE.email}
              </a>
            </div>

            <p className="select-none text-4xl font-normal tracking-[-0.03em] text-[#111111] sm:text-6xl lg:text-[72px] lg:leading-none">
              {PORTFOLIO_PROFILE.brand}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
