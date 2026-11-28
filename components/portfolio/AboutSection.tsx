import Image from "next/image";
import type { Locale } from "@/data/portfolio";
import { about, profile } from "@/data/profile";

const quoteSource = "https://www.lepetitprince.com/en/";

export function AboutSection({ locale }: { locale: Locale }) {
  const t = about[locale];

  return (
    <section className="about-section section" id="sobre" aria-labelledby="about-title">
      <div className="shell about-grid">
        <div className="about-heading">
          <h2 id="about-title">{t.title}</h2>
        </div>
        <figure className="about-portrait">
          <Image src="/luiz-kramer.webp" width={1254} height={1254} alt={t.portraitAlt} />
          <figcaption><strong>{profile.shortName}</strong><span>Pato Branco, PR</span></figcaption>
        </figure>
        <div className="about-details">
          <div className="about-topic about-leadership">
            <h3>{t.leadershipTitle}</h3>
            <p>{t.leadership}</p>
          </div>
          <div className="about-topic">
            <h3>{t.currentTitle}</h3>
            <p>{t.current}</p>
          </div>
          <div className="about-topic">
            <h3>{t.interestsTitle}</h3>
            <ul className="text-tags">
              {t.interests.map((interest) => <li key={interest}>{interest}</li>)}
            </ul>
          </div>
          <div className="about-topic">
            <h3>{t.personalTitle}</h3>
            <p>{t.personal}</p>
          </div>
        </div>
        <figure className="about-quote">
          <blockquote cite={quoteSource}><p>“{t.quote}”</p></blockquote>
          <figcaption><cite><a href={quoteSource}>{t.book}</a></cite>, Antoine de Saint-Exupéry</figcaption>
        </figure>
      </div>
    </section>
  );
}
