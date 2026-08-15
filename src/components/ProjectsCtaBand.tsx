"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Rocket, Star } from "lucide-react";
import { Reveal } from "./Reveal";

export function ProjectsCtaBand() {
  return (
    <Reveal className="max-w-7xl mx-auto px-6 md:px-8 pb-20 md:pb-28">
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0d2b21] to-[#153f31] px-7 md:px-10 py-8 md:py-9 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="pointer-events-none absolute -top-16 -left-10 w-56 h-56 rounded-full bg-[radial-gradient(circle,rgba(110,243,196,0.14)_0%,transparent_70%)] blur-3xl" />
        <Star aria-hidden size={12} className="pointer-events-none absolute top-6 right-10 text-white/30 fill-white/10" />

        <div className="relative flex items-center gap-4 min-w-0">
          <div className="shrink-0 w-14 h-14 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center">
            <Rocket size={22} className="text-white" strokeWidth={1.8} />
          </div>
          <h3 className="font-display text-xl md:text-2xl font-semibold text-white leading-snug max-w-xs">
            Each project is a <span style={{ color: "#6ef3c4" }}>step</span> forward.
          </h3>
        </div>

        <p className="relative text-white/55 text-sm max-w-xs lg:max-w-sm">
          Solving real problems, learning continuously, and shipping products that make an impact.
        </p>

        <motion.div whileHover={{ scale: 1.03 }} className="relative shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-white text-[#0d2b21] px-5 py-3 text-sm font-semibold hover:bg-white/90 transition-colors"
          >
            Let&apos;s build something
            <ArrowUpRight size={15} />
          </Link>
        </motion.div>
      </div>
    </Reveal>
  );
}
