import type { Metadata } from "next";
import { AboutClient } from "./AboutClient";

export const metadata: Metadata = {
  title: "About SwasthiQ | Building India's Connected Healthcare Ecosystem",
  description:
    "Learn how SwasthiQ is transforming Indian healthcare with AI-powered EMR, clinic management software, and digital health infrastructure for 1.1M+ private clinics.",
  alternates: {
    canonical: "https://www.swasthiq.in/about",
    languages: {
      "en-IN": "https://www.swasthiq.in/about",
      "x-default": "https://www.swasthiq.in/about",
    },
  },
  openGraph: {
    title: "About SwasthiQ | Building India's Connected Healthcare Ecosystem",
    description:
      "Learn how SwasthiQ is transforming Indian healthcare with AI-powered EMR, clinic management software, and digital health infrastructure for 1.1M+ private clinics.",
    url: "https://www.swasthiq.in/about",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "About SwasthiQ — India's Healthcare Technology Platform",
      },
    ],
  },
  twitter: {
    title: "About SwasthiQ | Building India's Connected Healthcare Ecosystem",
    description:
      "Learn how SwasthiQ is transforming Indian healthcare with AI-powered EMR, clinic management software, and digital health infrastructure.",
    images: ["/og-image.png"],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.swasthiq.in",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "About SwasthiQ",
      item: "https://www.swasthiq.in/about",
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <AboutClient />
    </>
  );
}
