import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/shared/container";

const experiences = [
  {
    role: "Administrative Assistant",
    company: "McDonald's Philippines",
    period: "Oct 2021 – Present",
    details: [
      "Process PR, PO, MIGO, and BOG through SAP S/4HANA and SAP Fiori.",
      "Handle vendor billing through the Vendor Portal.",
      "Coordinate with Finance, Supply Chain, and Operations.",
      "Prepare recurring reports and compliance documentation.",
    ],
  },
  {
    role: "Human Resources Assistant",
    company: "Landlite Philippines Corporation",
    period: "Jun 2019 – Jul 2021",
    details: [
      "Maintained 150+ employee records with 100% accuracy.",
      "Generated Excel reports, improving response time by 20%.",
      "Coordinated recruitment and onboarding for 30+ hires annually.",
      "Streamlined HR data processing by 25%.",
    ],
  },
];

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-border bg-background"
    >
      <Container className="py-16 sm:py-20 lg:py-24">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-4xl">
            Experience
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {experiences.map((experience, index) => (
            <Reveal
              key={`${experience.role}-${experience.company}`}
              delay={index * 0.08}
            >
              <article>
                <h3 className="text-2xl font-semibold tracking-[-0.03em] text-foreground">
                  {experience.role}
                </h3>

                <p className="mt-1 text-base text-muted-foreground">
                  {experience.company} · {experience.period}
                </p>

                <div className="mt-6 space-y-3">
                  {experience.details.map((detail) => (
                    <p
                      key={detail}
                      className="text-base leading-7 text-muted-foreground"
                    >
                      {detail}
                    </p>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}

          <Reveal delay={0.16}>
            <article className="lg:col-span-2 border-t border-border pt-8">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Certifications
              </p>

              <p className="mt-2 text-xl tracking-[-0.025em] text-foreground">
                Safety Officer Level 3 (SO3) · Certified Security Professional (CSP)
              </p>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}