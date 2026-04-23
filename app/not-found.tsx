import Link from "next/link";
import { Layout } from "@/components/Layout";

export default function NotFound() {
  return (
    <Layout>
      <section className="flex min-h-[70vh] items-center justify-center bg-hero">
        <div className="mx-auto max-w-2xl px-6 py-24 text-center">
          <p className="text-6xl font-bold text-primary">404</p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Sorry, the page you are looking for does not exist or may have been moved.
            Let us help you find what you need.
          </p>
          <p className="text-muted-foreground mb-2">Here are some popular pages that might help:</p>
          <ul className="mt-4 mb-6 text-sm text-muted-foreground space-y-2 text-left max-w-md mx-auto">
            <li><strong className="text-white">Home</strong> — Explore our AI-powered EMR platform</li>
            <li><strong className="text-white">Products</strong> — See all SwasthiQ healthcare products</li>
            <li><strong className="text-white">Contact</strong> — Get in touch or book a free demo</li>
          </ul>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/"
              className="inline-flex items-center rounded-md bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 transition-colors"
            >
              Go to Home
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center rounded-md border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              View Products
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-md border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
