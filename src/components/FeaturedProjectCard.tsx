"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { ProjectImage } from "./ProjectImage";
import type { Project } from "@/lib/data";

export function FeaturedProjectCard({ project }: { project: Project }) {
  const banner = project.banner ?? project.images?.[0];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-[28px] bg-white border border-border-soft overflow-hidden shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:shadow-[0_24px_60px_rgba(15,23,42,0.12)] transition-shadow duration-300"
    >
      {/* Banner */}
      <Link
        href={`/projects/${project.slug}`}
        className="relative block w-full h-[260px] md:h-[340px] bg-[#eef6f2] overflow-hidden"
      >
        {banner && (
          <ProjectImage
            src={banner}
            alt={`${project.name} banner`}
            fill
            sizes="(min-width: 768px) 1000px, 100vw"
            className="object-contain transition-transform duration-500 group-hover:scale-[1.01]"
            priority
          />
        )}
        {!project.bannerHasBadge && (
          <span className="absolute top-5 right-5 inline-flex items-center gap-1.5 mono-label text-[10px] text-white bg-black/45 backdrop-blur-md border border-white/15 rounded-full px-3 py-1.5 z-10">
            {project.category === "Mobile" ? "MOBILE APP" : project.category === "Full-Stack" ? "FULL-STACK" : "WEB APP"}
          </span>
        )}
      </Link>

      {/* Info panel */}
      <div className="p-6 md:p-8">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="shrink-0 w-11 h-11 rounded-xl overflow-hidden bg-[#183d30] flex items-center justify-center relative">
              {project.logo ? (
                <ProjectImage src={project.logo} alt={`${project.name} logo`} fill sizes="44px" className="object-cover" />
              ) : (
                <span className="text-white font-display font-semibold">{project.name.charAt(0)}</span>
              )}
            </div>
            <div className="min-w-0">
              <Link href={`/projects/${project.slug}`}>
                <h3 className="font-display text-xl md:text-2xl font-semibold text-ink hover:text-accent transition-colors">
                  {project.name}
                </h3>
              </Link>
              <p className="text-accent text-[13px] font-medium mt-0.5 truncate">{project.tagline}</p>
            </div>
          </div>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} on GitHub`}
            className="shrink-0 p-2.5 rounded-full border border-border-soft text-text-muted hover:text-ink hover:border-ink/20 transition-colors"
          >
            <GithubIcon size={15} />
          </a>
        </div>

        <p className="text-text-muted text-sm leading-relaxed mb-5 max-w-3xl">{project.description}</p>

        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2.5 mb-6">
          {project.features.slice(0, 4).map((f) => (
            <div key={f} className="flex items-start gap-2 text-[13px] text-text-muted">
              <span className="mt-0.5 shrink-0 w-4 h-4 rounded-full bg-accent-soft flex items-center justify-center">
                <Check size={10} className="text-accent" strokeWidth={3} />
              </span>
              {f}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span key={t} className="mono-label text-[9px] text-text-dim bg-[#f4f5f7] rounded-full px-2.5 py-1.5">
                {t}
              </span>
            ))}
          </div>
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent hover:text-ink transition-colors shrink-0"
          >
            View Case Study
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
