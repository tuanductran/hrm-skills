# HRM content audit — Phase 1

**Audit date:** 2026-12-14  
**Base:** `main`  
**Audit branch:** `audit/hrm-content-quality-phase-1`

## Scope verified

The recursive Git tree on `main` contained 330 entries, including:

- 127 Skill directories with a root `SKILL.md`

- 20 Work documents

- 19 Task documents

- 177 Markdown files in total

The Claude marketplace manifest advertises 127 Skills and lists the same Skill directory set observed in the repository tree.

## Findings requiring remediation

### High — Vietnam legal and regulatory guidance needs a full current-law review

**Affected file:** `skills/hr-vietnam-context/SKILL.md`

The file contains time-sensitive, categorical instructions, including:

- A general 30-day deadline combining social insurance, health insurance, unemployment insurance, and personal income tax registrations.

- A categorical five-working-day advance notice statement for labor discipline under Article 122.

- A generic 15-day prior job-announcement requirement for foreign-worker work permits and a 60–90 day planning estimate.

- References to Decree 13/2023/ND-CP as the data protection framework.

These claims were not verified provision-by-provision in this audit and must not be treated as current legal advice. Official source leads were identified for the Social Insurance Law No. 41/2024/QH15, Personal Data Protection Law No. 91/2025/QH15, Decree No. 356/2025/ND-CP, and Government Portal coverage of Decree No. 219/2025/ND-CP. A complete amendment, effective-date, transitional, and article-level review remains required before rewriting operational rules.

Source leads:

- <https://vanban.chinhphu.vn/?pageid=27160&docid=211199>

- <https://vanban.chinhphu.vn/?pageid=27160&docid=214590&classid=1&typegroupid=3>

- <https://vanban.chinhphu.vn/?pageid=27160&docid=216387>

- <https://en.baochinhphu.vn/fresh-regulations-on-work-permit-issuance-to-foreign-workers-111250808104813884.htm>

### Medium — Skill descriptions and content quality require full-corpus validation

**Affected scope:** all 127 Skills, 20 Works, and 19 Tasks.

Representative inspection found broad descriptions and generic prompt-led content in several existing Skills, and template-like task structures in the Task collection. The full 166-file content scan, local-link resolution, frontmatter parsing, duplicate-content analysis, and source validation have not been completed. No repository-wide claim of structural correctness or content quality should be made until those checks run.

### Medium — Sample process content is not uniformly decision-complete

**Affected files inspected:** `works/end-to-end-hiring-process.md`, `works/vietnam-onboarding-compliance.md`, `works/headcount-planning.md`, `tasks/payroll-compliance-check.md`, `tasks/hr-data-quality-audit.md`.

The examples demonstrate workflows but often use high-level stages or expected skill responses without consistently specifying accountable roles, decision records, exception paths, measurable completion criteria, and evidence sources. These should be strengthened in a targeted follow-up after full inventory.

## Completed in this PR

- Added `docs/hrm-content-quality-and-governance.md`, a repeatable audit standard for Skills, Works, Tasks, manifest drift, legal freshness, severity classification, and remediation.

- Kept the established top-level taxonomy and Markdown-first model.

- Added verified official-source entry points without claiming that every legal provision has been reviewed.

- Did not change Vietnam legal instructions or make unverified regulatory claims in production guidance.

## Validation still required before merge

- [ ] Run `bun install --frozen-lockfile` and `bun run check` in an environment with repository access.

- [ ] Parse frontmatter for all Skills, Works, and Tasks.

- [ ] Resolve every local Markdown link and `source_skill` reference.

- [ ] Compare marketplace entries to the full Skill directory list.

- [ ] Complete article-level Vietnam legal review before changing legal instructions.

- [ ] Review final diff and confirm CI success.

## Audit limitations

GitHub tree and file reads established repository structure and the inspected examples. Firecrawl returned source leads and official pages; in this run, the Vietnamese Government Portal pages for legal records did not expose their complete instrument text through the retrieved Markdown. Therefore, deadlines, rates, and procedural interpretations are explicitly left unresolved rather than inferred.
