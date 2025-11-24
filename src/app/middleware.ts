import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const supabase = createMiddlewareClient({ req, res });

  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    // Fetch profile from your profiles table
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', user.id)
      .maybeSingle();

    // If signed-in user has no profile → force redirect to /profile
    if (!profile) {
      return NextResponse.redirect(new URL('/profile', req.url));
    }
  }

  return res;
}

export const config = {
  matcher: ['/dashboard', '/'],
};
