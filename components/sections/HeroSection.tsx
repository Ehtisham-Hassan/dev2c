"use client";

import { ArrowRight, Play } from "lucide-react";
import Link from "next/link";
import { tickerItems } from "@/lib/constants";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-black"
    >
      {/* Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/videos/hero-bg.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      />

      {/* Overlay for text readability */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 w-full">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/5 text-sm font-medium text-white/70 backdrop-blur-sm mb-8">
            AI-First Technology Company
          </div>

          {/* Headline */}
          <h1 className="font-[var(--font-jakarta)] text-5xl md:text-6xl xl:text-7xl font-extrabold leading-[1.08] text-white max-w-4xl">
            We Build AI That
            <br />
            <span className="text-white/70">Powers Your Business</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-white/50 leading-relaxed max-w-2xl mt-6">
            Web applications, automation systems &amp; intelligent agents —
            engineered to scale your business without limits.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-base font-semibold text-black rounded-full bg-white hover:bg-white/90 transition-colors duration-200"
            >
              Start Your Project
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 text-base font-semibold rounded-full border border-white/20 text-white hover:border-white/40 hover:bg-white/5 transition-colors duration-200 backdrop-blur-sm"
            >
              <Play size={16} />
              Our Services
            </Link>
          </div>
        </div>
      </div>

      {/* Scrolling Ticker */}
      <div className="relative border-t border-white/10 bg-black/30 backdrop-blur-sm overflow-hidden py-4">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...tickerItems, ...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-3 mx-8">
              <span className="w-1 h-1 rounded-full bg-white/30 flex-shrink-0" />
              <span className="text-sm font-medium text-white/40 tracking-wide">{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
