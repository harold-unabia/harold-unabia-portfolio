"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/shared/container";
import { InteractiveTilt } from "@/components/motion/interactive-tilt";

interface FlowStep {
  step: string;
  title: string;
  detail: string;
}

interface WorkflowStep {
  number: string;
  label: string;
  description: string;
  systemBadge: string;
  pillText: string;
  metricText: string;
  flow: FlowStep[];
}

const workflowSteps: WorkflowStep[] = [
  {
    number: "01",
    label: "Receive & Log Requests",
    description: "Every incoming request or bill is verified before it enters the system.",
    systemBadge: "SAP S/4HANA & Inbox Entry",
    pillText: "INTAKE VALIDATION",
    metricText: "Zero unverified entries logged",
    flow: [
      {
        step: "01.1",
        title: "Intake Verification",
        detail: "Cross-check vendor data, purchase orders, and mandatory attachments.",
      },
      {
        step: "01.2",
        title: "System Entry",
        detail: "Log requests into SAP S/4HANA with strict field accuracy.",
      },
      {
        step: "01.3",
        title: "Flag Discrepancies",
        detail: "Identify mismatched amounts or missing signatures immediately.",
      },
    ],
  },
  {
    number: "02",
    label: "Verify & Match Documents",
    description: "Cross-checking vendor details, POs, and supporting files to prevent billing errors.",
    systemBadge: "SAP Fiori & Excel Audit",
    pillText: "3-WAY MATCHING",
    metricText: "20% reduction in billing errors",
    flow: [
      {
        step: "02.1",
        title: "PO & Invoice Alignment",
        detail: "Ensure invoice line items match approved purchase orders exactly.",
      },
      {
        step: "02.2",
        title: "Vendor Record Audit",
        detail: "Verify TIN, bank details, and compliance clearances against master files.",
      },
      {
        step: "02.3",
        title: "Exception Resolution",
        detail: "Coordinate directly with vendors to resolve invoice variances.",
      },
    ],
  },
  {
    number: "03",
    label: "Track & Coordinate Progress",
    description: "Keeping teams updated so approvals move forward without manual chasing.",
    systemBadge: "Microsoft 365 & Power BI",
    pillText: "STATUS COORDINATION",
    metricText: "25% faster billing coordination",
    flow: [
      {
        step: "03.1",
        title: "Status Dashboard Update",
        detail: "Maintain live status records across active procurement requests.",
      },
      {
        step: "03.2",
        title: "Approval Routing",
        detail: "Direct pending approvals to responsible managers with clear context.",
      },
      {
        step: "03.3",
        title: "Proactive Follow-up",
        detail: "Send automated reminders for aging items before deadlines.",
      },
    ],
  },
  {
    number: "04",
    label: "Report & Archive Records",
    description: "Structuring clean reports and audit-ready records for executive review.",
    systemBadge: "Executive Reports & Audit Logs",
    pillText: "AUDIT READINESS",
    metricText: "100% compliant archive records",
    flow: [
      {
        step: "04.1",
        title: "Executive Summary Prep",
        detail: "Compile weekly procurement and operational summary metrics.",
      },
      {
        step: "04.2",
        title: "Audit Archiving",
        detail: "Store fully approved documentation in structured digital folders.",
      },
      {
        step: "04.3",
        title: "Process Improvement",
        detail: "Document recurring error patterns to refine future intake templates.",
      },
    ],
  },
];

export function WorkflowSection() {
  const [activeStep, setActiveStep] = useState(0);
  const currentStep = workflowSteps[activeStep];

  return (
    <section
      id="workflow"
      className="scroll-mt-28 relative overflow-hidden bg-transparent py-20 sm:py-24 lg:py-28 transition-colors duration-300"
    >
      {/* Editorial Depth Layer 1: Ambient Backdrop Light Source */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -left-[10%] top-1/3 h-[500px] w-[500px] rounded-full bg-[#0D518C]/[0.03] dark:bg-[#41C0F2]/[0.04] blur-[120px]" />
        <div className="absolute right-[5%] bottom-1/4 h-[400px] w-[400px] rounded-full bg-[#41C0F2]/[0.025] dark:bg-[#0D518C]/0.04 blur-[100px]" />
      </div>

      <Container className="relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-[#0F1720] dark:text-[#F5F7FA] sm:text-4xl lg:text-[2.8rem]">
            Clear process. <span className="font-serif italic font-normal text-[#0D518C] dark:text-[#41C0F2]">Fewer mistakes.</span> Less follow-up.
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5C6795] dark:text-[#B8C4D6] sm:text-lg">
            I keep requests, records, and approvals moving by checking the details before they become problems.
          </p>
        </motion.div>

        {/* 2-Column Split Workflow Layout with Mobile Visual-First Order */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Right Column: Hero Process Board Visualization */}
          <div className="order-1 lg:order-2 lg:sticky lg:top-28 lg:col-span-7 flex flex-col justify-between">
            <InteractiveTilt maxTilt={2.2} perspective={1400} className="h-full w-full">
              {/* Main Glass Surface */}
              <div className="relative h-full w-full rounded-3xl border border-white/80 dark:border-white/15 bg-white/75 dark:bg-[#16202c]/85 p-6 sm:p-7 flex flex-col justify-between backdrop-blur-md shadow-[0_8px_30px_rgba(13,81,140,0.08)]">
                
                {/* Continuous Connected Process Node Bar */}
                <div className="relative border-b border-[#0D518C]/15 dark:border-white/15 pb-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[0.84375rem] font-bold uppercase tracking-[0.16em] text-[#0D518C] dark:text-[#41C0F2]">
                      OPERATIONAL CONTROL DIAGRAM
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0D518C]/20 dark:border-white/20 bg-[#0D518C]/[0.06] dark:bg-white/[0.08] px-3 py-1 font-mono text-xs font-semibold text-[#0D518C] dark:text-[#41C0F2]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#41C0F2]" />
                      {currentStep.systemBadge}
                    </span>
                  </div>
                </div>

                {/* Dynamic Interactive Flow Display — Vertically Balanced */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="my-auto py-3 flex-1 flex flex-col justify-center"
                  >
                    <div className="space-y-4">
                      <div>
                        <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0D518C] dark:text-[#41C0F2]">
                          ACTIVE WORKFLOW
                        </span>

                        <h3 className="mt-1 text-xl font-semibold tracking-tight text-[#0F1720] dark:text-[#F5F7FA] sm:text-2xl">
                          {currentStep.label}
                        </h3>

                        <p className="mt-1.5 text-sm leading-relaxed text-[#5C6795] dark:text-[#B8C4D6]">
                          {currentStep.description}
                        </p>
                      </div>

                      {/* Connected Sequential Execution Line */}
                      <div className="space-y-3 pt-1">
                        <p className="font-mono text-[0.68rem] font-bold uppercase tracking-[0.14em] text-[#0D518C]/80 dark:text-[#41C0F2]/80">
                          SEQUENTIAL ACTION STEPS
                        </p>

                        <div className="relative space-y-2.5 pl-4 border-l-2 border-[#0D518C]/20 dark:border-white/20">
                          {currentStep.flow.map((item) => (
                            <div key={item.title} className="relative group">
                              {/* Timeline Dot */}
                              <div className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white dark:border-[#16202c] bg-[#0D518C] dark:bg-[#41C0F2]" />

                              <div className="flex flex-wrap items-baseline gap-2">
                                <span className="text-sm font-semibold text-[#0F1720] dark:text-[#F5F7FA]">
                                  {item.title}
                                </span>
                                <span className="text-xs text-[#5C6795] dark:text-[#B8C4D6]">
                                  — {item.detail}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Restrained Operational Outcome Signal */}
                <div className="pt-2">
                  <div className="flex items-center justify-between rounded-xl border border-[#0D518C]/15 dark:border-white/15 bg-[#0D518C]/[0.03] dark:bg-white/[0.05] px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <span className="h-2 w-2 rounded-full bg-[#41C0F2]" />
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0D518C] dark:text-[#41C0F2]">
                        {currentStep.pillText}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-[#0F1720] dark:text-[#F5F7FA]">
                      {currentStep.metricText}
                    </span>
                  </div>
                </div>
              </div>
            </InteractiveTilt>
          </div>

          {/* Left Column: Editorial Step Navigation List */}
          <div className="order-2 lg:order-1 flex flex-col space-y-3 lg:col-span-5">
            {workflowSteps.map((step, index) => {
              const isActive = activeStep === index;

              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={`group relative flex w-full items-start gap-4 text-left rounded-2xl p-5 backdrop-blur-xl transition-all duration-300 min-h-[112px] sm:min-h-[120px] ${
                    isActive
                      ? "border border-[#0D518C]/20 dark:border-white/20 border-l-4 border-l-[#0D518C] dark:border-l-[#41C0F2] bg-white/75 dark:bg-[#16202c]/85 shadow-[0_8px_24px_rgba(13,81,140,0.08),0_1px_1px_rgba(255,255,255,0.75)_inset] dark:shadow-[0_8px_24px_rgba(0,0,0,0.3),0_1px_1px_rgba(255,255,255,0.08)_inset]"
                      : "border border-white/60 dark:border-white/10 bg-white/40 dark:bg-[#16202c]/40 hover:bg-white/60 dark:hover:bg-[#16202c]/60 shadow-[0_2px_12px_rgba(13,81,140,0.04),0_1px_1px_rgba(255,255,255,0.4)_inset] dark:shadow-[0_2px_12px_rgba(0,0,0,0.15)]"
                  }`}
                >
                  {/* Step Number */}
                  <span
                    className={`font-mono text-[0.9375rem] font-bold uppercase tracking-widest transition-colors duration-300 ${
                      isActive ? "text-[#0D518C] dark:text-[#41C0F2]" : "text-[#5C6795]/70 dark:text-[#B8C4D6]/60 group-hover:text-[#0F1720] dark:group-hover:text-[#F5F7FA]"
                    }`}
                  >
                    {step.number}
                  </span>

                  {/* Title & Description */}
                  <div className="flex-1">
                    <h3
                      className={`text-[1.0625rem] font-semibold tracking-tight transition-colors duration-300 sm:text-[1.1875rem] ${
                        isActive ? "text-[#0F1720] dark:text-[#F5F7FA]" : "text-[#5C6795] dark:text-[#B8C4D6] group-hover:text-[#0F1720] dark:group-hover:text-[#F5F7FA]"
                      }`}
                    >
                      {step.label}
                    </h3>
                    <p
                      className={`mt-1 text-[0.9375rem] leading-relaxed transition-colors duration-300 ${
                        isActive ? "text-[#5C6795] dark:text-[#B8C4D6]" : "text-[#5C6795]/70 dark:text-[#B8C4D6]/70"
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section Outcome Footnote */}
        <motion.div
          className="mt-10 border-t border-[#0D518C]/15 dark:border-white/15 pt-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-sm font-semibold text-[#0D518C] dark:text-[#41C0F2]">
            Outcome: Fewer corrections, less follow-up, and cleaner handoffs across teams.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
