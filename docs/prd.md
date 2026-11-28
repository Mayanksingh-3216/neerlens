# Product Requirements Document

## User story
As a household/community user, I want to enter or extract readings from a water-testing report and understand what was measured, how values compare with stated references, and what evidence is missing.

## Functional requirements
- FR-01: User can enter a sample location, sample date, source type and laboratory name.
- FR-02: User can enter pH, TDS, fluoride and nitrate readings with the expected units.
- FR-03: The API validates readings and compares them with a version-labelled starter reference configuration.
- FR-04: The UI displays each comparison and its interpretation separately.
- FR-05: The UI shows evidence fields as recorded/missing, not a misleading safety score.
- FR-06: Demo records are clearly labelled simulated.
- FR-07: A text-based PDF may be uploaded for text extraction; all candidate values must be reviewed by the user.
- FR-08: A report record receives a SHA-256 fingerprint for integrity checking.
- FR-09: Reports are persisted in MongoDB when configured; otherwise local development uses ephemeral in-memory storage.

## Non-functional requirements
- Never expose API keys in frontend code.
- Never call a report or sample a safety certificate.
- Display source, date, units and standard version wherever comparisons are shown.
- Mobile-responsive, keyboard accessible interface.
- Friendly error states and a manual-entry fallback.
