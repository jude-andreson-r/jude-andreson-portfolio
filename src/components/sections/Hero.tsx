"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

// Spec: Hero is typography-only. No AI Core, no buttons, no images.
// Animations: black screen → nav fades in → name cinematic reveal → role → tagline → idle.

const containerVariants = {
  hidden: {},
  visible: (custom: number = 0) => ({
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.6 + custom,
    },
  }),
};

const lineVariants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  const nameLetters = profile.name.split("");

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col items-center justify-center px-6 lg:px-10 pt-20"
    >
      {/* Subtle background grid + radial gradient (no AI Core in Hero per spec) */}
      <div className="absolute inset-0 -z-5 pointer-events-none bg-grid opacity-[0.5]" />
      <div
        className="absolute inset-0 -z-5 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 60%, rgba(74,168,255,0.06) 0%, transparent 55%)",
        }}
      />

      {/* Hero content — name is the visual center, no decorative eyebrows or corner indicators */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center justify-center text-center max-w-5xl"
      >
        {/* NAME — largest element, letter-by-letter cinematic reveal */}
        <motion.h1
          variants={containerVariants}
          className="font-display text-[clamp(3.4rem,11vw,11rem)] leading-[0.95] tracking-[0.01em] text-white"
          aria-label={profile.name}
        >
          <span className="sr-only">{profile.name}</span>
          <span aria-hidden className="inline-flex flex-wrap justify-center">
            {nameLetters.map((letter, i) => (
              <motion.span
                key={`${letter}-${i}`}
                variants={{
                  hidden: { opacity: 0, y: 60, rotateX: -90 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    transition: {
                      duration: 1.0,
                      delay: i * 0.045,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  },
                }}
                className={letter === " " ? "inline-block w-[0.3em]" : "inline-block"}
                style={{ transformOrigin: "50% 100%" }}
              >
                {letter === " " ? "\u00A0" : letter}
              </motion.span>
            ))}
          </span>
        </motion.h1>

        {/* Role — slides upward and fades in after name */}
        <motion.p
          variants={lineVariants}
          className="mt-7 font-mono text-sm md:text-base uppercase tracking-[0.5em] text-[#4aa8ff] text-glow-blue"
        >
          {profile.role}
        </motion.p>

        {/* Tagline — fades in after a short delay */}
        <motion.p
          variants={lineVariants}
          className="mt-5 text-base md:text-lg text-white/55 font-editorial"
        >
          {profile.tagline}
        </motion.p>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.0, duration: 1.4 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/35">
          Scroll to Begin
        </span>
        <span className="relative block h-12 w-[1px] bg-gradient-to-b from-[#4aa8ff]/80 via-white/20 to-transparent overflow-hidden">
          <motion.span
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-[#4aa8ff] to-transparent"
          />
        </span>
      </motion.div>

      {/* Hero fade-out hint as user scrolls (handled by parent scroll progress) */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#04060a] to-transparent pointer-events-none" />
    </section>
  );
}
