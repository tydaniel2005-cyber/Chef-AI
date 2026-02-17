export default function OnboardingPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Onboarding & Preferences</h1>
      <form className="card grid gap-3 md:grid-cols-2">
        <label className="text-sm">Email<input className="mt-1 w-full rounded border p-2" type="email" placeholder="you@example.com" /></label>
        <label className="text-sm">Username<input className="mt-1 w-full rounded border p-2" type="text" placeholder="home-chef" /></label>
        <label className="text-sm">Password<input className="mt-1 w-full rounded border p-2" type="password" /></label>
        <label className="text-sm">Experience level<select className="mt-1 w-full rounded border p-2"><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label>
        <label className="text-sm">Dislikes<textarea className="mt-1 w-full rounded border p-2" placeholder="e.g., mushrooms" /></label>
        <label className="text-sm">Allergies<textarea className="mt-1 w-full rounded border p-2" placeholder="e.g., peanuts" /></label>
        <label className="text-sm md:col-span-2">Dietary tags<input className="mt-1 w-full rounded border p-2" placeholder="vegetarian, gluten-free" /></label>
        <button className="rounded bg-slate-900 px-4 py-2 text-white md:col-span-2">Save profile</button>
      </form>
    </div>
  );
}
