"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AGES, AREAS, COPY, GOALS, SYMPTOMS, band, grade, mindFlag, questionsFor, scoreCheck, writeNote, type Area, type Mode, type Note } from "@/content/lifestyle";
import { CONTACT_EMAIL } from "@/lib/constants";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { Flower, scoreColor } from "./Flower";

type Step = { kind: "q"; q: number } | { kind: "symptoms" } | { kind: "about" };
type Result = { area: Record<Area, number>; total: number };

const WRAP = "mx-auto max-w-[62.5rem] px-[max(5vw,16px)]";
const BTN = "inline-flex min-h-12 items-center gap-2 rounded-pill px-[22px] font-bold transition-colors duration-300 ease-calm disabled:cursor-not-allowed disabled:opacity-40";
const PRIMARY = `${BTN} border-[1.5px] border-nordic bg-nordic text-cream hover:bg-nordic/90`;
const GHOST = `${BTN} border-[1.5px] border-nordic/15 text-ink hover:border-keppel`;
const OPT = "flex w-full min-h-14 items-center gap-3.5 rounded-[12px] border-[1.5px] px-4 py-3.5 text-left transition-colors duration-150 hover:border-keppel";
const CHIP = "min-h-11 rounded-pill border-[1.5px] px-4 py-2.5 text-left transition-colors duration-150 hover:border-keppel";
const on = (yes: boolean) => (yes ? "border-keppel bg-keppel/12" : "border-nordic/15");
const SEC = "mt-6 border-t border-nordic/12 pt-6";
const H3 = "mb-3 font-heading text-[24px] font-medium leading-[1.1] text-nordic";
const ITEM = "rounded-[12px] bg-keppel/12 px-4 py-3.5";
const TAG = "text-[13px] font-bold text-terracotta";
const HINT = "text-ink/65";

/**
 * The Lifestyle Check, as the client designed it (Swetāranya Lifestyle Check.html): a quick or full check, one question
 * at a time, then symptoms and a little about you, then the score, grade, personal note and the detailed report.
 */
export function LifestyleCheck() {
  const [mode, setMode] = useState<Mode>("full");
  const [i, setI] = useState(-1);
  const [ans, setAns] = useState<(number | null)[]>([]);
  const [sym, setSym] = useState<string[]>([]);
  const [age, setAge] = useState<string | null>(null);
  const [goal, setGoal] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [res, setRes] = useState<Result | null>(null);
  const [saved, setSaved] = useState<{ id: string; token: string } | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  const Q = useMemo(() => questionsFor(mode), [mode]);
  const steps: Step[] = useMemo(
    () => [...Q.map((_, q) => ({ kind: "q" as const, q })), ...(mode === "full" ? [{ kind: "symptoms" as const }] : []), { kind: "about" as const }],
    [Q, mode],
  );
  const step = i >= 0 && i < steps.length ? steps[i] : null;

  // Move focus to each new question so keyboard and screen-reader users follow along.
  useEffect(() => {
    if (!moved.current) return;
    heading.current?.focus({ preventScroll: true });
    if (top.current && top.current.getBoundingClientRect().top < 0) top.current.scrollIntoView({ block: "start" });
  }, [i]);
  const go = (n: number) => {
    moved.current = true;
    setI(n);
  };

  const begin = (m: Mode) => {
    setMode(m);
    setAns(Array(questionsFor(m).length).fill(null));
    go(0);
  };
  const choose = (k: number) => {
    if (step?.kind !== "q") return;
    setAns((a) => a.map((v, j) => (j === step.q ? k : v)));
    go(i + 1);
  };

  // Number keys answer the current question, as in the client's page.
  useEffect(() => {
    if (step?.kind !== "q") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
      const k = Number(e.key);
      if (k >= 1 && k <= Q[step.q].o.length) choose(k - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const finish = () => {
    const answers = ans.map((a) => a ?? 0);
    setRes(scoreCheck(mode, answers, sym));
    go(steps.length);
    fetch("/api/lifestyle-check", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode, answers, symptoms: sym, age, focus: goal, name: name.trim() || undefined, note: note.trim() || undefined }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setSaved(d))
      .catch(() => {});
  };

  const retake = () => {
    setI(-1);
    setAns([]);
    setSym([]);
    setAge(null);
    setGoal(null);
    setRes(null);
    setSaved(null);
    moved.current = true;
  };

  // Per area, the share of its questions answered so far: what the flower and the progress panel show.
  const progress = AREAS.map((a) => {
    const qs = Q.map((q, j) => (q.area === a ? j : -1)).filter((j) => j >= 0);
    const done = qs.filter((j) => ans[j] != null).length;
    return done ? done / qs.length : null;
  });

  const title = res ? `${name.trim() ? name.trim() + ", your" : "Your"} lifestyle score` : COPY.title;

  return (
    <div ref={top} className="scroll-mt-24">
      <header className="bg-nordic pb-[clamp(56px,7vw,88px)] pt-[clamp(24px,4vw,48px)] text-cream">
        <div className={`${WRAP} grid items-center gap-8 sm:grid-cols-[minmax(0,1fr)_240px]`}>
          <div>
            <p className="mb-3.5 text-[14px] text-[#bfe0d8]">{COPY.brand}</p>
            <h1 className="font-heading text-[clamp(34px,5vw,50px)] font-medium leading-[1.1] text-balance text-cream">{title}</h1>
            <p className="mt-3.5 max-w-[52ch] text-[#d5e6e2]">{res ? COPY.resultLede : COPY.lede}</p>
          </div>
          <Flower values={res ? AREAS.map((a) => res.area[a]) : progress} result={!!res} className="order-first mx-auto h-[200px] w-[200px] sm:order-none sm:mr-0 sm:h-[240px] sm:w-[240px]" />
        </div>
      </header>

      <div className="relative isolate overflow-x-clip bg-[linear-gradient(180deg,var(--color-cream)_0%,color-mix(in_oklab,var(--color-keppel)_16%,var(--color-cream))_100%)] pb-[clamp(48px,6vw,88px)]">
        <Backdrop />
        <div className={`${WRAP} relative -mt-10`}>
        <div className={`grid items-start gap-5 ${step || i === -1 ? "lg:grid-cols-[minmax(0,1fr)_280px]" : "mx-auto max-w-[47.5rem]"}`}>
          <div aria-live="polite" className="rounded-[18px] border border-nordic/12 bg-white p-[clamp(20px,4vw,40px)] shadow-[0_12px_40px_rgb(20_40_42/0.08)]">
            {i === -1 && <Intro begin={begin} />}

            {step && <StepHead step={step} i={i} steps={steps} Q={Q} />}

            {step?.kind === "q" && (
              <>
                <h2 ref={heading} tabIndex={-1} className="mb-2 font-heading text-[clamp(24px,3.4vw,32px)] font-medium leading-[1.1] text-balance text-nordic outline-none">
                  {Q[step.q].q}
                </h2>
                <p className={`mb-[22px] ${HINT}`}>{COPY.questionHint}</p>
                <div className="grid gap-2.5">
                  {Q[step.q].o.map((o, k) => {
                    const sel = ans[step.q] === k;
                    return (
                      <button key={o} type="button" aria-pressed={sel} onClick={() => choose(k)} className={`${OPT} ${on(sel)}`}>
                        <span className={`grid h-7 w-7 flex-none place-items-center rounded-pill border-[1.5px] text-[13px] ${sel ? "border-keppel bg-keppel text-white" : "border-nordic/15 text-ink/60"}`}>{k + 1}</span>
                        {o}
                      </button>
                    );
                  })}
                </div>
                <Nav back={() => go(i - 1)} next={() => go(i + 1)} nextDisabled={ans[step.q] == null} />
              </>
            )}

            {step?.kind === "symptoms" && (
              <>
                <h2 ref={heading} tabIndex={-1} className="mb-2 font-heading text-[clamp(24px,3.4vw,32px)] font-medium leading-[1.1] text-nordic outline-none">
                  {COPY.symptomsHeading}
                </h2>
                <p className={`mb-[22px] ${HINT}`}>{COPY.symptomsHint}</p>
                <div className="flex flex-wrap gap-2.5">
                  {SYMPTOMS.map(([n]) => {
                    const sel = sym.includes(n);
                    return (
                      <button key={n} type="button" aria-pressed={sel} onClick={() => setSym((s) => (sel ? s.filter((x) => x !== n) : [...s, n]))} className={`${CHIP} ${on(sel)}`}>
                        {n}
                      </button>
                    );
                  })}
                </div>
                <Nav back={() => go(i - 1)} next={() => go(i + 1)} nextLabel={sym.length ? "Next" : "None of these"} />
              </>
            )}

            {step?.kind === "about" && (
              <>
                <h2 ref={heading} tabIndex={-1} className="mb-2 font-heading text-[clamp(24px,3.4vw,32px)] font-medium leading-[1.1] text-nordic outline-none">
                  {COPY.aboutHeading}
                </h2>
                <p className={`mb-[22px] ${HINT}`}>{COPY.aboutHint}</p>
                <Choice label={COPY.ageLabel} options={AGES} value={age} onChange={setAge} />
                <Choice label={COPY.goalLabel} options={GOALS} value={goal} onChange={setGoal} />
                <Field id="lc-name" label={COPY.nameLabel}>
                  <input id="lc-name" autoComplete="given-name" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} className={INPUT} />
                </Field>
                <Field id="lc-note" label={COPY.noteLabel}>
                  <textarea id="lc-note" value={note} maxLength={600} onChange={(e) => setNote(e.target.value)} placeholder={COPY.notePlaceholder} className={`${INPUT} min-h-24 resize-y`} />
                </Field>
                <Nav back={() => go(i - 1)} next={finish} nextDisabled={!age || !goal} nextLabel="See my results" />
              </>
            )}

            {res && <Results res={res} mode={mode} sym={sym} age={age!} goal={goal!} name={name} saved={saved} heading={heading} retake={retake} />}
          </div>

          {step && <Trail Q={Q} ans={ans} steps={steps} i={i} go={go} mode={mode} sym={sym} />}
          {i === -1 && <Areas />}
        </div>
        <p className={`mt-7 text-[13px] text-ink/60 ${step || i === -1 ? "max-w-[47.5rem]" : "mx-auto max-w-[47.5rem]"}`}>{COPY.disclaimer}</p>
        </div>
      </div>
    </div>
  );
}

const INPUT = "w-full rounded-[10px] border-[1.5px] border-nordic/15 bg-transparent px-3.5 py-3 text-[16px] text-ink focus-visible:border-keppel";

function Intro({ begin }: { begin: (m: Mode) => void }) {
  return (
    <>
      <h2 className="mb-2 font-heading text-[clamp(24px,3.4vw,32px)] font-medium leading-[1.1] text-balance text-nordic">{COPY.introHeading}</h2>
      <p className={`mb-[22px] ${HINT}`}>{COPY.introHint}</p>
      <div className="grid gap-2.5">
        {COPY.modes.map((m) => (
          <button
            key={m.mode}
            type="button"
            onClick={() => begin(m.mode)}
            className="group flex w-full items-center gap-5 rounded-[16px] border-[1.5px] border-nordic/15 px-5 py-4 text-left transition-[border-color,background-color] duration-300 ease-calm hover:border-keppel hover:bg-keppel/[0.06]"
          >
            <span className="relative grid h-[60px] w-[60px] flex-none place-items-center">
              <svg viewBox="-60 -60 120 120" aria-hidden className="absolute inset-0 h-full w-full transition-transform duration-700 ease-calm group-hover:rotate-[36deg] motion-reduce:transition-none">
                {AREAS.map((a, k) => (
                  <path key={a} d={MINI_PETAL} transform={`rotate(${k * 72})`} className={m.mode === "full" ? "fill-keppel/30" : "fill-keppel/15"} />
                ))}
              </svg>
              <span className="relative font-heading text-[22px] font-medium text-nordic">{m.n}</span>
            </span>
            <span className="flex-1">
              <b className="block font-heading text-[21px] font-medium text-nordic">{m.title}</b>
              <span className="text-[14px] text-ink/65">{m.text}</span>
            </span>
            <span aria-hidden className="grid h-10 w-10 flex-none place-items-center rounded-pill border border-nordic/15 transition-colors duration-300 group-hover:border-keppel group-hover:bg-keppel group-hover:text-white">
              <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] fill-none stroke-current stroke-[1.8]" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </button>
        ))}
      </div>
      <p className="mt-4 text-[13px] text-ink/60">{COPY.introNote}</p>
    </>
  );
}

const MINI_PETAL = "M0,-8 C16,-20 16,-44 0,-58 C-16,-44 -16,-20 0,-8Z";

/** Faint petal line-work either side of the check, so the page doesn't sit on a bare field. */
function Backdrop() {
  const flower = (cls: string) => (
    <svg viewBox="-120 -120 240 240" aria-hidden className={`pointer-events-none absolute -z-10 hidden fill-none stroke-keppel md:block ${cls}`}>
      {[0, 1, 2, 3, 4].map((k) => (
        <path key={k} d="M0,-14 C26,-34 26,-80 0,-102 C-26,-80 -26,-34 0,-14Z" transform={`rotate(${k * 72})`} strokeWidth="0.8" />
      ))}
      <circle r="112" strokeWidth="0.5" strokeDasharray="2 6" />
      <circle r="60" strokeWidth="0.5" strokeDasharray="2 6" />
    </svg>
  );
  return (
    <>
      {flower("-left-40 top-24 h-[520px] w-[520px] rotate-12 opacity-30")}
      {flower("-right-32 bottom-0 h-[440px] w-[440px] -rotate-12 opacity-25")}
    </>
  );
}

/** Beside the choice of check: the five areas it looks at, and how many questions each check asks in each. */
function Areas() {
  const quick = questionsFor("quick");
  const full = questionsFor("full");
  return (
    <aside className="rounded-[18px] bg-nordic p-6 text-cream lg:mt-10">
      <p className="mb-4 font-heading text-[20px] font-medium">The five areas</p>
      <ol className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
        {AREAS.map((a, k) => (
          <li key={a} className="flex items-center gap-3">
            <svg viewBox="-60 -60 120 120" aria-hidden className="h-9 w-9 flex-none">
              {AREAS.map((b, j) => (
                <path key={b} d={MINI_PETAL} transform={`rotate(${j * 72})`} className={j === k ? "fill-keppel" : "fill-cream/12"} />
              ))}
            </svg>
            <span>
              <span className="block text-[15px]">{a}</span>
              <span className="text-[12.5px] text-cream/60">
                Quick {quick.filter((q) => q.area === a).length}, full {full.filter((q) => q.area === a).length} questions
              </span>
            </span>
          </li>
        ))}
      </ol>
    </aside>
  );
}

const stepLabel = (s: Step, Q: ReturnType<typeof questionsFor>) => (s.kind === "q" ? Q[s.q].area : s.kind === "symptoms" ? "Symptoms" : "About you");

function StepHead({ step, i, steps, Q }: { step: Step; i: number; steps: Step[]; Q: ReturnType<typeof questionsFor> }) {
  const n = i + 1;
  const t = steps.length;
  return (
    <>
      <div className="mb-2.5 flex flex-wrap justify-between gap-3 text-[14px] text-ink/60">
        <b className="font-bold text-keppel">{stepLabel(step, Q)}</b>
        <span>
          Step {n} of {t}
        </span>
      </div>
      <div className="mb-[26px] h-1 overflow-hidden rounded-[4px] bg-keppel/12">
        <i className="block h-full bg-keppel transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${(n / t) * 100}%` }} />
      </div>
    </>
  );
}

/**
 * Every answer so far, area by area: one segment per question, filled once answered, ringed where you are. An answered
 * segment takes you back to that question.
 */
function Trail({ Q, ans, steps, i, go, mode, sym }: { Q: ReturnType<typeof questionsFor>; ans: (number | null)[]; steps: Step[]; i: number; go: (n: number) => void; mode: Mode; sym: string[] }) {
  const answered = ans.filter((a) => a != null).length;
  const firstOpen = ans.findIndex((a) => a == null);
  const reach = firstOpen === -1 ? steps.length - 1 : firstOpen; // furthest step that can be opened
  const rows: { label: string; idx: number[]; done: (j: number) => boolean; text: (j: number) => string }[] = [
    ...AREAS.map((a) => ({
      label: a,
      idx: Q.map((q, j) => (q.area === a ? j : -1)).filter((j) => j >= 0),
      done: (j: number) => ans[j] != null,
      text: (j: number) => `${Q[j].q} ${ans[j] != null ? `Answered: ${Q[j].o[ans[j]!]}` : "Not answered yet"}`,
    })),
    ...(mode === "full"
      ? [{ label: "Symptoms", idx: [Q.length], done: (j: number) => i > j, text: () => (sym.length ? `Symptoms: ${sym.length} selected` : "Symptoms") }]
      : []),
    { label: "About you", idx: [steps.length - 1], done: () => false, text: () => "About you" },
  ];
  return (
    <aside aria-label="Your answers so far" className="rounded-[18px] border border-nordic/12 bg-white p-5 lg:sticky lg:top-28">
      <p className="mb-3 flex items-baseline justify-between gap-3 text-[14px]">
        <b className="font-heading text-[18px] font-medium text-nordic">Your answers</b>
        <span className="tabular-nums text-ink/60">
          {answered} of {Q.length}
        </span>
      </p>
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        {rows.map((r) => {
          const count = r.idx.filter(r.done).length;
          return (
            <li key={r.label}>
              <p className="mb-1.5 flex justify-between gap-2 text-[13px]">
                <span className={r.idx.includes(i) ? "font-bold text-nordic" : "text-ink/75"}>{r.label}</span>
                {r.idx.length > 1 && (
                  <span className="tabular-nums text-ink/50">
                    {count}/{r.idx.length}
                  </span>
                )}
              </p>
              <span className="flex gap-1">
                {r.idx.map((j) => {
                  const here = j === i;
                  const done = r.done(j);
                  const open = j <= reach && !here;
                  return (
                    <button
                      key={j}
                      type="button"
                      disabled={!open}
                      onClick={() => go(j)}
                      aria-label={r.text(j)}
                      aria-current={here ? "step" : undefined}
                      title={r.text(j)}
                      className={`h-2.5 flex-1 rounded-pill transition-colors duration-300 motion-reduce:transition-none ${
                        done ? "bg-keppel hover:bg-nordic" : "bg-keppel/15"
                      } ${here ? "outline outline-2 outline-offset-2 outline-keppel" : ""} disabled:cursor-default`}
                    />
                  );
                })}
              </span>
            </li>
          );
        })}
      </ol>
    </aside>
  );
}

function Nav({ back, next, nextDisabled, nextLabel = "Next" }: { back: () => void; next: () => void; nextDisabled?: boolean; nextLabel?: string }) {
  return (
    <div className="mt-7 flex flex-wrap justify-between gap-3">
      <button type="button" onClick={back} className={GHOST}>
        Back
      </button>
      <button type="button" onClick={next} disabled={nextDisabled} className={PRIMARY}>
        {nextLabel}
      </button>
    </div>
  );
}

function Choice({ label, options, value, onChange }: { label: string; options: string[]; value: string | null; onChange: (v: string) => void }) {
  return (
    <fieldset className="mb-4 grid gap-1.5">
      <legend className="mb-1.5 text-[14px] text-ink/65">{label}</legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)} className={`${CHIP} ${on(value === o)}`}>
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="mb-4 grid gap-1.5">
      <label htmlFor={id} className="text-[14px] text-ink/65">
        {label}
      </label>
      {children}
    </div>
  );
}

function Contact() {
  return (
    <p className="mt-2">
      Email{" "}
      <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold underline underline-offset-2">
        {CONTACT_EMAIL}
      </a>{" "}
      · WhatsApp{" "}
      <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="font-bold underline underline-offset-2">
        +{WHATSAPP_NUMBER}
      </a>
    </p>
  );
}

function Results({
  res,
  mode,
  sym,
  age,
  goal,
  name,
  saved,
  heading,
  retake,
}: {
  res: Result;
  mode: Mode;
  sym: string[];
  age: string;
  goal: string;
  name: string;
  saved: { id: string; token: string } | null;
  heading: React.RefObject<HTMLHeadingElement | null>;
  retake: () => void;
}) {
  const { area, total } = res;
  const n: Note = writeNote(res, { name, symptoms: sym.length, goal });
  const mind = mindFlag(area, sym, goal);
  const [copied, setCopied] = useState("");

  const copy = async () => {
    const text =
      `Swetaranya Lifestyle Check\nScore: ${total}/100 · Grade ${grade(total)} (${band(total)})\n` +
      AREAS.map((a) => `${a}: ${area[a]}`).join(", ") +
      `\nFocus: ${goal} · Age: ${age}\nSymptoms: ${sym.join(", ") || "none"}\n\n${n.summary}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied("Copied. You can paste it into WhatsApp or an email to the clinic.");
    } catch {
      setCopied("Copy was blocked by the browser.");
    }
  };

  return (
    <>
      <div className="mb-7 grid items-center gap-6 sm:grid-cols-[auto_minmax(0,1fr)]">
        <p className="font-heading text-[clamp(64px,10vw,88px)] font-medium leading-none text-keppel">
          {total}
          <small className="text-[0.32em] text-ink/60"> / 100</small>
        </p>
        <div>
          <h2 ref={heading} tabIndex={-1} className="font-heading text-[30px] font-medium leading-[1.1] text-nordic outline-none">
            <span className="mr-2.5 inline-grid h-11 w-11 place-items-center rounded-pill bg-nordic align-middle text-[22px] text-cream">{grade(total)}</span>
            {band(total)}
          </h2>
          <p className={`mt-2 ${HINT}`}>
            {sym.length ? `${sym.length} regular symptom${sym.length > 1 ? "s" : ""} noted · ` : ""}Focus: {goal}
          </p>
        </div>
      </div>

      <ul className="mb-8 mt-2 grid gap-3">
        {[...AREAS]
          .sort((a, b) => area[a] - area[b])
          .map((a) => (
            <li key={a} className="grid grid-cols-[118px_minmax(0,1fr)_36px] items-center gap-3 text-[15px] sm:grid-cols-[140px_minmax(0,1fr)_44px]">
              <span>{a}</span>
              <span className="h-2.5 overflow-hidden rounded-[10px] bg-keppel/12">
                <i className="block h-full rounded-[10px]" style={{ width: `${Math.max(area[a], 3)}%`, background: scoreColor(area[a]) }} />
              </span>
              <span className="text-right tabular-nums text-ink/60">{area[a]}</span>
            </li>
          ))}
      </ul>

      <div>
        <h3 className={H3}>{n.headline}</h3>
        <p>{n.summary}</p>
      </div>
      {n.risks.length > 0 && (
        <div className={SEC}>
          <h3 className={H3}>{COPY.risksHeading}</h3>
          <p className={`mb-3 ${HINT}`}>{COPY.risksHint}</p>
          <div className="grid gap-3">
            {n.risks.map((r) => (
              <div key={r.area} className={ITEM}>
                <span className={TAG}>{r.area}</span>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className={SEC}>
        <div className="rounded-[14px] bg-keppel/12 px-5 py-[18px]">
          <h3 className={`${H3} mb-2`}>{COPY.goodHeading}</h3>
          <p>{COPY.good}</p>
        </div>
      </div>
      {mind && (
        <div className={SEC}>
          <div className="rounded-[14px] border-[1.5px] border-blush px-5 py-[18px]">
            <h3 className={`${H3} mb-2`}>{COPY.mindHeading}</h3>
            <p className="mb-2">{COPY.mind[0]}</p>
            <p className="mb-2">{COPY.mind[1]}</p>
            <Contact />
            <p className="mt-2 text-[13px] text-ink/60">{COPY.mind[2]}</p>
          </div>
        </div>
      )}

      <Report res={res} n={n} mind={mind} mode={mode} sym={sym} age={age} goal={goal} name={name} saved={saved} />

      <div className={SEC}>
        <h3 className={H3}>{COPY.conditionHeading}</h3>
        <p className={HINT}>{COPY.conditionText}</p>
        <div className="mt-3 flex flex-wrap justify-between gap-3">
          <Link href="/talk-to-the-physician" className={PRIMARY}>
            Book an Online Consultation
          </Link>
          <span className="flex flex-wrap gap-2.5">
            <button type="button" onClick={copy} className={GHOST}>
              Copy my results
            </button>
            <button type="button" onClick={retake} className={GHOST}>
              Retake
            </button>
          </span>
        </div>
        <p className="mt-2 text-[13px] text-ink/60" role="status">
          {copied}
        </p>
        <p className={`mt-3.5 ${HINT}`}>{COPY.questions}</p>
        <Contact />
      </div>
    </>
  );
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** The detailed report: behind an email, then the connections, practices, physician's note, the PDF and the offer. */
function Report({ res, n, mind, mode, sym, age, goal, name, saved }: { res: Result; n: Note; mind: boolean; mode: Mode; sym: string[]; age: string; goal: string; name: string; saved: { id: string; token: string } | null }) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [ok, setOk] = useState(false);
  const [msg, setMsg] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [pdfMsg, setPdfMsg] = useState("");

  const get = async () => {
    if (!EMAIL_RE.test(email.trim())) return setMsg("Please enter a valid email address.");
    if (!ok) return setMsg("Please tick the box so we can send your report.");
    setMsg("");
    setBusy(true);
    let sent = false;
    if (saved) {
      const r = await fetch(`/api/lifestyle-check/${saved.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: saved.token, contactEmail: email.trim(), phone: phone.trim() || undefined, consent: true }),
      }).catch(() => null);
      sent = !!r?.ok;
    }
    setBusy(false);
    setDone(true);
    if (!sent) setMsg("Your report is below. We could not email it just now, so please download a copy.");
  };

  const pdf = async () => {
    setPdfMsg("Preparing your report…");
    try {
      const { buildReport } = await import("./report-pdf");
      const blob = await buildReport({
        mode, name, age, goal, symptoms: sym, area: res.area, total: res.total, note: n, mind,
        email: CONTACT_EMAIL, whatsapp: WHATSAPP_NUMBER, consultUrl: `${window.location.origin}/talk-to-the-physician`,
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Swetaranya-Lifestyle-Report${name.trim() ? "-" + name.trim().replace(/[^A-Za-z0-9-]/g, "") : ""}.pdf`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      setPdfMsg("Your report has been saved.");
    } catch {
      setPdfMsg("Something went wrong while making the PDF.");
    }
  };

  if (!done)
    return (
      <div className="mt-7 rounded-[14px] bg-keppel/12 p-[22px]">
        <h3 className={H3}>{COPY.gateHeading}</h3>
        <p className={`mb-4 ${HINT}`}>{COPY.gateText}</p>
        <Field id="lc-email" label={COPY.emailLabel}>
          <input id="lc-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`${INPUT} bg-white`} />
        </Field>
        <Field id="lc-phone" label={COPY.phoneLabel}>
          <input id="lc-phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={`${INPUT} bg-white`} />
        </Field>
        <label className="mb-[18px] mt-1 flex cursor-pointer items-start gap-2.5 text-[15px]">
          <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} className="mt-0.5 h-[22px] w-[22px] flex-none accent-keppel" />
          <span>{COPY.consent}</span>
        </label>
        <button type="button" onClick={get} disabled={busy} className={PRIMARY}>
          {busy ? "Sending…" : "Get my detailed report"}
        </button>
        <p className="mt-2 text-[13px] text-ink/60" role="status">
          {msg}
        </p>
      </div>
    );

  return (
    <>
      {msg && (
        <p className="mt-6 text-[13px] text-ink/60" role="status">
          {msg}
        </p>
      )}
      {n.connections.length > 0 && (
        <div className={SEC}>
          <h3 className={H3}>{COPY.connectionsHeading}</h3>
          <div className="grid gap-3">
            {n.connections.map((c) => (
              <div key={c.title} className={ITEM}>
                <b className="mb-1 block">{c.title}</b>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className={SEC}>
        <h3 className={H3}>{COPY.practicesHeading}</h3>
        <div className="grid gap-3">
          {n.practices.map((p) => (
            <div key={p.title} className={ITEM}>
              <span className={TAG}>{p.area}</span>
              <b className="mb-1 block">{p.title}</b>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className={SEC}>
        <p className="border-l-[3px] border-blush py-1 pl-4">{n.physician}</p>
      </div>
      <div className={SEC}>
        <h3 className={H3}>{COPY.keepHeading}</h3>
        <p className={`mb-3 ${HINT}`}>{COPY.keepText}</p>
        <button type="button" onClick={pdf} className={PRIMARY}>
          Download my report (PDF)
        </button>
        <p className="mt-2 text-[13px] text-ink/60" role="status">
          {pdfMsg}
        </p>
      </div>
      <div className={SEC}>
        <div className="rounded-[16px] border-[1.5px] border-keppel p-[22px]">
          <span className={TAG}>{COPY.offer.tag}</span>
          <h3 className={`${H3} mb-2 mt-1.5`}>{COPY.offer.heading}</h3>
          <p>{COPY.offer.text}</p>
          <p className="mb-4 mt-2.5 font-heading text-[34px] font-medium text-nordic">
            {COPY.offer.price} <small className="font-body text-[14px] font-normal text-ink/60">{COPY.offer.per}</small>
          </p>
          <Link href="/talk-to-the-physician" className={PRIMARY}>
            {COPY.offer.action}
          </Link>
        </div>
      </div>
    </>
  );
}
