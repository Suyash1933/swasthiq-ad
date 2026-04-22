import type { Metadata } from "next";
import { ContactClient } from "./ContactClient";

export const metadata: Metadata = {
  title:
    "Contact SwasthiQ | Book a Free Demo of Kaagazy EMR for Your Clinic",
  description:
    "Book a free demo of SwasthiQ's Kaagazy EMR and AI Scribe for your clinic. Get in touch for partnerships, support, or to learn how to go paperless in 30 minutes.",
  alternates: {
    canonical: "https://www.swasthiq.in/contact",
    languages: {
      "en-IN": "https://www.swasthiq.in/contact",
      "x-default": "https://www.swasthiq.in/contact",
    },
  },
  openGraph: {
    title:
      "Contact SwasthiQ | Book a Free Demo of Kaagazy EMR for Your Clinic",
    description:
      "Book a free demo of SwasthiQ's Kaagazy EMR and AI Scribe. Get in touch for partnerships, support, or to learn how to go paperless in 30 minutes.",
    url: "https://www.swasthiq.in/contact",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Contact SwasthiQ - Book a Demo",
      },
    ],
  },
  twitter: {
    title:
      "Contact SwasthiQ | Book a Free Demo of Kaagazy EMR for Your Clinic",
    description:
      "Book a free demo of SwasthiQ's Kaagazy EMR and AI Scribe. Get in touch for partnerships or support.",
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
      name: "Contact SwasthiQ",
      item: "https://www.swasthiq.in/contact",
    },
  ],
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact SwasthiQ",
  url: "https://www.swasthiq.in/contact",
  description:
    "Book a free demo of Kaagazy EMR or get in touch with the SwasthiQ team for partnerships, support, or general enquiries.",
  mainEntity: {
    "@type": "Organization",
    name: "SwasthiQ",
    url: "https://www.swasthiq.in",
    email: "connect@swasthiq.in",
    sameAs: [
      "https://www.linkedin.com/company/swasthiq/",
      "https://www.instagram.com/swasthiq_",
      "https://x.com/swasthiq",
    ],
  },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <ContactClient />
    </>
  );
}
