import type { Metadata } from "next";
import { journey } from "./journey";
import { profile } from "./profile";
import { locales, type Locale, type Localized, type Milestone, type Project } from "./portfolio";
import { projects } from "./projects";

export const siteUrl = "https://luizkramer.github.io";
export const htmlLanguages: Localized<string> = { pt: "pt-BR", en: "en" };
export const alternateLocale: Localized<Locale> = { pt: "en", en: "pt" };
export const homePaths: Localized<string> = { pt: "/", en: "/en/" };
export const catalogPaths: Localized<string> = { pt: "/projetos/", en: "/en/projects/" };

export const copy = {
  pt: {
    skip: "Pular para o conteúdo", navigation: "Navegação principal", journey: "Jornada", projects: "Projetos",
    contact: "Contato", switchLanguage: "Read this page in English", home: "Página inicial",
    hero: "Engenharia de produto", heroAccent: "da placa à nuvem.",
    intro: "Sou Luiz Kramer, engenheiro de computação. Desenvolvo produtos que integram hardware, sistemas embarcados, IoT e software.",
    exploreJourney: "Explorar minha jornada", seeProjects: "Ver projetos",
    heroFlow: "Do dispositivo à aplicação", hardware: "Hardware", hardwareDetail: "Placas e sensores",
    firmware: "Firmware", firmwareDetail: "Aquisição e controle", cloudWeb: "Cloud e software", cloudWebDetail: "Dados e aplicações",
    journeyTitle: "Minha trajetória",
    journeyIntro: "Formação, pesquisa e experiências que moldaram minha forma de desenvolver produtos.",
    areaFilter: "Destacar marcos por área", allAreas: "Todas as áreas", timeOverview: "Períodos em paralelo",
    timeIntro: "Selecione um marco no gráfico para ir aos detalhes.", since: "Desde", endYear: "Conclusão prevista",
    active: (count: number) => `${count} ${count === 1 ? "marco em destaque" : "marcos em destaque"}`,
    allVisible: (count: number) => `${count} marcos na jornada`,
    skills: "Competências", related: "Projetos relacionados",
    featured: "Projetos em destaque", catalogTitle: "Catálogo de projetos",
    catalogIntro: "Projetos de produto e pesquisa em que trabalhei, dos circuitos e do firmware às aplicações e aos dados.",
    viewCatalog: "Ver catálogo completo", backCatalog: "Voltar aos projetos",
    problem: "O problema", solution: "O que construímos", contribution: "Minha contribuição", result: "Resultado documentado",
    architecture: "Como funciona", diagramControl: "Etapas do fluxo de dados", decisions: "Decisões técnicas",
    technologies: "Tecnologias", references: "Links e referências", gallery: "Imagens do projeto",
    projectJourney: "Onde o projeto entra na jornada",
    contactTitle: "Vamos conversar?", resume: "Baixar currículo (PDF)", top: "Voltar ao topo",
    homeDescription: "Portfólio de Luiz Kramer. Uma jornada por engenharia de produto, sistemas embarcados, IoT e software.",
  },
  en: {
    skip: "Skip to content", navigation: "Main navigation", journey: "Journey", projects: "Projects",
    contact: "Contact", switchLanguage: "Ler esta página em português", home: "Home",
    hero: "Product engineering", heroAccent: "from board to cloud.",
    intro: "I’m Luiz Kramer, a computer engineer. I build products that bring together hardware, embedded systems, IoT and software.",
    exploreJourney: "Explore my journey", seeProjects: "View projects",
    heroFlow: "From device to application", hardware: "Hardware", hardwareDetail: "Boards and sensors",
    firmware: "Firmware", firmwareDetail: "Acquisition and control", cloudWeb: "Cloud and software", cloudWebDetail: "Data and applications",
    journeyTitle: "My journey",
    journeyIntro: "The education, research and work that shaped how I build products.",
    areaFilter: "Highlight milestones by area", allAreas: "All areas", timeOverview: "Overlapping periods",
    timeIntro: "Select a milestone in the chart to jump to its details.", since: "Since", endYear: "Expected completion",
    active: (count: number) => `${count} ${count === 1 ? "highlighted milestone" : "highlighted milestones"}`,
    allVisible: (count: number) => `${count} milestones in the journey`,
    skills: "Skills", related: "Related projects",
    featured: "Featured projects", catalogTitle: "Project catalog",
    catalogIntro: "Product and research projects I’ve worked on, from circuits and firmware to applications and data.",
    viewCatalog: "View the full catalog", backCatalog: "Back to projects",
    problem: "The problem", solution: "What we built", contribution: "My contribution", result: "Documented result",
    architecture: "How it works", diagramControl: "Data flow stages", decisions: "Technical decisions",
    technologies: "Technologies", references: "Links and references", gallery: "Project images",
    projectJourney: "Where this fits in my journey",
    contactTitle: "Let’s talk", resume: "Download résumé (PDF, Portuguese)", top: "Back to top",
    homeDescription: "Luiz Kramer’s portfolio. A journey through product engineering, embedded systems, IoT and software.",
  },
} satisfies Localized<object>;

export function projectPaths(project: Project): Localized<string> {
  return { pt: `${catalogPaths.pt}${project.slug.pt}/`, en: `${catalogPaths.en}${project.slug.en}/` };
}

export function milestoneHref(locale: Locale, id: string) {
  return `${homePaths[locale]}#${id}`;
}

export function formatPeriod({ period: { start, end, ongoing } }: Milestone, locale: Locale) {
  const format = (value: string) => {
    if (value.length === 4) return value;
    return new Intl.DateTimeFormat(htmlLanguages[locale], { month: "short", year: "numeric", timeZone: "UTC" })
      .format(new Date(`${value}-01T00:00:00Z`));
  };

  if (start && end) return `${format(start)} – ${format(end)}`;
  if (start && ongoing) return `${copy[locale].since} ${format(start)}`;
  if (start) return format(start);
  return end ? `${copy[locale].endYear} ${format(end)}` : "";
}

export function findProject(locale: Locale, slug: string) {
  return projects.find((project) => project.slug[locale] === slug);
}

export function projectParams(locale: Locale) {
  return projects.map((project) => ({ slug: project.slug[locale] }));
}

export function alternatePaths(paths: Localized<string>) {
  return Object.fromEntries(locales.map((locale) => [htmlLanguages[locale], paths[locale]]));
}

export function pageMetadata(locale: Locale, paths: Localized<string>, title: string, description: string): Metadata {
  const fullTitle = `${title} | ${profile.shortName}`;
  return {
    metadataBase: new URL(siteUrl),
    title: fullTitle,
    description,
    authors: [{ name: profile.name }],
    alternates: { canonical: paths[locale], languages: { ...alternatePaths(paths), "x-default": paths.pt } },
    openGraph: {
      title: fullTitle, description, url: paths[locale], type: "website", siteName: profile.shortName,
      locale: locale === "pt" ? "pt_BR" : "en_US",
      alternateLocale: [locale === "pt" ? "en_US" : "pt_BR"],
      images: [{ url: "/social-card.png", width: 1200, height: 630, alt: "Luiz Kramer" }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: ["/social-card.png"] },
  };
}

export function projectsForMilestone(id: string) {
  return projects.filter((project) => project.milestones.includes(id));
}

export function milestonesForProject(project: Project) {
  return project.milestones.map((id) => journey.find((milestone) => milestone.id === id)).filter((milestone) => milestone !== undefined);
}
