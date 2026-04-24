import Link from "next/link";
import { fetchSchemeBySlug, fetchSchemes } from "@/lib/api";

export default async function SchemeDetailsPage({ params }: { params: { slug: string } }) {
  const scheme = await fetchSchemeBySlug(params.slug);
  const related = (await fetchSchemes()).filter((s) => s.slug !== params.slug).slice(0, 3);

  if (!scheme) return <p>Scheme not found.</p>;

  return (
    <div className="space-y-8">
      <section className="card">
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold text-ink">{scheme.name_en}</h1>
          <span className="badge-verified">Government Verified</span>
          <span className="rounded-full bg-lightBlue px-3 py-1 text-xs font-medium text-primary">Trust Score: {scheme.trust_score ?? 90}/100</span>
        </div>
        <p className="mb-4 text-slate-600">{scheme.description_en}</p>
        <div className="grid gap-3 text-sm text-slate-700 md:grid-cols-2">
          <p><strong>Ministry / Source:</strong> {scheme.ministry}</p>
          <p><strong>Eligibility:</strong> {scheme.age_eligibility}</p>
          <p><strong>Investment range:</strong> ?{scheme.min_investment.toLocaleString()} - {scheme.max_investment ? `?${scheme.max_investment.toLocaleString()}` : "No fixed cap"}</p>
          <p><strong>Tenure:</strong> {scheme.tenure}</p>
          <p><strong>Lock-in:</strong> {scheme.lock_in}</p>
          <p><strong>Interest structure:</strong> {scheme.interest_info}</p>
          <p><strong>Tax:</strong> {scheme.tax_benefit}</p>
          <p><strong>Risk:</strong> {scheme.risk_level}</p>
          <p><strong>Best for:</strong> {scheme.suitable_for.join(", ")}</p>
          <p><strong>Last verified:</strong> {new Date(scheme.last_verified_at).toLocaleDateString()}</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={scheme.official_source} target="_blank" className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white" rel="noreferrer">
            Open Official Source
          </a>
          <Link href="/compare" className="rounded-lg border border-blue-200 px-4 py-2 text-sm font-semibold text-primary">Compare with others</Link>
        </div>
        <p className="mt-4 text-xs text-slate-500">Informational guidance only. Not licensed financial advice.</p>
      </section>

      <section className="card">
        <h2 className="mb-2 text-xl font-semibold">AI explanation</h2>
        <p className="text-sm text-slate-700">This scheme may suit users seeking government-backed safety, transparent tenure, and predictable rules. Always review official terms before investing.</p>
        <p className="mt-2 text-sm text-slate-700">?? ????? ?? ????? ?? ??? ?????? ?? ???? ?? ?? ?????? ???????, ?????? ???? ?? ???????? ???? ????? ???? ????? ?? ???? ???????? ?????? ????? ??????</p>
      </section>

      <section>
        <h2 className="section-title mb-3">Related schemes</h2>
        <div className="grid gap-3 md:grid-cols-3">
          {related.map((r) => (
            <Link key={r.id} href={`/scheme/${r.slug}`} className="card text-sm text-slate-700">{r.name_en}</Link>
          ))}
        </div>
      </section>
    </div>
  );
}
