"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface CareerCharacterHeroProps {
  src: string;
}

export function CareerCharacterHero({ src }: CareerCharacterHeroProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const leftIrisRef = useRef<HTMLDivElement>(null);
  const rightIrisRef = useRef<HTMLDivElement>(null);
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const animate = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;

      if (stageRef.current) {
        const rotateY = currentX * 5.5;
        const rotateX = -currentY * 3.8;
        const moveX = currentX * 10;
        const moveY = currentY * 6;
        stageRef.current.style.transform = `perspective(1200px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) translate3d(${moveX}px, ${moveY}px, 0) scale(1.04)`;
      }

      const irisX = currentX * 22;
      const irisY = currentY * 16;
      const irisTransform = `translate3d(${irisX}%, ${irisY}%, 0)`;

      if (leftIrisRef.current) {
        leftIrisRef.current.style.transform = irisTransform;
      }
      if (rightIrisRef.current) {
        rightIrisRef.current.style.transform = irisTransform;
      }

      rafId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      targetX = Math.max(-1, Math.min(1, (e.clientX / w - 0.5) * 2));
      targetY = Math.max(-1, Math.min(1, (e.clientY / h - 0.5) * 2));
    };

    const handleMouseLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Natural periodic eye blink every ~4.5s
  useEffect(() => {
    const interval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-[#d8cfc8]">
      <div className="mx-auto flex w-full max-w-[1120px] items-center justify-center overflow-hidden">
        <div
          ref={stageRef}
          className="relative aspect-video w-full will-change-transform"
          style={{
            transform:
              "perspective(1200px) rotateY(0deg) rotateX(0deg) translate3d(0, 0, 0) scale(1.04)",
          }}
        >
          <Image
            src={src}
            alt="PARK YISEL 3D Character"
            fill
            priority
            unoptimized
            className="object-cover select-none pointer-events-none"
          />

          {/* Left Eye Socket Overlay (Matched to 640x360 character eye geometry) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute overflow-hidden transition-transform duration-150 ease-in-out"
            style={{
              left: "37.4%",
              top: "27.8%",
              width: "9.4%",
              height: "10.6%",
              borderRadius: "52% 48% 50% 50% / 58% 54% 46% 42%",
              background:
                "radial-gradient(circle at 50% 55%, #ffffff 45%, #ebe2dc 85%, #d6c5bc 100%)",
              boxShadow: "inset 0 5px 8px rgba(35, 16, 10, 0.32)",
              transform: isBlinking ? "scaleY(0.08)" : "scaleY(1)",
            }}
          >
            <div
              ref={leftIrisRef}
              className="absolute left-[18%] top-[10%] h-[78%] w-[68%] rounded-full will-change-transform"
              style={{
                background:
                  "radial-gradient(circle at 48% 48%, #0f0704 26%, #4a2312 58%, #2a1107 88%, #160803 100%)",
                boxShadow: "0 1px 4px rgba(0,0,0,0.35)",
              }}
            >
              {/* Glossy 3D Eye Highlights */}
              <span className="absolute left-[22%] top-[20%] h-[22%] w-[22%] rounded-full bg-white/95 blur-[0.3px]" />
              <span className="absolute right-[24%] bottom-[26%] h-[11%] w-[11%] rounded-full bg-white/75" />
            </div>
          </div>

          {/* Right Eye Socket Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute overflow-hidden transition-transform duration-150 ease-in-out"
            style={{
              left: "54.5%",
              top: "27.8%",
              width: "9.4%",
              height: "10.6%",
              borderRadius: "48% 52% 50% 50% / 54% 58% 42% 46%",
              background:
                "radial-gradient(circle at 50% 55%, #ffffff 45%, #ebe2dc 85%, #d6c5bc 100%)",
              boxShadow: "inset 0 5px 8px rgba(35, 16, 10, 0.32)",
              transform: isBlinking ? "scaleY(0.08)" : "scaleY(1)",
            }}
          >
            <div
              ref={rightIrisRef}
              className="absolute left-[14%] top-[10%] h-[78%] w-[68%] rounded-full will-change-transform"
              style={{
                background:
                  "radial-gradient(circle at 48% 48%, #0f0704 26%, #4a2312 58%, #2a1107 88%, #160803 100%)",
                boxShadow: "0 1px 4px rgba(0,0,0,0.35)",
              }}
            >
              {/* Glossy 3D Eye Highlights */}
              <span className="absolute left-[22%] top-[20%] h-[22%] w-[22%] rounded-full bg-white/95 blur-[0.3px]" />
              <span className="absolute right-[24%] bottom-[26%] h-[11%] w-[11%] rounded-full bg-white/75" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
