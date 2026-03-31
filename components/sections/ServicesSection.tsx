"use client";

import { useState } from "react";
import { Globe, Zap, Bot, ArrowRight, Check } from "lucide-react";
import { services } from "@/lib/constants";
import SectionTitle from "@/components/ui/SectionTitle";
import Button from "@/components/ui/Button";

const iconMap: Record<string, React.ElementType> = {
  Globe,
  Zap,
  Bot,
};

export default function ServicesSection() {
  const [active, setActive] = useState(0);
  const current = services[active];
  const Icon = iconMap[current.icon];

  return (
    <section id="services" className="section-padding bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="What We Build"
          title="AI Services That "
          highlight="Deliver Results"
          subtitle="Three core offerings, one singular goal — make your business smarter, faster, and more scalable with AI."
        />

        <div className="mt-10 grid lg:grid-cols-5 gap-5 min-h-[420px]">
          {/* Left Tab Rail */}
          <div className="lg:col-span-2 flex flex-row lg:flex-col gap-3">
            {services.map((svc, i) => {
              const SvcIcon = iconMap[svc.icon];
              return (
                <button
                  key={svc.id}
                  onClick={() => setActive(i)}
                  className={`flex items-center gap-4 p-4 rounded-2xl text-left transition-all duration-300 w-full border ${
                    active === i
                      ? "border-[var(--accent-blue)] bg-[var(--bg-card)] shadow-[0_0_30px_var(--glow-blue)]"
                      : "border-[var(--border)] bg-transparent hover:bg-[var(--bg-card)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 bg-gradient-to-br ${svc.color}`}
                  >
                    <SvcIcon size={20} className="text-white dark:text-gray-900" />
                  </div>
                  <div className="hidden sm:block">
                    <div className="text-sm font-semibold text-[var(--text-primary)]">
                      {svc.title}
                    </div>
                    <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                      {svc.tagline}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Content Panel */}
          <div className="lg:col-span-3 glass-card rounded-2xl p-8 relative overflow-hidden">
            {/* Background gradient accent */}
            <div
              className={`absolute -top-20 -right-20 w-64 h-64 rounded-full bg-gradient-to-br ${current.color} opacity-10 blur-3xl pointer-events-none`}
            />

            <div className="relative z-10 space-y-6">
              {/* Icon + Title */}
              <div className="flex items-start gap-5">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br ${current.color} flex-shrink-0`}
                >
                  <Icon size={26} className="text-white dark:text-gray-900" />
                </div>
                <div>
                  <h3 className="text-xl font-bold font-[var(--font-jakarta)] text-[var(--text-primary)]">
                    {current.title}
                  </h3>
                  <p className="text-sm text-[var(--accent-cyan)] mt-1 font-medium">
                    {current.tagline}
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-[var(--text-secondary)] leading-relaxed">
                {current.description}
              </p>

              {/* Feature List */}
              <ul className="space-y-2.5">
                {current.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3 text-sm text-[var(--text-secondary)]">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={11} className="text-white dark:text-gray-900" />
                    </div>
                    {feat}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="pt-2">
                <Button href="/contact" size="md">
                  {current.cta} <ArrowRight size={16} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
