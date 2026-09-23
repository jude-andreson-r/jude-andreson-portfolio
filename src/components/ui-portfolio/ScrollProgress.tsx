"use client";

import { motion } from "framer-motion";

/**
 * A thin scroll-progress bar fixed at the very top of the viewport.
 * Purely decorative — communicates "the experience is scroll-driven".
 */
export default function ScrollProgress({ progress }: { progress: number }) {
  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] pointer-events-none"
      style={{
        transformOrigin: "0% 50%",
        background: "linear-gradient(90deg, #4aa8ff 0%, #22d3ee 50%, #8b5cf6 100%)",
        boxShadow: "0 0 8px rgba(74,168,255,0.5)",
      }}
      initial={{ scaleX: 0 }}
      animate={{ scaleX: progress }}
      transition={{ ease: "linear" }}
    />
  );
}
