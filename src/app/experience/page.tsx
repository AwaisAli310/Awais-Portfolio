import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Experience } from "@/components/Experience";
import { FeatureRow } from "@/components/FeatureRow";
import { experienceFeatures } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experience — Muhammad Awais",
  description: "Internship and work experience timeline for Muhammad Awais.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        eyebrow="Experience"
        heading={
          <>
            Where the stack
            <br />
            met <span className="text-accent">production.</span>
          </>
        }
        description="A timeline of the internships and roles where I've applied what I've learned to real, shipped work."
        belowDescription={<FeatureRow items={experienceFeatures} className="mt-10 mb-4" />}
      />
      <Experience />
    </>
  );
}
