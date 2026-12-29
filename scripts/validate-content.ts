/**
 * Validate the repository's Markdown content contracts and local references.
 *
 * This is structural validation only. It deliberately does not claim to assess
 * substantive HR advice, legal accuracy, source freshness, or content quality.
 * The frontmatter reader supports the repository's scalar and one-level
 * mapping conventions; Markdown link extraction is best-effort, not a full
 * Markdown parser.
 */
import { readdir, readFile, stat } from "node:fs/promises";
import { extname, join, relative, resolve, sep } from "node:path";

type Issue = { file: string; message: string };

const root = process.cwd();
const issues: Issue[] = [];
const markdownFiles: string[] = [];

async function walk(directory: string): Promise<string[]> {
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

function add(file: string, message: string): void {
  issues.push({ file: relative(root, file).split(sep).join("/"), message });
}

function parseFrontmatter(file: string, content: string): Record<string, unknown> | null {
  if (!content.startsWith("---\n")) {
    add(file, "Missing YAML frontmatter opening delimiter.");
    return null;
  }
  const closing = content.indexOf("\n---", 4);
  if (closing < 0) {
    add(file, "Missing YAML frontmatter closing delimiter.");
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
        add(file, `Frontmatter line ${index + 1}: nested value must belong to a mapping.`);
        continue;
      }
      (section as Record<string, unknown>)[nested[1]!] = parseScalar(nested[2] ?? "");
      continue;
    }

    const field = line.match(/^([A-Za-z0-9_-]+):(?:\s+(.*))?$/);
    if (!field) {
      add(file, `Unsupported frontmatter syntax on line ${index + 1}; expected a top-level scalar or one-level mapping.`);
      currentSection = null;
      continue;
    }

    const key = field[1]!;
    if (Object.hasOwn(result, key)) {
      add(file, `Duplicate frontmatter key: ${key}`);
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

function parseScalar(raw: string): unknown {
  const value = raw.trim();
  if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
    return value.slice(1, -1);
  }
  if (value === "true") return true;
  if (value === "false") return false;
  if (value === "null" || value === "~") return null;
  return value;
}

function hasText(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function resolveLocalTarget(sourceFile: string, target: string): string {
  const decoded = decodeURIComponent(target.split("#", 1)[0] ?? "");
  const parent = resolve(root, relative(root, sourceFile), "..");
  return resolve(parent, decoded);
}

function extractMarkdownTargets(content: string): string[] {
  const withoutCode = content.replace(/```[\s\S]*?```/g, "").replace(/~~~[\s\S]*?~~~/g, "");
  const targets: string[] = [];
  const expression = /!?\[[^\]]*\]\((<[^>]+>|[^\s)]+)(?:\s+["'][^"']*["'])?\)/g;
  for (const match of withoutCode.matchAll(expression)) {
    const target = (match[1] ?? "").replace(/^<|>$/g, "");
    if (target) targets.push(target);
  }
  return targets;
}

async function main(): Promise<void> {
  const allFiles = (await walk(root)).filter((file) => !file.split(sep).includes("node_modules") && !file.split(sep).includes(".git"));
  const fileSet = new Set(allFiles.map((file) => resolve(file)));
  markdownFiles.push(...allFiles.filter((file) => [".md", ".mdx"].includes(extname(file).toLowerCase())));

  const skills = markdownFiles.filter((file) => /^skills\/[^/]+\/SKILL\.md$/.test(relative(root, file).split(sep).join("/")));
  const works = markdownFiles.filter((file) => /^works\/[^/]+\.md$/.test(relative(root, file).split(sep).join("/")));
  const tasks = markdownFiles.filter((file) => /^tasks\/[^/]+\.md$/.test(relative(root, file).split(sep).join("/")));

  const skillNames = new Set<string>();
  const skillFiles = new Map<string, string>();
  for (const file of skills) {
    const directory = relative(root, file).split(sep).join("/").split("/")[1] ?? "";
    const frontmatter = parseFrontmatter(file, await readFile(file, "utf8"));
    if (!frontmatter) continue;
    if (!hasText(frontmatter.name)) add(file, "Skill requires a non-empty name.");
    else {
      if (frontmatter.name !== directory) add(file, `Skill name "${frontmatter.name}" does not match directory "${directory}".`);
      if (skillNames.has(frontmatter.name)) add(file, `Duplicate Skill name "${frontmatter.name}".`);
      skillNames.add(frontmatter.name);
    }
    if (!hasText(frontmatter.description)) add(file, "Skill requires a non-empty description.");
    const metadata = frontmatter.metadata;
    if (metadata === null || typeof metadata !== "object" || Array.isArray(metadata)) {
      add(file, "Skill requires a metadata mapping.");
    } else {
      const fields = metadata as Record<string, unknown>;
      if (!hasText(fields.author)) add(file, "Skill metadata.author must be a non-empty string.");
      if (!hasText(fields.version)) add(file, "Skill metadata.version must be a non-empty string.");
    }
    skillFiles.set(directory, file);
  }

  for (const [collection, expectedType] of [[works, "work"], [tasks, "task"]] as const) {
    for (const file of collection) {
      const frontmatter = parseFrontmatter(file, await readFile(file, "utf8"));
      if (!frontmatter) continue;
      if (frontmatter.type !== expectedType) add(file, `Expected frontmatter type: ${expectedType}.`);
      if (!hasText(frontmatter.domain)) add(file, "Requires a non-empty domain.");
      if (!hasText(frontmatter.source_skill)) {
        add(file, "Requires a non-empty source_skill.");
        continue;
      }
      const source = resolve(resolve(root, relative(root, file), ".."), frontmatter.source_skill);
      if (!fileSet.has(source)) add(file, `source_skill does not resolve: ${frontmatter.source_skill}`);
    }
  }

  for (const file of markdownFiles) {
    const content = await readFile(file, "utf8");
    for (const target of extractMarkdownTargets(content)) {
      if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(target) || target.startsWith("#")) continue;
      const local = target.startsWith("/") ? resolve(root, target.slice(1)) : resolveLocalTarget(file, target);
      const candidates = [local, `${local}.md`, `${local}.mdx`, join(local, "README.md"), join(local, "SKILL.md")];
      let found = false;
      for (const candidate of candidates) {
        try {
          if ((await stat(candidate)).isFile()) {
            found = true;
            break;
          }
        } catch {
          // Try the next conventional Markdown target.
        }
      }
      if (!found) add(file, `Broken local Markdown link: ${target}`);
    }
  }

  const manifestPath = join(root, ".claude-plugin/marketplace.json");
  try {
    const manifestText = await readFile(manifestPath, "utf8");
    const manifest: unknown = JSON.parse(manifestText);
    if (manifest === null || typeof manifest !== "object" || !("plugins" in manifest)) {
      add(manifestPath, "Marketplace manifest must contain a plugins array.");
    } else {
      const plugins = (manifest as { plugins?: unknown }).plugins;
      if (!Array.isArray(plugins)) add(manifestPath, "Marketplace plugins must be an array.");
      else {
        for (const plugin of plugins) {
          if (plugin === null || typeof plugin !== "object") {
            add(manifestPath, "Marketplace plugin entries must be objects.");
            continue;
          }
          const listed = (plugin as { skills?: unknown }).skills;
          if (!Array.isArray(listed)) {
            add(manifestPath, "Marketplace plugin requires a skills array.");
            continue;
          }
          const entries = listed.filter((item): item is string => typeof item === "string");
          const expected = [...skillFiles.keys()].map((name) => `./${name}`).sort();
          const actual = [...entries].sort();
          if (new Set(actual).size !== actual.length) add(manifestPath, "Marketplace contains duplicate Skill paths.");
          for (const item of actual) {
            const name = item.replace(/^\.\//, "");
            if (!skillFiles.has(name)) add(manifestPath, `Marketplace path has no Skill directory: ${item}`);
          }
          for (const item of expected) {
            if (!actual.includes(item)) add(manifestPath, `Skill missing from marketplace: ${item}`);
          }
        }
      }
    }
  } catch (error) {
    add(manifestPath, `Cannot read or parse marketplace manifest: ${String(error)}`);
  }

  console.log(`Content inventory: ${skills.length} Skills, ${works.length} Works, ${tasks.length} Tasks, ${markdownFiles.length} Markdown files.`);
  if (issues.length > 0) {
    console.error(`Found ${issues.length} structural issue(s):`);
    for (const issue of issues) console.error(`- ${issue.file}: ${issue.message}`);
    process.exitCode = 1;
    return;
  }
  const referencedSkills = new Set<string>();
  for (const file of [...works, ...tasks]) {
    const content = await readFile(file, "utf8");
    for (const match of content.matchAll(/skills\/(hr-[a-z0-9-]+)\/SKILL\.md/g)) {
      if (match[1]) referencedSkills.add(match[1]);
    }
  }

  let skillsWithUrls = 0;
  let shortSkills = 0;
  for (const [, skillFile] of skillFiles) {
    const content = await readFile(skillFile, "utf8");
    if (/https?:\/\//.test(content)) skillsWithUrls += 1;
    if (content.split("\n").length < 80) shortSkills += 1;
  }

  console.log(`Quality summary (informational):`);
  console.log(`- Skills with HTTP(S) citations: ${skillsWithUrls}/${skills.length}`);
  console.log(`- Skills referenced by Works/Tasks: ${referencedSkills.size}/${skills.length}`);
  console.log(`- Skills shorter than 80 lines: ${shortSkills}/${skills.length}`);
  console.log("Structural validation passed.");
}

await main();
