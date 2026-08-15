"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Smartphone, Globe, Layers, Check } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { ProjectImage } from "./ProjectImage";
import type { Project } from "@/lib/data";

const categoryIcon = { Web: Globe, Mobile: Smartphone, "Full-Stack": Layers };
const categoryText = { Web: "WEB APP", Mobile: "MOBILE APP", "Full-Stack": "FULL-STACK" };

export function ProjectGridCard({ project }: { project: Project }) {
  const Icon = categoryIcon[project.category];
  const banner = project.banner ?? project.images?.[0];

  return (
    <motion.div
      layout
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="group rounded-[24px] bg-white border border-border-soft overflow-hidden flex flex-col shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:shadow-[0_20px_50px_rgba(15,23,42,0.1)] transition-shadow duration-300"
    >
      {/* Banner */}
      <Link
        href={`/projects/${project.slug}`}
        className={`relative shrink-0 flex items-center justify-center overflow-hidden w-full aspect-[16/9] ${
          banner ? "bg-[#eef1f5]" : "bg-gradient-to-br from-ink to-accent"
        }`}
      >
        {banner ? (
          <ProjectImage
            src={banner}
            alt={`${project.name} banner`}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <span className="font-display font-semibold text-white/20 select-none w-full text-center text-7xl">
            {project.name.charAt(0)}
          </span>
        )}

        <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 mono-label text-[9.5px] text-white bg-black/55 backdrop-blur-md border border-white/15 rounded-full px-2.5 py-1.5 z-10">
          <Icon size={11} />
          {categoryText[project.category]}
        </span>
      </Link>

      {/* Info panel */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <div className="shrink-0 w-10 h-10 rounded-xl overflow-hidden bg-[#153f31] flex items-center justify-center relative">
              {project.logo ? (
                <ProjectImage src={project.logo} alt={`${project.name} logo`} fill sizes="40px" className="object-cover" />
              ) : (
                <span className="font-display font-semibold text-white text-base">
                  {project.name.charAt(0)}
                </span>
              )}
            </div>
            <div className="min-w-0">
              <Link href={`/projects/${project.slug}`}>
                <h3 className="font-display text-base font-semibold text-ink hover:text-accent transition-colors truncate">
                  {project.name}
                </h3>
              </Link>
              <p className="text-[12px] font-medium text-accent truncate">{project.tagline}</p>
            </div>
          </div>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} on GitHub`}
            className="shrink-0 p-2 rounded-full border border-border-soft text-text-muted hover:text-ink hover:border-ink/20 transition-colors"
          >
            <GithubIcon size={13} />
          </a>
        </div>

        <p className="text-text-muted text-[13.5px] leading-relaxed mb-4">{project.description}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mb-4">
          {project.features.slice(0, 3).map((f) => (
            <div key={f} className="flex items-start gap-2 text-[12.5px] text-text-muted">
              <span className="mt-0.5 shrink-0 w-3.5 h-3.5 rounded-full bg-accent-soft flex items-center justify-center">
                <Check size={9} className="text-accent" strokeWidth={3} />
              </span>
              {f}
            </div>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 4).map((t) => (
              <span
                key={t}
                className="mono-label text-[9px] text-text-dim bg-[#f4f5f7] rounded-full px-2.5 py-1.5"
              >
                {t}
              </span>
            ))}
          </div>
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-[12.5px] font-medium text-ink hover:text-accent transition-colors shrink-0"
          >
            View Case Study
            <ArrowRight size={12} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
