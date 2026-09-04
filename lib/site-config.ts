import type { NavItem, SocialLink } from "@/lib/types"

/**
 * Central source of truth for site-wide metadata, navigation, and links.
 * All content here is sourced directly from Harold J. Unabia's resume.
 * Sections and pages should read from here so the architecture stays consistent.
 */
export const siteConfig = {
  name: "Harold J. Unabia, CSP, SO3",
  shortName: "Harold J. Unabia",
  role: "Administrative Professional",
  title: "Harold J. Unabia — Administrative Professional",
  description:
    "Administrative professional with 4+ years of experience in SAP S/4HANA, SAP Fiori, procurement support, and business reporting.",
  url: "https://example.com",
  locale: "en_US",
  keywords: [
    "Administrative Professional",
    "SAP S/4HANA",
    "SAP Fiori",
    "Procurement Support",
    "Data Reporting",
    "Microsoft Excel",
  ],
  author: {
    name: "Harold J. Unabia",
    email: "unabiaharold@gmail.com",
  },
  location: "Manila, National Capital Region, Philippines",
  phone: "+639165513437",
  resumeUrl: "/Harold_Unabia_Resume.pdf",
  ogImage: "/og-image.png",
} as const

/**
 * Primary navigation used by the Navbar. Anchors map to on-page sections
 * for a single-page portfolio. The "Projects" section is not built yet — the
 * nav item is present per spec and scrolls/highlights gracefully once it exists.
 */
export const mainNav = [
  {
    title: "Home",
    href: "#home",
  },
  {
    title: "Problems I Solve",
    href: "#problems",
  },
  {
    title: "Projects",
    href: "#projects",
  },
  {
    title: "How I Work",
    href: "#workflow",
  },
  {
    title: "Experience",
    href: "#experience",
  },
  {
    title: "Tools",
    href: "#tools",
  },
  {
    title: "About",
    href: "#about",
  },
  {
    title: "Contact",
    href: "#contact",
  },
]

export const socialLinks: SocialLink[] = [
  { title: "LinkedIn", href: "https://linkedin.com/in/harold-unabia-846249249", icon: "linkedin" },
  { title: "Email", href: "mailto:unabiaharold@gmail.com", icon: "mail" },
]
