"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { StarrySky } from "@/components/StarrySky";

const QUOTES = [
  "The square root of progress is often found in the library at 3 AM.",
  "Everything is theoretically impossible, until it is done. Or until the deadline passes.",
  "I think, therefore I am... probably supposed to be studying right now.",
  "The best way to predict the future is to create it, or just check the marking scheme.",
  "Success is not final, failure is not fatal: it is the courage to continue that counts. Also, drink water."
];

export default function Home() {
  const [user, setUser] = useState<{ username: string } | null>(null);
  const [lastViewed, setLastViewed] = useState<{ id: string; name: string } | null>(null);
  const [mounted, setMounted] = useState(false);
  const [quote] = useState(() => QUOTES[Math.floor(Math.random() * QUOTES.length)]);

  useEffect(() => {
    setMounted(true);
    const storedUser = localStorage.getItem("user");
    const storedLastViewed = localStorage.getItem("lastViewed");
    
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (storedLastViewed) {
      setLastViewed(JSON.parse(storedLastViewed));
    }
  }, []);

  if (!mounted) return null;

  // --- Onboarding View (Not Logged In) ---
  if (!user) {
    return (
      <div className="bg-background text-foreground selection:bg-primary/20">
        {/* Navigation */}
        <nav className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/60 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                <span className="text-xl font-bold italic">B</span>
              </div>
              <span className="text-xl font-black tracking-tighter">Bulk<span className="text-primary">Papers</span></span>
            </div>
            <div className="hidden items-center gap-8 text-sm font-bold text-foreground/60 md:flex">
              <a href="#about" className="transition-colors hover:text-primary">The Vibe</a>
              <a href="#wip" className="transition-colors hover:text-primary">Cooking</a>
              <a href="#faq" className="transition-colors hover:text-primary">Wait, What?</a>
              <Link href="/credits" className="transition-colors hover:text-primary">Credits</Link>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/login" className="text-sm font-bold text-foreground/60 transition-colors hover:text-primary">Sign In</Link>
              <Link href="/signup" className="rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:scale-105 active:scale-95">
                Join Us
              </Link>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-20">
          <div className="absolute top-[-10%] left-[-10%] h-[50%] w-[50%] rounded-full bg-blue-500/10 blur-[120px] animate-pulse" />
          <div className="absolute bottom-[10%] right-[-10%] h-[50%] w-[50%] rounded-full bg-primary/10 blur-[120px] animate-pulse" />
          
          <main className="z-10 flex flex-col items-center gap-8 text-center">
            <div className="animate-fade-up">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-bold tracking-wider text-primary uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
                </span>
                Just for GIS students
              </div>
              <h1 className="text-7xl font-black tracking-tight sm:text-9xl leading-[0.9]">
                Study <span className="text-primary italic">Together.</span><br />
                Succeed Alone.
              </h1>
            </div>
            
            <p className="max-w-[600px] animate-fade-up text-xl leading-relaxed text-foreground/60 stagger-1 font-medium">
              A private collection of past papers and notes. 
              Built so we can all stop stressing over where to find resources.
            </p>
            
            <div className="flex animate-fade-up flex-col gap-4 sm:flex-row stagger-2">
              <Link
                href="/login"
                className="group relative flex items-center justify-center gap-3 overflow-hidden rounded-2xl bg-primary px-12 py-5 text-lg font-black text-primary-foreground shadow-2xl shadow-primary/30 transition-all hover:scale-105 active:scale-95"
              >
                Access Portal
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
              
              <a
                href="#about"
                className="flex items-center justify-center rounded-2xl border border-border bg-background/50 px-12 py-5 text-lg font-bold backdrop-blur-sm transition-all hover:bg-accent"
              >
                Learn More
              </a>
            </div>
          </main>
        </section>

        {/* Level Grid */}
        <section className="py-24 px-6 border-y border-border/40 bg-accent/5">
           <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
               {['IGCSE', 'O Level', 'AS Level', 'A2 Level'].map((level, idx) => (
                 <div key={idx} className="group relative rounded-3xl border border-border bg-background p-8 transition-all hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5">
                   <h3 className="text-4xl font-black text-foreground/10 transition-colors group-hover:text-primary/20">{level[0]}</h3>
                   <p className="mt-4 text-2xl font-black">{level}</p>
                 </div>
               ))}
            </div>
           </div>
        </section>

        {/* Why Us / About Section */}
        <section id="about" className="py-32 px-6">
          <div className="mx-auto max-w-3xl">
            <div className="group relative rounded-[2.5rem] border-2 border-primary/20 bg-primary/5 p-12 text-center transition-all hover:bg-background hover:shadow-2xl hover:shadow-primary/5">
              <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-background text-5xl shadow-sm transition-transform group-hover:scale-110 group-hover:rotate-12">🎓</div>
              <h3 className="text-3xl font-black mb-4">Made by GIS students, for GIS students :D</h3>
              <p className="text-xl text-foreground/60 leading-relaxed font-medium">
                Just a bunch of us trying to make revision less of a pain. No ads, no nonsense, just the stuff you actually need for your mocks and CAIEs.
              </p>
            </div>
          </div>
        </section>

        {/* WIP Feature Showcase */}
        <section id="wip" className="bg-primary/5 py-32 px-6 overflow-hidden relative border-y border-primary/10">
          <div className="absolute top-0 left-0 w-full h-full opacity-[0.05] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
          
          <div className="mx-auto max-w-7xl relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-20">
              <div className="flex-1">
                <div className="mb-6 inline-block rounded-xl bg-primary/10 px-4 py-2 text-sm font-black text-primary uppercase tracking-widest">
                  Coming Soon
                </div>
                <h2 className="text-5xl font-black tracking-tight sm:text-8xl mb-8 leading-[0.9]">
                  Smart <span className="text-primary">Mocks</span>
                </h2>
                <p className="text-2xl text-foreground/60 leading-relaxed mb-10 font-medium">
                  We're building a tool to generate custom mock papers so you can practice exactly what you're weak at.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    "Algorithm-based checking",
                    "Topic-based question sets",
                    "Peer-to-peer sharing",
                    "Revision progress tracking"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-lg font-bold text-foreground/80">
                      <div className="h-6 w-6 rounded-full bg-primary flex items-center justify-center text-[10px] text-primary-foreground">✓</div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1 w-full relative">
                <div className="relative rounded-[3rem] border border-primary/20 bg-background p-12 shadow-[0_32px_64px_-16px_rgba(37,99,235,0.2)]">
                  <div className="space-y-6 opacity-40 blur-[2px]">
                    <div className="h-4 w-3/4 rounded-full bg-accent" />
                    <div className="h-48 w-full rounded-3xl bg-accent/50 flex items-center justify-center border-2 border-dashed border-primary/30">
                      <span className="text-xs font-black uppercase tracking-widest text-primary">In the works...</span>
                    </div>
                    <div className="h-4 w-1/2 rounded-full bg-accent" />
                    <div className="h-4 w-5/6 rounded-full bg-accent" />
                  </div>
                  {/* Floating Elements */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-primary p-8 shadow-2xl animate-float ring-8 ring-background">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center text-xl">⚡</div>
                      <span className="text-lg font-black text-primary-foreground whitespace-nowrap">GIS Exam Engine</span>
                    </div>
                    <div className="h-2 w-48 rounded-full bg-white/20 overflow-hidden">
                      <div className="h-full w-2/3 bg-white rounded-full" />
                    </div>
                    <p className="mt-3 text-[10px] font-black text-primary-foreground/60 uppercase tracking-widest">Cooking...</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-32 px-6">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-5xl font-black text-center mb-20 tracking-tight">Got <span className="text-primary italic">Questions?</span></h2>
            <div className="grid grid-cols-1 gap-8 text-left">
              {[
                { q: "Who can use this?", a: "BulkPapers is just for us—students and staff at Glenrich. Use your school ID to get in." },
                { q: "Is this official school software?", a: "Nope! It's just a student project to help everyone stay organized for exams." },
                { q: "Are the notes reliable?", a: "Yeah, they're compiled by students who've already topped these subjects, following the latest mark schemes." },
                { q: "Where are the notes even from?", a: "Most are sourced from SaveMyExams, but we've gathered them into one place and formatted them specifically for GIS students to make revision easier." },
                { q: "Can I help out?", a: "For sure! If you've got good notes or resources, contact Easir, Siam or Sadad at school." }
              ].map((faq, idx) => (
                <div key={idx} className="group rounded-[2rem] border border-border p-8 transition-all hover:bg-accent/10">
                  <h4 className="text-xl font-black mb-3 text-primary flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                    {faq.q}
                  </h4>
                  <p className="text-lg text-foreground/50 leading-relaxed font-medium ml-4.5">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer className="border-t border-border/40 bg-accent/5 py-20">
          <div className="mx-auto max-w-7xl px-6 text-center">
            <div className="flex flex-col items-center gap-6">
               <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
                <span className="text-2xl font-bold italic">B</span>
              </div>
              <p className="text-lg font-bold text-foreground/40">&copy; {new Date().getFullYear()} BulkPapers. Built with ☕ and 😭 by GIS students.</p>
              <div className="flex gap-8 text-sm font-black uppercase tracking-widest text-foreground/60">
                <Link href="/credits" className="hover:text-primary transition-colors">Credits</Link>
                <a href="#" className="hover:text-primary transition-colors">Don't Sue Us</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  // --- Home View (Logged In) ---

  return (
    <div className="relative min-h-screen bg-background flex flex-col items-center justify-center p-6 overflow-hidden selection:bg-primary/20">
      <StarrySky />
      {/* Background Quote */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none p-12 overflow-hidden">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-foreground/[0.03] leading-tight text-center uppercase tracking-tighter max-w-5xl">
          {quote}
        </h2>
      </div>

      <div className="relative z-10 w-full max-w-2xl animate-fade-up">
        <div className="text-center mb-12">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-primary">
            Glenrich Learning Hub
          </div>
          <h1 className="text-6xl font-black tracking-tighter text-foreground leading-[0.9] mb-4">
            Welcome back,<br />
            <span className="text-primary italic">{user.username}</span>
          </h1>
          <p className="text-xl font-medium text-foreground/40">Ready to go back to studying?</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link href="/dashboard" className="rounded-2xl bg-primary px-12 py-5 text-lg font-black uppercase tracking-widest text-primary-foreground shadow-2xl shadow-primary/25 transition-all hover:scale-105 active:scale-95 text-center">
            Enter Dashboard
          </Link>
          <button 
            onClick={() => { localStorage.removeItem("user"); window.location.reload(); }}
            className="rounded-2xl border-2 border-border bg-background px-12 py-5 text-lg font-black uppercase tracking-widest hover:bg-accent transition-all active:scale-95 text-center"
          >
            Sign Out
          </button>
        </div>

        {/* Recent Activity */}
        <div className="max-w-md mx-auto">
          <div className="rounded-[2rem] border-2 border-border bg-background/50 backdrop-blur-sm p-8 shadow-sm">
            <h3 className="mb-6 text-lg font-black tracking-tight text-center uppercase tracking-widest text-foreground/40">Recent activity</h3>
            {lastViewed ? (
              <Link 
                href={`/level/${lastViewed.id}`}
                className="group flex items-center gap-4 rounded-2xl bg-accent/40 p-5 transition-all hover:bg-primary/5 hover:ring-2 hover:ring-primary/20"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground text-2xl shadow-lg shadow-primary/20 transition-transform group-hover:scale-110">
                  📄
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="truncate font-black text-foreground group-hover:text-primary">{lastViewed.name}</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-foreground/30 mt-1 italic text-left">Last Resumed</p>
                </div>
              </Link>
            ) : (
              <div className="rounded-2xl border-2 border-dashed border-border p-10 text-center bg-accent/5">
                <p className="text-sm font-bold text-foreground/30 italic">No history recorded yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
