"use client";

import Image from "next/image";

/*
 * ─── Partner Logo Specifications ───────────────────────────
 *
 *   📐 EXACT IMAGE DIMENSIONS NEEDED:
 *
 *       Width:  140px
 *       Height:  48px
 *
 *   📁 Place your logo images in:
 *       /public/images/partners/
 *
 *   📝 File naming convention (use these exact names):
 *       openai.png
 *       langchain.png
 *       aws.png
 *       vercel.png
 *       supabase.png
 *       nextjs.png
 *       postgresql.png
 *       docker.png
 *       langgraph.png
 *       huggingface.png
 *       claude.png
 *       gemini.png
 *       python.png
 *       typescript.png
 *       redis.png
 *       pinecone.png
 *
 *   🎨 Tips for best results:
 *       - Use PNG with transparent background
 *       - White or light-colored logos work best (for dark mode)
 *       - Keep logos horizontally oriented
 *       - Maintain consistent visual weight across all logos
 *
 * ────────────────────────────────────────────────────────────
 */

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

// Logo dimensions — all images rendered at this EXACT size for consistency
const LOGO_WIDTH = 110;
const LOGO_HEIGHT = 38;

function PartnerLogo({ partner }: { partner: (typeof partners)[0] }) {
  return (
    <div className="inline-flex items-center justify-center mx-8 flex-shrink-0 transition-transform duration-300 hover:scale-125">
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
  // 4x duplication for truly seamless infinite loop
  const items = [...partners, ...partners, ...partners, ...partners];

  return (
    <section className="py-10 border-y border-[var(--border)] bg-[var(--bg-primary)] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <p className="text-sm font-medium text-[var(--text-secondary)] uppercase tracking-widest">
          Technologies &amp; Partners We Work With
        </p>
      </div>

      {/* Marquee row 1 — scrolls left */}
      <div className="relative mb-5">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />

        <div className="flex items-center animate-marquee whitespace-nowrap" style={{ animationDuration: "40s" }}>
          {items.map((p, i) => (
            <PartnerLogo key={`row1-${i}`} partner={p} />
          ))}
        </div>
      </div>

      {/* Marquee row 2 — scrolls right (reversed) */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10 pointer-events-none" />

        <div
          className="flex items-center whitespace-nowrap"
          style={{ animation: "marquee-reverse 45s linear infinite" }}
        >
          {[...items].reverse().map((p, i) => (
            <PartnerLogo key={`row2-${i}`} partner={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
