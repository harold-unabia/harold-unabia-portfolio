"use client";

import React, { useRef, useState, useCallback } from "react";
import { motion, useSpring, useReducedMotion } from "framer-motion";

interface InteractiveTiltProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  perspective?: number;
  glareOpacity?: number;
  disabled?: boolean;
}

export function InteractiveTilt({
  children,
  className = "",
  maxTilt = 4.5,
  perspective = 1200,
  glareOpacity = 0.1,
  disabled = false,
}: InteractiveTiltProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });

  // Smooth, weighted spring configuration
  const springConfig = { damping: 26, stiffness: 190, mass: 0.5 };

  const rotateX = useSpring(0, springConfig);
  const rotateY = useSpring(0, springConfig);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (disabled || prefersReducedMotion || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      setGlarePos({
        x: ((e.clientX - rect.left) / rect.width) * 100,
        y: ((e.clientY - rect.top) / rect.height) * 100,
      });

      rotateX.set(-y * maxTilt);
      rotateY.set(x * maxTilt);
    },
    [disabled, maxTilt, prefersReducedMotion, rotateX, rotateY]
  );

  const handleMouseEnter = () => {
    if (!disabled && !prefersReducedMotion) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
  };

  if (disabled || prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      style={{ perspective: `${perspective}px` }}
      className="w-full h-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className={`relative transition-[box-shadow] duration-300 h-full ${className}`}
      >
        {children}

        {/* Subtle Specular Sheen */}
        {glareOpacity > 0 && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-500 overflow-hidden"
            style={{
              opacity: isHovered ? glareOpacity : 0,
              background: `radial-gradient(circle 360px at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.7) 0%, rgba(65,192,242,0.15) 40%, transparent 75%)`,
              transform: "translateZ(24px)",
            }}
          />
        )}
      </motion.div>
    </div>
  );
}
