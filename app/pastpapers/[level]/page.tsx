import Link from "next/link";
import { fetchSubjects, fetchPapers } from "@/lib/mockApi";
import LevelTracker from "../../level/[level]/LevelTracker";
import SubjectSelector from "../../level/[level]/SubjectSelector";

interface PastPapersLevelPageProps {
  params: Promise<{ level: string }>;
  searchParams: Promise<{ subject?: string }>;
}

const levelNames: Record<string, string> = {
  IGCSE: "IGCSE",
  OLEVEL: "O Level",
  AS: "AS Level",
  A2: "A2 Level",
};

const levelDescriptions: Record<string, string> = {
  IGCSE: "International General Certificate of Secondary Education",
  OLEVEL: "Ordinary Level Qualifications",
  AS: "Advanced Subsidiary Level",
  A2: "Advanced Level Full Qualification",
};

export default async function PastPapersLevelPage({ params, searchParams }: PastPapersLevelPageProps) {
  const { level } = await params;
  const { subject } = await searchParams;
  
  const subjectsResult = await fetchSubjects(level);
  const subjects = subjectsResult.data;
  
  let papers: string[] = [];
  if (subject) {
    const papersResult = await fetchPapers(level, subject);
    papers = papersResult.data;
  }

  const levelName = levelNames[level] || level;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <LevelTracker levelId={level} levelName={levelName} />
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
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
              <Link href={`/level/${level}`} className="text-foreground/40 hover:text-foreground transition-colors">
                {levelName}
              </Link>
              {subject && (
                <>
                  <span className="text-foreground/20">/</span>
                  <span className="text-primary italic truncate max-w-[150px]">{subject}</span>
                </>
              )}
            </nav>
          </div>
          <Link
            href={`/level/${level}`}
            className="text-xs font-black uppercase tracking-widest text-primary hover:text-primary/80 transition-colors flex items-center gap-2 group"
          >
            <span className="transition-transform group-hover:-translate-x-1">←</span> Back
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-20 animate-fade-up">
           <div className="flex items-center gap-4 mb-6">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-[1.5rem] bg-primary text-2xl shadow-lg shadow-primary/20 text-white font-black italic">
              {level[0]}
            </span>
            <span className="rounded-xl bg-primary/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-primary">
              Paper Repository
            </span>
          </div>
          <h1 className="text-6xl font-black tracking-tighter text-foreground sm:text-8xl leading-[0.9]">
            {levelName} <span className="text-primary italic">Papers.</span>
          </h1>
          <p className="mt-8 text-xl text-foreground/50 max-w-2xl font-medium leading-relaxed">
            {levelDescriptions[level] || "Browse available past papers for this level."} Select your subject below to explore PDF documents.
          </p>
        </div>

        {/* Subject Selection - Centered and More Visual */}
        <div className="mb-24 flex flex-col items-center justify-center animate-fade-up stagger-1">
          <p className="mb-6 text-[10px] font-black uppercase tracking-[0.3em] text-foreground/30">Target Subject</p>
          <div className="w-full max-w-md">
            <SubjectSelector subjects={subjects} currentSubject={subject} />
          </div>
        </div>

        {subject ? (
          <div className="animate-fade-up">
            <div className="mb-12 flex items-center justify-between border-b border-border/40 pb-6">
               <div>
                  <h2 className="text-3xl font-black tracking-tight">{subject}</h2>
                  <p className="text-sm font-medium text-foreground/40 italic mt-1">Found {papers.length} archived documents</p>
                </div>
                <div className="h-px flex-1 bg-border/40 mx-10 hidden sm:block" />
            </div>
            
            {papers.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-[3rem] border-2 border-dashed border-border bg-accent/20 p-32 text-center">
                <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-background shadow-sm">
                  <span className="text-3xl">🗄️</span>
                </div>
                <h3 className="text-2xl font-black text-foreground tracking-tight">No papers indexed for {subject}</h3>
                <p className="mt-4 max-w-xs text-foreground/40 font-medium">
                  Our archival team is currently indexing documents for this subject. Check back shortly.
                </p>
              </div>
            ) : (
              <div className="grid gap-6">
                {papers.map((paper, index) => (
                  <div 
                    key={index} 
                    className="group flex items-center justify-between rounded-[2rem] border border-border bg-background p-8 transition-all hover:border-primary/50 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]"
                  >
                    <div className="flex items-center gap-6">
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary/5 text-primary text-2xl transition-transform group-hover:scale-110">
                        📄
                      </div>
                      <div>
                        <h4 className="text-xl font-black text-foreground group-hover:text-primary transition-colors leading-tight">{paper}</h4>
                        <div className="mt-2 flex items-center gap-3">
                           <span className="text-[10px] font-black uppercase tracking-widest text-foreground/30">Portable Document Format</span>
                           <div className="h-1 w-1 rounded-full bg-border" />
                           <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Official Release</span>
                        </div>
                      </div>
                    </div>
                    <button className="rounded-2xl border border-border bg-background px-8 py-4 text-sm font-black uppercase tracking-widest text-foreground transition-all hover:bg-primary hover:text-white hover:border-primary active:scale-95 shadow-sm">
                      Download
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="animate-fade-up flex flex-col items-center justify-center p-24 text-center text-foreground/30 border-2 border-dashed border-border rounded-[3rem] stagger-2 bg-accent/5">
            <span className="text-6xl mb-8 opacity-20 transition-transform hover:scale-110 cursor-default animate-float">👆</span>
            <p className="text-2xl font-black tracking-tight text-foreground/40">Select a subject to begin retrieval.</p>
            <p className="mt-2 text-sm font-medium opacity-50">Choose from {subjects.length} available categories for {levelName}.</p>
          </div>
        )}

        <div className="mt-32 border-t border-border/40 pt-20 animate-fade-in stagger-3">
          <div className="rounded-[3rem] bg-foreground p-12 text-background sm:p-20 relative overflow-hidden shadow-2xl shadow-foreground/20">
             <div className="absolute top-[-20%] right-[-10%] h-[60%] w-[40%] rounded-full bg-primary/20 blur-[120px]" />
            
            <div className="relative z-10">
              <div className="mb-6 inline-block rounded-xl bg-primary/20 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-primary">
                Resource Requests
              </div>
              <h2 className="text-4xl font-black tracking-tighter sm:text-6xl max-w-2xl leading-[0.9] mb-8">
                Can&apos;t find what<br />
                <span className="text-primary italic">you need?</span>
              </h2>
              <p className="max-w-xl text-lg font-medium opacity-60 leading-relaxed mb-10">
                We prioritize additions based on user reports. If a specific paper or subject is missing from the {levelName} archive, notify us.
              </p>
              <div className="flex flex-wrap gap-6">
                <button className="rounded-2xl bg-primary px-10 py-5 text-sm font-black uppercase tracking-widest text-white transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary/20">
                  Request Paper
                </button>
                <button className="rounded-2xl border border-white/10 bg-white/5 px-10 py-5 text-sm font-black uppercase tracking-widest text-white backdrop-blur-md transition-all hover:bg-white/10 active:scale-95">
                  Request Subject
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
