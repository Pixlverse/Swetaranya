/**
 * The Lifestyle Check, in the client's own words (Swetāranya Lifestyle Check.html). Shared by the page and the API so
 * the score a visitor sees is the score that gets stored.
 */

import { LIFESTYLE_CHECK_DISCLAIMER } from "@/lib/constants";

export const AREAS = ["Sleep & rest", "Food & digestion", "Body & movement", "Mind & stress", "Daily habits"] as const;
export type Area = (typeof AREAS)[number];
const [SL, FD, BM, MS, DH] = AREAS;

type Q = { area: Area; q: string; o: string[] };
const QB = {
  bed: { area: SL, q: "When do you usually fall asleep?", o: ["Before 10:30 pm", "10:30 pm to midnight", "Midnight to 1:30 am", "After 1:30 am, or it varies a lot"] },
  hrs: { area: SL, q: "How many hours do you actually sleep on most nights?", o: ["7 to 8 hours or more", "6 to 7 hours", "5 to 6 hours", "Less than 5 hours"] },
  fresh: { area: SL, q: "How do you feel when you wake up?", o: ["Rested and clear", "Fine after a little while", "Heavy or groggy most days", "Tired, as if I barely slept"] },
  broken: { area: SL, q: "How often is your sleep broken during the night?", o: ["Rarely", "Once in a while", "Most nights, once or twice", "Often, and it is hard to fall back asleep"] },
  shift: { area: SL, q: "What is your usual work pattern?", o: ["Regular daytime hours", "Long or irregular hours", "Rotating shifts", "Night shifts"] },
  regular: { area: FD, q: "How regular are your meal times?", o: ["Same times almost every day", "Mostly regular", "Often skipped or delayed", "No fixed pattern"] },
  dinner: { area: FD, q: "When do you usually eat dinner?", o: ["Before 7:30 pm", "7:30 to 9 pm", "9 to 10:30 pm", "After 10:30 pm or close to bedtime"] },
  food: { area: FD, q: "What does most of your food look like?", o: ["Freshly cooked at home", "Mostly home food, some outside", "About half packaged or takeaway", "Mostly packaged, fried or takeaway"] },
  after: { area: FD, q: "How do you feel after a normal meal?", o: ["Light and comfortable", "Occasionally full or bloated", "Often heavy, bloated or acidic", "Uncomfortable after most meals"] },
  bowel: { area: FD, q: "How regular are your bowel movements?", o: ["Daily and easy", "Mostly regular", "Often irregular, hard or loose", "Very irregular"] },
  drink: { area: FD, q: "What do you mostly drink through the day?", o: ["Plain or warm water, enough to stay hydrated", "Water, but not much", "Mostly tea, coffee or juice", "Mostly cold, fizzy or sweet drinks"] },
  move: { area: BM, q: "How many days a week do you move for 30 minutes or more?", o: ["5 or more days", "3 to 4 days", "1 to 2 days", "Rarely or never"] },
  sit: { area: BM, q: "How many hours a day do you spend sitting, including commuting and driving?", o: ["Under 4 hours", "4 to 6 hours", "6 to 9 hours", "More than 9 hours"] },
  pain: { area: BM, q: "How often do you feel body pain or stiffness (back, neck, joints)?", o: ["Rarely", "Sometimes, after strain", "Most weeks", "Almost every day"] },
  energy: { area: BM, q: "How is your energy in the afternoon?", o: ["Steady", "A small dip, easily managed", "A strong slump most days", "Low all day"] },
  ill: { area: BM, q: "How often do you fall ill (colds, infections) or feel run down?", o: ["Rarely", "Once or twice a year", "Every few months", "Very often"] },
  over: { area: MS, q: "How often do you feel overwhelmed or on edge?", o: ["Rarely", "Some weeks", "Most days", "Almost all the time"] },
  settle: { area: MS, q: "At bedtime, does your mind settle?", o: ["Easily", "After a while", "Often it keeps running", "Rarely; thoughts keep me awake"] },
  mood: { area: MS, q: "How is your mood across a typical week?", o: ["Steady and positive", "Mostly steady, some lows", "Often low or irritable", "Low most of the time"] },
  focus: { area: MS, q: "How is your focus and memory during work or study?", o: ["Sharp", "Good most of the time", "Often scattered or forgetful", "Very hard to concentrate"] },
  breaks: { area: MS, q: "Do you take real breaks or time for yourself during the day?", o: ["Yes, every day", "A few times a week", "Rarely", "Almost never"] },
  wake: { area: DH, q: "Do you wake up at roughly the same time every day?", o: ["Yes, within half an hour", "Mostly; weekends differ", "It varies by an hour or more", "No fixed time"] },
  screen: { area: DH, q: "How much screen time do you have in the hour before bed?", o: ["None or very little", "Under 30 minutes", "30 to 60 minutes", "Right up until I sleep"] },
  tea: { area: DH, q: "Do you rely on tea, coffee or sugar to get through the day?", o: ["No", "One or two cups, by habit", "Three or more; I need them", "Constantly; I struggle without them"] },
  alc: { area: DH, q: "How often do you drink alcohol?", o: ["Never or rarely", "Occasionally, a few times a month", "A few times a week", "Most days", "Prefer not to say"] },
  smoke: { area: DH, q: "Do you smoke or use tobacco in any form?", o: ["Never", "Quit more than a year ago", "Occasionally", "Daily", "Prefer not to say"] },
  both: { area: DH, q: "Do you smoke or drink alcohol regularly?", o: ["Neither", "Occasionally, a few times a month", "Weekly", "Daily", "Prefer not to say"] },
} satisfies Record<string, Q>;

export type Mode = "quick" | "full";
const SETS: Record<Mode, (keyof typeof QB)[]> = {
  quick: ["bed", "hrs", "regular", "dinner", "food", "move", "sit", "breaks", "screen", "both"],
  full: ["bed", "hrs", "fresh", "broken", "shift", "dinner", "food", "after", "bowel", "drink", "move", "sit", "pain", "energy", "ill", "over", "settle", "mood", "focus", "breaks", "wake", "screen", "tea", "alc", "smoke"],
};
export const questionsFor = (mode: Mode): Q[] => SETS[mode].map((k) => QB[k]);

export const SYMPTOMS: [string, Area][] = [
  ["Bloating or gas", FD], ["Acidity or heartburn", FD], ["Constipation", FD], ["Back or neck pain", BM], ["Joint pain or stiffness", BM],
  ["Headaches", MS], ["Anxiety or restlessness", MS], ["Low mood", MS], ["Poor focus or memory", MS], ["Difficulty sleeping", SL],
  ["Skin problems", FD], ["Frequent colds or low immunity", BM], ["Constant tiredness", BM], ["Unexplained weight change", FD], ["Irregular periods or cycle pain", DH],
];
export const AGES = ["Under 25", "25–34", "35–44", "45–54", "55–64", "65+"];
export const GOALS = ["Better sleep", "Calmer mind", "Better digestion", "More energy", "Pain and stiffness", "A general reset", "A specific condition"];

/** Answers 0–3 score 3–0; a fifth option ("Prefer not to say") is left out. Each regular symptom takes 8 off its area. */
export function scoreCheck(mode: Mode, answers: number[], symptoms: string[]) {
  const Q = questionsFor(mode);
  const area = {} as Record<Area, number>;
  for (const a of AREAS) {
    const qs = Q.map((q, i) => (q.area === a ? i : -1)).filter((i) => i >= 0);
    const sc = qs.filter((i) => answers[i] < 4);
    let v = sc.length ? (sc.reduce((s, i) => s + (3 - answers[i]), 0) / (sc.length * 3)) * 100 : 100;
    const hits = SYMPTOMS.filter(([n, ar]) => ar === a && symptoms.includes(n)).length;
    v = Math.max(0, v - hits * 8);
    area[a] = Math.round(v);
  }
  const total = Math.round(AREAS.reduce((s, a) => s + area[a], 0) / AREAS.length);
  return { area, total };
}
export const grade = (t: number) => (t >= 85 ? "A" : t >= 70 ? "B" : t >= 55 ? "C" : t >= 40 ? "D" : "E");
export const band = (t: number) => (t >= 80 ? "Well balanced" : t >= 60 ? "Mostly steady" : t >= 40 ? "Needs attention" : "Out of balance");

export const COPY = {
  brand: "Swetāranya Ayurvedaṣram · Since 2011",
  title: "Lifestyle Check",
  lede: "A quick 10-question check or the full 25-question check, across five areas of daily life. You get a lifestyle score and grade, what your pattern could lead to, and a detailed personal report.",
  resultLede: "Each petal is one area of daily life. Fuller green means steadier; blush and clay mark the areas asking for attention.",
  introHeading: "How is your daily life supporting your health?",
  introHint: "In Ayurveda, most imbalances begin quietly, in sleep, food, digestion and daily rhythm, long before they become a condition. This check looks at those foundations.",
  modes: [
    { mode: "quick" as Mode, n: "10", title: "Quick check", text: "10 questions on daily habits · about 2 minutes" },
    { mode: "full" as Mode, n: "25", title: "Full check", text: "25 questions across five areas, plus symptoms · about 5 minutes" },
  ],
  introNote: "Both end with a lifestyle score, grade and personal note. Leave your email to receive the full detailed report.",
  questionHint: "Choose the answer closest to a typical week.",
  symptomsHeading: "Do you experience any of these regularly?",
  symptomsHint: "Select all that apply in the last three months. Skip if none.",
  aboutHeading: "A little about you",
  aboutHint: "This helps shape your note. Only age range and focus are needed.",
  ageLabel: "Age range",
  goalLabel: "What would you most like to improve?",
  nameLabel: "First name (optional)",
  noteLabel: "Anything else you would like us to know? (optional)",
  notePlaceholder: "For example: I work night shifts, or my back pain began after a fall.",
  risksHeading: "Where this pattern can lead",
  risksHint: "If these habits continue unchanged, this is what they are commonly associated with over time. It is not a diagnosis.",
  goodHeading: "The good news",
  good: "Almost everything in this check is a habit, and habits can change. Most people feel a difference in sleep, digestion and energy within a few weeks of small, steady changes. You do not need to fix everything at once: begin with one practice, and let it settle before adding the next.",
  mindHeading: "Look after your mind, too",
  mind: [
    "Your answers suggest your mind has been carrying a lot lately. That is more common than people think, and nothing to feel uneasy about. In Ayurveda, mind (manas) and body are cared for together, and stress, worry and low mood respond well to the right support.",
    "Please do not carry it alone. Talk to someone you trust, and speak with our physician, Dr Sarang, who works with Ayurvedic mental health. A conversation is often the most helpful first step.",
    "If you ever feel unsafe or have thoughts of harming yourself, please contact your local emergency number or a crisis helpline straight away.",
  ],
  conditionHeading: "Have a specific condition?",
  conditionText: "Dr Thrivikraman Veluthat reviews every clinical case personally. An online consultation is the first step before any stay.",
  questions: "Questions? Write to us any time.",
  gateHeading: "Get your detailed report",
  gateText: "How your areas connect with each other, four practices to begin this week, and whether a conversation with the physician would help.",
  emailLabel: "Email",
  phoneLabel: "WhatsApp number, with country code (optional)",
  consent: "Send me my report, and Swetāranya may contact me about it.",
  connectionsHeading: "How things connect",
  practicesHeading: "Where to begin",
  keepHeading: "Keep your report",
  keepText: "Download a branded PDF with your score, all five areas and your personal note.",
  offer: {
    tag: "Only one slot each week",
    heading: "Lifestyle Deep-Dive with Dr Thrivikraman",
    text: "A 90-minute online session that goes through your daily life in detail: sleep, food, work, stress and rhythm. You leave with a personal plan shaped around your constitution (prakriti).",
    price: "₹5,000",
    per: "· one session",
    action: "Request the next slot",
  },
  disclaimer: LIFESTYLE_CHECK_DISCLAIMER,
};

const TIPS: Record<Area, [string, string]> = {
  [SL]: ["Move bedtime 20 minutes earlier", "Aim to be in bed by 10:30 pm for a week. In Ayurveda, sleep before midnight is the most restoring."],
  [FD]: ["Make lunch the main meal", "Digestion (agni) is strongest at midday. Keep dinner light, warm and early, and sip warm water rather than cold drinks."],
  [BM]: ["Walk after meals", "A ten-minute easy walk after lunch and dinner supports digestion and breaks long sitting."],
  [MS]: ["Close the day on purpose", "Spend five minutes before bed with slow breathing or a short walk, away from screens and news."],
  [DH]: ["Anchor your wake-up time", "Wake at the same time daily, including weekends, and keep screens off for the last hour. A steady daily rhythm (dinacharya) steadies everything else."],
};
const RISK: Record<Area, string> = {
  [SL]: "Late or short sleep over months is commonly linked with low energy, weight gain, lower immunity and poorer mood and focus.",
  [FD]: "Irregular, late or heavily processed meals tend to weaken digestion (agni), and over time are associated with acidity, bloating, weight gain and lifestyle conditions.",
  [BM]: "Long sitting with little movement is closely associated with back and joint pain, stiffness, weight gain and lower immunity.",
  [MS]: "Ongoing stress commonly unsettles sleep, digestion and blood pressure, and slowly wears down mood and resilience.",
  [DH]: "An unsteady daily rhythm, late screens and reliance on caffeine, alcohol or tobacco tend to disturb sleep and digestion and wear the body down over time.",
};

export type Note = {
  headline: string;
  summary: string;
  risks: { area: string; text: string }[];
  connections: { title: string; text: string }[];
  practices: { area: string; title: string; text: string }[];
  physician: string;
};

/** The personal note, written from the set guidance. */
export function writeNote(r: { area: Record<Area, number>; total: number }, opts: { name?: string; symptoms: number; goal?: string | null }): Note {
  const { area, total } = r;
  const low = [...AREAS].sort((a, b) => area[a] - area[b]);
  const name = opts.name?.trim();
  return {
    headline: `${low[0]} and ${low[1]} need the most care`,
    summary: `${name ? name + ", y" : "Y"}our overall score is ${total} out of 100. Your strongest area is ${low[low.length - 1].toLowerCase()}, while ${low[0].toLowerCase()} and ${low[1].toLowerCase()} are asking for attention. Small, steady changes in these areas usually lift the others too.`,
    risks: low
      .filter((a) => area[a] < 70)
      .slice(0, 3)
      .concat(area[low[0]] >= 70 ? [low[0]] : [])
      .map((a) => ({ area: a, text: RISK[a] })),
    connections: [],
    practices: low.slice(0, 4).map((a) => ({ area: a, title: TIPS[a][0], text: TIPS[a][1] })),
    physician:
      opts.symptoms >= 3 || total < 50 || opts.goal === "A specific condition"
        ? "Because several areas and symptoms are involved, a conversation with the physician would help find the root cause rather than treating each sign separately."
        : "If anything here has persisted for months, a short online consultation can help you understand why.",
  };
}

export const mindFlag = (area: Record<Area, number>, symptoms: string[], goal?: string | null) =>
  area[MS] < 55 || symptoms.includes("Anxiety or restlessness") || symptoms.includes("Low mood") || goal === "Calmer mind";
