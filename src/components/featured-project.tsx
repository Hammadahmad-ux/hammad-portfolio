import Image from "next/image";
import Link from "next/link";
import { getProject } from "@/lib/portfolio";
import { SectionArrow } from "./section-arrow";
import styles from "./featured-project.module.css";

const FEATURED_SLUG = "alter-academy-app";
// Gallery screens shown in the fan, left to right.
const PHONE_SCREENS = ["04-lock-pick-result", "01-home", "05-job-cards"];

/** The flagship case study, given a full-width band above the project grid. */
export function FeaturedProject() {
  const project = getProject(FEATURED_SLUG);
  if (!project) return null;

  const screens = PHONE_SCREENS.map((name) =>
    project.gallery?.find((screen) => screen.src.includes(name)),
  ).filter((screen) => screen !== undefined);
  const stores = project.links?.filter(
    (link) => link.type === "app-store" || link.type === "google-play",
  );

  return (
    <article
      className={styles.featured}
      aria-labelledby="featured-title"
      data-reveal
    >
      <div className={styles.copy}>
        <p className={styles.eyebrow}>
          <span className={styles.liveDot} aria-hidden="true" />
          Featured project · {project.status}
        </p>
        <h3 className={styles.title} id="featured-title">
          {project.title}
        </h3>
        <p className={styles.lead}>{project.summary}</p>
        {project.capabilities?.length ? (
          <ul className={styles.tags} aria-label="What the app does">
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
      <div className={styles.phones} aria-hidden="true">
        {screens.map((screen) => (
          <span className={styles.phone} key={screen.src}>
            <Image
              src={screen.src}
              alt=""
              width={screen.width}
              height={screen.height}
              loading="eager"
            />
          </span>
        ))}
      </div>
    </article>
  );
}
