// src/app/api/upsert-profile/route.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// create admin client (service role) - server only
const supabaseAdmin = createClient(url, serviceRoleKey);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { user_id, full_name, email, avatar_url, linkedin_url, headline, skills } = body;

    if (!user_id) {
      return NextResponse.json({ error: 'user_id is required' }, { status: 400 });
    }

    // Optional: validate that the user_id corresponds to an actual auth user
    const { data: userData, error: userError } = await supabaseAdmin
      .from('auth.users')
      .select('id')
      .eq('id', user_id)
      .limit(1)
      .single();

    if (userError || !userData) {
      // If not found, still allow upsert? Better to return unauthorized
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Upsert the profile row (onConflict user_id)
    const { data, error } = await supabaseAdmin
      .from('profiles')
      .upsert(
        {
          user_id,
          full_name: full_name ?? null,
          email: email ?? null,
          avatar_url: avatar_url ?? null,
          linkedin_url: linkedin_url ?? null,
          headline: headline ?? null,
          skills: skills ?? null,
        },
        { onConflict: 'user_id' }
      )
      .select()
      .single();

    if (error) {
      console.error('Upsert error', error);
      return NextResponse.json({ error }, { status: 500 });
    }

    return NextResponse.json({ data }, { status: 200 });
  } catch (err) {
    console.error('Upsert exception', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
