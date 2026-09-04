"use client";

import { Download } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ShuffleText } from "@/components/motion/shuffle-text";
import { MagneticWrapper } from "@/components/motion/magnetic-wrapper";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-28 relative overflow-hidden bg-gradient-to-b from-transparent via-[#0B1017]/75 to-[#0B1017] py-12 text-white sm:py-16 lg:py-20"
    >
      {/* Soft Ambient Depth Field Behind Glass Surface */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/2 h-[340px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0D518C]/[0.08] blur-[120px]" />
        <div className="absolute right-[15%] bottom-[10%] h-[220px] w-[360px] rounded-full bg-[#41C0F2]/[0.05] blur-[100px]" />
      </div>

      {/* Outer Container Wrapper */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-0">
        {/* Floating Premium Dark Frosted Glass Surface */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="w-full scale-100 lg:scale-[0.9] lg:origin-center rounded-[28px] border border-white/[0.18] bg-gradient-to-b from-white/[0.09] to-white/[0.04] px-6 py-6 backdrop-blur-3xl shadow-[0_24px_64px_rgba(0,0,0,0.28),0_1px_1px_rgba(255,255,255,0.15)_inset] sm:px-10 sm:py-7 lg:px-12 lg:py-7"
        >
          {/* TOP ROW: Horizontal Split */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-2xl lg:text-[2.2rem] xl:whitespace-nowrap">
                Let&apos;s talk about{" "}
                <ShuffleText
                  text="how I can help"
                  className="font-serif italic font-normal text-[#41C0F2]"
                  duration={1000}
                  loop={true}
                  loopInterval={7000}
                />{" "}
                your team.
              </h2>

              <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-white/75 sm:text-sm lg:text-[0.9375rem]">
                If your team needs reliable procurement, reporting, or administrative operational support, I&apos;d be glad to connect.
              </p>
            </div>

            {/* Right Vertically Centered CTA Button */}
            <div className="shrink-0">
              <MagneticWrapper pull={6}>
                <Button
                  size="lg"
                  nativeButton={false}
                  className="w-full sm:w-auto rounded-full bg-white text-[#0F1720] hover:bg-white/90 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 font-medium px-7 py-2.5 text-xs sm:text-sm"
                  render={<a href="/Harold_Unabia_Resume.pdf" download />}
                >
                  <Download className="size-4" aria-hidden="true" />
                  Download Resume
                </Button>
              </MagneticWrapper>
            </div>
          </div>

          {/* Compact Hairline Horizontal Divider */}
          <div className="my-4 border-t border-white/15 sm:my-5" />

          {/* BOTTOM ROW: Compact Horizontal Metadata Grid */}
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-3.5">
            {/* ROW 1: EMAIL */}
            <div>
              <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/50">
                <ShuffleText text="EMAIL" duration={800} loop={true} loopInterval={8000} />
              </p>
              <a
                href="mailto:unabiaharold@gmail.com"
                className="mt-0.5 inline-block wrap-break-word text-xs font-medium text-white underline decoration-[#41C0F2]/60 underline-offset-4 transition-colors hover:text-[#41C0F2] sm:text-sm"
              >
                unabiaharold@gmail.com
              </a>
            </div>

            {/* ROW 1: LINKEDIN */}
            <div>
              <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/50">
                <ShuffleText text="LINKEDIN" duration={800} loop={true} loopInterval={8200} />
              </p>
              <a
                href="https://www.linkedin.com/in/harold-unabia-846249249"
                target="_blank"
                rel="noreferrer noopener"
                className="mt-0.5 inline-block wrap-break-word text-xs font-medium text-white underline decoration-[#41C0F2]/60 underline-offset-4 transition-colors hover:text-[#41C0F2] sm:text-sm"
              >
                linkedin.com/in/harold-unabia-846249249
              </a>
            </div>

            {/* ROW 1: PHONE */}
            <div>
              <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/50">
                <ShuffleText text="PHONE" duration={800} loop={true} loopInterval={8400} />
              </p>
              <a
                href="tel:+639165513437"
                className="mt-0.5 inline-block wrap-break-word text-xs font-medium text-white underline decoration-[#41C0F2]/60 underline-offset-4 transition-colors hover:text-[#41C0F2] sm:text-sm"
              >
                +63 916 551 3437
              </a>
            </div>

            {/* ROW 2: LOCATION */}
            <div>
              <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/50">
                <ShuffleText text="LOCATION" duration={800} loop={true} loopInterval={8600} />
              </p>
              <p className="mt-0.5 text-xs font-medium text-white sm:text-sm">
                Manila, Philippines
              </p>
            </div>

            {/* ROW 2: AVAILABILITY */}
            <div>
              <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/50">
                <ShuffleText text="AVAILABILITY" duration={800} loop={true} loopInterval={8800} />
              </p>
              <div className="mt-0.5 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#41C0F2] animate-pulse" aria-hidden="true" />
                <p className="text-xs font-medium text-white sm:text-sm">
                  Open for Opportunities
                </p>
              </div>
            </div>

            {/* ROW 2: WORK MODEL */}
            <div>
              <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/50">
                <ShuffleText text="WORK MODEL" duration={800} loop={true} loopInterval={9000} />
              </p>
              <p className="mt-0.5 text-xs font-medium text-white sm:text-sm">
                Remote / On-site / Hybrid
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
