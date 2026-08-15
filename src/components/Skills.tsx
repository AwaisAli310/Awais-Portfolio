"use client";

import { skillGroups } from "@/lib/data";
import { Reveal, RevealStagger, staggerItem } from "./Reveal";
import { motion } from "framer-motion";
import {
  Code2,
  Monitor,
  Smartphone,
  Server,
  Database,
  Cloud,
  Wrench,
  Sparkles,
  Target,
} from "lucide-react";

const groupIcons: Record<string, typeof Code2> = {
  Languages: Code2,
  Frontend: Monitor,
  Mobile: Smartphone,
  Backend: Server,
  Databases: Database,
  "Auth & Cloud": Cloud,
  "Tooling & Practice": Wrench,
  "AI-Assisted Development": Sparkles,
};

const bottomStats = [
  { icon: Code2, value: "10+", label: "Technologies Mastered" },
  { icon: Sparkles, value: "3+", label: "Projects Shipped" },
  { icon: Target, value: "3", label: "Internships & Roles" },
  { icon: Cloud, value: "100%", label: "Focus on Learning" },
];

export function Skills() {
  return (
    <section id="skills" className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-24 section-shell">
      <Reveal>
        <span className="mono-label text-[11px] text-text-dim flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          Skills
        </span>
        <h2 className="font-display text-3xl md:text-[2.75rem] leading-[1.1] font-semibold mt-4 mb-5 max-w-2xl text-ink tracking-[-0.03em]">
          A toolkit built for <span className="text-accent">shipping</span>,
          <br />
          not just learning.
        </h2>
        <p className="text-text-muted max-w-xl mb-12 md:mb-14 leading-relaxed">
          Every group below has shipped in a real internship or project — nothing here is
          theoretical.
        </p>
      </Reveal>

      <RevealStagger className="grid md:grid-cols-2 gap-5 md:gap-6">
        {skillGroups.map((group) => {
          const Icon = groupIcons[group.label] ?? Code2;
          return (
            <motion.div
              key={group.label}
              variants={staggerItem}
              whileHover={{ y: -4 }}
              className="group relative rounded-[24px] bg-white/95 border border-white/8 p-6 md:p-7 transition-transform transform shadow-md overflow-hidden"
            >
              <div className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full bg-accent/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative flex items-center gap-3 mb-5">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-accent-soft flex items-center justify-center">
                  <Icon size={18} className="text-accent" />
                </div>
                <h3 className="mono-label text-[12px] text-ink font-semibold">{group.label}</h3>
              </div>
              <div className="relative flex flex-wrap gap-2">
                {group.items.map((item, i) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.03 }}
                    whileHover={{ scale: 1.06, y: -1 }}
                    className="text-sm text-text-muted bg-[#f4f5f7] border border-black/[0.03] rounded-full px-3.5 py-1.5 shadow-sm hover:text-ink hover:bg-accent-soft transition-colors cursor-default"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </RevealStagger>

      <div className="mt-8 md:mt-10">
        <Reveal>
          <div className="rounded-[24px] bg-white/95 border border-white/8 shadow-md p-6 sm:p-7 md:p-9 flex flex-col md:flex-row md:items-center gap-7 md:gap-10">
            <div className="flex items-start gap-4 md:flex-1">
              <div className="w-14 h-14 shrink-0 rounded-full bg-accent flex items-center justify-center">
                <Target size={22} className="text-white" />
              </div>
              <div>
                <h4 className="font-display text-xl md:text-2xl font-semibold text-ink leading-snug">
                  I use the right tools to build the <span className="text-accent">right things.</span>
                </h4>
                <p className="text-text-muted text-sm mt-2 leading-relaxed">
                  Focused on clean code, great UX, and real world impact.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6 md:gap-8 shrink-0">
              {bottomStats.map((s) => (
                <div key={s.label} className="flex flex-col items-center text-center gap-1.5">
                  <s.icon size={18} className="text-accent" />
                  <p className="font-display text-xl md:text-2xl font-semibold text-ink">{s.value}</p>
                  <p className="text-text-dim text-[11px] md:text-xs leading-snug max-w-[100px] sm:max-w-[80px]">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
