import { MetadataRoute } from "next";
import fs from "fs";
import path from "path";

// Get the actual last-modified time of a page file
function getLastModified(filePath: string): Date {
  try {
    const fullPath = path.join(process.cwd(), filePath);
    return fs.statSync(fullPath).mtime;
  } catch {
    return new Date();
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.swasthiq.in";

  return [
    {
      url: baseUrl,
      lastModified: getLastModified("app/page.tsx"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: getLastModified("app/products/ProductsClient.tsx"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/kaagazy`,
      lastModified: getLastModified("app/kaagazy/KaagazyClient.tsx"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/ai-scribe`,
      lastModified: getLastModified("app/ai-scribe/AIScribeClient.tsx"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: getLastModified("app/about/AboutClient.tsx"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: getLastModified("app/contact/ContactClient.tsx"),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
