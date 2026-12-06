import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/service-detail";
import { getIndustryPage, industryPages } from "@/lib/industries";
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
  return industryPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getIndustryPage(slug);
  if (!page) return {};

  const canonical = `/industries/${page.slug}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    ...(siteUrl ? { alternates: { canonical } } : {}),
    openGraph: {
      type: "website",
      siteName: "Hammad Ahmad",
      title: page.metaTitle,
      description: page.metaDescription,
      ...(siteUrl ? { url: canonical } : {}),
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
      images: [OG_IMAGE],
    },
  };
}

export default async function IndustryPageRoute({ params }: PageProps) {
  const { slug } = await params;
  const page = getIndustryPage(slug);
  if (!page) notFound();

  const abs = (path: string) => (siteUrl ? `${siteUrl}${path}` : path);
  const pageUrl = abs(`/industries/${page.slug}`);

  // The services Hammad offers to this audience, provided by the homepage Person.
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: page.title,
        description: page.lead,
        url: pageUrl,
        audience: { "@type": "BusinessAudience", name: page.navLabel },
        areaServed: ["United Kingdom", "Worldwide"],
        provider: {
          "@type": "Person",
          ...(siteUrl ? { "@id": `${siteUrl}/#person` } : {}),
          name: "Hammad Ahmad",
        },
        subjectOf: page.projects.map((project) => ({
          "@type": "CreativeWork",
          url: abs(`/projects/${project}`),
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
          { "@type": "ListItem", position: 2, name: page.title, item: pageUrl },
        ],
      },
    ],
  };

  return (
    <>
      <ServiceDetail kind="industry" page={page} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
