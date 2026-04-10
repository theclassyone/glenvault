import Link from "next/link";
import { fetchSubjects, fetchPapers } from "@/lib/mockApi";
import LevelTracker from "../../level/[level]/LevelTracker";
import SubjectSelector from "../../level/[level]/SubjectSelector";
import AppHeader from "@/components/ui/AppHeader";
import EmptyState from "@/components/ui/EmptyState";
import PageHero from "@/components/ui/PageHero";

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
      <AppHeader
        showBackButton
        backHref={`/level/${level}`}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: levelName, href: `/level/${level}` },
          ...(subject ? [{ label: subject }] : [{ label: "Papers" }]),
        ]}
        rightContent={
          <Link
            href={`/level/${level}`}
            className="text-xs font-black uppercase tracking-widest text-primary hover:text-primary/80 transition-colors flex items-center gap-2 group focus-ring"
          >
            <span className="transition-transform group-hover:-translate-x-1">←</span> Back
          </Link>
        }
      />

      <main className="mx-auto max-w-7xl px-6 py-20 page-enter">
        <PageHero
          badgeIcon={
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-[1.5rem] bg-primary text-2xl shadow-lg shadow-primary/20 text-white font-black italic">
              {level[0]}
            </span>
          }
          badge="Paper Repository"
          title={<>{levelName} <span className="gradient-text italic">Papers.</span></>}
          subtitle={`${levelDescriptions[level] || "Browse available past papers for this level."} Select your subject below to explore PDF documents.`}
        />

        {/* Subject Selection */}
        <div className="mb-24 flex flex-col items-center justify-center animate-slide-up stagger-1">
          <p className="mb-6 text-[10px] font-black uppercase tracking-[0.3em] text-foreground/30">Target Subject</p>
          <div className="w-full max-w-md">
            <SubjectSelector subjects={subjects} currentSubject={subject} />
          </div>
        </div>

        {subject ? (
          <div className="animate-slide-up">
            <div className="mb-12 flex items-center justify-between border-b border-border/40 pb-6">
              <div>
                <h2 className="text-3xl font-black tracking-tight">{subject}</h2>
                <p className="text-sm font-medium text-foreground/40 italic mt-1">Found {papers.length} archived documents</p>
              </div>
              <div className="h-px flex-1 bg-border/40 mx-10 hidden sm:block" />
            </div>

            {papers.length === 0 ? (
              <EmptyState
                icon="🗄️"
                title={`No papers indexed for ${subject}`}
                description="Our archival team is currently indexing documents for this subject. Check back shortly."
              />
            ) : (
              <div className="grid gap-6">
                {papers.map((paper, index) => (
                  <div
                    key={index}
                    className="group flex items-center justify-between rounded-2xl border border-border bg-background p-8 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
                    style={{ animationDelay: `${index * 50}ms` }}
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
                    <button className="rounded-2xl border border-border bg-background px-8 py-4 text-sm font-black uppercase tracking-widest text-foreground transition-all hover:bg-primary hover:text-white hover:border-primary active:scale-95 shadow-sm focus-ring">
                      Download
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="animate-slide-up flex flex-col items-center justify-center p-24 text-center text-foreground/30 border-2 border-dashed border-border rounded-3xl stagger-2 bg-accent/5">
            <span className="text-6xl mb-8 opacity-20 transition-transform hover:scale-110 cursor-default animate-float">👆</span>
            <p className="text-2xl font-black tracking-tight text-foreground/40">Select a subject to begin retrieval.</p>
            <p className="mt-2 text-sm font-medium opacity-50">Choose from {subjects.length} available categories for {levelName}.</p>
          </div>
        )}

        <div className="mt-32 border-t border-border/40 pt-20 animate-fade-in stagger-3">
          <div className="rounded-3xl bg-foreground p-12 text-background sm:p-20 relative overflow-hidden shadow-2xl shadow-foreground/20">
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
                <button className="rounded-2xl bg-primary px-10 py-5 text-sm font-black uppercase tracking-widest text-white transition-all hover:scale-105 active:scale-95 shadow-xl shadow-primary/20 focus-ring">
                  Request Paper
                </button>
                <button className="rounded-2xl border border-white/10 bg-white/5 px-10 py-5 text-sm font-black uppercase tracking-widest text-white backdrop-blur-md transition-all hover:bg-white/10 active:scale-95 focus-ring">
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
