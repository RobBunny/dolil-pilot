# DolilPilot project instructions

## Scope and competition restrictions

Continue the existing frontend; do not rebuild or migrate it. This is the Aethermind 2026 Round 1 static prototype. Before 11 December 2026, 12:00 PM Asia/Dhaka, no functional backend, database/schema, server/API endpoint, authentication service, API integration, OCR, RAG/vector search, AI/ML inference, document extraction, regulatory verification, real payment, tender scraping or e-GP integration may be implemented. Continue to require a new authorized scope for such work after that date.

Use only predefined synthetic datasets, frontend state, search/filtering and timed simulations. Label all AI demonstrations as simulated. Never ask for real sensitive documents or embed secrets. Do not claim legal eligibility, acceptance guarantees, government endorsement, actual customers or measured impact.

## Identity

DolilPilot (দলিলপাইলট). English: Less paperwork. More opportunities. Bangla: কাগজপত্রের ঝামেলা কম, ব্যবসার সুযোগ বেশি। Complements e-GP, with no BPPA affiliation. SDG 8 Target 8.3; category 2.5 Industry and Enterprise Automation.

## Architecture and conventions

React 19, Vite, strict TypeScript, Tailwind CSS 3, React Router HashRouter, Lucide React. Preserve the lockfile and working dependencies. No Next.js, Tailwind 4 or unnecessary packages. Use function components, shared UI, accessible native controls and responsive layouts. Primary #123D36, accent #0D9488, canvas #F8FAFC.

Centralize synthetic business records, tenders, findings, history and prices in src/data/demo.ts. Language dictionaries are in src/i18n/strings.ts. DemoContext stores session state; only language is persisted, under dolilpilot-lang. Shared DocumentPreview supports vault and evidence references. Evidence must resolve to an existing document and page; fixed report counts and selected evidence must agree. Only furniture has a supported report; keep unsupported scenarios disabled. Do not implement actual verification to make selection dynamic.

Maintain English and Bangla labels, statuses and explanations. Pricing hypotheses: BDT 0 Starter; BDT 199/application; BDT 999/month for up to 10 applications. No checkout.

## Verification and delivery

Run npm run build (TypeScript plus Vite). Verify npm run dev startup and browser-test the full landing → dashboard → analysis → report → evidence → form journey when tools are available. Also check history, bilingual switching, mobile navigation and desktop layout. Distinguish code inspection from performed tests. Update README and QA.md when behavior changes. Preserve the existing MIT LICENSE copyright. Record relevant third-party notices. No destructive Git commands; do not push, publish or deploy without explicit authorization.
