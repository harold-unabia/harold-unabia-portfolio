"use client";

import type { ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

type RevealDirection = "up" | "left" | "right";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: RevealDirection;
};

const directionOffset: Record<RevealDirection, { x: number; y: number }> = {
  up: { x: 0, y: 28 },
  left: { x: 28, y: 0 },
  right: { x: -28, y: 0 },
};

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-100px",
  });
  const prefersReducedMotion = useReducedMotion();
  const offset = directionOffset[direction];

  const initial = prefersReducedMotion
    ? { opacity: 1, x: 0, y: 0 }
    : { opacity: 0, x: offset.x, y: offset.y };
  const animate = prefersReducedMotion || isInView
    ? { opacity: 1, x: 0, y: 0 }
    : { opacity: 0, x: offset.x, y: offset.y };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={initial}
      animate={animate}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : {
              duration: 0.7,
              delay,
              ease: [0.22, 1, 0.36, 1],
            }
      }
    >
      {children}
    </motion.div>
  );
}
