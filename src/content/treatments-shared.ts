/** The small parts of the Treatments content that client components need, kept apart from the page copy. */

/** Line icons, drawn on a 24-unit grid. */
export const TREATMENT_ICONS = {
  "i0": "<path d=\"M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z\"/>",
  "i1": "<circle cx=\"12\" cy=\"5\" r=\"2.5\"/><path d=\"M12 8v7M7 11h10M9 21l3-6 3 6\"/>",
  "i2": "<path d=\"M3 11h18a9 9 0 0 1-18 0zM8 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4\"/>",
  "i3": "<circle cx=\"12\" cy=\"12\" r=\"8\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
  "i4": "<path d=\"M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z\"/>",
  "i5": "<path d=\"M5 19C5 10 11 5 20 4c-1 9-6 15-15 15zM5 19l8-8\"/>",
  "i6": "<rect x=\"4\" y=\"5\" width=\"16\" height=\"14\" rx=\"5\"/><path d=\"M8 10h3M13 14h3\"/>",
  "i7": "<path d=\"M7 12V6a1.5 1.5 0 0 1 3 0v5M10 11V4.5a1.5 1.5 0 0 1 3 0V11M13 11V5.5a1.5 1.5 0 0 1 3 0V13M16 13v-2a1.5 1.5 0 0 1 3 0v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-3l-2-4a1.5 1.5 0 0 1 2.5-1.5L9 15\"/>",
  "i8": "<path d=\"M5 8h12v5a6 6 0 0 1-12 0zM17 9h2a2 2 0 0 1 0 4h-2M8 4v2M12 3v3\"/>",
  "i9": "<circle cx=\"12\" cy=\"7\" r=\"3.5\"/><path d=\"M5 21c0-4 3-7 7-7s7 3 7 7\"/>",
  "i10": "<path d=\"M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7\"/>",
  "i11": "<path d=\"M12 3c3 4 6 6 6 10a6 6 0 0 1-12 0c0-3 2-5 3-7 1 2 2 3 3 3 0-2 0-4 0-6z\"/>",
  "i12": "<path d=\"M7 18h10a4 4 0 0 0 0-8 6 6 0 0 0-11 1 3.5 3.5 0 0 0 1 7z\"/>",
  "i13": "<path d=\"M4 12a8 8 0 0 1 14-5l2-2v6h-6l2-2a5 5 0 1 0 1 6\"/>",
  "i14": "<path d=\"M2 12c3-4 5-4 8 0s5 4 8 0 3-3 4-2\"/>",
  "i15": "<path d=\"M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z\"/>",
  "i16": "<path d=\"M4 5h16v10H9l-5 4z\"/>",
  "i17": "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5\"/>",
  "i18": "<rect x=\"4\" y=\"5\" width=\"16\" height=\"15\" rx=\"3\"/><path d=\"M4 10h16M9 3v4M15 3v4\"/>",
  "i19": "<rect x=\"3\" y=\"9\" width=\"18\" height=\"7\" rx=\"3.5\" transform=\"rotate(-35 12 12.5)\"/><path d=\"M10 7.5l4.5 7\"/>",
  "i20": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6\"/>",
  "i21": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9 10h.01M15 10h.01M8.5 15c2 2 5 2 7 0\"/>",
  "i22": "<path d=\"M12 4l9 5-9 5-9-5zM3 14l9 5 9-5\"/>",
  "i23": "<circle cx=\"8\" cy=\"9\" r=\"2.5\"/><circle cx=\"16\" cy=\"9\" r=\"2.5\"/><circle cx=\"12\" cy=\"16\" r=\"2.5\"/>"
} as const;

export type IconId = keyof typeof TREATMENT_ICONS;

/** The row of specialities under the header, in the client's order and words. */
export const SPECIALITY_NAV: { slug: string; label: string }[] = [
  {
    "slug": "mental-health",
    "label": "Mental health"
  },
  {
    "slug": "neurological-disorders",
    "label": "Neurology"
  },
  {
    "slug": "digestive-disorders",
    "label": "Digestive health"
  },
  {
    "slug": "lifestyle-metabolic-disorders",
    "label": "Lifestyle and metabolic"
  },
  {
    "slug": "gynaecological-disorders",
    "label": "Women’s health"
  },
  {
    "slug": "fertility-reproductive-health",
    "label": "Fertility"
  },
  {
    "slug": "skin-disorders",
    "label": "Skin and allergy"
  },
  {
    "slug": "joint-spine-disorders",
    "label": "Joints and spine"
  },
  {
    "slug": "kidney-urinary-disorders",
    "label": "Kidney and urinary"
  }
];
