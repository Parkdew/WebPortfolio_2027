"use client";

import { useEffect, useRef } from "react";

interface CareerVideoHeroProps {
  src: string;
}

export function CareerVideoHero({ src }: CareerVideoHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    let isHovering = false;
    let targetProgress = 0.5;
    let currentProgress = 0.5;
    let targetY = 0;
    let currentY = 0;
    let rafId = 0;
    let duration = 0;

    const onLoadedMetadata = () => {
      duration = Number.isFinite(video.duration) ? video.duration : 0;
      if (!isHovering) {
        video.play().catch(() => {});
      }
    };

    if (video.readyState >= 1) {
      onLoadedMetadata();
    } else {
      video.addEventListener("loadedmetadata", onLoadedMetadata);
    }

    const animate = () => {
      if (isHovering) {
        currentProgress += (targetProgress - currentProgress) * 0.14;
        currentY += (targetY - currentY) * 0.1;

        if (duration > 0 && !video.seeking) {
          const targetTime = Math.min(
            Math.max(currentProgress * duration, 0.01),
            Math.max(duration - 0.01, 0.01)
          );
          if (Math.abs(video.currentTime - targetTime) > 0.016) {
            video.currentTime = targetTime;
          }
        }

        if (videoWrapRef.current) {
          const nx = (currentProgress - 0.5) * 2;
          const rotateY = nx * 5;
          const rotateX = -currentY * 3.5;
          videoWrapRef.current.style.transform = `perspective(1200px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(1.04)`;
        }
      } else {
        // Smoothly return tilt to neutral while playing freely
        currentProgress += (0.5 - currentProgress) * 0.08;
        currentY += (0 - currentY) * 0.08;

        if (videoWrapRef.current) {
          const nx = (currentProgress - 0.5) * 2;
          const rotateY = nx * 5;
          const rotateX = -currentY * 3.5;
          videoWrapRef.current.style.transform = `perspective(1200px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(1.02)`;
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    const updateTargetFromEvent = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      targetProgress = Math.min(
        Math.max((e.clientX - rect.left) / rect.width, 0),
        1
      );
      targetY = Math.min(
        Math.max(((e.clientY - rect.top) / rect.height - 0.5) * 2, -1),
        1
      );
    };

    const handleMouseEnter = (e: MouseEvent) => {
      isHovering = true;
      if (duration > 0) {
        currentProgress = video.currentTime / duration;
      }
      video.pause();
      updateTargetFromEvent(e);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isHovering) return;
      updateTargetFromEvent(e);
    };

    const handleMouseLeave = () => {
      isHovering = false;
      video.play().catch(() => {});
    };

    section.addEventListener("mouseenter", handleMouseEnter);
    section.addEventListener("mousemove", handleMouseMove, { passive: true });
    section.addEventListener("mouseleave", handleMouseLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      video.removeEventListener("loadedmetadata", onLoadedMetadata);
      section.removeEventListener("mouseenter", handleMouseEnter);
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#f5f5f7]"
    >
      <div className="relative h-[420px] w-full overflow-hidden sm:h-[520px] lg:h-[620px]">
        <div
          ref={videoWrapRef}
          className="h-full w-full will-change-transform"
          style={{
            transform:
              "perspective(1200px) rotateY(0deg) rotateX(0deg) scale(1.02)",
          }}
        >
          <video
            ref={videoRef}
            src={src}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
