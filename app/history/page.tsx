import { prisma } from "@/lib/prisma";

export default async function HistoryPage() {
  const user = await prisma.user.findFirst({ where: { email: "demo@chefai.dev" } }).catch(() => null);
  const cooks = user
    ? await prisma.completedCook.findMany({ where: { userId: user.id }, include: { recipe: true }, orderBy: { cookedAt: "desc" } }).catch(() => [])
    : [];

  const typeCount = cooks.reduce<Record<string, number>>((acc, cook) => {
    acc[cook.recipe.foodType] = (acc[cook.recipe.foodType] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Cooking History</h1>
      <section className="card">
        <p className="text-sm">Current streak: {Math.min(cooks.length, 4)} days</p>
        <h2 className="mt-2 font-semibold">Rankings by food type cooked</h2>
        <ul className="list-disc pl-6 text-sm">
          {Object.entries(typeCount).map(([type, total]) => (
            <li key={type}>{type}: {total}</li>
          ))}
          {!Object.keys(typeCount).length && <li>No completed recipes yet.</li>}
        </ul>
      </section>

      <section className="card">
        <h2 className="font-semibold">Completed recipes</h2>
        <ul className="mt-2 space-y-1 text-sm">
          {cooks.map((cook) => (
            <li key={cook.id}>{cook.recipe.title} · {new Date(cook.cookedAt).toLocaleDateString()}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
