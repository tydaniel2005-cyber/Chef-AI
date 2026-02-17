import { prisma } from "@/lib/prisma";

export default async function SocialPage() {
  const users = await prisma.user.findMany({ take: 8, select: { id: true, username: true } }).catch(() => []);
  const dishes = await prisma.sharedDish.findMany({ take: 8, include: { user: true }, orderBy: { createdAt: "desc" } }).catch(() => []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Social Kitchen</h1>
      <section className="card space-y-2">
        <h2 className="font-semibold">Find friends</h2>
        <input className="w-full rounded border p-2" placeholder="Search username" />
        <div className="flex flex-wrap gap-2">
          {users.map((user) => (
            <button key={user.id} className="rounded border px-3 py-1 text-sm">+ {user.username}</button>
          ))}
        </div>
      </section>

      <section className="card space-y-2">
        <h2 className="font-semibold">Share completed dishes</h2>
        <form className="grid gap-2 md:grid-cols-2">
          <input className="rounded border p-2" placeholder="Recipe title" />
          <input className="rounded border p-2" type="file" accept="image/*" />
          <textarea className="rounded border p-2 md:col-span-2" placeholder="Caption" />
          <button className="rounded bg-slate-900 px-3 py-2 text-white md:col-span-2">Upload (placeholder)</button>
        </form>
      </section>

      <section className="card">
        <h2 className="font-semibold">Recent shares</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {dishes.map((dish) => (
            <article key={dish.id} className="rounded border p-2 text-sm">
              <img src={dish.imageUrl} alt={dish.recipeTitle} className="h-40 w-full rounded object-cover" />
              <p className="mt-1 font-medium">{dish.recipeTitle}</p>
              <p className="text-slate-600">by {dish.user.username}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
