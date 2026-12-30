export type DesignDirection = "editorial" | "experimental";

export type NavItem = {
  label: string;
  href: string;
};

export type ProgrammeGroup = {
  id: "primary" | "middle" | "secondary" | "senior-secondary";
  indexLabel: string;
  title: string;
  classRange: string;
  tagline: string;
  summary: string;
  studentFocus: string;
  parentNote: string;
  classNumbers: number[];
  published: boolean;
};

export type AcademicClassDetail = {
  slug: string;
  classNumber: number;
  label: string;
  groupId: ProgrammeGroup["id"];
  stageTitle: string;
  overview: string;
  boardStatus: string;
  subjectIds: string[];
  published: boolean;
};

export type SubjectItem = {
  id: string;
  name: string;
  discipline: string;
  applicableStages: Array<ProgrammeGroup["id"]>;
  summary: string;
  availabilityNote: string;
  isFounderSpecialty?: boolean;
  published: boolean;
};

export type FounderData = {
  name: "ER. Nitin Chauhan";
  role: "Owner & Founder";
  expertise: string[];
  statement: string;
  biography: string;
  leadershipNote: string;
  multiSubjectClarification: string;
  qualificationsStatus: string;
  experienceStatus: string;
  portraitUrl?: string;
};

export type StrengthItem = {
  id: string;
  number: string;
  title: string;
  description: string;
};

export type LearningStage = {
  id: string;
  step: string;
  title: string;
  description: string;
  detail: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  published: boolean;
};

export type ContactDetails = {
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  mapUrl: string;
  timings: string;
};

export type SiteData = {
  brandName: string;
  shortName: string;
  fullTitle: string;
  ownerName: "ER. Nitin Chauhan";
  ownerRole: "Owner & Founder";
  classCoverage: string;
  heroStatement: string;
  introductionLead: string;
  introductionBody: string;
  philosophyStatement: string;
  multiSubjectStatement: string;
  contact: ContactDetails;
};
