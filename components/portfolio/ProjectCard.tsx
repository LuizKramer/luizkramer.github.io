import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { areaNames, type Locale, type Project } from "@/data/portfolio";
import { copy, projectPaths } from "@/data/site";
import { AreaIcon } from "./AreaIcon";

export function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  const item = project.copy[locale];
  const nodes = item.diagram?.steps.map(({ area }) => area) ?? project.areas;

  return (
    <article className="project-card">
      <Link className="project-card-link" href={projectPaths(project)[locale]}>
        <div className="card-graphic" aria-hidden="true">
          <div className="card-circuit">
            {nodes.map((area, index) => <span className="card-node" key={index}><AreaIcon area={area} size={22} /></span>)}
          </div>
          <span className="card-arrow"><ArrowUpRight size={22} strokeWidth={1.6} /></span>
        </div>
        <div className="card-copy">
          <p className="overline">{item.category}</p>
          <h3>{item.title}</h3>
          <p>{item.summary}</p>
          <p className="card-result">{item.resultLabel}</p>
        </div>
      </Link>
      <ul className="card-areas" aria-label={copy[locale].technologies}>
        {project.areas.map((area) => <li key={area}>{areaNames[locale][area]}</li>)}
      </ul>
    </article>
  );
}
