import { NextRequest, NextResponse } from "next/server";
import { EnumTokens } from "@/shared/lib/auth-token.service";
import { getProxyTokens } from "./features/auth/refresh-session/api/refresh";
import { errorCatch } from "./shared/api/error";

export async function proxy(request: NextRequest) {
  const refreshToken = request.cookies.get(EnumTokens.REFRESH_TOKEN)?.value;

  const accessToken = request.cookies.get(EnumTokens.ACCESS_TOKEN)?.value;

  const pathname = request.nextUrl.pathname;

  const isAuthPage = pathname.startsWith("/auth");

  const isPublicPage = pathname === "/";

  if (refreshToken && !accessToken && !isAuthPage) {
    try {
      const data = await getProxyTokens(refreshToken);

      const response = NextResponse.next();

      if (data.response.accessToken) {
        response.cookies.set(
          EnumTokens.ACCESS_TOKEN,
          data.response.accessToken,
          {
            path: "/",
            secure: process.env.NODE_ENV === "production",
            maxAge: 60 * 15,
          }
        );
      }

      return response;
    } catch (error) {
      errorCatch(error);

      return NextResponse.next();
    }
  }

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
