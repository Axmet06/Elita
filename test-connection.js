import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://wsaelnjdaacxnrvwxrty.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndzYWVsbmpkYWFjeG5ydnd4cnR5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEyMzgwNzUsImV4cCI6MjA3NjgxNDA3NX0.mCMkChJeylWYtMeUT3Q2Ajx_cRDOn5CVmz-dolYixqk';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function testConnection() {
  try {
    console.log('Testing Supabase connection...');
    const { data, error } = await supabase
      .from('products')
      .select('*');
    
    if (error) {
      console.log('Error:', error);
    } else {
      console.log('Success! Products count:', data.length);
      console.log('First product:', data[0]);
    }
  } catch (err) {
    console.log('Exception:', err);
  }
}

testConnection();