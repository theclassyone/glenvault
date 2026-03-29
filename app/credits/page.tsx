"use client";

import Link from "next/link";

const DiscordIcon = () => (
  <svg 
    viewBox="0 0 24 24" 
    width="18" 
    height="18" 
    fill="currentColor"
    className="opacity-80"
  >
    <path d="M19.27 4.58C17.81 3.91 16.24 3.44 14.59 3.21a.05.05 0 0 0-.05.02c-.2.37-.43.85-.59 1.23-1.76-.26-3.52-.26-5.23 0-.17-.38-.41-.86-.6-1.23a.05.05 0 0 0-.05-.02c-1.65.23-3.22.7-4.68 1.37a.05.05 0 0 0-.02.02C.3 11.54-.32 15.21.1 18.82a.05.05 0 0 0 .02.04c2.1 1.55 4.12 2.49 6.1 3.1a.05.05 0 0 0 .06-.02c.47-.64.88-1.34 1.23-2.08a.05.05 0 0 0-.03-.07c-.67-.25-1.31-.57-1.92-.95a.05.05 0 0 1-.01-.08c.13-.1.26-.2.39-.3a.05.05 0 0 1 .05-.01c4.01 1.84 8.35 1.84 12.3 0a.05.05 0 0 1 .05.01c.13.1.26.2.39.3a.05.05 0 0 1-.01.08c-.61.38-1.25.7-1.92.95a.05.05 0 0 0-.03.07c.35.74.76 1.44 1.23 2.08a.05.05 0 0 0 .06.02c1.98-.61 4-1.55 6.1-3.1a.05.05 0 0 0 .02-.04c.49-4.22-.85-7.85-3.41-11.2a.05.05 0 0 0-.03-.02zM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.84 2.12-1.89 2.12zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.84 2.12-1.89 2.12z" />
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

export default function CreditsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
              <span className="text-xl font-bold italic">B</span>
            </div>
            <span className="text-xl font-black tracking-tighter">Bulk<span className="text-primary">Papers</span></span>
          </Link>
          <Link href="/" className="text-sm font-bold text-foreground/60 transition-colors hover:text-primary">
            Back Home
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-4xl px-6 pt-32 pb-24">
        <div className="mb-16 text-center">
          <h1 className="text-5xl font-black tracking-tight sm:text-7xl mb-6">
            The <span className="text-primary italic">Squad.</span>
          </h1>
          <p className="text-xl text-foreground/60 font-medium max-w-2xl mx-auto">
            The people who spent way too much time making sure you don't have to.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {[
            {
              name: "Easir Mudassir",
              grade: "9G",
              role: "Lead Engineer",
              desc: "Architecture, system logic, and making sure the code doesn't explode (mostly).",
              emoji: "💻",
              socials: {
                discord: "easirr",
                instagram: "easirmudassir"
              }
            },
            {
              name: "Mohasan Mohammed Siam",
              grade: "9G",
              role: "Head of Curation",
              desc: "Hunting down every single past paper and note known to man.",
              emoji: "📚",
              socials: {
                discord: "siam4o4",
                instagram: "siam4o4"
              }
            },
            {
              name: "Kazi Md. Sadad Kabir",
              grade: "9G",
              role: "Resource Validation",
              desc: "Quality control and making sure the notes actually make sense.",
              emoji: "🔍",
              socials: {
                discord: "wackprod.",
                instagram: "k_sadad0"
              }
            }
          ].map((member, idx) => (
            <div key={idx} className="group relative rounded-[2.5rem] border border-border bg-accent/5 p-10 transition-all hover:bg-background hover:shadow-2xl hover:shadow-primary/5">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-background text-4xl shadow-sm transition-transform group-hover:scale-110 group-hover:rotate-6">
                  {member.emoji}
                </div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-3xl font-black text-foreground">{member.name}</h3>
                      <p className="text-sm font-black uppercase tracking-widest text-primary mt-1">
                        {member.role} — {member.grade}
                      </p>
                    </div>
                    <div className="flex gap-3">
                      <div className="flex items-center gap-2 rounded-xl bg-accent/50 px-3 py-1.5 text-xs font-bold text-foreground/60">
                        <DiscordIcon />
                        {member.socials.discord}
                      </div>
                      <a 
                        href={`https://instagram.com/${member.socials.instagram}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-xl bg-accent/50 px-3 py-1.5 text-xs font-bold text-foreground/60 hover:bg-primary/10 hover:text-primary transition-all"
                      >
                        <InstagramIcon />
                        {member.socials.instagram}
                      </a>
                    </div>
                  </div>
                  <p className="text-lg text-foreground/60 leading-relaxed font-medium">
                    {member.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 rounded-[2rem] border-2 border-dashed border-border p-12 text-center bg-accent/5">
          <h4 className="text-xl font-black mb-4 uppercase tracking-widest text-foreground/40">Want to help?</h4>
          <p className="text-lg text-foreground/50 leading-relaxed font-medium max-w-xl mx-auto">
            If you have notes or resources that should be on here, catch one of us at school. We're always looking to expand the library.
          </p>
        </div>
      </main>

      <footer className="border-t border-border/40 bg-accent/5 py-12">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-sm font-bold text-foreground/40">&copy; {new Date().getFullYear()} BulkPapers. For GIS students.</p>
        </div>
      </footer>
    </div>
  );
}
