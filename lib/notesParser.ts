export interface ParsedContent {
  type: "markdown" | "image" | "examinerTip" | "workedExample";
  content: string;
}

const IMAGE_TOKEN_REGEX = /<([a-z0-9_./-]+\.(?:png|jpg|jpeg|gif|webp|svg))>/gi;

const normalizeChemistryText = (expression: string): string =>
  expression
    .replace(/\u00a0/g, " ")
    .replace(/Â/g, "")
    .replace(/â†’|→/g, "->")
    .replace(/â‡’|⇒/g, "=>")
    .replace(/â†”|↔|â‡Œ|⇌/g, "<->")
    .replace(/âˆ’|−/g, "-")
    .replace(/\s+/g, " ")
    .trim();

const formatChemistryExpression = (expression: string): string => {
  const placeholders: string[] = [];
  const stash = (html: string): string => {
    const index = placeholders.push(html) - 1;
    return `@@CHEM_${index}@@`;
  };

  let formatted = normalizeChemistryText(expression)
    .replace(
      /([A-Za-z0-9)\]])\s*(\^?\d*[+-])(?=(?:\s|$|[+=),;]))/g,
      (_, tokenEnd: string, charge: string) => `${tokenEnd}${stash(`<sup>${charge.replace(/^\^/, "")}</sup>`)}`
    )
    .replace(/\be\s*([+-])(?=(?:\s|$|[+=),;]))/g, (_, charge: string) => `e${stash(`<sup>${charge}</sup>`)}`)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  formatted = formatted.replace(/\^([0-9]*[+-])/g, "<sup>$1</sup>");
  formatted = formatted.replace(/(?<=[a-zA-Z\])])(\d+)/g, "<sub>$1</sub>");
  formatted = formatted.replace(/(?<=\))(\d+)/g, "<sub>$1</sub>");
  formatted = formatted.replace(/\((aq|s|l|g)\)/gi, '<span class="text-foreground/60">($1)</span>');

  formatted = formatted.replace(/&lt;-&gt;/g, "&rightleftharpoons;");
  formatted = formatted.replace(/-&gt;/g, "&rarr;");
  formatted = formatted.replace(/=&gt;/g, "&rArr;");
  formatted = formatted.replace(/@@CHEM_(\d+)@@/g, (_, i: string) => placeholders[Number(i)] ?? "");

  return `<span class="font-serif text-foreground/90">${formatted}</span>`;
};

const formatMathExpression = (expression: string): string => {
  let formatted = expression
    .trim()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  const placeholders: string[] = [];
  const stash = (html: string): string => {
    const index = placeholders.push(html) - 1;
    return `@@MATH_${index}@@`;
  };

  formatted = formatted.replace(/\(([^)]+)\)\s*\/\s*\(([^)]+)\)/g, (_, numerator: string, denominator: string) =>
    stash(
      `<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 0.25em;line-height:1;"><span style="padding:0 0.2em;text-align:center;white-space:nowrap;">${numerator.trim()}</span><span style="border-top:1px solid currentColor;padding:0 0.2em;text-align:center;white-space:nowrap;">${denominator.trim()}</span></span>`
    )
  );

  formatted = formatted.replace(/\b([A-Za-z0-9]+)\s*\/\s*([A-Za-z0-9]+)\b/g, (_, numerator: string, denominator: string) =>
    stash(
      `<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;margin:0 0.25em;line-height:1;"><span style="padding:0 0.2em;text-align:center;white-space:nowrap;">${numerator}</span><span style="border-top:1px solid currentColor;padding:0 0.2em;text-align:center;white-space:nowrap;">${denominator}</span></span>`
    )
  );

  formatted = formatted.replace(/\bsqrt\(([^)]+)\)/gi, (_, radicand: string) =>
    stash(
      `<span class="inline-flex items-center align-middle mx-1">
        <span class="text-xl leading-none">&radic;</span>
        <span class="border-t border-foreground/40 px-1">${radicand.trim()}</span>
      </span>`
    )
  );

  formatted = formatted.replace(/\b([A-Za-z0-9)]+)\^(-?\d+)\b/g, "$1<sup>$2</sup>");
  formatted = formatted
    .replace(/<=/g, "&le;")
    .replace(/>=/g, "&ge;")
    .replace(/!=/g, "&ne;")
    .replace(/\bpi\b/gi, "&pi;")
    .replace(/\s\*\s/g, " &times; ")
    .replace(/±/g, "&plusmn;");

  formatted = formatted.replace(/@@MATH_(\d+)@@/g, (_, i: string) => placeholders[Number(i)] ?? "");

  return `<span class="font-serif italic text-foreground/90">${formatted}</span>`;
};

export const createHeadingId = (text: string): string => {
  const normalized = text
    .toLowerCase()
    .replace(/[`*_~[\]()]/g, "")
    .replace(/\s+/g, "-")
    .replace(/[^\w-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  return normalized || "section";
};

export const parseNotesContent = (content: string): ParsedContent[] => {
  const parts: ParsedContent[] = [];

  let lastIndex = 0;
  const combinedRegex =
    /(<([a-z0-9_./-]+\.(?:png|jpg|jpeg|gif|webp|svg))>)|(#e_[\s\S]*?_e#)|(#w_[\s\S]*?_w#)/gi;
  
  let match;
  while ((match = combinedRegex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      const markdownContent = content.slice(lastIndex, match.index);
      if (markdownContent.trim()) {
        parts.push({ type: "markdown", content: markdownContent });
      }
    }
    
    const matchedText = match[0];
    
    if (matchedText.startsWith("<") && matchedText.endsWith(">")) {
      const imageName = matchedText.slice(1, -1);
      parts.push({ type: "image", content: imageName });
    } else if (matchedText.startsWith("#e_")) {
      const tipContent = matchedText.replace("#e_", "").replace("_e#", "");
      parts.push({ type: "examinerTip", content: tipContent.trim() });
    } else if (matchedText.startsWith("#w_")) {
      const workedContent = matchedText.replace("#w_", "").replace("_w#", "");
      parts.push({ type: "workedExample", content: workedContent.trim() });
    }
    
    lastIndex = match.index + matchedText.length;
  }
  
  if (lastIndex < content.length) {
    const remaining = content.slice(lastIndex);
    if (remaining.trim()) {
      parts.push({ type: "markdown", content: remaining });
    }
  }
  
  return parts;
};

export const parseMarkdown = (
  markdown: string,
  seenHeadingIds: Map<string, number> = new Map<string, number>()
): string => {
  let html = markdown;

  // Handle Math (simple replacement for common patterns)
  // Inline math with $ or just common quadratic/math patterns
  html = html.replace(/\b([a-z]\^2|[axbcy]\^2|[0-9]\^2)\b/g, '<span class="math font-serif italic">$1</span>');
  // Replace x^2 with x<sup>2</sup>
  html = html.replace(/(\w)\^(\d)/g, '$1<sup>$2</sup>');
  // Handle ± and √
  html = html.replace(/±/g, '&plusmn;');
  html = html.replace(/√/g, '&radic;');

  const headingClassByLevel: Record<number, string> = {
    1: "text-2xl font-bold mt-8 mb-4 text-foreground",
    2: "text-xl font-bold mt-8 mb-3 text-foreground",
    3: "text-lg font-bold mt-6 mb-2 text-foreground",
    4: "text-base font-bold mt-5 mb-2 text-foreground",
    5: "text-sm font-bold mt-4 mb-2 text-foreground",
    6: "text-sm font-semibold mt-4 mb-2 text-foreground/90",
  };

  html = html.replace(/^(#{1,6}) (.+)$/gm, (_, hashes: string, headingText: string) => {
    const level = hashes.length;
    const baseId = createHeadingId(headingText.trim());
    const seenCount = seenHeadingIds.get(baseId) ?? 0;
    seenHeadingIds.set(baseId, seenCount + 1);
    const id = seenCount === 0 ? baseId : `${baseId}-${seenCount + 1}`;
    const headingClass = headingClassByLevel[level] ?? headingClassByLevel[6];
    return `<h${level} id="${id}" class="${headingClass}" style="scroll-margin-top: 5rem;">${headingText}</h${level}>`;
  });

  // Handle Tables
  const tableRegex = /^\|(.+)\|$\n^\|([- :|]+)\|$\n((?:^\|.+\|$\n?)+)/gm;
  html = html.replace(tableRegex, (match, header, separator, body) => {
    const headers = header.split("|").filter((h: string) => h.trim()).map((h: string) => h.trim());
    const rows = body.trim().split("\n").map((row: string) => 
      row.split("|").filter((cell: string) => cell.trim()).map((cell: string) => cell.trim())
    );

    const headerHtml = `<thead><tr class="border-b border-border">
      ${headers.map((h: string) => `<th class="px-4 py-2 text-left font-bold text-sm text-foreground/60 uppercase tracking-wider">${h}</th>`).join("")}
    </tr></thead>`;

    const bodyHtml = `<tbody>
      ${rows.map((row: string[]) => `<tr class="border-b border-border/50 last:border-0 hover:bg-accent/30 transition-colors">
        ${row.map((cell: string) => `<td class="px-4 py-3 text-sm text-foreground/80">${cell}</td>`).join("")}
      </tr>`).join("")}
    </tbody>`;

    return `<div class="my-8 overflow-hidden rounded-xl border border-border bg-background shadow-sm">
      <table class="w-full border-collapse text-left">
        ${headerHtml}
        ${bodyHtml}
      </table>
    </div>`;
  });

  html = html.replace(/\.cc\s*([\s\S]+?)\s*cc\./g, (match: string, expression: string, offset: number) => {
    const content = formatChemistryExpression(expression);
    const beforeMatch = html.substring(Math.max(0, offset - 20), offset);
    const afterMatch = html.substring(offset + match.length, Math.min(html.length, offset + match.length + 20));
    const isBlockStart = /\n\s*$/.test(beforeMatch) || offset === 0 || /^\s*$/.test(beforeMatch.trimStart());
    const isBlockEnd = /^\s*\n/.test(afterMatch) || offset + match.length === html.length || /^\s*$/.test(afterMatch.trimEnd());
    
    if (isBlockStart && isBlockEnd) {
      return `<div class="my-4 text-center text-foreground/90">${content}</div>`;
    } else {
      return content;
    }
  });
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em class="italic">$1</em>');
  html = html.replace(/`(.+?)`/g, '<code class="bg-accent px-1.5 py-0.5 rounded text-sm font-mono text-primary">$1</code>');
  html = html.replace(/\.c\s*([\s\S]+?)\s*c\./g, '<div class="my-4 text-center text-foreground/80">$1</div>');
  html = html.replace(/\.m\s*([\s\S]+?)\s*m\./g, (_, expression: string) => {
    const content = formatMathExpression(expression);
    return `<div class="my-4 text-foreground/90">${content}</div>`;
  });
  html = html.replace(/\.w\s*([\s\S]+?)\s*w\./g, '<span class="text-emerald-600 dark:text-emerald-400 font-bold">$1</span>');
  html = html.replace(IMAGE_TOKEN_REGEX, (_, imagePath: string) => {
    const safePath = imagePath.replace(/^\/+/, "");
    return `<figure class="group relative my-6 overflow-hidden rounded-2xl border border-border">
      <div class="relative aspect-video bg-accent">
        <img src="/notes-images/${safePath}" alt="${safePath}" class="absolute inset-0 h-full w-full object-contain" />
      </div>
      <figcaption class="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-black/75 to-black/0 px-4 py-3 text-center text-xs font-semibold text-white opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
        ${safePath}
      </figcaption>
    </figure>`;
  });

  html = html.replace(/^---$/gm, '<hr class="my-6 border-border" />');

  // Handle second-level bullets written as "- - item"
  html = html.replace(/^-\s+-\s+(.+)$/gm, '<li class="ml-8 list-disc text-foreground/70">$1</li>');
  html = html.replace(/^\* (.+)$/gm, '<li class="ml-4 list-disc text-foreground/80">$1</li>');
  html = html.replace(/^- (.+)$/gm, '<li class="ml-4 list-disc text-foreground/80">$1</li>');
  html = html.replace(/^\d+\. (.+)$/gm, '<li class="ml-4 list-decimal text-foreground/80">$1</li>');

  // Handle remaining paragraphs
  const lines = html.split("\n");
  const processedLines = lines.map(line => {
    const trimmedLine = line.trimStart();
    if (trimmedLine === "") return "";
    if (trimmedLine.startsWith("<h") || trimmedLine.startsWith("<li") || trimmedLine.startsWith("<hr") || trimmedLine.startsWith("<div") || trimmedLine.startsWith("<figure") || trimmedLine.startsWith("<figcaption") || trimmedLine.startsWith("<img")) return line;
    return `<p class="my-4 text-foreground/80 leading-relaxed">${line}</p>`;
  });
  
  return processedLines.join("\n").replace(/\n\n+/g, "\n");
};

export const extractTitle = (content: string): string => {
  const lines = content.split("\n");
  for (const line of lines) {
    const match = line.match(/^#\s+(.+)$/);
    if (match) return match[1];
  }
  return "Untitled Notes";
};

export const extractHeadings = (content: string): { level: number; text: string; id: string }[] => {
  const headings: { level: number; text: string; id: string }[] = [];
  const regex = /^(#{1,6})\s+(.+)$/gm;
  const seenHeadingIds = new Map<string, number>();
  let match;

  while ((match = regex.exec(content)) !== null) {
    const level = match[1].length;
    const text = match[2].trim();
    const baseId = createHeadingId(text);
    const seenCount = seenHeadingIds.get(baseId) ?? 0;
    seenHeadingIds.set(baseId, seenCount + 1);
    const id = seenCount === 0 ? baseId : `${baseId}-${seenCount + 1}`;
    headings.push({ level, text, id });
  }

  return headings;
};
