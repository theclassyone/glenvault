"use client";

import { useState } from "react";
import { parseMarkdown } from "@/lib/notesParser";

interface WorkedExampleProps {
  content: string;
}

export default function WorkedExample({ content }: WorkedExampleProps) {
  const [isOpen, setIsOpen] = useState(true);
  const seenHeadingIds = new Map<string, number>();

  return (
    <div className="my-6 rounded-2xl border-l-4 border-emerald-500 bg-emerald-500/10 p-5 shadow-lg shadow-emerald-500/5">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center gap-4 text-left"
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/30">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
            <path d="m15 5 4 4" />
          </svg>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              Worked Example
            </span>
            <div className="h-px flex-1 bg-emerald-500/30" />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`text-emerald-500/60 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>
      </button>
      <div
        className="grid transition-all duration-300 ease-out"
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div
            className="pt-2 ml-14 text-sm leading-relaxed text-foreground/80 [&>*:first-child]:!mt-0 [&>*:last-child]:!mb-0 [&>p]:!my-2 [&_strong]:font-semibold [&_em]:italic"
            dangerouslySetInnerHTML={{ __html: parseMarkdown(content, seenHeadingIds) }}
          />
        </div>
      </div>
    </div>
  );
}
