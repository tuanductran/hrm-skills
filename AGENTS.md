# AGENTS.md

## Repository purpose

`hrm-skills` is a Markdown-first Agent Skills library for Human Resource Management (HRM). It organizes HR knowledge and practical execution guidance into three complementary areas:

- `skills/` contains reusable HRM capabilities, domain knowledge, principles, frameworks, methods, and decision guidance. Each skill package must contain a `SKILL.md` file at its root.
- `works/` contains multi-stage HR workflows that coordinate activities, owners, decisions, handoffs, and quality gates.
- `tasks/` contains focused HR actions with explicit objectives, inputs, instructions, and completion criteria.

The repository focuses on Human Resource Management. Do not add specialist technical-role hiring libraries that belong in a separate repository.

The product content is Markdown. Bun, Node-compatible tooling, and limited TypeScript may be used only to maintain, lint, validate, test, or release the repository. Do not introduce application code, runtime features, or programming-language implementations as HR content.

This file is the canonical entry point for human contributors and AI coding agents. Follow it together with [CONTRIBUTING.md](CONTRIBUTING.md) and the repository's existing documentation.

## Branch strategy

Never make feature changes directly on `main`.

- Create a focused branch for each change.
- Open pull requests against `main`.
- Keep pull requests small enough to review and validate.
- Do not merge or publish changes unless explicitly authorized.

Use Conventional Commit-style branch names where practical, for example:

- `feat/add-workforce-planning-skill`
- `fix/update-vietnam-labor-guidance`
- `docs/improve-contribution-guide`
- `chore/update-markdown-tooling`

## Working rules

1. Inspect the relevant existing Skills, Works, Tasks, and documentation before creating or changing content.
2. Prefer improving an existing item over creating a near-duplicate.
3. Keep content practical, evidence-based, neutral, inclusive, and useful to HR professionals and managers.
4. Distinguish established facts, assumptions, recommendations, examples, and decisions.
5. Do not include real personal data, confidential employee or candidate information, proprietary material, credentials, or fabricated case details.
6. For employment law, payroll, benefits, immigration, health and safety, or compliance content, identify the jurisdiction and effective date, cite authoritative sources, and avoid presenting general guidance as legal advice.
7. Vietnam-specific guidance must identify its Vietnam scope and be checked against current official Vietnamese sources before being treated as current.
8. Do not copy external material mechanically. Respect copyright and license terms; synthesize and attribute sources.
9. Keep internal links relative, verify them after edits, and do not link to files that are not tracked in the repository.
10. Do not create new top-level content categories without first discussing the taxonomy in an issue.
11. Keep the distinction clear: Skills describe reusable knowledge and capabilities; Works describe multi-stage processes; Tasks describe bounded actions and deliverables.
12. Do not create `content/`, `examples/`, or `prompts/` subdirectories inside Skill packages by default. Keep the core guidance in `SKILL.md`; place reusable multi-stage procedures in `works/` and bounded actions in `tasks/`. Add supporting Markdown references only when they materially improve progressive disclosure and are linked from the Skill.

## Skill package standard

Every `skills/<name>/SKILL.md` should:

- Use YAML frontmatter with a stable `name` and a clear, actionable `description`.
- Use lowercase kebab-case directory names; use an `hr-` prefix where it improves consistency and discoverability.
- Cover one coherent HRM domain or capability.
- Explain when the Skill should be used and what decisions or deliverables it supports.
- Provide actionable guidance, relevant frameworks, methods, and decision criteria.
- State limitations, jurisdictional boundaries, privacy considerations, and escalation points where relevant.
- Avoid generic marketing language, unsupported claims, and unnecessary duplication.
- Link only to repository files that exist.

A Skill should provide reusable expertise, not duplicate an entire workflow or a single Task.

## Work standard

A document in `works/` describes a multi-stage HR process. It should normally include:

- YAML frontmatter with `type: work`, `domain`, and `source_skill` where applicable.
- Purpose, scope, and intended users.
- Preconditions, required inputs, and expected outputs.
- Ordered stages with responsibilities, decisions, handoffs, and dependencies.
- Quality gates covering evidence, fairness, privacy, legal review, and employee impact where relevant.
- Completion criteria, follow-up measures, and review timing.
- Links to the Skills and Tasks used by the workflow.

A Work is an adaptable process guide, not an organizational policy. Make local ownership, operating-model, and jurisdictional assumptions explicit.

## Task standard

A document in `tasks/` describes one bounded action or deliverable. It should normally include:

- YAML frontmatter with `type: task`, `domain`, and `source_skill` where applicable.
- One clear objective and a defined completion state.
- Required inputs, constraints, and decision owner.
- Numbered instructions that produce a usable result.
- Output format or deliverable requirements.
- Completion criteria and the appropriate next action.
- Privacy, fairness, legal, and employee-impact checks where relevant.

A Task should be independently reviewable and completable. Link to the relevant Skill rather than copying its full knowledge.

## Evidence, jurisdiction, and HR safeguards

- Prefer primary sources: legislation, regulators, official government guidance, recognized standards bodies, and original research.
- Record source titles, URLs, issuing organizations, and publication or effective dates when available.
- Treat employment requirements as jurisdiction-specific and time-sensitive.
- Do not infer legal obligations from practices in another country.
- Flag conflicts, uncertainty, and missing evidence instead of inventing an answer.
- Use fictional or anonymized examples. Never include identifiable employee, applicant, or customer data.
- Avoid discriminatory criteria and unsupported inferences about protected or sensitive characteristics.
- Recommend qualified legal, compliance, or HR review when the matter requires professional judgment.

## Validation

Use the repository's actual scripts from the root:

```bash
bun install --frozen-lockfile
bun run check
```

The current `check` script runs Markdown linting and TypeScript typechecking. TypeScript is repository tooling only; it must not become a requirement for authoring HR knowledge content.

For safe Markdown formatting fixes:

```bash
bun run lint:md:fix
```

Review all formatter changes before committing. Also inspect the final diff and verify internal links, frontmatter, YAML/JSON syntax, and references affected by the change.

For release-managed tooling or package changes, use:

```bash
bun run changeset
```

Do not create a Changeset for ordinary Markdown content contributions unless the repository's release policy explicitly requires one.

## Change hygiene

- Keep changes focused and explain content decisions in the pull request.
- Use Conventional Commit titles, for example `feat(skills): add workforce planning guidance`, `feat(works): document onboarding workflow`, `feat(tasks): add interview scorecard task`, or `docs: clarify HRM contribution standards`.
- Do not commit generated caches, local archives, credentials, dependency directories, or unrelated formatting changes.
- Do not claim checks passed unless they were actually run and their results were inspected.
- Do not commit, push, merge, or publish unless the task explicitly authorizes that action.
