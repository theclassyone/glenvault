"use client";

import { useRouter } from "next/navigation";

interface SubjectSelectorProps {
  subjects: string[];
  currentSubject?: string;
}

export default function SubjectSelector({ subjects, currentSubject }: SubjectSelectorProps) {
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const subject = e.target.value;
    if (subject) {
      router.push(`?subject=${subject}`);
    } else {
      router.push("?");
    }
  };

  return (
    <div className="relative w-full max-w-sm group">
      <select
        value={currentSubject || ""}
        onChange={handleChange}
        className="w-full appearance-none rounded-2xl border-2 border-border bg-background px-6 py-4 text-lg font-bold text-foreground transition-all hover:border-primary/50 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/10"
      >
        <option value="">Choose a Subject...</option>
        {subjects.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      
      {/* Custom arrow decoration */}
      <div className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 text-primary">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6"/>
        </svg>
      </div>

      {/* Floating label/hint when no subject is selected */}
      {!currentSubject && (
        <div className="absolute -top-3 -right-3 rounded-full bg-primary px-3 py-1 text-[10px] font-black uppercase text-white shadow-lg animate-bounce">
          Select Now
        </div>
      )}
    </div>
  );
}
