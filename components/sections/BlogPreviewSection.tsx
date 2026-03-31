import { ArrowRight, Calendar } from "lucide-react";
import Link from "next/link";
import SectionTitle from "@/components/ui/SectionTitle";
import Badge from "@/components/ui/Badge";

const posts = [
  {
    title: "Building Your First AI Agent with LangChain and Next.js",
    excerpt: "A step-by-step guide to creating an autonomous AI agent that can browse the web, write code, and take real-world actions.",
    tag: "AI Agents",
    readTime: "8 min read",
    date: "Coming Soon",
    gradient: "from-slate-500/10 to-slate-300/10",
    placeholder: true,
  },
  {
    title: "Why Automation is the Highest-ROI Investment in 2025",
    excerpt: "Companies that automate intelligently are growing 3x faster. Here's the data, the strategy, and how to start.",
    tag: "Automation",
    readTime: "6 min read",
    date: "Coming Soon",
    gradient: "from-slate-500/10 to-slate-400/10",
    placeholder: true,
  },
  {
    title: "The Complete Stack for AI-Native Web Applications",
    excerpt: "From Next.js and PostgreSQL to LangGraph and vector databases — everything you need to build production-grade AI apps.",
    tag: "Web Dev",
    readTime: "10 min read",
    date: "Coming Soon",
    gradient: "from-slate-400/10 to-slate-300/10",
    placeholder: true,
  },
];

export default function BlogPreviewSection() {
  return (
    <section id="blog" className="section-padding bg-[var(--bg-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Insights"
          title="From the "
          highlight="AGI Blog"
          subtitle="Deep dives into AI, automation, and modern web development."
        />
        <div className="flex justify-center mb-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent-cyan)] hover:gap-3 transition-all"
          >
            View all posts <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <article
              key={i}
              className="glass-card rounded-2xl overflow-hidden hover-lift group flex flex-col"
            >
              {/* Image placeholder */}
              <div className={`h-44 bg-gradient-to-br ${post.gradient} flex items-center justify-center relative`}>
                <div className="text-center opacity-60">
                  <div className="text-4xl mb-2">📝</div>
                  <p className="text-xs text-[var(--text-secondary)]">Article image coming soon</p>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-1 space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="blue">{post.tag}</Badge>
                  <span className="text-xs text-[var(--text-secondary)] flex items-center gap-1">
                    <Calendar size={11} />
                    {post.date}
                  </span>
                </div>
                <h3 className="font-semibold font-[var(--font-jakarta)] text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)] transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed flex-1">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between pt-2 text-xs text-[var(--text-secondary)]">
                  <span>{post.readTime}</span>
                  {!post.placeholder && (
                    <Link href="/blog" className="text-[var(--accent-cyan)] hover:underline flex items-center gap-1">
                      Read <ArrowRight size={12} />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
