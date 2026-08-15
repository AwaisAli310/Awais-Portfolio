"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import { Reveal } from "./Reveal";
import { ProjectCard } from "./ProjectCard";

export function FeaturedProjects() {
  const featured = projects.filter((p) => p.images && p.images.length > 0).slice(0, 2);

  return (
    <section className="max-w-6xl mx-auto px-6 md:px-8 py-12 md:py-16">
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6 md:mb-7">
          <div>
            <span className="mono-label text-[11px] text-text-dim flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              Featured Work
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-semibold mt-2 max-w-2xl text-ink tracking-tight">
              A couple of recent <span className="text-accent">builds.</span>
            </h2>
            <p className="text-text-muted text-sm mt-1.5">Products I&apos;ve built with passion, solving real problems.</p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-white px-4 py-2.5 text-[13px] font-medium text-ink hover:border-ink/30 transition-colors shrink-0"
          >
            View all projects
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </Reveal>

      <div className="grid md:grid-cols-2 gap-4">
        {featured.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      <div className="flex items-center justify-center gap-2 mt-5">
        <span className="h-1.5 w-6 rounded-full bg-accent" />
        <span className="h-1.5 w-1.5 rounded-full bg-border" />
        <span className="h-1.5 w-1.5 rounded-full bg-border" />
      </div>
    </section>
  );
}
