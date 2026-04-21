import type { Metadata } from "next";
import { ProductsClient } from "./ProductsClient";

export const metadata: Metadata = {
  title: "Products | SwasthiQ",
  description:
    "Explore SwasthiQ's healthcare products — Kaagazy AI-powered EMR and the SwasthiQ Consumer health platform.",
  alternates: {
    canonical: "https://www.swasthiq.in/products",
    languages: { "en-IN": "https://www.swasthiq.in/products", "x-default": "https://www.swasthiq.in/products" },
  },
  openGraph: {
    title: "Products | SwasthiQ",
    description: "Explore SwasthiQ's healthcare products — Kaagazy AI-powered EMR and the SwasthiQ Consumer health platform.",
    url: "https://www.swasthiq.in/products",
  },
  twitter: {
    title: "Products | SwasthiQ",
    description: "Explore SwasthiQ's healthcare products — Kaagazy AI-powered EMR and the SwasthiQ Consumer health platform.",
  },
};

export default function ProductsPage() {
  return <ProductsClient />;
}
