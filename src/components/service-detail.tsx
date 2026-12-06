import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "./site-header";
import { ContactCta } from "./contact-cta";
import { SectionArrow } from "./section-arrow";
import { SectionHeading } from "./project-detail";
import { getCategory, getProject } from "@/lib/portfolio";
import {
  getServicePage,
  serviceProcess,
  servicePages,
  type ServicePage,
} from "@/lib/services";
import { industryPages, type IndustryPage } from "@/lib/industries";
import { getGuidesForService } from "@/lib/guides";
import { whatsappHref } from "@/lib/site";
import base from "./project-detail.module.css";
import styles from "./service-detail.module.css";

const pad = (index: number) => String(index + 1).padStart(2, "0");

type LinkGroup = { label: string; links: { href: string; title: string }[] };

/**
 * Service and industry pages share this layout. An industry page lists the
 * problems that industry runs into where a service page lists who it is for.
 */
export function ServiceDetail(
  props:
    | { kind: "service"; page: ServicePage }
    | { kind: "industry"; page: IndustryPage },
) {
  const { kind, page } = props;
  const work = page.projects
    .map((slug) => getProject(slug))
    .filter((project) => project !== undefined);
  const toService = (service: ServicePage) => ({
    href: `/services/${service.slug}`,
    title: service.title,
  });
  const toIndustry = (industry: IndustryPage) => ({
    href: `/industries/${industry.slug}`,
    title: industry.title,
  });
  const groups: LinkGroup[] =
    props.kind === "industry"
      ? [
          {
            label: "Services for this industry",
            links: props.page.services
              .map((slug) => getServicePage(slug))
              .filter((service) => service !== undefined)
              .map(toService),
          },
          {
            label: "Other industries",
            links: industryPages
              .filter((other) => other.slug !== page.slug)
              .map(toIndustry),
          },
        ]
      : [
          {
            label: "Related guides",
            links: getGuidesForService(page.slug).map((guide) => ({
              href: `/guides/${guide.slug}`,
              title: guide.title,
            })),
          },
          {
            label: "Industries that use this",
            links: industryPages
              .filter((industry) => industry.services.includes(page.slug))
              .map(toIndustry),
          },
          {
            label: "Other services",
            links: servicePages
              .filter((other) => other.slug !== page.slug)
              .map(toService),
          },
        ];

  return (
    <main className="canvas relative bg-white">
      <SiteHeader />
      <div id="main-content" tabIndex={-1} data-menu-content>
        <article className={base.detail}>
          <header className={base.hero}>
            <div className={base.shell} data-reveal="stagger">
              <p className={base.eyebrow}>
                {kind === "industry" ? "Industry" : "Service"}
              </p>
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
                {kind === "industry" ? (
                  <SectionHeading
                    index="01"
                    label="Common problems"
                    lead="Common"
                    accent="Problems"
                  />
                ) : (
                  <SectionHeading
                    index="01"
                    label="Who it's for"
                    lead="Who it's"
                    accent="For"
                  />
                )}
                <ul
                  className={`${styles.checkList}${kind === "industry" ? ` ${styles.problemList}` : ""}`}
                >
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

          {groups
            .filter((group) => group.links.length > 0)
            .map((group) => (
              <nav
                className={base.section}
                aria-label={group.label}
                key={group.label}
              >
                <div className={base.shell}>
                  <p className={base.eyebrow}>{group.label}</p>
                  <ul className={styles.otherList}>
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href}>
                          {link.title}
                          <SectionArrow />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </nav>
            ))}
        </article>
        <ContactCta />
      </div>
    </main>
  );
}
