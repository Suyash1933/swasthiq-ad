import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.swasthiq.in"),
  title: {
    default: "SwasthiQ | AI-Powered EMR for Indian Clinics",
    template: "%s | SwasthiQ",
  },
  description:
    "India's AI-powered EMR platform. Kaagazy completes OPD documentation in 90 seconds. ABDM compliant, voice AI enabled.",
  keywords: [
    "clinic management software India",
    "EMR software India",
    "AI powered EMR",
    "ABDM compliant EMR",
    "OPD management software",
    "digital prescription software",
    "Kaagazy EMR",
    "AI scribe for doctors",
    "medical documentation software India",
    "SwasthiQ",
  ],
  authors: [{ name: "SwasthiQ", url: "https://www.swasthiq.in" }],
  creator: "SwasthiQ",
  publisher: "SwasthiQ",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    siteName: "SwasthiQ",
    locale: "en_IN",
    type: "website",
    title: "SwasthiQ | AI-Powered EMR for Indian Clinics",
    description:
      "India's AI-powered EMR platform. Kaagazy completes OPD documentation in 90 seconds. ABDM compliant, voice AI enabled.",
    url: "https://www.swasthiq.in",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SwasthiQ - India's AI-Powered Healthcare Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@swasthiq",
    creator: "@swasthiq",
    title: "SwasthiQ | AI-Powered EMR for Indian Clinics",
    description:
      "India's AI-powered clinic management platform. Kaagazy EMR completes OPD documentation in 90 seconds - ABDM compliant.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-icon.png",
  },
  verification: {
    google: "", // Add your Google Search Console verification token here
  },
  category: "healthcare technology",
};

// Organization JSON-LD - site-wide
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SwasthiQ",
  url: "https://www.swasthiq.in",
  logo: "https://www.swasthiq.in/swasthiq-full-logo.png",
  description:
    "SwasthiQ is India's AI-powered connected healthcare ecosystem - combining Kaagazy EMR, AI Scribe, and digital health infrastructure to help 1.1M+ private clinics go paperless and deliver ABDM-compliant care.",
  foundingDate: "2023",
  founders: [
    { "@type": "Person", name: "Siddharth Sharma" },
    { "@type": "Person", name: "Yagya Mittal" },
  ],
  areaServed: {
    "@type": "Country",
    name: "India",
  },
  contactPoint: {
    "@type": "ContactPoint",
    email: "connect@swasthiq.in",
    contactType: "customer service",
    availableLanguage: ["English", "Hindi"],
  },
  sameAs: [
    "https://www.linkedin.com/company/swasthiq/",
    "https://www.instagram.com/swasthiq_",
    "https://www.facebook.com/swasthiq",
    "https://x.com/swasthiq",
    "https://youtube.com/@theswasthiq",
  ],
};

// SoftwareApplication JSON-LD - Kaagazy product
const softwareApplicationSchema = {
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
    "AI-powered OPD documentation",
    "Voice-to-notes medical transcription",
    "ABDM compliant patient records",
    "Digital prescription generation",
    "Clinic billing and invoicing",
    "Hindi and regional language support",
    "FHIR compliant data standards",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${plusJakarta.variable}`}>
      <head>
        {/* Organization schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        {/* SoftwareApplication schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(softwareApplicationSchema),
          }}
        />
      </head>
      <body className="font-sans">
        {children}
      </body>
    </html>
  );
}
