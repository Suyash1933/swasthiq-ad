"use client";

import Link from "next/link";
import { ArrowRight, Mic, FileText, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export const ProductsPreview = () => {
  const headerRef = useScrollReveal();
  const gridRef = useScrollReveal({ threshold: 0.1 });
  const teaserRef = useScrollReveal({ threshold: 0.2 });

  return (
    <section className="py-12 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4 reveal-fade-up">
            Explore Our Ecosystem
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4 reveal-blur delay-100">
            Intelligence at Every Step
          </h2>
        </div>

        {/* Products Grid */}
        <div ref={gridRef} className="grid lg:grid-cols-2 gap-4 sm:gap-8 stagger-children">
          {/* Kaagazy */}
          <div className="group relative bg-card rounded-3xl border border-border overflow-hidden hover:shadow-xl transition-all duration-500 reveal-fade-left">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative p-5 sm:p-8 lg:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-hero flex items-center justify-center">
                  <FileText className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold text-foreground">
                    Kaagazy
                  </h3>
                  <p className="text-sm text-muted-foreground">AI-Powered EMR</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                India's fastest OPD management software. Cloud-based EMR with AI scribe completes patient records, prescriptions, and clinic billing in under 90 seconds - fully ABDM and FHIR compliant.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {["OPD management ", "Clinic billing", "ABDM Compliant", "AI Scribe ", "90s charting"].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-secondary text-sm text-secondary-foreground">
                    {tag}
                  </span>
                ))}
              </div>
              <a href="/kaagazy" rel="noopener noreferrer">
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                  Explore Kaagazy
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </div>
          </div>

          {/* AI Scribe */}
          <div className="group relative bg-card rounded-3xl border border-border overflow-hidden hover:shadow-xl transition-all duration-500 reveal-fade-right">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative p-5 sm:p-8 lg:p-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-hero flex items-center justify-center">
                  <Mic className="w-6 h-6 text-teal-400" />
                </div>
                <div>
                  <h3 className="text-2xl font-display font-bold text-foreground">
                    AI Scribe
                  </h3>
                  <p className="text-sm text-muted-foreground">Voice-First Documentation</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                India's first voice EMR for doctors. AI Scribe records your OPD consultation in Hindi, English, or regional languages and auto-generates SOAP notes, prescriptions, and clinical summaries instantly - no typing required.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                {["Voice EMR India · Hindi and regional languages", "SOAP notes", "Auto prescriptions", "AI clinical notes"].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-secondary text-sm text-secondary-foreground">
                    {tag}
                  </span>
                ))}
              </div>
              <Link href="/ai-scribe">
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                  Explore AI Scribe
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Consumer App Teaser */}
        <div ref={teaserRef} className="mt-8 p-5 sm:p-8 lg:p-10 rounded-3xl bg-hero relative overflow-hidden reveal-fade-up">
          <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-teal-500/20 flex items-center justify-center">
                <Zap className="w-7 h-7 text-teal-400" />
              </div>
              <div>
                <h3 className="text-2xl font-display font-bold text-primary-foreground mb-1">
                  SwasthiQ Consumer
                </h3>
                <p className="text-navy-300">
                  Your one-stop health companion. Store longitudinal health data, get personalized insights, and access multiple healthcare services from one place.
                </p>
              </div>
            </div>
            <Link href="/products">
              <Button size="lg" className="bg-teal-500 text-navy-900 hover:bg-teal-400 font-semibold">
                Coming Soon
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
