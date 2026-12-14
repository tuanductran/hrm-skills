# Vietnam HR legal currency audit — phase 3

**Research date:** 14 December 2026  
**Repository base:** `fd20d3d95d6762688192827126ef1d0dad4dad7e`  
**Scope:** targeted continuation of phase 2, focused on trade-union funding, PIT implementation, upcoming social-insurance amendments, Decree 393 foreign-worker workflows and payroll calculation safeguards.

> This is a repository content audit, not a legal opinion for a particular employer or employee. It distinguishes provisions read from primary signed text from matters located only through secondary commentary. A passing repository check validates structure and lint; it does not validate legal interpretation.

## Evidence method and limitations

1. Government legal-document records and signed PDFs were used as primary evidence where available.
2. The consolidated law text was preferred when later amendments had already changed the original law.
3. Secondary legal publisher, law-firm, tax adviser and payroll sources were used to locate issues and cross-check reading. They do not replace primary law.
4. The official Firecrawl connected-app credit limit was exhausted during follow-up research. No additional calls were attempted after the tool explicitly returned an insufficient-credit error. Therefore the phase is deliberately bounded; unverified points remain open.
5. OCR output from scanned Vietnamese PDFs may contain character recognition errors. Article numbers and operative wording must be checked against page images where OCR affects a case-specific conclusion.

## Confirmed changes

### 1. Trade-union funding — exact basis and relief categories

**Primary source read:** [90/VBHN-VPQH consolidated text, 22 August 2025](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/8/90-vbhn-vpqh.pdf).

The consolidated instrument/ includes amendments made by Law No. 97/2025/QH15 effective 1 July 2025. Article 29(1)(b) states that trade-union funding is paid at **2% of the wage fund used as the basis for compulsory social-insurance contributions** by the employer categories specified in the clause, including enterprises, public service units not receiving 100% of their funding from the state budget, cooperatives, cooperative unions and other covered labor-using organizations.

Article 29(2) delegates the method, timing and handling of non-payment/late payment to Government rules. Article 30 states potential relief:

- qualifying dissolution or bankruptcy: consideration of exemption from unpaid union funding;
- economic hardship or force majeure: consideration of a reduced contribution;
- business suspension causing inability to pay: consideration of suspension for no more than 12 months, followed by resumption and catch-up payment within the statutory period.

**Independent Government cross-checks:**

- [Law 50/2024/QH15 official record](https://vanban.chinhphu.vn/?pageid=27160&docid=212478)
- [Government full text of Trade Union Law](https://xaydungchinhsach.chinhphu.vn/toan-van-luat-cong-doan-119241217155547243.htm)
- [Government explanation of exemption, reduction and suspension](https://xaydungchinhsach.chinhphu.vn/quy-dinh-moi-ve-mien-giam-tam-dung-dong-kinh-phi-cong-doan-119241216121905197.htm)

**Repository action:** updated `skills/hr-vietnam-context/SKILL.md`, `skills/hr-payroll/SKILL.md` and `works/vietnam-onboarding-compliance.md` to specify the base/rate/scope and relief categories; preserved the requirement to verify employer category and relief procedure before calculation.

### 2. PIT implementation chain extends beyond Law 109

Official Government records establish:

- [Law 109/2025/QH15](https://vanban.chinhphu.vn/?pageid=27160&docid=216495), effective 1 July 2026.
- [Decree 253/2026/NĐ-CP](https://vanban.chinhphu.vn/?pageid=27160&docid=218684), issued 30 June 2026, effective 1 July 2026; signed PDF: [253m-ndcp.signed.pdf](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/7/253m-ndcp.signed.pdf).
- [Circular 87/2026/TT-BTC](https://vanban.chinhphu.vn/?pageid=27160&docid=218772), issued 30 June 2026, effective 1 July 2026; signed PDF: [87-btc.signed.pdf](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/7/87-btc.signed.pdf).

The signed Decree 253 and Circular 87 texts cite Law 109 as amended by Law No. 09/2026/QH16. Decree 253 Article 8 sets out salary/wage income components. Article 46 governs PIT on salary/wage income of resident individuals, including permitted insurance deductions and timing. The instruments distinguish their 1 July 2026 effective date from specified resident-individual salary/wage provisions applying to the 2026 tax year. Do not automatically extend resident-only transitional treatment to non-resident employees or other income classes.

**Repository action:** updated Vietnam-context and payroll Skills and the onboarding Work to require the full instrument chain, identify residency/income-category conditions, and avoid applying the tax-year rule universally.

**Not certified here:** a complete clause-by-clause review of all PIT registration, monthly/quarterly withholding, annual finalization, dependent registration and refund requirements for resident and non-resident employees. These need a dedicated PIT phase.

### 3. Law 53/2026/QH16 — upcoming Social Insurance amendment

The full text [Law No. 53/2026/QH16](https://cdn.thuvienphapluat.vn/uploads/phapluat/2022-2/NVP/Luat-53-2026-QH16.pdf) states:

- passed by the 16th National Assembly on 21 November 2026;
- Article 2(1): effective 1 March 2027;
- Article 2(2): a transition for Social Insurance benefit applications already received but unresolved before 1 March 2027, with the prior amended Law 41/2024 framework continuing unless another legal rule is more beneficial to the beneficiary.

A Government policy explanation was published on 12 December 2026: [Government policy summary](https://xaydungchinhsach.chinhphu.vn/nhung-diem-moi-cua-luat-so-53-2026-qh16-sua-doi-bo-sung-mot-so-dieu-cua-luat-bao-hiem-xa-hoi-119261212082414988.htm).

**Source-resolution caveat:** a standalone official Government legal-record URL for this law was not found during this phase. Search results for the same number returned a different Government Resolution, which is not this amending law. The text was read from a third-party legal repository and cross-checked against the Government policy summary. Confirm official promulgation metadata before relying on it for a live case. It is an upcoming law and must not be applied before 1 March 2027.

**Repository action:** updated the two Vietnam payroll/context Skills and onboarding Work to record it as a future legal watch item, with explicit non-retroactivity and the transition caveat.

### 4. Foreign workers — Decree 393 chapter/article routing

Official primary sources:

- [Government record, Decree 393/2026/NĐ-CP](https://chinhphu.vn/?pageid=27160&docid=220059&classid=0)
- [Signed PDF](https://datafiles.chinhphu.vn/cpp/files/vbpq/2026/10/393_2026_nd-cp_20102026-signed.signed.pdf)

The decree was issued 20 October 2026, effective 5 December 2026, and replaces Decree 219/2025/NĐ-CP. The signed PDF was inspected and confirms the scope, work forms/position criteria, provincial competent authority, and Article 6 document legalization framework. Foreign documents other than passports are generally subject to consular legalization unless an applicable exception applies.

The full decree contains five chapters and 37 articles:

- Articles 8–18: work-permit exemption confirmation process;
- Articles 19–30: work permit grant/re-grant/extension;
- Articles 31–34: revocation;
- Articles 35–37: implementation.

Article 8 exemptions must be distinguished from exemption confirmation: an exemption from requiring a work permit does not necessarily mean that no certificate, notice or procedural step applies.

**Secondary cross-check:** [LuatVietnam overview, 22 October 2026](https://english.luatvietnam.vn/legal-updates/decree-no-393-2026-nd-cp-on-foreign-workers-working-in-vietnam-issued-892-114284-article.html) attributes filing windows of at least 10 working days and no more than 60 days before the expected start date, a 10-working-day complete-dossier handling period to Article 23, permit duration up to two years under Article 22 and extension up to two years under Article 30.

**Not certified:** during this phase the corresponding page-level article extracts from the signed PDF were not successfully completed. Therefore the numerical filing/processing/renewal times are explicitly provisional in the task and skills; they must not be used as definitive legal advice until the exact signed articles and transition clauses have been manually checked.

**Repository action:** updated `tasks/vietnam-work-permit-checklist.md`, `skills/hr-vietnam-context/SKILL.md` and `works/vietnam-onboarding-compliance.md` with article routing and explicit provisional status for secondary-sourced dates.

### 5. SI/HI/UI rates and salary bases — deliberately left open

The research found current secondary summaries that disagree in their insurance-component breakdowns. Law No. 74/2025/QH15 states UI contribution ceilings of up to 1% for employees and employers; the actual rate depends on implementing Government rules. SI, HI and UI coverage, salary components, caps, exemptions and reporting are category- and period-dependent.

The phase did **not** certify a complete primary-text matrix for:

- SI/HI/UI rates separately for employer and employee;
- foreign-worker versus Vietnamese-worker applicability;
- current salary components and ceilings;
- occupational accident/disease rate variations;
- UI actual rate and current implementing rules;
- HI registration/payment deadlines.

No new hard-coded rate table has been added. This avoids promoting secondary-source discrepancies into a statutory payroll rule.

Article 28 of Law No. 41/2024/QH15 remains a 30-day registration period for the SI obligations covered by that article; it does not create a generic 30-day deadline for HI, UI or PIT.

## Repository artifacts updated in this phase

| File | Change |
|---|---|
| `skills/hr-vietnam-context/SKILL.md` | Version 1.0.5; legal framework links, exact union-funding base/rate and relief, PIT implementation chain, 2027 SI watch, Decree 393 article routing and evidence boundaries |
| `skills/hr-payroll/SKILL.md` | Version 1.0.3; payroll controls for union funding, PIT source chain, future SI amendment and unverified insurance-rate matrix |
| `tasks/vietnam-work-permit-checklist.md` | Articles 8–18 vs 19–30 separation; provisional Article 23 time limits clearly labeled secondary-sourced |
| `works/vietnam-onboarding-compliance.md` | New legal currency gates for union funding, PIT instruments and upcoming SI amendment |
| `docs/vietnam-hr-legal-audit-phase-3.md` | This report |

## Open items for the next phase

1. Extract and manually verify Decree 393 Articles 8–18, 19–30 and 35–37 from page images, especially Article 23 filing/decision period, extension window, employer notices and transition provisions for applications/permits under Decree 219.
2. Build a signed-source SI/HI/UI matrix by worker category and period, using the current Law 41/2024 amendments and each current implementing decree/circular.
3. Audit the current Health Insurance Law and implementing rules separately; identify HI coverage and payment deadlines.
4. Trace Law 74/2025 UI rules into their effective Government instrument, actual rate, coverage, exemptions, registration and filing timelines.
5. Complete a primary-source PIT payroll review: resident/non-resident, withholding, tax period, dependent records, tax finalization, refund and transitional treatment across Law 109, Law 09, Decree 253 and Circular 87.
6. Obtain an official legal record and verify publication metadata for Law 53/2026/QH16 before its 1 March 2027 effective date.
7. Consolidate Labor Code, Decree 145/2020 and later amendments for discipline, termination, leave, overtime and severance.
8. Extend the same dated evidence review to other Vietnam Works, Tasks and Skills, not only onboarding and payroll.

## Validation boundary

This phase documents the source-backed corrections and unresolved issues. It does not certify every Vietnam HR requirement in the repository. CI results, if green, validate Markdown, structural and TypeScript checks only; they do not constitute legal sign-off.
