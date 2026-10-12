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
        // Allow public access to register new institute without login
        if (pathname === "/owner/institutes/new") {
          return true;
        }
        return role === "OWNER" || role === "ADMIN";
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