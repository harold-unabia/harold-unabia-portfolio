"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import { motion, type AnimationOptions, type Variants } from "framer-motion";

export interface TypewriterProps {
  texts: string[];
  prefix?: string;
  ease?: AnimationOptions;
  deleteSpeed?: number;
  showCursor?: boolean;
  hideCursorOnType?: boolean;
  cursorChar?: string;
  cursorAnimationVariants?: Variants;
  font?: Record<string, unknown>;
  color?: string;
  typedColor?: string;
  cursorColor?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function Typewriter(props: TypewriterProps) {
  const {
    texts = ["PROCUREMENT · WORKFLOW · REPORTING"],
    prefix = "",
    ease = {
      type: "tween",
      duration: 0.07,
      delay: 2.5,
      ease: "easeInOut",
    },
    deleteSpeed = 0.05,
    showCursor = true,
    hideCursorOnType = false,
    cursorChar = "|",
    cursorAnimationVariants: cursorAnimationVariantsProp,
    color,
    typedColor,
    cursorColor,
    className = "",
    style,
  } = props;

  const typeDelayMs = Math.max(0, ((ease as { duration?: number })?.duration ?? 0.07) * 1000);
  const holdMs = Math.max(0, ((ease as { delay?: number })?.delay ?? 2.5) * 1000);
  const deleteDelayMs = Math.max(0, (deleteSpeed ?? 0.05) * 1000);

  const list: string[] = (texts ?? []).filter(
    (t): t is string => typeof t === "string"
  );
  const hasTexts = list.length > 0;

  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  useEffect(() => {
    if (!hasTexts) return;

    let timeout: ReturnType<typeof setTimeout> | undefined;
    const currentText = list[currentTextIndex] ?? "";

    const startTyping = () => {
      if (isDeleting) {
        if (displayText === "") {
          setIsDeleting(false);
          setCurrentTextIndex((prev) => (prev + 1) % list.length);
          setCurrentIndex(0);
          timeout = setTimeout(() => {}, holdMs);
        } else {
          timeout = setTimeout(
            () => setDisplayText((prev) => prev.slice(0, -1)),
            deleteDelayMs
          );
        }
      } else {
        if (currentIndex < currentText.length) {
          timeout = setTimeout(() => {
            setDisplayText((prev) => prev + currentText[currentIndex]);
            setCurrentIndex((prev) => prev + 1);
          }, typeDelayMs);
        } else if (list.length > 1) {
          timeout = setTimeout(() => setIsDeleting(true), holdMs);
        }
      }
    };

    startTyping();

    return () => {
      if (timeout) clearTimeout(timeout);
    };
  }, [
    currentIndex,
    displayText,
    isDeleting,
    typeDelayMs,
    deleteDelayMs,
    holdMs,
    currentTextIndex,
    hasTexts,
  ]);

  const textsKey = list.join("");
  useEffect(() => {
    setDisplayText("");
    setCurrentIndex(0);
    setIsDeleting(false);
    setCurrentTextIndex(0);
  }, [textsKey]);

  const cursorAnimationVariants: Variants = cursorAnimationVariantsProp ?? {
    initial: { opacity: 0 },
    animate: {
      opacity: 1,
      transition: {
        duration: 0.01,
        repeat: Infinity,
        repeatDelay: 0.4,
        repeatType: "reverse",
      },
    },
  };

  const isActivelyTyping =
    hasTexts &&
    (isDeleting || (currentIndex > 0 && currentIndex < (list[currentTextIndex]?.length ?? 0)));
  const cursorHidden = hideCursorOnType && isActivelyTyping;
  const cursorResolvedColor =
    cursorColor && cursorColor !== "" ? cursorColor : typedColor || "currentColor";

  return (
    <div
      className={`inline-flex items-center ${className}`}
      style={style}
    >
      <div className="inline whitespace-pre-wrap">
        {prefix ? <span style={{ color }}>{prefix}</span> : null}
        <span style={{ color: typedColor }}>{displayText}</span>
        {showCursor && (
          <motion.span
            variants={cursorAnimationVariants}
            initial="initial"
            animate="animate"
            style={{
              color: cursorResolvedColor,
              marginLeft: "0.25rem",
              visibility: cursorHidden ? "hidden" : "visible",
            }}
          >
            {cursorChar}
          </motion.span>
        )}
      </div>
    </div>
  );
}

export default Typewriter;
