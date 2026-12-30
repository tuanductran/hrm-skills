import { describe, expect, test } from "bun:test";
import { ROOT } from "../tools/index.js";

describe("tools CLI scripts", () => {
  test("validate-content.ts exits 0 and passes structural validation", () => {
    const proc = Bun.spawnSync(["bun", "run", "tools/validate-content.ts"], {
      cwd: ROOT,
      stdout: "pipe",
      stderr: "pipe",
    });
    const stdout = proc.stdout.toString();
    expect(proc.exitCode).toBe(0);
    expect(stdout).toContain("Structural validation passed.");
  });

  test("report-quality.ts exits 0 and prints inventory metrics", () => {
    const proc = Bun.spawnSync(["bun", "run", "tools/report-quality.ts"], {
      cwd: ROOT,
      stdout: "pipe",
      stderr: "pipe",
    });
    const stdout = proc.stdout.toString();
    expect(proc.exitCode).toBe(0);
    expect(stdout).toContain("HRM Quality Report");
    expect(stdout).toContain("Skills referenced by Works/Tasks: 127/127");
  });
});
