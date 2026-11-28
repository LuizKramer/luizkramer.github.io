"use client";

import type { CSSProperties } from "react";
import { useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { areas, areaNames, milestoneTypeNames, type Area, type Locale, type Milestone } from "@/data/portfolio";
import { copy, formatPeriod } from "@/data/site";

type JourneyEntry = Milestone & { projects: { title: string; href: string }[] };

function monthIndex(date: string, edge: "start" | "end") {
  const [year, month] = date.split("-").map(Number);
  return year * 12 + (month ? month - (edge === "start" ? 1 : 0) : edge === "start" ? 0 : 12);
}

function chartPosition(milestone: Milestone, firstYear: number, years: number) {
  const { start, end, ongoing } = milestone.period;
  const origin = firstYear * 12;
  const startMonth = monthIndex((start ?? end)!, "start") - origin;
  const endMonth = ongoing ? years * 12 : monthIndex((end ?? start)!, "end") - origin;
  return {
    "--track-start": `${(startMonth / (years * 12)) * 100}%`,
    "--track-size": `${((endMonth - startMonth) / (years * 12)) * 100}%`,
  } as CSSProperties;
}

export function Journey({ entries, locale }: { entries: JourneyEntry[]; locale: Locale }) {
  const [area, setArea] = useState<Area | "all">("all");
  const t = copy[locale];
  const matches = (entry: Milestone) => area === "all" || entry.areas.includes(area);
  const yearsWithRecords = entries.flatMap(({ period }) => [period.start, period.end])
    .flatMap((date) => date ? [Number(date.slice(0, 4))] : []);
  const firstYear = Math.min(...yearsWithRecords);
  const lastYear = Math.max(...yearsWithRecords);
  const yearCount = lastYear - firstYear + 1;
  const chartEntries = [...entries].sort((a, b) => {
    const aDate = a.period.start ?? a.period.end ?? "";
    const bDate = b.period.start ?? b.period.end ?? "";
    return aDate.localeCompare(bDate);
  });

  return (
    <section className="journey-section section" id="jornada" aria-labelledby="journey-title">
      <div className="shell">
        <div className="section-intro">
          <h2 id="journey-title">{t.journeyTitle}</h2>
          <p>{t.journeyIntro}</p>
        </div>
        <div className="filter-bar">
          <div className="filter-buttons" role="group" aria-label={t.areaFilter}>
            <button type="button" aria-pressed={area === "all"} onClick={() => setArea("all")}>{t.allAreas}</button>
            {areas.map((item) => (
              <button key={item} type="button" aria-pressed={area === item} onClick={() => setArea(item)}>{areaNames[locale][item]}</button>
            ))}
          </div>
          <p className="filter-status" role="status">{area === "all" ? t.allVisible(entries.length) : t.active(entries.filter(matches).length)}</p>
        </div>
        <div className="timeline-chart" style={{ "--years": yearCount } as CSSProperties}>
          <div className="chart-heading">
            <h3>{t.timeOverview}</h3>
            <p>{t.timeIntro}</p>
          </div>
          <div className="chart-axis" aria-hidden="true">
            <div />
            <div className="chart-years">
              {Array.from({ length: yearCount }, (_, index) => <span key={index}>{firstYear + index}</span>)}
            </div>
          </div>
          <ul className="chart-rows">
            {chartEntries.map((entry) => (
              <li key={entry.id}>
                <a className="chart-row" href={`#${entry.id}`} data-match={matches(entry)}>
                  <span className="chart-label">{entry.copy[locale].chartTitle ?? entry.copy[locale].title}</span>
                  <span className="sr-only">{formatPeriod(entry, locale)}</span>
                  <span className="chart-track" aria-hidden="true">
                    <span className="chart-mark" data-type={entry.type} data-point={!entry.period.ongoing && !(entry.period.start && entry.period.end)} data-ongoing={entry.period.ongoing} style={chartPosition(entry, firstYear, yearCount)} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ol className="milestones">
          {chartEntries.map((entry) => {
            const item = entry.copy[locale];
            const highlighted = area !== "all" && matches(entry);
            return (
              <li className="milestone" key={entry.id}>
                <article id={entry.id} tabIndex={-1} data-highlighted={highlighted} data-match={matches(entry)}>
                  <div className="milestone-date">
                    <span className="timeline-dot" data-type={entry.type} aria-hidden="true" />
                    <strong>{formatPeriod(entry, locale)}</strong>
                    <span>{milestoneTypeNames[locale][entry.type]}</span>
                  </div>
                  <div className="milestone-content">
                    <p className="milestone-context">{item.context}</p>
                    <h3>{item.title}</h3>
                    <p className="milestone-role">{item.role}</p>
                    <p className="milestone-description">{item.description}</p>
                    <ul className="text-tags" aria-label={t.skills}>
                      {item.skills.map((skill) => <li key={skill}>{skill}</li>)}
                    </ul>
                    {(entry.projects.length > 0 || item.initiatives?.length) ? (
                      <div className="milestone-related">
                        <h4>{t.related}</h4>
                        <ul>
                          {entry.projects.map((project) => <li key={project.href}><Link href={project.href}><ArrowUpRight size={15} aria-hidden="true" />{project.title}</Link></li>)}
                          {item.initiatives?.map((initiative) => <li key={initiative}><ArrowDownRight size={15} aria-hidden="true" />{initiative}</li>)}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
