export default function AdminPage() {
  return (
    <div className="space-y-4">
      <h1 className="section-title">Admin Panel</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {[
          "Scheme review queue",
          "Source verification monitor",
          "Scraper run status",
          "Broken official links",
          "Translation management",
          "Assistant logs and analytics"
        ].map((item) => <div className="card text-sm text-slate-700" key={item}>{item}</div>)}
      </div>
    </div>
  );
}
