"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo, useCallback, useEffect } from "react";
import { techRings, type Technology } from "@/data/skills";
import { projects } from "@/data/projects";

/* ================================================================== */
/*  TECHNOLOGY ECOSYSTEM — AI CORE INTERFACE                           */
/*                                                                     */
/*  Design (from reference analysis):                                  */
/*  - Compact central AI Core (~200px, visually important not enormous)*/
/*  - 4 category ARCS (not full rings) at 90° intervals                */
/*  - Skills appear OUTSIDE the arc when clicked, radially distributed */
/*  - Connection lines from core → each skill                          */
/*  - NO OVERLAPPING TEXT — proper angular spacing + collision guard   */
/*  - Only ONE category expanded at a time                             */
/*  - Skill details panel slides in from right                         */
/*                                                                     */
/*  SVG viewBox: 1000×1000, center (500,500)                          */
/* ================================================================== */

// --- Geometry constants ---
const CX = 500;
const CY = 500;
const CORE_RADIUS = 75;           // AI Core visual radius (compact)
const ARC_RADIUS = 200;           // Where category arcs live
const ARC_THICKNESS = 14;         // Arc stroke thickness
const ARC_INNER = ARC_RADIUS - ARC_THICKNESS / 2;
const ARC_OUTER = ARC_RADIUS + ARC_THICKNESS / 2;
const SKILL_RADIUS = 340;         // Where skill nodes appear (OUTSIDE arc)
const SKILL_LABEL_RADIUS = 395;   // Skill text labels (further out)

// Each category occupies a 72° arc with 18° gaps (4×72 + 4×18 = 360)
const ARC_SPAN_DEG = 72;
const ARC_GAP_DEG = 18;

// Category midpoint angles (degrees, 0=right, 90=down in SVG)
// AI=top, Programming=right, Development=bottom, Cloud & Data=left
const CATEGORY_ANGLES: Record<string, number> = {
  ai: -90,          // top
  programming: 0,   // right
  development: 90,  // bottom
  "cloud-data": 180, // left
};

// --- Geometry helpers ---
function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: round2(cx + r * Math.cos(rad)), y: round2(cy + r * Math.sin(rad)) };
}

/** SVG path for a donut-shaped arc segment. */
function arcPath(
  cx: number, cy: number, rInner: number, rOuter: number,
  startDeg: number, endDeg: number
): string {
  const so = polar(cx, cy, rOuter, startDeg);
  const eo = polar(cx, cy, rOuter, endDeg);
  const si = polar(cx, cy, rInner, endDeg);
  const ei = polar(cx, cy, rInner, startDeg);
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return [
    `M ${so.x} ${so.y}`,
    `A ${rOuter} ${rOuter} 0 ${large} 1 ${eo.x} ${eo.y}`,
    `L ${si.x} ${si.y}`,
    `A ${rInner} ${rInner} 0 ${large} 0 ${ei.x} ${ei.y}`,
    "Z",
  ].join(" ");
}

// --- Types ---
interface SkillNode {
  tech: Technology;
  ringColor: string;
  angle: number;       // degrees
  dotX: number;
  dotY: number;
  labelX: number;
  labelY: number;
  textAnchor: "start" | "middle" | "end";
}

interface SelectedTech {
  tech: Technology;
  ringColor: string;
  ringName: string;
}

// ============================================================
//  MAIN COMPONENT
// ============================================================

export default function Technology() {
  const [hoveredRingId, setHoveredRingId] = useState<string | null>(null);
  const [expandedRingId, setExpandedRingId] = useState<string | null>(null);
  const [selectedTech, setSelectedTech] = useState<SelectedTech | null>(null);
  // Track which skill is hovered (brightens its connection line)
  const [hoveredSkillName, setHoveredSkillName] = useState<string | null>(null);
  // One-shot AI Core pulse when a category is selected
  const [pulseKey, setPulseKey] = useState(0);

  // Compute skill node positions for the expanded ring.
  // Skills are distributed evenly WITHIN the parent's angular sector,
  // positioned OUTSIDE the arc radius — never behind/inside it.
  // Labels are staggered at two different radii to prevent horizontal
  // overlap when many skills are in one category.
  const expandedNodes: SkillNode[] = useMemo(() => {
    if (!expandedRingId) return [];
    const ring = techRings.find((r) => r.id === expandedRingId);
    if (!ring) return [];
    const midAngle = CATEGORY_ANGLES[ring.id] ?? 0;
    // Skills occupy a wider sector (120° vs 72° arc) to give labels enough
    // room. Adjacent categories are dimmed, so extending into the gap is OK.
    const skillSectorDeg = 120;
    const sectorStart = midAngle - skillSectorDeg / 2;
    const count = ring.technologies.length;

    return ring.technologies.map((tech, i) => {
      // Even angular distribution within the sector
      const angle = sectorStart + ((i + 0.5) / count) * skillSectorDeg;
      const dotPos = polar(CX, CY, SKILL_RADIUS, angle);
      // Stagger labels at two radii: even-indexed closer, odd-indexed further.
      // With 120° sector + staggering, this gives enough room for 6+ labels.
      const labelR = SKILL_LABEL_RADIUS + (i % 2 === 1 ? 35 : 0);
      const labelPos = polar(CX, CY, labelR, angle);
      // Determine text-anchor based on angular position
      const cosA = Math.cos((angle * Math.PI) / 180);
      let textAnchor: "start" | "middle" | "end" = "middle";
      if (cosA > 0.3) textAnchor = "start";
      else if (cosA < -0.3) textAnchor = "end";
      return {
        tech,
        ringColor: ring.color,
        angle,
        dotX: dotPos.x,
        dotY: dotPos.y,
        labelX: labelPos.x,
        labelY: labelPos.y,
        textAnchor,
      };
    });
  }, [expandedRingId]);

  const handleRingClick = useCallback((ringId: string) => {
    setExpandedRingId((prev) => {
      if (prev === ringId) return null;
      setPulseKey((k) => k + 1);
      return ringId;
    });
    setSelectedTech(null);
  }, []);

  // ESC key closes everything
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedTech(null);
        setExpandedRingId(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section
      id="technology"
      className="relative min-h-screen py-28 px-6 lg:px-10 overflow-hidden"
    >
      {/* Localized darker overlay so the ecosystem dominates */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(4,6,10,0.7) 0%, rgba(4,6,10,0.92) 70%)",
        }}
      />

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mb-12 text-center"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">
          02 — Technology
        </span>
        <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,5rem)] leading-tight tracking-tight text-white">
          The Technology Behind <br className="hidden sm:inline" />
          <span className="text-gradient-blue">My Work</span>
        </h2>
        <p className="mt-6 max-w-xl mx-auto font-editorial text-white/55 text-base md:text-lg">
          Every technology originates from the AI Core. Hover a segment to feel
          it pulse. Click to explore.
        </p>
      </motion.div>

      {/* The ecosystem — SVG, responsive square */}
      <div className="relative z-10 mx-auto w-full max-w-[min(92vw,820px)] aspect-square">
        <svg
          viewBox="0 0 1000 1000"
          className="w-full h-full"
          role="img"
          aria-label="AI Core technology ecosystem — four category arcs around a central AI Core"
          style={{ overflow: "visible" }}
        >
          <defs>
            {/* AI Core gradient */}
            <radialGradient id="tech-core-grad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7dd3fc" stopOpacity="1" />
              <stop offset="30%" stopColor="#4aa8ff" stopOpacity="0.95" />
              <stop offset="65%" stopColor="#1e3a8a" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#0a1430" stopOpacity="0.7" />
            </radialGradient>
            <radialGradient id="tech-core-halo" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#4aa8ff" stopOpacity="0.4" />
              <stop offset="45%" stopColor="#4aa8ff" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#4aa8ff" stopOpacity="0" />
            </radialGradient>

            {/* Per-category arc gradients */}
            {techRings.map((ring) => (
              <linearGradient
                key={ring.id}
                id={`tech-arc-${ring.id}`}
                x1="0%" y1="0%" x2="100%" y2="100%"
              >
                <stop offset="0%" stopColor={ring.color} stopOpacity="0.95" />
                <stop offset="50%" stopColor={ring.color} stopOpacity="0.55" />
                <stop offset="100%" stopColor={ring.color} stopOpacity="0.95" />
              </linearGradient>
            ))}

            {/* Glow filters */}
            <filter id="tech-core-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="10" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="tech-arc-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="tech-node-glow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* === Layer 1: AI Core outer halo === */}
          <motion.circle
            cx={CX} cy={CY} r={160}
            fill="url(#tech-core-halo)"
            initial={{ opacity: 0.4 }}
            animate={{
              opacity: hoveredRingId || expandedRingId ? [0.5, 0.8, 0.5] : [0.35, 0.6, 0.35],
              scale: hoveredRingId || expandedRingId ? [1, 1.04, 1] : [1, 1.02, 1],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: `${CX}px ${CY}px` }}
          />

          {/* === Layer 2: Category arcs (4 segments) === */}
          {techRings.map((ring) => {
            const midAngle = CATEGORY_ANGLES[ring.id] ?? 0;
            const startAngle = midAngle - ARC_SPAN_DEG / 2;
            const endAngle = midAngle + ARC_SPAN_DEG / 2;
            const isHovered = hoveredRingId === ring.id;
            const isExpanded = expandedRingId === ring.id;
            const isDimmed = expandedRingId !== null && expandedRingId !== ring.id;
            return (
              <CategoryArc
                key={ring.id}
                ring={ring}
                startAngle={startAngle}
                endAngle={endAngle}
                midAngle={midAngle}
                isHovered={isHovered}
                isExpanded={isExpanded}
                isDimmed={isDimmed}
                onHover={() => setHoveredRingId(ring.id)}
                onLeave={() => setHoveredRingId(null)}
                onClick={() => handleRingClick(ring.id)}
              />
            );
          })}

          {/* === Layer 3: Energy pulse from core to hovered category === */}
          <AnimatePresence>
            {hoveredRingId && (
              <EnergyPulse
                key={`pulse-${hoveredRingId}`}
                color={techRings.find((r) => r.id === hoveredRingId)?.color ?? "#4aa8ff"}
              />
            )}
          </AnimatePresence>

          {/* === Layer 4: Connection lines (core → skill) for expanded ring === */}
          {expandedRingId &&
            expandedNodes.map((node, i) => (
              <ConnectionLine
                key={`line-${node.tech.name}`}
                fromX={CX}
                fromY={CY}
                toX={node.dotX}
                toY={node.dotY}
                color={node.ringColor}
                index={i}
                isHighlighted={
                  hoveredSkillName === node.tech.name ||
                  selectedTech?.tech.name === node.tech.name
                }
              />
            ))}

          {/* === Layer 5: Skill nodes (only for expanded ring) === */}
          <AnimatePresence mode="popLayout">
            {expandedNodes.map((node, i) => (
              <SkillNodeSVG
                key={`skill-${node.tech.name}`}
                node={node}
                index={i}
                isSelected={selectedTech?.tech.name === node.tech.name}
                isHovered={hoveredSkillName === node.tech.name}
                onHover={(name: string | null) => setHoveredSkillName(name)}
                onClick={() =>
                  setSelectedTech({
                    tech: node.tech,
                    ringColor: node.ringColor,
                    ringName:
                      techRings.find((r) => r.id === expandedRingId)?.name ?? "",
                  })
                }
              />
            ))}
          </AnimatePresence>

          {/* === Layer 6: AI Core main visual (on top, always visible) === */}
          <AICoreVisual
            isActive={hoveredRingId !== null || expandedRingId !== null}
            isCategorySelected={expandedRingId !== null}
            pulseKey={pulseKey}
          />
        </svg>
      </div>

      {/* Helper caption */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 1.0 }}
        className="relative z-10 mt-10 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-white/30"
      >
        {expandedRingId
          ? "Click another segment to switch · Press ESC to collapse"
          : "Hover a segment to feel the AI Core pulse · Click to expand"}
      </motion.p>

      {/* Tech details panel — fixed width, smooth slide+fade */}
      <AnimatePresence mode="wait">
        {selectedTech && (
          <TechDetailsPanel
            key={selectedTech.tech.name}
            tech={selectedTech.tech}
            ringColor={selectedTech.ringColor}
            ringName={selectedTech.ringName}
            onClose={() => setSelectedTech(null)}
          />
        )}
      </AnimatePresence>

      {/* Click-outside catcher */}
      {selectedTech && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setSelectedTech(null)}
          aria-hidden
        />
      )}
    </section>
  );
}

// ============================================================
//  AI CORE VISUAL — compact, glowing, animated centerpiece
// ============================================================

function AICoreVisual({
  isActive,
  isCategorySelected,
  pulseKey,
}: {
  isActive: boolean;
  isCategorySelected: boolean;
  pulseKey: number;
}) {
  return (
    <g>
      {/* One-shot ripple when a category is selected */}
      <AnimatePresence>
        {pulseKey > 0 && (
          <motion.circle
            key={`ripple-${pulseKey}`}
            cx={CX} cy={CY}
            r={CORE_RADIUS}
            fill="none"
            stroke="#7dd3fc"
            strokeWidth="2"
            initial={{ opacity: 0.8, scale: 1 }}
            animate={{ opacity: 0, scale: 2.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: `${CX}px ${CY}px` }}
          />
        )}
      </AnimatePresence>

      {/* One-shot energy pulse */}
      <AnimatePresence>
        {pulseKey > 0 && (
          <motion.circle
            key={`pulse-${pulseKey}`}
            cx={CX} cy={CY}
            r={CORE_RADIUS}
            fill="#7dd3fc"
            initial={{ opacity: 0.4, scale: 0.9 }}
            animate={{ opacity: 0, scale: 1.15 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: `${CX}px ${CY}px`, pointerEvents: "none" }}
            filter="url(#tech-core-glow)"
          />
        )}
      </AnimatePresence>

      {/* Outer rotating dashed ring */}
      <motion.circle
        cx={CX} cy={CY}
        r={120}
        fill="none"
        stroke="#4aa8ff"
        strokeWidth="1"
        strokeDasharray="2 8"
        initial={{ opacity: 0.4 }}
        animate={{
          rotate: 360,
          opacity: isCategorySelected ? 0.6 : 0.4,
        }}
        transition={{
          rotate: { duration: 60, repeat: Infinity, ease: "linear" },
          opacity: { duration: 0.6 },
        }}
        style={{ transformOrigin: `${CX}px ${CY}px` }}
      />

      {/* Inner rotating dashed ring (counter direction) */}
      <motion.circle
        cx={CX} cy={CY}
        r={105}
        fill="none"
        stroke="#22d3ee"
        strokeWidth="1.2"
        strokeDasharray="24 8 4 8"
        initial={{ opacity: 0.5 }}
        animate={{
          rotate: -360,
          opacity: isCategorySelected ? 0.7 : 0.5,
        }}
        transition={{
          rotate: { duration: 45, repeat: Infinity, ease: "linear" },
          opacity: { duration: 0.6 },
        }}
        style={{ transformOrigin: `${CX}px ${CY}px` }}
      />

      {/* Main energy sphere — compact */}
      <motion.circle
        cx={CX} cy={CY}
        r={CORE_RADIUS}
        fill="url(#tech-core-grad)"
        filter="url(#tech-core-glow)"
        animate={{
          scale: isCategorySelected ? [1, 1.04, 1] : [1, 1.025, 1],
        }}
        transition={{ duration: isCategorySelected ? 2.8 : 3.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: `${CX}px ${CY}px` }}
      />

      {/* Internal neural network (rotating) */}
      <motion.g
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: `${CX}px ${CY}px` }}
        opacity="0.4"
      >
        {Array.from({ length: 6 }).map((_, i) => {
          const angle = (i / 6) * Math.PI * 2;
          const r = 48;
          return (
            <circle
              key={`node-${i}`}
              cx={CX + r * Math.cos(angle)}
              cy={CY + r * Math.sin(angle)}
              r="2"
              fill="#7dd3fc"
            />
          );
        })}
        {Array.from({ length: 6 }).map((_, i) => {
          const a1 = (i / 6) * Math.PI * 2;
          const a2 = ((i + 2) / 6) * Math.PI * 2;
          const r = 48;
          return (
            <line
              key={`link-${i}`}
              x1={CX + r * Math.cos(a1)}
              y1={CY + r * Math.sin(a1)}
              x2={CX + r * Math.cos(a2)}
              y2={CY + r * Math.sin(a2)}
              stroke="#4aa8ff"
              strokeWidth="0.4"
              opacity="0.5"
            />
          );
        })}
      </motion.g>

      {/* Pulsing inner energy sphere */}
      <motion.circle
        cx={CX} cy={CY}
        r={28}
        fill="#7dd3fc"
        filter="url(#tech-core-glow)"
        animate={{
          scale: isCategorySelected ? [1, 1.2, 1] : [1, 1.15, 1],
          opacity: isCategorySelected ? [0.85, 1, 0.85] : [0.7, 0.95, 0.7],
        }}
        transition={{
          duration: isActive ? 1.8 : 2.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: `${CX}px ${CY}px` }}
      />

      {/* Bright center spot */}
      <motion.circle
        cx={CX} cy={CY}
        r={10}
        fill="#ffffff"
        animate={{ opacity: [0.85, 1, 0.85], scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: `${CX}px ${CY}px` }}
      />

      {/* "AI CORE" label */}
      <text
        x={CX}
        y={CY + CORE_RADIUS + 22}
        textAnchor="middle"
        fill="#4aa8ff"
        fontSize="10"
        letterSpacing="5"
        fontFamily="monospace"
        opacity="0.6"
      >
        AI CORE
      </text>
    </g>
  );
}

// ============================================================
//  CATEGORY ARC — single arc segment with icon + label
// ============================================================

interface CategoryArcProps {
  ring: (typeof techRings)[number];
  startAngle: number;
  endAngle: number;
  midAngle: number;
  isHovered: boolean;
  isExpanded: boolean;
  isDimmed: boolean;
  onHover: () => void;
  onLeave: () => void;
  onClick: () => void;
}

function CategoryArc({
  ring, startAngle, endAngle, midAngle,
  isHovered, isExpanded, isDimmed,
  onHover, onLeave, onClick,
}: CategoryArcProps) {
  const path = arcPath(CX, CY, ARC_INNER, ARC_OUTER, startAngle, endAngle);
  const iconPos = polar(CX, CY, ARC_RADIUS, midAngle);
  const labelPos = polar(CX, CY, ARC_OUTER + 14, midAngle);

  const cosA = Math.cos((midAngle * Math.PI) / 180);
  const sinA = Math.sin((midAngle * Math.PI) / 180);
  let textAnchor: "start" | "middle" | "end" = "middle";
  if (cosA > 0.25) textAnchor = "start";
  else if (cosA < -0.25) textAnchor = "end";
  let dominantBaseline: "auto" | "middle" | "hanging" = "middle";
  if (sinA > 0.4) dominantBaseline = "hanging";
  else if (sinA < -0.4) dominantBaseline = "auto";

  const isActive = isHovered || isExpanded;

  return (
    <g
      style={{ cursor: "pointer" }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
    >
      {/* Invisible hit area */}
      <path d={path} fill="transparent" stroke="transparent" strokeWidth="32" style={{ pointerEvents: "all" }} />

      {/* Visible arc segment */}
      <motion.path
        d={path}
        fill={`url(#tech-arc-${ring.id})`}
        stroke={ring.color}
        strokeWidth={isActive ? 1.5 : 0.8}
        filter={isActive ? "url(#tech-arc-glow)" : undefined}
        initial={{ opacity: 0.55 }}
        animate={{ opacity: isDimmed ? 0.35 : isActive ? 1 : 0.55 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ pointerEvents: "none" }}
      />

      {/* Subtle rotating dashed overlay */}
      <motion.circle
        cx={CX} cy={CY} r={ARC_RADIUS}
        fill="none"
        stroke={ring.color}
        strokeWidth="0.5"
        strokeDasharray="2 10"
        opacity={isDimmed ? 0.12 : isActive ? 0.45 : 0.22}
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: `${CX}px ${CY}px`, pointerEvents: "none" }}
      />

      {/* Icon at arc midpoint */}
      <motion.g
        initial={{ opacity: 0.85 }}
        animate={{ opacity: isDimmed ? 0.4 : 1, scale: isActive ? 1.08 : 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: `${iconPos.x}px ${iconPos.y}px`, pointerEvents: "none" }}
      >
        <circle cx={iconPos.x} cy={iconPos.y} r="13" fill="#04060a" stroke={ring.color} strokeWidth={isActive ? 1.5 : 1} opacity="0.95" />
        <CategoryIcon type={ring.id} color={ring.color} cx={iconPos.x} cy={iconPos.y} />
      </motion.g>

      {/* Category label */}
      <motion.text
        x={labelPos.x} y={labelPos.y}
        textAnchor={textAnchor}
        dominantBaseline={dominantBaseline}
        fill={isActive ? "#ffffff" : "rgba(255,255,255,0.7)"}
        fontSize="10"
        letterSpacing="2.5"
        fontFamily="monospace"
        fontWeight={isActive ? "600" : "400"}
        initial={{ opacity: 0.7 }}
        animate={{ opacity: isDimmed ? 0.35 : 1 }}
        transition={{ duration: 0.4 }}
        style={{ pointerEvents: "none" }}
      >
        {ring.name.toUpperCase()}
      </motion.text>

      {/* "Click to expand" hint */}
      <AnimatePresence>
        {isHovered && !isExpanded && (
          <motion.text
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            x={labelPos.x}
            y={labelPos.y + (sinA > 0.4 ? 14 : sinA < -0.4 ? -14 : 0)}
            dx={cosA > 0.4 ? 6 : cosA < -0.4 ? -6 : 0}
            textAnchor={textAnchor}
            fill={ring.color}
            fontSize="7"
            letterSpacing="3"
            fontFamily="monospace"
            style={{ pointerEvents: "none" }}
          >
            CLICK TO EXPAND
          </motion.text>
        )}
      </AnimatePresence>
    </g>
  );
}

// ============================================================
//  CATEGORY ICON — simple SVG line-art per category
// ============================================================

function CategoryIcon({ type, color, cx, cy }: { type: string; color: string; cx: number; cy: number }) {
  const p = { transform: `translate(${cx}, ${cy})`, fill: "none" as const, stroke: color, strokeWidth: 1.2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (type) {
    case "ai":
      return (
        <g {...p}>
          <circle r="1.5" fill={color} stroke="none" />
          <circle cx="-5" cy="-3" r="1.2" fill={color} stroke="none" opacity="0.8" />
          <circle cx="5" cy="-3" r="1.2" fill={color} stroke="none" opacity="0.8" />
          <circle cx="-5" cy="3" r="1.2" fill={color} stroke="none" opacity="0.8" />
          <circle cx="5" cy="3" r="1.2" fill={color} stroke="none" opacity="0.8" />
          <line x1="0" y1="0" x2="-5" y2="-3" />
          <line x1="0" y1="0" x2="5" y2="-3" />
          <line x1="0" y1="0" x2="-5" y2="3" />
          <line x1="0" y1="0" x2="5" y2="3" />
        </g>
      );
    case "programming":
      return (
        <g {...p}>
          <polyline points="-3,-3 -6,0 -3,3" />
          <polyline points="3,-3 6,0 3,3" />
        </g>
      );
    case "development":
      return (
        <g {...p}>
          <polygon points="0,-5 -6,-2 0,1 6,-2" />
          <polyline points="-6,1 0,4 6,1" opacity="0.6" />
        </g>
      );
    case "cloud-data":
      return (
        <g {...p}>
          <path d="M -5,2 a 2.5,2.5 0 0 1 1,-4.5 a 3.5,3.5 0 0 1 6.5,0.5 a 2,2 0 0 1 0.5,4 z" />
        </g>
      );
    default:
      return null;
  }
}

// ============================================================
//  ENERGY PULSE — radiates from core when hovering a category
// ============================================================

function EnergyPulse({ color }: { color: string }) {
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <motion.circle
          key={i}
          cx={CX} cy={CY}
          r={CORE_RADIUS}
          fill="none"
          stroke={color}
          strokeWidth="1.2"
          initial={{ opacity: 0, scale: 1 }}
          animate={{
            opacity: [0, 0.5, 0],
            scale: [1, ARC_INNER / CORE_RADIUS, ARC_INNER / CORE_RADIUS],
          }}
          transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.5, ease: "easeOut" }}
          style={{ transformOrigin: `${CX}px ${CY}px` }}
        />
      ))}
    </g>
  );
}

// ============================================================
//  CONNECTION LINE — from core to skill (draws smoothly)
// ============================================================

function ConnectionLine({
  fromX, fromY, toX, toY, color, index, isHighlighted,
}: {
  fromX: number; fromY: number; toX: number; toY: number;
  color: string; index: number; isHighlighted: boolean;
}) {
  return (
    <motion.line
      x1={fromX} y1={fromY} x2={toX} y2={toY}
      stroke={color}
      strokeWidth={isHighlighted ? 1.0 : 0.5}
      initial={{ opacity: 0, pathLength: 0 }}
      animate={{ opacity: isHighlighted ? 0.75 : 0.25, pathLength: 1 }}
      transition={{
        opacity: { duration: 0.4 },
        pathLength: { delay: 0.15 + index * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
        strokeWidth: { duration: 0.3 },
      }}
      style={{ pointerEvents: "none" }}
    />
  );
}

// ============================================================
//  SKILL NODE SVG — dot + label, appears radially when ring expands
//  Hover: slight scale + soft glow + brighten connection line
// ============================================================

function SkillNodeSVG({
  node, index, isSelected, isHovered, onHover, onClick,
}: {
  node: SkillNode;
  index: number;
  isSelected: boolean;
  isHovered: boolean;
  onHover: (name: string | null) => void;
  onClick: () => void;
}) {
  const isEmphasized = isSelected || isHovered;
  return (
    <motion.g
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0 }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      style={{ cursor: "pointer" }}
      onMouseEnter={() => onHover(node.tech.name)}
      onMouseLeave={() => onHover(null)}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
    >
      {/* Hit area */}
      <circle cx={node.dotX} cy={node.dotY} r="18" fill="transparent" style={{ pointerEvents: "all" }} />

      {/* Outer glow ring */}
      <motion.circle
        cx={node.dotX} cy={node.dotY}
        r={isSelected ? 10 : isHovered ? 9 : 7}
        fill="none"
        stroke={node.ringColor}
        strokeWidth="0.8"
        initial={{ opacity: 0.28 }}
        animate={{
          opacity: isSelected ? 0.55 : isHovered ? 0.45 : 0.28,
          scale: isSelected ? [1, 1.2, 1] : 1,
        }}
        transition={{
          opacity: { duration: 0.3 },
          scale: { duration: 1.6, repeat: isSelected ? Infinity : 0, ease: "easeInOut" },
        }}
        style={{ transformOrigin: `${node.dotX}px ${node.dotY}px` }}
      />

      {/* Skill dot */}
      <motion.circle
        cx={node.dotX} cy={node.dotY}
        r={isSelected ? 5 : isHovered ? 4.5 : 3.5}
        fill={isSelected ? "#ffffff" : node.ringColor}
        stroke={node.ringColor}
        strokeWidth="1.2"
        filter={isEmphasized ? "url(#tech-node-glow)" : undefined}
        animate={{ scale: isSelected ? [1, 1.15, 1] : isHovered ? 1.1 : 1 }}
        transition={{
          scale: {
            duration: isSelected ? 1.6 : 0.3,
            repeat: isSelected ? Infinity : 0,
            ease: "easeInOut",
          },
        }}
        style={{ transformOrigin: `${node.dotX}px ${node.dotY}px` }}
      />

      {/* Skill label — positioned with proper text-anchor to prevent overlap */}
      <motion.text
        x={node.labelX} y={node.labelY}
        textAnchor={node.textAnchor}
        dominantBaseline="middle"
        fill={isSelected ? "#ffffff" : isHovered ? "#ffffff" : "rgba(255,255,255,0.82)"}
        fontSize="11"
        fontFamily="monospace"
        letterSpacing="0.3"
        fontWeight={isEmphasized ? "600" : "400"}
        initial={{ opacity: 0 }}
        animate={{ opacity: isSelected ? 1 : isHovered ? 1 : 0.82 }}
        transition={{ delay: index * 0.08 + 0.15, duration: 0.4 }}
        style={{ pointerEvents: "none" }}
      >
        {node.tech.name}
      </motion.text>
    </motion.g>
  );
}

// ============================================================
//  TECH DETAILS PANEL — fixed-width floating side panel
// ============================================================

function TechDetailsPanel({
  tech, ringColor, ringName, onClose,
}: {
  tech: Technology;
  ringColor: string;
  ringName: string;
  onClose: () => void;
}) {
  const proficiencyMap: Record<Technology["experience"], number> = {
    Beginner: 35,
    Intermediate: 65,
    Advanced: 85,
    Expert: 95,
  };
  const proficiency = proficiencyMap[tech.experience];

  return (
    <motion.aside
      key={tech.name}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-1/2 -translate-y-1/2 right-4 md:right-8 z-40 w-[360px] max-w-[92vw] p-6 rounded-2xl border backdrop-blur-xl"
      style={{
        borderColor: `${ringColor}40`,
        background: "linear-gradient(135deg, rgba(4,6,10,0.95) 0%, rgba(4,6,10,0.9) 100%)",
        boxShadow: `0 0 60px ${ringColor}25, 0 0 0 1px ${ringColor}25`,
      }}
    >
      <button
        onClick={onClose}
        className="absolute top-3 right-3 text-white/40 hover:text-white text-xs font-mono px-2 py-1 rounded border border-white/10 hover:border-white/30 transition-colors"
        aria-label="Close details"
      >
        ESC ✕
      </button>

      {/* Category badge */}
      <div className="flex items-center gap-2 mb-2">
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: ringColor }} />
        <span className="text-[10px] font-mono uppercase tracking-[0.3em]" style={{ color: ringColor }}>
          {ringName}
        </span>
      </div>

      {/* Technology name */}
      <h3 className="font-display text-3xl text-white tracking-wide mb-2">{tech.name}</h3>

      {/* Description */}
      <p className="font-editorial text-sm text-white/55 leading-relaxed mb-5">{tech.description}</p>

      {/* Experience + Proficiency */}
      <div className="mb-5">
        <div className="flex items-baseline justify-between mb-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">Experience</p>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: ringColor }}>
            {tech.experience}
          </span>
        </div>
        <div className="h-1 w-full rounded-full bg-white/[0.06] overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${proficiency}%` }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="h-full rounded-full"
            style={{
              background: `linear-gradient(90deg, ${ringColor}80 0%, ${ringColor} 100%)`,
              boxShadow: `0 0 8px ${ringColor}80`,
            }}
          />
        </div>
      </div>

      {/* Related Projects */}
      <div className="mb-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 mb-2">Used In</p>
        <ul className="space-y-1.5">
          {tech.usedIn.length > 0 ? (
            tech.usedIn.map((pid) => {
              const proj = projects.find((p) => p.id === pid);
              return (
                <li key={pid} className="text-sm text-white/70 font-editorial flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full flex-shrink-0" style={{ background: ringColor }} />
                  {proj?.title ?? pid}
                </li>
              );
            })
          ) : (
            <li className="text-sm text-white/40 italic font-editorial">Foundational learning</li>
          )}
        </ul>
      </div>

      {/* Primary Uses */}
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 mb-2">Primary Uses</p>
        <ul className="flex flex-wrap gap-1.5">
          {tech.primaryUses.map((u) => (
            <li
              key={u}
              className="text-[10px] font-mono px-2 py-0.5 rounded border"
              style={{ borderColor: `${ringColor}40`, color: "rgba(255,255,255,0.7)", background: `${ringColor}08` }}
            >
              {u}
            </li>
          ))}
        </ul>
      </div>

      {/* Accent line */}
      <div
        className="mt-5 h-px w-full"
        style={{ background: `linear-gradient(90deg, transparent 0%, ${ringColor}80 50%, transparent 100%)` }}
      />
    </motion.aside>
  );
}
