import { describe, expect, test } from "bun:test";
import { resolve } from "node:path";
import * as tools from "../tools/index.js";

describe("tools/index exports", () => {
  test("exports shared helpers and ROOT", () => {
    expect(typeof tools.ROOT).toBe("string");
    expect(typeof tools.walk).toBe("function");
    expect(typeof tools.collectMarkdownFiles).toBe("function");
    expect(typeof tools.parseScalar).toBe("function");
    expect(typeof tools.parseFrontmatter).toBe("function");
    expect(typeof tools.hasText).toBe("function");
    expect(typeof tools.resolveLocalTarget).toBe("function");
    expect(typeof tools.extractMarkdownTargets).toBe("function");
    expect(typeof tools.toPosixRelative).toBe("function");
  });
});

describe("parseScalar", () => {
  test("parses quoted strings, booleans, nulls, and plain values", () => {
    expect(tools.parseScalar('"hello"')).toBe("hello");
    expect(tools.parseScalar("'world'")).toBe("world");
    expect(tools.parseScalar("true")).toBe(true);
    expect(tools.parseScalar("false")).toBe(false);
    expect(tools.parseScalar("null")).toBeNull();
    expect(tools.parseScalar("~")).toBeNull();
    expect(tools.parseScalar("1.0.0")).toBe("1.0.0");
  });
});

describe("hasText", () => {
  test("returns true only for non-empty strings", () => {
    expect(tools.hasText("abc")).toBe(true);
    expect(tools.hasText("   ")).toBe(false);
    expect(tools.hasText("")).toBe(false);
    expect(tools.hasText(null)).toBe(false);
    expect(tools.hasText(123)).toBe(false);
  });
});

describe("parseFrontmatter", () => {
  test("parses scalar and one-level nested mappings", () => {
    const issues: string[] = [];
    const doc = [
      "---",
      "name: hr-recruiting",
      'description: "Recruiting skill"',
      "metadata:",
      "  author: Tuan Duc Tran",
      '  version: "1.1.0"',
      "---",
      "# Body",
    ].join("\n");

    const parsed = tools.parseFrontmatter("skills/hr-recruiting/SKILL.md", doc, (_, msg) => {
      issues.push(msg);
    });

    expect(issues).toEqual([]);
    expect(parsed).toEqual({
      name: "hr-recruiting",
      description: "Recruiting skill",
      metadata: {
        author: "Tuan Duc Tran",
        version: "1.1.0",
      },
    });
  });

  test("reports missing opening or closing delimiter", () => {
    const issues: string[] = [];
    expect(tools.parseFrontmatter("a.md", "# No frontmatter", (_, m) => issues.push(m))).toBeNull();
    expect(tools.parseFrontmatter("b.md", "---\nname: x", (_, m) => issues.push(m))).toBeNull();
    expect(issues.length).toBe(2);
  });
});

describe("extractMarkdownTargets", () => {
  test("extracts links and skips fenced code blocks", () => {
    const md = [
      "See [Skill](../skills/hr-recruiting/SKILL.md) and [Home](<https://example.com>).",
      "```md",
      "[Ignored](./ignored.md)",
      "```",
    ].join("\n");

    expect(tools.extractMarkdownTargets(md)).toEqual([
      "../skills/hr-recruiting/SKILL.md",
      "https://example.com",
    ]);
  });
});

describe("resolveLocalTarget & toPosixRelative", () => {
  test("resolves relative paths without hash fragments", () => {
    const source = resolve(tools.ROOT, "docs/catalog.md");
    const target = tools.resolveLocalTarget(source, "../README.md#using-the-library");
    expect(tools.toPosixRelative(target)).toBe("README.md");
  });
});

describe("collectMarkdownFiles", () => {
  test("discovers repository Skills, Works, and Tasks", async () => {
    const result = await tools.collectMarkdownFiles();
    expect(result.skills.length).toBe(127);
    expect(result.works.length).toBeGreaterThanOrEqual(29);
    expect(result.tasks.length).toBeGreaterThanOrEqual(30);
    expect(result.markdownFiles.length).toBeGreaterThanOrEqual(207);
  });
});
