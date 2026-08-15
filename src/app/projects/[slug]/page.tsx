import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Clock,
  User2,
  Smartphone,
  Globe,
  Layers,
  Flag,
  Link2,
  Code2,
} from "lucide-react";
import { projects } from "@/lib/data";
import { Reveal } from "@/components/Reveal";
import { ProjectGallery } from "@/components/ProjectGallery";
import { GithubIcon } from "@/components/BrandIcons";
import { getIcon, ICON_MAP } from "@/components/icon-map";

const categoryIcon = { Web: Globe, Mobile: Smartphone, "Full-Stack": Layers };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name} — Muhammad Awais`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const images = project.images ?? [];
  const Icon = categoryIcon[project.category];

  return (
    <div className="pt-32 md:pt-40 pb-20 md:pb-28 px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-text-muted hover:text-ink transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            Back to Projects
          </Link>
        </Reveal>

        {/* Hero: two-column — text left, gallery right */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 mb-16 items-start">
          <Reveal delay={0.05}>
            <span className="mono-label text-[11px] text-accent flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              {project.tagline}
            </span>
            <h1 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-ink mt-2 mb-2">
              {project.name}
            </h1>
            {project.subtitle && (
              <p className="font-display text-lg md:text-xl font-medium text-accent mb-4">
                {project.subtitle}
              </p>
            )}
            <p className="text-text-muted leading-relaxed mb-7 max-w-md">{project.description}</p>

            <div className="flex flex-wrap items-center gap-3">
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#183d30] text-white px-5 py-3 text-[13.5px] font-medium hover:bg-[#123023] transition-colors"
                >
                  {project.demoLabel ?? "Live Demo"}
                  <ArrowUpRight size={14} />
                </a>
              )}
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border-soft bg-white px-5 py-3 text-[13.5px] font-medium text-ink hover:border-ink transition-colors"
              >
                <GithubIcon size={14} />
                View on GitHub
              </a>
            </div>
          </Reveal>

          {images.length > 0 && (
            <Reveal delay={0.12}>
              <ProjectGallery images={images} name={project.name} />
            </Reveal>
          )}
        </div>

        <div className="grid md:grid-cols-3 gap-10 md:gap-14">
          <Reveal delay={0.1} className="md:col-span-2 space-y-8">
            <div className="pb-8 border-b border-border-soft">
              <SectionHeading icon="book">Overview</SectionHeading>
              <p className="text-text-muted leading-relaxed">{project.description}</p>
            </div>

            <div className={`pb-8 ${project.challenges || project.solutions ? "border-b border-border-soft" : ""}`}>
              <SectionHeading icon="star">Features</SectionHeading>
              <ul className="space-y-2.5">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-3 text-text-muted leading-relaxed">
                    <span className="mt-2 w-1 h-1 rounded-full bg-accent shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {project.challenges && (
              <div className={`pb-8 ${project.solutions ? "border-b border-border-soft" : ""}`}>
                <SectionHeading icon="alert">Challenges</SectionHeading>
                <ul className="space-y-2.5">
                  {project.challenges.map((c) => (
                    <li key={c} className="flex gap-3 text-text-muted leading-relaxed">
                      <span className="mt-2 w-1 h-1 rounded-full bg-text-dim shrink-0" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.solutions && (
              <div>
                <SectionHeading icon="idea">Solutions</SectionHeading>
                <ul className="space-y-2.5">
                  {project.solutions.map((s) => (
                    <li key={s} className="flex gap-3 text-text-muted leading-relaxed">
                      <span className="mt-2 w-1 h-1 rounded-full bg-accent shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>

          <Reveal delay={0.15} className="space-y-5">
            <div className="rounded-2xl border border-border-soft bg-white p-6 card-shadow space-y-5">
              {project.role && (
                <div>
                  <p className="mono-label text-[10px] text-text-dim mb-1.5 flex items-center gap-1.5">
                    <User2 size={11} />
                    Role
                  </p>
                  <p className="text-sm text-ink">{project.role}</p>
                </div>
              )}
              {project.duration && (
                <div>
                  <p className="mono-label text-[10px] text-text-dim mb-1.5 flex items-center gap-1.5">
                    <Clock size={11} />
                    Duration
                  </p>
                  <p className="text-sm text-ink">{project.duration}</p>
                </div>
              )}
              <div>
                <p className="mono-label text-[10px] text-text-dim mb-2 flex items-center gap-1.5">
                  <Code2 size={11} />
                  Technologies
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] text-text-muted border border-border-soft rounded-full px-2.5 py-1"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              {project.status && (
                <div>
                  <p className="mono-label text-[10px] text-text-dim mb-1.5 flex items-center gap-1.5">
                    <Flag size={11} />
                    Status
                  </p>
                  <p className="text-sm text-text-muted">{project.status}</p>
                </div>
              )}
              {project.platforms && project.platforms.length > 0 && (
                <div>
                  <p className="mono-label text-[10px] text-text-dim mb-2 flex items-center gap-1.5">
                    <Icon size={11} />
                    Platform
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.platforms.map((p) => (
                      <span
                        key={p}
                        className="text-[11px] text-accent bg-accent-soft border border-accent-dim/20 rounded-full px-2.5 py-1"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <p className="mono-label text-[10px] text-text-dim mb-2 flex items-center gap-1.5">
                  <Link2 size={11} />
                  Links
                </p>
                <div className="space-y-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-sm text-ink border border-border-soft rounded-lg px-3.5 py-2.5 hover:border-ink transition-colors"
                  >
                    GitHub Repository
                    <ArrowUpRight size={13} />
                  </a>
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between text-sm text-ink border border-border-soft rounded-lg px-3.5 py-2.5 hover:border-ink transition-colors"
                    >
                      {project.demoLabel ?? "Live Demo"}
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {project.highlights && project.highlights.length > 0 && (
          <Reveal delay={0.1} className="mt-14 md:mt-16">
            <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#0d2b21] to-[#153f31] p-7 md:p-9">
              <div className="pointer-events-none absolute -top-16 -right-10 w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(110,243,196,0.16)_0%,transparent_70%)] blur-3xl" />
              <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                {project.highlights.map((h) => {
                  const HIcon = getIcon(h.icon);
                  return (
                    <div key={h.title} className="flex items-start gap-3.5">
                      <div className="shrink-0 w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center">
                        <HIcon size={18} className="text-white" strokeWidth={2} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-white text-[14px] font-semibold leading-snug">{h.title}</p>
                        <p className="text-white/55 text-[12.5px] leading-snug mt-1">{h.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </div>
  );
}

function SectionHeading({ icon, children }: { icon: string; children: React.ReactNode }) {
  const Icon = ICON_MAP[icon] ?? ICON_MAP.code;
  return (
    <div className="flex items-center gap-2.5 mb-3.5">
      <div className="w-8 h-8 rounded-lg bg-accent-soft border border-border-soft flex items-center justify-center shrink-0">
        <Icon size={15} className="text-accent" strokeWidth={2} />
      </div>
      <h2 className="font-display text-xl font-semibold text-ink">{children}</h2>
    </div>
  );
}
