// server
import { createClient } from '@supabase/supabase-js'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

// Use service role key on the server only (be careful)
export const supabaseAdmin = createClient(url, serviceRoleKey)
