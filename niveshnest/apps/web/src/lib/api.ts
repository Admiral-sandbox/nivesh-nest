import { Scheme } from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

export async function fetchSchemes(query?: string): Promise<Scheme[]> {
  const url = query ? `${API_BASE}/api/schemes?search=${encodeURIComponent(query)}` : `${API_BASE}/api/schemes`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) return [];
  return res.json();
}

export async function fetchSchemeBySlug(slug: string): Promise<Scheme | null> {
  const res = await fetch(`${API_BASE}/api/schemes/${slug}`, { cache: "no-store" });
  if (!res.ok) return null;
  return res.json();
}

export async function askAssistant(query: string, language: "en" | "hi") {
  const res = await fetch(`${API_BASE}/api/assistant`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, language }),
  });
  if (!res.ok) throw new Error("Assistant unavailable");
  return res.json();
}
