import Link from "next/link";
import { fetchPapers } from "@/lib/mockApi";
import { getLevelMeta, getSubjectById } from "@/lib/subjects";
import AppHeader from "@/components/ui/AppHeader";
import EmptyState from "@/components/ui/EmptyState";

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
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <AppHeader
        showBackButton
        backHref={`/level/${level}`}
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: levelMeta.name, href: `/level/${level}` },
          { label: subjectMeta?.name ?? subject },
        ]}
      />

      <main className="mx-auto max-w-5xl px-6 py-12 page-enter">
        <div className="mb-12 animate-slide-up">
          <div className="flex items-center gap-4 mb-6">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-[1.5rem] bg-primary text-2xl shadow-lg shadow-primary/20 text-white font-black italic">
              {level[0]}
            </span>
            <span className="rounded-xl bg-primary/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-primary">
              Paper Repository
            </span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-foreground sm:text-5xl">
            {subjectMeta?.name ?? subject} <span className="gradient-text">Papers</span>
          </h1>
          <p className="mt-4 text-lg text-foreground/50 font-medium">
            {subjectMeta?.description ?? "Browse available past papers."}
          </p>
        </div>

        {papers.length === 0 ? (
          <EmptyState
            icon="📂"
            title="No papers available yet"
            description="We're currently updating our library. Please check back later for the latest materials."
            actionLabel="Return to Subjects"
            actionHref={`/level/${level}`}
          />
        ) : (
          <div className="grid gap-4 animate-slide-up stagger-1">
            {papers.map((paper, index) => (
              <div
                key={index}
                className="group flex items-center justify-between rounded-2xl border border-border bg-background p-6 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-110">
                    <span className="text-xl font-bold">📄</span>
                  </div>
                  <div>
                    <h4 className="font-black text-foreground group-hover:text-primary transition-colors">{paper}</h4>
                    <div className="mt-1 flex items-center gap-3">
                      <span className="text-[10px] font-black uppercase tracking-widest text-foreground/30">PDF Document</span>
                      <div className="h-1 w-1 rounded-full bg-border" />
                      <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Official Release</span>
                    </div>
                  </div>
                </div>
                <button className="rounded-xl border border-border bg-background px-5 py-2.5 text-sm font-bold text-foreground transition-all hover:border-primary hover:bg-primary hover:text-white active:scale-95 focus-ring">
                  Download
                </button>
              </div>
            ))}
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-24 border-t border-border/40 pt-16">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-10 rounded-3xl bg-accent/10 p-12">
            <div>
              <h3 className="text-2xl font-black tracking-tight text-foreground">Missing a paper?</h3>
              <p className="mt-3 text-foreground/40 font-medium">Let us know and we&apos;ll add it to the repository.</p>
            </div>
            <div className="flex gap-4">
              <Link
                href={`/level/${level}`}
                className="rounded-2xl bg-primary px-8 py-4 text-sm font-black uppercase tracking-widest text-white shadow-xl shadow-primary/20 transition-all hover:scale-105 active:scale-95 focus-ring"
              >
                Back to {levelMeta.name}
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
