"use client";

import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";
import {
  Target, Lightbulb, Users, Shield, Sparkles,
  ArrowRight, Mail, Linkedin, Quote
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const values = [
  {
    icon: Users,
    title: "User Obsession",
    description: "Every design, feature, and decision begins with patient and doctor workflows.",
  },
  {
    icon: Shield,
    title: "Trust & Privacy",
    description: "Health data is treated with the highest level of care, security, and transparency.",
  },
  {
    icon: Sparkles,
    title: "Clarity Over Complexity",
    description: "Healthcare software should simplify tasks. We prioritize clean workflows and intuitive experiences.",
  },
];

const timeline = [
  {
    year: "2025",
    title: "SwasthiQ Founded",
    description: "Started with a vision to connect fragmented healthcare in India.",
  },
  {
    year: "Mar 2026",
    title: "Kaagazy Launch & AI Scribe",
    description: "Released the fastest charting engine for Indian OPDs with integrated voice-first documentation.",
  },
  {
    year: "Future",
    title: "Healthcare Rails",
    description: "Becoming the infrastructure that powers Indian healthcare.",
  },
];

const founders = [
  {
    name: "Siddharth Sharma",
    role: "Co-Founder",
    location: "New Delhi, India",
    linkedin: "https://www.linkedin.com/in/siddharthsharma07",
    email: "sid@swasthiq.in",
    bio: "Siddharth leads product and technology at SwasthiQ. With a background in software engineering at Amazon and Kotak Mahindra Bank, he brings deep technical expertise in building scalable systems.",
    experience: [
      { company: "Amazon", role: "Software Development Engineer" },
      { company: "Kotak Mahindra Bank", role: "Software Engineer" },
    ],
    quote: "SwasthiQ's vision is to simplify preventive care, unify fragmented health records, and bring intelligent coordination across patients, clinics, labs, and insurers.",
  },
  {
    name: "Yagya Mittal",
    role: "Co-Founder",
    location: "Dehradun, India",
    linkedin: "https://www.linkedin.com/in/yagyamittal",
    email: "yagya@swasthiq.in",
    bio: "Yagya brings vision, people, and execution together at SwasthiQ. His personal experience with family health challenges shaped his dedication to building connected healthcare.",
    experience: [
      { company: "UK Stage", role: "Team Lead" },
      { company: "Muzi Connect", role: "Community Builder" },
    ],
    quote: "Healthcare should be transparent, connected, and in the control of the individual. No one should have to wait for a symptom or a crisis to understand their own body.",
  },
];

export function AboutClient() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-12 pb-20 lg:pt-20 lg:pb-32 bg-hero relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-teal-400/5 rounded-full blur-3xl" />
        </div>
        <div className="relative container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-block px-4 py-1.5 rounded-full bg-glass border border-teal-400/20 text-teal-300 text-sm font-medium mb-6"
            >
              About SwasthiQ
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6"
            >
              About SwasthiQ - India&apos;s Connected Healthcare Company
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-navy-300 max-w-2xl mx-auto"
            >
              SwasthiQ is a health intelligence company focused on building a connected
              and continuous care ecosystem for India.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 lg:py-32 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                Born from a Simple Observation
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  India does not lack doctors, tests, or clinics. It lacks a connected ecosystem.
                  Patients carry fragmented records. Clinics work with outdated or siloed systems.
                  Labs and insurers operate in isolation. Care becomes reactive and episodic.
                </p>
                <p>
                  SwasthiQ was created to change this. Our products are designed to bring clarity
                  to patients, speed to clinics, integration to labs and insurers, and intelligence
                  to the entire ecosystem.
                </p>
                <p>
                  We are an organization committed to building products, data infrastructure, and
                  AI systems designed to simplify how healthcare information flows and how care is delivered.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="space-y-6">
                <div className="bg-card rounded-2xl border border-border p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                      <Target className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-xl font-display font-semibold text-foreground">Vision</h3>
                  </div>
                  <p className="text-muted-foreground">
                    To become the multi-sided healthcare rails of India, creating the underlying
                    intelligence and infrastructure that connect clinics, consumers, labs, insurers,
                    and employers.
                  </p>
                </div>
                <div className="bg-card rounded-2xl border border-border p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                      <Lightbulb className="w-6 h-6 text-accent" />
                    </div>
                    <h3 className="text-xl font-display font-semibold text-foreground">Mission</h3>
                  </div>
                  <p className="text-muted-foreground">
                    To make healthcare continuous, clear, and connected for every family and
                    every clinic in India by transforming scattered information into actionable
                    insights and intelligent workflows.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 lg:py-32 bg-navy-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4"
            >
              Our Values
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground"
            >
              What We Stand For
            </motion.h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8"
              >
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-display font-semibold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 lg:py-32 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4"
            >
              Our Journey
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground"
            >
              Building the Future
            </motion.h2>
          </div>
          <div className="max-w-3xl mx-auto">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6 mb-8 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-bold text-sm">
                    {item.year.substring(0, 2)}
                  </div>
                  {index < timeline.length - 1 && (
                    <div className="w-0.5 h-full bg-border mt-2" />
                  )}
                </div>
                <div className="flex-1 pb-8">
                  <span className="text-sm text-accent font-medium">{item.year}</span>
                  <h3 className="text-lg font-display font-semibold text-foreground mt-1 mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-20 lg:py-32 bg-navy-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4"
            >
              Our Leadership
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4"
            >
              Meet the Founders
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg text-muted-foreground"
            >
              Driven by personal experiences and a shared vision to build the healthcare
              future India deserves.
            </motion.p>
          </div>
          <div className="grid lg:grid-cols-2 gap-8">
            {founders.map((founder, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-2xl border border-border p-8"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent/20 to-navy-100 flex items-center justify-center text-2xl font-display font-bold text-accent/50">
                    {founder.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-display font-bold text-foreground">{founder.name}</h3>
                    <p className="text-accent font-medium">{founder.role}</p>
                    <p className="text-sm text-muted-foreground">{founder.location}</p>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 leading-relaxed">{founder.bio}</p>
                <div className="bg-navy-50 rounded-xl p-4 mb-4 relative">
                  <Quote className="absolute top-3 left-3 w-5 h-5 text-accent/20" />
                  <p className="text-foreground text-sm italic pl-6">&ldquo;{founder.quote}&rdquo;</p>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {founder.experience.map((exp, expIndex) => (
                    <span key={expIndex} className="px-3 py-1 rounded-lg bg-secondary text-xs text-secondary-foreground">
                      {exp.company}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={founder.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent/10 text-accent text-sm hover:bg-accent/20 transition-colors"
                  >
                    <Linkedin size={14} />
                    LinkedIn
                  </a>
                  <a
                    href={`mailto:${founder.email}`}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground text-sm hover:bg-secondary/80 transition-colors"
                  >
                    <Mail size={14} />
                    Email
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-32 bg-hero relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
        </div>
        <div className="relative container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-6"
            >
              Ready to Transform Your Practice?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-navy-300 mb-8"
            >
              Have questions about SwasthiQ or want to partner with us?
              We&apos;d love to hear from you.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <Link href="/contact">
                <Button size="lg" className="bg-teal-500 text-navy-900 hover:bg-teal-400 font-semibold gap-2">
                  <Mail size={18} />
                  Contact Us
                </Button>
              </Link>
              <Link href="/products">
                <Button size="lg" variant="outline" className="border-navy-500 text-navy-200 hover:bg-navy-700">
                  Explore Our Products
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
