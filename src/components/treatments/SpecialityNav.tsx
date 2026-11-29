"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { SPECIALITY_NAV } from "@/content/treatments-shared";
import { WRAP } from "@/components/treatments/bits";

/** The row of specialities that stays under the header on every Treatments page; the one you are on is filled. */
export function SpecialityNav() {
  const pathname = usePathname();
  const row = useRef<HTMLDivElement>(null);
  const links = [{ slug: "", label: "All treatments" }, ...SPECIALITY_NAV];

  // Keep the current page's pill in view on narrow screens, where the row scrolls sideways.
  useEffect(() => {
    const el = row.current?.querySelector<HTMLElement>("[aria-current=page]");
    if (el && row.current) row.current.scrollLeft = el.offsetLeft - row.current.clientWidth / 2 + el.offsetWidth / 2;
  }, [pathname]);

  return (
    <nav aria-label="Treatments" className="sticky top-[4.75rem] z-30 border-b border-nordic/12 bg-cream sm:top-[5.75rem] min-[1360px]:mt-5">
      <div ref={row} className={`${WRAP} flex gap-2 overflow-x-auto py-2.5 [scrollbar-width:thin]`}>
        {links.map((l) => {
          const href = l.slug ? `/treatments/${l.slug}` : "/treatments";
          const on = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={on ? "page" : undefined}
              className={`flex min-h-10 shrink-0 items-center rounded-pill border px-4 text-[0.88rem] font-bold transition-colors ${
                on ? "border-nordic bg-nordic text-cream" : "border-nordic/12 bg-white text-ink hover:border-keppel"
              }`}
            >
              {l.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
