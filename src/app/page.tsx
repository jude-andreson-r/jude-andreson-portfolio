"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Navigation from "@/components/sections/Navigation";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Technology from "@/components/sections/Technology";
import Projects from "@/components/sections/Projects";
import Journey from "@/components/sections/Journey";
import LearningLab from "@/components/sections/LearningLab";
import Contact from "@/components/sections/Contact";
import ScrollProgress from "@/components/ui-portfolio/ScrollProgress";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { useActiveSection } from "@/hooks/useActiveSection";

// Three.js AI Core must be client-only (no SSR)
const AICoreBackground = dynamic(
  () => import("@/components/three/AICoreBackground"),
  { ssr: false }
);

export default function Home() {
  const { scrollProgress, reducedMotion, scrollToSection } = useSmoothScroll();
  const activeSection = useActiveSection();

  // Smoothly transform scroll progress (0..1) into an "intensity" value (0..1)
  // used by the AI Core to modulate ring speed / glow / camera.
  const [intensity, setIntensity] = useState(0);
  useEffect(() => {
    // ease the intensity
    const id = requestAnimationFrame(() => setIntensity(scrollProgress));
    return () => cancelAnimationFrame(id);
  }, [scrollProgress]);

  return (
    <>
      {/* Skip link for keyboard / screen reader users */}
      <a href="#home" className="skip-link">
        Skip to content
      </a>

      <main className="relative w-full min-h-screen bg-[#04060a] text-white overflow-x-hidden">
        {/* Persistent AI Core background — covers entire portfolio */}
        <AICoreBackground scrollIntensity={intensity} reducedMotion={reducedMotion} />

        {/* Scroll progress indicator */}
        <ScrollProgress progress={scrollProgress} />

        {/* Persistent navigation */}
        <Navigation onNavClick={scrollToSection} activeSection={activeSection} />

        {/* Sections — order matches the spec's narrative flow */}
        <Hero />
        <About scrollYProgress={scrollProgress} />
        <Technology />
        <Projects />
        <Journey />
        <LearningLab />
        <Contact />
      </main>
    </>
  );
}
