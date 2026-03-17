export interface AnalysisPayload {
  name: string;
  email: string;
  comment: string;
}

export interface AnalysisResult {
  id: number;
  name: string;
  email: string;
  comment: string;
  language: string;
  sentiment: 'Positive' | 'Neutral' | 'Negative';
  confidence: number;
  createdAt: string;
}

const API_BASE = import.meta.env.VITE_API_BASE || '';

const buildUrl = (path: string) => `${API_BASE}${path}`;

export const analyzeComment = async (payload: AnalysisPayload): Promise<AnalysisResult> => {
  const res = await fetch(buildUrl('/api/analyze'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`Analysis request failed (${res.status})`);
  }

  return res.json();
};

export const getSubmissions = async (email?: string): Promise<AnalysisResult[]> => {
  const url = new URL(buildUrl('/api/submissions'), window.location.origin);
  if (email) url.searchParams.set('email', email);
  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error(`Failed to fetch submissions (${res.status})`);
  }
  return res.json();
};
