import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

const handler = (req: Request, res: any) => {
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  const isSecure = req.headers.get("x-forwarded-proto") === "https" || req.url.startsWith("https");
  
  if (host) {
     process.env.NEXTAUTH_URL = `${isSecure ? "https" : "http"}://${host}`;
  }
  
  return NextAuth(req as any, res as any, authOptions);
};

export { handler as GET, handler as POST };
