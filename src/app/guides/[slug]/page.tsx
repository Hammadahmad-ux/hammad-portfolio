import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideArticle } from "@/components/guide-article";
import { getGuide, guides } from "@/lib/guides";
import { siteUrl } from "@/lib/site-url";

type PageProps = { params: Promise<{ slug: string }> };

// The generated card at src/app/opengraph-image.tsx.
const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Hammad Ahmad — Full Stack Developer & Automation Expert",
};

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};

  const canonical = `/guides/${guide.slug}`;
  const images = guide.heroImage
    ? [{ url: guide.heroImage, alt: guide.title }]
    : [OG_IMAGE];
  return {
    title: guide.metaTitle,
    description: guide.description,
    ...(siteUrl ? { alternates: { canonical } } : {}),
    openGraph: {
      type: "article",
      siteName: "Hammad Ahmad",
      title: guide.metaTitle,
      description: guide.description,
      publishedTime: guide.published,
      modifiedTime: guide.updated,
      authors: ["Hammad Ahmad"],
      ...(siteUrl ? { url: canonical } : {}),
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: guide.metaTitle,
      description: guide.description,
      images,
    },
  };
}

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const abs = (path: string) => (siteUrl ? `${siteUrl}${path}` : path);
  const pageUrl = abs(`/guides/${guide.slug}`);
  const author = {
    "@type": "Person",
    ...(siteUrl ? { "@id": `${siteUrl}/#person` } : {}),
    name: "Hammad Ahmad",
    ...(siteUrl ? { url: siteUrl } : {}),
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: guide.title,
        description: guide.description,
        datePublished: guide.published,
        dateModified: guide.updated,
        author,
        publisher: author,
        image: abs(guide.heroImage ?? OG_IMAGE.url),
        mainEntityOfPage: pageUrl,
        ...(siteUrl ? { url: pageUrl } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
          {
            "@type": "ListItem",
            position: 2,
            name: "Guides",
            item: abs("/guides"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: guide.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <GuideArticle guide={guide} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
