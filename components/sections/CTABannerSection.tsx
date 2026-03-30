import { ArrowRight, Calendar } from "lucide-react";
import Link from "next/link";

export default function CTABannerSection() {
  return (
    <section id="cta" className="section-padding relative overflow-hidden bg-[var(--bg-primary)]">
      {/* Subtle background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-[var(--text-secondary)]/5 blur-3xl" />
      </div>
      <div className="dot-grid absolute inset-0 opacity-20" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] text-sm font-medium text-[var(--text-secondary)] mb-6">
          <span className="w-2 h-2 rounded-full bg-[var(--text-primary)] animate-pulse" />
          Let&apos;s build together
        </span>

        {/* Headline */}
        <h2 className="font-[var(--font-jakarta)] text-4xl md:text-5xl lg:text-6xl font-extrabold text-[var(--text-primary)] leading-tight mb-6">
          Ready to Build Something{" "}
          <span className="text-[var(--text-secondary)]">Intelligent?</span>
        </h2>

        {/* Subtext */}
        <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto mb-10 leading-relaxed">
          Join the companies building smarter with AGI Solution. Get your first
          working AI prototype in as little as 2 weeks — no fluff, just results.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-[var(--bg-primary)] rounded-full bg-[var(--text-primary)] hover:opacity-90 hover:scale-105 transition-all duration-300"
          >
            Schedule a Free Discovery Call
            <ArrowRight size={18} />
          </Link>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold rounded-full border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--text-primary)] transition-all duration-300"
          >
            <Calendar size={18} />
            See Our Work First
          </Link>
        </div>

        {/* Trust line */}
        <p className="mt-8 text-sm text-[var(--text-secondary)]">
          🔒 No commitment required • Free 30-min strategy call • Cancel anytime
        </p>
      </div>
    </section>
  );
}
