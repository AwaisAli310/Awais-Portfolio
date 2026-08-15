"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { nav } from "@/lib/data";
import { ProjectImage } from "./ProjectImage";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const { scrollYProgress } = useScroll();

  const progress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // const centerNav = nav.filter((item) => item.href !== "/resume");

  const centerNav = nav;

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-4 md:px-6 pt-3 sm:pt-3.5 md:pt-4">
      {/* Scroll Progress */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#2d6a56] to-transparent origin-left z-[60]"
      />

      {/* Main Navbar */}
      <nav
        className={`max-w-5xl mx-auto flex items-center justify-between rounded-full px-3.5 sm:px-4.5 md:px-5 h-[50px] sm:h-[52px] transition-all duration-300 ${
          scrolled
            ? "bg-white/92 backdrop-blur-xl border border-[#e4e9f1] shadow-[0_16px_34px_rgba(15,23,42,0.08)]"
            : "bg-white/85 backdrop-blur-xl border border-[#e4e9f1]/80 shadow-[0_12px_26px_rgba(15,23,42,0.06)]"
        }`}
      >
        {/* Logo + Name */}
        <Link
          href="/"
          className="font-display font-semibold text-[14px] sm:text-[15px] tracking-tight text-ink flex items-center gap-0 shrink-0"
        >
          <span className="relative w-14 h-14 sm:w-16 sm:h-16 shrink-0 -ml-2 -my-2">
            <ProjectImage
              src="logo"
              alt="Muhammad Awais logo"
              fill
              sizes="64px"
              className="object-contain"
              priority
            />
          </span>

          <span className="-ml-1">Awais</span>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-4 xl:gap-5">
          {centerNav.map((item) => (
            <li key={item.href} className="relative">
              <Link
                href={item.href}
                className={`text-[12px] font-medium transition-all duration-200 ${
                  isActive(item.href)
                    ? "text-accent"
                    : "text-[#556070] hover:text-[#111827]"
                }`}
              >
                {item.label}
              </Link>

              {isActive(item.href) && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#2d6a56]"
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 32,
                  }}
                />
              )}
            </li>
          ))}
        </ul>

        {/* Hire Me */}
        <Link
          href="/contact"
          className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-[#18392f] text-white px-3.5 py-1.5 text-[12px] font-medium hover:bg-[#1f4a3e] hover:-translate-y-[1px] transition-all duration-200 shrink-0 shadow-[0_10px_20px_rgba(24,57,47,0.16)]"
        >
          Hire Me
          <ArrowUpRight size={12} />
        </Link>

        {/* Mobile Menu */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-ink p-1.5 -mr-1"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              height: 0,
              opacity: 0,
              y: -4,
            }}
            animate={{
              height: "auto",
              opacity: 1,
              y: 0,
            }}
            exit={{
              height: 0,
              opacity: 0,
              y: -4,
            }}
            transition={{
              duration: 0.22,
              ease: "easeOut",
            }}
            className="lg:hidden overflow-hidden max-w-5xl mx-auto mt-2 rounded-[24px] bg-white/92 backdrop-blur-xl border border-[#e4e9f1] card-shadow"
          >
            <ul className="px-5 py-4 flex flex-col gap-3.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`text-sm font-medium transition-colors ${
                      isActive(item.href)
                        ? "text-accent"
                        : "text-text-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}

              <li className="pt-0.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#18392f] text-white px-4 py-1.5 text-sm font-medium w-fit"
                >
                  Hire Me
                  <ArrowUpRight size={13} />
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}