import fs from "fs";
import path from "path";

export interface NoteMeta {
  slug: string;
  title: string;
  level: string;
  subject: string;
  description: string;
  lastUpdated: string;
}

export interface NoteContent extends NoteMeta {
  content: string;
}

const notesIndexPath = (level: string) =>
  path.join(process.cwd(), "notes", level, "index.json");

const noteFilePath = (level: string, slug: string) =>
  path.join(process.cwd(), "notes", level, `${slug}.md`);

export const getNoteSlugs = (level: string): string[] => {
  const dir = path.join(process.cwd(), "notes", level);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(".md", ""));
};

export const getAllNotes = (level: string): NoteMeta[] => {
  const indexFile = notesIndexPath(level);
  if (fs.existsSync(indexFile)) {
    return JSON.parse(fs.readFileSync(indexFile, "utf-8"));
  }
  return [];
};

export const getNoteBySlug = (level: string, slug: string): NoteContent | null => {
  const filePath = noteFilePath(level, slug);
  if (!fs.existsSync(filePath)) return null;

  const content = fs.readFileSync(filePath, "utf-8");
  const meta = extractFrontMatter(content);
  const body = content.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n?/, "");

  return {
    slug,
    title: meta.title || slug,
    level,
    subject: (meta.subject || "").trim(),
    description: meta.description || "",
    lastUpdated: meta.lastUpdated || new Date().toISOString().split("T")[0],
    content: body,
  };
};

const extractFrontMatter = (content: string): Record<string, string> => {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};

  const result: Record<string, string> = {};
  const lines = match[1].split(/\r?\n/);
  for (const line of lines) {
    const [key, ...valueParts] = line.split(":");
    if (key && valueParts.length) {
      result[key.trim()] = valueParts.join(":").trim().replace(/^['"]|['"]$/g, "");
    }
  }
  return result;
};
