import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SectionTitle from "@/components/ui/SectionTitle";
import TeamSection from "@/components/sections/TeamSection";
import CTABannerSection from "@/components/sections/CTABannerSection";
import { transformation } from "@/lib/constants";
import { Check, X, Target, Eye, Zap } from "lucide-react";

export const metadata = {
  title: "About AGI Solution — Our Story, Team & Mission",
  description:
    "Learn about AGI Solution — the AI-first company built by engineers obsessed with results. Meet our team, understand our mission, and see how we build.",
};

const values = [
  {
    icon: Target,
    title: "Results Over Demos",
    desc: "We don't build prototypes that impress in slides. We build systems that work in production and deliver measurable business outcomes.",
  },
  {
    icon: Zap,
    title: "Speed Without Shortcuts",
    desc: "Our 2-week prototype framework isn't rushed — it's refined. We move fast because we have strong foundations, not because we cut corners.",
  },
  {
    icon: Eye,
    title: "Radical Transparency",
    desc: "You always know what we're building, why, and how. Weekly demos, open communication, and honest timelines — every time.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-[var(--bg-primary)] overflow-hidden">
        <div className="dot-grid absolute inset-0 opacity-30" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-600/10 blur-3xl rounded-full pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-sm font-medium text-blue-400 mb-6">
            Our Story
          </span>
          <h1 className="font-[var(--font-jakarta)] text-5xl md:text-6xl font-extrabold text-[var(--text-primary)] leading-tight mb-6">
            We Build the <span className="gradient-text">AI</span> That{" "}
            Powers Real Businesses
          </h1>
          <p className="text-lg text-[var(--text-secondary)] leading-relaxed max-w-2xl mx-auto">
            AGI Solution was founded on one belief: most AI companies build for
            demos. We build for production. Every AI system we create is
            engineered to work in the real world, at scale, from day one.
          </p>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="section-padding bg-[var(--bg-secondary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass-card rounded-2xl p-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center mb-5">
                <Target size={22} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold font-[var(--font-jakarta)] text-[var(--text-primary)] mb-3">
                Our Mission
              </h2>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                To make enterprise-grade AI accessible to every business —
                building intelligent systems that automate complexity, accelerate
                growth, and create durable competitive advantages.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center mb-5">
                <Eye size={22} className="text-white" />
              </div>
              <h2 className="text-2xl font-bold font-[var(--font-jakarta)] text-[var(--text-primary)] mb-3">
                Our Vision
              </h2>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                A world where every business — regardless of size — has access
                to AI infrastructure that rivals the capabilities of tech giants.
                We&apos;re building that future, one intelligent system at a time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-[var(--bg-primary)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            label="Our Values"
            title="What We "
            highlight="Stand For"
            subtitle="The principles that drive every decision we make."
          />
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="glass-card rounded-2xl p-7 hover-lift">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center mb-5">
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="text-lg font-bold font-[var(--font-jakarta)] text-[var(--text-primary)] mb-3">
                    {v.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <TeamSection />
      <CTABannerSection />
      <Footer />
    </main>
  );
}
