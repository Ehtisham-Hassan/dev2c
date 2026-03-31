"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { navLinks } from "@/lib/constants";

const serviceSubmenu = [
  { label: "AI Web Development", href: "/services#ai-web", desc: "Smart, AI-native web apps" },
  { label: "Intelligent Automation", href: "/services#automation", desc: "Automate everything" },
  { label: "Custom AI Agents", href: "/services#ai-agents", desc: "Agents that think & act" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[var(--bg-primary)]/90 backdrop-blur-xl border-b border-[var(--border)] shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative w-9 h-9 flex items-center justify-center">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400 rotate-6 group-hover:rotate-12 transition-transform duration-300" />
                <span className="relative font-bold text-white text-sm font-[var(--font-jakarta)]">A</span>
              </div>
              <span className="text-lg font-bold font-[var(--font-jakarta)] text-[var(--text-primary)]">
                AGI <span className="gradient-text">Solution</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                if (link.label === "Services") {
                  return (
                    <div
                      key={link.label}
                      className="relative"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      <button className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        scrolled
                          ? "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]"
                          : "text-white/70 hover:text-white hover:bg-white/10"
                      }`}>
                        Services
                        <ChevronDown
                          size={14}
                          className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                      {/* Dropdown */}
                      <div
                        className={`absolute top-full left-0 mt-2 w-72 rounded-2xl glass-card shadow-xl border border-[var(--border)] overflow-hidden transition-all duration-200 ${
                          servicesOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
                        }`}
                      >
                        <div className="p-2">
                          {serviceSubmenu.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="flex items-start gap-3 p-3 rounded-xl hover:bg-[var(--bg-secondary)] transition-colors group"
                            >
                              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-slate-500/10 to-slate-300/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <div className="w-2 h-2 rounded-full bg-gradient-to-br from-gray-800 to-gray-600 dark:from-gray-200 dark:to-gray-400" />
                              </div>
                              <div>
                                <div className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--text-primary)] transition-colors">
                                  {item.label}
                                </div>
                                <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                                  {item.desc}
                                </div>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                }
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      pathname === link.href
                        ? scrolled
                          ? "text-[var(--text-primary)] bg-[var(--bg-card)]"
                          : "text-white"
                        : scrolled
                          ? "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]"
                          : "text-white/70 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Link
                href="/contact"
                className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-full transition-all duration-300 ${
                  scrolled
                    ? "bg-[var(--text-primary)] text-[var(--bg-primary)] hover:opacity-90 hover:scale-105"
                    : "text-white border border-white/20 bg-white/10 backdrop-blur-md hover:bg-white/20 hover:scale-105"
                }`}
              >
                Let&apos;s Build
                <ArrowRight size={14} />
              </Link>
              <button
                onClick={() => setMobileOpen(true)}
                className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                aria-label="Open menu"
              >
                <Menu size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden transition-all duration-300 ${
          mobileOpen ? "visible" : "invisible"
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
        />
        {/* Drawer */}
        <div
          className={`absolute right-0 top-0 bottom-0 w-80 bg-[var(--bg-secondary)] border-l border-[var(--border)] p-6 flex flex-col transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between mb-8">
            <span className="text-lg font-bold font-[var(--font-jakarta)] text-[var(--text-primary)]">
              AGI <span className="gradient-text">Solution</span>
            </span>
            <button
              onClick={() => setMobileOpen(false)}
              className="w-9 h-9 flex items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-secondary)]"
            >
              <X size={18} />
            </button>
          </div>

          <nav className="flex flex-col gap-1 flex-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  pathname === link.href
                    ? "text-[var(--text-primary)] font-bold bg-[var(--bg-card)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {serviceSubmenu.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2.5 pl-8 rounded-xl text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card)] transition-all"
              >
                → {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-[var(--border)] space-y-3">
            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 w-full px-5 py-3 text-sm font-semibold text-[var(--bg-primary)] rounded-full bg-[var(--text-primary)]"
            >
              Let&apos;s Build <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
