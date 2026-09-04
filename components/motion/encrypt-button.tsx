"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";

interface EncryptButtonProps {
  text: string;
  href: string;
  variant?: "primary" | "secondary";
  className?: string;
  sweepColor?: string;
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

export function EncryptButton({
  text,
  href,
  variant = "primary",
  className = "",
  sweepColor = "#41C0F2",
}: EncryptButtonProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isHovered, setIsHovered] = useState(false);
  const animRef = useRef<number | null>(null);

  useEffect(() => {
    setDisplayText(text);
  }, [text]);

  const startScramble = () => {
    setIsHovered(true);
    let iteration = 0;
    if (animRef.current) cancelAnimationFrame(animRef.current);

    const animate = () => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iteration) return text[index];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      if (iteration < text.length) {
        iteration += 1 / 3;
        animRef.current = requestAnimationFrame(animate);
      } else {
        setDisplayText(text);
      }
    };

    animRef.current = requestAnimationFrame(animate);
  };

  const stopScramble = () => {
    setIsHovered(false);
    if (animRef.current) cancelAnimationFrame(animRef.current);
    setDisplayText(text);
  };

  const primaryStyles =
    "relative inline-flex items-center justify-center overflow-hidden rounded-full bg-[#0F1720]/85 dark:bg-[#F5F7FA]/90 px-6 py-2.5 text-xs sm:text-sm font-semibold text-white dark:text-[#0F1720] border border-white/20 dark:border-black/20 backdrop-blur-xl shadow-sm transition-all duration-300 hover:scale-[1.02] hover:border-[#41C0F2]/60 hover:shadow-[0_8px_25px_rgba(13,81,140,0.25)]";

  const secondaryStyles =
    "relative inline-flex items-center justify-center overflow-hidden rounded-full bg-white/45 dark:bg-[#16202c]/55 px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#0F1720] dark:text-[#F5F7FA] border border-[#0D518C]/25 dark:border-white/20 backdrop-blur-xl shadow-2xs transition-all duration-300 hover:scale-[1.02] hover:bg-white/65 dark:hover:bg-[#16202c]/75 hover:border-[#0D518C]/40 dark:hover:border-white/40 hover:text-[#0D518C] dark:hover:text-[#41C0F2]";

  return (
    <Link
      href={href}
      onMouseEnter={startScramble}
      onMouseLeave={stopScramble}
      className={`${variant === "primary" ? primaryStyles : secondaryStyles} ${className}`}
    >
      {/* Light Sweep Highlight Overlay */}
      <span
        className={`pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/25 dark:via-white/40 to-transparent transition-transform duration-700 ease-out ${
          isHovered ? "translate-x-full" : "-translate-x-full"
        }`}
        style={{
          boxShadow: isHovered ? `0 0 15px ${sweepColor}` : "none",
        }}
      />

      <span className="relative z-10 font-mono tracking-tight">
        {displayText}
      </span>
    </Link>
  );
}

export default EncryptButton;
