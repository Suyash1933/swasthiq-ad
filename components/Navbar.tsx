"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "HOME", path: "/" },
  { name: "ECOSYSTEM", path: "/products" },
  { name: "ABOUT US", path: "/about" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = useCallback(() => setIsOpen((prev) => !prev), []);
  const closeMenu = useCallback(() => setIsOpen(false), []);

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-border/30"
      aria-label="Main site navigation"
    >
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo - next/image for performance */}
          <Link
            href="/"
            className="flex items-center"
            aria-label="SwasthiQ - Go to homepage"
          >
            <Image
              src="/swasthiq-full-logo.png"
              alt="SwasthiQ - India's Connected Healthcare Ecosystem"
              width={160}
              height={80}
              priority
              className="h-14 sm:h-16 lg:h-20 w-auto"
            />
          </Link>

          {/* Desktop Navigation - Centered */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                aria-current={isActive(link.path) ? "page" : undefined}
                className={`text-xs font-semibold tracking-widest transition-colors duration-200 pb-1 ${
                  isActive(link.path)
                    ? "text-navy-700 border-b-2 border-navy-700"
                    : "text-muted-foreground hover:text-navy-700"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center">
            <Link href="/contact" aria-label="Book a free demo of SwasthiQ">
              <Button
                size="sm"
                className="bg-accent hover:bg-accent/90 text-white font-semibold text-xs tracking-widest px-6 py-2 rounded-full"
              >
                REQUEST DEMO
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-3 rounded-lg hover:bg-secondary transition-colors"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? (
              <X size={24} aria-hidden="true" />
            ) : (
              <Menu size={24} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, maxHeight: 0 }}
            animate={{ opacity: 1, maxHeight: 400 }}
            exit={{ opacity: 0, maxHeight: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="lg:hidden bg-white border-b border-border overflow-hidden"
          >
            <div className="container mx-auto px-6 py-4 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  onClick={closeMenu}
                  aria-current={isActive(link.path) ? "page" : undefined}
                  className={`block px-4 py-3 rounded-lg text-xs font-semibold tracking-widest transition-colors ${
                    isActive(link.path)
                      ? "text-navy-700 bg-accent/10"
                      : "text-muted-foreground hover:text-navy-700 hover:bg-secondary"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-border mt-4">
                <Link
                  href="/contact"
                  onClick={closeMenu}
                  aria-label="Book a free demo of SwasthiQ"
                >
                  <Button className="w-full bg-accent hover:bg-accent/90 text-white font-semibold text-xs tracking-widest rounded-full">
                    REQUEST DEMO
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
