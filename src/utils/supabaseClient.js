import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY
const supabaseServiceRoleKey = import.meta.env.SUPABASE_SERVICE_ROLE_KEY

// Проверка переменных окружения
if (!supabaseUrl) console.error('❌ VITE_SUPABASE_URL is not defined')
if (!supabaseAnonKey) console.error('❌ VITE_SUPABASE_ANON_KEY is not defined')

// ✅ Создание клиента Supabase с постоянным ключом сессии
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    storageKey: 'supabase-auth',
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
})

// ✅ Создание админ-клиента Supabase с service role key (для операций администратора)
export const supabaseAdmin = supabaseServiceRoleKey 
  ? createClient(supabaseUrl, supabaseServiceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    })
  : supabase

console.log('✅ Supabase client initialized successfully')

// 🔍 Тест соединения
export async function testConnection() {
  console.log('🔍 Testing Supabase connection...')
  try {
    const { data, error } = await supabase.from('products').select('id, name_ru, price').limit(1)
    if (error) throw error
    console.log('✅ Connection OK, sample product:', data)
    return { success: true, data }
  } catch (err) {
    console.error('❌ Supabase connection failed:', err.message)
    return { success: false, error: err.message }
  }
}

export function runTest() {
  console.log('🚀 Running manual Supabase test...')
  testConnection()
}