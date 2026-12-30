"use client";

import { useEffect, useRef, useState } from "react";

interface ExpandingHeroProps {
  children: React.ReactNode;
  className?: string;
}

const EXPAND_SCROLL_DISTANCE = 360;
const HEADER_OFFSET = 70;

export function ExpandingHero({ children, className = "" }: ExpandingHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrolled = Math.max(HEADER_OFFSET - rect.top, 0);
      const next = Math.min(Math.max(scrolled / EXPAND_SCROLL_DISTANCE, 0), 1);
      setProgress(next);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const widthPercent = 52 + progress * 48;
  const heightPercent = 66 + progress * 34;
  const radiusPx = Math.round((1 - progress) * 20);

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${className}`}
      style={{ height: `calc(100vh - ${HEADER_OFFSET}px + ${EXPAND_SCROLL_DISTANCE}px)` }}
    >
      <div
        className="sticky flex w-full items-center justify-center overflow-hidden"
        style={{
          top: `${HEADER_OFFSET}px`,
          height: `calc(100vh - ${HEADER_OFFSET}px)`,
        }}
      >
        <div
          className="relative overflow-hidden will-change-[width,height,border-radius] transition-[width,height,border-radius] duration-75 ease-out min-w-[300px]"
          style={{
            width: `clamp(300px, ${widthPercent}vw, 100vw)`,
            height: `${heightPercent}%`,
            borderRadius: `${radiusPx}px`,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
