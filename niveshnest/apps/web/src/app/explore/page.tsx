import { fetchSchemes } from "@/lib/api";
import { ExploreClient } from "./explore-client";

export default async function ExplorePage() {
  const schemes = await fetchSchemes();
  return (
    <div className="space-y-4">
      <h1 className="section-title">Explore Schemes</h1>
      <p className="text-sm text-slate-600">Filter by your goal, risk comfort and amount range. All links are verification-checked.</p>
      <ExploreClient schemes={schemes} />
    </div>
  );
}
