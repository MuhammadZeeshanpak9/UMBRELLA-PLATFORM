import createMiddleware from "next-intl/middleware";
import type { NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const handleLocale = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const response = handleLocale(request);
  const location = response.headers.get("location");

  if (request.nextUrl.pathname !== "/" || response.status !== 307 || !location) {
    return response;
  }

  if (new URL(location, request.url).pathname !== "/en") {
    return response;
  }

  // Keep this language-negotiated redirect out of browser and shared caches.
  const headers = new Headers(response.headers);
  headers.set("Cache-Control", "private, no-store");
  return new Response(null, { status: 308, headers });
}

export const config = {
  matcher: [
    // Match all pathnames except Next.js internals, API routes, and static assets
    "/((?!api|_next|favicon|icon|apple-icon|robots|sitemap|manifest|Assets|images|apple-touch-icon|og-image).*)",
    "/",
  ],
};
