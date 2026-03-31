"use client";

import { useState } from "react";
import { techStack } from "@/lib/constants";
import SectionTitle from "@/components/ui/SectionTitle";

type Category = keyof typeof techStack;

export default function TechStackSection() {
  const categories = Object.keys(techStack) as Category[];
  const [active, setActive] = useState<Category>("AI/ML");

  return (
    <section id="tech-stack" className="section-padding bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Our Stack"
          title="Built with the "
          highlight="Best Tools"
          subtitle="We stay at the frontier — using the most powerful technologies to build AI-native products."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mt-10 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                active === cat
                  ? "bg-gradient-to-r from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400 text-white border-transparent shadow-md"
                  : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent-cyan)] hover:text-[var(--text-primary)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {techStack[active].map((tech) => (
            <div
              key={tech.name}
              className="glass-card rounded-2xl p-5 text-center hover-lift cursor-default group"
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-200">
                {tech.icon}
              </div>
              <div className="text-xs font-medium text-[var(--text-secondary)] group-hover:text-[var(--accent-cyan)] transition-colors">
                {tech.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
