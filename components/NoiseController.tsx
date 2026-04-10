"use client";

import React, { useState } from "react";
import { useNoises } from "@/lib/noiseContext";

const AVAILABLE_NOISES = [
  { name: "Bonfire", file: "Bonfire.ogg", type: "bonfire" },
  { name: "Brown Noise", file: "Brown Noise.ogg", type: "brown noise" },
  { name: "Closer Thunder", file: "Closer Thunder.ogg", type: "thunder" },
  { name: "Coastal Wind", file: "Coastal Wind.ogg", type: "wind" },
  { name: "Coffee Shop", file: "Coffee Shop.ogg", type: "coffee" },
  { name: "Distant Thunder", file: "Distant Thunder.ogg", type: "thunder" },
  { name: "Fan Sound", file: "Fan Sound.ogg", type: "default" },
  { name: "Meditation Time", file: "Meditation Time.ogg", type: "meditation" },
  { name: "Ocean Waves", file: "Ocean Waves.ogg", type: "ocean" },
  { name: "Pink Noise", file: "Pink Noise.ogg", type: "noise" },
  { name: "Pouring Rain", file: "Pouring Rain.ogg", type: "rain" },
  { name: "Rain Drops", file: "Rain Drops.ogg", type: "rain" },
  { name: "Summer Night", file: "Summer Night.ogg", type: "night" },
  { name: "White Noise", file: "White Noise.ogg", type: "noise" },
];

const NoiseIcon = ({ type }: { type: string }) => {
  switch (type.toLowerCase()) {
    case "rain":
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/></svg>
      );
    case "thunder":
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="m13 12-3 5h4l-3 5"/></svg>
      );
    case "coffee":
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/></svg>
      );
    case "wind":
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.8 19.6A2 2 0 1 0 14 16H2"/><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/><path d="M9.8 4.4A2 2 0 1 1 11 8H2"/></svg>
      );
    case "bonfire":
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5Z"/></svg>
      );
    case "brown noise":
    case "noise":
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 12h10"/><path d="M7 8h10"/><path d="M7 16h10"/></svg>
      );
    case "meditation":
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>
      );
    case "ocean":
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/></svg>
      );
    case "night":
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
      );
    default:
      return (
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/></svg>
      );
  }
};

export function NoiseController() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAddMenuOpen, setIsAddMenuOpen] = useState(false);
  const { activeNoises, addNoise, removeNoise, updateVolume, toggleLoop, seek } = useNoises();

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  // Only show if user is logged in
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  React.useEffect(() => {
    const checkLogin = () => {
      setIsLoggedIn(!!localStorage.getItem("user"));
    };
    checkLogin();
    window.addEventListener("storage", checkLogin);
    return () => window.removeEventListener("storage", checkLogin);
  }, []);

  if (!isLoggedIn) return null;

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent border-2 border-border text-foreground/60 shadow-2xl shadow-black/5 transition-all hover:scale-110 hover:border-primary hover:text-primary active:scale-95 focus-ring"
        aria-label="Background Noises"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-[60]" onClick={() => {setIsOpen(false); setIsAddMenuOpen(false);}} />
          <div className="absolute right-0 top-20 z-[70] w-[28rem] rounded-3xl border border-border bg-background p-6 shadow-2xl backdrop-blur-xl animate-scale-in">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-sm font-black uppercase tracking-widest text-foreground/40">Background Noises</h3>
              <button 
                onClick={() => setIsAddMenuOpen(!isAddMenuOpen)}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/20 hover:scale-110 active:scale-95 transition-transform"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="5" y2="19"/><line x1="5" x2="19" y1="12" y2="12"/></svg>
              </button>
            </div>

            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
              {activeNoises.length === 0 ? (
                <div className="py-8 text-center">
                  <p className="text-xs font-bold text-foreground/20 italic">No active sounds. Add one to focus.</p>
                </div>
              ) : (
                activeNoises.map((noise) => {
                  const info = AVAILABLE_NOISES.find(n => n.file === noise.file);
                  const progress = noise.duration > 0 ? (noise.currentTime / noise.duration) * 100 : 0;
                  
                  return (
                    <div key={noise.file} className="rounded-2xl border border-border bg-accent/5 p-5 animate-slide-up">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-background text-primary shadow-sm">
                            <NoiseIcon type={info?.type || "default"} />
                          </div>
                          <div>
                            <span className="text-sm font-black uppercase tracking-wider">{noise.name}</span>
                            <div className="flex items-center gap-2 mt-0.5">
                              <span className="text-[9px] font-bold text-foreground/30">{formatTime(noise.currentTime)} / {formatTime(noise.duration)}</span>
                            </div>
                          </div>
                        </div>
                        <button 
                          onClick={() => removeNoise(noise.file)}
                          className="text-foreground/20 hover:text-red-500 transition-colors p-2"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                        </button>
                      </div>

                      {/* Timeline */}
                      <div className="mb-6 space-y-2">
                        <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-accent/50 group cursor-pointer" onClick={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          const x = e.clientX - rect.left;
                          const pct = x / rect.width;
                          seek(noise.file, pct * noise.duration);
                        }}>
                          <div 
                            className="h-full bg-primary/40 transition-all"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-6">
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-widest text-foreground/30">Volume</span>
                            <span className="text-[10px] font-black text-primary">{Math.round(noise.volume * 100)}%</span>
                          </div>
                          <input 
                            type="range"
                            min="0"
                            max="1"
                            step="0.01"
                            value={noise.volume}
                            onChange={(e) => updateVolume(noise.file, parseFloat(e.target.value))}
                            className="w-full h-1.5 bg-accent rounded-lg appearance-none cursor-pointer accent-primary"
                          />
                        </div>
                        <button 
                          onClick={() => toggleLoop(noise.file)}
                          className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all ${noise.isLooping ? "bg-primary/10 text-primary shadow-inner" : "bg-accent text-foreground/20"}`}
                          title="Toggle Loop"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 7V3h-4"/><path d="M3 17v4h4"/><path d="M21 3.5c0 1.5-1 2.5-2.5 2.5s-2.5-1-2.5-2.5S17 1 18.5 1 21 2 21 3.5zM3 20.5c0-1.5 1-2.5 2.5-2.5S8 19 8 20.5 7 23 5.5 23 3 22 3 20.5z"/><path d="M11 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0z"/></svg>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {isAddMenuOpen && (
              <div className="absolute right-0 top-20 z-[80] w-72 rounded-2xl border border-border bg-background p-4 shadow-xl animate-scale-in">
                <h4 className="mb-3 text-[10px] font-black uppercase tracking-widest text-foreground/40">Add Noise</h4>
                <div className="space-y-1 max-h-[300px] overflow-y-auto pr-1 custom-scrollbar">
                  {AVAILABLE_NOISES.filter(n => !activeNoises.find(an => an.file === n.file)).map((noise) => (
                    <button
                      key={noise.file}
                      onClick={() => addNoise(noise.name, noise.file, noise.type)}
                      className="flex w-full items-center gap-3 rounded-lg p-2.5 text-left text-xs font-bold transition-all hover:bg-primary/5 hover:text-primary"
                    >
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/50">
                        <NoiseIcon type={noise.type} />
                      </div>
                      {noise.name}
                    </button>
                  ))}
                  {AVAILABLE_NOISES.filter(n => !activeNoises.find(an => an.file === n.file)).length === 0 && (
                    <p className="p-2 text-[10px] font-bold text-foreground/20 italic">All sounds added.</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
