import { AboutSection } from "@/components/sections/about"
import { ContactSection } from "@/components/sections/contact-section"
import { ExperienceSection } from "@/components/sections/experience-section"
import { HeroSection } from "@/components/sections/hero-section"
import { ToolsSection } from "@/components/sections/tools-section"
import { WorkflowSection } from "@/components/sections/workflow-section"

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <WorkflowSection />
      <ToolsSection />
      <ExperienceSection />
      <ContactSection />
    </main>
  )
}