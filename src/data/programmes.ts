import type { AcademicClassDetail, ProgrammeGroup } from "@/types/content";

export const programmeGroups: ProgrammeGroup[] = [
  {
    id: "primary",
    indexLabel: "I",
    title: "Primary",
    classRange: "Classes 1 to 5",
    tagline: "Early literacy, numeracy, and joyful study habits.",
    summary:
      "A calm, structured introduction to school academics that helps young learners build strong reading, writing, and foundational numeracy skills.",
    studentFocus: "Building curiosity, classroom confidence, and clear fundamentals.",
    parentNote:
      "Exact class-wise subject lists for Classes 1 to 5 will be published once confirmed by The Teaching Hub.",
    classNumbers: [1, 2, 3, 4, 5],
    published: true,
  },
  {
    id: "middle",
    indexLabel: "II",
    title: "Middle School",
    classRange: "Classes 6 to 8",
    tagline: "Strengthening analytical thinking across core subjects.",
    summary:
      "Structured multi-subject academic coaching designed for the pivotal transition years when school subjects deepen in complexity.",
    studentFocus: "Connecting concepts across Mathematics, Science, Languages, and Social Studies.",
    parentNote:
      "Confirmed subject combinations and curriculum details for Classes 6 to 8 are updated directly from institute records.",
    classNumbers: [6, 7, 8],
    published: true,
  },
  {
    id: "secondary",
    indexLabel: "III",
    title: "Secondary",
    classRange: "Classes 9 to 10",
    tagline: "Disciplined preparation and conceptual depth.",
    summary:
      "Focused academic coaching for secondary school students seeking structured clarity, consistent practice, and strong subject mastery.",
    studentFocus: "Deepening core subjects with methodical problem-solving and clarity.",
    parentNote:
      "Supported boards, subject coverage, and batch schedules for Classes 9 and 10 will appear once verified by TTH.",
    classNumbers: [9, 10],
    published: true,
  },
  {
    id: "senior-secondary",
    indexLabel: "IV",
    title: "Senior Secondary",
    classRange: "Classes 11 to 12",
    tagline: "Focused subject-level coaching for senior school years.",
    summary:
      "Dedicated senior-secondary academic support presenting only the verified subjects and combinations offered by The Teaching Hub.",
    studentFocus: "High-clarity subject mastery tailored to confirmed senior school options.",
    parentNote:
      "Streams and subject combinations for Classes 11 and 12 are published strictly after owner verification.",
    classNumbers: [11, 12],
    published: true,
  },
];

function getGroupMeta(classNumber: number): ProgrammeGroup {
  if (classNumber <= 5) return programmeGroups[0];
  if (classNumber <= 8) return programmeGroups[1];
  if (classNumber <= 10) return programmeGroups[2];
  return programmeGroups[3];
}

export const academicClassDetails: AcademicClassDetail[] = Array.from(
  { length: 12 },
  (_, index) => {
    const classNumber = index + 1;
    const group = getGroupMeta(classNumber);
    return {
      slug: `class-${classNumber}`,
      classNumber,
      label: `Class ${classNumber}`,
      groupId: group.id,
      stageTitle: group.title,
      overview: `Structured academic coaching for Class ${classNumber} students within the ${group.title} stage (${group.classRange}) at The Teaching Hub (TTH).`,
      boardStatus: "Education board alignment will be listed once confirmed by TTH.",
      subjectIds: ["mathematics"],
      published: false,
    };
  }
);

export function getClassDetailBySlug(slug: string): AcademicClassDetail | undefined {
  return academicClassDetails.find((item) => item.slug === slug);
}
