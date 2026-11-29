import Link from "next/link";
import { TREATMENTS_FINAL, type Speciality } from "@/content/specialities";
import { Cta, Rich, WRAP } from "@/components/treatments/bits";

/**
 * The pieces every Treatments page is built from: the client's design (Treatments – Swetaranya.html) set in the
 * site's own fonts and brand tokens.
 */

export const BAND = "py-[clamp(56px,7vw,104px)]";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="mb-2.5 text-[0.95rem] font-bold text-keppel">{children}</p>;
}

export const H2 = "font-heading text-[clamp(32px,4.2vw,52px)] font-normal leading-[1.05] tracking-[-0.025em] text-balance";

/** A section's title on the left and its introduction on the right. */
export function SectionHead({
  id,
  eyebrow,
  heading,
  intro,
  dark,
}: {
  id?: string;
  eyebrow?: string;
  heading: string;
  intro?: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-[clamp(32px,4vw,52px)] grid items-end gap-[clamp(24px,5vw,80px)] md:grid-cols-[1.2fr_1fr]">
      <div>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h2 id={id} className={`${H2} ${dark ? "text-cream" : "text-nordic"}`}>
          {heading}
        </h2>
      </div>
      {intro && <p className={dark ? "text-cream/75" : "text-ink/75"}><Rich text={intro} /></p>}
    </div>
  );
}

/** The title on the left; the introduction, actions and the page's contents on the right. */
export function TreatmentsHero({ hero, crumb }: { hero: Speciality["hero"]; crumb?: boolean }) {
  return (
    <section className="border-b border-nordic/12 pb-[clamp(32px,4vw,52px)] pt-[clamp(20px,3vw,40px)]">
      <div className={`${WRAP} grid items-center gap-[clamp(24px,4vw,64px)] md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]`}>
        <div>
          <p className="mb-[18px] text-[0.9rem] text-ink/70">
            {crumb ? (
              <>
                <Link href="/treatments" className="text-keppel hover:text-nordic">
                  Treatments
                </Link>{" "}
                / {hero.crumb}
              </>
            ) : (
              hero.crumb
            )}
          </p>
          <h1 className="font-heading text-[clamp(40px,6.4vw,76px)] font-medium leading-[1.02] tracking-[-0.03em] text-balance text-nordic">
            {hero.heading}
          </h1>
        </div>
        <div>
          <p className="mb-3 text-[1.09rem] text-ink/75">{hero.lead}</p>
          {hero.paragraphs.map((p) => (
            <p key={p} className="mb-3">
              <Rich text={p} />
            </p>
          ))}
          <div className="mt-[22px] flex flex-wrap gap-3">
            {hero.ctas.map((c, i) => (
              <Cta key={c} label={c} primary={i === 0} />
            ))}
          </div>
          {hero.jump.length > 0 && (
            <ul className="mt-[18px] gap-x-6 border-t border-nordic/12 pt-[18px] sm:columns-2">
              {hero.jump.map((j) => (
                <li key={j.id}>
                  <a href={`#${j.id}`} className="block py-[5px] text-[0.95rem] hover:text-keppel">
                    {j.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}

/** The closing band: the verse, its meaning, and the way to begin. */
export function FinalBand() {
  const f = TREATMENTS_FINAL;
  return (
    <section className={`on-dark bg-ink text-center text-cream/85 ${BAND}`}>
      <div className={WRAP}>
        <p className="mx-auto mb-2.5 max-w-[24ch] font-heading text-[clamp(24px,3vw,36px)] font-light italic leading-[1.25] text-cream">{f.verse}</p>
        <p className="mb-9 text-keppel">{f.translation}</p>
        <h2 className={`${H2} mb-3 text-cream`}>{f.heading}</h2>
        <p>{f.body}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {f.ctas.map((c, i) => (
            <Cta key={c} label={c} primary={i === 0} dark />
          ))}
        </div>
      </div>
    </section>
  );
}
