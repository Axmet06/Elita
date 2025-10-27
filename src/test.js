import { testConnection } from './utils/supabaseClient';

// Test the Supabase connection
testConnection().then(({ products, error }) => {
  console.log('=== Supabase Connection Test ===');
  console.log('Products count:', products ? products.length : 'None');
  console.log('Error:', error);
  console.log('================================');
});