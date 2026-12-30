import type { FaqItem, FounderData, LearningStage, SiteData, StrengthItem } from "@/types/content";

export const siteData: SiteData = {
  brandName: "The Teaching Hub",
  shortName: "TTH",
  fullTitle: "The Teaching Hub (TTH)",
  ownerName: "ER. Nitin Chauhan",
  ownerRole: "Owner & Founder",
  classCoverage: "Classes 1 to 12",
  heroStatement: "Academic coaching across school subjects for Classes 1 to 12.",
  introductionLead:
    "A structured academic learning destination built for conceptual clarity and steady school progress.",
  introductionBody:
    "The Teaching Hub (TTH) is an academic coaching centre supporting school students from Class 1 through Class 12 across academic subjects. Founded by ER. Nitin Chauhan, the institute is organized around clear class-level stages so students and parents can navigate every year of schooling with confidence.",
  philosophyStatement:
    "Strong academic habits are built through clear explanation, structured practice, and attentive guidance across every stage of school education.",
  multiSubjectStatement:
    "While ER. Nitin Chauhan is known for his expertise in Mathematics, The Teaching Hub operates as a multi-subject coaching centre supporting students across academic subjects from Classes 1 to 12.",
  contact: {
    phone: "+91 84472 58158",
    whatsapp: "",
    email: "",
    address:
      "RC 117, near JK Modern School, Vandana Vihar, Khora Colony, Sector 62A, Ghaziabad, Noida, Uttar Pradesh 201020",
    mapUrl:
      "https://www.google.com/maps/place/The+Teaching+Hub/@28.6152408,77.3477562,17z/data=!3m1!4b1!4m6!3m5!1s0x390ce5ea52533899:0xc27413fe490442df!8m2!3d28.6152408!4d77.3477562!16s%2Fg%2F11ghzmjnsy",
    timings: "Mon to Sat: 8:00 AM - 10:00 AM, 3:00 PM - 10:00 PM (Sunday Closed)",
  },
};

export const founderData: FounderData = {
  name: "ER. Nitin Chauhan",
  role: "Owner & Founder",
  expertise: ["Mathematics"],
  statement:
    "Clear foundations in school years shape how confidently a student approaches every subject ahead.",
  biography:
    "ER. Nitin Chauhan is the Owner and Founder of The Teaching Hub (TTH). Bringing dedicated expertise in Mathematics, he established TTH as a structured academic coaching centre for students from Classes 1 to 12.",
  leadershipNote:
    "His focus as founder is to maintain a disciplined, welcoming learning environment where students understand concepts thoroughly rather than relying on rote memorization.",
  multiSubjectClarification:
    "The Teaching Hub is not a mathematics-only institute. It is designed to support school learners across academic subjects from Class 1 to Class 12, with exact class-wise subject availability confirmed directly by the centre.",
  qualificationsStatus:
    "Verified academic credentials and professional qualifications will be published here once supplied by ER. Nitin Chauhan.",
  experienceStatus:
    "Verified teaching experience details will be added upon owner confirmation.",
  portraitUrl: "/images/founder-nitin-chauhan.jpg",
};

export const whyTthStrengths: StrengthItem[] = [
  {
    id: "continuity",
    number: "01",
    title: "Continuity from Class 1 to Class 12",
    description:
      "Families do not need to search for a new academic environment at every transition. TTH is structured across Primary, Middle, Secondary, and Senior Secondary school stages.",
  },
  {
    id: "multi-subject",
    number: "02",
    title: "Multi-Subject Academic Focus",
    description:
      "Rooted in strong mathematical rigor from founder ER. Nitin Chauhan, TTH is organized to support school students across academic subjects rather than a single discipline.",
  },
  {
    id: "clarity",
    number: "03",
    title: "Emphasis on Conceptual Clarity",
    description:
      "Learning is centred on understanding underlying principles so students build durable confidence for school coursework and examinations.",
  },
  {
    id: "transparent-communication",
    number: "04",
    title: "Direct Parent and Student Dialogue",
    description:
      "Every admission begins with a straightforward conversation about the student's class level, subject needs, and current academic goals.",
  },
];

export const learningJourneyStages: LearningStage[] = [
  {
    id: "identify",
    step: "Stage 01",
    title: "Class & Subject Orientation",
    description:
      "Students and parents connect with TTH to confirm the right class group and discuss which academic subjects require structured guidance.",
    detail: "Available across Classes 1 to 12.",
  },
  {
    id: "foundation",
    step: "Stage 02",
    title: "Concept-First Instruction",
    description:
      "Topics are introduced systematically with attention to fundamentals so students can follow classroom progression without gaps.",
    detail: "Structured for steady comprehension.",
  },
  {
    id: "practice",
    step: "Stage 03",
    title: "Guided Practice & Reinforcement",
    description:
      "Consistent academic engagement helps students apply what they learn, clarify questions early, and build exam readiness over time.",
    detail: "Detailed schedules confirmed at admission.",
  },
  {
    id: "partnership",
    step: "Stage 04",
    title: "Ongoing Academic Partnership",
    description:
      "The Teaching Hub works alongside families to keep learning organized and transparent throughout the academic year.",
    detail: "Parent communication process confirmed by TTH.",
  },
];

export const faqsData: FaqItem[] = [
  {
    id: "classes",
    question: "Which classes are taught at The Teaching Hub (TTH)?",
    answer:
      "The Teaching Hub (TTH) provides academic coaching for school students from Class 1 to Class 12, organized across Primary (1 to 5), Middle (6 to 8), Secondary (9 to 10), and Senior Secondary (11 to 12).",
    published: true,
  },
  {
    id: "multi-subject",
    question: "Does TTH only teach Mathematics?",
    answer:
      "No. Founder ER. Nitin Chauhan is a Mathematics expert, and The Teaching Hub is a multi-subject academic coaching centre covering school subjects across Classes 1 to 12. Exact subject availability per class is confirmed directly by the institute.",
    published: true,
  },
  {
    id: "boards-fees",
    question: "Where can parents check supported boards, batch timings, and fee structure?",
    answer:
      "Supported education boards, batch timings, and fee details are intentionally not fabricated on this website. They will be published once officially confirmed by TTH, or can be requested directly through the Contact page.",
    published: true,
  },
  {
    id: "founder",
    question: "Who leads The Teaching Hub?",
    answer:
      "The Teaching Hub (TTH) is owned and founded by ER. Nitin Chauhan, whose Mathematics expertise and commitment to conceptual clarity anchor the institute.",
    published: true,
  },
];
