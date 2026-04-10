"use client";

import React, { useEffect, useState } from "react";

export function Credits() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <div className="fixed bottom-6 left-6 z-[100]">
      {isOpen && (
        <div
          className="fixed inset-0 z-[-1]"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        className={`absolute bottom-20 left-0 w-72 rounded-3xl border border-border bg-background/60 p-6 shadow-2xl backdrop-blur-xl transition-all ${
          isOpen
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-4 scale-95 pointer-events-none"
        }`}
        style={{ transitionDuration: "var(--duration-normal)", transitionTimingFunction: "var(--ease-out-expo)" }}
      >
        <h3 className="mb-4 text-xs font-black uppercase tracking-widest text-primary">Credits</h3>
        <div className="space-y-4">
          <div className="group">
            <p className="text-[10px] font-black uppercase tracking-widest text-foreground/30">Engineering</p>
            <p className="text-sm font-bold text-foreground/80 group-hover:text-primary transition-colors">Easir</p>
            <p className="text-[10px] italic text-foreground/40">Prompt Engineering & Architecture</p>
          </div>
          <div className="group">
            <p className="text-[10px] font-black uppercase tracking-widest text-foreground/30">Curation</p>
            <p className="text-sm font-bold text-foreground/80 group-hover:text-primary transition-colors">Siam & Sadad</p>
            <p className="text-[10px] italic text-foreground/40">Resource Gathering & Validation</p>
          </div>
          <div className="group">
            <p className="text-[10px] font-black uppercase tracking-widest text-foreground/30">Specialist</p>
            <p className="text-sm font-bold text-foreground/80 group-hover:text-primary transition-colors">Zara</p>
            <p className="text-[10px] italic text-foreground/40 leading-tight">Compiling school worksheets, resources and making predicted papers</p>
          </div>
          <div className="pt-2 border-t border-border/40">
            <p className="text-[9px] font-medium text-foreground/30 leading-relaxed">
              Built for the Glenrich cohort to make revision slightly less painful.
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent border-2 border-border text-foreground/60 shadow-2xl shadow-black/5 transition-all hover:scale-110 hover:border-primary hover:text-primary active:scale-95 focus-ring"
        aria-label="Toggle credits"
        aria-expanded={isOpen}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a2 2 0 0 1-2.79-2.79L15 6.3Z" />
          <path d="m5 21 4.07-4.07a2.2 2.2 0 1 1 3.12-3.12L16.26 9.74" />
          <path d="m2 13 6 6" />
          <circle cx="4" cy="14" r="2" />
          <path d="M14.5 14.5 18 18" />
          <path d="m9 2 2 2" />
          <path d="m5 2 2 2" />
          <path d="M2 5l2 2" />
          <path d="M2 9l2 2" />
        </svg>
      </button>
    </div>
  );
}
