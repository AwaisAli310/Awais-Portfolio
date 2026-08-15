"use client";

import { motion } from "framer-motion";
import { Code2, Terminal as TerminalIcon, Cloud, Database, Star, Smartphone, Rocket } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

// VS Code "Dark+" inspired token colors
const TOK = {
  kw: "#c586c0", // keyword: const, function, return, true
  fn: "#dcdcaa", // function / built-in names: console, log
  prop: "#9cdcfe", // object properties
  str: "#ce9178", // strings
  num: "#b5cea8", // numbers
  comment: "#6a9955", // comments
  punct: "#d4d4d4", // punctuation / plain
  text: "#d4d4d4",
};

function T({ c, children }: { c: string; children: ReactNode }) {
  return <span style={{ color: c }}>{children}</span>;
}

function Line({ children, indent = 0 }: { children: ReactNode; indent?: number }) {
  return (
    <div style={{ paddingLeft: indent * 16 }} className="whitespace-pre leading-[1.75]">
      {children}
    </div>
  );
}

function AboutCode() {
  return (
    <>
      <Line>
        <T c={TOK.kw}>const</T> <T c={TOK.prop}>developer</T> <T c={TOK.punct}>= {"{"}</T>
      </Line>
      <Line indent={1}>
        <T c={TOK.prop}>name</T>
        <T c={TOK.punct}>: </T>
        <T c={TOK.str}>&quot;Muhammad Awais&quot;</T>
        <T c={TOK.punct}>,</T>
      </Line>
      <Line indent={1}>
        <T c={TOK.prop}>role</T>
        <T c={TOK.punct}>: </T>
        <T c={TOK.str}>&quot;Software Engineer&quot;</T>
        <T c={TOK.punct}>,</T>
      </Line>
      <Line indent={1}>
        <T c={TOK.prop}>focus</T>
        <T c={TOK.punct}>: [</T>
        <T c={TOK.str}>&quot;Full-Stack&quot;</T>
        <T c={TOK.punct}>, </T>
        <T c={TOK.str}>&quot;Mobile&quot;</T>
        <T c={TOK.punct}>, </T>
        <T c={TOK.str}>&quot;Backend&quot;</T>
        <T c={TOK.punct}>],</T>
      </Line>
      <Line indent={1}>
        <T c={TOK.prop}>passion</T>
        <T c={TOK.punct}>: </T>
        <T c={TOK.str}>&quot;Building products that solve</T>
      </Line>
      <Line indent={2}>
        <T c={TOK.str}>real problems&quot;</T>
        <T c={TOK.punct}>,</T>
      </Line>
      <Line indent={1}>
        <T c={TOK.prop}>constantlyLearning</T>
        <T c={TOK.punct}>: </T>
        <T c={TOK.kw}>true</T>
        <T c={TOK.punct}>,</T>
      </Line>
      <Line indent={1}>
        <T c={TOK.prop}>openTo</T>
        <T c={TOK.punct}>: [</T>
        <T c={TOK.str}>&quot;Junior Roles&quot;</T>
        <T c={TOK.punct}>, </T>
        <T c={TOK.str}>&quot;Internships&quot;</T>
        <T c={TOK.punct}>,</T>
      </Line>
      <Line indent={2}>
        <T c={TOK.str}>&quot;Freelance Work&quot;</T>
        <T c={TOK.punct}>]</T>
      </Line>
      <Line>
        <T c={TOK.punct}>{"};"}</T>
      </Line>
      <Line>&nbsp;</Line>
      <Line>&nbsp;</Line>
      <Line>
        <T c={TOK.comment}>{"// Building. Learning. Shipping."}</T>
      </Line>
      <Line>
        <T c={TOK.prop}>console</T>
        <T c={TOK.punct}>.</T>
        <T c={TOK.fn}>log</T>
        <T c={TOK.punct}>(</T>
        <T c={TOK.str}>&quot;Let&apos;s build something amazing!&quot;</T>
        <T c={TOK.punct}>);</T>
      </Line>
    </>
  );
}

function SkillsCode() {
  return (
    <>
      <Line>
        <T c={TOK.comment}>{"// Building products that solve real problems"}</T>
      </Line>
      <Line>
        <T c={TOK.kw}>const</T> <T c={TOK.prop}>developer</T> <T c={TOK.punct}>= {"{"}</T>
      </Line>
      <Line indent={1}>
        <T c={TOK.prop}>skills</T>
        <T c={TOK.punct}>: [</T>
      </Line>
      <Line indent={2}>
        <T c={TOK.str}>&quot;JavaScript&quot;</T>
        <T c={TOK.punct}>, </T>
        <T c={TOK.str}>&quot;TypeScript&quot;</T>
        <T c={TOK.punct}>, </T>
        <T c={TOK.str}>&quot;React&quot;</T>
        <T c={TOK.punct}>, </T>
        <T c={TOK.str}>&quot;Next.js&quot;</T>
        <T c={TOK.punct}>,</T>
      </Line>
      <Line indent={2}>
        <T c={TOK.str}>&quot;React Native&quot;</T>
        <T c={TOK.punct}>, </T>
        <T c={TOK.str}>&quot;Flutter&quot;</T>
        <T c={TOK.punct}>, </T>
        <T c={TOK.str}>&quot;Node.js&quot;</T>
        <T c={TOK.punct}>, </T>
        <T c={TOK.str}>&quot;PostgreSQL&quot;</T>
      </Line>
      <Line indent={1}>
        <T c={TOK.punct}>],</T>
      </Line>
      <Line indent={1}>
        <T c={TOK.prop}>mindset</T>
        <T c={TOK.punct}>: </T>
        <T c={TOK.str}>&quot;Ship. Improve. Repeat.&quot;</T>
        <T c={TOK.punct}>,</T>
      </Line>
      <Line indent={1}>
        <T c={TOK.prop}>passion</T>
        <T c={TOK.punct}>: </T>
        <T c={TOK.str}>&quot;Clean Code &amp; Scalable Solutions&quot;</T>
      </Line>
      <Line>
        <T c={TOK.punct}>{"};"}</T>
      </Line>
      <Line>&nbsp;</Line>
      <Line>
        <T c={TOK.kw}>function</T> <T c={TOK.fn}>build</T>
        <T c={TOK.punct}>() {"{"}</T>
      </Line>
      <Line indent={1}>
        <T c={TOK.kw}>return</T> <T c={TOK.prop}>impact</T>
        <T c={TOK.punct}>;</T>
      </Line>
      <Line>
        <T c={TOK.punct}>{"}"}</T>
      </Line>
    </>
  );
}

function ServicesCode() {
  return (
    <>
      <Line>
        <T c={TOK.kw}>const</T> <T c={TOK.prop}>build</T> <T c={TOK.punct}>= (</T>
        <T c={TOK.prop}>idea</T>
        <T c={TOK.punct}>) =&gt; {"{"}</T>
      </Line>
      <Line indent={1}>
        <T c={TOK.kw}>return</T> <T c={TOK.punct}>{"{"}</T>
      </Line>
      <Line indent={2}>
        <T c={TOK.prop}>design</T>
        <T c={TOK.punct}>: </T>
        <T c={TOK.str}>&quot;modern UI/UX&quot;</T>
        <T c={TOK.punct}>,</T>
      </Line>
      <Line indent={2}>
        <T c={TOK.prop}>code</T>
        <T c={TOK.punct}>: </T>
        <T c={TOK.str}>&quot;clean &amp; scalable&quot;</T>
        <T c={TOK.punct}>,</T>
      </Line>
      <Line indent={2}>
        <T c={TOK.prop}>performance</T>
        <T c={TOK.punct}>: </T>
        <T c={TOK.str}>&quot;optimized&quot;</T>
        <T c={TOK.punct}>,</T>
      </Line>
      <Line indent={2}>
        <T c={TOK.prop}>experience</T>
        <T c={TOK.punct}>: </T>
        <T c={TOK.str}>&quot;delightful&quot;</T>
        <T c={TOK.punct}>,</T>
      </Line>
      <Line indent={1}>
        <T c={TOK.punct}>{"};"}</T>
      </Line>
      <Line>
        <T c={TOK.punct}>{"};"}</T>
      </Line>
      <Line>&nbsp;</Line>
      <Line>
        <T c={TOK.kw}>let</T>
        <T c={TOK.punct}>&apos;s</T>
        <T c={TOK.fn}>buildSomethingAmazing</T>
        <T c={TOK.punct}>();</T>
      </Line>
    </>
  );
}

// Minimum clear space (px) kept between a floating badge and the code window's edge,
// on whichever axis (horizontal or vertical) the badge is anchored outside the window on.
// Two rectangles that don't overlap on at least one axis can never intersect, so clearing
// this gap on the anchor axis alone is sufficient to guarantee the badge never touches the
// window — regardless of the badge's float animation on the other axis.
const FLOAT_GAP = 16;

type HorizontalAnchor = "left" | "right";
type VerticalAnchor = "top" | "bottom";

function FloatBadge({
  children,
  size,
  anchor,
  offset,
  dark = false,
  delay = 0,
}: {
  children: ReactNode;
  /** Badge width/height in px — used to compute the offset that guarantees a clear gap. */
  size: number;
  /** Which edge of the window the badge floats outside of. */
  anchor: HorizontalAnchor | VerticalAnchor;
  /** Position along the *other* axis (e.g. `top: offset` when anchor is "left"/"right"). */
  offset: number | string;
  dark?: boolean;
  delay?: number;
}) {
  const isHorizontal = anchor === "left" || anchor === "right";
  const style: CSSProperties = {
    width: size,
    height: size,
    [anchor]: -(size + FLOAT_GAP),
    [isHorizontal ? "top" : "left"]: offset,
  };

  return (
    <motion.div
      style={style}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay }}
      className={`absolute flex items-center justify-center rounded-2xl shadow-lg ${
        dark ? "bg-accent text-white" : "bg-white text-accent border border-black/5"
      }`}
    >
      {children}
    </motion.div>
  );
}

export function CodeStage({ variant }: { variant: "about" | "skills" | "services" }) {
  const filename = variant === "about" ? "about-me.js" : variant === "skills" ? "skills.js" : "build.js";

  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="relative w-full max-w-[300px] xs:max-w-[340px] sm:max-w-[380px] md:max-w-[440px] mt-4 md:mt-0"
    >
      {/* large dotted circular backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] sm:w-[420px] sm:h-[420px] md:w-[540px] md:h-[540px] rounded-full border border-dashed border-black/[0.08]"
      />

      {/*
        The badges below float fully outside the editor window's edges by design.
        Below the `sm` breakpoint the window has no horizontal slack left to absorb
        that overflow, so the badges (and the smaller sparkle/dot-grid accents) are
        only rendered from `sm:` upward, where the window settles at its max-width
        and leaves enough room on either side for them to sit fully on-screen.
      */}
      <div className="hidden sm:block">
        {/* soft dot-grid patch */}
        <div
          aria-hidden
          className="pointer-events-none absolute -left-10 top-4 w-28 h-28 opacity-60"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(15,23,42,0.18) 1px, transparent 1px)",
            backgroundSize: "10px 10px",
          }}
        />
        {/* scattered decorative sparkles */}
        <Star aria-hidden size={16} className="absolute -left-16 -top-8 text-accent/50 fill-accent/20" />
        <Star aria-hidden size={10} className="absolute right-8 -bottom-12 text-black/15 fill-black/10" />

        {variant === "about" && (
          <>
            <FloatBadge size={48} anchor="left" offset="38%" dark delay={0.3}>
              <TerminalIcon size={20} />
            </FloatBadge>
            <FloatBadge size={56} anchor="right" offset="6%" delay={0}>
              <Code2 size={22} />
            </FloatBadge>
          </>
        )}
        {variant === "skills" && (
          <>
            <FloatBadge size={48} anchor="left" offset="36%" delay={0.2}>
              <Database size={20} />
            </FloatBadge>
            <FloatBadge size={56} anchor="right" offset="2%" delay={0}>
              <Code2 size={22} />
            </FloatBadge>
            <FloatBadge size={56} anchor="right" offset="82%" delay={0.5}>
              <Cloud size={22} />
            </FloatBadge>
          </>
        )}
        {variant === "services" && (
          <>
            <FloatBadge size={44} anchor="left" offset="30%" delay={0.2}>
              <Code2 size={18} />
            </FloatBadge>
            <FloatBadge size={56} anchor="right" offset="4%" delay={0}>
              <Code2 size={22} />
            </FloatBadge>
            <FloatBadge size={52} anchor="right" offset="46%" delay={0.35}>
              <Smartphone size={20} />
            </FloatBadge>
            <FloatBadge size={56} anchor="right" offset="78%" dark delay={0.55}>
              <Rocket size={22} />
            </FloatBadge>
          </>
        )}
      </div>

      {/* editor window */}
      <div className="relative rounded-2xl bg-[#151b23] border border-white/10 shadow-2xl overflow-hidden">
        <div className="flex items-center gap-2 px-3.5 sm:px-4 py-2.5 sm:py-3 border-b border-white/10 bg-white/[0.03]">
          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#ff5f57]" />
          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#febc2e]" />
          <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#28c840]" />
          <span className="mono-label text-[10px] sm:text-[11px] text-white/50 ml-3">{filename}</span>
        </div>
        <div className="p-4 sm:p-5 md:p-6 font-mono text-[11px] xs:text-[12.5px] md:text-[13.5px] overflow-x-auto">
          {variant === "about" ? <AboutCode /> : variant === "skills" ? <SkillsCode /> : <ServicesCode />}
        </div>
      </div>
    </motion.div>
  );
}
