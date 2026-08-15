"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Smartphone, Globe, Layers, Check } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { ProjectImage } from "./ProjectImage";
import type { Project } from "@/lib/data";

const categoryIcon = { Web: Globe, Mobile: Smartphone, "Full-Stack": Layers };
const categoryText = { Web: "WEB APP", Mobile: "MOBILE APP", "Full-Stack": "WEB APP" };

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const Icon = categoryIcon[project.category];
  const banner = project.banner ?? project.images?.[0];

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative rounded-[28px] bg-white border border-border-soft overflow-hidden flex flex-col shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:shadow-[0_24px_60px_rgba(15,23,42,0.12)] transition-shadow duration-300 ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      {/* Banner */}
      <Link
        href={`/projects/${project.slug}`}
        className={`relative shrink-0 flex items-center justify-center overflow-hidden w-full aspect-[5/2] ${
          banner ? "bg-[#0a1d17]" : "bg-gradient-to-br from-ink to-accent"
        }`}
      >
        {banner ? (
          <ProjectImage
            src={banner}
            alt={`${project.name} banner`}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
            priority={featured}
          />
        ) : (
          <span className="font-display font-semibold text-white/20 select-none w-full text-center text-8xl">
            {project.name.charAt(0)}
          </span>
        )}

        {!project.bannerHasBadge && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 mono-label text-[10px] text-white bg-black/45 backdrop-blur-md border border-white/15 rounded-full px-3 py-1.5 z-10">
            <Icon size={12} />
            {categoryText[project.category]}
          </span>
        )}
      </Link>

      {/* Info panel */}
      <div className="p-5 md:p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="shrink-0 w-11 h-11 rounded-xl overflow-hidden bg-accent-soft border border-border-soft shadow-sm relative">
              {project.logo ? (
                <ProjectImage
                  src={project.logo}
                  alt={`${project.name} logo`}
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-display font-semibold text-accent text-base">
                  {project.name.charAt(0)}
                </div>
              )}
            </div>
            <div className="min-w-0">
              <Link href={`/projects/${project.slug}`}>
                <h3 className="font-display text-base md:text-lg font-semibold text-ink hover:text-accent transition-colors truncate">
                  {project.name}
                </h3>
              </Link>
              <p className="mono-label text-[10px] text-text-dim line-clamp-1 mt-0.5 leading-snug">
                {project.tagline}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} on GitHub`}
              className="p-2 rounded-full border border-border-soft text-text-muted hover:text-ink hover:border-ink/20 transition-colors"
            >
              <GithubIcon size={13} />
            </a>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} live demo`}
                className="p-2 rounded-full border border-border-soft text-text-muted hover:text-accent hover:border-accent/30 transition-colors"
              >
                <ArrowUpRight size={13} />
              </a>
            )}
          </div>
        </div>

        <p className="text-text-muted text-[13px] leading-relaxed mb-3 line-clamp-3">{project.description}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5 mb-3">
          {project.features.slice(0, 4).map((f) => (
            <div key={f} className="flex items-start gap-1.5 text-[12px] leading-snug text-text-muted">
              <span className="mt-0.5 shrink-0 w-3.5 h-3.5 rounded-full bg-accent-soft flex items-center justify-center">
                <Check size={9} className="text-accent" strokeWidth={3} />
              </span>
              {f}
            </div>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-0.5 mb-3">
          {project.tech.slice(0, 5).map((t) => (
            <span
              key={t}
              className="mono-label text-[9px] text-text-dim bg-[#f4f5f7] rounded-full px-2 py-1"
            >
              {t}
            </span>
          ))}
        </div>

        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent hover:text-ink transition-colors"
        >
          View Case Study
          <ArrowUpRight size={13} />
        </Link>
      </div>
    </motion.div>
  );
}
