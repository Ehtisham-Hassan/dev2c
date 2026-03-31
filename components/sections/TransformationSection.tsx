import { X, Check } from "lucide-react";
import { transformation } from "@/lib/constants";
import SectionTitle from "@/components/ui/SectionTitle";

export default function TransformationSection() {
  return (
    <section id="transformation" className="section-padding bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="The AGI Difference"
          title="Traditional vs. "
          highlight="AI-Powered"
          subtitle="How AGI Solution transforms every aspect of what used to be slow, costly, and fragile."
        />

        <div className="mt-12 glass-card rounded-3xl overflow-hidden border border-[var(--border)]">
          {/* Header Row */}
          <div className="grid grid-cols-3 border-b border-[var(--border)]">
            <div className="p-5 text-sm font-semibold text-[var(--text-secondary)] uppercase tracking-wider col-span-1">
              Aspect
            </div>
            <div className="p-5 text-sm font-semibold text-[var(--text-secondary)] uppercase tracking-wider border-l border-[var(--border)] col-span-1 text-center">
              Traditional Approach
            </div>
            <div className="p-5 col-span-1 border-l border-[var(--border)]">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--text-primary)] text-xs font-bold text-[var(--bg-primary)] uppercase tracking-wider">
                AGI Solution
              </span>
            </div>
          </div>

          {/* Data Rows */}
          {transformation.map((row) => (
            <div
              key={row.aspect}
              className="grid grid-cols-3 border-b border-[var(--border)] last:border-b-0 transition-colors duration-200 hover:bg-[var(--bg-secondary)]/40"
            >
              <div className="p-5 text-sm font-medium text-[var(--text-primary)] flex items-center">
                {row.aspect}
              </div>
              <div className="p-5 border-l border-[var(--border)] flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-red-500/10 flex items-center justify-center flex-shrink-0">
                  <X size={11} className="text-red-400" />
                </div>
                <span className="text-sm text-[var(--text-secondary)]">{row.traditional}</span>
              </div>
              <div className="p-5 border-l border-[var(--border)] flex items-center gap-3 bg-[var(--bg-card)]">
                <div className="w-5 h-5 rounded-full bg-[var(--text-primary)] flex items-center justify-center flex-shrink-0">
                  <Check size={11} className="text-[var(--bg-primary)]" />
                </div>
                <span className="text-sm font-medium text-[var(--text-primary)]">{row.agi}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
