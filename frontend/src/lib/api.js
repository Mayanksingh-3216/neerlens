const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000').replace(/\/+$/, '')

async function parseResponse(response) {
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    const message = typeof data.detail === 'string'
      ? data.detail
      : Array.isArray(data.detail)
        ? data.detail.map((item) => {
            const field = Array.isArray(item.loc) ? item.loc.filter((part) => part !== 'body').join('.') : ''
            return field ? `${field}: ${item.msg}` : item.msg
          }).join('; ')
        : `Request failed (${response.status})`
    throw new Error(message)
  }
  return data
}

export async function getHealth() {
  const response = await fetch(`${API_BASE}/api/v1/health`)
  return parseResponse(response)
}

export async function listReports(limit = 10) {
  const response = await fetch(`${API_BASE}/api/v1/reports?limit=${encodeURIComponent(limit)}`)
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


export async function deleteReport(reportId) {
  const response = await fetch(API_BASE + '/api/v1/reports/' + encodeURIComponent(reportId), {
    method: 'DELETE',
  })
  return parseResponse(response)
}
