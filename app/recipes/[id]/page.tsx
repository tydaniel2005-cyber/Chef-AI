import Link from "next/link";
import { getRecipeById } from "@/lib/data";

export default async function RecipeDetailPage({ params }: { params: { id: string } }) {
  const recipe = await getRecipeById(params.id);
  if (!recipe) return <p className="card">Recipe not found.</p>;

  return (
    <div className="space-y-4">
      <section className="card">
        <h1 className="text-2xl font-bold">{recipe.title}</h1>
        <p className="text-slate-600">{recipe.description}</p>
        <p className="text-sm">Category: {recipe.foodType} · {recipe.culture}</p>
        <p className="text-sm">Utensils hint: {recipe.utensilsHint}</p>
        <p className="text-sm">Visual target: {recipe.stageHint}</p>
        <Link href={`/cook/${recipe.id}`} className="mt-2 inline-block rounded bg-slate-900 px-3 py-1 text-sm text-white">Start guided cooking</Link>
      </section>

      <section className="card">
        <h2 className="font-semibold">Ingredients</h2>
        <ul className="list-disc pl-6 text-sm">
          {recipe.ingredients.map((ing) => (
            <li key={ing.id}>{ing.amount} {ing.name}</li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2 className="font-semibold">Tools</h2>
        <div className="grid gap-2 md:grid-cols-3">
          {recipe.tools.map((tool) => (
            <div key={tool.id} className="rounded border p-2 text-sm">
              <img src={tool.imageUrl} alt={`${tool.name} illustration`} className="h-24 w-full rounded object-cover" />
              <p className="mt-1">{tool.name}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
