const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'

async function parseResponse(response) {
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    const message = typeof data.detail === 'string' ? data.detail : `Request failed (${response.status})`
    throw new Error(message)
  }
  return data
}

export async function getHealth() {
  const response = await fetch(`${API_BASE}/api/v1/health`)
  return parseResponse(response)
}

export async function analyzeReport(payload) {
  const response = await fetch(`${API_BASE}/api/v1/analysis`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return parseResponse(response)
}

export async function extractPdf(file) {
  const body = new FormData()
  body.append('file', file)
  const response = await fetch(`${API_BASE}/api/v1/reports/extract`, {
    method: 'POST',
    body,
  })
  return parseResponse(response)
}

export { API_BASE }

export async function explainHomeCheck(payload) {
  const response = await fetch(`${API_BASE}/api/v1/ai/home-check-explanation`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  return parseResponse(response)
}
