"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useState, Suspense } from "react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  {
    label: "UI/UX",
    href: "/works?category=UI%2FUX",
    matchType: "category" as const,
    value: "UI/UX",
  },
  {
    label: "Exhibition",
    href: "/works?category=Exhibition",
    matchType: "category" as const,
    value: "Exhibition",
  },
  {
    label: "AI Project",
    href: "/works?category=Project",
    matchType: "category" as const,
    value: "Project",
  },
  {
    label: "Career Description",
    href: "/career",
    matchType: "path" as const,
    value: "/career",
  },
];

function HeaderInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get("category");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isDetailPage = pathname.startsWith("/works/") && pathname !== "/works/";

  const isActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.matchType === "path") {
      return pathname === item.value;
    }
    return pathname === "/works" && currentCategory === item.value;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[70px] max-w-[1920px] items-center justify-between px-6 sm:px-10 lg:px-20">
        <Link
          href="/works"
          className={`text-[18px] sm:text-[22px] font-bold tracking-[-0.01em] transition-colors ${
            pathname === "/works" && !currentCategory
              ? "text-[#121212]"
              : "text-[#b5b5b5] hover:text-[#121212]"
          }`}
        >
          {PORTFOLIO_PROFILE.brand}
        </Link>

        {!isDetailPage && (
          <nav
            className="hidden md:flex items-center gap-10 lg:gap-16"
            aria-label="Main Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`text-[15px] font-medium tracking-[-0.01em] transition-colors ${
                    active
                      ? "text-[#121212]"
                      : "text-[#b5b5b5] hover:text-[#121212]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}

        <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          className="inline-flex items-center justify-center p-1.5 text-[#121212] hover:opacity-60 transition-opacity"
          aria-label="전체 메뉴 열기"
        >
          {drawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {drawerOpen && (
        <div className="border-t border-[#e5e5e7] bg-white px-6 py-8 sm:px-10 lg:px-14">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-8 md:grid-cols-12">
            <nav className="flex flex-col gap-3 md:col-span-6">
              <Link
                href="/works"
                onClick={() => setDrawerOpen(false)}
                className="text-xl font-semibold text-[#121212] hover:opacity-60 transition-opacity"
              >
                All Works
              </Link>
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setDrawerOpen(false)}
                  className="text-xl font-semibold text-[#121212] hover:opacity-60 transition-opacity"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-col justify-between gap-4 border-t border-[#e5e5e7] pt-6 md:col-span-6 md:border-t-0 md:pt-0">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6e6e73]">
                  Direct Contact
                </p>
                <p className="mt-2 text-sm font-medium text-[#121212]">
                  {PORTFOLIO_PROFILE.phone}
                </p>
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-[#121212] underline underline-offset-4"
                >
                  {PORTFOLIO_PROFILE.email}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <p className="text-xs text-[#6e6e73]">
                UI/UX · Exhibition · AI Project · Career Description
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export function Header() {
  return (
    <Suspense
      fallback={
        <header className="sticky top-0 z-50 h-[70px] w-full bg-white/95" />
      }
    >
      <HeaderInner />
    </Suspense>
  );
}
