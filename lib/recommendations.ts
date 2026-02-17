import { Recipe, Rating, User } from "@prisma/client";

type RecommendationInput = {
  recipes: Recipe[];
  ratings: Rating[];
  user: Pick<User, "dietaryTags" | "dislikes" | "allergies">;
};

export function recommendRecipes({ recipes, ratings, user }: RecommendationInput) {
  const likedIds = new Set(ratings.filter((r) => r.score >= 4).map((r) => r.recipeId));
  const dislikes = user.dislikes.toLowerCase();
  const allergies = user.allergies.toLowerCase();
  const dietary = user.dietaryTags.toLowerCase();

  return recipes
    .filter((recipe) => !dislikes.includes(recipe.title.toLowerCase()))
    .filter((recipe) => !allergies.includes(recipe.title.toLowerCase()))
    .sort((a, b) => {
      const aScore = (likedIds.has(a.id) ? 2 : 0) + (a.dietaryTags.toLowerCase().includes(dietary) ? 1 : 0);
      const bScore = (likedIds.has(b.id) ? 2 : 0) + (b.dietaryTags.toLowerCase().includes(dietary) ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, 6);
}
