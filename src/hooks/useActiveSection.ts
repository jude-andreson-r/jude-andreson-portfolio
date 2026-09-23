"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/data/navigation";

/**
 * Tracks which section is currently in view.
 * Used by the Navigation component to highlight the active nav item.
 */
export function useActiveSection() {
  const [active, setActive] = useState<string>(navItems[0]?.sectionId ?? "home");

  useEffect(() => {
    const sectionIds = navItems.map((n) => n.sectionId);
    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry closest to the top that is intersecting
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          setActive(visible[0].target.id);
        }
      },
      {
        // Trigger when section is roughly in the middle of viewport
        rootMargin: "-40% 0px -55% 0px",
        threshold: 0,
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return active;
}
