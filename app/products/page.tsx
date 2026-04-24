import type { Metadata } from "next";
import { ProductsClient } from "./ProductsClient";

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
      name: "Products",
      item: "https://www.swasthiq.in/products",
    },
  ],
};

export const metadata: Metadata = {
  title: "Products - Healthcare Ecosystem",
  description:
    "Explore SwasthiQ's healthcare products - Kaagazy AI-powered EMR and the SwasthiQ Consumer health platform.",
  alternates: {
    canonical: "https://www.swasthiq.in/products",
  },
  openGraph: {
    title: "Products - Healthcare Ecosystem",
    description: "Explore SwasthiQ's healthcare products - Kaagazy AI-powered EMR and the SwasthiQ Consumer health platform.",
    url: "https://www.swasthiq.in/products",
  },
  twitter: {
    title: "Products - Healthcare Ecosystem",
    description: "Explore SwasthiQ's healthcare products - Kaagazy AI-powered EMR and the SwasthiQ Consumer health platform.",
  },
};

export default function ProductsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ProductsClient />
    </>
  );
}
