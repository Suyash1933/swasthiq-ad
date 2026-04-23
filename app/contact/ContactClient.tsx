"use client";

import { useState, useCallback } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Layout } from "@/components/Layout";
import { Mail, Send, Linkedin, Instagram, Facebook, Twitter, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { z } from "zod";

const contactSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, "First name is required")
    .max(50, "First name must be less than 50 characters")
    .regex(/^[a-zA-Z\s\-']+$/, "First name contains invalid characters"),
  lastName: z
    .string()
    .trim()
    .min(1, "Last name is required")
    .max(50, "Last name must be less than 50 characters")
    .regex(/^[a-zA-Z\s\-']+$/, "Last name contains invalid characters"),
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Please enter a valid email address")
    .max(100, "Email must be less than 100 characters"),
  phone: z
    .string()
    .trim()
    .max(20, "Phone number must be less than 20 characters")
    .regex(/^[\d\s\+\-\(\)]*$/, "Phone number contains invalid characters")
    .optional()
    .or(z.literal("")),
  clinicName: z
    .string()
    .trim()
    .max(100, "Clinic name must be less than 100 characters")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must be less than 1000 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const socialLinks = [
  { icon: Linkedin, url: "https://www.linkedin.com/company/swasthiq/", label: "LinkedIn" },
  { icon: Instagram, url: "https://www.instagram.com/swasthiq_", label: "Instagram" },
  { icon: Facebook, url: "https://www.facebook.com/swasthiq", label: "Facebook" },
  { icon: Twitter, url: "https://x.com/swasthiq", label: "X (Twitter)" },
  { icon: Youtube, url: "https://youtube.com/@theswasthiq", label: "YouTube" },
];

export function ContactClient() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    clinicName: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});

  const gridRef = useScrollReveal();

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  // Clear errors on focus instead of every keystroke - avoids double setState
  const handleFocus = useCallback((e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = e.target.name as keyof ContactFormData;
    setErrors((prev) => prev[name] ? { ...prev, [name]: undefined } : prev);
  }, []);

  const validateForm = (): boolean => {
    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof ContactFormData, string>> = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof ContactFormData;
        if (!fieldErrors[field]) fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return false;
    }
    setErrors({});
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const res = await fetch("https://formspree.io/f/xbdpbqay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone,
          clinic: formData.clinicName,
          message: formData.message,
        }),
      });

      if (!res.ok) throw new Error("Failed");

      setSubmitStatus("success");
      setFormData({ firstName: "", lastName: "", email: "", phone: "", clinicName: "", message: "" });
      setErrors({});
    } catch {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-8 pb-12 lg:pt-20 lg:pb-32 bg-hero relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-teal-400/5 rounded-full blur-3xl" />
        </div>
        <div className="relative container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <span
              className="inline-block px-4 py-1.5 rounded-full bg-glass border border-teal-400/20 text-teal-300 text-sm font-medium mb-6 animate-fade-in-up"
            >
              Contact Us
            </span>
            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6 animate-fade-in-up [animation-delay:100ms]"
            >
              Contact SwasthiQ - Request a Demo or Get in Touch
            </h1>
            <p
              className="text-lg text-navy-300 max-w-2xl mx-auto animate-fade-in-up [animation-delay:200ms]"
            >
              Have questions about SwasthiQ or want to see a demo? Fill out the form below and our team will get back to you within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-12 lg:py-32 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div ref={gridRef} className="grid lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Form */}
            <div className="reveal-fade-left">
              <h2 className="text-3xl font-display font-bold text-foreground mb-8">
                Request a Demo
              </h2>
              <p className="text-muted-foreground mb-6">Fill out the form below and our team will schedule a personalized walkthrough of Kaagazy EMR and AI Scribe for your clinic. Most demos take 15-20 minutes and we typically respond within 24 hours.</p>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                    onFocus={handleFocus}
                      placeholder="Pooja"
                      maxLength={50}
                      className={errors.firstName ? "border-destructive" : ""}
                      aria-invalid={!!errors.firstName}
                      aria-describedby={errors.firstName ? "firstName-error" : undefined}
                    />
                    {errors.firstName && (
                      <p id="firstName-error" className="text-sm text-destructive">{errors.firstName}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                    onFocus={handleFocus}
                      placeholder="Sharma"
                      maxLength={50}
                      className={errors.lastName ? "border-destructive" : ""}
                      aria-invalid={!!errors.lastName}
                      aria-describedby={errors.lastName ? "lastName-error" : undefined}
                    />
                    {errors.lastName && (
                      <p id="lastName-error" className="text-sm text-destructive">{errors.lastName}</p>
                    )}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    placeholder="Pooja@example.com"
                    maxLength={100}
                    className={errors.email ? "border-destructive" : ""}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {errors.email && (
                    <p id="email-error" className="text-sm text-destructive">{errors.email}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    placeholder="+91 98765 43210"
                    maxLength={20}
                    className={errors.phone ? "border-destructive" : ""}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                  />
                  {errors.phone && (
                    <p id="phone-error" className="text-sm text-destructive">{errors.phone}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="clinicName">Clinic/Hospital Name</Label>
                  <Input
                    id="clinicName"
                    name="clinicName"
                    value={formData.clinicName}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    placeholder="Your Clinic Name"
                    maxLength={100}
                    className={errors.clinicName ? "border-destructive" : ""}
                    aria-invalid={!!errors.clinicName}
                    aria-describedby={errors.clinicName ? "clinicName-error" : undefined}
                  />
                  {errors.clinicName && (
                    <p id="clinicName-error" className="text-sm text-destructive">{errors.clinicName}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    placeholder="Tell us about your needs..."
                    rows={5}
                    maxLength={1000}
                    className={errors.message ? "border-destructive" : ""}
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                  />
                  {errors.message && (
                    <p id="message-error" className="text-sm text-destructive">{errors.message}</p>
                  )}
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      Send Message
                    </>
                  )}
                </Button>

                <div className="mt-8 pt-6 border-t border-border">
                  <h3 className="font-semibold text-foreground mb-3">What Happens After You Submit?</h3>
                  <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
                    <li>Our team reviews your request within 24 hours</li>
                    <li>We schedule a personalized 15-minute demo call</li>
                    <li>You get a hands-on walkthrough of Kaagazy EMR and AI Scribe</li>
                    <li>We help you set up your clinic account in under 30 minutes</li>
                  </ol>
                </div>

                {submitStatus === "success" && (
                  <p className="text-sm text-green-600 dark:text-green-400 text-center">
                    ✅ Message sent! We&apos;ll get back to you within 24 hours.
                  </p>
                )}
                {submitStatus === "error" && (
                  <p className="text-sm text-destructive text-center">
                    ❌ Something went wrong. Please try again or email us at{" "}
                    <a href="mailto:connect@swasthiq.in" className="underline">
                      connect@swasthiq.in
                    </a>
                  </p>
                )}
              </form>
            </div>

            {/* Contact Info */}
            <div className="reveal-fade-right">
              <h2 className="text-3xl font-display font-bold text-foreground mb-8">
                Get in Touch
              </h2>
              <p className="text-muted-foreground mb-6">Whether you have questions about our products, need technical support, or want to explore partnership opportunities, we are here to help. Reach out through any of the channels below.</p>
              <div className="space-y-8">
                <div className="bg-card rounded-2xl border border-border p-4 sm:p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                      <Mail className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Email</h3>
                      <a href="mailto:connect@swasthiq.in" className="text-muted-foreground hover:text-accent transition-colors">
                        connect@swasthiq.in
                      </a>
                    </div>
                  </div>
                </div>

                <div className="bg-card rounded-2xl border border-border p-4 sm:p-6">
                  <h3 className="font-semibold text-foreground mb-4">Connect With Us</h3>
                  <div className="flex items-center gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.label}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors"
                        aria-label={social.label}
                      >
                        <social.icon size={20} />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="bg-card rounded-2xl border border-border p-4 sm:p-6">
                  <h3 className="font-semibold text-foreground mb-2">Founders</h3>
                  <p className="text-muted-foreground text-sm mb-3">Reach out directly to our founding team for strategic partnerships or enterprise inquiries.</p>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Siddharth Sharma</span>
                      <a href="mailto:sid@swasthiq.in" className="text-accent hover:underline">
                        sid@swasthiq.in
                      </a>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Yagya Mittal</span>
                      <a href="mailto:yagya@swasthiq.in" className="text-accent hover:underline">
                        yagya@swasthiq.in
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
