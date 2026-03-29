import Link from "next/link";
import { fetchPapers } from "@/lib/mockApi";
import { getLevelMeta, getSubjectById } from "@/lib/subjects";

interface SubjectPageProps {
  params: Promise<{ level: string; subject: string }>;
}

export default async function SubjectPage({ params }: SubjectPageProps) {
  const { level, subject } = await params;
  const levelMeta = getLevelMeta(level);
  const subjectMeta = getSubjectById(level, subject);
  const result = await fetchPapers(level, subject);
  const papers = result.data;

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="group flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white transition-transform group-hover:rotate-12">
                <span className="text-lg font-bold">B</span>
              </div>
            </Link>
            <div className="mx-1 h-4 w-px bg-border" />
            <nav className="flex items-center gap-2 text-sm font-medium">
              <Link href="/dashboard" className="text-foreground/40 hover:text-foreground">
                Dashboard
              </Link>
              <span className="text-foreground/20">/</span>
              <Link href={`/level/${level}`} className="text-foreground/40 hover:text-foreground">
                {levelMeta.name}
              </Link>
              <span className="text-foreground/20">/</span>
              <span className="text-foreground">{subjectMeta?.name ?? subject}</span>
            </nav>
          </div>
          <Link href={`/level/${level}`} className="text-sm font-semibold text-primary hover:underline">
            ← Back to Subjects
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        <div className="mb-12 animate-fade-up">
          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            {subjectMeta?.name ?? subject} <span className="text-primary">Papers</span>
          </h1>
          <p className="mt-4 text-lg text-foreground/60">
            {subjectMeta?.description ?? "Browse available past papers."}
          </p>
        </div>

        {papers.length === 0 ? (
          <div className="flex animate-fade-up flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-accent/30 p-20 text-center stagger-1">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-background shadow-inner">
              <span className="text-4xl">📂</span>
            </div>
            <h3 className="text-xl font-bold text-foreground">No papers available yet</h3>
            <p className="mt-2 max-w-xs text-foreground/50">
              We&apos;re currently updating our library. Please check back later for the latest materials.
            </p>
            <Link
              href={`/level/${level}`}
              className="mt-8 rounded-xl bg-foreground px-6 py-3 text-sm font-bold text-background transition-transform hover:scale-105"
            >
              Return to Subjects
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 animate-fade-up stagger-1">
            {papers.map((paper, index) => (
              <div
                key={index}
                className="group flex items-center justify-between rounded-2xl border border-border bg-background p-6 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <span className="text-xl font-bold">📄</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground group-hover:text-primary">{paper}</h4>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-foreground/40">PDF Document</p>
                  </div>
                </div>
                <button className="rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-bold text-foreground transition-all hover:border-primary hover:bg-primary hover:text-white">
                  Download
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
