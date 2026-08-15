"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, Rocket, Layers, GraduationCap } from "lucide-react";
import { stats } from "@/lib/data";

const ICONS = { briefcase: Briefcase, rocket: Rocket, layers: Layers, cap: GraduationCap };

export function Stats() {
  return (
    <section className="px-4 sm:px-6 md:px-8 pt-8 md:pt-12 relative z-10 section-shell">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 rounded-[22px] bg-white border border-[#e6ebf2] shadow-[0_14px_40px_rgba(15,23,42,0.06)] overflow-hidden"
      >
        {stats.map((s) => {
          const Icon = ICONS[s.icon];
          return (
            <motion.div
              key={s.label}
              className="flex items-center gap-3 sm:gap-3.5 px-4 md:px-5 py-4 md:py-4.5 border-[#edf1f6] border-b border-r [&:nth-child(even)]:border-r-0 [&:nth-child(n+3)]:border-b-0 sm:[&:nth-child(even)]:border-r sm:border-b-0 sm:last:border-r-0"
            >
              <div className="w-10 h-10 shrink-0 rounded-xl bg-[#eef7f1] border border-[#dfece4] flex items-center justify-center shadow-[0_4px_12px_rgba(45,106,86,0.08)]">
                <Icon size={18} className="text-accent" strokeWidth={2.1} />
              </div>
              <div className="min-w-0">
                <StatValue value={s.value} />
                <p className="mono-label text-[10px] md:text-[11px] text-accent mt-0.5">{s.label}</p>
                <p className="text-[12px] md:text-[13px] text-[#5d6878] mt-0.5 truncate">{s.sub}</p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}

function StatValue({ value }: { value: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(value.match(/^\d+$/) ? "0" : value);

  useEffect(() => {
    if (!inView) return;
    const isPlainNumber = /^\d+$/.test(value);
    if (!isPlainNumber) {
      setDisplay(value);
      return;
    }
    const target = parseInt(value, 10);
    const duration = 900;
    const start = performance.now();

    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(String(Math.round(target * eased)));
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <div ref={ref} className="font-display text-[clamp(1.7rem,2.2vw,2.4rem)] font-semibold text-[#0b1728] leading-none tracking-[-0.05em]">
      {display}
    </div>
  );
}
