"use client";

import { CheckCircle2, Rocket, Shield, Star } from "lucide-react";
import { Reveal } from "./Reveal";

const columns = [
  {
    icon: CheckCircle2,
    title: "Quick Response",
    description: "I usually respond within 24 hours.",
  },
  {
    icon: Shield,
    title: "Professional",
    description: "Clear communication & on-time delivery.",
  },
  {
    icon: Star,
    title: "Passionate",
    description: "I love building products that solve real problems.",
  },
];

export function ContactImpactBand() {
  return (
    <Reveal className="max-w-6xl mx-auto px-6 md:px-8 pb-20 md:pb-28">
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0d2b21] to-[#153f31] px-7 md:px-10 py-8 md:py-9">
        <div className="pointer-events-none absolute -top-16 -right-10 w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(110,243,196,0.14)_0%,transparent_70%)] blur-3xl" />

        <div className="relative flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-10">
          <div className="flex items-start gap-4 lg:max-w-xs shrink-0">
            <div className="shrink-0 w-14 h-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center">
              <Rocket size={22} className="text-white" strokeWidth={1.8} />
            </div>
            <div>
              <h3 className="font-display text-xl md:text-2xl font-semibold text-white leading-snug">
                Let&apos;s create impact together.
              </h3>
              <p className="text-white/55 text-sm mt-1.5">
                Open to opportunities that challenge me to grow and build.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 flex-1 lg:pl-6 lg:border-l lg:border-white/10">
            {columns.map((c) => (
              <div key={c.title} className="flex items-start gap-3">
                <c.icon size={18} className="text-white/70 shrink-0 mt-0.5" strokeWidth={1.8} />
                <div>
                  <p className="text-white text-[14px] font-semibold">{c.title}</p>
                  <p className="text-white/55 text-[12.5px] leading-snug mt-1">{c.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
