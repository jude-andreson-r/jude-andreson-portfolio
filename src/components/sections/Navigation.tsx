"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { navItems } from "@/data/navigation";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

interface NavigationProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
}

export default function Navigation({ onNavClick, activeSection }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-700",
        scrolled
          ? "backdrop-blur-md bg-[#04060a]/65 border-b border-white/[0.04]"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <nav className="mx-auto max-w-7xl px-6 lg:px-10 h-16 flex items-center justify-between">
        {/* Logo / initials */}
        <button
          onClick={() => onNavClick("home")}
          className="group flex items-center gap-3"
          aria-label="Go to home"
        >
          <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#4aa8ff]/30 bg-[#4aa8ff]/[0.06] text-[#4aa8ff] font-display text-base tracking-wider ring-glow-blue transition-all duration-500 group-hover:border-[#4aa8ff]/60">
            {profile.initials}
            <span className="absolute inset-0 rounded-full bg-[#4aa8ff]/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </span>
          <span className="hidden sm:inline text-[11px] uppercase tracking-[0.32em] text-white/55 font-mono">
            AI Engineer
          </span>
        </button>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onNavClick(item.sectionId)}
                className={cn(
                  "relative px-3 py-2 text-[11px] uppercase tracking-[0.22em] font-mono transition-colors duration-300",
                  activeSection === item.sectionId
                    ? "text-white"
                    : "text-white/45 hover:text-white/85"
                )}
              >
                {item.label}
                {activeSection === item.sectionId && (
                  <motion.span
                    layoutId="nav-active-dot"
                    className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 h-[3px] w-[3px] rounded-full bg-[#4aa8ff] shadow-[0_0_8px_rgba(74,168,255,0.8)]"
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile status pill */}
        <div className="md:hidden flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-[10px] uppercase tracking-[0.22em] text-white/55 font-mono">
            Open to Work
          </span>
        </div>
      </nav>

      {/* Mobile status row visible only on scroll */}
      <AnimatePresence>
        {scrolled && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden border-t border-white/[0.04] bg-[#04060a]/85 backdrop-blur-md"
          >
            <ul className="px-6 py-4 flex flex-wrap gap-x-4 gap-y-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onNavClick(item.sectionId)}
                    className={cn(
                      "text-[10px] uppercase tracking-[0.22em] font-mono transition-colors",
                      activeSection === item.sectionId
                        ? "text-[#4aa8ff]"
                        : "text-white/45 hover:text-white/85"
                    )}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
