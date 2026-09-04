"use client";

import React from "react";

export default function AuroraGradient({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={
        "fixed inset-0 w-full h-full pointer-events-none overflow-hidden z-0 bg-[#FAF8F6] dark:bg-[#0B11A] transition-colors duration-500 " +
        (className || "")
      }
    >
      {/* Base Light/Dark Background Wash */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#FAF8F6] via-[#F0F4F8] to-[#FAF8F6] dark:from-[#0B11A] dark:via-[#0F1726] dark:to-[#0B11A]" />

      {/* Visibly Present Animated Pure CSS Radial Gradient Atmosphere */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Primary #0D518C Atmospheric Glow — Top Left */}
        <div className="aurora-blob aurora-blob--primary absolute -left-[12%] -top-[12%] h-[75vw] w-[75vw] max-w-[950px] max-h-[950px] rounded-full bg-radial from-[#0D518C]/22 via-[#0D518C]/08 to-transparent dark:from-[#41C0F2]/25 dark:via-[#0D518C]/10 blur-[100px]" />

        {/* Luminous #41C0F2 Cyan Highlight — Center Right */}
        <div className="aurora-blob aurora-blob--cyan absolute -right-[12%] top-[25%] h-[65vw] w-[65vw] max-w-[850px] max-h-[850px] rounded-full bg-radial from-[#41C0F2]/20 via-[#0D518C]/06 to-transparent dark:from-[#0D518C]/28 dark:via-[#41C0F2]/08 blur-[95px]" />

        {/* Soft #0D518C Luminous Mist — Bottom Left */}
        <div className="aurora-blob aurora-blob--mist absolute left-[8%] -bottom-[15%] h-[60vw] w-[60vw] max-w-[800px] max-h-[800px] rounded-full bg-radial from-[#0D518C]/18 via-[#41C0F2]/06 to-transparent dark:from-[#41C0F2]/20 dark:via-[#0D518C]/06 blur-[110px]" />
      </div>

      {/* Pure CSS Animation Keyframes */}
      <style jsx>{`
        .aurora-blob {
          will-change: transform;
        }

        .aurora-blob--primary {
          animation: aurora-float-1 22s ease-in-out infinite alternate;
        }

        .aurora-blob--cyan {
          animation: aurora-float-2 26s ease-in-out infinite alternate;
        }

        .aurora-blob--mist {
          animation: aurora-float-3 30s ease-in-out infinite alternate;
        }

        @keyframes aurora-float-1 {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(10%, 12%, 0) scale(1.12);
          }
          100% {
            transform: translate3d(-6%, 8%, 0) scale(0.94);
          }
        }

        @keyframes aurora-float-2 {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(-12%, 10%, 0) scale(1.15);
          }
          100% {
            transform: translate3d(8%, -6%, 0) scale(0.92);
          }
        }

        @keyframes aurora-float-3 {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          50% {
            transform: translate3d(8%, -14%, 0) scale(1.1);
          }
          100% {
            transform: translate3d(-10%, 6%, 0) scale(0.95);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .aurora-blob {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
