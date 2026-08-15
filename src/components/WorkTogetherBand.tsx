"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Send, ShieldCheck } from "lucide-react";
import { Reveal } from "./Reveal";

export function WorkTogetherBand() {
  return (
    <Reveal className="max-w-7xl mx-auto px-6 md:px-8 pb-20 md:pb-28">
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0d2b21] to-[#153f31] px-7 md:px-10 py-8 md:py-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="pointer-events-none absolute -top-20 -right-10 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(110,243,196,0.16)_0%,transparent_70%)] blur-3xl" />

        <div className="relative flex items-center gap-4 min-w-0">
          <div className="shrink-0 w-14 h-14 rounded-full bg-white/10 border border-white/15 flex items-center justify-center">
            <Send size={20} className="text-white" />
          </div>
          <div className="min-w-0">
            <p className="mono-label text-[10.5px] text-white/50 mb-1.5">Let&apos;s Work Together</p>
            <h3 className="font-display text-xl md:text-2xl font-semibold text-white">
              Have a project in mind?
            </h3>
            <p className="text-white/60 text-sm mt-1">Let&apos;s turn your idea into a real product.</p>
          </div>
        </div>

        <div className="relative flex flex-col items-start md:items-end gap-2.5 shrink-0 w-full md:w-auto">
          <motion.div whileHover={{ scale: 1.03 }}>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white text-[#0d2b21] px-5 py-3 text-sm font-semibold hover:bg-white/90 transition-colors"
            >
              Get in touch
              <ArrowRight size={15} />
            </Link>
          </motion.div>
          <p className="flex items-center gap-1.5 text-white/45 text-xs">
            <ShieldCheck size={13} />
            Trusted. Transparent. Reliable.
          </p>
        </div>
      </div>
    </Reveal>
  );
}
