# DolilPilot (দলিলপাইলট)

**Less paperwork. More opportunities.**  
কাগজপত্রের ঝামেলা কম, ব্যবসার সুযোগ বেশি।

AI-Powered Tender Readiness and Document Compliance for Bangladeshi SMEs.

## Competition

Aethermind 2026 National Innovation Challenge · Round 1 static frontend prototype. Theme: **AI and Software for Social Good with a Sustainable Business Model**. Category: **2.5 Industry and Enterprise Automation**. Primary UN SDG: **SDG 8, Target 8.3**.

This repository implements only the permitted static frontend demonstration. The date is not permission to add those capabilities without a new scope review.

## Problem and audience

Bangladesh already has e-GP, but suppliers must still interpret requirements, gather evidence, check validity and identify inconsistencies. Administrative work can make preparing applications difficult for smaller businesses.

Initial target customers are Bangladeshi SMEs supplying office furniture, stationery, computer equipment and general goods to public institutions. DolilPilot complements e-GP; it does not replace it, submit bids, certify eligibility or imply BPPA/government affiliation.

## Proposed solution and differentiation

Reusable company records and an evidence-backed readiness review connect each tender-specific requirement with a document, page reference, explanation and corrective action. Cross-document comparisons expose issues such as conflicting business addresses. The product is intended to reduce preparation effort and avoidable inconsistencies, rather than act as a generic chatbot or tender discovery service.

No customers, measured savings, impact metrics, government endorsements or legally verified compliance are claimed.

## Interactive demo workflow

1. Landing page → **Launch Demo** → dashboard.
2. Choose **Start sample analysis** and select the office furniture tender.
3. Select all four synthetic documents on file. The bank solvency slot is intentionally missing.
4. Review the selected documents and run simulated verification.
5. Watch five short stages: sample reading, simulated bilingual OCR, predefined requirements, sample comparison and predefined report preparation (about four seconds total).
6. Review eight predefined checks: four matched, one missing, one mismatch, one inconsistency and one human review finding.
7. Click document/page references to open a synthetic preview with relevant fields highlighted. Compare the Dhanmondi and Green Road addresses and read recommended corrections.
8. Open **Preview form**. It is a preparation sheet, not an official e-GP form or submission.
9. Visit **Application history** from the dashboard or navigation. Only the furniture case has an enabled report link.
10. Return to the dashboard to reset the demonstration, including the sample company profile.

The computer-equipment tender is visibly disabled because it has no report. Its sample requirements remain readable. The furniture report requires the full four-document set so selected evidence stays consistent with its fixed results. The 50% score means **4 of 8 predefined checks passed**, never a probability of winning.

## Implemented frontend functionality

- English/Bangla interface and local language preference.
- Hash-based client routing, responsive dashboard and mobile navigation.
- Fictional company profile with in-memory sample contact editing.
- Synthetic document vault, search, status filters and reusable previews.
- Three-step selection/review journey and five-stage timed simulation.
- Status filtering, expandable findings, evidence inspector and corrective actions.
- Sample form with unresolved flags and browser print preview.
- Centralized predefined application history and proposed pricing.
- No uploads, login, API keys, checkout or external application services.

Company edits do not recompute the report. Demo progress and edits reset on reload; only language persists. All document previews contain explicit synthetic-document warnings. Do not enter real sensitive information.

## Proposed future AI architecture — not implemented

Bilingual OCR → structured extraction → retrieval of regulatory knowledge with source references → requirement-to-evidence matching → deterministic validation → human review → supported form preparation.

These are design proposals only. There is no OCR, RAG/vector search, AI inference, real extraction, regulatory verification, database, backend, API endpoint, live tender scraping, payment processing or e-GP integration in this prototype. Any future system would need separate validation, security, privacy and human-review work. Requirements must remain tender-specific.

## Technology stack

React 19 · Vite · TypeScript (strict) · Tailwind CSS 3 · React Router HashRouter · Lucide React. Exact resolved versions are in `package-lock.json`. No new dependencies were added during the Codex continuation.

## Project structure

```text
public/favicon.svg             Product icon
src/App.tsx                    Hash routes and providers
src/components/                Shell, shared UI and synthetic preview
src/context/DemoContext.tsx     In-memory demo state
src/data/demo.ts               Synthetic company, tenders, documents, findings, history, pricing
src/i18n/                      English/Bangla copy and language preference
src/pages/                     Landing, dashboard, company, vault, analysis, report, form, history, pricing
src/index.css                  Shared styling and print rules
AGENTS.md                      Persistent project constraints
THIRD_PARTY_NOTICES.md          Dependency and asset notices
QA.md                          Checks performed and limits
```

## Local installation

Use Node.js **22.12+** (the continuation was checked with 22.18.0) and npm.

```bash
npm ci
npm run dev
```

Open the URL printed by Vite. To build and preview production assets:

```bash
npm run build
npm run preview
```

No environment variables are required. Build runs TypeScript checking before Vite. In a managed Windows shell where `ComSpec` is absent, set it for that shell session before running npm scripts:

```powershell
$env:ComSpec = 'C:\Windows\System32\cmd.exe'
npm run build
```

## Proposed business model

| Offer | Hypothesized price | Scope |
| --- | --- | --- |
| Free Starter | BDT 0 | Limited trial/sample workspace |
| Pay per application | BDT 199 | One readiness review and preparation preview |
| SME Professional | BDT 999/month | Up to 10 applications/month |

Prices and packaging are hypotheses for customer validation, not available purchases. Commercial value is reusable records, less preparation effort and fewer avoidable inconsistencies. No payment functionality exists.

## SDG 8, Target 8.3

The proposed social value is making procurement preparation more accessible to smaller formal businesses, supporting entrepreneurship and SME participation. This is an intended alignment, not measured social impact or a claim that the prototype creates employment.

## Limitations and competition compliance

This is a preliminary demonstration with one supported report and intentionally unresolved issues. Synthetic identifiers and fictional issuers are not authentic certificates. Results are hardcoded, not legal advice, eligibility certification or an acceptance guarantee. There is no operational regulatory verification or connection to BPPA/e-GP. No real documents should be supplied. MIT licensing applies to project code; third-party dependencies retain their own licences.

## AI and third-party tool disclosure

Cursor AI was used for earlier development, as reported in the project handover. ChatGPT/Codex was used for development assistance and documentation in this continuation. Earlier research and tool activity could not be independently verified because a detailed activity log was not supplied. Codex, through ChatGPT, inspected and continued implementation, corrected synthetic-data consistency, completed frontend interactions and assisted documentation and QA in this session. Human review remains necessary. These development tools are not embedded product AI. No claim is made that DolilPilot performs AI inference.

See `THIRD_PARTY_NOTICES.md` for dependency notices. No other hackathon project's source was introduced during this continuation.

## Licence

MIT — see [LICENSE](LICENSE). The existing licence and copyright ownership were preserved unchanged.
