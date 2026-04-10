"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "@/components/ui/AppHeader";
import PageHero from "@/components/ui/PageHero";
import ScrollReveal from "@/components/ui/ScrollReveal";

const levels = [
  { id: "IGCSE", name: "IGCSE", description: "Standard Secondary", color: "from-blue-500 to-cyan-500", icon: "💎" },
  { id: "OLEVEL", name: "O Level", description: "General Certificate", color: "from-indigo-500 to-blue-600", icon: "🎓" },
  { id: "AS", name: "AS Level", description: "Advanced Subsidiary", color: "from-violet-500 to-purple-600", icon: "🧬" },
  { id: "A2", name: "A2 Level", description: "Full Advanced Level", color: "from-purple-600 to-fuchsia-600", icon: "🧪" },
];

export default function NotesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <AppHeader
        showBackButton
        backHref="/dashboard"
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Study Notes" },
        ]}
      />

      <main className="mx-auto max-w-7xl px-6 py-20 page-enter">
        <PageHero
          badgeIcon={
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-[1.5rem] bg-primary text-2xl shadow-lg shadow-primary/20 text-white">
              📚
            </span>
          }
          badge="Academic Library"
          title={<>Curated <span className="gradient-text italic">Notes.</span></>}
          subtitle="Surgical study guides designed for clarity. Integrated with examiner insights and 2024 syllabus updates."
        />

        <section className="animate-slide-up stagger-1">
          <div className="mb-10 flex items-center justify-between">
            <h2 className="text-2xl font-black tracking-tight">Select Level</h2>
            <div className="h-px flex-1 bg-border/40 mx-10 hidden sm:block" />
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {levels.map((level, idx) => (
              <ScrollReveal key={level.id} animation="slide-up" delay={idx * 80}>
                <Link
                  href={`/notes/${level.id}`}
                  className="group relative flex items-center gap-6 rounded-2xl border border-border bg-background p-8 transition-all hover:border-primary/50 hover:shadow-lg active:scale-[0.98] focus-ring"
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
              </ScrollReveal>
            ))}
          </div>
        </section>

        <ScrollReveal animation="scale-in" className="mt-32">
          <section>
            <div className="rounded-3xl border-2 border-dashed border-border bg-accent/10 p-16 text-center">
              <div className="mb-8 flex justify-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-primary/5 text-4xl shadow-sm">
                  ✨
                </div>
              </div>
              <h3 className="text-3xl font-black text-foreground tracking-tight">Expanding the Repository</h3>
              <p className="mt-4 text-lg text-foreground/40 max-w-xl mx-auto font-medium">
                Our academic team is indexing 500+ new topic notes for the May/June session. Need something specific?
              </p>
              <button className="mt-10 rounded-2xl bg-foreground px-10 py-4 text-sm font-black uppercase tracking-widest text-background transition-transform hover:scale-105 active:scale-95 focus-ring">
                Request a Subject
              </button>
            </div>
          </section>
        </ScrollReveal>
      </main>
    </div>
  );
}
