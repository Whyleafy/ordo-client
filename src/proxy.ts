import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { EnumTokens } from "@/shared/lib/auth-token.service";

export function proxy(request: NextRequest) {
  const refreshToken = request.cookies.get(EnumTokens.REFRESH_TOKEN)?.value;
  const { pathname } = request.nextUrl;

  const isAuthPage = pathname.startsWith("/auth");
  const isPublicPage = pathname === "/";

  if (!refreshToken && !isAuthPage && !isPublicPage) {
    return NextResponse.redirect(new URL("/auth/register", request.url));
  }

  if (refreshToken && isAuthPage) {
    return NextResponse.redirect(new URL("/workspace", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|favicon.ico).*)"],
};
