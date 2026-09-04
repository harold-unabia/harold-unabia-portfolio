import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import {
  ArrowLeft,
  FileText,
  ShieldAlert,
  Database,
  BarChart3,
  Scale,
  Clock,
  FileCheck2,
  GitBranch,
  Building2,
  CheckCircle2,
  Workflow,
  AlertOctagon,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "SERA — Case Study | Harold J. Unabia",
  description:
    "Supplier Evaluation & Risk Analytics: SAP S/4HANA-aligned composite risk scoring and executive dashboards that revealed ₱24.8M in hidden supplier exposure.",
};

const handshakes = [
  {
    step: "01",
    title: "PO → Goods Receipt (MIGO) → Invoice",
    desc: "Three steps need to sync perfectly: Purchase Order → Goods Receipt → Invoice. When they don't, costs and liabilities hide.",
  },
  {
    step: "02",
    title: "Delivery Failures & Billing Mismatches",
    desc: "A missed delivery triggers chain reactions: stock-outs, emergency rush freight, and billing chaos. But teams rarely trace which vendor caused it.",
  },
  {
    step: "03",
    title: "Quarterly Spreadsheets Lack Auditability",
    desc: "Quarterly manual spreadsheets act as rear-view mirrors. By the time leadership spots the supplier variance, the cost has already been absorbed.",
  },
];

const erpTables = [
  {
    number: "1",
    title: "Vendor Master",
    desc: "Supplier attributes, category codes, and tier classifications sourced directly from the ERP master record.",
  },
  {
    number: "2",
    title: "PO Headers & Line Items",
    desc: "Purchase order quantities, agreed delivery dates, and price terms at the line-item level.",
  },
  {
    number: "3",
    title: "MIGO Receipts",
    desc: "Goods receipt confirmations capturing actual delivery date, quantity received, and partial-delivery flags.",
  },
  {
    number: "4",
    title: "Invoices",
    desc: "Catches billing errors at the line level: no-GR, wrong quantity, and unit price variance.",
  },
];

const kpis = [
  {
    name: "OTIF — On-Time, In-Full",
    weight: "40%",
    role: "Largest single driver of composite risk score",
    desc: "Delivery must be on time AND in full quantity. Both conditions required. A delivery that is on time but partial fails OTIF.",
    icon: Clock,
  },
  {
    name: "DRS — Delivery Reliability Score",
    weight: "30%",
    role: "Lead-time variance penalty",
    desc: "Unpredictability is risk. A vendor with good average lead time but wild swings scores poorly — capturing the variance that aggregate metrics miss.",
    icon: Scale,
  },
  {
    name: "3-Way Match Discrepancy Rate",
    weight: "30%",
    role: "3-way billing reconciliation",
    desc: "Catches billing problems at the source: missing goods receipts, quantity mismatches, and price errors. Reconciles PO, receipt, and invoice.",
    icon: FileCheck2,
  },
];

const actionProtocols = [
  {
    tier: "High-Risk Strategic Vendors",
    action: "90-Day Supplier Improvement Plan (SIP)",
    details: "Measurable targets for OTIF, delivery consistency, and billing accuracy. Missed milestones trigger executive escalation.",
  },
  {
    tier: "Category-Wide Failures",
    action: "Dual-Source Immediately & Recalibrate Stock",
    details: "Break single-vendor dependency in vulnerable categories and adjust safety stock levels to buffer lead-time volatility.",
  },
  {
    tier: "No-GR Invoice Control",
    action: "Automated System-Level Payment Block",
    details: "Block payments on invoices without corresponding goods receipt confirmations directly at the system level, not during post-audit.",
  },
];

export default function SeraCaseStudyPage() {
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
            SERA Case Study
          </span>
        </div>

        {/* 01 — HERO HEADER */}
        <header className="mt-8 sm:mt-10 max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#0D518C]/20 dark:border-[#41C0F2]/30 bg-[#0D518C]/[0.04] dark:bg-[#41C0F2]/[0.08] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#0D518C] dark:text-[#41C0F2]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#41C0F2]" aria-hidden="true" />
            Case Study · Enterprise Risk Analytics
          </div>

          <h1 className="mt-4 text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA] leading-[1.1]">
            SERA: <span className="font-serif italic font-normal text-[#0D518C] dark:text-[#41C0F2]">Spend-Tier ≠ Risk-Tier</span>
          </h1>

          <p className="mt-5 text-base sm:text-xl leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
            You rank vendors by volume. We rank them by reliability. That gap? That's your hidden exposure.
            A robust analytical framework mirroring five core SAP S/4HANA ERP tables to surface which "Strategic" suppliers
            are actually operational liabilities.
          </p>

          {/* Action CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="/case-studies/sera.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#0F1720] dark:bg-[#F5F7FA] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white dark:text-[#0F1720] transition-all hover:bg-[#0D518C] dark:hover:bg-[#41C0F2] hover:scale-[1.02]"
            >
              <FileText className="h-4 w-4" /> View Full Case Study PDF ↗
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#0D518C]/25 dark:border-white/20 bg-white/40 dark:bg-[#16202c]/50 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#0F1720] dark:text-[#F5F7FA] hover:text-[#0D518C] dark:hover:text-[#41C0F2] transition-colors"
            >
              Discuss Implementation →
            </Link>
          </div>
        </header>

        {/* 02 — VERIFIED RESULTS BANNER */}
        <section aria-label="Key Outcomes" className="mt-12 sm:mt-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-2xl border border-white/70 dark:border-white/12 bg-white/45 dark:bg-[#16202c]/55 backdrop-blur-xl p-5 text-center shadow-sm">
              <div className="text-2xl sm:text-4xl font-extrabold text-[#0D518C] dark:text-[#41C0F2] tracking-tight">
                ₱24.8M
              </div>
              <div className="mt-1 text-xs font-mono font-semibold uppercase tracking-wider text-[#5C6795] dark:text-[#94A3B8]">
                High-Risk Spend Exposure
              </div>
              <div className="mt-0.5 text-[0.7rem] text-[#5C6795]/80 dark:text-[#94A3B8]/80">
                Identified within top spend tier
              </div>
            </div>

            <div className="rounded-2xl border border-white/70 dark:border-white/12 bg-white/45 dark:bg-[#16202c]/55 backdrop-blur-xl p-5 text-center shadow-sm">
              <div className="text-2xl sm:text-4xl font-extrabold text-[#0F1720] dark:text-[#F5F7FA] tracking-tight">
                14 / 128
              </div>
              <div className="mt-1 text-xs font-mono font-semibold uppercase tracking-wider text-[#5C6795] dark:text-[#94A3B8]">
                Critical High-Risk Vendors
              </div>
              <div className="mt-0.5 text-[0.7rem] text-[#5C6795]/80 dark:text-[#94A3B8]/80">
                Surfaced across 128 total suppliers
              </div>
            </div>

            <div className="rounded-2xl border border-white/70 dark:border-white/12 bg-white/45 dark:bg-[#16202c]/55 backdrop-blur-xl p-5 text-center shadow-sm">
              <div className="text-2xl sm:text-4xl font-extrabold text-[#0F1720] dark:text-[#F5F7FA] tracking-tight">
                20 / 80
              </div>
              <div className="mt-1 text-xs font-mono font-semibold uppercase tracking-wider text-[#5C6795] dark:text-[#94A3B8]">
                Concentration Risk
              </div>
              <div className="mt-0.5 text-[0.7rem] text-[#5C6795]/80 dark:text-[#94A3B8]/80">
                20% of vendors drive ~80% of disruptions
              </div>
            </div>

            <div className="rounded-2xl border border-white/70 dark:border-white/12 bg-white/45 dark:bg-[#16202c]/55 backdrop-blur-xl p-5 text-center shadow-sm">
              <div className="text-2xl sm:text-4xl font-extrabold text-[#0F1720] dark:text-[#F5F7FA] tracking-tight">
                78.4 / 100
              </div>
              <div className="mt-1 text-xs font-mono font-semibold uppercase tracking-wider text-[#5C6795] dark:text-[#94A3B8]">
                Fleet Average Score
              </div>
              <div className="mt-0.5 text-[0.7rem] text-[#5C6795]/80 dark:text-[#94A3B8]/80">
                OTIF, delivery reliability, and match accuracy
              </div>
            </div>
          </div>
        </section>

        {/* HERO VISUAL DISPLAY */}
        <section aria-label="SERA Dashboard Showcase" className="mt-12 sm:mt-16">
          <div className="relative overflow-hidden rounded-[28px] border border-white/80 dark:border-white/15 shadow-[0_12px_48px_rgba(15,23,32,0.08)] dark:shadow-[0_12px_48px_rgba(0,0,0,0.5)]">
            <div className="relative aspect-[16/9] w-full bg-[#0b111a]">
              <Image
                src="/case-studies/sera/page-6.webp"
                alt="SERA Two-Tier Actionable Dashboard: Executive Summary and Vendor Deep-Dive"
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-cover object-top"
              />
            </div>
            <div className="bg-white/90 dark:bg-[#0b111a]/90 backdrop-blur-md px-5 py-3 border-t border-black/5 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="font-mono text-[#5C6795] dark:text-[#94A3B8]">
                Figure 1: Two-Tier Actionable Dashboard — Fleet-wide risk overview and transaction-level drill-down
              </span>
              <span className="font-semibold text-[#0D518C] dark:text-[#41C0F2]">
                Interactive Power BI / Tableau Architecture
              </span>
            </div>
          </div>
        </section>

        {/* 03 — THREE HANDSHAKES, ONE BLIND SPOT */}
        <section className="mt-20 sm:mt-24 pt-10 border-t border-black/5 dark:border-white/10">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0D518C] dark:text-[#41C0F2]">
              02 · The Problem
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA]">
              Three Handshakes, One Blind Spot
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
              Small operational failures compound into massive financial exposure when transactions fail to reconcile across systems.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {handshakes.map((h) => (
              <div
                key={h.step}
                className="rounded-2xl border border-white/70 dark:border-white/10 bg-white/40 dark:bg-[#16202c]/45 backdrop-blur-md p-5 shadow-xs"
              >
                <div className="font-mono text-xs font-bold text-[#0D518C] dark:text-[#41C0F2]">
                  {h.step}
                </div>
                <h3 className="mt-2 text-base font-bold text-[#0F1720] dark:text-[#F5F7FA]">
                  {h.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
                  {h.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 04 — CORE INSIGHT: SPEND-TIER != RISK-TIER */}
        <section className="mt-20 sm:mt-24 pt-10 border-t border-black/5 dark:border-white/10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0D518C] dark:text-[#41C0F2]">
                03 · Analytical Breakthrough
              </span>
              <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA]">
                Spend-Tier ≠ Risk-Tier
              </h2>
              <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
                Traditional procurement relies on ABC spend analysis: categorizing vendors strictly by annual purchasing volume.
                SERA introduces operational risk grading to surface high-spend suppliers whose poor delivery or billing accuracy
                threatens business continuity.
              </p>

              <div className="mt-6 space-y-3">
                <div className="rounded-xl border border-white/60 dark:border-white/10 bg-white/40 dark:bg-[#0b111a]/40 p-4">
                  <div className="font-mono text-xs text-[#0D518C] dark:text-[#41C0F2] font-semibold">
                    ABC Analysis (Spend-Tier)
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-[#5C6795] dark:text-[#B8C4D6]">
                    Ranks vendors solely by volume. Masks systemic unreliability in strategic vendors.
                  </p>
                </div>

                <div className="rounded-xl border border-white/60 dark:border-white/10 bg-white/40 dark:bg-[#0b111a]/40 p-4">
                  <div className="font-mono text-xs text-[#0D518C] dark:text-[#41C0F2] font-semibold">
                    SERA Analysis (Risk-Tier)
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-[#5C6795] dark:text-[#B8C4D6]">
                    Ranks vendors by execution: OTIF, variance penalty, and invoice discrepancy rate.
                  </p>
                </div>

                <div className="rounded-xl border border-[#0D518C]/20 dark:border-[#41C0F2]/30 bg-[#0D518C]/[0.04] dark:bg-[#41C0F2]/[0.08] p-4">
                  <div className="font-mono text-xs text-[#0D518C] dark:text-[#41C0F2] font-bold">
                    The Exposure Gap
                  </div>
                  <p className="mt-1 text-xs sm:text-sm text-[#0F1720] dark:text-[#F5F7FA] font-medium">
                    Quantifies the direct dollar exposure inside the gap — pinpointing which "Strategic" suppliers require immediate intervention.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-white/80 dark:border-white/15 shadow-sm">
                <div className="relative aspect-[16/10] w-full bg-[#0b111a]">
                  <Image
                    src="/case-studies/sera/page-3.webp"
                    alt="Spend-tier vs Risk-tier core insight matrix"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 05 — SAP S/4HANA DATA PIPELINE */}
        <section className="mt-20 sm:mt-24 pt-10 border-t border-black/5 dark:border-white/10">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0D518C] dark:text-[#41C0F2]">
              04 · Data Architecture
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA]">
              SAP S/4HANA Data Model
            </h2>
            <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
              SERA's analytical foundation directly mirrors the five core ERP tables that govern the procure-to-pay (P2P)
              cycle in SAP S/4HANA.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {erpTables.map((t) => (
              <div
                key={t.number}
                className="rounded-2xl border border-white/70 dark:border-white/12 bg-white/45 dark:bg-[#16202c]/55 backdrop-blur-xl p-5 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs font-bold text-[#0D518C] dark:text-[#41C0F2]">
                    TABLE {t.number}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-[#0F1720] dark:text-[#F5F7FA]">
                    {t.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
                    {t.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/60 dark:border-white/10 bg-white/40 dark:bg-[#0b111a]/40 p-4">
              <span className="font-mono text-xs font-bold text-[#0D518C] dark:text-[#41C0F2]">
                SQL Staging Layer
              </span>
              <p className="mt-1 text-xs text-[#5C6795] dark:text-[#B8C4D6]">
                Cleans partial deliveries and applies line-level tolerances before entering the scoring model, ensuring no raw ERP noise corrupts KPI calculations.
              </p>
            </div>
            <div className="rounded-xl border border-white/60 dark:border-white/10 bg-white/40 dark:bg-[#0b111a]/40 p-4">
              <span className="font-mono text-xs font-bold text-[#0D518C] dark:text-[#41C0F2]">
                Master View: vendor_risk_scorecard
              </span>
              <p className="mt-1 text-xs text-[#5C6795] dark:text-[#B8C4D6]">
                Pre-built materialization view powering live executive and operational dashboards without performance lag. Refresh on-demand.
              </p>
            </div>
          </div>
        </section>

        {/* 06 — CORE METRIC ARCHITECTURE */}
        <section className="mt-20 sm:mt-24 pt-10 border-t border-black/5 dark:border-white/10">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0D518C] dark:text-[#41C0F2]">
              05 · Metric Engineering
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA]">
              Composite Risk Score Architecture
            </h2>
            <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
              Three independently calculated KPIs combined into a single unified risk score:
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {kpis.map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div
                  key={kpi.name}
                  className="rounded-2xl border border-white/70 dark:border-white/12 bg-white/45 dark:bg-[#16202c]/55 backdrop-blur-xl p-6 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl sm:text-3xl font-extrabold text-[#0D518C] dark:text-[#41C0F2] tracking-tight">
                        {kpi.weight}
                      </span>
                      <Icon className="h-5 w-5 text-[#0D518C] dark:text-[#41C0F2]" />
                    </div>
                    <h3 className="mt-3 text-base font-bold text-[#0F1720] dark:text-[#F5F7FA]">
                      {kpi.name}
                    </h3>
                    <div className="mt-1 text-[0.7rem] font-mono text-[#0D518C] dark:text-[#41C0F2] uppercase tracking-wider">
                      {kpi.role}
                    </div>
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
                      {kpi.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 07 — FROM RISK TO ACTION */}
        <section className="mt-20 sm:mt-24 pt-10 border-t border-black/5 dark:border-white/10">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0D518C] dark:text-[#41C0F2]">
              06 · Governance
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA]">
              From Risk to Action
            </h2>
            <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
              SERA identifies the risk, then prescribes the exact governance protocol. Clear owners, clear deadlines, no gray area.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {actionProtocols.map((p) => (
              <div
                key={p.tier}
                className="rounded-2xl border border-white/70 dark:border-white/12 bg-white/45 dark:bg-[#16202c]/55 backdrop-blur-xl p-5 shadow-xs"
              >
                <div className="font-mono text-xs font-bold text-[#0D518C] dark:text-[#41C0F2]">
                  {p.tier}
                </div>
                <h3 className="mt-2 text-sm font-bold text-[#0F1720] dark:text-[#F5F7FA]">
                  {p.action}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
                  {p.details}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 08 — THE FULL SUITE: MIRA + SERA */}
        <section className="mt-20 sm:mt-24 pt-10 border-t border-black/5 dark:border-white/10">
          <div className="rounded-[28px] border border-[#0D518C]/20 dark:border-[#41C0F2]/30 bg-[#0D518C]/[0.03] dark:bg-[#41C0F2]/[0.05] p-6 sm:p-8 lg:p-10">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0D518C] dark:text-[#41C0F2]">
              07 · Ecosystem Synergy
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1720] dark:text-[#F5F7FA]">
              The Full Suite — MIRA + SERA
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5C6795] dark:text-[#B8C4D6] max-w-3xl">
              SERA alone is incomplete. MIRA catches internal pricing leakage and unapproved invoices.
              SERA catches operational execution failure and delivery risk. Together, they form an unshakeable vendor defense.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/80 dark:border-white/10 bg-white/60 dark:bg-[#0b111a]/60 p-5">
                <div className="font-mono text-xs font-bold text-[#0D518C] dark:text-[#41C0F2]">
                  MIRA — Price Intelligence
                </div>
                <div className="mt-1 text-xs italic text-[#5C6795] dark:text-[#94A3B8]">
                  "Are we paying the right price internally?"
                </div>
                <p className="mt-2 text-xs sm:text-sm text-[#0F1720] dark:text-[#F5F7FA]">
                  Detects spend leakage, price anomalies, and contract compliance failures at the invoice line level.
                </p>
              </div>

              <div className="rounded-xl border border-white/80 dark:border-white/10 bg-white/60 dark:bg-[#0b111a]/60 p-5">
                <div className="font-mono text-xs font-bold text-[#0D518C] dark:text-[#41C0F2]">
                  SERA — Execution Intelligence
                </div>
                <div className="mt-1 text-xs italic text-[#5C6795] dark:text-[#94A3B8]">
                  "Is this vendor actually delivering reliably?"
                </div>
                <p className="mt-2 text-xs sm:text-sm text-[#0F1720] dark:text-[#F5F7FA]">
                  Scores vendor operational performance across delivery timeliness, lead-time consistency, and billing accuracy.
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-white/80 dark:border-white/10 bg-white/70 dark:bg-[#0b111a]/70 p-4 text-center">
              <span className="font-mono text-xs font-bold text-[#0D518C] dark:text-[#41C0F2] uppercase tracking-wider">
                Combined Decision Trigger:
              </span>
              <span className="ml-2 text-xs sm:text-sm text-[#0F1720] dark:text-[#F5F7FA] font-medium">
                Flagged by MIRA? Price anomalies. Flagged by SERA? Unreliable delivery. Flagged by both? That's your immediate phase-out trigger.
              </span>
            </div>
          </div>
        </section>

        {/* 09 — CLOSING STATEMENT & CTAS */}
        <section className="mt-20 sm:mt-24 pt-12 border-t border-black/5 dark:border-white/10 text-center">
          <div className="max-w-2xl mx-auto">
            <blockquote className="text-xl sm:text-2xl font-semibold text-[#0F1720] dark:text-[#F5F7FA] leading-snug">
              "Your biggest vendor isn't always your best vendor. SERA reveals the gap. That's where your procurement risk lives."
            </blockquote>
            <p className="mt-4 text-sm text-[#5C6795] dark:text-[#B8C4D6]">
              Harold J. Unabia · Procurement Operations &amp; S/4HANA Analytics
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-full border border-[#0D518C]/25 dark:border-white/20 bg-white/40 dark:bg-[#16202c]/50 px-6 py-3 text-xs sm:text-sm font-semibold text-[#0F1720] dark:text-[#F5F7FA] hover:text-[#0D518C] dark:hover:text-[#41C0F2] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" /> Back to Projects
              </Link>
              <a
                href="/case-studies/sera.pdf"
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
