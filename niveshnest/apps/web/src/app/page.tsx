import Link from "next/link";
import { fetchSchemes } from "@/lib/api";
import { SchemeCard } from "@/components/scheme-card";

export default async function HomePage() {
  const schemes = await fetchSchemes();

  return (
    <div className="space-y-12">
      <section className="rounded-2xl bg-gradient-to-r from-white to-lightBlue p-8 shadow-card">
        <p className="mb-3 text-xs uppercase tracking-wide text-primary">Trusted Government Discovery Platform</p>
        <h1 className="mb-4 text-4xl font-bold text-ink">NiveshNest - Discover trusted government-backed investment schemes with clarity.</h1>
        <p className="mb-6 max-w-2xl text-slate-600">Designed for Indian first-time investors to safely discover verified schemes between roughly Rs 10,000 and Rs 2,00,000 with beginner-friendly guidance.</p>
        <div className="flex flex-wrap gap-3">
          <Link href="/explore" className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white">Explore Schemes</Link>
          <Link href="/assistant" className="rounded-lg border border-blue-200 px-5 py-2.5 text-sm font-semibold text-primary">Ask AI Assistant</Link>
          <Link href="/compare" className="rounded-lg border border-blue-200 px-5 py-2.5 text-sm font-semibold text-primary">Compare Plans</Link>
        </div>
      </section>

      <section>
        <h2 className="section-title mb-5">Government-backed trust highlights</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            "Verified official links only",
            "Last verified timestamps",
            "Anti-scam educational guidance"
          ].map((item) => <div key={item} className="card text-sm text-slate-700">{item}</div>)}
        </div>
      </section>

      <section>
        <h2 className="section-title mb-5">Recently added schemes</h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {schemes.slice(0, 3).map((scheme) => <SchemeCard key={scheme.id} scheme={scheme} />)}
        </div>
      </section>

      <section>
        <h2 className="section-title mb-5">Popular categories</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {["Child Future Planning", "Senior Citizens", "Tax Saving"].map((cat) => (
            <div key={cat} className="card text-sm text-slate-700">{cat}</div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="mb-3 text-xl font-semibold">FAQ</h2>
        <p className="text-sm text-slate-600">NiveshNest only lists verified government or authorized official links, and clearly labels informational guidance with transparent disclaimers.</p>
      </section>
    </div>
  );
}
