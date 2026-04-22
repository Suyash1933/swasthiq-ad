"use client";

import Link from "next/link";
import { ArrowRight, Calendar, Sparkles, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const trustBadges = [
  "ABDM Compliant",
  "FHIR Ready",
  "Voice AI in Hindi",
  "Setup in 30 mins",
];

const stats = [
  { value: "1.1M+", label: "Private clinics across India" },
  { value: "90 Sec", label: "OPD documentation time with AI scribe" },
  { value: "50%", label: "Reduction in clinic admin and billing tasks" },
  { value: "ABDM", label: "ABDM and FHIR compliant EMR" },
];

export const HeroSection = () => {
  return (
    <section
      className="relative min-h-[90vh] bg-hero overflow-hidden"
      aria-label="SwasthiQ - AI-Powered EMR for Indian Clinics"
    >
      {/* Background Elements */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-teal-400/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-teal-500/5 to-transparent rounded-full" />
      </div>

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem]"
        aria-hidden="true"
      />

      <div className="relative container mx-auto px-4 lg:px-8 pt-16 lg:pt-32 pb-16 lg:pb-24">
        <div className="max-w-5xl mx-auto text-center">
          {/* Tagline badge - CSS animation, no JS overhead */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-glass border border-teal-400/20 mb-8 animate-fade-in-up"
          >
            <Sparkles size={16} className="text-teal-400" aria-hidden="true" />
            <span className="text-sm font-medium text-teal-300">
              Think Care. Think SwasthiQ.
            </span>
          </div>

          {/* H1 - SEO primary keyword above the fold */}
          <h1
            className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-primary-foreground leading-tight mb-6 animate-fade-in-up [animation-delay:100ms]"
          >
            India&apos;s fastest{" "}
            <span className="text-gradient-hero">AI-powered EMR</span> and
            Clinic Management Software
          </h1>

          {/* Subtitle - secondary keywords */}
          <p
            className="text-lg md:text-xl text-navy-300 max-w-3xl mx-auto mb-8 leading-relaxed animate-fade-in-up [animation-delay:200ms]"
          >
            Kaagazy Clinic OS helps Indian doctors complete OPD documentation in
            90 seconds - with voice AI, ABDM-compliant records, and paperless
            clinic workflows built for 1.1M+ private clinics.
          </p>

          {/* Trust badges - inline SEO signals above the fold */}
          <div
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 animate-fade-in-up [animation-delay:250ms]"
          >
            {trustBadges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-teal-500/10 border border-teal-400/20 text-sm text-teal-300"
              >
                <CheckCircle
                  size={13}
                  className="text-teal-400"
                  aria-hidden="true"
                />
                {badge}
              </span>
            ))}
          </div>

          {/* CTA Buttons - Book a Demo ABOVE THE FOLD */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up [animation-delay:300ms]"
          >
            {/* PRIMARY CTA: Book a Demo */}
            <Link href="/contact" aria-label="Book a free demo of SwasthiQ">
              <Button
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 h-12 text-base font-semibold shadow-glow"
              >
                <Calendar
                  className="mr-2 h-5 w-5"
                  aria-hidden="true"
                />
                Book a Demo - Free
              </Button>
            </Link>

            {/* SECONDARY CTA */}
            <Link href="/products" aria-label="Explore the SwasthiQ ecosystem">
              <Button
                size="lg"
                variant="outline"
                className="border-navy-500 text-black hover:bg-navy-700 hover:text-primary-foreground px-8 h-12 text-base font-semibold"
              >
                Explore Ecosystem
                <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
              </Button>
            </Link>
          </div>

          {/* Stats - proof points */}
          <div
            className="mt-16 lg:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 animate-fade-in-up [animation-delay:400ms]"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-glass rounded-2xl border border-navy-600/30 p-6"
              >
                <div className="text-3xl lg:text-4xl font-display font-bold text-teal-400 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-navy-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
