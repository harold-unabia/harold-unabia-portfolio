import { cn } from "@/lib/utils"
import type { SectionProps } from "@/lib/types"
import { Container } from "@/components/shared/container"

export function Section({
  id,
  className,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-28 py-20 sm:py-24 lg:py-28",
        className
      )}
    >
      <Container>{children}</Container>
    </section>
  )
}
