import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Layout } from "@/components/Layout";
import { HeroSection } from "@/components/HeroSection";

// Lazy-load below-the-fold sections - reduces initial JS bundle by ~60KB
// These load after the hero is painted, improving TTI and FID
const EcosystemSection = dynamic(() => import("@/components/EcosystemSection").then(m => ({ default: m.EcosystemSection })));
const VisionSection = dynamic(() => import("@/components/VisionSection").then(m => ({ default: m.VisionSection })));
const ProductsPreview = dynamic(() => import("@/components/ProductsPreview").then(m => ({ default: m.ProductsPreview })));
const DoctorQuotesSection = dynamic(() => import("@/components/DoctorQuotesSection").then(m => ({ default: m.DoctorQuotesSection })));
const FAQSection = dynamic(() => import("@/components/FAQSection").then(m => ({ default: m.FAQSection })));
const CTASection = dynamic(() => import("@/components/CTASection").then(m => ({ default: m.CTASection })));

export const metadata: Metadata = {
  title:
    "SwasthiQ | AI-Powered EMR & Clinic Management Software for Indian Doctors",
  description:
    "India's fastest AI-powered EMR and clinic management platform. Kaagazy by SwasthiQ completes OPD documentation in 90 seconds - ABDM compliant, voice AI, digital prescriptions for Indian clinics.",
  alternates: {
    canonical: "https://www.swasthiq.in",
    languages: {
      "en-IN": "https://www.swasthiq.in",
      "x-default": "https://www.swasthiq.in",
    },
  },
  openGraph: {
    title:
      "SwasthiQ | AI-Powered EMR & Clinic Management Software for Indian Doctors",
    description:
      "India's fastest AI-powered EMR and clinic management platform. Kaagazy by SwasthiQ completes OPD documentation in 90 seconds - ABDM compliant, voice AI, digital prescriptions.",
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
    title:
      "SwasthiQ | AI-Powered EMR & Clinic Management Software for Indian Doctors",
    description:
      "India's fastest AI-powered EMR. OPD documentation in 90 seconds - ABDM compliant, voice AI, digital prescriptions.",
    images: ["/og-image.png"],
  },
};

// FAQPage JSON-LD Schema
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is SwasthiQ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SwasthiQ is India's connected healthcare ecosystem - an AI-powered clinic management platform that combines Kaagazy EMR, AI Scribe, and digital health infrastructure to help private clinics go paperless, reduce documentation time, and deliver ABDM-compliant care.",
      },
    },
    {
      "@type": "Question",
      name: "What is Kaagazy EMR?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Kaagazy is India's fastest AI-powered EMR (Electronic Medical Records) and clinic management software. It allows doctors to complete OPD documentation, generate digital prescriptions, and manage clinic billing in under 90 seconds - fully ABDM and FHIR compliant.",
      },
    },
    {
      "@type": "Question",
      name: "Is SwasthiQ ABDM compliant?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. SwasthiQ and Kaagazy EMR are built natively for Indian healthcare standards with full ABDM (Ayushman Bharat Digital Mission) and FHIR compliance, ensuring patient data is interoperable across India's national health stack.",
      },
    },
    {
      "@type": "Question",
      name: "How does the AI Scribe work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SwasthiQ's AI Scribe uses voice recognition to record doctor-patient consultations in Hindi, English, or regional Indian languages. It automatically transcribes the conversation and generates structured SOAP notes, prescriptions, and clinical summaries - no typing required.",
      },
    },
    {
      "@type": "Question",
      name: "How quickly can I set up SwasthiQ for my clinic?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most clinics are fully set up and running on SwasthiQ in under 30 minutes. Our onboarding team provides dedicated support and training to ensure a smooth transition from paper-based or legacy systems.",
      },
    },
    {
      "@type": "Question",
      name: "What types of clinics can use SwasthiQ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SwasthiQ is designed for India's 1.1 million+ private clinics - including general practitioners, specialists, multi-specialty clinics, and polyclinics. The platform adapts to any specialty with customizable templates and workflows.",
      },
    },
    {
      "@type": "Question",
      name: "Does SwasthiQ support digital prescriptions?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Kaagazy EMR by SwasthiQ generates legally valid digital prescriptions instantly. Prescriptions can be sent to patients via WhatsApp or SMS, and are automatically stored in the patient's longitudinal health record.",
      },
    },
    {
      "@type": "Question",
      name: "How can I book a demo of SwasthiQ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can book a free demo by visiting swasthiq.in/contact or clicking the 'Book a Demo' button on our website. Our team will schedule a personalized walkthrough of Kaagazy EMR and AI Scribe for your clinic.",
      },
    },
  ],
};

// WebSite JSON-LD with SearchAction for sitelinks searchbox
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "SwasthiQ",
  url: "https://www.swasthiq.in",
  description:
    "India's AI-powered clinic management platform - Kaagazy EMR, AI Scribe, and digital health infrastructure for Indian doctors.",
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://www.swasthiq.in/?q={search_term_string}",
    },
    "query-input": "required name=search_term_string",
  },
};

export default function HomePage() {
  return (
    <>
      {/* Page-level JSON-LD schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <Layout>
        <HeroSection />
        <EcosystemSection />
        <VisionSection />
        <ProductsPreview />
        <DoctorQuotesSection />
        <FAQSection />
        <CTASection />
      </Layout>
    </>
  );
}
