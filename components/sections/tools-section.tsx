import { Reveal } from "@/components/motion/reveal"
import { Container } from "@/components/shared/container"

export function ToolsSection() {
  return (
    <section
      id="tools"
      className="border-b border-border bg-background"
    >
      <Container className="py-16 sm:py-20 lg:py-24">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">
            Tools
          </h2>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-8 space-y-6 border-t border-border pt-8">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Core Systems
              </p>

              <p className="mt-2 text-xl tracking-[-0.025em] text-foreground">
                SAP S/4HANA · SAP Fiori · Vendor Portal
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Reporting & Collaboration
              </p>

              <p className="mt-2 text-xl tracking-[-0.025em] text-foreground">
                Microsoft Excel · Microsoft 365 · SharePoint · Google Workspace
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Currently Learning
              </p>

              <p className="mt-2 text-xl tracking-[-0.025em] text-muted-foreground">
                Power BI · SQL
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}