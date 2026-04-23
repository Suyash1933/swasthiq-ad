"use client";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Layout } from "@/components/Layout";
import {
  Mic, AudioWaveform, Brain, FileText, Languages,
  Clock, Sparkles, ArrowRight, Play, CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const features = [
  {
    icon: Mic,
    title: "Voice-First Input",
    description: "Simply speak during consultations. No typing, no templates, no friction.",
  },
  {
    icon: Brain,
    title: "Medical AI Understanding",
    description: "Trained on medical terminology, understands context and clinical relevance.",
  },
  {
    icon: FileText,
    title: "Structured Notes",
    description: "Automatically generates SOAP notes, prescriptions, and follow-up plans.",
  },
  {
    icon: Languages,
    title: "Multi-Language Support",
    description: "Works in English, Hindi, and regional languages for maximum accessibility.",
  },
  {
    icon: Clock,
    title: "90-Second Workflow",
    description: "Complete documentation faster than any manual process.",
  },
  {
    icon: Sparkles,
    title: "Smart Suggestions",
    description: "AI-powered diagnostic suggestions based on symptoms and history.",
  },
];

const workflow = [
  {
    step: "01",
    title: "Record Consultation",
    description: "Tap to start recording. Speak naturally with your patient in Hindi, English, or regional languages.",
  },
  {
    step: "02",
    title: "AI Processing",
    description: "Our AI transcribes and extracts clinical information in real-time, identifying symptoms, diagnoses, and medications.",
  },
  {
    step: "03",
    title: "Review & Approve",
    description: "Quick review of generated SOAP notes, prescriptions, and recommendations before saving.",
  },
  {
    step: "04",
    title: "Done",
    description: "Complete documentation saved, synced automatically, and linked to the patient's health record.",
  },
];

export function AIScribeClient() {
  const featuresHeaderRef = useScrollReveal();
  const featuresGridRef = useScrollReveal();
  const howItWorksHeaderRef = useScrollReveal();
  const howItWorksGridRef = useScrollReveal();
  const ctaRef = useScrollReveal();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-8 pb-12 lg:pt-20 lg:pb-32 bg-hero relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-pulse-soft" />
          <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-teal-400/5 rounded-full blur-3xl" />
        </div>

        <div className="relative container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">
            <div className="animate-fade-in-up">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-glass border border-teal-400/20 text-teal-300 text-sm font-medium mb-6">
                <AudioWaveform size={16} />
                AI-Powered Documentation
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6">
                AI Scribe - Write Less.{" "}
                <span className="text-gradient-hero">Heal More.</span>
              </h1>
              <p className="text-lg text-navy-300 mb-8 leading-relaxed">
                AI Scribe is the voice-first documentation system that lets doctors focus on
                patients, not paperwork. Record consultations, get instant transcriptions,
                and generate clinical notes automatically.
              </p>
              <p className="text-navy-400 mb-8 text-sm">Used by 500+ doctors across India. Average time saved: 2.5 hours per day on clinical documentation.</p>
              <div className="flex flex-wrap gap-4">
                <a href="https://ai.kaagazy.com" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="bg-teal-500 text-navy-900 hover:bg-teal-400 font-semibold">
                    Try AI Scribe
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </a>
                <Link href="/contact">
  <Button variant="outline">
    Request Demo
  </Button>
</Link>
              </div>
            </div>

            <div className="animate-fade-in-up [animation-delay:200ms] relative">
              <div className="bg-navy-700/50 rounded-3xl border border-navy-600/50 p-8 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-navy-200 text-sm">Recording...</span>
                  </div>
                  <span className="text-teal-400 font-mono text-sm">00:45</span>
                </div>

                <div className="space-y-4">
                  <div className="bg-navy-800/50 rounded-xl p-4">
                    <p className="text-navy-300 text-sm italic">
                      &ldquo;Patient reports persistent headache for 3 days, worse in the morning.
                      No fever, no visual disturbances...&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1 bg-navy-600 rounded-full overflow-hidden">
                      <div className="h-full w-3/4 bg-gradient-to-r from-teal-500 to-teal-400 rounded-full" />
                    </div>
                    <span className="text-xs text-navy-400">Processing</span>
                  </div>

                  <div className="bg-teal-500/10 rounded-xl p-4 border border-teal-500/20">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="w-4 h-4 text-teal-400" />
                      <span className="text-teal-300 text-sm font-medium">Extracted</span>
                    </div>
                    <div className="space-y-1 text-sm">
                      <p className="text-navy-200"><span className="text-navy-400">Chief Complaint:</span> Persistent headache</p>
                      <p className="text-navy-200"><span className="text-navy-400">Duration:</span> 3 days</p>
                      <p className="text-navy-200"><span className="text-navy-400">Pattern:</span> Worse in morning</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-12 lg:py-32 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div ref={featuresHeaderRef} className="text-center max-w-3xl mx-auto mb-16 reveal-fade-up">
            <span
              className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4"
            >
              Features
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4 reveal-blur delay-100"
            >
              Documentation That Works For You
            </h2>
            <p
              className="text-lg text-muted-foreground"
            >
              Designed by doctors, for doctors. Every feature is built to reduce
              administrative burden while improving clinical documentation quality.
            </p>
          </div>

          <div ref={featuresGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-5 sm:p-8 rounded-2xl bg-card border border-border hover:border-accent/30 hover:shadow-card transition-all duration-300 reveal-scale"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 lg:py-32 bg-navy-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div ref={howItWorksHeaderRef} className="text-center max-w-3xl mx-auto mb-16 reveal-blur">
            <span
              className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4"
            >
              How It Works
            </span>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground"
            >
              Four Simple Steps
            </h2>
          </div>

          <div ref={howItWorksGridRef} className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 stagger-children">
            {workflow.map((item, index) => (
              <div
                key={index}
                className="relative text-center reveal-fade-up"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-accent text-accent-foreground text-2xl font-display font-bold mb-6">
                  {item.step}
                </div>
                {index < workflow.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-border" />
                )}
                <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 lg:py-32 bg-hero relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
        </div>
        <div ref={ctaRef} className="relative container mx-auto px-4 lg:px-8 text-center">
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary-foreground mb-6 reveal-blur"
          >
            Ready to Transform Your Documentation?
          </h2>
          <p
            className="text-lg text-navy-300 mb-8 max-w-2xl mx-auto reveal-fade-up delay-100"
          >
            Join thousands of doctors who have reclaimed their time with AI Scribe.
            Part of the Kaagazy EMR platform.
          </p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-8 text-sm text-navy-300">
            <li>Zero typing required</li>
            <li>Hindi and English support</li>
            <li>SOAP notes in seconds</li>
            <li>Works with Kaagazy EMR</li>
            <li>ABDM compliant records</li>
          </ul>
          <div
            className="flex flex-wrap justify-center gap-4 reveal-fade-up delay-200"
          >
            <a href="https://ai.kaagazy.com" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-teal-500 text-navy-900 hover:bg-teal-400 font-semibold">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
            <Link href="/kaagazy">
              <Button size="lg" variant="outline" className="border-navy-500 text-black hover:bg-navy-700">
                Explore Kaagazy EMR
              </Button>
            </Link>
            <Link href="/products">
              <Button size="lg" variant="outline" className="border-navy-500 text-black hover:bg-navy-700">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
