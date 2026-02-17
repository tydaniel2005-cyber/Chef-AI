import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get("q") ?? "";

  const users = await prisma.user.findMany({
    where: { username: { contains: query } },
    select: { id: true, username: true },
    take: 10,
  });

  return NextResponse.json({ users });
}
