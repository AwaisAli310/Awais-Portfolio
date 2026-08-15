import type { ReactNode } from "react";
import { Code2, Smartphone } from "lucide-react";
import { profile } from "@/lib/data";
import { ReactMark, FlutterMark, NodeMark, NextMark } from "./BrandIcons";
import { ProjectImage } from "./ProjectImage";

// One full revolution of the technology orbit takes 24s — see the
// `orbit-spin` / `orbit-counter-spin` keyframes in globals.css, which drive
// both this layer's rotation and each icon's counter-rotation so the icons
// travel around the circle while staying visually upright.
// Distance of each icon's center from the profile's center, as a percentage
// of the orbit container's width/height — keeps the icons clear of the
// profile photo at every breakpoint without any JS-measured sizing.
const ORBIT_RADIUS_PCT = 40;

const techIcons: { id: string; angleDeg: number; label: string; content: ReactNode }[] = [
  { id: "react", angleDeg: 180, label: "React", content: <ReactMark size={20} /> },
  {
    id: "code",
    angleDeg: 240,
    label: "Code",
    content: <Code2 size={18} className="text-[#18392f]" strokeWidth={1.8} />,
  },
  { id: "flutter", angleDeg: 300, label: "Flutter", content: <FlutterMark size={20} /> },
  { id: "next", angleDeg: 0, label: "Next.js", content: <NextMark size={20} /> },
  { id: "node", angleDeg: 60, label: "Node.js", content: <NodeMark size={20} /> },
  {
    id: "mobile",
    angleDeg: 120,
    label: "Mobile",
    content: <Smartphone size={18} className="text-[#18392f]" strokeWidth={1.8} />,
  },
];

const accentDots = [
  { angleDeg: -90, size: 5 },
  { angleDeg: 30, size: 3 },
  { angleDeg: 165, size: 3 },
];

/**
 * Hero's primary visual: the profile photo, stationary and centered, with the
 * technology icons drifting around it in a slow, linear, continuous orbit.
 * The orbit container rotates a full turn every ORBIT_DURATION_S seconds;
 * each icon counter-rotates at the same rate so its position moves around
 * the circle while its own artwork stays upright. Both animations are plain
 * CSS `transform: rotate()` keyframes, so they're GPU-friendly and are
 * automatically disabled by the project's `prefers-reduced-motion` rule.
 */
export function HeroOrbit() {
  return (
    <div
      className="relative mx-auto aspect-square"
      style={{ width: "clamp(260px, 34vw, 460px)", height: "clamp(260px, 34vw, 460px)" }}
    >
      {/* subtle dotted orbit path */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-45" aria-hidden="true">
        <circle
          cx="50"
          cy="50"
          r={ORBIT_RADIUS_PCT}
          fill="none"
          stroke="rgba(45,106,86,0.22)"
          strokeWidth="0.35"
          strokeDasharray="1.6 3.2"
        />
      </svg>

      {accentDots.map((d) => {
        const rad = (d.angleDeg * Math.PI) / 180;
        const left = (50 + (ORBIT_RADIUS_PCT + 6) * Math.cos(rad)).toFixed(3);
        const top = (50 + (ORBIT_RADIUS_PCT + 6) * Math.sin(rad)).toFixed(3);
        return (
          <span
            key={d.angleDeg}
            aria-hidden="true"
            className="absolute rounded-full bg-accent/50 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${left}%`, top: `${top}%`, width: d.size, height: d.size }}
          />
        );
      })}

      {/* orbiting technology icons */}
      <div className="absolute inset-0 orbit-spin" aria-hidden="true">
        {techIcons.map((t) => {
          const rad = (t.angleDeg * Math.PI) / 180;
          const left = (50 + ORBIT_RADIUS_PCT * Math.cos(rad)).toFixed(3);
          const top = (50 + ORBIT_RADIUS_PCT * Math.sin(rad)).toFixed(3);
          return (
            <div
              key={t.id}
              className="absolute w-10 h-10 sm:w-12 sm:h-12 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${left}%`, top: `${top}%` }}
            >
              <div className="orbit-counter-spin w-full h-full rounded-2xl bg-white border border-[#e5ebf2] shadow-[0_10px_24px_rgba(15,23,42,0.1)] flex items-center justify-center">
                {t.content}
              </div>
            </div>
          );
        })}
      </div>

      {/* profile photo — stationary, the Hero's primary visual */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <div className="relative aspect-square w-[132px] sm:w-[156px] md:w-[176px] lg:w-[204px]">
          <div className="absolute inset-[-9px] rounded-full bg-white/90 border border-[#dbe6ef] shadow-[0_24px_60px_rgba(15,23,42,0.12)]" />
          <div className="absolute inset-[-3px] rounded-full border border-[#2d6a56]/20" />
          <div className="absolute inset-0 rounded-full overflow-hidden border-[3px] border-[#2d6a56] shadow-[0_20px_46px_rgba(15,23,42,0.14)]">
            <ProjectImage
              src={profile.image}
              alt="Muhammad Awais"
              fill
              sizes="(min-width: 1024px) 204px, (min-width: 768px) 176px, 156px"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}
