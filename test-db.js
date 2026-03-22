const { createClient } = require('@supabase/supabase-js');
require('dotenv').config({ path: '.env.local' });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

async function checkDatabase() {
  console.log("Checking database connection...");
  const { data, error } = await supabase.from('users').select('*').limit(1);
  if (error) {
    if (error.code === '42P01') {
      console.log('✅ Connected successfully, but "users" table does not exist (this might be normal if not created yet).');
    } else {
      console.log("❌ Error connecting to database:");
      console.log(error);
    }
  } else {
    console.log("✅ Database connection successful! Fetched data:", data);
  }
}

checkDatabase();
