"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";

export interface FluidTextProps {
  text: string;
  color?: string;
  paletteColors?: string[];
  className?: string;
  style?: React.CSSProperties;
}

const DEFAULT_PALETTE = ["#0D518C", "#0070F3", "#41C0F2", "#1E40AF", "#0D518C"];

export function FluidText({
  text,
  color,
  paletteColors = DEFAULT_PALETTE,
  className = "",
  style,
}: FluidTextProps) {
  const gradientStyle = useMemo(() => {
    const colors = paletteColors.length > 0 ? paletteColors : DEFAULT_PALETTE;
    const colorString = colors.join(", ");
    return {
      backgroundImage: `linear-gradient(135deg, ${colorString})`,
      backgroundSize: "200% 200%",
    };
  }, [paletteColors]);

  return (
    <motion.span
      className={`inline-block bg-clip-text text-transparent ${className}`}
      style={{
        ...gradientStyle,
        color: color || "transparent",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        ...style,
      }}
      animate={{
        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
      }}
      transition={{
        duration: 8,
        ease: "easeInOut",
        repeat: Infinity,
      }}
    >
      {text}
    </motion.span>
  );
}

export default FluidText;
