import { NextResponse } from "next/server";
import { acceptQuote } from "@/lib/store";

function allowedOrigin(request: Request): boolean {
  const site = request.headers.get("sec-fetch-site");
  if (site === "cross-site") return false;
  const host = request.headers.get("host");
  const origin = request.headers.get("origin");
  if (!origin || !host) return true;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!allowedOrigin(request)) {
    return NextResponse.json({ error: "Cross-site accept is refused." }, { status: 403 });
  }
  const { quote, error } = await acceptQuote();
  const wantsJson = request.headers.get("accept")?.includes("application/json") ?? false;

  if (error) {
    if (wantsJson) return NextResponse.json({ error }, { status: 400 });
    return NextResponse.redirect(
      new URL(`/q/northline?error=${encodeURIComponent(error)}`, request.url),
      303,
    );
  }

  if (wantsJson) {
    return NextResponse.json({
      totalCents: quote.accepted?.totalCents ?? null,
      acceptedAt: quote.accepted?.acceptedAt ?? null,
    });
  }

  return NextResponse.redirect(new URL("/q/northline", request.url), 303);
}
