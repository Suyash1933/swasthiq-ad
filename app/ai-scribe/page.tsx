import type { Metadata } from "next";
import { AIScribeClient } from "./AIScribeClient";

export const metadata: Metadata = {
  title:
    "AI Scribe | Voice-to-Notes Medical Documentation for Indian Doctors | SwasthiQ",
  description:
    "SwasthiQ's AI Scribe records doctor-patient consultations in Hindi and regional languages, auto-generates SOAP notes, prescriptions, and clinical summaries. No typing required.",
  keywords: [
    "AI scribe for doctors India",
    "voice EMR India",
    "medical transcription software India",
    "SOAP notes generator",
    "AI clinical notes India",
    "voice to prescription software",
    "Hindi medical dictation",
    "automated clinical documentation",
  ],
  alternates: {
    canonical: "https://www.swasthiq.in/ai-scribe",
    languages: {
      "en-IN": "https://www.swasthiq.in/ai-scribe",
      "x-default": "https://www.swasthiq.in/ai-scribe",
    },
  },
  openGraph: {
    title:
      "AI Scribe | Voice-to-Notes Medical Documentation for Indian Doctors | SwasthiQ",
    description:
      "SwasthiQ's AI Scribe records consultations in Hindi and regional languages, auto-generates SOAP notes and prescriptions — no typing required.",
    url: "https://www.swasthiq.in/ai-scribe",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AI Scribe — Voice Medical Documentation by SwasthiQ",
      },
    ],
  },
  twitter: {
    title:
      "AI Scribe | Voice-to-Notes Medical Documentation for Indian Doctors",
    description:
      "Records consultations in Hindi and regional languages, auto-generates SOAP notes and prescriptions. No typing required.",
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
      name: "AI Scribe",
      item: "https://www.swasthiq.in/ai-scribe",
    },
  ],
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "SwasthiQ AI Scribe — Voice Medical Documentation",
  applicationCategory: "HealthApplication",
  operatingSystem: "Web, iOS, Android",
  url: "https://www.swasthiq.in/ai-scribe",
  description:
    "Voice-first AI medical documentation assistant for Indian doctors. Records consultations in Hindi, English, or regional languages and auto-generates SOAP notes, prescriptions, and clinical summaries.",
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
    "Voice consultation recording in Hindi and regional Indian languages",
    "Auto-generated SOAP notes",
    "Automatic prescription generation",
    "Clinical summary creation",
    "Integration with Kaagazy EMR",
    "No typing required",
    "Real-time medical transcription",
  ],
};

export default function AIScribePage() {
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
      <AIScribeClient />
    </>
  );
}
