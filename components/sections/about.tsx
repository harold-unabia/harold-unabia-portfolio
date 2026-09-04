"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/shared/container";

interface LogoItem {
  name: string;
  displayLabel: string;
  icon: string;
}

const logoRow1: LogoItem[] = [
  {
    name: "SAP S/4HANA",
    displayLabel: "SAP S/4HANA",
    icon: "/tools/sap.svg",
  },
  {
    name: "SAP Fiori",
    displayLabel: "SAP Fiori",
    icon: "/tools/sap-fiori.svg",
  },
  {
    name: "Microsoft Excel",
    displayLabel: "Microsoft Excel",
    icon: "/tools/microsoft-excel.svg",
  },
  {
    name: "Power BI",
    displayLabel: "Power BI",
    icon: "/tools/power-bi.svg",
  },
  {
    name: "SQL",
    displayLabel: "SQL",
    icon: "/tools/sql.svg",
  },
  {
    name: "Microsoft 365",
    displayLabel: "Microsoft 365",
    icon: "/tools/microsoft-365.svg",
  },
];

const logoRow2: LogoItem[] = [
  {
    name: "Next.js",
    displayLabel: "Next.js",
    icon: "/tools/nextjs.svg",
  },
  {
    name: "React",
    displayLabel: "React",
    icon: "/tools/react.svg",
  },
  {
    name: "TypeScript",
    displayLabel: "TypeScript",
    icon: "/tools/typescript.svg",
  },
  {
    name: "Tailwind CSS",
    displayLabel: "Tailwind CSS",
    icon: "/tools/tailwind.svg",
  },
  {
    name: "Framer Motion",
    displayLabel: "Framer Motion",
    icon: "/tools/framer-motion.svg",
  },
  {
    name: "GSAP",
    displayLabel: "GSAP",
    icon: "/tools/gsap.svg",
  },
  {
    name: "GitHub",
    displayLabel: "GitHub",
    icon: "/tools/github.svg",
  },
  {
    name: "Vercel",
    displayLabel: "Vercel",
    icon: "/tools/vercel.svg",
  },
  {
    name: "n8n",
    displayLabel: "n8n",
    icon: "/tools/n8n.svg",
  },
  {
    name: "GoHighLevel (GHL)",
    displayLabel: "GoHighLevel",
    icon: "/tools/ghl.svg",
  },
];

function LogoCard({ logo }: { logo: LogoItem }) {
  return (
    <div
      className="group relative flex min-h-[92px] min-w-[125px] max-w-[210px] shrink-0 flex-col items-center justify-center rounded-2xl border border-white/80 dark:border-white/15 bg-white/70 dark:bg-[#16202c]/85 px-4 py-3.5 text-center backdrop-blur-md shadow-[0_4px_16px_rgba(13,81,140,0.07),0_1px_3px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:bg-white/90 dark:hover:bg-[#16202c] hover:shadow-[0_10px_24px_rgba(13,81,140,0.12)] sm:min-h-[105px] sm:min-w-[150px] sm:px-5 sm:py-4"
      title={logo.name}
    >
      <img
        src={logo.icon}
        alt={logo.name}
        className="h-8 w-8 object-contain transition-transform duration-200 group-hover:scale-105 sm:h-9 sm:w-9"
        onError={(e) => {
          (e.target as HTMLElement).style.display = "none";
        }}
      />
      <span className="mt-2 text-[0.9375rem] font-semibold leading-tight text-[#0F1720] dark:text-[#F5F7FA] transition-colors group-hover:text-[#0D518C] dark:group-hover:text-[#41C0F2] sm:text-[1.05rem]">
        {logo.displayLabel}
      </span>
    </div>
  );
}

function MarqueeRow({
  logos,
  direction = "left",
}: {
  logos: LogoItem[];
  direction?: "left" | "right";
}) {
  const duplicatedLogos = [...logos, ...logos, ...logos, ...logos];

  return (
    <div className="relative w-full overflow-hidden">
      {/* Left edge fade overlay matching exact portfolio background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-[60px] bg-gradient-to-r from-[#faf8f6] dark:from-[#0b111a] via-[#faf8f6]/90 dark:via-[#0b111a]/90 to-transparent sm:w-[140px]"
      />

      {/* Right edge fade overlay matching exact portfolio background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-[60px] bg-gradient-to-l from-[#faf8f6] dark:from-[#0b111a] via-[#faf8f6]/90 dark:via-[#0b111a]/90 to-transparent sm:w-[140px]"
      />

      {/* Animated Marquee Strip */}
      <motion.div
        className="flex gap-4 py-2.5 sm:gap-5"
        animate={{
          x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          x: {
            duration: 32,
            repeat: Infinity,
            ease: "linear",
          },
        }}
      >
        {duplicatedLogos.map((logo, index) => (
          <LogoCard key={`${logo.name}-${index}`} logo={logo} />
        ))}
      </motion.div>
    </div>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-28 relative overflow-hidden bg-transparent pt-12 sm:pt-16 lg:pt-16 pb-20 sm:pb-24 lg:pb-28 transition-colors duration-300"
    >
      {/* Soft Ambient Cool Blue Wash Field Behind Portrait (Depth Layer 1) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute right-[12%] top-1/3 h-[440px] w-[520px] -translate-y-1/2 rounded-full bg-[#0D518C]/[0.04] dark:bg-[#41C0F2]/[0.05] blur-[110px]" />
        <div className="absolute left-[15%] bottom-1/4 h-[400px] w-[450px] rounded-full bg-[#41C0F2]/[0.03] dark:bg-[#0D518C]/[0.04] blur-[120px]" />
      </div>

      <Container className="relative z-10">
        {/* MAIN ABOUT EDITORIAL GLASS PANEL */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative rounded-[28px] border border-white/70 dark:border-white/15 bg-white/50 dark:bg-[#16202c]/75 p-6 backdrop-blur-xl shadow-[0_12px_40px_rgba(13,81,140,0.06),0_1px_1px_rgba(255,255,255,0.75)_inset] dark:shadow-[0_12px_40px_rgba(0,0,0,0.3),0_1px_1px_rgba(255,255,255,0.08)_inset] sm:p-10 lg:p-12"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* LEFT COLUMN: Outcome-Oriented Editorial Content (~58%) */}
            <div className="lg:col-span-7">
              {/* Outcome Headline */}
              <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.035em] text-[#0F1720] dark:text-[#F5F7FA] sm:text-4xl lg:text-[2.85rem]">
                I make operational work{" "}
                <span className="font-serif italic font-normal text-[#0D518C] dark:text-[#41C0F2]">
                  easier to run.
                </span>
              </h2>

              {/* Primary Supporting Statement */}
              <p className="mt-4 text-base font-medium leading-relaxed text-[#0F1720]/90 dark:text-[#F5F7FA]/90 sm:text-lg sm:leading-relaxed">
                I combine hands-on procurement experience, business reporting, and operational coordination with structured enterprise systems and workflow automation.
              </p>

              {/* Secondary Supporting Detail */}
              <p className="mt-3 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1] sm:text-base sm:leading-relaxed">
                Whether coordinating vendor billings, managing compliance records, or setting up automated status tracking, my focus is always on outcomes: eliminating bottlenecks, reducing errors, and keeping accurate information moving.
              </p>

              {/* Deliberate Outcome Result Signature Line */}
              <div className="mt-6 inline-flex items-center rounded-r-xl border border-y-[#0D518C]/10 dark:border-y-white/10 border-r-[#0D518C]/10 dark:border-r-white/10 border-l-2 border-l-[#0D518C] dark:border-l-[#41C0F2] bg-[#0D518C]/[0.04] dark:bg-white/[0.05] py-2 pl-4 pr-5 shadow-2xs">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0D518C] dark:text-[#41C0F2] sm:text-[0.8125rem]">
                  FEWER ERRORS &nbsp;&nbsp;·&nbsp;&nbsp; LESS MANUAL WORK &nbsp;&nbsp;·&nbsp;&nbsp; FASTER REPORTING
                </p>
              </div>
            </div>

            {/* RIGHT COLUMN: Layered Integrated Portrait (~42%) */}
            <div className="lg:col-span-5">
              <figure className="group relative mx-auto aspect-[4/5] w-full max-w-[310px] overflow-hidden rounded-2xl border border-white/80 dark:border-white/20 bg-white/80 dark:bg-[#16202c] shadow-md transition-all duration-500 hover:scale-[1.01] hover:shadow-lg lg:max-w-[350px]">
                <Image
                  src="/harold-j-unabia.png"
                  alt="Harold J. Unabia"
                  fill
                  priority
                  sizes="(max-width: 1023px) 310px, 350px"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl border border-[#0D518C]/10 dark:border-white/10"
                />
              </figure>
            </div>
          </div>
        </motion.div>
      </Container>

      {/* MERGED TOOLS SUBSECTION: Flowing directly from About content without horizontal divider */}
      <div className="mt-16 sm:mt-20 pt-4">
        <Container className="relative z-10">
          <motion.div
            className="mx-auto max-w-3xl text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0, 0, 0.2, 1] }}
          >
            <h3 className="text-2xl font-semibold tracking-[-0.035em] text-[#0F1720] dark:text-[#F5F7FA] sm:text-3xl lg:text-[2.2rem]">
              Tools I <span className="font-serif italic font-normal text-[#0D518C] dark:text-[#41C0F2]">Work With</span>
            </h3>

            <p className="mx-auto mt-3 max-w-[620px] text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1] sm:text-base">
              From enterprise operations and reporting to workflow automation and customer systems.
            </p>
          </motion.div>
        </Container>

        {/* Full-Width Marquee Ecosystem with Category Context Labels */}
        <motion.div
          className="relative z-10 mt-8 space-y-7 sm:space-y-9"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0, 0, 0.2, 1] }}
        >
          {/* Row 1: Operations + Data */}
          <div className="space-y-2.5">
            <div className="px-5 text-center">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0D518C] dark:text-[#41C0F2]">
                01 &nbsp;·&nbsp; Operations + Data
              </span>
            </div>
            <MarqueeRow logos={logoRow1} direction="left" />
          </div>

          {/* Row 2: Automation + Systems */}
          <div className="space-y-2.5">
            <div className="px-5 text-center">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0D518C] dark:text-[#41C0F2]">
                02 &nbsp;·&nbsp; Web &amp; Automation Systems
              </span>
            </div>
            <MarqueeRow logos={logoRow2} direction="right" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
