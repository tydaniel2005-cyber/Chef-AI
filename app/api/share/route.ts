import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ success: true, note: "Dish shared (MVP placeholder)." });
}
