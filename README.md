# hrm-skills

A Markdown-first Agent Skills library for Human Resource Management (HRM), organized around reusable **Skills**, multi-stage **Works**, and focused **Tasks**.

## What is inside

| Collection | Count | Purpose |
| --- | ---: | --- |
| [`skills/`](docs/catalog.md#skills-by-domain) | 127 | Reusable HRM capability packages (`skills/hr-*/SKILL.md`) |
| [`works/`](docs/catalog.md#works) | 29 | End-to-end HR workflows with inputs, outputs, roles, and quality gates |
| [`tasks/`](docs/catalog.md#tasks) | 30 | Bounded HR actions and deliverables with explicit completion criteria |

Browse the full index by domain in [`docs/catalog.md`](docs/catalog.md).

## Domain coverage

The 127 Skills are grouped across eight core HRM domains:

- **Talent Acquisition & Recruiting** (21) — sourcing, executive search, interviewing, assessments, offers, talent CRM
- **Onboarding, Lifecycle & People Operations** (11) — onboarding, offboarding, policies, HR service delivery, shared services
- **Compensation, Benefits & Total Rewards** (8) — payroll, salary benchmarking, budgeting, recognition, wellbeing
- **Performance, Talent & Learning** (18) — performance reviews, skills taxonomy, L&D, succession, leadership development
- **Employee Experience, Culture & Relations** (11) — engagement, listening, culture, DEI, labor and employee relations
- **Workforce Planning, Org Design & Strategy** (28) — workforce planning, org design, change management, HRBP, operating models
- **Global HR, Compliance, M&A & Vietnam Context** (10) — compliance, audits, immigration, M&A integration, Vietnam legal context
- **HR Analytics, Technology & AI** (20) — HRIS, KPIs, people analytics, automation, AI governance, ethics, and adoption

## Using the library

1. Start with the most specific `SKILL.md` for your HRM question.
2. Use a `work` in [`works/`](docs/catalog.md#works) when the request spans multiple stages, roles, and handoffs.
3. Use a `task` in [`tasks/`](docs/catalog.md#tasks) when the request is a single, repeatable deliverable.
4. For Vietnam employment, insurance, tax, work permit, or data-protection matters, load [`hr-vietnam-context`](skills/hr-vietnam-context/SKILL.md) and verify current official Vietnamese legal sources before giving advice.

### Claude Code marketplace metadata

The repository includes [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json) listing the Skill collection under `skills/`. Treat that file as metadata synchronized with the repository tree rather than a guarantee of external publication status.

## Local validation

Requires [Bun](https://bun.sh/). From the repository root:

```bash
bun install --frozen-lockfile
bun run lint:md
bun run validate:content
bun run typecheck
bun run check
```

## Contributing & governance

- [`CONTRIBUTING.md`](CONTRIBUTING.md) — content standards and pull request workflow
- [`AGENTS.md`](AGENTS.md) — canonical contributor and AI-agent rules
- [`docs/hrm-content-quality-and-governance.md`](docs/hrm-content-quality-and-governance.md) — quality audit standard
