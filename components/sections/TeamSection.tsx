"use client";

import { useState } from "react";
import Image from "next/image";
import { team } from "@/lib/constants";
import SectionTitle from "@/components/ui/SectionTitle";

// Inline SVG icons for social platforms
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.63L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
  </svg>
);

function TeamCard({ member }: { member: (typeof team)[0] }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="glass-card rounded-2xl overflow-hidden hover-lift group text-center">
      {/* Photo area */}
      <div className="relative h-56 overflow-hidden">
        {/* Gradient background — always visible behind */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-500/20 to-slate-300/10" />

        {imgError ? (
          /* Fallback: letter avatar */
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400 flex items-center justify-center text-4xl font-bold text-white font-[var(--font-jakarta)] shadow-xl shadow-slate-500/20 group-hover:scale-105 transition-transform duration-300">
              {member.name[0]}
            </div>
          </div>
        ) : (
          /* Real photo */
          <Image
            src={member.image}
            alt={member.name}
            fill
            className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 50vw"
            onError={() => setImgError(true)}
          />
        )}

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[var(--bg-card)] to-transparent" />
      </div>

      {/* Info */}
      <div className="p-6 -mt-6 relative">
        <h3 className="text-xl font-bold font-[var(--font-jakarta)] text-[var(--text-primary)]">
          {member.name}
        </h3>
        <p className="text-sm font-semibold gradient-text mt-1">{member.title}</p>
        <p className="text-sm text-[var(--text-secondary)] mt-3 leading-relaxed">
          {member.bio}
        </p>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-3 mt-5">
          <a
            href={member.linkedin}
            aria-label={`${member.name} LinkedIn`}
            title="LinkedIn"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-primary)] transition-all"
          >
            <LinkedInIcon />
          </a>
          <a
            href={member.twitter}
            aria-label={`${member.name} Twitter / X`}
            title="Twitter / X"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--text-primary)] transition-all"
          >
            <XIcon />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function TeamSection() {
  return (
    <section id="team" className="section-padding bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Our Team"
          title="The People Behind "
          highlight="AGI Solution"
          subtitle="A small, elite team of AI engineers and innovators obsessed with building technology that actually works."
        />

        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto mt-10">
          {team.map((member) => (
            <TeamCard key={member.name} member={member} />
          ))}
        </div>
      </div>
    </section>
  );
}
