# NeerLens

**The Water Evidence Intelligence Platform**  
Understand the water. Verify the evidence. Take informed action.

NeerLens is an educational hackathon prototype that helps people inspect water-testing reports, compare entered readings with a small, explicitly labelled starter set of drinking-water reference values, and understand the provenance and limitations of the evidence.

> Important: This starter is not a laboratory, certification service, medical device, or substitute for official water testing. Its initial BIS reference configuration is intentionally limited and must be checked against the current official IS 10500 text and amendments before any public use. A groundwater sample does not establish the quality of household tap water. Never label water safe based only on this prototype.

## Project structure

- `frontend/` — React + Vite + Tailwind CSS user interface
- `backend/` — FastAPI API, report extraction, comparison and evidence checks
- `data/` — official datasets and versioned reference configuration (add source metadata)
- `docs/` — project scope, product requirements and technical specification

## Requirements

- Node.js 20.19+ or 22.12+
- Python 3.11+
- VS Code
- Git

## 1. Open in VS Code

Open the `neerlens` folder in VS Code. Use two integrated terminals: one for the backend and one for the frontend.

## 2. Start the backend (Windows PowerShell)

Open a terminal in VS Code and move into `backend/`:

```powershell
cd backend
```

Create the virtual environment once. If your Python launcher or `python` command is available, use `python -m venv .venv`. If Windows cannot find Python but the official per-user Python 3.14 installer was used, run:

```powershell
& "$env:LOCALAPPDATA\Programs\Python\Python314\python.exe" -m venv .venv
```

Install requirements and start FastAPI using the environment's interpreter:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
if (!(Test-Path .env)) { Copy-Item .env.example .env }
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000
```

Backend health: http://127.0.0.1:8000/api/v1/health  
Interactive API docs: http://127.0.0.1:8000/docs

Keep this terminal running while using the frontend. To stop the server, press `Ctrl+C`.

## 3. Start the frontend (second terminal)

```powershell
cd frontend
npm.cmd install
if (!(Test-Path .env)) { Copy-Item .env.example .env }
npm.cmd run dev
```

Open the local URL printed by Vite, normally http://localhost:5173. In PowerShell, `npm.cmd` avoids a local script-execution-policy issue some Windows systems have with `npm.ps1`.

## 4. MongoDB Atlas (optional for first local run)

The backend works in local in-memory mode when `MONGODB_URI` is blank. To persist reports:

1. Create a free MongoDB Atlas cluster.
2. Create a database user and allow your current IP in Network Access.
3. Copy the Python-driver connection string.
4. Set `MONGODB_URI` in `backend/.env` and `MONGODB_DATABASE=neerlens`.
5. Restart the backend.

Never place the MongoDB URI or AI API key in frontend environment variables. Never commit `.env` files.

## 5. Current prototype functionality

- Responsive NeerLens dashboard with report result dialogs and water-use detail views.
- Manual entry for eight report parameters: pH, TDS, fluoride, nitrate, iron, arsenic, lead and total hardness.
- Clearly labelled simulated demo readings; demo values are never represented as a real laboratory sample.
- FastAPI analysis endpoint with a parameter-by-parameter result register.
- The current comparison rules are intentionally limited to pH, TDS, fluoride and nitrate. Iron, arsenic, lead and hardness can be displayed, but are marked **Not assessed — reference rule not configured** until validated criteria are added.
- PDF text extraction across multiple pages, with parameter occurrences, source page, local text context, adjacent unit, and extraction method.
- Repeated values and conflicting values are surfaced as warnings. Conflicting candidates are not silently selected; a user must resolve them before analysis.
- Unit mismatches are flagged. No automatic unit conversion is performed.
- Explicitly labelled document metadata can be extracted as source text; it is not independently verified.
- Configurable upload size (\`MAX_UPLOAD_MB\`, default 8 MB) and page cap (\`MAX_PDF_PAGES\`, default 60).
- Optional scanned-page OCR is **off by default**. To attempt OCR, install the Python \`pytesseract\` package and the Tesseract OCR engine, then set \`ENABLE_PDF_OCR=true\`. OCR output remains subject to user review.
- Drinking-water suitability screen with separate potential-concern, conditional-review, insufficient-information and safety-unverified outcomes. It never confirms water is drinkable.
- Water-use review for drinking, cooking, bathing, irrigation, livestock, industrial/process and cleaning. Uses without their own configured criteria remain **Not assessed**.
- Evidence checklist, caveats, missing-test prompts and SHA-256 record fingerprint.
- No-kit home observation is a warning-sign checklist, not a water test.
- Optional Gemini explanation in eight languages. Gemini does not control or override the deterministic result.
- Eight-language interface: English (US), Hindi, Gujarati, Spanish, French, Arabic, Simplified Chinese and Bahasa Melayu.
- Downloadable SVG result visual, JSON report export and browser print / Save as PDF.
- MongoDB persistence when configured, local in-memory fallback otherwise.

**Known limitations:** the extractor is a rule-based text candidate finder, not a general laboratory document understanding model. It does not reliably reconstruct arbitrary table layouts, identify multiple sample tables with full semantic context, validate accreditation, or confirm report authenticity. OCR requires separate local software. The four configured comparison parameters are not a complete IS 10500 implementation. This prototype must not be used to certify drinking-water or other-use safety.

## 6. GitHub

Create a **public** repository named `neerlens`, then from the project root:

```powershell
git init
git add .
git commit -m "Initial NeerLens starter"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/neerlens.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username. Check `git status` before every push. Never commit `.env`, uploaded reports, private records or API keys.

## 7. Free deployment plan

- Frontend: Vercel Hobby (personal/non-commercial use; check current terms and limits).
- Backend: Render free web service (can sleep after inactivity; first request can be slow).
- Database: MongoDB Atlas free cluster (storage and operational limits apply).
- AI: optional Gemini API free tier (quotas and data-use terms apply; do not send sensitive personal reports).

The free services are suitable for a prototype/demo, not a production water-safety service. Keep uploaded reports small, avoid storing original personal documents unless necessary, and provide a delete function before inviting real users to submit private data.

## 8. API endpoints

- `GET /api/v1/health`
- `GET /api/v1/standards`
- `POST /api/v1/analysis`
- `GET /api/v1/reports?limit=5` (latest saved reports; limit 1–50)
- `GET /api/v1/reports/{report_id}`
- `POST /api/v1/reports/extract` (multi-page text extraction; optional OCR when explicitly enabled)

## Data and scientific limitations

The comparison configuration covers four parameters and is a development scaffold, not a complete IS 10500 implementation. The other four report parameters are display-only until verified reference rules and units are configured. Check the official BIS publication and amendments and record the standard version/date before public use. The evidence checklist is descriptive; it is not a probability of safety or a certified confidence score. No water-use category can be marked suitable until its own applicable criteria are implemented and met.

## 9. VS Code extensions

Open Extensions in VS Code and install the recommendations from `.vscode/extensions.json` (Python, Pylance, Ruff, Tailwind CSS IntelliSense, Prettier and optionally GitLens). The code editor is local; cloud accounts are configured once in their provider dashboards and connected through environment variables.

## 10. Frontend/backend connection

The frontend reads only `VITE_API_BASE_URL` from `frontend/.env`. The backend permits local origins by default. On deployment:

1. Deploy the `backend/` directory as a Render web service using `render.yaml` or the README build/start commands.
2. Set `FRONTEND_ORIGINS` in Render to the exact deployed Vercel URL.
3. Deploy `frontend/` as a Vercel project with root directory `frontend`.
4. Set Vercel environment variable `VITE_API_BASE_URL` to the Render backend base URL (no trailing slash).
5. Redeploy the frontend after adding/changing the environment variable.

## No-kit home observation guide

The `No-kit home check` is a visual / odour / source-condition screening questionnaire. It is **not** a drinking-water test and must never label water as safe or potable. It highlights reported warning signs and directs users to official advice and laboratory confirmation. Users are explicitly told not to taste unknown water.

Jal Jeevan Mission describes field-test kits as initial screening and requires adverse results to be followed by confirmatory laboratory testing. A no-equipment checklist is even more limited.

## Optional Gemini explanation

Gemini is optional. The rules-based home-check outcome is computed locally and AI cannot change it. The AI endpoint only explains the observed checklist; it supports English, Hindi, Gujarati, Spanish, French, Modern Standard Arabic, Simplified Chinese and Bahasa Melayu. The rules-based outcome remains local and cannot be changed by AI.

1. Create an API key in [Google AI Studio](https://aistudio.google.com/apikey).
2. Open `backend/.env` and set `GEMINI_API_KEY=your_key`. Keep the key only in the backend; never put it in a `VITE_` variable or commit `.env`.
3. Install the updated backend requirements: `python -m pip install -r requirements.txt` (or use the virtual-environment Python executable).
4. Restart FastAPI. The `Explain with Gemini AI` button will call `/api/v1/ai/home-check-explanation`.

The Gemini API free tier is quota-limited and Google states that free-tier content may be used to improve its products. Do not send names, phone numbers, full addresses, or sensitive/private water reports. The AI explanation is educational only and is not a safety assessment.


## 11. Languages and localization

The interface language selector is available in the top bar. The selected language is saved in the browser and applied to navigation, forms, home-check guidance and result labels. Arabic uses a right-to-left document direction. English (US) is the default because Hack Club, listed as a host for this international event, is a US-based nonprofit; the event is open internationally. The language list is not a claim that every co-host has the same country of origin.

Current languages:

- English (United States)
- Hindi
- Gujarati
- Spanish
- French
- Arabic (Modern Standard Arabic for Gemini explanations)
- Simplified Chinese
- Bahasa Melayu

Most interface translations are bundled locally and do not require a translation API. Gemini is optional and is only used for explanatory text when the user requests it.

## 12. Generated report visual

After a report analysis, NeerLens creates an SVG visual card from the actual entered values and comparison statuses. Users can download the SVG. This is a data visualisation, not an AI-generated safety image or a water-quality certificate. Do not interpret a green visual as proof of potability.
