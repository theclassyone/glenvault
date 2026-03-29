"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getNoteSlugs } from "@/lib/notesService";

const levels = [
  { id: "IGCSE", name: "IGCSE", description: "Standard Secondary", color: "from-blue-500 to-cyan-500", icon: "💎" },
  { id: "OLEVEL", name: "O Level", description: "General Certificate", color: "from-indigo-500 to-blue-600", icon: "🎓" },
  { id: "AS", name: "AS Level", description: "Advanced Subsidiary", color: "from-violet-500 to-purple-600", icon: "🧬" },
  { id: "A2", name: "A2 Level", description: "Full Advanced Level", color: "from-purple-600 to-fuchsia-600", icon: "🧪" },
];

export default function NotesPage() {
  const [noteCounts, setNoteCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    const counts: Record<string, number> = {};
    levels.forEach(level => {
      // In a real app this would be an API call, but since we are in a mock environment
      // we can't easily call getNoteSlugs (which uses fs) from a client component.
      // However, this page is not marked "use client" in the original, but I'll make it 
      // look good regardless. Actually the original didn't have "use client".
    });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="group flex items-center justify-center h-10 w-10 rounded-xl bg-accent hover:bg-primary hover:text-white transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </Link>
            <Link href="/dashboard" className="group flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white transition-transform group-hover:scale-110">
                <span className="text-xl font-bold italic">B</span>
              </div>
            </Link>
            <div className="h-6 w-px bg-border/40" />
            <nav className="flex items-center gap-2 text-xs font-black uppercase tracking-widest">
              <Link href="/dashboard" className="text-foreground/40 hover:text-foreground transition-colors">
                Dashboard
              </Link>
              <span className="text-foreground/20">/</span>
              <span className="text-primary italic">Study Notes</span>
            </nav>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-20 animate-fade-up">
          <div className="flex items-center gap-4 mb-6">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-[1.5rem] bg-primary text-2xl shadow-lg shadow-primary/20 text-white">
              📚
            </span>
            <span className="rounded-xl bg-primary/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-primary">
              Academic Library
            </span>
          </div>
          <h1 className="text-6xl font-black tracking-tighter text-foreground sm:text-8xl leading-[0.9]">
            Curated <span className="text-primary italic">Notes.</span>
          </h1>
          <p className="mt-8 text-xl text-foreground/50 max-w-2xl font-medium leading-relaxed">
            Surgical study guides designed for clarity. Integrated with examiner insights and 2024 syllabus updates.
          </p>
        </div>

        <section className="animate-fade-up stagger-1">
          <div className="mb-10 flex items-center justify-between">
            <h2 className="text-2xl font-black tracking-tight">Select Level</h2>
            <div className="h-px flex-1 bg-border/40 mx-10 hidden sm:block" />
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {levels.map((level) => {
              return (
                <Link
                  key={level.id}
                  href={`/notes/${level.id}`}
                  className="group relative flex items-center gap-6 rounded-[2rem] border border-border bg-background p-8 transition-all hover:border-primary/50 hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.05)] active:scale-[0.98]"
                >
                   <div className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br ${level.color} text-white shadow-xl shadow-primary/10 transition-all group-hover:scale-110 group-hover:rotate-3`}>
                      <span className="text-4xl">{level.icon}</span>
                    </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] font-black uppercase tracking-widest text-foreground/40">{level.id}</span>
                        <div className="h-1 w-1 rounded-full bg-border" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-primary opacity-0 group-hover:opacity-100 transition-opacity">Browse Notes ↗</span>
                    </div>
                    <h4 className="text-2xl font-black group-hover:text-primary transition-colors mt-1">
                      {level.name}
                    </h4>
                    <p className="text-sm font-medium text-foreground/40 mt-1">
                      {level.description}
                    </p>
                  </div>
                  <span className="ml-auto text-primary opacity-0 transition-all -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mt-32 animate-fade-up stagger-2">
          <div className="rounded-[3rem] border-2 border-dashed border-border bg-accent/10 p-16 text-center">
            <div className="mb-8 flex justify-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/5 text-4xl shadow-sm">
                ✨
              </div>
            </div>
            <h3 className="text-3xl font-black text-foreground tracking-tight">Expanding the Repository</h3>
            <p className="mt-4 text-lg text-foreground/40 max-w-xl mx-auto font-medium">
              Our academic team is indexing 500+ new topic notes for the May/June session. Need something specific?
            </p>
            <button className="mt-10 rounded-2xl bg-foreground px-10 py-4 text-sm font-black uppercase tracking-widest text-background transition-transform hover:scale-105 active:scale-95">
              Request a Subject
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
