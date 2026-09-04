import { AboutSection } from "@/components/sections/about";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { ContactSection } from "@/components/sections/contact-section";
import { CtaFooter } from "@/components/sections/cta-footer";
import { ExperienceSection } from "@/components/sections/experience-section";
import { HeroSection } from "@/components/sections/hero-section";
import { HowICanHelpSection } from "@/components/sections/how-i-can-help-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { WorkflowSection } from "@/components/sections/workflow-section";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <HeroSection />

      {/* Problems I Solve */}
      <HowICanHelpSection />

      {/* Featured Projects / Case Studies */}
      <ProjectsSection />

      {/* How I Work */}
      <WorkflowSection />

      {/* Experience */}
      <ExperienceSection />

      {/* Certifications */}
      <CertificationsSection />

      {/* About + Tools (Combined) */}
      <AboutSection />

      {/* Contact / CTA */}
      <ContactSection />

      {/* CTA + Footer */}
      <CtaFooter />
    </main>
  );
}
