import { NextResponse } from "next/server";

export const revalidate = 3600;

export function GET(req: Request) {
  return NextResponse.redirect(new URL("/portrait.jpg", req.url), 308);
}
