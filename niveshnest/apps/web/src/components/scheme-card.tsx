"use client";

import Link from "next/link";
import { Scheme } from "@/lib/types";
import { useLanguage } from "@/lib/language-context";

export function SchemeCard({ scheme, showDescription = true }: { scheme: Scheme; showDescription?: boolean }) {
  const { language } = useLanguage();
  const title = language === "hi" ? scheme.name_hi : scheme.name_en;
  const description = language === "hi" ? scheme.description_hi : scheme.description_en;

  return (
    <article className="card">
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold text-ink">{title}</h3>
        <span className="badge-verified">Verified Official Link</span>
      </div>
      {showDescription ? <p className="mb-4 text-sm text-slate-600">{description}</p> : null}
      <div className="mb-4 grid grid-cols-2 gap-2 text-xs text-slate-600">
        <p><strong>Range:</strong> ?{scheme.min_investment.toLocaleString()} - {scheme.max_investment ? `?${scheme.max_investment.toLocaleString()}` : "No fixed cap"}</p>
        <p><strong>Tenure:</strong> {scheme.tenure}</p>
        <p><strong>Risk:</strong> {scheme.risk_level}</p>
        <p><strong>Category:</strong> {scheme.category}</p>
      </div>
      <div className="flex gap-3">
        <Link href={`/scheme/${scheme.slug}`} className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white">View Details</Link>
        <a href={scheme.official_source} target="_blank" className="rounded-lg border border-blue-200 px-4 py-2 text-sm font-medium text-primary" rel="noreferrer">
          Official Link
        </a>
      </div>
    </article>
  );
}
