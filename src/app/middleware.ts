import { NextResponse, type NextRequest } from "next/server";
import { createMiddlewareClient } from "@supabase/auth-helpers-nextjs";
import { cookies as nextCookies } from "next/headers";

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();

  try {
    const supabase = createMiddlewareClient({
      req,
      res,
      cookies: () => nextCookies().then((c) => c)
    });

    const sessionResult = await supabase.auth.getSession();
    console.log("middleware session:", sessionResult);

  } catch (err) {
    console.warn("Supabase middleware error:", err);
  }

  return res;
}
