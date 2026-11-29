"use client";

import { useId, useRef, useState } from "react";
import type { Speciality } from "@/content/specialities";
import { Cta, Dot, Rich } from "@/components/treatments/bits";

type Item = Speciality["conditions"]["items"][number];

/**
 * The conditions in one speciality: a list of tabs (a column on wide screens, a row of pills on phones) and a
 * panel that shows the chosen one in full. Arrow keys move between tabs.
 */
export function ConditionTabs({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const c = items[active];

  const onKey = (e: React.KeyboardEvent) => {
    const n = items.length;
    let i = active;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") i = (active + 1) % n;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") i = (active - 1 + n) % n;
    else return;
    e.preventDefault();
    setActive(i);
    tabs.current[i]?.focus();
  };

  return (
    <div className="grid gap-7 lg:grid-cols-[300px_1fr]">
      <div role="tablist" aria-label="Conditions" aria-orientation="vertical" onKeyDown={onKey} className="flex gap-1.5 overflow-x-auto pb-1.5 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0">
        {items.map((it, i) => {
          const on = i === active;
          return (
            <button
              key={it.name}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${base}-t${i}`}
              aria-selected={on}
              aria-controls={`${base}-panel`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={`flex shrink-0 items-center gap-3 rounded-pill border px-3.5 py-2 text-left outline-none focus-visible:outline-2 focus-visible:outline-keppel lg:rounded-soft lg:border-0 lg:border-b lg:px-3.5 lg:py-[13px] ${
                on ? "border-keppel bg-keppel/15 lg:border-l-[3px] lg:border-b-nordic/12 lg:border-l-keppel" : "border-nordic/12"
              }`}
            >
              <span className="hidden lg:block">
                <Dot icon={it.icon} />
              </span>
              <span className="text-[0.97rem] text-ink">
                {it.name}
                <small className="hidden text-[0.78rem] text-keppel lg:block">{it.short}</small>
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${base}-panel`}
        aria-labelledby={`${base}-t${active}`}
        tabIndex={0}
        aria-live="polite"
        className="relative min-h-[400px] overflow-hidden rounded-[28px] border border-nordic/12 bg-[linear-gradient(160deg,color-mix(in_oklab,var(--color-keppel)_15%,var(--color-cream)),var(--color-white))] p-[clamp(28px,4vw,52px)]"
      >
        <svg viewBox="0 0 300 300" aria-hidden className="absolute -bottom-[60px] -right-[60px] h-[300px] w-[300px] opacity-50">
          <g fill="none" stroke="var(--color-keppel)" strokeOpacity=".35">
            <circle cx="150" cy="150" r="60" />
            <circle cx="150" cy="150" r="100" />
            <circle cx="150" cy="150" r="140" />
          </g>
        </svg>
        <div key={active} className="relative">
          <h3 className="font-heading text-[clamp(30px,3.4vw,44px)] font-normal leading-[1.1] tracking-[-0.02em] text-nordic">{c.title}</h3>
          <p className="mb-[22px] mt-1.5 font-heading text-[1.25rem] text-keppel">{c.sub}</p>
          {c.text.map((t) => (
            <p key={t} className="mb-3 max-w-[52ch] text-[1.03rem]">
              <Rich text={t} />
            </p>
          ))}
          <div className="mt-[26px]">
            <Cta label="Book an Online Consultation" primary />
          </div>
        </div>
      </div>
    </div>
  );
}
