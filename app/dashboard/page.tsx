"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { StarrySky } from "@/components/StarrySky";

const levels = [
  { 
    id: "IGCSE", 
    name: "IGCSE", 
    description: "Standard Secondary", 
    color: "from-blue-500 to-cyan-500", 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M8 7h6"/><path d="M8 11h8"/></svg>
    ) 
  },
  { 
    id: "OLEVEL", 
    name: "O Level", 
    description: "General Certificate", 
    color: "from-indigo-500 to-blue-600", 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
    ) 
  },
  { 
    id: "AS", 
    name: "AS Level", 
    description: "Advanced Subsidiary", 
    color: "from-violet-500 to-purple-600", 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2 22 1-1h3l9-9"/><path d="M3 21v-3l9-9"/><path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l-3-3Z"/></svg>
    ) 
  },
  { 
    id: "A2", 
    name: "A2 Level", 
    description: "Full Advanced Level", 
    color: "from-purple-600 to-fuchsia-600", 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
    ) 
  },
];

export default function DashboardPage() {
  const [user, setUser] = useState<{ username: string } | null>(null);
  const [lastViewed, setLastViewed] = useState<{ id: string; name: string } | null>(null);
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem("user");
    const storedLastViewed = localStorage.getItem("lastViewed");
    
    if (!stored) {
      router.push("/login");
    } else {
      setUser(JSON.parse(stored));
    }
    
    if (storedLastViewed) {
      setLastViewed(JSON.parse(storedLastViewed));
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <StarrySky />
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <div className="flex items-center gap-4">
            <Link href="/" className="group flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white transition-transform group-hover:scale-110">
                <span className="text-lg font-bold italic">B</span>
              </div>
              <h1 className="text-lg font-black tracking-tighter text-foreground">Bulk<span className="text-primary">Papers</span></h1>
            </Link>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden items-center gap-2 sm:flex">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-black uppercase tracking-widest text-foreground/40">{user.username}</span>
            </div>
            <button 
              onClick={handleLogout} 
              className="rounded-lg bg-accent px-4 py-2 text-[10px] font-black uppercase tracking-widest transition-all hover:bg-primary hover:text-white active:scale-95"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-10">
        {/* Compact Welcome */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 animate-fade-up">
          <div>
            <div className="mb-3 inline-block rounded-md bg-primary/10 px-2 py-0.5 text-[9px] font-black uppercase tracking-widest text-primary">
              Glenrich Academic Portal
            </div>
            <h2 className="text-4xl font-black tracking-tighter sm:text-5xl leading-none">
              The World is Your <span className="text-primary italic">Syllabus.</span>
            </h2>
          </div>
          <p className="text-sm font-medium text-foreground/40 max-w-xs md:text-right">
            Access your Glenrich-specific study materials and past examination papers here.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          
          {/* Level Selection Grid */}
          <div className="lg:col-span-8">
            <section className="animate-fade-up stagger-1">
              <div className="mb-6 flex items-center gap-4">
                <h3 className="text-xl font-black tracking-tight whitespace-nowrap">Select Level</h3>
                <div className="h-px w-full bg-border/40" />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {levels.map((level, idx) => (
                  <Link
                    key={level.id}
                    href={`/level/${level.id}`}
                    className="group relative flex items-center gap-5 rounded-2xl border border-border bg-background p-5 transition-all hover:border-primary/50 hover:shadow-lg active:scale-[0.98]"
                  >
                    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${level.color} text-white shadow-lg shadow-primary/5 transition-all group-hover:scale-110 group-hover:rotate-3`}>
                      <div className="scale-75">{level.icon}</div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[9px] font-black uppercase tracking-widest text-foreground/40">{level.id}</span>
                        <span className="text-[9px] font-black uppercase tracking-widest text-primary opacity-0 group-hover:opacity-100 transition-opacity">Explore ↗</span>
                      </div>
                      <h4 className="text-lg font-black group-hover:text-primary transition-colors mt-0.5">{level.name}</h4>
                      <p className="text-[11px] font-medium text-foreground/40 mt-0.5 line-clamp-1">{level.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-6 lg:col-span-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {/* Recently Viewed */}
              <section className="animate-fade-up stagger-3 rounded-2xl border border-border bg-accent/5 p-6">
                <h3 className="mb-4 text-xs font-black uppercase tracking-widest text-foreground/40">History</h3>
                {lastViewed ? (
                  <Link 
                    href={`/level/${lastViewed.id}`}
                    className="group flex items-center gap-4 rounded-xl bg-background p-3 shadow-sm transition-all hover:ring-2 hover:ring-primary/10"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary text-white text-lg shadow-md shadow-primary/10">
                      📄
                    </div>
                    <div className="overflow-hidden">
                      <p className="truncate text-xs font-black text-foreground group-hover:text-primary leading-tight">{lastViewed.name}</p>
                      <p className="text-[9px] font-black uppercase tracking-widest text-foreground/20 mt-1">Resume Learning</p>
                    </div>
                  </Link>
                ) : (
                  <div className="rounded-xl border border-dashed border-border p-6 text-center bg-background/50">
                    <p className="text-[10px] font-bold text-foreground/20 italic">No history.</p>
                  </div>
                )}
              </section>

              {/* Study Streak */}
              <section className="animate-fade-up stagger-5 rounded-2xl border border-border p-6 flex items-center justify-between group bg-background hover:border-orange-500/30 transition-all">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-foreground/40">Continuity</p>
                  <p className="mt-0.5 text-2xl font-black text-foreground">12 <span className="text-[10px] opacity-40 italic">days</span></p>
                </div>
                <div className="h-12 w-12 rounded-xl bg-orange-500/5 flex items-center justify-center text-2xl group-hover:scale-110 group-hover:rotate-12 transition-all shadow-sm text-orange-500">
                  🔥
                </div>
              </section>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
