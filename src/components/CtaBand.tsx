// "use client";

// import Link from "next/link";
// import { motion } from "framer-motion";
// import { ArrowUpRight, Briefcase, GraduationCap, Code2, Zap } from "lucide-react";
// import { Reveal } from "./Reveal";

// const offers = [
//   { icon: Briefcase, label: "Junior Roles", subtitle: "Start your career" },
//   { icon: GraduationCap, label: "Paid Internships", subtitle: "Learn & grow" },
//   { icon: Code2, label: "Freelance Projects", subtitle: "Flexible collaboration" },
//   { icon: Zap, label: "Quick Turnaround", subtitle: "On-time delivery" },
// ];

// export function CtaBand() {
//   return (
//     <section className="max-w-5xl mx-auto px-6 md:px-8 pb-14 md:pb-20">
//       <Reveal>
//         <div
//           className="relative overflow-hidden rounded-[28px] border border-[#16302a] px-6 md:px-10 py-8 md:py-10"
//           style={{
//             background:
//               "radial-gradient(circle at 85% 15%, rgba(78,166,139,0.14), transparent 55%), linear-gradient(160deg, #0a1514 0%, #071210 55%, #0a1716 100%)",
//           }}
//         >
//           {/* grid texture */}
//           <div
//             className="pointer-events-none absolute inset-0 opacity-[0.05]"
//             style={{
//               backgroundImage:
//                 "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
//               backgroundSize: "42px 42px",
//             }}
//             aria-hidden="true"
//           />
//           {/* stars */}
//           <div className="pointer-events-none absolute inset-0 star-dust opacity-40" aria-hidden="true" />

//           {/* glows */}
//           <div className="pointer-events-none absolute -top-20 -left-16 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(79,210,160,0.18)_0%,transparent_70%)] blur-3xl" />
//           <div className="pointer-events-none absolute -bottom-24 right-1/3 w-72 h-72 rounded-full bg-[radial-gradient(circle,rgba(92,150,255,0.12)_0%,transparent_70%)] blur-3xl" />

//           <div className="relative grid lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-10 items-center">
//             {/* left */}
//             <div>
//               <span className="inline-flex items-center gap-2 mono-label text-[10px] text-[#4fd2a0] bg-white/5 border border-white/10 rounded-full px-3 py-1.5 mb-4">
//                 <span className="w-1.5 h-1.5 rounded-full bg-[#4fd2a0] animate-pulse" />
//                 Let&apos;s Work Together
//               </span>

//               <h2 className="font-display text-2xl md:text-[2.2rem] font-semibold text-white tracking-tight leading-[1.1]">
//                 Let&apos;s build something
//                 <br />
//                 <span className="text-[#4fd2a0]">worth shipping.</span>
//               </h2>

//               <p className="text-white/60 mt-3 max-w-md text-[13.5px] leading-relaxed">
//                 Open to junior developer roles, paid internships, freelance opportunities, and
//                 exciting collaborations.
//               </p>

//               <motion.div whileHover={{ scale: 1.03 }} className="inline-block mt-5">
//                 <Link
//                   href="/contact"
//                   className="inline-flex items-center gap-2 rounded-full bg-white text-[#07120f] px-5 py-2.5 text-[13px] font-semibold hover:bg-white/90 transition-colors"
//                 >
//                   Get In Touch
//                   <ArrowUpRight size={14} />
//                 </Link>
//               </motion.div>

//               <p className="flex items-center gap-2 text-white/45 text-[12px] mt-4">
//                 <span className="w-1.5 h-1.5 rounded-full bg-[#4fd2a0] animate-pulse" />
//                 Available for new opportunities
//               </p>
//             </div>

//             {/* right — icon cards */}
//             <div className="grid grid-cols-2 gap-3">
//               {offers.map(({ icon: Icon, label, subtitle }, i) => (
//                 <motion.div
//                   key={label}
//                   initial={{ opacity: 0, y: 12 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true, margin: "-60px" }}
//                   transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
//                   whileHover={{ y: -3 }}
//                   className="rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-md p-3.5 hover:border-[#4fd2a0]/40 hover:bg-white/[0.06] transition-colors"
//                 >
//                   <div className="w-8 h-8 rounded-lg bg-[#4fd2a0]/12 border border-[#4fd2a0]/25 flex items-center justify-center mb-2.5">
//                     <Icon size={14} className="text-[#4fd2a0]" strokeWidth={1.8} />
//                   </div>
//                   <p className="text-white text-[12.5px] font-medium">{label}</p>
//                   <p className="text-white/45 text-[11px] mt-0.5">{subtitle}</p>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </Reveal>
//     </section>
//   );
// }

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  Code2,
  Zap,
} from "lucide-react";
import { Reveal } from "./Reveal";

const offers = [
  {
    icon: Briefcase,
    label: "Junior Roles",
    subtitle: "Start my career",
  },
  {
    icon: GraduationCap,
    label: "Paid Internships",
    subtitle: "Learn & grow",
  },
  {
    icon: Code2,
    label: "Freelance Projects",
    subtitle: "Flexible collaboration",
  },
  {
    icon: Zap,
    label: "Quick Turnaround",
    subtitle: "On-time delivery",
  },
];

export function CtaBand() {
  return (
    <section className="max-w-6xl mx-auto px-6 md:px-8 pb-16 md:pb-24">
      <Reveal>
        <div
          className="
            relative overflow-hidden
            rounded-[30px]
            border border-[#16352d]
            px-7 py-8
            sm:px-8 sm:py-9
            md:px-10 md:py-10
            lg:px-12 lg:py-12
          "
          style={{
            background:
              "radial-gradient(circle at 88% 10%, rgba(78,166,139,0.12), transparent 38%), linear-gradient(145deg, #091613 0%, #07110f 52%, #0a1714 100%)",
          }}
        >
          {/* Subtle technical grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.7) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
            aria-hidden="true"
          />

          {/* Soft ambient glow */}
          <div
            className="
              pointer-events-none
              absolute
              -top-32
              -right-24
              h-80
              w-80
              rounded-full
              bg-[#4fd2a0]/[0.07]
              blur-3xl
            "
            aria-hidden="true"
          />

          <div
            className="
              pointer-events-none
              absolute
              -bottom-40
              -left-32
              h-80
              w-80
              rounded-full
              bg-[#2d6a56]/[0.08]
              blur-3xl
            "
            aria-hidden="true"
          />

          {/* Very subtle technical marks */}
          <div
            className="pointer-events-none absolute right-10 top-8 hidden md:flex items-center gap-8 text-white/10"
            aria-hidden="true"
          >
            <span className="text-xs font-mono">01</span>
            <span className="h-px w-10 bg-white/10" />
            <span className="text-xs font-mono">/</span>
            <span className="text-xs font-mono">DEV</span>
          </div>

          <div className="relative grid lg:grid-cols-[1.12fr_0.88fr] gap-10 lg:gap-12 items-center">
            {/* LEFT CONTENT */}
            <div className="max-w-xl">
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-[#4fd2a0]/20
                  bg-[#4fd2a0]/[0.05]
                  px-3.5
                  py-1.5
                  mb-5
                "
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4fd2a0] opacity-50" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#4fd2a0]" />
                </span>

                <span className="mono-label text-[9.5px] tracking-[0.16em] text-[#4fd2a0]">
                  LET&apos;S WORK TOGETHER
                </span>
              </motion.div>

              {/* Heading */}
              <motion.h2
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="
                  font-display
                  text-[2.35rem]
                  sm:text-[2.7rem]
                  md:text-[3rem]
                  lg:text-[3.2rem]
                  font-semibold
                  tracking-tight
                  leading-[1.02]
                  text-white
                "
              >
                Let&apos;s build something
                <br />
                <span className="text-[#4fd2a0]">
                  worth shipping.
                </span>
              </motion.h2>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="
                  mt-5
                  max-w-[510px]
                  text-[13.5px]
                  sm:text-[14px]
                  leading-7
                  text-white/55
                "
              >
                Open to junior developer roles, paid internships, freelance
                projects, and meaningful collaborations where I can build,
                learn, and create real impact.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="
                  flex
                  flex-wrap
                  items-center
                  gap-3
                  mt-7
                "
              >
                <motion.div
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Link
                    href="/contact"
                    className="
                      inline-flex
                      items-center
                      justify-center
                      gap-2
                      rounded-full
                      bg-white
                      text-[#07120f]
                      px-5
                      py-3
                      text-[13px]
                      font-semibold
                      shadow-[0_8px_25px_rgba(0,0,0,0.15)]
                      transition-all
                      hover:bg-[#f5fffb]
                    "
                  >
                    Get In Touch
                    <ArrowUpRight size={15} strokeWidth={2} />
                  </Link>
                </motion.div>

                <motion.div
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Link
                    href="/projects"
                    className="
                      inline-flex
                      items-center
                      justify-center
                      gap-2
                      rounded-full
                      border
                      border-white/15
                      bg-white/[0.035]
                      px-5
                      py-3
                      text-[13px]
                      font-medium
                      text-white/85
                      backdrop-blur-sm
                      transition-all
                      hover:border-[#4fd2a0]/40
                      hover:bg-[#4fd2a0]/[0.07]
                      hover:text-white
                    "
                  >
                    View Projects
                    <ArrowUpRight size={14} />
                  </Link>
                </motion.div>
              </motion.div>

              {/* Availability */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.22 }}
                className="flex items-center gap-2 mt-5"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4fd2a0] opacity-40" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4fd2a0]" />
                </span>

                <span className="text-[11.5px] text-white/40">
                  Available for new opportunities
                </span>
              </motion.div>
            </div>

            {/* VERTICAL DIVIDER */}
            <div
              className="
                hidden
                lg:block
                absolute
                left-[55%]
                top-4
                bottom-4
                w-px
                bg-gradient-to-b
                from-transparent
                via-white/10
                to-transparent
              "
              aria-hidden="true"
            />

            {/* RIGHT SIDE */}
            <div className="relative">
              {/* Small heading */}
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                className="mb-4"
              >
                <p className="mono-label text-[9.5px] tracking-[0.15em] text-white/35">
                  WHAT I&apos;M OPEN TO
                </p>
              </motion.div>

              {/* Opportunity Grid */}
              <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
                {offers.map(
                  ({ icon: Icon, label, subtitle }, i) => (
                    <motion.div
                      key={label}
                      initial={{
                        opacity: 0,
                        y: 12,
                      }}
                      whileInView={{
                        opacity: 1,
                        y: 0,
                      }}
                      viewport={{
                        once: true,
                        margin: "-50px",
                      }}
                      transition={{
                        duration: 0.45,
                        delay: 0.08 + i * 0.07,
                      }}
                      whileHover={{
                        y: -3,
                      }}
                      className="
                        group
                        relative
                        overflow-hidden
                        rounded-2xl
                        border
                        border-white/[0.09]
                        bg-white/[0.035]
                        p-4
                        transition-all
                        duration-300
                        hover:border-[#4fd2a0]/30
                        hover:bg-[#4fd2a0]/[0.045]
                      "
                    >
                      {/* Hover glow */}
                      <div
                        className="
                          pointer-events-none
                          absolute
                          -right-8
                          -top-8
                          h-20
                          w-20
                          rounded-full
                          bg-[#4fd2a0]/[0.08]
                          blur-2xl
                          opacity-0
                          transition-opacity
                          duration-300
                          group-hover:opacity-100
                        "
                      />

                      <div
                        className="
                          relative
                          flex
                          h-9
                          w-9
                          items-center
                          justify-center
                          rounded-xl
                          border
                          border-[#4fd2a0]/20
                          bg-[#4fd2a0]/[0.07]
                          transition-all
                          duration-300
                          group-hover:border-[#4fd2a0]/40
                          group-hover:bg-[#4fd2a0]/[0.12]
                        "
                      >
                        <Icon
                          size={15}
                          className="text-[#4fd2a0]"
                          strokeWidth={1.8}
                        />
                      </div>

                      <div className="relative mt-4">
                        <p className="text-[13px] font-semibold text-white/90">
                          {label}
                        </p>

                        <p className="mt-1 text-[10.5px] leading-5 text-white/38">
                          {subtitle}
                        </p>
                      </div>

                      {/* Tiny arrow */}
                      <ArrowUpRight
                        size={13}
                        className="
                          absolute
                          right-3.5
                          top-3.5
                          text-white/15
                          transition-all
                          duration-300
                          group-hover:text-[#4fd2a0]/70
                          group-hover:translate-x-0.5
                          group-hover:-translate-y-0.5
                        "
                      />
                    </motion.div>
                  )
                )}
              </div>

              {/* Bottom mini statement */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className="
                  mt-4
                  flex
                  items-center
                  gap-2
                  text-[10.5px]
                  text-white/25
                "
              >
                <Code2 size={12} className="text-[#4fd2a0]/60" />
                <span>Building clean products with modern technology</span>
              </motion.div>
            </div>
          </div>

          {/* Bottom subtle line */}
          <div
            className="
              pointer-events-none
              absolute
              bottom-0
              left-[8%]
              right-[8%]
              h-px
              bg-gradient-to-r
              from-transparent
              via-[#4fd2a0]/20
              to-transparent
            "
            aria-hidden="true"
          />
        </div>
      </Reveal>
    </section>
  );
}