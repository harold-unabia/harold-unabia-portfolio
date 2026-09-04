"use client";

import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/shared/container";
import { InteractiveTilt } from "@/components/motion/interactive-tilt";

const capabilities = [
  {
    number: "01",
    title: "Procurement errors that increase costs",
    description:
      "Incorrect vendor details, purchasing mistakes, and missing documentation can delay orders and create unnecessary costs. I help reduce these issues by maintaining accurate procurement records.",
    tag: "SAP S/4HANA & Fiori Accuracy",
  },
  {
    number: "02",
    title: "Manual work that slows operations",
    description:
      "When teams spend hours correcting documents or chasing missing information, work slows down. I build organized processes that reduce repetitive administrative work.",
    tag: "Workflow & Billing Validation",
  },
  {
    number: "03",
    title: "Reports that don't support decisions",
    description:
      "Incomplete or inconsistent reports make planning harder. I prepare structured operational reports that help management make faster decisions.",
    tag: "Excel & Executive Reporting",
  },
];

export function HowICanHelpSection() {
  return (
    <section
      id="problems"
      className="scroll-mt-28 relative bg-transparent pt-12 sm:pt-16 lg:pt-16 pb-20 sm:pb-24 lg:pb-28 transition-colors duration-300"
    >
      {/* Soft Ambient Cool Blue Wash Field Behind Cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[5%] top-1/3 h-[420px] w-[450px] rounded-full bg-[#0D518C]/[0.035] dark:bg-[#41C0F2]/[0.04] blur-[120px]"
      />

      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14 xl:gap-20">
          {/* Left Column: Truly Sticky Editorial Introduction (~40% / 5 cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">
            <Reveal>
              <div>
                <h2 className="text-3xl font-semibold tracking-[-0.035em] text-[#0F1720] dark:text-[#F5F7FA] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.1]">
                  Problems I <span className="font-serif italic font-normal text-[#0D518C] dark:text-[#41C0F2]">Solve</span>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#5C6795] dark:text-[#B8C4D6] sm:text-lg">
                  Common operational friction points I help reduce through accurate
                  procurement support, documentation, and executive reporting.
                </p>

                {/* Static Editorial Metadata Line */}
                <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0D518C] dark:text-[#41C0F2]">
                  PROCUREMENT &nbsp;·&nbsp; WORKFLOW &nbsp;·&nbsp; REPORTING
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Scrolling Glass Cards (~60% / 7 cols) */}
          <div className="lg:col-span-7 relative space-y-4 sm:space-y-5">
            {/* Subtle Vertical Process Connection Line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-7 sm:left-8 top-10 bottom-10 w-px bg-gradient-to-b from-[#0D518C]/25 via-[#41C0F2]/30 to-[#0D518C]/25 dark:from-white/20 dark:via-[#41C0F2]/30 dark:to-white/20"
            />

            {capabilities.map((capability, index) => (
              <Reveal key={capability.title} delay={0.08 * (index + 1)}>
                <InteractiveTilt maxTilt={3.5} perspective={1400} className="w-full">
                  <article className="group relative rounded-2xl border border-white/80 dark:border-white/12 bg-white/50 dark:bg-[#16202c]/50 p-6 sm:p-7 backdrop-blur-xl transition-all duration-300 hover:border-[#0D518C]/30 dark:hover:border-[#41C0F2]/35 hover:bg-white/75 dark:hover:bg-[#16202c]/75 shadow-[0_4px_20px_rgba(13,81,140,0.05),0_1px_1px_rgba(255,255,255,0.6)_inset] dark:shadow-[0_4px_20px_rgba(0,0,0,0.25),0_1px_1px_rgba(255,255,255,0.08)_inset] hover:shadow-[0_12px_32px_rgba(13,81,140,0.09),0_1px_1px_rgba(255,255,255,0.85)_inset] dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.38),0_1px_1px_rgba(255,255,255,0.12)_inset]">
                    {/* Card Header Row */}
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-3">
                        {/* Refined Number Badge Anchor */}
                        <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#0D518C]/20 dark:border-white/20 bg-white/80 dark:bg-[#16202c] font-mono text-xs font-bold text-[#0D518C] dark:text-[#41C0F2] shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:border-[#0D518C]/40 dark:group-hover:border-[#41C0F2]/40">
                          {capability.number}
                        </div>
                      </div>

                      {/* Compact Metadata Tag Pill */}
                      <span className="inline-block rounded-md border border-[#0D518C]/15 dark:border-white/15 bg-[#0D518C]/[0.04] dark:bg-white/[0.06] px-3 py-1 font-mono text-[0.72rem] font-medium text-[#5C6795] dark:text-[#B8C4D6] transition-colors duration-300 group-hover:text-[#0F1720] dark:group-hover:text-[#F5F7FA]">
                        {capability.tag}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="mt-3.5 text-xl font-semibold tracking-[-0.025em] text-[#0F1720] dark:text-[#F5F7FA] sm:text-2xl transition-colors duration-300 group-hover:text-[#0D518C] dark:group-hover:text-[#41C0F2]">
                      {capability.title}
                    </h3>
                    <p className="mt-2.5 max-w-2xl text-base leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
                      {capability.description}
                    </p>
                  </article>
                </InteractiveTilt>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
