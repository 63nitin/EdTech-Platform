import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

import { authConfig } from "@/auth.config";
import { connectToDatabase } from "@/lib/mongodb";
import User from "@/models/User";

export const {
  handlers,
  auth,
  signIn,
  signOut,
} = NextAuth({
  ...authConfig,

  providers: [
    Google,

    Credentials({
      name: "Credentials",

      credentials: {
        email: {},
        password: {},
      },

      async authorize(credentials) {
        if (
          !credentials?.email ||
          !credentials?.password
        ) {
          return null;
        }

        await connectToDatabase();

        const user = await User.findOne({
          email: credentials.email,
        }).select("+password");

        if (!user || !user.password) {
          return null;
        }

        const isPasswordValid = await bcrypt.compare(
          credentials.password as string,
          user.password
        );

        if (!isPasswordValid) {
          return null;
        }

        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          image: user.image,
          role: user.role,
        };
      },
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    ...authConfig.callbacks,

    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }

      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
      }

      return session;
    },

    async signIn({ user, account }) {
      if (account?.provider === "google") {
        await connectToDatabase();

        let existingUser = await User.findOne({
          email: user.email,
        });

        if (!existingUser) {
          existingUser = await User.create({
            name: user.name || "EduStay User",
            email: user.email || "",
            image: user.image || undefined,
            provider: "google",
            role: "USER",
          });
        }

        user.id = existingUser._id.toString();
        user.role = existingUser.role;
      }

      return true;
    },
  },
});