import { Reveal } from "@/components/motion/reveal"
import { Section } from "@/components/shared/section"

const workflowSteps = [
  {
    number: "01",
    label: "What comes first",
    title: "A request lands.",
    copy: "I check what’s needed before touching SAP.",
  },
  {
    number: "02",
    label: "Inside SAP",
    title:
      "I process PR, PO, MIGO, and BOG through SAP S/4HANA, SAP Fiori, and the Vendor Portal.",
  },
  {
    number: "03",
    label: "Where I actually work",
    title: "The SAP step is done. The work isn’t.",
    copy:
      "Finance, Supply Chain, Operations, vendors—everyone gets the same information. I make sure they do.",
  },
  {
    number: "04",
    label: "What’s left behind",
    title: "Reports. Spreadsheets. Records.",
    copy: "Documented so the next person knows what happened.",
  },
]

export function WorkflowSection() {
  return (
    <Section
      id="workflow"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-5xl">
        <div className="divide-y divide-border border-y border-border">
          {workflowSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.04}>
              <article className="grid gap-3 py-5 sm:grid-cols-[72px_1fr] sm:gap-6 sm:py-6 lg:grid-cols-[72px_190px_1fr] lg:gap-8">
                <div className="flex items-baseline gap-3 lg:block">
                  <span className="font-mono text-sm text-muted-foreground">
                    {step.number}
                  </span>

                  <span
                    className="h-px w-5 bg-border lg:hidden"
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <p className="text-sm font-medium text-foreground">
                    {step.label}
                  </p>
                </div>

                <div className="sm:col-start-2 lg:col-start-auto">
                  <h3
                    className={[
                      "max-w-3xl font-semibold tracking-[-0.03em] text-foreground",
                      step.number === "03"
                        ? "text-2xl sm:text-3xl"
                        : "text-xl sm:text-2xl",
                    ].join(" ")}
                  >
                    {step.title}
                  </h3>

                  {step.copy && (
                    <p className="mt-2 max-w-2xl text-base leading-7 text-muted-foreground">
                      {step.copy}
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}