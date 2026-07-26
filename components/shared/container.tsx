import { cn } from "@/lib/utils"
import type { ComponentProps } from "react"

/**
 * Centered, max-width content wrapper with responsive horizontal padding.
 * Use around every section's inner content for consistent gutters.
 */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)} {...props} />
}
