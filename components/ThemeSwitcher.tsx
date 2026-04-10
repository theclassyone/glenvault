"use client";

import React, { useEffect, useState } from "react";
import { useTheme, ThemePreset } from "./ThemeProvider";

export function ThemeSwitcher() {
  const { theme, customTheme, setTheme, setCustomTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const presets: { id: ThemePreset; label: string; color: string }[] = [
    { id: "light", label: "Light", color: "#ffffff" },
    { id: "dark", label: "Dark", color: "#020617" },
    { id: "github-light", label: "GH Light", color: "#ffffff" },
    { id: "github-dark", label: "GH Dark", color: "#0d1117" },
    { id: "crimson", label: "Crimson", color: "#1a0505" },
    { id: "custom", label: "Custom", color: customTheme.primary },
  ];

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      {isOpen && (
        <div
          className="fixed inset-0 z-[-1]"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white shadow-2xl shadow-primary/40 transition-transform hover:scale-110 active:scale-95 focus-ring"
        aria-label="Toggle theme switcher"
        aria-expanded={isOpen}
      >
        <span className="text-2xl">🎨</span>
      </button>

      <div
        className={`absolute bottom-20 right-0 w-80 rounded-3xl border border-border bg-background p-6 shadow-2xl backdrop-blur-xl transition-all ${
          isOpen
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-4 scale-95 pointer-events-none"
        }`}
        style={{ transitionDuration: "var(--duration-normal)", transitionTimingFunction: "var(--ease-out-expo)" }}
      >
        <div className="mb-6 space-y-4">
          <div className="flex flex-col gap-4 border-b border-border pb-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black uppercase tracking-widest text-foreground/40">Neon Mode</h3>
              <button
                onClick={() => setCustomTheme({ isNeon: !customTheme.isNeon })}
                className={`group relative flex h-6 w-12 items-center rounded-full transition-all duration-300 ${
                  customTheme.isNeon ? "bg-primary shadow-[0_0_15px_rgba(var(--shadow-primary),0.5)]" : "bg-accent"
                }`}
                role="switch"
                aria-checked={customTheme.isNeon}
                aria-label="Toggle neon mode"
              >
                <div className={`h-4 w-4 rounded-full bg-white transition-all duration-300 ${
                  customTheme.isNeon ? "translate-x-7" : "translate-x-1"
                }`} />
              </button>
            </div>

            <div className={`overflow-hidden transition-all duration-300 ${
              customTheme.isNeon ? "max-h-20 opacity-100" : "max-h-0 opacity-0"
            }`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold">Glow Color</span>
                <input
                  type="color"
                  value={customTheme.neonColor}
                  onChange={(e) => setCustomTheme({ neonColor: e.target.value })}
                  className="h-8 w-12 cursor-pointer overflow-hidden rounded-lg border-0 bg-transparent"
                />
              </div>
            </div>
          </div>

          <h3 className="mb-4 text-sm font-black uppercase tracking-widest text-foreground/40">Presets</h3>
          <div className="grid grid-cols-3 gap-2">
            {presets.map((p) => (
              <button
                key={p.id}
                onClick={() => setTheme(p.id)}
                className={`flex flex-col items-center gap-2 rounded-xl border-2 p-2 transition-all focus-ring ${
                  theme === p.id ? "border-primary bg-primary/5" : "border-transparent hover:bg-accent"
                }`}
              >
                <div
                  className="h-8 w-8 rounded-lg border border-border shadow-inner"
                  style={{ backgroundColor: p.color }}
                />
                <span className="text-[10px] font-bold">{p.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className={`overflow-hidden transition-all duration-300 ${
          theme === "custom" ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}>
          <div className="space-y-6 border-t border-border pt-6">
            <h3 className="text-sm font-black uppercase tracking-widest text-foreground/40">Customizer</h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold">Primary Color</span>
                <input
                  type="color"
                  value={customTheme.primary}
                  onChange={(e) => setCustomTheme({ primary: e.target.value })}
                  className="h-8 w-12 cursor-pointer overflow-hidden rounded-lg border-0 bg-transparent"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs font-bold">Gradient Mode</span>
                <button
                  onClick={() => setCustomTheme({ isGradient: !customTheme.isGradient })}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                    customTheme.isGradient
                      ? "bg-primary text-white shadow-lg shadow-primary/20"
                      : "bg-accent text-foreground/40"
                  }`}
                >
                  {customTheme.isGradient ? "Enabled" : "Disabled"}
                </button>
              </div>

              <div className={`overflow-hidden transition-all duration-300 ${
                customTheme.isGradient ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              }`}>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">Secondary Color</span>
                    <input
                      type="color"
                      value={customTheme.gradientColor2}
                      onChange={(e) => setCustomTheme({ gradientColor2: e.target.value })}
                      className="h-8 w-12 cursor-pointer overflow-hidden rounded-lg border-0 bg-transparent"
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">Rotation</span>
                      <span className="text-[10px] font-black text-primary">{customTheme.rotation}°</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="360"
                      value={customTheme.rotation}
                      onChange={(e) => setCustomTheme({ rotation: parseInt(e.target.value) })}
                      className="w-full h-1.5 bg-accent rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div
              className="h-12 w-full rounded-2xl border-2 border-border shadow-lg"
              style={{
                background: customTheme.isGradient
                  ? `linear-gradient(${customTheme.rotation}deg, ${customTheme.primary}, ${customTheme.gradientColor2})`
                  : customTheme.primary,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
