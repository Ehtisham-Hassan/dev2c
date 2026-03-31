import { X, Check } from "lucide-react";
import { transformation } from "@/lib/constants";
import SectionTitle from "@/components/ui/SectionTitle";

export default function TransformationSection() {
  return (
    <section id="transformation" className="section-padding bg-[var(--bg-primary)] relative overflow-hidden">
      {/* Dark accent bg */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent pointer-events-none dark:via-blue-950/20" />
      <div className="dot-grid absolute inset-0 opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="The AGI Difference"
          title="Traditional vs. "
          highlight="AI-Powered"
          subtitle="See exactly how AGI Solution transforms every aspect of what used to be slow, costly, and fragile."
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
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400 text-xs font-bold text-white uppercase tracking-wider">
                ✦ AGI Solution
              </div>
            </div>
          </div>

          {/* Data Rows */}
          {transformation.map((row, i) => (
            <div
              key={row.aspect}
              className={`grid grid-cols-3 border-b border-[var(--border)] last:border-b-0 transition-colors duration-200 hover:bg-[var(--bg-secondary)]/40`}
            >
              <div className="p-5 text-sm font-medium text-[var(--text-primary)] flex items-center">
                {row.aspect}
              </div>
              <div className="p-5 border-l border-[var(--border)] flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-red-500/10 flex items-center justify-center flex-shrink-0">
                  <X size={12} className="text-red-400" />
                </div>
                <span className="text-sm text-[var(--text-secondary)]">{row.traditional}</span>
              </div>
              <div className="p-5 border-l border-[var(--border)] flex items-center gap-3 bg-[var(--bg-card)]">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400 flex items-center justify-center flex-shrink-0">
                  <Check size={12} className="text-white dark:text-gray-900" />
                </div>
                <span className="text-sm font-medium text-[var(--text-accent)]">{row.agi}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
