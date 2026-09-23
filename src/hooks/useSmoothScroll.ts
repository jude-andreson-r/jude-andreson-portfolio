"use client";

import { useEffect, useRef, useState, useCallback, useSyncExternalStore } from "react";
import Lenis from "@studio-freight/lenis";

/**
 * Subscribe to prefers-reduced-motion changes via useSyncExternalStore.
 * This avoids calling setState synchronously inside an effect.
 */
function subscribePrefersReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getPrefersReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getPrefersReducedMotionServerSnapshot() {
  return false;
}

/**
 * Smooth scroll provider using Lenis.
 * Returns a normalized scroll progress (0..1) for the entire page,
 * used to drive the AI Core's scroll-reactive parameters.
 */
export function useSmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const reducedMotion = useSyncExternalStore(
    subscribePrefersReducedMotion,
    getPrefersReducedMotionSnapshot,
    getPrefersReducedMotionServerSnapshot
  );

  useEffect(() => {
    if (reducedMotion) {
      // Skip Lenis entirely when user prefers reduced motion
      const onScroll = () => {
        const max = document.body.scrollHeight - window.innerHeight;
        setScrollProgress(max > 0 ? window.scrollY / max : 0);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      return () => window.removeEventListener("scroll", onScroll);
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 1.2,
    });
    lenisRef.current = lenis;

    let frameId = 0;
    function raf(time: number) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }
    frameId = requestAnimationFrame(raf);

    const onScroll = () => {
      const max = document.body.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? window.scrollY / max : 0);
    };
    lenis.on("scroll", onScroll);
    // Initial read (deferred to next tick to avoid setState-in-effect warning)
    const initialId = requestAnimationFrame(onScroll);

    return () => {
      cancelAnimationFrame(frameId);
      cancelAnimationFrame(initialId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  /**
   * Smoothly scroll to a section id.
   */
  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -60, duration: 1.4 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return { scrollProgress, reducedMotion, scrollToSection };
}
