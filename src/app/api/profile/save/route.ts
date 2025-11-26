// src/app/api/profile/save/route.ts  (example)
import { NextResponse } from 'next/server';
import { createServerActionClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';

export async function POST(req: Request) {
  // Use Next.js server cookies helper
  const supabase = createServerActionClient({ cookies });

  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    return NextResponse.json({ error: 'Not signed in' }, { status: 401 });
  }

  const body = await req.json();
  // ... perform DB upsert with supabase using session.user
  return NextResponse.json({ ok: true });
}
