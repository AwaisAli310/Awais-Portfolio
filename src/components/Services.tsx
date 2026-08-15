"use client";

import { services } from "@/lib/data";
import { Reveal, RevealStagger, staggerItem } from "./Reveal";
import { TechChip } from "./TechChip";
import { WorkTogetherBand } from "./WorkTogetherBand";
import { getIcon } from "./icon-map";
import { motion } from "framer-motion";

export function Services() {
  return (
    <>
      <section id="services" className="max-w-7xl mx-auto px-6 md:px-8 py-20 md:py-28 section-shell">
        <Reveal className="text-center max-w-xl mx-auto mb-12 md:mb-16">
          <span className="inline-flex items-center gap-2 mono-label text-[11px] text-text-dim">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            What I Do
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-semibold mt-3 mb-4 text-ink tracking-tight">
            Services I offer
          </h2>
          <p className="text-text-muted">End-to-end solutions tailored to your ideas and goals.</p>
        </Reveal>

        <RevealStagger className="grid sm:grid-cols-2 gap-5 md:gap-6">
          {services.map((service) => {
            const Icon = getIcon(service.icon);
            return (
              <motion.div
                key={service.title}
                variants={staggerItem}
                whileHover={{ y: -4 }}
                className="relative rounded-[24px] bg-white border border-border-soft p-6 md:p-7 shadow-[0_2px_10px_rgba(15,23,42,0.04)] hover:shadow-[0_20px_50px_rgba(15,23,42,0.1)] transition-shadow duration-300"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-11 h-11 rounded-full bg-accent-soft border border-border-soft flex items-center justify-center">
                    <Icon size={19} className="text-accent" strokeWidth={2} />
                  </div>
                  {service.badge && (
                    <span className="mono-label text-[9.5px] text-accent bg-accent-soft border border-accent-dim/20 rounded-full px-3 py-1.5">
                      {service.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-lg md:text-xl font-semibold mb-2.5 text-ink">
                  {service.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed">{service.description}</p>

                <div className="h-px bg-border-soft my-5" />

                <div className="flex flex-wrap gap-2">
                  {service.tech.map((t) => (
                    <TechChip key={t} label={t} />
                  ))}
                </div>
              </motion.div>
            );
          })}
        </RevealStagger>
      </section>

      <WorkTogetherBand />
    </>
  );
}
