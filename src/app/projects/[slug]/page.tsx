import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/project-detail";
import { getCategory, getProject, projects } from "@/lib/portfolio";
import { siteUrl } from "@/lib/site-url";

type PageProps = { params: Promise<{ slug: string }> };

// Search-facing label per category, so titles say what kind of work it was.
const caseStudyLabel = {
  web: "Website Design Case Study",
  apps: "App Development Case Study",
  automation: "AI Automation Case Study",
} as const;

// The generated card at src/app/opengraph-image.tsx.
const FALLBACK_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Hammad Ahmad — Full Stack Developer & Automation Expert",
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  // Derived from project data only; nothing is written on the project's behalf.
  const canonical = `/projects/${project.slug}`;
  const image = project.desktopImage ?? project.thumbnail;
  const title = `${project.title}: ${caseStudyLabel[project.category]}`;
  // Keep under ~160 characters: add the byline only when it fits.
  const description =
    project.shortDescription.length <= 132
      ? `${project.shortDescription} Case study by Hammad Ahmad.`
      : project.shortDescription;
  const images = image
    ? [
        {
          url: image.src,
          width: image.width,
          height: image.height,
          alt: image.alt,
        },
      ]
    : [FALLBACK_OG_IMAGE];

  return {
    title,
    description,
    ...(siteUrl ? { alternates: { canonical } } : {}),
    openGraph: {
      type: "article",
      siteName: "Hammad Ahmad",
      title,
      description,
      ...(siteUrl ? { url: canonical } : {}),
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  // Ties each project to the same Person entity the homepage declares.
  const links = [
    project.liveUrl,
    ...(project.links ?? []).map((link) => link.href),
  ].filter(Boolean);
  const abs = (path: string) => (siteUrl ? `${siteUrl}${path}` : path);
  const cover = project.desktopImage ?? project.thumbnail;
  const images = [cover, ...(project.gallery ?? [])]
    .filter((image) => image !== undefined)
    .map((image) => abs(image.src));
  const pageUrl = abs(`/projects/${project.slug}`);
  const category = getCategory(project.category);

  const creativeWork = {
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary ?? project.shortDescription,
    ...(siteUrl ? { url: pageUrl } : {}),
    ...(images.length > 0 ? { image: images } : {}),
    ...(category ? { genre: category.label } : {}),
    ...(links.length > 0 ? { sameAs: links } : {}),
    creator: {
      "@type": "Person",
      ...(siteUrl ? { "@id": `${siteUrl}/#person` } : {}),
      name: "Hammad Ahmad",
    },
    // No Review markup: Google needs a star rating for review snippets and these
    // filmed reviews have none, so it flagged "invalid item" (6 Dec 2026). The
    // quote stays visible on the page.
  };

  const breadcrumbs = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: abs("/") },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: abs("/#projects"),
      },
      { "@type": "ListItem", position: 3, name: project.title, item: pageUrl },
    ],
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [creativeWork, breadcrumbs],
  };

  return (
    <>
      <ProjectDetail project={project} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </>
  );
}
