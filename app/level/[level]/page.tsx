import Link from "next/link";
import LevelTracker from "./LevelTracker";
import AppHeader from "@/components/ui/AppHeader";

interface LevelPageProps {
  params: Promise<{ level: string }>;
}

const levelNames: Record<string, string> = {
  IGCSE: "IGCSE",
  OLEVEL: "O Level",
  AS: "AS Level",
  A2: "A2 Level",
};

export default async function LevelPage({ params }: LevelPageProps) {
  const { level } = await params;

  const levelName = levelNames[level] || level;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <LevelTracker levelId={level} levelName={levelName} />
      <AppHeader
        showBackButton
        backHref="/dashboard"
        breadcrumbs={[
          { label: "Dashboard", href: "/dashboard" },
          { label: levelName },
        ]}
      />

      <main className="mx-auto max-w-7xl px-6 py-32 flex flex-col items-center justify-center text-center page-enter">
        <div className="animate-slide-up max-w-3xl">
          <div className="mb-6 inline-block rounded-xl bg-primary/10 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-primary">
            {levelName} Selection
          </div>
          <h1 className="text-6xl font-black tracking-tighter sm:text-8xl leading-[0.9] mb-8">
            What are we <br /><span className="gradient-text italic">learning today?</span>
          </h1>
          <p className="text-xl text-foreground/50 font-medium mb-16">
            Select your preferred resource type to continue with your {levelName} studies.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full">
            <Link
              href={`/notes/${level}`}
              className="group relative flex flex-col items-center gap-8 rounded-3xl border-2 border-border bg-background p-12 transition-all hover:border-primary hover:shadow-2xl hover:shadow-primary/10 active:scale-[0.98] gradient-border focus-ring"
            >
              <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-primary/5 text-5xl transition-transform group-hover:scale-110 group-hover:rotate-3 shadow-sm">
                📚
              </div>
              <div>
                <h3 className="text-3xl font-black group-hover:text-primary transition-colors">Study Notes</h3>
                <p className="mt-3 text-sm font-medium text-foreground/40 leading-relaxed">
                  Comprehensive topic breakdowns, examiner tips, and high-res diagrams.
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                Browse Library ↗
              </div>
            </Link>

            <Link
              href={`/pastpapers/${level}`}
              className="group relative flex flex-col items-center gap-8 rounded-3xl border-2 border-border bg-background p-12 transition-all hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/10 active:scale-[0.98] focus-ring"
            >
              <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-blue-500/5 text-5xl transition-transform group-hover:scale-110 group-hover:-rotate-3 shadow-sm">
                📄
              </div>
              <div>
                <h3 className="text-3xl font-black group-hover:text-blue-500 transition-colors">Past Papers</h3>
                <p className="mt-3 text-sm font-medium text-foreground/40 leading-relaxed">
                  Archived examination papers and marking schemes for all major subjects.
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-500 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                Access Archive ↗
              </div>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
