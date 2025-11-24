// src/app/api/upsert-profile/route.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  throw new Error('Missing Supabase env vars (NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY)');
}

const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      user_id,
      full_name = null,
      email = null,
      avatar_url = null,
      linkedin_url = null,
      headline = null,
      skills = null,
      experience = null,
      education = null,
    } = body;

    if (!user_id) {
      return NextResponse.json({ error: 'user_id is required' }, { status: 400 });
    }

    // optional: validate user exists in auth.users
    const { data: userData, error: userError } = await supabaseAdmin
      .from('auth.users')
      .select('id')
      .eq('id', user_id)
      .limit(1)
      .single();

    if (userError || !userData) {
      return NextResponse.json({ error: 'Auth user not found' }, { status: 404 });
    }

    // Upsert into profiles (service role bypasses RLS)
    const { data, error } = await supabaseAdmin
      .from('profiles')
      .upsert(
        {
          user_id,
          full_name,
          email,
          avatar_url,
          linkedin_url,
          headline,
          skills,
          experience,
          education,
        },
        { onConflict: 'user_id' }
      )
      .select()
      .single();

    if (error) {
      console.error('Upsert error:', error);
      return NextResponse.json({ error }, { status: 500 });
    }

    return NextResponse.json({ data }, { status: 200 });
  } catch (err) {
    console.error('Upsert exception', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
