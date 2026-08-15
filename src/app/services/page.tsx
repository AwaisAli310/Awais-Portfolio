import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Services } from "@/components/Services";
import { FeatureRow } from "@/components/FeatureRow";
import { CodeStage } from "@/components/CodeStage";
import { serviceHighlights } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services — Muhammad Awais",
  description: "Freelance and Fiverr services offered by Muhammad Awais — web, mobile, and full-stack development.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        heading={
          <>
            Available for
            <br />
            <span className="text-accent">freelance</span> work.
          </>
        }
        description="Open to Fiverr and direct freelance engagements alongside full-time roles. Here's what I can help build."
        rightSlot={<CodeStage variant="services" />}
        belowDescription={<FeatureRow items={serviceHighlights} className="mt-10" />}
      />
      <Services />
    </>
  );
}
