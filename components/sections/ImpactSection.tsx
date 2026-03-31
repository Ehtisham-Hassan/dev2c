"use client";

import { useEffect, useRef, useState } from "react";
import { Rocket, CheckCircle, Building2, Clock } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";

const iconMap: Record<string, React.ElementType> = {
  Rocket,
  CheckCircle,
  Building2,
  Clock,
};

const stats = [
  { value: 2, suffix: " Wks", label: "First Working Prototype", icon: "Rocket", color: "from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400" },
  { value: 100, suffix: "%", label: "On-Time Delivery Rate", icon: "CheckCircle", color: "from-gray-700 to-gray-500 dark:from-gray-300 dark:to-gray-500" },
  { value: 50, suffix: "+", label: "Enterprise Clients", icon: "Building2", color: "from-gray-600 to-gray-800 dark:from-gray-100 dark:to-gray-300" },
  { value: 24, suffix: "/7", label: "Guaranteed Response", icon: "Clock", color: "from-gray-700 to-gray-900 dark:from-gray-200 dark:to-gray-400" },
];

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function StatCard({
  stat,
  inView,
}: {
  stat: (typeof stats)[0];
  inView: boolean;
}) {
  const count = useCountUp(stat.value, 1800, inView);
  const Icon = iconMap[stat.icon];

  return (
    <div className="relative glass-card rounded-2xl p-7 text-center overflow-hidden hover-lift group">
      {/* Background glow */}
      <div
        className={`absolute -inset-1 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500 pointer-events-none`}
      />
      {/* Icon */}
      <div
        className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-5`}
      >
        <Icon size={24} className="text-white dark:text-gray-900" />
      </div>
      {/* Counter */}
      <div className="font-[var(--font-jakarta)] text-4xl font-extrabold text-[var(--text-primary)]">
        {count}
        <span className="gradient-text">{stat.suffix}</span>
      </div>
      <div className="mt-2 text-sm text-[var(--text-secondary)]">{stat.label}</div>
    </div>
  );
}

export default function ImpactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="impact" className="section-padding bg-[var(--bg-primary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          label="Numbers That Matter"
          title="Results You Can "
          highlight="Measure"
          subtitle="We let our delivery speak — here are the metrics that define how we work."
        />
        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
