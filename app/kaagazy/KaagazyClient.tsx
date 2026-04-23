"use client";

import { Layout } from "@/components/Layout";
import {
  Mic, Clock, Shield, Globe, BarChart3, Users,
  Calendar, Package, Bell, Lock, CreditCard, ArrowRight,
  Check, Smartphone, Phone, Zap, ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const coreFeatures = [
  {
    icon: Users,
    title: "Patient Management",
    description: "360° view of every patient. History, vitals, prescriptions, and reports all in one place.",
  },
  {
    icon: Clock,
    title: "90 Second Diagnosis Pad",
    description: "AI-powered templates and voice-to-text. Complete consultations in record time.",
  },
  {
    icon: Calendar,
    title: "Appointment Management",
    description: "Simplify scheduling for doctors, patients, and staff with an intelligent appointment system.",
  },
  {
    icon: Package,
    title: "Inventory & Pharmacy Integration",
    description: "Real-time stock updates, automated restocking, and prescription-linked dispensing.",
  },
  {
    icon: Mic,
    title: "AI Scribe",
    description: "Voice-first documentation that understands medical terminology and auto-generates notes.",
  },
  {
    icon: BarChart3,
    title: "Clinical Intelligence",
    description: "Get actionable insights from patient data, trends, and analytics to improve outcomes.",
  },
];

const additionalFeatures = [
  {
    icon: Bell,
    title: "Automated Follow Ups",
    description: "Stay connected beyond appointments with automated reminders and follow-up tracking.",
  },
  {
    icon: CreditCard,
    title: "Expenses Management",
    description: "Real-time insights into financial flow, ensuring transparency and smarter budgeting.",
  },
  {
    icon: Lock,
    title: "Team Management & Access Control",
    description: "Manage users, define roles, and control access levels with enterprise-grade security.",
  },
  {
    icon: Shield,
    title: "Data Security & Backup",
    description: "HIPAA & Indian healthcare compliance with encrypted data and cloud backups.",
  },
  {
    icon: Globe,
    title: "ABHA Integration",
    description: "Securely connect and verify patients via India's Health ID (ABDM) system.",
  },
  {
    icon: Smartphone,
    title: "Offline-First Design",
    description: "Works without internet, syncs automatically when connected for uninterrupted care.",
  },
];

const stats = [
  { value: "$1.13B", label: "EMR Market by 2030" },
  { value: "1M+", label: "Private Clinics in India" },
  { value: "<20%", label: "Currently Use EMR" },
  { value: "700K", label: "Addressable Clinics" },
];

const benefits = [
  {
    title: "Save Time with Smart Workflows",
    description: "Automate patient record-keeping, prescriptions, and billing - freeing up valuable time for what truly matters: patient care.",
    tags: ["Reduce manual errors", "Streamline admin tasks"],
  },
  {
    title: "Make Data-Driven Clinical Decisions",
    description: "Get actionable insights from patient data, trends, and analytics to improve outcomes and optimize resources.",
    tags: ["Access real-time reports", "Identify treatment patterns"],
  },
  {
    title: "Experience Unmatched Data Security",
    description: "Your patient data is protected with enterprise-grade encryption and secure access controls.",
    tags: ["HIPAA-compliant", "Secure cloud backups"],
  },
];

const whyNowCards = [
  { icon: Zap, title: "Speed", text: "Complete consultations 2.5x faster with AI-powered workflows. Reduce documentation time from hours to seconds." },
  { icon: Shield, title: "Compliance", text: "ABDM-ready, HIPAA-compliant, and built for Indian healthcare standards. Full FHIR compliance out of the box." },
  { icon: Globe, title: "Connectivity", text: "Offline-first design that works anywhere in India, syncs automatically when connected. No internet dependency." },
];

export function KaagazyClient() {
  const statsRef = useScrollReveal({ threshold: 0.2 });
  const missionRef = useScrollReveal({ threshold: 0.3 });
  const featuresHeaderRef = useScrollReveal();
  const featuresGridRef = useScrollReveal({ threshold: 0.08 });
  const benefitsLeftRef = useScrollReveal();
  const benefitsRightRef = useScrollReveal({ threshold: 0.1 });
  const whyNowHeaderRef = useScrollReveal();
  const whyNowGridRef = useScrollReveal({ threshold: 0.1 });
  const ctaRef = useScrollReveal({ threshold: 0.2 });

  return (
    <Layout>
      {/* Hero Section - CSS animations for instant paint */}
      <section className="pt-10 pb-16 lg:pt-24 lg:pb-36 bg-hero relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] lg:w-[500px] lg:h-[500px] bg-teal-500/8 rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/3 w-[250px] h-[250px] lg:w-[400px] lg:h-[400px] bg-teal-400/5 rounded-full blur-[80px]" />
        </div>

        <div className="relative container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-4 animate-fade-in-up">
              <Image src="/kaagazy1.png" alt="Kaagazy - AI-Powered EMR by SwasthiQ" width={220} height={54} style={{ height: '40px', width: 'auto' }} />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-bold text-primary-foreground mb-6 leading-tight animate-fade-in-up [animation-delay:100ms]">
              Healthcare at{" "}
              <span className="text-gradient-hero">the Speed of Voice</span>
            </h1>
            <p className="text-lg md:text-xl text-navy-300 max-w-2xl mx-auto mb-3 animate-fade-in-up [animation-delay:200ms]">
              Automate clinical documentation with Kaagazy AI-Scribe.
              AI that listens, understands, and documents.
            </p>
            <p className="text-xl md:text-2xl font-semibold text-teal-400 mb-10 animate-fade-in-up [animation-delay:300ms]">
              2.5x time saved on EMR Notes.
            </p>
            <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up [animation-delay:400ms]">
              <a href="https://www.kaagazy.com" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-teal-500 text-navy-900 hover:bg-teal-400 font-semibold px-8 h-12 text-base">
                  Try Kaagazy AI
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-navy-500 text-black-200 hover:bg-navy-800 hover:text-white gap-2 px-8 h-12 text-base">
                  <Phone size={18} />
                  Contact Sales
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Banner */}
      <section className="py-4 bg-accent overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="mx-8 text-base font-bold tracking-widest text-accent-foreground uppercase">
              VOICE-TO-NOTE &bull; AI-SCRIBE &bull; FASTER CLINICAL DOCUMENTATION &bull;
            </span>
          ))}
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-14 bg-background border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 stagger-children">
            {stats.map((stat, index) => (
              <div key={index} className="text-center reveal-fade-up">
                <div className="text-3xl lg:text-4xl font-display font-bold text-accent mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <div ref={missionRef}>
            <p className="text-xl md:text-2xl lg:text-3xl text-foreground font-display font-medium max-w-4xl mx-auto leading-relaxed reveal-blur">
              &ldquo;Empowering India&apos;s healthcare ecosystem and patient care with next-gen EMR with AI-scribe.&rdquo;
            </p>
            <p className="text-muted-foreground text-sm mt-4 max-w-2xl mx-auto">
              Kaagazy is trusted by over 500 clinics across India. Our AI-powered EMR reduces documentation time by 60%, eliminates paper records, and helps doctors focus on what matters most - patient care.
            </p>
          </div>
        </div>
      </section>

      {/* Core Features Grid */}
      <section className="py-20 lg:py-28 bg-navy-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div ref={featuresHeaderRef} className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4 reveal-fade-up">
              Core Features
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground reveal-blur delay-100">
              360° Solution for All Your Needs
            </h2>
          </div>

          <div ref={featuresGridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 stagger-children">
            {coreFeatures.map((feature, index) => (
              <div
                key={index}
                className="group relative p-5 sm:p-7 rounded-2xl bg-card border border-border hover:border-accent/40 hover:shadow-lg transition-all duration-300 reveal-scale"
              >
                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                  <feature.icon className="w-5 h-5 text-accent group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
            <div ref={benefitsLeftRef}>
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4 reveal-fade-up">
                Clinical Intelligence
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-8 reveal-blur delay-100">
                Experience The Clinical Intelligence
              </h2>
              <div className="space-y-4 stagger-children">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="bg-card rounded-xl border border-border p-5 hover:border-accent/30 transition-colors reveal-fade-left"
                  >
                    <h4 className="font-semibold text-foreground mb-1.5">{benefit.title}</h4>
                    <p className="text-muted-foreground text-sm mb-3 leading-relaxed">
                      {benefit.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {benefit.tags.map((tag) => (
                        <span key={tag} className="inline-flex items-center gap-1 text-xs px-2.5 py-1 bg-accent/10 text-accent rounded-full font-medium">
                          <Check size={10} />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div ref={benefitsRightRef} className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:sticky lg:top-24 stagger-children">
              {additionalFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="group p-4 rounded-xl bg-navy-50 hover:bg-accent/10 border border-transparent hover:border-accent/20 transition-all duration-300 reveal-scale"
                >
                  <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center mb-3 group-hover:bg-accent/20 transition-colors">
                    <feature.icon className="w-4 h-4 text-accent" />
                  </div>
                  <h4 className="font-semibold text-foreground text-sm mb-1">{feature.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Now Section */}
      <section className="py-16 bg-navy-900">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <div ref={whyNowHeaderRef}>
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-3 reveal-blur">
              Why Indian Clinics Are Going Digital Now?
            </h3>
            <p className="text-navy-300 max-w-2xl mx-auto mb-10 reveal-fade-up delay-100">
              India&apos;s healthcare landscape is evolving rapidly. The shift to digital is no longer optional - it&apos;s essential.
            </p>
          </div>
          <div ref={whyNowGridRef} className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-5 max-w-4xl mx-auto stagger-children">
            {whyNowCards.map((item, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-navy-800/60 border border-navy-700 text-left reveal-fade-up"
              >
                <div className="w-10 h-10 rounded-xl bg-teal-500/15 flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5 text-teal-400" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">{item.title}</h4>
                <p className="text-sm text-navy-300 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 lg:py-28 bg-hero relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-teal-400/5 rounded-full blur-[80px]" />
        </div>
        <div className="relative container mx-auto px-4 lg:px-8 text-center">
          <div ref={ctaRef} className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary-foreground mb-5 reveal-blur">
              Ready to Transform Your Clinic?
            </h2>
            <p className="text-lg text-navy-300 mb-10 max-w-2xl mx-auto reveal-fade-up delay-100">
              Join thousands of clinics already using Kaagazy to deliver faster, smarter, and more connected care.
            </p>
            <p className="text-sm text-navy-400 mb-6 reveal-fade-up delay-100">
              Setup takes less than 30 minutes. No hardware required. Works on any device with a browser.
            </p>
            <div className="flex flex-wrap justify-center gap-4 reveal-fade-up delay-200">
              <Link href="/contact">
                <Button size="lg" className="bg-teal-500 text-navy-900 hover:bg-teal-400 font-semibold px-8 h-12 text-base gap-2">
                  <Phone size={18} />
                  Contact Sales
                </Button>
              </Link>
              <Link href="/ai-scribe">
                <Button size="lg" variant="outline" className="border-navy-500 text-black-200 hover:bg-navy-800 hover:text-white px-8 h-12 text-base gap-2">
                  Explore AI Scribe
                  <ChevronRight size={18} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
