import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SPECIALITIES, getSpeciality } from "@/content/specialities";
import { SPECIALITY_NAV } from "@/content/treatments-shared";
import { SpecialityNav } from "@/components/treatments/SpecialityNav";
import { ConditionTabs } from "@/components/treatments/ConditionTabs";
import { Dot, Rich, WRAP } from "@/components/treatments/bits";
import { BAND, FinalBand, H2, SectionHead, TreatmentsHero } from "@/components/treatments/SpecialityParts";

export const dynamicParams = false;
export const generateStaticParams = () => SPECIALITIES.map((s) => ({ speciality: s.slug }));

export async function generateMetadata({ params }: PageProps<"/treatments/[speciality]">): Promise<Metadata> {
  const s = getSpeciality((await params).speciality);
  return s ? { title: s.hero.crumb, description: s.hero.lead } : {};
}

const SECTION = "scroll-mt-40";
const CARD = "rounded-[22px] border border-nordic/12 bg-white";

/**
 * One speciality, in the order the client's page sets out: who it is for, the conditions, how Ayurveda sees it
 * (the dark band), how we treat, what to know before coming, questions, then on to the next speciality.
 */
export default async function SpecialityPage({ params }: PageProps<"/treatments/[speciality]">) {
  const s = getSpeciality((await params).speciality);
  if (!s) notFound();
  const at = SPECIALITY_NAV.findIndex((n) => n.slug === s.slug);
  const prev = SPECIALITY_NAV[at - 1];
  const next = SPECIALITY_NAV[at + 1];
  const { signs, conditions, ayurveda, treatment, before, faq } = s;

  return (
    <>
      <SpecialityNav />
      <TreatmentsHero hero={s.hero} crumb />

      <section id="signs" className={`${SECTION} ${BAND}`}>
        <div className={WRAP}>
          <SectionHead heading={signs.heading} intro={signs.intro} />
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,210px),1fr))] gap-3.5">
            {signs.items.map((it) => (
              <li key={it.title} className={`${CARD} p-[22px]`}>
                <p className="mb-2 flex items-center gap-2.5 font-heading text-[20px] font-medium text-nordic">
                  <Dot icon={it.icon} size="sm" />
                  {it.title}
                </p>
                <p>
                  <Rich text={it.text} />
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="conditions" className={`${SECTION} ${BAND} pt-0`}>
        <div className={WRAP}>
          <SectionHead eyebrow={conditions.eyebrow} heading={conditions.heading} intro={conditions.intro} />
          <ConditionTabs items={conditions.items} />
          {conditions.note && (
            <p className="mt-[18px] max-w-[90ch] rounded-[16px] bg-keppel/15 px-[18px] py-3.5">
              <Rich text={conditions.note} />
            </p>
          )}
        </div>
      </section>

      <section id="ayurveda" className={`on-dark ${SECTION} bg-nordic text-cream/85 ${BAND}`}>
        <div className={WRAP}>
          <SectionHead eyebrow={ayurveda.eyebrow} heading={ayurveda.heading} intro={ayurveda.intro} dark />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,270px),1fr))] gap-4">
            {ayurveda.cards.map((c) => (
              <div key={c.title} className="rounded-[24px] border border-cream/12 bg-cream/[0.06] p-[26px]">
                <h3 className="mb-2.5 font-heading text-[22px] font-medium leading-[1.2] text-cream">{c.title}</h3>
                {c.paragraphs.map((p) => (
                  <p key={p} className="mb-3 text-[0.97rem] text-cream/80">
                    <Rich text={p} />
                  </p>
                ))}
                {c.chips && (
                  <ul className="mb-3 mt-1.5 flex flex-wrap gap-2">
                    {c.chips.map((g) => (
                      <li key={g} className="rounded-pill border border-cream/25 px-3 py-1 text-[0.84rem]">
                        {g}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          {ayurveda.healing && (
            <>
              <h3 className="mt-11 font-heading text-[26px] font-medium leading-[1.2] text-cream">
                {ayurveda.healing.heading} <span className="font-normal text-keppel">· {ayurveda.healing.source}</span>
              </h3>
              <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))] gap-4">
                {ayurveda.healing.items.map((h) => (
                  <div key={h.title} className="rounded-[24px] border border-cream/12 bg-keppel/[0.14] p-[26px]">
                    <p className="mb-1.5 text-[0.84rem] text-keppel">{h.label}</p>
                    <h4 className="mb-2.5 font-heading text-[22px] font-medium leading-[1.2] text-cream">{h.title}</h4>
                    <p className="text-[0.97rem] text-cream/80">
                      <Rich text={h.text} />
                    </p>
                  </div>
                ))}
              </div>
            </>
          )}

          <p className="mt-[22px] max-w-[85ch] border-t border-cream/15 pt-5 text-cream/80">
            <Rich text={ayurveda.closing} />
          </p>
        </div>
      </section>

      <section id="treatment" className={`${SECTION} ${BAND}`}>
        <div className={WRAP}>
          <SectionHead eyebrow={treatment.eyebrow} heading={treatment.heading} intro={treatment.intro} />
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,330px),1fr))] gap-4">
            {treatment.items.map((t) => (
              <li key={t.title} className={`${CARD} grid grid-cols-[44px_1fr] gap-4 p-6`}>
                <Dot icon={t.icon} size="lg" />
                <div>
                  <h3 className="mb-1.5 font-heading text-[20px] font-medium leading-[1.2] text-nordic">{t.title}</h3>
                  <p className="text-[0.97rem] text-ink/75">
                    <Rich text={t.text} />
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="before" className={`${SECTION} bg-[linear-gradient(transparent,color-mix(in_oklab,var(--color-keppel)_15%,var(--color-cream)))] ${BAND}`}>
        <div className={WRAP}>
          <SectionHead eyebrow={before.eyebrow} heading={before.heading} intro={before.intro} />
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-4">
            {before.items.map((p) => (
              <div key={p.title} className="flex flex-col gap-2.5 rounded-[24px] border border-nordic/12 bg-white p-[26px]">
                <Dot icon={p.icon} size="lg" />
                <h3 className="font-heading text-[21px] font-medium leading-[1.2] text-nordic">{p.title}</h3>
                <p className="text-[0.97rem] text-ink/75">
                  <Rich text={p.text} />
                </p>
                {p.more && (
                  <Link href={`/treatments#${p.more.scroll}`} className="mt-auto pt-1.5 text-[0.95rem] font-bold text-keppel hover:text-nordic">
                    {p.more.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
          {before.alert && (
            <p className="mt-4 rounded-[16px] bg-clay px-5 py-4 font-bold text-cream" role="note">
              <Rich text={before.alert} />
            </p>
          )}
        </div>
      </section>

      <section id="faq" className={`${SECTION} ${BAND}`}>
        <div className={WRAP}>
          <h2 className={`${H2} mb-[clamp(32px,4vw,52px)] text-nordic`}>{faq.heading}</h2>
          <div className="max-w-[900px]">
            {faq.items.map((f) => (
              <details key={f.q} className="group border-b border-nordic/12">
                <summary className="relative cursor-pointer list-none py-5 pr-10 font-heading text-[20px] font-medium text-nordic [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden className="absolute right-1.5 top-4 text-[26px] text-keppel transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none">
                    +
                  </span>
                </summary>
                <p className="max-w-[70ch] pb-5 text-ink/75">
                  <Rich text={f.a} />
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <nav aria-label="More treatments" className={`${WRAP} flex flex-wrap justify-between gap-3 pb-7 pt-2`}>
        {prev ? <PnLink href={`/treatments/${prev.slug}`}>← {prev.label}</PnLink> : <span />}
        <PnLink href="/treatments">All treatments</PnLink>
        {next ? <PnLink href={`/treatments/${next.slug}`}>{next.label} →</PnLink> : <span />}
      </nav>

      <FinalBand />
    </>
  );
}

function PnLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="py-2.5 font-bold text-keppel hover:text-nordic">
      {children}
    </Link>
  );
}
