import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://xmfrsjnigqxcdqvwgdtx.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhtZnJzam5pZ3F4Y2RxdndnZHR4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI0NDUwNTYsImV4cCI6MjA4ODAyMTA1Nn0.5cT89Ik9AHvJgCiuNpxa9t8gG1tCDBb9uPnZf_ijhqU';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

