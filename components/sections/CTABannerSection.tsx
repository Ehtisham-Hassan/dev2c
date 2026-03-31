import { ArrowRight, Calendar } from "lucide-react";
import Link from "next/link";

export default function CTABannerSection() {
  return (
    <section id="cta" className="section-padding bg-[var(--bg-primary)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Headline */}
        <h2 className="font-[var(--font-jakarta)] text-4xl md:text-5xl lg:text-6xl font-extrabold text-[var(--text-primary)] leading-tight mb-6">
          Ready to Build Something{" "}
          <span className="text-[var(--text-secondary)]">Intelligent?</span>
        </h2>

        {/* Subtext */}
        <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto mb-10 leading-relaxed">
          Get a free 30-minute discovery call. We&apos;ll map out how AI can
          transform your business — no strings attached.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-[var(--bg-primary)] rounded-full bg-[var(--text-primary)] hover:opacity-90 transition-opacity duration-200"
          >
            Schedule a Discovery Call
            <ArrowRight size={18} />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold rounded-full border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--text-primary)] transition-colors duration-200"
          >
            <Calendar size={18} />
            Explore Our Services
          </Link>
        </div>

        {/* Trust line */}
        <p className="mt-8 text-sm text-[var(--text-secondary)]">
          No commitment required &middot; Free strategy call &middot; Results in weeks, not months
        </p>
      </div>
    </section>
  );
}
