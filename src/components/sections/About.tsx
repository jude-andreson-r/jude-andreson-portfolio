"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

// Spec: About is a storytelling intro. Content revealed progressively through scrolling.
// Each paragraph appears as visitor scrolls. Previously revealed content stays visible.

interface AboutProps {
  scrollYProgress?: number; // 0..1 within this section
}

interface StoryLine {
  text: string;
  level: 1 | 2 | 3; // 1 = story question (large), 2 = conversation, 3 = body
  isParagraph?: boolean;
}

const storyLines: StoryLine[] = [
  { text: "Hey,", level: 2 },
  {
    text: "What if a simple idea could become an intelligent solution that makes a real difference?",
    level: 1,
  },
  {
    text: "What if intelligence wasn't something we were born with... but something we could build?",
    level: 1,
  },
  { text: "Who spends countless hours turning those questions into reality?", level: 1 },
  { text: "Well...", level: 2 },
  { text: "That's me.", level: 2 },
  { text: profile.about.intro, level: 3, isParagraph: true },
  ...profile.about.body.map((t) => ({ text: t, level: 3 as const, isParagraph: true })),
];

const levelStyles = {
  1: "text-[clamp(1.7rem,4vw,3rem)] md:text-[clamp(2rem,4.2vw,3.4rem)] font-editorial font-light leading-[1.25] text-white/90 tracking-tight",
  2: "text-[clamp(1.3rem,3vw,2rem)] font-editorial font-normal italic leading-[1.3] text-[#4aa8ff]/85",
  3: "text-base md:text-lg font-editorial leading-[1.85] text-white/55 max-w-[680px]",
};

export default function About({ scrollYProgress = 0 }: AboutProps) {
  return (
    <section
      id="about"
      className="relative min-h-[200vh] md:min-h-[220vh] flex flex-col items-center"
    >
      {/* Section anchor / heading */}
      <div className="sticky top-0 h-[100svh] flex items-center justify-center w-full px-6">
        <div className="absolute top-28 left-6 lg:left-10 font-mono text-[10px] uppercase tracking-[0.4em] text-white/30">
          01 — About
        </div>

        <div className="relative max-w-3xl w-full">
          {/* Render story lines. Each appears progressively based on scroll within section */}
          <div className="flex flex-col gap-6 md:gap-8 items-center text-center">
            {storyLines.slice(0, 3).map((line, i) => (
              <StoryLine key={i} line={line} index={i} total={storyLines.length} />
            ))}
          </div>
        </div>
      </div>

      {/* Second viewport — rest of the story */}
      <div className="min-h-[100svh] flex items-center justify-center px-6 py-16">
        <div className="max-w-3xl w-full flex flex-col gap-8 md:gap-10">
          {storyLines.slice(3).map((line, i) => (
            <StoryLine
              key={i + 3}
              line={line}
              index={i + 3}
              total={storyLines.length}
              alignLeft={line.isParagraph}
            />
          ))}
        </div>
      </div>

      {/* Transition cue — blue glow at the bottom (becomes the AI Core) */}
      <div className="relative h-[40vh] flex items-end justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.3 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-20% 0px -20% 0px" }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(74,168,255,0.35) 0%, rgba(74,168,255,0.08) 35%, transparent 70%)",
            filter: "blur(20px)",
          }}
        />
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 1.2 }}
          className="relative mb-20 font-mono text-[10px] uppercase tracking-[0.4em] text-[#4aa8ff]/70"
        >
          ↓ The journey continues
        </motion.span>
      </div>
    </section>
  );
}

function StoryLine({
  line,
  index,
  total,
  alignLeft = false,
}: {
  line: StoryLine;
  index: number;
  total: number;
  alignLeft?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-15% 0px -15% 0px" }}
      transition={{
        duration: 1.0,
        ease: [0.16, 1, 0.3, 1],
        delay: index === 0 ? 0.1 : 0,
      }}
      className={alignLeft ? "text-left" : "text-center"}
    >
      <p className={levelStyles[line.level]}>{line.text}</p>
    </motion.div>
  );
}
