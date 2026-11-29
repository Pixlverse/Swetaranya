/**
 * The Treatments section: an overview of the nine specialities and one page for each. Copied word for word from
 * the client's "Treatments – Swetaranya.html". Text marked {{…}} is a fact the doctors still have to confirm and
 * shows as a pending tag; [label](/path) is a link. The yellow "doctor review" highlighting in that file is a
 * review aid, not part of the page, so it is not carried over.
 */

import type { IconId } from "@/content/treatments-shared";
type Rich = string;

export type Speciality = {
  slug: string;
  hero: { crumb: string; heading: string; lead: string; paragraphs: Rich[]; ctas: string[]; jump: { label: string; id: string }[] };
  signs: { heading: string; intro?: Rich; items: { icon: IconId; title: string; text: Rich }[] };
  conditions: {
    eyebrow?: string;
    heading: string;
    intro?: Rich;
    items: { icon: IconId; name: string; short: string; title: string; sub: string; text: Rich[] }[];
    note?: Rich;
  };
  ayurveda: {
    eyebrow?: string;
    heading: string;
    intro?: Rich;
    cards: { title: string; paragraphs: Rich[]; chips?: string[] }[];
    healing?: { heading: string; source: string; items: { label: string; title: string; text: Rich }[] };
    closing: Rich;
  };
  treatment: { eyebrow?: string; heading: string; intro?: Rich; items: { icon: IconId; title: string; text: Rich }[] };
  before: {
    eyebrow?: string;
    heading: string;
    intro?: Rich;
    items: { icon: IconId; title: string; text: Rich; more?: { label: string; go: string; scroll: string } }[];
    alert?: Rich;
  };
  faq: { heading: string; items: { q: string; a: Rich }[] };
};

export const TREATMENTS_OVERVIEW: {
  hero: Speciality["hero"];
  cards: { slug: string; icon: IconId; title: string; text: Rich; chips: string[]; more: string }[];
  how: {
    eyebrow?: string;
    heading: string;
    intro?: Rich;
    people: { icon: IconId; title: string; text: Rich }[];
    steps: { step: string; title: string; text: Rich }[];
    root: Rich;
  };
} = {
  "hero": {
    "crumb": "Treatments",
    "heading": "Conditions we treat.",
    "lead": "At Swetāranya, we treat long-standing conditions across nine specialities. Whatever brings you here, we look for the root cause and plan your treatment around you, not the diagnosis alone.",
    "paragraphs": [
      "Swetāranya is an Ayurvedaṣram: a home where healing happens, not a hospital. Admissions are deliberately few, so there is time for each person."
    ],
    "ctas": [
      "Book an Online Consultation",
      "Take the Lifestyle Check"
    ],
    "jump": []
  },
  "cards": [
    {
      "icon": "i0",
      "title": "Mental health",
      "text": "Stress, anxiety, low mood, sleep and the mind–body link.",
      "chips": [
        "Stress and burnout",
        "Anxiety",
        "Depression",
        "Sleep problems"
      ],
      "more": "See how we treat it →",
      "slug": "mental-health"
    },
    {
      "icon": "i1",
      "title": "Neurology",
      "text": "Stroke rehabilitation, Parkinson’s, facial palsy, neuropathy, migraine and memory.",
      "chips": [
        "Migraine and chronic headaches",
        "Peripheral neuropathy",
        "Facial palsy and Bell’s palsy",
        "Parkinson’s disease and Parkinsonism"
      ],
      "more": "See how we treat it →",
      "slug": "neurological-disorders"
    },
    {
      "icon": "i2",
      "title": "Digestive health",
      "text": "IBS, gastritis, acidity, constipation, bloating and liver.",
      "chips": [
        "Gastritis and hyperacidity",
        "Irritable bowel syndrome (IBS)",
        "Constipation and other bowel disorders",
        "Indigestion and bloating"
      ],
      "more": "See how we treat it →",
      "slug": "digestive-disorders"
    },
    {
      "icon": "i3",
      "title": "Lifestyle and metabolic",
      "text": "Diabetes, weight, blood pressure, cholesterol and thyroid.",
      "chips": [
        "Diabetes mellitus",
        "Obesity and overweight",
        "High blood pressure (hypertension)",
        "High cholesterol (dyslipidaemia)"
      ],
      "more": "See how we treat it →",
      "slug": "lifestyle-metabolic-disorders"
    },
    {
      "icon": "i4",
      "title": "Women’s health",
      "text": "PCOS, irregular and painful periods, PMS and menopause.",
      "chips": [
        "PCOS and PCOD",
        "Irregular periods",
        "Painful periods (dysmenorrhoea)",
        "Premenstrual syndrome (PMS)"
      ],
      "more": "See how we treat it →",
      "slug": "gynaecological-disorders"
    },
    {
      "icon": "i5",
      "title": "Fertility",
      "text": "Male and female infertility, preconception care and sexual health.",
      "chips": [
        "Female infertility",
        "Male infertility",
        "Secondary infertility",
        "Fertility problems and concerns"
      ],
      "more": "See how we treat it →",
      "slug": "fertility-reproductive-health"
    },
    {
      "icon": "i6",
      "title": "Skin and allergy",
      "text": "Eczema, psoriasis, urticaria, vitiligo, acne and allergies.",
      "chips": [
        "Eczema",
        "Psoriasis",
        "Atopic dermatitis",
        "Urticaria and hives"
      ],
      "more": "See how we treat it →",
      "slug": "skin-disorders"
    },
    {
      "icon": "i7",
      "title": "Joints and spine",
      "text": "Arthritis, sciatica, back and neck pain, slip disc and spondylosis.",
      "chips": [
        "Osteoarthritis",
        "Rheumatoid arthritis",
        "Sciatica",
        "Cervical spondylosis and neck pain"
      ],
      "more": "See how we treat it →",
      "slug": "joint-spine-disorders"
    },
    {
      "icon": "i8",
      "title": "Kidney and urinary",
      "text": "Kidney stones, CKD, recurrent UTIs and urinary complaints.",
      "chips": [
        "Chronic kidney disease (CKD)",
        "Kidney stones",
        "Recurrent urinary tract infections",
        "Recurrent urinary complaints"
      ],
      "more": "See how we treat it →",
      "slug": "kidney-urinary-disorders"
    }
  ],
  "how": {
    "eyebrow": "How a stay works",
    "heading": "The doctor is not just visiting.",
    "intro": "The same for every treatment: you don’t have to decide anything on your own, and a physician reviews your case before you plan a stay.",
    "people": [
      {
        "icon": "i9",
        "title": "Dr. Thrivikraman Veluthat",
        "text": "Chief Physician {{qualifications, photo}}"
      },
      {
        "icon": "i9",
        "title": "Dr. Sarang",
        "text": "Ayurvedic physician specialising in mental health (Manasa Roga) {{title, qualifications, photo; role across specialities}}"
      },
      {
        "icon": "i0",
        "title": "Living on campus",
        "text": "Your physicians live on campus with you, and see how you eat, sleep and feel through the day, not only how you describe it in a clinic room. Father and son bring together generations of Kerala Ayurveda and a modern understanding of medicine."
      }
    ],
    "steps": [
      {
        "step": "Step 1",
        "title": "Share your story",
        "text": "Book an online consultation, or send your reports on WhatsApp."
      },
      {
        "step": "Step 2",
        "title": "Physician review",
        "text": "Our doctors review your history and current medicines, and tell you honestly whether and how we can help."
      },
      {
        "step": "Step 3",
        "title": "Your stay",
        "text": "A plan built around your prakriti and your condition, adjusted as your body responds."
      },
      {
        "step": "Step 4",
        "title": "Going home, knowing how to stay well",
        "text": "Swetāranya is also a school of good health. You leave with medicines, food and a daily routine for your own life, with follow-up."
      }
    ],
    "root": "Ayurveda aims to treat the root cause, so that improvement lasts. Any change to prescribed medicines is made only by your prescribing doctor."
  }
};

/** The closing band shared by every Treatments page. */
export const TREATMENTS_FINAL = {
  "verse": "Ārogyam Paramam Bhāgyam, Svāsthyam Sarvārthasādhanam.",
  "translation": "Health is the greatest fortune; well-being makes everything else possible.",
  "heading": "Ready to talk?",
  "body": "Tell us what you are going through. A physician will review your case before you plan anything.",
  "ctas": [
    "Book an Online Consultation",
    "Message us on WhatsApp"
  ]
} as const;

export const SPECIALITIES: Speciality[] = [
  {
    "slug": "mental-health",
    "hero": {
      "crumb": "Mental health",
      "heading": "Ayurvedic care for the mind.",
      "lead": "Some illnesses show up on a scan. Others show up as sleep that no longer restores, worry that will not switch off, a heaviness that colours every day, or a body that aches for no reason anyone can find.",
      "paragraphs": [
        "Ayurveda has never separated the mind from the body. At Swetāranya, we treat both together, bringing medicine, therapy, counselling, routine and rest into one stay. Swetāranya is an Ayurvedaṣram: a home where healing happens, not a hospital. Admissions are deliberately few, and for a mind under strain, that difference matters."
      ],
      "ctas": [
        "Book an Online Consultation",
        "Message us on WhatsApp"
      ],
      "jump": [
        {
          "label": "Is this for you?",
          "id": "signs"
        },
        {
          "label": "Conditions we help with",
          "id": "conditions"
        },
        {
          "label": "How Ayurveda sees the mind",
          "id": "ayurveda"
        },
        {
          "label": "How we treat",
          "id": "treatment"
        },
        {
          "label": "Before you come",
          "id": "before"
        },
        {
          "label": "Questions",
          "id": "faq"
        }
      ]
    },
    "signs": {
      "heading": "Is this for you?",
      "intro": "Ayurveda reads strain differently in each person, depending on which dosha it disturbs. You may recognise yourself here:",
      "items": [
        {
          "icon": "i10",
          "title": "Vata",
          "text": "A racing mind, worry, broken sleep, feeling scattered or ungrounded."
        },
        {
          "icon": "i11",
          "title": "Pitta",
          "text": "Irritability, anger, perfectionism, burnout."
        },
        {
          "icon": "i12",
          "title": "Kapha",
          "text": "Heaviness, low mood, withdrawal, oversleeping, low motivation."
        },
        {
          "icon": "i1",
          "title": "Mind in the body",
          "text": "Physical complaints that tests cannot explain."
        },
        {
          "icon": "i13",
          "title": "Alongside care",
          "text": "You want support with the treatment you already receive."
        }
      ]
    },
    "conditions": {
      "eyebrow": "Conditions we help with",
      "heading": "Where the mind needs care.",
      "intro": "Two people with the same diagnosis may leave with very different medicines. Treatment depends on your prakriti (body nature), digestion, state of mind and life circumstances. We treat the person, not the label.",
      "items": [
        {
          "icon": "i14",
          "name": "Stress and burnout",
          "short": "Running on effort alone.",
          "title": "Stress and burnout",
          "sub": "Running on effort alone.",
          "text": [
            "Tired but unable to rest, irritable, forgetful, running on effort alone. Long-term stress wears down sleep, digestion and immunity. Treatment goes beyond relaxation to correcting the imbalance stress leaves behind."
          ]
        },
        {
          "icon": "i0",
          "name": "Anxiety",
          "short": "Chittodvega",
          "title": "Anxiety",
          "sub": "A body on constant alert. · Chittodvega",
          "text": [
            "Persistent worry, a tight chest, a body on constant alert. Ayurveda links anxiety to disturbed Vata, the dosha of movement. Care calms Vata, steadies sleep and builds the mind’s resilience."
          ]
        },
        {
          "icon": "i12",
          "name": "Depression",
          "short": "Vishada",
          "title": "Depression",
          "sub": "A heaviness that does not lift. · Vishada",
          "text": [
            "Low mood, loss of interest and exhaustion. Charaka named vishada, despondency, as the greatest single factor in making any illness worse. Our care works alongside a psychiatrist’s treatment where needed, never in place of it."
          ]
        },
        {
          "icon": "i4",
          "name": "Sleep problems",
          "short": "Anidra",
          "title": "Sleep problems",
          "sub": "Sleep that does not refresh. · Anidra",
          "text": [
            "Trouble falling asleep, waking in the early hours, or sleep that does not refresh. One of the most common reasons people come to us, and often among the first things to respond to routine and therapies such as Shirodhara."
          ]
        },
        {
          "icon": "i1",
          "name": "When the mind shows up in the body",
          "short": "Psychosomatic complaints.",
          "title": "When the mind shows up in the body",
          "sub": "Psychosomatic complaints.",
          "text": [
            "Headaches, a tight neck and shoulders, digestive trouble, skin flare-ups, palpitations and aches that start or worsen with stress. This is where seeing mind and body as one helps most: both are treated together."
          ]
        },
        {
          "icon": "i11",
          "name": "Emotional and behavioural difficulties",
          "short": "Out of proportion.",
          "title": "Emotional and behavioural difficulties",
          "sub": "Out of proportion.",
          "text": [
            "Irritability, anger, mood swings or withdrawal that feel out of proportion. Care combines routine, therapy, counselling and medicine to restore balance."
          ]
        }
      ]
    },
    "ayurveda": {
      "eyebrow": "How Ayurveda sees the mind",
      "heading": "The mind is never treated apart from the body.",
      "intro": "Even the Sushruta Samhita’s definition of health is not complete until the mind, senses and self are clear and content.",
      "cards": [
        {
          "title": "Mind and body are one system",
          "paragraphs": [
            "Ayurveda describes the body as a network of channels (srotas). The channel of the mind, Manovaha Srotas, runs through the whole body. A troubled mind shows in the body, and a long illness of the body weighs on the mind."
          ]
        },
        {
          "title": "Three qualities of the mind",
          "paragraphs": [
            "Stress, overwork, poor sleep and grief push the mind towards rajas and tamas. Treatment aims to rebuild sattva."
          ],
          "chips": [
            "Sattva · clarity, calm",
            "Rajas · restlessness",
            "Tamas · heaviness"
          ]
        },
        {
          "title": "A settled mind needs a settled digestion",
          "paragraphs": [
            "Ayurveda holds that poor digestion (weak agni) lies at the root of many illnesses, and the mind is no exception. At Swetāranya, correcting digestion is often where treatment begins."
          ]
        },
        {
          "title": "Rebuilding ojas",
          "paragraphs": [
            "Ojas is the body’s deep reserve of strength, the quality that lets a person stay steady under pressure. Long stress, grief and sleeplessness drain it. Treatment works to restore it."
          ]
        },
        {
          "title": "Sleep is a pillar of life",
          "paragraphs": [
            "Ayurveda names three pillars that support life: food, sleep and a disciplined use of the senses. Charaka wrote that happiness and sorrow, strength and weakness, even knowledge, depend on sleep. That is why restoring sleep is often our first step."
          ]
        }
      ],
      "healing": {
        "heading": "Three kinds of healing",
        "source": "Charaka",
        "items": [
          {
            "label": "Rational treatment",
            "title": "Yuktivyapashraya",
            "text": "Medicines, diet, therapies and daily routine, chosen for you."
          },
          {
            "label": "Strengthening the mind",
            "title": "Sattvavajaya",
            "text": "Ayurveda’s own psychological therapy, through understanding, counselling and self-awareness."
          },
          {
            "label": "Spiritual support",
            "title": "Daivavyapashraya",
            "text": "Prayer and mantra. The morning prayer at our family temple, Kiratamoorthy, is open to anyone, and never part of your treatment unless you want it to be."
          }
        ]
      },
      "closing": "Charaka also described Achara Rasayana, rejuvenation through conduct: calm, truthfulness, kindness and moderation counted as medicine for the mind. At Swetāranya, this way of living is part of daily life, not a lecture."
    },
    "treatment": {
      "eyebrow": "How we treat",
      "heading": "Time, quiet and treatment.",
      "intro": "Rest alone is not always enough, and treatment is hard to absorb in the middle of a demanding life. Here, the two come together.",
      "items": [
        {
          "icon": "i15",
          "title": "Shirodhara",
          "text": "A steady stream of warm medicated oil, milk (Ksheeradhara) or buttermilk (Takradhara) over the forehead; one of Kerala’s best-known therapies for stress and sleep."
        },
        {
          "icon": "i7",
          "title": "Other therapies",
          "text": "Depending on your condition, Abhyanga (warm oil massage), Thalam (medicated oil on the crown) and Nasya (medicine through the nose)."
        },
        {
          "icon": "i5",
          "title": "Medhya Rasayana",
          "text": "Ayurveda’s classical herbs for the mind, such as Brahmi, Shankhapushpi, Mandukaparni and Yashtimadhu, with medicated ghee preparations, many made fresh from plants grown on campus. {{herbs used}}"
        },
        {
          "icon": "i2",
          "title": "Pathya ahara, food as medicine",
          "text": "Simple, warm, freshly cooked South Indian meals that are easy to digest."
        },
        {
          "icon": "i16",
          "title": "Daily time with your physician",
          "text": "Sattvavajaya: a conversation about how you are, what weighs on you and what helps, with counselling and guidance. {{daily?}}"
        },
        {
          "icon": "i17",
          "title": "Yoga, breathing and meditation",
          "text": "Yoga and pranayama each morning; meditation or yoga nidra each evening. {{confirm}}"
        },
        {
          "icon": "i4",
          "title": "Dinacharya, a daily rhythm",
          "text": "Regular meals, early nights, and a quiet campus with a medicinal garden and sacred grove. The quiet is part of the treatment."
        }
      ]
    },
    "before": {
      "eyebrow": "Before you come",
      "heading": "What to know before you plan a stay.",
      "intro": "How a stay works is the same for every treatment. Here is what is particular to mental health care.",
      "items": [
        {
          "icon": "i9",
          "title": "Your physicians",
          "text": "Dr. Sarang, Ayurvedic physician specialising in mental health (Manasa Roga), {{title, qualifications}} leads mental health care, with Dr. Thrivikraman Veluthat, Chief Physician. Both live on campus, so they see how you sleep, eat and talk through the day, not only in a clinic room.",
          "more": {
            "label": "Meet the physicians →",
            "go": "treatments",
            "scroll": "how"
          }
        },
        {
          "icon": "i18",
          "title": "Planning your stay",
          "text": "Start with an online consultation, or send your reports on WhatsApp. A physician reviews your history and current medicines first. Most stays are {{e.g. 14–21}} days, and you go home with a plan for diet, routine and medicines, with follow-up.",
          "more": {
            "label": "How a stay works →",
            "go": "treatments",
            "scroll": "how"
          }
        },
        {
          "icon": "i19",
          "title": "Your medicines",
          "text": "Please do not stop any psychiatric or other prescribed medicine. Changes are made only with your prescribing doctor. A residential stay may not suit everyone; {{list}} we will tell you honestly if another setting would serve you better."
        }
      ],
      "alert": "If you are in crisis or thinking of harming yourself, please contact your local emergency services or a crisis helpline now."
    },
    "faq": {
      "heading": "Questions people ask.",
      "items": [
        {
          "q": "Do I need to follow any religion or take part in prayer?",
          "a": "No. Spiritual practices are entirely optional."
        },
        {
          "q": "I just need rest, not treatment. Is this the right page?",
          "a": "If you are looking to rest and recharge rather than treat a condition, see our Rejuvenation programmes."
        }
      ]
    }
  },
  {
    "slug": "neurological-disorders",
    "hero": {
      "crumb": "Neurology",
      "heading": "Ayurvedic care for the brain and nerves.",
      "lead": "Every movement, sensation and thought depends on the nervous system. When it is injured or begins to fail, the effects reach into every part of life: an arm that will not lift after a stroke, a hand that trembles, one side of the face that no longer moves, a memory that begins to slip.",
      "paragraphs": [
        "Recovery from these conditions is rarely quick. It depends on steady care, day after day, from physicians who notice small changes. At Swetāranya, Ayurvedic treatment for neurological disorders brings classical Kerala therapies, internal medicine, movement and rehabilitation together in one stay, alongside your neurologist. Swetāranya is an Ayurvedaṣram: a home where healing happens, not a hospital. Admissions are deliberately few, so every patient is watched closely, and in neurological recovery that matters."
      ],
      "ctas": [
        "Book an Online Consultation",
        "Message us on WhatsApp"
      ],
      "jump": [
        {
          "label": "Is this for you?",
          "id": "signs"
        },
        {
          "label": "Conditions we help with",
          "id": "conditions"
        },
        {
          "label": "How Ayurveda sees the nervous system",
          "id": "ayurveda"
        },
        {
          "label": "How we treat",
          "id": "treatment"
        },
        {
          "label": "Before you come",
          "id": "before"
        },
        {
          "label": "Questions",
          "id": "faq"
        }
      ]
    },
    "signs": {
      "heading": "Is this for you?",
      "intro": "Ayurveda gives the nervous system to Vata, the dosha of movement, and reads its troubles through Vata’s signs. You may recognise yourself, or someone you care for, here:",
      "items": [
        {
          "icon": "i1",
          "title": "Movement",
          "text": "Weakness, stiffness, tremor or slowness, after a stroke or with Parkinson’s."
        },
        {
          "icon": "i20",
          "title": "Sensation",
          "text": "Numbness, tingling, burning or pain in the hands and feet."
        },
        {
          "icon": "i21",
          "title": "The face",
          "text": "Sudden weakness on one side, as in Bell’s palsy, once a doctor has ruled out a stroke."
        },
        {
          "icon": "i4",
          "title": "Memory",
          "text": "Forgetfulness, poor concentration, or thinking that has slowed with age."
        },
        {
          "icon": "i13",
          "title": "Alongside care",
          "text": "You want support with the treatment your neurologist already gives."
        }
      ]
    },
    "conditions": {
      "eyebrow": "Conditions we help with",
      "heading": "Where the nervous system needs care.",
      "intro": "Two people with the same diagnosis may need very different care. Treatment depends on your prakriti (body nature), your strength, what your body can do today and the medicines you already take. We treat the person, not the label.",
      "items": [
        {
          "icon": "i11",
          "name": "Migraine and chronic headaches",
          "short": "Ardhavabhedaka",
          "title": "Migraine and chronic headaches",
          "sub": "Splitting half the head. · Ardhavabhedaka",
          "text": [
            "Throbbing pain, often on one side of the head, with sensitivity to light and sound, nausea, and attacks that can take away whole days. Ayurvedic treatment for migraine looks for the triggers in food, sleep, digestion, sun exposure and stress, and treats the pattern of attacks as well as the pain. Chronic headaches of other kinds are treated here too."
          ]
        },
        {
          "icon": "i20",
          "name": "Peripheral neuropathy",
          "short": "Nerves that are not being nourished.",
          "title": "Peripheral neuropathy",
          "sub": "Nerves that are not being nourished.",
          "text": [
            "Numbness, tingling, burning or pain, usually starting in the feet and hands, and often linked to diabetes. Ayurvedic treatment for peripheral neuropathy works on the nerves and on what is damaging them, such as high blood sugar, together with the doctor who manages your diabetes."
          ]
        },
        {
          "icon": "i21",
          "name": "Facial palsy and Bell’s palsy",
          "short": "Ardita",
          "title": "Facial palsy and Bell’s palsy",
          "sub": "One side of the face. · Ardita",
          "text": [
            "Sudden weakness on one side of the face, which makes it hard to close an eye, smile, speak clearly or eat. The classical texts describe Ardita in detail as a disorder of Vata. Ayurvedic treatment for facial palsy, including Bell’s palsy, calms Vata and works to bring back strength and movement. A stroke can also cause facial weakness, so any new facial palsy must be checked by a doctor straight away, before Ayurvedic care begins."
          ]
        },
        {
          "icon": "i10",
          "name": "Parkinson’s disease and Parkinsonism",
          "short": "Kampavata",
          "title": "Parkinson’s disease and Parkinsonism",
          "sub": "Tremor caused by Vata. · Kampavata",
          "text": [
            "Tremor, stiffness and slow movement, often with changes to balance, speech, sleep, mood, sense of smell and digestion. Ayurvedic treatment for Parkinson’s disease and Parkinsonism works alongside the medicines your neurologist prescribes, and aims to help with stiffness, movement, sleep, constipation and general wellbeing. [Read our case study on Parkinsonian symptoms](/experience)"
          ]
        },
        {
          "icon": "i1",
          "name": "Stroke rehabilitation",
          "short": "Pakshaghata",
          "title": "Stroke rehabilitation",
          "sub": "Paralysis of one side. · Pakshaghata",
          "text": [
            "Weakness or paralysis on one side of the body after a stroke, often with stiffness, poor balance, slurred speech and tiredness. Ayurvedic treatment for stroke rehabilitation begins once the stroke has been treated in hospital and you are medically stable. People come weeks, months and sometimes years afterwards; post-stroke rehabilitation can continue well beyond the first months."
          ]
        },
        {
          "icon": "i4",
          "name": "Memory loss and cognitive impairment",
          "short": "When memory begins to slip.",
          "title": "Memory loss and cognitive impairment",
          "sub": "When memory begins to slip.",
          "text": [
            "Forgetfulness, difficulty concentrating, losing the thread of conversations, or memory loss that is steadily getting worse. Memory problems can have treatable causes, such as thyroid problems, low vitamin B12, depression or the side effects of medicines, and lapses often come from stress, anxiety or poor sleep rather than dementia, so these should be checked first. Care focuses on sleep, food, routine and wellbeing, alongside a neurologist where there is a diagnosis such as dementia."
          ]
        },
        {
          "icon": "i5",
          "name": "Age-related cognitive decline",
          "short": "Rasayana",
          "title": "Age-related cognitive decline",
          "sub": "Healthy ageing. · Rasayana",
          "text": [
            "The gradual slowing of memory and thinking that can come with age. Ayurveda has a whole branch devoted to healthy ageing, Rasayana, and care for cognitive decline draws on it: a steady routine, good sleep, nourishing food, regular activity and time with other people."
          ]
        },
        {
          "icon": "i17",
          "name": "Neurological rehabilitation",
          "short": "Rebuilding independence.",
          "title": "Neurological rehabilitation",
          "sub": "Rebuilding independence.",
          "text": [
            "Recovery after other illnesses or injuries of the brain, spinal cord and nerves, to rebuild strength, movement and independence. Ayurvedic neurological rehabilitation combines classical therapies with guided exercise and daily practice."
          ]
        }
      ],
      "note": "Recovery is built from small gains. The plan starts from what your body can do today and builds on it, week by week."
    },
    "ayurveda": {
      "eyebrow": "How Ayurveda sees the nervous system",
      "heading": "Vata moves everything.",
      "intro": "Charaka called Vata the controller and driver of the mind: the force that carries movement, sensation and thought through the body.",
      "cards": [
        {
          "title": "When Vata is disturbed",
          "paragraphs": [
            "The signs are those of a nervous system in trouble: pain, numbness, tremor, stiffness, weakness and paralysis. The classical texts list eighty disorders caused by Vata alone, among them:"
          ],
          "chips": [
            "Pakshaghata · one side",
            "Ardita · the face",
            "Kampa · tremor"
          ]
        },
        {
          "title": "Majjavaha Srotas, the channel of the nerves",
          "paragraphs": [
            "Ayurveda describes the body as a network of channels, called srotas. Majjavaha Srotas carries majja dhatu, the tissue that fills the bones and that Ayurveda links with the brain and nerves. Its roots are in the bones and joints."
          ]
        },
        {
          "title": "What damages it",
          "paragraphs": [
            "Crushing injury, trauma, compression and the regular eating of incompatible foods. Its signs read like a page from a neurology textbook: dizziness, fainting, darkness before the eyes and deep pain in the joints."
          ]
        },
        {
          "title": "Nourish, calm, restore",
          "paragraphs": [
            "Ayurvedic treatment for nerve disorders nourishes majja dhatu, calms Vata and works steadily to restore strength, movement and function."
          ]
        }
      ],
      "closing": "Charaka called Vasti, the medicated enema, half of all treatment, because of its power over Vata. In neurological care at Swetāranya, it is often central to the plan."
    },
    "treatment": {
      "eyebrow": "How we treat",
      "heading": "Steady treatment, every day.",
      "intro": "Neurological recovery is built from small gains, repeated over weeks. Every day of the stay is planned to make those gains possible.",
      "items": [
        {
          "icon": "i5",
          "title": "Internal medicine",
          "text": "Herbal medicines to calm Vata and nourish the nervous system, many made fresh on campus."
        },
        {
          "icon": "i7",
          "title": "Kerala therapies",
          "text": "Depending on your condition: Abhyanga (warm medicated oil massage), Pizhichil (warm oil poured over the body) and Njavarakizhi (massage with bundles of medicated rice)."
        },
        {
          "icon": "i15",
          "title": "Therapies for the head",
          "text": "Shirodhara or Shirovasti (oil poured over or held on the head) and Nasya (medicine given through the nose)."
        },
        {
          "icon": "i8",
          "title": "Vasti",
          "text": "Medicated enemas, among the most important treatments for Vata conditions."
        },
        {
          "icon": "i17",
          "title": "Movement",
          "text": "Guided exercises and yoga matched to what your body can do now, for strength, balance and walking, increased as you improve. {{physiotherapy on campus?}}"
        },
        {
          "icon": "i2",
          "title": "Pathya ahara, food as medicine",
          "text": "Meals that are easy to digest and settle Vata."
        },
        {
          "icon": "i18",
          "title": "Dinacharya, a daily rhythm",
          "text": "A calm, regular day matters more in recovery than most people expect."
        }
      ]
    },
    "before": {
      "eyebrow": "Before you come",
      "heading": "What to know before you plan a stay.",
      "intro": "How a stay works is the same for every treatment. Here is what is particular to neurology care.",
      "items": [
        {
          "icon": "i9",
          "title": "Your physicians",
          "text": "Dr. Thrivikraman Veluthat, Chief Physician, with Dr. Sarang {{qualifications; Dr. Sarang’s role in neurological care}}. Both live on campus, so they see how you move, sleep and manage through the day. Small changes are noticed early.",
          "more": {
            "label": "Meet the physicians →",
            "go": "treatments",
            "scroll": "how"
          }
        },
        {
          "icon": "i18",
          "title": "Planning your stay",
          "text": "Send your reports, scans and discharge summaries on WhatsApp. Neurological recovery usually needs a longer stay than other conditions {{usual length}}, and some patients return for further courses. A family member is welcome to stay {{confirm}} and is shown how to help at home. If you need help with walking, bathing or the toilet, tell us before you arrive.",
          "more": {
            "label": "How a stay works →",
            "go": "treatments",
            "scroll": "how"
          }
        },
        {
          "icon": "i19",
          "title": "Your medicines",
          "text": "Please do not stop or change any medicine your neurologist has prescribed. Changes are made only with your prescribing doctor. A residential stay may not suit everyone; {{list}} we will tell you if another setting would serve you better."
        }
      ],
      "alert": "Call emergency services straight away for signs of a stroke: sudden weakness or numbness of the face, arm or leg, trouble speaking, sudden loss of vision or balance, or a sudden, severe headache unlike any before."
    },
    "faq": {
      "heading": "Questions people ask.",
      "items": [
        {
          "q": "What are cognitive mental disorders?",
          "a": "Conditions in which the main problem is with thinking: memory, attention, language, reasoning or judgement. They range from mild cognitive impairment to dementia, and include delirium, a sudden confusion that usually comes with illness. Memory and concentration can also suffer with depression, anxiety and poor sleep, which are treated differently."
        },
        {
          "q": "What is a neurological cognitive disorder?",
          "a": "Doctors use the term neurocognitive disorder for a decline in thinking and memory from a person’s earlier level, caused by a condition affecting the brain, such as Alzheimer’s disease, stroke or Parkinson’s disease. It is called mild when daily life is largely unaffected, and major (dementia) when it gets in the way of everyday independence."
        },
        {
          "q": "What is the most common cognitive disorder?",
          "a": "Alzheimer’s disease is the most common cause of dementia. Milder problems with memory and thinking, often called mild cognitive impairment, are more common still in older age. Some memory problems have treatable causes, such as thyroid problems or low vitamin B12, so a doctor should check for these first."
        },
        {
          "q": "What is the difference between neurological and cognitive?",
          "a": "Neurological covers the whole nervous system: the brain, spinal cord and nerves, and everything they control, including movement, sensation, balance and speech. Cognitive refers to thinking: memory, attention, reasoning and language. Cognitive problems are one part of neurology, but they can also come from depression, stress, poor sleep or medicines."
        },
        {
          "q": "What are the top 3 diseases that cause dementia?",
          "a": "Alzheimer’s disease, vascular dementia (caused by strokes or reduced blood flow to the brain) and dementia with Lewy bodies. Frontotemporal dementia is another important cause. The diagnosis comes from a neurologist. Ayurvedic care for memory focuses on sleep, food, routine and wellbeing, alongside that care."
        }
      ]
    }
  },
  {
    "slug": "digestive-disorders",
    "hero": {
      "crumb": "Digestive health",
      "heading": "Ayurvedic care for digestion.",
      "lead": "Acidity that returns after every heavy meal. Bloating that builds through the day. Constipation that slowly comes to feel normal. Each is easy to dismiss, and each can quietly shape what you eat, how you sleep and how you feel.",
      "paragraphs": [
        "Ayurveda has always treated digestion as the foundation of health. At Swetāranya, Ayurvedic treatment for IBS, gastritis and other digestive diseases goes beyond settling the symptoms of the day. It asks why digestion keeps going wrong, and treats the pattern behind it. Swetāranya is an Ayurvedaṣram: a home where healing happens, not a hospital. Every meal here is cooked to your treatment plan, and for a gut that needs to recover, that difference matters."
      ],
      "ctas": [
        "Book an Online Consultation",
        "Message us on WhatsApp"
      ],
      "jump": [
        {
          "label": "Is this for you?",
          "id": "signs"
        },
        {
          "label": "Conditions we help with",
          "id": "conditions"
        },
        {
          "label": "How Ayurveda sees digestion",
          "id": "ayurveda"
        },
        {
          "label": "How we treat",
          "id": "treatment"
        },
        {
          "label": "Before you come",
          "id": "before"
        },
        {
          "label": "Questions",
          "id": "faq"
        }
      ]
    },
    "signs": {
      "heading": "Is this for you?",
      "intro": "Ayurveda reads digestion through agni, the digestive fire, and each person’s fire goes wrong in its own way. You may recognise yourself here:",
      "items": [
        {
          "icon": "i10",
          "title": "Vata · the irregular fire",
          "text": "Gas, bloating, and bowels that swing between loose and constipated."
        },
        {
          "icon": "i11",
          "title": "Pitta · the sharp fire",
          "text": "Acidity, heartburn, burning, and irritability when meals are late."
        },
        {
          "icon": "i12",
          "title": "Kapha · the slow fire",
          "text": "Poor appetite, heaviness after meals, sluggishness and weight that is hard to shift."
        },
        {
          "icon": "i0",
          "title": "Mind in the gut",
          "text": "A stomach that tightens with worry, or IBS that flares in a stressful month."
        },
        {
          "icon": "i13",
          "title": "Alongside care",
          "text": "You want support with the treatment your gastroenterologist already gives."
        }
      ]
    },
    "conditions": {
      "eyebrow": "Conditions we help with",
      "heading": "Where digestion needs care.",
      "intro": "Two people with the same diagnosis may leave with very different medicines. Treatment depends on your prakriti (body nature), the state of your agni, your daily habits and your stress. We treat the person, not the label.",
      "items": [
        {
          "icon": "i11",
          "name": "Gastritis and hyperacidity",
          "short": "Amlapitta",
          "title": "Gastritis and hyperacidity",
          "sub": "A fire that burns too high. · Amlapitta",
          "text": [
            "A burning that rises into the chest after meals, sour belching, and acid reflux that is often worse at night. Ayurveda describes this as Amlapitta, a condition of aggravated Pitta. Ayurvedic treatment for gastritis and hyperacidity looks closely at what feeds that heat: spicy, sour or fried food, late dinners, skipped meals and stress."
          ]
        },
        {
          "icon": "i10",
          "name": "Irritable bowel syndrome (IBS)",
          "short": "Grahani",
          "title": "Irritable bowel syndrome (IBS)",
          "sub": "When the gut cannot settle. · Grahani",
          "text": [
            "Cramping, bloating, urgency, and bowels that swing between loose and constipated, often worse under stress. IBS is a functional gut disorder: tests and endoscopy look normal, but the gut does not work as it should. Ayurveda links it to Grahani, the part of the gut that holds food while agni digests it. Treatment steadies agni, settles the gut and eases the stress that so often sets off a flare."
          ]
        },
        {
          "icon": "i13",
          "name": "Constipation and other bowel disorders",
          "short": "Vibandha",
          "title": "Constipation and other bowel disorders",
          "sub": "When the rhythm is lost. · Vibandha",
          "text": [
            "Bowel movements that have become infrequent, difficult or incomplete over months or years. Chronic constipation is usually linked to Vata, to dryness and irregularity. Laxatives can force the bowel to move, but they do not restore its natural rhythm. Ayurvedic treatment for constipation works on that rhythm through food, fluids, routine and medicine."
          ]
        },
        {
          "icon": "i12",
          "name": "Indigestion and bloating",
          "short": "Ajirna",
          "title": "Indigestion and bloating",
          "sub": "Not digested. · Ajirna",
          "text": [
            "Heaviness after meals, a stomach that swells through the day, excess gas and a dull appetite. Ajirna means “not digested”, and it is often the earliest sign that agni needs attention, before more persistent stomach problems develop. Treatment starts by strengthening agni."
          ]
        },
        {
          "icon": "i3",
          "name": "Inflammatory bowel disease",
          "short": "Ulcerative colitis and Crohn’s disease.",
          "title": "Inflammatory bowel disease",
          "sub": "Ulcerative colitis and Crohn’s disease.",
          "text": [
            "Long-term inflammation of the gut that can bring pain, diarrhoea and exhaustion that shape daily life. Ayurvedic care for inflammatory bowel disease focuses on digestion, diet and overall strength, and works alongside your gastroenterologist’s treatment, never in place of it."
          ]
        },
        {
          "icon": "i15",
          "name": "Liver disorders",
          "short": "Pitta and the blood.",
          "title": "Liver disorders",
          "sub": "Pitta and the blood.",
          "text": [
            "Long-standing liver problems {{which liver conditions are treated}}. Ayurveda links the liver closely with Pitta and with the blood. Care supports the liver through diet, routine and medicine, alongside a hepatologist where one is involved."
          ]
        },
        {
          "icon": "i22",
          "name": "Chronic digestive disorders",
          "short": "When nothing has settled it.",
          "title": "Chronic digestive disorders",
          "sub": "When nothing has settled it.",
          "text": [
            "Digestive problems that have lasted for years, do not fit a single diagnosis, or have not settled with treatment so far. Ayurveda does not depend on a precise diagnosis to begin. Its starting point is to find where digestion is breaking down."
          ]
        }
      ],
      "note": "These rarely come alone. Acidity, bloating, poor sleep and stress often arrive together, so they are treated together rather than one at a time."
    },
    "ayurveda": {
      "eyebrow": "How Ayurveda sees digestion",
      "heading": "Digestion is the root of health.",
      "intro": "Annavaha Srotas is the channel of food, where what you eat begins its journey into blood, tissue and energy.",
      "cards": [
        {
          "title": "What disturbs the channel of food",
          "paragraphs": [
            "The classical texts list it plainly. Long before “lifestyle disease” was a phrase, Ayurveda had put eating habits at the centre of illness."
          ],
          "chips": [
            "Eating too much",
            "Eating at the wrong times",
            "Food that does not suit the body",
            "A weakened digestive fire"
          ]
        },
        {
          "title": "Agni, the digestive fire",
          "paragraphs": [
            "The texts compare agni to a fire that must burn steadily. Too low, and food is left undigested. Too fierce, and it scorches. Unsteady, and it does both by turns. Treatment aims to restore Sama agni, the balanced fire."
          ]
        },
        {
          "title": "Ama, what a poor fire leaves behind",
          "paragraphs": [
            "Food that is not fully digested leaves ama, a heavy, sticky residue, like the half-burnt fuel of a poor fire. Ayurveda holds that ama clogs the channels and starts many illnesses, well beyond the stomach."
          ],
          "chips": [
            "A coated tongue",
            "Heaviness",
            "Tiredness after meals"
          ]
        },
        {
          "title": "The gut and the mind",
          "paragraphs": [
            "Charaka observed that even the right food, in the right amount, is not properly digested by a person weighed down by worry, grief, fear or anger. So the mind is treated alongside the gut wherever stress is part of the illness."
          ]
        }
      ],
      "closing": "Charaka also set out eight factors that decide whether food heals or harms: its nature, how it is prepared, what it is combined with, how much is eaten, where and when, how it is eaten, and who eats it. At Swetāranya, this is how the kitchen works, not a lecture."
    },
    "treatment": {
      "eyebrow": "How we treat",
      "heading": "Every meal is part of the treatment.",
      "intro": "Digestive treatment often fails in one place: the kitchen. A gut cannot recover while it keeps receiving the food that unsettled it. Here, treatment and food come from the same plan.",
      "items": [
        {
          "icon": "i5",
          "title": "Internal medicine",
          "text": "Herbal medicines to strengthen agni and clear ama, many made fresh on campus from herbs grown in our own garden."
        },
        {
          "icon": "i2",
          "title": "Pathya ahara, food as medicine",
          "text": "Light, warm, freshly cooked meals served at regular times, following your pathyam, the diet prescribed for your condition."
        },
        {
          "icon": "i7",
          "title": "Therapies",
          "text": "Chosen for your condition. {{which therapies}}"
        },
        {
          "icon": "i17",
          "title": "Yoga and breathing",
          "text": "Gentle yoga and pranayama to support digestion and settle the nervous system that governs it."
        },
        {
          "icon": "i18",
          "title": "Dinacharya, a daily rhythm",
          "text": "Meals at the same times each day, early dinners and enough sleep. Agni responds strongly to routine."
        },
        {
          "icon": "i4",
          "title": "The mind",
          "text": "Counselling, conversation and quiet, where stress is part of the illness."
        }
      ]
    },
    "before": {
      "eyebrow": "Before you come",
      "heading": "What to know before you plan a stay.",
      "intro": "How a stay works is the same for every treatment. Here is what is particular to digestive health care.",
      "items": [
        {
          "icon": "i9",
          "title": "Your physicians",
          "text": "Dr. Thrivikraman Veluthat, Chief Physician, with Dr. Sarang {{qualifications; Dr. Sarang’s role in digestive care}}. Both live on campus, so they see how you eat, sleep and feel through the day, not only in a clinic room.",
          "more": {
            "label": "Meet the physicians →",
            "go": "treatments",
            "scroll": "how"
          }
        },
        {
          "icon": "i18",
          "title": "Planning your stay",
          "text": "Send your reports on WhatsApp. A physician reviews your history, recent reports and current medicines first. Most digestive stays are about two weeks {{confirm}}, and you leave knowing which foods suit you, when to eat and how to keep digestion steady.",
          "more": {
            "label": "How a stay works →",
            "go": "treatments",
            "scroll": "how"
          }
        },
        {
          "icon": "i19",
          "title": "Your medicines",
          "text": "Please do not stop any medicine your gastroenterologist or doctor has prescribed. Changes are made only with them. A residential stay may not suit everyone; {{list}} we will tell you if another setting would serve you better."
        }
      ],
      "alert": "See a doctor promptly for blood in the stool or black stools, vomiting blood, difficulty swallowing, weight loss without trying, persistent vomiting, yellowing of the skin or eyes, or severe or worsening abdominal pain."
    },
    "faq": {
      "heading": "Questions people ask.",
      "items": [
        {
          "q": "What are some common gastrointestinal diseases?",
          "a": "Acid reflux and gastritis, peptic ulcers, irritable bowel syndrome (IBS), constipation, inflammatory bowel disease (ulcerative colitis and Crohn’s disease), gallstones, fatty liver and gut infections are among the most common. Ayurveda reads many of them through the state of agni. At Swetāranya, care focuses on the conditions on this page."
        },
        {
          "q": "What are the symptoms of a gastrointestinal problem?",
          "a": "Heartburn, bloating, gas, stomach pain or cramps, nausea, loss of appetite, constipation, diarrhoea, or bowel habits that keep changing. Most come and go, but blood in the stool, black stools, vomiting blood, difficulty swallowing or weight loss without trying need a doctor promptly."
        },
        {
          "q": "Can gastrointestinal disease go away?",
          "a": "Often, yes. Many digestive problems, such as indigestion, acidity or a stomach infection, settle once the cause is treated or removed. Others, such as IBS or inflammatory bowel disease, are long-term but can stay quiet for long periods. Ayurveda focuses on the habits and the state of agni that keep problems coming back."
        },
        {
          "q": "How to check for gastrointestinal disease?",
          "a": "A doctor starts with your symptoms and an examination, and may suggest blood or stool tests, an ultrasound, a breath test, or an endoscopy or colonoscopy. An Ayurvedic physician also looks at your appetite, tongue, bowel habits and daily routine. Bring any recent reports to your consultation."
        },
        {
          "q": "What are the signs of an unhealthy gut?",
          "a": "Frequent bloating and gas, heartburn, irregular bowels, heaviness or tiredness after meals, a poor or erratic appetite and a coated tongue. In Ayurveda these are the classic signs of a weak agni and of ama. Symptoms that persist or are severe should be checked by a doctor."
        },
        {
          "q": "What are the early signs of gastrointestinal disease?",
          "a": "Heaviness after meals, bloating, a dull appetite, a coated tongue and bowels that change from day to day. Ayurveda calls this stage Ajirna, and it is the best time to act. Blood in the stool, weight loss without trying or difficulty swallowing are different: they need a doctor first."
        },
        {
          "q": "Is gastrointestinal disease curable?",
          "a": "It depends on the condition. Infections, ulcers and many cases of gastritis can be cured. Long-term conditions such as IBS and inflammatory bowel disease usually cannot, but they can be well controlled. Ayurvedic care aims for lasting improvement by working on digestion, food and routine, alongside your gastroenterologist."
        }
      ]
    }
  },
  {
    "slug": "lifestyle-metabolic-disorders",
    "hero": {
      "crumb": "Lifestyle and metabolic",
      "heading": "Ayurvedic care for metabolism.",
      "lead": "Diabetes, excess weight, high blood pressure and high cholesterol rarely arrive alone. They tend to appear together, often quietly and years before the first diagnosis, and they share a common origin in the way modern life is lived.",
      "paragraphs": [
        "Medicines are often essential to keep these metabolic problems in check, but the habits behind them remain. At Swetāranya, Ayurvedic treatment for lifestyle diseases works on those habits, alongside the medicines your doctors prescribe, and sees diabetes, weight and blood pressure not as separate problems but as different faces of one imbalance. Swetāranya is an Ayurvedaṣram: a home where healing happens, not a hospital. Every part of the day here is built around the habits that metabolism depends on."
      ],
      "ctas": [
        "Book an Online Consultation",
        "Take the Lifestyle Check"
      ],
      "jump": [
        {
          "label": "Is this for you?",
          "id": "signs"
        },
        {
          "label": "Conditions we help with",
          "id": "conditions"
        },
        {
          "label": "How Ayurveda sees metabolism",
          "id": "ayurveda"
        },
        {
          "label": "How we treat",
          "id": "treatment"
        },
        {
          "label": "Before you come",
          "id": "before"
        },
        {
          "label": "Questions",
          "id": "faq"
        }
      ]
    },
    "signs": {
      "heading": "Is this for you?",
      "intro": "Ayurveda reads metabolism through agni, the digestive fire, and the doshas, and each person drifts out of balance in their own way. You may recognise yourself here:",
      "items": [
        {
          "icon": "i12",
          "title": "Kapha",
          "text": "Weight that has built up, sluggish mornings, low energy and a slow digestion."
        },
        {
          "icon": "i11",
          "title": "Pitta",
          "text": "Strong hunger, irritability when meals are late, acidity, and blood pressure that rises with stress."
        },
        {
          "icon": "i10",
          "title": "Vata",
          "text": "Irregular meals, broken sleep, tiredness and a mind that will not switch off."
        },
        {
          "icon": "i3",
          "title": "Early warning signs",
          "text": "Rising blood sugar, creeping blood pressure, or weight gathering around the waist."
        },
        {
          "icon": "i13",
          "title": "Alongside care",
          "text": "You want support with the treatment your diabetes doctor or physician already gives."
        }
      ]
    },
    "conditions": {
      "eyebrow": "Conditions we help with",
      "heading": "Where metabolism needs care.",
      "intro": "Two people with type 2 diabetes can need very different care. Charaka himself divided people with Prameha into the heavy and strong and the lean and weak, and treated them in opposite ways. We treat the person, not the label.",
      "items": [
        {
          "icon": "i15",
          "name": "Diabetes mellitus",
          "short": "Madhumeha (Prameha)",
          "title": "Diabetes mellitus",
          "sub": "Type 2 diabetes, prediabetes and insulin resistance. · Madhumeha (Prameha)",
          "text": [
            "The body no longer handles blood sugar (glucose) as it should. Ayurvedic treatment for diabetes aims for steadier blood sugar, more energy and better general health, working alongside your diabetes doctor and prescribed medicines, never in place of them."
          ]
        },
        {
          "icon": "i22",
          "name": "Obesity and overweight",
          "short": "Sthaulya",
          "title": "Obesity and overweight",
          "sub": "Weight that will not shift. · Sthaulya",
          "text": [
            "Weight that has built up over years, or has not shifted with repeated diets. Weight management in Ayurveda is not a crash diet but steady, lasting change through a stronger metabolism and better daily habits. Treatment lightens Kapha, clears the blocked channels and strengthens agni."
          ]
        },
        {
          "icon": "i0",
          "name": "High blood pressure (hypertension)",
          "short": "Quiet, but never harmless.",
          "title": "High blood pressure (hypertension)",
          "sub": "Quiet, but never harmless.",
          "text": [
            "High blood pressure often causes no symptoms for years while it strains the heart, kidneys and blood vessels, and it raises the risk of heart disease and stroke. It has no single classical name; Ayurvedic physicians usually understand it through disturbed Vata and the blood. Treatment focuses on diet, routine, stress and sleep, alongside prescribed medicines."
          ]
        },
        {
          "icon": "i3",
          "name": "High cholesterol (dyslipidaemia)",
          "short": "Often found on a routine test.",
          "title": "High cholesterol (dyslipidaemia)",
          "sub": "Often found on a routine test.",
          "text": [
            "Raised cholesterol or triglycerides, often found on a routine blood test with no symptoms at all. Ayurveda reads high cholesterol as a sign of disturbed fat metabolism and weak agni, and treats it through diet, movement and medicine."
          ]
        },
        {
          "icon": "i13",
          "name": "Metabolic syndrome",
          "short": "One pattern, not four diseases.",
          "title": "Metabolic syndrome",
          "sub": "One pattern, not four diseases.",
          "text": [
            "Excess weight around the waist, raised blood sugar, raised blood pressure and abnormal cholesterol, together. Each alone may seem mild, but together they raise the risk of heart disease, stroke and diabetes. Metabolic syndrome is the clearest example of what Ayurveda has always held: these are one pattern, and they respond best to treatment of the whole."
          ]
        },
        {
          "icon": "i4",
          "name": "Hypothyroidism and thyroid disorders",
          "short": "A metabolism that has slowed.",
          "title": "Hypothyroidism and thyroid disorders",
          "sub": "A metabolism that has slowed.",
          "text": [
            "Weight gain, tiredness, sensitivity to cold and low mood as metabolism slows. Ayurveda reads this picture as a dampened agni and excess Kapha. Ayurvedic treatment for hypothyroidism supports metabolism and energy, alongside thyroid medicine where it is prescribed."
          ]
        },
        {
          "icon": "i18",
          "name": "Lifestyle-related complications",
          "short": "Before and after the diagnosis.",
          "title": "Lifestyle-related complications",
          "sub": "Before and after the diagnosis.",
          "text": [
            "The early warning signs, such as rising blood sugar, creeping blood pressure and weight gathering around the waist, and the effects of long-standing lifestyle diseases on energy, sleep, joints and mood."
          ]
        }
      ],
      "note": "These rarely come alone. Diabetes, weight, blood pressure and cholesterol usually travel together, so they are treated together rather than one at a time."
    },
    "ayurveda": {
      "eyebrow": "How Ayurveda sees metabolism",
      "heading": "Metabolism is a daily habit.",
      "intro": "Medovaha Srotas carries meda dhatu, the body’s fat tissue. The classical texts place its roots in the kidneys and the omentum, the layer of fat around the abdominal organs.",
      "cards": [
        {
          "title": "What disturbs the channel of fat",
          "paragraphs": [
            "The list could have been written today. Its disorders include excess weight and Prameha, the group of conditions that includes diabetes."
          ],
          "chips": [
            "Lack of exercise",
            "Sleeping during the day",
            "Rich and fatty food",
            "Alcohol"
          ]
        },
        {
          "title": "Prameha, described two thousand years ago",
          "paragraphs": [
            "The Charaka Samhita describes twenty kinds of Prameha. One, Madhumeha, “honey urine”, closely matches diabetes. Among its causes: too much comfort in sitting and sleep, heavy dairy, new grains, sweets and jaggery."
          ]
        },
        {
          "title": "Sthaulya: hungry, yet undernourished",
          "paragraphs": [
            "Excess fat blocks the body’s channels, so nourishment meant for muscle and bone becomes more fat. A person carrying extra weight can feel hungry, tired and weak at once."
          ]
        },
        {
          "title": "Agni, the root of metabolism",
          "paragraphs": [
            "A steady digestive fire turns food into tissue and energy. When agni weakens and Kapha rises, metabolism slows. So treatment works on digestion as much as on weight or blood sugar."
          ]
        }
      ],
      "healing": {
        "heading": "Two ways of treating",
        "source": "Charaka",
        "items": [
          {
            "label": "Cleansing",
            "title": "Shodhana",
            "text": "For the heavy and strong: cleansing, lighter food and more movement."
          },
          {
            "label": "Nourishing",
            "title": "Brimhana",
            "text": "For the lean and weak: building strength and nourishment first."
          }
        ]
      },
      "closing": "Dinacharya, the daily routine, is where this way of living is learned. At Swetāranya, it is how the day runs, not a lecture."
    },
    "treatment": {
      "eyebrow": "How we treat",
      "heading": "Treatment, food and movement, every day.",
      "intro": "Lifestyle diseases develop through daily habits, and they are treated through daily habits: routine, food, movement and sleep, alongside your prescribed medicines.",
      "items": [
        {
          "icon": "i5",
          "title": "Internal medicine",
          "text": "Herbal medicines chosen for your metabolism and your other health conditions, many made fresh on campus."
        },
        {
          "icon": "i7",
          "title": "Udvartana",
          "text": "A brisk massage with dry herbal powders, used in Ayurveda to reduce Kapha and support weight loss."
        },
        {
          "icon": "i15",
          "title": "Cleansing",
          "text": "Where suitable, Virechana (a planned and supervised cleanse) or Vasti (medicated enemas)."
        },
        {
          "icon": "i2",
          "title": "Pathya ahara, food as medicine",
          "text": "The right foods, in the right amounts, at the right times, planned for your blood sugar, weight or blood pressure."
        },
        {
          "icon": "i17",
          "title": "Physical activity",
          "text": "Guided yoga every day, and walks around the campus."
        },
        {
          "icon": "i18",
          "title": "Dinacharya, a daily rhythm",
          "text": "No sleeping during the day, regular meals and an early night."
        }
      ]
    },
    "before": {
      "eyebrow": "Before you come",
      "heading": "What to know before you plan a stay.",
      "intro": "How a stay works is the same for every treatment. Here is what is particular to lifestyle and metabolic care.",
      "items": [
        {
          "icon": "i9",
          "title": "Your physicians",
          "text": "Dr. Thrivikraman Veluthat, Chief Physician, with Dr. Sarang {{qualifications; Dr. Sarang’s role in metabolic care}}. Both live on campus, so they see how you eat, move and sleep through the day.",
          "more": {
            "label": "Meet the physicians →",
            "go": "treatments",
            "scroll": "how"
          }
        },
        {
          "icon": "i18",
          "title": "Planning your stay",
          "text": "Take the Lifestyle Check, or send your blood tests on WhatsApp. Most stays are 14 to 21 days {{confirm}}. Blood sugar and blood pressure are checked during the stay {{how often}}, and you go home with a diet plan and daily routine built for your own life.",
          "more": {
            "label": "How a stay works →",
            "go": "treatments",
            "scroll": "how"
          }
        },
        {
          "icon": "i19",
          "title": "Your medicines",
          "text": "Please do not stop or reduce insulin, diabetes, blood pressure or thyroid medicines. As food and activity change during a stay, blood sugar can fall, so it is checked regularly and your doctor may need to adjust doses. A residential stay may not suit everyone {{e.g. very poorly controlled diabetes, a recent heart attack}}."
        }
      ],
      "alert": "Call emergency services straight away for chest pain, sudden weakness or trouble speaking, a severe headache with very high blood pressure, or confusion or drowsiness with very high or very low blood sugar."
    },
    "faq": {
      "heading": "Questions people ask.",
      "items": [
        {
          "q": "What are the symptoms of metabolic disorder?",
          "a": "Often there are none at first. Raised blood sugar, high blood pressure and high cholesterol are usually found on routine checks. When symptoms do come, they can include tiredness, weight gathering around the waist, more thirst and urination, and wounds that heal slowly. Regular checks matter more than waiting for symptoms."
        },
        {
          "q": "What lifestyle changes can help manage metabolic syndrome?",
          "a": "Losing even a modest amount of weight, moving every day, eating regular, home-cooked meals with fewer refined carbohydrates and fried foods, cutting down on alcohol, stopping smoking and sleeping well. Ayurveda adds a steady daily rhythm, early and light dinners, and no sleeping during the day. These work alongside prescribed medicines, not instead of them."
        },
        {
          "q": "How to treat metabolic disorders naturally?",
          "a": "Daily habits are the foundation: food, movement, sleep, stress and weight. Ayurveda works on these through medicine, Udvartana, cleansing where suitable, a diet planned for your condition and daily yoga. Natural care should always run alongside your doctor’s treatment. Never stop insulin or other prescribed medicines on your own."
        },
        {
          "q": "What foods are bad for metabolic syndrome?",
          "a": "Sugary drinks and sweets, white flour and other refined carbohydrates, fried and heavily processed foods, and too much salt and alcohol. Charaka named a similar list for Prameha two thousand years ago: sweets and jaggery, heavy dairy, new grains and anything that increases Kapha. Large portions and late, heavy dinners matter too."
        },
        {
          "q": "What is the best diet to reverse metabolic syndrome?",
          "a": "There is no single best diet. What helps most is steady weight loss and a way of eating you can keep: vegetables, pulses, whole grains and fruit, fewer refined carbohydrates and fried foods, sensible portions and regular mealtimes. At Swetāranya, the diet is planned for your blood sugar, weight and digestion, and you go home with a plan to follow."
        }
      ]
    }
  },
  {
    "slug": "gynaecological-disorders",
    "hero": {
      "crumb": "Women’s health",
      "heading": "Ayurvedic care for women’s health.",
      "lead": "Few things shape a woman’s life as steadily as her menstrual cycle. Each month it reflects what is happening in the body: stress, sleep, weight, nutrition and the balance of hormones.",
      "paragraphs": [
        "Yet period pain, irregular cycles and premenstrual symptoms are often seen as problems to be endured. Ayurveda takes a different view: gynaecological disorders, the conditions of the uterus, the ovaries and the menstrual cycle, are read as signs that something deeper needs attention. At Swetāranya, Ayurvedic treatment for PCOS, menstrual disorders and hormonal imbalance works on that cause: digestion, metabolism, stress and the body’s own rhythms. Swetāranya is an Ayurvedaṣram: a home where healing happens, not a hospital. Care here is private, gentle and planned around your cycle."
      ],
      "ctas": [
        "Book an Online Consultation",
        "Message us on WhatsApp"
      ],
      "jump": [
        {
          "label": "Is this for you?",
          "id": "signs"
        },
        {
          "label": "Conditions we help with",
          "id": "conditions"
        },
        {
          "label": "How Ayurveda sees women’s health",
          "id": "ayurveda"
        },
        {
          "label": "How we treat",
          "id": "treatment"
        },
        {
          "label": "Before you come",
          "id": "before"
        },
        {
          "label": "Questions",
          "id": "faq"
        }
      ]
    },
    "signs": {
      "heading": "Is this for you?",
      "intro": "Ayurveda reads a troubled cycle through the doshas, and each woman’s pattern is her own. You may recognise yourself here:",
      "items": [
        {
          "icon": "i10",
          "title": "Vata",
          "text": "Irregular or painful periods, cramps, bloating, anxiety and broken sleep."
        },
        {
          "icon": "i11",
          "title": "Pitta",
          "text": "Heavy periods, heat, irritability, acne and a short temper before a period."
        },
        {
          "icon": "i12",
          "title": "Kapha",
          "text": "Delayed or scanty periods, weight gain, sluggishness and swelling. PCOS often fits here."
        },
        {
          "icon": "i4",
          "title": "Menopause",
          "text": "Hot flushes, night sweats, broken sleep and mood changes."
        },
        {
          "icon": "i13",
          "title": "Alongside care",
          "text": "You want support with the treatment your gynaecologist already gives."
        }
      ]
    },
    "conditions": {
      "eyebrow": "Conditions we help with",
      "heading": "Common gynaecological conditions we treat.",
      "intro": "Two women with the same diagnosis may need very different care. PCOS with weight gain and lean PCOS, for example, are treated differently. Treatment depends on your prakriti (body nature), digestion, metabolism and cycle. We treat the person, not the label.",
      "items": [
        {
          "icon": "i3",
          "name": "PCOS and PCOD",
          "short": "Cycle, metabolism and habits together.",
          "title": "PCOS and PCOD",
          "sub": "Cycle, metabolism and habits together.",
          "text": [
            "Irregular or missed periods, weight gain, acne, excess hair growth and cysts on the ovaries on a scan. PCOS and PCOD are closely tied to metabolism, weight and lifestyle, and Ayurveda reads them as Kapha blocking the body’s channels, together with a weak agni. Treatment works on the cycle, the metabolism and the daily habits behind them, all together. For fertility, see [Fertility](/treatments/fertility-reproductive-health)."
          ]
        },
        {
          "icon": "i18",
          "name": "Irregular periods",
          "short": "A rhythm that has been lost.",
          "title": "Irregular periods",
          "sub": "A rhythm that has been lost.",
          "text": [
            "Cycles that are much shorter or longer than usual, unpredictable from month to month, or missed altogether. Irregular menstruation can follow stress, weight change, thyroid problems or PCOS, so these are looked for first. Treatment aims to restore a regular rhythm by steadying Apana Vata and supporting the whole body."
          ]
        },
        {
          "icon": "i10",
          "name": "Painful periods (dysmenorrhoea)",
          "short": "Udavartini",
          "title": "Painful periods (dysmenorrhoea)",
          "sub": "Pain is not a normal part of a period. · Udavartini",
          "text": [
            "Cramping pain in the lower abdomen or back before and during a period, sometimes with nausea, diarrhoea or fainting. The classical texts describe painful periods under Udavartini, where Vata moving in the wrong direction makes menstruation painful. Severe or worsening pelvic pain can be a sign of endometriosis or fibroids, which a gynaecologist should assess."
          ]
        },
        {
          "icon": "i0",
          "name": "Premenstrual syndrome (PMS)",
          "short": "The days before a period.",
          "title": "Premenstrual syndrome (PMS)",
          "sub": "The days before a period.",
          "text": [
            "Irritability, low mood, anxiety, bloating, breast tenderness, headaches and cravings in the days before a period. Ayurveda links premenstrual syndrome to rising Vata and Pitta before menstruation, and treats it through diet, routine and care for stress."
          ]
        },
        {
          "icon": "i4",
          "name": "Menopause",
          "short": "Rajonivritti",
          "title": "Menopause",
          "sub": "A natural transition, not an illness. · Rajonivritti",
          "text": [
            "Hot flushes, night sweats, broken sleep, mood changes, joint aches and dryness in the years around the last period. Ayurveda sees menopause as a natural transition into a phase of life where Vata rises. Care helps the body through that transition, alongside a gynaecologist where needed."
          ]
        },
        {
          "icon": "i22",
          "name": "Other menstrual and hormonal disorders",
          "short": "Hormonal imbalance.",
          "title": "Other menstrual and hormonal disorders",
          "sub": "Hormonal imbalance.",
          "text": [
            "Heavy or very scanty periods, hormonal acne, cycle changes linked to thyroid problems, and other signs of hormonal imbalance. Very heavy bleeding should also be checked for anaemia and fibroids."
          ]
        }
      ],
      "note": "These often overlap. PCOS, irregular periods, weight and stress usually travel together, so they are treated together rather than one at a time."
    },
    "ayurveda": {
      "eyebrow": "How Ayurveda sees women’s health",
      "heading": "A healthy cycle reflects a healthy body.",
      "intro": "Ayurveda does not regard pain, severe mood changes or an unpredictable cycle as a normal part of being a woman. It treats them as signs of imbalance.",
      "cards": [
        {
          "title": "Artavavaha Srotas",
          "paragraphs": [
            "The channel that carries artava, the menstrual flow, and supports the reproductive system. Sushruta placed its roots in the uterus and the vessels that carry menstrual blood, and recorded that injury to it can cause infertility, painful intercourse and the loss of menstruation."
          ]
        },
        {
          "title": "Apana Vata, the downward force",
          "paragraphs": [
            "Apana Vata governs menstruation, childbirth and elimination. When stress, an irregular routine, constipation or poor diet disturb it, the cycle is often the first thing to change."
          ]
        },
        {
          "title": "What Ayurveda calls a healthy period",
          "paragraphs": [
            "Charaka and Sushruta describe it precisely:"
          ],
          "chips": [
            "About a month apart",
            "Bleeding for about five days",
            "Neither too heavy nor too scanty",
            "No pain, burning or sliminess",
            "Washes out without a stain"
          ]
        }
      ],
      "closing": "Sushruta described the reproductive years as running from about twelve to about fifty. Ayurveda treats menopause, Rajonivritti, as a natural transition rather than an illness, and care is planned for the phase of life you are in."
    },
    "treatment": {
      "eyebrow": "How we treat",
      "heading": "Gentle treatment, timed to the cycle.",
      "intro": "Therapies are timed to the menstrual cycle, and the whole stay is planned around it. Some therapies are paused during menstruation, so treatment dates are planned with each patient.",
      "items": [
        {
          "icon": "i5",
          "title": "Internal medicine",
          "text": "Herbal medicines to regulate the cycle, settle Apana Vata and support hormonal balance, many made fresh on campus."
        },
        {
          "icon": "i15",
          "title": "Cleansing",
          "text": "Where suitable, Virechana (a planned and supervised cleanse) or Vasti (medicated enemas), planned around the cycle."
        },
        {
          "icon": "i7",
          "title": "Udvartana",
          "text": "A herbal powder massage, used for PCOS where weight is a factor."
        },
        {
          "icon": "i2",
          "title": "Pathya ahara, food as medicine",
          "text": "Meals that support digestion, metabolism and hormonal balance."
        },
        {
          "icon": "i17",
          "title": "Yoga and rest",
          "text": "Gentle yoga, breathing and quiet, because stress has a direct effect on the cycle."
        },
        {
          "icon": "i18",
          "title": "Dinacharya, a daily rhythm",
          "text": "Regular meals, enough sleep and a steady day, which Apana Vata needs to work smoothly."
        }
      ]
    },
    "before": {
      "eyebrow": "Before you come",
      "heading": "What to know before you plan a stay.",
      "intro": "How a stay works is the same for every treatment. Here is what is particular to women’s health care.",
      "items": [
        {
          "icon": "i9",
          "title": "Your physicians",
          "text": "Dr. Thrivikraman Veluthat, Chief Physician, with Dr. Sarang {{qualifications; Dr. Sarang’s role; whether a woman physician or therapist is available}}. Both live on campus, so they see how you eat, sleep and feel through the day.",
          "more": {
            "label": "Meet the physicians →",
            "go": "treatments",
            "scroll": "how"
          }
        },
        {
          "icon": "i18",
          "title": "Planning your stay",
          "text": "Send your reports and scans on WhatsApp. A physician reviews your history, cycle and current medicines first. Dates are planned around your period, and most stays are {{usual length}} days. You leave knowing what to eat and how to look after your cycle, with follow-up.",
          "more": {
            "label": "How a stay works →",
            "go": "treatments",
            "scroll": "how"
          }
        },
        {
          "icon": "i19",
          "title": "Your medicines",
          "text": "Please do not stop any hormonal or other prescribed medicine. Tell the physician if you are or might be pregnant before treatment begins: some therapies and medicines are not given in pregnancy."
        }
      ],
      "alert": "See a gynaecologist promptly for very heavy bleeding (soaking through a pad every hour for several hours), bleeding after menopause, bleeding between periods or after sex, or sudden, severe pelvic pain."
    },
    "faq": {
      "heading": "Questions people ask.",
      "items": [
        {
          "q": "What is a gynecological disorder?",
          "a": "A condition of the female reproductive system: the uterus, ovaries, fallopian tubes, cervix and vagina, and the menstrual cycle they govern. Common examples include PCOS, irregular or painful periods, PMS and menopausal symptoms. Ayurveda treats them as signs of a deeper imbalance in digestion, metabolism and the body’s rhythms."
        },
        {
          "q": "What are the types of gynecology?",
          "a": "Gynaecology has several branches: general gynaecology, obstetrics (pregnancy and birth), reproductive medicine and infertility, urogynaecology (the bladder and pelvic floor) and gynaecological oncology (cancers). Ayurveda has its own branch for women’s health, Prasuti Tantra and Stri Roga."
        },
        {
          "q": "What are some common gynaecological conditions?",
          "a": "PCOS, irregular periods, heavy or painful periods, PMS, fibroids, endometriosis, vaginal infections and menopausal symptoms. At Swetāranya, care focuses on the conditions on this page, alongside a gynaecologist where needed."
        },
        {
          "q": "What are gynaecological symptoms?",
          "a": "Irregular or missed periods, very heavy or painful periods, pelvic pain, unusual discharge, pain during sex, and hot flushes or night sweats around menopause. Bleeding between periods, after sex or after menopause, and sudden, severe pelvic pain need a gynaecologist promptly."
        },
        {
          "q": "What are the five gynecological cancers?",
          "a": "Cervical, ovarian, uterine (endometrial), vaginal and vulvar cancer. Warning signs include abnormal bleeding, pelvic pain or pressure, and bloating that does not go away, and any of these need a gynaecologist promptly. Regular cervical screening helps find problems early. Ayurvedic care is never a substitute for cancer treatment."
        }
      ]
    }
  },
  {
    "slug": "fertility-reproductive-health",
    "hero": {
      "crumb": "Fertility",
      "heading": "Ayurvedic care for fertility.",
      "lead": "When pregnancy does not come as expected, the search for answers can stretch over months, sometimes years: hope and disappointment each month, tests that find nothing wrong, and questions from family that are hard to answer.",
      "paragraphs": [
        "Ayurvedic fertility treatment begins from a simple principle: reproductive health reflects the health of the whole body. Before focusing on the reproductive system alone, it looks at digestion, nourishment, weight, sleep, stress and the menstrual cycle, in both partners. Swetāranya is an Ayurvedaṣram: a home where healing happens, not a hospital. Fertility care for couples here is private, unhurried and personal."
      ],
      "ctas": [
        "Book an Online Consultation",
        "Message us on WhatsApp"
      ],
      "jump": [
        {
          "label": "Is this for you?",
          "id": "signs"
        },
        {
          "label": "Conditions we help with",
          "id": "conditions"
        },
        {
          "label": "How Ayurveda sees fertility",
          "id": "ayurveda"
        },
        {
          "label": "How we treat",
          "id": "treatment"
        },
        {
          "label": "Before you come",
          "id": "before"
        },
        {
          "label": "Questions",
          "id": "faq"
        }
      ]
    },
    "signs": {
      "heading": "Is this for you?",
      "intro": "Ayurveda looks at fertility in both partners and through the whole body. You may recognise yourselves here:",
      "items": [
        {
          "icon": "i18",
          "title": "Trying for a year",
          "text": "Or for six months if the woman is over 35, without a pregnancy."
        },
        {
          "icon": "i3",
          "title": "No clear answer",
          "text": "Tests that have found no clear cause."
        },
        {
          "icon": "i15",
          "title": "Known factors",
          "text": "Irregular ovulation, PCOS, thyroid problems, or a low sperm count or poor sperm movement."
        },
        {
          "icon": "i13",
          "title": "Trying again",
          "text": "Difficulty conceiving after an earlier pregnancy."
        },
        {
          "icon": "i5",
          "title": "Preparing early",
          "text": "You want to prepare your bodies for pregnancy before you start trying."
        }
      ]
    },
    "conditions": {
      "eyebrow": "Conditions we help with",
      "heading": "Where fertility needs care.",
      "intro": "Fertility involves two people, and male factors play a part in a large share of cases, so treatment often involves both partners. Each partner’s care is planned around their own body. We treat the person, not the label.",
      "items": [
        {
          "icon": "i0",
          "name": "Female infertility",
          "short": "Ovulation, cycle and nourishment.",
          "title": "Female infertility",
          "sub": "Ovulation, cycle and nourishment.",
          "text": [
            "Difficulty conceiving after a year of regular, unprotected intercourse, or after six months where the woman is over 35. Causes include irregular ovulation, PCOS, thyroid problems, blocked tubes, endometriosis and age, and sometimes no cause is found. Treatment works on the cycle, digestion and the nourishment of the reproductive tissue, alongside your gynaecologist or fertility specialist."
          ]
        },
        {
          "icon": "i15",
          "name": "Male infertility",
          "short": "Sperm count, movement and shape.",
          "title": "Male infertility",
          "sub": "Sperm count, movement and shape.",
          "text": [
            "A problem with sperm count, movement or shape that makes conception harder. Treatment works on nourishment, digestion, stress and the lifestyle factors that affect sperm quality, such as smoking, alcohol and heat. Since sperm take about two to three months to develop, care is planned over months, not days."
          ]
        },
        {
          "icon": "i13",
          "name": "Secondary infertility",
          "short": "Trying again.",
          "title": "Secondary infertility",
          "sub": "Trying again.",
          "text": [
            "Difficulty conceiving again after an earlier pregnancy. It is common and often overlooked. The same whole-body care applies, with attention to what has changed since the last pregnancy: age, weight, health and stress."
          ]
        },
        {
          "icon": "i3",
          "name": "Fertility problems and concerns",
          "short": "Before it becomes infertility.",
          "title": "Fertility problems and concerns",
          "sub": "Before it becomes infertility.",
          "text": [
            "Conditions that affect the chances of conception without being infertility in themselves. In women: irregular ovulation, PCOS, thyroid problems, weight and stress. In men: low sperm count and poor sperm movement."
          ]
        },
        {
          "icon": "i5",
          "name": "Preconception care",
          "short": "Preparing early.",
          "title": "Preconception care",
          "sub": "Preparing early.",
          "text": [
            "Preparing the body for pregnancy, ideally for both partners and over several months. Since the reproductive tissue is the last to be nourished, care begins early, with digestion, diet, weight, sleep, stress, smoking and alcohol."
          ]
        },
        {
          "icon": "i4",
          "name": "Sexual health concerns",
          "short": "Private and respectful.",
          "title": "Sexual health concerns",
          "sub": "Private and respectful.",
          "text": [
            "Care for sexual health problems that affect wellbeing, relationships or the chance of conception. Physical, hormonal and emotional causes are considered together, and stress often plays a part."
          ]
        },
        {
          "icon": "i22",
          "name": "Other reproductive disorders",
          "short": "Female and male reproductive health.",
          "title": "Other reproductive disorders",
          "sub": "Female and male reproductive health.",
          "text": [
            "Other long-term conditions of female and male reproductive health that affect wellbeing or fertility. Menstrual and hormonal conditions are covered on our [Women’s health](/treatments/gynaecological-disorders) page."
          ]
        }
      ],
      "note": "Both partners are welcome at the consultation, and care is planned for each of you. {{can couples stay together?}}"
    },
    "ayurveda": {
      "eyebrow": "How Ayurveda sees fertility",
      "heading": "Fertility is built from the whole body.",
      "intro": "Ayurveda devotes one of its eight branches, Vajikarana, entirely to reproductive health and fertility.",
      "cards": [
        {
          "title": "Shukravaha Srotas",
          "paragraphs": [
            "The channel of shukra dhatu, the reproductive tissue. The classical texts place its roots in the reproductive organs."
          ]
        },
        {
          "title": "The last tissue to be nourished",
          "paragraphs": [
            "Nourishment passes through every other tissue first. Sushruta estimated this takes about a month; modern medicine finds sperm take two to three months to develop. Both reach the same conclusion: reproductive health takes time to build."
          ],
          "chips": [
            "Plasma",
            "Blood",
            "Muscle",
            "Fat",
            "Bone",
            "Marrow",
            "Reproductive tissue"
          ]
        },
        {
          "title": "Where problems often begin",
          "paragraphs": [
            "Disorders of the reproductive channel often begin elsewhere: in weak digestion, poor nourishment, exhaustion or long-term stress. That is why treatment often starts there."
          ]
        }
      ],
      "healing": {
        "heading": "Four things conception needs",
        "source": "Sushruta",
        "items": [
          {
            "label": "The right season",
            "title": "Ritu",
            "text": "The fertile time in the woman’s cycle."
          },
          {
            "label": "The field",
            "title": "Kshetra",
            "text": "A healthy uterus and reproductive tract."
          },
          {
            "label": "The water",
            "title": "Ambu",
            "text": "Good nourishment, carried to the reproductive tissues."
          },
          {
            "label": "The seed",
            "title": "Beeja",
            "text": "Healthy sperm and a healthy egg."
          }
        ]
      },
      "closing": "When conception does not happen, Ayurveda examines each of the four, in both partners, to find which one needs care."
    },
    "treatment": {
      "eyebrow": "How we treat",
      "heading": "Gentle treatment, timed to the body.",
      "intro": "Fertility treatment in Ayurveda is never rushed. It prepares the body first, then supports conception. Some treatments are timed to the menstrual cycle, so dates are planned with each patient.",
      "items": [
        {
          "icon": "i5",
          "title": "Internal medicine",
          "text": "Herbal medicines to nourish the reproductive tissue, regulate the cycle and support reproductive health in both partners, many made fresh on campus."
        },
        {
          "icon": "i15",
          "title": "Cleansing",
          "text": "Where suitable, Virechana (a planned and supervised cleanse) or Vasti (medicated enemas), planned around the menstrual cycle for women."
        },
        {
          "icon": "i7",
          "title": "Udvartana",
          "text": "A herbal powder massage, used where weight is a factor, as in some cases of PCOS."
        },
        {
          "icon": "i2",
          "title": "Pathya ahara, food as medicine",
          "text": "Meals that strengthen digestion and nourish the reproductive tissue."
        },
        {
          "icon": "i17",
          "title": "Yoga, rest and the mind",
          "text": "Gentle yoga, breathing and quiet. Stress affects the cycle, sperm quality and the relationship itself, so it is treated as part of fertility care."
        }
      ]
    },
    "before": {
      "eyebrow": "Before you come",
      "heading": "What to know before you plan a stay.",
      "intro": "How a stay works is the same for every treatment. Here is what is particular to fertility care.",
      "items": [
        {
          "icon": "i9",
          "title": "Your physicians",
          "text": "Dr. Thrivikraman Veluthat, Chief Physician, with Dr. Sarang {{qualifications; Dr. Sarang’s role in fertility care}}. Both live on campus, so they see how you both eat, sleep and feel through the day.",
          "more": {
            "label": "Meet the physicians →",
            "go": "treatments",
            "scroll": "how"
          }
        },
        {
          "icon": "i18",
          "title": "Planning your stay",
          "text": "Send both partners’ reports on WhatsApp. A physician reviews your history, test results and current treatment first. Dates are timed to the cycle, and most stays are {{usual length}} days. You leave knowing how to look after your health while you try to conceive, with follow-up along the way.",
          "more": {
            "label": "How a stay works →",
            "go": "treatments",
            "scroll": "how"
          }
        },
        {
          "icon": "i19",
          "title": "Your medicines",
          "text": "Please do not stop any fertility or other prescribed medicine. If you are going through IVF or IUI, tell us before you plan a stay: some herbal medicines may not suit an IVF cycle, so care would be timed around it. {{how the physicians work with IVF and IUI}}"
        }
      ],
      "alert": "If you might be pregnant, tell the physician before treatment begins. See a doctor promptly for severe pelvic pain or bleeding in early pregnancy."
    },
    "faq": {
      "heading": "Questions people ask.",
      "items": [
        {
          "q": "How to manage infertility?",
          "a": "Start with tests for both partners, since problems on either side are common. Treatment depends on the cause: ovulation problems, blocked tubes, sperm problems, or no clear cause at all. Weight, smoking, alcohol, sleep and stress matter for both partners. Ayurvedic care works on the whole body over several months, alongside your gynaecologist or fertility specialist."
        },
        {
          "q": "What are the 12 pillars of reproductive health?",
          "a": "There is no single official list of twelve. The World Health Organization’s global strategy on reproductive health rests on five: care in pregnancy, childbirth and after birth; family planning, including infertility services; eliminating unsafe abortion; preventing and treating sexually transmitted and reproductive tract infections, cervical cancer and other gynaecological conditions; and promoting sexual health. Ayurveda adds the health of the whole body as the ground reproductive health grows from."
        },
        {
          "q": "What are the types of reproductive health?",
          "a": "Reproductive health covers several areas: menstrual health, fertility and infertility, family planning, pregnancy and childbirth, sexual health, menopause, and in men, sperm health and the prostate. At Swetāranya, care focuses on fertility, preconception care, sexual health concerns and long-term reproductive health conditions."
        },
        {
          "q": "What is female reproductive health?",
          "a": "The health of the ovaries, uterus and the rest of the female reproductive system through every stage of life, from the first period to menopause. It includes the menstrual cycle, fertility and pregnancy, and it is shaped by nutrition, weight, stress, sleep and hormones. Ayurveda reads it through Artavavaha Srotas and the nourishment of the reproductive tissue."
        },
        {
          "q": "What are common reproductive health issues?",
          "a": "In women: irregular or painful periods, PCOS, endometriosis, fibroids and difficulty conceiving. In men: low sperm count, poor sperm movement and sexual health problems. In both: infections, and the effects of stress, weight and lifestyle."
        }
      ]
    }
  },
  {
    "slug": "skin-disorders",
    "hero": {
      "crumb": "Skin and allergy",
      "heading": "Ayurvedic care for the skin.",
      "lead": "The itching that disturbs sleep, the patches that make people cover their arms in summer, the flare that arrives just before an important day, and the creams that work for a while and then stop.",
      "paragraphs": [
        "A chronic skin condition can wear down confidence and quality of life as much as any internal illness. Ayurveda has always held that the skin shows what is happening inside the body, so Ayurvedic treatment for skin disorders at Swetāranya looks beyond the rash or the patch to the digestion, the blood, the diet and the stress behind it. Many people come after years of treating only the surface. Swetāranya is an Ayurvedaṣram: a home where healing happens, not a hospital. The cleansing treatments that long-standing skin conditions often need are given here under close daily supervision."
      ],
      "ctas": [
        "Book an Online Consultation",
        "Message us on WhatsApp"
      ],
      "jump": [
        {
          "label": "Is this for you?",
          "id": "signs"
        },
        {
          "label": "Conditions we help with",
          "id": "conditions"
        },
        {
          "label": "How Ayurveda sees the skin",
          "id": "ayurveda"
        },
        {
          "label": "How we treat",
          "id": "treatment"
        },
        {
          "label": "Before you come",
          "id": "before"
        },
        {
          "label": "Questions",
          "id": "faq"
        }
      ]
    },
    "signs": {
      "heading": "Is this for you?",
      "intro": "Ayurveda reads skin conditions through the doshas and the blood, and each person’s skin flares in its own way. You may recognise yourself here:",
      "items": [
        {
          "icon": "i11",
          "title": "Pitta",
          "text": "Redness, heat, burning, rashes and inflammation that flare in hot weather or with stress."
        },
        {
          "icon": "i22",
          "title": "Kapha",
          "text": "Thick, itchy patches that ooze or weep, and skin that is slow to heal."
        },
        {
          "icon": "i10",
          "title": "Vata",
          "text": "Dry, rough, cracked or scaly skin that worsens in cold, dry weather."
        },
        {
          "icon": "i23",
          "title": "Allergy",
          "text": "Hives, welts or rashes that come and go with food, weather or contact."
        },
        {
          "icon": "i13",
          "title": "Alongside care",
          "text": "You want support with the treatment your dermatologist already gives."
        }
      ]
    },
    "conditions": {
      "eyebrow": "Conditions we help with",
      "heading": "Common skin conditions we treat.",
      "intro": "Two people with the same diagnosis may have very different triggers, and need very different care. Treatment depends on your prakriti (body nature), digestion, diet, surroundings and stress. We treat the person, not the label.",
      "items": [
        {
          "icon": "i22",
          "name": "Eczema",
          "short": "Vicharchika",
          "title": "Eczema",
          "sub": "Dry, itchy, inflamed. · Vicharchika",
          "text": [
            "Dry, itchy, inflamed skin that may crack, weep or thicken with scratching. Ayurveda describes eczema as Vicharchika, a condition of Kapha and Pitta in the skin and blood. Ayurvedic treatment for eczema calms the itch and the inflammation, and looks for the triggers in food, digestion and surroundings."
          ]
        },
        {
          "icon": "i6",
          "name": "Psoriasis",
          "short": "Ekakushta",
          "title": "Psoriasis",
          "sub": "Patches that come and go. · Ekakushta",
          "text": [
            "Thick, red, scaly patches that come and go, often on the scalp, elbows, knees and lower back. Psoriasis is a long-term condition of the immune system that often runs in families, and stress, infection, injury and dry, cold weather can all trigger a flare. Treatment plans for the months after a stay as well as the weeks during it."
          ]
        },
        {
          "icon": "i20",
          "name": "Atopic dermatitis",
          "short": "Eczema that often starts early.",
          "title": "Atopic dermatitis",
          "sub": "Eczema that often starts early.",
          "text": [
            "The most common form of eczema, often beginning in childhood and often found alongside asthma or hay fever in the same person or family. Genes set the tendency; triggers set off the flares. It is treated on the same principles as eczema, with close attention to allergy and digestion."
          ]
        },
        {
          "icon": "i23",
          "name": "Urticaria and hives",
          "short": "Sheetapitta",
          "title": "Urticaria and hives",
          "sub": "Welts that come and go. · Sheetapitta",
          "text": [
            "Raised, itchy welts, or hives, that appear and fade, sometimes daily for months. Ayurveda calls urticaria Sheetapitta, a disturbance of Pitta and Kapha {{dosha wording}} often set off by cold, food or digestion. Treatment looks for the triggers as well as calming the rash."
          ]
        },
        {
          "icon": "i3",
          "name": "Vitiligo",
          "short": "Shvitra",
          "title": "Vitiligo",
          "sub": "White patches. · Shvitra",
          "text": [
            "Patches of skin that lose their colour and turn white, often on the face, hands and around the joints. Vitiligo is not contagious, yet the white patches can carry a heavy social burden, and it often runs in families. Ayurveda describes Shvitra separately from other skin diseases, and treatment is long-term and individual."
          ]
        },
        {
          "icon": "i21",
          "name": "Acne",
          "short": "Mukhadushika",
          "title": "Acne",
          "sub": "That which spoils the face. · Mukhadushika",
          "text": [
            "Spots, blackheads and painful lumps on the face, chest or back, sometimes leaving marks or scars. Sushruta called it Mukhadushika and linked it to Kapha, Vata and the blood. Treatment works on digestion, diet and hormones as well as the skin."
          ]
        },
        {
          "icon": "i11",
          "name": "Skin allergies and rashes",
          "short": "Skin that reacts.",
          "title": "Skin allergies and rashes",
          "sub": "Skin that reacts.",
          "text": [
            "Skin that reacts again and again to food, plants, metals, cosmetics or the weather, with redness, itching and rashes. Care looks for the triggers and works on the digestion and the immune response behind them."
          ]
        },
        {
          "icon": "i12",
          "name": "Other chronic inflammatory skin conditions",
          "short": "When nothing has settled it.",
          "title": "Other chronic inflammatory skin conditions",
          "sub": "When nothing has settled it.",
          "text": [
            "Long-standing rashes and inflamed skin that have not settled with treatment so far, or that do not fit a single diagnosis."
          ]
        }
      ],
      "note": "Skin conditions rarely flare alone. Stress, poor sleep and digestive trouble often travel with them, so they are treated together rather than one at a time."
    },
    "ayurveda": {
      "eyebrow": "How Ayurveda sees the skin",
      "heading": "The skin shows what happens inside.",
      "intro": "Twakgata Roga means disease seated in the skin. The classical texts gather most long-standing skin diseases under one name, Kushta, and describe eighteen kinds: seven major and eleven minor.",
      "cards": [
        {
          "title": "Never only skin-deep",
          "paragraphs": [
            "Charaka wrote that every skin disease involves seven factors. Treatment that reaches only the surface is unlikely to last."
          ],
          "chips": [
            "Vata",
            "Pitta",
            "Kapha",
            "Skin",
            "Blood",
            "Muscle",
            "Body fluids"
          ]
        },
        {
          "title": "The skin and the blood",
          "paragraphs": [
            "Ayurveda counts most skin diseases among the disorders of rakta, the blood. When digestion is weak and ama builds up, or when Pitta rises too high, the blood is said to carry the disturbance to the skin."
          ]
        },
        {
          "title": "Causes that still sound familiar",
          "paragraphs": [
            "The classical texts name:"
          ],
          "chips": [
            "Fish with milk and other incompatible foods",
            "Cold water straight after heat or exercise",
            "Eating before the last meal is digested",
            "Too much sour, salty or fermented food",
            "Sleeping during the day"
          ]
        },
        {
          "title": "Bhrajaka Pitta",
          "paragraphs": [
            "The form of Pitta that gives the skin its colour and lustre, and takes in what is applied to it. This is why oils, pastes and herbal washes play such a large part in Ayurvedic skin care, alongside medicines taken by mouth."
          ]
        }
      ],
      "closing": "Charaka recommended repeated cleansing for long-standing skin disease, and cleansing remains central to traditional Ayurvedic skin treatment in Kerala today."
    },
    "treatment": {
      "eyebrow": "How we treat",
      "heading": "Cleansing, medicine and food.",
      "intro": "Treatment works from the inside out, and every part of it is chosen for your skin, your triggers and your body.",
      "items": [
        {
          "icon": "i5",
          "title": "Internal medicine",
          "text": "Herbal medicines to cool Pitta, purify the blood and support digestion, many made fresh on campus."
        },
        {
          "icon": "i15",
          "title": "Cleansing",
          "text": "For conditions such as psoriasis, the physician may recommend a course of cleansing: a few days of medicated ghee taken by mouth (Snehapana), followed by Virechana, a planned and supervised cleanse. Everything is explained fully before it begins."
        },
        {
          "icon": "i8",
          "title": "Takradhara",
          "text": "Medicated buttermilk poured in a steady stream over the forehead, used in Kerala for psoriasis and for stress."
        },
        {
          "icon": "i7",
          "title": "For the skin",
          "text": "Herbal pastes (lepa), medicated oils and herbal baths."
        },
        {
          "icon": "i2",
          "title": "Pathya ahara, food as medicine",
          "text": "Meals that cool Pitta and avoid your own triggers."
        },
        {
          "icon": "i4",
          "title": "Rest and the mind",
          "text": "Stress is one of the most common triggers of skin flares, so rest and care for the mind are part of treatment. See [Mental health](/treatments/mental-health)."
        }
      ]
    },
    "before": {
      "eyebrow": "Before you come",
      "heading": "What to know before you plan a stay.",
      "intro": "How a stay works is the same for every treatment. Here is what is particular to skin and allergy care.",
      "items": [
        {
          "icon": "i9",
          "title": "Your physicians",
          "text": "Dr. Thrivikraman Veluthat, Chief Physician, with Dr. Sarang {{qualifications; Dr. Sarang’s role in skin care}}. Both live on campus, so they see how your skin responds from day to day.",
          "more": {
            "label": "Meet the physicians →",
            "go": "treatments",
            "scroll": "how"
          }
        },
        {
          "icon": "i18",
          "title": "Planning your stay",
          "text": "Send your reports and photos of your skin on WhatsApp. Skin treatment usually means a stay of 14 to 21 days {{confirm}}. Cleansing needs you on campus under the physician’s supervision, so it is only given during a stay. You go home with medicines, a diet and advice on caring for your skin, with follow-up.",
          "more": {
            "label": "How a stay works →",
            "go": "treatments",
            "scroll": "how"
          }
        },
        {
          "icon": "i19",
          "title": "Your medicines",
          "text": "Please do not stop any prescribed skin medicine without your doctor. Stopping some suddenly, such as steroid tablets, can be harmful. A residential stay may not suit everyone; {{list}} we will tell you if another setting would serve you better."
        }
      ],
      "alert": "Call emergency services straight away for hives with swelling of the lips, tongue or throat, or difficulty breathing. See a doctor urgently for widespread red, painful or peeling skin with fever."
    },
    "faq": {
      "heading": "Questions people ask.",
      "items": [
        {
          "q": "Can Ayurveda help with psoriasis?",
          "a": "Ayurveda treats psoriasis as a long-standing disorder of the skin and the blood. Care combines internal medicine, cleansing where suitable, Takradhara, a Pitta-cooling diet and attention to stress, and it plans for the months after the stay as well as the weeks during it."
        },
        {
          "q": "What types of skin disease can Ayurveda help with?",
          "a": "Long-standing conditions such as eczema, psoriasis, atopic dermatitis, urticaria, vitiligo, acne and chronic skin allergies. Ayurveda groups most long-standing skin diseases under Kushta, in eighteen kinds, and treats each person’s pattern rather than the name alone."
        },
        {
          "q": "What is the difference between eczema and psoriasis?",
          "a": "Eczema is usually dry, very itchy and inflamed, often in skin creases, and often begins in childhood alongside allergies. Psoriasis usually forms thicker, well-defined red patches with silvery scale, often on the elbows, knees, scalp and lower back. A dermatologist can confirm which it is."
        },
        {
          "q": "Is vitiligo contagious?",
          "a": "No. Vitiligo cannot be passed from one person to another. It often runs in families. Ayurveda describes it as Shvitra, separately from other skin diseases, and treatment is long-term and individual."
        },
        {
          "q": "What causes hives?",
          "a": "Hives can be set off by foods, medicines, infections, heat or cold, pressure on the skin and stress, and sometimes no cause is found. Ayurveda calls urticaria Sheetapitta and looks closely at digestion and triggers. Hives with swelling of the lips or throat, or difficulty breathing, is an emergency."
        },
        {
          "q": "Is Virechana needed for every skin condition?",
          "a": "No. Virechana, a planned and supervised cleanse, is recommended only where it suits the condition and the person, most often for long-standing conditions such as psoriasis. The physician explains everything fully before it begins."
        },
        {
          "q": "Will I need treatment after the stay?",
          "a": "Usually, yes. Long-standing skin conditions settle over months, not days. You go home with medicines, a diet and skin-care advice, and follow-up helps the improvement hold."
        }
      ]
    }
  },
  {
    "slug": "joint-spine-disorders",
    "hero": {
      "crumb": "Joints and spine",
      "heading": "Ayurvedic care for joints and spine.",
      "lead": "Back pain that flares up every few months. A knee that makes every staircase hard work. A stiff neck that has become part of the morning.",
      "paragraphs": [
        "Pain in the bones, joints, muscles and spine is among the most common reasons people seek help, and among the most common reasons they live with limits for years. Painkillers and rest can quieten it for a while. At Swetāranya, Ayurvedic treatment for arthritis, back pain and other musculoskeletal disorders asks why the pain keeps returning, and treats that too. Kerala’s oil therapies, herbal bundles and medicated enemas have been refined over centuries for exactly these conditions, and here they are given without surgery. Swetāranya is an Ayurvedaṣram: a home where healing happens, not a hospital. Therapies are given every day, in a calm setting where the body has time to respond."
      ],
      "ctas": [
        "Book an Online Consultation",
        "Message us on WhatsApp"
      ],
      "jump": [
        {
          "label": "Is this for you?",
          "id": "signs"
        },
        {
          "label": "Conditions we help with",
          "id": "conditions"
        },
        {
          "label": "How Ayurveda sees the bones and joints",
          "id": "ayurveda"
        },
        {
          "label": "How we treat",
          "id": "treatment"
        },
        {
          "label": "Before you come",
          "id": "before"
        },
        {
          "label": "Questions",
          "id": "faq"
        }
      ]
    },
    "signs": {
      "heading": "Is this for you?",
      "intro": "Most joint and spine pain is, in Ayurveda, a matter of Vata, but not all of it. You may recognise yourself here:",
      "items": [
        {
          "icon": "i10",
          "title": "Vata",
          "text": "Dry, stiff, cracking joints, and pain that is worse in the cold and after rest."
        },
        {
          "icon": "i12",
          "title": "Ama",
          "text": "Swollen, heavy, painful joints, often several at once, worst in the morning, with tiredness."
        },
        {
          "icon": "i1",
          "title": "The spine",
          "text": "Neck or back pain from desk work and long drives, or a disc that presses on a nerve."
        },
        {
          "icon": "i20",
          "title": "Nerve pain",
          "text": "Pain that runs down a leg or an arm, with numbness or tingling."
        },
        {
          "icon": "i13",
          "title": "Alongside care",
          "text": "You want support with the treatment your orthopaedic surgeon or rheumatologist already gives."
        }
      ]
    },
    "conditions": {
      "eyebrow": "Conditions we help with",
      "heading": "Where joints and spine need care.",
      "intro": "Two people with knee osteoarthritis may need very different care, and rheumatoid arthritis is treated differently again. Treatment depends on your prakriti (body nature), your digestion, the cause of the pain and what your body can do today. We treat the person, not the label.",
      "items": [
        {
          "icon": "i3",
          "name": "Osteoarthritis",
          "short": "Sandhigata Vata",
          "title": "Osteoarthritis",
          "sub": "Wear of the joints. · Sandhigata Vata",
          "text": [
            "Wear of the joints, most often the knees, hips and hands, with pain on movement, stiffness after rest and joints that creak or crack. Charaka described such a joint as swollen like a bag filled with air, painful to bend and straighten. Treatment calms Vata, nourishes the joint and keeps it moving, alongside your orthopaedic doctor."
          ]
        },
        {
          "icon": "i11",
          "name": "Rheumatoid arthritis",
          "short": "Amavata",
          "title": "Rheumatoid arthritis",
          "sub": "Pain like a scorpion’s sting. · Amavata",
          "text": [
            "An autoimmune condition in which the joints, often the small joints of both hands and feet, become swollen, painful and stiff, especially in the morning, with tiredness and sometimes fever. Madhava described the pain of Amavata as like a scorpion’s sting, moving from joint to joint. Treatment begins with digestion and works alongside your rheumatologist’s treatment."
          ]
        },
        {
          "icon": "i10",
          "name": "Sciatica",
          "short": "Gridhrasi",
          "title": "Sciatica",
          "sub": "The vulture’s gait. · Gridhrasi",
          "text": [
            "Pain that runs from the lower back through the buttock and down the leg, sometimes with numbness or tingling. Gridhrasi comes from gridhra, the vulture, after the way the pain changes how a person walks. Treatment works on the spine, the nerve and the Vata behind both."
          ]
        },
        {
          "icon": "i1",
          "name": "Cervical spondylosis and neck pain",
          "short": "Manyastambha",
          "title": "Cervical spondylosis and neck pain",
          "sub": "The stiff neck. · Manyastambha",
          "text": [
            "Age-related wear of the spine in the neck, bringing neck pain, stiffness and headaches, and sometimes pain, tingling or weakness spreading into the shoulders and arms. Long hours at a desk or on a phone make it worse. Treatment combines therapies such as Greeva Vasti with posture and movement."
          ]
        },
        {
          "icon": "i22",
          "name": "Lumbar spondylosis and chronic back pain",
          "short": "Katigraha",
          "title": "Lumbar spondylosis and chronic back pain",
          "sub": "The stiff lower back. · Katigraha",
          "text": [
            "Wear of the lower spine, with a stiff, aching lower back that is worse after resting or standing for long. Chronic back pain that keeps returning is one of the most common reasons for an Ayurvedic stay in Kerala, and therapies such as Kati Vasti were developed for it. Treatment works on stiffness, strength and the habits that strain the spine."
          ]
        },
        {
          "icon": "i13",
          "name": "Slip disc and other spinal disorders",
          "short": "When surgery is not urgent.",
          "title": "Slip disc and other spinal disorders",
          "sub": "When surgery is not urgent.",
          "text": [
            "A disc between the vertebrae that bulges or tears and presses on a nerve, causing back or neck pain that often spreads into a leg or arm. Many people come after being told surgery is an option. Where your orthopaedic surgeon agrees that surgery is not urgently needed, treatment works on pain, stiffness and movement first."
          ]
        },
        {
          "icon": "i7",
          "name": "Joint pain and stiffness",
          "short": "Finding the cause first.",
          "title": "Joint pain and stiffness",
          "sub": "Finding the cause first.",
          "text": [
            "Chronic joint pain and stiffness that have not yet been fully explained, or that affect several joints at once. The physician’s first task is to find the cause, whether arthritis, injury, posture or something else, and to plan treatment around it."
          ]
        },
        {
          "icon": "i17",
          "name": "Musculoskeletal rehabilitation",
          "short": "Rebuilding strength.",
          "title": "Musculoskeletal rehabilitation",
          "sub": "Rebuilding strength.",
          "text": [
            "Recovery after an injury, a long period of immobility or an operation, to rebuild strength, movement and confidence, combining classical therapies with guided exercise."
          ]
        }
      ],
      "note": "Pain, stiffness, swelling, weakness and less movement than before often have more than one cause, so the physician looks at the whole body, not only the painful joint."
    },
    "ayurveda": {
      "eyebrow": "How Ayurveda sees the bones and joints",
      "heading": "Where Vata lives.",
      "intro": "The bones, joints, muscles, ligaments and spine hold the body up and move it. In Ayurveda, they are closely tied to Vata, the dosha of movement.",
      "cards": [
        {
          "title": "Asthivaha Srotas",
          "paragraphs": [
            "The channel that nourishes asthi dhatu, the bone tissue. The classical texts place its roots in meda, the fat tissue that nourishes it, and in the hips and pelvis."
          ]
        },
        {
          "title": "Too much harms as surely as too little",
          "paragraphs": [
            "The texts list what damages the bone tissue. Its disorders include pain in the bones and joints, brittle bones and the wearing of joints."
          ],
          "chips": [
            "Excessive exertion",
            "Repeated jarring and strain",
            "Food that aggravates Vata"
          ]
        },
        {
          "title": "Vata lives in the bones",
          "paragraphs": [
            "As Vata rises, bone tissue tends to weaken. That is why Ayurveda expects joint wear, stiffness and fragile bones with age: the later years of life are the time of Vata. Treatment restores the oiliness and suppleness that Vata dries away."
          ]
        },
        {
          "title": "The exception",
          "paragraphs": [
            "In rheumatoid arthritis, Ayurveda sees ama, the residue of poor digestion, as the starting point. Treatment there begins with digestion, before any oil touches the joints."
          ]
        }
      ],
      "closing": "Kerala’s therapies for joint and spine conditions are among the most developed in Ayurveda. At Swetāranya, they are given daily, chosen for each patient, without surgery."
    },
    "treatment": {
      "eyebrow": "How we treat",
      "heading": "Medicine, therapy and movement, planned together.",
      "intro": "Not every patient needs every therapy. The physician chooses what you need and changes the plan as your body responds.",
      "items": [
        {
          "icon": "i5",
          "title": "Internal medicine",
          "text": "Herbal medicines chosen for your condition, digestion and body type, many made fresh on campus."
        },
        {
          "icon": "i7",
          "title": "Abhyanga",
          "text": "A warm medicated oil massage that calms Vata and eases stiffness."
        },
        {
          "icon": "i20",
          "title": "Kizhi",
          "text": "Warm herbal bundles pressed over the body: Elakizhi with leaves, Podikizhi with herbal powders and Njavarakizhi with medicated rice."
        },
        {
          "icon": "i15",
          "title": "Pizhichil",
          "text": "Warm medicated oil poured over the body in a steady stream."
        },
        {
          "icon": "i3",
          "title": "Kati, Greeva and Janu Vasti",
          "text": "Warm oil held in a ring of dough over the lower back, the neck or the knee."
        },
        {
          "icon": "i8",
          "title": "Vasti",
          "text": "Medicated enemas, which Ayurveda considers among the most important treatments for Vata conditions."
        },
        {
          "icon": "i2",
          "title": "Pathya ahara, food as medicine",
          "text": "Meals that settle Vata and support digestion."
        },
        {
          "icon": "i17",
          "title": "Gentle movement",
          "text": "Guided yoga and posture advice suited to your joints or spine, increased as you are able."
        }
      ]
    },
    "before": {
      "eyebrow": "Before you come",
      "heading": "What to know before you plan a stay.",
      "intro": "How a stay works is the same for every treatment. Here is what is particular to joints and spine care.",
      "items": [
        {
          "icon": "i9",
          "title": "Your physicians",
          "text": "Dr. Thrivikraman Veluthat, Chief Physician, with Dr. Sarang {{qualifications; Dr. Sarang’s role in joint and spine care}}. Both live on campus, so they see how you move, sit and sleep through the day.",
          "more": {
            "label": "Meet the physicians →",
            "go": "treatments",
            "scroll": "how"
          }
        },
        {
          "icon": "i18",
          "title": "Planning your stay",
          "text": "Send your reports, X-rays and MRI scans on WhatsApp. A physician reviews your history, scans and current medicines first. Most stays are {{usual length}} days, and you go home with medicines, exercises and posture advice for daily life, with follow-up.",
          "more": {
            "label": "How a stay works →",
            "go": "treatments",
            "scroll": "how"
          }
        },
        {
          "icon": "i19",
          "title": "Your medicines",
          "text": "Please do not stop any prescribed medicine, including the medicines a rheumatologist prescribes for rheumatoid arthritis. For a slip disc, Ayurvedic care begins only where your orthopaedic surgeon agrees that surgery is not urgently needed."
        }
      ],
      "alert": "Go to hospital straight away for back pain with loss of bladder or bowel control, numbness around the genitals or buttocks, or leg weakness that is getting worse. See a doctor promptly for back pain with fever, after a fall or injury, or with weight loss you cannot explain."
    },
    "faq": {
      "heading": "Questions people ask.",
      "items": [
        {
          "q": "Can Ayurveda help with sciatica?",
          "a": "Ayurveda treats sciatica as Gridhrasi, a disorder of Vata affecting the spine and the nerve. Care combines internal medicine, therapies such as Kati Vasti and Vasti, and guided movement. Leg weakness or loss of bladder or bowel control needs a hospital first."
        },
        {
          "q": "Can Ayurveda help with knee osteoarthritis?",
          "a": "Ayurveda sees osteoarthritis as Sandhigata Vata, wear of the joint driven by Vata. Treatment calms Vata, nourishes the joint and keeps it moving, through medicine, therapies such as Janu Vasti and Kizhi, food and gentle exercise, alongside your orthopaedic doctor."
        },
        {
          "q": "What is the Ayurvedic treatment for rheumatoid arthritis?",
          "a": "Ayurveda sees rheumatoid arthritis as Amavata, which starts with ama, the residue of poor digestion. Treatment begins with digestion before any oil therapy, and works alongside your rheumatologist’s treatment, which should not be stopped."
        },
        {
          "q": "I have been told surgery is possible for a slip disc. Is Ayurveda an option?",
          "a": "Ask your orthopaedic surgeon first whether surgery is urgent. Where it is not, treatment works on pain, stiffness and movement. Leg weakness that is getting worse, or loss of bladder or bowel control, needs hospital care straight away."
        },
        {
          "q": "What is Kati Vasti?",
          "a": "A Kerala therapy in which warm medicated oil is held in a ring of dough over the lower back for a set time. It was developed for stiffness and pain in the lower back. Greeva Vasti and Janu Vasti apply the same method to the neck and the knee."
        },
        {
          "q": "What causes joint pain?",
          "a": "The most common causes are osteoarthritis, rheumatoid arthritis, injury, overuse and posture, and sometimes gout or infection. A hot, swollen joint with fever needs a doctor the same day. Ayurveda looks for the cause first, and plans treatment around it."
        }
      ]
    }
  },
  {
    "slug": "kidney-urinary-disorders",
    "hero": {
      "crumb": "Kidney and urinary",
      "heading": "Ayurvedic care for the kidneys and urinary tract.",
      "lead": "The kidneys work silently, filtering the blood many times a day and balancing its water, salts and acids. Because they work so quietly, kidney disease often gives no warning until much of their function has been lost.",
      "paragraphs": [
        "Urinary problems, by contrast, are anything but quiet: the burning of an infection that keeps returning, the sudden pain of a stone, nights broken by trips to the bathroom. Ayurveda looks at both through the same lens: the body’s channels of water and waste, and the digestion, diet and habits that keep them working. At Swetāranya, Ayurvedic treatment for kidney stones, CKD and recurrent urinary problems is careful, and always works alongside a nephrologist or urologist. Swetāranya is an Ayurvedaṣram: a home where healing happens, not a hospital. Every medicine here is chosen with your kidney function in mind, and every meal is cooked to your plan."
      ],
      "ctas": [
        "Book an Online Consultation",
        "Message us on WhatsApp"
      ],
      "jump": [
        {
          "label": "Is this for you?",
          "id": "signs"
        },
        {
          "label": "Conditions we help with",
          "id": "conditions"
        },
        {
          "label": "How Ayurveda sees the kidneys",
          "id": "ayurveda"
        },
        {
          "label": "How we treat",
          "id": "treatment"
        },
        {
          "label": "Before you come",
          "id": "before"
        },
        {
          "label": "Questions",
          "id": "faq"
        }
      ]
    },
    "signs": {
      "heading": "Is this for you?",
      "intro": "Ayurveda reads urinary problems through the channels of water and waste, and through Apana Vata, the force that governs elimination. You may recognise yourself here:",
      "items": [
        {
          "icon": "i11",
          "title": "Infections",
          "text": "Burning, urgency and cloudy urine that keep coming back."
        },
        {
          "icon": "i3",
          "title": "Stones",
          "text": "Sharp pain in the back or side that spreads towards the groin, again and again."
        },
        {
          "icon": "i15",
          "title": "Kidney function",
          "text": "Diabetes or high blood pressure, and kidney tests that are slowly changing."
        },
        {
          "icon": "i4",
          "title": "Night-time",
          "text": "Waking to urinate, urgency, or a weak stream."
        },
        {
          "icon": "i13",
          "title": "Alongside care",
          "text": "You want support with the treatment your nephrologist or urologist already gives."
        }
      ]
    },
    "conditions": {
      "eyebrow": "Conditions we help with",
      "heading": "Where the kidneys and urinary tract need care.",
      "intro": "The urinary system is the kidneys, ureters, bladder and urethra. Two people with the same diagnosis may need very different care: treatment depends on your prakriti (body nature), digestion, kidney function and the medicines you already take. We treat the person, not the label.",
      "items": [
        {
          "icon": "i15",
          "name": "Chronic kidney disease (CKD)",
          "short": "A slow, silent loss.",
          "title": "Chronic kidney disease (CKD)",
          "sub": "A slow, silent loss.",
          "text": [
            "A slow, long-term loss of kidney function, often without symptoms until it is advanced, and most often caused by diabetes or high blood pressure. In its late stage, CKD becomes kidney failure, which needs dialysis or a transplant. Care focuses on digestion, diet, blood sugar, blood pressure and general strength, with every medicine chosen with kidney function in mind. It works alongside your nephrologist and never replaces dialysis or nephrology care."
          ]
        },
        {
          "icon": "i3",
          "name": "Kidney stones",
          "short": "Ashmari",
          "title": "Kidney stones",
          "sub": "Stones that come back. · Ashmari",
          "text": [
            "Sharp pain in the back or side that spreads towards the groin as a stone moves down the ureter, sometimes with blood in the urine or nausea. Kidney stones often come back, so treatment focuses on diet, fluids and the body’s tendency to form them. Large stones, a blocked kidney or a stone with infection need a urologist."
          ]
        },
        {
          "icon": "i11",
          "name": "Recurrent urinary tract infections",
          "short": "Mutrakrichra",
          "title": "Recurrent urinary tract infections",
          "sub": "Difficult, painful urination. · Mutrakrichra",
          "text": [
            "Burning, urgency, frequent urination and cloudy urine that keep coming back, most often in women. Mutrakrichra means “difficult, painful urination”, and Charaka described eight kinds. Care aims to reduce how often infections return, through habits, diet, digestion and the body’s resistance. An infection with fever or back pain needs a doctor promptly."
          ]
        },
        {
          "icon": "i4",
          "name": "Recurrent urinary complaints",
          "short": "Apana Vata and elimination.",
          "title": "Recurrent urinary complaints",
          "sub": "Apana Vata and elimination.",
          "text": [
            "Frequent urination, urgency, waking at night to urinate, a weak stream or a feeling of not emptying fully. In men, some of these complaints come from the prostate, and an enlarged prostate needs a urologist’s assessment. Treatment looks at habits, diet, digestion and Apana Vata."
          ]
        },
        {
          "icon": "i22",
          "name": "Other chronic urinary disorders",
          "short": "When nothing has settled it.",
          "title": "Other chronic urinary disorders",
          "sub": "When nothing has settled it.",
          "text": [
            "Long-standing urinary problems that do not fit the conditions above, or that have not settled with treatment so far."
          ]
        }
      ],
      "note": "Kidney care is also metabolic care. Where diabetes, high blood pressure or other chronic conditions are involved, they are treated as part of kidney care, not separately."
    },
    "ayurveda": {
      "eyebrow": "How Ayurveda sees the kidneys",
      "heading": "Water, waste and metabolism.",
      "intro": "Mutravaha Srotas is the channel that forms and carries urine. Charaka placed its roots in the bladder and in the groins.",
      "cards": [
        {
          "title": "A habit Ayurveda warned against",
          "paragraphs": [
            "Among the causes of urinary disorders, Charaka listed holding back the urge to urinate, and eating, drinking or having intercourse while the urge is present. Many people today hold their urine for hours, at a desk, on a journey or to avoid an unclean toilet."
          ]
        },
        {
          "title": "The kidneys and metabolism",
          "paragraphs": [
            "Ayurveda names the kidneys (vrikka) as one of the roots of Medovaha Srotas, the channel of the body’s fat tissue. Modern medicine has since confirmed the link: diabetes and high blood pressure are the leading causes of chronic kidney disease."
          ]
        },
        {
          "title": "Ashmari, a grave disease",
          "paragraphs": [
            "Sushruta, often called the father of surgery, counted stones of the urinary tract among the eight grave diseases, described four kinds, and set out the surgical removal of bladder stones more than two thousand years ago."
          ]
        },
        {
          "title": "Apana Vata",
          "paragraphs": [
            "The part of Vata that moves downwards governs urination and elimination. Holding back urges, an irregular routine and constipation all disturb it."
          ]
        }
      ],
      "closing": "The kidneys clear medicines from the body. That is why, at Swetāranya, every part of the plan takes kidney function into account."
    },
    "treatment": {
      "eyebrow": "How we treat",
      "heading": "Careful treatment, alongside the specialist.",
      "intro": "Because the kidneys clear medicines from the body, treatment for kidney and urinary conditions has to be chosen with particular care.",
      "items": [
        {
          "icon": "i5",
          "title": "Internal medicine",
          "text": "Herbal medicines chosen for your condition and for what your kidneys can safely handle, many made fresh on campus."
        },
        {
          "icon": "i2",
          "title": "Pathya ahara, food as medicine",
          "text": "A diet planned for your condition, matched to your nephrologist’s advice on salt, protein, potassium and fluids."
        },
        {
          "icon": "i7",
          "title": "Therapies",
          "text": "Chosen for your condition. {{which therapies}}"
        },
        {
          "icon": "i8",
          "title": "Habits",
          "text": "Not holding back the urge to urinate, drinking the right amount of water for your condition, and keeping a regular daily rhythm."
        },
        {
          "icon": "i0",
          "title": "Blood sugar and blood pressure",
          "text": "Where diabetes or high blood pressure is involved, they are treated as part of kidney care."
        },
        {
          "icon": "i17",
          "title": "Yoga and rest",
          "text": "Gentle movement, breathing and good sleep to support the body as a whole."
        }
      ]
    },
    "before": {
      "eyebrow": "Before you come",
      "heading": "What to know before you plan a stay.",
      "intro": "How a stay works is the same for every treatment. Here is what is particular to kidney and urinary care.",
      "items": [
        {
          "icon": "i9",
          "title": "Your physicians",
          "text": "Dr. Thrivikraman Veluthat, Chief Physician, with Dr. Sarang {{qualifications; Dr. Sarang’s role in kidney care}}. Both live on campus, so they see how you eat, drink and sleep through the day.",
          "more": {
            "label": "Meet the physicians →",
            "go": "treatments",
            "scroll": "how"
          }
        },
        {
          "icon": "i18",
          "title": "Planning your stay",
          "text": "Send your latest kidney function tests, urine tests, scans and a full list of your medicines, including herbal ones, on WhatsApp. A physician reviews them before anything is planned. Most stays are {{usual length}} days, and you go home knowing what to eat and drink and which habits protect your kidneys.",
          "more": {
            "label": "How a stay works →",
            "go": "treatments",
            "scroll": "how"
          }
        },
        {
          "icon": "i19",
          "title": "Your medicines",
          "text": "Please do not stop any prescribed medicine, and do not start herbal medicines for kidney disease without telling your nephrologist. Ayurvedic care never replaces dialysis. A residential stay may not suit everyone {{list}}."
        }
      ],
      "alert": "Go to hospital straight away if you pass very little or no urine, or for a urinary infection with fever, chills, back or side pain or vomiting, or stone pain with fever. Blood in the urine should always be checked."
    },
    "faq": {
      "heading": "Questions people ask.",
      "items": [
        {
          "q": "Can Ayurveda help with kidney stones?",
          "a": "Ayurveda focuses on why stones keep forming: diet, fluids, digestion and the body’s tendency to make them. That is where Ayurveda can help most. Large stones, a blocked kidney or a stone with infection need a urologist."
        },
        {
          "q": "Are herbal medicines safe for people with kidney disease?",
          "a": "Not all of them. Some herbs and medicines can harm the kidneys, and the kidneys clear medicines from the body. At Swetāranya, every medicine is chosen with your kidney function in mind and checked against your latest tests. Never start herbal medicines for kidney disease without your nephrologist knowing."
        },
        {
          "q": "Can Ayurveda replace dialysis?",
          "a": "No. Dialysis does the work that failing kidneys can no longer do, and it must never be stopped or delayed for any other treatment. Ayurvedic care can support digestion, strength and wellbeing alongside nephrology care."
        },
        {
          "q": "What are the early signs of kidney disease?",
          "a": "Often there are none until the disease is advanced. Later signs include swelling of the ankles or face, tiredness, foamy urine and changes in how often you urinate. If you have diabetes or high blood pressure, regular blood and urine tests are the best way to find kidney disease early."
        },
        {
          "q": "How can I reduce recurrent urinary infections?",
          "a": "Do not hold back the urge to urinate, drink enough water for your condition, and keep your digestion and daily routine steady. Ayurveda also works on the body’s resistance. An infection with fever, back pain or vomiting needs a doctor promptly."
        },
        {
          "q": "How much water should I drink if I get kidney stones?",
          "a": "It depends on your kidneys. People prone to stones are usually advised to drink enough to pass plenty of pale urine through the day, but people with chronic kidney disease or heart failure may need to limit fluids. Your physician and nephrologist will set the right amount for you."
        }
      ]
    }
  }
];

export const getSpeciality = (slug: string) => SPECIALITIES.find((s) => s.slug === slug);
