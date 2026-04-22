"use client";

import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export const CTASection = () => {
  const sectionRef = useScrollReveal({ threshold: 0.2 });

  return (
    <section className="py-12 lg:py-32 bg-hero relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-teal-400/5 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 lg:px-8">
        <div ref={sectionRef} className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary-foreground mb-6 reveal-blur">
            Ready to Transform Your Healthcare Practice?
          </h2>
          <p className="text-lg text-navy-300 mb-10 max-w-2xl mx-auto reveal-fade-up delay-100">
            Join 500+ Indian clinics using Kaagazy EMR for paperless OPD
            management, AI-powered clinical notes, and ABDM-compliant records -
            set up in under 30 minutes.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 reveal-fade-up delay-200">
            <a
              href="/kaagazy"
              rel="noopener noreferrer"
              aria-label="Get started with Kaagazy EMR"
            >
              <Button
                size="lg"
                className="bg-teal-500 text-navy-900 hover:bg-teal-400 px-8 h-12 text-base font-semibold shadow-glow"
              >
                Get Started with Kaagazy
                <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
              </Button>
            </a>
            <Link href="/contact" aria-label="Contact the SwasthiQ team">
              <Button
                size="lg"
                variant="outline"
                className="border-navy-500 text-black hover:bg-navy-700 hover:text-primary-foreground px-8 h-12 text-base font-semibold"
              >
                <MessageCircle className="mr-2 h-5 w-5" aria-hidden="true" />
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
