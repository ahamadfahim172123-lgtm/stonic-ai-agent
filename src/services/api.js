const BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export async function apiRequest(path, { method = 'GET', body, signal } = {}) {
  if (!BASE_URL) throw new Error('API is not configured. Set VITE_API_BASE_URL in your environment.');
  const url = new URL(path, BASE_URL);
  const response = await fetch(url, {
    method,
    signal,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  if (!response.ok) {
    const message = await response.text().catch(() => '');
    throw new Error(message || `Request failed with status ${response.status}`);
  }
  return response.status === 204 ? null : response.json();
}
