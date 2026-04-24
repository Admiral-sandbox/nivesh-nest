import { fetchSchemes } from "@/lib/api";
import { SchemeCard } from "@/components/scheme-card";

export default async function DashboardPage() {
  const schemes = await fetchSchemes();

  const sections = [
    ["Trending Schemes", schemes.slice(0, 3)],
    ["Best for Children", schemes.filter((s) => s.category.toLowerCase().includes("child")).slice(0, 3)],
    ["Best for Senior Citizens", schemes.filter((s) => s.category.toLowerCase().includes("senior")).slice(0, 3)],
    ["Best for Tax Saving", schemes.filter((s) => s.category.toLowerCase().includes("tax")).slice(0, 3)],
  ] as const;

  return (
    <div className="space-y-10">
      <section className="grid gap-4 md:grid-cols-4">
        {[
          ["Verified Schemes", schemes.length.toString()],
          ["Low Risk Options", schemes.filter((s) => s.risk_level === "Low").length.toString()],
          ["Categories", new Set(schemes.map((s) => s.category)).size.toString()],
          ["Saved (Demo)", "4"],
        ].map(([label, value]) => (
          <div key={label} className="card">
            <p className="text-xs text-slate-500">{label}</p>
            <p className="mt-2 text-2xl font-semibold text-primary">{value}</p>
          </div>
        ))}
      </section>

      {sections.map(([title, items]) => (
        <section key={title}>
          <h2 className="section-title mb-4">{title}</h2>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {items.length ? items.map((scheme) => <SchemeCard key={scheme.id} scheme={scheme} />) : <p className="text-sm text-slate-500">No schemes available in this category right now.</p>}
          </div>
        </section>
      ))}
    </div>
  );
}
