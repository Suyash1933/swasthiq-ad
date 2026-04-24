import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const host = request.headers.get("host") || "";

  // Block indexing on staging/preview deployments (*.vercel.app)
  // Production domain (swasthiq.in) is NOT affected
  if (host.includes("vercel.app")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

export const config = {
  matcher: "/(.*)",
};
