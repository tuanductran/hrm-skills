# Vietnam HR legal currency audit — phase 2

**Research date:** 14 December 2026

## Executive scope

This phase expands the earlier personal-data review to cover Vietnam HR rules that directly affect onboarding, payroll, foreign-worker administration and employee relations. It updates selected Skills, Tasks and Works only where the current primary source could be identified. It is not a full legal opinion or a certification of every HR document in the repository.

## Evidence method

- Primary legal records and signed PDFs from the Government legal-document portal were used to establish document identity, issue/effective dates and read selected operative provisions.
- Search across government legal records, legal publishers and independent law-firm/accounting analyses was used to identify amendments, implementation questions and practical issues.
- Secondary sources were treated as cross-checks, not as substitutes for a signed law or decree.
- Several scanned or OCR-noisy PDFs require manual article-level review before any complex contribution calculation or legal opinion is made.

## Verified legal instruments

| Instrument | Issued | Effective | HR scope verified |
|---|---:|---:|---|
| Law 41/2024/QH15 — Social Insurance | 29 Jun 2024 | 1 Jul 2025 | Compulsory SI coverage; foreign-worker test; SI registration |
| Decree 158/2025/NĐ-CP | 25 Jun 2025 | 1 Jul 2025 | Implementation of compulsory SI law |
| Law 50/2024/QH15 — Trade Union | 27 Nov 2024 | 1 Jul 2025 | Current trade-union statutory framework |
| Law 74/2025/QH15 — Employment | 16 Jun 2025 | 1 Jan 2026 | New unemployment-insurance framework |
| Law 91/2025/QH15 — Personal Data Protection | 26 Jun 2025 | 1 Jan 2026 | HR data protection and transition |
| Decree 356/2025/NĐ-CP | 31 Dec 2025 | 1 Jan 2026 | Detailed implementation of Personal Data Protection Law |
| Law 109/2025/QH15 — Personal Income Tax | 10 Dec 2025 | 1 Jul 2026 | New PIT framework |
| Decree 393/2026/NĐ-CP — Foreign Workers | 20 Oct 2026 | 5 Dec 2026 | Current foreign-worker work-permit framework; replaces Decree 219/2025 |

### Primary Government records and signed texts

- [Law 41/2024/QH15 — official record](https://vanban.chinhphu.vn/?pageid=27160&docid=211199); [signed PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2024/9/41-2024-qh15.pdf).
- [Decree 158/2025/NĐ-CP — official record](https://vanban.chinhphu.vn/?pageid=27160&docid=214189); [signed PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/6/158-ndcp.signed.pdf).
- [Law 50/2024/QH15 — official record](https://vanban.chinhphu.vn/?pageid=27160&docid=212478&classid=1); [signed PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/01/luat50.pdf).
- [Law 74/2025/QH15 — official legal record](https://vanban.chinhphu.vn/?classid=1&docid=214560&pageid=27160&typegroupid=3); [official Government policy explainer on unemployment-insurance changes](https://xaydungchinhsach.chinhphu.vn/nhung-thay-doi-quan-trong-ve-cac-che-do-huong-bao-hiem-that-nghiep-tu-1-1-2026-119251205095855316.htm). Use the signed law and applicable decrees for individual calculations.
- [Law 91/2025/QH15 — official record](https://vanban.chinhphu.vn/?pageid=27160&docid=214590&classid=1); [signed PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/91qh.signed.pdf).
- [Decree 356/2025/NĐ-CP — official record](https://vanban.chinhphu.vn/?pageid=27160&docid=216387); [signed PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/01/356-nd.signed.pdf).
- [Law 109/2025/QH15 — official record](https://vanban.chinhphu.vn/?pageid=27160&docid=216495); [signed PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/01/luat109-2025.pdf).
- [Decree 393/2026/NĐ-CP — Government record](https://chinhphu.vn/?pageid=27160&docid=220059&classid=0); [signed PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/10/393_2026_nd-cp_20102026-signed.signed.pdf).

## Findings and repository remediation

### 1. Social-insurance registration deadline is specific, not universal

Law 41/2024/QH15, Article 28, provides a 30-day period for the social-insurance registration obligations governed by that article. The law's Article 2 also has detailed worker coverage categories, including a distinct compulsory-SI test for foreign nationals with fixed-term employment contracts of at least 12 months, subject to statutory exceptions.

The former onboarding statement that SI and PIT registration were both universally due within 30 days was therefore unsafe. The 30-day SI period does not automatically create the same deadline for HI, UI or PIT.

**Updated:**

- `skills/hr-vietnam-context/SKILL.md` version 1.0.4
- `skills/hr-onboarding/SKILL.md` version 1.0.3
- `skills/hr-payroll/SKILL.md` version 1.0.2

### 2. Unemployment insurance has a new framework

Law 74/2025/QH15 on Employment took effect on 1 January 2026. Official Government policy material confirms material changes to unemployment-insurance benefits from that date. Payroll and onboarding materials must not assume the 2013 Employment Law framework remains the current default for 2026 periods.

The full coverage, contribution and filing calculations still need to be checked against the exact current articles and implementing decrees for each worker category before hard-coded rates or deadlines are added.

### 3. PIT has a new effective regime

Law 109/2025/QH15 was issued on 10 December 2025 and took effect on 1 July 2026. Payroll guidance must identify the tax period and must not apply the new law retroactively without a relevant transition clause. The pre-1 July 2026 tax period needs separate treatment under the former rules and transition provisions.

### 4. Foreign-worker rules changed on 5 December 2026

Government legal records and the official signed PDF establish that Decree 393/2026/NĐ-CP:

- was issued on 20 October 2026;
- took effect on 5 December 2026;
- regulates foreign workers working in Vietnam; and
- replaces the earlier Decree 219/2025/NĐ-CP framework.

The signed 60-page decree was inspected. It expressly sets work forms and job categories, provides the new manager/executive/expert/technical-worker criteria, allocates provincial authority, and states in Article 6 that foreign documents (except passports) are subject to consular legalization unless a stated exception applies.

**Important:** the precise application deadlines, processing period, and transition handling for pending applications and previously issued permits need article-by-article review before the repo publishes numerical timelines. This phase deliberately does not copy deadlines from secondary summaries.

**Updated:**

- `skills/hr-vietnam-context/SKILL.md` version 1.0.4
- `tasks/vietnam-work-permit-checklist.md` with current-decree routing, evidence requirements and transition checks
- `works/vietnam-onboarding-compliance.md` with date-sensitive legal gates

### 5. Employee data framework

Law 91/2025/QH15 and Decree 356/2025/NĐ-CP are both effective from 1 January 2026. Article 39 of the law creates specific transition rules for qualifying processing already based on consent/agreement under Decree 13/2023 before the new law and for certain impact-assessment dossiers. This is not blanket grandfathering.

The earlier phase already updated the Vietnam-context and onboarding skills; this phase preserves that correction and expands the source list.

### 6. Trade-union contribution must be checked under the new law

Law 50/2024/QH15 took effect on 1 July 2025. This audit verified its identity and effective date but did not complete a clause-by-clause validation of the employer's contribution base, the 2% rate, coverage and exceptions. The repo therefore requires exact statutory verification before calculations and does not infer liability from whether an internal union chapter exists.

### 7. Discipline and five-day notification

Independent legal sources and a published legal article continue to identify Article 70 of Decree 145/2020/NĐ-CP as the detailed five-working-day advance notice rule for labor-discipline meetings, while Article 122 of the Labor Code provides the parent procedural framework. Current amendment status and interaction with later administrative restructuring should still be checked before giving case-specific legal advice. The Vietnam-context skill now corrects the article attribution and insists on checking amendments.

## Cross-source research notes

The review used:

- Government legal records and signed PDFs as primary sources.
- Vietnam Law Magazine and a peer-reviewed university law-journal commentary on discipline procedure.
- LuatVietnam, ThuVienPhapLuat, expert accounting/legal advisories and law-firm analyses as independent secondary sources.
- Government policy material on the 2026 unemployment-insurance changes.

Secondary sources were valuable to locate current issues, but any conflicting deadline or interpretation remains subordinate to the signed instrument.

## Open verification items — not certified in this phase

1. Confirm the current amendment/consolidation status of Labor Code 2019, Decree 145/2020/NĐ-CP and all later amendments, then audit each discipline, termination, overtime, leave and severance claim.
2. Complete article-level review of Decree 393/2026/NĐ-CP for new applications, exemptions, renewal windows, employer notices, processing periods and transition clauses for pending applications/old permits.
3. Confirm Law 74/2025/QH15 plus every current unemployment-insurance implementing instrument for coverage, contribution base/rate, filing deadline and exceptions.
4. Confirm health-insurance law and implementing rules separately from SI and UI; verify PIT withholding/registration/annual-finalization procedures under Law 109/2025 and its implementing rules.
5. Confirm Law 50/2024/QH15 and current instruments for the exact employer trade-union contribution base, rate, coverage and exceptions.
6. Review Vietnam-specific Works and Tasks beyond the onboarding and work-permit materials included here.

## Validation boundary

Repository lint and structural validation prove Markdown formatting, metadata, local references and structural consistency; they do not certify legal interpretations. This phase has updated five repository artifacts and verified the listed instrument identities/effective dates. It is not a substitute for Vietnamese legal counsel's opinion on a live case.
