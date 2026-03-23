import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
import path from 'path'
import crypto from 'crypto'

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase credentials')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

async function createAdminUser() {
  const email = 'barrospedro365@gmail.com'
  const password = 'Pedro123'
  const name = 'Admin Pedro'
  const now = new Date().toISOString()

  console.log(`Checking if user ${email} exists in Auth...`)
  
  // 1. Create or get user in Auth
  const { data: authUser, error: authError } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { name }
  })

  let supabaseId

  if (authError) {
    if (authError.message.includes('already registered') || authError.code === 'email_exists' || authError.status === 422) {
      console.log('User already exists in Auth, fetching details...')
      const { data: { users }, error: listError } = await supabase.auth.admin.listUsers()
      const existingUser = users.find(u => u.email === email)
      if (!existingUser) {
         console.error('Could not find existing user in the list.')
         return
      }
      supabaseId = existingUser.id
    } else {
      console.error('Error creating auth user:', authError)
      return
    }
  } else {
    supabaseId = authUser.user.id
    console.log('User created in Auth with ID:', supabaseId)
  }

  // 2. Try to update user record
  console.log('Updating user in public.users...')
  
  const { data: existingDbUser } = await supabase
    .from('users')
    .select('id')
    .eq('supabase_id', supabaseId)
    .single()

  const dbId = existingDbUser?.id || crypto.randomUUID()

  const { error: updateError } = await supabase
    .from('users')
    .upsert({
      id: dbId,
      supabase_id: supabaseId,
      email,
      name,
      plan: 'PRO_SEASON',
      updated_at: now,
      created_at: existingDbUser ? undefined : now
    }, { onConflict: 'supabase_id' })

  if (updateError) {
     console.error('Error updating public.users:', updateError)
  } else {
    console.log('User successfully created/updated in the database with PRO_SEASON plan.')
  }
}

createAdminUser()
