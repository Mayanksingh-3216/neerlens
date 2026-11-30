# Technical Specification

## Architecture
React/Vite browser app -> FastAPI JSON API -> comparison/evidence services -> optional MongoDB Atlas.

## Core API
- `GET /api/v1/health`: API and database mode
- `GET /api/v1/standards`: reference values and disclaimer
- `POST /api/v1/analysis`: analyse confirmed manual readings
- `GET /api/v1/reports?limit=5`: retrieve the newest saved report records (limit 1–50)
- `GET /api/v1/reports/{report_id}`: retrieve a stored report
- `POST /api/v1/reports/extract`: extract text from a text-based PDF; human confirmation remains mandatory

## Analysis pipeline
1. Validate numeric values and units.
2. Apply parameter-specific deterministic rules.
3. Build evidence checklist from report metadata.
4. Add source/sample representativeness caveats.
5. Serialize canonical record and compute SHA-256 fingerprint.
6. Persist to MongoDB if configured, otherwise hold in memory for local testing.

## Security
- Environment variables stay server-side.
- CORS is limited by configuration.
- PDFs are processed in memory and not retained by the starter.
- Do not upload personal or sensitive documents to free AI endpoints.
