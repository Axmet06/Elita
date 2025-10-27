import { testConnection } from './src/utils/supabaseClient.js';
import { productsApi } from './src/api/products.js';

console.log('🚀 Starting Supabase connection test...\n');

// Test the connection
await testConnection();

console.log('\n📦 Testing products API...\n');

// Test fetching products
const result = await productsApi.getProducts();
console.log('Result:', result);

// Simple test to verify our fixes
console.log('This is a placeholder for testing. Please run the React app with "npm run dev" to test the Supabase connection.');

console.log('\n✅ Test completed');