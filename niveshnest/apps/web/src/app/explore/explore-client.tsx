"use client";

import { useMemo, useState } from "react";
import { SchemeCard } from "@/components/scheme-card";
import { Scheme } from "@/lib/types";

export function ExploreClient({ schemes }: { schemes: Scheme[] }) {
  const [search, setSearch] = useState("");
  const [risk, setRisk] = useState("all");

  const filtered = useMemo(() => {
    return schemes.filter((s) => {
      const matchesSearch = s.name_en.toLowerCase().includes(search.toLowerCase());
      const matchesRisk = risk === "all" || s.risk_level.toLowerCase() === risk;
      return matchesSearch && matchesRisk;
    });
  }, [schemes, search, risk]);

  return (
    <div className="space-y-6">
      <div className="card grid gap-4 md:grid-cols-3">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by scheme name" className="rounded-lg border border-blue-200 px-3 py-2 text-sm" />
        <select value={risk} onChange={(e) => setRisk(e.target.value)} className="rounded-lg border border-blue-200 px-3 py-2 text-sm">
          <option value="all">All risk levels</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <p className="text-sm text-slate-600">Showing verified government schemes only.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((scheme) => <SchemeCard key={scheme.id} scheme={scheme} />)}
      </div>
    </div>
  );
}
