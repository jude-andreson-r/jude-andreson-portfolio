"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Award,
  FlaskConical,
  BookOpen,
  Library,
  Users,
  ChevronDown,
  ExternalLink,
  type LucideIcon,
} from "lucide-react";
import { knowledgeCollections } from "@/data/learning";
import type {
  Certification,
  Experiment,
  ResearchNote,
  ReadingItem,
  CommunityEvent,
} from "@/data/learning";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Award,
  FlaskConical,
  BookOpen,
  Library,
  Users,
};

export default function LearningLab() {
  const [activeId, setActiveId] = useState<string | null>(knowledgeCollections[0]?.id ?? null);
  // search/filter
  const [filter, setFilter] = useState<string>("All");

  const filterOptions = [
    "All",
    "AI",
    "Machine Learning",
    "Cloud",
    "Research",
    "Certifications",
    "Reading",
    "Experiments",
  ];

  return (
    <section id="learning" className="relative py-32 px-6 lg:px-10">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mb-16 text-center max-w-3xl mx-auto"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">
          05 — Learning Lab
        </span>
        <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,5rem)] leading-tight tracking-tight text-white">
          Learning <span className="text-gradient-blue">Lab</span>
        </h2>
        <p className="mt-6 font-editorial text-white/55 text-base md:text-lg max-w-xl mx-auto">
          Learning never stops. Every experiment, every challenge, and every lesson shapes
          the engineer I'm becoming.
        </p>
      </motion.div>

      {/* Search / filter */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="relative z-10 mb-10 flex flex-wrap justify-center gap-2"
      >
        {filterOptions.map((opt) => (
          <button
            key={opt}
            onClick={() => setFilter(opt)}
            className={cn(
              "px-3 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-[0.2em] border transition-all duration-300",
              filter === opt
                ? "border-[#4aa8ff]/50 text-[#4aa8ff] bg-[#4aa8ff]/[0.08]"
                : "border-white/10 text-white/40 hover:text-white/70 hover:border-white/25"
            )}
          >
            {opt}
          </button>
        ))}
      </motion.div>

      {/* Collections list */}
      <div className="relative z-10 mx-auto max-w-4xl flex flex-col gap-4">
        {knowledgeCollections.map((collection) => {
          const Icon = iconMap[collection.icon] ?? BookOpen;
          const isActive = activeId === collection.id;
          const itemCount = collection.items.length;

          // Filter visible items based on current filter
          const visibleItems = collection.items.filter((item) => {
            if (filter === "All") return true;
            const blob = JSON.stringify(item).toLowerCase();
            return blob.includes(filter.toLowerCase());
          });

          return (
            <motion.div
              key={collection.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5% 0px -5% 0px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "rounded-2xl border overflow-hidden transition-colors duration-500",
                isActive
                  ? "border-[#4aa8ff]/30 bg-[#04060a]/70 backdrop-blur-md"
                  : "border-white/[0.06] bg-[#04060a]/40 backdrop-blur-sm hover:border-white/[0.15]"
              )}
            >
              {/* Collection header — clickable */}
              <button
                onClick={() => setActiveId(isActive ? null : collection.id)}
                className="w-full flex items-center gap-4 p-5 md:p-6 text-left group"
                aria-expanded={isActive}
              >
                {/* Icon */}
                <span
                  className={cn(
                    "flex-shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-full border transition-all duration-500",
                    isActive
                      ? "border-[#4aa8ff]/50 text-[#4aa8ff] bg-[#4aa8ff]/10"
                      : "border-white/10 text-white/50 group-hover:text-white"
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-3 mb-1">
                    <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
                      {collection.index}
                    </span>
                    <h3 className="font-display text-xl md:text-2xl text-white tracking-wide">
                      {collection.name}
                    </h3>
                    <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
                      {itemCount} {itemCount === 1 ? "item" : "items"}
                    </span>
                  </div>
                  <p className="text-sm font-editorial text-white/50 line-clamp-1">
                    {collection.purpose}
                  </p>
                </div>

                <motion.span
                  animate={{ rotate: isActive ? 180 : 0 }}
                  transition={{ duration: 0.4 }}
                  className="flex-shrink-0 text-white/40"
                >
                  <ChevronDown className="h-4 w-4" />
                </motion.span>
              </button>

              {/* Expanded collection content */}
              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 md:px-6 pb-6 pt-2 border-t border-white/[0.05]">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                        {visibleItems.length > 0 ? (
                          visibleItems.map((item) => (
                            <CollectionItemRenderer key={item.id} item={item} />
                          ))
                        ) : (
                          <p className="md:col-span-2 text-sm italic text-white/40 py-4 text-center">
                            No items match this filter.
                          </p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

/* ----- Per-collection-type renderers (driven by structured data) ----- */

function CollectionItemRenderer({
  item,
}: {
  item: Certification | Experiment | ResearchNote | ReadingItem | CommunityEvent;
}) {
  // Discriminate by shape
  if ("provider" in item) return <CertificationCard cert={item as Certification} />;
  if ("technologies" in item) return <ExperimentCard exp={item as Experiment} />;
  if ("type" in item && "topics" in item)
    return <ResearchCard note={item as ResearchNote} />;
  if ("status" in item && "author" in item)
    return <ReadingCard item={item as ReadingItem} />;
  return <CommunityCard event={item as CommunityEvent} />;
}

function CardShell({
  children,
  accent = "#4aa8ff",
}: {
  children: React.ReactNode;
  accent?: string;
}) {
  return (
    <div
      className="p-4 rounded-xl border bg-[#04060a]/60 hover:bg-[#04060a]/85 transition-colors duration-300"
      style={{ borderColor: `${accent}25` }}
    >
      {children}
    </div>
  );
}

function CertificationCard({ cert }: { cert: Certification }) {
  return (
    <CardShell accent="#4aa8ff">
      <div className="flex items-start justify-between gap-3 mb-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#4aa8ff]/80 mb-1">
            {cert.provider}
          </p>
          <h4 className="font-display text-base text-white tracking-wide">{cert.name}</h4>
        </div>
        <Award className="h-4 w-4 text-[#4aa8ff]/60 flex-shrink-0" />
      </div>
      <p className="text-xs text-white/45 font-mono mb-2">{cert.date}</p>
      {cert.description && (
        <p className="text-sm text-white/60 font-editorial leading-relaxed">
          {cert.description}
        </p>
      )}
      {cert.verificationUrl && (
        <a
          href={cert.verificationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.2em] text-[#4aa8ff]/80 hover:text-[#4aa8ff] transition-colors"
        >
          Verify <ExternalLink className="h-3 w-3" />
        </a>
      )}
    </CardShell>
  );
}

function ExperimentCard({ exp }: { exp: Experiment }) {
  return (
    <CardShell accent="#22d3ee">
      <h4 className="font-display text-base text-white tracking-wide mb-2">
        {exp.title}
      </h4>
      <p className="text-sm text-white/60 font-editorial leading-relaxed mb-3">
        {exp.description}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {exp.technologies.map((t) => (
          <span
            key={t}
            className="text-[9px] font-mono uppercase tracking-[0.15em] px-1.5 py-0.5 rounded border border-white/10 text-white/55"
          >
            {t}
          </span>
        ))}
      </div>
      {(exp.github || exp.demo) && (
        <div className="mt-3 flex gap-3 text-[10px] font-mono uppercase tracking-[0.2em]">
          {exp.github && (
            <a
              href={exp.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/55 hover:text-white transition-colors"
            >
              GitHub ↗
            </a>
          )}
          {exp.demo && (
            <a
              href={exp.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#22d3ee]/80 hover:text-[#22d3ee] transition-colors"
            >
              Demo ↗
            </a>
          )}
        </div>
      )}
    </CardShell>
  );
}

function ResearchCard({ note }: { note: ResearchNote }) {
  return (
    <CardShell accent="#8b5cf6">
      <div className="flex items-start justify-between mb-2">
        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#8b5cf6]/80">
          {note.type}
        </span>
      </div>
      <h4 className="font-display text-base text-white tracking-wide mb-2">
        {note.title}
      </h4>
      <p className="text-sm text-white/60 font-editorial leading-relaxed mb-3">
        {note.description}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {note.topics.map((t) => (
          <span
            key={t}
            className="text-[9px] font-mono uppercase tracking-[0.15em] px-1.5 py-0.5 rounded border border-white/10 text-white/55"
          >
            {t}
          </span>
        ))}
      </div>
    </CardShell>
  );
}

function ReadingCard({ item }: { item: ReadingItem }) {
  const statusColor =
    item.status === "Reading"
      ? "#4aa8ff"
      : item.status === "Completed"
        ? "#34d399"
        : "#94a3b8";
  return (
    <CardShell accent={statusColor}>
      <div className="flex items-start justify-between mb-2">
        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-white/45">
          {item.type}
        </span>
        <span
          className="font-mono text-[9px] uppercase tracking-[0.2em] px-2 py-0.5 rounded-full border"
          style={{ color: statusColor, borderColor: `${statusColor}40` }}
        >
          {item.status}
        </span>
      </div>
      <h4 className="font-display text-base text-white tracking-wide mb-1">
        {item.title}
      </h4>
      <p className="text-xs text-white/45 font-editorial italic mb-2">by {item.author}</p>
      {item.notes && (
        <p className="text-sm text-white/60 font-editorial leading-relaxed">
          {item.notes}
        </p>
      )}
    </CardShell>
  );
}

function CommunityCard({ event }: { event: CommunityEvent }) {
  return (
    <CardShell accent="#a78bfa">
      <div className="flex items-start justify-between mb-2">
        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#a78bfa]/80">
          {event.type}
        </span>
        {event.date && (
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/40">
            {event.date}
          </span>
        )}
      </div>
      <h4 className="font-display text-base text-white tracking-wide mb-2">
        {event.title}
      </h4>
      <p className="text-sm text-white/60 font-editorial leading-relaxed">
        {event.description}
      </p>
    </CardShell>
  );
}
