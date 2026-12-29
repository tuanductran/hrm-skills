/**
 * Validate the repository's Markdown content contracts and local references.
 *
 * Structural validation only. For informational quality metrics (citations,
 * cross-references, and short skills), run `bun run report:quality`.
 */
import { readFile, stat } from "node:fs/promises";
import { join, resolve } from "node:path";
import {
  ROOT,
  collectMarkdownFiles,
  extractMarkdownTargets,
  hasText,
  parseFrontmatter,
  resolveLocalTarget,
  toPosixRelative,
  type Issue,
} from "./utils.js";

const issues: Issue[] = [];

function add(file: string, message: string): void {
  issues.push({ file: toPosixRelative(file), message });
}

async function main(): Promise<void> {
  const { fileSet, markdownFiles, skills, works, tasks } = await collectMarkdownFiles();

  const skillNames = new Set<string>();
  const skillFiles = new Map<string, string>();
  for (const file of skills) {
    const directory = toPosixRelative(file).split("/")[1] ?? "";
    const frontmatter = parseFrontmatter(file, await readFile(file, "utf8"), add);
    if (!frontmatter) continue;
    if (!hasText(frontmatter.name)) add(file, "Skill requires a non-empty name.");
    else {
      if (frontmatter.name !== directory) {
        add(file, `Skill name "${frontmatter.name}" does not match directory "${directory}".`);
      }
      if (skillNames.has(frontmatter.name)) {
        add(file, `Duplicate Skill name "${frontmatter.name}".`);
      }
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

  for (const [collection, expectedType] of [
    [works, "work"],
    [tasks, "task"],
  ] as const) {
    for (const file of collection) {
      const frontmatter = parseFrontmatter(file, await readFile(file, "utf8"), add);
      if (!frontmatter) continue;
      if (frontmatter.type !== expectedType) {
        add(file, `Expected frontmatter type: ${expectedType}.`);
      }
      if (!hasText(frontmatter.domain)) add(file, "Requires a non-empty domain.");
      if (!hasText(frontmatter.source_skill)) {
        add(file, "Requires a non-empty source_skill.");
        continue;
      }
      const source = resolve(resolve(ROOT, toPosixRelative(file), ".."), frontmatter.source_skill);
      if (!fileSet.has(source)) {
        add(file, `source_skill does not resolve: ${frontmatter.source_skill}`);
      }
    }
  }

  for (const file of markdownFiles) {
    const content = await readFile(file, "utf8");
    for (const target of extractMarkdownTargets(content)) {
      if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(target) || target.startsWith("#")) continue;
      const local = target.startsWith("/")
        ? resolve(ROOT, target.slice(1))
        : resolveLocalTarget(file, target);
      const candidates = [
        local,
        `${local}.md`,
        `${local}.mdx`,
        join(local, "README.md"),
        join(local, "SKILL.md"),
      ];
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

  const manifestPath = join(ROOT, ".claude-plugin/marketplace.json");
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
          if (new Set(actual).size !== actual.length) {
            add(manifestPath, "Marketplace contains duplicate Skill paths.");
          }
          for (const item of actual) {
            const name = item.replace(/^\.\//, "");
            if (!skillFiles.has(name)) {
              add(manifestPath, `Marketplace path has no Skill directory: ${item}`);
            }
          }
          for (const item of expected) {
            if (!actual.includes(item)) {
              add(manifestPath, `Skill missing from marketplace: ${item}`);
            }
          }
        }
      }
    }
  } catch (error) {
    add(manifestPath, `Cannot read or parse marketplace manifest: ${String(error)}`);
  }

  console.log(
    `Content inventory: ${skills.length} Skills, ${works.length} Works, ${tasks.length} Tasks, ${markdownFiles.length} Markdown files.`,
  );
  if (issues.length > 0) {
    console.error(`Found ${issues.length} structural issue(s):`);
    for (const issue of issues) console.error(`- ${issue.file}: ${issue.message}`);
    process.exitCode = 1;
    return;
  }
  console.log("Structural validation passed.");
}

await main();
