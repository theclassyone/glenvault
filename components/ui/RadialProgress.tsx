"use client";

import { useEffect, useState } from "react";

interface RadialProgressProps {
  noteId: string;
}

export default function RadialProgress({ noteId }: RadialProgressProps) {
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const checkCompletion = () => {
      const completed = JSON.parse(localStorage.getItem("completed_notes") || "{}");
      setIsCompleted(!!completed[noteId]);
    };

    checkCompletion();
    // Also listen for storage changes in case it's completed in another tab
    window.addEventListener("storage", checkCompletion);
    return () => window.removeEventListener("storage", checkCompletion);
  }, [noteId]);

  const toggleCompletion = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const completed = JSON.parse(localStorage.getItem("completed_notes") || "{}");
    const newState = !isCompleted;
    
    if (newState) {
      completed[noteId] = true;
    } else {
      delete completed[noteId];
    }
    
    localStorage.setItem("completed_notes", JSON.stringify(completed));
    setIsCompleted(newState);
    
    // Dispatch a storage event so other components (like those in different tabs) update
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <button 
      onClick={toggleCompletion}
      className="relative flex h-8 w-8 shrink-0 items-center justify-center transition-transform hover:scale-110 active:scale-90 focus-ring cursor-pointer"
      title={isCompleted ? "Mark as unread" : "Mark as read"}
    >
      {isCompleted ? (
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg shadow-emerald-500/20 animate-scale-in">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
      ) : (
        <div className="h-8 w-8 rounded-full border-2 border-border bg-accent/20 transition-colors" />
      )}
    </button>
  );
}
