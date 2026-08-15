import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Skills } from "@/components/Skills";
import { CodeStage } from "@/components/CodeStage";
import { Reveal } from "@/components/Reveal";
import { Code2, Rocket, BookOpen, Puzzle } from "lucide-react";

export const metadata: Metadata = {
  title: "Skills — Muhammad Awais",
  description: "Frontend, mobile, backend, database, and tooling skills used across Muhammad Awais's shipped projects.",
};

const badges = [
  { icon: Code2, label: "Built real projects" },
  { icon: Rocket, label: "Shipped to production" },
  { icon: BookOpen, label: "Always learning" },
  { icon: Puzzle, label: "Problem solver" },
];

export default function SkillsPage() {
  return (
    <>
      <PageHero
        eyebrow="Skills"
        titleLines={["The toolkit,", "end to end."]}
        description="Frontend, mobile, backend, databases, and the tools that hold it all together — grouped by where each one actually gets used."
        rightSlot={<CodeStage variant="skills" />}
        belowDescription={
          <Reveal delay={0.22} className="mt-8 flex flex-wrap gap-3 max-w-md">
            {badges.map((b) => (
              <div
                key={b.label}
                className="flex items-center gap-2.5 rounded-xl bg-white/90 border border-white/10 px-3.5 py-2.5 shadow-sm"
              >
                <b.icon size={16} className="text-accent shrink-0" />
                <span className="text-ink text-[13px] font-medium">{b.label}</span>
              </div>
            ))}
          </Reveal>
        }
      />
      <Skills />
    </>
  );
}
