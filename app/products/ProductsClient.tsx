"use client";

import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Layout } from "@/components/Layout";
import Image from "next/image";
import {
  FileText,
  Mic,
  Zap,
  Clock,
  Shield,
  Globe,
  Smartphone,
  BarChart3,
  Users,
  ArrowRight,
  Check,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const kaagazyFeatures = [
  {
    icon: Clock,
    title: "90-Second Charting",
    description:
      "Complete patient documentation in under 90 seconds with AI assistance.",
  },
  {
    icon: Mic,
    title: "AI Scribe Integration",
    description: "Voice-first documentation that understands medical terminology.",
  },
  {
    icon: Shield,
    title: "ABDM Compliant",
    description: "Built native for India's digital health mission standards.",
  },
  {
    icon: Globe,
    title: "Cloud Native",
    description: "Always available, always synced across all your devices.",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Real-time insights into clinic performance and patient trends.",
  },
  {
    icon: Users,
    title: "Patient Timeline",
    description: "Longitudinal health records with complete visit history.",
  },
];

export function ProductsClient() {
  const kaagazyLeftRef = useScrollReveal();
  const kaagazyRightRef = useScrollReveal();
  const aiScribeLeftRef = useScrollReveal();
  const aiScribeRightRef = useScrollReveal();
  const statsRef = useScrollReveal();
  const consumerLeftRef = useScrollReveal();
  const consumerRightRef = useScrollReveal();
  const pricingRef = useScrollReveal();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-12 pb-12 lg:pt-20 lg:pb-32 bg-hero relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-teal-400/5 rounded-full blur-3xl" />
        </div>

        <div className="relative container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <span
              className="inline-block px-4 py-1.5 rounded-full bg-glass border border-teal-400/20 text-teal-300 text-sm font-medium mb-6 animate-fade-in-up"
            >
              Our Ecosystem
            </span>
            <h1
  className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6 animate-fade-in-up [animation-delay:100ms]"
>
  <span className="text-gradient-hero">
    Kaagazy EMR & AI Scribe.
  </span>{"    "}
  Clinic Management Software Built for India's 1.1M+ Private Clinics
</h1>
            <p
              className="text-lg text-navy-300 max-w-2xl mx-auto animate-fade-in-up [animation-delay:200ms]"
            >
              From AI-powered OPD documentation to patient health
records and lab integrations - SwasthiQ connects every
touchpoint of Indian healthcare into one paperless,
ABDM-compliant platform."
            </p>
            <p className="text-navy-300 max-w-3xl mx-auto mt-4 reveal-fade-up delay-200">
              From patient registration to prescription delivery, from lab reports to insurance claims - SwasthiQ connects every step of the healthcare journey into one seamless, paperless workflow.
            </p>
          </div>
        </div>
      </section>

      {/* Kaagazy Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-20">
            <div
              ref={kaagazyLeftRef}
              className="reveal-fade-left"
            >
              {/* next/image replacing <img> */}
              <div className="mb-3">
                <Image
                  src="/kaagazy-dark-v2.jpg"
                  alt="Kaagazy by SwasthiQ - AI-Powered EMR"
                  width={200}
                  height={48}
                  style={{ position: 'relative' , top: '-0.6rem' , height: '44px', width: 'auto' }}
                />
              </div>
              <p className="text-sm text-accent font-medium mb-2">
                AI-Powered EMR for Next-Gen Clinics
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Kaagazy is India's fastest cloud-based OPD
management software - AI-powered EMR that
completes patient records, e-prescriptions, and clinic
billing in under 90 seconds. Write less. Heal more.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  "Fastest OPD management software for Indian clinics. ",
                  "AI clinical notes that make EMRs effortless.",
                  "ABDM & FHIR compliant EMR - ready from day one ",
                  "Offline-first clinic software, syncs automatically",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center">
                      <Check className="w-3 h-3 text-accent" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/kaagazy">
                  <Button
                    size="lg"
                    className="bg-accent text-accent-foreground hover:bg-accent/90"
                  >
                    Explore Kaagazy
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                {/* <Link href="/ai-scribe">
                  <Button size="lg" variant="outline">
                    Explore AI Scribe
                  </Button>
                </Link> */}
                <Link href="/contact">
                  <Button size="lg" variant="outline">
                    Request Demo
                  </Button>
                </Link>
              </div>
            </div>

            <div
              ref={kaagazyRightRef}
              className="relative reveal-fade-right"
            >
              <div className="bg-card rounded-3xl border border-border shadow-card p-5 sm:p-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {kaagazyFeatures.map((feature, index) => (
                    <div
                      key={index}
                      className="p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                    >
                      <feature.icon className="w-6 h-6 text-accent mb-3" />
                      <h3 className="font-semibold text-foreground text-sm mb-1">
                        {feature.title}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* AI Scribe Section */}
<section className="py-20 lg:py-32 bg-background">
  <div className="container mx-auto px-4 lg:px-8">
    <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">

      {/* LEFT: FEATURE BOX (same style as Kaagazy right side) */}
      <div
        ref={aiScribeLeftRef}
        className="relative reveal-fade-right"
      >
        <div className="bg-card rounded-3xl border border-border shadow-card p-5 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {[
              {
                icon: Mic,
                title: "Voice-First Input",
                desc: "Speak naturally during consultations - no typing needed.",
              },
              {
                icon: Zap,
                title: "Medical AI Understanding",
                desc: "Understands clinical terminology and patient context.",
              },
              {
                icon: FileText,
                title: "Structured Notes",
                desc: "Auto-generates SOAP notes, prescriptions, and plans.",
              },
              {
                icon: Globe,
                title: "Multi-Language Support",
                desc: "Works in Hindi and regional languages.",
              },
              {
                icon: Clock,
                title: "90-Second Workflow",
                desc: "Complete documentation faster than manual entry.",
              },
              {
                icon: BarChart3,
                title: "Smart Suggestions",
                desc: "AI-powered clinical insights from symptoms.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
              >
                <feature.icon className="w-6 h-6 text-accent mb-3" />
                <h3 className="font-semibold text-foreground text-sm mb-1">
                  {feature.title}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT: CONTENT */}
      <div
        ref={aiScribeRightRef}
        className="reveal-fade-left"
      >
        <p className="text-sm text-accent font-medium mb-2">
          AI-Powered Documentation
        </p>

        <h2 className="text-3xl font-display font-bold text-foreground mb-4">
          AI Scribe - Write Less. Heal More.
        </h2>

        <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
          AI Scribe is a voice-first EMR documentation system for Indian doctors.
          Record consultations, generate structured clinical notes, and complete
          OPD documentation in seconds - with support for Hindi and regional languages.
        </p>

        {/* Steps */}
        <div className="space-y-4 mb-8">
          {[
            "Record consultation with one tap",
            "AI transcribes and extracts clinical data",
            "Review structured notes instantly",
            "Save directly into patient records",
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center">
                <Check className="w-3 h-3 text-accent" />
              </div>
              <span className="text-foreground">{item}</span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex flex-wrap gap-3">
          <Link href="/ai-scribe">
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
              Try AI Scribe
            </Button>
          </Link>

          <Link href="/contact">
  <Button variant="outline">
    Request Demo
  </Button>
</Link>
        </div>
      </div>
    </div>
  </div>
</section>

          {/* Market Stats */}
          <div
            ref={statsRef}
            className="bg-navy-50 rounded-3xl p-8 lg:p-12 reveal-blur"
          >
            <h2 className="text-2xl font-display font-bold text-foreground mb-4 text-center">
              Why Indian Clinics Are Going Digital Now?
            </h2>
            <p className="text-muted-foreground text-center mb-8 max-w-2xl mx-auto">
              India's healthcare digitization is accelerating rapidly. Government mandates like ABDM, rising patient expectations, and affordable cloud technology are driving clinics of all sizes to adopt modern EMR systems.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 stagger-children">
              {[
                { value: "$1.13B", label: "ndia's EMR software market by 2030 (backed, stable ecosystem)" },
                { value: "1M+", label: "private clinics across India" },
                { value: "<20%", label: "have clinic management software yet. Be among the first " },
                { value: "700K", label: "clinics ready to go paperlesstoday" },
              ].map((stat, index) => (
                <div key={index} className="text-center reveal-fade-up">
                  <div className="text-3xl lg:text-4xl font-display font-bold text-accent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Consumer App Section */}
      <section className="py-20 lg:py-32 bg-navy-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div
              ref={consumerLeftRef}
              className="order-2 lg:order-1 reveal-fade-up"
            >
              <div className="bg-hero rounded-3xl p-5 sm:p-8 lg:p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl" />
                <div className="relative">
                  <div className="flex items-center gap-4 mb-6">
                    <Smartphone className="w-10 h-10 text-teal-400" />
                    <span className="text-primary-foreground text-lg">
                      Consumer App
                    </span>
                  </div>
                  <div className="space-y-4">
                    <div className="bg-navy-700/50 rounded-2xl p-4 border border-navy-600/50">
                      <p className="text-navy-300 text-sm">
                        📊 Your latest lab report shows:
                      </p>
                      <p className="text-teal-300 font-medium mt-2">
                        HbA1c: 5.8% (Normal Range)
                      </p>
                    </div>
                    <div className="bg-navy-700/50 rounded-2xl p-4 border border-navy-600/50">
                      <p className="text-navy-300 text-sm">
                        🔔 Reminder: Time for your thyroid check-up
                      </p>
                    </div>
                    <div className="bg-teal-500/20 rounded-2xl p-4 border border-teal-500/30">
                      <p className="text-teal-300 text-sm">
                        ✅ Your health score improved by 12% this month!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              ref={consumerRightRef}
              className="order-1 lg:order-2 reveal-fade-up"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Zap className="w-7 h-7 text-accent" />
                </div>
                <div>
                  <h2 className="text-3xl font-display font-bold text-foreground">
                    SwasthiQ Consumer
                  </h2>
                  <p className="text-muted-foreground">
                    Your Personal Health Intelligence
                  </p>
                </div>
              </div>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                SwasthiQ Consumer is India's personal health record
app - store all your lab reports, doctor prescriptions,
and health history in one secure place. Get AI-powered
health insights, WhatsApp appointment reminders, and
seamless access to your clinic's records, anytime.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  "Converts lab PDFs into structured insights",
                  "Longitudinal health timeline with trends",
                  "WhatsApp integrated for easy access",
                  "ABDM-aligned, secure data sharing",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-accent/20 flex items-center justify-center">
                      <Check className="w-3 h-3 text-accent" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>
              <Button
                size="lg"
                variant="outline"
                disabled
                className="cursor-not-allowed"
              >
                Coming Soon
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Sales CTA */}
      <section className="py-20 lg:py-32 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div
            ref={pricingRef}
            className="max-w-3xl mx-auto text-center reveal-blur"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
              For every clinic size"
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              EMR software pricing for Indian clinics, hospitals & healthcare networks"
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Whether you run a solo OPD, a multi-speciality clinic, or
a hospital chain - Kaagazy offers flexible plans for every
size of Indian healthcare practice. Talk to us to get a
custom quote.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <Button
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2"
                >
                  <Phone size={18} />
                  Contact Sales
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
