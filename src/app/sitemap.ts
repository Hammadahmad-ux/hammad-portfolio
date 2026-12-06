import type { MetadataRoute } from "next";
import { projects } from "@/lib/portfolio";
import { servicePages } from "@/lib/services";
import { industryPages } from "@/lib/industries";
import { absoluteUrl, siteUrl } from "@/lib/site-url";

// Homepage, service and industry pages, and one route per project, from the data.
// No lastmod: a build-time date on every URL is noise search engines learn to ignore.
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
        ? [{ url, changeFrequency: "monthly" as const, priority: 0.9 }]
        : [];
    }),
    ...industryPages.flatMap((page) => {
      const url = absoluteUrl(`/industries/${page.slug}`);
      return url
        ? [{ url, changeFrequency: "monthly" as const, priority: 0.8 }]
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
