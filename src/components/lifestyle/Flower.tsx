"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AREAS } from "@/content/lifestyle";

// The petal's box runs from y -102 to -14, so it grows from the centre of the flower at originY 102/88.
const PETAL = "M0,-14 C26,-34 26,-80 0,-102 C-26,-80 -26,-34 0,-14Z";

/** Steadier areas in keppel, softer keppel, then blush and terracotta for the areas asking for attention. */
export const scoreColor = (v: number) =>
  v >= 75 ? "var(--color-keppel)" : v >= 55 ? "color-mix(in oklab, var(--color-keppel) 62%, white)" : v >= 40 ? "var(--color-blush)" : "var(--color-terracotta)";

/**
 * One petal per area of daily life. While answering, each petal grows with the share of its questions answered; on
 * the result each grows to its score, coloured by it, one after another (the page's one orchestrated moment).
 */
export function Flower({ values, result, className = "" }: { values: (number | null)[]; result?: boolean; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="-120 -120 240 240" className={className} role="img" aria-label={result ? "Your score in each of the five areas" : "Progress across the five areas"}>
      {AREAS.map((a, k) => {
        const v = values[k];
        const r = (k * 360) / AREAS.length;
        const s = v == null ? 0 : result ? Math.max(0.28, v / 100) : 0.3 + 0.7 * v;
        return (
          <g key={a} transform={`rotate(${r})`}>
            <path d={PETAL} fill="none" stroke="rgb(255 255 255 / .28)" strokeWidth="1.5" />
            <motion.path
              key={result ? "result" : "progress"}
              d={PETAL}
              style={{ fill: result && v != null ? scoreColor(v) : "var(--color-keppel)", transformBox: "fill-box", originX: 0.5, originY: 102 / 88 }}
              initial={result && !reduce ? { scale: 0, opacity: 0 } : false}
              animate={{ scale: s, opacity: v == null ? 0 : result ? 1 : 0.55 + 0.45 * v }}
              transition={reduce ? { duration: 0 } : { duration: result ? 0.9 : 0.45, delay: result ? 0.25 + k * 0.16 : 0, ease: [0.22, 0.61, 0.36, 1] }}
            />
          </g>
        );
      })}
      <circle r="12" style={{ fill: "var(--color-blush)" }} />
    </svg>
  );
}
