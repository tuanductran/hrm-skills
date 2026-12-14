# AGENTS.md

## Repository purpose

`hrm-skills` is a Markdown-first HRM knowledge library. It organizes reusable HR capabilities, multi-stage HR workflows, and focused HR actions into three top-level areas:

- `skills/` contains domain-specific HRM capabilities. Each skill package must contain a `SKILL.md` file at its root.
- `works/` contains end-to-end workflows that coordinate multiple HR stages, owners, decisions, and quality gates.
- `tasks/` contains bounded HR actions with explicit objectives, inputs, instructions, and completion criteria.

This repository is for Human Resource Management. Do not add specialist technical-role hiring libraries that belong in a separate repository.

## Working rules

1. Explore the relevant existing skill, work, and task files before creating or changing content.
2. Prefer extending an existing package over creating a near-duplicate package.
3. Keep content practical, evidence-based, neutral, inclusive, and suitable for HR professionals and managers.
4. Separate facts, assumptions, recommendations, examples, and decisions.
5. Do not include personal, confidential, proprietary, or fabricated employee information.
6. For employment law, payroll, benefits, immigration, or compliance content, identify the jurisdiction and effective date, cite authoritative sources when available, and avoid presenting guidance as legal advice.
7. Vietnam-specific matters should use `skills/hr-vietnam-context/SKILL.md` and must be checked against current Vietnamese requirements.
8. Do not create `content/`, `examples/`, or `prompts/` subdirectories inside skill packages. Put the reusable guidance in `SKILL.md`; put multi-stage procedures in `works/`; put bounded actions in `tasks/`.
9. Do not copy external material mechanically. Adapt terminology, structure, ownership, inputs, outputs, quality gates, and review criteria to this HRM repository.
10. Keep links relative, verify them after edits, and avoid links to files that are not tracked in the repository.

## Skill package standard

Every `skills/<name>/SKILL.md` should:

- Use YAML frontmatter with `name` and a clear `description`.
- Explain when the skill should be loaded and what decisions or deliverables it supports.
- State relevant limitations, jurisdictional boundaries, privacy considerations, and escalation points.
- Use actionable headings and concise lists rather than generic marketing language.
- Link only to repository files that exist.

Use lowercase kebab-case for package directory names, normally with an `hr-` prefix. Keep one coherent HR domain per package.

## Work standard

A work in `works/` should normally include:

- YAML frontmatter with `type: work`, `domain`, and `source_skill`.
- Purpose and scope.
- Required inputs and expected outputs.
- Ordered stages with owners, decisions, and handoffs.
- Quality gates covering evidence, fairness, privacy, legal review, and employee impact where relevant.
- Clear follow-up measures and review timing.

A work is not a policy and must be adapted to the organization's operating model and jurisdiction.

## Task standard

A task in `tasks/` should normally include:

- YAML frontmatter with `type: task`, `domain`, and `source_skill`.
- A single bounded objective.
- Required inputs and decision owner.
- Numbered instructions that produce a usable artifact.
- Completion criteria and next action.
- Appropriate privacy, fairness, legal, and employee-impact checks.

A task should be small enough to review and complete independently. Link it to the most relevant skill rather than duplicating that skill's full guidance.

## Validation

Run the following commands from the repository root before submitting changes:

```bash
bun install --frozen-lockfile
bun run check
```

`bun run check` runs Markdownlint across the repository and strict TypeScript typechecking. Also verify internal relative links and confirm that no `content/`, `examples/`, or `prompts/` directories were introduced:

```bash
find skills -type d \( -name content -o -name examples -o -name prompts \)
git diff --check
```

Use `bun run lint:md:fix` only for safe formatting fixes, then review the resulting diff. Run `bun run changeset` for user-facing library changes.

## Change hygiene

- Keep changes focused and explain content decisions in the pull request.
- Use Conventional Commit titles such as `feat(skills): add workforce planning guidance` or `docs: clarify HRM workflow conventions`.
- Do not commit generated caches, local archives, credentials, or dependency directories.
- Do not commit or push unless the task explicitly authorizes it.
