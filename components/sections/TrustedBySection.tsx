"use client";

import Image from "next/image";

const partners = [
  { name: "OpenAI", image: "/images/partners/openai.png" },
  { name: "LangChain", image: "/images/partners/langchain.png" },
  { name: "AWS", image: "/images/partners/aws.png" },
  { name: "Vercel", image: "/images/partners/vercel.png" },
  { name: "Supabase", image: "/images/partners/supabase.png" },
  { name: "Next.js", image: "/images/partners/nextjs.png" },
  { name: "PostgreSQL", image: "/images/partners/postgresql.png" },
  { name: "Docker", image: "/images/partners/docker.png" },
  { name: "LangGraph", image: "/images/partners/langgraph.png" },
  { name: "Hugging Face", image: "/images/partners/huggingface.png" },
  { name: "Claude", image: "/images/partners/claude.png" },
  { name: "Gemini", image: "/images/partners/gemini.png" },
  { name: "Python", image: "/images/partners/python.png" },
  { name: "TypeScript", image: "/images/partners/typescript.png" },
  { name: "Redis", image: "/images/partners/redis.png" },
  { name: "Pinecone", image: "/images/partners/pinecone.png" },
];

const LOGO_WIDTH = 100;
const LOGO_HEIGHT = 36;

function PartnerLogo({ partner }: { partner: (typeof partners)[0] }) {
  return (
    <div className="inline-flex items-center justify-center mx-6 flex-shrink-0 opacity-50 hover:opacity-100 transition-opacity duration-300">
      <Image
        src={partner.image}
        alt={partner.name}
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        className="object-contain"
        style={{ width: `${LOGO_WIDTH}px`, height: `${LOGO_HEIGHT}px` }}
        onError={(e) => {
          const img = e.currentTarget;
          img.src = "/images/partners/placeholder.png";
        }}
      />
    </div>
  );
}

export default function TrustedBySection() {
  const items = [...partners, ...partners, ...partners];

  return (
    <section className="py-8 border-y border-[var(--border)] bg-[var(--bg-primary)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-5 text-center">
        <p className="text-xs font-medium text-[var(--text-secondary)] uppercase tracking-widest">
          Technologies We Work With
        </p>
      </div>

      {/* Single row marquee */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />

        <div className="flex items-center animate-marquee whitespace-nowrap" style={{ animationDuration: "45s" }}>
          {items.map((p, i) => (
            <PartnerLogo key={`row-${i}`} partner={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
