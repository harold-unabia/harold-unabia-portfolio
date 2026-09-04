"use client";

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
      className="group relative flex min-h-[92px] min-w-[125px] max-w-[210px] shrink-0 flex-col items-center justify-center rounded-2xl border border-white/80 bg-white/70 px-4 py-3.5 text-center backdrop-blur-md shadow-[0_4px_16px_rgba(13,81,140,0.07),0_1px_3px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:bg-white/90 hover:shadow-[0_10px_24px_rgba(13,81,140,0.12)] sm:min-h-[105px] sm:min-w-[150px] sm:px-5 sm:py-4"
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
      <span className="mt-2 text-[0.9375rem] font-semibold leading-tight text-[#0F1720] transition-colors group-hover:text-[#0D518C] sm:text-[1.05rem]">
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
      {/* Left edge fade overlay matching exact portfolio background #faf8f6 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-[60px] bg-gradient-to-r from-[#faf8f6] via-[#faf8f6]/90 to-transparent sm:w-[140px]"
      />

      {/* Right edge fade overlay matching exact portfolio background #faf8f6 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-[60px] bg-gradient-to-l from-[#faf8f6] via-[#faf8f6]/90 to-transparent sm:w-[140px]"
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

export function ToolsSection() {
  return (
    <section
      id="tools"
      className="scroll-mt-28 relative overflow-hidden border-b border-border bg-[#faf8f6] dark:bg-[#0b111a] py-20 sm:py-24 lg:py-28 transition-colors duration-300"
    >
      {/* Atmospheric Ambient Wash Field */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="absolute left-[20%] top-1/3 h-[320px] w-[420px] -translate-y-1/2 rounded-full bg-[#0D518C]/[0.035] dark:bg-[#41C0F2]/[0.05] blur-[100px]" />
        <div className="absolute right-[20%] bottom-1/3 h-[300px] w-[400px] rounded-full bg-[#41C0F2]/[0.03] dark:bg-[#0D518C]/[0.05] blur-[90px]" />
      </div>

      <Container className="relative z-10">
        {/* Centered Heading Cluster */}
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0, 0, 0.2, 1] }}
        >
          <h2 className="text-3xl font-semibold tracking-[-0.035em] text-[#0F1720] dark:text-[#F0F4F8] sm:text-4xl lg:text-[2.6rem]">
            Tools I <span className="font-serif italic font-normal text-[#0D518C] dark:text-[#41C0F2]">Work With</span>
          </h2>

          <p className="mx-auto mt-4 max-w-[620px] text-base leading-relaxed text-[#5C6795] dark:text-[#94A3B8] sm:text-lg sm:leading-relaxed">
            From enterprise operations and reporting to workflow automation and customer systems.
          </p>
        </motion.div>
      </Container>

      {/* Full-Width Marquee Ecosystem with Category Context Labels */}
      <motion.div
        className="relative z-10 mt-14 space-y-7 sm:space-y-9"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0, 0, 0.2, 1] }}
      >
        {/* Row 1: Operations + Data */}
        <div className="space-y-2.5">
          <div className="px-5 text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0D518C]">
              01 &nbsp;·&nbsp; Operations + Data
            </span>
          </div>
          <MarqueeRow logos={logoRow1} direction="left" />
        </div>

        {/* Row 2: Automation + Systems */}
        <div className="space-y-2.5">
          <div className="px-5 text-center">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0D518C]">
              02 &nbsp;·&nbsp; Web &amp; Automation Systems
            </span>
          </div>
          <MarqueeRow logos={logoRow2} direction="right" />
        </div>
      </motion.div>
    </section>
  );
}
