"use client";

import { ArrowRight, Rocket, CheckCircle, Clock, Play } from "lucide-react";
import Link from "next/link";
import { tickerItems } from "@/lib/constants";

const floatingStats = [
  { icon: Rocket, value: "2 Weeks", label: "First Prototype" },
  { icon: CheckCircle, value: "100%", label: "On-Time Delivery" },
  { icon: Clock, value: "24/7", label: "Response Time" },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-black"
    >
      {/* ── Video Background ─────────────────────────────── */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/videos/hero-bg.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      />

      {/* Subtle overlay for text readability only */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50" />

      {/* ── Main Content (Centered) ───────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 w-full">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 text-sm font-medium text-white/80 backdrop-blur-sm mb-6"
            style={{ animation: "fadeInUp 0.6s ease 0.1s both" }}
          >
            <span className="w-2 h-2 rounded-full bg-white animate-pulse flex-shrink-0" />
            AI-First Technology Company
          </div>

          {/* Hero Headline */}
          <div style={{ animation: "fadeInUp 0.7s ease 0.3s both" }}>
            <h1 className="font-[var(--font-jakarta)] text-5xl md:text-6xl xl:text-7xl font-extrabold leading-[1.05] text-white">
              Building the{" "}
              <span className="relative inline-block">
                <span className="text-white">AI</span>
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-white/60 rounded-full" />
              </span>{" "}
              That Builds
              <br />
              <span className="text-white/80">Your Future</span>
            </h1>
          </div>

          {/* Subheadline */}
          <p
            className="text-lg md:text-xl text-white/60 leading-relaxed max-w-2xl mt-6"
            style={{ animation: "fadeInUp 0.7s ease 0.5s both" }}
          >
            AI-powered web solutions, automation systems &amp; intelligent
            agents — engineered to scale your business without limits.
          </p>

          {/* Floating Stat Cards Row */}
          <div
            className="flex flex-wrap items-center justify-center gap-4 mt-10"
            style={{ animation: "fadeInUp 0.7s ease 0.55s both" }}
          >
            {floatingStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="backdrop-blur-xl rounded-2xl px-5 py-4 border border-white/15 bg-white/[0.08] hover-lift flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                    <Icon size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="text-lg font-bold font-[var(--font-jakarta)] text-white leading-tight">
                      {stat.value}
                    </div>
                    <div className="text-xs text-white/50">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTAs */}
          <div
            className="flex flex-wrap items-center justify-center gap-4 mt-10"
            style={{ animation: "fadeInUp 0.7s ease 0.6s both" }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-base font-semibold text-black rounded-full bg-white hover:bg-white/90 hover:scale-105 transition-all duration-300"
            >
              Start Your Project
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-base font-semibold rounded-full border border-white/30 text-white hover:border-white hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
            >
              <Play size={16} />
              See Our Work
            </Link>
          </div>

          {/* Trust micro-indicators */}
          <div
            className="flex flex-wrap items-center justify-center gap-5 text-sm text-white/40 mt-6"
            style={{ animation: "fadeInUp 0.7s ease 0.75s both" }}
          >
            <div className="flex items-center gap-1.5">
              <CheckCircle size={14} className="text-white/60" />
              No upfront commitment
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle size={14} className="text-white/60" />
              Free discovery call
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle size={14} className="text-white/60" />
              Results in 2 weeks
            </div>
          </div>
        </div>
      </div>

      {/* ── Scrolling Ticker ─────────────────────────────── */}
      <div className="relative border-t border-white/10 bg-black/20 backdrop-blur-sm overflow-hidden py-4">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...tickerItems, ...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-3 mx-8">
              <span className="w-1.5 h-1.5 rounded-full bg-white/40 flex-shrink-0" />
              <span className="text-sm font-medium text-white/50 tracking-wide">{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
