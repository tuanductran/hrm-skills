# AGENTS.md

## Repository purpose

`hrm-skills` is a Markdown-first library of Agent Skills for Human Resource Management (HRM). The repository currently contains three content collections:

- `skills/hr-*/SKILL.md` — reusable HRM domain knowledge and agent capabilities.
- `works/*.md` — multi-stage HRM workflows that combine skills into repeatable processes.
- `tasks/*.md` — bounded HRM actions with explicit objectives, inputs, instructions, and completion criteria.

The current repository contains existing Skills, Works, and Tasks. Inspect and reuse them before proposing new content. Do not assume these directories are empty.

The authored knowledge product is Markdown. Bun, Node-compatible tooling, and limited TypeScript are permitted only for repository maintenance, Markdown linting, typechecking, and release management. Do not introduce application runtimes or programming-language implementations as HRM content.

This file is the canonical entry point for human contributors and AI agents. Follow it together with [CONTRIBUTING.md](CONTRIBUTING.md).

## Repository layout

| Path | Purpose |
| --- | --- |
| `skills/hr-*/SKILL.md` | Source of truth for individual HRM Agent Skills |
| `works/*.md` | Multi-stage HRM workflows |
| `tasks/*.md` | Focused HRM tasks and deliverables |
| `.claude-plugin/marketplace.json` | Claude Code marketplace metadata for the Skill collection |
| `.github/` | Pull request templates, issue forms, and repository automation |
| `.changeset/` | Changesets for version-managed tooling or release changes |
| `package.json` | Bun scripts and development dependencies |
| `.markdownlint-cli2.mjs` | Markdown lint configuration |

Do not create new top-level content directories without first discussing the taxonomy in an issue.

## Branch and pull request workflow

- Do not commit directly to `main`.
- Create a focused branch for each change.
- Open pull requests against `main`.
- Keep each pull request reviewable and limited to one coherent change.
- Do not merge, release, or publish unless explicitly authorized.

Use Conventional Commit-style branch names where practical:

- `feat/add-workforce-planning-skill`
- `fix/update-vietnam-labor-guidance`
- `docs/improve-contribution-guide`
- `chore/update-markdown-tooling`

Use Conventional Commit-style pull request titles, for example:

- `feat(skills): add workforce planning guidance`
- `feat(works): document employee onboarding workflow`
- `feat(tasks): add interview scorecard task`
- `fix(skills): correct HR terminology`
- `docs: clarify contribution standards`
- `chore: update Markdown tooling`

## Core working rules

1. Inspect the existing collection and relevant files before adding or editing content.
2. Prefer improving an existing Skill, Work, or Task over creating a duplicate.
3. Preserve the distinction between the three content types:
   - Skills explain reusable knowledge, methods, principles, and agent capabilities.
   - Works describe an end-to-end or multi-stage process, including sequence, roles, decisions, handoffs, and quality gates.
   - Tasks describe one bounded action or deliverable that can be completed and reviewed independently.
4. Keep content practical, evidence-based, precise, neutral, and inclusive.
5. Separate verified facts, assumptions, recommendations, examples, and unresolved questions.
6. Do not include real employee, candidate, customer, or other personal data; confidential business information; credentials; or proprietary material.
7. Do not fabricate citations, regulations, statistics, benchmarks, or case studies.
8. Respect copyright and third-party licenses. Attribute sources and synthesize rather than copying substantial external text.
9. Keep internal links relative and verify that every linked repository path exists.
10. Avoid adding unnecessary code, generated artifacts, caches, or unrelated formatting changes.

## Skill authoring standard

Each Skill is a directory under `skills/` containing a root `SKILL.md`, for example `skills/hr-recruiting/SKILL.md`.

The existing Skill frontmatter uses this shape:

```yaml
---
name: hr-recruiting
description: "Explain what the Skill does and when an agent should use it."
metadata:
  author: Tuan Duc Tran
  version: "1.0.0"
---
```

When authoring or updating Skills:

- Keep `name` stable, unique, and consistent with the directory name.
- Write a descriptive, trigger-oriented `description` that explains the domain and when to use the Skill.
- Preserve the established `metadata.author` and semantic `metadata.version` conventions where applicable.
- Cover one coherent HRM domain or capability.
- Provide actionable guidance, methods, decision criteria, and useful examples.
- State limitations, jurisdictional boundaries, privacy considerations, and escalation points when relevant.
- Avoid duplicating content already covered by another Skill, Work, or Task.
- Keep supporting material in Markdown and link it from the Skill when needed.

Do not impose a new frontmatter schema on existing Skills without reviewing the current collection and discussing migration first.

## Work authoring standard

Existing Works are Markdown files directly under `works/` and use frontmatter such as:

```yaml
---
type: work
domain: recruiting
source_skill: ../skills/hr-recruiting/SKILL.md
---
```

A Work should describe a multi-stage process and normally include:

- Purpose and scope.
- Required inputs and expected outputs.
- Ordered stages, responsibilities, decisions, and handoffs.
- Quality gates and risk checks.
- Relevant Skills and Tasks through valid relative links.
- Completion criteria and follow-up where appropriate.

Preserve the existing `type`, `domain`, and `source_skill` conventions. A Work is an adaptable process guide, not a substitute for an organization's approved policy.

## Task authoring standard

Existing Tasks are Markdown files directly under `tasks/` and use frontmatter such as:

```yaml
---
type: task
domain: recruiting
source_skill: ../skills/hr-recruiting/SKILL.md
---
```

A Task should describe one bounded action or deliverable and normally include:

- Objective.
- Inputs and constraints.
- Clear, ordered instructions.
- Expected output or deliverable.
- Completion criteria.
- Relevant Skill references and next actions.

Preserve the existing `type`, `domain`, and `source_skill` conventions. Keep Tasks independently reviewable and avoid copying full Skill guidance into them.

## Evidence, jurisdiction, and HR safeguards

- Prefer primary sources: legislation, regulators, official government guidance, recognized standards bodies, and original research.
- Include source titles, URLs, issuing organizations, and publication or effective dates when available.
- Treat employment law, payroll, benefits, immigration, occupational safety, and compliance as jurisdiction-specific and time-sensitive.
- Vietnam-specific guidance must identify its Vietnam scope and be checked against current official Vietnamese sources before being treated as current.
- Do not infer legal requirements from another jurisdiction.
- Flag uncertainty, conflicting sources, and missing evidence rather than inventing an answer.
- Use fictional or anonymized examples.
- Avoid discriminatory criteria and unsupported inferences about protected or sensitive characteristics.
- Recommend qualified HR, legal, or compliance review when professional judgment is required.

## Tooling and validation

Use Bun from the repository root. The current scripts are defined in `package.json`:

| Command | Purpose |
| --- | --- |
| `bun install --frozen-lockfile` | Install dependencies from the lockfile |
| `bun run lint:md` | Lint Markdown with markdownlint-cli2 |
| `bun run lint:md:fix` | Apply automatic Markdown lint fixes; review the resulting diff |
| `bun run typecheck` | Run TypeScript typechecking for repository tooling |
| `bun run check` | Run Markdown lint and TypeScript typechecking |
| `bun run changeset` | Create a Changeset for a version-managed change |
| `bun run version` | Apply Changesets versioning and update the lockfile |
| `bun run release` | Publish packages through Changesets; do not run unless explicitly authorized |

For ordinary Markdown content changes, run:

```bash
bun install --frozen-lockfile
bun run lint:md
```

For changes to TypeScript tooling or package configuration, also run:

```bash
bun run typecheck
bun run check
```

Do not claim a command passed unless it was actually run and its output was inspected. Do not run release or publish commands without explicit authorization. Add a Changeset only when the repository's release policy requires one for the change.

## Claude Code marketplace metadata

The `.claude-plugin/marketplace.json` file describes the existing Skill collection for Claude Code marketplace compatibility.

- Keep the marketplace Skill list synchronized with actual directories under `skills/`.
- Each listed path must resolve to a directory containing `SKILL.md`.
- Use Skill directory names and frontmatter as the source of truth; do not invent entries.
- When adding, removing, or renaming Skills, update the manifest in the same change and verify JSON syntax and every referenced path.
- Do not claim that a marketplace entry is currently published or discoverable merely because the manifest exists. Follow current Anthropic distribution guidance.

## Final review checklist

Before requesting review:

- [ ] The change reuses existing content where appropriate and introduces no avoidable duplicates.
- [ ] Markdown lint passes.
- [ ] Relevant TypeScript typechecking passes when tooling is changed.
- [ ] Frontmatter and JSON are valid.
- [ ] Internal links and Skill references resolve.
- [ ] Sources, jurisdiction, and effective dates are clear where needed.
- [ ] No personal, confidential, or proprietary information is included.
- [ ] The pull request title follows the Conventional Commit format.
- [ ] The final diff contains only intended changes.
