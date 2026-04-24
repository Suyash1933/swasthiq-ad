"use client";

import { Quote, Star } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const quotes = [
  {
    quote:
      "Earlier I used to spend 5-6 hours writing prescriptions and maintaining files. With Kaagazy, my entire OPD is done in under 90 seconds per patient. It's honestly a game changer for my practice.",
    name: "Dr. Priya Sharma",
    specialty: "General Physician",
    location: "Jaipur, Rajasthan",
    stars: 5,
  },
  {
    quote:
      "The AI Scribe understands medical terms in Hindi and English both. It transcribes my consultation and auto-fills the SOAP notes. My staff has been reduced by 40% in admin work. Very impressed.",
    name: "Dr. Amit Kulkarni",
    specialty: "Internal Medicine",
    location: "Pune, Maharashtra",
    stars: 5,
  },
  {
    quote:
      "ABDM compliance was always confusing for us. SwasthiQ handled everything out of the box - ABHA linking, digital prescriptions, lab integrations. Setup took less than 30 minutes. Outstanding.",
    name: "Dr. Sunita Reddy",
    specialty: "Pediatrician",
    location: "Hyderabad, Telangana",
    stars: 5,
  },
  {
    quote:
      "I was skeptical about switching from paper. But Kaagazy is so intuitive that even my 60-year-old colleague adopted it in a week. The voice feature is remarkable - it works even in noisy clinic environments.",
    name: "Dr. Rajesh Nair",
    specialty: "Cardiologist",
    location: "Kochi, Kerala",
    stars: 5,
  },
];

// Compute aggregateRating from actual reviews on this page
const avgRating = quotes.reduce((sum, q) => sum + q.stars, 0) / quotes.length;

// JSON-LD Review schema for Google rich results (star ratings in search)
const reviewSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Kaagazy EMR by SwasthiQ",
  applicationCategory: "HealthApplication",
  operatingSystem: "Web, iOS, Android",
  offers: {
    "@type": "Offer",
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: avgRating,
    reviewCount: quotes.length,
    bestRating: 5,
    worstRating: 1,
  },
  review: quotes.map((item) => ({
    "@type": "Review",
    reviewRating: {
      "@type": "Rating",
      ratingValue: item.stars,
      bestRating: 5,
    },
    author: {
      "@type": "Person",
      name: item.name,
    },
    reviewBody: item.quote,
  })),
};

export const DoctorQuotesSection = () => {
  const headerRef = useScrollReveal();
  const gridRef = useScrollReveal({ threshold: 0.08 });
  const trustRef = useScrollReveal({ threshold: 0.3 });

  return (
    <>
    {/* Review JSON-LD for Google star rating rich results */}
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(reviewSchema) }}
    />
    <section
      className="py-12 lg:py-32 bg-background"
      aria-label="Doctor testimonials and trust signals"
    >
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4 reveal-fade-up">
            Trusted by Indian Doctors
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4 reveal-blur delay-100">
            What Doctors Are Saying About SwasthiQ
          </h2>
          <p className="text-lg text-muted-foreground reveal-fade-up delay-200">
            500+ clinics across India have switched to paperless OPD management
            with Kaagazy EMR.
          </p>
        </div>

        {/* Quotes Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 stagger-children">
          {quotes.map((item, index) => (
            <figure
              key={index}
              className="relative p-5 sm:p-8 rounded-2xl bg-card border border-border hover:border-accent/30 hover:shadow-card transition-all duration-300 reveal-fade-up"
            >

              {/* Stars */}
              <div className="flex items-center gap-1 mb-4" aria-label={`${item.stars} out of 5 stars`}>
                {Array.from({ length: item.stars }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="text-amber-400 fill-amber-400"
                    aria-hidden="true"
                  />
                ))}
              </div>

              {/* Quote icon */}
              <Quote
                size={24}
                className="text-accent/30 mb-3"
                aria-hidden="true"
              />

              {/* Quote text */}
              <blockquote
                className="text-foreground leading-relaxed mb-6 text-base"
              >
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <figcaption className="flex items-center gap-3">
                {/* Avatar placeholder - initials */}
                <div
                  className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent font-semibold text-sm flex-shrink-0"
                  aria-hidden="true"
                >
                  {item.name
                    .split(" ")
                    .slice(1, 3)
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <div
                    className="font-semibold text-foreground text-sm"
                  >
                    <span>{item.name}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {item.specialty} · {item.location}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Aggregate trust signal */}
        <div ref={trustRef} className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-center reveal-fade-up">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {["PS", "AK", "SR", "RN"].map((initials) => (
                <div
                  key={initials}
                  className="w-9 h-9 rounded-full bg-accent/20 border-2 border-background flex items-center justify-center text-accent text-xs font-semibold"
                  aria-hidden="true"
                >
                  {initials}
                </div>
              ))}
            </div>
            <span className="text-sm text-muted-foreground font-medium">
              500+ clinics onboarded
            </span>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};
