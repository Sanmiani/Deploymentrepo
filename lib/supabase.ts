import { createClient } from "@supabase/supabase-js";

export type Profile = {
  id: string;
  full_name: string;
  age: number;
  country: string;
  city: string;
  avatar_url: string | null;
  interests: string[];
  created_at: string;
  updated_at: string;
};

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: {
          id: string;
          full_name: string;
          age: number;
          country: string;
          city: string;
          avatar_url?: string | null;
          interests?: string[];
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<{
          full_name: string;
          age: number;
          country: string;
          city: string;
          avatar_url: string | null;
          interests: string[];
        }>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);
