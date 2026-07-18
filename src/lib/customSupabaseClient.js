import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://jskotcrwwqopqbzjpnyu.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Impza290Y3J3d3FvcHFiempwbnl1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQyNDI2MzcsImV4cCI6MjA3OTgxODYzN30.Igh7p3hB74YqhR1bMQjSufKprFHZr-kzdtOILrP0FSs';

const customSupabaseClient = createClient(supabaseUrl, supabaseAnonKey);

export default customSupabaseClient;

export { 
    customSupabaseClient,
    customSupabaseClient as supabase,
};
