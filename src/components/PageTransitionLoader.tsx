"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

const LETTERS_BEFORE_I = ["P", "A", "R", "K", " ", "Y"];
const LETTERS_AFTER_I = ["S", "E", "L"];

export function PageTransitionLoader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const routeKey = `${pathname}?${searchParams.toString()}`;

  const isFirstMount = useRef(true);
  const [visible, setVisible] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    setAnimKey((prev) => prev + 1);
    setVisible(true);
    setFadingOut(false);

    const fadeTimer = setTimeout(() => {
      setFadingOut(true);
    }, 950);

    const hideTimer = setTimeout(() => {
      setVisible(false);
      setFadingOut(false);
    }, 1250);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [routeKey]);

  if (!visible) return null;

  return (
    <div
      aria-live="polite"
      aria-label="페이지 이동 중"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-white transition-opacity duration-300 ${
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div
        key={animKey}
        className="flex items-baseline select-none text-xl font-bold tracking-[-0.01em] text-[#121212] sm:text-2xl"
      >
        {LETTERS_BEFORE_I.map((char, idx) => (
          <span
            key={`before-${idx}`}
            style={{ animationDelay: `${idx * 45}ms` }}
            className={`animate-letter-reveal inline-block ${
              char === " " ? "w-1.5 sm:w-2" : ""
            }`}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}

        {/* Dotless 'i' stem + bouncing sky-blue gradient ball matching Figma 230:7057 */}
        <span className="relative mx-[0.5px] inline-flex flex-col items-center">
          <span
            style={{ animationDelay: "320ms" }}
            className="animate-sky-ball absolute -top-[0.14em] h-[0.22em] w-[0.22em] rounded-full bg-gradient-to-b from-[#60c5ff] via-[#38bdf8] to-[#2563eb] shadow-[0_2px_10px_rgba(56,189,248,0.45)]"
          />
          <span
            style={{ animationDelay: `${LETTERS_BEFORE_I.length * 45}ms` }}
            className="animate-letter-reveal inline-block lowercase"
          >
            {"\u0131"}
          </span>
        </span>

        {LETTERS_AFTER_I.map((char, idx) => (
          <span
            key={`after-${idx}`}
            style={{
              animationDelay: `${(LETTERS_BEFORE_I.length + 1 + idx) * 45}ms`,
            }}
            className="animate-letter-reveal inline-block"
          >
            {char}
          </span>
        ))}
      </div>
    </div>
  );
}
