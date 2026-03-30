import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CaseStudiesSection from "@/components/sections/CaseStudiesSection";
import CTABannerSection from "@/components/sections/CTABannerSection";

export const metadata = {
  title: "Case Studies — AGI Solution",
  description:
    "See how AGI Solution has helped businesses build AI-powered web apps, automation systems, and custom AI agents that deliver real results.",
};

export default function CaseStudiesPage() {
  return (
    <main>
      <Header />
      <section className="relative pt-32 pb-12 bg-[var(--bg-primary)] overflow-hidden">
        <div className="dot-grid absolute inset-0 opacity-30" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/10 blur-3xl rounded-full pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-sm font-medium text-blue-400 mb-6">
            Real Results
          </span>
          <h1 className="font-[var(--font-jakarta)] text-5xl md:text-6xl font-extrabold text-[var(--text-primary)] leading-tight mb-6">
            Our <span className="gradient-text">Case Studies</span>
          </h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
            Real client challenges. Real AI solutions. Real business outcomes.
            Content coming soon — we&apos;re documenting our best projects.
          </p>
        </div>
      </section>
      <CaseStudiesSection />
      <CTABannerSection />
      <Footer />
    </main>
  );
}
