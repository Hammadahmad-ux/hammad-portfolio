import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "./site-header";
import { ContactCta } from "./contact-cta";
import { SectionArrow } from "./section-arrow";
import { BuildShot } from "./service-detail";
import { Bars, Cards, Chat, Flow, Marked, Stats } from "./guide-visuals";
import { Calculator, Checklist } from "./guide-tools";
import { getProject } from "@/lib/portfolio";
import { getServicePage } from "@/lib/services";
import {
  formatGuideDate,
  getRelatedGuides,
  readingMinutes,
  type Guide,
  type GuideBlock,
} from "@/lib/guides";
import { whatsappHref } from "@/lib/site";
import base from "./project-detail.module.css";
import styles from "./guide.module.css";

function Block({ block }: { block: GuideBlock }) {
  switch (block.type) {
    case "p":
      return <p>{block.text}</p>;
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </List>
      );
    }
    case "table":
      return (
        <div className={styles.tableWrap}>
          <table>
            {block.caption ? <caption>{block.caption}</caption> : null}
            <thead>
              <tr>
                {block.head.map((cell) => (
                  <th key={cell} scope="col">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={JSON.stringify(row)}>
                  {row.map((cell, index) => (
                    <td key={block.head[index]} data-label={block.head[index]}>
                      {typeof cell === "string" ? (
                        cell
                      ) : (
                        <Marked mark={cell.mark} text={cell.text} />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "note":
      return <p className={styles.note}>{block.text}</p>;
    case "image":
      return (
        <figure className={styles.figure}>
          <BuildShot src={block.src} />
          <figcaption>{block.caption}</figcaption>
        </figure>
      );
    case "stats":
      return <Stats block={block} />;
    case "bars":
      return <Bars block={block} />;
    case "flow":
      return <Flow block={block} />;
    case "chat":
      return <Chat block={block} />;
    case "cards":
      return <Cards block={block} />;
    case "checklist":
      return <Checklist title={block.title} items={block.items} />;
    case "calculator":
      return <Calculator tool={block.tool} />;
  }
}

/** "What it costs" -> "what-it-costs", for the contents links. */
const anchor = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** A long-form guide: short answer first, then sections, FAQ, sources and proof. */
export function GuideArticle({ guide }: { guide: Guide }) {
  const services = guide.services
    .map((slug) => getServicePage(slug))
    .filter((page) => page !== undefined);
  const work = guide.projects
    .map((slug) => getProject(slug))
    .filter((project) => project !== undefined);
  const related = getRelatedGuides(guide);

  return (
    <main className="canvas relative bg-white">
      <SiteHeader />
      <div id="main-content" tabIndex={-1} data-menu-content>
        <article className={base.detail}>
          <header className={base.hero}>
            <div className={base.shell} data-reveal="stagger">
              <p className={base.eyebrow}>
                <Link href="/guides">Guides</Link>
              </p>
              <h1 className={styles.title}>{guide.title}</h1>
              <p className={styles.byline}>
                By <Link href="/#about">Hammad Ahmad</Link> · Updated{" "}
                <time dateTime={guide.updated}>
                  {formatGuideDate(guide.updated)}
                </time>{" "}
                · {readingMinutes(guide)} min read
              </p>
            </div>
            {guide.heroImage ? (
              <div className={`${base.shell} ${styles.heroImage}`} data-reveal>
                <BuildShot src={guide.heroImage} />
              </div>
            ) : null}
          </header>

          <div className={`${base.shell} ${styles.layout}`}>
            <div className={styles.body}>
              <aside className={styles.answer} aria-label="Short answer">
                <p className={styles.answerLabel}>Short answer</p>
                <p>{guide.summary}</p>
              </aside>

              <nav className={styles.toc} aria-label="In this guide">
                <p className={styles.answerLabel}>In this guide</p>
                <ol>
                  {guide.sections.map((section) => (
                    <li key={section.heading}>
                      <a href={`#${anchor(section.heading)}`}>
                        {section.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>

              {guide.sections.map((section) => (
                <section
                  key={section.heading}
                  id={anchor(section.heading)}
                  className={styles.section}
                >
                  <h2>{section.heading}</h2>
                  {section.blocks.map((block, index) => (
                    <Block block={block} key={`${section.heading}-${index}`} />
                  ))}
                </section>
              ))}

              {guide.faqs?.length ? (
                <section>
                  <h2>Common questions</h2>
                  {/* Answers stay in the HTML, so search engines still read them. */}
                  <div className={styles.faq}>
                    {guide.faqs.map((faq, index) => (
                      <details key={faq.q} open={index === 0}>
                        <summary>
                          <h3>{faq.q}</h3>
                        </summary>
                        <p>{faq.a}</p>
                      </details>
                    ))}
                  </div>
                </section>
              ) : null}

              {guide.sources?.length ? (
                <section className={styles.sources}>
                  <h2>Sources</h2>
                  <ul>
                    {guide.sources.map((source) => (
                      <li key={source.href}>
                        <a
                          href={source.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {source.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}

              <div className={styles.cta}>
                <p>
                  Want this built for your business? Tell me what you need and I
                  will send a written scope and a quote.
                </p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Message Hammad on WhatsApp about this guide"
                >
                  Talk about your project
                  <SectionArrow />
                </a>
              </div>
            </div>

            <aside className={styles.rail} aria-label="Related">
              {services.length > 0 ? (
                <div>
                  <p className={styles.railLabel}>Related services</p>
                  <ul className={styles.railLinks}>
                    {services.map((page) => (
                      <li key={page.slug}>
                        <Link href={`/services/${page.slug}`}>
                          {page.title}
                          <SectionArrow />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {related.length > 0 ? (
                <div>
                  <p className={styles.railLabel}>Related guides</p>
                  <ul className={styles.railLinks}>
                    {related.map((other) => (
                      <li key={other.slug}>
                        <Link href={`/guides/${other.slug}`}>
                          {other.title}
                          <SectionArrow />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {work.length > 0 ? (
                <div>
                  <p className={styles.railLabel}>Case studies</p>
                  <ul className={styles.railWork}>
                    {work.map((project) => {
                      const image = project.desktopImage ?? project.thumbnail;
                      return (
                        <li key={project.slug}>
                          <Link href={`/projects/${project.slug}`}>
                            {image ? (
                              <Image
                                src={image.src}
                                alt=""
                                width={image.width}
                                height={image.height}
                                loading="lazy"
                              />
                            ) : null}
                            <span>{project.title}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : null}
            </aside>
          </div>
        </article>
        <ContactCta />
      </div>
    </main>
  );
}
