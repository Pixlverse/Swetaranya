import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { LifestyleCheckResult } from "@/models";
import { AGES, GOALS, SYMPTOMS, band, grade, questionsFor, scoreCheck } from "@/content/lifestyle";
import { signToken } from "@/lib/tokens";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const schema = z
  .object({
    mode: z.enum(["quick", "full"]),
    answers: z.array(z.number().int().min(0).max(4)),
    symptoms: z.array(z.string()).max(SYMPTOMS.length),
    age: z.enum(AGES as [string, ...string[]]),
    focus: z.enum(GOALS as [string, ...string[]]),
    name: z.string().trim().max(40).optional(),
    note: z.string().trim().max(600).optional(),
  })
  .refine((d) => {
    const Q = questionsFor(d.mode);
    return d.answers.length === Q.length && d.answers.every((a, i) => a < Q[i].o.length) && d.symptoms.every((s) => SYMPTOMS.some(([n]) => n === s));
  });

export async function POST(req: Request) {
  if (!rateLimit(`lc:${clientIp(req)}`, 20, 10 * 60_000)) return NextResponse.json({ error: "Too many attempts." }, { status: 429 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Incomplete answers." }, { status: 400 });
  const d = parsed.data;
  const Q = questionsFor(d.mode);
  // Scored here again rather than trusted from the browser.
  const { area, total } = scoreCheck(d.mode, d.answers, d.symptoms);
  await connectDB();
  const doc = await LifestyleCheckResult.create({
    mode: d.mode,
    answers: Q.map((q, i) => ({ area: q.area, question: q.q, answer: q.o[d.answers[i]] })),
    areaScores: area,
    overallPercentage: total,
    grade: grade(total),
    band: band(total),
    symptoms: d.symptoms,
    age: d.age,
    focus: d.focus,
    name: d.name || undefined,
    note: d.note || undefined,
  });
  // Lets this visitor (and only them) attach an email to their own result afterwards.
  return NextResponse.json({ id: doc._id.toString(), token: signToken(doc._id.toString(), "lifestyle", 60 * 60 * 24) }, { status: 201 });
}
