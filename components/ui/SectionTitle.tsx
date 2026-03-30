import { ReactNode } from "react";

interface SectionTitleProps {
  label?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  center?: boolean;
  children?: ReactNode;
}

export default function SectionTitle({
  label,
  title,
  highlight,
  subtitle,
  center = true,
}: SectionTitleProps) {
  return (
    <div className={`mb-10 ${center ? "text-center" : ""}`}>
      {label && (
        <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold uppercase tracking-widest rounded-full border border-[var(--accent-blue)] text-[var(--accent-cyan)] bg-[var(--glow-blue)]">
          {label}
        </span>
      )}
      <h2 className="font-[var(--font-jakarta)] text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-[var(--text-primary)] leading-tight">
        {title}
        {highlight && (
          <span className="gradient-text">{highlight}</span>
        )}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-base text-[var(--text-secondary)] leading-relaxed ${center ? "max-w-xl mx-auto" : "max-w-2xl"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
