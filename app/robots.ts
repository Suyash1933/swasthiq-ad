import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "Googlebot",
        allow: "/",
      },
      {
        userAgent: "Bingbot",
        allow: "/",
      },
      {
        userAgent: "Twitterbot",
        allow: "/",
      },
      {
        userAgent: "facebookexternalhit",
        allow: "/",
      },
      {
        userAgent: "SemrushBot",
        allow: "/",
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/company/policies/employee-leave"],
      },
    ],
    sitemap: "https://www.swasthiq.in/sitemap.xml",
    host: "https://www.swasthiq.in",
  };
}
