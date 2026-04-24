"use client";

import { FormEvent, useState } from "react";
import { askAssistant } from "@/lib/api";
import { useLanguage } from "@/lib/language-context";

export default function AssistantPage() {
  const { language } = useLanguage();
  const [query, setQuery] = useState("I want to invest 20000 for 3 years");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      setResult(await askAssistant(query, language));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-5">
      <h1 className="section-title">AI Investment Assistant</h1>
      <p className="text-sm text-slate-600">Understands goals, budget, and duration. Returns verified official links only.</p>
      <form onSubmit={onSubmit} className="card space-y-3">
        <textarea value={query} onChange={(e) => setQuery(e.target.value)} className="min-h-28 w-full rounded-lg border border-blue-200 p-3 text-sm" />
        <button className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white" disabled={loading}>
          {loading ? "Analyzing..." : "Get Recommendation"}
        </button>
      </form>
      {result ? (
        <section className="card space-y-3">
          <p className="font-medium text-ink">{result.summary}</p>
          {result.recommendations?.map((item: any) => (
            <div className="rounded-lg border border-blue-100 p-3" key={item.name}>
              <p className="font-semibold text-primary">{item.name}</p>
              <p className="text-sm text-slate-700">{item.reason}</p>
              <a className="text-sm text-secondary underline" href={item.official_link} target="_blank" rel="noreferrer">Official Source</a>
            </div>
          ))}
          <p className="text-xs text-slate-500">{result.disclaimer}</p>
        </section>
      ) : null}
    </div>
  );
}
