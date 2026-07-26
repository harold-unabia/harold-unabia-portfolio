import type { LucideIcon } from "lucide-react"

/** A single navigation entry (top nav, footer, mobile menu). */
export interface NavItem {
  title: string
  href: string
  /** Marks external links so the UI can add target/rel + an icon. */
  external?: boolean
  disabled?: boolean
}

/** Social / contact link. `icon` is a key resolved to a Lucide icon in the UI. */
export interface SocialLink {
  title: string
  href: string
  icon: "linkedin" | "github" | "mail" | "twitter"
}

/** Generic skill entry for the Skills section. */
export interface Skill {
  name: string
  level?: number // 0-100
  category?: string
}

/** Work / consulting experience entry. */
export interface Experience {
  company: string
  role: string
  startDate: string
  endDate?: string
  location?: string
  summary: string
  highlights?: string[]
}

/** Portfolio project / case study entry. */
export interface Project {
  title: string
  description: string
  tags: string[]
  href?: string
  image?: string
}

/** Certification / credential entry. */
export interface Certification {
  name: string
  issuer: string
  date: string
  credentialUrl?: string
}

/** Props shared by section wrappers for consistent layout + anchors. */
export interface SectionProps {
  id: string
  className?: string
  children: React.ReactNode
}

export type { LucideIcon }
