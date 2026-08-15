import { education } from "@/lib/data";
import { Reveal } from "./Reveal";
import {
  Monitor,
  Server,
  Smartphone,
  Database,
  ChevronRight,
  GraduationCap,
  CalendarDays,
  Clock,
  CheckCircle2,
  Rocket,
  ArrowRight,
  Briefcase,
  Code2,
  TrendingUp,
  Braces,
  type LucideIcon,
} from "lucide-react";

const techChips: { label: string; color: string; icon: LucideIcon }[] = [
  { label: "React.js", color: "#61dafb", icon: Code2 },
  { label: "Next.js", color: "#0f172a", icon: Code2 },
  { label: "React Native", color: "#61dafb", icon: Smartphone },
  { label: "Flutter", color: "#02569b", icon: Smartphone },
  { label: "Node.js", color: "#3c873a", icon: Server },
  { label: "NestJS", color: "#e0234e", icon: Server },
  { label: "PostgreSQL", color: "#336791", icon: Database },
  { label: "MongoDB", color: "#10aa50", icon: Database },
  { label: "REST APIs", color: "#2d6a56", icon: Braces },
];

const expertise = [
  {
    icon: Monitor,
    title: "Frontend Development",
    desc: "Building responsive, accessible, and high-performance web interfaces with React, Next.js & Tailwind CSS.",
  },
  {
    icon: Server,
    title: "Backend Development",
    desc: "Creating robust RESTful APIs and scalable backend services using Node.js, NestJS & PostgreSQL.",
  },
  {
    icon: Smartphone,
    title: "Mobile Development",
    desc: "Crafting smooth and reliable mobile experiences with React Native & Flutter.",
  },
  {
    icon: Database,
    title: "Database Design",
    desc: "Designing and optimizing relational and NoSQL databases for performance and reliability.",
  },
];

const educationChecks = [
  "Strong foundation in Software Engineering and System Design",
  "Built multiple full-stack & mobile projects",
  "Active learner & problem solver",
];

const stats = [
  { icon: Briefcase, value: "10+", label: "Technologies Worked With" },
  { icon: Rocket, value: "3+", label: "Projects Shipped" },
  { icon: Code2, value: "3+", label: "Internships & Roles" },
  { icon: TrendingUp, value: "100%", label: "Focus on Growth & Learning" },
];

export function About() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-24 section-shell">
      {/* Experience & Expertise */}
      <div className="grid md:grid-cols-2 gap-10 md:gap-14 items-start">
        <Reveal>
          <span className="mono-label text-[11px] text-text-dim flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Experience &amp; Expertise
          </span>
          <h2 className="font-display text-3xl md:text-[2.75rem] leading-[1.1] font-semibold mt-4 mb-5 text-ink tracking-[-0.03em]">
            Comfortable across
            <br />
            the <span className="text-accent">whole stack</span>.
          </h2>
          <p className="text-text-muted leading-relaxed">
            Hands-on experience building full-stack web and mobile applications using modern
            technologies. From responsive UIs to backend APIs and databases, I enjoy working
            across the stack and picking up new tools to ship better products.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {techChips.map((t) => (
              <span
                key={t.label}
                className="inline-flex items-center gap-2 text-sm text-text-muted bg-white/80 border border-border-soft rounded-full pl-2 pr-3.5 py-1.5 shadow-sm"
              >
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${t.color}1a` }}
                >
                  <t.icon size={11} style={{ color: t.color }} strokeWidth={2.5} />
                </span>
                {t.label}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="rounded-[24px] bg-white/95 border border-white/8 shadow-md overflow-hidden">
            {expertise.map((s, i) => (
              <div
                key={s.title}
                className={`group flex items-center gap-4 p-5 md:p-6 transition-colors hover:bg-accent-soft/40 ${
                  i < expertise.length - 1 ? "border-b border-border-soft" : ""
                }`}
              >
                <div className="w-12 h-12 shrink-0 rounded-xl bg-accent-soft flex items-center justify-center">
                  <s.icon size={19} className="text-accent" />
                </div>
                <div className="flex-1">
                  <p className="text-ink font-medium">{s.title}</p>
                  <p className="text-text-dim text-sm mt-1 leading-relaxed">{s.desc}</p>
                </div>
                <ChevronRight
                  size={18}
                  className="text-text-dim shrink-0 transition-transform group-hover:translate-x-1 group-hover:text-accent"
                />
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Education */}
      <div className="mt-16 md:mt-20">
        <Reveal>
          <span className="mono-label text-[11px] text-text-dim flex items-center gap-2 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Education
          </span>
          <div className="rounded-[24px] bg-white/95 border border-white/8 shadow-md p-7 md:p-9 grid md:grid-cols-2 gap-8 md:gap-10">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 shrink-0 rounded-full bg-accent-soft flex items-center justify-center">
                <GraduationCap size={24} className="text-accent" />
              </div>
              <div>
                <p className="text-ink font-semibold text-lg">{education.degree}</p>
                <p className="text-accent font-medium mt-1">{education.school}</p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-text-dim text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={14} />
                    {education.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock size={14} />
                    {education.detail}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-1.5 text-text-dim text-sm">
                  <CalendarDays size={14} />
                  {education.prior}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 md:pl-4 md:border-l md:border-border-soft justify-center">
              {educationChecks.map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 size={18} className="text-accent shrink-0 mt-0.5" />
                  <p className="text-text-muted text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* CTA banner */}
      <div className="mt-10 md:mt-12">
        <Reveal>
          <div className="rounded-[24px] bg-gradient-to-r from-[#0d2b22] to-[#123a2d] text-white px-6 md:px-10 py-8 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
            <div className="flex items-center gap-4 shrink-0">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                <Rocket size={20} className="text-[#6ef3c4]" />
              </div>
              <h4 className="font-display text-xl md:text-2xl font-semibold leading-tight">
                Always <span className="text-[#6ef3c4]">learning.</span>
                <br />
                Always <span className="text-[#6ef3c4]">building.</span>
              </h4>
            </div>
            <p className="text-white/70 leading-relaxed md:flex-1">
              I&apos;m currently open to junior developer roles, paid internships, and freelance
              opportunities. Let&apos;s build something amazing together!
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#0d2b22] px-6 py-3.5 font-medium shrink-0 hover:opacity-90 transition-opacity"
            >
              Let&apos;s Connect
              <ArrowRight size={16} />
            </a>
          </div>
        </Reveal>
      </div>

      {/* Stats */}
      <div className="mt-6 md:mt-8">
        <Reveal delay={0.05}>
          <div className="rounded-[24px] bg-white/90 border border-white/8 shadow-sm grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-border-soft overflow-hidden">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-2.5 p-6 md:p-7">
                <div className="w-9 h-9 rounded-lg bg-accent-soft flex items-center justify-center">
                  <s.icon size={16} className="text-accent" />
                </div>
                <p className="font-display text-2xl md:text-3xl font-semibold text-ink">{s.value}</p>
                <p className="text-text-dim text-xs md:text-sm leading-snug">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
