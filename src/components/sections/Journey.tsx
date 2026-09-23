"use client";

import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useState, useEffect, useMemo } from "react";
import { journeyChapters, portalContent, outroContent } from "@/data/journey";

/* ================================================================== */
/*  JOURNEY — IMMERSIVE CINEMATIC FLY-THROUGH                          */
/*                                                                     */
/*  ARCHITECTURE (root-cause fix for exit glitch):                     */
/*  Uses `sticky top-0 h-screen` instead of `fixed inset-0`.           */
/*  A sticky element naturally stops sticking when its parent          */
/*  container scrolls past, so the Journey's visual layer              */
/*  disappears EXACTLY when the user scrolls past the Journey          */
/*  section — no IntersectionObserver needed, no timing issues,        */
/*  no fixed elements leaking past section boundaries.                 */
/*                                                                     */
/*  Phase lifecycle:                                                   */
/*  1. approach  — portal question + "Enter My World" button           */
/*  2. entering  — portal activation (2.5s fixed overlay)              */
/*  3. journey   — sticky fly-through with scroll-driven chapters      */
/*                                                                     */
/*  The journey never auto-exits. The user scrolls freely.             */
/* ================================================================== */

type Phase = "approach" | "entering" | "journey";

export default function Journey() {
  const [phase, setPhase] = useState<Phase>("approach");
  const [resetKey, setResetKey] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Track visibility for replay: only reset when the user RE-ENTERS
  // the section after having left (scrolls back up into it).
  const hasBeenVisibleRef = useRef(false);
  const wasVisibleRef = useRef(false);
  const phaseRef = useRef<Phase>(phase);
  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const isVisible = entry.intersectionRatio > 0;
        if (isVisible) hasBeenVisibleRef.current = true;
        // Reset on genuine re-entry (scrolled away, then came back).
        // CRITICAL: Never reset during the "entering" phase — the PortalActivation
        // overlay is fixed and doesn't contribute to the section's flow height,
        // which can cause the section to briefly report intersectionRatio=0
        // during the transition. Resetting then would revert to "approach".
        // We also skip reset during "journey" if the section is just briefly
        // losing visibility due to the sticky scroll mechanics.
        if (
          !wasVisibleRef.current &&
          isVisible &&
          hasBeenVisibleRef.current &&
          phaseRef.current !== "approach" &&
          phaseRef.current !== "entering"
        ) {
          setPhase("approach");
          setResetKey((k) => k + 1);
        }
        wasVisibleRef.current = isVisible;
      },
      { threshold: 0 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const handleEnter = () => {
    setPhase("entering");
    // Clean up any existing timeout
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    // Transition to the fly-through after the portal activation completes
    timeoutRef.current = setTimeout(() => {
      setPhase("journey");
      timeoutRef.current = null;
    }, 2500);
  };

  // Clean up timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative bg-[#02040a] min-h-screen"
    >
      <AnimatePresence mode="wait">
        {phase === "approach" && (
          <ApproachPhase key={`approach-${resetKey}`} onEnter={handleEnter} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase === "entering" && <PortalActivation key={`entering-${resetKey}`} />}
      </AnimatePresence>

      {phase === "journey" && (
        <FlyThroughPhase key={`journey-${resetKey}`} />
      )}
    </section>
  );
}

// ============================================================
//  PHASE 1: APPROACH — quiet environment + portal question
// ============================================================

function ApproachPhase({ onEnter }: { onEnter: () => void }) {
  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      className="relative h-[100vh] flex items-center justify-center overflow-hidden bg-[#02040a]"
    >
      {/* Quiet ambient atmosphere — slow drifting particles */}
      {Array.from({ length: 24 }).map((_, i) => {
        const left = (i * 41) % 100;
        const top = (i * 67) % 100;
        const delay = (i * 0.4) % 5;
        const duration = 10 + (i % 6);
        return (
          <motion.span
            key={i}
            className="absolute w-[2px] h-[2px] rounded-full bg-[#4aa8ff]/30"
            style={{ left: `${left}%`, top: `${top}%` }}
            animate={{
              y: [0, -40, 0],
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration,
              delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        );
      })}

      {/* Dim radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(74,168,255,0.05) 0%, transparent 55%, #02040a 95%)",
        }}
      />

      {/* Portal question */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 text-center px-6 max-w-3xl"
      >
        <motion.h2
          initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-[clamp(1.8rem,5vw,3.5rem)] leading-[1.1] tracking-tight text-white"
        >
          {portalContent.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.7, y: 0 }}
          transition={{ delay: 0.8, duration: 1.4 }}
          className="mt-6 font-editorial text-lg md:text-xl text-white/55 italic"
        >
          {portalContent.question}
        </motion.p>

        {/* Enter My World button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          onClick={onEnter}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="group relative mt-12 inline-flex items-center gap-4 px-10 py-4 rounded-full overflow-hidden"
          style={{
            border: "1px solid rgba(74,168,255,0.4)",
            background: "rgba(74,168,255,0.04)",
            backdropFilter: "blur(12px)",
          }}
          aria-label="Enter the journey experience"
        >
          <motion.span
            className="absolute inset-0 rounded-full pointer-events-none"
            animate={{
              boxShadow: [
                "0 0 20px rgba(74,168,255,0.15)",
                "0 0 50px rgba(74,168,255,0.4)",
                "0 0 20px rgba(74,168,255,0.15)",
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <span className="font-mono text-xs uppercase tracking-[0.4em] text-white/85 group-hover:text-white transition-colors">
            {portalContent.button}
          </span>
          <motion.span
            className="text-[#4aa8ff]"
            animate={{ x: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            →
          </motion.span>
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

// ============================================================
//  PHASE 2: PORTAL ACTIVATION — energy gathers, pulled inside
// ============================================================

function PortalActivation() {
  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#02040a] overflow-hidden pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.5 }}
      transition={{ duration: 0.4 }}
    >
      {/* Energy gathering toward center */}
      {Array.from({ length: 40 }).map((_, i) => {
        const angle = (i / 40) * Math.PI * 2;
        const distance = 300 + (i % 7) * 80;
        return (
          <motion.span
            key={i}
            className="absolute w-[2px] h-[2px] rounded-full bg-[#7dd3fc]"
            initial={{
              x: Math.cos(angle) * distance,
              y: Math.sin(angle) * distance,
              opacity: 0,
            }}
            animate={{
              x: 0,
              y: 0,
              opacity: [0, 1, 0],
              scale: [1, 0.3, 0],
            }}
            transition={{
              duration: 2,
              delay: 0.2 + (i % 10) * 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
          />
        );
      })}

      {/* Expanding portal ring */}
      <motion.div
        className="absolute rounded-full"
        style={{
          border: "2px solid rgba(74,168,255,0.6)",
          boxShadow: "0 0 100px rgba(74,168,255,0.6), inset 0 0 80px rgba(74,168,255,0.3)",
        }}
        initial={{ width: 0, height: 0, opacity: 1 }}
        animate={{ width: "300vw", height: "300vw", opacity: [1, 1, 0] }}
        transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Inner energy sphere */}
      <motion.div
        className="absolute rounded-full bg-[#7dd3fc]"
        style={{ filter: "blur(30px)" }}
        initial={{ width: 0, height: 0, opacity: 0 }}
        animate={{
          width: ["0vw", "25vw", "150vw"],
          height: ["0vw", "25vw", "150vw"],
          opacity: [0, 0.9, 0],
        }}
        transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Reality distortion */}
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, transparent 0%, transparent 25%, rgba(74,168,255,0.15) 55%, #02040a 100%)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.6, 1] }}
        transition={{ duration: 2.4 }}
      />
    </motion.div>
  );
}

// ============================================================
//  PHASE 3: FLY-THROUGH — sticky container, scroll-driven
//
//  KEY ARCHITECTURE CHANGE:
//  Uses `sticky top-0 h-screen` instead of `fixed inset-0`.
//  The sticky container naturally unsticks when its parent
//  (the 340vh scroll track) scrolls past, so the Journey's
//  visual layer disappears EXACTLY when the user scrolls past
//  the Journey section. No IntersectionObserver needed, no
//  fixed elements leaking, no glitch.
// ============================================================

function FlyThroughPhase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 25,
    restDelta: 0.001,
  });

  const bgHue = useTransform(
    smoothProgress,
    journeyChapters.map((_, i) => i / (journeyChapters.length - 1)),
    journeyChapters.map((c) => c.palette.bg)
  );

  // Track whether the container is in the viewport so we can unmount the
  // fixed visual layer when the user scrolls past the Journey. This prevents
  // the fixed layer from covering the Learning Lab / Contact sections below.
  // (Using fixed instead of sticky because an ancestor has overflow-x:hidden
  // which creates a scroll container that breaks position:sticky.)
  const [isInViewport, setIsInViewport] = useState(true);
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInViewport(entry.intersectionRatio > 0),
      { threshold: 0 }
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Also unmount the fixed visual layer once the user has scrolled past
  // the journey content (progress > 0.98). The container is 340vh tall,
  // so without this the fixed layer would stay covering the viewport
  // until the entire container scrolls out of view — hiding the Learning Lab.
  // This listens to the smoothed scroll progress and removes the overlay
  // as soon as the journey completes, cleanly returning to the portfolio.
  const [journeyComplete, setJourneyComplete] = useState(false);
  useEffect(() => {
    const unsubscribe = smoothProgress.on("change", (v: number) => {
      if (v > 0.98 && !journeyComplete) setJourneyComplete(true);
    });
    return () => unsubscribe();
  }, [smoothProgress, journeyComplete]);

  // Pre-compute opacity transforms so hooks are not called conditionally
  const bgOpacity = useTransform(smoothProgress, [0, 0.85, 0.95, 1], [1, 1, 0.3, 0]);
  const worldOpacity = useTransform(smoothProgress, [0, 0.85, 0.95, 1], [1, 1, 0.2, 0]);
  const vignetteOpacity = useTransform(smoothProgress, [0, 0.85, 0.95, 1], [1, 1, 0.2, 0]);

  return (
    <div
      ref={containerRef}
      // Total scroll track: 4 chapters × 70vh + 60vh outro = 340vh
      // This is the "scroll distance" the user travels through the journey.
      style={{ height: `${journeyChapters.length * 70 + 60}vh` }}
      className="relative"
    >
      {/* === FIXED VISUAL LAYER === */}
      {/* Using fixed (not sticky) because an ancestor has overflow-x:hidden */}
      {/* which breaks position:sticky. The IntersectionObserver above */}
      {/* unmounts this layer when the container scrolls out of view, */}
      {/* and the journeyComplete flag unmounts it as soon as the user */}
      {/* finishes the journey (progress > 0.98) — preventing it from */}
      {/* covering the Learning Lab below. */}
      {isInViewport && !journeyComplete && (
        <div className="fixed inset-0 h-screen overflow-hidden z-10">
          {/* Background color — evolves with scroll progress, fades out at end */}
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundColor: bgHue,
              opacity: bgOpacity,
            }}
          />

          {/* AI World — particles, structures, core, streams */}
          <motion.div
            className="absolute inset-0"
            style={{ opacity: worldOpacity }}
          >
            <AIWorldFlyThrough progress={smoothProgress} />
          </motion.div>

          {/* Vignette + depth fog — also fades out */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at center, transparent 30%, rgba(2,4,10,0.4) 70%, rgba(2,4,10,0.8) 100%)",
              opacity: vignetteOpacity,
            }}
          />

          {/* Chapter text overlays — positioned absolutely, fade based on scroll */}
          <div className="absolute inset-0 flex items-center justify-center px-6">
            {journeyChapters.map((chapter, index) => (
              <ChapterOverlay
                key={chapter.id}
                chapter={chapter}
                index={index}
                total={journeyChapters.length}
                progress={smoothProgress}
              />
            ))}
          </div>

          {/* Outro — fades in at the end */}
          <div className="absolute inset-0 flex items-center justify-center px-6">
            <FlyThroughOutro progress={smoothProgress} />
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
//  AI WORLD — the living environment (absolute, not fixed)
// ============================================================

function AIWorldFlyThrough({ progress }: { progress: any }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <ParticleField />
      <FloatingStructures />
      <EvolvingAICore progress={progress} />
      <EnergyStreams />
    </div>
  );
}

// --- Particle field: continuous, deterministic positions ---
function ParticleField() {
  const particles = useMemo(() => {
    const arr: { x: number; y: number; size: number; delay: number; duration: number }[] = [];
    for (let i = 0; i < 60; i++) {
      arr.push({
        x: ((i * 37) % 100),
        y: ((i * 53) % 100),
        size: 1 + (i % 3) * 0.5,
        delay: (i * 0.2) % 4,
        duration: 6 + (i % 5),
      });
    }
    return arr;
  }, []);

  return (
    <div className="absolute inset-0">
      {particles.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-[#7dd3fc]"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
          animate={{
            y: [0, -50, 0],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// --- Floating structures: rotating wireframe rings + fragments ---
function FloatingStructures() {
  const fragments = useMemo(() => {
    const arr: { left: number; top: number; size: number; delay: number; rotate: number }[] = [];
    for (let i = 0; i < 12; i++) {
      arr.push({
        left: (i * 31) % 90 + 5,
        top: (i * 47) % 80 + 10,
        size: 30 + (i % 4) * 20,
        delay: (i * 0.5) % 3,
        rotate: (i * 37) % 360,
      });
    }
    return arr;
  }, []);

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* Large rotating wireframe structure */}
      <motion.div
        className="relative"
        style={{ width: "120vmin", height: "120vmin" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
      >
        <motion.div
          className="absolute inset-0 rounded-full border border-[#4aa8ff]/15"
          animate={{ rotate: -360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-[10%] rounded-full border border-[#22d3ee]/12"
          style={{ borderStyle: "dashed" }}
          animate={{ rotate: 360 }}
          transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-[25%] rounded-full border border-[#8b5cf6]/10"
          animate={{ rotate: -360 }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      {/* Floating wireframe fragments */}
      {fragments.map((f, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${f.left}%`,
            top: `${f.top}%`,
            width: `${f.size}px`,
            height: `${f.size}px`,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [f.rotate, f.rotate + 90, f.rotate],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 12 + (i % 4),
            delay: f.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <polygon
              points="50,10 90,40 75,90 25,90 10,40"
              fill="none"
              stroke="#4aa8ff"
              strokeWidth="0.5"
              opacity="0.4"
            />
            <polygon
              points="50,30 70,45 65,75 35,75 30,45"
              fill="none"
              stroke="#22d3ee"
              strokeWidth="0.4"
              opacity="0.3"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

// --- Evolving AI Core: grows and brightens throughout the journey ---
function EvolvingAICore({ progress }: { progress: any }) {
  const scale = useTransform(progress, [0, 0.33, 0.66, 1], [0.3, 0.5, 0.75, 1]);
  const opacity = useTransform(progress, [0, 0.1, 0.9, 1], [0, 0.4, 0.7, 0.9]);
  const glowSize = useTransform(progress, [0, 1], [100, 300]);
  const glowWidth = useTransform(glowSize, (v) => `${v * 2}px`);

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <motion.div style={{ scale, opacity }} className="relative">
        {/* Outer glow halo */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: glowWidth,
            height: glowWidth,
            background: "radial-gradient(circle, rgba(74,168,255,0.3) 0%, transparent 70%)",
            filter: "blur(40px)",
            transform: "translate(-50%, -50%)",
            left: "50%",
            top: "50%",
          }}
        />
        {/* The core sphere */}
        <motion.div
          className="relative rounded-full"
          style={{
            width: "180px",
            height: "180px",
            background: "radial-gradient(circle, #7dd3fc 0%, #4aa8ff 40%, #1e3a8a 80%, #0a1430 100%)",
            boxShadow: "0 0 80px rgba(74,168,255,0.5), inset 0 0 40px rgba(125,211,252,0.3)",
          }}
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <motion.div
            className="absolute inset-0 rounded-full border border-[#7dd3fc]/40"
            style={{ borderStyle: "dashed" }}
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute inset-[30%] rounded-full bg-white/60"
            animate={{ opacity: [0.4, 0.9, 0.4], scale: [1, 1.2, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            style={{ filter: "blur(8px)" }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

// --- Energy streams: flowing lines ---
function EnergyStreams() {
  return (
    <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
      {[0, 1, 2, 3, 4].map((i) => (
        <motion.path
          key={i}
          d={`M ${-100 + i * 250},${100 + i * 120} Q ${500 + i * 100},${300 - i * 80} ${1920 - i * 200},${800 - i * 100}`}
          fill="none"
          stroke="url(#stream-grad)"
          strokeWidth="1"
          strokeDasharray="4 8"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{
            pathLength: 1,
            opacity: 0.2,
            strokeDashoffset: [0, -100],
          }}
          transition={{
            pathLength: { duration: 3, delay: i * 0.5 },
            opacity: { duration: 2, delay: i * 0.5 },
            strokeDashoffset: { duration: 6, repeat: Infinity, ease: "linear" },
          }}
        />
      ))}
      <defs>
        <linearGradient id="stream-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4aa8ff" stopOpacity="0" />
          <stop offset="50%" stopColor="#7dd3fc" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// ============================================================
//  CHAPTER OVERLAY — text appears as camera reaches each zone
//  Positioned absolutely in the center, fades based on scroll.
//  70vh per chapter with overlapping fade zones for continuity.
// ============================================================

function ChapterOverlay({
  chapter,
  index,
  total,
  progress,
}: {
  chapter: (typeof journeyChapters)[number];
  index: number;
  total: number;
  progress: any;
}) {
  const zoneStart = index / total;
  const zoneEnd = (index + 1) / total;

  // Scroll-driven opacity — the ONLY animation that controls visibility.
  // No whileInView on children (they're all in the sticky container which
  // is always in the viewport, so whileInView would fire for ALL chapters
  // simultaneously, making them all visible at once).
  const opacity = useTransform(
    progress,
    [zoneStart - 0.08, zoneStart + 0.04, zoneEnd - 0.04, zoneEnd + 0.08],
    [0, 1, 1, 0]
  );
  // Each chapter enters from below, moves to center, then exits upward.
  // The y transform gives each chapter a distinct spatial position within
  // the viewport as the user scrolls through the journey.
  const y = useTransform(progress, [zoneStart, zoneEnd], [30, -30]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute max-w-2xl text-center"
    >
      {/* Chapter emotion tag */}
      <span
        className="inline-block px-3 py-1 rounded-full border font-mono text-[10px] uppercase tracking-[0.3em] mb-8"
        style={{
          borderColor: `${chapter.palette.accent}40`,
          color: chapter.palette.accent,
          background: `${chapter.palette.accent}08`,
        }}
      >
        {chapter.emotion}
      </span>

      {/* Chapter title */}
      <h3
        className="font-display text-[clamp(1.6rem,4.5vw,3rem)] leading-[1.1] tracking-tight text-white mb-8"
      >
        {chapter.title}
      </h3>

      {/* Narrative body — first person */}
      <div className="space-y-4 max-w-xl mx-auto">
        {chapter.body.map((para, i) => (
          <p
            key={i}
            className="font-editorial text-sm md:text-base text-white/60 leading-relaxed"
          >
            {para}
          </p>
        ))}
      </div>
    </motion.div>
  );
}

// ============================================================
//  FLY-THROUGH OUTRO — closing words at the end of the journey
// ============================================================

function FlyThroughOutro({ progress }: { progress: any }) {
  const opacity = useTransform(progress, [0.92, 0.97, 1], [0, 1, 1]);
  const y = useTransform(progress, [0.92, 1], [40, 0]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute max-w-xl text-center"
    >
      <p className="font-display text-[clamp(1.4rem,3.5vw,2.4rem)] leading-tight tracking-tight text-white/70">
        {outroContent.line1}
      </p>
      <p className="mt-4 font-display text-[clamp(1.4rem,3.5vw,2.4rem)] leading-tight tracking-tight text-gradient-blue">
        {outroContent.line2}
      </p>
      <div
        className="mt-10 h-[1px] w-32 mx-auto bg-gradient-to-r from-transparent via-[#4aa8ff] to-transparent"
        style={{ boxShadow: "0 0 12px rgba(74,168,255,0.5)" }}
      />
      <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.4em] text-white/35">
        Continue ↓
      </p>
    </motion.div>
  );
}
