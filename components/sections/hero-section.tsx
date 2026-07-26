import { Download } from "lucide-react"
import Link from "next/link"

import { Reveal } from "@/components/motion/reveal"
import { Container } from "@/components/shared/container"
import { ProfilePhotoUploader } from "@/components/shared/profile-photo-uploader"
import { Button } from "@/components/ui/button"
import { siteConfig } from "@/lib/site-config"

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4.5rem)] items-center overflow-hidden border-b border-border"
    >
      <Container className="w-full py-6 sm:py-8 lg:py-10">
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14">
          {/* Left Column */}
          <div className="flex flex-col items-start text-left">
<Reveal>
  <div>
    <p className="text-sm font-medium text-muted-foreground">
      📍 Manila, Philippines
    </p>

    <h2 className="mt-5 text-4xl font-semibold tracking-[-0.045em] text-foreground sm:text-5xl lg:text-[3.5rem]">
      Harold J. Unabia
    </h2>

    <p className="mt-2 text-sm font-medium text-muted-foreground sm:text-base">
      CSP · SO3 · Administrative Professional
    </p>
  </div>
</Reveal>

<Reveal delay={0.06}>
  <h1 className="mt-8 max-w-[760px] text-balance text-5xl font-semibold leading-[0.94] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-[4.75rem]">
    The work does not stop inside SAP.
  </h1>
</Reveal>

<Reveal delay={0.12}>
  <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground sm:text-xl sm:leading-9">
    I keep procurement, reporting, and coordination
    <br className="hidden sm:block" />
    aligned across SAP workflows.
  </p>
</Reveal>

            <Reveal delay={0.18}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button
                  size="lg"
                  nativeButton={false}
                  render={<Link href="#experience" />}
                >
                  Experience
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  nativeButton={false}
                  render={<a href={siteConfig.resumeUrl} download />}
                >
                  <Download className="size-4" aria-hidden="true" />
                  Resume
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Right Column — same photo location */}
          <Reveal
            delay={0.12}
            direction="left"
            className="flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-[330px] sm:max-w-[360px]">
              <ProfilePhotoUploader
                alt={`${siteConfig.shortName}, ${siteConfig.role}`}
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}