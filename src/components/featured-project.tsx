import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { getProject } from "@/lib/portfolio";
import { FeaturedStack } from "./featured-stack";
import { SectionArrow } from "./section-arrow";
import styles from "./featured-project.module.css";

type Featured = {
  slug: string;
  /** Shown after the counter; falls back to the project's status. */
  eyebrow?: string;
  /** Gallery file names, in display order. */
  screens: string[];
  tone: "orange" | "blue" | "ember";
};

const FEATURED: Featured[] = [
  {
    slug: "alter-academy-app",
    screens: ["04-lock-pick-result", "01-home", "05-job-cards"],
    tone: "orange",
  },
  {
    slug: "instant-auto-shopper",
    eyebrow: "Runs every morning · Colonial Subaru, USA",
    screens: ["dashboard", "chart"],
    tone: "blue",
  },
  {
    slug: "ssp-statify",
    eyebrow: "Live on SSP Esports' YouTube streams",
    screens: ["stream-7200", "desktop-01"],
    tone: "ember",
  },
];

/** The three flagship case studies, stacked above the project grid. */
export function FeaturedProject() {
  return (
    <FeaturedStack className={styles.stack}>
      {FEATURED.map((featured, index) => (
        <FeaturedCard featured={featured} index={index} key={featured.slug} />
      ))}
    </FeaturedStack>
  );
}

function FeaturedCard({
  featured,
  index,
}: {
  featured: Featured;
  index: number;
}) {
  const project = getProject(featured.slug);
  if (!project) return null;

  const screens = featured.screens
    .map((name) => project.gallery?.find((screen) => screen.src.includes(name)))
    .filter((screen) => screen !== undefined);
  const isApp = screens[0]?.device !== "desktop";
  const stores = project.links?.filter(
    (link) => link.type === "app-store" || link.type === "google-play",
  );
  const titleId = `featured-${project.slug}`;

  return (
    <article
      className={`${styles.featured} ${styles[featured.tone]}`}
      style={{ "--i": index } as CSSProperties}
      aria-labelledby={titleId}
      data-reveal
      data-header-dark
    >
      <div className={styles.copy}>
        <p className={styles.eyebrow}>
          <span className={styles.liveDot} aria-hidden="true" />
          {index + 1}/{FEATURED.length} · {featured.eyebrow ?? project.status}
        </p>
        <h3 className={styles.title} id={titleId}>
          {project.title}
        </h3>
        <p className={styles.lead}>{project.summary}</p>
        {project.capabilities?.length ? (
          <ul className={styles.tags} aria-label="What it does">
            {project.capabilities.map((capability) => (
              <li key={capability}>{capability}</li>
            ))}
          </ul>
        ) : null}
        <div className={styles.actions}>
          <Link className={styles.primary} href={`/projects/${project.slug}`}>
            View case study
            <SectionArrow />
          </Link>
          {stores?.map((store) => (
            <a
              className={styles.secondary}
              href={store.href}
              key={store.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} on ${store.label}`}
            >
              {store.label}
            </a>
          ))}
        </div>
      </div>
      <div
        className={isApp ? styles.phones : styles.screens}
        aria-hidden="true"
      >
        {screens.map((screen) => (
          <span
            className={isApp ? styles.phone : styles.window}
            key={screen.src}
          >
            <Image
              src={screen.src}
              alt=""
              width={screen.width}
              height={screen.height}
              loading={index === 0 ? "eager" : "lazy"}
            />
          </span>
        ))}
      </div>
    </article>
  );
}
