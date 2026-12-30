import type { SubjectItem } from "@/types/content";

export const subjectsData: SubjectItem[] = [
  {
    id: "mathematics",
    name: "Mathematics",
    discipline: "Quantitative & Analytical",
    applicableStages: ["primary", "middle", "secondary", "senior-secondary"],
    summary:
      "Founder specialty of ER. Nitin Chauhan, emphasizing conceptual understanding, logical reasoning, and structured problem-solving.",
    availabilityNote: "Confirmed founder expertise; class-wise batch details confirmed on enquiry.",
    isFounderSpecialty: true,
    published: true,
  },
  {
    id: "science",
    name: "Science & Laboratory Disciplines",
    discipline: "Sciences",
    applicableStages: ["primary", "middle", "secondary", "senior-secondary"],
    summary:
      "Placeholder category representing school science subjects (General Science, Physics, Chemistry, Biology where offered).",
    availabilityNote: "Exact class-level subject availability awaiting owner confirmation.",
    published: false,
  },
  {
    id: "english-languages",
    name: "English & Languages",
    discipline: "Languages & Communication",
    applicableStages: ["primary", "middle", "secondary"],
    summary:
      "Placeholder category representing reading comprehension, grammar, writing clarity, and school language coursework.",
    availabilityNote: "Exact class-level language offerings awaiting owner confirmation.",
    published: false,
  },
  {
    id: "social-studies",
    name: "Social Studies & Humanities",
    discipline: "Humanities",
    applicableStages: ["primary", "middle", "secondary", "senior-secondary"],
    summary:
      "Placeholder category representing History, Geography, Civics, Economics, and related school humanities subjects where offered.",
    availabilityNote: "Exact class-level subject availability awaiting owner confirmation.",
    published: false,
  },
  {
    id: "commerce-electives",
    name: "Senior Secondary Electives & Commerce",
    discipline: "Senior Secondary Options",
    applicableStages: ["senior-secondary"],
    summary:
      "Placeholder category for verified Classes 11 and 12 streams and elective combinations once confirmed by The Teaching Hub.",
    availabilityNote: "Streams and combinations published strictly after owner confirmation.",
    published: false,
  },
];

export const subjectsDisclaimer =
  "The Teaching Hub is a multi-subject coaching centre for Classes 1 to 12. Only Mathematics is currently confirmed as founder expertise; additional subject categories below are clearly marked as placeholder entries awaiting final class-wise confirmation from the institute.";
