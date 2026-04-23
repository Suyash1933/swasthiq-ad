"use client";

import { Building2, Mic, TestTube, Network, Shield, Activity } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const ecosystemItems = [
  {
  icon: Building2,
    title: "Kaagazy Clinic OS",
    description:
      "AI-powered OPD management software for Indian clinics. Manage patient records, digital prescriptions, and complete consultations in 90 seconds.",
  },
  {
    icon: Mic,
    title: "AI Scribe",
    description:
      "Voice EMR for doctors with Hindi and regional language support. Automatically transcribes consultations and generates structured SOAP notes.",
  },
  {
    icon: TestTube,
    title: "Lab Integrations",
    description:
      "Seamless lab integrations in India to fetch, parse, and interpret reports, building complete longitudinal patient records.",
  },
  {
    icon: Network,
    title: "Healthcare Network",
    description: "Connected ecosystem linking clinics, labs, pharmacies, and insurers for seamless care.",
  },
  {
    icon: Shield,
    title: "ABDM Compliant",
    description: "Built natively for Indian healthcare standards with full ABDM and FHIR compliance.",
  },
  {
    icon: Activity,
    title: "Population Health",
    description: "Early risk detection, cohort insights, and preventive care interventions powered by AI.",
  },
];

export const EcosystemSection = () => {
  const headerRef = useScrollReveal();
  const gridRef = useScrollReveal({ threshold: 0.1 });

  return (
    <section className="py-12 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4 reveal-fade-up">
            The SwasthiQ Ecosystem
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4 reveal-blur delay-100">
            All-In-One Clinic Management Software for Indian Doctors
          </h2>
          <p className="text-lg text-muted-foreground reveal-fade-up delay-200">
            From OPD billing and AI clinical notes to lab integrations and insurance claims - SwasthiQ gives every Indian clinic a paperless, connected, ABDM-ready workflow.
          </p>
          <p className="text-muted-foreground mt-2 reveal-fade-up delay-300">Trusted by 500+ clinics across India with 4.8/5 average rating.</p>
        </div>

        {/* Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {ecosystemItems.map((item, index) => (
            <div
              key={index}
              className="group relative p-5 sm:p-8 rounded-2xl bg-card border border-border hover:border-accent/30 hover:shadow-card transition-all duration-300 reveal-scale"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                <item.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                {item.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
