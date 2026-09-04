"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className="h-9 w-9 rounded-full border border-black/10 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.06]"
        aria-hidden="true"
      />
    );
  }

  const isDark = resolvedTheme === "dark" || theme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="relative flex h-9 w-9 items-center justify-center rounded-full border border-black/10 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.06] text-[#0F1720] dark:text-[#F0F4F8] hover:bg-black/[0.08] dark:hover:bg-white/[0.12] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D518C]"
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-[#41C0F2] transition-transform duration-300 rotate-0 scale-100" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-[#0F1720] transition-transform duration-300 rotate-0 scale-100" aria-hidden="true" />
      )}
    </button>
  );
}
