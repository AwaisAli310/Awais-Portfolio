"use client";

import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, profile } from "@/lib/data";
import { Reveal } from "./Reveal";
import { FeaturedProjectCard } from "./FeaturedProjectCard";
import { ProjectGridCard } from "./ProjectGridCard";
import { ProjectsCtaBand } from "./ProjectsCtaBand";

const CATEGORIES = ["All", "Web", "Mobile", "Full-Stack"] as const;

export function Projects() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");

  const featured = projects.find((p) => p.featured) ?? projects[0];
  const rest = projects.filter((p) => p.slug !== featured.slug);
  const visibleFeatured = filter === "All" || featured.category === filter;
  const visibleRest = rest.filter((p) => filter === "All" || p.category === filter);

  return (
    <>
      <section id="projects" className="max-w-7xl mx-auto px-6 md:px-8 pb-16 md:pb-20 section-shell">
        <Reveal delay={0.05}>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10 md:mb-12">
            <LayoutGroup id="project-filters">
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                      filter === cat ? "text-white" : "text-text-muted hover:text-ink"
                    }`}
                  >
                    {filter === cat && (
                      <motion.span
                        layoutId="filter-pill"
                        className="absolute inset-0 rounded-full bg-ink"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                ))}
              </div>
            </LayoutGroup>

            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] font-medium text-text-muted hover:text-ink transition-colors inline-flex items-center gap-1.5 shrink-0"
            >
              View all on GitHub
              <ArrowUpRight size={13} />
            </a>
          </div>
        </Reveal>

        <AnimatePresence mode="popLayout">
          {visibleFeatured && (
            <motion.div
              key={featured.slug}
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5"
            >
              <FeaturedProjectCard project={featured} />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 gap-5">
          <AnimatePresence mode="popLayout">
            {visibleRest.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectGridCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      <ProjectsCtaBand />
    </>
  );
}
