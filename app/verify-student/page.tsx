"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { StarrySky } from "@/components/StarrySky";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Suspense } from "react";

function VerifyContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const to = searchParams.get("to") || "/login";

  return (
    <div className="bg-background text-foreground selection:bg-primary/20 min-h-screen flex items-center justify-center p-6 overflow-hidden">
      <StarrySky interactive={false} speedMultiplier={0.3} />

      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[60%] w-[60%] rounded-full bg-primary/5 blur-[120px]" />

      <main className="relative z-10 max-w-2xl w-full text-center">
        <ScrollReveal animation="scale-in">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-yellow-500/20 bg-yellow-500/5 px-4 py-1.5 text-xs font-bold tracking-wider text-yellow-500 uppercase">
            ⚠️ Restricted Access
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[0.9] mb-8">
            Woah! You sure you&apos;re a <span className="gradient-text italic text-yellow-500">GIS Student?</span>
          </h1>

          <div className="space-y-6 text-xl text-foreground/60 font-medium leading-relaxed mb-12">
            <p>
              This is a <span className="text-foreground font-bold italic underline decoration-primary/30 underline-offset-4">closed project.  </span>
              It&apos;s built by a few tired GIS students who probably should be studying instead of writing code.
            </p>

            <div className="p-8 rounded-[2rem] border border-border bg-accent/5 backdrop-blur-sm text-left relative overflow-hidden group hover:border-primary/20 transition-all">
              <div className="absolute top-0 right-0 p-4 text-4xl opacity-10 group-hover:opacity-20 transition-opacity">🧐</div>
              <h3 className="text-sm font-black uppercase tracking-widest text-primary mb-4 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-primary" />
                Wait, what?
              </h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-3 italic">
                  <span className="text-primary font-bold">•</span>
                  If you&apos;re from some other school... please leave, you&apos;re making us nervous.
                </li>
                <li className="flex items-start gap-3 italic">
                  <span className="text-primary font-bold">•</span>
                  Everything here is unofficial and probably full of bugs (and tears).
                </li>
                <li className="flex items-start gap-3 italic">
                  <span className="text-primary font-bold">•</span>
                  By proceeding, you agree that we&apos;re not responsible for any brain rot.
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => router.push(to)}
              className="group relative flex items-center justify-center gap-3 overflow-hidden rounded-2xl bg-primary px-12 py-5 text-lg font-black text-primary-foreground shadow-2xl shadow-primary/30 transition-all hover:scale-105 active:scale-95 focus-ring"
            >
              Yes, I&apos;m sure 😩
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>

            <button
              onClick={() => router.push("/")}
              className="flex items-center justify-center rounded-2xl border border-border bg-background/50 px-12 py-5 text-lg font-bold backdrop-blur-sm transition-all hover:bg-accent focus-ring"
            >
              Wait, take me back
            </button>
          </div>

          <p className="mt-12 text-xs font-black uppercase tracking-widest text-foreground/20 italic">
            Built with ☕ and excessive sleep deprivation by GIS students.
          </p>
        </ScrollReveal>
      </main>
    </div>
  );
}

export default function VerifyStudent() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    }>
      <VerifyContent />
    </Suspense>
  );
}
