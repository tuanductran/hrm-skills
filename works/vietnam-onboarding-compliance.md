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
- Personal income tax: use Law No. 109/2025/QH15 as amended by Law No. 09/2026/QH16, plus Decree No. 253/2026/NĐ-CP and Circular No. 87/2026/TT-BTC (both effective 1 July 2026). Check residency, income category and the stated 2026 tax-year transition for resident salary/wage income; do not apply it automatically to non-residents.
- Personal data: use Law No. 91/2025/QH15 and Decree No. 356/2025/NĐ-CP from 1 January 2026, with Article 39 transition rules applied only to qualifying legacy processing.
- Foreign workers: use Decree No. 393/2026/NĐ-CP for actions from 5 December 2026; check its transition rules for matters filed or permits issued under Decree No. 219/2025/NĐ-CP.
- Labor discipline: check Article 122 of the Labor Code and Article 70 of Decree No. 145/2020/NĐ-CP (including later amendments) for the five-working-day advance-notice procedure.
- Trade-union funding: consolidated text 90/VBHN-VPQH (22 August 2025), Article 29(1)(b), specifies 2% of the wage fund used as the compulsory-SI contribution base for the listed liable employer categories; Article 30 provides possible exemption/reduction/suspension in qualifying cases. Verify eligibility and implementing procedures before posting an amount.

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


## Phase 3 statutory onboarding controls — 14 December 2026

### Trade-union funding

The consolidated text [90/VBHN-VPQH](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/8/90-vbhn-vpqh.pdf), dated 22 August 2025, consolidates the Trade Union Law as amended by Law No. 97/2025/QH15. Under Article 29(1)(b), the statutory contribution is 2% of the wage fund used as the basis for compulsory social-insurance contributions for the employer categories specified in that clause. Article 30 covers potential exemption of unpaid amounts on dissolution/bankruptcy, reduction due to economic hardship/force majeure, and suspension up to 12 months where business suspension prevents payment; the suspension can require catch-up payments. Do not treat absence of an internal union chapter as an exemption. Confirm the entity category, detailed procedure and evidence.

### PIT source hierarchy

Use the current instrument chain: [Law 109/2025/QH15](https://vanban.chinhphu.vn/?pageid=27160&docid=216495), as amended by Law No. 09/2026/QH16, [Decree 253/2026/NĐ-CP](https://vanban.chinhphu.vn/?pageid=27160&docid=218684), and [Circular 87/2026/TT-BTC](https://vanban.chinhphu.vn/?pageid=27160&docid=218772). Decree 253 and Circular 87 were issued 30 June 2026 and effective 1 July 2026. Confirm taxpayer residency and income type before applying transition provisions; specified resident salary/wage rules apply to the 2026 tax year, but the same conclusion should not be carried across to every non-resident or every PIT category.

### Future SI amendment watch

[Law 53/2026/QH16](https://cdn.thuvienphapluat.vn/uploads/phapluat/2022-2/NVP/Luat-53-2026-QH16.pdf) takes effect 1 March 2027. Article 2(2) states a transition for social-insurance benefit applications received but not yet resolved before that date. The signed text was sourced from a third-party legal repository and cross-checked against a [Government policy summary](https://xaydungchinhsach.chinhphu.vn/nhung-diem-moi-cua-luat-so-53-2026-qh16-sua-doi-bo-sung-mot-so-dieu-cua-luat-bao-hiem-xa-hoi-119261212082414988.htm); this audit did not locate a separate official Government legal-record entry for the law, and a same-number Government Resolution was a false match. Do not apply the law before its effective date and re-confirm official publication metadata for a live legal decision.

### Current payroll calculation boundary

Do not publish a combined contribution rate or a one-size-fits-all salary ceiling from secondary summaries. The full SI/HI/UI contribution matrix, salary components, foreign-worker exceptions, effective-period ceilings and current UI implementing rate were not verified article-by-article in this phase. Keep these items as a mandatory case-level legal check. Article 28 of Law 41/2024/QH15 remains a 30-day SI registration provision for the obligation it covers; it does not create a generic registration deadline for HI, UI or PIT.
