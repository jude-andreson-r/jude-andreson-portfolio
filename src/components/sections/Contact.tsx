"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Github,
  FileText,
  Code2,
  ArrowUpRight,
  Check,
  type LucideIcon,
} from "lucide-react";
import { contact } from "@/data/contact";

const iconMap: Record<string, LucideIcon> = {
  Mail,
  Linkedin,
  Github,
  FileText,
  Code2,
};

export default function Contact() {
  const enabledSocials = contact.socials.filter((s) => s.enabled && s.href);

  return (
    <section
      id="contact"
      className="relative min-h-screen flex items-center justify-center py-32 px-6 lg:px-10"
    >
      {/* Faint AI Core callback behind content */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.5, 0.7, 0.5],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(74,168,255,0.18) 0%, rgba(74,168,255,0.04) 40%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-3xl w-full text-center"
      >
        {/* Eyebrow */}
        <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/40">
          06 — Contact
        </span>

        {/* Title */}
        <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,5rem)] leading-[1.05] tracking-tight text-white">
          Let's Build Something <br className="hidden sm:inline" />
          <span className="text-gradient-blue">Meaningful</span>
        </h2>

        {/* Subtitle */}
        <p className="mt-6 font-editorial text-base md:text-lg text-white/55 max-w-xl mx-auto leading-relaxed">
          {contact.subtitle}
        </p>

        {/* Primary CTA */}
        <motion.a
          href={contact.primaryCta.href}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.9 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="group relative inline-flex items-center gap-3 mt-10 px-7 py-3.5 rounded-full font-mono text-xs uppercase tracking-[0.3em] text-white transition-all duration-500"
          style={{
            background:
              "linear-gradient(135deg, rgba(74,168,255,0.25) 0%, rgba(34,211,238,0.18) 100%)",
            border: "1px solid rgba(74,168,255,0.4)",
            boxShadow:
              "0 0 32px rgba(74,168,255,0.25), inset 0 0 16px rgba(74,168,255,0.08)",
          }}
        >
          <Mail className="h-4 w-4" />
          {contact.primaryCta.label}
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </motion.a>

        {/* Secondary social links */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {enabledSocials
            .filter((s) => s.id !== "email") // email is already the primary CTA
            .map((social) => {
              const Icon = iconMap[social.icon] ?? Code2;
              return (
                <motion.a
                  key={social.id}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  whileHover={{ y: -2 }}
                  className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/10 bg-white/[0.02] text-white/60 hover:text-white hover:border-white/30 transition-all duration-300"
                  aria-label={social.label}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
                    {social.label}
                  </span>
                </motion.a>
              );
            })}
        </div>

        {/* Availability status card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.9 }}
          className="mt-16 mx-auto max-w-md p-6 rounded-2xl border border-white/[0.06] bg-[#04060a]/60 backdrop-blur-md"
        >
          <div className="flex items-center justify-center gap-2 mb-5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-emerald-400/90">
              Currently Open To
            </span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
            {contact.availability.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 text-sm text-white/70 font-editorial"
              >
                <Check className="h-3.5 w-3.5 text-emerald-400/80 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Closing message */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 1.0 }}
          className="mt-20 max-w-xl mx-auto space-y-4"
        >
          {contact.closingMessage.map((line, i) => (
            <p
              key={i}
              className="font-editorial italic text-white/45 text-sm md:text-base leading-relaxed"
            >
              {line}
            </p>
          ))}
        </motion.div>

        {/* Final footer line */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 1.0 }}
          className="mt-24 pt-8 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/30">
            © {new Date().getFullYear()} · Jude Andreson
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/30">
            Built with curiosity · Next.js · React Three Fiber
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
