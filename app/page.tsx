import Link from "next/link";
import { getRecipes, getDemoUser } from "@/lib/data";
import { recommendRecipes } from "@/lib/recommendations";
import { prisma } from "@/lib/prisma";

export default async function HomePage() {
  const recipes = await getRecipes();
  const user = await getDemoUser();
  const ratings = user ? await prisma.rating.findMany({ where: { userId: user.id } }).catch(() => []) : [];
  const recommended = user
    ? recommendRecipes({ recipes, ratings, user: { allergies: user.allergies, dietaryTags: user.dietaryTags, dislikes: user.dislikes } })
    : recipes.slice(0, 6);

  return (
    <div className="space-y-4">
      <section className="card">
        <h1 className="text-2xl font-bold">AI Cooking Assistant</h1>
        <p className="text-sm text-slate-600">Cook like GPS navigation: one clear step at a time with timers, visual cues, and safe prompts.</p>
        <p className="mt-2 text-xs text-amber-700">Safety disclaimer: follow appliance instructions, avoid unsafe temperatures, and handle knives/hot surfaces carefully.</p>
      </section>

      <section className="grid gap-3 md:grid-cols-2">
        {recommended.map((recipe) => (
          <article key={recipe.id} className="card space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">{recipe.title}</h2>
              <span className="text-xs text-slate-500">{recipe.foodType}</span>
            </div>
            <p className="text-sm text-slate-600">{recipe.description}</p>
            <div className="flex gap-2 text-xs">
              <span className="rounded bg-slate-100 px-2 py-1">{recipe.culture}</span>
              <span className="rounded bg-slate-100 px-2 py-1">{recipe.cookTimeMin} min</span>
            </div>
            <div className="flex gap-2">
              <Link href={`/recipes/${recipe.id}`} className="rounded bg-slate-900 px-3 py-1 text-sm text-white">View</Link>
              <Link href={`/cook/${recipe.id}`} className="rounded border border-slate-400 px-3 py-1 text-sm">Start guided cook</Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
