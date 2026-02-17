import { canUseAdvancedRecommendations, canUseFutureARPreview } from "@/lib/featureFlags";
import { getDemoUser } from "@/lib/data";

export default async function SettingsPage() {
  const user = await getDemoUser();
  const tier = user?.tier ?? "FREE";

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Settings</h1>
      <section className="card grid gap-3 md:grid-cols-2">
        <label className="text-sm">Guidance style
          <select className="mt-1 w-full rounded border p-2" defaultValue={user?.guidanceMode ?? "FULL"}>
            <option value="FULL">Full guidance</option>
            <option value="MINIMAL">Minimal guidance</option>
            <option value="CRITICAL">Only critical advice</option>
          </select>
        </label>
        <label className="text-sm">Subscription tier
          <select className="mt-1 w-full rounded border p-2" defaultValue={tier}>
            <option value="FREE">Free</option>
            <option value="PRO">Paid (stub)</option>
          </select>
        </label>
        <p className="text-xs text-slate-600 md:col-span-2">Advanced recommendations: {canUseAdvancedRecommendations(tier) ? "enabled" : "locked (upgrade)"}</p>
        <p className="text-xs text-slate-600 md:col-span-2">AR preview overlay (future): {canUseFutureARPreview(tier) ? "enabled" : "locked (upgrade)"}</p>
      </section>

      <section className="card">
        <h2 className="font-semibold">Phone camera (Phase 1 light)</h2>
        <p className="text-sm text-slate-600">Upload a cooking photo for placeholder analysis.</p>
        <form className="mt-2 flex flex-wrap gap-2">
          <input type="file" accept="image/*" className="rounded border p-2 text-sm" />
          <button className="rounded bg-slate-900 px-3 py-1 text-sm text-white">Analyze image</button>
        </form>
        <p className="mt-2 text-xs text-indigo-700">Future AR overlays and live sensor guidance hooks are scaffolded but not implemented.</p>
      </section>
    </div>
  );
}
