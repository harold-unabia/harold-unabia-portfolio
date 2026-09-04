"use client";

import React from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";

export interface PortraitFrame {
  src: string;
  threshold: number; // 0.0 to 1.0 scroll progress mark
  alt?: string;
}

interface EditorialPortraitProps {
  className?: string;
  scrollYProgress?: MotionValue<number>;
  frames?: PortraitFrame[];
}

export function EditorialPortrait({
  className = "",
  scrollYProgress,
  frames = [
    {
      src: "/harold-editorial-cutout.webp",
      threshold: 0,
      alt: "Harold Unabia — Procurement & Operations Specialist",
    },
  ],
}: EditorialPortraitProps) {
  const prefersReducedMotion = useReducedMotion();

  // 1. Mouse Parallax (subtle tactile mouse response)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 28, stiffness: 90 };
  const mousePortraitX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), springConfig);
  const mousePortraitY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-3, 3]), springConfig);

  const mouseBgX = useSpring(useTransform(mouseX, [-0.5, 0.5], [6, -6]), springConfig);
  const mouseBgY = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), springConfig);

  // 2. Scroll-Driven Multi-Layer Transforms
  // Default fallback motion value if scrollYProgress is not passed
  const fallbackScroll = useMotionValue(0);
  const activeScroll = scrollYProgress || fallbackScroll;

  // Portrait primary scroll transforms
  const scrollScale = useTransform(
    activeScroll,
    [0, 0.25, 0.55, 0.85, 1],
    prefersReducedMotion ? [1, 1, 1, 1, 1] : [0.95, 0.98, 1.035, 1.01, 1]
  );

  const scrollY = useTransform(
    activeScroll,
    [0, 0.3, 0.65, 1],
    prefersReducedMotion ? [0, 0, 0, 0] : [24, 6, -14, 0]
  );

  const scrollRotate = useTransform(
    activeScroll,
    [0, 0.35, 0.7, 1],
    prefersReducedMotion ? [0, 0, 0, 0] : [0.4, -0.3, 0.2, 0]
  );

  // Background shapes move with counter-parallax
  const bgScrollY = useTransform(
    activeScroll,
    [0, 0.5, 1],
    prefersReducedMotion ? [0, 0, 0] : [-16, 12, 0]
  );

  const bgCircleScale = useTransform(
    activeScroll,
    [0, 0.5, 1],
    prefersReducedMotion ? [1, 1, 1] : [0.96, 1.04, 1.0]
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full h-full min-h-[500px] sm:min-h-[560px] lg:min-h-[620px] xl:min-h-[680px] flex items-end justify-center lg:justify-end select-none pointer-events-auto overflow-visible ${className}`}
    >
      {/* =========================================================
          BACKGROUND ART DIRECTION & GEOMETRIC ELEMENTS (BEHIND)
          ========================================================= */}
      <motion.div
        style={{ x: mouseBgX, y: bgScrollY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-visible"
      >
        {/* 1. Soft Blue Atmospheric Glow (Centered around portrait) */}
        <div className="absolute right-[12%] top-[25%] h-[420px] w-[420px] sm:h-[480px] sm:w-[480px] rounded-full bg-gradient-to-tr from-[#70A5E0]/25 via-[#41C0F2]/16 to-transparent blur-[100px] dark:from-[#0D518C]/40 dark:via-[#41C0F2]/18 dark:to-transparent" />

        {/* 2. Thin Vertical Line */}
        <div className="absolute left-[10%] sm:left-[14%] lg:left-[12%] -top-12 bottom-0 w-[1px] bg-[#0D518C]/18 dark:bg-white/12" />

        {/* 3. Subtle Dotted Grid Matrix */}
        <div className="absolute left-[4%] sm:left-[8%] lg:left-[6%] top-[14%] sm:top-[16%] opacity-40 dark:opacity-30">
          <svg
            width="170"
            height="220"
            viewBox="0 0 170 220"
            fill="none"
            className="text-[#0D518C] dark:text-[#41C0F2]"
          >
            {Array.from({ length: 13 }).map((_, r) =>
              Array.from({ length: 10 }).map((_, c) => (
                <circle
                  key={`dot-${r}-${c}`}
                  cx={8 + c * 17}
                  cy={8 + r * 17}
                  r={1.25}
                  fill="currentColor"
                />
              ))
            )}
          </svg>
        </div>

        {/* 4. Soft Translucent Blue Circle (Behind Harold's Left Shoulder) */}
        <motion.div
          style={{ scale: bgCircleScale }}
          className="absolute left-[0%] sm:left-[4%] lg:left-[2%] top-[26%] sm:top-[28%] h-[320px] w-[320px] sm:h-[370px] sm:w-[370px] xl:h-[420px] xl:w-[420px] rounded-full bg-gradient-to-br from-[#85B7EE]/45 via-[#70A5E0]/35 to-[#41C0F2]/20 dark:from-[#0D518C]/45 dark:via-[#1B3F6E]/35 dark:to-[#41C0F2]/20 backdrop-blur-[2px] shadow-[0_20px_50px_rgba(110,164,228,0.18)] dark:shadow-none"
        />

        {/* 5. Translucent Blue Vertical Rounded Rectangle (Behind Harold's Right Side) */}
        <div className="absolute right-[2%] sm:right-[6%] lg:right-[4%] top-[20%] sm:top-[24%] h-[340px] sm:h-[420px] w-[180px] sm:w-[230px] xl:w-[260px] rounded-[2.5rem] bg-gradient-to-b from-[#6A9BD4]/28 via-[#5487C6]/20 to-transparent dark:from-[#0D518C]/30 dark:via-[#163359]/20 dark:to-transparent backdrop-blur-[1px]" />

        {/* 6. Mid-Left Editorial Script: "From Procurement to Progress" */}
        <div
          style={{ fontFamily: "var(--font-caveat), cursive" }}
          className="absolute -left-6 sm:-left-2 lg:-left-8 top-[56%] sm:top-[58%] z-10 -rotate-[8deg] flex flex-col items-start text-[26px] sm:text-[32px] xl:text-[36px] leading-[0.98] text-[#3E5A82] dark:text-[#8EACD4] select-none"
        >
          <span className="font-normal opacity-90">From</span>
          <span className="font-bold tracking-tight text-[#1F3758] dark:text-[#B6D2F7]">Procurement</span>
          <span className="font-normal opacity-95">to Progress</span>
          <svg width="110" height="14" viewBox="0 0 110 14" fill="none" className="mt-1 text-[#3E5A82]/65 dark:text-[#8EACD4]/65">
            <path d="M2 9 C 36 13, 76 4, 108 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>

        {/* 7. Top-Right Editorial Script: "Systems / Process / People / Better Outcomes" */}
        <div
          style={{ fontFamily: "var(--font-caveat), cursive" }}
          className="absolute right-0 sm:right-[2%] lg:right-0 xl:right-[2%] top-[14%] sm:top-[16%] z-20 -rotate-[4deg] flex flex-col items-start text-[19px] sm:text-[22px] xl:text-[25px] leading-[1.04] text-[#4A668D] dark:text-[#9FBADA] select-none"
        >
          <span className="font-normal opacity-90">Systems</span>
          <span className="font-normal opacity-90">Process</span>
          <span className="font-normal opacity-95">People</span>
          <span className="font-bold text-[#1E3A60] dark:text-[#C5DCFA]">Better Outcomes</span>
          <svg width="115" height="12" viewBox="0 0 115 12" fill="none" className="mt-1 text-[#4A668D]/65 dark:text-[#9FBADA]/65">
            <path d="M2 7 C 38 11, 78 4, 112 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>

        {/* 8. Far-Right Minimal Technical Tag */}
        <div className="absolute right-0 sm:right-1 top-[52%] sm:top-[54%] z-10 flex flex-col items-start space-y-1 font-mono text-[9px] sm:text-[10px] tracking-[0.24em] font-semibold text-[#5B7394] dark:text-[#7C9BBE] uppercase select-none">
          <span>OPERATIONS</span>
          <span>ANALYTICS</span>
          <span>AUTOMATION</span>
          <div className="w-6 h-[1.25px] bg-[#5B7394]/50 dark:bg-[#7C9BBE]/50 mt-1" />
        </div>
      </motion.div>

      {/* =========================================================
          LARGE PHOTOGRAPHIC CUTOUT PORTRAIT (SCROLL TRANSFORMED)
          ========================================================= */}
      <motion.div
        style={{
          x: mousePortraitX,
          y: scrollY,
          scale: scrollScale,
          rotate: scrollRotate,
        }}
        className="relative z-10 w-full max-w-[420px] sm:max-w-[460px] lg:max-w-[490px] xl:max-w-[540px] flex items-end justify-center lg:justify-end pb-0 origin-bottom"
      >
        <div className="relative w-full aspect-[819/1024] flex items-end">
          {frames.map((frame, index) => {
            if (frames.length === 1) {
              return (
                <Image
                  key={frame.src}
                  src={frame.src}
                  alt={frame.alt || "Harold Unabia — Procurement & Operations Specialist"}
                  fill
                  priority
                  sizes="(min-width: 1536px) 540px, (min-width: 1280px) 490px, (min-width: 1024px) 460px, 90vw"
                  className="object-contain object-bottom select-none pointer-events-none filter contrast-[1.04] brightness-[1.01]"
                />
              );
            }

            return (
              <FrameLayer
                key={frame.src}
                frame={frame}
                scrollProgress={activeScroll}
                totalFrames={frames.length}
                index={index}
              />
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}

// Extensible Multi-Frame Layer Component
function FrameLayer({
  frame,
  scrollProgress,
  totalFrames,
  index,
}: {
  frame: PortraitFrame;
  scrollProgress: MotionValue<number>;
  totalFrames: number;
  index: number;
}) {
  const step = 1 / (totalFrames - 1 || 1);
  const target = index * step;
  const start = Math.max(0, target - step * 0.8);
  const end = Math.min(1, target + step * 0.8);

  const opacity = useTransform(
    scrollProgress,
    index === 0
      ? [0, step * 0.7]
      : index === totalFrames - 1
      ? [target - step * 0.7, 1]
      : [start, target, end],
    index === 0
      ? [1, 0]
      : index === totalFrames - 1
      ? [0, 1]
      : [0, 1, 0]
  );

  return (
    <motion.div style={{ opacity }} className="absolute inset-0">
      <Image
        src={frame.src}
        alt={frame.alt || `Portrait frame ${index + 1}`}
        fill
        sizes="(min-width: 1536px) 540px, (min-width: 1280px) 490px, (min-width: 1024px) 460px, 90vw"
        className="object-contain object-bottom select-none pointer-events-none filter contrast-[1.04] brightness-[1.01]"
      />
    </motion.div>
  );
}
