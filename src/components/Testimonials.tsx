// "use client";

// import { useState } from "react";
// import { ArrowRight, Quote, Star, X } from "lucide-react";
// import { testimonials } from "@/lib/data";
// import { Reveal, RevealStagger, staggerItem } from "./Reveal";
// import { AnimatePresence, motion } from "framer-motion";

// // Display order + a per-card accent for visual variety, matching the
// // reference layout. Roles/companies are left exactly as they appear in
// // src/lib/data.ts — that's the real, verified detail about each person, so
// // it isn't replaced with placeholder titles from the visual reference.
// const DISPLAY_ORDER = ["Atif Mehar", "Mohsin Farhat", "Waleed Ahmad"];
// const ACCENTS: Record<string, { quote: string; star: string; ring: string; avatarFrom: string; avatarTo: string }> = {
//   "Atif Mehar": {
//     quote: "text-[#2d6a56]",
//     star: "text-[#2d6a56] fill-[#2d6a56]",
//     ring: "border-t-[#2d6a56]",
//     avatarFrom: "from-[#183d30]",
//     avatarTo: "to-[#2d6a56]",
//   },
//   "Mohsin Farhat": {
//     quote: "text-[#3b82f6]",
//     star: "text-[#3b82f6] fill-[#3b82f6]",
//     ring: "border-t-[#3b82f6]",
//     avatarFrom: "from-[#1d4ed8]",
//     avatarTo: "to-[#3b82f6]",
//   },
//   "Waleed Ahmad": {
//     quote: "text-[#8b5cf6]",
//     star: "text-[#8b5cf6] fill-[#8b5cf6]",
//     ring: "border-t-[#8b5cf6]",
//     avatarFrom: "from-[#6d28d9]",
//     avatarTo: "to-[#8b5cf6]",
//   },
// };

// /** Short card preview — the full remark only ever appears in the console popover. */
// function excerpt(text: string, max = 88) {
//   if (text.length <= max) return text;
//   const cut = text.slice(0, max);
//   const trimmed = cut.slice(0, cut.lastIndexOf(" "));
//   return `${trimmed}…`;
// }

// export function Testimonials() {
//   const ordered = DISPLAY_ORDER.map((name) =>
//     testimonials.find((t) => t.author === name)
//   ).filter((t): t is (typeof testimonials)[number] => Boolean(t));

//   // Which card's console is open. Desktop opens it on hover/focus; mobile
//   // opens it on tap. Keeping a single id (rather than per-card state) means
//   // only one console is ever open at a time.
//   const [openAuthor, setOpenAuthor] = useState<string | null>(null);

//   return (
//     <section className="max-w-6xl mx-auto px-6 md:px-8 py-14 md:py-20">
//       <Reveal>
//         <div className="text-center max-w-md mx-auto mb-8 md:mb-10">
//           <span className="mono-label text-[10px] text-text-dim flex items-center justify-center gap-2">
//             <span className="w-1.5 h-1.5 rounded-full bg-accent" />
//             Testimonials
//           </span>
//           <h2 className="font-display text-2xl md:text-3xl font-semibold mt-2 text-ink tracking-tight">
//             What people <span className="text-accent">say.</span>
//           </h2>
//           <p className="text-text-muted text-[13px] leading-relaxed mt-2">
//             Real feedback from clients and collaborators.
//           </p>
//         </div>
//       </Reveal>

//       <RevealStagger className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" stagger={0.08}>
//         {ordered.map((t) => {
//           const accent = ACCENTS[t.author];
//           const isOpen = openAuthor === t.author;

//           return (
//             <motion.div
//               key={t.author}
//               variants={staggerItem}
//               className="relative"
//               onMouseEnter={() => setOpenAuthor(t.author)}
//               onMouseLeave={() => setOpenAuthor((current) => (current === t.author ? null : current))}
//               onKeyDown={(e) => {
//                 if (e.key === "Escape") setOpenAuthor(null);
//               }}
//             >
//               <button
//                 type="button"
//                 onClick={() => setOpenAuthor((current) => (current === t.author ? null : t.author))}
//                 onFocus={() => setOpenAuthor(t.author)}
//                 aria-expanded={isOpen}
//                 aria-label={`Read full testimonial from ${t.author}`}
//                 className={`w-full text-left flex flex-col rounded-2xl bg-white border border-border-soft border-t-2 ${accent.ring} shadow-[0_2px_10px_rgba(15,23,42,0.05)] p-4 transition-shadow hover:shadow-[0_10px_26px_rgba(15,23,42,0.08)] focus-visible:outline-accent`}
//               >
//                 <div className="flex items-center justify-between gap-3 mb-2.5">
//                   <Quote size={16} className={accent.quote} strokeWidth={1.8} />
//                   <div className="flex gap-0.5 shrink-0" aria-hidden="true">
//                     {Array.from({ length: 5 }).map((_, i) => (
//                       <Star key={i} size={10} className={accent.star} />
//                     ))}
//                   </div>
//                 </div>

//                 <p className="text-text-muted text-[13px] leading-[1.55]">{excerpt(t.quote)}</p>

//                 <span className={`inline-flex items-center gap-1 text-[11.5px] font-medium mt-2.5 ${accent.quote}`}>
//                   Read full remark
//                   <ArrowRight size={11} />
//                 </span>

//                 <div className="flex items-center gap-2.5 pt-3 mt-3 border-t border-border-soft">
//                   <div
//                     className={`shrink-0 w-8 h-8 rounded-full bg-gradient-to-br ${accent.avatarFrom} ${accent.avatarTo} flex items-center justify-center text-white font-display font-semibold text-[11px]`}
//                   >
//                     {t.initials}
//                   </div>
//                   <div className="min-w-0">
//                     <p className="text-[12.5px] font-semibold text-ink truncate">{t.author}</p>
//                     <p className="text-[10.5px] text-text-dim truncate">
//                       {t.role} · {t.company}
//                     </p>
//                   </div>
//                 </div>
//               </button>

//               <AnimatePresence>
//                 {isOpen && (
//                   <motion.div
//                     initial={{ opacity: 0, y: 8, scale: 0.97 }}
//                     animate={{ opacity: 1, y: 0, scale: 1 }}
//                     exit={{ opacity: 0, y: 8, scale: 0.97 }}
//                     transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
//                     role="dialog"
//                     aria-label={`Full testimonial from ${t.author}`}
//                     className="absolute z-30 bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 w-[300px] max-w-[88vw] rounded-xl border border-[#1c332c] bg-[#0a1514] shadow-[0_24px_60px_rgba(0,0,0,0.35)] overflow-hidden"
//                   >
//                     <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-white/10">
//                       <div className="flex items-center gap-1.5">
//                         <span className="w-2 h-2 rounded-full bg-[#ff5f57]" aria-hidden="true" />
//                         <span className="w-2 h-2 rounded-full bg-[#febc2e]" aria-hidden="true" />
//                         <span className="w-2 h-2 rounded-full bg-[#28c840]" aria-hidden="true" />
//                         <span className="mono-label text-[9px] text-white/40 ml-2">testimonial.ts</span>
//                       </div>
//                       <button
//                         type="button"
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           setOpenAuthor(null);
//                         }}
//                         className="text-white/40 hover:text-white/80 transition-colors"
//                         aria-label="Close full testimonial"
//                       >
//                         <X size={12} />
//                       </button>
//                     </div>
//                     <div className="px-3.5 py-3">
//                       <p className="font-mono text-[10.5px] text-[#4fd2a0]">
//                         $ testimonial.open(&quot;{t.author}&quot;)
//                       </p>
//                       <p className="text-[12px] text-white/80 leading-[1.6] mt-2.5">
//                         <span className="font-mono text-white/30">&gt; </span>
//                         &quot;{t.quote}&quot;
//                       </p>
//                       <div className="flex items-center justify-between mt-3.5 pt-2.5 border-t border-white/10 font-mono text-[9.5px] text-white/35">
//                         <span>
//                           status: <span className="text-[#4fd2a0]">verified</span>
//                         </span>
//                         <span>
//                           response: <span className="text-[#4fd2a0]">200 OK</span>
//                         </span>
//                       </div>
//                     </div>
//                   </motion.div>
//                 )}
//               </AnimatePresence>
//             </motion.div>
//           );
//         })}
//       </RevealStagger>
//     </section>
//   );
// }


"use client";

import { useState } from "react";
import { ArrowRight, Quote, Star, X, Terminal } from "lucide-react";
import { testimonials } from "@/lib/data";
import { Reveal, RevealStagger, staggerItem } from "./Reveal";
import { AnimatePresence, motion } from "framer-motion";

const DISPLAY_ORDER = ["Atif Mehar", "Mohsin Farhat", "Waleed Ahmad"];

const ACCENTS: Record<
  string,
  {
    quote: string;
    star: string;
    border: string;
    avatarFrom: string;
    avatarTo: string;
    glow: string;
  }
> = {
  "Atif Mehar": {
    quote: "text-[#2d6a56]",
    star: "text-[#2d6a56] fill-[#2d6a56]",
    border: "border-t-[#2d6a56]",
    avatarFrom: "from-[#183d30]",
    avatarTo: "to-[#2d6a56]",
    glow: "shadow-[0_12px_35px_rgba(45,106,86,0.12)]",
  },

  "Mohsin Farhat": {
    quote: "text-[#3b82f6]",
    star: "text-[#3b82f6] fill-[#3b82f6]",
    border: "border-t-[#3b82f6]",
    avatarFrom: "from-[#1d4ed8]",
    avatarTo: "to-[#3b82f6]",
    glow: "shadow-[0_12px_35px_rgba(59,130,246,0.12)]",
  },

  "Waleed Ahmad": {
    quote: "text-[#8b5cf6]",
    star: "text-[#8b5cf6] fill-[#8b5cf6]",
    border: "border-t-[#8b5cf6]",
    avatarFrom: "from-[#6d28d9]",
    avatarTo: "to-[#8b5cf6]",
    glow: "shadow-[0_12px_35px_rgba(139,92,246,0.12)]",
  },
};

function excerpt(text: string, max = 105) {
  if (text.length <= max) return text;

  const cut = text.slice(0, max);
  const trimmed = cut.slice(0, cut.lastIndexOf(" "));

  return `${trimmed}…`;
}

export function Testimonials() {
  const ordered = DISPLAY_ORDER.map((name) =>
    testimonials.find((t) => t.author === name)
  ).filter(
    (t): t is (typeof testimonials)[number] => Boolean(t)
  );

  const [openAuthor, setOpenAuthor] = useState<string | null>(null);

  const activeTestimonial = ordered.find(
    (t) => t.author === openAuthor
  );

  const activeAccent = activeTestimonial
    ? ACCENTS[activeTestimonial.author]
    : null;

  return (
    <>
      <section className="max-w-6xl mx-auto px-6 md:px-8 py-10 md:py-14">
        {/* HEADER */}
        <Reveal>
          <div className="text-center max-w-xl mx-auto mb-7 md:mb-9">
            <span className="mono-label text-[10px] text-text-dim flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              Testimonials
            </span>

            <h2 className="font-display text-2xl md:text-[32px] font-semibold mt-2 text-ink tracking-tight">
              What people{" "}
              <span className="text-accent">say.</span>
            </h2>

            <p className="text-text-muted text-[13px] leading-relaxed mt-2">
              Real feedback from clients and collaborators.
            </p>
          </div>
        </Reveal>

        {/* TESTIMONIAL CARDS */}
        <RevealStagger
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
          stagger={0.08}
        >
          {ordered.map((t) => {
            const accent = ACCENTS[t.author];

            return (
              <motion.article
                key={t.author}
                variants={staggerItem}
                whileHover={{ y: -5 }}
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 25,
                }}
                className={`group relative rounded-2xl bg-white border border-border-soft border-t-2 ${accent.border} overflow-hidden transition-all duration-300 hover:${accent.glow}`}
              >
                <button
                  type="button"
                  onClick={() => setOpenAuthor(t.author)}
                  className="w-full text-left p-4 md:p-[18px] focus-visible:outline-none"
                  aria-label={`Read full testimonial from ${t.author}`}
                >
                  {/* TOP ROW */}
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`flex items-center justify-center w-8 h-8 rounded-lg bg-slate-50 ${accent.quote}`}
                    >
                      <Quote
                        size={15}
                        strokeWidth={1.8}
                      />
                    </div>

                    <div
                      className="flex items-center gap-[2px]"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={10}
                          className={accent.star}
                        />
                      ))}
                    </div>
                  </div>

                  {/* REMARK */}
                  <p className="text-text-muted text-[13px] leading-[1.6] min-h-[63px]">
                    {excerpt(t.quote)}
                  </p>

                  {/* READ MORE */}
                  <div
                    className={`inline-flex items-center gap-1.5 mt-3 text-[11.5px] font-medium ${accent.quote}`}
                  >
                    Read full remark
                    <ArrowRight
                      size={11}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </div>

                  {/* DIVIDER */}
                  <div className="border-t border-border-soft mt-4 pt-3.5">
                    <div className="flex items-center gap-2.5">
                      {/* AVATAR */}
                      <div
                        className={`w-9 h-9 shrink-0 rounded-full bg-gradient-to-br ${accent.avatarFrom} ${accent.avatarTo} flex items-center justify-center text-white font-display font-semibold text-[11px] shadow-sm`}
                      >
                        {t.initials}
                      </div>

                      {/* PERSON */}
                      <div className="min-w-0">
                        <p className="text-[12.5px] font-semibold text-ink truncate">
                          {t.author}
                        </p>

                        <p className="text-[10.5px] text-text-dim truncate mt-0.5">
                          {t.role} · {t.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </button>

                {/* SUBTLE HOVER INDICATOR */}
                <div
                  className={`absolute bottom-0 left-0 h-[2px] w-0 ${accent.quote.replace(
                    "text-",
                    "bg-"
                  )} transition-all duration-300 group-hover:w-full`}
                />
              </motion.article>
            );
          })}
        </RevealStagger>

        {/* SMALL TRUST INDICATOR */}
        <Reveal>
          <div className="flex items-center justify-center gap-2 mt-7">
            <div className="flex -space-x-1">
              {ordered.map((t) => {
                const accent = ACCENTS[t.author];

                return (
                  <div
                    key={t.author}
                    className={`w-6 h-6 rounded-full bg-gradient-to-br ${accent.avatarFrom} ${accent.avatarTo} border-2 border-[#f7f9fc] flex items-center justify-center text-white text-[7px] font-semibold`}
                  >
                    {t.initials}
                  </div>
                );
              })}
            </div>

            <span className="text-[10.5px] text-text-dim">
              Trusted by clients & collaborators
            </span>
          </div>
        </Reveal>
      </section>

      {/* FULL TESTIMONIAL MODAL */}
      <AnimatePresence>
        {activeTestimonial && activeAccent && (
          <>
            {/* BACKDROP */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpenAuthor(null)}
              className="fixed inset-0 z-[80] bg-black/20 backdrop-blur-[3px]"
            />

            {/* MODAL */}
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 15,
                scale: 0.97,
              }}
              transition={{
                duration: 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed z-[90] inset-0 flex items-center justify-center p-5 pointer-events-none"
            >
              <div
                role="dialog"
                aria-modal="true"
                aria-label={`Full testimonial from ${activeTestimonial.author}`}
                className="pointer-events-auto w-full max-w-[520px] rounded-2xl overflow-hidden border border-[#1c332c] bg-[#081311] shadow-[0_30px_100px_rgba(0,0,0,0.35)]"
              >
                {/* TERMINAL HEADER */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />

                    <div className="flex items-center gap-1.5 ml-2">
                      <Terminal
                        size={11}
                        className="text-white/30"
                      />

                      <span className="mono-label text-[9px] text-white/40">
                        testimonial.ts
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setOpenAuthor(null)}
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-white/35 hover:text-white hover:bg-white/[0.06] transition-colors"
                    aria-label="Close testimonial"
                  >
                    <X size={14} />
                  </button>
                </div>

                {/* TERMINAL BODY */}
                <div className="p-5">
                  <div className="font-mono text-[11px] text-[#4fd2a0] mb-4">
                    <span className="text-white/30">$</span>{" "}
                    testimonial.open(
                    <span className="text-[#8be9c2]">
                      "{activeTestimonial.author}"
                    </span>
                    )
                  </div>

                  <div className="flex gap-3">
                    <span className="font-mono text-[#4fd2a0] text-sm mt-0.5">
                      &gt;
                    </span>

                    <p className="text-[13px] md:text-[14px] text-white/80 leading-[1.75]">
                      "{activeTestimonial.quote}"
                    </p>
                  </div>

                  {/* PERSON INFO */}
                  <div className="flex items-center gap-3 mt-5 pt-4 border-t border-white/[0.08]">
                    <div
                      className={`w-9 h-9 rounded-full bg-gradient-to-br ${activeAccent.avatarFrom} ${activeAccent.avatarTo} flex items-center justify-center text-white font-semibold text-[11px]`}
                    >
                      {activeTestimonial.initials}
                    </div>

                    <div>
                      <p className="text-[12px] font-semibold text-white/90">
                        {activeTestimonial.author}
                      </p>

                      <p className="text-[10.5px] text-white/35 mt-0.5">
                        {activeTestimonial.role} ·{" "}
                        {activeTestimonial.company}
                      </p>
                    </div>
                  </div>

                  {/* STATUS */}
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/[0.08] font-mono text-[9.5px]">
                    <span className="text-white/30">
                      status:{" "}
                      <span className="text-[#4fd2a0]">
                        verified
                      </span>
                    </span>

                    <span className="text-white/30">
                      response:{" "}
                      <span className="text-[#4fd2a0]">
                        200 OK
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}