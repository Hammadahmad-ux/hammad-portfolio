import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "./site-header";
import { ContactCta } from "./contact-cta";
import { SectionArrow } from "./section-arrow";
import { SectionHeading } from "./project-detail";
import { getCategory, getProject } from "@/lib/portfolio";
import { serviceProcess, servicePages, type ServicePage } from "@/lib/services";
import { whatsappHref } from "@/lib/site";
import base from "./project-detail.module.css";
import styles from "./service-detail.module.css";

const pad = (index: number) => String(index + 1).padStart(2, "0");

export function ServiceDetail({ page }: { page: ServicePage }) {
  const work = page.projects
    .map((slug) => getProject(slug))
    .filter((project) => project !== undefined);
  const others = servicePages.filter((other) => other.slug !== page.slug);

  return (
    <main className="canvas relative bg-white">
      <SiteHeader />
      <div id="main-content" tabIndex={-1} data-menu-content>
        <article className={base.detail}>
          <header className={base.hero}>
            <div className={base.shell} data-reveal="stagger">
              <p className={base.eyebrow}>Service</p>
              <h1 className={base.title}>{page.title}</h1>
              <p className={styles.answer}>{page.lead}</p>
              <div className={styles.actions}>
                <a
                  className={styles.primary}
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Message Hammad on WhatsApp about ${page.navLabel}`}
                >
                  Talk about your project
                  <SectionArrow />
                </a>
                <a className={styles.secondary} href="#work">
                  See the work
                </a>
              </div>
            </div>
          </header>

          <section className={base.section}>
            <div className={base.shell}>
              <div className={base.splitGrid} data-reveal="stagger">
                <SectionHeading
                  index="01"
                  label="Who it's for"
                  lead="Who it's"
                  accent="For"
                />
                <ul className={styles.checkList}>
                  {page.forWho.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className={base.section}>
            <div className={base.shell}>
              <SectionHeading
                index="02"
                label="What I build"
                lead="What I"
                accent="Build"
              />
              <ol className={base.features} data-reveal="stagger">
                {page.builds.map((build, index) => (
                  <li key={build.title}>
                    <span className={base.featureIndex} aria-hidden="true">
                      {pad(index)}
                    </span>
                    <span>
                      <h3 className={styles.buildTitle}>{build.title}</h3>
                      <p className={styles.buildText}>{build.text}</p>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className={base.section} id="work">
            <div className={base.shell}>
              <SectionHeading
                index="03"
                label="Proof"
                lead="Recent"
                accent="Work"
              />
              <ul className={styles.workGrid} data-reveal="stagger">
                {work.map((project) => {
                  const image = project.desktopImage ?? project.thumbnail;
                  return (
                    <li key={project.slug}>
                      <Link
                        className={styles.workCard}
                        href={`/projects/${project.slug}`}
                      >
                        <span className={styles.workMedia}>
                          {image ? (
                            <Image
                              src={image.src}
                              alt={image.alt}
                              width={image.width}
                              height={image.height}
                              loading="lazy"
                            />
                          ) : null}
                        </span>
                        <span className={styles.workMeta}>
                          {getCategory(project.category)?.shortLabel}
                          {project.status ? ` · ${project.status}` : ""}
                        </span>
                        <span className={styles.workTitle}>
                          {project.title}
                        </span>
                        <span className={styles.workText}>
                          {project.shortDescription}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          <section className={base.section}>
            <div className={base.shell}>
              <SectionHeading
                index="04"
                label="How it works"
                lead="How it"
                accent="Works"
              />
              <ol className={styles.steps} data-reveal="stagger">
                {serviceProcess.map((step, index) => (
                  <li key={step.title}>
                    <span className={base.featureIndex}>{pad(index)}</span>
                    <h3 className={styles.buildTitle}>{step.title}</h3>
                    <p className={styles.buildText}>{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className={base.section}>
            <div className={base.shell}>
              <div className={base.splitGrid} data-reveal="stagger">
                <SectionHeading
                  index="05"
                  label="Questions"
                  lead="Common"
                  accent="Questions"
                />
                <dl className={styles.faq}>
                  {page.faqs.map((faq) => (
                    <div key={faq.q}>
                      <dt>{faq.q}</dt>
                      <dd>{faq.a}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>

          <nav className={base.section} aria-label="Other services">
            <div className={base.shell}>
              <p className={base.eyebrow}>Other services</p>
              <ul className={styles.otherList}>
                {others.map((other) => (
                  <li key={other.slug}>
                    <Link href={`/services/${other.slug}`}>
                      {other.title}
                      <SectionArrow />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </article>
        <ContactCta />
      </div>
    </main>
  );
}
