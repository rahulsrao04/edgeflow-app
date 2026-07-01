import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import 'react-native-url-polyfill/auto';

const SUPABASE_URL = 'https://eqvubktyjpavzdihhjcj.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVxdnVia3R5anBhdnpkaWhoamNqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA1NzgyMjEsImV4cCI6MjA5NjE1NDIyMX0.57ksIeHm7WaRzwWkD2593TB8lOFnAWpJn-dGEjuQr9k';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});