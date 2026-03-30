"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

const contactMethods = [
  { icon: Mail, label: "Email Us", value: "hello@agisolution.ai", href: "mailto:hello@agisolution.ai" },
  { icon: Phone, label: "Call Us", value: "+1 (555) 000-0000", href: "tel:+15550000000" },
  { icon: MapPin, label: "Find Us", value: "Office location coming soon", href: "#" },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", company: "", service: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate submission — replace with actual API call
    await new Promise((res) => setTimeout(res, 1500));
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <main>
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-[var(--bg-primary)] overflow-hidden">
        <div className="dot-grid absolute inset-0 opacity-30" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-blue-600/10 blur-3xl rounded-full pointer-events-none" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-sm font-medium text-blue-400 mb-6">
            Get in Touch
          </span>
          <h1 className="font-[var(--font-jakarta)] text-5xl md:text-6xl font-extrabold text-[var(--text-primary)] leading-tight mb-5">
            Let&apos;s Build Something <span className="gradient-text">Together</span>
          </h1>
          <p className="text-lg text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed">
            Tell us about your project. We&apos;ll get back within 24 hours with a
            clear path forward — no sales pitch, just real conversation.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-[var(--bg-secondary)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Left - Contact Methods */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="text-2xl font-bold font-[var(--font-jakarta)] text-[var(--text-primary)] mb-2">
                  Reach Out Directly
                </h2>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                  Whether you have a full brief or just an idea — we want to hear from you.
                </p>
              </div>

              {contactMethods.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-start gap-4 p-5 glass-card rounded-2xl hover:border-[var(--accent-cyan)] transition-all group"
                >
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-white" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-1">
                      {label}
                    </div>
                    <div className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-cyan)] transition-colors">
                      {value}
                    </div>
                  </div>
                </a>
              ))}

              {/* Response promise */}
              <div className="glass-card rounded-2xl p-5 border-l-2 border-[var(--accent-cyan)]">
                <p className="text-sm text-[var(--text-secondary)]">
                  <span className="font-semibold text-[var(--text-primary)]">⚡ Fast Response:</span>{" "}
                  We reply to every inquiry within 24 business hours. For urgent
                  projects, mention it in your message.
                </p>
              </div>
            </div>

            {/* Right - Form */}
            <div className="lg:col-span-3">
              <div className="glass-card rounded-2xl p-8">
                {submitted ? (
                  <div className="text-center py-10 space-y-4">
                    <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center">
                      <CheckCircle size={28} className="text-white" />
                    </div>
                    <h3 className="text-xl font-bold font-[var(--font-jakarta)] text-[var(--text-primary)]">
                      Message Received!
                    </h3>
                    <p className="text-[var(--text-secondary)]">
                      We&apos;ll be in touch within 24 hours. Check your inbox!
                    </p>
                    <Button onClick={() => setSubmitted(false)} variant="secondary">
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
                          Your Name *
                        </label>
                        <input
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="John Smith"
                          className="w-full px-4 py-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent-cyan)] focus:shadow-[0_0_0_3px_var(--glow-cyan)] transition-all text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
                          Email Address *
                        </label>
                        <input
                          required
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="john@company.com"
                          className="w-full px-4 py-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent-cyan)] focus:shadow-[0_0_0_3px_var(--glow-cyan)] transition-all text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
                        Company (Optional)
                      </label>
                      <input
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Your company name"
                        className="w-full px-4 py-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent-cyan)] focus:shadow-[0_0_0_3px_var(--glow-cyan)] transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
                        Service You Need
                      </label>
                      <select
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-cyan)] focus:shadow-[0_0_0_3px_var(--glow-cyan)] transition-all text-sm"
                      >
                        <option value="">Select a service...</option>
                        <option>AI-Powered Web Development</option>
                        <option>Intelligent Automation</option>
                        <option>Custom AI Agents</option>
                        <option>Not Sure — Need Advice</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
                        Tell Us About Your Project *
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Describe your project, goals, and timeline..."
                        className="w-full px-4 py-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent-cyan)] focus:shadow-[0_0_0_3px_var(--glow-cyan)] transition-all text-sm resize-none"
                      />
                    </div>
                    <Button type="submit" size="lg" className="w-full justify-center" disabled={loading}>
                      {loading ? (
                        "Sending..."
                      ) : (
                        <>
                          Send Message <Send size={16} />
                        </>
                      )}
                    </Button>
                    <p className="text-xs text-center text-[var(--text-secondary)]">
                      🔒 Your information is safe. We never share or sell data.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
