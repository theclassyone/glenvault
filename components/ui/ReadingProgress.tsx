"use client";

import { useEffect, useRef, useState } from "react";

interface ReadingProgressProps {
  noteId?: string;
}

export default function ReadingProgress({ noteId }: ReadingProgressProps) {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const rafRef = useRef<number>(0);
  const hasCompletedRef = useRef(false);

  useEffect(() => {
    // Check initial completion status
    if (noteId) {
      const completed = JSON.parse(localStorage.getItem("completed_notes") || "{}");
      if (completed[noteId]) {
        setIsComplete(true);
        setProgress(100);
        hasCompletedRef.current = true;
      }
    }

    const updateProgress = () => {
      if (hasCompletedRef.current) return;

      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      const currentProgress = Math.min(100, Math.max(0, scrollPercent));
      setProgress(currentProgress);

      if (noteId && currentProgress >= 99 && !hasCompletedRef.current) {
        hasCompletedRef.current = true;
        setIsComplete(true);
        setProgress(100);
        const completed = JSON.parse(localStorage.getItem("completed_notes") || "{}");
        if (!completed[noteId]) {
          completed[noteId] = true;
          localStorage.setItem("completed_notes", JSON.stringify(completed));
          // Notify other components
          window.dispatchEvent(new Event("storage"));
        }
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(updateProgress);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (progress <= 0) return null;

  return (
    <div
      className={`reading-progress ${isComplete ? "bg-emerald-500" : "bg-primary"}`}
      style={{ width: `${progress}%` }}
      role="progressbar"
      aria-valuenow={Math.round(progress)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Reading progress"
    />
  );
}
