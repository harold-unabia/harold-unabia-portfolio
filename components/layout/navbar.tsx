"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { ThemeToggle } from "@/components/shared/theme-toggle";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  // Handle scroll for navbar background + active section
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = [
        "problems",
        "projects",
        "workflow",
        "experience",
        "certifications",
        "about",
        "contact",
      ];
      const activeOffset = 120;

      // Keep hero active near top
      if (window.scrollY < 200) {
        setActiveSection("home");
        return;
      }

      let currentSection = "";
      for (const id of sections) {
        const element = document.getElementById(id);
        if (!element) continue;

        if (element.getBoundingClientRect().top <= activeOffset) {
          currentSection = id;
        } else {
          break;
        }
      }

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isMobileMenuOpen]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 769 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isMobileMenuOpen]);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 96;
      const elementPosition =
        element.getBoundingClientRect().top + window.pageYOffset;
      setActiveSection(id);
      window.scrollTo({ top: elementPosition - offset, behavior: "smooth" });
    } else {
      window.location.href = id === "home" ? "/" : `/#${id}`;
    }
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
      toggleButtonRef.current?.focus();
    }
  };

  const isActive = (id: string) => activeSection === id;
  const focusVisibleClass =
    "focus:outline-none focus:ring-2 focus:ring-[#0D518C] focus:ring-offset-2 rounded-full";

  // Removed "Tools" from Navbar completely as requested
  const navLinks = [
    { href: "#problems", label: "Problems I Solve", id: "problems" },
    { href: "#projects", label: "Projects", id: "projects" },
    { href: "#workflow", label: "How I Work", id: "workflow" },
    { href: "#experience", label: "Experience", id: "experience" },
    { href: "#certifications", label: "Certifications", id: "certifications" },
    { href: "#about", label: "About", id: "about" },
  ];

  return (
    <header
      className="fixed top-3 sm:top-4 left-0 right-0 z-50 pointer-events-none px-4 sm:px-6 lg:px-0 flex justify-center"
      role="banner"
      aria-label="Site header"
    >
      <div
        className={`pointer-events-auto w-full scale-100 lg:scale-[0.9] lg:origin-top flex h-14 sm:h-16 items-center justify-between px-5 sm:px-8 rounded-full border transition-all duration-300 ${
          isScrolled
            ? "bg-white/70 dark:bg-[#0b111a]/75 border-white/80 dark:border-white/20 shadow-[0_12px_40px_rgba(15,23,32,0.1),0_1px_1px_rgba(255,255,255,0.9)_inset] dark:shadow-[0_12px_40px_rgba(0,0,0,0.5),0_1px_1px_rgba(255,255,255,0.12)_inset] backdrop-blur-2xl"
            : "bg-white/50 dark:bg-[#0b111a]/60 border-white/60 dark:border-white/15 shadow-[0_8px_32px_rgba(15,23,32,0.06),0_1px_1px_rgba(255,255,255,0.75)_inset] dark:shadow-[0_8px_32px_rgba(0,0,0,0.36),0_1px_1px_rgba(255,255,255,0.08)_inset] backdrop-blur-2xl"
        }`}
      >
        {/* Left: Brand */}
        <Link
          href="#home"
          className="text-sm sm:text-base font-semibold tracking-tight text-[#0F1720] dark:text-[#F0F4F8] hover:text-[#0D518C] dark:hover:text-[#41C0F2] transition-colors"
          onClick={(e) => scrollToSection(e, "home")}
          aria-current={activeSection === "home" ? "page" : undefined}
        >
          Harold J. Unabia
        </Link>

        {/* Center: Desktop Navigation */}
        <nav
          className="hidden md:flex items-center"
          aria-label="Primary navigation"
          role="navigation"
        >
          <ul className="flex items-center gap-6 lg:gap-8 list-none m-0 p-0" role="list">
            {navLinks.map((link) => (
              <li key={link.id} role="listitem">
                <Link
                  href={link.href}
                  className={`text-xs lg:text-sm font-medium transition-colors px-2 py-1 relative ${
                    isActive(link.id)
                      ? "text-[#0F1720] dark:text-[#F0F4F8] font-semibold"
                      : "text-[#5C6795] dark:text-[#94A3B8] hover:text-[#0F1720] dark:hover:text-[#F0F4F8]"
                  } ${focusVisibleClass}`}
                  onClick={(e) => scrollToSection(e, link.id)}
                  aria-current={isActive(link.id) ? "location" : undefined}
                >
                  {link.label}
                  {isActive(link.id) && (
                    <span
                      className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#0D518C] dark:bg-[#41C0F2] rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right: Theme Toggle + CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <ThemeToggle />

          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-[#0F1720] dark:bg-[#F0F4F8] px-4 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-sm font-medium text-white dark:text-[#0F1720] hover:bg-[#0D518C] dark:hover:bg-[#41C0F2] dark:hover:text-[#0F1720] transition-colors shadow-sm"
            onClick={(e) => scrollToSection(e, "contact")}
          >
            Let's Talk
          </Link>

          {/* Mobile Hamburger */}
          <button
            ref={toggleButtonRef}
            className="md:hidden flex h-9 w-9 items-center justify-center rounded-full border border-black/10 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.06] text-[#0F1720] dark:text-[#F0F4F8]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            type="button"
          >
            <span className="sr-only">Toggle Menu</span>
            <div className="w-4 h-3 flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-current transition-transform ${isMobileMenuOpen ? "rotate-45 translate-y-1.25" : ""}`} />
              <span className={`w-full h-0.5 bg-current transition-opacity ${isMobileMenuOpen ? "opacity-0" : ""}`} />
              <span className={`w-full h-0.5 bg-current transition-transform ${isMobileMenuOpen ? "-rotate-45 -translate-y-1.25" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          ref={mobileMenuRef}
          className="pointer-events-auto md:hidden absolute top-full left-4 right-4 mt-2 p-4 rounded-3xl border border-black/10 dark:border-white/15 bg-[#faf8f6]/95 dark:bg-[#0F1720]/95 backdrop-blur-2xl shadow-xl animate-in fade-in slide-in-from-top-2 duration-200"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <nav aria-label="Mobile navigation" role="navigation">
            <ul className="flex flex-col gap-2 list-none m-0 p-0" role="list">
              {navLinks.map((link) => (
                <li key={link.id} role="listitem">
                  <Link
                    href={link.href}
                    className={`block px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors ${
                      isActive(link.id)
                        ? "bg-[#0D518C]/10 text-[#0D518C] dark:bg-[#41C0F2]/15 dark:text-[#41C0F2] font-semibold"
                        : "text-[#0F1720] dark:text-[#F0F4F8] hover:bg-black/5 dark:hover:bg-white/5"
                    }`}
                    onClick={(e) => scrollToSection(e, link.id)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li role="listitem" className="pt-2 border-t border-black/10 dark:border-white/10 mt-1">
                <Link
                  href="#contact"
                  className="flex items-center justify-center w-full py-2.5 rounded-full bg-[#0F1720] dark:bg-[#F0F4F8] text-white dark:text-[#0F1720] font-medium text-sm"
                  onClick={(e) => scrollToSection(e, "contact")}
                >
                  Let's Talk
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
