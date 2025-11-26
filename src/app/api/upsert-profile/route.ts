// src/app/api/upsert-profile/route.ts
import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// Create an admin client (server-only) using the service role key
const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

export async function POST(req: Request) {
  try {
    // 1) Get Authorization header
    const authHeader = req.headers.get('authorization') || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
    if (!token) {
      return NextResponse.json({ error: 'No auth token' }, { status: 401 });
    }

    // 2) Validate token and get user via admin client
    // NOTE: supabase-js v2 supports supabase.auth.getUser(token)
    // If your version differs, replace with the correct admin call to validate token
    const { data: userData, error: userErr } = await supabaseAdmin.auth.getUser(token);
    if (userErr || !userData?.user) {
      console.warn('Token validation failed', userErr);
      return NextResponse.json({ error: 'Invalid auth token' }, { status: 401 });
    }

    const user = userData.user;

    // 3) Parse request body
    const body = await req.json();

    // OPTIONAL: Protect the upsert by ensuring body.user_id === user.id (or overwrite)
    body.user_id = user.id;

    // 4) Upsert into profiles table (adjust collection/table to your schema)
    const { data, error } = await supabaseAdmin
      .from('profiles')
      .upsert(body, { onConflict: 'user_id' })
      .select();

    if (error) {
      console.error('upsert error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true, profile: data?.[0] ?? null });
  } catch (err: any) {
    console.error('upsert-profile handler error', err);
    return NextResponse.json({ error: err?.message || 'Server error' }, { status: 500 });
  }
}
