const BASE = import.meta.env.VITE_API_URL;

export async function api(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const body = await res.json().catch(() => null);
  if (!res.ok || !body) {
    throw new Error(body?.message || `Invalid response (${res.status}) from ${res.url}`);
  }
  return body;
}