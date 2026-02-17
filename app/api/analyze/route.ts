import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    status: "placeholder",
    message: "Image looks good overall. Future model will detect browning, doneness, and AR overlays.",
  });
}
