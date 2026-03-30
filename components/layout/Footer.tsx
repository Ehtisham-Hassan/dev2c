import Link from "next/link";
import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";

const footerLinks = {
  Services: [
    { label: "AI Web Development", href: "/services#ai-web" },
    { label: "Intelligent Automation", href: "/services#automation" },
    { label: "Custom AI Agents", href: "/services#ai-agents" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

const socials = [
  {
    label: "LinkedIn",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "Twitter/X",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.63L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "#",
    svg: (
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border)]">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 group mb-4">
              <div className="relative w-9 h-9 flex items-center justify-center">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-slate-700 to-slate-500 dark:from-white dark:to-slate-300 rotate-6" />
                <span className="relative font-bold text-white text-sm">A</span>
              </div>
              <span className="text-lg font-bold font-[var(--font-jakarta)] text-[var(--text-primary)]">
                AGI <span className="gradient-text">Solution</span>
              </span>
            </Link>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5 max-w-xs">
              Building the AI that builds your future. We create intelligent
              web applications, automation systems, and AI agents that scale.
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ label, href, svg }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 flex items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--accent-cyan)] hover:border-[var(--accent-cyan)] transition-all duration-300"
                >
                  {svg}
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-3 uppercase tracking-wider">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-[var(--text-secondary)] hover:text-[var(--accent-cyan)] transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info Row */}
        <div className="mt-10 pt-8 border-t border-[var(--border)] flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
            <Mail size={15} className="text-[var(--accent-cyan)] flex-shrink-0" />
            <a href="mailto:hello@agisolution.ai" className="hover:text-[var(--accent-cyan)] transition-colors">
              hello@agisolution.ai
            </a>
          </div>
          <div className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
            <Phone size={15} className="text-[var(--accent-cyan)] flex-shrink-0" />
            <span>+1 (555) 000-0000</span>
          </div>
          <div className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
            <MapPin size={15} className="text-[var(--accent-cyan)] flex-shrink-0" />
            <span>Office location coming soon</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[var(--text-secondary)]">
            © {new Date().getFullYear()} AGI Solution. All rights reserved.
          </p>
          <p className="text-xs text-[var(--text-secondary)]">
            Built with ❤️ and{" "}
            <span className="gradient-text font-medium">Artificial Intelligence</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
