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
        "scroll-mt-20 py-16 lg:py-20",
        className
      )}
    >
      <Container>{children}</Container>
    </section>
  )
}