import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  onClick?: () => void;
}

export default function Card({
  children,
  className = "",
  hover = false,
  glow = false,
  onClick,
}: CardProps) {
  return (
    <div
      onClick={onClick}
      className={`
        glass-card rounded-2xl p-6
        transition-all duration-300
        ${hover ? "hover:border-[var(--accent-cyan)] hover:-translate-y-1 cursor-pointer" : ""}
        ${glow ? "hover:shadow-[0_0_40px_var(--glow-blue)]" : "hover:shadow-[var(--shadow-card)]"}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
