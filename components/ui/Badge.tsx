interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "blue" | "cyan" | "green" | "purple";
  className?: string;
}

const variants = {
  default: "bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border)]",
  blue: "bg-[var(--bg-card)] text-[var(--text-primary)] border-[var(--border-strong)]",
  cyan: "bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border)]",
  green: "bg-green-500/10 text-green-500 border-green-500/30",
  purple: "bg-purple-500/10 text-purple-500 border-purple-500/30",
};

export default function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full border ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
