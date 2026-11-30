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
    skip: "Pular para o conteúdo", navigation: "Navegação principal", projects: "Projetos",
    contact: "Contato", about: "Sobre", switchLanguage: "Read this page in English", home: "Página inicial",
    hero: "Engenharia de produto", heroAccent: "da placa à nuvem.",
    intro: "Sou Luiz Kramer, engenheiro de computação e cofundador da Noctua. Lidero projetos e equipes que desenvolvem produtos conectados, da eletrônica ao software.",
    seeProjects: "Ver projetos", meetMe: "Quem sou eu",
    heroFlow: "Do dispositivo à aplicação", hardware: "Hardware", hardwareDetail: "Placas e sensores",
    firmware: "Firmware", firmwareDetail: "Aquisição e controle", cloudWeb: "Cloud e software", cloudWebDetail: "Dados e aplicações",
    since: "Desde", endYear: "Conclusão prevista",
    featured: "Projetos em destaque", catalogTitle: "Projetos selecionados",
    catalogIntro: "Produtos em que trabalhei profissionalmente e projetos que desenvolvi na universidade.",
    projectGroups: { professional: "Projetos profissionais", university: "Projetos universitários" },
    viewCatalog: "Ver catálogo completo", backCatalog: "Voltar aos projetos",
    problem: "O problema", solution: "O que construímos", contribution: "Minha contribuição", result: "Resultado documentado",
    architecture: "Como funciona", diagramControl: "Etapas do fluxo de dados", decisions: "Decisões técnicas",
    technologies: "Tecnologias", references: "Links e referências", gallery: "Imagens do projeto",
    openImage: "Abrir em tamanho original",
    projectContext: "Contexto do projeto",
    contactTitle: "Vamos conversar?", resume: "Baixar currículo (PDF)", top: "Voltar ao topo",
    homeDescription: "Portfólio de Luiz Kramer, engenheiro de computação e cofundador da Noctua. Gestão de projetos, liderança de equipes e desenvolvimento de produtos conectados.",
  },
  en: {
    skip: "Skip to content", navigation: "Main navigation", projects: "Projects",
    contact: "Contact", about: "About", switchLanguage: "Ler esta página em português", home: "Home",
    hero: "Product engineering", heroAccent: "from board to cloud.",
    intro: "I’m Luiz Kramer, a computer engineer and co-founder of Noctua. I lead projects and teams that build connected products, from electronics to software.",
    seeProjects: "View projects", meetMe: "About me",
    heroFlow: "From device to application", hardware: "Hardware", hardwareDetail: "Boards and sensors",
    firmware: "Firmware", firmwareDetail: "Acquisition and control", cloudWeb: "Cloud and software", cloudWebDetail: "Data and applications",
    since: "Since", endYear: "Expected completion",
    featured: "Featured projects", catalogTitle: "Selected projects",
    catalogIntro: "Products I’ve worked on professionally and projects I developed at university.",
    projectGroups: { professional: "Professional projects", university: "University projects" },
    viewCatalog: "View the full catalog", backCatalog: "Back to projects",
    problem: "The problem", solution: "What we built", contribution: "My contribution", result: "Documented result",
    architecture: "How it works", diagramControl: "Data flow stages", decisions: "Technical decisions",
    technologies: "Technologies", references: "Links and references", gallery: "Project images",
    openImage: "Open full-size image",
    projectContext: "Project context",
    contactTitle: "Let’s talk", resume: "Download résumé (PDF, Portuguese)", top: "Back to top",
    homeDescription: "Portfolio of Luiz Kramer, computer engineer and co-founder of Noctua. Project management, team leadership and connected product development.",
  },
} satisfies Localized<object>;

export function projectPaths(project: Project): Localized<string> {
  return { pt: `${catalogPaths.pt}${project.slug.pt}/`, en: `${catalogPaths.en}${project.slug.en}/` };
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

export function milestonesForProject(project: Project) {
  return project.milestones.map((id) => journey.find((milestone) => milestone.id === id)).filter((milestone) => milestone !== undefined);
}
