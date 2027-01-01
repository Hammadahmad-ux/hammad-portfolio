import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { ContactCta } from "@/components/contact-cta";
import { formatGuideDate, guides, readingMinutes } from "@/lib/guides";
import { findScreen } from "@/lib/portfolio";
import { siteUrl } from "@/lib/site-url";
import base from "@/components/project-detail.module.css";
import styles from "@/components/guide.module.css";

// The generated card at src/app/opengraph-image.tsx.
const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Hammad Ahmad — Full Stack Developer & Automation Expert",
};

const title = "Guides on Websites, Apps and AI Automation";
const description =
  "Practical guides from real client builds: AI receptionists, n8n automation, WhatsApp agents, websites and apps. Written by Hammad Ahmad.";

export const metadata: Metadata = {
  title,
  description,
  ...(siteUrl ? { alternates: { canonical: "/guides" } } : {}),
  openGraph: {
    type: "website",
    siteName: "Hammad Ahmad",
    title,
    description,
    ...(siteUrl ? { url: "/guides" } : {}),
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [OG_IMAGE],
  },
};

/** Names what a guide lets you use, not just read. */
function guideTool(guide: (typeof guides)[number]) {
  const types = guide.sections.flatMap((s) => s.blocks.map((b) => b.type));
  if (types.includes("calculator")) return " · Calculator";
  if (types.includes("checklist")) return " · Checklist";
  return "";
}

// Newest first.
const ordered = [...guides].sort((a, b) =>
  b.published.localeCompare(a.published),
);

export default function GuidesPage() {
  return (
    <main className="canvas relative bg-white">
      <SiteHeader />
      <div id="main-content" tabIndex={-1} data-menu-content>
        <article className={base.detail}>
          <header className={base.hero}>
            <div className={base.shell} data-reveal="stagger">
              <p className={base.eyebrow}>Guides</p>
              <h1 className={base.title}>Guides</h1>
              <p className={base.lead}>{description}</p>
            </div>
          </header>
          <div className={base.shell}>
            <ul className={styles.list}>
              {ordered.map((guide) => {
                const cover = guide.heroImage && findScreen(guide.heroImage);
                return (
                  <li key={guide.slug}>
                    <Link href={`/guides/${guide.slug}`}>
                      {cover ? (
                        <Image
                          src={cover.src}
                          alt=""
                          width={cover.width}
                          height={cover.height}
                        />
                      ) : null}
                      <span className={styles.listTitle}>{guide.title}</span>
                      <span className={styles.listMeta}>
                        {formatGuideDate(guide.published)} ·{" "}
                        {readingMinutes(guide)} min{guideTool(guide)}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </article>
        <ContactCta />
      </div>
    </main>
  );
}
