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
  { value: 2, suffix: " Wks", label: "First Working Prototype", icon: "Rocket" },
  { value: 100, suffix: "%", label: "On-Time Delivery Rate", icon: "CheckCircle" },
  { value: 50, suffix: "+", label: "Projects Delivered", icon: "Building2" },
  { value: 24, suffix: "/7", label: "Guaranteed Response", icon: "Clock" },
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

function StatCard({ stat, inView }: { stat: (typeof stats)[0]; inView: boolean }) {
  const count = useCountUp(stat.value, 1800, inView);
  const Icon = iconMap[stat.icon];

  return (
    <div className="glass-card rounded-2xl p-7 text-center hover-lift">
      <div className="w-12 h-12 mx-auto rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] flex items-center justify-center mb-5">
        <Icon size={22} className="text-[var(--text-secondary)]" />
      </div>
      <div className="font-[var(--font-jakarta)] text-4xl font-extrabold text-[var(--text-primary)]">
        {count}
        <span className="text-[var(--text-secondary)]">{stat.suffix}</span>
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
          label="Our Track Record"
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
