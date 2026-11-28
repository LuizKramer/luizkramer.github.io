import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { milestoneTypeNames, projectGroups, type Locale } from "@/data/portfolio";
import { projects } from "@/data/projects";
import {
  catalogPaths, copy, findProject, formatPeriod, homePaths, milestonesForProject, pageMetadata, projectPaths,
} from "@/data/site";
import { AboutSection } from "./AboutSection";
import { AreaIcon } from "./AreaIcon";
import { FlowDiagram } from "./FlowDiagram";
import { ProjectCard } from "./ProjectCard";
import { SiteFrame } from "./SiteFrame";

function ProjectsByGroup({ locale, featured = false }: { locale: Locale; featured?: boolean }) {
  const GroupHeading = featured ? "h3" : "h2";
  const surface = featured ? "featured" : "catalog";

  return (
    <div className={`project-groups ${surface}-project-groups`}>
      {projectGroups.map((group) => {
        const entries = projects.filter((project) => project.group === group && (!featured || project.featured));
        if (entries.length === 0) return null;
        const headingId = `${surface}-${group}`;

        return (
          <section className="project-group" key={group} aria-labelledby={headingId}>
            <GroupHeading className="project-group-heading" id={headingId}>{copy[locale].projectGroups[group]}</GroupHeading>
            <div className="project-grid">
              {entries.map((project) => <ProjectCard project={project} locale={locale} featured={featured} key={project.id} />)}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const stages = [
    { area: "hardware", title: t.hardware, caption: t.hardwareDetail },
    { area: "firmware", title: t.firmware, caption: t.firmwareDetail },
    { area: "cloud", title: t.cloudWeb, caption: t.cloudWebDetail },
  ] as const;
  return (
    <SiteFrame locale={locale} paths={homePaths}>
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title">{t.hero} <span>{t.heroAccent}</span></h1>
          <p>{t.intro}</p>
          <div className="hero-actions">
            <Link className="button button-primary" href={catalogPaths[locale]}>{t.seeProjects} <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <a className="button button-secondary" href="#sobre">{t.meetMe} <ArrowDown size={18} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="hero-system">
          <p className="hero-system-title">{t.heroFlow}</p>
          <ol className="hero-stages">
            {stages.map((stage) => (
              <li key={stage.area}>
                <span className="stage-icon"><AreaIcon area={stage.area} size={23} /></span>
                <div><strong>{stage.title}</strong><span>{stage.caption}</span></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <AboutSection locale={locale} />
      <section className="shell section featured-section" aria-labelledby="featured-title">
        <div className="section-head">
          <h2 id="featured-title">{t.featured}</h2>
          <Link className="text-link" href={catalogPaths[locale]}>{t.viewCatalog} <ArrowUpRight size={18} aria-hidden="true" /></Link>
        </div>
        <ProjectsByGroup locale={locale} featured />
      </section>
    </SiteFrame>
  );
}

export function CatalogPage({ locale }: { locale: Locale }) {
  const t = copy[locale];

  return (
    <SiteFrame locale={locale} paths={catalogPaths}>
      <div className="shell catalog-page">
        <div className="page-heading">
          <h1>{t.catalogTitle}</h1>
          <p>{t.catalogIntro}</p>
        </div>
        <ProjectsByGroup locale={locale} />
      </div>
    </SiteFrame>
  );
}

export async function projectMetadata(locale: Locale, params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const project = findProject(locale, slug);
  if (!project) notFound();
  const item = project.copy[locale];
  return pageMetadata(locale, projectPaths(project), item.title, item.summary);
}

export async function ProjectPage({ locale, params }: { locale: Locale; params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = findProject(locale, slug);
  if (!project) notFound();
  const t = copy[locale];
  const item = project.copy[locale];
  const { technologies, links = [] } = project;
  const milestones = milestonesForProject(project);
  const overview = [
    { label: t.problem, value: item.problem },
    { label: t.solution, value: item.solution },
    { label: t.contribution, value: item.contribution },
    { label: t.result, value: item.result },
  ];

  return (
    <SiteFrame locale={locale} paths={projectPaths(project)}>
      <div className="shell project-page">
        <Link className="text-link back-link" href={catalogPaths[locale]}><ArrowLeft size={17} aria-hidden="true" />{t.backCatalog}</Link>
        <div className="page-heading project-heading">
          <p className="overline">{item.category}</p>
          <h1>{item.title}</h1>
          <p>{item.summary}</p>
        </div>
        <dl className="project-overview">
          {overview.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
        {item.diagram && (
          <section className="project-section" aria-labelledby="architecture">
            <h2 id="architecture">{t.architecture}</h2>
            <FlowDiagram steps={item.diagram.steps} label={t.diagramControl} note={item.diagram.note} />
          </section>
        )}
        {item.decisions.length > 0 && (
          <section className="project-section" aria-labelledby="decisions">
            <h2 id="decisions">{t.decisions}</h2>
            <div className="decision-grid">
              {item.decisions.map((decision) => <div className="decision" key={decision.title}><h3>{decision.title}</h3><p>{decision.text}</p></div>)}
            </div>
          </section>
        )}
        {project.images?.length ? (
          <section className="project-section" aria-labelledby="gallery">
            <h2 id="gallery">{t.gallery}</h2>
            <div className="project-gallery">
              {project.images.map((image) => (
                <a className="gallery-image-link" href={image.src} target="_blank" rel="noreferrer" data-portrait={image.height > image.width} key={image.src}>
                  <figure>
                    <Image src={image.src} width={image.width} height={image.height} alt={image.alt[locale]} />
                    <figcaption>
                      {image.caption && <p>{image.caption[locale]}</p>}
                      <span className="gallery-open">{t.openImage} <ArrowUpRight size={14} aria-hidden="true" /></span>
                    </figcaption>
                  </figure>
                </a>
              ))}
            </div>
          </section>
        ) : null}
        {(technologies.length > 0 || links.length > 0) && (
          <div className="resources">
            {technologies.length > 0 && (
              <section aria-labelledby="technologies">
                <h2 id="technologies">{t.technologies}</h2>
                <ul className="text-tags">{technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
              </section>
            )}
            {links.length > 0 && (
              <section aria-labelledby="references">
                <h2 id="references">{t.references}</h2>
                <ul className="resource-links">{links.map((link) => (
                  <li key={link.href}><a href={link.href}>{link.label[locale]} <ArrowUpRight size={16} aria-hidden="true" /></a></li>
                ))}</ul>
              </section>
            )}
          </div>
        )}
        {(item.origin || milestones.length > 0) && (
          <section className="project-section" aria-labelledby="project-context">
            <h2 id="project-context">{t.projectContext}</h2>
            {item.origin && <p className="project-origin">{item.origin}</p>}
            {milestones.length > 0 && (
              <ul className="decision-grid">
                {milestones.map((milestone) => (
                  <li className="decision" key={milestone.id}>
                    <span className="overline context-period">{milestoneTypeNames[locale][milestone.type]} · {formatPeriod(milestone, locale)}</span>
                    <h3>{milestone.copy[locale].title}</h3>
                    <p>{milestone.copy[locale].context}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}
      </div>
    </SiteFrame>
  );
}
