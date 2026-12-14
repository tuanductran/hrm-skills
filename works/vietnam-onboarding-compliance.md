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

- Social insurance: use Law No. 41/2024/QH15 and Decree No. 158/2025/NĐ-CP from 1 July 2025, with Law No. 53/2026/QH16 amendment from 1 March 2027. For Article 2(2) transition, include the intervening amendments by Laws 73/2025, 84/2025, 113/2025 and 142/2025 for qualifying unresolved benefit dossiers. Apply the 30-day registration period in Article 28 only to the SI obligations it governs.
- Unemployment insurance: use Law No. 74/2025/QH15 from 1 January 2026 and verify the relevant coverage, registration and contribution rules separately.
- Personal income tax: use Law No. 109/2025/QH15 as amended by Law No. 09/2026/QH16, plus Decree No. 253/2026/NĐ-CP and Circular No. 87/2026/TT-BTC (both effective 1 July 2026). Check residency, income category and the stated 2026 tax-year transition for resident salary/wage income; do not apply it automatically to non-residents.
- Personal data: use Law No. 91/2025/QH15 and Decree No. 356/2025/NĐ-CP from 1 January 2026, with Article 39 transition rules applied only to qualifying legacy processing.
- Foreign workers: use Decree No. 393/2026/NĐ-CP for actions from 5 December 2026. Apply Article 35 to pre-effective permits and applications: existing permits continue to expiry; applications filed before that date continue under Decree 219; new action after expiry generally uses Decree 393 subject to Article 35 exceptions.
- Labor discipline: use the [Vietnam labor-discipline checklist](../tasks/vietnam-labor-discipline-checklist.md). Apply Labor Code Articles 117–128 and Decree 145 Article 70; ensure mandatory participants receive the detailed hearing notice at least 5 working days before the meeting. Verify internal-rule validity, each provision's current status and competent authority before action.
- Trade-union funding: consolidated text 90/VBHN-VPQH (22 August 2025), Article 29(1)(b), specifies 2% of the wage fund used as the compulsory-SI contribution base for the listed liable employer categories; Article 30 provides possible exemption/reduction/suspension in qualifying cases. Verify eligibility and implementing procedures before posting an amount.
- Occupational accident and disease fund: Decree No. 424/2026/NĐ-CP takes effect 1 February 2027. Its Article 3 sets the employer rate at 0.3% of the compulsory-SI wage fund for 1 February–31 December 2027, then 0.5% from 1 January 2028, with a narrowly defined temporary 0% relief for certain qualifying 1–10 employee new/converted enterprises. Do not treat this as an exemption from other insurance funds.

## Vietnam insurance payroll gates

For ordinary covered employees, the contribution split is separate by fund:

- SI: employer 17%, employee 8%, under Law 41/2024.
- HI: employer 3%, employee 1.5%, 4.5% total under Decree 188/2025.
- UI: employer 1%, employee 1% for covered Vietnamese employees under Law 74/2025 and current operational guidance; Law 74 defines insured workers as Vietnamese citizens.
- OAI/OD: employer-only, 0.5% through 31 January 2027; 0.3% from 1 February to 31 December 2027; 0.5% from 1 January 2028 under Decree 424/2026.

For qualifying foreign employees under Law 41 Article 2(2), assess SI and HI coverage separately; do not add UI as the worker category in Law 74 is citizen-specific. Always validate the contract category, wage base, ceiling, exceptions and applicable month. These percentages are not a substitute for a case-specific contribution assessment.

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

## Phase 4: foreign-worker transition and insurance changes

### Decree 393/2026/NĐ-CP

The work-permit checklist is updated with the article-level periods and Article 35 transition rules. Use the Government's [official legal record](https://vanban.chinhphu.vn/?docid=220059&pageid=27160) and [signed PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/10/393_2026_nd-cp_20102026-signed.signed.pdf). Article 23 application: 10–60 days before planned work start, with a 10-working-day complete-file decision period; Article 29 extension: 10–90 days before expiry, with a 5-working-day decision period. Exemption-certificate procedures have different Article 10 and Article 17 periods. Do not conflate calendar days and working days.

### Decree 424/2026/NĐ-CP

[Official Government record](https://vanban.chinhphu.vn/?classid=1&docid=220428&pageid=27160) and [Official Gazette](https://congbao.chinhphu.vn/van-ban/nghi-dinh-so-424-2026-nd-cp-472055.htm) establish Decree 424/2026/NĐ-CP, issued 27 November 2026 and effective 1 February 2027. Article 3 changes the OAI/OD fund rate and provides a limited relief category for eligible new/converted businesses. The signed-text reading was cross-checked against the [Vietnam Social Security explainer](https://vss.gov.vn/english/news/Pages/external-information.aspx?CateID=0&ItemID=13210). The scope is only the OAI/OD fund.

### Health and unemployment insurance

Decree 188/2025/NĐ-CP sets the ordinary HI rate at 4.5% of the relevant monthly salary base (employer 3%, employee 1.5%), subject to coverage and cap rules. Law 74/2025/NĐ-CP sets UI rules for Vietnamese-citizen workers, with the current standard operational rate at 1% for each side; its wage base is distinct from the SI/HI reference-level base and is capped by 20 times the regional minimum monthly wage. For actual payroll setup, check the employee category and effective payroll period, not just the nationality or work-permit status.

### Social Insurance Law amendment watch

Law 53/2026/QH16 is scheduled to take effect 1 March 2027. Article 2(2) transition references the Social Insurance Law as amended by Laws 73/2025, 84/2025, 113/2025 and 142/2025 for qualifying unresolved dossiers. The law text was obtained from a third-party legal repository and cross-checked with Government reporting; official standalone legal record resolution remains an open issue.


## Phase 5 — employee-relations and working-condition controls

Use the Vietnam-specific procedures for actions that go beyond onboarding:

- [Vietnam labor-discipline checklist](../tasks/vietnam-labor-discipline-checklist.md) — valid internal labor regulations, evidence, limitation periods, protected periods, hearing notice and decision.
- [Vietnam employment-termination checklist](../tasks/vietnam-employment-termination-checklist.md) — termination route, grounds, notice, workforce reduction, settlement, leave and allowances.
- [Vietnam working-time and leave audit](../tasks/vietnam-working-time-leave-audit.md) — working hours, overtime, rest, holidays and annual leave.
- [Vietnam labor-relations compliance workflow](vietnam-labor-relations-compliance.md) — end-to-end governance and escalation.

The current consolidated Labor Code reference and evidence limitations are recorded in [Phase 5 legal audit](../docs/vietnam-hr-legal-audit-phase-5.md). These are operational frameworks, not case-specific legal opinions.
