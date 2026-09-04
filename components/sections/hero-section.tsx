"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { EditorialPortrait } from "@/components/motion/editorial-portrait";
import { BlobTextReveal } from "@/components/motion/blob-text-reveal";
import { FluidText } from "@/components/motion/fluid-text";
import { EncryptButton } from "@/components/motion/encrypt-button";
import { InteractiveTilt } from "@/components/motion/interactive-tilt";
import { MagneticWrapper } from "@/components/motion/magnetic-wrapper";

const capabilityMetadata = [
  "Hands-on operations",
  "Vendor coordination",
  "Accurate reporting",
  "Structured compliance",
];

const proofPoints = [
  {
    value: "20%",
    label: "Fewer procurement processing errors",
  },
  {
    value: "25%",
    label: "Faster vendor billing coordination",
  },
  {
    value: "100%",
    label: "Audit compliance across records",
  },
];

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Scroll Progress tied to Hero Section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Layered Scroll-Driven Transforms:
  // 1. Main Headline: subtle vertical displacement and scale
  const headlineY = useTransform(
    scrollYProgress,
    [0, 0.45, 0.85, 1],
    prefersReducedMotion ? [0, 0, 0, 0] : [0, -18, -4, 0]
  );
  const headlineScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReducedMotion ? [1, 1, 1] : [1, 1.015, 1]
  );

  // 2. Eyebrow badge: subtle floating elevation
  const eyebrowY = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    prefersReducedMotion ? [0, 0, 0] : [0, -8, 0]
  );

  // 3. Metadata Line: subtle drift
  const metadataY = useTransform(
    scrollYProgress,
    [0, 0.45, 1],
    prefersReducedMotion ? [0, 0, 0] : [0, -10, 0]
  );

  // 4. Metrics Panel: floating physical elevation settling into position
  const metricsY = useTransform(
    scrollYProgress,
    [0, 0.5, 0.85, 1],
    prefersReducedMotion ? [0, 0, 0, 0] : [0, -14, -3, 0]
  );

  // 5. CTA Buttons: responsive tactile float
  const ctaY = useTransform(
    scrollYProgress,
    [0, 0.5, 0.85, 1],
    prefersReducedMotion ? [0, 0, 0, 0] : [0, -10, -2, 0]
  );

  // 6. Background ambient field parallax
  const bgParallax1 = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, 48]
  );
  const bgParallax2 = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -36]
  );
  return (
    <section
      id="home"
      ref={containerRef}
      className={`scroll-mt-32 relative bg-transparent transition-colors duration-300 ${
        prefersReducedMotion ? "overflow-hidden" : "min-h-[175vh] lg:min-h-[190vh]"
      }`}
    >
      {/* Sticky Hero Composition Stage */}
      <div
        className={`${
          prefersReducedMotion
            ? "relative w-full"
            : "sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center"
        }`}
      >
        {/* Soft Editorial Ambient Field */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <motion.div
            style={{ y: bgParallax1 }}
            className="absolute -left-[10%] top-1/4 h-[500px] w-[600px] rounded-full bg-[#0D518C]/[0.035] dark:bg-[#41C0F2]/[0.05] blur-[120px]"
          />
          <motion.div
            style={{ y: bgParallax2 }}
            className="absolute right-[5%] bottom-1/3 h-[400px] w-[500px] rounded-full bg-[#41C0F2]/[0.025] dark:bg-[#0D518C]/[0.05] blur-[100px]"
          />
        </div>

        <div className="relative z-10 w-full">
          {/* DESKTOP LAYOUT (lg+): Full-Bleed Editorial Composition */}
          <div className="relative mx-auto hidden max-w-[1536px] lg:grid lg:grid-cols-12 lg:items-stretch min-h-[calc(100vh-80px)] max-h-[860px]">
            {/* Left Column: Overlapping Typography Content (Cols 1-7) */}
            <div className="relative z-20 pt-20 pb-10 pl-8 pr-4 lg:col-span-7 xl:col-span-6 xl:pl-12 flex flex-col justify-center">
              {/* Eyebrow */}
              <Reveal delay={0.05}>
                <motion.div style={{ y: eyebrowY }}>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#0D518C]/20 dark:border-[#41C0F2]/30 bg-[#0D518C]/[0.04] dark:bg-[#41C0F2]/[0.08] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0D518C] dark:text-[#41C0F2]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#41C0F2]" aria-hidden="true" />
                    Procurement &amp; Operations Specialist
                  </div>
                </motion.div>
              </Reveal>

              {/* Headline (+1 Step Larger, Static Text, Exact 3-Line Structure with "and manual work." on one line) */}
              <Reveal delay={0.1}>
                <motion.div style={{ y: headlineY, scale: headlineScale }} className="origin-left">
                  <h1 className="mt-4 max-w-3xl text-[clamp(2.85rem,4.8vw,4.5rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-[#0F1720] dark:text-[#F5F7FA]">
                    I help businesses <br />
                    <span className="font-serif italic font-normal text-[#0D518C] dark:text-[#41C0F2] whitespace-nowrap">
                      cut procurement errors
                    </span> <br />
                    <span className="inline-block whitespace-nowrap">and manual work.</span>
                  </h1>
                </motion.div>
              </Reveal>

              {/* Blob Text Reveal Supporting Metadata Line */}
              <Reveal delay={0.15}>
                <motion.div style={{ y: metadataY }} className="mt-3.5 flex items-center">
                  <BlobTextReveal
                    texts={capabilityMetadata}
                    wipeColor="#0D518C"
                    revealColor="#41C0F2"
                    color="#0D518C"
                    blobSize={8}
                    blur={10}
                    font={{
                      fontFamily: "var(--font-mono), monospace",
                      fontSize: "0.84375rem",
                      fontWeight: 600,
                      letterSpacing: "0.14em",
                      lineHeight: "1.2",
                    }}
                    className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#0D518C] dark:text-[#41C0F2]"
                  />
                </motion.div>
              </Reveal>

              {/* Compact Frosted Metrics Panel (~10% More Compact, Centered Content Columns) */}
              <Reveal delay={0.2}>
                <motion.div style={{ y: metricsY }}>
                  <InteractiveTilt maxTilt={3} perspective={1200} className="mt-4.5 ml-4 sm:ml-6 max-w-xl">
                    <div className="rounded-2xl border border-white/60 dark:border-white/15 bg-white/45 dark:bg-[#16202c]/60 backdrop-blur-xl px-3 py-2 sm:py-2.5 shadow-[0_4px_20px_rgba(13,81,140,0.06),0_1px_1px_rgba(255,255,255,0.75)_inset] dark:shadow-[0_4px_20px_rgba(0,0,0,0.3),0_1px_1px_rgba(255,255,255,0.08)_inset]">
                      <div className="grid grid-cols-3 divide-x divide-[#0D518C]/15 dark:divide-white/15">
                        {proofPoints.map((proof) => (
                          <div
                            key={proof.value}
                            className="flex flex-col items-center justify-center text-center px-2.5 sm:px-3"
                          >
                            <FluidText
                              text={proof.value}
                              color="#0D518C"
                              paletteColors={["#0D518C", "#0070F3", "#41C0F2", "#1E40AF"]}
                              className="text-xl font-bold tracking-[-0.035em] sm:text-2xl lg:text-[1.65rem]"
                            />
                            <span className="mt-0.5 text-[0.68rem] font-medium leading-snug tracking-tight text-[#5C6795] dark:text-[#B8C4D6] sm:text-[0.78rem] [text-wrap:balance]">
                              {proof.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </InteractiveTilt>
                </motion.div>
              </Reveal>

              {/* Glassmorphic Encrypt CTA Buttons */}
              <Reveal delay={0.24}>
                <motion.div style={{ y: ctaY }} className="mt-5 flex flex-row items-center gap-3">
                  <MagneticWrapper pull={6}>
                    <EncryptButton
                      text="Let's Talk"
                      href="#contact"
                      variant="primary"
                      sweepColor="#41C0F2"
                    />
                  </MagneticWrapper>
                  <MagneticWrapper pull={6}>
                    <EncryptButton
                      text="See how I can help →"
                      href="#problems"
                      variant="secondary"
                      sweepColor="#0D518C"
                    />
                  </MagneticWrapper>
                </motion.div>
              </Reveal>

              {/* SAP Line & Short Description (+1 Font Size) */}
              <Reveal delay={0.28}>
                <div className="mt-4.5 space-y-1.5">
                  <p className="text-sm sm:text-base font-semibold tracking-tight text-[#0D518C] dark:text-[#41C0F2]">
                    SAP S/4HANA · Reporting · Business Operations
                  </p>
                  <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
                    Administrative professional with 4+ years of procurement support,
                    business reporting, and operations coordination experience.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Right Column: High-End Art-Directed Editorial Portrait (Cols 8-12) */}
            <div className="relative lg:col-span-5 xl:col-span-6 flex items-end justify-center lg:justify-end h-full self-stretch overflow-visible pr-4 sm:pr-8 lg:pr-10 xl:pr-14">
              <Reveal delay={0.2} direction="up" className="w-full h-full flex items-end justify-end">
                <EditorialPortrait scrollYProgress={scrollYProgress} />
              </Reveal>
            </div>
          </div>

        {/* MOBILE & TABLET LAYOUT (< lg): Fluid Art-Directed Editorial Stack */}
        <div className="block px-4 py-8 sm:px-6 sm:py-12 lg:hidden">
          <div className="flex flex-col gap-5">
            {/* Eyebrow */}
            <Reveal delay={0.05}>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0D518C]/20 dark:border-[#41C0F2]/30 bg-[#0D518C]/[0.04] dark:bg-[#41C0F2]/[0.08] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0D518C] dark:text-[#41C0F2]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#41C0F2]" aria-hidden="true" />
                Procurement &amp; Operations Specialist
              </div>
            </Reveal>

            {/* Headline */}
            <Reveal delay={0.1}>
              <h1 className="text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-[#0F1720] dark:text-[#F5F7FA] sm:text-4xl">
                I help businesses <br />
                <span className="font-serif italic font-normal text-[#0D518C] dark:text-[#41C0F2]">
                  cut procurement errors
                </span> <br />
                <span className="inline-block whitespace-nowrap">and manual work.</span>
              </h1>
            </Reveal>

            {/* Blob Text Reveal Supporting Metadata Line (Mobile) */}
            <Reveal delay={0.15}>
              <div className="flex items-center">
                <BlobTextReveal
                  texts={capabilityMetadata}
                  wipeColor="#0D518C"
                  revealColor="#41C0F2"
                  color="#0D518C"
                  blobSize={7}
                  blur={8}
                  font={{
                    fontFamily: "var(--font-mono), monospace",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    letterSpacing: "0.12em",
                    lineHeight: "1.2",
                  }}
                  className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0D518C] dark:text-[#41C0F2]"
                />
              </div>
            </Reveal>

            {/* Compact Frosted Metrics Panel (Mobile Centered) */}
            <Reveal delay={0.2}>
              <div className="rounded-2xl border border-white/60 dark:border-white/15 bg-white/45 dark:bg-[#16202c]/60 backdrop-blur-xl p-3 shadow-[0_4px_20px_rgba(13,81,140,0.06),0_1px_1px_rgba(255,255,255,0.75)_inset] dark:shadow-[0_4px_20px_rgba(0,0,0,0.3),0_1px_1px_rgba(255,255,255,0.08)_inset]">
                <div className="grid grid-cols-3 divide-x divide-[#0D518C]/15 dark:divide-white/15">
                  {proofPoints.map((proof) => (
                    <div
                      key={proof.value}
                      className="flex flex-col items-center justify-center text-center px-2"
                    >
                      <FluidText
                        text={proof.value}
                        color="#0D518C"
                        paletteColors={["#0D518C", "#0070F3", "#41C0F2", "#1E40AF"]}
                        className="text-xl font-bold tracking-tight sm:text-2xl"
                      />
                      <span className="mt-0.5 text-[0.65rem] font-medium leading-snug tracking-tight text-[#5C6795] dark:text-[#B8C4D6] sm:text-[0.75rem] [text-wrap:balance]">
                        {proof.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Glassmorphic Encrypt CTA Buttons (Mobile) */}
            <Reveal delay={0.24}>
              <div className="flex flex-row items-center gap-2.5">
                <EncryptButton
                  text="Let's Talk"
                  href="#contact"
                  variant="primary"
                  sweepColor="#41C0F2"
                />
                <EncryptButton
                  text="See how I can help →"
                  href="#problems"
                  variant="secondary"
                  sweepColor="#0D518C"
                />
              </div>
            </Reveal>

            {/* SAP Line & Short Description (+1 Font Size Mobile) */}
            <Reveal delay={0.28}>
              <div className="space-y-1.5">
                <p className="text-sm font-semibold tracking-tight text-[#0D518C] dark:text-[#41C0F2]">
                  SAP S/4HANA · Reporting · Business Operations
                </p>
                <p className="text-sm leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
                  Administrative professional with 4+ years of procurement support,
                  business reporting, and operations coordination experience.
                </p>
              </div>
            </Reveal>

            {/* Mobile Open Editorial Portrait */}
            <Reveal delay={0.32} direction="up" className="w-full flex justify-center pt-4">
              <EditorialPortrait scrollYProgress={scrollYProgress} />
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  </section>
);
}
