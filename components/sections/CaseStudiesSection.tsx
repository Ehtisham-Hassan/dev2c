import { ArrowRight, Tag } from "lucide-react";
import Link from "next/link";
import { caseStudies } from "@/lib/constants";
import SectionTitle from "@/components/ui/SectionTitle";
import Badge from "@/components/ui/Badge";

export default function CaseStudiesSection() {
  return (
    <section id="case-studies" className="section-padding bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Case Studies"
          title="Delivering "
          highlight="Real Results"
          subtitle="Placeholder projects — real content coming soon."
        />
        <div className="flex justify-center mb-10">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-cyan)] hover:gap-3 transition-all duration-200"
          >
            View all case studies <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {caseStudies.map((study) => (
            <div
              key={study.id}
              className="glass-card rounded-2xl overflow-hidden hover-lift group"
            >
              {/* Image / Placeholder */}
              <div className="relative h-48 bg-gradient-to-br from-slate-500/10 to-slate-300/10 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400 flex items-center justify-center mb-3 opacity-60">
                    <Tag size={28} className="text-white dark:text-gray-900" />
                  </div>
                  <p className="text-xs text-[var(--text-secondary)]">Project Image Coming Soon</p>
                </div>
                {/* Result badge */}
                <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-gradient-to-r from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400 text-xs font-semibold text-white shadow-lg">
                  {study.result}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-3">
                <div className="flex items-center gap-2">
                  <Badge variant="blue">{study.industry}</Badge>
                </div>
                <h3 className="font-semibold font-[var(--font-jakarta)] text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)] transition-colors">
                  {study.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {study.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {study.tags.map((tag) => (
                    <Badge key={tag} variant="cyan" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                {!study.placeholder && (
                  <Link
                    href={`/case-studies/${study.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-cyan)] hover:gap-3 transition-all duration-200 pt-1"
                  >
                    View Case Study <ArrowRight size={14} />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
