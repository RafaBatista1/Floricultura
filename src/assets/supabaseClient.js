import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://zpiowtvknykfksmdcaml.supabase.co/'; 

const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpwaW93dHZrbnlrZmtzbWRjYW1sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYxNzgzMDIsImV4cCI6MjA3MTc1NDMwMn0.Mj8h8mCuiR6wXzspBieEyT1cRfZO7nqk7BqHiFKTNSA';

export const supabase = createClient(supabaseUrl, supabaseKey);