import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      team_images: {
        Row: {
          id: string;
          image_url: string;
          title: string;
          description: string;
          category: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          image_url: string;
          title: string;
          description: string;
          category: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          image_url?: string;
          title?: string;
          description?: string;
          category?: string;
          created_at?: string;
        };
      };
    };
  };
};