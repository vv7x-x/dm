// Supabase Configuration for dm bookstore
const SUPABASE_URL = "https://vjibucksajumamngxcku.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_ydyFxFJepey5ShxRX6FcMg_BGAYpWD1";

// Initialize the Supabase client
const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Export for other scripts if needed, though they can use the global `supabase` object
console.log("Supabase client initialized successfully.");
