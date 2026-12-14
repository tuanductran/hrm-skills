---
name: hrm-content-quality-and-governance
description: "Audit, maintain, and improve the HRM Skills knowledge library. Use when reviewing Skills, Works, Tasks, frontmatter, links, marketplace manifests, content provenance, legal freshness, duplication, or cross-document consistency before a release."
metadata:
  author: Tuan Duc Tran
  version: "1.0.0"
---

# HRM content quality and governance

## Purpose

Keep the HRM knowledge library accurate, navigable, internally consistent, and safe to use. This skill defines a repeatable audit and maintenance process for the three existing content collections: Skills, Works, and Tasks.

## Scope and source of truth

- `skills/*/SKILL.md` contains reusable domain guidance and capabilities.

- `works/*.md` contains multi-stage processes with stages, owners, decision points, handoffs, and quality gates.

- `tasks/*.md` contains bounded deliverables with inputs, instructions, outputs, and completion criteria.

- Repository conventions in `AGENTS.md` and `CONTRIBUTING.md` take precedence over generic examples.

- The actual repository tree is the source of truth for counts, paths, and manifest membership.

Do not create a new top-level content collection or replace the Markdown-first content model without an explicit architecture decision.

## Audit workflow

### 1. Inventory

1. Read `AGENTS.md`, `CONTRIBUTING.md`, `README.md`, package scripts, CI workflows, and the marketplace manifest.
2. Enumerate every Skill, Work, and Task from the repository tree.
3. Reconcile manifest entries with actual Skill directories; check that each manifest path contains a `SKILL.md`.
4. Report audit scope and exact file counts. Do not infer counts from old documentation or descriptions.

### 2. Structural validation

For each Skill:

- Require a YAML frontmatter block with `name`, `description`, and the repository's existing metadata conventions.

- Confirm `name` matches the directory name.

- Check uniqueness and allowed characters using the repository's validator.

- Check that `description` explains both capability and activation context; follow the applicable Agent Skills specification without inventing mandatory optional fields.

- Check that metadata is parseable and version fields are strings where required by repository conventions.

For each Work:

- Confirm `type: work`, a valid `domain`, and a resolvable `source_skill`.

- Check that the process has purpose, inputs, outputs, ordered stages, responsibilities or handoffs, quality gates, and completion criteria appropriate to the process.

- Ensure it remains a process guide rather than a copied Skill.

For each Task:

- Confirm `type: task`, a valid `domain`, and a resolvable `source_skill`.

- Check objective, inputs, constraints, steps, expected deliverable, completion criteria, and next action.

- Keep it bounded and independently reviewable.

### 3. Reference and navigation validation

- Resolve relative Markdown links from the file containing each link.

- Check `source_skill` paths and all cross-references against the repository tree.

- Check marketplace paths, JSON syntax, and actual Skill membership.

- Distinguish intentionally external links from broken local references.

- Do not silently rewrite a link target when the intended destination is uncertain.

### 4. Content quality review

Review content for:

- Domain accuracy, clear definitions, actionable methods, decision criteria, and concrete examples.

- Duplication between Skills and between Skills, Works, and Tasks.

- Contradictions in terminology, role ownership, inputs, outputs, process sequence, and completion criteria.

- Unsupported statistics, benchmarks, legal statements, vendor capabilities, and claims of current practice.

- Inclusive and non-discriminatory language, privacy minimization, and human review for consequential people decisions.

- Jurisdiction, effective date, source provenance, and uncertainty for regulatory guidance.

Do not create numerical quality scores unless the rubric, evidence, and scoring method are explicit. Prefer severity-based findings with reproducible examples.

### 5. Legal and regulatory freshness

Treat employment law, payroll, tax, social insurance, immigration, occupational safety, and personal data rules as time-sensitive and jurisdiction-specific.

For Vietnam content:

- Verify the current primary legal text and implementing instruments before stating a rule as current.

- Cite the instrument number, issuer, official URL, promulgation date, effective date, and relevant provision when these have been verified.

- Distinguish enacted law from draft bills, explanatory articles, and professional commentary.

- Mark unresolved provisions for qualified local legal review; do not infer details from search snippets.

- Never preserve an old deadline, rate, procedure, or decree as current merely because it appears in older repository content.

### 6. Remediation and review

- Fix critical and high-severity factual, legal, privacy, or structural issues before release.

- Prefer a focused correction over broad rewrites.

- Preserve existing taxonomy and frontmatter conventions unless a migration is separately reviewed.

- Update marketplace metadata in the same change whenever Skills are added, removed, or renamed.

- Review the final diff for unintended content changes and verify all references again.

## Severity levels

- **Critical:** materially unsafe or unlawful guidance, exposed personal/confidential data, or broken distribution that prevents use of the collection.

- **High:** material factual/legal error, incorrect mandatory procedure, invalid Skill metadata, or a core workflow that can cause a consequential wrong decision.

- **Medium:** missing important steps or safeguards, unresolved internal references, unclear ownership, or conflicting guidance that impairs consistent use.

- **Low:** wording, formatting, discoverability, or example improvements that do not materially affect correctness.

Every finding must state the affected path, evidence, impact, recommended action, and whether it was fixed or deferred.

## Validation checklist

- [ ] All files in scope are enumerated from the current repository tree.

- [ ] Skill directory, frontmatter, and manifest membership agree.

- [ ] Work and Task source references resolve.

- [ ] All local Markdown links resolve.

- [ ] Legal and regulatory claims have verified primary sources and effective dates.

- [ ] No unsupported statistics, legal deadlines, or statutory rates are presented as fact.

- [ ] Privacy, fairness, and human-review safeguards are present where relevant.

- [ ] Markdown lint and repository checks pass.

- [ ] The PR diff contains only intended changes.

## Verified Vietnam legal source leads (as checked 2026-12-14)

These links are source entry points, not a substitute for checking the full instrument and its amendments before relying on a particular rule:

- Law No. 41/2024/QH15 on Social Insurance: <https://vanban.chinhphu.vn/?pageid=27160&docid=211199>

- Law No. 91/2025/QH15 on Personal Data Protection: <https://vanban.chinhphu.vn/?pageid=27160&docid=214590&classid=1&typegroupid=3>

- Decree No. 356/2025/ND-CP implementing the Personal Data Protection Law: <https://vanban.chinhphu.vn/?pageid=27160&docid=216387>

- Government Portal explainer for Decree No. 219/2025/ND-CP on foreign workers: <https://en.baochinhphu.vn/fresh-regulations-on-work-permit-issuance-to-foreign-workers-111250808104813884.htm>

The repository audit must not treat a source lead as verification of every provision, calculation, exemption, or procedural deadline.
