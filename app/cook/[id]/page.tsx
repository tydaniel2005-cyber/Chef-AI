import { GuidedSession } from "@/components/guided-session";
import { getRecipeById } from "@/lib/data";

export default async function GuidedCookPage({ params }: { params: { id: string } }) {
  const recipe = await getRecipeById(params.id);
  if (!recipe) return <p className="card">Recipe not found.</p>;

  return <GuidedSession title={recipe.title} steps={recipe.steps} />;
}
