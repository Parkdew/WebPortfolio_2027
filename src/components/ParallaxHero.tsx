"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface ParallaxHeroProps {
  src: string;
  alt: string;
}

const EXPAND_SCROLL_DISTANCE = 380;
const HEADER_OFFSET = 70;

export function ParallaxHero({ src, alt }: ParallaxHeroProps) {
  const containerRef = useRef<HTMLElement>(null);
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

  const widthPercent = 50 + progress * 50;
  const heightPercent = 64 + progress * 36;
  const radiusPx = Math.round((1 - progress) * 20);

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-white"
      style={{ height: `calc(100vh - ${HEADER_OFFSET}px + ${EXPAND_SCROLL_DISTANCE}px)` }}
    >
      <div
        className="sticky flex w-full items-center justify-center overflow-hidden bg-white"
        style={{
          top: `${HEADER_OFFSET}px`,
          height: `calc(100vh - ${HEADER_OFFSET}px)`,
        }}
      >
        <div
          className="relative overflow-hidden bg-[#f5f5f7] will-change-[width,height,border-radius] transition-[width,height,border-radius] duration-75 ease-out min-w-[300px]"
          style={{
            width: `clamp(300px, ${widthPercent}vw, 100vw)`,
            height: `${heightPercent}%`,
            borderRadius: `${radiusPx}px`,
          }}
        >
          <div
            className="absolute inset-0 will-change-transform"
            style={{
              transform: `scale(${1.06 - progress * 0.06})`,
            }}
          >
            <Image src={src} alt={alt} fill priority className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
