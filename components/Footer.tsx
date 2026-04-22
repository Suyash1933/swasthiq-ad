"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Linkedin,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
} from "lucide-react";

const footerLinks = {
  ecosystem: [
    { name: "All Products", path: "/products" },
    { name: "Kaagazy EMR", path: "/kaagazy" },
    { name: "AI Scribe", path: "/ai-scribe" },
  ],
  company: [
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
    {
      name: "Careers",
      path: "https://www.linkedin.com/company/swasthiq/jobs/",
      external: true,
    },
  ],
  // resources: [
  //   { name: "Documentation", path: "#" },
  //   { name: "Privacy Policy", path: "#" },
  //   { name: "Terms of Service", path: "#" },
  // ],
};

const socialLinks = [
  {
    icon: Linkedin,
    url: "https://www.linkedin.com/company/swasthiq/",
    label: "SwasthiQ on LinkedIn",
  },
  {
    icon: Instagram,
    url: "https://www.instagram.com/swasthiq_",
    label: "SwasthiQ on Instagram",
  },
  {
    icon: Facebook,
    url: "https://www.facebook.com/swasthiq",
    label: "SwasthiQ on Facebook",
  },
  {
    icon: Twitter,
    url: "https://x.com/swasthiq",
    label: "SwasthiQ on X (Twitter)",
  },
  {
    icon: Youtube,
    url: "https://youtube.com/@theswasthiq",
    label: "SwasthiQ on YouTube",
  },
];

export const Footer = () => {
  return (
    <footer
      className="bg-navy-900 text-navy-200"
      aria-label="SwasthiQ site footer"
    >
      <div className="container mx-auto px-4 lg:px-8">
        {/* Main footer content */}
        <div className="py-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-10 gap-x-8">
          {/* Brand - spans 5 cols on desktop */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-block"
              aria-label="SwasthiQ Home"
            >
              <Image
                src="/swasthiq-full-logo.png"
                alt="SwasthiQ - AI-Powered Healthcare Platform"
                width={500}
                height={400}
                className="h-14 sm:h-16 lg:h-20 w-auto"
              />
            </Link>
            <p className="text-base font-medium text-teal-400 mt-3 mb-1.5">
              Think Care. Think SwasthiQ.
            </p>
            <p className="text-navy-300 text-sm leading-relaxed max-w-md">
              SwasthiQ is India&apos;s AI-powered clinic management platform -
              combining Kaagazy EMR, AI Scribe, and digital health
              infrastructure to help 1.1M+ private clinics go paperless and
              deliver connected, ABDM-compliant care at scale.
            </p>
          </div>

          {/* Ecosystem - spans 2 cols */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-semibold text-primary-foreground mb-3">
              Ecosystem
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.ecosystem.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.path}
                    className="text-sm text-navy-300 hover:text-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company - spans 2 cols */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-semibold text-primary-foreground mb-3">
              Company
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  {link.external ? (
                    <a
                      href={link.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-navy-300 hover:text-accent transition-colors"
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      href={link.path}
                      className="text-sm text-navy-300 hover:text-accent transition-colors"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          {/* <div className="lg:col-span-2">
            <h3 className="font-display font-semibold text-primary-foreground mb-3">
              Resources
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.path}
                    className="text-sm text-navy-300 hover:text-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div> */}

          {/* Get in Touch - spans 3 cols */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-semibold text-primary-foreground mb-3">
              Get in Touch
            </h3>
            <a
              href="mailto:connect@swasthiq.in"
              className="inline-flex items-center gap-2 text-sm text-navy-300 hover:text-accent transition-colors"
              aria-label="Email SwasthiQ at connect@swasthiq.in"
            >
              <Mail size={15} className="text-accent" aria-hidden="true" />
              connect@swasthiq.in
            </a>
            <div className="flex items-center gap-2.5 mt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 sm:w-9 sm:h-9 rounded-lg bg-navy-800 flex items-center justify-center text-navy-300 hover:text-accent hover:bg-navy-700 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-5 border-t border-navy-700 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-sm text-navy-400">
            © {new Date().getFullYear()} SwasthiQ. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
