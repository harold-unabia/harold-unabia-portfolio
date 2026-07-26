import { Reveal } from "@/components/motion/reveal"
import { Container } from "@/components/shared/container"

const metrics = [
  {
    value: "4+",
    label: "years of administrative experience",
  },
  {
    value: "150+",
    label: "employee records maintained",
  },
  {
    value: "30+",
    label: "hires supported annually",
  },
  {
    value: "100%",
    label: "HR data accuracy at Landlite",
  },
]

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-border bg-background"
    >
      <Container className="py-14 sm:py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <div className="max-w-xl">
              <p className="text-sm font-medium uppercase tracking-[0.12em] text-primary">
                About
              </p>

              <h2 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-[3.75rem]">
                I keep operations moving — one detail at a time.
              </h2>
            </div>
          </Reveal>

          <div className="max-w-3xl">
            <Reveal delay={0.06}>
              <p className="text-xl leading-8 tracking-[-0.015em] text-foreground sm:text-2xl sm:leading-9">
                My work sits between transactions, documentation, and the people
                who rely on them—Finance, Supply Chain, Operations, vendors, and
                internal teams—using SAP S/4HANA, SAP Fiori, and the Vendor
                Portal.
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                I hold SO3 and CSP certifications, with experience in safety
                coordination, compliance documentation, and operational support.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4">
              {metrics.map((metric, index) => (
                <Reveal
                  key={metric.label}
                  delay={0.18 + index * 0.04}
                >
                  <div>
                    <p className="text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">
                      {metric.value}
                    </p>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {metric.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}