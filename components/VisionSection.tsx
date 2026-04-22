"use client";

import { AlertTriangle, Lightbulb, TrendingUp } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const visionStats = [
  { label: "Faster care decisions", icon: "\u26A1" },
  { label: "Higher adherence", icon: "\uD83D\uDCC8" },
  { label: "Reduced admin burden", icon: "\u23F1\uFE0F" },
  { label: "Earlier risk detection", icon: "\uD83D\uDD0D" },
];

export const VisionSection = () => {
  const headerRef = useScrollReveal();
  const cardsRef = useScrollReveal({ threshold: 0.1 });
  const statsRef = useScrollReveal({ threshold: 0.2 });

  return (
    <section className="py-12 lg:py-32 bg-navy-50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4 reveal-fade-up">
            Why SwasthiQ
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4 reveal-blur delay-100">
            Why Indian Doctors Are Switching To Digital Clinic Software?
          </h2>
        </div>

        {/* Problem / Solution / Impact Cards */}
        <div ref={cardsRef} className="grid lg:grid-cols-3 gap-4 sm:gap-8 stagger-children">
          {/* The Problem */}
          <div className="relative p-5 sm:p-8 rounded-2xl bg-card border border-border reveal-fade-left">
            <div className="w-14 h-14 rounded-xl bg-destructive/10 flex items-center justify-center mb-6">
              <AlertTriangle className="w-7 h-7 text-destructive" />
            </div>
            <h3 className="text-xl font-display font-bold text-foreground mb-4">
              The Problem
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Most Indian clinics still rely on paper records, fragmented lab reports, and manual billing - causing missed diagnoses and 5-6 hours of daily admin. The right clinic management software eliminates this entirely.
            </p>
          </div>

          {/* Our Solution */}
          <div className="relative p-5 sm:p-8 rounded-2xl bg-hero border border-navy-600/30 reveal-fade-up">
            <div className="w-14 h-14 rounded-xl bg-teal-500/20 flex items-center justify-center mb-6">
              <Lightbulb className="w-7 h-7 text-teal-400" />
            </div>
            <h3 className="text-xl font-display font-bold text-primary-foreground mb-4">
              Our Solution
            </h3>
            <p className="text-navy-300 leading-relaxed">
              OPD EMR with real-time lab data, easy and fast e-prescription software, and insurance claims processing for Indian clinics.
            </p>
          </div>

          {/* The Impact */}
          <div className="relative p-5 sm:p-8 rounded-2xl bg-card border border-border reveal-fade-right">
            <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
              <TrendingUp className="w-7 h-7 text-accent" />
            </div>
            <h3 className="text-xl font-display font-bold text-foreground mb-4">
              The Impact
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              90-second consultations, 50% reduction in documentation time, proactive preventive care and a continuous healthcare journey for every patient in India.
            </p>
          </div>
        </div>

        {/* Bottom Stats */}
        <div ref={statsRef} className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 stagger-children">
          {visionStats.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-4 rounded-xl bg-card border border-border reveal-fade-up"
            >
              <span className="text-2xl">{item.icon}</span>
              <span className="text-sm font-medium text-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
