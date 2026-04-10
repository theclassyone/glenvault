"use client";

import { useEffect, useState } from "react";

interface NotesProgressSummaryProps {
  noteIds: string[];
}

export default function NotesProgressSummary({ noteIds }: NotesProgressSummaryProps) {
  const [completedCount, setCompletedCount] = useState(0);

  useEffect(() => {
    const updateCount = () => {
      const completed = JSON.parse(localStorage.getItem("completed_notes") || "{}");
      let count = 0;
      noteIds.forEach(id => {
        if (completed[id]) count++;
      });
      setCompletedCount(count);
    };

    updateCount();
    window.addEventListener("storage", updateCount);
    return () => window.removeEventListener("storage", updateCount);
  }, [noteIds]);

  const total = noteIds.length;
  const percentage = total > 0 ? Math.round((completedCount / total) * 100) : 0;
  const isAllComplete = percentage === 100 && total > 0;

  if (total === 0) return null;

  return (
    <div className="mb-12 animate-slide-up stagger-2">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/30">Curriculum Mastery</p>
          <h3 className="text-2xl font-black tracking-tight">
            {percentage}% <span className="text-foreground/40 italic">Completed</span>
          </h3>
        </div>
        <div className="text-right">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/30">Milestone</p>
          <p className="text-sm font-bold text-primary">
            {completedCount} <span className="text-foreground/40">/ {total} Guides</span>
          </p>
        </div>
      </div>
      
      <div className="relative h-3 w-full overflow-hidden rounded-full bg-accent/30">
        <div 
          className={`h-full transition-all duration-1000 ease-out ${
            isAllComplete ? "bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.4)]" : "bg-primary"
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      
      {isAllComplete && (
        <p className="mt-3 text-center text-[10px] font-black uppercase tracking-widest text-emerald-500 animate-pulse">
          Syllabus Fully Retained — Excellent Work.
        </p>
      )}
    </div>
  );
}
