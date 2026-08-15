"use client";

import { motion } from "framer-motion";
import { getIcon } from "./icon-map";

export function FeatureRow({
  items,
  className = "",
}: {
  items: readonly { icon: string; title: string; subtitle: string }[];
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap gap-x-8 gap-y-6 ${className}`}>
      {items.map((item, i) => {
        const Icon = getIcon(item.icon);
        return (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 + i * 0.06 }}
            className="flex items-start gap-3 min-w-[180px]"
          >
            <div className="shrink-0 w-10 h-10 rounded-xl bg-accent-soft border border-border-soft flex items-center justify-center">
              <Icon size={17} className="text-accent" strokeWidth={2} />
            </div>
            <div>
              <p className="text-[13.5px] font-semibold text-ink leading-snug">{item.title}</p>
              <p className="text-[12.5px] text-text-muted leading-snug mt-0.5">{item.subtitle}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
