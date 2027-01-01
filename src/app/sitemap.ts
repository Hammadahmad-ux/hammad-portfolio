import type { MetadataRoute } from "next";
import { projects } from "@/lib/portfolio";
import { servicePages } from "@/lib/services";
import { industryPages } from "@/lib/industries";
import { guides } from "@/lib/guides";
import { absoluteUrl, siteUrl } from "@/lib/site-url";

// Homepage, service, guide and industry pages, and one route per project.
// lastmod only where the data holds a real edit date: a build-time date on every
// URL is noise search engines learn to ignore.
export default function sitemap(): MetadataRoute.Sitemap {
  // Without a production origin there is no honest absolute URL to publish.
  if (!siteUrl) return [];

  return [
    {
      url: siteUrl,
      changeFrequency: "monthly" as const,
      priority: 1,
    },
    ...servicePages.flatMap((page) => {
      const url = absoluteUrl(`/services/${page.slug}`);
      return url
        ? [
            {
              url,
              lastModified: page.updated,
              changeFrequency: "monthly" as const,
              priority: 0.9,
            },
          ]
        : [];
    }),
    ...(guides.length > 0
      ? [
          {
            url: `${siteUrl}/guides`,
            changeFrequency: "weekly" as const,
            priority: 0.7,
          },
        ]
      : []),
    // Guides carry a real "updated" date, so their lastmod is honest.
    ...guides.flatMap((guide) => {
      const url = absoluteUrl(`/guides/${guide.slug}`);
      return url
        ? [
            {
              url,
              lastModified: guide.updated,
              changeFrequency: "monthly" as const,
              priority: 0.7,
            },
          ]
        : [];
    }),
    ...industryPages.flatMap((page) => {
      const url = absoluteUrl(`/industries/${page.slug}`);
      return url
        ? [
            {
              url,
              lastModified: page.updated,
              changeFrequency: "monthly" as const,
              priority: 0.8,
            },
          ]
        : [];
    }),
    ...projects.flatMap((project) => {
      const url = absoluteUrl(`/projects/${project.slug}`);
      return url
        ? [
            {
              url,
              changeFrequency: "monthly" as const,
              priority: 0.8,
            },
          ]
        : [];
    }),
  ];
}
