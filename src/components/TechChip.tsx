const COLORS: Record<string, string> = {
  "React.js": "#61dafb",
  React: "#61dafb",
  "React / Next.js": "#61dafb",
  "Next.js": "#0f172a",
  "React Native": "#61dafb",
  Flutter: "#02569b",
  "Node.js": "#3c873a",
  NestJS: "#e0234e",
  PostgreSQL: "#336791",
  MongoDB: "#4db33d",
  "REST APIs": "#7b8597",
  Firebase: "#ffca28",
  JWT: "#d97706",
  SQLite: "#0f80cc",
  "Tailwind CSS": "#38bdf8",
  Performance: "#7b8597",
};

export function TechChip({ label }: { label: string }) {
  const color = COLORS[label] ?? "#7b8597";
  return (
    <span className="inline-flex items-center gap-2 text-sm text-text-muted bg-white/90 border border-border-soft rounded-full pl-2.5 pr-4 py-1.5 shadow-sm">
      <span
        className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-bold text-white shrink-0"
        style={{ backgroundColor: color }}
      >
        {label === "REST APIs" ? "{}" : ""}
      </span>
      {label}
    </span>
  );
}
