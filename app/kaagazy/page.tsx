import type { Metadata } from "next";
import { KaagazyClient } from "./KaagazyClient";

export const metadata: Metadata = {
  title:
    "Kaagazy | India's Fastest AI-Powered EMR & Clinic Management Software",
  description:
    "Kaagazy by SwasthiQ is India's fastest AI-powered EMR. Complete OPD documentation in 90 seconds with voice AI, digital prescriptions, and ABDM-compliant records. Built for Indian doctors.",
  keywords: [
    "Kaagazy EMR",
    "AI powered EMR India",
    "clinic management software",
    "OPD management software India",
    "ABDM compliant EMR",
    "digital prescription software India",
    "90 second charting",
    "cloud EMR India",
  ],
  alternates: {
    canonical: "https://www.swasthiq.in/kaagazy",
    languages: {
      "en-IN": "https://www.swasthiq.in/kaagazy",
      "x-default": "https://www.swasthiq.in/kaagazy",
    },
  },
  openGraph: {
    title:
      "Kaagazy | India's Fastest AI-Powered EMR & Clinic Management Software",
    description:
      "Kaagazy by SwasthiQ - complete OPD documentation in 90 seconds with voice AI, digital prescriptions, and ABDM-compliant records. Built for Indian doctors.",
    url: "https://www.swasthiq.in/kaagazy",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kaagazy - AI-Powered EMR by SwasthiQ",
      },
    ],
  },
  twitter: {
    title:
      "Kaagazy | India's Fastest AI-Powered EMR & Clinic Management Software",
    description:
      "Complete OPD documentation in 90 seconds with voice AI, digital prescriptions, and ABDM-compliant records.",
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
      name: "Ecosystem",
      item: "https://www.swasthiq.in/products",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Kaagazy EMR",
      item: "https://www.swasthiq.in/kaagazy",
    },
  ],
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Kaagazy - AI-Powered EMR by SwasthiQ",
  applicationCategory: "HealthApplication",
  operatingSystem: "Web, iOS, Android",
  url: "https://www.kaagazy.com",
  description:
    "Kaagazy is India's fastest AI-powered EMR and clinic management software. Complete OPD documentation in 90 seconds with voice AI, digital prescriptions, and ABDM-compliant records.",
  offers: {
    "@type": "Offer",
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
  },
  publisher: {
    "@type": "Organization",
    name: "SwasthiQ",
    url: "https://www.swasthiq.in",
  },
  featureList: [
    "AI-powered OPD documentation in 90 seconds",
    "Voice-to-notes medical transcription in Hindi and regional languages",
    "ABDM and FHIR compliant patient records",
    "Digital prescription generation",
    "Clinic billing and invoicing",
    "Lab report integration",
    "SOAP note auto-generation",
    "WhatsApp prescription sharing",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "500",
    bestRating: "5",
  },
};

export default function KaagazyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <KaagazyClient />
    </>
  );
}
