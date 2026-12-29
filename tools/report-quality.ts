/**
 * Informational quality report for the HRM Skills Library.
 *
 * Reports citation coverage, Works/Tasks cross-references, and short Skills
 * without failing CI.
 */
import { readFile } from "node:fs/promises";
import { collectMarkdownFiles, toPosixRelative } from "./utils.js";

async function main(): Promise<void> {
  const { skills, works, tasks } = await collectMarkdownFiles();

  const referencedSkills = new Set<string>();
  for (const file of [...works, ...tasks]) {
    const content = await readFile(file, "utf8");
    for (const match of content.matchAll(/skills\/(hr-[a-z0-9-]+)\/SKILL\.md/g)) {
      if (match[1]) referencedSkills.add(match[1]);
    }
  }

  let skillsWithUrls = 0;
  let shortSkills = 0;
  const shortest: Array<{ name: string; lines: number }> = [];

  for (const file of skills) {
    const content = await readFile(file, "utf8");
    const lines = content.split("\n").length;
    const name = toPosixRelative(file).split("/")[1] ?? file;
    if (/https?:\/\//.test(content)) skillsWithUrls += 1;
    if (lines < 80) shortSkills += 1;
    shortest.push({ name, lines });
  }

  shortest.sort((a, b) => a.lines - b.lines);

  console.log(`HRM Quality Report`);
  console.log(`- Total inventory: ${skills.length} Skills, ${works.length} Works, ${tasks.length} Tasks`);
  console.log(`- Skills with HTTP(S) citations: ${skillsWithUrls}/${skills.length}`);
  console.log(`- Skills referenced by Works/Tasks: ${referencedSkills.size}/${skills.length}`);
  console.log(`- Skills shorter than 80 lines: ${shortSkills}/${skills.length}`);
}

await main();
