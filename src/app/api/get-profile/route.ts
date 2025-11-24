import { NextResponse as NR } from 'next/server';


// Only import createClient when we actually have env vars — keeps cold start small
async function fetchProfileFromSupabase(userId: string) {
try {
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_ROLE = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!SUPABASE_URL || !SERVICE_ROLE) return null;


// Dynamic import to avoid top-level dependency issues in some setups
const { createClient } = await import('@supabase/supabase-js');


const supabase = createClient(SUPABASE_URL, SERVICE_ROLE, {
auth: { persistSession: false },
});


const { data, error } = await supabase
.from('profiles')
.select('*')
.eq('id', userId)
.maybeSingle();


if (error) {
console.error('supabase get-profile error', error);
return null;
}


return data ?? null;
} catch (err) {
console.error('fetchProfileFromSupabase error', err);
return null;
}
}


export async function GET(request: Request) {
try {
const url = new URL(request.url);
const userId = url.searchParams.get('user_id');


if (!userId) {
return NR.json({ error: 'user_id query parameter is required' }, { status: 400 });
}


const profile = await fetchProfileFromSupabase(userId);


// If we found a profile, return it. Otherwise return null so client can handle.
return NR.json({ profile }, { status: 200 });
} catch (err: any) {
console.error('get-profile error', err);
return NR.json({ error: String(err?.message ?? err) }, { status: 500 });
}
}