"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { projects, featuredProject, supportingProjects, type Project } from "@/data/projects";
import { ExternalLink, Github, ArrowUpRight, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";

const statusStyles: Record<string, string> = {
  Completed: "text-emerald-400 border-emerald-400/30 bg-emerald-400/[0.06]",
  "In Progress": "text-amber-400 border-amber-400/30 bg-amber-400/[0.06]",
  "Coming Soon": "text-sky-400 border-sky-400/30 bg-sky-400/[0.06]",
  Rebuilding: "text-orange-400 border-orange-400/30 bg-orange-400/[0.06]",
  Archived: "text-white/40 border-white/15 bg-white/[0.04]",
  "Version 2": "text-violet-400 border-violet-400/30 bg-violet-400/[0.06]",
};

export default function Projects() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const expanded = projects.find((p) => p.id === expandedId) ?? null;

  return (
    <section
      id="projects"
      className="relative min-h-screen py-32 px-6 lg:px-10"
    >
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mb-20 text-center"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">
          03 — Featured Projects
        </span>
        <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,5rem)] leading-tight tracking-tight text-white">
          Featured <span className="text-gradient-blue">Projects</span>
        </h2>
        <p className="mt-6 max-w-xl mx-auto font-editorial text-white/55 text-base md:text-lg italic">
          "Ideas transformed into intelligent solutions."
        </p>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-6xl flex flex-col gap-6">
        {/* Featured project (always rendered first, ~70-80% width) */}
        <ProjectCard
          project={featuredProject}
          featured
          expanded={expandedId === featuredProject.id}
          onToggle={() =>
            setExpandedId(expandedId === featuredProject.id ? null : featuredProject.id)
          }
        />

        {/* Supporting projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {supportingProjects.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              expanded={expandedId === p.id}
              onToggle={() => setExpandedId(expandedId === p.id ? null : p.id)}
            />
          ))}
        </div>
      </div>

      {/* Expanded case study overlay (rendered inline below the cards per spec) */}
      <AnimatePresence>
        {expanded && (
          <ExpandedCaseStudy
            project={expanded}
            onClose={() => setExpandedId(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function ProjectCard({
  project,
  featured,
  expanded,
  onToggle,
}: {
  project: Project;
  featured?: boolean;
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.button
      onClick={onToggle}
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5% 0px -5% 0px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/[0.06] text-left",
        "bg-[#04060a]/60 backdrop-blur-sm transition-all duration-500",
        "hover:border-white/[0.18]",
        featured ? "w-full md:w-[78%] mx-auto" : "w-full"
      )}
      style={{
        boxShadow: expanded
          ? `0 0 60px ${project.accentColor}30, 0 0 0 1px ${project.accentColor}40`
          : undefined,
      }}
    >
      {/* Cover gradient block */}
      <div
        className={cn(
          "relative w-full overflow-hidden",
          featured ? "h-64 md:h-80" : "h-48"
        )}
        style={{ background: project.coverGradient }}
      >
        {/* Subtle grid overlay */}
        <div className="absolute inset-0 bg-grid opacity-30" />

        {/* Featured star */}
        {featured && (
          <div className="absolute top-4 left-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#04060a]/60 backdrop-blur-md border border-amber-400/30">
            <Sparkles className="h-3 w-3 text-amber-400" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-400">
              Featured
            </span>
          </div>
        )}

        {/* Status badge */}
        <div className="absolute top-4 right-4">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-[0.2em] border backdrop-blur-md",
              statusStyles[project.status]
            )}
          >
            <span className="h-1 w-1 rounded-full bg-current" />
            {project.status}
          </span>
        </div>

        {/* Title overlay on cover */}
        <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/55 mb-1.5">
            {project.category}
          </p>
          <h3
            className={cn(
              "font-display text-white tracking-wide leading-tight",
              featured ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"
            )}
          >
            {project.title}
          </h3>
        </div>

        {/* Hover hint */}
        <div className="absolute inset-0 bg-[#04060a]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/85 inline-flex items-center gap-2">
            View Case Study <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 md:p-6">
        <p className="font-editorial text-white/65 text-sm md:text-base mb-4">
          {project.tagline}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.technologies.map((t) => (
            <span
              key={t}
              className="text-[10px] font-mono uppercase tracking-[0.15em] px-2 py-0.5 rounded border border-white/10 text-white/60"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs font-mono text-white/40">
          {project.github && (
            <a
              href={project.github}
              onClick={(e) => e.stopPropagation()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Github className="h-3.5 w-3.5" /> Code
            </a>
          )}
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              onClick={(e) => e.stopPropagation()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" /> Demo
            </a>
          )}
          <span className="ml-auto text-[#4aa8ff]/70 group-hover:text-[#4aa8ff] transition-colors inline-flex items-center gap-1">
            {expanded ? "Close" : "Expand"} <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>
      </div>
    </motion.button>
  );
}

function ExpandedCaseStudy({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const cs = project.caseStudy;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-[60] overflow-y-auto bg-[#04060a]/95 backdrop-blur-xl"
    >
      {/* Sticky close bar */}
      <div className="sticky top-0 z-10 flex items-center justify-between px-6 lg:px-10 py-4 border-b border-white/[0.06] bg-[#04060a]/90 backdrop-blur-xl">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/45">
          Case Study · {project.category}
        </span>
        <button
          onClick={onClose}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/15 text-white/70 hover:text-white hover:border-white/40 transition-colors font-mono text-[10px] uppercase tracking-[0.2em]"
        >
          Close <X className="h-3 w-3" />
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-10 py-16">
        {/* Project hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-mono uppercase tracking-[0.2em] mb-6"
            style={{
              borderColor: `${project.accentColor}40`,
              color: project.accentColor,
              background: `${project.accentColor}10`,
            }}
          >
            {project.status}
          </span>
          <h1 className="font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-tight tracking-tight text-white mb-4">
            {project.title}
          </h1>
          <p className="font-editorial text-lg md:text-xl text-white/65 max-w-2xl">
            {project.tagline}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 hover:border-white/40 text-white/80 hover:text-white transition-colors text-sm font-mono"
              >
                <Github className="h-4 w-4" /> View on GitHub
              </a>
            )}
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#4aa8ff]/30 bg-[#4aa8ff]/10 hover:bg-[#4aa8ff]/20 text-[#4aa8ff] transition-colors text-sm font-mono"
              >
                <ExternalLink className="h-4 w-4" /> Live Demo
              </a>
            )}
          </div>
        </motion.div>

        {/* Cover image block */}
        <div
          className="mt-12 h-64 md:h-80 rounded-2xl border border-white/[0.06]"
          style={{ background: project.coverGradient }}
        />

        {/* Placeholder messaging for unfinished projects */}
        {project.isPlaceholder ? (
          <div className="mt-12 p-6 rounded-2xl border border-white/[0.06] bg-white/[0.02]">
            <p className="font-editorial text-white/65 leading-relaxed">
              {cs.overview}
            </p>
            {cs.techStack && (
              <div className="mt-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 mb-3">
                  Planned Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {cs.techStack.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono uppercase tracking-[0.15em] px-2 py-1 rounded border border-white/10 text-white/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-16 space-y-12">
            {cs.overview && <CaseBlock label="Overview" body={cs.overview} />}
            {cs.problem && <CaseBlock label="Problem" body={cs.problem} />}
            {cs.solution && <CaseBlock label="Solution" body={cs.solution} />}

            {cs.architecture && cs.architecture.length > 0 && (
              <CaseList label="Architecture" items={cs.architecture} accent={project.accentColor} />
            )}
            {cs.features && cs.features.length > 0 && (
              <CaseList label="Features" items={cs.features} accent={project.accentColor} />
            )}

            {cs.techStack && cs.techStack.length > 0 && (
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 mb-4">
                  Technology Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {cs.techStack.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono uppercase tracking-[0.15em] px-3 py-1.5 rounded-full border"
                      style={{
                        borderColor: `${project.accentColor}30`,
                        color: "rgba(255,255,255,0.75)",
                        background: `${project.accentColor}08`,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {cs.challenges && <CaseBlock label="Challenges" body={cs.challenges} />}
            {cs.lessonsLearned && (
              <CaseBlock label="Lessons Learned" body={cs.lessonsLearned} />
            )}

            {cs.futureImprovements && cs.futureImprovements.length > 0 && (
              <CaseList
                label="Future Improvements"
                items={cs.futureImprovements}
                accent={project.accentColor}
              />
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function CaseBlock({ label, body }: { label: string; body: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 mb-3">
        {label}
      </p>
      <p className="font-editorial text-base md:text-lg text-white/75 leading-[1.8] max-w-2xl">
        {body}
      </p>
    </motion.div>
  );
}

function CaseList({
  label,
  items,
  accent,
}: {
  label: string;
  items: string[];
  accent: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40 mb-4">
        {label}
      </p>
      <ul className="space-y-2 max-w-2xl">
        {items.map((item, i) => (
          <li
            key={i}
            className="flex items-start gap-3 font-editorial text-base text-white/75 leading-[1.6]"
          >
            <span
              className="mt-2 h-1 w-1 rounded-full flex-shrink-0"
              style={{ background: accent }}
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
