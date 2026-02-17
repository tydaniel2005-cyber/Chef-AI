import { prisma } from "@/lib/prisma";

export async function getRecipes() {
  try {
    return await prisma.recipe.findMany({ include: { steps: true, ingredients: true, tools: true }, orderBy: { title: "asc" } });
  } catch {
    return [];
  }
}

export async function getRecipeById(id: string) {
  try {
    return await prisma.recipe.findUnique({ where: { id }, include: { steps: { orderBy: { order: "asc" } }, ingredients: true, tools: true } });
  } catch {
    return null;
  }
}

export async function getDemoUser() {
  try {
    return await prisma.user.findFirst({ where: { email: "demo@chefai.dev" } });
  } catch {
    return null;
  }
}
