export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3333'

export async function api<T>(path: string, opts: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('token')
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(opts.headers || {}),
  }
  const res = await fetch(`${API_URL}${path}`, { ...opts, headers })
  if (!res.ok) throw new Error(await res.text())
  return res.json() as Promise<T>
}
