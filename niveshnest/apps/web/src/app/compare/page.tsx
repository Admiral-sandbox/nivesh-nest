import { fetchSchemes } from "@/lib/api";

export default async function ComparePage() {
  const schemes = (await fetchSchemes()).slice(0, 4);

  return (
    <div className="space-y-4">
      <h1 className="section-title">Compare Schemes</h1>
      <p className="text-sm text-slate-600">Side-by-side comparison for minimum investment, tenure, tax treatment, liquidity, and official source.</p>
      <div className="overflow-x-auto card">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-blue-100 text-left text-primary">
              <th className="p-2">Field</th>
              {schemes.map((s) => <th className="p-2" key={s.id}>{s.name_en}</th>)}
            </tr>
          </thead>
          <tbody>
            {[
              ["Min Investment", schemes.map((s) => `Rs ${s.min_investment.toLocaleString()}`)],
              ["Max Investment", schemes.map((s) => s.max_investment ? `Rs ${s.max_investment.toLocaleString()}` : "No cap")],
              ["Tenure", schemes.map((s) => s.tenure)],
              ["Risk", schemes.map((s) => s.risk_level)],
              ["Tax", schemes.map((s) => s.tax_benefit)],
              ["Official Source", schemes.map((s) => s.official_source)],
            ].map(([field, values]) => (
              <tr className="border-b border-blue-50" key={field as string}>
                <td className="p-2 font-medium text-ink">{field as string}</td>
                {(values as string[]).map((value, idx) => <td className="p-2 text-slate-600" key={`${field}-${idx}`}>{value}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
