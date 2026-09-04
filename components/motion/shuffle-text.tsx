"use client";

import React, { useState, useEffect } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";

export interface ShuffleTextProps {
  text: string;
  className?: string;
  duration?: number;
  loop?: boolean;
  loopInterval?: number;
  as?: React.ElementType;
}

export function ShuffleText({
  text,
  className = "",
  duration = 1200,
  loop = false,
  loopInterval = 6000,
  as: Component = "span",
}: ShuffleTextProps) {
  const [displayed, setDisplayed] = useState<string>(text);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setDisplayed(text);
      return;
    }

    let rafId: number;
    let loopTimeoutId: NodeJS.Timeout | null = null;
    let isCancelled = false;

    const animate = (timestamp: number, startTime: number) => {
      if (isCancelled) return;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const nextText = text
        .split("")
        .map((char: string, i: number) => {
          if (char === " ") return " ";
          if (progress >= (i + 0.2) / text.length) return char;
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");

      setDisplayed(nextText);

      if (progress < 1) {
        rafId = requestAnimationFrame((ts) => animate(ts, startTime));
      } else {
        setDisplayed(text);
      }
    };

    const startAnimation = () => {
      rafId = requestAnimationFrame((timestamp) => animate(timestamp, timestamp));
    };

    startAnimation();

    if (loop) {
      const scheduleLoop = () => {
        loopTimeoutId = setTimeout(() => {
          if (!isCancelled) {
            startAnimation();
            scheduleLoop();
          }
        }, loopInterval);
      };
      scheduleLoop();
    }

    return () => {
      isCancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (loopTimeoutId) clearTimeout(loopTimeoutId);
    };
  }, [text, duration, loop, loopInterval]);

  return <Component className={className}>{displayed}</Component>;
}
