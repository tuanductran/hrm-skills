# Vietnam HR legal currency audit — phase 4

**Research date:** 14 December 2026  
**Base commit:** `ee854f347c3fc3aea04fd987a19e19f1b9211b62`  
**Scope:** complete Decree 393 work-permit/exemption workflow periods and Article 35 transitions; refresh statutory insurance contribution controls; add the 2027 occupational accident and disease fund change; correct the future Social Insurance Law amendment references.

> This is a repository content audit, not a legal opinion for an individual employer or worker. The Firecrawl connected account had zero remaining credits during this phase, so new Firecrawl searches and scrapes were not run. Research was conducted through public web sources, official Government/Official Gazette/Social Insurance channels, and secondary legal/tax publications. The audit distinguishes signed/legal text, official operational guidance, and independent commentary.

## Research method and evidence hierarchy

1. Prefer the law/decree text and official Government legal record, Official Gazette, Vietnam Social Security or tax authority material.
2. For Decree 393, read the article-level provisions in the English translation of the signed decree hosted by a legal publisher and compare the findings to the official Government record and independent legal summaries. The article deadlines below have been checked against the text; for a live filing, validate the exact Vietnamese signed text and current local delegation.
3. For contribution rates, use the underlying legislation and decrees for legal scope, bases and ceilings; official VSS operational notices for applied payroll periods; and independent KPMG/EY tax publications as cross-checks only.
4. Do not use a source's publication date as the legal effective date. Every rule is attached to its instrument and operative date.
5. Some official Government portal hosts and PDF screenshot routes returned access errors. Extracted text was available from the signed-PDF mirror; page screenshots were not successfully retrieved. The report does not claim visual page-image verification.
6. Firecrawl credit usage was checked and returned zero remaining credits. No additional Firecrawl calls were attempted.

## 1. Decree 393/2026/NĐ-CP — article-level procedure review

### Legal identity and status

The Government's legal record identifies [Decree 393/2026/NĐ-CP](https://vanban.chinhphu.vn/?docid=220059&pageid=27160), issued 20 October 2026 and effective 5 December 2026. It replaces Decree 219/2025/NĐ-CP for new work-permit actions from the effective date.

The decree's structure:

- Articles 8–18: exemption categories and the certificate of exemption from work permit.
- Articles 19–30: work permits, re-grant, and extension.
- Articles 31–34: revocation.
- Article 35: transition.
- Articles 36–37: implementation and effect.

The decree distinguishes a category that is exempt from requiring a work permit from the separate question of whether the category requires an exemption certificate or employer notification. Do not describe all exemption categories as “no filing required”.

### Verified filing and handling windows

The article-level text was read from an English translation of the decree hosted by a legal publisher and cross-checked against the Government legal record and independent legal commentary. The most important distinction is between calendar days (“days”) and working days. The official Government PDF endpoint and browser screenshot route were not successfully rendered in this environment, so use the Vietnamese signed text for a final authority-level check on an individual filing.

| Procedure | Filing window | Decision period after complete dossier | Primary article |
|---|---|---|---|
| New exemption certificate | 10–60 days before expected work start | 5 working days; refusal response within 3 working days | Article 10 |
| Re-grant exemption certificate | Case-specific re-grant route | 3 working days | Article 14 |
| Extend exemption certificate | 10 working days–90 days before expiry | 5 working days | Article 17 |
| New work permit | 10–60 days before expected work start | 10 working days; refusal response within 3 working days | Article 23 |
| Re-grant work permit | Case-specific re-grant route | 3 working days | Article 26 |
| Extend work permit | 10–90 days before expiry | 5 working days | Article 29 |

Further controls:

- Exemption certificate extension is only permitted once, for up to 2 years (Article 17/18).
- A work permit can be valid for up to 2 years (Article 22); extension is only once and up to 2 years (Article 30).
- An exemption certificate is generally valid up to 2 years under Article 11, with a longer maximum for specifically defined exemption categories.
- Articles 10 and 23 include employer/workplace notifications for defined workplace-change cases; the notification is generally required at least 3 working days before certain regular work-location changes.
- A refusal and its notice period is separate from the positive decision period.
- Do not convert “10–60 days” to “10–60 working days”. Do not reuse the old Decree 219 timing in a Decree 393 case.

**Sources:**

- [Government legal record — Decree 393/2026/NĐ-CP](https://vanban.chinhphu.vn/?docid=220059&pageid=27160)
- [Government signed PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/10/393_2026_nd-cp_20102026-signed.signed.pdf)
- [Article-level English translation of Decree 393](https://apolatlegal.com/wp-content/uploads/2026/12/decree-393-2026-nd-cp.pdf)
- [LuatVietnam article-level overview](https://english.luatvietnam.vn/legal-updates/decree-no-393-2026-nd-cp-on-foreign-workers-working-in-vietnam-issued-892-114284-article.html)
- [Vietnam Social Security official article on Decree 393](https://vss.gov.vn/english/news/Pages/external-information.aspx?CateID=0&ItemID=13170)

### Article 35 transition rules

Article 35 requires a date-based workflow rather than a blanket switch:

1. Work permits and exemption certificates granted, re-granted or extended under Decree 219/2025/NĐ-CP (and the earlier instruments listed in the transition article) continue until the document expires.
2. Applications for grant, re-grant or extension filed before 5 December 2026 continue under Decree 219/2025/NĐ-CP.
3. New/re-grant/extension action after the prior document expires generally follows Decree 393, subject to the specific exceptions in Article 35.
4. Article 35 preserves specified special treatment for certain intra-corporate transferred technical workers, previously delegated provincial authorities, and extension applications filed under Resolution 24/2026/NQ-CP before Decree 393 took effect.

**Repository remediation:** `tasks/vietnam-work-permit-checklist.md` now records the full article routing, exact filing windows and periods, calendar/working-day distinction and Article 35 transition checks. `skills/hr-vietnam-context/SKILL.md` and `works/vietnam-onboarding-compliance.md` have the same legal-current controls.

## 2. Social insurance — 2027 amendment and transition

[Law 53/2026/QH16](https://cdn.thuvienphapluat.vn/uploads/tintuc/2026/12/11/luat-so-53-2026-qh16.pdf) amends the Social Insurance Law and takes effect on **1 March 2027**. Article 2(2) contains a transition for qualifying Social Insurance benefit dossiers received but not resolved before that date. The prior-law reference must account for amendments to Law 41/2024 made by:

- Law 73/2025/QH15;
- Law 84/2025/QH15;
- Law 113/2025/QH15; and
- Law 142/2025/QH15.

This corrects the narrower list recorded in the phase 3 report. A same-number Government legal-portal result was a different Resolution; this research did not resolve an unambiguous standalone Government legal-record URL for the amending Law 53. The full text was obtained from a third-party legal repository and cross-checked against [Government policy reporting](https://xaydungchinhsach.chinhphu.vn/nhung-diem-moi-cua-luat-so-53-2026-qh16-sua-doi-bo-sung-mot-so-dieu-cua-luat-bao-hiem-xa-hoi-119261212082414988.htm).

**Boundary:** do not apply Law 53's amended provisions before 1 March 2027. Reconfirm official promulgation metadata before relying on the transition provision for a live entitlement case.

## 3. Contribution rates and wage bases — separate fund treatment

This audit provides an operational reference for an ordinary employee with a covered employment relationship. It is not a universal rate table for every worker or employer. Employee category, nationality, contract duration, wage components, statutory ceiling, high-risk industry, and effective payroll month can change the result.

### Ordinary covered employee reference matrix

| Fund | Employer | Employee | Source / scope |
|---|---:|---:|---|
| Social insurance (SI) | 17% | 8% | Law 41/2024/QH15; ordinary covered employees |
| Health insurance (HI) | 3% | 1.5% | 4.5% total under Decree 188/2025/NĐ-CP |
| Unemployment insurance (UI) | 1% | 1% | Ordinary covered Vietnamese-citizen workers; Law 74/2025/QH15 and current operational guidance |
| Occupational accident/disease (OAI/OD) | 0.5% through 31 Jan 2027; 0.3% from 1 Feb–31 Dec 2027; 0.5% from 1 Jan 2028 | 0% | Employer-only; Decree 424/2026/NĐ-CP Article 3 from 1 Feb 2027 |

For an ordinary covered Vietnamese employee, the indicative employer total across these four funds is 21.5% through 31 January 2027, 21.3% from 1 February through 31 December 2027, and 21.5% from 1 January 2028. The indicative employee deduction is 10.5%. The totals exclude employer trade-union funding and PIT.

For a foreign worker who meets the compulsory-SI test in Article 2(2) of Law 41/2024, UI should not be added under the citizen-specific insured-worker definition in Law 74/2025. The ordinary employer total across SI, HI and OAI/OD is therefore 20.5% through 31 January 2027, 20.3% during the 2027 period from 1 February, and 20.5% from 1 January 2028. The illustrative employee SI/HI deduction is 9.5%. Check treaty, intra-corporate transfer, retirement-age, employer and contract exceptions before using these illustrations.

### Wage base and cap controls

- SI: Law 41/2024 Article 31 covers the salary by job/title, salary allowances and agreed additional amounts paid regularly and stably for non-state employees. The statutory floor and cap are tied to the reference level. The foreign-worker currency conversion and reference-level treatment must be checked under Decree 158/2025 and official VSS guidance.
- HI: Decree 188/2025/NĐ-CP generally sets 4.5% against the monthly salary used as the compulsory-SI contribution base for covered employees; the payer split is 3% employer and 1.5% employee.
- UI: Law 74/2025 uses a distinct monthly UI wage base, including job/title salary, salary allowances and stable regular agreed additions, capped at 20 times the regional monthly minimum wage. Do not use the SI reference-level ceiling as the UI ceiling.
- Do not derive every cap from a secondary tax guide. Check the legal reference level or regional minimum wage effective in the actual payroll month.

### Coverage categories

- Foreign workers: compulsory SI eligibility depends on Law 41 Article 2(2), including contract-duration and statutory exception tests; do not infer SI merely from nationality or work permit. Covered foreign workers may also be in the HI framework, but UI is not automatically applicable.
- UI: Law 74's insured-worker definition is Vietnamese-citizen-specific. Do not deduct UI from a foreign worker merely because they hold a Vietnam work permit.
- Other categories such as public-sector, part-time, certain owners/managers, retirees and workers with multiple contracts need separate statutory analysis.
- Trade-union funding is a separate employer liability and is not an employee deduction; phase 3 contains the 2% base and Article 30 relief controls.

## 4. Decree 424/2026/NĐ-CP — upcoming occupational accident fund change

Decree No. 424/2026/NĐ-CP was issued on 27 November 2026 and takes effect on **1 February 2027**. Article 3 sets the employer contribution to the OAI/OD fund:

- **0.3%** of the wage fund used as the compulsory-SI base from 1 February to 31 December 2027;
- **0.5%** from 1 January 2028.

Article 3 also provides narrow relief at 0% for 12 months to qualifying enterprises newly established from cooperatives or converted from household businesses, with 1–10 employees subject to compulsory SI, when establishment/conversion falls within the specified period ending 31 December 2030. If employee count exceeds 10 during the relief period, the standard contribution applies from that month. This is not a general small-business exemption and does not waive SI, HI, UI or trade-union contributions.

**Sources:**

- [Government legal record — Decree 424/2026/NĐ-CP](https://vanban.chinhphu.vn/?classid=1&docid=220428&pageid=27160)
- [Official Gazette record](https://congbao.chinhphu.vn/van-ban/nghi-dinh-so-424-2026-nd-cp-472055.htm)
- [Vietnam Social Security explainer](https://vss.gov.vn/english/news/Pages/external-information.aspx?CateID=0&ItemID=13210)
- [Decree 424 signed-text mirror](https://baocaotaichinh.vn/tintuc/loadfile?file=871044746nghi-dinh-so-424_2026_nd-cp.pdf)

**Payroll implication:** the OAI/OD rate has its own effective date. Do not retroactively apply 0.3% to January 2027 payroll. Do not treat 0% relief as applying to other insurance funds.

## 5. Source list and cross-check trail

### Primary and official operational sources

- [Law 41/2024/QH15 — Government full text](https://xaydungchinhsach.chinhphu.vn/toan-van-luat-so-41-2024-qh15-bao-hiem-xa-hoi-119240723163650489.htm)
- [Decree 158/2025/NĐ-CP — signed text](https://static3.luatvietnam.vn/uploaded/vietlawfile/2025/7/158_2025_nd_cp_incom_050725104532.pdf)
- [Law 51/2024/QH15 — Health Insurance amendment text](https://static3.luatvietnam.vn/uploaded/vietlawfile/2025/3/law_51_2024_qh15_ttx_250325151238.pdf)
- [Decree 188/2025/NĐ-CP — Health Insurance implementation](https://english.luatvietnam.vn/decree-no-188-2025-nd-cp-dated-july-01-2025-of-the-government-detailing-and-guiding-the-implementation-of-a-number-of-articles-of-the-law-on-healt-405338-doc1.html)
- [Law 74/2025/QH15 — official Government legal record](https://vanban.chinhphu.vn/?classid=1&docid=214560&pageid=27160)
- [Law 74/2025/QH15 — full text](https://static3.luatvietnam.vn/uploaded/vietlawfile/2025/7/law_74_2025_qh15_incom_280725151810.pdf)
- [HCMC Social Insurance Notice 64/TB-BHXH (2026 operational rate guidance)](https://thuvienphapluat.vn/van-ban/EN/Bao-hiem/Notification-64-TB-BHXH-2026-premium-rates-of-social-insurance-health-insurance/689613/tieng-anh.aspx)
- [Vietnam Social Security — foreign-worker SI wage base guidance](https://vss.gov.vn/english/news/pages/vietnam-social-security.aspx?CateID=198&ItemID=13063)
- [Decree 161/2026/NĐ-CP — official legal record](https://vanban.chinhphu.vn/?classid=0&docid=218107&pageid=27160)
- [Government policy explanation — base salary from July 2026](https://en.baochinhphu.vn/new-policies-take-effect-in-july-2026-111260629075746181.htm)

### Independent cross-checks (secondary, not controlling law)

- [KPMG — 2026 Vietnam tax facts](https://kpmg.com/vn/en/home/insights/2026/01/vietnam-tax-facts.html)
- [EY — Vietnam tax and social-insurance update](https://www.ey.com/en_vn/technical/tax-alerts)
- [LuatVietnam — Decree 393 article overview](https://english.luatvietnam.vn/legal-updates/decree-no-393-2026-nd-cp-on-foreign-workers-working-in-vietnam-issued-892-114284-article.html)

## 6. Repository artifacts updated

| File | Change |
|---|---|
| `skills/hr-vietnam-context/SKILL.md` | Version 1.0.6; exact Decree 393 filing/decision periods, Article 35 transition, Law 53 transition amendment list, Decree 424 2027 fund change, HI/UI and coverage distinctions |
| `skills/hr-payroll/SKILL.md` | Version 1.0.4; separate SI/HI/UI/OAI rates and payroll-period transitions; employee vs employer splits; wage-base/cap safeguards |
| `tasks/vietnam-work-permit-checklist.md` | Verified Articles 10/14/17/23/26/29/30 periods; calendar vs working days; Article 35 |
| `works/vietnam-onboarding-compliance.md` | 2027 SI and OAI/OD legal gates, ordinary coverage split, and foreign-worker UI distinction |
| `docs/vietnam-hr-legal-audit-phase-4.md` | This research and audit report |

## 7. Remaining verification work

1. Reconfirm the Vietnamese signed Decree 393 wording and province-by-province delegation through the official Government legal portal for an actual application. This report's page-level reading used an English signed-text mirror due access issues with Government PDF screenshot retrieval.
2. Obtain an unambiguous official Government legal-record reference for Law 53/2026/QH16 and reconcile official promulgation metadata before 1 March 2027.
3. Build a complete contribution wage-base/cap matrix for multiple contracts, public-sector employees, retirees, part-time workers, owners/managers and special-risk employers.
4. Confirm each HI/UI registration, declaration, payment and reporting deadline independently. Do not reuse the SI Article 28 30-day registration period.
5. Audit current Labor Code and Decree 145 amendments for discipline, termination, leave, overtime and severance.
6. Complete resident/non-resident PIT compliance procedures, including withholding, dependent registration, annual finalization and transition handling.
7. Add regression examples to the content validator for date-sensitive legal rules and mandatory source/effective-date fields; current CI validates Markdown, structural content and TypeScript, not legal semantics.

## Validation boundary

The phase adds dated legal controls and source references but does not certify every Vietnam HR rule or every employer category. A successful CI run will confirm repository quality gates only; it is not legal sign-off.
