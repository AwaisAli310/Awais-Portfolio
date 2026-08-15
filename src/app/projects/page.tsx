import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Projects } from "@/components/Projects";

export const metadata: Metadata = {
  title: "Projects — Muhammad Awais",
  description: "Web, mobile, and full-stack projects built by Muhammad Awais, including ReciteRight and MW Sports.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        heading={
          <>
            Six builds,
            <br />
            <span className="text-accent">four platforms.</span>
          </>
        }
        description="From an AI Flutter Tajweed-correction app to a full-stack e-commerce store — filter by platform below or open a project for the full breakdown."
      />
      <Projects />
    </>
  );
}
