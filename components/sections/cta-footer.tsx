"use client";

import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/shared/container";
import { ShuffleText } from "@/components/motion/shuffle-text";

export function CtaFooter() {
  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById("contact");
    if (element) {
      const offset = 96;
      const elementPosition =
        element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({ top: elementPosition - offset, behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t border-white/10 bg-[#0B1017] text-white overflow-hidden">
      {/* Massive Brand Graphic Centerpiece */}
      <div className="w-full py-8 sm:py-12 md:py-16 px-4 flex justify-center items-center overflow-hidden border-b border-white/10 select-none">
        <ShuffleText
          text="HAROLD"
          className="font-bold text-white/75 dark:text-white/85 text-[90px] sm:text-[160px] md:text-[260px] lg:text-[340px] leading-[0.8] tracking-[-0.05em] whitespace-nowrap uppercase text-center font-serif"
          duration={1200}
          loop={true}
          loopInterval={6000}
        />
      </div>

      {/* Bottom Footer Bar */}
      <div className="py-8 sm:py-10">
        <Container className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <a
            href="#contact"
            onClick={scrollToContact}
            className="group inline-flex items-center gap-1.5 text-base font-medium text-white transition-colors hover:text-[#41C0F2]"
          >
            <span>Let&apos;s talk</span>
            <ArrowUpRight
              className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>

          <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-white/60">
            <p>© 2026 Harold J. Unabia. All rights reserved.</p>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <p className="font-mono text-xs uppercase tracking-wider text-[#41C0F2]">
              CSP · SO3
            </p>
          </div>
        </Container>
      </div>
    </footer>
  );
}
