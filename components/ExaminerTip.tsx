"use client";

import { useState } from "react";
import { parseMarkdown } from "@/lib/notesParser";

interface ExaminerTipProps {
  content: string;
}

export default function ExaminerTip({ content }: ExaminerTipProps) {
  const [isOpen, setIsOpen] = useState(true);
  const seenHeadingIds = new Map<string, number>();

  return (
    <div className="my-6 rounded-2xl border-l-4 border-primary bg-primary/10 p-5">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center gap-4 text-left"
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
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
            <path d="M12 2v4" />
            <path d="m6.8 14-3.5 2" />
            <path d="m20.7 16-3.5-2" />
            <path d="M6.8 10 3.3 8" />
            <path d="m20.7 8-3.5 2" />
            <path d="m9 22 3-8 3 8" />
            <path d="M8 6h8" />
            <circle cx="12" cy="6" r="2" />
          </svg>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black uppercase tracking-widest text-primary">
              Examiner Tip
            </span>
            <div className="h-px flex-1 bg-primary/30" />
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
              className={`text-primary/60 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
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
