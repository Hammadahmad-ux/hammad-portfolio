import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "./site-header";
import { ContactCta } from "./contact-cta";
import { SectionArrow } from "./section-arrow";
import { SectionHeading } from "./project-detail";
import { videoReviewCount } from "./client-feedback";
import { WorkflowDiagram } from "./workflow-diagram";
import {
  findScreen,
  getCategory,
  getProject,
  projects,
  type Project,
} from "@/lib/portfolio";
import {
  getServicePage,
  serviceProcess,
  servicePages,
  type ServicePage,
} from "@/lib/services";
import { industryPages, type IndustryPage } from "@/lib/industries";
import { getGuidesForService } from "@/lib/guides";
import { contactMethods, whatsappHref } from "@/lib/site";
import base from "./project-detail.module.css";
import styles from "./service-detail.module.css";

const external = { target: "_blank", rel: "noopener noreferrer" };
const emailHref = contactMethods.find((method) => method.id === "email")?.href;
// Counted from the site's own data, so the figures never drift.
const appStoreApps = projects.filter((project) =>
  project.links?.some((link) => link.type === "app-store"),
).length;
const facts = [
  { value: String(projects.length), label: "case studies" },
  { value: String(videoReviewCount), label: "filmed client reviews" },
  { value: String(appStoreApps), label: "apps live on the App Store" },
];

type LinkGroup = { label: string; links: { href: string; title: string }[] };
type Screen = NonNullable<ReturnType<typeof findScreen>>;

/** The screens the hero shows: a desktop screen with a phone, a row of phones, or a cover. */
function pickHero(work: Project[]) {
  const screens = work.flatMap((project) => project.gallery ?? []);
  const desktop = screens.find((screen) => screen.device === "desktop");
  const phones = screens.filter((screen) => screen.device === "mobile");
  const cover = work[0]?.desktopImage ?? work[0]?.thumbnail;
  const shown = desktop
    ? [desktop, ...phones.slice(0, 1)]
    : phones.length > 0
      ? phones.slice(0, 3)
      : cover
        ? [cover]
        : [];
  return {
    desktop,
    phones,
    cover,
    srcs: new Set(shown.map((image) => image.src)),
  };
}

function HeroMedia({ hero }: { hero: ReturnType<typeof pickHero> }) {
  const { desktop, phones, cover } = hero;
  if (desktop) {
    return (
      <div className={styles.heroMedia}>
        <BrowserShot screen={desktop} eager />
        {phones[0] ? (
          <span className={styles.heroPhone}>
            <Image
              src={phones[0].src}
              alt={phones[0].alt}
              width={phones[0].width}
              height={phones[0].height}
              loading="eager"
            />
          </span>
        ) : null}
      </div>
    );
  }
  if (phones.length > 0) {
    return (
      <div className={styles.heroPhones}>
        {phones.slice(0, 3).map((screen) => (
          <span className={styles.phoneFrame} key={screen.src}>
            <Image
              src={screen.src}
              alt={screen.alt}
              width={screen.width}
              height={screen.height}
              loading="eager"
            />
          </span>
        ))}
      </div>
    );
  }
  return cover ? (
    <div className={styles.heroCover}>
      <Image
        src={cover.src}
        alt={cover.alt}
        width={cover.width}
        height={cover.height}
        loading="eager"
      />
    </div>
  ) : null;
}

function BrowserShot({ screen, eager }: { screen: Screen; eager?: boolean }) {
  return (
    <span className={styles.browser}>
      <span className={styles.browserBar} aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <Image
        src={screen.src}
        alt={screen.alt}
        width={screen.width}
        height={screen.height}
        loading={eager ? "eager" : "lazy"}
      />
    </span>
  );
}

/** A published screenshot by src, framed by what kind of screen it is. */
export function BuildShot({ src }: { src: string }) {
  const screen = findScreen(src);
  if (!screen) return null;
  if (screen.device === "mobile") {
    return (
      <span className={`${styles.phoneFrame} ${styles.buildPhone}`}>
        <Image
          src={screen.src}
          alt={screen.alt}
          width={screen.width}
          height={screen.height}
          loading="lazy"
        />
      </span>
    );
  }
  // Gallery screens are bare captures; covers already carry their own device frames.
  return src.includes("/gallery/") ? (
    <BrowserShot screen={screen} />
  ) : (
    <Image
      className={styles.buildCover}
      src={screen.src}
      alt={screen.alt}
      width={screen.width}
      height={screen.height}
      loading="lazy"
    />
  );
}

/**
 * Service and industry pages share this layout: the answer and a real screen
 * first, proof next, then what gets built, how, and the common questions.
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
  const quoted = work.find((project) => project.clientReview);
  // Automation pages show one cited project's steps as a diagram.
  const flow = work.find((project) => project.workflow?.length);
  const hero = pickHero(work);
  // A screen already in the hero is not repeated beside a build.
  const showImage = (image?: string) => Boolean(image && !hero.srcs.has(image));
  const pictured = page.builds.filter((build) => showImage(build.image));
  const plain = page.builds.filter((build) => !showImage(build.image));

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
          <header className={styles.hero}>
            <div className={`${base.shell} ${styles.heroGrid}`}>
              <div className={styles.heroCopy} data-reveal="stagger">
                <p className={base.eyebrow}>
                  {kind === "industry" ? "Industry" : "Service"}
                </p>
                <h1 className={styles.heroTitle}>{page.title}</h1>
                <p className={styles.answer}>{page.lead}</p>
                <div className={styles.actions}>
                  <a
                    className={styles.primary}
                    href={whatsappHref}
                    {...external}
                    aria-label={`Message Hammad on WhatsApp about ${page.navLabel}`}
                  >
                    Talk about your project
                    <SectionArrow />
                  </a>
                  <a className={styles.secondary} href="#work">
                    See the work
                  </a>
                </div>
                <dl className={styles.facts}>
                  {facts.map((fact) => (
                    <div key={fact.label}>
                      <dt>{fact.label}</dt>
                      <dd>{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div data-reveal>
                <HeroMedia hero={hero} />
              </div>
            </div>
          </header>

          <section className={base.section} id="work">
            <div className={base.shell}>
              <SectionHeading
                index="01"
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

          {flow?.workflow ? (
            <section className={base.section}>
              <div className={base.shell}>
                <h2 className={styles.flowTitle}>How the {flow.title} works</h2>
                <div className={styles.flowWrap} data-reveal>
                  <WorkflowDiagram steps={flow.workflow} title={flow.title} />
                </div>
                <Link
                  className={styles.flowLink}
                  href={`/projects/${flow.slug}`}
                >
                  Read the {flow.title} case study
                  <SectionArrow />
                </Link>
              </div>
            </section>
          ) : null}

          <section className={base.section}>
            <div className={base.shell}>
              <div className={base.splitGrid} data-reveal="stagger">
                {kind === "industry" ? (
                  <SectionHeading
                    index="02"
                    label="Common problems"
                    lead="Common"
                    accent="Problems"
                  />
                ) : (
                  <SectionHeading
                    index="02"
                    label="Who it's for"
                    lead="Who it's"
                    accent="For"
                  />
                )}
                <ul
                  className={`${styles.tiles}${kind === "industry" ? ` ${styles.problemTiles}` : ""}`}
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
                index="03"
                label="What I build"
                lead="What I"
                accent="Build"
              />
              <div className={styles.builds}>
                {pictured.map((build) => (
                  <div
                    className={styles.buildRow}
                    key={build.title}
                    data-reveal
                  >
                    <div className={styles.buildMedia}>
                      {build.image ? <BuildShot src={build.image} /> : null}
                    </div>
                    <div className={styles.buildCopy}>
                      <h3 className={styles.buildTitle}>{build.title}</h3>
                      <p className={styles.buildText}>{build.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              {plain.length > 0 ? (
                <ul className={styles.buildList} data-reveal="stagger">
                  {plain.map((build) => (
                    <li key={build.title}>
                      <h3 className={styles.buildTitle}>{build.title}</h3>
                      <p className={styles.buildText}>{build.text}</p>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </section>

          {quoted?.clientReview ? (
            <section className={base.section}>
              <div className={base.shell}>
                <figure className={styles.quote} data-reveal>
                  <blockquote>“{quoted.clientReview.quote}”</blockquote>
                  <figcaption>
                    <strong>{quoted.clientReview.name}</strong>,{" "}
                    {quoted.clientReview.company} ·{" "}
                    <Link href={`/projects/${quoted.slug}`}>
                      See the {quoted.title} case study
                    </Link>
                  </figcaption>
                </figure>
              </div>
            </section>
          ) : null}

          <section className={base.section}>
            <div className={base.shell}>
              <div className={styles.band} data-reveal data-header-dark>
                <div>
                  <h2 className={styles.bandTitle}>Tell me what you need</h2>
                  <p>
                    You get a written scope and a quote before any work starts.
                    The first call is free.
                  </p>
                </div>
                <div className={styles.bandActions}>
                  <a
                    className={styles.bandPrimary}
                    href={whatsappHref}
                    {...external}
                    aria-label={`Message Hammad on WhatsApp about ${page.navLabel}`}
                  >
                    WhatsApp me
                    <SectionArrow />
                  </a>
                  {emailHref ? (
                    <a className={styles.bandSecondary} href={emailHref}>
                      Email instead
                    </a>
                  ) : null}
                </div>
              </div>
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
                    <span className={styles.stepNumber} aria-hidden="true">
                      {index + 1}
                    </span>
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
                {/* Answers stay in the HTML, so search engines still read them. */}
                <div className={styles.faq}>
                  {page.faqs.map((faq, index) => (
                    <details key={faq.q} open={index === 0}>
                      <summary>
                        <h3>{faq.q}</h3>
                      </summary>
                      <p>{faq.a}</p>
                    </details>
                  ))}
                </div>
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
