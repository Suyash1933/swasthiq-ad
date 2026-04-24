import type { Metadata } from "next";
import { AboutClient } from "./AboutClient";

export const metadata: Metadata = {
  title: "About - India's Healthcare Company",
  description:
    "SwasthiQ is building India's connected healthcare ecosystem with AI-powered EMR and digital health tools.",
  alternates: {
    canonical: "https://www.swasthiq.in/about",
  },
  openGraph: {
    title: "About - India's Healthcare Company",
    description:
      "SwasthiQ is building India's connected healthcare ecosystem with AI-powered EMR and digital health tools.",
    url: "https://www.swasthiq.in/about",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "About SwasthiQ - India's Healthcare Technology Platform",
      },
    ],
  },
  twitter: {
    title: "About - India's Healthcare Company",
    description:
      "SwasthiQ is building India's connected healthcare ecosystem with AI-powered EMR and digital health tools.",
    images: ["/og-image.png"],
  },
};

const founderSchemas = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Siddharth Sharma",
    jobTitle: "Co-Founder",
    description:
      "Siddharth leads product and technology at SwasthiQ. Background in software engineering at Amazon and Kotak Mahindra Bank, building scalable healthcare systems.",
    url: "https://www.swasthiq.in/about",
    sameAs: ["https://www.linkedin.com/in/siddharthsharma07"],
    email: "sid@swasthiq.in",
    worksFor: {
      "@type": "Organization",
      name: "SwasthiQ",
      url: "https://www.swasthiq.in",
    },
    alumniOf: [
      { "@type": "Organization", name: "Amazon" },
      { "@type": "Organization", name: "Kotak Mahindra Bank" },
    ],
    knowsAbout: [
      "AI-powered EMR",
      "Healthcare technology",
      "Clinic management software",
      "ABDM compliance",
      "Product engineering",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Yagya Mittal",
    jobTitle: "Co-Founder",
    description:
      "Yagya brings vision, people, and execution together at SwasthiQ. His personal experience with family health challenges shaped his dedication to building connected healthcare.",
    url: "https://www.swasthiq.in/about",
    sameAs: ["https://www.linkedin.com/in/yagyamittal"],
    email: "yagya@swasthiq.in",
    worksFor: {
      "@type": "Organization",
      name: "SwasthiQ",
      url: "https://www.swasthiq.in",
    },
    alumniOf: [
      { "@type": "Organization", name: "UK Stage" },
      { "@type": "Organization", name: "Muzi Connect" },
    ],
    knowsAbout: [
      "Healthcare operations",
      "Community building",
      "Connected healthcare ecosystems",
      "Digital health infrastructure",
    ],
  },
];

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
      {founderSchemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <AboutClient />
    </>
  );
}
