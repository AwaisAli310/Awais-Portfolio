"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  titleLines,
  heading,
  description,
  children,
  rightSlot,
  belowDescription,
}: {
  eyebrow: string;
  title?: string;
  /** [line1 (ink), line2 (accent)] — renders a two-line heading like the reference design */
  titleLines?: [string, string];
  /** Full custom heading node — use when only part of a line needs the accent color */
  heading?: ReactNode;
  description?: string;
  children?: ReactNode;
  /** When provided, the hero switches to a two-column layout with this on the right (e.g. a floating code editor) */
  rightSlot?: ReactNode;
  /** Content rendered below the description, inside the left column (e.g. feature icons, badge row) */
  belowDescription?: ReactNode;
}) {
  const computedHeading = titleLines ? (
    <>
      {titleLines[0]}
      <br />
      <span className="text-accent">{titleLines[1]}</span>
    </>
  ) : (
    title
  );
  const finalHeading = heading ?? computedHeading;

  return (
    <section className="relative pt-36 md:pt-44 pb-14 md:pb-20 px-6 md:px-8 overflow-hidden section-shell">
      <div className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(110,243,196,0.16)_0%,transparent_70%)] blur-3xl" />
      <div className="pointer-events-none absolute top-16 left-[-120px] w-[320px] h-[320px] rounded-full bg-[radial-gradient(circle,rgba(92,116,255,0.16)_0%,transparent_70%)] blur-3xl" />

      {rightSlot ? (
        <div className="max-w-7xl mx-auto relative grid md:grid-cols-2 gap-14 md:gap-10 items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mono-label text-[11px] text-text-dim mb-4 flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              {eyebrow}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="font-display font-semibold text-3xl md:text-5xl leading-[1.1] tracking-[-0.03em] text-ink"
            >
              {finalHeading}
            </motion.h1>
            {description && (
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16 }}
                className="mt-5 max-w-md text-base md:text-lg text-text-muted leading-relaxed"
              >
                {description}
              </motion.p>
            )}
            {belowDescription}
          </div>
          <div className="relative flex justify-center md:justify-end">{rightSlot}</div>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto relative">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mono-label text-[11px] text-text-dim mb-4 flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            {eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-display font-semibold text-3xl md:text-5xl leading-[1.1] tracking-[-0.04em] text-ink"
          >
            {finalHeading}
          </motion.h1>
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-5 max-w-xl text-base md:text-lg text-text-muted leading-relaxed"
            >
              {description}
            </motion.p>
          )}
          {belowDescription}
          {children}
        </div>
      )}
    </section>
  );
}
