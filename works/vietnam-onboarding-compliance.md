---
type: work
domain: vietnam-context
source_skill: ../skills/hr-vietnam-context/SKILL.md
---

# Work: Onboarding employees in Vietnam with compliance gates

## Purpose

Coordinate local employment, insurance, tax, work authorization and employee-data requirements with dated legal verification.

## Required inputs

- Employment type, start date, job title and actual duties.
- Employer entity, registered presence and work location.
- Employee category, nationality, contract duration and relevant status.
- Current policy, payroll process and employee-data flows.
- Decision owner, review deadline and any existing application/filing history.

Collect only the minimum personal and sensitive data necessary. Restrict access to identity, health, criminal-record and payroll records.

## Expected outputs

- Employee onboarding checklist with one legal citation per statutory requirement.
- Owner and target date for each action.
- Legal deadline/trigger date separated from internal target date.
- Payroll and statutory contribution decision log.
- Work-permit/exemption assessment where applicable.
- Employee-data inventory, notice and access controls.
- Exception and unresolved-issue log.

## Quality gates

- Confirm the decision owner and affected stakeholders before execution.
- Determine the relevant legal instrument by the actual action date, not by document creation date.
- Separate statutory obligation, operational lead time and internal policy.
- Record evidence, assumptions, source URL, instrument number, effective date and article/clause.
- Confirm legal transition provisions for applications or processing that began under an earlier framework.
- Do not reuse a generic registration deadline across separate legal regimes.
- Assign owners and dates for every follow-up action.
- Review outcomes after implementation rather than treating delivery as completion.

## Vietnam legal currency gates

- Social insurance: use Law No. 41/2024/QH15 and Decree No. 158/2025/NĐ-CP from 1 July 2025. Apply the 30-day registration period in Article 28 only to the social-insurance obligations it governs.
- Unemployment insurance: use Law No. 74/2025/QH15 from 1 January 2026 and verify the relevant coverage, registration and contribution rules separately.
- Personal income tax: use Law No. 109/2025/QH15 from 1 July 2026; use the prior rules for earlier tax periods unless a transition provision says otherwise.
- Personal data: use Law No. 91/2025/QH15 and Decree No. 356/2025/NĐ-CP from 1 January 2026, with Article 39 transition rules applied only to qualifying legacy processing.
- Foreign workers: use Decree No. 393/2026/NĐ-CP for actions from 5 December 2026; check its transition rules for matters filed or permits issued under Decree No. 219/2025/NĐ-CP.
- Labor discipline: check Article 122 of the Labor Code and Article 70 of Decree No. 145/2020/NĐ-CP (including later amendments) for the five-working-day advance-notice procedure.
- Trade-union funding: verify Law No. 50/2024/QH15 and current implementing instruments before calculating any employer contribution.

## Reference scenario

A regional HR team needs a Vietnam-specific onboarding checklist for a local employee while flagging items that require current legal review.

## Sample workflow

Use `hr-vietnam-context` to work through the scenario in stages rather than requesting one broad output.

**Sample prompt:**

> "Help me prepare a Vietnam-specific onboarding checklist for a local employee starting on [date]. Separate statutory duties and deadlines for social insurance, health insurance, unemployment insurance, PIT and employee personal data. Flag each item that needs current legal review."

**Expected skill support:**

- Collect required employee information.
- Coordinate contract, payroll, tax and social-insurance steps.
- Determine the current unemployment-insurance framework for the pay period.
- Identify data-protection notices and access/retention controls.
- Flag immigration and work-permit items if the employee is not a Vietnamese citizen.
- Record local practice separately from legal requirements.

## Follow-up prompts

- "What information should I collect before I act?"
- "Draft a manager-ready version with clear next steps."
- "List the risks, assumptions and review points I should confirm with internal stakeholders."

## Adaptation notes

Replace placeholders with the organization's role names, policies, employee segments, timeline and review requirements. For legal, payroll, tax, benefits, immigration or employee-relations decisions, use the skill output as preparation for qualified internal or external review.
