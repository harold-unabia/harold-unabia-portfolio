import { Reveal } from "@/components/motion/reveal";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-28 bg-transparent pt-12 sm:pt-16 lg:pt-16 pb-20 sm:pb-24 lg:pb-28 transition-colors duration-300"
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold tracking-[-0.035em] text-[#0F1720] dark:text-[#F5F7FA] sm:text-4xl lg:text-[2.6rem]">
              Where I&apos;ve <span className="font-serif italic font-normal text-[#0D518C] dark:text-[#41C0F2]">worked</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#334155] dark:text-[#CBD5E1] sm:text-lg">
              Practical evidence of hands-on administrative execution, procurement processing, security operations, and compliance.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 space-y-14 sm:space-y-16">
          {/* 1. PRIMARY EMPLOYER GROUP — McDonald's Philippines */}
          <Reveal delay={0.05}>
            <article className="grid gap-8 lg:grid-cols-[300px_1fr] lg:items-start lg:gap-12">
              {/* Left Column: Sticky Company Identity Panel (Sticky for full McDonald's group) */}
              <div className="lg:sticky lg:top-32 self-start rounded-2xl border border-white/70 dark:border-white/15 bg-white/60 dark:bg-[#16202c]/80 p-6 backdrop-blur-xl shadow-[0_8px_24px_rgba(13,81,140,0.06),0_1px_1px_rgba(255,255,255,0.75)_inset] dark:shadow-[0_8px_24px_rgba(0,0,0,0.3),0_1px_1px_rgba(255,255,255,0.08)_inset]">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D518C]/10 dark:bg-[#41C0F2]/15 border border-[#0D518C]/20 dark:border-[#41C0F2]/30 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#0D518C] dark:text-[#41C0F2]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#41C0F2] animate-pulse" aria-hidden="true" />
                  Current Role
                </span>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#0F1720] dark:text-[#F5F7FA] sm:text-2xl">
                  McDonald&apos;s Philippines
                </h3>
                <p className="mt-1 text-base font-semibold text-[#0F1720] dark:text-[#F5F7FA]">
                  Administrative Assistant
                </p>
                <p className="mt-2 font-mono text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                  Oct 2021 – Present
                </p>
              </div>

              {/* Right Column: Experience Content Group */}
              <div className="space-y-4 sm:space-y-5">
                {/* Capability 01: Procurement & Operations */}
                <div className="rounded-2xl border border-white/50 dark:border-white/10 bg-white/35 dark:bg-[#16202c]/35 p-6 backdrop-blur-lg transition-all duration-300 hover:bg-white/55 dark:hover:bg-[#16202c]/55 hover:border-[#0D518C]/20 dark:hover:border-white/20 shadow-[0_2px_12px_rgba(13,81,140,0.03)] space-y-3.5">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0D518C] dark:text-[#41C0F2]">
                    Procurement &amp; Operations Execution
                  </h4>
                  <ul className="space-y-3 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1] sm:text-base">
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D518C] dark:bg-[#41C0F2]" />
                      <span>
                        Process purchase requisitions and purchase orders in <strong className="font-semibold text-[#0F1720] dark:text-[#F5F7FA]">SAP S/4HANA and SAP Fiori</strong>.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D518C] dark:bg-[#41C0F2]" />
                      <span>
                        Cross-check vendor details, billing statements, and contract terms to ensure zero procurement processing errors.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D518C] dark:bg-[#41C0F2]" />
                      <span>
                        Coordinate vendor billing validation and payment approvals with accounting teams.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D518C] dark:bg-[#41C0F2]" />
                      <span>
                        Maintain master vendor records and compliance documentation in SAP.
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Capability 02: Cost Projections & Reporting */}
                <div className="rounded-2xl border border-white/50 dark:border-white/10 bg-white/35 dark:bg-[#16202c]/35 p-6 backdrop-blur-lg transition-all duration-300 hover:bg-white/55 dark:hover:bg-[#16202c]/55 hover:border-[#0D518C]/20 dark:hover:border-white/20 shadow-[0_2px_12px_rgba(13,81,140,0.03)] space-y-3.5">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0D518C] dark:text-[#41C0F2]">
                    Cost Projections &amp; Reporting
                  </h4>
                  <ul className="space-y-3 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1] sm:text-base">
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D518C] dark:bg-[#41C0F2]" />
                      <span>
                        Prepare weekly and monthly executive summaries for management review.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D518C] dark:bg-[#41C0F2]" />
                      <span>
                        Serve as point person for <strong className="font-semibold text-[#0F1720] dark:text-[#F5F7FA]">RFP creation and billing validation</strong>.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D518C] dark:bg-[#41C0F2]" />
                      <span>
                        Create <strong className="font-semibold text-[#0F1720] dark:text-[#F5F7FA]">security guard cost projections</strong>.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D518C] dark:bg-[#41C0F2]" />
                      <span>
                        Monitor <strong className="font-semibold text-[#0F1720] dark:text-[#F5F7FA]">forecast versus actual security charges</strong> by region and store.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D518C] dark:bg-[#41C0F2]" />
                      <span>
                        Create <strong className="font-semibold text-[#0F1720] dark:text-[#F5F7FA]">operational insights and risk analysis</strong> used as a basis for guard deployment decisions.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D518C] dark:bg-[#41C0F2]" />
                      <span>
                        Conduct virtual classes regarding CCTV policy compliance.
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Capability 03: Safety & Compliance */}
                <div className="rounded-2xl border border-white/50 dark:border-white/10 bg-white/35 dark:bg-[#16202c]/35 p-6 backdrop-blur-lg transition-all duration-300 hover:bg-white/55 dark:hover:bg-[#16202c]/55 hover:border-[#0D518C]/20 dark:hover:border-white/20 shadow-[0_2px_12px_rgba(13,81,140,0.03)] space-y-3.5">
                  <h4 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0D518C] dark:text-[#41C0F2]">
                    Safety &amp; Compliance
                  </h4>
                  <ul className="space-y-3 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1] sm:text-base">
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D518C] dark:bg-[#41C0F2]" />
                      <span>
                        Coordinate <strong className="font-semibold text-[#0F1720] dark:text-[#F5F7FA]">BOSH, Advanced BOSH, and First Aid</strong> safety programs across departments.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D518C] dark:bg-[#41C0F2]" />
                      <span>
                        Handle participant registration, scheduling, compliance tracking, billing, training records, and official safety documentation.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </article>
          </Reveal>

          {/* 2. SECONDARY EMPLOYER GROUP — Landlite Philippines Corporation */}
          <Reveal delay={0.1}>
            <article className="grid gap-8 lg:grid-cols-[300px_1fr] lg:items-start lg:gap-12 pt-10 border-t border-[#0D518C]/15 dark:border-white/15">
              {/* Left Column: Metadata Glass Card */}
              <div className="rounded-2xl border border-white/50 dark:border-white/10 bg-white/35 dark:bg-[#16202c]/35 p-6 backdrop-blur-lg">
                <span className="inline-block rounded-full bg-[#5C6795]/10 dark:bg-white/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">
                  Prior Position
                </span>
                <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#0F1720] dark:text-[#F5F7FA]">
                  Landlite Philippines Corporation
                </h3>
                <p className="mt-1 text-base font-semibold text-[#0F1720] dark:text-[#F5F7FA]">
                  Human Resources Assistant
                </p>
                <p className="mt-2 font-mono text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                  Jun 2019 – Jul 2021
                </p>
              </div>

              {/* Right Column: Measurable Outcomes Glass Card */}
              <div className="rounded-2xl border border-white/50 dark:border-white/10 bg-white/35 dark:bg-[#16202c]/35 p-6 backdrop-blur-lg">
                <ul className="space-y-3 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1] sm:text-base">
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D518C] dark:bg-[#41C0F2]" />
                    <span>
                      Maintained HR database of <strong className="font-semibold text-[#0F1720] dark:text-[#F5F7FA]">150+ employee records</strong> with <strong className="font-semibold text-[#0F1720] dark:text-[#F5F7FA]">100% data accuracy</strong> for clean personnel records.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D518C] dark:bg-[#41C0F2]" />
                    <span>
                      Generated weekly reports using Excel, improving management response time by <strong className="font-semibold text-[#0F1720] dark:text-[#F5F7FA]">20%</strong>.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D518C] dark:bg-[#41C0F2]" />
                    <span>
                      Coordinated recruitment and onboarding for <strong className="font-semibold text-[#0F1720] dark:text-[#F5F7FA]">30+ hires annually</strong> to support headcount growth.
                    </span>
                  </li>
                </ul>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
