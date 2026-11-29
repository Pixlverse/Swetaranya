import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { LifestyleCheckResult } from "@/models";
import { verifyToken } from "@/lib/tokens";
import { emailHtml, sendEmail } from "@/lib/email";
import { siteUrl } from "@/lib/uploads";
import { AREAS, writeNote, type Area } from "@/content/lifestyle";

const schema = z.object({
  token: z.string(),
  contactEmail: z.string().trim().email().max(200),
  phone: z.string().trim().max(30).optional(),
  consent: z.literal(true),
});

/** The visitor asks for their detailed report: store how to reach them, email the report, and tell the team. */
export async function PATCH(req: Request, ctx: RouteContext<"/api/lifestyle-check/[id]">) {
  const { id } = await ctx.params;
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (verifyToken(parsed.data.token, "lifestyle") !== id) return NextResponse.json({ error: "This result can no longer be updated." }, { status: 401 });
  await connectDB();
  const doc = await LifestyleCheckResult.findByIdAndUpdate(
    id,
    { $set: { contactEmail: parsed.data.contactEmail, phone: parsed.data.phone || undefined, followUpRequested: true } },
    { new: true },
  ).lean();
  if (!doc) return NextResponse.json({ error: "This result can no longer be updated." }, { status: 404 });

  const area = (doc.areaScores ?? {}) as Record<Area, number>;
  const total = doc.overallPercentage ?? 0;
  const n = writeNote({ area, total }, { name: doc.name ?? undefined, symptoms: doc.symptoms?.length ?? 0, goal: doc.focus });
  const lines = [
    `Score: ${total} / 100 · Grade ${doc.grade} (${doc.band})`,
    AREAS.map((a) => `${a}: ${area[a]}`).join(", "),
    n.summary,
    ...n.practices.map((p) => `${p.title}: ${p.text}`),
    n.physician,
  ];
  await sendEmail({
    to: parsed.data.contactEmail,
    subject: "Your Swetaranya Lifestyle Check report",
    text: lines.join("\n\n"),
    html: emailHtml(n.headline, lines, { label: "Book an Online Consultation", href: `${siteUrl()}/talk-to-the-physician` }),
  });
  if (process.env.EMAIL_TEAM_INBOX) {
    await sendEmail({
      to: process.env.EMAIL_TEAM_INBOX,
      subject: "Lifestyle Check: report requested",
      text: `${parsed.data.contactEmail}${parsed.data.phone ? ` (WhatsApp ${parsed.data.phone})` : ""} asked for their report. Score ${total}, grade ${doc.grade}. Result ${id}.`,
    });
  }
  return NextResponse.json({ ok: true });
}
