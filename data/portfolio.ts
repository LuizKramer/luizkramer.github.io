export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];
export type Localized<T> = Record<Locale, T>;

export const areas = ["hardware", "firmware", "data", "cloud", "web"] as const;
export type Area = (typeof areas)[number];

export const areaNames: Localized<Record<Area, string>> = {
  pt: { hardware: "Hardware", firmware: "Firmware", data: "Dados", cloud: "Cloud", web: "Web" },
  en: { hardware: "Hardware", firmware: "Firmware", data: "Data", cloud: "Cloud", web: "Web" },
};

export type DiagramStep = {
  area: Area;
  label: string;
  detail: string;
  tech: string;
  /** Connection from the previous step. */
  connection?: string;
};

export type ProjectCopy = {
  title: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  contribution: string;
  contributionSummary?: string;
  origin?: string;
  result: string;
  resultLabel: string;
  decisions: { title: string; text: string }[];
  diagram?: { steps: DiagramStep[]; note?: string };
};

type ProjectImage = { src: string; width: number; height: number; alt: Localized<string> };

export const projectGroups = ["professional", "university"] as const;

export type Project = {
  id: string;
  group: (typeof projectGroups)[number];
  period: string;
  slug: Localized<string>;
  milestones: string[];
  technologies: string[];
  areas: Area[];
  featured?: boolean;
  links?: { href: string; label: Localized<string> }[];
  cover?: ProjectImage & { objectPosition?: string };
  images?: (ProjectImage & { caption?: Localized<string> })[];
  copy: Localized<ProjectCopy>;
};

export const milestoneTypes = ["education", "research", "outreach", "team", "work", "personal"] as const;
export type MilestoneType = (typeof milestoneTypes)[number];

export const milestoneTypeNames: Localized<Record<MilestoneType, string>> = {
  pt: { education: "Formação", research: "Pesquisa", outreach: "Extensão", team: "Equipe acadêmica", work: "Experiência profissional", personal: "Projeto pessoal" },
  en: { education: "Education", research: "Research", outreach: "Outreach", team: "Student team", work: "Professional experience", personal: "Personal project" },
};

type Year = `${number}`;
type MilestoneDate = Year | `${Year}-${number}`;

export type Milestone = {
  id: string;
  type: MilestoneType;
  period: { start?: MilestoneDate; end?: MilestoneDate; ongoing?: boolean };
  areas: Area[];
  copy: Localized<{
    title: string;
    chartTitle?: string;
    context: string;
    role: string;
    description: string;
    skills: string[];
    initiatives?: string[];
  }>;
};
