import { AREAS, COPY, band, grade, type Area, type Mode, type Note } from "@/content/lifestyle";

export type ReportInput = {
  mode: Mode;
  name: string;
  age: string;
  goal: string;
  symptoms: string[];
  area: Record<Area, number>;
  total: number;
  note: Note;
  mind: boolean;
  email: string;
  whatsapp: string;
  consultUrl: string;
};

/** The PDF's built-in fonts only carry Latin-1, so typographic marks and diacritics are flattened. */
const T = (t: unknown) =>
  String(t ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/—/g, " - ")
    .replace(/–/g, "-")
    .replace(/…/g, "...")
    .replace(/₹/g, "INR ")
    .replace(/·/g, "|")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, "");

type RGB = [number, number, number];

/** The branded report, laid out as in the client's Lifestyle Check page. */
export async function buildReport(r: ReportInput) {
  const { jsPDF } = await import("jspdf");
  const d = new jsPDF({ unit: "mm", format: "a4" });
  const M = 16, CW = 178;
  const NOR: RGB = [29, 57, 60], KEP: RGB = [89, 170, 153], CL: RGB = [170, 106, 89], INK: RGB = [20, 40, 42], MU: RGB = [86, 107, 108], SOFT: RGB = [233, 243, 241], BL: RGB = [221, 145, 136];
  const rgb = (v: number): RGB => (v >= 75 ? KEP : v >= 55 ? [143, 191, 174] : v >= 40 ? BL : CL);
  const { area, total, note: n } = r;
  const contact = `${r.email}${r.whatsapp ? "  |  WhatsApp +" + r.whatsapp : ""}`;
  let y = 0;
  const foot = () => {
    d.setFont("helvetica", "normal");
    d.setFontSize(7.5);
    d.setTextColor(...MU);
    d.text(T("This report is a starting point for reflection, not a diagnosis or medical advice.  |  Swetaranya Ayurvedasram, Kerala, India  |  " + r.email), M, 289);
  };
  const need = (h: number) => {
    if (y + h > 280) {
      foot();
      d.addPage();
      y = 18;
    }
  };
  const para = (t: string, size = 10.5, col: RGB = INK, style = "normal") => {
    d.setFont("helvetica", style);
    d.setFontSize(size);
    d.setTextColor(...col);
    const L = d.splitTextToSize(T(t), CW);
    const lh = size * 0.42;
    need(L.length * lh + 2);
    d.text(L, M, y);
    y += L.length * lh + 2;
  };
  const h2 = (t: string) => {
    need(36);
    y += 5;
    d.setFont("times", "normal");
    d.setFontSize(15);
    d.setTextColor(...NOR);
    d.text(T(t), M, y);
    y += 2.5;
    d.setDrawColor(...KEP);
    d.setLineWidth(0.5);
    d.line(M, y, M + 18, y);
    y += 6;
  };
  const card = (tag: string, title: string, text: string, fill: RGB = SOFT) => {
    d.setFontSize(10);
    const TL: string[] = title ? d.splitTextToSize(T(title), CW - 10) : [];
    const XL: string[] = d.splitTextToSize(T(text), CW - 10);
    const h = 6 + (tag ? 4.5 : 0) + TL.length * 4.6 + XL.length * 4.3;
    need(h + 3);
    d.setFillColor(...fill);
    d.roundedRect(M, y, CW, h, 2, 2, "F");
    let yy = y + 6;
    if (tag) {
      d.setFont("helvetica", "normal");
      d.setFontSize(8);
      d.setTextColor(...CL);
      d.text(T(tag), M + 5, yy);
      yy += 4.5;
    }
    if (TL.length) {
      d.setFont("helvetica", "bold");
      d.setFontSize(10.5);
      d.setTextColor(...INK);
      d.text(TL, M + 5, yy);
      yy += TL.length * 4.6;
    }
    d.setFont("helvetica", "normal");
    d.setFontSize(10);
    d.setTextColor(...INK);
    d.text(XL, M + 5, yy);
    y += h + 3;
  };

  // Header band
  d.setFillColor(...NOR);
  d.rect(0, 0, 210, 46, "F");
  d.setFont("helvetica", "normal");
  d.setFontSize(9);
  d.setTextColor(191, 224, 216);
  d.text("Swetaranya Ayurvedasram  |  Since 2011", M, 14);
  d.setFont("times", "normal");
  d.setFontSize(25);
  d.setTextColor(255, 255, 255);
  d.text("Lifestyle Check Report", M, 27);
  d.setFont("helvetica", "normal");
  d.setFontSize(10);
  d.setTextColor(213, 230, 226);
  const date = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  d.text(T(`${r.name ? r.name.trim() + "  |  " : ""}${r.mode === "quick" ? "Quick check (10 questions)" : "Full check (25 questions)"}  |  ${date}`), M, 36);
  AREAS.forEach((a, k) => {
    const ang = ((k * 72 - 90) * Math.PI) / 180;
    d.setFillColor(...rgb(area[a]));
    d.circle(178 + Math.cos(ang) * 9, 23 + Math.sin(ang) * 9, 5.2, "F");
  });
  d.setFillColor(...BL);
  d.circle(178, 23, 2.6, "F");

  // Score
  y = 66;
  d.setFont("times", "normal");
  d.setFontSize(44);
  d.setTextColor(...KEP);
  d.text(String(total), M, y);
  const sw = d.getTextWidth(String(total));
  d.setFontSize(13);
  d.setTextColor(...MU);
  d.text("/ 100", M + sw + 2, y);
  d.setFillColor(...NOR);
  d.circle(M + sw + 26, y - 5.5, 5.5, "F");
  d.setFontSize(15);
  d.setTextColor(255, 255, 255);
  d.text(grade(total), M + sw + 26, y - 3.8, { align: "center" });
  d.setFontSize(17);
  d.setTextColor(...INK);
  d.text(band(total), M + sw + 35, y - 3.5);
  d.setFont("helvetica", "normal");
  d.setFontSize(9.5);
  d.setTextColor(...MU);
  d.text(T(`Grade ${grade(total)}  |  Focus: ${r.goal}  |  Age: ${r.age}${r.symptoms.length ? "  |  Symptoms: " + r.symptoms.join(", ") : ""}`).slice(0, 150), M, y + 7);
  y += 16;
  [...AREAS]
    .sort((a, b) => area[a] - area[b])
    .forEach((a) => {
      d.setFontSize(10);
      d.setTextColor(...INK);
      d.text(T(a), M, y);
      d.setFillColor(...SOFT);
      d.roundedRect(M + 42, y - 3, 120, 3.6, 1.8, 1.8, "F");
      d.setFillColor(...rgb(area[a]));
      d.roundedRect(M + 42, y - 3, Math.max(2, 1.2 * area[a]), 3.6, 1.8, 1.8, "F");
      d.setTextColor(...MU);
      d.text(String(area[a]), M + CW, y, { align: "right" });
      y += 7.5;
    });

  h2(n.headline);
  para(n.summary);
  if (n.risks.length) {
    h2(COPY.risksHeading);
    para(COPY.risksHint, 9.5, MU);
    n.risks.forEach((x) => card(x.area, "", x.text));
  }
  y += 2;
  card("", COPY.goodHeading, COPY.good, [226, 240, 236]);
  if (n.connections.length) {
    h2(COPY.connectionsHeading);
    n.connections.forEach((c) => card("", c.title, c.text));
  }
  if (n.practices.length) {
    h2(COPY.practicesHeading);
    n.practices.forEach((p) => card(p.area, p.title, p.text));
  }
  if (r.mind) {
    h2(COPY.mindHeading);
    para(COPY.mind[0]);
    para(COPY.mind[1]);
    para(`Email ${contact}`, 10.5, NOR, "bold");
    para(COPY.mind[2], 9, MU);
  }
  if (n.physician) {
    h2("From the physician's desk");
    para(n.physician);
  }
  h2("Your next step");
  para(`Online consultation: Dr Thrivikraman Veluthat reviews every clinical case personally. Book at ${r.consultUrl.replace(/^https?:\/\//, "")}`);
  para("Lifestyle Deep-Dive: a 90-minute online session with the physician that goes through your daily life in detail and ends with a personal plan for your constitution (prakriti). One slot each week, INR 5,000.");
  para(`Contact: ${contact}`, 10.5, NOR, "bold");
  foot();
  return d.output("blob");
}
