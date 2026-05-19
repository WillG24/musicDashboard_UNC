import { getIronSession, IronSession, SessionOptions } from "iron-session";
import { cookies } from "next/headers";

export interface SessionData {
  isAuthenticated?: boolean;
}

export const sessionOptions: SessionOptions = {
  password: process.env.AUTH_SECRET ?? "change-this-secret-in-production-min-32-chars",
  cookieName: "amcc-session",
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30, // 30 days
  },
};

export async function getSession(): Promise<IronSession<SessionData>> {
  return getIronSession<SessionData>(await cookies(), sessionOptions);
}

export async function requireAuth(): Promise<void> {
  const session = await getSession();
  if (!session.isAuthenticated) {
    // Next.js redirect — import in the calling code if needed
    const { redirect } = await import("next/navigation");
    redirect("/login");
  }
}
