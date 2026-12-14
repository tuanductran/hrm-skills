# Vietnam HR legal currency audit — 14 December 2026

## Scope

This review is a focused, primary-source-led audit of Vietnam-specific claims found in the repository's `hr-vietnam-context` and `hr-onboarding` skills. It is not a full legal audit of all Skills, Works, and Tasks, and it is not legal advice.

## Verified primary source

### Law No. 91/2025/QH15 — Personal Data Protection Law

- Issuer: National Assembly of Viet Nam.
- Issued: 26 June 2025.
- Effective: 1 January 2026.
- Official legal record: [vanban.chinhphu.vn — document 214590](https://vanban.chinhphu.vn/?pageid=27160&docid=214590&classid=1).
- Official signed PDF: [datafiles.chinhphu.vn](https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/91qh.signed.pdf).

Relevant provisions inspected in the signed 23-page PDF:

- Articles 1–8: scope, definitions, principles, data-subject rights/obligations, application of law, and prohibited conduct.
- Articles 21–23: impact-assessment and violation-notification provisions (consult the exact provision for the processing scenario).
- Article 33: data-protection staffing/organizational arrangements.
- Article 37: duties of controllers and processors.
- Article 38: effective date and transitional exemptions in specified circumstances.
- Article 39: transition for qualifying processing already underway with consent/agreement under Decree 13/2023/ND-CP before the new law takes effect, and for impact-assessment dossiers received by the competent authority before that date.

Article 39 does **not** say that every Decree 13 obligation or every existing HR processing activity is automatically grandfathered. The transition is conditional and must be assessed against the actual consent/agreement and filing history. Subsequent updates to qualifying pre-existing dossiers are governed by the new law.

## Repository findings and remediation

### 1. `skills/hr-vietnam-context/SKILL.md`

The old version listed Decree 13/2023/ND-CP as the applicable data-protection framework without explaining the new law's commencement or transition.

Updated to version 1.0.3:

- Add Law 91/2025/QH15 (effective 1 January 2026) and identify Decree 356/2025/ND-CP as an implementing instrument to check where applicable.
- Add an HR data lifecycle checklist covering purpose, data roles, rights, sensitive data, processors, retention, security, incidents, and cross-border transfers.
- Explain Article 39's limited transition provisions without claiming blanket grandfathering.
- Require primary-source citations and an as-of date for legal answers.
- Explicitly prevent unverified deadlines, rates, caps, and process steps from being stated as settled rules.

### 2. `skills/hr-onboarding/SKILL.md`

The old version asserted that Vietnam social-insurance enrollment and PIT registration universally had to be completed within 30 days of hire.

Updated to version 1.0.2:

- Remove the unsupported universal deadline.
- Require the agent to verify each SI/HI/UI/PIT obligation separately by worker category, filing date, and implementing instrument.
- Add a reference to the personal-data framework effective 1 January 2026.

## Claims deliberately not changed or certified

The following claims surfaced in the old Vietnam-context skill and require separate provision-by-provision verification before being restated as current law:

- Five-working-day advance notice for labor-discipline meetings and the exact article number / procedure.
- Foreign-worker job announcement timing (including the asserted 15-day period), work-permit exemptions, and local processing timelines.
- Current social-insurance, health-insurance, unemployment-insurance and PIT registration deadlines, wage bases, contribution rates, and ceilings.
- The 2% trade-union fee calculation base, coverage, and applicable exceptions.
- Contract execution, termination notice, severance, leave, and work-permit rules affected by current implementing instruments.

The legal-document provider query for Law 41/2024/QH15 and Decree 356/2025/ND-CP did not return matching records in this run. Those empty provider results are not evidence that the instruments do not exist. Do not infer a legal conclusion from that absence.

## Recommended next audit sequence

1. Verify the consolidated Labor Code and its current implementing instruments for discipline, termination, leave, and contracts.
2. Verify Law 41/2024/QH15 plus current decrees/circulars for social insurance obligations, wage bases, coverage, and registration deadlines.
3. Verify the employment law and foreign-worker decrees effective on the relevant date before changing work-permit tasks.
4. Verify current trade-union law and official guidance for the 2% contribution.
5. Continue through Vietnam-specific Works and Tasks, updating only claims supported by primary sources.

## Validation boundary

The repository structural validator and Markdown lint can verify metadata, links, inventory, and formatting. They cannot establish the legal correctness of statutory interpretations. This focused review verified Law 91/2025/QH15 and corrected two unsafe skill statements; it did not certify the entire Vietnam HR corpus.
