import Link from "next/link";
import { notFound } from "next/navigation";
import { getNoteBySlug } from "@/lib/notesService";
import { extractHeadings } from "@/lib/notesParser";
import NotesRenderer from "@/components/NotesRenderer";
import TableOfContents from "@/components/TableOfContents";

interface NotePageProps {
  params: Promise<{ level: string; slug: string }>;
}

const levelNames: Record<string, string> = {
  IGCSE: "IGCSE",
  OLEVEL: "O Level",
  AS: "AS Level",
  A2: "A2 Level",
};

export default async function NotePage({ params }: NotePageProps) {
  const { level, slug } = await params;
  const note = getNoteBySlug(level, slug);

  if (!note) {
    notFound();
  }

  const headings = extractHeadings(note.content);
  const levelName = levelNames[level] || level;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href={`/notes/${level}`} className="group flex items-center justify-center h-10 w-10 rounded-xl bg-accent hover:bg-primary hover:text-white transition-all">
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
              <Link
                href={`/notes/${level}`}
                className="text-foreground/40 hover:text-foreground transition-colors"
              >
                {levelName}
              </Link>
              <span className="text-foreground/20">/</span>
              <span className="text-primary italic truncate max-w-[150px]">{note.title}</span>
            </nav>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-20 lg:flex lg:gap-16">
        <article className="flex-1 animate-fade-up">
          <header className="mb-20 pb-12 border-b border-border/40">
            <div className="flex items-center gap-3 mb-8">
              <span className="rounded-xl bg-primary/10 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-primary">
                {levelName} Edition
              </span>
              <span className="rounded-xl bg-accent px-4 py-2 text-[10px] font-black uppercase tracking-widest text-foreground/40">
                {note.subject}
              </span>
            </div>
            <h1 className="text-5xl font-black tracking-tighter text-foreground sm:text-7xl leading-[0.9]">
              {note.title}
            </h1>
            <p className="mt-8 text-2xl text-foreground/50 font-medium leading-relaxed max-w-3xl">
              {note.description}
            </p>
            <div className="mt-10 flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-foreground/30">
              <span className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
                  <line x1="16" x2="16" y1="2" y2="6" />
                  <line x1="8" x2="8" y1="2" y2="6" />
                  <line x1="3" x2="21" y1="10" y2="10" />
                </svg>
                Last Indexed: {note.lastUpdated}
              </span>
              <div className="h-1 w-1 rounded-full bg-border" />
              <span className="flex items-center gap-2">
                 <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
                Syllabus Verified
              </span>
            </div>
          </header>

          <div className="lg:hidden mb-12">
            <TableOfContents headings={headings} />
          </div>

          <div className="prose-container">
            <NotesRenderer content={note.content} imageBasePath="/notes-images" />
          </div>

          <div className="mt-32 border-t border-border/40 pt-20">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-10 rounded-[3rem] bg-accent/10 p-12 lg:p-16">
              <div>
                <h3 className="text-3xl font-black tracking-tight text-foreground">Retaining knowledge?</h3>
                <p className="mt-4 text-lg font-medium text-foreground/40">Share this guide with your cohort to reinforce learning.</p>
              </div>
              <div className="flex gap-4">
                <button className="rounded-2xl border border-border bg-background px-8 py-4 text-sm font-black uppercase tracking-widest transition-all hover:bg-primary hover:text-white hover:border-primary active:scale-95">
                  Copy Protocol
                </button>
                <Link
                  href={`/notes/${level}`}
                  className="rounded-2xl bg-primary px-8 py-4 text-sm font-black uppercase tracking-widest text-white shadow-xl shadow-primary/20 transition-all hover:scale-105 active:scale-95"
                >
                  Explore More
                </Link>
              </div>
            </div>
          </div>
        </article>

        <aside className="hidden lg:block w-80 shrink-0">
          <div className="sticky top-32 space-y-12">
            <TableOfContents headings={headings} />
            
            <div className="rounded-[2.5rem] bg-primary p-10 text-primary-foreground shadow-2xl shadow-primary/20 relative overflow-hidden group">
              <div className="absolute top-[-20%] right-[-20%] h-32 w-32 rounded-full bg-white/10 blur-2xl group-hover:bg-white/20 transition-colors" />
              <div className="relative z-10">
                <div className="mb-6 inline-block rounded-xl bg-white/20 px-3 py-1 text-[10px] font-black uppercase tracking-widest">Active Study</div>
                <h4 className="text-2xl font-black leading-tight">Practice makes permanent.</h4>
                <p className="mt-4 text-sm font-medium opacity-80 leading-relaxed">
                  Now that you&apos;ve read the theory, solve some past papers for this topic.
                </p>
                <Link href={`/level/${level}`} className="mt-10 flex items-center gap-2 font-black text-xs uppercase tracking-[0.2em] group-hover:gap-4 transition-all">
                  Solve Papers <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
