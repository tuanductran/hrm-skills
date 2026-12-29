/**
 * Shared filesystem, YAML frontmatter, and Markdown helpers for repo tooling.
 */
import { readdir } from "node:fs/promises";
import { extname, join, relative, resolve, sep } from "node:path";

export type Issue = { file: string; message: string };

export const ROOT = process.cwd();

export function toPosixRelative(file: string): string {
  return relative(ROOT, file).split(sep).join("/");
}

export async function walk(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const paths: string[] = [];
  for (const entry of entries) {
    if (entry.name === "node_modules" || entry.name === ".git") continue;
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) paths.push(...(await walk(fullPath)));
    else if (entry.isFile()) paths.push(fullPath);
  }
  return paths;
}

export async function collectMarkdownFiles(): Promise<{
  fileSet: Set<string>;
  markdownFiles: string[];
  skills: string[];
  works: string[];
  tasks: string[];
}> {
  const allFiles = await walk(ROOT);
  const fileSet = new Set(allFiles.map((file) => resolve(file)));
  const markdownFiles = allFiles.filter((file) =>
    [".md", ".mdx"].includes(extname(file).toLowerCase()),
  );
  const skills = markdownFiles.filter((file) =>
    /^skills\/[^/]+\/SKILL\.md$/.test(toPosixRelative(file)),
  );
  const works = markdownFiles.filter((file) =>
    /^works\/[^/]+\.md$/.test(toPosixRelative(file)),
  );
  const tasks = markdownFiles.filter((file) =>
    /^tasks\/[^/]+\.md$/.test(toPosixRelative(file)),
  );
  return { fileSet, markdownFiles, skills, works, tasks };
}

export function parseScalar(raw: string): unknown {
  const value = raw.trim();
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  if (value === "true") return true;
  if (value === "false") return false;
  if (value === "null" || value === "~") return null;
  return value;
}

export function parseFrontmatter(
  file: string,
  content: string,
  onIssue: (file: string, message: string) => void,
): Record<string, unknown> | null {
  if (!content.startsWith("---\n")) {
    onIssue(file, "Missing YAML frontmatter opening delimiter.");
    return null;
  }
  const closing = content.indexOf("\n---", 4);
  if (closing < 0) {
    onIssue(file, "Missing YAML frontmatter closing delimiter.");
    return null;
  }

  const source = content.slice(4, closing);
  const result: Record<string, unknown> = {};
  let currentSection: string | null = null;

  for (const [index, line] of source.split("\n").entries()) {
    if (!line.trim() || line.trimStart().startsWith("#")) continue;

    const nested = line.match(/^  ([A-Za-z0-9_-]+):\s*(.*)$/);
    if (nested && currentSection) {
      const section = result[currentSection];
      if (section === null || typeof section !== "object" || Array.isArray(section)) {
        onIssue(file, `Frontmatter line ${index + 1}: nested value must belong to a mapping.`);
        continue;
      }
      (section as Record<string, unknown>)[nested[1]!] = parseScalar(nested[2] ?? "");
      continue;
    }

    const field = line.match(/^([A-Za-z0-9_-]+):(?:\s+(.*))?$/);
    if (!field) {
      onIssue(
        file,
        `Unsupported frontmatter syntax on line ${index + 1}; expected a top-level scalar or one-level mapping.`,
      );
      currentSection = null;
      continue;
    }

    const key = field[1]!;
    if (Object.hasOwn(result, key)) {
      onIssue(file, `Duplicate frontmatter key: ${key}`);
      currentSection = null;
      continue;
    }

    const raw = field[2] ?? "";
    if (raw.trim() === "") {
      result[key] = {};
      currentSection = key;
    } else {
      result[key] = parseScalar(raw);
      currentSection = null;
    }
  }

  return result;
}

export function hasText(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export function resolveLocalTarget(sourceFile: string, target: string): string {
  const decoded = decodeURIComponent(target.split("#", 1)[0] ?? "");
  const parent = resolve(ROOT, relative(ROOT, sourceFile), "..");
  return resolve(parent, decoded);
}

export function extractMarkdownTargets(content: string): string[] {
  const withoutCode = content
    .replace(/```[\s\S]*?```/g, "")
    .replace(/~~~[\s\S]*?~~~/g, "");
  const targets: string[] = [];
  const expression = /!?\[[^\]]*\]\((<[^>]+>|[^\s)]+)(?:\s+["'][^"']*["'])?\)/g;
  for (const match of withoutCode.matchAll(expression)) {
    const target = (match[1] ?? "").replace(/^<|>$/g, "");
    if (target) targets.push(target);
  }
  return targets;
}
