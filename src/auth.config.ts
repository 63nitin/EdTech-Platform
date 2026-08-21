import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/login",
  },

  callbacks: {
    authorized({ auth, request }) {
      const { pathname } = request.nextUrl;

      const role = auth?.user?.role;

      // Protected dashboard
      if (pathname.startsWith("/dashboard")) {
        return !!auth;
      }

      // Owner routes
      if (pathname.startsWith("/owner")) {
        return role === "OWNER";
      }

      // Admin routes
      if (pathname.startsWith("/admin")) {
        return role === "ADMIN";
      }

      return true;
    },
  },

  providers: [],
} satisfies NextAuthConfig;