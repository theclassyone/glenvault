import { promises as fs } from "fs";
import path from "path";

const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg"]);

const getContentType = (ext: string): string => {
  switch (ext) {
    case ".png":
      return "image/png";
    case ".jpg":
    case ".jpeg":
      return "image/jpeg";
    case ".gif":
      return "image/gif";
    case ".webp":
      return "image/webp";
    case ".svg":
      return "image/svg+xml";
    default:
      return "application/octet-stream";
  }
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await params;

  if (!segments?.length || segments.some((segment) => segment === "..")) {
    return new Response("Invalid image path", { status: 400 });
  }

  const fileName = segments.join(path.sep);
  const extension = path.extname(fileName).toLowerCase();
  if (!IMAGE_EXTENSIONS.has(extension)) {
    return new Response("Unsupported image type", { status: 400 });
  }

  const imagePath = path.join(process.cwd(), "notes", "images", fileName);

  try {
    const file = await fs.readFile(imagePath);
    return new Response(file, {
      status: 200,
      headers: {
        "Content-Type": getContentType(extension),
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return new Response("Image not found", { status: 404 });
  }
}
