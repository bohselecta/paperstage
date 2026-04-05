import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

const PUBLIC_ROUTES = ["/", "/auth/sign-in", "/auth/sign-up", "/auth/callback"];

function isPublicRoute(pathname: string) {
  if (PUBLIC_ROUTES.includes(pathname)) return true;
  // Public portal routes: /:handle and /:handle/series/:slug
  // Post detail: /post/:id
  if (pathname.startsWith("/post/")) return true;
  // Skip Next.js internals and static files
  if (pathname.startsWith("/_next") || pathname.startsWith("/api") || pathname.includes(".")) return true;
  return false;
}

export async function middleware(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
