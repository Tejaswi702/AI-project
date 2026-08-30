const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

export async function fetchIntelligenceChain() {
  const resp = await fetch(`${API_BASE_URL}/intelligence/chain`);
  if (!resp.ok) throw new Error('Failed to load intelligence chain');
  return resp.json();
}

export async function fetchExecutiveSummary() {
  const resp = await fetch(`${API_BASE_URL}/intelligence/executive-summary`);
  if (!resp.ok) throw new Error('Failed to load executive summary');
  return resp.json();
}

export async function fetchExplainability(id) {
  const resp = await fetch(`${API_BASE_URL}/intelligence/explain/${id}`);
  if (!resp.ok) throw new Error('Failed to load explainability detail');
  return resp.json();
}

export async function analyzeSurpriseRecord(payload) {
  const resp = await fetch(`${API_BASE_URL}/intelligence/analyze-record`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!resp.ok) throw new Error('Failed to analyze record');
  return resp.json();
}

export async function fetchIndustries() {
  const resp = await fetch(`${API_BASE_URL}/industries`);
  if (!resp.ok) throw new Error('Failed to load industries');
  return resp.json();
}
