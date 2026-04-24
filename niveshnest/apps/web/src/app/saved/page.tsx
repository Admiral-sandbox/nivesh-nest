import Link from "next/link";

export default function SavedPage() {
  const mockSaved = ["Public Provident Fund (PPF)", "Sukanya Samriddhi Yojana"];
  return (
    <div className="space-y-4">
      <h1 className="section-title">Saved Schemes</h1>
      <p className="text-sm text-slate-600">Wishlist and recently viewed schemes synced with profile preferences.</p>
      <div className="grid gap-3">
        {mockSaved.map((item) => <div className="card" key={item}>{item}</div>)}
      </div>
      <Link href="/explore" className="text-sm text-primary underline">Add more from Explore</Link>
    </div>
  );
}
