import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { Testimonials } from "@/components/Testimonials";
import { CtaBand } from "@/components/CtaBand";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <FeaturedProjects />
      <Testimonials />
      <CtaBand />
    </>
  );
}
