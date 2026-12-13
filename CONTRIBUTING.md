# Contributing

Thank you for helping improve **hrm-skills**.

This repository is a Markdown-first collection of Agent Skills for Human Resource Management. Its content is organized into three contribution areas:

- **Skills** — reusable HR knowledge, principles, frameworks, methods, and capabilities.
- **Works** — structured workflows and processes that combine knowledge and activities.
- **Tasks** — focused, actionable units of work with clear inputs and expected outputs.

The repository may contain lightweight development tooling for Markdown quality, validation, and release management. The published knowledge content remains Markdown-first.

## Before contributing

1. Search existing files and open issues to avoid duplication.
2. Read the relevant conventions and documentation.
3. Prefer authoritative, current, and directly relevant sources.
4. Do not submit confidential, personal, sensitive, or proprietary information.
5. Ensure that you have the right to contribute the material.

## Contribution areas

Use the existing top-level directories:

| Directory | Contribution scope |
| --- | --- |
| `skills/` | Agent capabilities and domain knowledge |
| `works/` | Multi-step workflows and business processes |
| `tasks/` | Discrete actions and deliverables |
| `docs/` | Project documentation and conventions |

Do not create a new top-level content category without discussing it in an issue first.

## Content quality

Contributions should:

- Be clear, precise, structured, and actionable.
- Define specialist terminology when needed.
- Distinguish established facts, professional guidance, assumptions, and examples.
- Prefer primary and authoritative references over unsupported claims.
- Include source titles and URLs, and dates for time-sensitive sources.
- Avoid duplicating existing content; link to related material instead.
- Use neutral, inclusive, professional language.
- Respect copyright, licensing, privacy, and applicable law.

Do not fabricate citations, credentials, legal requirements, HR policies, or jurisdiction-specific advice. Clearly identify jurisdiction and effective dates whenever employment law or regulation is discussed.

## Pull requests

Use a Conventional Commit-style title:

`<type>(<optional-scope>): <imperative summary>`

Common types:

- `feat:` — add a capability or substantive content.
- `fix:` — correct an error or misleading content.
- `docs:` — improve documentation.
- `refactor:` — reorganize content without changing its meaning.
- `chore:` — maintenance and repository configuration.
- `test:` — add or update checks and validation.
- `ci:` — modify continuous integration.

Examples:

- `feat(skills): add workforce planning guidance`
- `feat(works): document employee onboarding workflow`
- `feat(tasks): add interview scorecard task`
- `fix(skills): correct compensation terminology`
- `docs: clarify contribution guidelines`
- `chore: update markdown lint configuration`

Keep each pull request focused. Explain the motivation, summarize changes, identify affected paths, and provide references for factual content.

## Validation checklist

Before submitting:

- Run `bun run check` to validate Markdown formatting and TypeScript tooling.
- Use `bun run lint:md:fix` to apply safe Markdown formatting fixes.
- Lefthook runs Markdownlint before commits and the full check before pushes.
- For user-facing changes, create a release note with `bun run changeset`.
- Verify internal links and external references.
- Check spelling, headings, lists, tables, and code fences.
- Confirm that examples do not expose real personal or confidential data.
- Remove temporary files, local caches, and generated artifacts unless intentionally required.
- Describe any validation that could not be performed.

## Licensing and attribution

By submitting a contribution, you confirm that you have the right to submit it under the repository's MIT License. Preserve required notices and identify third-party material with its applicable license and attribution. Do not submit material whose terms conflict with the repository license.

## Questions

For support and project questions, see [SUPPORT.md](SUPPORT.md).
