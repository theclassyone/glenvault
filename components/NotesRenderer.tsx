"use client";

import { parseNotesContent, parseMarkdown } from "@/lib/notesParser";
import ExaminerTip from "./ExaminerTip";
import WorkedExample from "./WorkedExample";

interface NotesRendererProps {
  content: string;
  imageBasePath?: string;
}

const normalizePath = (basePath: string, fileName: string): string => {
  const normalizedBase = basePath.replace(/\/+$/, "");
  const normalizedFile = fileName.replace(/^\/+/, "");
  return `${normalizedBase}/${normalizedFile}`;
};

export default function NotesRenderer({ content, imageBasePath = "/notes-images" }: NotesRendererProps) {
  const parts = parseNotesContent(content);
  const seenHeadingIds = new Map<string, number>();

  return (
    <div className="notes-content">
      {parts.map((part, index) => {
        if (part.type === "markdown") {
          return (
            <div
              key={index}
              className="prose prose-slate dark:prose-invert max-w-none"
              dangerouslySetInnerHTML={{ __html: parseMarkdown(part.content, seenHeadingIds) }}
            />
          );
        }

        if (part.type === "image") {
          const fallbackSources = [normalizePath(imageBasePath, part.content)];

          return (
            <figure key={index} className="group relative my-8 overflow-hidden rounded-2xl border border-border">
              <div className="relative aspect-video bg-accent">
                {/* Shimmer loading placeholder */}
                <div className="absolute inset-0 shimmer-loading" />
                <img
                  src={fallbackSources[0]}
                  alt={part.content}
                  className="absolute inset-0 h-full w-full object-contain"
                  onLoad={(e) => {
                    const prev = e.currentTarget.previousElementSibling as HTMLElement | null;
                    if (prev) prev.style.display = "none";
                  }}
                  onError={(e) => {
                    const target = e.currentTarget as HTMLImageElement & {
                      __fallbackIndex?: number;
                      __fallbackSources?: string[];
                    };
                    target.__fallbackSources ??= fallbackSources;
                    target.__fallbackIndex ??= 0;

                    const nextIndex = target.__fallbackIndex + 1;
                    if (nextIndex < target.__fallbackSources.length) {
                      target.__fallbackIndex = nextIndex;
                      target.src = target.__fallbackSources[nextIndex];
                      return;
                    }

                    target.style.display = "none";
                    const fallback = target.nextElementSibling as HTMLElement | null;
                    if (fallback) fallback.style.display = "flex";
                  }}
                />
                <div
                  className="hidden absolute inset-0 flex-col items-center justify-center bg-accent/50 text-foreground/40"
                  style={{ display: "none" }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                    <circle cx="9" cy="9" r="2" />
                    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                  </svg>
                  <span className="mt-2 text-sm font-medium">Image unavailable</span>
                </div>
              </div>
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/75 to-black/0 px-4 py-3 text-center text-xs font-semibold text-white opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                {part.content}
              </figcaption>
            </figure>
          );
        }

        if (part.type === "examinerTip") {
          return <ExaminerTip key={index} content={part.content} />;
        }

        if (part.type === "workedExample") {
          return <WorkedExample key={index} content={part.content} />;
        }

        return null;
      })}
    </div>
  );
}
