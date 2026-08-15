import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { About } from "@/components/About";
import { CodeStage } from "@/components/CodeStage";
import { Reveal } from "@/components/Reveal";
import { GraduationCap, Code2, Rocket, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "About — Muhammad Awais",
  description: "Career journey, education, and background of Muhammad Awais, a full-stack & mobile developer in Lahore, Pakistan.",
};

const features = [
  {
    icon: GraduationCap,
    title: "Problem Solver",
    desc: "I enjoy tackling complex problems and turning them into simple, user-friendly solutions.",
  },
  {
    icon: Code2,
    title: "Full-Stack Developer",
    desc: "Building scalable web & mobile applications with modern technologies across the stack.",
  },
  {
    icon: Rocket,
    title: "Fast Learner",
    desc: "I adapt quickly, explore new technologies, and constantly level up my skills.",
  },
  {
    icon: Users,
    title: "Team Player",
    desc: "Great communication and collaboration help me build better products together.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Me"
        titleLines={["A bit about", "how I got here."]}
        description="Software Engineering graduate turned full-stack & mobile developer — here's the journey, education, and what I'm looking for next."
        rightSlot={<CodeStage variant="about" />}
        belowDescription={
          <Reveal delay={0.22} className="mt-9 grid grid-cols-2 gap-x-7 gap-y-6 max-w-md">
            {features.map((f) => (
              <div key={f.title} className="flex items-start gap-3">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-accent-soft flex items-center justify-center">
                  <f.icon size={18} className="text-accent" />
                </div>
                <div>
                  <p className="text-ink font-medium text-[13.5px]">{f.title}</p>
                  <p className="text-text-dim text-xs mt-1 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </Reveal>
        }
      />
      <About />
    </>
  );
}
