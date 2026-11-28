# VS Code workflow

## Recommended extensions
- Python (Microsoft)
- Pylance (Microsoft)
- Ruff
- Tailwind CSS IntelliSense
- Prettier
- GitLens (optional)

## Two terminal workflow
Terminal 1 (backend):
```powershell
cd backend
.venv\Scripts\Activate.ps1
uvicorn app.main:app --reload --port 8000
```

Terminal 2 (frontend):
```powershell
cd frontend
npm run dev
```

## Service connections
- Frontend calls FastAPI using `VITE_API_BASE_URL` in `frontend/.env`.
- FastAPI uses `MONGODB_URI` in `backend/.env`.
- Gemini API key, when implemented, must be kept in `backend/.env` only.
- Vercel hosts the frontend; Render hosts the FastAPI backend.
- GitHub stores source code, but never `.env`, private reports, or credentials.
