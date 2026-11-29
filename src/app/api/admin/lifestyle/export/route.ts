import { LifestyleCheckResult } from "@/models";
import { AREAS } from "@/content/lifestyle";
import { guard } from "../../_lib/http";
import { csvResponse } from "../../_lib/csv";

export async function GET() {
  const g = await guard();
  if (!g.ok) return g.response;
  const rows = await LifestyleCheckResult.find().sort({ createdAt: -1 }).lean();
  const header = [
    "id",
    "createdAt",
    "mode",
    "name",
    "contactEmail",
    "phone",
    "followUpRequested",
    "followedUp",
    "followedUpAt",
    "score",
    "grade",
    "band",
    ...AREAS,
    "age",
    "focus",
    "symptoms",
    "note",
    "answers",
  ];
  return csvResponse(
    "lifestyle-check-results",
    header,
    rows.map((r) => {
      const scores = (r.areaScores ?? {}) as Record<string, number | undefined>;
      return [
        r._id.toString(),
        r.createdAt,
        r.mode,
        r.name,
        r.contactEmail,
        r.phone,
        r.followUpRequested,
        r.followedUp,
        r.followedUpAt,
        r.overallPercentage,
        r.grade,
        r.band,
        ...AREAS.map((a) => scores[a]),
        r.age,
        r.focus,
        r.symptoms?.join("; "),
        r.note,
        r.answers?.map((x: { question?: string | null; answer?: string | null }) => `${x.question} ${x.answer}`).join(" | "),
      ];
    }),
  );
}
