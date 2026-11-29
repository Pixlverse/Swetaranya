import type { Metadata } from "next";
import Link from "next/link";
import { TREATMENTS_OVERVIEW } from "@/content/specialities";
import { TREATMENT_ICONS } from "@/content/treatments-shared";
import { SpecialityNav } from "@/components/treatments/SpecialityNav";
import { Dot, Rich, WRAP } from "@/components/treatments/bits";
import { BAND, FinalBand, SectionHead, TreatmentsHero } from "@/components/treatments/SpecialityParts";

export const metadata: Metadata = {
  title: "Treatments",
  description: "The nine specialities Swetaranya treats, and how a stay works for every one of them.",
};

/** All nine specialities as cards, then how a stay works (the same for every treatment). */
export default function TreatmentsPage() {
  const { hero, cards, how } = TREATMENTS_OVERVIEW;
  return (
    <>
      <SpecialityNav />
      <TreatmentsHero hero={hero} />

      {/* The nine specialities, each on a leaf-cornered card: its mark and name on a deep green plate, then what
          it covers and the conditions it includes. */}
      <section className="pb-[clamp(56px,7vw,104px)] pt-[clamp(32px,4vw,56px)]" aria-label="Specialities">
        <ul className={`${WRAP} grid grid-cols-[repeat(auto-fill,minmax(min(100%,330px),1fr))] gap-5`}>
          {cards.map((c) => (
            <li key={c.slug} className="flex">
              <Link
                href={`/treatments/${c.slug}`}
                className="group flex w-full flex-col overflow-hidden rounded-bl-[1rem] rounded-br-[2.5rem] rounded-tl-[2.5rem] rounded-tr-[1rem] bg-white shadow-[0_18px_40px_-30px_rgb(29_57_60/0.45)] ring-1 ring-nordic/10 transition-[transform,box-shadow] duration-500 ease-calm hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgb(29_57_60/0.6)] focus-visible:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-keppel motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className="relative isolate flex min-h-[9.5rem] items-end overflow-hidden bg-nordic px-7 pb-6 pt-10">
                  <svg viewBox="0 0 200 200" aria-hidden className="absolute -left-16 -top-24 -z-10 h-64 w-64 fill-none stroke-cream/[0.07]">
                    <circle cx="100" cy="100" r="40" />
                    <circle cx="100" cy="100" r="70" />
                    <circle cx="100" cy="100" r="98" />
                  </svg>
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden
                    className="absolute -bottom-6 right-3 -z-10 h-36 w-36 fill-none stroke-keppel stroke-[0.9] opacity-55 transition-[transform,opacity] duration-700 ease-calm group-hover:-rotate-6 group-hover:scale-110 group-hover:opacity-90 group-focus-visible:opacity-90 motion-reduce:transition-none"
                    dangerouslySetInnerHTML={{ __html: TREATMENT_ICONS[c.icon] }}
                  />
                  <h2 className="max-w-[75%] font-heading text-[clamp(1.6rem,2.2vw,1.95rem)] font-medium leading-[1.1] tracking-[-0.01em] text-cream">{c.title}</h2>
                </div>

                <div className="flex flex-1 flex-col px-7 pb-6 pt-6">
                  <p className="text-[1rem] text-ink/80">
                    <Rich text={c.text} />
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-nordic/10 pt-5">
                    {c.chips.map((chip) => (
                      <li key={chip} className="flex items-start gap-3 text-[0.93rem] leading-snug text-nordic">
                        <svg viewBox="0 0 12 16" aria-hidden className="mt-[0.2em] h-3 w-2.5 shrink-0 fill-keppel">
                          <path d="M6 0C4.2 3.6 0 7.2 0 10.2a6 6 0 0 0 12 0C12 7.2 7.8 3.6 6 0Z" />
                        </svg>
                        {chip}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto flex items-center justify-between gap-4 pt-7 font-bold text-nordic">
                    {c.more.replace(/\s*→$/, "")}
                    <span
                      aria-hidden
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-pill border border-nordic/20 transition-[background-color,border-color,transform] duration-500 ease-calm group-hover:translate-x-1 group-hover:border-keppel group-hover:bg-keppel group-focus-visible:border-keppel group-focus-visible:bg-keppel motion-reduce:transition-none"
                    >
                      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-none stroke-current stroke-[1.8]" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="how" className={`scroll-mt-40 bg-[linear-gradient(transparent,color-mix(in_oklab,var(--color-keppel)_15%,var(--color-cream)))] ${BAND}`}>
        <div className={WRAP}>
          <SectionHead eyebrow={how.eyebrow} heading={how.heading} intro={how.intro} />
          <div className="mb-[22px] grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-4">
            {how.people.map((p) => (
              <div key={p.title} className="flex flex-col gap-2.5 rounded-[24px] border border-nordic/12 bg-white p-[26px]">
                <Dot icon={p.icon} size="lg" />
                <h3 className="font-heading text-[21px] font-medium leading-[1.2] text-nordic">{p.title}</h3>
                <p className="text-[0.97rem] text-ink/75">
                  <Rich text={p.text} />
                </p>
              </div>
            ))}
          </div>
          <div className="rounded-[28px] border border-nordic/12 bg-white p-[clamp(24px,4vw,44px)]">
            <ol className="relative grid gap-[22px] sm:grid-cols-2 lg:grid-cols-4">
              <span aria-hidden className="absolute inset-x-1.5 top-1.5 hidden border-t-2 border-dotted border-keppel/60 lg:block" />
              {how.steps.map((s) => (
                <li key={s.step} className="relative pt-[30px]">
                  <span aria-hidden className="absolute left-0 top-0 h-[13px] w-[13px] rounded-pill bg-keppel" />
                  <p className="text-[0.82rem] font-bold text-keppel">{s.step}</p>
                  <h3 className="mb-2 mt-1 font-heading text-[19px] font-medium leading-[1.2] text-nordic">{s.title}</h3>
                  <p className="text-[0.94rem] text-ink/75">
                    <Rich text={s.text} />
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-[26px] border-t border-nordic/12 pt-[18px] text-[0.94rem] italic text-ink/75">
              <Rich text={how.root} />
            </p>
          </div>
        </div>
      </section>

      <FinalBand />
    </>
  );
}
