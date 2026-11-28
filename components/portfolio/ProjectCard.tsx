import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { areaNames, type Locale, type Project } from "@/data/portfolio";
import { copy, projectPaths } from "@/data/site";
import { AreaIcon } from "./AreaIcon";

export function ProjectCard({ project, locale, featured = false }: { project: Project; locale: Locale; featured?: boolean }) {
  const item = project.copy[locale];
  const t = copy[locale];
  const { cover } = project;
  const Title = featured ? "h4" : "h3";
  const nodes = item.diagram?.steps.map(({ area }) => area) ?? project.areas;

  return (
    <article className="project-card">
      <Link className="project-card-link" href={projectPaths(project)[locale]}>
        <div className="card-graphic">
          {cover ? (
            <Image
              className="card-cover"
              src={cover.src}
              width={cover.width}
              height={cover.height}
              alt={cover.alt[locale]}
              style={{ objectPosition: cover.objectPosition }}
            />
          ) : (
            <div className="card-circuit" aria-hidden="true">
              {nodes.map((area, index) => <span className="card-node" key={index}><AreaIcon area={area} size={22} /></span>)}
            </div>
          )}
          <span className="card-arrow" aria-hidden="true"><ArrowUpRight size={22} strokeWidth={1.6} /></span>
        </div>
        <div className="card-copy">
          <p className="overline">{item.category}{!featured && ` · ${project.period}`}</p>
          <Title className="card-title">{item.title}</Title>
          <p>{item.summary}</p>
          {featured && item.contributionSummary && (
            <div className="card-contribution">
              <p className="overline">{t.contribution}</p>
              <p>{item.contributionSummary}</p>
            </div>
          )}
          <p className="card-result">{item.resultLabel}</p>
        </div>
      </Link>
      <ul className="card-areas" aria-label={t.technologies}>
        {project.areas.map((area) => <li key={area}>{areaNames[locale][area]}</li>)}
      </ul>
    </article>
  );
}
