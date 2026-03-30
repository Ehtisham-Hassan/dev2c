import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogPreviewSection from "@/components/sections/BlogPreviewSection";
import CTABannerSection from "@/components/sections/CTABannerSection";

export const metadata = {
  title: "Blog — AGI Solution | AI, Automation & Web Dev Insights",
  description:
    "Read the AGI Solution blog for in-depth articles on AI development, automation strategies, and modern web development with Next.js.",
};

export default function BlogPage() {
  return (
    <main>
      <Header />
      <section className="relative pt-32 pb-12 bg-[var(--bg-primary)] overflow-hidden">
        <div className="dot-grid absolute inset-0 opacity-30" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/10 blur-3xl rounded-full pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-sm font-medium text-blue-400 mb-6">
            Insights
          </span>
          <h1 className="font-[var(--font-jakarta)] text-5xl md:text-6xl font-extrabold text-[var(--text-primary)] leading-tight mb-6">
            The <span className="gradient-text">AGI Blog</span>
          </h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed">
            Deep dives into AI, automation, and modern web development. Written
            by engineers, for builders.
          </p>
        </div>
      </section>
      <BlogPreviewSection />
      <CTABannerSection />
      <Footer />
    </main>
  );
}
