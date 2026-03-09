import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ywrwxmxfghrskdiolydw.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl3cnd4bXhmZ2hyc2tkaW9seWR3Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1OTA0NjgzOSwiZXhwIjoyMDc0NjIyODM5fQ.kav745Lg1XFK5Nnc2Z08Hd4srxntzJ5S5eRul01i0Ng';

export const supabase = createClient(supabaseUrl, supabaseKey);

// Custom headers for direct API calls
export const supabaseHeaders = {
  'apikey': supabaseKey,
  'Authorization': `Bearer ${supabaseKey}`,
  'Content-Type': 'application/json'
};

export const supabaseApiUrl = `${supabaseUrl}/rest/v1`;