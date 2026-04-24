export default function SignupPage() {
  return (
    <div className="mx-auto max-w-md card space-y-3">
      <h1 className="text-2xl font-semibold text-ink">Sign Up</h1>
      <input className="w-full rounded-lg border border-blue-200 px-3 py-2 text-sm" placeholder="Full Name" />
      <input className="w-full rounded-lg border border-blue-200 px-3 py-2 text-sm" placeholder="Email" />
      <input className="w-full rounded-lg border border-blue-200 px-3 py-2 text-sm" placeholder="Password" type="password" />
      <button className="w-full rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white">Create Account</button>
    </div>
  );
}
