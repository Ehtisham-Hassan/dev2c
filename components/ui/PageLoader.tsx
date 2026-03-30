"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

/* ── Context: tells the rest of the app whether the loader has finished ── */
const LoaderCtx = createContext(false);
export const useLoaderDone = () => useContext(LoaderCtx);

/* ── Provider wrapping {children} — renders children only AFTER loader exits ── */
export function LoaderProvider({ children }: { children: ReactNode }) {
  const [done, setDone] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Only render loader after client mount to avoid hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // If not mounted yet, render nothing (prevents server/client mismatch)
  if (!mounted) return null;

  return (
    <LoaderCtx.Provider value={done}>
      <PageLoader onDone={() => setDone(true)} />
      {done && children}
    </LoaderCtx.Provider>
  );
}

/* ── The actual full-screen loader animation ── */
function PageLoader({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<"typing" | "hold" | "exit" | "done">("typing");
  const [displayed, setDisplayed] = useState("");
  const fullText = "AGI Solution";

  // Typing effect
  useEffect(() => {
    if (phase !== "typing") return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplayed(fullText.slice(0, i));
      if (i === fullText.length) {
        clearInterval(interval);
        setTimeout(() => setPhase("hold"), 300);
      }
    }, 60);
    return () => clearInterval(interval);
  }, [phase]);

  // Hold → Exit
  useEffect(() => {
    if (phase === "hold") {
      const t = setTimeout(() => setPhase("exit"), 500);
      return () => clearTimeout(t);
    }
  }, [phase]);

  // Exit → Done
  useEffect(() => {
    if (phase === "exit") {
      const t = setTimeout(() => {
        setPhase("done");
        onDone();
      }, 700);
      return () => clearTimeout(t);
    }
  }, [phase, onDone]);

  if (phase === "done") return null;

  return (
    <div
      suppressHydrationWarning
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#050A14] transition-opacity duration-700 ${
        phase === "exit" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Subtle background grid */}
      <div className="absolute inset-0 dot-grid opacity-20" />

      {/* Soft glow */}
      <div className="absolute w-[400px] h-[250px] rounded-full bg-white/5 blur-3xl" />

      {/* Logo + text */}
      <div className="relative z-10 flex flex-col items-center gap-5">
        {/* Square logo */}
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-500 dark:from-white dark:to-slate-300 rotate-12 opacity-40" />
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-500 dark:from-white dark:to-slate-300 flex items-center justify-center">
            <span className="text-2xl font-extrabold text-white font-[var(--font-jakarta)]">A</span>
          </div>
        </div>

        {/* Typing text */}
        <div className="h-14 flex items-center justify-center">
          <h1 className="font-[var(--font-jakarta)] text-4xl font-extrabold text-white tracking-tight">
            {displayed.slice(0, 3)}
            <span className="text-white/80">{displayed.slice(3)}</span>
            {phase === "typing" && (
              <span className="inline-block w-0.5 h-9 bg-white ml-1 animate-pulse align-middle" />
            )}
          </h1>
        </div>

        {/* Tagline */}
        <p
          className={`text-sm text-white/40 tracking-widest uppercase transition-opacity duration-500 ${
            phase === "hold" || phase === "exit" ? "opacity-100" : "opacity-0"
          }`}
        >
          AI · Web · Automation · Agents
        </p>

        {/* Bottom loader bar */}
        <div className="w-48 h-0.5 bg-white/10 rounded-full overflow-hidden mt-2">
          <div
            className="h-full bg-white/60 rounded-full transition-all duration-[1200ms] ease-out"
            style={{ width: phase === "typing" ? "60%" : "100%" }}
          />
        </div>
      </div>
    </div>
  );
}

export default PageLoader;
