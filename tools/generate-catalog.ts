/**
 * Generate `docs/catalog.md` from the repository's Skills, Works, and Tasks.
 */
import { readFile, writeFile } from "node:fs/promises";
import { basename, join } from "node:path";
import { ROOT, collectMarkdownFiles, parseFrontmatter, toPosixRelative } from "./utils.js";

const DOMAIN_GROUPS: ReadonlyArray<readonly [string, readonly string[]]> = [
  [
    "Talent Acquisition & Recruiting",
    [
      "hr-candidate-assessment", "hr-candidate-experience", "hr-candidate-sourcing",
      "hr-employer-branding", "hr-executive-assessment", "hr-executive-search",
      "hr-interviewing", "hr-job-description", "hr-market-mapping", "hr-offer-management",
      "hr-passive-candidate-engagement", "hr-recruiting", "hr-recruitment-marketing",
      "hr-recruitment-operations", "hr-reference-checking", "hr-retained-search",
      "hr-search-strategy", "hr-social-recruiting", "hr-talent-acquisition", "hr-talent-crm",
      "hr-talent-mapping",
    ],
  ],
  [
    "Onboarding, Lifecycle & People Operations",
    [
      "hr-coordination", "hr-employee-lifecycle", "hr-employee-self-service",
      "hr-offboarding", "hr-onboarding", "hr-people-operations", "hr-policy-management",
      "hr-service-delivery", "hr-shared-services", "hr-time-attendance", "hr-vendor-management",
    ],
  ],
  [
    "Compensation, Benefits & Total Rewards",
    [
      "hr-compensation-benefits", "hr-payroll", "hr-people-budgeting", "hr-recognition",
      "hr-retirement-benefits", "hr-salary-benchmarking", "hr-total-rewards", "hr-wellbeing",
    ],
  ],
  [
    "Performance, Talent & Learning",
    [
      "hr-career-development", "hr-coaching-mentoring", "hr-competency-management",
      "hr-internal-mobility", "hr-leadership-development", "hr-learning-development",
      "hr-learning-strategy", "hr-manager-effectiveness", "hr-people-leadership",
      "hr-performance-management", "hr-performance-review", "hr-skills-intelligence",
      "hr-skills-management", "hr-skills-taxonomy", "hr-succession-planning",
      "hr-talent-management", "hr-training-development", "hr-workforce-capability",
    ],
  ],
  [
    "Employee Experience, Culture & Relations",
    [
      "hr-accessibility-accommodation", "hr-conflict-resolution", "hr-culture",
      "hr-diversity-inclusion", "hr-employee-communications", "hr-employee-engagement",
      "hr-employee-experience", "hr-employee-journey-mapping", "hr-employee-listening",
      "hr-employee-relations", "hr-labor-relations",
    ],
  ],
  [
    "Workforce Planning, Org Design & Strategy",
    [
      "hr-business-partner", "hr-change-communication", "hr-change-management",
      "hr-consulting", "hr-contingent-workforce", "hr-crisis-management",
      "hr-demand-planning", "hr-design-thinking", "hr-future-of-work",
      "hr-job-analysis", "hr-job-architecture", "hr-knowledge-management",
      "hr-management", "hr-operating-model", "hr-organization-effectiveness",
      "hr-organizational-design", "hr-organizational-development", "hr-project-management",
      "hr-strategic-planning", "hr-strategic-workforce-planning", "hr-talent-supply-chain",
      "hr-workforce-economics", "hr-workforce-forecasting", "hr-workforce-intelligence",
      "hr-workforce-planning", "hr-workforce-scenario-planning", "hr-workforce-scheduling",
      "hr-workforce-transformation",
    ],
  ],
  [
    "Global HR, Compliance, M&A & Vietnam Context",
    [
      "hr-audit", "hr-compliance", "hr-global-expansion", "hr-global-hr",
      "hr-immigration", "hr-ma-integration-by-country", "hr-mergers-acquisitions",
      "hr-post-merger-integration", "hr-risk-management", "hr-vietnam-context",
    ],
  ],
  [
    "HR Analytics, Technology & AI",
    [
      "hr-agentic-ai", "hr-ai-adoption", "hr-ai-change-management", "hr-ai-ethics",
      "hr-ai-evaluation", "hr-ai-governance", "hr-ai-privacy", "hr-analytics",
      "hr-automation", "hr-chatbot-design", "hr-digital-hr", "hr-genai",
      "hr-hris", "hr-kpi", "hr-organization-network-analysis", "hr-predictive-analytics",
      "hr-prompt-engineering", "hr-system-integration", "hr-talent-intelligence",
      "hr-technology",
    ],
  ],
];

function getHeadingTitle(content: string, fallback: string): string {
  const match = content.match(/^#\s+(.+)$/m);
  return match?.[1]?.trim() ?? fallback;
}

async function main(): Promise<void> {
  const { skills, works, tasks } = await collectMarkdownFiles();
  const noop = () => {};

  const skillRefs = new Map<string, Set<string>>();
  for (const file of [...works, ...tasks]) {
    const content = await readFile(file, "utf8");
    for (const match of content.matchAll(/skills\/(hr-[a-z0-9-]+)\/SKILL\.md/g)) {
      const name = match[1];
      if (!name) continue;
      let set = skillRefs.get(name);
      if (!set) {
        set = new Set<string>();
        skillRefs.set(name, set);
      }
      set.add(basename(file));
    }
  }

  const skillData = new Map<
    string,
    { name: string; path: string; version: string; lines: number; hasUrl: string; refs: number }
  >();

  for (const file of skills) {
    const rel = toPosixRelative(file);
    const name = rel.split("/")[1] ?? "";
    const content = await readFile(file, "utf8");
    const fm = parseFrontmatter(file, content, noop);
    const meta =
      fm && fm.metadata && typeof fm.metadata === "object" && !Array.isArray(fm.metadata)
        ? (fm.metadata as Record<string, unknown>)
        : {};
    skillData.set(name, {
      name,
      path: `../${rel}`,
      version: typeof meta.version === "string" ? meta.version : "—",
      lines: content.split("\n").length,
      hasUrl: /https?:\/\//.test(content) ? "Yes" : "No",
      refs: skillRefs.get(name)?.size ?? 0,
    });
  }

  const assigned = new Set<string>();
  for (const [, names] of DOMAIN_GROUPS) {
    for (const n of names) assigned.add(n);
  }
  const other = [...skillData.keys()].filter((n) => !assigned.has(n)).sort();
  const groups: Array<readonly [string, readonly string[]]> = [...DOMAIN_GROUPS];
  if (other.length > 0) groups.push(["Other", other]);

  const lines: string[] = [
    "# HRM Skills Library Catalog",
    "",
    `Generated index of **${skills.length} Skills**, **${works.length} Works**, and **${tasks.length} Tasks** in \`hrm-skills\`.`,
    "",
    "## Quick navigation",
    "",
    "- [Skills by domain](#skills-by-domain)",
    "- [Works (multi-stage workflows)](#works)",
    "- [Tasks (bounded deliverables)](#tasks)",
    "",
    "## Skills by domain",
    "",
    "Legend: **Lines** = file length in lines; **URLs** = contains at least one HTTP(S) reference; **Refs** = number of Works/Tasks linking to the Skill.",
    "",
  ];

  for (const [group, names] of groups) {
    const present = names.filter((n) => skillData.has(n));
    if (present.length === 0) continue;
    lines.push(`### ${group} (${present.length})`, "");
    lines.push("| Skill | Version | Lines | URLs | Refs |");
    lines.push("| --- | --- | ---: | :---: | ---: |");
    for (const name of present) {
      const d = skillData.get(name)!;
      lines.push(`| [\`${d.name}\`](${d.path}) | \`${d.version}\` | ${d.lines} | ${d.hasUrl} | ${d.refs} |`);
    }
    lines.push("");
  }

  lines.push("## Works", "");
  lines.push("| Work | Domain | Source skill | Lines |");
  lines.push("| --- | --- | --- | ---: |");
  for (const file of [...works].sort()) {
    const rel = toPosixRelative(file);
    const content = await readFile(file, "utf8");
    const fm = parseFrontmatter(file, content, noop);
    const title = getHeadingTitle(content, basename(file));
    const domain = typeof fm?.domain === "string" ? fm.domain : "—";
    const src = typeof fm?.source_skill === "string" ? fm.source_skill : "";
    const srcParts = src.split("/");
    const srcName = src.includes("skills/") ? (srcParts[srcParts.length - 2] ?? src) : src;
    const srcCell = src ? `[\`${srcName}\`](${src})` : "—";
    lines.push(`| [${title}](../${rel}) | \`${domain}\` | ${srcCell} | ${content.split("\n").length} |`);
  }

  lines.push("", "## Tasks", "");
  lines.push("| Task | Domain | Source skill | Lines |");
  lines.push("| --- | --- | --- | ---: |");
  for (const file of [...tasks].sort()) {
    const rel = toPosixRelative(file);
    const content = await readFile(file, "utf8");
    const fm = parseFrontmatter(file, content, noop);
    const title = getHeadingTitle(content, basename(file));
    const domain = typeof fm?.domain === "string" ? fm.domain : "—";
    const src = typeof fm?.source_skill === "string" ? fm.source_skill : "";
    const srcParts = src.split("/");
    const srcName = src.includes("skills/") ? (srcParts[srcParts.length - 2] ?? src) : src;
    const srcCell = src ? `[\`${srcName}\`](${src})` : "—";
    lines.push(`| [${title}](../${rel}) | \`${domain}\` | ${srcCell} | ${content.split("\n").length} |`);
  }

  lines.push("");
  await writeFile(join(ROOT, "docs/catalog.md"), lines.join("\n"), "utf8");
  console.log(`Generated docs/catalog.md (${skills.length} Skills, ${works.length} Works, ${tasks.length} Tasks).`);
}

await main();
