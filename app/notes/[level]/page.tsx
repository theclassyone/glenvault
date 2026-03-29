import Link from "next/link";
import { getNoteSlugs, getNoteBySlug } from "@/lib/notesService";
import SubjectSelector from "../../level/[level]/SubjectSelector";
import LevelTracker from "../../level/[level]/LevelTracker";

interface NotesLevelPageProps {
  params: Promise<{ level: string }>;
  searchParams: Promise<{ subject?: string }>;
}

const levelNames: Record<string, string> = {
  IGCSE: "IGCSE",
  OLEVEL: "O Level",
  AS: "AS Level",
  A2: "A2 Level",
};

const subjectIcons: Record<string, string> = {
  mathematics: "📐",
  physics: "⚡",
  chemistry: "🧪",
  biology: "🧬",
  "computer-science": "💻",
  economics: "📊",
  business: "📈",
  law: "⚖️",
  psychology: "🧠",
  default: "📝",
};

export default async function NotesLevelPage({ params, searchParams }: NotesLevelPageProps) {
  const { level } = await params;
  const { subject } = await searchParams;
  const slugs = getNoteSlugs(level);
  const allNotes = slugs.map((slug) => getNoteBySlug(level, slug)).filter(Boolean);

  const levelName = levelNames[level] || level;

  // Get unique subjects for the selector
  const availableSubjects = Array.from(
    new Set(allNotes.map((n) => n!.subject.trim()).filter((s) => s.length > 0))
  ).sort();

  // Filter notes by subject if selected
  const filteredNotes = subject
    ? allNotes.filter((n) => n!.subject.trim().toLowerCase() === subject.toLowerCase())
    : allNotes;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <LevelTracker levelId={level} levelName={levelName} />
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/notes" className="group flex items-center justify-center h-10 w-10 rounded-xl bg-accent hover:bg-primary hover:text-white transition-all">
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
              <Link href="/notes" className="text-foreground/40 hover:text-foreground transition-colors">
                Notes
              </Link>
              <span className="text-foreground/20">/</span>
              <span className="text-primary italic">{levelName}</span>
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
              {levelName} Library
            </span>
          </div>
          <h1 className="text-6xl font-black tracking-tighter text-foreground sm:text-8xl leading-[0.9]">
            Subject <span className="text-primary italic">Guides.</span>
          </h1>
          <p className="mt-8 text-xl text-foreground/50 max-w-2xl font-medium leading-relaxed">
            Explaining complex concepts through simple, structured insights. Select a subject below to view available notes.
          </p>
        </div>

        {/* Subject Selection - Matching Past Papers UI */}
        <div className="mb-24 flex flex-col items-center justify-center animate-fade-up stagger-1">
          <p className="mb-6 text-[10px] font-black uppercase tracking-[0.3em] text-foreground/30">Target Subject</p>
          <div className="w-full max-w-md">
            <SubjectSelector subjects={availableSubjects} currentSubject={subject} />
          </div>
        </div>

        {subject ? (
          <div className="animate-fade-up">
            <div className="mb-12 flex items-center justify-between border-b border-border/40 pb-6">
               <div>
                  <h2 className="text-3xl font-black tracking-tight">{subject}</h2>
                  <p className="text-sm font-medium text-foreground/40 italic mt-1">Found {filteredNotes.length} curated guides</p>
                </div>
                <div className="h-px flex-1 bg-border/40 mx-10 hidden sm:block" />
            </div>

            {filteredNotes.length === 0 ? (
              <div className="flex animate-fade-up flex-col items-center justify-center rounded-[3rem] border-2 border-dashed border-border bg-accent/20 p-32 text-center">
                <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-background shadow-sm">
                  <span className="text-3xl">📝</span>
                </div>
                <h3 className="text-2xl font-black text-foreground tracking-tight">No notes for {subject}</h3>
                <p className="mt-4 max-w-xs text-foreground/40 font-medium">
                  We&apos;re currently indexing new resources for this subject. Check back shortly.
                </p>
              </div>
            ) : (
              <div className="grid gap-6 animate-fade-up stagger-1">
                {filteredNotes.map((note) => {
                  const icon = subjectIcons[note!.subject.toLowerCase()] || subjectIcons.default;
                  return (
                    <Link
                      key={note!.slug}
                      href={`/notes/${level}/${note!.slug}`}
                      className="group flex items-center justify-between rounded-[2rem] border border-border bg-background p-8 transition-all hover:border-primary/50 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] active:scale-[0.98]"
                    >
                      <div className="flex items-center gap-8">
                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-accent text-4xl transition-all group-hover:scale-110 group-hover:bg-primary/5 group-hover:rotate-3">
                          {icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <span className="rounded-lg bg-primary/5 px-2.5 py-1 text-[10px] font-black uppercase tracking-widest text-primary">
                              {note!.subject}
                            </span>
                            <div className="h-1 w-1 rounded-full bg-border" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-foreground/30">
                              Updated {note!.lastUpdated}
                            </span>
                          </div>
                          <h3 className="text-2xl font-black text-foreground group-hover:text-primary transition-colors">
                            {note!.title}
                          </h3>
                          <p className="mt-2 text-sm font-medium text-foreground/40 max-w-xl">
                            {note!.description}
                          </p>
                        </div>
                      </div>
                      <span className="text-primary opacity-0 transition-all -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="animate-fade-up flex flex-col items-center justify-center p-24 text-center text-foreground/30 border-2 border-dashed border-border rounded-[3rem] stagger-2 bg-accent/5">
            <span className="text-6xl mb-8 opacity-20 transition-transform hover:scale-110 cursor-default animate-float">👆</span>
            <p className="text-2xl font-black tracking-tight text-foreground/40">Select a subject to begin retrieval.</p>
            <p className="mt-2 text-sm font-medium opacity-50">Choose from {availableSubjects.length} available categories for {levelName}.</p>
          </div>
        )}

        <div className="mt-32 border-t border-border/40 pt-20">
          <div className="rounded-[3rem] bg-foreground p-12 text-background sm:p-20 relative overflow-hidden shadow-2xl shadow-foreground/20">
            <div className="absolute top-[-20%] right-[-10%] h-[60%] w-[40%] rounded-full bg-primary/20 blur-[120px]" />
            <div className="relative z-10">
              <div className="mb-6 inline-block rounded-xl bg-primary/20 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-primary">
                Collaborative Growth
              </div>
              <h2 className="text-4xl font-black tracking-tighter sm:text-6xl max-w-2xl leading-[0.9] mb-8">
                Missing something crucial?<br />
                <span className="text-primary italic">Let us know.</span>
              </h2>
              <p className="max-w-xl text-lg font-medium opacity-60 leading-relaxed mb-10">
                We prioritize content based on student demand. Request a specific topic or subject and our team will get to work.
              </p>
              <button className="rounded-2xl bg-primary px-10 py-5 text-sm font-black uppercase tracking-widest text-white transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary/20">
                Submit Request
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
