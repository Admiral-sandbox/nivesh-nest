export default function FaqPage() {
  return (
    <div className="space-y-4">
      <h1 className="section-title">FAQ</h1>
      {[ 
        ["Is NiveshNest financial advice?", "No. It is informational guidance only."],
        ["How are links verified?", "Only official domains and authorized sources are marked verified."],
        ["Does assistant support Hindi?", "Yes, UI and assistant flow support Hindi and English."],
      ].map(([q, a]) => (
        <div className="card" key={q}>
          <h3 className="font-semibold text-ink">{q}</h3>
          <p className="mt-2 text-sm text-slate-700">{a}</p>
        </div>
      ))}
    </div>
  );
}
