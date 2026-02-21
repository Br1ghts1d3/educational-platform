import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

// Public paths that do not require authentication
const publicPaths = ["/login", "/register", "/"]

// Role-based route access control
const roleRouteMap: Record<string, string[]> = {
  student: [
    "/dashboard",
    "/programs",
    "/courses",
    "/evaluations",
    "/grades",
    "/payments",
    "/settings",
    "/help",
  ],
  teacher: [
    "/dashboard",
    "/courses",
    "/evaluations",
    "/grades",
    "/settings",
    "/help",
  ],
  admin: [
    "/dashboard",
    "/programs",
    "/courses",
    "/evaluations",
    "/grades",
    "/payments",
    "/settings",
    "/help",
    "/admin",
  ],
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Allow public paths
  if (publicPaths.some((p) => pathname === p)) {
    return NextResponse.next()
  }

  // Check for auth token (replace with real auth check)
  const token = request.cookies.get("auth_token")?.value

  // If no token and accessing protected route, redirect to login
  if (!token && !publicPaths.some((p) => pathname.startsWith(p))) {
    // For demo purposes, allow access without auth
    // In production, uncomment the redirect below:
    // const loginUrl = new URL("/login", request.url)
    // loginUrl.searchParams.set("redirect", pathname)
    // return NextResponse.redirect(loginUrl)
    return NextResponse.next()
  }

  // Role-based access (example — in production, decode JWT to get role)
  // const userRole = decodeToken(token).role
  // const allowedRoutes = roleRouteMap[userRole] || []
  // const isAllowed = allowedRoutes.some(route => pathname.startsWith(route))
  // if (!isAllowed) {
  //   return NextResponse.redirect(new URL("/dashboard", request.url))
  // }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, icon, apple-icon (metadata files)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|icon|apple-icon).*)",
  ],
}
