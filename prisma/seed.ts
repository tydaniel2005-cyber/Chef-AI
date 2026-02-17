import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const sampleRecipes = [
  { title: "Garlic Veggie Stir Fry", foodType: "Dinner", culture: "Asian", cookTimeMin: 20 },
  { title: "Tomato Basil Pasta", foodType: "Dinner", culture: "Italian", cookTimeMin: 25 },
  { title: "Avocado Toast", foodType: "Breakfast", culture: "American", cookTimeMin: 10 },
  { title: "Chicken Tacos", foodType: "Lunch", culture: "Mexican", cookTimeMin: 30 },
  { title: "Lentil Curry", foodType: "Dinner", culture: "Indian", cookTimeMin: 35 },
  { title: "Greek Salad Bowl", foodType: "Lunch", culture: "Greek", cookTimeMin: 15 },
  { title: "Miso Soup", foodType: "Starter", culture: "Japanese", cookTimeMin: 15 },
  { title: "Berry Oat Parfait", foodType: "Breakfast", culture: "French", cookTimeMin: 10 },
  { title: "Shakshuka", foodType: "Brunch", culture: "Middle Eastern", cookTimeMin: 25 },
  { title: "Baked Salmon", foodType: "Dinner", culture: "Nordic", cookTimeMin: 30 },
];

async function main() {
  const passwordHash = await bcrypt.hash("password123", 10);
  const user = await prisma.user.upsert({
    where: { email: "demo@chefai.dev" },
    update: {},
    create: {
      email: "demo@chefai.dev",
      username: "demo-chef",
      passwordHash,
      experienceLevel: "BEGINNER",
      dietaryTags: "vegetarian,high-protein",
      guidanceMode: "FULL",
    },
  });

  for (const item of sampleRecipes) {
    const recipe = await prisma.recipe.create({
      data: {
        title: item.title,
        description: `${item.title} with guided sensory cues and accessibility-first instructions.`,
        foodType: item.foodType,
        culture: item.culture,
        cookTimeMin: item.cookTimeMin,
        imageUrl: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=900",
        utensilsHint: "Spatula + chef knife",
        stageHint: "Golden edges and tender texture",
        ingredients: {
          create: [
            { name: "Main ingredient", amount: "2 cups" },
            { name: "Olive oil", amount: "1 tbsp" },
            { name: "Salt", amount: "to taste" },
          ],
        },
        tools: {
          create: [
            { name: "Skillet", imageUrl: "https://images.unsplash.com/photo-1584990347449-a1be5a6ff1f2?w=700" },
            { name: "Knife", imageUrl: "https://images.unsplash.com/photo-1594736797933-d0d5f8d8f9f4?w=700" },
          ],
        },
        steps: {
          create: [
            {
              order: 1,
              instruction: "Prep all ingredients and keep them visible on your station.",
              timerSeconds: 180,
              sensoryCue: "Everything should be within arm's reach.",
              techniqueMedia: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=700",
              expectedLookMedia: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=700",
            },
            {
              order: 2,
              instruction: "Heat pan on medium and add oil.",
              timerSeconds: 120,
              sensoryCue: "Oil should shimmer, not smoke.",
              techniqueMedia: "https://images.unsplash.com/photo-1528715471579-d1bcf0ba5e83?w=700",
              expectedLookMedia: "https://images.unsplash.com/photo-1576867757603-05b134ebc379?w=700",
            },
            {
              order: 3,
              instruction: "Cook main ingredients while stirring.",
              timerSeconds: 420,
              sensoryCue: "Cook until brown on edges and soft in center.",
              techniqueMedia: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=700",
              expectedLookMedia: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
            },
          ],
        },
      },
    });

    await prisma.rating.create({
      data: {
        userId: user.id,
        recipeId: recipe.id,
        score: 4,
        note: "Great weeknight option",
      },
    });
  }
}

main()
  .then(async () => prisma.$disconnect())
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
