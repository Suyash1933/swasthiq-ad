"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const faqs = [
  {
    question: "What is SwasthiQ?",
    answer:
      "SwasthiQ is India's connected healthcare ecosystem - an AI-powered clinic management platform that combines Kaagazy EMR, AI Scribe, and digital health infrastructure to help private clinics go paperless, reduce documentation time by 50%, and deliver ABDM-compliant care at scale.",
  },
  {
    question: "What is Kaagazy EMR?",
    answer:
      "Kaagazy is India's fastest AI-powered EMR (Electronic Medical Records) and clinic management software. It allows doctors to complete OPD documentation, generate digital prescriptions, and manage clinic billing in under 90 seconds - fully ABDM and FHIR compliant.",
  },
  {
    question: "Is SwasthiQ ABDM compliant?",
    answer:
      "Yes. SwasthiQ and Kaagazy EMR are built natively for Indian healthcare standards with full ABDM (Ayushman Bharat Digital Mission) and FHIR compliance. This ensures patient data is interoperable across India's national health stack - including ABHA ID linking, PHR linking, and Health Records sharing.",
  },
  {
    question: "How does the AI Scribe work?",
    answer:
      "SwasthiQ's AI Scribe uses advanced voice recognition to record doctor-patient consultations in Hindi, English, or regional Indian languages. It automatically transcribes the conversation and generates structured SOAP notes, prescriptions, and clinical summaries - no typing required, saving 2-3 hours of documentation per day.",
  },
  {
    question: "How quickly can I set up SwasthiQ for my clinic?",
    answer:
      "Most clinics are fully set up and running on SwasthiQ in under 30 minutes. Our onboarding team provides dedicated support and training to ensure a smooth transition from paper-based or legacy systems. No hardware installation required - it's fully cloud-based.",
  },
  {
    question: "What types of clinics can use SwasthiQ?",
    answer:
      "SwasthiQ is designed for India's 1.1 million+ private clinics - including general practitioners, specialists, multi-specialty clinics, and polyclinics. The platform adapts to any specialty with customizable OPD templates, prescription formats, and billing workflows.",
  },
  {
    question: "Does SwasthiQ support digital prescriptions?",
    answer:
      "Yes. Kaagazy EMR by SwasthiQ generates legally valid digital prescriptions instantly. Prescriptions can be sent directly to patients via WhatsApp or SMS, and are automatically stored in the patient's longitudinal health record for future reference.",
  },
  {
    question: "How can I book a demo of SwasthiQ?",
    answer:
      "You can book a free, personalized demo by visiting our Contact page or clicking the 'Book a Demo' button above. Our team will schedule a walkthrough of Kaagazy EMR and AI Scribe tailored to your clinic's specific needs - at a time that works for you.",
  },
];

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const headerRef = useScrollReveal();
  const accordionRef = useScrollReveal({ threshold: 0.05 });

  const toggle = useCallback((index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  }, []);

  return (
    <section
      className="py-12 lg:py-32 bg-navy-50"
      aria-label="Frequently Asked Questions about SwasthiQ"
    >
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4 reveal-fade-up">
            Got Questions?
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4 reveal-blur delay-100">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground reveal-fade-up delay-200">
            Everything you need to know about SwasthiQ, Kaagazy EMR, and AI
            Scribe.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div ref={accordionRef} className="max-w-3xl mx-auto reveal-fade-up">
          <dl className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl border border-border overflow-hidden hover:border-accent/30 transition-colors"
              >
                <dt>
                  <button
                    onClick={() => toggle(index)}
                    className="w-full flex items-center justify-between px-6 py-5 text-left"
                    aria-expanded={openIndex === index}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span className="font-display font-semibold text-foreground pr-4">
                      {faq.question}
                    </span>
                    <motion.div
                      animate={{ rotate: openIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex-shrink-0"
                      aria-hidden="true"
                    >
                      <ChevronDown
                        size={20}
                        className={
                          openIndex === index
                            ? "text-accent"
                            : "text-muted-foreground"
                        }
                      />
                    </motion.div>
                  </button>
                </dt>
                <AnimatePresence initial={false}>
                  {openIndex === index && (
                    <motion.dd
                      id={`faq-answer-${index}`}
                      initial={{ maxHeight: 0, opacity: 0 }}
                      animate={{ maxHeight: 300, opacity: 1 }}
                      exit={{ maxHeight: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-muted-foreground leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.dd>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </dl>
        </div>

        {/* CTA below FAQ */}
        <div className="text-center mt-12 reveal-fade-up delay-200">
          <p className="text-muted-foreground mb-4">
            Still have questions? We&apos;re happy to help.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-accent text-accent-foreground font-semibold text-sm hover:bg-accent/90 transition-colors"
          >
            Talk to Our Team
          </Link>
        </div>
      </div>
    </section>
  );
};
