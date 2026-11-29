import Link from "next/link";
import { Pending } from "@/components/site/Pending";
import { TREATMENT_ICONS, type IconId } from "@/content/treatments-shared";
import { whatsappLink } from "@/lib/whatsapp";

/** Small pieces shared by the Treatments pages and their client components. Kept free of the page copy. */

export const WRAP = "mx-auto max-w-[77.5rem] px-[max(4vw,16px)]";

/** Copy with {{fact to confirm}} shown as a pending tag and [label](/path) as a link. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\{\{[^}]+\}\}|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
        const pending = part.match(/^\{\{(.+)\}\}$/);
        if (pending) return <Pending key={i} className="text-[0.8em]">[{pending[1]}]</Pending>;
        const link = part.match(/^\[(.+)\]\((.+)\)$/);
        if (link)
          return (
            <Link key={i} href={link[2]} className="text-keppel underline underline-offset-2 hover:text-nordic">
              {link[1]}
            </Link>
          );
        return part;
      })}
    </>
  );
}

/** A line icon in a soft round. */
export function Dot({ icon, size = "md" }: { icon: IconId; size?: "sm" | "md" | "lg" | "xl" }) {
  const box = { sm: "h-[30px] w-[30px]", md: "h-8 w-8", lg: "h-11 w-11", xl: "h-12 w-12" }[size];
  const svg = { sm: "h-4 w-4", md: "h-4 w-4", lg: "h-[22px] w-[22px]", xl: "h-6 w-6" }[size];
  return (
    <span className={`grid shrink-0 place-items-center rounded-pill bg-keppel/15 ${box}`}>
      <svg viewBox="0 0 24 24" aria-hidden className={`${svg} fill-none stroke-keppel stroke-[1.6]`} dangerouslySetInnerHTML={{ __html: TREATMENT_ICONS[icon] }} />
    </span>
  );
}

const btn = "inline-flex min-h-[46px] items-center gap-2 rounded-pill px-6 text-[0.95rem] font-bold transition-colors duration-300 ease-calm";

/** The page's actions, each linked to where it goes on the site. */
export function Cta({ label, primary, dark }: { label: string; primary?: boolean; dark?: boolean }) {
  const cls = primary
    ? `${btn} bg-keppel text-ink hover:bg-keppel/85`
    : `${btn} border border-dashed ${dark ? "border-cream/70 text-cream hover:bg-cream/10" : "border-nordic text-nordic hover:bg-nordic/5"}`;
  if (/whatsapp/i.test(label))
    return (
      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={cls}>
        {label}
      </a>
    );
  const href = /lifestyle check/i.test(label) ? "/lifestyle-check" : "/book-a-consultation";
  return (
    <Link href={href} className={cls}>
      {label}
    </Link>
  );
}
