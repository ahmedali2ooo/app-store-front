import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { jwtDecode } from "jwt-decode";
import api from "./lib/api";

export const { handlers, signIn, signOut, auth } = NextAuth({
  session: {
    strategy: "jwt",
  },
  providers: [
    CredentialsProvider({
      async authorize(credentials) {
        if (!credentials.email || !credentials.password) {
          return null;
        }

        try {
          const response = await api.post("/user/login", {
            email: credentials.email,
            password: credentials.password,
          });

          const user = jwtDecode(response.data.token);

          return {
            id: user._id,
            email: user.email,
            name: user.name,
            role: user.role,
            token: response.data.token,
          };
        } catch (err) {
          throw new Error(
            "there is something went wrong in auth config js file",
            err
          );
        }
      },
    }),
  ],
  pages: {
    signIn: "/sign-in",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.role = user.role;
        token.token = user.token;
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.name = token.name;
        session.user.role = token.role;
        session.user.email = token.email;
        session.user.token = token.token;
      }
      return session;
    },
  },
});
