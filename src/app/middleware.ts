// src/app/middleware.ts
import { NextResponse, type NextRequest } from "next/server";
import { createMiddlewareClient } from "@supabase/auth-helpers-nextjs";
import { cookies as nextCookies } from "next/headers";

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();

  try {
    // Pass a wrapper function that resolves Next 16's Promise-based cookies()
    // Cast to `any` so TypeScript doesn't complain about the 'cookies' property.
    const supabase = createMiddlewareClient(
      ({ req, res, cookies: () => nextCookies().then((c) => c) } as unknown) as any
    );

    const sessionResult = await supabase.auth.getSession();
    console.log("middleware session:", sessionResult);
  } catch (err) {
    console.warn("Supabase middleware error (non-fatal):", err);
  }

  return res;
}
