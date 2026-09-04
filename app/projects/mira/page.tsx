import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import {
  ArrowLeft,
  ExternalLink,
  FileText,
  CheckCircle2,
  ShieldCheck,
  AlertTriangle,
  Layers,
  Database,
  Terminal,
  Cpu,
  TrendingDown,
  FileCheck,
  Copy,
  BarChart3,
  DollarSign,
} from "lucide-react";

export const metadata: Metadata = {
  title: "MIRA — Case Study | Harold J. Unabia",
  description:
    "Procurement Intelligence & Savings Platform: Rule-based anomaly detection and auditable savings recommendations that recovered 32.31% of spend.",
};

const problemCards = [
  {
    title: "Silent Overcharging",
    description: "Suppliers quietly overcharge 20–30% on individual SKUs — unnoticed PO by PO.",
    tag: "Price Drift",
  },
  {
    title: "Duplicate Orders",
    description: "Duplicate orders slip through when teams don't cross-check purchasing records across departments.",
    tag: "Workflow Friction",
  },
  {
    title: "Maverick Spend",
    description: "Spend flows to inactive or under-review suppliers outside approved vendor lists.",
    tag: "Governance Risk",
  },
  {
    title: "Volume Spikes",
    description: "Order volume spikes 4–5x baseline with no one catching it in real time.",
    tag: "Demand Volatility",
  },
  {
    title: "Manual Cross-Referencing Fails",
    description: "Manual auditing doesn't scale past a handful of orders monthly — leakage compounds invisibly.",
    tag: "Systemic Leakage",
  },
];

const riskModules = [
  {
    id: "01",
    name: "Price Anomaly",
    trigger: "Unit price exceeds benchmark by >10%",
    details: "Configurable severity bands at 10%, 20%, and 30% thresholds to catch creeping unit cost inflation.",
    icon: DollarSign,
  },
  {
    id: "02",
    name: "Duplicate Purchase",
    trigger: "Same supplier + product within 2 days",
    details: "Flags duplicate requisitions with quantities within 10% tolerance before supplier fulfillment.",
    icon: Copy,
  },
  {
    id: "03",
    name: "Maverick Spending",
    trigger: "Purchases with inactive / under-review suppliers",
    details: "Identifies spend diverted outside approved contract terms and unvetted supplier channels.",
    icon: AlertTriangle,
  },
  {
    id: "04",
    name: "Volume Surge",
    trigger: "30-day volume exceeds 2x the 90-day baseline",
    details: "Portfolio-level volume monitoring to catch unexpected consumption surges and budget drain.",
    icon: BarChart3,
  },
];

const techStack = [
  { label: "Frontend", value: "Next.js 15 · React 19" },
  { label: "Language", value: "TypeScript 5 (Strict Mode)" },
  { label: "Database ORM", value: "Drizzle ORM · Turso (libSQL)" },
  { label: "Deployment", value: "Vercel Edge Platform" },
  { label: "Logic", value: "Deterministic Rule Engine + Plain-Language AI" },
];

export default function MiraCaseStudyPage() {
  return (
    <main className="min-h-screen bg-transparent pt-28 sm:pt-32 pb-24 transition-colors duration-300">
      <Container>
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-3 text-sm">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 font-medium text-[#5C6795] dark:text-[#94A3B8] hover:text-[#0D518C] dark:hover:text-[#41C0F2] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Projects
          </Link>
          <span className="text-[#5C6795]/40 dark:text-white/20">/</span>
          <span className="font-mono text-xs font-semibold text-[#0D518C] dark:text-[#41C0F2] uppercase tracking-wider">
            MIRA Case Study
          </span>
        </div>

        {/* 01 — HERO HEADER */}
        <header className="mt-8 sm:mt-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0D518C]/20 dark:border-[#41C0F2]/30 bg-[#0D518C]/[0.04] dark:bg-[#41C0F2]/[0.08] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0D518C] dark:text-[#41C0F2]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#41C0F2]" aria-hidden="true" />
            Case Study · Procurement Intelligence
          </div>

          <h1 className="mt-4 text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA] leading-[1.1]">
            MIRA: <span className="font-serif italic font-normal text-[#0D518C] dark:text-[#41C0F2]">Finding the Money</span> Left on the Table
          </h1>

          <p className="mt-5 text-base sm:text-xl leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
            Detect procurement leakage. Validate anomalies. Turn findings into actionable savings opportunities.
            A production-grade system combining four deterministic risk modules with plain-language AI narratives.
          </p>

          {/* Action CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="https://mira-6akvs6er-harold-unabia1.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F1720] dark:bg-[#F5F7FA] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white dark:text-[#0F1720] transition-all hover:bg-[#0D518C] dark:hover:bg-[#41C0F2] hover:scale-[1.02]"
            >
              Launch Live Demo <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://github.com/harold-unabia/MIRA"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#0D518C]/25 dark:border-white/20 bg-white/40 dark:bg-[#16202c]/50 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#0F1720] dark:text-[#F5F7FA] hover:text-[#0D518C] dark:hover:text-[#41C0F2] transition-colors"
            >
              <Terminal className="h-3.5 w-3.5" /> Source Code ↗
            </a>
            <a
              href="/case-studies/mira.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#0D518C]/25 dark:border-white/20 bg-white/40 dark:bg-[#16202c]/50 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#0F1720] dark:text-[#F5F7FA] hover:text-[#0D518C] dark:hover:text-[#41C0F2] transition-colors"
            >
              <FileText className="h-3.5 w-3.5" /> View Full Case Study PDF ↗
            </a>
          </div>
        </header>

        {/* 02 — VERIFIED RESULTS BANNER */}
        <section aria-label="Key Outcomes" className="mt-12 sm:mt-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-2xl border border-white/70 dark:border-white/12 bg-white/45 dark:bg-[#16202c]/55 backdrop-blur-xl p-5 text-center shadow-sm">
              <div className="text-2xl sm:text-4xl font-extrabold text-[#0F1720] dark:text-[#F5F7FA] tracking-tight">
                $26,615
              </div>
              <div className="mt-1 text-xs font-mono font-semibold uppercase tracking-wider text-[#5C6795] dark:text-[#94A3B8]">
                Gross Potential Savings
              </div>
              <div className="mt-0.5 text-[0.7rem] text-[#5C6795]/80 dark:text-[#94A3B8]/80">
                Recovered across 4 risk categories
              </div>
            </div>

            <div className="rounded-2xl border border-white/70 dark:border-white/12 bg-white/45 dark:bg-[#16202c]/55 backdrop-blur-xl p-5 text-center shadow-sm">
              <div className="text-2xl sm:text-4xl font-extrabold text-[#0D518C] dark:text-[#41C0F2] tracking-tight">
                32.31%
              </div>
              <div className="mt-1 text-xs font-mono font-semibold uppercase tracking-wider text-[#5C6795] dark:text-[#94A3B8]">
                Savings Opportunity
              </div>
              <div className="mt-0.5 text-[0.7rem] text-[#5C6795]/80 dark:text-[#94A3B8]/80">
                Against $82,380 total spend analyzed
              </div>
            </div>

            <div className="rounded-2xl border border-white/70 dark:border-white/12 bg-white/45 dark:bg-[#16202c]/55 backdrop-blur-xl p-5 text-center shadow-sm">
              <div className="text-2xl sm:text-4xl font-extrabold text-[#0F1720] dark:text-[#F5F7FA] tracking-tight">
                14 / 48
              </div>
              <div className="mt-1 text-xs font-mono font-semibold uppercase tracking-wider text-[#5C6795] dark:text-[#94A3B8]">
                Verified Anomalies
              </div>
              <div className="mt-0.5 text-[0.7rem] text-[#5C6795]/80 dark:text-[#94A3B8]/80">
                48 Purchase Orders audited
              </div>
            </div>

            <div className="rounded-2xl border border-white/70 dark:border-white/12 bg-white/45 dark:bg-[#16202c]/55 backdrop-blur-xl p-5 text-center shadow-sm">
              <div className="text-2xl sm:text-4xl font-extrabold text-[#0F1720] dark:text-[#F5F7FA] tracking-tight">
                $12,320
              </div>
              <div className="mt-1 text-xs font-mono font-semibold uppercase tracking-wider text-[#5C6795] dark:text-[#94A3B8]">
                Largest Single Finding
              </div>
              <div className="mt-0.5 text-[0.7rem] text-[#5C6795]/80 dark:text-[#94A3B8]/80">
                Top supplier risk isolated automatically
              </div>
            </div>
          </div>
        </section>

        {/* HERO VISUAL DISPLAY */}
        <section aria-label="System Dashboard Showcase" className="mt-12 sm:mt-16">
          <div className="relative overflow-hidden rounded-[28px] border border-white/80 dark:border-white/15 shadow-[0_12px_48px_rgba(15,23,32,0.08)] dark:shadow-[0_12px_48px_rgba(0,0,0,0.5)]">
            <div className="relative aspect-[16/9] w-full bg-[#0b111a]">
              <Image
                src="/case-studies/mira/page-4.webp"
                alt="MIRA Platform Architecture and Risk Scoring Engine Dashboard"
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover object-top"
              />
            </div>
            <div className="bg-white/90 dark:bg-[#0b111a]/90 backdrop-blur-md px-5 py-3 border-t border-black/5 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="font-mono text-[#5C6795] dark:text-[#94A3B8]">
                Figure 1: MIRA Executive Overview — Risk modules running against PO transactional history
              </span>
              <span className="font-semibold text-[#0D518C] dark:text-[#41C0F2]">
                Deterministic Rule Engine Active
              </span>
            </div>
          </div>
        </section>

        {/* 03 — THE PROBLEM */}
        <section className="mt-20 sm:mt-24 pt-10 border-t border-black/5 dark:border-white/10">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0D518C] dark:text-[#41C0F2]">
              02 · The Problem
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA]">
              Invisible Leakage at Scale
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
              Procurement leakage rarely happens in one catastrophic transaction. It compounds quietly across
              hundreds of line items where manual cross-referencing and disconnected spreadsheets fail to detect patterns.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {problemCards.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-white/70 dark:border-white/10 bg-white/40 dark:bg-[#16202c]/45 backdrop-blur-md p-5 shadow-xs"
              >
                <div className="font-mono text-[0.68rem] uppercase tracking-wider text-[#0D518C] dark:text-[#41C0F2] font-semibold">
                  {card.tag}
                </div>
                <h3 className="mt-2 text-base font-bold text-[#0F1720] dark:text-[#F5F7FA]">
                  {card.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 04 — THE SOLUTION: DETERMINISTIC + AI */}
        <section className="mt-20 sm:mt-24 pt-10 border-t border-black/5 dark:border-white/10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0D518C] dark:text-[#41C0F2]">
                03 · Analytical Philosophy
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA]">
                Rule-Based Detection + AI Narrative
              </h2>
              <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
                Four independent detection modules run against purchase order history in parallel.
                Findings aggregate into the savings engine, which then informs the recommendation engine.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex gap-4 items-start rounded-xl border border-white/60 dark:border-white/10 bg-white/40 dark:bg-[#0b111a]/40 p-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0D518C]/15 dark:bg-[#41C0F2]/15 text-[#0D518C] dark:text-[#41C0F2] font-bold text-sm">
                    1
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0F1720] dark:text-[#F5F7FA]">
                      Explicit, Auditable Rules
                    </h4>
                    <p className="mt-1 text-xs sm:text-sm text-[#5C6795] dark:text-[#B8C4D6]">
                      Every dollar traces back to a deterministic rule — zero black boxes, zero hallucinations,
                      and 100% reproducible math.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start rounded-xl border border-white/60 dark:border-white/10 bg-white/40 dark:bg-[#0b111a]/40 p-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0D518C]/15 dark:bg-[#41C0F2]/15 text-[#0D518C] dark:text-[#41C0F2] font-bold text-sm">
                    2
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0F1720] dark:text-[#F5F7FA]">
                      AI Explains, Never Calculates
                    </h4>
                    <p className="mt-1 text-xs sm:text-sm text-[#5C6795] dark:text-[#B8C4D6]">
                      AI narrates the "why" in plain language and drafts negotiation strategy, but it never generates
                      the financial figures.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-white/80 dark:border-white/15 shadow-sm">
                <div className="relative aspect-[16/10] w-full bg-[#0b111a]">
                  <Image
                    src="/case-studies/mira/page-7.webp"
                    alt="Savings and Recommendation Engine with de-duplication logic"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 05 — FOUR RISK DETECTION MODULES */}
        <section className="mt-20 sm:mt-24 pt-10 border-t border-black/5 dark:border-white/10">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0D518C] dark:text-[#41C0F2]">
              04 · Detection Logic
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA]">
              Four Core Risk Modules
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
              Each module isolates a distinct failure mode with explicit trigger thresholds and audit trails.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {riskModules.map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.id}
                  className="rounded-2xl border border-white/70 dark:border-white/12 bg-white/45 dark:bg-[#16202c]/55 backdrop-blur-xl p-6 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#0D518C] dark:text-[#41C0F2]">
                        MODULE {m.id}
                      </span>
                      <Icon className="h-4 w-4 text-[#0D518C] dark:text-[#41C0F2]" />
                    </div>
                    <h3 className="mt-3 text-lg font-bold text-[#0F1720] dark:text-[#F5F7FA]">
                      {m.name}
                    </h3>
                    <div className="mt-2 rounded-lg bg-[#0D518C]/[0.05] dark:bg-[#41C0F2]/[0.08] px-3 py-1.5 font-mono text-xs text-[#0D518C] dark:text-[#41C0F2]">
                      {m.trigger}
                    </div>
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
                      {m.details}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 06 — RECOMMENDATION & SAVINGS ENGINE */}
        <section className="mt-20 sm:mt-24 pt-10 border-t border-black/5 dark:border-white/10">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0D518C] dark:text-[#41C0F2]">
              05 · Data Integrity
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA]">
              Savings Roll-Up &amp; Overlap De-Duplication
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
              A common flaw in procurement tools is double-counting savings when a single purchase order violates
              multiple rules. MIRA implements explicit overlap detection.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-white/60 dark:border-white/10 bg-white/40 dark:bg-[#0b111a]/40 p-4 text-center">
              <div className="font-mono text-sm font-bold text-[#0D518C] dark:text-[#41C0F2]">1. Aggregate</div>
              <p className="mt-1 text-xs text-[#5C6795] dark:text-[#B8C4D6]">
                Every verified financial impact rolls into gross potential savings without manual spreadsheets.
              </p>
            </div>
            <div className="rounded-xl border border-white/60 dark:border-white/10 bg-white/40 dark:bg-[#0b111a]/40 p-4 text-center">
              <div className="font-mono text-sm font-bold text-[#0D518C] dark:text-[#41C0F2]">2. De-duplicate</div>
              <p className="mt-1 text-xs text-[#5C6795] dark:text-[#B8C4D6]">
                Overlap detection prevents multi-flagged POs from inflating calculated savings.
              </p>
            </div>
            <div className="rounded-xl border border-white/60 dark:border-white/10 bg-white/40 dark:bg-[#0b111a]/40 p-4 text-center">
              <div className="font-mono text-sm font-bold text-[#0D518C] dark:text-[#41C0F2]">3. Recommend</div>
              <p className="mt-1 text-xs text-[#5C6795] dark:text-[#B8C4D6]">
                Every action carries a high confidence score and links directly to line-level source records.
              </p>
            </div>
            <div className="rounded-xl border border-white/60 dark:border-white/10 bg-white/40 dark:bg-[#0b111a]/40 p-4 text-center">
              <div className="font-mono text-sm font-bold text-[#0D518C] dark:text-[#41C0F2]">4. Narrate</div>
              <p className="mt-1 text-xs text-[#5C6795] dark:text-[#B8C4D6]">
                AI provides human-readable context and supplier briefing notes for procurement teams.
              </p>
            </div>
          </div>
        </section>

        {/* 07 — ARCHITECTURE & TECH STACK */}
        <section className="mt-20 sm:mt-24 pt-10 border-t border-black/5 dark:border-white/10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-2xl border border-white/80 dark:border-white/15 shadow-sm">
                <div className="relative aspect-[16/10] w-full bg-[#0b111a]">
                  <Image
                    src="/case-studies/mira/page-6.webp"
                    alt="System Architecture and Tech Stack Pipeline diagram"
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0D518C] dark:text-[#41C0F2]">
                06 · Architecture
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA]">
                Built for Auditability
              </h2>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
                Every stage of the pipeline is deterministic and traceable. Two-phase CSV verification
                and atomic database transactions ensure zero partial imports and zero silent failures.
              </p>

              <div className="mt-6 divide-y divide-black/5 dark:divide-white/10 rounded-xl border border-white/60 dark:border-white/10 bg-white/40 dark:bg-[#0b111a]/40 p-4">
                {techStack.map((tech) => (
                  <div key={tech.label} className="py-2 flex items-center justify-between text-xs">
                    <span className="text-[#5C6795] dark:text-[#94A3B8] font-mono">{tech.label}</span>
                    <span className="font-semibold text-[#0F1720] dark:text-[#F5F7FA]">{tech.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 08 — DRILL-DOWN DASHBOARDS GALLERY */}
        <section className="mt-20 sm:mt-24 pt-10 border-t border-black/5 dark:border-white/10">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0D518C] dark:text-[#41C0F2]">
              07 · Visual Evidence
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA]">
              Supplier Risk Intelligence &amp; Analytics
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
              Real-time drill-down from portfolio aggregates to PO-level evidence and supplier performance profiles.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="space-y-2">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/80 dark:border-white/15 bg-[#0b111a]">
                <Image
                  src="/case-studies/mira/page-8.webp"
                  alt="Supplier performance and risk profile matrix"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <p className="text-xs text-[#5C6795] dark:text-[#94A3B8] font-mono">
                Supplier risk profiling: Variance %, order frequency, and status
              </p>
            </div>

            <div className="space-y-2">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/80 dark:border-white/15 bg-[#0b111a]">
                <Image
                  src="/case-studies/mira/page-9.webp"
                  alt="Findings breakdown by anomaly category"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <p className="text-xs text-[#5C6795] dark:text-[#94A3B8] font-mono">
                Category distribution: 5 Maverick, 4 Price, 3 Duplicate, 2 Volume Surge
              </p>
            </div>
          </div>
        </section>

        {/* 09 — CLOSING CTA */}
        <section className="mt-20 sm:mt-24 pt-12 border-t border-black/5 dark:border-white/10 text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0F1720] dark:text-[#F5F7FA]">
              Ready to eliminate procurement leakage?
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#5C6795] dark:text-[#B8C4D6]">
              Explore the live demo or download the complete case study presentation.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-full border border-[#0D518C]/25 dark:border-white/20 bg-white/40 dark:bg-[#16202c]/50 px-6 py-3 text-xs sm:text-sm font-semibold text-[#0F1720] dark:text-[#F5F7FA] hover:text-[#0D518C] dark:hover:text-[#41C0F2] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" /> Back to Projects
              </Link>
              <a
                href="/case-studies/mira.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#0D518C]/25 dark:border-white/20 bg-white/40 dark:bg-[#16202c]/50 px-6 py-3 text-xs sm:text-sm font-medium text-[#0F1720] dark:text-[#F5F7FA] hover:text-[#0D518C] dark:hover:text-[#41C0F2] transition-colors"
              >
                <FileText className="h-4 w-4" /> View Full Case Study PDF ↗
              </a>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F1720] dark:bg-[#F5F7FA] px-7 py-3 text-xs sm:text-sm font-semibold text-white dark:text-[#0F1720] transition-all hover:bg-[#0D518C] dark:hover:bg-[#41C0F2]"
              >
                Let's Talk
              </Link>
            </div>
          </div>
        </section>
      </Container>
    </main>
  );
}
