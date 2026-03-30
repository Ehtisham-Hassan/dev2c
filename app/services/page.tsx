import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ServicesSection from "@/components/sections/ServicesSection";
import TransformationSection from "@/components/sections/TransformationSection";
import TechStackSection from "@/components/sections/TechStackSection";
import CTABannerSection from "@/components/sections/CTABannerSection";

export const metadata = {
  title: "Services — AGI Solution | AI Web Dev, Automation & AI Agents",
  description:
    "Explore AGI Solution's core services: AI-Powered Web Development, Intelligent Automation Systems, and Custom AI Agents — all built for production at scale.",
};

export default function ServicesPage() {
  return (
    <main>
      <Header />
      <section className="relative pt-32 pb-12 bg-[var(--bg-primary)] overflow-hidden">
        <div className="dot-grid absolute inset-0 opacity-30" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/10 blur-3xl rounded-full pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-sm font-medium text-blue-400 mb-6">
            What We Offer
          </span>
          <h1 className="font-[var(--font-jakarta)] text-5xl md:text-6xl font-extrabold text-[var(--text-primary)] leading-tight mb-6">
            AI Services Built for{" "}
            <span className="gradient-text">Production</span>
          </h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
            Three core offerings. One singular goal: make your business smarter,
            faster, and more scalable with the power of AI.
          </p>
        </div>
      </section>
      <ServicesSection />
      <TransformationSection />
      <TechStackSection />
      <CTABannerSection />
      <Footer />
    </main>
  );
}
