import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const { pathname } = req.nextUrl;

  const isLoggedIn = !!req.auth;

  // Protect owner routes
  if (pathname.startsWith("/owner")) {
    if (!isLoggedIn) {
      return Response.redirect(
        new URL("/login", req.url)
      );
    }
  }
});

export const config = {
  matcher: ["/owner/:path*"],
};