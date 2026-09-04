"use client";

import React from "react";
import { ArrowUpRight, Calendar, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { InteractiveTilt } from "@/components/motion/interactive-tilt";
import { MagneticWrapper } from "@/components/motion/magnetic-wrapper";

// Clean Google G Multi-color vector logo
function GoogleLogo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17Z"
        fill="#4285F4"
      />
      <path
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24Z"
        fill="#34A853"
      />
      <path
        d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.16 0 9.98 0 12s.45 3.84 1.25 5.42l4.03-3.15Z"
        fill="#FBBC05"
      />
      <path
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98Z"
        fill="#EA4335"
      />
    </svg>
  );
}

// Clean Alison triangle motif logo
function AlisonLogo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      {/* Alison geometric overlapping leaves / chevron shape */}
      <path d="M16 2L3 24.5H11L16 15.5L21 24.5H29L16 2Z" fill="#00A86B" />
      <path d="M16 15.5L10 26.5H16L19 21L16 15.5Z" fill="#F37021" />
      <path d="M16 2L8 16H14L16 12.5L18 16H24L16 2Z" fill="#0092D0" />
      <circle cx="16" cy="18" r="3.5" fill="#E41B13" />
    </svg>
  );
}

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="scroll-mt-24 relative bg-transparent pt-8 sm:pt-10 lg:pt-12 pb-16 sm:pb-20 lg:pb-24 transition-colors duration-300"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Group: Clean & Balanced */}
        <div className="max-w-2xl">
          {/* Small Outlined Eyebrow */}
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0D518C]/25 dark:border-[#41C0F2]/30 bg-[#0D518C]/[0.03] dark:bg-[#41C0F2]/[0.08] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0D518C] dark:text-[#41C0F2]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0D518C] dark:bg-[#41C0F2]" aria-hidden="true" />
              Certifications
            </div>
          </Reveal>

          {/* Main Editorial Heading */}
          <Reveal delay={0.05}>
            <h2 className="mt-3.5 text-3xl font-bold tracking-[-0.035em] text-[#0F1720] dark:text-[#F5F7FA] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              Continuous Learning <br />
              <span className="font-serif italic font-normal text-[#0D518C] dark:text-[#41C0F2]">
                for Greater Impact
              </span>
            </h2>
          </Reveal>

          {/* Supporting Paragraph */}
          <Reveal delay={0.1}>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
              Credentials and learning experiences that strengthen my foundation in procurement, data analytics, and supply chain operations.
            </p>
          </Reveal>
        </div>

        {/* Unified Credential Container with Synchronized Baselines */}
        <div className="mt-10 sm:mt-12 rounded-[28px] sm:rounded-[36px] border border-black/5 dark:border-white/10 bg-white/40 dark:bg-white/[0.02] p-3 sm:p-5 lg:p-6 backdrop-blur-xl shadow-[0_8px_32px_rgba(15,23,32,0.03)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.25)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8 items-stretch">
            
            {/* CARD 1: ALISON - Supply Chain Management */}
            <Reveal delay={0.12} className="flex h-full">
              <InteractiveTilt maxTilt={3} perspective={1400} className="w-full flex">
                <article className="relative flex w-full flex-col justify-between rounded-[22px] sm:rounded-[26px] border border-white/80 dark:border-white/12 bg-white/70 dark:bg-[#16202c]/80 p-6 sm:p-8 lg:p-9 backdrop-blur-2xl shadow-[0_8px_30px_rgba(15,23,32,0.04),0_1px_1px_rgba(255,255,255,0.85)_inset] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3),0_1px_1px_rgba(255,255,255,0.06)_inset] transition-all duration-300 hover:border-[#0D518C]/25 dark:hover:border-white/20 hover:shadow-[0_12px_36px_rgba(15,23,32,0.08)]">
                  
                  {/* Upper Content */}
                  <div className="flex flex-col">
                    {/* Top Meta Bar: Provider with Logo on Left + Status Pill on Right */}
                    <div className="min-h-[44px] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <AlisonLogo className="h-6 w-6 sm:h-7 sm:w-7 shrink-0" />
                        <div>
                          <span className="text-base sm:text-lg font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA]">
                            Alison
                          </span>
                          <span className="block font-mono text-[9px] uppercase tracking-wider text-[#5C6795] dark:text-[#94A3B8]">
                            Empower Yourself
                          </span>
                        </div>
                      </div>

                      {/* Honest Program Completed Status Pill */}
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/12 bg-black/[0.03] dark:bg-white/[0.06] px-3 py-1 font-mono text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#41C0F2]" aria-hidden="true" />
                        Program Completed
                      </span>
                    </div>

                    {/* Main Credential Title with Synchronized Baseline Slot */}
                    <div className="mt-6 min-h-[5.5rem] sm:min-h-[6.25rem] flex flex-col justify-start">
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA] leading-snug">
                        Advanced Diploma in Modelling and Analytics for Supply Chain Management
                      </h3>
                    </div>

                    {/* Concise Description with Synchronized Baseline Slot */}
                    <div className="mt-3 min-h-[4.25rem] sm:min-h-[4.75rem] flex flex-col justify-start">
                      <p className="text-sm leading-relaxed text-[#5C6795] dark:text-[#CBD5E1]">
                        Advanced quantitative program covering logistics optimization, demand forecasting, multi-echelon inventory control, and data-driven supply chain decision models.
                      </p>
                    </div>

                    {/* Skills/Tags */}
                    <div className="mt-5 flex flex-wrap items-start content-start gap-2 min-h-[4.5rem]">
                      {[
                        "Supply Chain Analytics",
                        "Procurement Operations",
                        "Quantitative Modelling",
                        "Forecasting",
                      ].map((skill) => (
                        <span
                          key={skill}
                          className="rounded-xl border border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#334155] dark:text-[#CBD5E1]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Footer: Date + Honest Indicator */}
                  <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-black/5 dark:border-white/10 flex items-center justify-between gap-2 min-h-[64px]">
                    <div className="flex items-center gap-2 font-mono text-xs text-[#5C6795] dark:text-[#94A3B8]">
                      <Calendar className="h-4 w-4 text-[#0D518C] dark:text-[#41C0F2]" aria-hidden="true" />
                      <span>Completed · September 2026</span>
                    </div>

                    <span className="inline-flex items-center rounded-xl border border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-medium text-[#5C6795] dark:text-[#94A3B8]">
                      Curriculum Completed
                    </span>
                  </div>

                </article>
              </InteractiveTilt>
            </Reveal>

            {/* CARD 2: GOOGLE - Google Data Analytics */}
            <Reveal delay={0.16} className="flex h-full">
              <InteractiveTilt maxTilt={3} perspective={1400} className="w-full flex">
                <article className="relative flex w-full flex-col justify-between rounded-[22px] sm:rounded-[26px] border border-white/80 dark:border-white/15 bg-white/75 dark:bg-[#16202c]/85 p-6 sm:p-8 lg:p-9 backdrop-blur-2xl shadow-[0_12px_36px_rgba(13,81,140,0.06),0_1px_1px_rgba(255,255,255,0.9)_inset] dark:shadow-[0_12px_36px_rgba(0,0,0,0.36),0_1px_1px_rgba(255,255,255,0.08)_inset] transition-all duration-300 hover:border-[#0D518C]/30 dark:hover:border-[#41C0F2]/30 hover:shadow-[0_16px_40px_rgba(13,81,140,0.09)]">
                  
                  {/* Upper Content */}
                  <div className="flex flex-col">
                    {/* Top Meta Bar: Google Logo on Left + Verified Status Pill on Right */}
                    <div className="min-h-[44px] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <GoogleLogo className="h-6 w-6 sm:h-7 sm:w-7 shrink-0" />
                        <div>
                          <span className="text-base sm:text-lg font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA]">
                            Google
                          </span>
                          <span className="block font-mono text-[9px] uppercase tracking-wider text-[#5C6795] dark:text-[#94A3B8]">
                            Authorized · Coursera
                          </span>
                        </div>
                      </div>

                      {/* Verified Credential Pill */}
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0D518C]/20 bg-[#0D518C]/10 dark:border-[#41C0F2]/30 dark:bg-[#41C0F2]/15 px-3 py-1 font-mono text-xs font-semibold text-[#0D518C] dark:text-[#41C0F2]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0D518C] dark:bg-[#41C0F2] animate-pulse" aria-hidden="true" />
                        Verified Credential
                      </span>
                    </div>

                    {/* Main Credential Title with Synchronized Baseline Slot */}
                    <div className="mt-6 min-h-[5.5rem] sm:min-h-[6.25rem] flex flex-col justify-start">
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA] leading-snug">
                        Google Data Analytics
                      </h3>
                    </div>

                    {/* Concise Description with Synchronized Baseline Slot */}
                    <div className="mt-3 min-h-[4.25rem] sm:min-h-[4.75rem] flex flex-col justify-start">
                      <p className="text-sm leading-relaxed text-[#5C6795] dark:text-[#CBD5E1]">
                        Professional training in data preparation, cleaning, SQL, analysis, and data visualization.
                      </p>
                    </div>

                    {/* Skills/Tags */}
                    <div className="mt-5 flex flex-wrap items-start content-start gap-2 min-h-[4.5rem]">
                      {[
                        "Data Analytics",
                        "SQL",
                        "Python",
                        "Data Visualization",
                      ].map((skill) => (
                        <span
                          key={skill}
                          className="rounded-xl border border-[#0D518C]/15 dark:border-white/10 bg-[#0D518C]/[0.03] dark:bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-[#0F1720] dark:text-[#E2E8F0]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Footer: Date + Primary View Credential CTA */}
                  <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-[#0D518C]/10 dark:border-white/10 flex items-center justify-between gap-3 min-h-[64px]">
                    <div className="flex items-center gap-2 font-mono text-xs text-[#5C6795] dark:text-[#94A3B8]">
                      <Calendar className="h-4 w-4 text-[#0D518C] dark:text-[#41C0F2]" aria-hidden="true" />
                      <span>Issued · August 2026</span>
                    </div>

                    <MagneticWrapper pull={5}>
                      <a
                        href="https://coursera.org/verify/professional-cert/0XUX0GEYP1ZO"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 rounded-xl bg-[#0D518C] dark:bg-[#41C0F2] text-white dark:text-[#0B111A] px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold tracking-tight transition-all duration-200 hover:opacity-95 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#0D518C] focus:ring-offset-2"
                        aria-label="View Google Data Analytics credential on Coursera (opens in a new tab)"
                      >
                        <span>View Credential</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      </a>
                    </MagneticWrapper>
                  </div>

                </article>
              </InteractiveTilt>
            </Reveal>

          </div>
        </div>

      </div>
    </section>
  );
}
