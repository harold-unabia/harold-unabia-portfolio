import { AboutSection } from "@/components/sections/about";
import { ContactSection } from "@/components/sections/contact-section";
import { CtaFooter } from "@/components/sections/cta-footer";
import { ExperienceSection } from "@/components/sections/experience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { HowICanHelpSection } from "@/components/sections/how-i-can-help-section";
import { WorkflowSection } from "@/components/sections/workflow-section";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <HeroSection />

      {/* Problems I Solve */}
      <HowICanHelpSection />

      {/* How I Work */}
      <WorkflowSection />

      {/* Experience */}
      <ExperienceSection />

      {/* About + Tools (Combined) */}
      <AboutSection />

      {/* Contact / CTA */}
      <ContactSection />

      {/* CTA + Footer */}
      <CtaFooter />
    </main>
  );
}
