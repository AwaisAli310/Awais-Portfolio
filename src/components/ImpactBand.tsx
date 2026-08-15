"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import { Reveal } from "./Reveal";
import { getIcon } from "./icon-map";

export function ImpactBand({
  stats,
}: {
  stats: readonly { value: string; label: string; icon: string }[];
}) {
  return (
    <Reveal className="max-w-6xl mx-auto px-6 md:px-8 pb-20 md:pb-28">
      <div className="rounded-[26px] bg-white border border-border-soft shadow-[0_2px_10px_rgba(15,23,42,0.04)] p-6 md:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-10">
          <div className="flex items-start gap-4 lg:max-w-xs shrink-0">
            <div className="shrink-0 w-12 h-12 rounded-2xl bg-[#183d30] flex items-center justify-center">
              <TrendingUp size={20} className="text-white" />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-ink mb-1.5">The Impact</h3>
              <p className="text-text-muted text-sm leading-relaxed mb-4">
                Turning ideas into products and contributing to teams that deliver results.
              </p>
              <motion.div whileHover={{ scale: 1.03 }} className="inline-block">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#183d30] text-white px-4 py-2.5 text-[13px] font-medium hover:bg-[#123023] transition-colors"
                >
                  Let&apos;s build together
                  <ArrowUpRight size={14} />
                </Link>
              </motion.div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-6 flex-1 lg:pl-6 lg:border-l lg:border-border-soft">
            {stats.map((s) => {
              const Icon = getIcon(s.icon);
              return (
                <div key={s.label} className="flex flex-col items-center text-center gap-2 px-2">
                  <div className="w-11 h-11 rounded-xl bg-accent-soft border border-border-soft flex items-center justify-center">
                    <Icon size={18} className="text-accent" strokeWidth={2} />
                  </div>
                  <p className="font-display text-2xl md:text-3xl font-semibold text-ink tracking-tight">
                    {s.value}
                  </p>
                  <p className="text-[12.5px] text-text-muted leading-snug">{s.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
