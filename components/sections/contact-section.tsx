import { Download } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { Section } from "@/components/shared/section"
import { Button } from "@/components/ui/button"

const contactLinks = [
  {
    label: "Email",
    value: "unabiaharold@gmail.com",
    href: "mailto:unabiaharold@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/harold-unabia-846249249",
    href: "https://www.linkedin.com/in/harold-unabia-846249249",
  },
  {
    label: "Phone",
    value: "+63 916 551 3437",
    href: "tel:+639165513437",
  },
]

export function ContactSection() {
  return (
    <Section
      id="contact"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-muted-foreground">
              Contact
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl">
              Let&apos;s keep the work moving.
            </h2>

            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
              I&apos;m open to opportunities involving SAP support,
              administrative operations, documentation, reporting, and
              cross-functional coordination.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-10 grid gap-8 border-t border-border pt-8 sm:grid-cols-3">
            {contactLinks.map((link) => (
              <div key={link.label}>
                <p className="text-xs font-medium text-muted-foreground">
                  {link.label}
                </p>

                <a
                  href={link.href}
                  target={link.label === "LinkedIn" ? "_blank" : undefined}
                  rel={
                    link.label === "LinkedIn"
                      ? "noreferrer noopener"
                      : undefined
                  }
                  className="mt-2 inline-block break-words text-lg font-medium text-foreground underline-offset-4 hover:underline"
                >
                  {link.value}
                </a>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10">
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<a href="/Harold_Unabia_Resume.pdf" download />}
            >
              <Download className="size-4" aria-hidden="true" />
              Download Resume
            </Button>
          </div>
        </Reveal>

      </div>
    </Section>
  )
}