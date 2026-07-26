"use client"

import { Menu, X } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { Container } from "@/components/shared/container"
import { ThemeToggle } from "@/components/shared/theme-toggle"
import { Button } from "@/components/ui/button"
import { useActiveSection } from "@/hooks/use-active-section"
import { useScroll } from "@/hooks/use-scroll"
import { mainNav, siteConfig } from "@/lib/site-config"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [open, setOpen] = useState(false)
  const scrolled = useScroll()

  const sectionIds = mainNav.map((item) => item.href.slice(1))
  const activeId = useActiveSection(sectionIds)

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        scrolled
          ? "border-border/70 bg-background/90 backdrop-blur-md"
          : "border-border/50 bg-background",
      )}
    >
      <Container className="grid h-20 grid-cols-[1fr_auto_1fr] items-center gap-6">
        <Link
          href="#home"
          onClick={() => setOpen(false)}
          className="justify-self-start rounded-sm text-lg font-semibold tracking-[-0.03em] text-foreground transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          {siteConfig.shortName}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {mainNav.map((item) => {
            const sectionId = item.href.slice(1)
            const isActive = activeId === sectionId

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative py-2 text-sm font-medium transition-colors duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  "focus-visible:ring-offset-4 focus-visible:ring-offset-background",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.title}

                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 -bottom-1 mx-auto h-0.5 origin-center rounded-full bg-primary transition-transform duration-200",
                    isActive ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center justify-self-end gap-1">
          <ThemeToggle />

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((current) => !current)}
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </Button>
        </div>
      </Container>

      {open && (
        <div
          id="mobile-navigation"
          className="border-t border-border/70 bg-background md:hidden"
        >
          <Container className="flex flex-col py-3">
            {mainNav.map((item) => {
              const sectionId = item.href.slice(1)
              const isActive = activeId === sectionId

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative border-b border-border/50 px-1 py-4 text-base font-medium transition-colors last:border-b-0",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                    isActive
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.title}

                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1/2 h-6 w-0.5 -translate-y-1/2 rounded-full bg-primary"
                    />
                  )}
                </Link>
              )
            })}
          </Container>
        </div>
      )}
    </header>
  )
}