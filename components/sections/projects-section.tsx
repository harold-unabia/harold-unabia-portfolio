"use client";

import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/motion/reveal";
import { InteractiveTilt } from "@/components/motion/interactive-tilt";
import { MagneticWrapper } from "@/components/motion/magnetic-wrapper";
import {
  ArrowRight,
  ExternalLink,
  FileText,
  CheckCircle2,
  ShieldAlert,
  Sparkles,
  Database,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="scroll-mt-28 relative overflow-hidden bg-transparent pt-16 sm:pt-20 lg:pt-24 pb-20 sm:pb-24 lg:pb-28 transition-colors duration-300"
    >
      {/* Soft Ambient Field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-1/4 h-[500px] w-[500px] rounded-full bg-[#0D518C]/[0.035] dark:bg-[#41C0F2]/[0.04] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[6%] bottom-1/4 h-[450px] w-[450px] rounded-full bg-[#41C0F2]/[0.025] dark:bg-[#0D518C]/[0.045] blur-[130px]"
      />

      <Container>
        {/* Section Header */}
        <div className="max-w-3xl">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0D518C]/20 dark:border-[#41C0F2]/30 bg-[#0D518C]/[0.04] dark:bg-[#41C0F2]/[0.08] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0D518C] dark:text-[#41C0F2]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#41C0F2]" aria-hidden="true" />
              Case Studies
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.035em] text-[#0F1720] dark:text-[#F5F7FA] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              Analytical &amp; Operational <br />
              <span className="font-serif italic font-normal text-[#0D518C] dark:text-[#41C0F2]">
                Featured Work
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
              Production-grade procurement intelligence systems, deterministic anomaly detection,
              and enterprise risk frameworks built to protect operational capital.
            </p>
          </Reveal>
        </div>

        {/* Projects List — Layered Product Stage Presentation */}
        <div className="mt-14 sm:mt-16 lg:mt-20 space-y-16 sm:space-y-20 lg:space-y-24">
          
          {/* PROJECT 1: MIRA */}
          <Reveal delay={0.12}>
            <InteractiveTilt maxTilt={4} perspective={1400} glareOpacity={0.08}>
              <article className="group relative rounded-[28px] sm:rounded-[34px] border border-white/80 dark:border-white/15 bg-white/55 dark:bg-[#16202c]/65 backdrop-blur-2xl p-6 sm:p-8 lg:p-10 shadow-[0_12px_40px_rgba(15,23,32,0.06),0_1px_1px_rgba(255,255,255,0.85)_inset] dark:shadow-[0_12px_40px_rgba(0,0,0,0.4),0_1px_1px_rgba(255,255,255,0.08)_inset] transition-all duration-300 hover:border-[#0D518C]/35 dark:hover:border-[#41C0F2]/35">
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
                  
                  {/* Visual Preview Stage with Layered Overlapping Telemetry (7 cols) */}
                  <div className="lg:col-span-7 order-2 lg:order-1 relative">
                    <Link
                      href="/projects/mira"
                      className="block relative overflow-hidden rounded-2xl border border-white/90 dark:border-white/20 shadow-md group/img"
                    >
                      <div className="relative aspect-[16/9] w-full bg-[#0b111a] overflow-hidden">
                        <Image
                          src="/case-studies/mira/page-4.webp"
                          alt="MIRA Procurement Intelligence & Savings Platform Dashboard showing rule-based detection and AI narrative"
                          fill
                          sizes="(max-width: 1024px) 100vw, 55vw"
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover/img:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0b111a]/50 via-transparent to-transparent opacity-60 pointer-events-none" />
                      </div>
                    </Link>

                    {/* Floating Telemetry Glass Chip (Top Right Overlap) */}
                    <div
                      style={{ transform: "translateZ(30px)" }}
                      className="pointer-events-none absolute -top-3 -right-2 sm:-top-4 sm:-right-3 hidden sm:flex items-center gap-2 rounded-full border border-white/80 dark:border-white/20 bg-white/90 dark:bg-[#0b111a]/90 backdrop-blur-xl px-3.5 py-1.5 shadow-lg"
                    >
                      <TrendingUp className="h-3.5 w-3.5 text-[#0D518C] dark:text-[#41C0F2]" />
                      <span className="font-mono text-[11px] font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA]">
                        32.31% Spend Recovered
                      </span>
                    </div>

                    {/* Proof Metrics Band */}
                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                      <div className="rounded-xl border border-white/60 dark:border-white/10 bg-white/50 dark:bg-[#0b111a]/50 px-3 py-2.5 text-center backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5">
                        <div className="text-base sm:text-lg font-bold text-[#0F1720] dark:text-[#F5F7FA] tracking-tight">
                          $26,615
                        </div>
                        <div className="text-[0.68rem] text-[#5C6795] dark:text-[#94A3B8] uppercase tracking-wider font-mono">
                          Potential Savings
                        </div>
                      </div>
                      <div className="rounded-xl border border-white/60 dark:border-white/10 bg-white/50 dark:bg-[#0b111a]/50 px-3 py-2.5 text-center backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5">
                        <div className="text-base sm:text-lg font-bold text-[#0D518C] dark:text-[#41C0F2] tracking-tight">
                          32.31%
                        </div>
                        <div className="text-[0.68rem] text-[#5C6795] dark:text-[#94A3B8] uppercase tracking-wider font-mono">
                          Spend Recovered
                        </div>
                      </div>
                      <div className="rounded-xl border border-white/60 dark:border-white/10 bg-white/50 dark:bg-[#0b111a]/50 px-3 py-2.5 text-center backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5">
                        <div className="text-base sm:text-lg font-bold text-[#0F1720] dark:text-[#F5F7FA] tracking-tight">
                          14 Verified
                        </div>
                        <div className="text-[0.68rem] text-[#5C6795] dark:text-[#94A3B8] uppercase tracking-wider font-mono">
                          Anomalies Found
                        </div>
                      </div>
                      <div className="rounded-xl border border-white/60 dark:border-white/10 bg-white/50 dark:bg-[#0b111a]/50 px-3 py-2.5 text-center backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5">
                        <div className="text-base sm:text-lg font-bold text-[#0F1720] dark:text-[#F5F7FA] tracking-tight">
                          $12,320
                        </div>
                        <div className="text-[0.68rem] text-[#5C6795] dark:text-[#94A3B8] uppercase tracking-wider font-mono">
                          Top Single Leakage
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Editorial Content (5 cols) */}
                  <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col justify-center">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0D518C]/10 dark:bg-[#41C0F2]/15 px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-[#0D518C] dark:text-[#41C0F2]">
                        <Sparkles className="h-3 w-3" /> Full-Stack Intelligence
                      </span>
                      <span className="font-mono text-xs text-[#5C6795] dark:text-[#94A3B8]">01</span>
                    </div>

                    <h3 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA]">
                      MIRA
                    </h3>
                    <p className="font-medium text-sm sm:text-base text-[#0D518C] dark:text-[#41C0F2]">
                      Procurement Intelligence &amp; Savings Platform
                    </p>

                    <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
                      Four deterministic risk modules running in parallel to eliminate silent supplier overcharges,
                      duplicate orders, and maverick spend — paired with plain-language AI narratives that explain
                      findings without black-box math.
                    </p>

                    {/* Core Value Bullets */}
                    <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#0F1720] dark:text-[#F0F4F8]">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#0D518C] dark:text-[#41C0F2] shrink-0 mt-0.5" />
                        <span><strong>Deterministic Logic:</strong> Every dollar traces back to explicit, auditable rules.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#0D518C] dark:text-[#41C0F2] shrink-0 mt-0.5" />
                        <span><strong>Two-Phase Ingest:</strong> Row-level validation &amp; atomic DB writes (zero silent imports).</span>
                      </li>
                    </ul>

                    {/* Tech Tags */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {["Next.js 15", "React 19", "TypeScript", "Drizzle ORM", "Turso (libSQL)", "Vercel"].map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-[#0D518C]/15 dark:border-white/10 bg-white/70 dark:bg-[#0b111a]/60 px-2 py-0.5 text-[0.7rem] font-mono text-[#5C6795] dark:text-[#94A3B8]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action CTAs with Magnetic Micro-Interactions */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <MagneticWrapper pull={5}>
                        <Link
                          href="/projects/mira"
                          className="inline-flex items-center gap-2 rounded-full bg-[#0F1720] dark:bg-[#F5F7FA] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white dark:text-[#0F1720] transition-all hover:bg-[#0D518C] dark:hover:bg-[#41C0F2] hover:shadow-md"
                        >
                          View Case Study <ArrowRight className="h-4 w-4" />
                        </Link>
                      </MagneticWrapper>
                      <MagneticWrapper pull={4}>
                        <a
                          href="https://mira-6akvs6er-harold-unabia1.vercel.app"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#0D518C]/25 dark:border-white/20 bg-white/50 dark:bg-[#16202c]/60 px-4 py-2.5 text-xs sm:text-sm font-medium text-[#0F1720] dark:text-[#F5F7FA] hover:text-[#0D518C] dark:hover:text-[#41C0F2] transition-colors"
                        >
                          Live Demo <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </MagneticWrapper>
                      <a
                        href="/case-studies/mira.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-transparent px-3 py-2 text-xs font-mono text-[#5C6795] dark:text-[#94A3B8] hover:text-[#0D518C] dark:hover:text-[#41C0F2] transition-colors"
                      >
                        <FileText className="h-3.5 w-3.5" /> PDF ↗
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </InteractiveTilt>
          </Reveal>

          {/* PROJECT 2: SERA */}
          <Reveal delay={0.16}>
            <InteractiveTilt maxTilt={4} perspective={1400} glareOpacity={0.08}>
              <article className="group relative rounded-[28px] sm:rounded-[34px] border border-white/80 dark:border-white/15 bg-white/55 dark:bg-[#16202c]/65 backdrop-blur-2xl p-6 sm:p-8 lg:p-10 shadow-[0_12px_40px_rgba(15,23,32,0.06),0_1px_1px_rgba(255,255,255,0.85)_inset] dark:shadow-[0_12px_40px_rgba(0,0,0,0.4),0_1px_1px_rgba(255,255,255,0.08)_inset] transition-all duration-300 hover:border-[#0D518C]/35 dark:hover:border-[#41C0F2]/35">
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
                  
                  {/* Visual Preview Stage with Layered Overlapping Risk Telemetry (7 cols) */}
                  <div className="lg:col-span-7 order-2 lg:order-1 relative">
                    <Link
                      href="/projects/sera"
                      className="block relative overflow-hidden rounded-2xl border border-white/90 dark:border-white/20 shadow-md group/img"
                    >
                      <div className="relative aspect-[16/9] w-full bg-[#0b111a] overflow-hidden">
                        <Image
                          src="/case-studies/sera/page-6.webp"
                          alt="SERA Two-Tier Actionable Dashboard showing Executive Summary and Vendor Deep-Dive"
                          fill
                          sizes="(max-width: 1024px) 100vw, 55vw"
                          className="object-cover object-top transition-transform duration-700 ease-out group-hover/img:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0b111a]/50 via-transparent to-transparent opacity-60 pointer-events-none" />
                      </div>
                    </Link>

                    {/* Floating Risk Matrix Glass Chip (Top Right Overlap) */}
                    <div
                      style={{ transform: "translateZ(30px)" }}
                      className="pointer-events-none absolute -top-3 -right-2 sm:-top-4 sm:-right-3 hidden sm:flex items-center gap-2 rounded-full border border-white/80 dark:border-white/20 bg-white/90 dark:bg-[#0b111a]/90 backdrop-blur-xl px-3.5 py-1.5 shadow-lg"
                    >
                      <AlertTriangle className="h-3.5 w-3.5 text-[#0D518C] dark:text-[#41C0F2]" />
                      <span className="font-mono text-[11px] font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA]">
                        14 Critical Vendor Liabilities
                      </span>
                    </div>

                    {/* Proof Metrics Band */}
                    <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
                      <div className="rounded-xl border border-white/60 dark:border-white/10 bg-white/50 dark:bg-[#0b111a]/50 px-3 py-2.5 text-center backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5">
                        <div className="text-base sm:text-lg font-bold text-[#0D518C] dark:text-[#41C0F2] tracking-tight">
                          ₱24.8M
                        </div>
                        <div className="text-[0.68rem] text-[#5C6795] dark:text-[#94A3B8] uppercase tracking-wider font-mono">
                          High-Risk Exposure
                        </div>
                      </div>
                      <div className="rounded-xl border border-white/60 dark:border-white/10 bg-white/50 dark:bg-[#0b111a]/50 px-3 py-2.5 text-center backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5">
                        <div className="text-base sm:text-lg font-bold text-[#0F1720] dark:text-[#F5F7FA] tracking-tight">
                          14 Suppliers
                        </div>
                        <div className="text-[0.68rem] text-[#5C6795] dark:text-[#94A3B8] uppercase tracking-wider font-mono">
                          Critical Liabilities
                        </div>
                      </div>
                      <div className="rounded-xl border border-white/60 dark:border-white/10 bg-white/50 dark:bg-[#0b111a]/50 px-3 py-2.5 text-center backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5">
                        <div className="text-base sm:text-lg font-bold text-[#0F1720] dark:text-[#F5F7FA] tracking-tight">
                          128 Fleet
                        </div>
                        <div className="text-[0.68rem] text-[#5C6795] dark:text-[#94A3B8] uppercase tracking-wider font-mono">
                          Total Vendors Tracked
                        </div>
                      </div>
                      <div className="rounded-xl border border-white/60 dark:border-white/10 bg-white/50 dark:bg-[#0b111a]/50 px-3 py-2.5 text-center backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5">
                        <div className="text-base sm:text-lg font-bold text-[#0F1720] dark:text-[#F5F7FA] tracking-tight">
                          20 / 80
                        </div>
                        <div className="text-[0.68rem] text-[#5C6795] dark:text-[#94A3B8] uppercase tracking-wider font-mono">
                          Concentration Gap
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Editorial Content (5 cols) */}
                  <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col justify-center">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0D518C]/10 dark:bg-[#41C0F2]/15 px-2.5 py-0.5 font-mono text-[0.7rem] font-semibold uppercase tracking-wider text-[#0D518C] dark:text-[#41C0F2]">
                        <Database className="h-3 w-3" /> SAP S/4HANA Analytics
                      </span>
                      <span className="font-mono text-xs text-[#5C6795] dark:text-[#94A3B8]">02</span>
                    </div>

                    <h3 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA]">
                      SERA
                    </h3>
                    <p className="font-medium text-sm sm:text-base text-[#0D518C] dark:text-[#41C0F2]">
                      Supplier Evaluation &amp; Risk Analytics
                    </p>

                    <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
                      Exposing the hidden exposure between spend tier and operational risk tier. Built upon 5 core
                      SAP S/4HANA ERP tables and a weighted composite risk scoring model (OTIF 40%, DRS 30%, 3-Way Match 30%).
                    </p>

                    {/* Core Value Bullets */}
                    <ul className="mt-4 space-y-2 text-xs sm:text-sm text-[#0F1720] dark:text-[#F0F4F8]">
                      <li className="flex items-start gap-2">
                        <ShieldAlert className="h-4 w-4 text-[#0D518C] dark:text-[#41C0F2] shrink-0 mt-0.5" />
                        <span><strong>Spend-Tier vs. Risk-Tier:</strong> Surfaces top-spend vendors that are actually operational liabilities.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#0D518C] dark:text-[#41C0F2] shrink-0 mt-0.5" />
                        <span><strong>Prescriptive Protocols:</strong> Direct mapping from risk tier to 90-day SIPs and No-GR controls.</span>
                      </li>
                    </ul>

                    {/* Tech Tags */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {["SAP S/4HANA", "P2P Tables", "SQL / PostgreSQL", "Power BI", "Tableau", "Risk Modeling"].map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-[#0D518C]/15 dark:border-white/10 bg-white/70 dark:bg-[#0b111a]/60 px-2 py-0.5 text-[0.7rem] font-mono text-[#5C6795] dark:text-[#94A3B8]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action CTAs with Magnetic Micro-Interactions */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <MagneticWrapper pull={5}>
                        <Link
                          href="/projects/sera"
                          className="inline-flex items-center gap-2 rounded-full bg-[#0F1720] dark:bg-[#F5F7FA] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white dark:text-[#0F1720] transition-all hover:bg-[#0D518C] dark:hover:bg-[#41C0F2] hover:shadow-md"
                        >
                          View Case Study <ArrowRight className="h-4 w-4" />
                        </Link>
                      </MagneticWrapper>
                      <a
                        href="/case-studies/sera.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-transparent px-3 py-2 text-xs font-mono text-[#5C6795] dark:text-[#94A3B8] hover:text-[#0D518C] dark:hover:text-[#41C0F2] transition-colors"
                      >
                        <FileText className="h-3.5 w-3.5" /> View PDF ↗
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </InteractiveTilt>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

export default ProjectsSection;
