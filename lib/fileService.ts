import fs from "fs";
import path from "path";

export const getSubjects = (level: string): string[] => {
  const dir = path.join(process.cwd(), "pastpapers", level);
  
  if (!fs.existsSync(dir)) return [];

  return fs.readdirSync(dir).filter((entry) => {
    const fullPath = path.join(dir, entry);
    return fs.statSync(fullPath).isDirectory();
  });
};

export const getPapers = (level: string, subject: string): string[] => {
  const dir = path.join(process.cwd(), "pastpapers", level, subject);
  
  if (!fs.existsSync(dir)) return [];

  return fs.readdirSync(dir).filter((entry) => {
    const fullPath = path.join(dir, entry);
    return fs.statSync(fullPath).isFile() && entry !== ".gitkeep";
  });
};
