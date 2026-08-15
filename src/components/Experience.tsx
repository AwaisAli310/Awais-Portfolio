"use client";

import { motion } from "framer-motion";
import { CalendarDays, CheckCircle2 } from "lucide-react";
import { experience, impactStats } from "@/lib/data";
import { Reveal } from "./Reveal";
import { getIcon } from "./icon-map";
import { ImpactBand } from "./ImpactBand";

export function Experience() {
  return (
    <>
      <section id="experience" className="max-w-6xl mx-auto px-6 md:px-8 pb-20 md:pb-28 section-shell">
        <div className="relative">
          <div
            className="absolute left-[15px] md:left-[19px] top-4 bottom-4 w-px bg-border"
            aria-hidden="true"
          />
          <div className="space-y-10 md:space-y-12">
            {experience.map((job, i) => {
              const Icon = getIcon(job.icon);
              return (
                <Reveal key={job.org} delay={i * 0.08}>
                  <div className="relative pl-11 md:pl-14">
                    <span className="absolute left-0 top-1 w-8 h-8 md:w-10 md:h-10 rounded-full bg-[#183d30] border-4 border-[var(--bg)] flex items-center justify-center shadow-[0_6px_16px_rgba(24,61,48,0.3)] z-10">
                      <Icon size={16} className="text-white" strokeWidth={2.2} />
                    </span>

                    <motion.div
                      whileHover={{ y: -3 }}
                      className="rounded-[22px] bg-white border border-border-soft p-6 md:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.05)] hover:shadow-[0_20px_50px_rgba(15,23,42,0.1)] transition-shadow duration-300"
                    >
                      {job.latest && (
                        <span className="inline-block mono-label text-[9.5px] text-accent bg-accent-soft border border-accent-dim/20 rounded-full px-3 py-1.5 mb-4">
                          Latest Role
                        </span>
                      )}

                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                        <h3 className="font-display text-lg md:text-2xl font-semibold text-ink">
                          {job.role} <span className="text-text-dim mx-1">·</span>{" "}
                          <span className="text-accent">{job.org}</span>
                        </h3>
                        <span className="flex items-center gap-1.5 mono-label text-[11px] text-text-dim shrink-0">
                          <CalendarDays size={12} />
                          {job.period}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-5">
                        {job.tech.map((t) => (
                          <span
                            key={t}
                            className="text-[11.5px] text-text-muted border border-border-soft rounded-full px-3 py-1"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <ul className="space-y-2.5">
                        {job.points.map((point) => (
                          <li key={point} className="flex gap-2.5 text-text-muted text-[14.5px] leading-relaxed">
                            <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" strokeWidth={2} />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <ImpactBand stats={impactStats} />
    </>
  );
}
