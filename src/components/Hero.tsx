"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Briefcase, FileText, Download, Mail, MousePointer2, ChevronDown } from "lucide-react";
import { profile } from "@/lib/data";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { HeroOrbit } from "./HeroOrbit";

const socialLinks = [
  { href: profile.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
  { href: profile.github, icon: GithubIcon, label: "GitHub" },
  { href: `mailto:${profile.email}`, icon: Mail, label: "Email" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative pt-28 md:pt-32 pb-16 md:pb-20 px-4 sm:px-6 md:px-8 overflow-hidden section-shell"
    >
      <div className="pointer-events-none absolute inset-0 opacity-55">
        <div className="absolute left-1/2 top-[6%] -translate-x-1/2 w-[clamp(860px,74vw,1120px)] h-[clamp(860px,74vw,1120px)] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.96)_0%,rgba(215,226,244,0.7)_22%,rgba(182,205,232,0.18)_42%,transparent_70%)] blur-2xl" />
        <div className="absolute left-[10%] top-[14%] w-[clamp(260px,24vw,380px)] h-[clamp(260px,24vw,380px)] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.92)_0%,transparent_72%)] blur-3xl" />
        <div className="absolute right-[4%] top-[20%] w-[clamp(220px,18vw,320px)] h-[clamp(220px,18vw,320px)] rounded-full bg-[radial-gradient(circle,rgba(203,230,255,0.58)_0%,transparent_72%)] blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-[0.96fr_1.04fr] gap-12 lg:gap-10 items-center relative z-10">
        <div className="max-w-[32rem]">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mono-label text-[10px] md:text-[11px] text-[#4a7666] mb-4 md:mb-5 flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Software Engineer · Lahore, Pakistan
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-semibold text-[clamp(1.6rem,3vw,2.1rem)] leading-[1.15] tracking-[-0.02em] text-[#4b5563]"
          >
            Hi, I&apos;m
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16 }}
            className="font-display font-semibold text-[clamp(2.1rem,4.6vw,3.4rem)] leading-[1.05] tracking-[-0.03em] text-accent"
          >
            Muhammad Awais
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="font-display font-medium text-[clamp(1.15rem,2vw,1.4rem)] mt-2 text-[#1f2a37]"
          >
            Full-Stack &amp; Mobile Developer
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-5 md:mt-6 max-w-[30rem] text-[15px] md:text-[16px] text-[#4b5563] leading-[1.75]"
          >
            I build modern web and mobile applications using React, Next.js, React Native,
            Flutter, and Node.js/NestJS.
            <br className="hidden sm:block" />
            <br className="hidden sm:block" />
            I&apos;m looking for a junior role or paid internship where I can keep shipping and
            growing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className="mt-7 md:mt-8 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-accent text-white pl-4 pr-4.5 py-2.5 text-sm font-medium shadow-[0_14px_34px_rgba(24,57,47,0.22)]">
              <Briefcase size={15} />
              Available for work
            </span>
            <Link
              href="/resume"
              className="inline-flex items-center gap-2 rounded-full bg-white border border-[#e5ebf2] text-[#1f2a37] px-4.5 py-2.5 text-sm font-medium shadow-[0_4px_10px_rgba(15,23,42,0.05)] hover:-translate-y-0.5 transition-transform"
            >
              <FileText size={15} />
              View Resume
            </Link>
            <a
              href={profile.resumeUrl}
              download
              aria-label="Download resume"
              className="inline-flex items-center justify-center w-[42px] h-[42px] rounded-full bg-white border border-[#e5ebf2] text-[#1f2a37] shadow-[0_4px_10px_rgba(15,23,42,0.05)] hover:-translate-y-0.5 transition-transform shrink-0"
            >
              <Download size={16} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.44 }}
            className="mt-5 flex items-center gap-2.5"
          >
            {socialLinks.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") || href.startsWith("mailto") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-[#e5ebf2] text-[#5b6475] shadow-[0_4px_10px_rgba(15,23,42,0.05)] hover:-translate-y-0.5 hover:text-accent transition-all"
              >
                <Icon size={16} />
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: "easeOut" }}
          className="relative justify-self-center lg:justify-self-end"
        >
          <HeroOrbit />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        className="relative z-10 mt-12 md:mt-14 flex flex-col items-center gap-1.5 text-[#8a94a6]"
      >
        <MousePointer2 size={16} className="rotate-90" />
        <span className="mono-label text-[10px]">Scroll Down</span>
        <ChevronDown size={13} className="text-accent" />
      </motion.div>
    </section>
  );
}
