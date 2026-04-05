import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

const PUBLIC_ROUTES = ["/", "/sign-in", "/sign-up", "/callback"];
const APP_PREFIXES = ["/workspace", "/library", "/portal", "/feed", "/release-desk", "/settings", "/admin", "/onboarding"];

function isPublicRoute(pathname: string) {
  if (PUBLIC_ROUTES.includes(pathname)) return true;
  // Post detail: /post/:id
  if (pathname.startsWith("/post/")) return true;
  // Skip Next.js internals and static files
  if (pathname.startsWith("/_next") || pathname.startsWith("/api") || pathname.includes(".")) return true;
  // If it doesn't match any app prefix, treat as public portal route (/:handle)
  if (!APP_PREFIXES.some((p) => pathname.startsWith(p))) return true;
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
