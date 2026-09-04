"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

type GradientBackgroundProps = {
  children: ReactNode;
  className?: string;
};

export function GradientBackground({
  children,
  className = "",
}: GradientBackgroundProps) {
  const backgroundRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const background = backgroundRef.current;
    const visual = visualRef.current;
    if (!background || !visual) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let animationFrame = 0;
    let targetCursorX = 0;
    let targetCursorY = 0;
    let currentCursorX = 0;
    let currentCursorY = 0;

    const setCursorOffset = (x: number, y: number) => {
      targetCursorX = x;
      targetCursorY = y;

      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(animateCursor);
      }
    };

    const animateCursor = () => {
      currentCursorX += (targetCursorX - currentCursorX) * 0.12;
      currentCursorY += (targetCursorY - currentCursorY) * 0.12;

      visual.style.setProperty(
        "--gradient-cursor-x",
        `${currentCursorX.toFixed(2)}px`,
      );
      visual.style.setProperty(
        "--gradient-cursor-y",
        `${currentCursorY.toFixed(2)}px`,
      );

      const settled =
        Math.abs(targetCursorX - currentCursorX) < 0.1 &&
        Math.abs(targetCursorY - currentCursorY) < 0.1;

      if (settled) {
        animationFrame = 0;
        return;
      }

      animationFrame = window.requestAnimationFrame(animateCursor);
    };

    const updateParallax = () => {
      const offset = reducedMotion.matches
        ? 0
        : Math.min(window.scrollY * 0.08, 48);

      visual.style.setProperty("--gradient-parallax", `${offset}px`);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (reducedMotion.matches || event.pointerType !== "mouse") return;

      const bounds = background.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;

      const normalizedX = (event.clientX - bounds.left) / bounds.width - 0.5;
      const normalizedY = (event.clientY - bounds.top) / bounds.height - 0.5;
      const maxOffset = 18;

      setCursorOffset(normalizedX * maxOffset, normalizedY * maxOffset);
    };

    const handlePointerLeave = () => {
      setCursorOffset(0, 0);
    };

    updateParallax();
    background.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    background.addEventListener("pointerleave", handlePointerLeave, {
      passive: true,
    });
    window.addEventListener("scroll", updateParallax, { passive: true });
    reducedMotion.addEventListener("change", updateParallax);

    return () => {
      background.removeEventListener("pointermove", handlePointerMove);
      background.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("scroll", updateParallax);
      reducedMotion.removeEventListener("change", updateParallax);

      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return (
    <div
      ref={backgroundRef}
      className={`gradient-background ${className}`}
    >
      <div
        ref={visualRef}
        aria-hidden="true"
        className="gradient-background__visual"
      >
        <div className="gradient-background__wash" />
        <div className="gradient-background__shape gradient-background__shape--blue" />
        <div className="gradient-background__shape gradient-background__shape--violet" />
        <div className="gradient-background__shape gradient-background__shape--teal" />
      </div>

      <div className="gradient-background__content">{children}</div>

      <style jsx>{`
        .gradient-background {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          background: linear-gradient(
            135deg,
            #faf8f6 0%,
            #f4f7fb 50%,
            #faf8f6 100%
          );
        }

        .gradient-background__visual {
          --gradient-parallax: 0px;
          --gradient-cursor-x: 0px;
          --gradient-cursor-y: 0px;
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
          pointer-events: none;
          transform: translate3d(0, var(--gradient-parallax), 0);
          transition: transform 300ms ease-out;
        }

        .gradient-background__wash {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(
              ellipse at 20% 30%,
              rgba(13, 81, 140, 0.06),
              transparent 45%
            ),
            radial-gradient(
              ellipse at 85% 60%,
              rgba(65, 192, 242, 0.05),
              transparent 45%
            );
        }

        .gradient-background__shape {
          position: absolute;
          width: 60vw;
          height: 50vw;
          max-width: 720px;
          max-height: 600px;
          filter: blur(100px);
          opacity: 0.18;
          mix-blend-mode: multiply;
          will-change: transform, opacity;
        }

        .gradient-background__shape--blue {
          top: -20%;
          left: -10%;
          background: radial-gradient(
            ellipse at 50% 50%,
            rgba(13, 81, 140, 0.25) 0%,
            rgba(65, 192, 242, 0.1) 50%,
            rgba(250, 248, 246, 0) 75%
          );
          border-radius: 42% 58% 63% 37% / 48% 40% 60% 52%;
          animation: gradient-drift-blue 5s ease-in-out infinite alternate;
        }

        .gradient-background__shape--violet {
          top: 25%;
          right: 10%;
          width: 48vw;
          height: 40vw;
          filter: blur(90px);
          background: radial-gradient(
            ellipse at 50% 50%,
            rgba(8, 18, 140, 0.15) 0%,
            rgba(65, 192, 242, 0.08) 50%,
            rgba(250, 248, 246, 0) 75%
          );
          border-radius: 58% 42% 38% 62% / 42% 56% 44% 58%;
          animation: gradient-drift-violet 6s ease-in-out infinite alternate;
        }

        .gradient-background__shape--teal {
          left: 15%;
          bottom: -30%;
          width: 45vw;
          height: 38vw;
          background: radial-gradient(
            ellipse at 50% 50%,
            rgba(65, 192, 242, 0.18) 0%,
            rgba(13, 81, 140, 0.08) 50%,
            rgba(250, 248, 246, 0) 75%
          );
          border-radius: 36% 64% 55% 45% / 58% 38% 62% 42%;
          animation: gradient-drift-teal 7s ease-in-out infinite alternate;
        }

        .gradient-background__content {
          position: relative;
          z-index: 1;
        }

        @keyframes gradient-drift-blue {
          0% {
            transform: translate3d(
                calc(-4% + var(--gradient-cursor-x, 0px)),
                calc(-2% + var(--gradient-cursor-y, 0px)),
                0
              )
              scale(0.9)
              rotate(-2deg);
            opacity: 0.3;
          }
          100% {
            transform: translate3d(
                calc(16% + var(--gradient-cursor-x, 0px)),
                calc(14% + var(--gradient-cursor-y, 0px)),
                0
              )
              scale(1.15)
              rotate(4deg);
            opacity: 0.4;
          }
        }

        @keyframes gradient-drift-violet {
          0% {
            transform: translate3d(
                calc(4% + var(--gradient-cursor-x, 0px)),
                calc(-6% + var(--gradient-cursor-y, 0px)),
                0
              )
              scale(0.9)
              rotate(3deg);
            opacity: 0.26;
          }
          100% {
            transform: translate3d(
                calc(-16% + var(--gradient-cursor-x, 0px)),
                calc(16% + var(--gradient-cursor-y, 0px)),
                0
              )
              scale(1.15)
              rotate(-4deg);
            opacity: 0.38;
          }
        }

        @keyframes gradient-drift-teal {
          0% {
            transform: translate3d(
                calc(6% + var(--gradient-cursor-x, 0px)),
                calc(4% + var(--gradient-cursor-y, 0px)),
                0
              )
              scale(0.9)
              rotate(-3deg);
            opacity: 0.24;
          }
          100% {
            transform: translate3d(
                calc(-10% + var(--gradient-cursor-x, 0px)),
                calc(-14% + var(--gradient-cursor-y, 0px)),
                0
              )
              scale(1.15)
              rotate(4deg);
            opacity: 0.34;
          }
        }

        @media (max-width: 768px) {
          .gradient-background__shape {
            width: 100vw;
            height: 78vw;
            filter: blur(64px);
          }

          .gradient-background__shape--blue {
            top: -10%;
            left: -42%;
          }

          .gradient-background__shape--violet {
            top: 24%;
            left: -18%;
          }

          .gradient-background__shape--teal {
            right: -20%;
            bottom: -16%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .gradient-background__visual {
            transition: none;
          }

          .gradient-background__shape {
            animation: none;
            will-change: auto;
          }
        }
      `}</style>
    </div>
  );
}
