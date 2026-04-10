import Link from "next/link";
import { getNoteSlugs, getNoteBySlug } from "@/lib/notesService";
import SubjectSelector from "../../level/[level]/SubjectSelector";
import LevelTracker from "../../level/[level]/LevelTracker";
import AppHeader from "@/components/ui/AppHeader";
import PageHero from "@/components/ui/PageHero";
import EmptyState from "@/components/ui/EmptyState";
import RadialProgress from "@/components/ui/RadialProgress";
import NotesProgressSummary from "@/components/ui/NotesProgressSummary";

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

  const availableSubjects = Array.from(
    new Set(allNotes.map((n) => n!.subject.trim()).filter((s) => s.length > 0))
  ).sort();

  const filteredNotes = subject
    ? allNotes.filter((n) => n!.subject.trim().toLowerCase() === subject.toLowerCase())
    : allNotes;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <LevelTracker levelId={level} levelName={levelName} />
      <AppHeader
        showBackButton
        backHref="/notes"
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Notes", href: "/notes" },
          { label: levelName },
        ]}
      />

      <main className="mx-auto max-w-7xl px-6 py-20 page-enter">
        <PageHero
          badgeIcon={
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-[1.5rem] bg-primary text-2xl shadow-lg shadow-primary/20 text-white">
              📚
            </span>
          }
          badge={`${levelName} Library`}
          title={<>Subject <span className="gradient-text italic">Guides.</span></>}
          subtitle="Explaining complex concepts through simple, structured insights. Select a subject below to view available notes."
        />

        {/* Subject Selection */}
        <div className="mb-24 flex flex-col items-center justify-center animate-slide-up stagger-1">
          <p className="mb-6 text-[10px] font-black uppercase tracking-[0.3em] text-foreground/30">Target Subject</p>
          <div className="w-full max-w-md">
            <SubjectSelector subjects={availableSubjects} currentSubject={subject} />
          </div>
        </div>

        {subject ? (
          <div className="animate-slide-up">
            <NotesProgressSummary noteIds={filteredNotes.map(n => `${level}/${n!.slug}`)} />
            <div className="mb-12 flex items-center justify-between border-b border-border/40 pb-6">
              <div>
                <h2 className="text-3xl font-black tracking-tight">{subject}</h2>
                <p className="text-sm font-medium text-foreground/40 italic mt-1">Found {filteredNotes.length} curated guides</p>
              </div>
              <div className="h-px flex-1 bg-border/40 mx-10 hidden sm:block" />
            </div>

            {filteredNotes.length === 0 ? (
              <EmptyState
                icon="📝"
                title={`No notes for ${subject}`}
                description="We're currently indexing new resources for this subject. Check back shortly."
              />
            ) : (
              <div className="grid gap-6 animate-slide-up stagger-1">
                {filteredNotes.map((note, idx) => {
                  const icon = subjectIcons[note!.subject.toLowerCase()] || subjectIcons.default;
                  return (
                    <Link
                      key={note!.slug}
                      href={`/notes/${level}/${note!.slug}`}
                      className="group flex items-center justify-between rounded-2xl border border-border bg-background p-8 transition-all hover:border-primary/50 hover:shadow-lg active:scale-[0.98] focus-ring"
                      style={{ animationDelay: `${idx * 50}ms` }}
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
                      <div className="flex items-center gap-6">
                        <RadialProgress noteId={`${level}/${note!.slug}`} />
                        <span className="text-primary opacity-0 transition-all -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="animate-slide-up flex flex-col items-center justify-center p-24 text-center text-foreground/30 border-2 border-dashed border-border rounded-3xl stagger-2 bg-accent/5">
            <span className="text-6xl mb-8 opacity-20 transition-transform hover:scale-110 cursor-default animate-float">👆</span>
            <p className="text-2xl font-black tracking-tight text-foreground/40">Select a subject to begin retrieval.</p>
            <p className="mt-2 text-sm font-medium opacity-50">Choose from {availableSubjects.length} available categories for {levelName}.</p>
          </div>
        )}

        <div className="mt-32 border-t border-border/40 pt-20">
          <div className="rounded-3xl bg-foreground p-12 text-background sm:p-20 relative overflow-hidden shadow-2xl shadow-foreground/20">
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
              <button className="rounded-2xl bg-primary px-10 py-5 text-sm font-black uppercase tracking-widest text-white transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary/20 focus-ring">
                Submit Request
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
