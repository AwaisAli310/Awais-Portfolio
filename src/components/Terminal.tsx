"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

type Line = { prompt?: string; text: string; color?: string; delay?: number };

const LINES: Line[] = [
  { prompt: "awais@lahore", text: "whoami", color: "text-[#4ade80]" },
  { text: "Muhammad Awais — Software Engineer, Full-Stack & Mobile Developer" },
  { prompt: "awais@lahore", text: "cat stack.txt", color: "text-[#4ade80]" },
  { text: "React · Next.js · React Native · Flutter · Node.js/NestJS · Django/Flask" },
  { prompt: "awais@lahore", text: "cat currently.txt", color: "text-[#4ade80]" },
  { text: "Wrapping up final semester, shipping ReciteRight, open to junior roles" },
  { prompt: "awais@lahore", text: "./ping recruiter --status", color: "text-[#4ade80]" },
  { text: "✓ available · ✓ responsive · ✓ ready to onboard fast", color: "text-[#fbbf24]" },
];

export function Terminal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [visibleLines, setVisibleLines] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const done = visibleLines >= LINES.length;

  useEffect(() => {
    if (!inView || done) return;
    const current = LINES[visibleLines];
    if (charCount < current.text.length) {
      const t = setTimeout(() => setCharCount((c) => c + 1), 18 + Math.random() * 22);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setVisibleLines((v) => v + 1);
        setCharCount(0);
      }, 260);
      return () => clearTimeout(t);
    }
  }, [inView, visibleLines, charCount, done]);

  return (
    <div
      ref={ref}
      className="rounded-2xl border border-border bg-[#151619] overflow-hidden card-shadow-lg"
    >
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
        <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
        <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
        <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        <span className="mono-label text-[10px] text-white/40 ml-3">about-me.sh</span>
      </div>
      <div className="p-5 md:p-6 font-mono text-[13px] md:text-sm leading-relaxed min-h-[280px] text-white/90">
        {LINES.slice(0, visibleLines).map((line, i) => (
          <TerminalLine key={i} line={line} full />
        ))}
        {visibleLines < LINES.length && (
          <TerminalLine
            line={{ ...LINES[visibleLines], text: LINES[visibleLines].text.slice(0, charCount) }}
            full={false}
          />
        )}
        {done && (
          <div className="flex items-center gap-1 mt-1">
            <span className="text-[#4ade80]">awais@lahore</span>
            <span className="text-white/40">:~$</span>
            <span className="w-2 h-4 bg-[#4ade80] ml-1 animate-pulse" />
          </div>
        )}
      </div>
    </div>
  );
}

function TerminalLine({ line, full }: { line: Line; full: boolean }) {
  if (line.prompt) {
    return (
      <div className="flex gap-2 flex-wrap">
        <span className="text-[#4ade80]">{line.prompt}</span>
        <span className="text-white/40">:~$</span>
        <span className={line.color ?? "text-text"}>{line.text}</span>
        {!full && <span className="w-1.5 h-4 bg-white/80 animate-pulse" />}
      </div>
    );
  }
  return (
    <div className={`pl-0 mb-3 ${line.color ?? "text-white/60"}`}>
      {line.text}
      {!full && <span className="w-1.5 h-4 bg-white/80 animate-pulse ml-0.5 inline-block align-middle" />}
    </div>
  );
}
