import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "setica-web",
    domain: "https://setica.in",
  });
}
