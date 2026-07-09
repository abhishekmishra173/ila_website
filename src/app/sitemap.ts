import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.ilasolutions.in";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly", // Homepage changes less often
      priority: 1.0,
    },
    {
      url: `${baseUrl}/for-companies/services`,
      lastModified: new Date(),
      changeFrequency: "weekly", // Services are core to business
      priority: 0.9,
    },
    {
      url: `${baseUrl}/for-companies/compliance`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/careers/clients`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/leadership`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/for-companies/request-quote`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9, // High priority: this is your conversion page
    },
    {
      url: `${baseUrl}/careers/apply`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];
}
