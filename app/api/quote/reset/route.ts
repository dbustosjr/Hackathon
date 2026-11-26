import { NextResponse } from "next/server";
import { resetQuote } from "@/lib/store";

export async function POST(request: Request) {
  if (process.env.FIRM_ALLOW_RESET !== "1") {
    return NextResponse.json({ error: "Reset is off." }, { status: 403 });
  }
  if (request.headers.get("x-firm-reset") !== "1") {
    return NextResponse.json({ error: "Missing reset header." }, { status: 400 });
  }
  await resetQuote();
  return NextResponse.json({ status: "reset" });
}
